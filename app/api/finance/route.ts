// المسار: app/api/finance/route.ts
import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// جلب السجلات المالية (إيرادات ومصروفات)
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const tenantId = searchParams.get("tenantId");

    if (!tenantId) return NextResponse.json({ error: "معرف الشركة مطلوب" }, { status: 400 });

    const records = await prisma.financialRecord.findMany({
      where: { tenantId },
      orderBy: { date: 'desc' }
    });
    return NextResponse.json(records);
  } catch (error) {
    return NextResponse.json({ error: "حدث خطأ أثناء جلب السجلات" }, { status: 500 });
  }
}

// إضافة حركة مالية جديدة (صرف راتب، إيجار، إيراد مبيعات)
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { tenantId, type, category, amount, description } = body;

    const record = await prisma.financialRecord.create({
      data: {
        tenantId,
        type, // "INCOME" or "EXPENSE"
        category,
        amount: Number(amount),
        description,
      },
    });
    return NextResponse.json(record);
  } catch (error) {
    return NextResponse.json({ error: "حدث خطأ أثناء إضافة الحركة المالية" }, { status: 500 });
  }
}