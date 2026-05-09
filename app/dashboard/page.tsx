import { PrismaClient } from "@prisma/client";
import DashboardClient from "./DashboardClient";

export const dynamic = "force-dynamic";

const prisma = new PrismaClient();

export default async function DashboardPage() {
  // 1. التأكد من وجود الشركة (Tenant)
  let defaultTenant = await prisma.tenant.findFirst();

  if (!defaultTenant) {
    defaultTenant = await prisma.tenant.create({
      data: { name: "الشركة الرئيسية" }
    });
  }

  const tenantId = defaultTenant.id;

  // 2. جلب الإحصائيات (العد) وأحدث الحركات بالتوازي لتسريع تحميل الصفحة
  const [warehousesCount, itemsCount, transactionsCount, rawRecentTransactions] = await Promise.all([
    prisma.warehouse.count({ where: { tenantId } }), // عد المستودعات
    prisma.item.count({ where: { tenantId } }),      // عد الأصناف
    prisma.inventoryTransaction.count({ where: { tenantId } }), // عد الحركات
    
    // جلب أحدث 5 حركات مخزنية
    prisma.inventoryTransaction.findMany({
      where: { tenantId },
      include: {
        item: { select: { name: true } },
        warehouse: { select: { name: true } }
      },
      orderBy: { createdAt: "desc" },
      take: 5 
    })
  ]);

  // 3. تجميع الأرقام في كائن واحد
  const stats = {
    warehouses: warehousesCount,
    items: itemsCount,
    transactions: transactionsCount,
  };

  // 4. تهيئة الحركات للواجهة (تنسيق التاريخ والأرقام)
  const recentTransactions = rawRecentTransactions.map(tx => ({
    id: tx.id,
    type: tx.type,
    item: tx.item.name,
    warehouse: tx.warehouse.name,
    quantity: Number(tx.quantity),
    date: new Date(tx.createdAt).toLocaleDateString('en-GB', { 
      day: '2-digit', month: 'short', year: 'numeric' 
    })
  }));

  // 5. إرسال الداتا للكلاينت
  return (
    <DashboardClient 
      stats={stats} 
      recentTransactions={recentTransactions} 
    />
  );
}