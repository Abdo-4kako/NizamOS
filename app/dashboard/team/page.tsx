import { Role } from "@prisma/client";
import TeamClient from "./TeamClient";
import { revalidatePath } from "next/cache";
// 1. استيراد النسخة الجاهزة بتاعتنا بدل بناء واحدة جديدة
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function TeamPage() {
  // 1. التأكد من وجود الشركة
  let defaultTenant = await prisma.tenant.findFirst();

  if (!defaultTenant) {
    defaultTenant = await prisma.tenant.create({
      data: { name: "الشركة الرئيسية" }
    });
  }

  const tenantId = defaultTenant.id;

  // 2. جلب فريق العمل (من جدول User)
  const team = await prisma.user.findMany({
    where: { tenantId },
    orderBy: { createdAt: "desc" }
  });

  // 3. دالة الحفظ
  async function addMember(formData: FormData): Promise<{error?: string; success?: boolean}> {
    "use server";
    
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const role = formData.get("role") as Role; // تحويل لنوع الـ Enum

    if (!name || !email || !password) {
      return { error: "يرجى تعبئة جميع الحقول المطلوبة" };
    }

    try {
      await prisma.user.create({
        data: {
          tenantId,
          name,
          email,
          password, 
          role,
        }
      });
      
      revalidatePath("/dashboard/team");
      return { success: true };

    } catch (error) {
      console.error("Prisma Error:", error);
      
      // كشف الخطأ لو الإيميل متكرر (P2002)
      const err = error as { code?: string };
      if (err?.code === 'P2002') {
        return { error: "البريد الإلكتروني مستخدم بالفعل! يرجى استخدام بريد إلكتروني آخر." };
      }

      const errorMessage = error instanceof Error ? error.message : "حدث خطأ في قاعدة البيانات";
      return { error: errorMessage };
    }
  }

  return <TeamClient team={team} addAction={addMember} />;
}