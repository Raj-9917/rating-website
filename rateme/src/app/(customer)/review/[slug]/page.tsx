"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Star, Sparkles, Check, RefreshCw, ExternalLink, ThumbsUp, Edit3, Send, AlertCircle } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { getPublicReviewPage, submitPublicReview, generatePublicReviewSuggestions } from "@/app/actions/dashboard";

const ratingLabels = ["Terrible", "Poor", "Average", "Good", "Excellent"];
const categories = [
  { key: "food", label: "Food Quality", emoji: "🍽️" },
  { key: "service", label: "Service", emoji: "👨‍🍳" },
  { key: "ambience", label: "Ambience", emoji: "✨" },
  { key: "cleanliness", label: "Cleanliness", emoji: "🧹" },
  { key: "value", label: "Value for Money", emoji: "💰" },
];

export default function ReviewPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [businessInfo, setBusinessInfo] = useState<{
    businessId: string;
    branchId: string;
    businessName: string;
    googleReviewLink: string;
  } | null>(null);
  const [pageLoading, setPageLoading] = useState(true);
  const [pageError, setPageError] = useState<string | null>(null);

  const [overallRating, setOverallRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [categoryRatings, setCategoryRatings] = useState<Record<string, number>>({});
  const [customerName, setCustomerName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [showAiSuggestions, setShowAiSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedSuggestion, setSelectedSuggestion] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState<"rate" | "review" | "google">("rate");

  useEffect(() => {
    if (!slug) return;
    const fetchInfo = async () => {
      try {
        setPageLoading(true);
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

  const fetchAiSuggestions = async (ratingVal: number, itemsToUse?: string[]) => {
    if (!businessInfo) return;
    setAiLoading(true);
    setShowAiSuggestions(true);
    try {
      const res = await generatePublicReviewSuggestions(
        businessInfo.branchId,
        ratingVal,
        categoryRatings,
        itemsToUse
      );
      if (res.success && res.suggestions) {
        setSuggestions(res.suggestions);
      } else {
        console.warn("Failed to generate AI suggestions, falling back:", (res as { error?: string }).error || "Unknown error");
        setSuggestions([
          "Absolutely loved the food! The ambience was warm and inviting, and the service was prompt. Will definitely come back!",
          "Great dining experience. Staff was courteous and attentive. Highly recommend for a wonderful meal.",
          "Amazing quality and excellent value for money. The place was spotlessly clean and the atmosphere was perfect. 10/10!",
        ]);
      }
    } catch (err: unknown) {
      console.error("Error fetching AI suggestions:", err);
      setSuggestions([
        "Absolutely loved the food! The ambience was warm and inviting, and the service was prompt. Will definitely come back!",
        "Great dining experience. Staff was courteous and attentive. Highly recommend for a wonderful meal.",
        "Amazing quality and excellent value for money. The place was spotlessly clean and the atmosphere was perfect. 10/10!",
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  const handleRating = (rating: number) => {
    setOverallRating(rating);
    fetchAiSuggestions(rating);
    setTimeout(() => setStep("review"), 300);
  };

  const handleCategoryRating = (key: string, rating: number) => {
    setCategoryRatings((prev) => ({ ...prev, [key]: rating }));
  };

  const handleUseSuggestion = (index: number) => {
    setSelectedSuggestion(index);
    setReviewText(suggestions[index]);
  };

  const handleSubmit = async () => {
    if (!businessInfo) return;
    setLoading(true);
    try {
      const res = await submitPublicReview({
        branchId: businessInfo.branchId,
        customerName: customerName.trim() || "Guest",
        rating: overallRating,
        content: reviewText,
        foodRating: categoryRatings["food"],
        serviceRating: categoryRatings["service"],
        ambienceRating: categoryRatings["ambience"],
        cleanlinessRating: categoryRatings["cleanliness"],
        valueRating: categoryRatings["value"],
        aiSuggestionUsed: selectedSuggestion !== null ? suggestions[selectedSuggestion] : undefined,
      });

      if (!res.success) {
        alert(res.error || "Failed to submit review");
        return;
      }

      setStep("google");
    } catch (err: unknown) {
      console.error("Error submitting review:", err);
      alert("Something went wrong while submitting your review.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRedirect = () => {
    if (businessInfo?.googleReviewLink) {
      window.open(businessInfo.googleReviewLink, "_blank", "noopener,noreferrer");
    }
    setSubmitted(true);
  };

  if (pageLoading) {
    return (
      <div className="min-h-screen bg-[var(--bg)] p-6 space-y-6 animate-pulse max-w-lg mx-auto flex flex-col justify-center animate-fadeIn">
        <div className="flex gap-4 items-center justify-center">
          <div className="w-16 h-16 bg-[var(--bg-overlay)] rounded-2xl" />
        </div>
        <div className="h-6 w-32 bg-[var(--bg-overlay)] rounded-lg mx-auto" />
        <div className="h-10 w-full bg-[var(--bg-overlay)] rounded-xl" />
        <div className="h-[200px] w-full bg-[var(--bg-raised)] border border-[var(--border)] rounded-2xl" />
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
          <h3 className="text-lg font-semibold">Review Page Unavailable</h3>
          <p className="text-sm text-[var(--text-muted)]">{pageError || "Could not find the specified business."}</p>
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
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.15 }}
          className="text-center max-w-md w-full"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="w-20 h-20 rounded-full bg-[var(--color-success)]/10 flex items-center justify-center mx-auto mb-6"
          >
            <Check className="w-10 h-10 text-[var(--color-success)]" />
          </motion.div>
          <h1 className="text-2xl font-bold mb-3" style={{ fontFamily: "var(--font-display)" }}>
            Thank You! 🎉
          </h1>
          <p className="text-[var(--text-secondary)] mb-6">
            Your review means a lot to us. Thank you for taking the time to share your experience at {businessInfo.businessName}.
          </p>
          <div className="flex gap-1 justify-center mb-8">
            {Array.from({ length: overallRating }).map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-[var(--color-star)] text-[var(--color-star)]" />
            ))}
          </div>
          <Link
            href="/"
            className="px-6 py-3 rounded-xl text-sm font-medium border border-[var(--border)] hover:bg-[var(--bg-overlay)] transition-all"
          >
            Back to Home
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Header */}
      <div className="bg-[var(--bg)]/80 backdrop-blur-xl border-b border-[var(--border)] p-4">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-xl">
            🌶️
          </div>
          <div>
            <h1 className="text-base font-bold" style={{ fontFamily: "var(--font-display)" }}>{businessInfo.businessName}</h1>
            <p className="text-xs text-[var(--text-muted)]">Share your experience</p>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto p-4 space-y-6">
        <AnimatePresence mode="wait">
          {/* Step 1: Rating */}
          {step === "rate" && (
            <motion.div
              key="rate"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.15 }}
              className="space-y-8 pt-8"
            >
              {/* Overall Rating */}
              <div className="text-center">
                <h2 className="text-xl font-bold mb-2" style={{ fontFamily: "var(--font-display)" }}>
                  How was your experience?
                </h2>
                <p className="text-sm text-[var(--text-muted)] mb-4">Tap a star to rate</p>

                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--color-primary-500)]/10 border border-[var(--color-primary-500)]/20 text-[var(--color-primary-400)] text-xs font-semibold mb-6 animate-pulse select-none">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    Tap a star and our AI helper will write a review suggestion for you!
                  </span>
                </div>

                <div className="flex gap-3 justify-center mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <motion.button
                      key={star}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onMouseEnter={() => setHoveredStar(star)}
                      onMouseLeave={() => setHoveredStar(0)}
                      onClick={() => handleRating(star)}
                      className="p-1"
                    >
                      <Star
                        className={cn(
                          "w-12 h-12 transition-all duration-200",
                          (hoveredStar || overallRating) >= star
                            ? "fill-[var(--color-star)] text-[var(--color-star)] drop-shadow-lg"
                            : "text-[var(--border)]"
                        )}
                      />
                    </motion.button>
                  ))}
                </div>

                {(hoveredStar > 0 || overallRating > 0) && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm font-medium text-[var(--color-star)]"
                  >
                    {ratingLabels[(hoveredStar || overallRating) - 1]}
                  </motion.p>
                )}
              </div>

              {/* Category Ratings */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-[var(--text-secondary)]">Rate specific areas (optional)</h3>
                {categories.map((cat) => (
                  <div key={cat.key} className="flex items-center justify-between rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] p-3">
                    <div className="flex items-center gap-2">
                      <span>{cat.emoji}</span>
                      <span className="text-sm font-medium">{cat.label}</span>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button key={s} onClick={() => handleCategoryRating(cat.key, s)}>
                          <Star
                            className={cn(
                              "w-5 h-5 transition-colors",
                              (categoryRatings[cat.key] || 0) >= s
                                ? "fill-[var(--color-star)] text-[var(--color-star)]"
                                : "text-[var(--border)]"
                            )}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Review Text */}
          {step === "review" && (
            <motion.div
              key="review"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.15 }}
              className="space-y-6 pt-4"
            >
              {/* Rating Summary */}
              <div className="flex items-center justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "w-6 h-6",
                      i < overallRating
                        ? "fill-[var(--color-star)] text-[var(--color-star)]"
                        : "text-[var(--border)]"
                    )}
                  />
                ))}
                <span className="ml-2 text-sm font-medium text-[var(--color-star)]">
                  {ratingLabels[overallRating - 1]}
                </span>
              </div>

              {/* AI Suggestions */}
              {showAiSuggestions && suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.15 }}
                  className="space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[var(--color-primary-400)]" />
                    <h3 className="text-sm font-semibold">AI Suggested Reviews</h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold gradient-primary text-white">
                      AI
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">
                    Tap to use, then edit to make it personal:
                  </p>

                  {suggestions.map((suggestion, i) => (
                    <motion.button
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.15, delay: i * 0.05 }}
                      onClick={() => handleUseSuggestion(i)}
                      className={cn(
                        "w-full text-left p-3 rounded-xl border transition-all text-sm leading-relaxed",
                        selectedSuggestion === i
                          ? "border-[var(--color-primary-500)] bg-[var(--color-primary-500)]/5"
                          : "border-[var(--border)] bg-[var(--bg-raised)] hover:border-[var(--color-primary-500)]/30"
                      )}
                    >
                      <div className="flex items-start gap-2">
                        {selectedSuggestion === i ? (
                          <Check className="w-4 h-4 text-[var(--color-primary-400)] mt-0.5 shrink-0" />
                        ) : (
                          <ThumbsUp className="w-4 h-4 text-[var(--text-muted)] mt-0.5 shrink-0" />
                        )}
                        <span className="text-[var(--text-secondary)]">{suggestion}</span>
                      </div>
                    </motion.button>
                  ))}

                  <button
                    onClick={() => fetchAiSuggestions(overallRating)}
                    disabled={aiLoading}
                    className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={cn("w-3 h-3", aiLoading && "animate-spin")} />
                    Generate more suggestions
                  </button>
                </motion.div>
              )}

              {aiLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-3 p-4 rounded-xl border border-[var(--color-primary-500)]/20 bg-[var(--color-primary-500)]/5"
                >
                  <div className="w-5 h-5 border-2 border-[var(--color-primary-500)]/30 border-t-[var(--color-primary-500)] rounded-full animate-spin" />
                  <div>
                    <div className="text-sm font-medium">AI is writing suggestions...</div>
                    <div className="text-xs text-[var(--text-muted)]">Based on your {overallRating}-star rating</div>
                  </div>
                </motion.div>
              )}

              {/* Customer Name Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-1.5">
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)]/50 transition-colors"
                />
              </div>

              {/* Review Text Area */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium flex items-center gap-1.5">
                    <Edit3 className="w-4 h-4" />
                    Your Review
                  </label>
                  <span className="text-xs text-[var(--text-muted)]">{reviewText.length}/500</span>
                </div>
                <textarea
                  value={reviewText}
                  onChange={(e) => {
                    setReviewText(e.target.value);
                    setSelectedSuggestion(null);
                  }}
                  placeholder="Share details of your experience..."
                  maxLength={500}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)]/50 resize-none transition-colors"
                />
              </div>

              {/* Submit */}
              <div className="flex gap-3">
                <button
                  onClick={() => setStep("rate")}
                  className="px-6 py-3 rounded-xl text-sm font-medium border border-[var(--border)] hover:bg-[var(--bg-overlay)] transition-all"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading || !reviewText.trim()}
                  className={cn(
                    "flex-1 py-3 rounded-xl text-sm font-semibold text-white gradient-primary shadow-[var(--shadow-glow-sm)] hover:shadow-[var(--shadow-glow-md)] transition-all flex items-center justify-center gap-2",
                    (loading || !reviewText.trim()) && "opacity-70 cursor-not-allowed"
                  )}
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit Review
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Google Review Redirect */}
          {step === "google" && (
            <motion.div
              key="google"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
              className="pt-8 text-center space-y-6"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-16 h-16 rounded-full bg-[var(--color-success)]/10 flex items-center justify-center mx-auto"
              >
                <Check className="w-8 h-8 text-[var(--color-success)]" />
              </motion.div>

              <div>
                <h2 className="text-xl font-bold mb-2" style={{ fontFamily: "var(--font-display)" }}>
                  Review Submitted! 🎉
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  Thank you for your feedback. Would you also like to share this on Google?
                </p>
              </div>

              {/* Google Review Card */}
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5 text-left">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Post on Google Reviews</div>
                    <div className="text-xs text-[var(--text-muted)]">Help others discover {businessInfo.businessName}</div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[var(--bg-overlay)] mb-4">
                  <div className="flex gap-0.5 mb-2">
                    {Array.from({ length: overallRating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[var(--color-star)] text-[var(--color-star)]" />
                    ))}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] line-clamp-3">{reviewText}</p>
                </div>

                <button
                  onClick={handleGoogleRedirect}
                  className="w-full py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Post on Google Reviews
                </button>
              </div>

              <button
                onClick={() => setSubmitted(true)}
                className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors"
              >
                Skip, I&apos;m done
              </button>

              <p className="text-[10px] text-[var(--text-muted)] px-4">
                You&apos;ll be redirected to Google to post your review. We do not auto-submit reviews on your behalf, following Google&apos;s policies.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-[var(--text-muted)] py-8">
        Powered by{" "}
        <Link href="/" className="font-semibold text-[var(--color-primary-500)]">Rateme</Link>
      </div>
    </div>
  );
}
