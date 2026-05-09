"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Package, 
  Building2, 
  ArrowRightLeft, 
  ClipboardList, 
  UserCog, 
  Contact2,
  Shield,
  ShoppingCart, // أيقونة المشتريات
  Languages // أيقونة تغيير اللغة
} from "lucide-react";
import LogoutButton from "./LogoutButton";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname(); 
  
  // اللغة الافتراضية هي الإنجليزية
  const [lang, setLang] = useState<'ar' | 'en'>('en');

  // محتوى القائمة باللغتين
  const content = {
    ar: {
      dir: "rtl" as const,
      font: "font-cairo",
      langText: "English",
      menu: [
        { name: "الرئيسية", href: "/dashboard", icon: LayoutDashboard },
        { name: "فواتير المشتريات", href: "/dashboard/purchases", icon: ShoppingCart }, // إضافة المشتريات
        { name: "المستودعات", href: "/dashboard/warehouses", icon: Building2 },
        { name: "المواد الخام", href: "/dashboard/items", icon: Package },
        { name: "الحركات المخزنية", href: "/dashboard/transactions", icon: ArrowRightLeft },
        { name: "جرد المخازن", href: "/dashboard/stock", icon: ClipboardList },
        { name: "الموردين", href: "/dashboard/suppliers", icon: Contact2 },
        { name: "فريق العمل", href: "/dashboard/team", icon: Shield },
        { name: "شؤون العاملين", href: "/dashboard/employees", icon: UserCog },
      ]
    },
    en: {
      dir: "ltr" as const,
      font: "font-sans",
      langText: "عربي",
      menu: [
        { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
        { name: "Purchases", href: "/dashboard/purchases", icon: ShoppingCart }, // Add Purchases
        { name: "Warehouses", href: "/dashboard/warehouses", icon: Building2 },
        { name: "Raw Materials", href: "/dashboard/items", icon: Package },
        { name: "Transactions", href: "/dashboard/transactions", icon: ArrowRightLeft },
        { name: "Stock Taking", href: "/dashboard/stock", icon: ClipboardList },
        { name: "Suppliers", href: "/dashboard/suppliers", icon: Contact2 },
        { name: "Team & Roles", href: "/dashboard/team", icon: Shield },
        { name: "Employees", href: "/dashboard/employees", icon: UserCog },
      ]
    }
  };

  const t = content[lang];
  const isAr = lang === 'ar';

  return (
    <div className={`flex min-h-[100dvh] bg-[#0C0E14] text-slate-300 w-full overflow-hidden ${t.font}`} dir={t.dir}>
      
      {/* Sidebar (القائمة الجانبية) */}
      <aside className={`w-64 bg-[#0C0E14] hidden lg:flex flex-col flex-shrink-0 z-50 border-white/10 ${isAr ? "border-l" : "border-r"}`}>
        
        {/* Logo Section */}
        <div className="h-20 border-b border-white/10 flex items-center px-6 gap-3 flex-shrink-0">
          <div className="w-9 h-9 bg-[#00C896]/10 border border-[#00C896]/30 rounded-xl flex items-center justify-center text-[#00C896] shadow-[0_0_15px_rgba(0,200,150,0.2)]">
            <Package size={20} />
          </div>
          <span className="font-black text-xl tracking-wider text-white font-tajawal">
            Nizam<span className="text-[#00C896]">OS</span>
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2 custom-scrollbar">
          {t.menu.map((item) => {
            const Icon = item.icon;
            // التحقق الدقيق من الـ Active State
            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname?.startsWith(item.href));

            return (
              <Link 
                key={item.href} 
                href={item.href} 
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-bold text-sm group
                  ${isActive 
                    ? "bg-[#00C896]/10 text-[#00C896] border border-[#00C896]/20 shadow-inner" 
                    : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                  }
                `}
              >
                <Icon 
                  size={18} 
                  className={`transition-colors ${isActive ? "text-[#00C896]" : "text-slate-500 group-hover:text-[#00C896]"}`} 
                />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions Section (Language + Logout) */}
        <div className="p-4 border-t border-white/10 flex-shrink-0 space-y-2">
          
          {/* زرار تغيير اللغة */}
          <button 
            onClick={() => setLang(isAr ? 'en' : 'ar')}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl transition-all duration-300 font-bold text-sm text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
          >
            <Languages size={18} className="text-slate-500" />
            <span>{t.langText}</span>
          </button>

          {/* زر تسجيل الخروج */}
          <LogoutButton />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-[100dvh] overflow-y-auto relative custom-scrollbar bg-[#0C0E14]">
        {children}
      </main>
      
    </div>
  );
}