import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(req: NextRequest) {
  // بنجيب بيانات المستخدم اللي عامل Login
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const { pathname } = req.nextUrl;

  // 1. حماية لوحة تحكم المؤسس (Super Admin)
  if (pathname.startsWith('/super-admin')) {
    // لو مش عامل تسجيل دخول، أو الرول بتاعته مش SUPER_ADMIN
    if (!token || token.role !== 'SUPER_ADMIN') {
      // اطرده فوراً لصفحة الـ Login
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  // 2. حماية لوحة تحكم المصانع العادية (Dashboard)
  if (pathname.startsWith('/dashboard')) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  return NextResponse.next();
}

// هنا بنحدد المسارات اللي الـ Middleware هيراقبها
export const config = {
  matcher: ['/super-admin/:path*', '/dashboard/:path*'],
};