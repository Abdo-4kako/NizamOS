import { prisma } from "@/lib/prisma"; // التعديل الجوهري: استيراد النسخة المركزية
import EmployeesClient from "./EmployeesClient";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

// مفيش const prisma = new PrismaClient() هنا خلاص!

export default async function EmployeesPage() {
  // 1. التأكد من الشركة
  let defaultTenant = await prisma.tenant.findFirst();

  if (!defaultTenant) {
    defaultTenant = await prisma.tenant.create({
      data: { name: "الشركة الرئيسية" }
    });
  }

  const tenantId = defaultTenant.id;

  // 2. جلب الموظفين الحاليين للشركة دي بس
  const employees = await prisma.employee.findMany({
    where: { tenantId },
    orderBy: { createdAt: "desc" }
  });

  // 3. دالة الإضافة
  async function addEmployee(formData: FormData): Promise<{error?: string; success?: boolean}> {
    "use server";
    
    const name = formData.get("name") as string;
    const position = formData.get("position") as string;
    const salaryStr = formData.get("salary") as string;
    const department = formData.get("department") as string;

    const baseSalary = parseFloat(salaryStr);

    if (!name || !position || isNaN(baseSalary)) {
      return { error: "يرجى تعبئة جميع الحقول بشكل صحيح" };
    }

    try {
      await prisma.employee.create({
        data: {
          tenantId,
          name,
          position,
          baseSalary,
          department: department || "الإنتاج",
          status: "ACTIVE"
        }
      });
      
      revalidatePath("/dashboard/employees");
      return { success: true };

    } catch (error) {
      console.error("Prisma Error:", error);
      const errorMessage = error instanceof Error ? error.message : "حدث خطأ في قاعدة البيانات";
      return { error: errorMessage };
    }
  }

  // 4. دالة الحذف
  async function deleteEmployee(id: string): Promise<{error?: string; success?: boolean}> {
    "use server";
    
    try {
      await prisma.employee.delete({
        where: { id }
      });
      
      revalidatePath("/dashboard/employees");
      return { success: true };

    } catch (error) {
      console.error("Delete Error:", error);
      return { error: "فشل حذف الموظف، قد يكون مرتبطاً ببيانات أخرى." };
    }
  }

  return (
    <EmployeesClient 
      employees={employees} 
      addAction={addEmployee} 
      deleteAction={deleteEmployee} 
    />
  );
}