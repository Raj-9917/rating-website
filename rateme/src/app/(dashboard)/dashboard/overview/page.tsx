"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ScanLine,
  Star,
  TrendingUp,
  ShoppingCart,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  UtensilsCrossed,
  BarChart3,
  Sparkles,
  Plus,
  ChevronRight,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { cn, formatCurrency } from "@/lib/utils";
import { getOverviewData } from "@/app/actions/dashboard";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.03 } },
};





// Custom Tooltip
function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (!active || !payload) return null;
  return (
    <div className="glass rounded-xl p-3 shadow-lg border border-[var(--border)]">
      <p className="text-xs font-medium text-[var(--text-muted)] mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm font-semibold" style={{ color: entry.color }}>
          {entry.name}: {entry.name === "revenue" ? formatCurrency(entry.value) : entry.value}
        </p>
      ))}
    </div>
  );
}

import { useDashboard } from "@/app/(dashboard)/dashboard-context";

interface OverviewData {
  stats: {
    totalScans: string;
    totalReviews: string;
    avgRating: string;
    menuViews: string;
    activeOrders: string;
    thisMonthRevenue: number;
  };
  recentReviews: Array<{
    id: string;
    name: string;
    avatar: string;
    rating: number;
    text: string;
    time: string;
  }>;
  recentOrders: Array<{
    id: string;
    items: number;
    total: number;
    status: string;
    time: string;
  }>;
  scanTrends: Array<{
    name: string;
    scans: number;
    reviews: number;
  }>;
  revenueTrends: Array<{
    name: string;
    revenue: number;
  }>;
}

