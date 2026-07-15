"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  QrCode,
  LayoutDashboard,
  UtensilsCrossed,
  ScanLine,
  Star,
  BarChart3,
  Sparkles,
  GitBranch,
  Users,
  Settings,
  Bell,
  MessageSquare,
  ShoppingCart,
  Heart,
  ChevronDown,
  Moon,
  Sun,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

interface SidebarItem {
  name: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
}

const sidebarItems: SidebarItem[] = [
  { name: "Overview", href: "/dashboard/overview", icon: LayoutDashboard },
  { name: "Reviews", href: "/dashboard/reviews", icon: Star },
  { name: "QR Codes", href: "/dashboard/qr-codes", icon: ScanLine },
  { name: "Digital Menu", href: "/dashboard/menu", icon: UtensilsCrossed },
  { name: "Orders", href: "/dashboard/orders", icon: ShoppingCart },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "Feedback", href: "/dashboard/feedback", icon: MessageSquare },
];

import { DashboardProvider, useDashboard } from "./dashboard-context";
import { signOutUser } from "@/app/actions/auth";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardProvider>
      <DashboardLayoutInner>{children}</DashboardLayoutInner>
    </DashboardProvider>
  );
}

function DashboardLayoutInner({ children }: { children: React.ReactNode }) {
  const { businessName, userName, userEmail, userInitials, loading, error, reviewCount, activeOrderCount } = useDashboard();
  const pathname = usePathname();
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Client-side authentication guard redirect
  useEffect(() => {
    if (!loading && error === "Not authenticated") {
      document.cookie = "rateme-user-id=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
      document.cookie = "rateme-user-role=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
      router.push("/login");
    }
  }, [loading, error, router]);

  const toggleTheme = () => {
    const nextMode = !darkMode;
    setDarkMode(nextMode);
    document.documentElement.setAttribute("data-theme", nextMode ? "dark" : "light");
  };

  const businessInitials = businessName
    ? businessName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "RM";

  const user = {
    name: userName || "User",
    email: userEmail || "",
    initials: userInitials || "U",
  };

  return (
    <div className="min-h-screen bg-[#FBFBFA] flex flex-col">
      {/* Top Header - Global */}
      <header className="h-16 border-b border-[#EAEAEA] bg-white sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 shrink-0">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <img src="/logo.png" alt="Rateme" className="w-7 h-7 object-contain rounded-md" />
            <span className="text-sm font-bold tracking-tight text-[#111111]" style={{ fontFamily: "var(--font-display)" }}>
              Rateme
            </span>
          </div>
          
          {/* Divider */}
          <div className="hidden md:block w-px h-6 bg-[#EAEAEA]"></div>

          {/* Business Selector */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-[6px] bg-[#F7F6F3] hover:bg-[#EAEAEA] transition-colors cursor-pointer border border-[#EAEAEA]">
            <div className="w-5 h-5 rounded-[4px] bg-[#111111] flex items-center justify-center text-[10px] font-bold text-white uppercase">
              {businessInitials}
            </div>
            <span className="text-xs font-semibold text-[#111111] truncate max-w-[150px]">{businessName}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#787774] ml-1" />
          </div>
        </div>

        {/* Right Header Actions */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl hover:bg-[#F7F6F3] transition-colors text-[#787774] hover:text-[#111111]"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Notifications */}
          <button className="relative p-2 rounded-xl hover:bg-[#F7F6F3] transition-colors text-[#787774] hover:text-[#111111] hidden sm:block">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#9F2F2D]" />
          </button>

          {/* User Profile */}
          <div className="relative">
            {loading ? (
              <div className="w-8 h-8 rounded-[6px] bg-[#EAEAEA] animate-pulse border border-[#EAEAEA]" />
            ) : (
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="w-8 h-8 rounded-[6px] bg-[#111111] hover:bg-[#333333] flex items-center justify-center text-white text-xs font-bold uppercase transition-colors"
              >
                {user.initials}
              </button>
            )}

            <AnimatePresence>
              {profileOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    className="absolute top-full right-0 mt-2 w-56 bg-white border border-[#EAEAEA] rounded-lg p-2 shadow-[0_4px_12px_rgba(0,0,0,0.03)] z-50 overflow-hidden"
                  >
                    <div className="px-3 py-2 border-b border-[#EAEAEA] mb-1">
                      <p className="text-[10px] text-[#A8A8A7] font-medium">Signed in as</p>
                      <p className="text-xs font-bold text-[#111111] truncate">{user.name}</p>
                      <p className="text-[10px] text-[#787774] truncate">{user.email}</p>
                    </div>
                    <Link
                      href="/dashboard/settings"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-[6px] text-xs font-medium text-[#787774] hover:bg-[#F7F6F3] hover:text-[#111111] transition-colors"
                    >
                      <Settings className="w-4 h-4 text-[#787774]" /> Account Settings
                    </Link>
                    <button
                      onClick={async () => {
                        setProfileOpen(false);
                        const supabase = createClient();
                        await supabase.auth.signOut();
                        try {
                          await signOutUser();
                        } catch (err) {
                          console.error("Failed to delete session cookies:", err);
                        }
                        window.location.href = "/login";
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[6px] text-xs font-medium text-[#9F2F2D] hover:bg-[#FDEBEC] transition-colors text-left cursor-pointer border-0"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Global Top Navigation */}
      <nav className="sticky top-16 z-20 bg-white/95 backdrop-blur-md border-b border-[#EAEAEA] overflow-x-auto scrollbar-none shadow-[0_1px_3px_rgba(0,0,0,0.01)]">
        <div className="flex items-center px-4 sm:px-6 py-3 gap-3 min-w-max max-w-6xl mx-auto w-full">
          {sidebarItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            let badgeValue = item.badge;
            if (item.name === "Reviews") {
              badgeValue = reviewCount > 0 ? String(reviewCount) : undefined;
            } else if (item.name === "Orders") {
              badgeValue = activeOrderCount > 0 ? String(activeOrderCount) : undefined;
            }
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-[6px] text-xs font-semibold transition-colors shrink-0 border",
                  isActive
                    ? "bg-[#111111] border-[#111111] text-white"
                    : "bg-white border-[#EAEAEA] text-[#787774] hover:bg-[#F7F6F3] hover:text-[#111111]"
                )}
              >
                <item.icon className={cn("w-3.5 h-3.5", isActive ? "text-white" : "text-[#787774]")} />
                {item.name}
                {badgeValue && (
                  <span className={cn(
                    "ml-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold",
                    isActive
                      ? "bg-white/20 text-white"
                      : item.name === "Reviews"
                      ? "bg-[#E1F3FE] text-[#1F6C9F]"
                      : "bg-[#EDF3EC] text-[#346538]"
                  )}>
                    {badgeValue}
                  </span>
                )}
              </Link>
            );
          })}
          
          <div className="w-px h-8 bg-[#EAEAEA] mx-1" />
          
          <Link
            href="/dashboard/settings"
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-[6px] text-xs font-semibold transition-colors shrink-0 border",
              pathname === "/dashboard/settings"
                ? "bg-[#111111] border-[#111111] text-white"
                : "bg-white border-[#EAEAEA] text-[#787774] hover:bg-[#F7F6F3] hover:text-[#111111]"
            )}
          >
            <Settings className={cn("w-3.5 h-3.5", pathname === "/dashboard/settings" ? "text-white" : "text-[#787774]")} />
            Settings
          </Link>
        </div>
      </nav>

      {/* Scrollable Dashboard View */}
      <main className="flex-1 overflow-y-auto bg-[#FBFBFA]">
        <div className="max-w-6xl mx-auto w-full p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
