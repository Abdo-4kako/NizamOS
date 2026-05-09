"use client";

import { useState, useTransition, useRef } from "react";
import { Users, Plus, Phone, Mail, Building2, Languages, Loader2, Contact } from "lucide-react";

interface Supplier {
  id: string;
  name: string;
  phone: string | null;
  email: string | null;
}

interface SuppliersClientProps {
  suppliers: Supplier[]; 
  addAction: (formData: FormData) => Promise<{error?: string; success?: boolean}>; // حدثنا النوع هنا
}

export default function SuppliersClient({ suppliers = [], addAction }: SuppliersClientProps) {
  const [lang, setLang] = useState<'ar' | 'en'>('en');
  const [isPending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  const content = {
    ar: {
      dir: "rtl" as const,
      font: "font-cairo",
      title: "إدارة الموردين",
      subtitle: "سجل بيانات الشركات والأشخاص الذين تشتري منهم المواد الخام",
      addTitle: "إضافة مورد جديد",
      labels: {
        name: "اسم المورد / الشركة",
        namePH: "مثال: شركة النور للتوريدات",
        phone: "رقم الهاتف",
        phonePH: "مثال: +201000000000",
        email: "البريد الإلكتروني",
        emailPH: "مثال: info@company.com",
      },
      btn: "حفظ المورد",
      saving: "جاري الحفظ...",
      emptyTitle: "لا يوجد موردين حتى الآن",
      emptyDesc: "ابدأ بإضافة بيانات الموردين لتسهيل دورة المشتريات.",
      unregistered: "غير مسجل"
    },
    en: {
      dir: "ltr" as const,
      font: "font-sans",
      title: "Suppliers Management",
      subtitle: "Register companies and vendors supplying your raw materials",
      addTitle: "Add New Supplier",
      labels: {
        name: "Supplier / Company Name",
        namePH: "e.g. Apex Supplies Ltd.",
        phone: "Phone Number",
        phonePH: "e.g. +1234567890",
        email: "Email Address",
        emailPH: "e.g. contact@apex.com",
      },
      btn: "Save Supplier",
      saving: "Saving...",
      emptyTitle: "No suppliers found",
      emptyDesc: "Start adding supplier details to streamline your procurement cycle.",
      unregistered: "Not registered"
    }
  };

  const t = content[lang];
  const isAr = lang === 'ar';

  const handleAddSupplier = (formData: FormData) => {
    startTransition(async () => {
      const result = await addAction(formData);
      
      if (result?.error) {
        // لو في مشكلة هتظهرلك الرسالة دي على الشاشة
        alert("فشل الحفظ ❌: \n" + result.error);
      } else if (result?.success) {
        // لو نجح هيفضي الفورم
        formRef.current?.reset();
      }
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

      <button 
        onClick={() => setLang(isAr ? 'en' : 'ar')} 
        className={`absolute top-4 sm:top-6 md:top-8 ${isAr ? 'left-4 sm:left-6 md:left-8' : 'right-4 sm:right-6 md:right-8'} z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] sm:text-xs font-bold hover:bg-white/10 transition-colors backdrop-blur-md`}
      >
        <Languages size={14} /> {isAr ? 'EN' : 'عربي'}
      </button>

      <div className="relative z-10 max-w-7xl mx-auto pt-10 sm:pt-4">
        
        <div className="mb-8 sm:mb-10 text-center sm:text-start">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-2 flex items-center justify-center sm:justify-start gap-3">
            <div className="w-10 h-10 bg-[#00C896]/10 border border-[#00C896]/30 rounded-xl flex items-center justify-center text-[#00C896] shadow-[0_0_15px_rgba(0,200,150,0.2)]">
              <Users size={20} />
            </div>
            {t.title}
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm font-medium">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          
          <div className="lg:col-span-1">
            <div className="bg-[#11141D]/80 backdrop-blur-xl border border-white/10 p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-lg sticky top-6">
              <h2 className="text-lg sm:text-xl font-bold mb-5 sm:mb-6 text-white flex items-center gap-2">
                <Plus size={18} className="text-[#00C896]"/> {t.addTitle}
              </h2>
              
              <form ref={formRef} action={handleAddSupplier} className="space-y-4">
                <div>
                  <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.name}</label>
                  <div className="relative">
                    <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                      <Building2 size={16} />
                    </div>
                    <input type="text" name="name" required placeholder={t.labels.namePH} className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm`} />
                  </div>
                </div>
                
                <div>
                  <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.phone}</label>
                  <div className="relative">
                    <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                      <Phone size={16} />
                    </div>
                    <input type="tel" name="phone" placeholder={t.labels.phonePH} className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm text-left`} dir="ltr" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.email}</label>
                  <div className="relative">
                    <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                      <Mail size={16} />
                    </div>
                    <input type="email" name="email" placeholder={t.labels.emailPH} className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm text-left`} dir="ltr" />
                  </div>
                </div>

                <button type="submit" disabled={isPending} className="w-full py-3 mt-2 bg-[#00C896] text-[#0C0E14] font-black text-xs sm:text-sm rounded-lg hover:bg-[#00a87d] transition-all disabled:opacity-50 shadow-[0_0_15px_rgba(0,200,150,0.2)] flex justify-center items-center gap-2">
                  {isPending ? <><Loader2 size={16} className="animate-spin" /> {t.saving}</> : t.btn}
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2">
            {suppliers.length === 0 ? (
              <div className="bg-[#11141D]/40 backdrop-blur-xl border border-dashed border-white/10 rounded-2xl sm:rounded-3xl p-10 sm:p-16 text-center flex flex-col items-center justify-center h-full min-h-[300px]">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                  <Contact size={32} className="text-slate-500" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{t.emptyTitle}</h3>
                <p className="text-slate-400 text-xs sm:text-sm max-w-sm">{t.emptyDesc}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {suppliers.map((supplier) => (
                  <div key={supplier.id} className="bg-[#11141D]/80 backdrop-blur-xl border border-white/5 hover:border-[#00C896]/30 transition-all duration-300 rounded-2xl p-5 group shadow-lg hover:shadow-[0_0_20px_rgba(0,200,150,0.1)]">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-10 h-10 bg-white/5 text-slate-400 rounded-lg flex items-center justify-center group-hover:bg-[#00C896]/10 group-hover:text-[#00C896] transition-colors border border-white/5">
                        <Building2 size={18} />
                      </div>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white mb-4 line-clamp-1">{supplier.name}</h3>
                    
                    <div className="flex flex-col gap-3 pt-4 border-t border-white/5">
                      <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-400">
                        <div className="w-6 h-6 rounded bg-[#0C0E14] flex items-center justify-center border border-white/5">
                           <Phone size={12} className="text-[#00C896]" />
                        </div>
                        <span dir="ltr" className="font-mono">{supplier.phone || <span className="font-sans text-slate-600">{t.unregistered}</span>}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-400">
                        <div className="w-6 h-6 rounded bg-[#0C0E14] flex items-center justify-center border border-white/5">
                           <Mail size={12} className="text-[#00C896]" />
                        </div>
                        <span className="truncate">{supplier.email || <span className="text-slate-600">{t.unregistered}</span>}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}