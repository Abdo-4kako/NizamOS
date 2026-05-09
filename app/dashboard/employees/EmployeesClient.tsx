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

  // دالة الإضافة
  const handleAddEmployee = (formData: FormData) => {
    startTransition(async () => {
      // إرسال اللغة عشان نعرف نحدد القسم الافتراضي (الإنتاج / Production)
      formData.append("department", isAr ? "الإنتاج" : "Production");
      
      const result = await addAction(formData);
      
      if (result?.error) {
        alert("فشل الحفظ ❌: \n" + result.error);
      } else if (result?.success) {
        formRef.current?.reset();
      }
    });
  };

  // دالة الحذف
  const handleDelete = (id: string) => {
    if (!confirm(t.confirmDelete)) return;
    startTransition(async () => {
      const result = await deleteAction(id);
      if (result?.error) {
        alert("فشل الحذف ❌: \n" + result.error);
      }
    });
  };

  const totalSalaries = employees.reduce((sum, emp) => sum + (emp.baseSalary || 0), 0);

  return (
    <div className={`min-h-[100dvh] bg-[#0C0E14] text-slate-300 p-4 sm:p-6 md:p-8 lg:p-10 relative overflow-hidden ${t.font}`} dir={t.dir}>
      
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#00C896]/10 blur-[100px]"></div>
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

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8">
          
          <div className="bg-[#11141D]/80 backdrop-blur-xl border border-white/10 p-5 sm:p-7 rounded-2xl sm:rounded-3xl shadow-lg h-fit">
            <h2 className="text-lg sm:text-xl font-bold mb-5 sm:mb-6 text-[#00C896] flex items-center gap-2">
              <UserPlus size={18}/> {t.addTitle}
            </h2>
            
            <form ref={formRef} action={handleAddEmployee} className="space-y-4">
              <div className="relative">
                <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                  <Command size={16} />
                </div>
                <input 
                  type="text" name="name" placeholder={t.placeholders.name} required 
                  className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm`}
                />
              </div>

              <div className="relative">
                <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                  <Briefcase size={16} />
                </div>
                <input 
                  type="text" name="position" placeholder={t.placeholders.position} required 
                  className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm`}
                />
              </div>

              <div className="relative">
                <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-slate-500`}>
                  <DollarSign size={16} />
                </div>
                <input 
                  type="number" step="0.01" name="salary" placeholder={t.placeholders.salary} required 
                  className={`w-full py-2.5 sm:py-3 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#00C896] focus:bg-white/10 text-white transition-all text-xs sm:text-sm`}
                  dir="ltr"
                />
              </div>

              <button 
                type="submit" disabled={isPending} 
                className="w-full py-3 mt-2 bg-[#00C896] text-[#0C0E14] font-black text-xs sm:text-sm rounded-xl hover:bg-[#00a87d] transition-all disabled:opacity-50 shadow-[0_0_15px_rgba(0,200,150,0.2)] hover:shadow-[0_0_20px_rgba(0,200,150,0.4)] flex justify-center items-center gap-2"
              >
                {isPending ? <><Loader2 size={16} className="animate-spin" /> {t.addingBtn}</> : t.addBtn}
              </button>
            </form>
          </div>

          <div className="xl:col-span-2 bg-[#11141D]/80 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg flex flex-col">
            <div className="overflow-x-auto custom-scrollbar flex-1">
              <table className="w-full text-start text-xs sm:text-sm min-w-[500px]">
                <thead className="bg-white/5 text-slate-400 border-b border-white/10">
                  <tr>
                    <th className="p-4 sm:p-5 font-bold">{t.table.employee}</th>
                    <th className="p-4 sm:p-5 font-bold">{t.table.position}</th>
                    <th className="p-4 sm:p-5 font-bold text-center">{t.table.salary}</th>
                    <th className="p-4 sm:p-5 font-bold text-center">{t.table.action}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  {employees.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-16 text-center text-slate-500 font-medium text-xs sm:text-sm">
                        {t.table.empty}
                      </td>
                    </tr>
                  ) : (
                    employees.map((emp) => (
                      <tr key={emp.id} className="hover:bg-white/5 transition-colors group">
                        <td className="p-4 sm:p-5 font-bold text-white">{emp.name}</td>
                        <td className="p-4 sm:p-5 text-slate-400">
                          <span className="bg-white/5 px-2.5 py-1 rounded-md text-[10px] sm:text-xs border border-white/5">{emp.position}</span>
                        </td>
                        <td className="p-4 sm:p-5 text-center font-black text-[#00C896] font-mono">
                          ${emp.baseSalary.toLocaleString()}
                        </td>
                        <td className="p-4 sm:p-5 text-center">
                          <button 
                            onClick={() => handleDelete(emp.id)} 
                            disabled={isPending}
                            className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all inline-flex disabled:opacity-50"
                            title="Delete"
                          >
                            <Trash2 size={16}/>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            
            <div className="p-5 sm:p-6 lg:p-8 bg-gradient-to-r from-[#11141D] to-[#0C0E14] border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
              <span className="text-slate-400 font-bold text-sm sm:text-base">{t.total}</span>
              <span className="text-2xl sm:text-3xl font-black text-white tracking-wider flex items-center gap-1 font-mono">
                <span className="text-[#00C896] text-lg sm:text-xl">$</span>{totalSalaries.toLocaleString()} 
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}