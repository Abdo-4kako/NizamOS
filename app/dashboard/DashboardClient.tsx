"use client";

import { useState } from "react";
import { Building2, Package, ArrowRightLeft, Languages, Activity, ArrowDownRight, ArrowUpRight } from "lucide-react";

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
      title: "نظرة عامة على لوحة التحكم",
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
        <div className="mb-8 sm:mb-12 text-center sm:text-start">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-2">{t.title}</h1>
          <p className="text-slate-400 text-xs sm:text-sm font-medium">{t.subtitle}</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          
          {/* Warehouses Card */}
          <div className="bg-[#11141D]/80 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-lg flex items-center justify-between group hover:border-[#00C896]/30 transition-all duration-300">
            <div>
              <p className="text-slate-400 text-sm font-bold mb-1">{t.cards.warehouses}</p>
              <h3 className="text-4xl font-black text-white font-mono group-hover:text-[#00C896] transition-colors">{stats.warehouses}</h3>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-[#00C896]/10 border border-[#00C896]/20 flex items-center justify-center text-[#00C896]">
              <Building2 size={24} />
            </div>
          </div>

          {/* Items Card */}
          <div className="bg-[#11141D]/80 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-lg flex items-center justify-between group hover:border-blue-500/30 transition-all duration-300">
            <div>
              <p className="text-slate-400 text-sm font-bold mb-1">{t.cards.items}</p>
              <h3 className="text-4xl font-black text-white font-mono group-hover:text-blue-400 transition-colors">{stats.items}</h3>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <Package size={24} />
            </div>
          </div>

          {/* Transactions Card */}
          <div className="bg-[#11141D]/80 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-lg flex items-center justify-between group hover:border-purple-500/30 transition-all duration-300">
            <div>
              <p className="text-slate-400 text-sm font-bold mb-1">{t.cards.transactions}</p>
              <h3 className="text-4xl font-black text-white font-mono group-hover:text-purple-400 transition-colors">{stats.transactions}</h3>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <ArrowRightLeft size={24} />
            </div>
          </div>

        </div>

        {/* Recent Transactions Table */}
        <div className="bg-[#11141D]/80 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-lg">
          <div className="px-6 py-5 border-b border-white/10 flex items-center gap-3">
            <Activity className="text-[#00C896]" size={20} />
            <h2 className="text-lg font-bold text-white">{t.tableTitle}</h2>
          </div>
          
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-start text-sm min-w-[700px]">
              <thead className="bg-white/5 text-slate-400 border-b border-white/10 uppercase tracking-wider text-[10px] sm:text-xs">
                <tr>
                  <th className="px-6 py-4 font-bold">{t.table.type}</th>
                  <th className="px-6 py-4 font-bold">{t.table.item}</th>
                  <th className="px-6 py-4 font-bold">{t.table.warehouse}</th>
                  <th className="px-6 py-4 font-bold">{t.table.qty}</th>
                  <th className="px-6 py-4 font-bold">{t.table.date}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                {recentTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                      <div className="flex flex-col items-center justify-center">
                        <Package size={32} className="mb-3 opacity-50" />
                        <span className="font-medium text-sm">{t.table.empty}</span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  recentTransactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-white/5 transition-colors group">
                      <td className="px-6 py-4">
                        {tx.type === "IN" ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
                            <ArrowDownRight size={14} /> {t.types.IN}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 px-2.5 py-1 rounded-md">
                            <ArrowUpRight size={14} /> {t.types.OUT}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 font-bold text-white">{tx.item}</td>
                      <td className="px-6 py-4 text-slate-400">{tx.warehouse}</td>
                      <td className="px-6 py-4 font-mono font-bold text-white">
                        {tx.type === "IN" ? "+" : "-"}{tx.quantity}
                      </td>
                      <td className="px-6 py-4 text-slate-400 font-mono text-xs" dir="ltr">{tx.date}</td>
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