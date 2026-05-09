"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Command, Mail, Lock, Languages, ArrowRight, ArrowLeft, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  
  // اللغة الافتراضية هي الإنجليزية
  const [lang, setLang] = useState<'ar' | 'en'>('en');
  
  const [email, setEmail] = useState("admin@nizamos.com");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const content = {
    ar: {
      dir: "rtl" as const,
      font: "font-cairo",
      title: "مرحباً بعودتك",
      subtitle: "أدخل بيانات حسابك للوصول للوحة التحكم",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      signIn: "تسجيل الدخول",
      signingIn: "جاري التحقق...",
      googleSignIn: "تسجيل الدخول بواسطة Google",
      or: "أو المتابعة بالبريد الإلكتروني",
      errorMsg: "بيانات الدخول غير صحيحة، تأكد من إنشاء الحساب أولاً"
    },
    en: {
      dir: "ltr" as const,
      font: "font-sans",
      title: "Welcome Back",
      subtitle: "Enter your credentials to access the dashboard",
      email: "Email Address",
      password: "Password",
      signIn: "Sign In",
      signingIn: "Signing in...",
      googleSignIn: "Sign in with Google",
      or: "Or continue with email",
      errorMsg: "Invalid credentials, please check your account details"
    }
  };

  const t = content[lang];
  const isAr = lang === 'ar';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError(t.errorMsg);
      setLoading(false);
    } else {
      router.push("/dashboard");
      router.refresh();
    }
  };

  const handleGoogleSignIn = () => {
    setGoogleLoading(true);
    // استدعاء مزود جوجل في NextAuth
    signIn("google", { callbackUrl: "/dashboard" });
  };

  return (
    <div className={`min-h-screen bg-[#0C0E14] text-slate-300 flex flex-col justify-center items-center p-4 md:p-6 ${t.font} relative overflow-hidden`} dir={t.dir}>
      
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[50%] rounded-full bg-[#00C896]/10 blur-[120px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[50%] rounded-full bg-blue-600/10 blur-[120px]"></div>
      </div>

      {/* Language Toggle Button (Top Corner) */}
      <button 
        onClick={() => setLang(isAr ? 'en' : 'ar')} 
        className={`absolute top-6 ${isAr ? 'left-6' : 'right-6'} z-20 flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-bold hover:bg-white/10 transition-colors backdrop-blur-md`}
      >
        <Languages size={14} /> {isAr ? 'EN' : 'عربي'}
      </button>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-[420px] bg-[#11141D]/80 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-[#00C896] to-emerald-600 rounded-xl mx-auto flex items-center justify-center font-bold text-[#0C0E14] text-xl mb-5 shadow-[0_0_15px_rgba(0,200,150,0.4)]">
            <Command size={24} strokeWidth={2.5} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">{t.title}</h2>
          <p className="text-slate-400 text-xs sm:text-sm font-medium">{t.subtitle}</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3.5 rounded-xl mb-6 text-xs sm:text-sm text-center font-medium flex items-center justify-center gap-2">
            {error}
          </div>
        )}

        {/* Google Sign In Button */}
        <button
          onClick={handleGoogleSignIn}
          disabled={googleLoading || loading}
          className="w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-white text-[#0C0E14] font-bold text-sm rounded-xl hover:bg-slate-100 transition-all mb-6 disabled:opacity-70"
        >
          {googleLoading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
          )}
          {t.googleSignIn}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-6">
          <div className="h-px bg-white/10 flex-1"></div>
          <span className="text-slate-500 text-xs font-semibold">{t.or}</span>
          <div className="h-px bg-white/10 flex-1"></div>
        </div>

        {/* Email/Password Form */}
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          <div>
            <label className="block text-xs sm:text-sm font-bold text-slate-300 mb-2">{t.email}</label>
            <div className="relative">
              <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3.5' : 'left-0 pl-3.5'} flex items-center pointer-events-none text-slate-500`}>
                <Mail size={18} />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full py-3.5 ${isAr ? 'pr-11 pl-4' : 'pl-11 pr-4'} bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-sm`}
                dir="ltr"
                placeholder="name@company.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-slate-300 mb-2">{t.password}</label>
            <div className="relative">
              <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3.5' : 'left-0 pl-3.5'} flex items-center pointer-events-none text-slate-500`}>
                <Lock size={18} />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full py-3.5 ${isAr ? 'pr-11 pl-4' : 'pl-11 pr-4'} bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-sm`}
                dir="ltr"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full flex items-center justify-center gap-2 py-4 mt-2 bg-[#00C896] hover:bg-[#00a87d] text-[#0C0E14] font-black text-sm rounded-xl transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(0,200,150,0.2)] hover:shadow-[0_0_25px_rgba(0,200,150,0.4)]"
          >
            {loading ? (
              <><Loader2 size={18} className="animate-spin" /> {t.signingIn}</>
            ) : (
              <>
                {t.signIn}
                {isAr ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
              </>
            )}
          </button>
        </form>
        
      </div>
    </div>
  );
}