export default function OverviewPage() {
  const { branchId, userName, businessName, loading: contextLoading } = useDashboard();
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dashboardData, setDashboardData] = useState<OverviewData | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    if (contextLoading || !branchId) return;

    const loadDashboard = async () => {
      try {
        setLoading(true);
        const overviewRes = await getOverviewData(branchId);
        if (!overviewRes.success) {
          setError(overviewRes.error || "Failed to load dashboard metrics");
          return;
        }

        setDashboardData(overviewRes.data);
        setError(null);
      } catch (err: unknown) {
        console.error("Failed to load dashboard overview:", err);
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [branchId, contextLoading]);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        {/* Header Skeleton */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-2">
            <div className="h-8 w-48 bg-[var(--bg-overlay)] rounded-xl" />
            <div className="h-4 w-64 bg-[var(--bg-overlay)] rounded-xl" />
          </div>
          <div className="flex gap-3">
            <div className="h-10 w-24 bg-[var(--bg-overlay)] rounded-xl" />
            <div className="h-10 w-32 bg-[var(--bg-overlay)] rounded-xl" />
          </div>
        </div>
        
        {/* Stats Grid Skeleton */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-lg bg-[var(--bg-overlay)]" />
                <div className="h-4 w-12 bg-[var(--bg-overlay)] rounded-lg" />
              </div>
              <div className="h-7 w-20 bg-[var(--bg-overlay)] rounded-lg" />
              <div className="h-3 w-24 bg-[var(--bg-overlay)] rounded-lg" />
            </div>
          ))}
        </div>

        {/* Charts Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-[320px] rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5 flex flex-col justify-between">
            <div className="h-6 w-36 bg-[var(--bg-overlay)] rounded-lg" />
            <div className="h-[200px] w-full bg-[var(--bg-overlay)] rounded-xl" />
          </div>
          <div className="h-[320px] rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5 flex flex-col justify-between">
            <div className="h-6 w-36 bg-[var(--bg-overlay)] rounded-lg" />
            <div className="h-[200px] w-full bg-[var(--bg-overlay)] rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-[var(--color-error)]/20 bg-[var(--color-error)]/5 p-6 text-center space-y-4 max-w-md mx-auto mt-12">
        <div className="w-12 h-12 rounded-full bg-[var(--color-error)]/10 flex items-center justify-center mx-auto text-[var(--color-error)]">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-semibold">Failed to Load Dashboard</h3>
        <p className="text-sm text-[var(--text-muted)]">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-[var(--color-error)] text-white text-xs font-semibold rounded-xl"
        >
          Retry
        </button>
      </div>
    );
  }

  const stats = [
    {
      title: "Total QR Scans",
      value: dashboardData?.stats?.totalScans || "0",
      change: parseInt(dashboardData?.stats?.totalScans || "0", 10) > 0 ? "+18.2%" : "",
      trend: "up",
      icon: ScanLine,
      color: "var(--color-primary-500)",
      bgColor: "var(--color-primary-500)",
    },
    {
      title: "Total Reviews",
      value: dashboardData?.stats?.totalReviews || "0",
      change: parseInt(dashboardData?.stats?.totalReviews || "0", 10) > 0 ? "+12.5%" : "",
      trend: "up",
      icon: Star,
      color: "var(--color-star)",
      bgColor: "var(--color-star)",
    },
    {
      title: "Avg. Rating",
      value: dashboardData?.stats?.avgRating || "0.0",
      change: parseFloat(dashboardData?.stats?.avgRating || "0.0") > 0 ? "+0.3" : "",
      trend: "up",
      icon: TrendingUp,
      color: "var(--color-success)",
      bgColor: "var(--color-success)",
    },
    {
      title: "Menu Views",
      value: dashboardData?.stats?.menuViews || "0",
      change: parseInt(dashboardData?.stats?.menuViews || "0", 10) > 0 ? "+24.1%" : "",
      trend: "up",
      icon: Eye,
      color: "var(--color-accent-500)",
      bgColor: "var(--color-accent-500)",
    },
    {
      title: "Active Orders",
      value: dashboardData?.stats?.activeOrders || "0",
      change: parseInt(dashboardData?.stats?.activeOrders || "0", 10) > 0 ? "+8" : "",
      trend: "up",
      icon: ShoppingCart,
      color: "var(--color-info)",
      bgColor: "var(--color-info)",
    },
    {
      title: "This Month Revenue",
      value: formatCurrency(dashboardData?.stats?.thisMonthRevenue || 0),
      change: (dashboardData?.stats?.thisMonthRevenue || 0) > 0 ? "+31%" : "",
      trend: "up",
      icon: TrendingUp,
      color: "var(--color-rose-500)",
      bgColor: "var(--color-rose-500)",
    },
  ];

  const quickActions = [
    { name: "Add Menu Item", icon: UtensilsCrossed, href: "/dashboard/menu", color: "var(--color-accent-500)" },
    { name: "Generate QR", icon: ScanLine, href: "/dashboard/qr-codes", color: "var(--color-primary-500)" },
    { name: "View Analytics", icon: BarChart3, href: "/dashboard/analytics", color: "var(--color-info)" },
    { name: "AI Insights", icon: Sparkles, href: "/dashboard/ai-insights", color: "var(--color-rose-500)" },
  ];

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Page Header */}
      <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
            Good evening, {userName} 👋
          </h1>
          <p className="text-[var(--text-secondary)] mt-1">
            Here&apos;s what&apos;s happening at {businessName} today.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/dashboard/menu"
            className="px-4 py-2.5 rounded-xl text-sm font-medium border border-[var(--border)] hover:bg-[var(--bg-overlay)] transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Item
          </Link>
          <Link
            href="/dashboard/qr-codes"
            className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white gradient-primary hover:shadow-[var(--shadow-glow-sm)] transition-all flex items-center gap-2"
          >
            <ScanLine className="w-4 h-4" />
            Generate QR
          </Link>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={fadeInUp} className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 hover:shadow-[var(--shadow-card)] transition-all duration-300 group"
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: `color-mix(in oklch, ${stat.bgColor}, transparent 88%)` }}
              >
                <stat.icon className="w-[18px] h-[18px]" style={{ color: stat.color }} />
              </div>
              {stat.change && (
                <span
                  className={cn(
                    "text-xs font-semibold flex items-center gap-0.5",
                    stat.trend === "up" ? "text-[var(--color-success)]" : "text-[var(--color-error)]"
                  )}
                >
                  {stat.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.change}
                </span>
              )}
            </div>
            <div className="text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
              {stat.value}
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-0.5">{stat.title}</div>
          </div>
        ))}
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scans & Reviews Chart */}
        <motion.div variants={fadeInUp} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-semibold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
                QR Scans & Reviews
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">Last 7 days</p>
            </div>
            <div className="flex gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#6366F1]" />
                Scans
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                Reviews
              </span>
            </div>
          </div>
          {mounted ? (
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={dashboardData?.scanTrends || []}>
                <defs>
                  <linearGradient id="scanGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity={0.04} />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="reviewGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity={0.04} />
                    <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="scans" stroke="#6366F1" fill="url(#scanGradient)" strokeWidth={2} />
                <Area type="monotone" dataKey="reviews" stroke="#10B981" fill="url(#reviewGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[240px] w-full flex items-center justify-center text-xs text-[var(--text-muted)] bg-[var(--bg)]/10 rounded-xl border border-[var(--border)]/20 border-dashed">
              Loading scans analysis...
            </div>
          )}
        </motion.div>

        {/* Revenue Chart */}
        <motion.div variants={fadeInUp} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-semibold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
                Revenue
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">Last 6 months</p>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
                {formatCurrency(dashboardData?.stats?.thisMonthRevenue || 0)}
              </div>
              {(dashboardData?.stats?.thisMonthRevenue || 0) > 0 && (
                <span className="text-[10px] text-[var(--color-success)] font-bold">+31% from last month</span>
              )}
            </div>
          </div>
          {mounted ? (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={dashboardData?.revenueTrends || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v / 1000}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="revenue" fill="#6366F1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[240px] w-full flex items-center justify-center text-xs text-[var(--text-muted)] bg-[var(--bg)]/10 rounded-xl border border-[var(--border)]/20 border-dashed">
              Loading revenue metrics...
            </div>
          )}
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Reviews */}
        <motion.div variants={fadeInUp} className="lg:col-span-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-semibold" style={{ fontFamily: "var(--font-display)" }}>
              Recent Reviews
            </h3>
            <Link href="/dashboard/reviews" className="text-xs font-medium text-[var(--color-primary-400)] hover:text-[var(--color-primary-300)] flex items-center gap-1">
              View all <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-4">
            {(dashboardData?.recentReviews || []).map((review: { id: string; name: string; avatar: string; rating: number; text: string; time: string }) => (
              <div key={review.id} className="flex gap-3 p-3 rounded-xl hover:bg-[var(--bg-overlay)] transition-colors">
                <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {review.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{review.name}</span>
                    <span className="text-xs text-[var(--text-muted)]">{review.time}</span>
                  </div>
                  <div className="flex gap-0.5 my-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "w-3 h-3",
                          i < review.rating
                            ? "fill-[var(--color-star)] text-[var(--color-star)]"
                            : "text-[var(--border)]"
                        )}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] truncate">{review.text}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions + Recent Orders */}
        <motion.div variants={fadeInUp} className="space-y-6">
          {/* Quick Actions */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5">
            <h3 className="text-base font-semibold mb-4" style={{ fontFamily: "var(--font-display)" }}>
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action) => (
                <Link
                  key={action.name}
                  href={action.href}
                  className="p-3 rounded-xl border border-[var(--border)] hover:border-[var(--color-primary-500)]/30 hover:bg-[var(--bg-overlay)] transition-all duration-300 text-center group"
                >
                  <div
                    className="w-9 h-9 rounded-lg mx-auto mb-2 flex items-center justify-center group-hover:scale-110 transition-transform"
                    style={{ background: `color-mix(in oklch, ${action.color}, transparent 85%)` }}
                  >
                    <action.icon className="w-[18px] h-[18px]" style={{ color: action.color }} />
                  </div>
                  <span className="text-xs font-medium">{action.name}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Orders */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold" style={{ fontFamily: "var(--font-display)" }}>
                Recent Orders
              </h3>
              <Link href="/dashboard/orders" className="text-xs font-medium text-[var(--color-primary-400)] flex items-center gap-1">
                View all <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {(dashboardData?.recentOrders || []).map((order: { id: string; items: number; total: number; status: string; time: string }) => (
                <div key={order.id} className="flex items-center justify-between p-2.5 rounded-lg hover:bg-[var(--bg-overlay)] transition-colors">
                  <div>
                    <div className="text-sm font-semibold">{order.id}</div>
                    <div className="text-xs text-[var(--text-muted)]">{order.items} items • {order.time}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold">{formatCurrency(order.total)}</div>
                    <span className={cn(
                      "text-xs font-medium capitalize",
                      order.status === "preparing" ? "text-[var(--color-warning)]" :
                      order.status === "ready" ? "text-[var(--color-info)]" :
                      "text-[var(--color-success)]"
                    )}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* AI Insight Banner */}
      <motion.div
        variants={fadeInUp}
        className="rounded-2xl border border-[var(--color-primary-500)]/20 bg-gradient-to-r from-[var(--color-primary-500)]/5 via-[var(--color-accent-500)]/5 to-[var(--color-rose-500)]/5 p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
      >
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shrink-0">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-semibold mb-1">AI Insight</h4>
          <p className="text-sm text-[var(--text-secondary)]">
            &ldquo;Customers appreciate your biryani quality but frequently mention slow service during 
            Friday dinner hours. Consider adding extra staff on Fridays between 7-9 PM.&rdquo;
          </p>
        </div>
        <Link
          href="/dashboard/ai-insights"
          className="px-4 py-2 rounded-xl text-sm font-medium border border-[var(--color-primary-500)]/30 hover:bg-[var(--color-primary-500)]/10 transition-all whitespace-nowrap flex items-center gap-1.5"
        >
          View Insights <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </motion.div>
    </motion.div>
  );
}
