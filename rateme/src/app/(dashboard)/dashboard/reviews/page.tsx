"use client";

import { useState, useEffect, useCallback, Fragment } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Search,
  MessageSquare,
  Sparkles,
  Flag,
  AlertCircle,
  ExternalLink,
  Send,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  HelpCircle,
  RefreshCw
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  SkeletonPage,
  SkeletonPageHeader,
  SkeletonTable,
} from "@/components/ui/skeleton";
import { getReviews, replyToReview, flagReview, generateAiReviewReply, syncGoogleReviews } from "@/app/actions/dashboard";
import { useDashboard } from "@/app/(dashboard)/dashboard-context";

interface Review {
  id: string;
  customerName: string;
  avatar: string;
  rating: number;
  content: string;
  source: "INTERNAL" | "GOOGLE";
  status: "VISIBLE" | "FLAGGED" | "HIDDEN_BY_ADMIN";
  createdAt: string;
  reply?: string;
  repliedAt?: string;
  ratings?: {
    food?: number;
    service?: number;
    ambience?: number;
    cleanliness?: number;
  };
}

const fadeInUp = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

export default function ReviewsPage() {
  const { branchId, loading: contextLoading, reviews: cachedReviews, reviewsLoading, fetchReviews } = useDashboard();
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState<number | "ALL">("ALL");
  const [sourceFilter, setSourceFilter] = useState<"ALL" | "INTERNAL" | "GOOGLE">("ALL");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "VISIBLE" | "FLAGGED">("ALL");

  // Expanded row state (Notion-style expand on click)
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const [replyTextMap, setReplyTextMap] = useState<Record<string, string>>({});
  const [aiGeneratingMap, setAiGeneratingMap] = useState<Record<string, boolean>>({});
  const [error, setError] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [syncingGoogle, setSyncingGoogle] = useState(false);
  const [syncMessage, setSyncMessage] = useState<{ text: string; type: "success" | "error" | "info" } | null>(null);

  const handleSyncGoogle = async () => {
    if (!branchId) return;
    try {
      setSyncingGoogle(true);
      setSyncMessage(null);
      const res = await syncGoogleReviews(branchId);
      if (res.success) {
        setSyncMessage({
          text: `Successfully synced ${res.count} new reviews from Google Business Profile! (Total synced: ${res.totalSynced}${res.isMock ? " - Mock Data" : ""})`,
          type: "success",
        });
        await fetchReviews(true); // Force refresh reviews cache
      } else {
        if (res.code === "NOT_CONFIGURED") {
          setSyncMessage({
            text: "Google Business Profile is not connected. Please go to Settings > Integrations to configure your Google Place ID.",
            type: "info",
          });
        } else {
          setSyncMessage({
            text: res.error || "Failed to sync Google reviews.",
            type: "error",
          });
        }
      }
    } catch (err: any) {
      setSyncMessage({
        text: err.message || "An unexpected error occurred during sync.",
        type: "error",
      });
    } finally {
      setSyncingGoogle(false);
    }
  };

  const reviews = (cachedReviews || []) as Review[];
  const loading = (reviewsLoading && reviews.length === 0) || submitting || syncingGoogle;

  const loadReviews = useCallback(async () => {
    fetchReviews(true);
  }, [fetchReviews]);

  useEffect(() => {
    if (contextLoading || !branchId) return;
    fetchReviews();
  }, [branchId, contextLoading, fetchReviews]);

  const handleReplySubmit = async (reviewId: string) => {
    const text = replyTextMap[reviewId];
    if (!text || !text.trim()) return;

    try {
      setSubmitting(true);
      const res = await replyToReview(reviewId, text);
      if (res.success) {
        setReplyTextMap((prev) => ({ ...prev, [reviewId]: "" }));
        loadReviews();
      } else {
        alert(res.error || "Failed to save reply");
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : String(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleFlag = async (reviewId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // prevent expanding row when clicking flag
    const review = reviews.find((r) => r.id === reviewId);
    if (!review) return;
    const newStatus: "VISIBLE" | "FLAGGED" | "HIDDEN_BY_ADMIN" = review.status === "FLAGGED" ? "VISIBLE" : "FLAGGED";

    try {
      setSubmitting(true);
      const res = await flagReview(reviewId, newStatus);
      if (res.success) {
        loadReviews();
      } else {
        alert(res.error || "Failed to toggle flag");
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : String(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleAiReplyGenerate = async (reviewId: string, content: string, rating: number) => {
    try {
      setAiGeneratingMap((prev) => ({ ...prev, [reviewId]: true }));
      setReplyTextMap((prev) => ({ ...prev, [reviewId]: "AI is drafting a response..." }));

      const res = await generateAiReviewReply(content, rating);
      if (res.success) {
        setReplyTextMap((prev) => ({ ...prev, [reviewId]: res.reply }));
      } else {
        alert(res.error || "Failed to generate AI reply");
        setReplyTextMap((prev) => ({ ...prev, [reviewId]: "" }));
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : String(err));
      setReplyTextMap((prev) => ({ ...prev, [reviewId]: "" }));
    } finally {
      setAiGeneratingMap((prev) => ({ ...prev, [reviewId]: false }));
    }
  };

  // Stats Calculations
  const totalCount = reviews.length;
  const avgRating = totalCount > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalCount).toFixed(1)
    : "0.0";
  const internalCount = reviews.filter((r) => r.source === "INTERNAL").length;
  const googleCount = reviews.filter((r) => r.source === "GOOGLE").length;
  const flaggedCount = reviews.filter((r) => r.status === "FLAGGED").length;

  const ratingCounts = [5, 4, 3, 2, 1].map(
    (star) => reviews.filter((r) => r.rating === star).length
  );

  const filteredReviews = reviews.filter((r) => {
    const matchesSearch =
      r.customerName.toLowerCase().includes(search.toLowerCase()) ||
      r.content.toLowerCase().includes(search.toLowerCase());
    const matchesRating = ratingFilter === "ALL" || r.rating === ratingFilter;
    const matchesSource = sourceFilter === "ALL" || r.source === sourceFilter;
    const matchesStatus = statusFilter === "ALL" || r.status === statusFilter;
    return matchesSearch && matchesRating && matchesSource && matchesStatus;
  });

  if (loading && reviews.length === 0) {
    return (
      <SkeletonPage className="max-w-6xl">
        <SkeletonPageHeader />
        <SkeletonTable rows={6} columns={4} />
      </SkeletonPage>
    );
  }

  return (
    <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="space-y-6 max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
            Customer Reviews
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-1.5">
            Monitor feedback scores, reply to visitors, and filter platform review streams.
          </p>
        </div>
        <button
          onClick={handleSyncGoogle}
          disabled={syncingGoogle}
          className={cn(
            "w-full sm:w-auto px-4 py-2 bg-[var(--bg-raised)] border border-[var(--border)] rounded-xl text-xs font-bold text-[var(--text-primary)] hover:border-[var(--color-primary-500)]/50 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          )}
        >
          <RefreshCw className={cn("w-3.5 h-3.5", syncingGoogle && "animate-spin")} />
          {syncingGoogle ? "Syncing Google..." : "Sync Google Reviews"}
        </button>
      </div>

      {/* Sync Status Banner */}
      {syncMessage && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "p-3.5 rounded-xl border text-xs font-semibold flex items-center justify-between gap-3 shadow-sm",
            syncMessage.type === "success"
              ? "bg-[var(--color-success)]/10 border-[var(--color-success)]/20 text-[var(--color-success)]"
              : syncMessage.type === "error"
              ? "bg-[var(--color-error)]/10 border-[var(--color-error)]/20 text-[var(--color-error)]"
              : "bg-[var(--color-primary-500)]/10 border-[var(--color-primary-500)]/20 text-[var(--text-secondary)]"
          )}
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{syncMessage.text}</span>
          </div>
          <button
            onClick={() => setSyncMessage(null)}
            className="text-[10px] uppercase font-bold hover:opacity-80 transition-opacity cursor-pointer px-2 py-1 rounded-md hover:bg-black/5 dark:hover:bg-white/5"
          >
            Dismiss
          </button>
        </motion.div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[10px] text-[var(--text-muted)] font-bold uppercase tracking-wider mb-0.5">Average Score</div>
            <div className="text-2xl font-black text-[var(--text-primary)] flex items-baseline gap-1.5">
              {avgRating} <span className="text-xs text-[var(--color-star)]">★</span>
            </div>
          </div>
          <span className="text-[9px] text-[var(--text-muted)] font-semibold">from {totalCount} reviews</span>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 shadow-sm">
          <div className="text-[10px] text-[var(--text-muted)] font-bold uppercase tracking-wider mb-0.5">Scan QR Reviews</div>
          <div className="text-2xl font-black text-[var(--text-primary)]">{internalCount}</div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 shadow-sm">
          <div className="text-[10px] text-[var(--text-muted)] font-bold uppercase tracking-wider mb-0.5">Google Synced</div>
          <div className="text-2xl font-black text-[var(--text-primary)]">{googleCount}</div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 shadow-sm">
          <div className="text-[10px] text-[var(--text-muted)] font-bold uppercase tracking-wider mb-0.5">Flagged</div>
          <div className="text-2xl font-black text-[var(--color-warning)]">{flaggedCount}</div>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 bg-[var(--bg-raised)] border border-[var(--border)] p-3 rounded-xl justify-between items-center">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="Search reviews..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-[var(--bg)] border border-[var(--border)] rounded-lg text-xs placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)]/50 transition-colors"
          />
        </div>

        {/* Filters Group */}
        <div className="flex flex-wrap gap-2 w-full sm:w-auto justify-end">
          {/* Source Tabs */}
          <div className="flex bg-[var(--bg)] border border-[var(--border)] p-0.5 rounded-lg text-[10px] font-bold">
            {(["ALL", "INTERNAL", "GOOGLE"] as const).map((src) => (
              <button
                key={src}
                onClick={() => setSourceFilter(src)}
                className={cn(
                  "px-3 py-1 rounded cursor-pointer transition-colors",
                  sourceFilter === src ? "bg-[var(--bg-overlay)] text-[var(--text-primary)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {src === "ALL" ? "All" : src.toLowerCase()}
              </button>
            ))}
          </div>

          {/* Star Filter */}
          <select
            value={ratingFilter}
            onChange={(e) => {
              const val = e.target.value;
              setRatingFilter(val === "ALL" ? "ALL" : Number(val));
            }}
            className="px-2 py-1.5 bg-[var(--bg)] border border-[var(--border)] rounded-lg text-xs text-[var(--text-secondary)] focus:outline-none"
          >
            <option value="ALL">⭐ All Ratings</option>
            {[5, 4, 3, 2, 1].map((s) => (
              <option key={s} value={s}>{s} Stars</option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-2 py-1.5 bg-[var(--bg)] border border-[var(--border)] rounded-lg text-xs text-[var(--text-secondary)] focus:outline-none"
          >
            <option value="ALL">🔍 All Status</option>
            <option value="VISIBLE">Visible</option>
            <option value="FLAGGED">Flagged</option>
          </select>
        </div>
      </div>

      {/* Notion-Style Table */}
      <div className="border border-[var(--border)] rounded-xl bg-[var(--bg)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--bg-raised)]/30 text-[9px] uppercase font-bold text-[var(--text-muted)] tracking-wider">
                <th className="p-3 w-8"></th>
                <th className="p-3 w-40">Customer</th>
                <th className="p-3 w-28">Score</th>
                <th className="p-3">Feedback Message</th>
                <th className="p-3 w-28">Date</th>
                <th className="p-3 w-24">Platform</th>
                <th className="p-3 w-24 text-right">Moderation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] text-xs text-[var(--text-secondary)]">
              {filteredReviews.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-[var(--text-muted)] font-medium">
                    No reviews matching active filters found.
                  </td>
                </tr>
              ) : (
                filteredReviews.map((review) => {
                  const isExpanded = expandedId === review.id;
                  const hasReplied = !!review.reply;
                  return (
                    <Fragment key={review.id}>
                      {/* Main Table Row */}
                      <tr
                        onClick={() => setExpandedId(isExpanded ? null : review.id)}
                        className={cn(
                          "hover:bg-[var(--bg-overlay)]/10 transition-colors cursor-pointer select-none",
                          isExpanded && "bg-[var(--bg-raised)]",
                          review.status === "FLAGGED" && "bg-amber-500/3"
                        )}
                      >
                        {/* Toggle Icon */}
                        <td className="p-3 text-center text-[var(--text-muted)]">
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </td>

                        {/* Customer Info */}
                        <td className="p-3 font-bold text-[var(--text-primary)]">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-md bg-[var(--color-primary-500)] text-white flex items-center justify-center text-[10px] font-bold">
                              {review.avatar}
                            </div>
                            <span className="truncate max-w-[120px]">{review.customerName}</span>
                          </div>
                        </td>

                        {/* Rating Stars representation */}
                        <td className="p-3 font-bold">
                          <span className="text-[var(--color-star)]">{"★".repeat(review.rating)}</span>
                          <span className="text-[var(--border)]">{"★".repeat(5 - review.rating)}</span>
                        </td>

                        {/* Content snippet */}
                        <td className="p-3 max-w-[280px] truncate text-[var(--text-primary)]">
                          {review.content}
                        </td>

                        {/* Date */}
                        <td className="p-3 text-[var(--text-muted)]">
                          {new Date(review.createdAt).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}
                        </td>

                        {/* Platform */}
                        <td className="p-3">
                          <span className={cn(
                            "px-1.5 py-0.5 rounded text-[9px] font-bold uppercase",
                            review.source === "GOOGLE" ? "bg-blue-500/10 text-blue-500" : "bg-indigo-500/10 text-indigo-500"
                          )}>
                            {review.source}
                          </span>
                        </td>

                        {/* Quick Status / Flag action */}
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {hasReplied && (
                              <span className="text-[9px] text-[var(--color-success)] bg-[var(--color-success)]/10 px-1.5 py-0.5 rounded font-black uppercase">Replied</span>
                            )}
                            <button
                              onClick={(e) => handleToggleFlag(review.id, e)}
                              className={cn(
                                "p-1.5 border rounded-lg transition-colors cursor-pointer",
                                review.status === "FLAGGED"
                                  ? "border-[var(--color-warning)] text-[var(--color-warning)] bg-[var(--color-warning)]/5"
                                  : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--color-warning)]/50 hover:text-[var(--color-warning)]"
                              )}
                              title="Flag review"
                            >
                              <Flag className="w-3 h-3" />
                            </button>
                          </div>
                        </td>
                      </tr>

                      {/* Expandable Panel Row */}
                      <AnimatePresence>
                        {isExpanded && (
                          <tr className="bg-[var(--bg-raised)]/30 border-b border-[var(--border)]">
                            <td colSpan={7} className="p-6">
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="space-y-5"
                              >
                                {/* Review details & full feedback content */}
                                <div className="space-y-1.5">
                                  <h5 className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Full Customer Feedback</h5>
                                  <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed italic bg-[var(--bg)] p-4 border border-[var(--border)] rounded-xl">
                                    "{review.content}"
                                  </p>
                                </div>

                                {/* Category breakdown if exists */}
                                {review.ratings && (
                                  <div className="space-y-1.5">
                                    <h5 className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Category Breakdown</h5>
                                    <div className="flex flex-wrap gap-4 text-xs font-medium text-[var(--text-secondary)]">
                                      {Object.entries(review.ratings).map(([key, val]) => (
                                        <div key={key} className="flex items-center gap-1.5 bg-[var(--bg)] border border-[var(--border)] px-3 py-1 rounded-lg">
                                          <span className="capitalize">{key}:</span>
                                          <span className="font-bold text-[var(--text-primary)] flex items-center gap-0.5">
                                            {val} <Star className="w-3.5 h-3.5 fill-[var(--color-star)] text-[var(--color-star)]" />
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {/* Reply section */}
                                <div className="border-t border-[var(--border)] pt-4 space-y-3">
                                  <div className="flex justify-between items-center">
                                    <h5 className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1">
                                      <MessageCircle className="w-3.5 h-3.5" /> Workspace Response
                                    </h5>
                                    
                                    {!hasReplied && (
                                      <button
                                        onClick={() => handleAiReplyGenerate(review.id, review.content, review.rating)}
                                        disabled={aiGeneratingMap[review.id]}
                                        className="px-2.5 py-1 bg-[var(--color-primary-500)]/10 hover:bg-[var(--color-primary-500)]/20 text-[var(--color-primary-400)] text-[10px] font-black rounded-lg flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                                      >
                                        <Sparkles className="w-3 h-3" />
                                        Auto Draft AI Reply
                                      </button>
                                    )}
                                  </div>

                                  {hasReplied ? (
                                    <div className="p-4 bg-[var(--bg)] border border-l-2 border-l-[var(--color-primary-500)] border-[var(--border)] rounded-xl space-y-1">
                                      <div className="flex justify-between text-[10px] text-[var(--text-muted)]">
                                        <span>Posted Reply</span>
                                        <span>{review.repliedAt ? new Date(review.repliedAt).toLocaleDateString("en-IN") : ""}</span>
                                      </div>
                                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed italic">
                                        "{review.reply}"
                                      </p>
                                    </div>
                                  ) : (
                                    <div className="space-y-2">
                                      <textarea
                                        rows={3}
                                        value={replyTextMap[review.id] || ""}
                                        onChange={(e) => setReplyTextMap(prev => ({ ...prev, [review.id]: e.target.value }))}
                                        placeholder="Write your professional response to this customer..."
                                        className="w-full p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-xs placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)]/50 resize-none font-medium"
                                      />
                                      <div className="flex justify-end gap-2">
                                        <button
                                          onClick={() => setReplyTextMap(prev => ({ ...prev, [review.id]: "" }))}
                                          className="px-3 py-1.5 border border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--bg-overlay)] rounded-lg text-[10px] font-bold transition-colors cursor-pointer"
                                        >
                                          Reset
                                        </button>
                                        <button
                                          onClick={() => handleReplySubmit(review.id)}
                                          disabled={!(replyTextMap[review.id] || "").trim()}
                                          className="px-4 py-1.5 bg-[var(--color-primary-500)] hover:bg-[var(--color-primary-600)] text-white text-[10px] font-bold rounded-lg flex items-center gap-1 cursor-pointer disabled:opacity-50"
                                        >
                                          <Send className="w-3 h-3" /> Post Response
                                        </button>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </motion.div>
                            </td>
                          </tr>
                        )}
                      </AnimatePresence>
                    </Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
