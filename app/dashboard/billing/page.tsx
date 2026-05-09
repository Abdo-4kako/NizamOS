"use client";

import { useState } from "react";
import { CreditCard, CheckCircle2, Zap, Languages, ArrowRight, ArrowLeft } from "lucide-react";

export default function BillingPage() {
  const [lang, setLang] = useState<'ar' | 'en'>('en');

  const content = {
    ar: {
      dir: "rtl" as const,
      font: "font-cairo",
      title: "الاشتراك والمدفوعات",
      subtitle: "إدارة باقة حسابك والوصول للمميزات المتقدمة",
      currentPlan: "الباقة الحالية: تجريبية (Free)",
      trialWarning: "باقي 12 يوم على انتهاء الفترة التجريبية. قم بالترقية لضمان استمرار الخدمة.",
      upgradeBtn: "ترقية الحساب الآن",
      paymentDetails: "تفاصيل الدفع",
      noCard: "لا توجد بطاقة مسجلة حالياً",
      whyUpgrade: "لماذا الترقية؟",
      features: [
        "إضافة عدد غير محدود من الموظفين والموردين",
        "تتبع غير محدود لحركات المخازن والمبيعات",
        "تقارير متقدمة وتحليلات ذكية لأداء المصنع",
        "دعم فني مباشر على مدار الساعة"
      ]
    },
    en: {
      dir: "ltr" as const,
      font: "font-sans",
      title: "Subscription & Billing",
      subtitle: "Manage your account plan and access premium features",
      currentPlan: "Current Plan: Free Trial",
      trialWarning: "12 days left on your free trial. Upgrade now to ensure uninterrupted service.",
      upgradeBtn: "Upgrade Account Now",
      paymentDetails: "Payment Details",
      noCard: "No payment method added yet",
      whyUpgrade: "Why Upgrade?",
      features: [
        "Unlimited employees & suppliers records",
        "Unlimited inventory & sales transactions",
        "Advanced reports & smart factory analytics",
        "24/7 Priority technical support"
      ]
    }
  };

  const t = content[lang];
  const isAr = lang === 'ar';

  return (
    <div className={`min-h-[100dvh] bg-[#0C0E14] text-slate-300 p-4 sm:p-6 md:p-8 lg:p-10 relative overflow-hidden ${t.font}`} dir={t.dir}>
      
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#00C896]/10 blur-[100px]"></div>
      </div>

      {/* Language Toggle Button */}
      <button 
        onClick={() => setLang(isAr ? 'en' : 'ar')} 
        className={`absolute top-4 sm:top-6 md:top-8 ${isAr ? 'left-4 sm:left-6 md:left-8' : 'right-4 sm:right-6 md:right-8'} z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] sm:text-xs font-bold hover:bg-white/10 transition-colors backdrop-blur-md`}
      >
        <Languages size={14} /> {isAr ? 'EN' : 'عربي'}
      </button>

      <div className="relative z-10 max-w-4xl mx-auto pt-10 sm:pt-4">
        {/* Header */}
        <div className="mb-8 sm:mb-10 text-center sm:text-start">
          <h1 className="text-2xl sm:text-3xl font-black text-white mb-2">{t.title}</h1>
          <p className="text-slate-400 text-xs sm:text-sm font-medium">{t.subtitle}</p>
        </div>

        {/* Trial Alert Banner */}
        <div className={`bg-gradient-to-r ${isAr ? 'from-[#00C896]/10 to-transparent' : 'from-transparent to-[#00C896]/10'} border border-[#00C896]/20 rounded-2xl sm:rounded-3xl p-5 sm:p-8 mb-8 sm:mb-12 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 backdrop-blur-sm relative overflow-hidden`}>
          <div className={`absolute top-0 ${isAr ? 'right-0' : 'left-0'} w-32 h-32 bg-[#00C896]/10 blur-[40px] rounded-full`}></div>
          
          <div className="relative z-10 text-center md:text-start w-full md:w-auto">
            <div className={`flex items-center justify-center md:justify-start gap-2 text-[#00C896] font-bold mb-2 text-sm sm:text-base`}>
              <Zap size={18} fill="currentColor" /> {t.currentPlan}
            </div>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-lg">{t.trialWarning}</p>
          </div>
          
          <button className="w-full md:w-auto flex items-center justify-center gap-2 px-6 sm:px-8 py-3 bg-[#00C896] text-[#0C0E14] font-bold text-xs sm:text-sm rounded-lg sm:rounded-xl hover:bg-[#00a87d] hover:scale-105 transition-all shadow-[0_0_15px_rgba(0,200,150,0.2)] relative z-10 flex-shrink-0">
            {t.upgradeBtn}
            {isAr ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
          </button>
        </div>

        {/* Details & Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          
          {/* Payment Details Card */}
          <div className="bg-[#11141D]/80 backdrop-blur-xl border border-white/10 p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-lg">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-5 sm:mb-6 flex items-center gap-2">
              <CreditCard className="text-[#00C896]" size={20} /> {t.paymentDetails}
            </h3>
            
            {/* Empty State */}
            <div className="text-slate-500 text-xs sm:text-sm font-medium text-center py-10 sm:py-12 border border-dashed border-white/10 rounded-xl sm:rounded-2xl bg-white/5 flex flex-col items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400">
                <CreditCard size={18} />
              </div>
              {t.noCard}
            </div>
          </div>
          
          {/* Why Upgrade List */}
          <div className="bg-[#11141D]/40 backdrop-blur-xl border border-white/5 p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-lg flex flex-col justify-center">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-5 sm:mb-6">{t.whyUpgrade}</h3>
            <div className="space-y-4 sm:space-y-5">
              {t.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-300 text-xs sm:text-sm font-medium bg-white/5 p-3 rounded-lg border border-white/5 transition-colors hover:bg-white/10">
                  <CheckCircle2 size={18} className="text-[#00C896] flex-shrink-0" /> 
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}