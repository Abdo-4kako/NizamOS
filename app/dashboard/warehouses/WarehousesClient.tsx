"use client";

import { useState, useTransition, useRef } from "react";
import { Building2, MapPin, Plus, Languages, Loader2, Warehouse } from "lucide-react";

interface WarehouseData {
  id: string;
  name: string;
  location: string | null;
}

interface WarehousesClientProps {
  warehouses?: WarehouseData[]; 
  // التعديل: خلينا الدالة ترجع Promise عشان نعرف نتيجة الحفظ
  addAction: (formData: FormData) => Promise<{error?: string; success?: boolean}>;
}

export default function WarehousesClient({ warehouses = [], addAction }: WarehousesClientProps) {
  const [lang, setLang] = useState<'ar' | 'en'>('en');
  const [isPending, startTransition] = useTransition();
  
  // إضافة Ref عشان نقدر نفضي الفورم بعد الحفظ
  const formRef = useRef<HTMLFormElement>(null);

  const content = {
    ar: {
      dir: "rtl" as const,
      font: "font-cairo",
      title: "إدارة المستودعات",
      subtitle: "أضف وتحكم في أماكن تخزين المواد الخام والمنتجات",
      addTitle: "إضافة مستودع جديد",
      labels: {
        name: "اسم المستودع",
        namePH: "مثال: المستودع الرئيسي",
        location: "الموقع / العنوان (اختياري)",
        locationPH: "مثال: المنطقة الصناعية، بلوك 4",
      },
      btn: "حفظ المستودع",
      saving: "جاري الحفظ...",
      emptyTitle: "لا توجد مستودعات حتى الآن",
      emptyDesc: "قم بإضافة أول مستودع لك لتبدأ في إدارة وتوزيع مخزونك.",
      noLocation: "لم يتم تحديد الموقع"
    },
    en: {
      dir: "ltr" as const,
      font: "font-sans",
      title: "Warehouse Management",
      subtitle: "Add and manage storage locations for raw materials and products",
      addTitle: "Add New Warehouse",
      labels: {
        name: "Warehouse Name",
        namePH: "e.g. Main Warehouse",
        location: "Location / Address (Optional)",
        locationPH: "e.g. Industrial Zone, Block 4",
      },
      btn: "Save Warehouse",
      saving: "Saving...",
      emptyTitle: "No warehouses found",
      emptyDesc: "Add your first warehouse to start managing and distributing your inventory.",
      noLocation: "Location not specified"
    }
  };

  const t = content[lang];
  const isAr = lang === 'ar';

  const handleAddWarehouse = (formData: FormData) => {
    startTransition(async () => {
      const result = await addAction(formData);
      
      if (result?.error) {
        alert("فشل الحفظ ❌: \n" + result.error);
      } else if (result?.success) {
        formRef.current?.reset(); // تفريغ الفورم بمجرد النجاح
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
              <Building2 size={20} />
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
              
              {/* ربط الفورم بالـ Ref هنا */}
              <form ref={formRef} action={handleAddWarehouse} className="space-y-4">
                <div>
                  <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.name}</label>
                  <div className="relative">
                    <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                      <Warehouse size={16} />
                    </div>
                    <input type="text" name="name" required placeholder={t.labels.namePH} className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm`} />
                  </div>
                </div>
                
                <div>
                  <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.location}</label>
                  <div className="relative">
                    <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                      <MapPin size={16} />
                    </div>
                    <input type="text" name="location" placeholder={t.labels.locationPH} className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm`} />
                  </div>
                </div>

                <button type="submit" disabled={isPending} className="w-full py-3 mt-2 bg-[#00C896] text-[#0C0E14] font-black text-xs sm:text-sm rounded-lg hover:bg-[#00a87d] transition-all disabled:opacity-50 shadow-[0_0_15px_rgba(0,200,150,0.2)] hover:shadow-[0_0_20px_rgba(0,200,150,0.4)] flex justify-center items-center gap-2">
                  {isPending ? <><Loader2 size={16} className="animate-spin" /> {t.saving}</> : t.btn}
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2">
            {(!warehouses || warehouses.length === 0) ? (
              <div className="bg-[#11141D]/40 backdrop-blur-xl border border-dashed border-white/10 rounded-2xl sm:rounded-3xl p-10 sm:p-16 text-center flex flex-col items-center justify-center h-full min-h-[300px]">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                  <Building2 size={32} className="text-slate-500 opacity-50" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{t.emptyTitle}</h3>
                <p className="text-slate-400 text-xs sm:text-sm max-w-sm">{t.emptyDesc}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {warehouses.map((warehouse) => (
                  <div key={warehouse.id} className="bg-[#11141D]/80 backdrop-blur-xl border border-white/5 hover:border-[#00C896]/30 transition-all duration-300 rounded-2xl p-5 shadow-lg group hover:shadow-[0_0_20px_rgba(0,200,150,0.1)]">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-10 h-10 bg-[#00C896]/10 text-[#00C896] border border-[#00C896]/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Building2 size={18} />
                      </div>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white mb-3 line-clamp-1">{warehouse.name}</h3>
                    
                    <div className="flex items-center gap-2 pt-3 border-t border-white/5 text-xs sm:text-sm text-slate-400">
                      <MapPin size={14} className={warehouse.location ? "text-[#00C896]" : "text-slate-500"} />
                      <span className="truncate">{warehouse.location || <span className="italic opacity-60">{t.noLocation}</span>}</span>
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