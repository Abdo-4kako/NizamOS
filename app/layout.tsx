import type { Metadata } from "next";
// 1. استيراد الخطوط العربية بدلاً من Geist
import { Cairo, Tajawal } from "next/font/google";
import "./globals.css";

// 2. إعداد خط Cairo للنصوص العادية
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

// 3. إعداد خط Tajawal للعناوين البارزة
const tajawal = Tajawal({
  variable: "--font-tajawal",
  weight: ["400", "500", "700", "900"],
  subsets: ["arabic", "latin"],
});

// 4. تحديث الـ Metadata لتعبر عن النظام بتاعك
export const metadata: Metadata = {
  title: "NizamOS | نظام إدارة المصانع",
  description: "نظام سحابي متكامل لإدارة المصانع، المستودعات، والموردين",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // 5. ضبط اتجاه الصفحة الافتراضي واللغة
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${tajawal.variable} antialiased`}
    >
      {/* 6. توحيد لون الخلفية الداكن والخط الافتراضي على مستوى النظام كله */}
      <body className="min-h-[100dvh] bg-[#0C0E14] text-slate-300 font-cairo flex flex-col">
        {children}
      </body>
    </html>
  );
}