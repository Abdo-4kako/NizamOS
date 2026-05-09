"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="flex items-center gap-3 px-4 py-3 w-full rounded-xl hover:bg-red-500/10 text-red-400 transition-all duration-300 font-bold text-sm text-start group border border-transparent hover:border-red-500/20"
    >
      <LogOut size={18} className="text-red-400/80 group-hover:text-red-500 transition-colors" />
      <span className="group-hover:text-red-500 transition-colors">تسجيل الخروج</span>
    </button>
  );
}