"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  Users,
  GraduationCap,
  TrendingUp,
  AlertCircle,
  Activity,
  Bell,
  Search,
  LogOut,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  // Check auth on mount
  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
      router.push("/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    router.push("/login");
  };

  // Prevent flash of unauthenticated content
  if (isAuthenticated === null) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-semibold text-slate-500">Securing environment...</p>
        </div>
      </div>
    );
  }

  // Sidebar Menu Configuration
  const menuItems = [
    { name: "Dashboard", href: "/", icon: Activity },
    { name: "Students", href: "/students", icon: Users },
    { name: "Inquiries", href: "/inquiries", icon: TrendingUp },
    { name: "Courses", href: "/courses", icon: GraduationCap },
    { name: "Risks", href: "/risks", icon: AlertCircle },
  ];

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 font-sans overflow-hidden">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 hidden md:flex flex-col">
        {/* Brand Banner */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-500/20">
            iF
          </div>
          <span className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-950 to-indigo-600 dark:from-white dark:to-indigo-400">
            IntelliFlow
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-1.5">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.name} href={item.href} passHref>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={`w-full justify-start gap-3 rounded-xl py-5 transition-all ${
                    isActive
                      ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold"
                      : "text-slate-500 hover:text-slate-950 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                  }`}
                >
                  <item.icon className={`w-4 h-4 ${isActive ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400"}`} />
                  {item.name}
                </Button>
              </Link>
            );
          })}
        </nav>

        {/* Footer controls inside Sidebar */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-700 space-y-2">
          <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl flex items-center gap-2 border border-slate-100 dark:border-slate-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold shadow">
              AD
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">Administrator</p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate">admin@intelliflow.com</p>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            variant="ghost"
            className="w-full justify-start gap-3 text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl"
          >
            <LogOut className="w-4 h-4" />
            Logout Securely
          </Button>
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* TOP BAR */}
        <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-6 shrink-0">
          {/* Ask AI Search Widget */}
          <div className="flex items-center gap-3 w-full max-w-md bg-slate-100 dark:bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-200/50 dark:border-slate-800/80 focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500 transition-all">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <Input
              type="text"
              placeholder="Ask AI: 'Which students missed 3 classes?'"
              className="bg-transparent border-none p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0 text-xs text-slate-700 dark:text-slate-300 w-full placeholder:text-slate-400"
            />
            <div className="hidden sm:flex items-center gap-1 bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 px-1.5 py-0.5 rounded text-[10px] font-bold text-slate-400 uppercase select-none">
              <Sparkles className="w-2.5 h-2.5 text-indigo-500" />
              <span>AI Active</span>
            </div>
          </div>

          {/* Action Menu (Notifications, profile) */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative rounded-full hover:bg-slate-100 dark:hover:bg-slate-700">
              <Bell className="w-5 h-5 text-slate-500" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-600 rounded-full shadow shadow-indigo-500/40" />
            </Button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border-2 border-white dark:border-slate-800 shadow shadow-indigo-500/10"></div>
          </div>
        </header>

        {/* VIEWPORT LAYER */}
        <div className="flex-1 overflow-auto bg-slate-50 dark:bg-slate-900">
          {children}
        </div>
      </main>
    </div>
  );
}
