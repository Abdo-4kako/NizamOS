import { PrismaClient } from "@prisma/client";
import PurchasesClient from "./PurchasesClient";
import { revalidatePath } from "next/cache";
import nodemailer from "nodemailer"; // <-- استيراد مكتبة الإيميلات

const prisma = new PrismaClient();

interface InvoiceItemData {
  itemId: string;
  warehouseId: string;
  quantity: string | number;
  price: string | number;
}

export default async function PurchasesPage() {
  const anySupplier = await prisma.supplier.findFirst();
  const tenantId = anySupplier?.tenantId || "default_tenant";

  const [suppliers, items, warehouses, rawRecentInvoices] = await Promise.all([
    prisma.supplier.findMany({ where: { tenantId } }),
    prisma.item.findMany({ where: { tenantId } }),
    prisma.warehouse.findMany({ where: { tenantId } }),
    prisma.purchaseInvoice.findMany({
      where: { tenantId },
      include: { supplier: true, _count: { select: { items: true } } },
      orderBy: { createdAt: "desc" },
      take: 10,
    })
  ]);

  const formattedRecentInvoices = rawRecentInvoices.map(inv => ({
    id: inv.id,
    invoiceNo: inv.invoiceNo,
    totalAmount: Number(inv.totalAmount),
    date: inv.createdAt.toISOString().split("T")[0],
    supplier: { name: inv.supplier.name },
    _count: inv._count
  }));

  // دالة الحفظ (Server Action) 
  async function addPurchaseInvoice(formData: FormData) {
    "use server";
    
    const tId = tenantId; 
    const supplierId = formData.get("supplierId") as string;
    const invoiceNo = formData.get("invoiceNo") as string;
    const notes = formData.get("notes") as string | null;
    const itemsDataJson = formData.get("itemsData") as string; 

    if (!itemsDataJson) return;

    const itemsArr: InvoiceItemData[] = JSON.parse(itemsDataJson);

    const totalAmount = itemsArr.reduce((sum: number, item: InvoiceItemData) => {
      return sum + (Number(item.quantity) * Number(item.price));
    }, 0);

    try {
      // 1. تسجيل الفاتورة وتحديث المخازن
      await prisma.$transaction(async (tx) => {
        await tx.purchaseInvoice.create({
          data: {
            tenantId: tId,
            supplierId,
            invoiceNo,
            totalAmount,
            notes,
            items: {
              create: itemsArr.map((item: InvoiceItemData) => ({
                itemId: item.itemId,
                warehouseId: item.warehouseId,
                quantity: Number(item.quantity),
                unitPrice: Number(item.price),
                total: Number(item.quantity) * Number(item.price),
              }))
            }
          }
        });

        for (const item of itemsArr) {
          await tx.inventoryTransaction.create({
            data: {
              tenantId: tId,
              type: "IN", 
              quantity: Number(item.quantity),
              itemId: item.itemId,
              warehouseId: item.warehouseId,
              referenceDoc: invoiceNo 
            }
          });
        }
      });

      // 2. إرسال الإيميل للمدير (بتحصل بس لو الترانزاكشن نجحت والمخزن اتحدث)
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        // هنجيب اسم المورد عشان نكتبه في الإيميل
        const supplierName = suppliers.find(s => s.id === supplierId)?.name || "مورد غير مسجل";

        // تصميم الإيميل ليكون متناسق مع ألوان الـ SaaS بتاعنا
        const mailOptions = {
          from: `"NizamOS" <${process.env.EMAIL_USER}>`,
          to: process.env.ADMIN_EMAIL,
          subject: `🔔 إشعار نظام: فاتورة مشتريات جديدة (${invoiceNo})`,
          html: `
            <div dir="rtl" style="font-family: Arial, sans-serif; background-color: #f4f4f5; padding: 20px;">
              <div style="max-w: 600px; margin: 0 auto; background-color: #ffffff; padding: 30px; border-radius: 12px; border-top: 5px solid #00C896; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                <h2 style="color: #1e293b; margin-top: 0;">مرحباً،</h2>
                <p style="color: #475569; font-size: 16px;">تم تسجيل فاتورة مشتريات جديدة في النظام وتم تحديث أرصدة المخازن بنجاح.</p>
                
                <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                  <tr>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; color: #64748b;">رقم الفاتورة:</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold; color: #0f172a;">${invoiceNo}</td>
                  </tr>
                  <tr>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; color: #64748b;">المورد:</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold; color: #0f172a;">${supplierName}</td>
                  </tr>
                  <tr>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; color: #64748b;">عدد الأصناف:</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold; color: #0f172a;">${itemsArr.length} أصناف</td>
                  </tr>
                  <tr>
                    <td style="padding: 10px; color: #64748b;">إجمالي القيمة:</td>
                    <td style="padding: 10px; font-weight: bold; font-size: 18px; color: #00C896;">${totalAmount.toLocaleString()}</td>
                  </tr>
                </table>
                
                <p style="color: #94a3b8; font-size: 12px; text-align: center; margin-top: 30px;">
                  تم إرسال هذه الرسالة تلقائياً من نظام NizamOS.
                </p>
              </div>
            </div>
          `,
        };

        await transporter.sendMail(mailOptions);
        console.log("Email sent successfully!");
      } catch (emailError) {
        // بنطبع خطأ الإيميل في السيرفر بس مش بنعطل تسجيل الفاتورة
        console.error("Failed to send email:", emailError);
      }

      // 3. تحديث الواجهة
      revalidatePath("/dashboard/purchases");
      revalidatePath("/dashboard/stock"); 
      revalidatePath("/dashboard/transactions"); 
    } catch (error) {
      console.error("Error creating purchase invoice:", error);
    }
  }

  return (
    <PurchasesClient 
      suppliers={suppliers} 
      items={items} 
      warehouses={warehouses}
      recentInvoices={formattedRecentInvoices}
      addAction={addPurchaseInvoice}
    />
  );
}