import { prisma } from "@/lib/prisma"; 
import DashboardClient from "./DashboardClient";

export const dynamic = "force-dynamic";

// الخطوة 2: حذفنا السطر اللي كان فيه const prisma = new PrismaClient()

export default async function DashboardPage() {
  // 1. التأكد من وجود الشركة (Tenant)
  let defaultTenant = await prisma.tenant.findFirst();

  if (!defaultTenant) {
    defaultTenant = await prisma.tenant.create({
      data: { name: "الشركة الرئيسية" }
    });
  }

  const tenantId = defaultTenant.id;

  // 2. جلب الإحصائيات وأحدث الحركات بالتوازي
  const [warehousesCount, itemsCount, transactionsCount, rawRecentTransactions] = await Promise.all([
    prisma.warehouse.count({ where: { tenantId } }), 
    prisma.item.count({ where: { tenantId } }),      
    prisma.inventoryTransaction.count({ where: { tenantId } }), 
    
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

  // 3. تجميع الأرقام
  const stats = {
    warehouses: warehousesCount,
    items: itemsCount,
    transactions: transactionsCount,
  };

  // 4. تهيئة الحركات للواجهة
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