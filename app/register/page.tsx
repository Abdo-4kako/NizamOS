"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { 
  Command, Building2, User, Mail, Lock, Languages, 
  ArrowRight, ArrowLeft, Loader2 
} from "lucide-react";

export default function RegisterPage() {
  return (
    // استخدام min-h-[100dvh] لضمان ملء الشاشة على الموبايل
    <div className="min-h-[100dvh] bg-[#0C0E14] flex items-center justify-center relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[50%] rounded-full bg-[#00C896]/10 blur-[100px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[50%] rounded-full bg-blue-600/10 blur-[100px]"></div>
      </div>
      
      <Suspense fallback={<div className="text-[#00C896] font-bold text-sm flex items-center gap-2 relative z-10"><Loader2 className="animate-spin" size={20}/> Loading...</div>}>
        <RegisterForm />
      </Suspense>
    </div>
  );
}

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planFromUrl = searchParams.get("plan");

  // اللغة الافتراضية إنجليزي
  const [lang, setLang] = useState<'ar' | 'en'>('en');
  const [selectedPlan, setSelectedPlan] = useState(planFromUrl || "business");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const content = {
    ar: {
      dir: "rtl" as const,
      font: "font-cairo",
      title: "إنشاء حساب جديد",
      subtitle: "اختر باقتك وسجل بياناتك لإتمام الدفع",
      plans: {
        basic: { name: "أساسية", price: "$79/شهر" },
        business: { name: "أعمال", price: "$120/شهر", badge: "نوصي بها" },
        enterprise: { name: "مؤسسات", price: "$299/شهر" },
      },
      googleSignUp: "التسجيل بواسطة Google",
      or: "أو التسجيل بالبريد الإلكتروني",
      labels: {
        tenant: "اسم الشركة / المصنع",
        tenantPH: "مثال: مصنع الأمل",
        user: "الاسم الكامل للمدير",
        userPH: "اسمك الكامل",
        email: "البريد الإلكتروني",
        emailPH: "admin@company.com",
        password: "كلمة المرور",
        passwordPH: "••••••••",
      },
      submit: "التوجه لصفحة الدفع",
      submitting: "جاري التوجيه...",
      loginText: "لديك حساب بالفعل؟",
      loginLink: "تسجيل الدخول",
    },
    en: {
      dir: "ltr" as const,
      font: "font-sans",
      title: "Create an Account",
      subtitle: "Select a plan and enter your details to checkout",
      plans: {
        basic: { name: "Basic", price: "$79/mo" },
        business: { name: "Business", price: "$120/mo", badge: "Popular" },
        enterprise: { name: "Enterprise", price: "$299/mo" },
      },
      googleSignUp: "Sign up with Google",
      or: "Or sign up with email",
      labels: {
        tenant: "Company / Factory Name",
        tenantPH: "e.g. Apex Industries",
        user: "Admin Full Name",
        userPH: "Your Full Name",
        email: "Email Address",
        emailPH: "admin@company.com",
        password: "Password",
        passwordPH: "••••••••",
      },
      submit: "Proceed to Checkout",
      submitting: "Redirecting...",
      loginText: "Already have an account?",
      loginLink: "Sign in",
    }
  };

  const t = content[lang];
  const isAr = lang === 'ar';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const tenantName = formData.get("tenantName");
    const userName = formData.get("userName");
    const email = formData.get("email");
    const password = formData.get("password");

    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tenantName, userName, email, password, plan: selectedPlan }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Something went wrong. Please try again.");
      setLoading(false);
    } else {
      window.location.href = data.url;
    }
  };

  const handleGoogleSignUp = () => {
    setGoogleLoading(true);
    // دمج الباقة المختارة مع تسجيل جوجل إن أمكن أو توجيهه للوحة التحكم
    signIn("google", { callbackUrl: `/dashboard?plan=${selectedPlan}` });
  };

  return (
    <div className={`relative z-10 w-full max-w-[420px] bg-[#11141D]/80 backdrop-blur-2xl border border-white/10 rounded-[1.5rem] p-5 sm:p-7 shadow-[0_0_40px_rgba(0,0,0,0.5)] my-8 mx-4 ${t.font}`} dir={t.dir}>
      
      {/* Language Toggle Button */}
      <button 
        onClick={() => setLang(isAr ? 'en' : 'ar')} 
        className={`absolute top-4 ${isAr ? 'left-4' : 'right-4'} z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] sm:text-xs font-bold hover:bg-white/10 transition-colors backdrop-blur-md text-slate-300`}
      >
        <Languages size={14} /> {isAr ? 'EN' : 'عربي'}
      </button>

      {/* Header */}
      <div className="text-center mb-6 mt-4">
        <div className="w-12 h-12 bg-[#00C896]/10 border border-[#00C896]/30 rounded-xl mx-auto flex items-center justify-center text-[#00C896] mb-4 shadow-[0_0_15px_rgba(0,200,150,0.2)]">
          <Command size={22} strokeWidth={2.5} />
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-white mb-1.5">{t.title}</h1>
        <p className="text-slate-400 text-[10px] sm:text-xs font-medium">{t.subtitle}</p>
      </div>

      {error && (
        <div className="mb-5 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-[10px] sm:text-xs text-center font-bold">
          {error}
        </div>
      )}

      {/* Google Sign Up Button */}
      <button
        onClick={handleGoogleSignUp}
        disabled={googleLoading || loading}
        type="button"
        className="w-full flex items-center justify-center gap-2.5 py-2.5 sm:py-3 px-4 bg-white text-[#0C0E14] font-bold text-xs sm:text-sm rounded-lg hover:bg-slate-100 transition-all mb-5 disabled:opacity-70"
      >
        {googleLoading ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
        )}
        {t.googleSignUp}
      </button>

      {/* Divider */}
      <div className="flex items-center gap-3 mb-5">
        <div className="h-px bg-white/5 flex-1"></div>
        <span className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">{t.or}</span>
        <div className="h-px bg-white/5 flex-1"></div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Plans Selection */}
        <div className="grid grid-cols-3 gap-2 mb-2">
          {Object.entries(t.plans).map(([key, plan]) => (
            <div 
              key={key}
              onClick={() => setSelectedPlan(key)}
              className={`cursor-pointer p-2 sm:p-3 rounded-lg border text-center transition-all relative ${selectedPlan === key ? "bg-[#00C896]/10 border-[#00C896] text-white shadow-inner" : "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10"}`}
            >
              {key === "business" && (
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#00C896] text-[#0C0E14] text-[8px] font-black px-1.5 py-0.5 rounded-full w-max tracking-wide">
                </div>
              )}
              <div className="font-bold text-[10px] sm:text-xs mb-0.5">{plan.name}</div>
              <div className="text-[9px] sm:text-[10px] font-medium opacity-80">{plan.price}</div>
            </div>
          ))}
        </div>

        {/* Inputs */}
        <div className="space-y-3 sm:space-y-4">
          <div>
            <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.tenant}</label>
            <div className="relative">
              <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                <Building2 size={16} />
              </div>
              <input type="text" name="tenantName" required className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm`} placeholder={t.labels.tenantPH} />
            </div>
          </div>

          <div>
            <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.user}</label>
            <div className="relative">
              <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                <User size={16} />
              </div>
              <input type="text" name="userName" required className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm`} placeholder={t.labels.userPH} />
            </div>
          </div>

          <div>
            <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.email}</label>
            <div className="relative">
              <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                <Mail size={16} />
              </div>
              <input type="email" name="email" required className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm`} dir="ltr" placeholder={t.labels.emailPH} />
            </div>
          </div>

          <div>
            <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.password}</label>
            <div className="relative">
              <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                <Lock size={16} />
              </div>
              <input type="password" name="password" required className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm`} dir="ltr" placeholder={t.labels.passwordPH} />
            </div>
          </div>
        </div>

        <button type="submit" disabled={loading || googleLoading} className="w-full flex items-center justify-center gap-2 py-3 mt-2 bg-[#00C896] hover:bg-[#00a87d] text-[#0C0E14] font-black text-xs sm:text-sm rounded-lg transition-all disabled:opacity-50 shadow-[0_0_15px_rgba(0,200,150,0.2)] hover:shadow-[0_0_20px_rgba(0,200,150,0.4)]">
          {loading ? (
             <><Loader2 size={16} className="animate-spin" /> {t.submitting}</>
          ) : (
            <>
              {t.submit}
              {isAr ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
            </>
          )}
        </button>
      </form>

      <div className="mt-6 text-center text-slate-400 text-[10px] sm:text-xs font-medium">
        {t.loginText}{" "}
        <Link href="/login" className="text-[#00C896] hover:underline font-bold">
          {t.loginLink}
        </Link>
      </div>
    </div>
  );
}