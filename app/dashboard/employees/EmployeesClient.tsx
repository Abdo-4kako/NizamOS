"use client";

import { useState, useTransition, useRef } from "react";
import { Users, Trash2, DollarSign, Loader2, UserPlus, Briefcase, Command, Languages } from "lucide-react";

interface Employee {
  id: string;
  name: string;
  position: string;
  baseSalary: number;
  department: string;
}

interface EmployeesClientProps {
  employees?: Employee[];
  addAction: (formData: FormData) => Promise<{error?: string; success?: boolean}>;
  deleteAction: (id: string) => Promise<{error?: string; success?: boolean}>;
}

export default function EmployeesClient({ employees = [], addAction, deleteAction }: EmployeesClientProps) {
  const [lang, setLang] = useState<'ar' | 'en'>('en');
  const [isPending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  const content = {
    ar: {
      dir: "rtl" as const,
      font: "font-cairo",
      title: "إدارة شؤون العاملين",
      subtitle: "تسجيل العمال ومتابعة الرواتب الشهرية",
      addTitle: "إضافة عامل جديد",
      placeholders: {
        name: "اسم العامل",
        position: "المسمى الوظيفي",
        salary: "الراتب الأساسي",
      },
      addBtn: "إضافة للعاملين",
      addingBtn: "جاري الإضافة...",
      table: {
        employee: "العامل",
        position: "الوظيفة",
        salary: "الراتب",
        action: "إجراء",
        empty: "لا يوجد عمال مسجلين حالياً",
      },
      total: "إجمالي الرواتب المستحقة:",
      confirmDelete: "هل أنت متأكد من حذف هذا العامل؟"
    },
    en: {
      dir: "ltr" as const,
      font: "font-sans",
      title: "Employee Management",
      subtitle: "Register workers and track monthly salaries",
      addTitle: "Add New Employee",
      placeholders: {
        name: "Employee Name",
        position: "Job Position",
        salary: "Base Salary",
      },
      addBtn: "Add Employee",
      addingBtn: "Adding...",
      table: {
        employee: "Employee",
        position: "Position",
        salary: "Salary",
        action: "Action",
        empty: "No employees registered yet",
      },
      total: "Total Due Salaries:",
      confirmDelete: "Are you sure you want to delete this employee?"
    }
  };

  const t = content[lang];
  const isAr = lang === 'ar';

  const handleAddEmployee = (formData: FormData) => {
    startTransition(async () => {
      formData.append("department", isAr ? "الإنتاج" : "Production");
      
      const result = await addAction(formData);
      
      if (result?.error) {
        alert(isAr ? "فشل الحفظ ❌: \n" + result.error : "Save Failed ❌: \n" + result.error);
      } else if (result?.success) {
        formRef.current?.reset();
      }
    });
  };

  const handleDelete = (id: string) => {
    if (!confirm(t.confirmDelete)) return;
    startTransition(async () => {
      const result = await deleteAction(id);
      if (result?.error) {
        alert(isAr ? "فشل الحذف ❌: \n" + result.error : "Delete Failed ❌: \n" + result.error);
      }
    });
  };

  const totalSalaries = employees.reduce((sum, emp) => sum + (emp.baseSalary || 0), 0);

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
              <Users size={24} />
            </div>
            {t.title}
          </h1>
          <p className="text-slate-400 text-sm font-medium">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8">
          
          <div className="bg-[#11141D]/80 backdrop-blur-2xl border border-white/10 p-6 sm:p-8 rounded-4xl shadow-xl h-fit">
            <h2 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
              <UserPlus size={20} className="text-[#00E5AA]"/> {t.addTitle}
            </h2>
            
            <form ref={formRef} action={handleAddEmployee} className="space-y-5">
              <div className="relative group">
                <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-4' : 'left-0 pl-4'} flex items-center pointer-events-none text-slate-500 group-focus-within:text-[#00E5AA] transition-colors`}>
                  <Command size={18} />
                </div>
                <input 
                  type="text" name="name" placeholder={t.placeholders.name} required 
                  className={`w-full py-3.5 ${isAr ? 'pr-12 pl-4' : 'pl-12 pr-4'} bg-[#05060A] border border-white/10 rounded-xl focus:outline-none focus:border-[#00E5AA] focus:ring-1 focus:ring-[#00E5AA]/30 text-white transition-all text-sm font-medium`}
                />
              </div>

              <div className="relative group">
                <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-4' : 'left-0 pl-4'} flex items-center pointer-events-none text-slate-500 group-focus-within:text-[#00E5AA] transition-colors`}>
                  <Briefcase size={18} />
                </div>
                <input 
                  type="text" name="position" placeholder={t.placeholders.position} required 
                  className={`w-full py-3.5 ${isAr ? 'pr-12 pl-4' : 'pl-12 pr-4'} bg-[#05060A] border border-white/10 rounded-xl focus:outline-none focus:border-[#00E5AA] focus:ring-1 focus:ring-[#00E5AA]/30 text-white transition-all text-sm font-medium`}
                />
              </div>

              <div className="relative group">
                <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-4' : 'left-0 pl-4'} flex items-center pointer-events-none text-slate-500 group-focus-within:text-[#00E5AA] transition-colors`}>
                  <DollarSign size={18} />
                </div>
                <input 
                  type="number" step="0.01" name="salary" placeholder={t.placeholders.salary} required 
                  className={`w-full py-3.5 ${isAr ? 'pr-12 pl-4' : 'pl-12 pr-4'} bg-[#05060A] border border-white/10 rounded-xl focus:outline-none focus:border-[#00E5AA] focus:ring-1 focus:ring-[#00E5AA]/30 text-white transition-all text-sm font-medium`}
                  dir="ltr"
                />
              </div>

              <button 
                type="submit" disabled={isPending} 
                className="w-full py-4 mt-4 bg-[#00E5AA] text-[#05060A] font-black text-sm rounded-xl hover:bg-white transition-all duration-300 disabled:opacity-50 shadow-[0_10px_20px_rgba(0,229,170,0.2)] hover:shadow-[0_10px_30px_rgba(0,229,170,0.4)] flex justify-center items-center gap-2 hover:-translate-y-0.5"
              >
                {isPending ? <><Loader2 size={18} className="animate-spin" /> {t.addingBtn}</> : t.addBtn}
              </button>
            </form>
          </div>

          <div className="xl:col-span-2 bg-[#11141D]/80 backdrop-blur-2xl border border-white/10 rounded-4xl overflow-hidden shadow-xl flex flex-col min-h-100">
            <div className="overflow-x-auto custom-scrollbar flex-1 p-2">
              <table className="w-full text-start text-sm min-w-125">
                <thead className="text-slate-400 border-b border-white/5 uppercase tracking-wider text-xs">
                  <tr>
                    <th className="p-5 font-bold">{t.table.employee}</th>
                    <th className="p-5 font-bold">{t.table.position}</th>
                    <th className="p-5 font-bold text-center">{t.table.salary}</th>
                    <th className="p-5 font-bold text-center">{t.table.action}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  {employees.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-20 text-center text-slate-500 font-medium text-sm">
                        <div className="flex flex-col items-center justify-center gap-3">
                          <Users size={32} className="opacity-20" />
                          {t.table.empty}
                        </div>
                      </td>
                    </tr>
                  ) : (
                    employees.map((emp) => (
                      <tr key={emp.id} className="hover:bg-white/3 transition-colors group">
                        <td className="p-5 font-bold text-white text-base">{emp.name}</td>
                        <td className="p-5 text-slate-400">
                          <span className="bg-[#05060A] px-3 py-1.5 rounded-lg text-xs font-semibold border border-white/10 shadow-inner">{emp.position}</span>
                        </td>
                        <td className="p-5 text-center font-black text-[#00E5AA] font-mono text-base tracking-tight">
                          ${emp.baseSalary.toLocaleString()}
                        </td>
                        <td className="p-5 text-center">
                          <button 
                            onClick={() => handleDelete(emp.id)} 
                            disabled={isPending}
                            className="p-2.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all duration-300 inline-flex disabled:opacity-50 border border-transparent hover:border-red-500/20"
                            title="Delete"
                          >
                            <Trash2 size={18}/>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            
            <div className="p-6 sm:p-8 bg-linear-to-r from-[#0A0C10] to-[#11141D] border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00E5AA]/5 blur-[50px] rounded-full pointer-events-none"></div>
              <span className="text-slate-400 font-bold text-sm uppercase tracking-widest z-10">{t.total}</span>
              <span className="text-3xl sm:text-4xl font-black text-white tracking-tighter flex items-center gap-2 font-mono z-10">
                <span className="text-[#00E5AA] text-2xl sm:text-3xl opacity-80">$</span>{totalSalaries.toLocaleString()} 
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}