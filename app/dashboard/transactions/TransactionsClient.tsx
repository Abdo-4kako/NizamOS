"use client";

import { useState, useTransition, useRef } from "react";
import { 
  ArrowRightLeft, Plus, ArrowDownRight, ArrowUpRight, 
  FileText, Languages, Loader2, MapPin, Box 
} from "lucide-react";

interface Warehouse {
  id: string;
  name: string;
}

interface Item {
  id: string;
  name: string;
  uom: string;
}

interface Transaction {
  id: string;
  type: string;
  quantity: number;
  referenceDoc: string | null;
  createdAt: string;
  item: { name: string; uom: string };
  warehouse: { name: string };
}

interface TransactionsClientProps {
  warehouses?: Warehouse[];     
  items?: Item[];               
  transactions?: Transaction[]; 
  // التعديل 1: الدالة بقت بترجع Promise عشان نعرف لو نجحت نفضي الفورم
  addAction: (formData: FormData) => Promise<{error?: string; success?: boolean}>;
}

export default function TransactionsClient({ 
  warehouses = [], 
  items = [], 
  transactions = [], 
  addAction 
}: TransactionsClientProps) {
  const [lang, setLang] = useState<'ar' | 'en'>('en');
  const [isPending, startTransition] = useTransition();
  
  // التعديل 2: إضافة Ref للتحكم في الفورم
  const formRef = useRef<HTMLFormElement>(null);

  const content = {
    ar: {
      dir: "rtl" as const,
      font: "font-cairo",
      title: "الحركات المخزنية",
      subtitle: "تسجيل أذونات الإضافة والصرف للمواد الخام ومتابعة سجل الحركات",
      addTitle: "تسجيل حركة جديدة",
      labels: {
        type: "نوع الحركة",
        typeIn: "إضافة (IN)",
        typeOut: "صرف (OUT)",
        warehouse: "المستودع",
        warehousePH: "اختر المستودع...",
        item: "الصنف / المادة الخام",
        itemPH: "اختر الصنف...",
        quantity: "الكمية",
        quantityPH: "0.00",
        refDoc: "رقم المستند (اختياري)",
        refDocPH: "مثال: فاتورة #123"
      },
      btn: "تأكيد العملية",
      saving: "جاري التسجيل...",
      table: {
        type: "النوع",
        item: "الصنف",
        warehouse: "المستودع",
        qty: "الكمية",
        ref: "المستند",
        date: "التاريخ",
        emptyTitle: "لا توجد حركات مخزنية",
        emptyDesc: "قم بتسجيل أول عملية إضافة أو صرف لتبدأ في بناء السجل."
      }
    },
    en: {
      dir: "ltr" as const,
      font: "font-sans",
      title: "Inventory Transactions",
      subtitle: "Record stock IN/OUT movements and monitor the history log",
      addTitle: "New Transaction",
      labels: {
        type: "Transaction Type",
        typeIn: "Stock IN",
        typeOut: "Stock OUT",
        warehouse: "Warehouse",
        warehousePH: "Select warehouse...",
        item: "Item / Raw Material",
        itemPH: "Select item...",
        quantity: "Quantity",
        quantityPH: "0.00",
        refDoc: "Reference Doc (Optional)",
        refDocPH: "e.g. INV-123"
      },
      btn: "Confirm Transaction",
      saving: "Recording...",
      table: {
        type: "Type",
        item: "Item",
        warehouse: "Warehouse",
        qty: "Quantity",
        ref: "Reference",
        date: "Date",
        emptyTitle: "No transactions yet",
        emptyDesc: "Record your first IN or OUT movement to start building the history log."
      }
    }
  };

  const t = content[lang];
  const isAr = lang === 'ar';

  const handleAddTransaction = (formData: FormData) => {
    startTransition(async () => {
      const result = await addAction(formData);
      
      // التعديل 3: إظهار خطأ أو تفريغ الفورم عند النجاح
      if (result?.error) {
        alert("فشل التسجيل ❌: \n" + result.error);
      } else if (result?.success) {
        formRef.current?.reset();
      }
    });
  };

  return (
    <div className={`min-h-[100dvh] bg-[#0C0E14] text-slate-300 p-4 sm:p-6 md:p-8 lg:p-10 relative overflow-hidden ${t.font}`} dir={t.dir}>
      
      {/* Abstract Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#00C896]/10 blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[100px]"></div>
      </div>

      {/* Language Toggle */}
      <button 
        onClick={() => setLang(isAr ? 'en' : 'ar')} 
        className={`absolute top-4 sm:top-6 md:top-8 ${isAr ? 'left-4 sm:left-6 md:left-8' : 'right-4 sm:right-6 md:right-8'} z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] sm:text-xs font-bold hover:bg-white/10 transition-colors backdrop-blur-md`}
      >
        <Languages size={14} /> {isAr ? 'EN' : 'عربي'}
      </button>

      <div className="relative z-10 max-w-7xl mx-auto pt-10 sm:pt-4">
        
        {/* Header */}
        <div className="mb-8 sm:mb-10 text-center sm:text-start">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-2 flex items-center justify-center sm:justify-start gap-3">
            <div className="w-10 h-10 bg-[#00C896]/10 border border-[#00C896]/30 rounded-xl flex items-center justify-center text-[#00C896] shadow-[0_0_15px_rgba(0,200,150,0.2)]">
              <ArrowRightLeft size={20} />
            </div>
            {t.title}
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm font-medium">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          
          {/* Transaction Form */}
          <div className="lg:col-span-1">
            <div className="bg-[#11141D]/80 backdrop-blur-xl border border-white/10 p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-lg sticky top-6">
              <h2 className="text-lg sm:text-xl font-bold mb-5 sm:mb-6 text-white flex items-center gap-2">
                <Plus size={18} className="text-[#00C896]"/> {t.addTitle}
              </h2>
              
              {/* التعديل 4: ربط الفورم بالـ Ref */}
              <form ref={formRef} action={handleAddTransaction} className="space-y-4 sm:space-y-5">
                
                {/* Type Selection (Custom Radio) */}
                <div>
                  <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-2">{t.labels.type}</label>
                  <div className="flex gap-3">
                    <label className="flex-1 cursor-pointer">
                      <input type="radio" name="type" value="IN" className="peer sr-only" defaultChecked />
                      <div className="py-2.5 sm:py-3 text-center rounded-lg border border-white/10 peer-checked:border-[#00C896] peer-checked:bg-[#00C896]/10 peer-checked:text-[#00C896] text-slate-500 transition-all flex items-center justify-center gap-1.5 text-xs sm:text-sm font-bold shadow-inner">
                        <ArrowDownRight size={16} /> {t.labels.typeIn}
                      </div>
                    </label>
                    <label className="flex-1 cursor-pointer">
                      <input type="radio" name="type" value="OUT" className="peer sr-only" />
                      <div className="py-2.5 sm:py-3 text-center rounded-lg border border-white/10 peer-checked:border-red-500 peer-checked:bg-red-500/10 peer-checked:text-red-400 text-slate-500 transition-all flex items-center justify-center gap-1.5 text-xs sm:text-sm font-bold shadow-inner">
                        <ArrowUpRight size={16} /> {t.labels.typeOut}
                      </div>
                    </label>
                  </div>
                </div>

                {/* Warehouse Dropdown */}
                <div>
                  <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.warehouse}</label>
                  <div className="relative">
                    <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                      <MapPin size={16} />
                    </div>
                    <select name="warehouseId" required className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-[#0C0E14] border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] text-white transition-all text-xs sm:text-sm appearance-none`}>
                      <option value="">{t.labels.warehousePH}</option>
                      {warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                    </select>
                  </div>
                </div>

                {/* Item Dropdown */}
                <div>
                  <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.item}</label>
                  <div className="relative">
                    <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                      <Box size={16} />
                    </div>
                    <select name="itemId" required className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-[#0C0E14] border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] text-white transition-all text-xs sm:text-sm appearance-none`}>
                      <option value="">{t.labels.itemPH}</option>
                      {items.map(i => <option key={i.id} value={i.id}>{i.name} ({i.uom})</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {/* Quantity */}
                  <div>
                    <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.quantity}</label>
                    <input type="number" step="0.01" name="quantity" required placeholder={t.labels.quantityPH} className="w-full py-2.5 sm:py-3 px-3 bg-[#0C0E14] border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] text-white transition-all text-xs sm:text-sm font-mono text-left" dir="ltr" />
                  </div>
                  {/* Reference Doc */}
                  <div>
                    <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5 truncate">{t.labels.refDoc}</label>
                    <input type="text" name="referenceDoc" placeholder={t.labels.refDocPH} className="w-full py-2.5 sm:py-3 px-3 bg-[#0C0E14] border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] text-white transition-all text-xs sm:text-sm" />
                  </div>
                </div>

                <button type="submit" disabled={isPending} className="w-full py-3 mt-2 bg-[#00C896] text-[#0C0E14] font-black text-xs sm:text-sm rounded-lg hover:bg-[#00a87d] transition-all disabled:opacity-50 shadow-[0_0_15px_rgba(0,200,150,0.2)] flex justify-center items-center gap-2">
                  {isPending ? <><Loader2 size={16} className="animate-spin" /> {t.saving}</> : t.btn}
                </button>
              </form>
            </div>
          </div>

          {/* Transactions History Table */}
          <div className="lg:col-span-2">
            <div className="bg-[#11141D]/80 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg h-full flex flex-col">
              
              {transactions.length === 0 ? (
                <div className="flex-1 p-10 sm:p-16 text-center flex flex-col items-center justify-center min-h-[300px]">
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                    <ArrowRightLeft size={32} className="text-slate-500 opacity-50" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{t.table.emptyTitle}</h3>
                  <p className="text-slate-400 text-xs sm:text-sm max-w-sm">{t.table.emptyDesc}</p>
                </div>
              ) : (
                <div className="overflow-x-auto custom-scrollbar flex-1">
                  <table className="w-full text-start text-xs sm:text-sm min-w-[700px]">
                    <thead className="bg-white/5 text-slate-400 border-b border-white/10 uppercase tracking-wider text-[10px] sm:text-xs">
                      <tr>
                        <th className="px-5 py-4 font-bold">{t.table.type}</th>
                        <th className="px-5 py-4 font-bold">{t.table.item}</th>
                        <th className="px-5 py-4 font-bold">{t.table.warehouse}</th>
                        <th className="px-5 py-4 font-bold">{t.table.qty}</th>
                        <th className="px-5 py-4 font-bold">{t.table.ref}</th>
                        <th className="px-5 py-4 font-bold">{t.table.date}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-slate-300">
                      {transactions.map((tx) => (
                        <tr key={tx.id} className="hover:bg-white/5 transition-colors group">
                          
                          {/* Transaction Type Badge */}
                          <td className="px-5 py-3">
                            {tx.type === "IN" ? (
                              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md shadow-inner">
                                <ArrowDownRight size={12} /> {t.labels.typeIn.split(' ')[0]}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-red-400 bg-red-500/10 border border-red-500/20 px-2.5 py-1 rounded-md shadow-inner">
                                <ArrowUpRight size={12} /> {t.labels.typeOut.split(' ')[0]}
                              </span>
                            )}
                          </td>
                          
                          {/* Item Name */}
                          <td className="px-5 py-3 font-bold text-white">
                            {tx.item.name}
                          </td>
                          
                          {/* Warehouse */}
                          <td className="px-5 py-3 text-slate-400">
                            {tx.warehouse.name}
                          </td>
                          
                          {/* Quantity */}
                          <td className="px-5 py-3">
                            <span className="font-mono font-bold text-white bg-white/5 px-2 py-0.5 rounded border border-white/5">
                              {tx.quantity}
                            </span>
                            <span className="text-[10px] text-slate-500 ml-1.5 mr-1.5">{tx.item.uom}</span>
                          </td>
                          
                          {/* Reference Doc */}
                          <td className="px-5 py-3">
                            {tx.referenceDoc ? (
                              <div className="flex items-center gap-1.5 text-slate-400 bg-[#0C0E14] px-2 py-1 rounded-md border border-white/5 w-fit">
                                <FileText size={12} className="text-[#00C896]"/>
                                <span className="font-mono text-[10px]">{tx.referenceDoc}</span>
                              </div>
                            ) : (
                              <span className="text-slate-600">-</span>
                            )}
                          </td>
                          
                          {/* Date */}
                          <td className="px-5 py-3 text-slate-400 font-mono text-[11px]" dir="ltr">
                            {tx.createdAt}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}