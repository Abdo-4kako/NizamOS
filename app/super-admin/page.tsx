import { PrismaClient } from "@prisma/client";
import { Building2, Users, CreditCard, Activity } from "lucide-react";

const prisma = new PrismaClient();

export default async function SuperAdminDashboard() {
  // 1. جلب البيانات الحقيقية من قاعدة البيانات في وقت واحد (Parallel) لسرعة الأداء
  const [tenantsCount, totalUsers, activeTenants] = await Promise.all([
    prisma.tenant.count(),
    prisma.user.count(),
    prisma.tenant.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { users: true } } }
    })
  ]);

  return (
    <div className="p-8 dir-rtl font-cairo bg-[#0F1217] min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 font-tajawal">لوحة تحكم المؤسس</h1>
        <p className="text-[#8A95A3]">إدارة إمبراطورية المصانع والاشتراكات</p>
      </div>

      {/* كروت الإحصائيات الحقيقية */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-[#1A1F2A] border border-[#ffffff12] rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#8A95A3] text-sm mb-1">إجمالي المصانع (Tenants)</p>
              <h3 className="text-3xl font-bold text-white">{tenantsCount}</h3>
            </div>
            <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-xl flex items-center justify-center">
              <Building2 size={24} />
            </div>
          </div>
        </div>

        <div className="bg-[#1A1F2A] border border-[#ffffff12] rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#8A95A3] text-sm mb-1">إجمالي المستخدمين</p>
              <h3 className="text-3xl font-bold text-white">{totalUsers}</h3>
            </div>
            <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center">
              <Users size={24} />
            </div>
          </div>
        </div>

        <div className="bg-[#1A1F2A] border border-[#ffffff12] rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#8A95A3] text-sm mb-1">حالة النظام</p>
              <h3 className="text-xl font-bold text-emerald-500">نشط الآن</h3>
            </div>
            <div className="w-12 h-12 bg-purple-500/10 text-purple-500 rounded-xl flex items-center justify-center">
              <Activity size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* جدول المصانع الحقيقي */}
      <div className="bg-[#1A1F2A] border border-[#ffffff12] rounded-2xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">أحدث المصانع المنضمة</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="text-[#8A95A3] border-b border-[#ffffff12]">
              <tr>
                <th className="px-4 py-3">اسم المصنع</th>
                <th className="px-4 py-3">عدد المستخدمين</th>
                <th className="px-4 py-3">تاريخ الاشتراك</th>
                <th className="px-4 py-3">الحالة</th>
              </tr>
            </thead>
            <tbody className="text-white">
              {activeTenants.map((tenant) => (
                <tr key={tenant.id} className="border-b border-[#ffffff05] hover:bg-[#ffffff05]">
                  <td className="px-4 py-4 font-semibold">{tenant.name}</td>
                  <td className="px-4 py-4">{tenant._count.users} مستخدم</td>
                  <td className="px-4 py-4">{new Date(tenant.createdAt).toLocaleDateString('ar-EG')}</td>
                  <td className="px-4 py-4">
                    <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded text-xs">نشط</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}