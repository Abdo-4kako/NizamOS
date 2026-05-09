import WarehousesClient from "./WarehousesClient";
import { revalidatePath } from "next/cache";
// 1. استيراد النسخة الجاهزة بتاعتنا بدل بناء واحدة جديدة
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function WarehousesPage() {
  // 1. جلب أو إنشاء الشركة الافتراضية
  let defaultTenant = await prisma.tenant.findFirst();

  if (!defaultTenant) {
    defaultTenant = await prisma.tenant.create({
      data: { name: "الشركة الرئيسية" }
    });
  }

  const tenantId = defaultTenant.id;

  // 2. جلب قائمة المستودعات الخاصة بالشركة
  const warehouses = await prisma.warehouse.findMany({
    where: { tenantId },
    orderBy: { createdAt: "desc" }
  });

  // 3. دالة الحفظ (Server Action)
  async function addWarehouse(formData: FormData): Promise<{error?: string; success?: boolean}> {
    "use server";
    
    const name = formData.get("name") as string;
    const location = formData.get("location") as string;

    if (!name) {
      return { error: "يرجى كتابة اسم المستودع" };
    }

    try {
      await prisma.warehouse.create({
        data: {
          tenantId,
          name,
          location: location || null,
        }
      });
      
      revalidatePath("/dashboard/warehouses");
      return { success: true };

    } catch (error) { // هنا شلنا الـ any عشان TypeScript
      console.error("Prisma Error:", error);
      const errorMessage = error instanceof Error ? error.message : "حدث خطأ في قاعدة البيانات";
      return { error: errorMessage };
    }
  }

  return <WarehousesClient warehouses={warehouses} addAction={addWarehouse} />;
}