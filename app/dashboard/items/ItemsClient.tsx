"use client";

import { useState, useTransition, useRef } from "react";
import { Package, Plus, Tag, Box, Hash, Layers, Languages, Loader2 } from "lucide-react";
import { ItemType } from "@prisma/client";

interface Item {
  id: string;
  name: string;
  sku: string;
  type: ItemType;
  uom: string;
}

interface ItemsClientProps {
  items?: Item[]; 
  // تعديل: خلينا الدالة ترجع Promise عشان نعرف نجحنا ولا لأ
  addItemAction: (formData: FormData) => Promise<{error?: string; success?: boolean}>;
}

export default function ItemsClient({ items = [], addItemAction }: ItemsClientProps) {
  const [lang, setLang] = useState<'ar' | 'en'>('en');
  const [isPending, startTransition] = useTransition();
  
  // إضافة Ref للتحكم في تفريغ الفورم
  const formRef = useRef<HTMLFormElement>(null);

  const content = {
    ar: {
      dir: "rtl" as const,
      font: "font-cairo",
      title: "إدارة المواد الخام والأصناف",
      subtitle: "أضف الأصناف، حدد أكوادها (SKU)، ووحدات القياس",
      addTitle: "إضافة صنف جديد",
      labels: {
        name: "اسم الصنف",
        namePH: "مثال: دقيق قمح درجة أولى",
        sku: "كود الصنف (SKU)",
        skuPH: "مثال: RM-001",
        type: "النوع",
        uom: "وحدة القياس",
        uomPH: "مثال: كجم، طن، لتر"
      },
      types: {
        RAW_MATERIAL: "مادة خام",
        FINISHED_GOOD: "منتج نهائي",
        SPARE_PART: "قطعة غيار"
      },
      btn: "حفظ الصنف",
      saving: "جاري الحفظ...",
      emptyTitle: "لا توجد أصناف حتى الآن",
      emptyDesc: "ابدأ بإضافة المواد الخام لتبدأ في إدارة مخزونك."
    },
    en: {
      dir: "ltr" as const,
      font: "font-sans",
      title: "Items & Raw Materials",
      subtitle: "Manage your inventory items, SKUs, and units of measure",
      addTitle: "Add New Item",
      labels: {
        name: "Item Name",
        namePH: "e.g. Premium Wheat Flour",
        sku: "SKU Code",
        skuPH: "e.g. RM-001",
        type: "Type",
        uom: "Unit of Measure",
        uomPH: "e.g. kg, ton, liter"
      },
      types: {
        RAW_MATERIAL: "Raw Material",
        FINISHED_GOOD: "Finished Good",
        SPARE_PART: "Spare Part"
      },
      btn: "Save Item",
      saving: "Saving...",
      emptyTitle: "No items found yet",
      emptyDesc: "Start by adding raw materials to manage your inventory."
    }
  };

  const t = content[lang];
  const isAr = lang === 'ar';

  const handleAddItem = (formData: FormData) => {
    startTransition(async () => {
      const result = await addItemAction(formData);
      
      if (result?.error) {
        alert("فشل الحفظ ❌: \n" + result.error);
      } else if (result?.success) {
        formRef.current?.reset(); // تفريغ الفورم بعد النجاح
      }
    });
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "RAW_MATERIAL": return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
      case "FINISHED_GOOD": return "text-blue-400 bg-blue-400/10 border-blue-400/20";
      case "SPARE_PART": return "text-yellow-400 bg-yellow-400/10 border-yellow-400/20";
      default: return "text-slate-400 bg-slate-400/10 border-slate-400/20";
    }
  };

  return (
    <div className={`min-h-[100dvh] bg-[#0C0E14] text-slate-300 p-4 sm:p-6 md:p-8 lg:p-10 relative overflow-hidden ${t.font}`} dir={t.dir}>
      
      {/* 1. Abstract Noise Texture Overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.02] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

      {/* 2. Abstract Glow Orbs & Grid Pattern */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[60%] md:w-[40%] h-[50%] rounded-full bg-[#00C896]/10 blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] md:w-[40%] h-[50%] rounded-full bg-blue-600/10 blur-[100px]"></div>
      </div>

      {/* Language Toggle */}
      <button 
        onClick={() => setLang(isAr ? 'en' : 'ar')} 
        className={`absolute top-4 sm:top-6 md:top-8 ${isAr ? 'left-4 sm:left-6 md:left-8' : 'right-4 sm:right-6 md:right-8'} z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] sm:text-xs font-bold hover:bg-white/10 transition-colors backdrop-blur-md text-slate-300 selection:bg-[#00C896]`}
      >
        <Languages size={14} /> {isAr ? 'EN' : 'عربي'}
      </button>

      <div className="relative z-10 max-w-7xl mx-auto pt-10 sm:pt-4 selection:bg-[#00C896] selection:text-[#0C0E14]">
        
        {/* Header */}
        <div className="mb-8 sm:mb-10 text-center sm:text-start">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-2 flex items-center justify-center sm:justify-start gap-3">
            <div className="w-10 h-10 sm:w-11 sm:h-11 bg-[#00C896]/10 border border-[#00C896]/30 rounded-xl flex items-center justify-center text-[#00C896] shadow-[0_0_15px_rgba(0,200,150,0.2)] flex-shrink-0">
              <Package size={22} className="sm:size-6" />
            </div>
            {t.title}
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm md:text-base font-medium max-w-xl mx-auto sm:mx-0">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          
          {/* Add Form */}
          <div className="lg:col-span-1">
            <div className="bg-[#11141D]/80 backdrop-blur-xl border border-white/10 p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-lg sticky top-6 z-20">
              <h2 className="text-lg sm:text-xl font-bold mb-5 sm:mb-6 text-white flex items-center gap-2">
                <Plus size={18} className="text-[#00C896]"/> {t.addTitle}
              </h2>
              
              {/* ربطنا الفورم بالـ Ref هنا */}
              <form ref={formRef} action={handleAddItem} className="space-y-4">
                {/* Item Name */}
                <div>
                  <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.name}</label>
                  <div className="relative">
                    <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                      <Box size={16} />
                    </div>
                    <input type="text" name="name" required placeholder={t.labels.namePH} className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm`} />
                  </div>
                </div>
                
                {/* SKU */}
                <div>
                  <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.sku}</label>
                  <div className="relative">
                    <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                      <Hash size={16} />
                    </div>
                    <input type="text" name="sku" required placeholder={t.labels.skuPH} className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm text-left`} dir="ltr" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {/* Type */}
                  <div>
                    <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.type}</label>
                    <div className="relative">
                      <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-2.5' : 'left-0 pl-2.5'} flex items-center pointer-events-none text-slate-500`}>
                        <Layers size={14} />
                      </div>
                      <select name="type" className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-8 pl-2' : 'pl-8 pr-2'} bg-[#11141D] border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] text-white transition-all text-xs sm:text-sm appearance-none`}>
                        <option value="RAW_MATERIAL">{t.types.RAW_MATERIAL}</option>
                        <option value="FINISHED_GOOD">{t.types.FINISHED_GOOD}</option>
                        <option value="SPARE_PART">{t.types.SPARE_PART}</option>
                      </select>
                    </div>
                  </div>
                  {/* UOM */}
                  <div>
                    <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.uom}</label>
                    <input type="text" name="uom" required placeholder={t.labels.uomPH} className="w-full py-2.5 sm:py-3 px-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm" />
                  </div>
                </div>

                <button type="submit" disabled={isPending} className="w-full py-3 mt-2 bg-[#00C896] text-[#0C0E14] font-black text-xs sm:text-sm rounded-lg hover:bg-[#00a87d] transition-all disabled:opacity-50 shadow-[0_0_15px_rgba(0,200,150,0.2)] hover:shadow-[0_0_20px_rgba(0,200,150,0.4)] flex justify-center items-center gap-2">
                  {isPending ? <><Loader2 size={16} className="animate-spin" /> {t.saving}</> : t.btn}
                </button>
              </form>
            </div>
          </div>

          {/* Items Grid Display */}
          <div className="lg:col-span-2">
            {items.length === 0 ? (
              <div className="bg-[#11141D]/40 backdrop-blur-xl border border-dashed border-white/10 rounded-2xl sm:rounded-3xl p-10 sm:p-16 text-center flex flex-col items-center justify-center h-full min-h-[300px] z-10 relative">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 border border-white/10">
                  <Box size={32} className="text-slate-500 opacity-50" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{t.emptyTitle}</h3>
                <p className="text-slate-400 text-xs sm:text-sm max-w-sm font-medium">{t.emptyDesc}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {items.map((item) => (
                  <div key={item.id} className="bg-[#11141D]/80 backdrop-blur-xl border border-white/5 hover:border-[#00C896]/30 transition-all duration-300 rounded-2xl p-5 group shadow-lg hover:shadow-[0_0_20px_rgba(0,200,150,0.1)] hover:-translate-y-1">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-10 h-10 bg-white/5 text-slate-400 rounded-lg flex items-center justify-center group-hover:bg-[#00C896]/10 group-hover:text-[#00C896] transition-colors border border-white/5 group-hover:border-[#00C896]/30">
                        <Tag size={18} />
                      </div>
                      <span className={`px-2.5 py-1 rounded-md text-[9px] sm:text-[10px] font-bold border shadow-inner ${getTypeColor(item.type)}`}>
                        {t.types[item.type]}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white mb-1 line-clamp-1 group-hover:text-[#00C896] transition-colors">{item.name}</h3>
                    
                    <div className="flex flex-col gap-2.5 mt-4 pt-4 border-t border-white/5">
                      <div className="flex justify-between items-center text-xs sm:text-sm font-medium">
                        <span className="text-slate-400 flex items-center gap-1.5"><Hash size={12}/> SKU:</span>
                        <span className="font-mono text-white bg-white/5 px-2 py-0.5 rounded border border-white/5 text-sm sm:text-base group-hover:text-emerald-400 transition-colors">{item.sku}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs sm:text-sm font-medium">
                        <span className="text-slate-400">{t.labels.uom}:</span>
                        <span className="text-white font-medium bg-[#0C0E14] px-2 py-0.5 rounded border border-white/5 group-hover:text-emerald-400 transition-colors">{item.uom}</span>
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