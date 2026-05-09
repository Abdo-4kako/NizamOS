import SuppliersClient from "./SuppliersClient";
import { revalidatePath } from "next/cache";
// 1. الاستيراد السحري بتاعنا لتوحيد الاتصال بقاعدة البيانات
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function SuppliersPage() {
  // 1. البحث عن الشركة (Tenant) مش اليوزر
  let defaultTenant = await prisma.tenant.findFirst();

  // 2. لو مفيش شركة متسجلة خالص في الداتا بيز، هننشئ وحدة افتراضية عشان النظام ميقفش
  if (!defaultTenant) {
    defaultTenant = await prisma.tenant.create({
      data: { name: "الشركة الرئيسية" } // تقدر تغير الاسم ده براحتك
    });
  }

  const tenantId = defaultTenant.id;

  // جلب الموردين الخاصين بالشركة دي
  const suppliers = await prisma.supplier.findMany({
    where: { tenantId },
    orderBy: { createdAt: "desc" }
  });

  async function addSupplier(formData: FormData): Promise<{error?: string; success?: boolean}> {
    "use server";
    
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const email = formData.get("email") as string;

    if (!name) return { error: "اسم المورد مطلوب" };

    try {
      // إنشاء المورد وربطه بالشركة الصحيحة
      await prisma.supplier.create({
        data: {
          tenantId: tenantId, 
          name,
          phone: phone || null,
          email: email || null,
        }
      });
      
      revalidatePath("/dashboard/suppliers");
      return { success: true };

    } catch (error) {
      console.error("Prisma Error:", error);
      const errorMessage = error instanceof Error ? error.message : "حدث خطأ غير معروف في قاعدة البيانات";
      return { error: errorMessage };
    }
  }

  return <SuppliersClient suppliers={suppliers} addAction={addSupplier} />;
}