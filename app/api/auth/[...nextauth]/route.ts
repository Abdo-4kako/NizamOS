import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  const hashedPassword = await bcrypt.hash("admin123", 10);

  try {
    const setup = await prisma.tenant.create({
      data: {
        name: "مصنع نظام أوس الرئيسي",
        users: {
          create: {
            name: "م. عبد التواب",
            email: "admin@nizamos.com",
            password: hashedPassword,
            role: "ADMIN", // التعديل هنا: غيرنا OWNER لـ ADMIN
          },
        },
      },
    });

    return NextResponse.json({ success: true, setup });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "البيانات موجودة بالفعل أو حدث خطأ" }, { status: 500 });
  }
}