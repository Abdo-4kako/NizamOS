"use client";

import { useState, useTransition } from "react";
import { 
  ShoppingCart, Plus, Trash2, Languages, Loader2, 
  FileText, Building2, Box, Hash, Calculator 
} from "lucide-react";

// تعريف الواجهات للبيانات
interface Supplier { id: string; name: string; }
interface Item { id: string; name: string; uom: string; }
interface Warehouse { id: string; name: string; }
interface Invoice {
  id: string; invoiceNo: string; date: string; totalAmount: number;
  supplier: { name: string };
  _count: { items: number };
}

interface PurchasesClientProps {
  suppliers?: Supplier[];
  items?: Item[];
  warehouses?: Warehouse[];
  recentInvoices?: Invoice[];
  addAction: (formData: FormData) => Promise<void>;
}

export default function PurchasesClient({ 
  suppliers = [], items = [], warehouses = [], recentInvoices = [], addAction 
}: PurchasesClientProps) {
  const [lang, setLang] = useState<'ar' | 'en'>('en');
  const [isPending, startTransition] = useTransition();

  // التعديل هنا: استخدام رقم ثابت (1) كقيمة مبدئية لتجنب خطأ الـ Impure Function في Next.js
  const [invoiceItems, setInvoiceItems] = useState([
    { id: 1, itemId: "", warehouseId: "", quantity: "", price: "" }
  ]);

  const content = {
    ar: {
      dir: "rtl" as const,
      font: "font-cairo",
      title: "فواتير المشتريات",
      subtitle: "سجل مشترياتك من الموردين، والنظام سيقوم بزيادة رصيد المخازن تلقائياً",
      addTitle: "إنشاء فاتورة جديدة",
      labels: {
        supplier: "المورد", supplierPH: "اختر المورد...",
        invoiceNo: "رقم الفاتورة المرجعي", invoiceNoPH: "مثال: INV-2026-01",
        notes: "ملاحظات (اختياري)",
        item: "الصنف", warehouse: "المستودع", qty: "الكمية", price: "سعر الوحدة", total: "الإجمالي",
        addObj: "إضافة صنف آخر للفاتورة",
        finalTotal: "إجمالي الفاتورة"
      },
      btn: "حفظ الفاتورة وتوريد المخزون",
      saving: "جاري المعالجة...",
      emptyRow: "برجاء إضافة أصناف للفاتورة",
      recentTitle: "أحدث الفواتير",
      table: {
        no: "رقم الفاتورة", supp: "المورد", itemsCount: "عدد الأصناف", total: "القيمة", date: "التاريخ", empty: "لا توجد فواتير مشتريات مسجلة"
      }
    },
    en: {
      dir: "ltr" as const,
      font: "font-sans",
      title: "Purchase Invoices",
      subtitle: "Record purchases from suppliers, system will auto-update inventory",
      addTitle: "Create New Invoice",
      labels: {
        supplier: "Supplier", supplierPH: "Select supplier...",
        invoiceNo: "Reference Invoice No.", invoiceNoPH: "e.g. INV-2026-01",
        notes: "Notes (Optional)",
        item: "Item", warehouse: "Warehouse", qty: "Qty", price: "Unit Price", total: "Line Total",
        addObj: "Add another item",
        finalTotal: "Invoice Total"
      },
      btn: "Save Invoice & Receive Stock",
      saving: "Processing...",
      emptyRow: "Please add items to the invoice",
      recentTitle: "Recent Invoices",
      table: {
        no: "Invoice No.", supp: "Supplier", itemsCount: "Items", total: "Amount", date: "Date", empty: "No purchase invoices recorded"
      }
    }
  };

  const t = content[lang];
  const isAr = lang === 'ar';

  // حساب الإجمالي لكل سطر وللفاتورة كاملة
  const calculateTotal = () => {
    return invoiceItems.reduce((sum, row) => {
      const q = parseFloat(row.quantity) || 0;
      const p = parseFloat(row.price) || 0;
      return sum + (q * p);
    }, 0);
  };

  const handleAddItemRow = () => {
    // هنا مفيش مشكلة نستخدم Date.now() لأنها بتشتغل كـ Event مش وقت الريندر
    setInvoiceItems([...invoiceItems, { id: Date.now(), itemId: "", warehouseId: "", quantity: "", price: "" }]);
  };

  const handleRemoveItemRow = (id: number) => {
    if (invoiceItems.length > 1) {
      setInvoiceItems(invoiceItems.filter(item => item.id !== id));
    }
  };

  const updateRow = (id: number, field: string, value: string) => {
    setInvoiceItems(invoiceItems.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handleAddInvoice = (formData: FormData) => {
    // التأكد من أن هناك أصناف
    if(invoiceItems.some(i => !i.itemId || !i.warehouseId || !i.quantity || !i.price)) {
      alert(isAr ? "برجاء إكمال جميع بيانات الأصناف" : "Please fill all items data");
      return;
    }
    
    // إضافة المصفوفة כـ JSON للفورم داتا
    formData.append("itemsData", JSON.stringify(invoiceItems));

    startTransition(async () => {
      await addAction(formData);
      // ريست بعد النجاح
      setInvoiceItems([{ id: 1, itemId: "", warehouseId: "", quantity: "", price: "" }]);
    });
  };

  return (
    <div className={`min-h-[100dvh] bg-[#0C0E14] text-slate-300 p-4 sm:p-6 md:p-8 lg:p-10 relative overflow-hidden ${t.font}`} dir={t.dir}>
      
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#00C896]/10 blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[100px]"></div>
      </div>

      <button onClick={() => setLang(isAr ? 'en' : 'ar')} className={`absolute top-4 sm:top-6 md:top-8 ${isAr ? 'left-4 sm:left-6 md:left-8' : 'right-4 sm:right-6 md:right-8'} z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] sm:text-xs font-bold hover:bg-white/10 transition-colors backdrop-blur-md`}>
        <Languages size={14} /> {isAr ? 'EN' : 'عربي'}
      </button>

      <div className="relative z-10 max-w-7xl mx-auto pt-10 sm:pt-4">
        
        {/* Header */}
        <div className="mb-8 sm:mb-10 text-center sm:text-start">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-2 flex items-center justify-center sm:justify-start gap-3">
            <div className="w-10 h-10 bg-[#00C896]/10 border border-[#00C896]/30 rounded-xl flex items-center justify-center text-[#00C896] shadow-[0_0_15px_rgba(0,200,150,0.2)]">
              <ShoppingCart size={20} />
            </div>
            {t.title}
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm font-medium">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8">
          
          {/* Main Invoice Form (Takes 2 Columns on Desktop) */}
          <div className="xl:col-span-2">
            <div className="bg-[#11141D]/80 backdrop-blur-xl border border-white/10 p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-lg">
              <h2 className="text-lg sm:text-xl font-bold mb-5 sm:mb-6 text-white flex items-center gap-2">
                <FileText size={18} className="text-[#00C896]"/> {t.addTitle}
              </h2>
              
              <form action={handleAddInvoice} className="space-y-6">
                
                {/* Master Data Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.supplier}</label>
                    <select name="supplierId" required className={`w-full py-2.5 sm:py-3 px-3 bg-[#0C0E14] border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] text-white transition-all text-xs sm:text-sm`}>
                      <option value="">{t.labels.supplierPH}</option>
                      {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.invoiceNo}</label>
                    <input type="text" name="invoiceNo" required placeholder={t.labels.invoiceNoPH} className={`w-full py-2.5 sm:py-3 px-3 bg-[#0C0E14] border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] text-white transition-all text-xs sm:text-sm text-left`} dir="ltr" />
                  </div>
                </div>

                {/* Items Dynamic Grid */}
                <div className="border border-white/5 bg-white/5 rounded-xl p-4 overflow-x-auto custom-scrollbar">
                  <div className="min-w-[700px]">
                    {/* Header Row */}
                    <div className="grid grid-cols-12 gap-3 mb-2 text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider px-2">
                      <div className="col-span-3">{t.labels.item}</div>
                      <div className="col-span-3">{t.labels.warehouse}</div>
                      <div className="col-span-2">{t.labels.qty}</div>
                      <div className="col-span-2">{t.labels.price}</div>
                      <div className="col-span-1 text-center">{t.labels.total}</div>
                      <div className="col-span-1 text-center"></div>
                    </div>

                    {/* Dynamic Rows */}
                    <div className="space-y-2">
                      {invoiceItems.map((row) => (
                        <div key={row.id} className="grid grid-cols-12 gap-3 items-center bg-[#0C0E14] p-2 rounded-lg border border-white/5 hover:border-white/10 transition-colors">
                          <div className="col-span-3">
                            <select value={row.itemId} onChange={(e) => updateRow(row.id, "itemId", e.target.value)} className="w-full py-2 px-2 bg-transparent border border-white/10 rounded-md text-xs text-white focus:border-[#00C896] outline-none">
                              <option value="">{t.labels.item}</option>
                              {items.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                            </select>
                          </div>
                          <div className="col-span-3">
                            <select value={row.warehouseId} onChange={(e) => updateRow(row.id, "warehouseId", e.target.value)} className="w-full py-2 px-2 bg-transparent border border-white/10 rounded-md text-xs text-white focus:border-[#00C896] outline-none">
                              <option value="">{t.labels.warehouse}</option>
                              {warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                            </select>
                          </div>
                          <div className="col-span-2">
                            <input type="number" step="0.01" value={row.quantity} onChange={(e) => updateRow(row.id, "quantity", e.target.value)} placeholder="0.00" className="w-full py-2 px-2 bg-transparent border border-white/10 rounded-md text-xs text-white focus:border-[#00C896] outline-none font-mono text-center" dir="ltr" />
                          </div>
                          <div className="col-span-2">
                            <input type="number" step="0.01" value={row.price} onChange={(e) => updateRow(row.id, "price", e.target.value)} placeholder="0.00" className="w-full py-2 px-2 bg-transparent border border-white/10 rounded-md text-xs text-white focus:border-[#00C896] outline-none font-mono text-center" dir="ltr" />
                          </div>
                          <div className="col-span-1 text-center font-mono font-bold text-[#00C896] text-xs">
                            {((parseFloat(row.quantity)||0) * (parseFloat(row.price)||0)).toFixed(2)}
                          </div>
                          <div className="col-span-1 flex justify-center">
                            <button type="button" onClick={() => handleRemoveItemRow(row.id)} disabled={invoiceItems.length === 1} className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-md transition-colors disabled:opacity-30">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Add Row Button */}
                  <button type="button" onClick={handleAddItemRow} className="mt-3 flex items-center gap-1.5 text-xs font-bold text-[#00C896] hover:bg-[#00C896]/10 px-3 py-1.5 rounded-md transition-colors border border-transparent hover:border-[#00C896]/20">
                    <Plus size={14} /> {t.labels.addObj}
                  </button>
                </div>

                {/* Footer Notes & Totals */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
                  <div>
                    <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.notes}</label>
                    <input type="text" name="notes" className={`w-full py-2.5 sm:py-3 px-3 bg-[#0C0E14] border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] text-white transition-all text-xs sm:text-sm`} />
                  </div>
                  
                  <div className="bg-[#00C896]/10 border border-[#00C896]/20 rounded-xl p-4 flex justify-between items-center shadow-inner">
                    <div className="flex items-center gap-2 text-[#00C896] font-bold text-sm">
                      <Calculator size={18} /> {t.labels.finalTotal}
                    </div>
                    <div className="font-mono text-2xl font-black text-white">
                      {calculateTotal().toFixed(2)}
                    </div>
                  </div>
                </div>

                <button type="submit" disabled={isPending} className="w-full py-3 sm:py-4 mt-2 bg-[#00C896] text-[#0C0E14] font-black text-sm rounded-lg hover:bg-[#00a87d] transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(0,200,150,0.2)] hover:shadow-[0_0_30px_rgba(0,200,150,0.4)] flex justify-center items-center gap-2">
                  {isPending ? <><Loader2 size={18} className="animate-spin" /> {t.saving}</> : <><ShoppingCart size={18}/> {t.btn}</>}
                </button>
              </form>
            </div>
          </div>

          {/* Recent Invoices List */}
          <div className="xl:col-span-1">
            <div className="bg-[#11141D]/80 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-5 shadow-lg h-full max-h-[800px] flex flex-col">
              <h2 className="text-lg font-bold mb-4 text-white flex items-center gap-2 border-b border-white/5 pb-4">
                 <FileText size={18} className="text-blue-400"/> {t.recentTitle}
              </h2>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-3">
                {recentInvoices.length === 0 ? (
                  <div className="text-center py-10 text-slate-500 text-sm">{t.table.empty}</div>
                ) : (
                  recentInvoices.map((inv) => (
                    <div key={inv.id} className="bg-[#0C0E14] border border-white/5 rounded-xl p-4 hover:border-white/10 transition-colors group">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-mono text-xs font-bold text-[#00C896] bg-[#00C896]/10 px-2 py-0.5 rounded border border-[#00C896]/20">{inv.invoiceNo}</span>
                        <span className="text-[10px] text-slate-500 font-mono" dir="ltr">{inv.date}</span>
                      </div>
                      <h3 className="font-bold text-white text-sm mb-3">{inv.supplier.name}</h3>
                      <div className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <Box size={14}/> {inv._count.items} {t.table.itemsCount}
                        </div>
                        <div className="font-mono font-bold text-white">
                          {Number(inv.totalAmount).toFixed(2)}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}