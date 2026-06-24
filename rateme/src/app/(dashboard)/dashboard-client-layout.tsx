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
    <div className="min-h-screen bg-[var(--bg-raised)] flex flex-col">
      {/* Top Header - Global */}
      <header className="h-16 border-b border-[var(--border)] bg-[var(--bg)] sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 shrink-0">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <img src="/logo.png" alt="Rateme" className="w-7 h-7 object-contain rounded-md" />
            <span className="text-sm font-bold tracking-tight text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
              Rateme
            </span>
          </div>
          
          {/* Divider */}
          <div className="hidden md:block w-px h-6 bg-[var(--border)]"></div>

          {/* Business Selector */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--bg-overlay)] hover:bg-[var(--border)] transition-colors cursor-pointer border border-[var(--border)]">
            <div className="w-5 h-5 rounded-md bg-[var(--color-primary-500)]/10 flex items-center justify-center text-[10px] font-bold text-[var(--color-primary-500)] uppercase">
              {businessInitials}
            </div>
            <span className="text-xs font-semibold text-[var(--text-primary)] truncate max-w-[150px]">{businessName}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] ml-1" />
          </div>
        </div>

        {/* Right Header Actions */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl hover:bg-[var(--bg-overlay)] transition-colors text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Notifications */}
          <button className="relative p-2 rounded-xl hover:bg-[var(--bg-overlay)] transition-colors text-[var(--text-secondary)] hover:text-[var(--text-primary)] hidden sm:block">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[var(--color-error)]" />
          </button>

          {/* User Profile */}
          <div className="relative">
            {loading ? (
              <div className="w-8 h-8 rounded-full bg-[var(--border)] animate-pulse border border-[var(--border)]" />
            ) : (
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="w-8 h-8 rounded-full bg-[var(--color-primary-500)] flex items-center justify-center text-white text-xs font-bold uppercase shadow-sm ring-2 ring-[var(--bg)]"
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
                    className="absolute top-full right-0 mt-2 w-56 bg-[var(--bg)] border border-[var(--border)] rounded-2xl p-2 shadow-lg z-50 overflow-hidden"
                  >
                    <div className="px-3 py-2 border-b border-[var(--border)] mb-1">
                      <p className="text-[10px] text-[var(--text-muted)] font-medium">Signed in as</p>
                      <p className="text-xs font-bold text-[var(--text-primary)] truncate">{user.name}</p>
                      <p className="text-[10px] text-[var(--text-secondary)] truncate">{user.email}</p>
                    </div>
                    <Link
                      href="/dashboard/settings"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-overlay)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      <Settings className="w-4 h-4 text-[var(--text-muted)]" /> Account Settings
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
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[var(--color-error)] hover:bg-[var(--color-error)]/10 transition-colors text-left"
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
      <nav className="sticky top-16 z-20 bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--border)] overflow-x-auto scrollbar-none shadow-sm">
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
                  "flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-bold transition-all shrink-0 border",
                  isActive
                    ? "bg-[var(--color-primary-500)]/10 border-[var(--color-primary-500)]/30 text-[var(--color-primary-500)] shadow-sm"
                    : "bg-[var(--bg-raised)] border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg-overlay)] hover:text-[var(--text-primary)] hover:border-[var(--text-muted)] hover:shadow-sm"
                )}
              >
                <item.icon className={cn("w-[18px] h-[18px]", isActive ? "text-[var(--color-primary-500)]" : "text-[var(--text-muted)]")} />
                {item.name}
                {badgeValue && (
                  <span className="ml-1.5 px-2 py-0.5 rounded-md text-[10px] font-bold bg-[var(--color-primary-500)]/20 text-[var(--color-primary-500)] border border-[var(--color-primary-500)]/20">
                    {badgeValue}
                  </span>
                )}
              </Link>
            );
          })}
          
          <div className="w-px h-8 bg-[var(--border)] mx-1" />
          
          <Link
            href="/dashboard/settings"
            className={cn(
              "flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-bold transition-all shrink-0 border",
              pathname === "/dashboard/settings"
                ? "bg-[var(--color-primary-500)]/10 border-[var(--color-primary-500)]/30 text-[var(--color-primary-500)] shadow-sm"
                : "bg-[var(--bg-raised)] border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg-overlay)] hover:text-[var(--text-primary)] hover:border-[var(--text-muted)] hover:shadow-sm"
            )}
          >
            <Settings className={cn("w-[18px] h-[18px]", pathname === "/dashboard/settings" ? "text-[var(--color-primary-500)]" : "text-[var(--text-muted)]")} />
            Settings
          </Link>
        </div>
      </nav>

      {/* Scrollable Dashboard View */}
      <main className="flex-1 overflow-y-auto bg-[var(--bg)]">
        <div className="max-w-6xl mx-auto w-full p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
