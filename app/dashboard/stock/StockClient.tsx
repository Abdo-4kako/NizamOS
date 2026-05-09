"use client";

import { useState } from "react";
import { ClipboardList, AlertCircle, Languages, Package, MapPin, Hash } from "lucide-react";

// تعريف أنواع البيانات المستقبلة من السيرفر
interface WarehouseBalance {
  name: string;
  balance: number;
}

interface StockItem {
  id: string;
  name: string;
  sku: string;
  uom: string;
  totalBalance: number;
  warehouses: WarehouseBalance[];
}

interface StockClientProps {
  stockData?: StockItem[]; // جعلناها اختيارية لتجنب الأخطاء
}

// إعطاء قيمة افتراضية [] لحماية الصفحة من السقوط
export default function StockClient({ stockData = [] }: StockClientProps) {
  // اللغة الافتراضية الإنجليزية
  const [lang, setLang] = useState<'ar' | 'en'>('en');

  const content = {
    ar: {
      dir: "rtl" as const,
      font: "font-cairo",
      title: "جرد المخازن والأرصدة",
      subtitle: "متابعة الكميات الحالية لكل مادة خام داخل المستودعات بدقة",
      table: {
        sku: "كود الصنف (SKU)",
        name: "اسم الصنف / المادة",
        total: "الرصيد الإجمالي",
        distribution: "التوزيع على المستودعات",
        empty: "لا توجد أرصدة حتى الآن",
        noStock: "لا يوجد رصيد"
      }
    },
    en: {
      dir: "ltr" as const,
      font: "font-sans",
      title: "Inventory & Stock Balances",
      subtitle: "Track current raw material quantities accurately across all warehouses",
      table: {
        sku: "SKU Code",
        name: "Item / Material Name",
        total: "Total Balance",
        distribution: "Warehouse Distribution",
        empty: "No stock records available yet",
        noStock: "Out of stock"
      }
    }
  };

  const t = content[lang];
  const isAr = lang === 'ar';

  return (
    <div className={`min-h-[100dvh] bg-[#0C0E14] text-slate-300 p-4 sm:p-6 md:p-8 lg:p-10 relative overflow-hidden ${t.font}`} dir={t.dir}>
      
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#00C896]/10 blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[100px]"></div>
      </div>

      {/* Language Toggle Button */}
      <button 
        onClick={() => setLang(isAr ? 'en' : 'ar')} 
        className={`absolute top-4 sm:top-6 md:top-8 ${isAr ? 'left-4 sm:left-6 md:left-8' : 'right-4 sm:right-6 md:right-8'} z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] sm:text-xs font-bold hover:bg-white/10 transition-colors backdrop-blur-md`}
      >
        <Languages size={14} /> {isAr ? 'EN' : 'عربي'}
      </button>

      <div className="relative z-10 max-w-7xl mx-auto pt-10 sm:pt-4">
        
        {/* Header Section */}
        <div className="mb-8 sm:mb-10 text-center sm:text-start">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-3 flex items-center justify-center sm:justify-start gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#00C896]/10 border border-[#00C896]/30 rounded-xl flex items-center justify-center text-[#00C896] shadow-[0_0_15px_rgba(0,200,150,0.2)]">
              <ClipboardList size={22} className="sm:w-6 sm:h-6" />
            </div>
            {t.title}
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm font-medium">{t.subtitle}</p>
        </div>

        {/* Main Table Card */}
        <div className="bg-[#11141D]/80 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-start text-xs sm:text-sm min-w-[700px]">
              <thead className="bg-white/5 text-slate-400 border-b border-white/10 uppercase tracking-wider text-[10px] sm:text-xs">
                <tr>
                  <th className="px-5 py-4 font-bold">{t.table.sku}</th>
                  <th className="px-5 py-4 font-bold">{t.table.name}</th>
                  <th className="px-5 py-4 font-bold">{t.table.total}</th>
                  <th className="px-5 py-4 font-bold">{t.table.distribution}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                {stockData.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-16 text-center text-slate-500 flex flex-col items-center justify-center w-full">
                      <Package size={32} className="mb-3 opacity-50" />
                      <span className="font-medium text-sm">{t.table.empty}</span>
                    </td>
                  </tr>
                ) : (
                  stockData.map((stock) => (
                    <tr key={stock.id} className="hover:bg-white/5 transition-colors group">
                      {/* SKU */}
                      <td className="px-5 py-4 font-mono text-slate-400 text-xs sm:text-sm">
                        <span className="flex items-center gap-1.5 bg-white/5 w-fit px-2 py-1 rounded-md border border-white/5">
                          <Hash size={12} className="text-[#00C896]" /> {stock.sku}
                        </span>
                      </td>
                      
                      {/* Name */}
                      <td className="px-5 py-4 font-bold text-white text-sm sm:text-base">
                        {stock.name}
                      </td>
                      
                      {/* Total Balance */}
                      <td className="px-5 py-4">
                        <div className="flex items-baseline gap-1.5">
                          <span className={`font-black text-xl sm:text-2xl font-mono ${stock.totalBalance <= 10 ? "text-red-400 drop-shadow-[0_0_8px_rgba(248,113,113,0.5)]" : "text-[#00C896] drop-shadow-[0_0_8px_rgba(0,200,150,0.5)]"}`}>
                            {stock.totalBalance}
                          </span>
                          <span className="text-[10px] sm:text-xs text-slate-500 font-medium">
                            {stock.uom}
                          </span>
                        </div>
                      </td>
                      
                      {/* Warehouses Distribution */}
                      <td className="px-5 py-4">
                        {stock.warehouses.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {stock.warehouses.map((w, idx) => (
                              <div key={idx} className="flex items-center gap-1.5 bg-[#0C0E14] border border-white/10 px-2.5 py-1.5 rounded-lg shadow-inner">
                                <MapPin size={12} className="text-slate-500" />
                                <span className="text-[10px] sm:text-xs text-slate-300 font-medium">{w.name}:</span>
                                <span className="text-[10px] sm:text-xs font-bold text-[#00C896] font-mono ml-0.5">{w.balance}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 text-[10px] sm:text-xs font-bold">
                            <AlertCircle size={14} /> {t.table.noStock}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}