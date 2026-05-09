import { TransactionType } from "@prisma/client";
import TransactionsClient from "./TransactionsClient";
import { revalidatePath } from "next/cache";
// 1. استيراد النسخة الجاهزة بتاعتنا بدل بناء واحدة جديدة
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function TransactionsPage() {
  // 1. التأكد من وجود الشركة (Tenant)
  let defaultTenant = await prisma.tenant.findFirst();

  if (!defaultTenant) {
    defaultTenant = await prisma.tenant.create({
      data: { name: "الشركة الرئيسية" }
    });
  }

  const tenantId = defaultTenant.id;

  // 2. جلب البيانات المطلوبة للصفحة (مستودعات، أصناف، حركات) بالتوازي لتسريع التحميل
  const [warehouses, items, rawTransactions] = await Promise.all([
    prisma.warehouse.findMany({ where: { tenantId }, select: { id: true, name: true } }),
    prisma.item.findMany({ where: { tenantId }, select: { id: true, name: true, uom: true } }),
    prisma.inventoryTransaction.findMany({
      where: { tenantId },
      include: {
        item: { select: { name: true, uom: true } },
        warehouse: { select: { name: true } }
      },
      orderBy: { createdAt: "desc" },
      take: 50 // بنجيب أحدث 50 حركة عشان الصفحة متكونش تقيلة
    })
  ]);

  // 3. تهيئة البيانات عشان تناسب الواجهة (تحويل التواريخ لنصوص والكمية لرقم)
  const formattedTransactions = rawTransactions.map(tx => ({
    id: tx.id,
    type: tx.type,
    quantity: Number(tx.quantity),
    referenceDoc: tx.referenceDoc,
    // تنسيق التاريخ والوقت ليكون مقروء
    createdAt: new Date(tx.createdAt).toLocaleString('en-GB', { 
      year: 'numeric', month: 'short', day: '2-digit', 
      hour: '2-digit', minute:'2-digit' 
    }),
    item: tx.item,
    warehouse: tx.warehouse
  }));

  // 4. دالة الحفظ
  async function addTransaction(formData: FormData): Promise<{error?: string; success?: boolean}> {
    "use server";
    
    const type = formData.get("type") as TransactionType;
    const warehouseId = formData.get("warehouseId") as string;
    const itemId = formData.get("itemId") as string;
    const quantity = Number(formData.get("quantity"));
    const referenceDoc = formData.get("referenceDoc") as string;

    if (!type || !warehouseId || !itemId || !quantity || quantity <= 0) {
      return { error: "يرجى التأكد من تعبئة جميع الحقول المطلوبة بشكل صحيح (الكمية يجب أن تكون أكبر من 0)." };
    }

    try {
      await prisma.inventoryTransaction.create({
        data: {
          tenantId,
          type,
          warehouseId,
          itemId,
          quantity,
          referenceDoc: referenceDoc || null,
        }
      });
      
      // التحديث بيسمع هنا وفي صفحة جرد المخازن كمان
      revalidatePath("/dashboard/transactions");
      revalidatePath("/dashboard/stock"); 
      
      return { success: true };

    } catch (error) {
      console.error("Prisma Error:", error);
      const errorMessage = error instanceof Error ? error.message : "حدث خطأ في قاعدة البيانات";
      return { error: errorMessage };
    }
  }

  return (
    <TransactionsClient 
      warehouses={warehouses} 
      items={items} 
      transactions={formattedTransactions} 
      addAction={addTransaction} 
    />
  );
}