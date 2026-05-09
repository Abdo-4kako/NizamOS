import { PrismaClient } from "@prisma/client";
import StockClient from "./StockClient";

export const dynamic = "force-dynamic";

const prisma = new PrismaClient();

export default async function StockPage() {
  // 1. التأكد من الشركة (Tenant)
  let defaultTenant = await prisma.tenant.findFirst();

  if (!defaultTenant) {
    defaultTenant = await prisma.tenant.create({
      data: { name: "الشركة الرئيسية" }
    });
  }

  const tenantId = defaultTenant.id;

  // 2. جلب جميع الأصناف مع الحركات المخزنية المرتبطة بيها (عملية ربط الجداول)
  const itemsWithTransactions = await prisma.item.findMany({
    where: { tenantId },
    include: {
      transactions: {
        include: {
          warehouse: true // عشان نجيب اسم المستودع
        }
      }
    },
    orderBy: { createdAt: "desc" }
  });

  // 3. الحسابات المعقدة (Logic): تجميع وطرح الكميات
  const stockData = itemsWithTransactions.map(item => {
    let totalBalance = 0;
    
    // خريطة لتخزين رصيد الصنف ده في كل مستودع
    const warehouseMap = new Map<string, { name: string; balance: number }>();

    item.transactions.forEach(tx => {
      const qty = Number(tx.quantity);
      
      // لو حركة دخول (مشتريات/توريد) بنزود، لو خروج (صرف/بيع) بننقص
      const actualQty = tx.type === "IN" ? qty : (tx.type === "OUT" ? -qty : 0);

      totalBalance += actualQty;

      // تجميع الرصيد لكل مستودع لوحده
      if (!warehouseMap.has(tx.warehouseId)) {
        warehouseMap.set(tx.warehouseId, { name: tx.warehouse.name, balance: 0 });
      }
      warehouseMap.get(tx.warehouseId)!.balance += actualQty;
    });

    // فلترة المستودعات عشان نعرض بس اللي فيها رصيد أكبر من صفر
    const activeWarehouses = Array.from(warehouseMap.values()).filter(w => w.balance > 0);

    return {
      id: item.id,
      name: item.name,
      sku: item.sku,
      uom: item.uom,
      totalBalance,
      warehouses: activeWarehouses
    };
  });

  // 4. إرسال البيانات الجاهزة للواجهة
  return <StockClient stockData={stockData} />;
}