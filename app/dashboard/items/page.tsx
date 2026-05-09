import { PrismaClient, ItemType } from "@prisma/client";
import ItemsClient from "./ItemsClient";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

const prisma = new PrismaClient();

export default async function ItemsPage() {
  let defaultTenant = await prisma.tenant.findFirst();

  if (!defaultTenant) {
    defaultTenant = await prisma.tenant.create({
      data: { name: "الشركة الرئيسية" }
    });
  }

  const tenantId = defaultTenant.id;

  const items = await prisma.item.findMany({
    where: { tenantId },
    orderBy: { createdAt: "desc" }
  });

  async function addItemAction(formData: FormData): Promise<{error?: string; success?: boolean}> {
    "use server";
    
    const name = formData.get("name") as string;
    const sku = formData.get("sku") as string;
    const type = formData.get("type") as ItemType;
    const uom = formData.get("uom") as string;

    if (!name || !sku || !uom) {
      return { error: "يرجى تعبئة جميع الحقول المطلوبة" };
    }

    try {
      await prisma.item.create({
        data: {
          tenantId,
          name,
          sku,
          type,
          uom,
        }
      });
      
      revalidatePath("/dashboard/items");
      return { success: true };

    } catch (error) { // التعديل 1: شلنا الـ : any
      console.error("Prisma Error:", error);
      
      // التعديل 2: طريقة آمنة للـ TypeScript عشان نقرأ كود الخطأ
      const err = error as { code?: string };
      
      if (err?.code === 'P2002') {
        return { error: "كود الصنف (SKU) مستخدم بالفعل في صنف آخر، يرجى اختيار كود فريد." };
      }

      const errorMessage = error instanceof Error ? error.message : "حدث خطأ في قاعدة البيانات";
      return { error: errorMessage };
    }
  }

  return <ItemsClient items={items} addItemAction={addItemAction} />;
}