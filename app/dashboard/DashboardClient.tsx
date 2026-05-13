"use client";

import { useState } from "react";
import { Building2, Package, ArrowRightLeft, Languages, Activity, ArrowDownRight, ArrowUpRight, LayoutDashboard } from "lucide-react";

interface DashboardStats {
  warehouses: number;
  items: number;
  transactions: number;
}

interface RecentTransaction {
  id: string;
  type: string;
  item: string;
  warehouse: string;
  quantity: number;
  date: string;
}

interface DashboardClientProps {
  stats: DashboardStats;
  recentTransactions: RecentTransaction[];
}

export default function DashboardClient({ stats, recentTransactions }: DashboardClientProps) {
  const [lang, setLang] = useState<'ar' | 'en'>('en');

  const content = {
    ar: {
      dir: "rtl" as const,
      font: "font-cairo",
      title: "نظرة عامة على النظام",
      subtitle: "ملخص سريع لنشاط المصنع وحالة المخزون والحركات",
      cards: {
        warehouses: "إجمالي المستودعات",
        items: "المواد الخام والأصناف",
        transactions: "إجمالي الحركات",
      },
      tableTitle: "أحدث الحركات المخزنية",
      table: {
        type: "النوع",
        item: "الصنف",
        warehouse: "المستودع",
        qty: "الكمية",
        date: "التاريخ",
        empty: "لا توجد حركات حديثة مسجلة"
      },
      types: {
        IN: "إضافة",
        OUT: "صرف"
      }
    },
    en: {
      dir: "ltr" as const,
      font: "font-sans",
      title: "Dashboard Overview",
      subtitle: "Quick summary of factory activity, inventory status, and transactions",
      cards: {
        warehouses: "Total Warehouses",
        items: "Raw Materials & Items",
        transactions: "Total Transactions",
      },
      tableTitle: "Recent Inventory Transactions",
      table: {
        type: "Type",
        item: "Item",
        warehouse: "Warehouse",
        qty: "Quantity",
        date: "Date",
        empty: "No recent transactions recorded"
      },
      types: {
        IN: "Stock IN",
        OUT: "Stock OUT"
      }
    }
  };

  const t = content[lang];
  const isAr = lang === 'ar';

  return (
    <div className={`min-h-dvh bg-[#05060A] text-slate-300 p-4 sm:p-6 md:p-8 lg:p-10 relative overflow-hidden ${t.font}`} dir={t.dir}>
      
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-size-[3rem_3rem]"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#00E5AA]/10 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-teal-900/20 blur-[120px]"></div>
      </div>

      <button 
        onClick={() => setLang(isAr ? 'en' : 'ar')} 
        className={`absolute top-4 sm:top-6 md:top-8 ${isAr ? 'left-4 sm:left-6 md:left-8' : 'right-4 sm:right-6 md:right-8'} z-20 flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-bold hover:bg-white/10 hover:border-white/20 transition-all backdrop-blur-md`}
      >
        <Languages size={14} /> {isAr ? 'EN' : 'عربي'}
      </button>

      <div className="relative z-10 max-w-7xl mx-auto pt-10 sm:pt-4">
        
        <div className="mb-8 sm:mb-12 text-center sm:text-start">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-3 flex items-center justify-center sm:justify-start gap-4 tracking-tight">
            <div className="w-12 h-12 bg-linear-to-br from-[#00E5AA]/20 to-[#00E5AA]/5 border border-[#00E5AA]/30 rounded-xl flex items-center justify-center text-[#00E5AA] shadow-[0_0_20px_rgba(0,229,170,0.15)]">
              <LayoutDashboard size={24} />
            </div>
            {t.title}
          </h1>
          <p className="text-slate-400 text-sm font-medium">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-10">
          
          <div className="bg-[#11141D]/80 backdrop-blur-2xl border border-white/10 p-6 sm:p-8 rounded-4xl shadow-xl flex items-center justify-between group hover:border-[#00E5AA]/30 transition-all duration-500 hover:-translate-y-1">
            <div>
              <p className="text-slate-400 text-sm font-bold mb-2 uppercase tracking-wide">{t.cards.warehouses}</p>
              <h3 className="text-4xl sm:text-5xl font-black text-white font-mono group-hover:text-[#00E5AA] transition-colors tracking-tighter">{stats.warehouses}</h3>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-[#00E5AA]/10 border border-[#00E5AA]/20 flex items-center justify-center text-[#00E5AA] shadow-inner group-hover:scale-110 transition-transform duration-500">
              <Building2 size={28} />
            </div>
          </div>

          <div className="bg-[#11141D]/80 backdrop-blur-2xl border border-white/10 p-6 sm:p-8 rounded-4xl shadow-xl flex items-center justify-between group hover:border-blue-500/30 transition-all duration-500 hover:-translate-y-1">
            <div>
              <p className="text-slate-400 text-sm font-bold mb-2 uppercase tracking-wide">{t.cards.items}</p>
              <h3 className="text-4xl sm:text-5xl font-black text-white font-mono group-hover:text-blue-400 transition-colors tracking-tighter">{stats.items}</h3>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shadow-inner group-hover:scale-110 transition-transform duration-500">
              <Package size={28} />
            </div>
          </div>

          <div className="bg-[#11141D]/80 backdrop-blur-2xl border border-white/10 p-6 sm:p-8 rounded-4xl shadow-xl flex items-center justify-between group hover:border-purple-500/30 transition-all duration-500 hover:-translate-y-1">
            <div>
              <p className="text-slate-400 text-sm font-bold mb-2 uppercase tracking-wide">{t.cards.transactions}</p>
              <h3 className="text-4xl sm:text-5xl font-black text-white font-mono group-hover:text-purple-400 transition-colors tracking-tighter">{stats.transactions}</h3>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shadow-inner group-hover:scale-110 transition-transform duration-500">
              <ArrowRightLeft size={28} />
            </div>
          </div>

        </div>

        <div className="bg-[#11141D]/80 backdrop-blur-2xl border border-white/10 rounded-4xl overflow-hidden shadow-xl">
          {/* تم تعديل الكلاس هنا ليصبح bg-white/5 بدلاً من القيمة المخصصة */}
          <div className="px-6 sm:px-8 py-6 border-b border-white/5 flex items-center gap-3 bg-white/5">
            <Activity className="text-[#00E5AA]" size={22} />
            <h2 className="text-xl font-bold text-white tracking-tight">{t.tableTitle}</h2>
          </div>
          
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-start text-sm min-w-175">
              <thead className="text-slate-400 border-b border-white/5 uppercase tracking-wider text-xs">
                <tr>
                  <th className="px-6 sm:px-8 py-5 font-bold">{t.table.type}</th>
                  <th className="px-6 sm:px-8 py-5 font-bold">{t.table.item}</th>
                  <th className="px-6 sm:px-8 py-5 font-bold">{t.table.warehouse}</th>
                  <th className="px-6 sm:px-8 py-5 font-bold">{t.table.qty}</th>
                  <th className="px-6 sm:px-8 py-5 font-bold">{t.table.date}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                {recentTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-20 text-center text-slate-500">
                      <div className="flex flex-col items-center justify-center gap-4">
                        <Activity size={40} className="opacity-20" />
                        <span className="font-medium text-sm md:text-base">{t.table.empty}</span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  recentTransactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-white/5 transition-colors group">
                      <td className="px-6 sm:px-8 py-5">
                        {tx.type === "IN" ? (
                          <span className="inline-flex items-center gap-2 text-xs font-bold text-[#00E5AA] bg-[#05060A] border border-[#00E5AA]/20 px-3 py-1.5 rounded-lg shadow-inner">
                            <ArrowDownRight size={16} /> {t.types.IN}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-2 text-xs font-bold text-red-400 bg-[#05060A] border border-red-500/20 px-3 py-1.5 rounded-lg shadow-inner">
                            <ArrowUpRight size={16} /> {t.types.OUT}
                          </span>
                        )}
                      </td>
                      <td className="px-6 sm:px-8 py-5 font-bold text-white text-base">{tx.item}</td>
                      <td className="px-6 sm:px-8 py-5 text-slate-400 font-medium">{tx.warehouse}</td>
                      <td className="px-6 sm:px-8 py-5 font-mono font-black text-white text-base tracking-tight">
                        {tx.type === "IN" ? <span className="text-[#00E5AA]">+</span> : <span className="text-red-400">-</span>}{tx.quantity}
                      </td>
                      <td className="px-6 sm:px-8 py-5 text-slate-500 font-mono text-xs md:text-sm font-semibold" dir="ltr">{tx.date}</td>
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