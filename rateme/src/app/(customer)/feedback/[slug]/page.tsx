"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Star, MessageSquare, AlertCircle, HeartHandshake, CheckCircle2, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { getPublicReviewPage, submitFeedback } from "@/app/actions/dashboard";

const feedbackTypes = [
  { key: "RATING", label: "General Rating", emoji: "⭐", description: "Rate your overall experience" },
  { key: "SUGGESTION", label: "Suggestion", emoji: "💡", description: "Share an idea or recommendation" },
  { key: "COMPLAINT", label: "Complaint", emoji: "⚠️", description: "Let us know what went wrong" },
  { key: "PRODUCT_FEEDBACK", label: "Food Quality", emoji: "🍽️", description: "Give feedback on dishes/drinks" },
];

export default function CustomerFeedbackPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const router = useRouter();

  const [businessInfo, setBusinessInfo] = useState<{
    businessId: string;
    branchId: string;
    businessName: string;
  } | null>(null);
  const [pageLoading, setPageLoading] = useState(true);
  const [pageError, setPageError] = useState<string | null>(null);

  // Form State
  const [rating, setRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [feedbackType, setFeedbackType] = useState<"RATING" | "SUGGESTION" | "COMPLAINT" | "PRODUCT_FEEDBACK">("RATING");
  const [content, setContent] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!slug) return;
    const fetchInfo = async () => {
      try {
        setPageLoading(true);
        // Using getPublicReviewPage as it returns business slug resolving metadata
        const res = await getPublicReviewPage(slug);
        if (res.success) {
          setBusinessInfo(res.data);
        } else {
          setPageError(res.error || "Failed to load business details");
        }
      } catch (err: unknown) {
        console.error("Error fetching business info:", err);
        setPageError(err instanceof Error ? err.message : String(err));
      } finally {
        setPageLoading(false);
      }
    };
    fetchInfo();
  }, [slug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessInfo) return;
    if (!content.trim()) {
      alert("Please enter your feedback comments.");
      return;
    }
    setLoading(true);
    try {
      const res = await submitFeedback({
        slug,
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim() || undefined,
        type: feedbackType,
        content: content.trim(),
        rating: rating > 0 ? rating : undefined,
        anonymous,
      });

      if (res.success) {
        setSubmitted(true);
      } else {
        alert(res.error || "Failed to submit feedback");
      }
    } catch (err: unknown) {
      console.error("Error submitting feedback:", err);
      alert("Something went wrong while submitting your feedback.");
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="min-h-screen bg-[var(--bg)] p-6 space-y-6 animate-pulse max-w-lg mx-auto flex flex-col justify-center">
        <div className="flex gap-4 items-center justify-center">
          <div className="w-16 h-16 bg-[var(--bg-overlay)] rounded-2xl animate-pulse" />
        </div>
        <div className="h-6 w-32 bg-[var(--bg-overlay)] rounded-lg mx-auto" />
        <div className="h-[250px] w-full bg-[var(--bg-raised)] border border-[var(--border)] rounded-2xl" />
      </div>
    );
  }

  if (pageError || !businessInfo) {
    return (
      <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center p-4">
        <div className="rounded-2xl border border-[var(--color-error)]/20 bg-[var(--color-error)]/5 p-6 text-center space-y-4 max-w-md w-full">
          <div className="w-12 h-12 rounded-full bg-[var(--color-error)]/10 flex items-center justify-center mx-auto text-[var(--color-error)]">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-semibold">Feedback Portal Unavailable</h3>
          <p className="text-sm text-[var(--text-muted)]">{pageError || "Could not find the specified restaurant."}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-[var(--color-error)] text-white text-xs font-semibold rounded-xl"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center max-w-md w-full p-8 border border-[var(--border)] bg-[var(--bg-raised)] rounded-3xl space-y-6 shadow-xl"
        >
          <div className="w-20 h-20 rounded-full bg-[var(--color-success)]/10 flex items-center justify-center mx-auto text-[var(--color-success)]">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>Thank You!</h2>
            <p className="text-sm text-[var(--text-muted)]">
              Your valuable feedback has been submitted directly to the management team at <strong>{businessInfo.businessName}</strong>. We appreciate your comments!
            </p>
          </div>
          <button
            onClick={() => router.push(`/menu/${slug}`)}
            className="w-full py-3.5 rounded-xl text-sm font-semibold text-white gradient-primary shadow-[var(--shadow-glow-sm)] flex items-center justify-center gap-2 cursor-pointer"
          >
            Back to Digital Menu
            <ChevronRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md border border-[var(--border)] bg-[var(--bg-raised)] rounded-3xl p-6 shadow-xl space-y-6"
      >
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center text-white text-2xl mx-auto shadow-md">
            🌶️
          </div>
          <h1 className="text-lg font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
            Direct Feedback
          </h1>
          <p className="text-xs text-[var(--text-muted)]">
            Send private feedback, suggestions, or complaints directly to <strong>{businessInfo.businessName}</strong>.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Stars Rating */}
          <div className="text-center space-y-2">
            <label className="text-[10px] font-black uppercase tracking-wider text-[var(--text-muted)]">Rate Your Visit</label>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(0)}
                  className="p-1 transition-transform active:scale-95"
                >
                  <Star
                    className={`w-8 h-8 transition-colors ${
                      star <= (hoveredStar || rating)
                        ? "fill-[var(--color-star)] text-[var(--color-star)]"
                        : "text-[var(--border)]"
                    }`}
                  />
                </button>
              ))}
            </div>
            {rating > 0 && (
              <p className="text-xs text-[var(--color-star)] font-semibold">
                {rating === 1 ? "Terrible" : rating === 2 ? "Poor" : rating === 3 ? "Average" : rating === 4 ? "Good" : "Excellent!"}
              </p>
            )}
          </div>

          {/* Feedback Type Tabs */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-wider text-[var(--text-muted)]">Feedback Type</label>
            <div className="grid grid-cols-2 gap-2">
              {feedbackTypes.map((type) => {
                const isSelected = feedbackType === type.key;
                return (
                  <button
                    key={type.key}
                    type="button"
                    onClick={() => setFeedbackType(type.key as any)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? "bg-[var(--color-primary-500)]/10 border-[var(--color-primary-500)] text-[var(--color-primary-400)] shadow-sm"
                        : "bg-[var(--bg)] border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--text-muted)]"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold text-xs">
                      <span>{type.emoji}</span>
                      <span>{type.label}</span>
                    </div>
                    <p className="text-[10px] text-[var(--text-muted)] mt-1 font-normal leading-tight">
                      {type.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content comment */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-wider text-[var(--text-muted)]">Comments / Message</label>
            <textarea
              required
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Tell us what you liked or how we can improve..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)] resize-none transition-colors"
            />
          </div>

          {/* Guest Identity */}
          <AnimatePresence initial={false}>
            {!anonymous && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="space-y-3 overflow-hidden"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-wider text-[var(--text-muted)]">Your Name</label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Name"
                      className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] rounded-xl text-xs placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-wider text-[var(--text-muted)]">Your Email</label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="Email (optional)"
                      className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] rounded-xl text-xs placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)]"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Anonymous check */}
          <div className="flex items-center justify-between border-t border-[var(--border)] pt-3">
            <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={anonymous}
                onChange={(e) => setAnonymous(e.target.checked)}
                className="w-4 h-4 rounded border-[var(--border)] accent-[var(--color-primary-500)] cursor-pointer"
              />
              Submit Anonymously
            </label>
            <span className="text-[10px] text-[var(--text-muted)]">
              {anonymous ? "Management won't see your name" : "Your details will be shared"}
            </span>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl text-sm font-bold text-white gradient-primary shadow-[var(--shadow-glow-sm)] hover:shadow-[var(--shadow-glow-md)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Private Feedback"}
            <ChevronRight className="w-4 h-4" />
          </button>
        </form>
      </motion.div>
    </div>
  );
}
