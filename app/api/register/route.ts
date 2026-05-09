import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { tenantName, userName, email, password } = await req.json();

    if (!tenantName || !userName || !email || !password) {
      return NextResponse.json({ error: "جميع الحقول مطلوبة" }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: "البريد الإلكتروني مستخدم بالفعل، جرب تسجيل الدخول" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const tenant = await prisma.tenant.create({
      data: { name: tenantName },
    });

    await prisma.user.create({
      data: {
        name: userName,
        email,
        password: hashedPassword,
        role: "ADMIN",
        tenantId: tenant.id,
      },
    });

    return NextResponse.json({ success: true, message: "تم إنشاء الحساب بنجاح" }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "حدث خطأ في الخادم أثناء التسجيل" }, { status: 500 });
  }
}