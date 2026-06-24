"use client";

import { motion } from "framer-motion";

import { useState, useEffect, useCallback } from "react";
import { useDashboard } from "@/app/(dashboard)/dashboard-context";
import { getOverviewData } from "@/app/actions/dashboard";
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
  LineChart,
  Line,
  Cell
} from "recharts";
import { formatCurrency } from "@/lib/utils";

const fadeInUp = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.03 } },
};

interface AnalyticsData {
  stats?: {
    totalScans?: string;
    totalReviews?: string;
    avgRating?: string;
    menuViews?: string;
    activeOrders?: string;
    thisMonthRevenue?: number;
  };
  scanTrends?: Array<{ name: string; scans: number; reviews: number }>;
  revenueTrends?: Array<{ name: string; revenue: number }>;
}

export default function AnalyticsPage() {
  const { branchId, loading: contextLoading } = useDashboard();
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAnalytics = useCallback(async () => {
    if (!branchId) return;
    try {
      setLoading(true);
      const res = await getOverviewData(branchId);
      if (res.success) {
        setData(res.data);
        setError(null);
      } else {
        setError(res.error || "Failed to load analytics trends.");
      }
    } catch (err: unknown) {
      console.error(err);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }, [branchId]);

  useEffect(() => {
    if (contextLoading) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadAnalytics();
  }, [branchId, contextLoading, loadAnalytics]);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse w-full max-w-7xl mx-auto">
        <div className="h-8 w-48 bg-[var(--bg-overlay)] rounded-xl mb-4" />
        <div className="h-[400px] w-full bg-[var(--bg-raised)] rounded-2xl border border-[var(--border)] animate-pulse" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-[var(--color-error)]/20 bg-[var(--color-error)]/5 p-6 text-center space-y-4 max-w-md mx-auto mt-12">
        <h3 className="text-lg font-semibold">Failed to Load Analytics</h3>
        <p className="text-sm text-[var(--text-muted)]">{error}</p>
        <button
          onClick={loadAnalytics}
          className="px-4 py-2 bg-[var(--color-error)] text-white text-xs font-semibold rounded-xl"
        >
          Retry
        </button>
      </div>
    );
  }

  // Funnel conversion rate
  const totalScansInt = data?.stats?.totalScans ? parseInt(data.stats.totalScans.replace(/,/g, "")) : 100;
  const menuViewsInt = data?.stats?.menuViews ? parseInt(data.stats.menuViews.replace(/,/g, "")) : 70;
  const totalReviewsInt = data?.stats?.totalReviews ? parseInt(data.stats.totalReviews.replace(/,/g, "")) : 10;
  
  const scanToMenuPct = totalScansInt > 0 ? Math.round((menuViewsInt / totalScansInt) * 100) : 70;
  const menuToReviewPct = menuViewsInt > 0 ? Math.round((totalReviewsInt / menuViewsInt) * 100) : 15;

  const funnelData = [
    { stage: "QR Scans", count: totalScansInt, color: "#6366F1" },
    { stage: "Menu Views", count: menuViewsInt, color: "#3B82F6" },
    { stage: "Reviews Submitted", count: totalReviewsInt, color: "#10B981" },
  ];

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="space-y-6 max-w-7xl mx-auto"
    >
      {/* Header */}
      <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
            Business Intelligence & Reports
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-1.5">
            Deep dive into dining menu conversions, daily scan trends, and monthly revenue performance.
          </p>
        </div>
      </motion.div>

      {/* Grid Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scans and Reviews Line Graph */}
        <motion.div variants={fadeInUp} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5">
          <h3 className="text-sm font-bold text-[var(--text-primary)] mb-4" style={{ fontFamily: "var(--font-display)" }}>Daily Traffic Analysis</h3>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data?.scanTrends || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="scans" stroke="#6366F1" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="reviews" stroke="#10B981" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Conversion Funnel */}
        <motion.div variants={fadeInUp} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-[var(--text-primary)] mb-1" style={{ fontFamily: "var(--font-display)" }}>Scan to Review Conversion Funnel</h3>
            <p className="text-[10px] text-[var(--text-muted)]">Analysis of digital customer interactions</p>
          </div>
          
          <div className="h-[220px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} vertical={true} />
                <XAxis type="number" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis dataKey="stage" type="category" tick={{ fill: "var(--text-muted)", fontSize: 11 }} width={120} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={20}>
                  {funnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-4 mt-3">
            <div className="text-center">
              <div className="text-sm font-bold text-[#3B82F6]">{scanToMenuPct}%</div>
              <div className="text-[10px] text-[var(--text-muted)]">Scan to Menu Conversion</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-bold text-[#10B981]">{menuToReviewPct}%</div>
              <div className="text-[10px] text-[var(--text-muted)]">Menu to Review Submission</div>
            </div>
          </div>
        </motion.div>

        {/* Revenue Trend */}
        <motion.div variants={fadeInUp} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5 lg:col-span-2">
          <h3 className="text-sm font-bold text-[var(--text-primary)] mb-4" style={{ fontFamily: "var(--font-display)" }}>Monthly Revenue Growth</h3>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.revenueTrends || []}>
                <defs>
                  <linearGradient id="analyticsRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity={0.04} />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v.toLocaleString("en-IN")}`} />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                <Area type="monotone" dataKey="revenue" stroke="#6366F1" fill="url(#analyticsRevenue)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
