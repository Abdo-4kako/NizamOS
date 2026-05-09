import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function GET() {
  try {
    const hashedPassword = await bcrypt.hash("123456", 10);

    // تغيير الإيميل مؤقتاً عشان نتأكد إن المشكلة مش "تكرار بيانات"
    const setup = await prisma.tenant.create({
      data: {
        name: "مصنع نظام أوس الرئيسي",
        users: {
          create: {
            name: "م. عبد التواب",
            email: `admin_${Date.now()}@nizamos.com`, // إيميل فريد في كل مرة
            password: hashedPassword,
            role: "OWNER",
          },
        },
      },
    });

    return NextResponse.json({ message: "تم إنشاء الحساب بنجاح!", setup });
  } catch (error) {
    // اطبع الإيرور هنا في الـ Terminal عشان نشوفه
    console.error("CRITICAL SETUP ERROR:", error);
    
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ 
      error: "حدث خطأ أثناء الإعداد", 
      details: errorMessage 
    }, { status: 500 });
  }
}