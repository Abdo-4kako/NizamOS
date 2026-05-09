import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const hashedPassword = await bcrypt.hash("123456", 10);

    const tenant = await prisma.tenant.create({
      data: {
        name: "مصنع نظام أوس الرئيسي",
        users: {
          create: {
            name: "م. عبد التواب",
            email: "admin@nizamos.com",
            password: hashedPassword,
            role: "OWNER",
          },
        },
      },
    });

    return NextResponse.json({ message: "تم إنشاء الحساب بنجاح!", tenant });
  } catch (error) {
    console.error("Setup Error:", error); 
    return NextResponse.json({ error: "حدث خطأ أو الحساب موجود بالفعل" }, { status: 500 });
  }
}