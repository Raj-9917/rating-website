"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Inbox, Search, CheckCircle, ShieldCheck, Star } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { useDashboard } from "@/app/(dashboard)/dashboard-context";
import { getFeedback, updateFeedbackStatus } from "@/app/actions/dashboard";

interface FeedbackItem {
  id: string;
  customerName: string;
  customerEmail: string;
  type: "RATING" | "SUGGESTION" | "COMPLAINT" | "PRODUCT_FEEDBACK";
  content: string;
  rating?: number;
  status: "NEW" | "REVIEWED" | "RESOLVED";
  createdAt: string;
}

const fadeInUp = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.03 } },
};

export default function FeedbackPage() {
  const { branchId, loading: contextLoading } = useDashboard();
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  const loadFeedbacks = useCallback(async () => {
    if (!branchId) return;
    try {
      setLoading(true);
      const res = await getFeedback(branchId);
      if (res.success) {
        setFeedbacks(res.data as FeedbackItem[]);
        setError(null);
      } else {
        setError(res.error || "Failed to load feedback.");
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
    loadFeedbacks();
  }, [branchId, contextLoading, loadFeedbacks]);

  const handleUpdateStatus = async (feedbackId: string, status: "NEW" | "REVIEWED" | "RESOLVED") => {
    try {
      const res = await updateFeedbackStatus(feedbackId, status);
      if (res.success) {
        // Refresh local state
        setFeedbacks((prev) =>
          prev.map((fb) => (fb.id === feedbackId ? { ...fb, status } : fb))
        );
      } else {
        alert(res.error || "Failed to update feedback status");
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : String(err));
    }
  };

  const filteredFeedbacks = feedbacks.filter((fb) => {
    const matchesSearch =
      fb.customerName.toLowerCase().includes(search.toLowerCase()) ||
      fb.content.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "ALL" || fb.type === typeFilter;
    const matchesStatus = statusFilter === "ALL" || fb.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  // Calculate metrics
  const totalCount = feedbacks.length;
  const newCount = feedbacks.filter((fb) => fb.status === "NEW").length;
  const complaintCount = feedbacks.filter((fb) => fb.type === "COMPLAINT").length;
  const avgRating =
    feedbacks.filter((fb) => fb.rating).length > 0
      ? (
          feedbacks.filter((fb) => fb.rating).reduce((sum, fb) => sum + (fb.rating || 0), 0) /
          feedbacks.filter((fb) => fb.rating).length
        ).toFixed(1)
      : "N/A";

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse w-full max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-2">
            <div className="h-8 w-48 bg-[var(--bg-overlay)] rounded-xl" />
            <div className="h-4 w-64 bg-[var(--bg-overlay)] rounded-xl" />
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-24 bg-[var(--bg-raised)] rounded-2xl border border-[var(--border)]" />
          ))}
        </div>
        <div className="h-[300px] w-full bg-[var(--bg-overlay)] rounded-2xl animate-pulse" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-[var(--color-error)]/20 bg-[var(--color-error)]/5 p-6 text-center space-y-4 max-w-md mx-auto mt-12">
        <h3 className="text-lg font-semibold">Failed to Load Feedback</h3>
        <p className="text-sm text-[var(--text-muted)]">{error}</p>
        <button
          onClick={loadFeedbacks}
          className="px-4 py-2 bg-[var(--color-error)] text-white text-xs font-semibold rounded-xl"
        >
          Retry
        </button>
      </div>
    );
  }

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
          <h1 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
            Internal Feedback
          </h1>
          <p className="text-[var(--text-secondary)] mt-1">
            Private direct messages, complaints, and recommendations submitted by dine-in guests.
          </p>
        </div>
      </motion.div>

      {/* Metrics */}
      <motion.div variants={fadeInUp} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5 hover:shadow-[var(--shadow-card)] transition-all">
          <div className="text-xs text-[var(--text-muted)] font-medium uppercase tracking-wider mb-1">Total Inbox</div>
          <div className="text-3xl font-bold">{totalCount}</div>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5 hover:shadow-[var(--shadow-card)] transition-all">
          <div className="text-xs text-[var(--text-muted)] font-medium uppercase tracking-wider mb-1 text-[var(--color-warning)]">Unresolved</div>
          <div className="text-3xl font-bold text-[var(--color-warning)]">{newCount}</div>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5 hover:shadow-[var(--shadow-card)] transition-all">
          <div className="text-xs text-[var(--text-muted)] font-medium uppercase tracking-wider mb-1 text-[var(--color-error)]">Complaints</div>
          <div className="text-3xl font-bold text-[var(--color-error)]">{complaintCount}</div>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5 hover:shadow-[var(--shadow-card)] transition-all">
          <div className="text-xs text-[var(--text-muted)] font-medium uppercase tracking-wider mb-1 text-[var(--color-star)]">Avg Rating</div>
          <div className="text-3xl font-bold text-[var(--color-star)]">{avgRating}</div>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3 bg-[var(--bg-raised)] border border-[var(--border)] p-3 rounded-2xl">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="Search feedback..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)]/50 transition-colors"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-xs text-[var(--text-secondary)] focus:outline-none"
          >
            <option value="ALL">📋 All Categories</option>
            <option value="COMPLAINT">⚠️ Complaints</option>
            <option value="SUGGESTION">💡 Suggestions</option>
            <option value="RATING">⭐ Rating Only</option>
            <option value="PRODUCT_FEEDBACK">📦 Product Feedback</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-xs text-[var(--text-secondary)] focus:outline-none"
          >
            <option value="ALL">🔍 All Statuses</option>
            <option value="NEW">New</option>
            <option value="REVIEWED">Reviewed</option>
            <option value="RESOLVED">Resolved</option>
          </select>
        </div>
      </motion.div>

      {/* Feedback Feed */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredFeedbacks.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-16 text-center"
            >
              <Inbox className="w-12 h-12 text-[var(--text-muted)] mx-auto mb-4" />
              <h3 className="text-lg font-semibold">Your Feedback Inbox is Empty</h3>
              <p className="text-[var(--text-muted)] mt-1">Direct guest messages matching your criteria will appear here.</p>
            </motion.div>
          ) : (
            filteredFeedbacks.map((fb) => (
              <motion.div
                layout
                key={fb.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className={cn(
                  "rounded-2xl border bg-[var(--bg-raised)] p-5 space-y-4 hover:shadow-[var(--shadow-card)] transition-all duration-300",
                  fb.status === "NEW" ? "border-[var(--color-warning)]/30" : "border-[var(--border)]"
                )}
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-white font-bold shrink-0">
                      {fb.customerName.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{fb.customerName}</div>
                      <div className="text-xs text-[var(--text-muted)]">{fb.customerEmail || "anonymous"} • {new Date(fb.createdAt).toLocaleDateString()}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase",
                        fb.type === "COMPLAINT" ? "bg-[var(--color-error)]/10 text-[var(--color-error)]" :
                        fb.type === "SUGGESTION" ? "bg-[var(--color-info)]/10 text-[var(--color-info)]" :
                        "bg-[var(--color-primary-500)]/10 text-[var(--color-primary-400)]"
                      )}
                    >
                      {fb.type}
                    </span>
                    <span
                      className={cn(
                        "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase",
                        fb.status === "NEW" ? "bg-[var(--color-warning)]/15 text-[var(--color-warning)]" :
                        fb.status === "REVIEWED" ? "bg-[var(--color-info)]/15 text-[var(--color-info)]" :
                        "bg-[var(--color-success)]/15 text-[var(--color-success)]"
                      )}
                    >
                      {fb.status}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{fb.content}</p>

                {fb.rating && (
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-[var(--text-muted)]">Guest Rating:</span>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "w-3.5 h-3.5",
                            i < (fb.rating || 0)
                              ? "fill-[var(--color-star)] text-[var(--color-star)]"
                              : "text-[var(--border)]"
                          )}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2 justify-end border-t border-[var(--border)] pt-3">
                  {fb.status !== "REVIEWED" && (
                    <button
                      onClick={() => handleUpdateStatus(fb.id, "REVIEWED")}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border)] hover:bg-[var(--bg-overlay)] transition-colors flex items-center gap-1.5"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" /> Mark Reviewed
                    </button>
                  )}
                  {fb.status !== "RESOLVED" && (
                    <button
                      onClick={() => handleUpdateStatus(fb.id, "RESOLVED")}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white gradient-primary shadow-[var(--shadow-glow-sm)] flex items-center gap-1.5"
                    >
                      <CheckCircle className="w-3.5 h-3.5" /> Mark Resolved
                    </button>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
