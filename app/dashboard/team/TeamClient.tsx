"use client";

import { useState, useTransition, useRef } from "react";
import { Users, UserPlus, Shield, Mail, Languages, Loader2, User, Lock, UserCog } from "lucide-react";

interface TeamMember {
  id: string;
  name: string | null;
  email: string | null;
  role: string;
}

interface TeamClientProps {
  team?: TeamMember[]; 
  // التعديل 1: الدالة بقت بترجع Promise عشان نعرف نتيجة الحفظ
  addAction: (formData: FormData) => Promise<{error?: string; success?: boolean}>;
}

export default function TeamClient({ team = [], addAction }: TeamClientProps) {
  const [lang, setLang] = useState<'ar' | 'en'>('en');
  const [isPending, startTransition] = useTransition();
  
  // التعديل 2: إضافة Ref للتحكم في الفورم
  const formRef = useRef<HTMLFormElement>(null);

  const content = {
    ar: {
      dir: "rtl" as const,
      font: "font-cairo",
      title: "فريق العمل والصلاحيات",
      subtitle: "إدارة الموظفين وتحديد مستويات الوصول للنظام",
      addTitle: "إضافة عضو جديد",
      labels: {
        name: "الاسم الكامل",
        namePH: "مثال: أحمد محمد",
        email: "البريد الإلكتروني",
        emailPH: "employee@company.com",
        password: "كلمة المرور",
        passwordPH: "••••••••",
        role: "الصلاحية"
      },
      roles: {
        STAFF: "موظف (إدخال بيانات فقط)",
        MANAGER: "مدير (إدارة التقارير والمخازن)",
        ADMIN: "مسؤول نظام (كل الصلاحيات)"
      },
      btn: "إضافة للفريق",
      saving: "جاري الإضافة...",
      empty: "لا يوجد أعضاء في الفريق حتى الآن"
    },
    en: {
      dir: "ltr" as const,
      font: "font-sans",
      title: "Team & Roles",
      subtitle: "Manage employees and system access levels",
      addTitle: "Add New Member",
      labels: {
        name: "Full Name",
        namePH: "e.g. John Doe",
        email: "Email Address",
        emailPH: "employee@company.com",
        password: "Password",
        passwordPH: "••••••••",
        role: "System Role"
      },
      roles: {
        STAFF: "Staff (Data entry only)",
        MANAGER: "Manager (Reports & Inventory)",
        ADMIN: "Admin (Full access)"
      },
      btn: "Add to Team",
      saving: "Adding...",
      empty: "No team members found yet"
    }
  };

  const t = content[lang];
  const isAr = lang === 'ar';

  const handleAddMember = (formData: FormData) => {
    startTransition(async () => {
      // التعديل 3: استقبال النتيجة وتفريغ الفورم
      const result = await addAction(formData);
      
      if (result?.error) {
        alert("فشل الحفظ ❌: \n" + result.error);
      } else if (result?.success) {
        formRef.current?.reset();
      }
    });
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "ADMIN":
        return "bg-red-500/10 text-red-400 border border-red-500/20";
      case "MANAGER":
        return "bg-blue-500/10 text-blue-400 border border-blue-500/20";
      default:
        return "bg-slate-500/10 text-slate-300 border border-slate-500/20";
    }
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
                <UserPlus size={18} className="text-[#00C896]"/> {t.addTitle}
              </h2>
              
              {/* التعديل 4: ربط الفورم بالـ Ref */}
              <form ref={formRef} action={handleAddMember} className="space-y-4">
                <div>
                  <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.name}</label>
                  <div className="relative">
                    <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                      <User size={16} />
                    </div>
                    <input type="text" name="name" required placeholder={t.labels.namePH} className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm`} />
                  </div>
                </div>
                
                <div>
                  <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.email}</label>
                  <div className="relative">
                    <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                      <Mail size={16} />
                    </div>
                    <input type="email" name="email" required placeholder={t.labels.emailPH} className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm text-left`} dir="ltr" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.password}</label>
                  <div className="relative">
                    <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                      <Lock size={16} />
                    </div>
                    <input type="password" name="password" required placeholder={t.labels.passwordPH} className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm text-left`} dir="ltr" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] sm:text-xs font-bold text-slate-400 mb-1.5">{t.labels.role}</label>
                  <div className="relative">
                    <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-2.5' : 'left-0 pl-2.5'} flex items-center pointer-events-none text-slate-500`}>
                      <UserCog size={14} />
                    </div>
                    <select name="role" className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-8 pl-2' : 'pl-8 pr-2'} bg-[#11141D] border border-white/10 rounded-lg focus:outline-none focus:border-[#00C896] text-white transition-all text-xs sm:text-sm appearance-none`}>
                      <option value="STAFF">{t.roles.STAFF}</option>
                      <option value="MANAGER">{t.roles.MANAGER}</option>
                      <option value="ADMIN">{t.roles.ADMIN}</option>
                    </select>
                  </div>
                </div>

                <button type="submit" disabled={isPending} className="w-full py-3 mt-2 bg-[#00C896] text-[#0C0E14] font-black text-xs sm:text-sm rounded-lg hover:bg-[#00a87d] transition-all disabled:opacity-50 shadow-[0_0_15px_rgba(0,200,150,0.2)] hover:shadow-[0_0_20px_rgba(0,200,150,0.4)] flex justify-center items-center gap-2">
                  {isPending ? <><Loader2 size={16} className="animate-spin" /> {t.saving}</> : t.btn}
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2">
            {team.length === 0 ? (
              <div className="bg-[#11141D]/40 backdrop-blur-xl border border-dashed border-white/10 rounded-2xl sm:rounded-3xl p-10 sm:p-16 text-center flex flex-col items-center justify-center h-full min-h-[300px]">
                <Users size={32} className="text-slate-500 mb-3 opacity-50" />
                <h3 className="text-sm sm:text-base font-bold text-slate-400">{t.empty}</h3>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {team.map((member) => (
                  <div key={member.id} className="bg-[#11141D]/80 backdrop-blur-xl border border-white/5 hover:border-white/20 transition-all duration-300 rounded-2xl p-5 shadow-lg group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-10 h-10 bg-white/5 border border-white/5 text-slate-400 rounded-lg flex items-center justify-center group-hover:bg-[#00C896]/10 group-hover:text-[#00C896] transition-colors">
                        <Shield size={18} />
                      </div>
                      <span className={`px-2.5 py-1 rounded-md text-[9px] sm:text-[10px] font-black tracking-wider ${getRoleBadge(member.role)}`}>
                        {member.role}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white mb-3 line-clamp-1">{member.name}</h3>
                    
                    <div className="flex items-center gap-2 pt-3 border-t border-white/5 text-xs sm:text-sm text-slate-400">
                      <Mail size={14} className="text-[#00C896]" />
                      <span className="truncate" dir="ltr">{member.email}</span>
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