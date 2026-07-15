"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { getPublicReviewPage, submitPublicReview, generatePublicReviewSuggestions } from "@/app/actions/dashboard";

const StarSvg = ({ filled, className = "w-8 h-8" }: { filled: boolean; className?: string }) => (
  <svg
    className={`${className} transition-colors duration-150`}
    viewBox="0 0 24 24"
    fill={filled ? "#F59E0B" : "none"}
    stroke={filled ? "#F59E0B" : "#EAEAEA"}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const CheckSvg = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const SparklesSvg = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" />
  </svg>
);

const ThumbsUpSvg = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
  </svg>
);

const SendSvg = () => (
  <svg
    className="w-4 h-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const EditSvg = () => (
  <svg
    className="w-4 h-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const RefreshSvg = ({ className = "w-3 h-3" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
  </svg>
);

const ratingLabels = ["Terrible", "Poor", "Average", "Good", "Excellent"];
const categories = [
  {
    key: "food",
    label: "Food Quality",
    icon: () => (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
        <path d="M7 2v20" />
        <path d="M21 15V2v0a5 5 0 0 0-5 5v8c0 1.1.9 2 2 2h3" />
        <path d="M18 22V15" />
      </svg>
    )
  },
  {
    key: "service",
    label: "Service",
    icon: () => (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    )
  },
  {
    key: "ambience",
    label: "Ambience",
    icon: () => (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    )
  },
  {
    key: "cleanliness",
    label: "Cleanliness",
    icon: () => (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    )
  },
  {
    key: "value",
    label: "Value for Money",
    icon: () => (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    )
  },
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
  const [copied, setCopied] = useState(false);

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
          "Absolutely loved the food. The ambience was warm and inviting, and the service was prompt. Will definitely come back.",
          "Great dining experience. Staff was courteous and attentive. Highly recommend for a wonderful meal.",
          "Amazing quality and excellent value for money. The place was spotlessly clean and the atmosphere was perfect.",
        ]);
      }
    } catch (err: unknown) {
      console.error("Error fetching AI suggestions:", err);
      setSuggestions([
        "Absolutely loved the food. The ambience was warm and inviting, and the service was prompt. Will definitely come back.",
        "Great dining experience. Staff was courteous and attentive. Highly recommend for a wonderful meal.",
        "Amazing quality and excellent value for money. The place was spotlessly clean and the atmosphere was perfect.",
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

      if (overallRating >= 4) {
        setStep("google");
      } else {
        setSubmitted(true);
      }
    } catch (err: unknown) {
      console.error("Error submitting review:", err);
      alert("Something went wrong while submitting your review.");
    } finally {
      setLoading(false);
    }
  };

  const fallbackCopyToClipboard = (text: string) => {
    try {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.top = "0";
      textArea.style.left = "0";
      textArea.style.position = "fixed";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand("copy");
      document.body.removeChild(textArea);
      if (successful) {
        setCopied(true);
      } else {
        console.error("Fallback copy failed");
      }
    } catch (err) {
      console.error("Fallback copy error:", err);
    }
  };

  const copyToClipboard = (text: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => setCopied(true))
        .catch((err) => {
          console.error("Async clipboard failed, using fallback:", err);
          fallbackCopyToClipboard(text);
        });
    } else {
      fallbackCopyToClipboard(text);
    }
  };

  const handleGoogleRedirect = () => {
    if (reviewText) {
      copyToClipboard(reviewText);
    }
    if (businessInfo?.googleReviewLink) {
      window.open(businessInfo.googleReviewLink, "_blank", "noopener,noreferrer");
    }
    setSubmitted(true);
  };

  if (pageLoading) {
    return (
      <div className="min-h-screen bg-[#FBFBFA] p-6 space-y-6 max-w-lg mx-auto flex flex-col justify-center animate-fadeIn">
        <div className="flex gap-4 items-center justify-center">
          <div className="w-16 h-16 bg-[#EAEAEA] rounded-xl animate-pulse" />
        </div>
        <div className="h-6 w-32 bg-[#EAEAEA] rounded-lg mx-auto animate-pulse" />
        <div className="h-[250px] w-full bg-white border border-[#EAEAEA] rounded-xl animate-pulse" />
      </div>
    );
  }

  if (pageError || !businessInfo) {
    return (
      <div className="min-h-screen bg-[#FBFBFA] flex items-center justify-center p-4">
        <div className="rounded-xl border border-[#FDEBEC] bg-[#FDEBEC] p-6 text-center space-y-4 max-w-md w-full">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mx-auto text-[#9F2F2D] border border-[#EAEAEA]">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
          <h3 className="text-base font-bold text-[#9F2F2D]">Review Page Unavailable</h3>
          <p className="text-sm text-[#787774]">{pageError || "Could not find the specified business."}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-[#9F2F2D] hover:bg-[#852725] text-white text-xs font-semibold rounded-[6px] transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#FBFBFA] flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.15 }}
          className="text-center max-w-md w-full p-8 border border-[#EAEAEA] bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.02)] space-y-6"
        >
          <div className="w-20 h-20 rounded-full bg-[#EDF3EC] flex items-center justify-center mx-auto text-[#346538] border border-[#EAEAEA]">
            <CheckSvg className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-[#111111]" style={{ fontFamily: "var(--font-display)" }}>
              Thank You
            </h1>
            <p className="text-sm text-[#787774] leading-relaxed">
              Your review means a lot to us. Thank you for taking the time to share your experience at {businessInfo.businessName}.
            </p>
          </div>
          <div className="flex gap-1 justify-center">
            {Array.from({ length: overallRating }).map((_, i) => (
              <StarSvg key={i} filled={true} className="w-6 h-6" />
            ))}
          </div>
          <Link
            href="/"
            className="w-full py-3 rounded-[6px] text-sm font-semibold text-white bg-[#111111] hover:bg-[#333333] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            Back to Home
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBFBFA]" style={{ background: "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(245, 245, 240, 0.4) 0%, #FBFBFA 100%)" }}>
      {/* Header */}
      <div className="h-16 bg-white border-b border-[#EAEAEA] px-4 flex items-center shadow-[0_1px_3px_rgba(0,0,0,0.01)]">
        <div className="max-w-lg mx-auto w-full flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#111111] text-white flex items-center justify-center border border-[#EAEAEA]">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
              <path d="M7 2v20" />
              <path d="M21 15V2v0a5 5 0 0 0-5 5v8c0 1.1.9 2 2 2h3" />
              <path d="M18 22V15" />
            </svg>
          </div>
          <div>
            <h1 className="text-sm font-bold text-[#111111]" style={{ fontFamily: "var(--font-display)" }}>{businessInfo.businessName}</h1>
            <p className="text-[11px] text-[#787774]">Share your experience</p>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto p-4 pt-8">
        <AnimatePresence mode="wait">
          {/* Step 1: Rating */}
          {step === "rate" && (
            <motion.div
              key="rate"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.15 }}
              className="border border-[#EAEAEA] bg-white rounded-xl p-8 shadow-[0_2px_8px_rgba(0,0,0,0.02)] space-y-6"
            >
              {/* Overall Rating */}
              <div className="text-center">
                <h2 className="text-lg font-bold mb-2 text-[#111111]" style={{ fontFamily: "var(--font-display)" }}>
                  How was your experience?
                </h2>
                <p className="text-xs text-[#787774] mb-4">Tap a star to rate</p>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E1F3FE] border border-[#bce3fc] text-[#1F6C9F] text-[11px] font-semibold mb-6 select-none">
                  <SparklesSvg />
                  <span>
                    AI helper will write a review suggestion based on your rating
                  </span>
                </div>

                <div className="flex gap-3 justify-center mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <motion.button
                      key={star}
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.95 }}
                      onMouseEnter={() => setHoveredStar(star)}
                      onMouseLeave={() => setHoveredStar(0)}
                      onClick={() => handleRating(star)}
                      className="p-1 cursor-pointer"
                    >
                      <StarSvg filled={(hoveredStar || overallRating) >= star} className="w-12 h-12" />
                    </motion.button>
                  ))}
                </div>

                {(hoveredStar > 0 || overallRating > 0) && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs font-bold text-[#956400]"
                  >
                    {ratingLabels[(hoveredStar || overallRating) - 1]}
                  </motion.p>
                )}
              </div>

              {/* Category Ratings */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#787774]">Rate specific areas (optional)</h3>
                {categories.map((cat) => (
                  <div key={cat.key} className="flex items-center justify-between rounded-lg bg-[#FBFBFA] border border-[#EAEAEA] p-3.5">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#111111]">
                      {cat.icon()}
                      <span>{cat.label}</span>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button key={s} onClick={() => handleCategoryRating(cat.key, s)} className="cursor-pointer">
                          <StarSvg filled={(categoryRatings[cat.key] || 0) >= s} className="w-5 h-5" />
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
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.15 }}
              className="border border-[#EAEAEA] bg-white rounded-xl p-8 shadow-[0_2px_8px_rgba(0,0,0,0.02)] space-y-6"
            >
              {/* Rating Summary */}
              <div className="flex items-center justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarSvg key={i} filled={i < overallRating} className="w-5 h-5" />
                ))}
                <span className="ml-2 text-xs font-bold text-[#956400]">
                  {ratingLabels[overallRating - 1]}
                </span>
              </div>

              {overallRating >= 4 && (
                <div className="p-4 rounded-lg bg-[#EDF3EC] border border-[#346538]/20 text-[#346538] text-xs text-center space-y-2 font-mono">
                  <p className="font-bold">Thank you! Please share your experience on Google.</p>
                  <button
                    onClick={() => {
                      if (businessInfo?.googleReviewLink) {
                        window.open(businessInfo.googleReviewLink, "_blank", "noopener,noreferrer");
                      }
                    }}
                    className="px-3.5 py-1.5 bg-[#111111] hover:bg-[#333333] text-white text-[10px] font-bold rounded-[4px] transition-colors cursor-pointer"
                  >
                    Google Review Page
                  </button>
                </div>
              )}

              {/* AI Suggestions */}
              {showAiSuggestions && suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.15 }}
                  className="space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <SparklesSvg className="w-4 h-4 text-[#1F6C9F]" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#111111]">AI Suggested Reviews</h3>
                    <span className="px-2 py-0.5 rounded-[4px] text-[9px] font-bold bg-[#E1F3FE] text-[#1F6C9F] tracking-wide uppercase">
                      AI
                    </span>
                  </div>
                  <p className="text-xs text-[#787774]">
                    Tap to use, then edit to make it personal:
                  </p>

                  {suggestions.map((suggestion, i) => (
                    <motion.button
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.15, delay: i * 0.05 }}
                      onClick={() => handleUseSuggestion(i)}
                      className={cn(
                        "w-full text-left p-3.5 rounded-lg border transition-all text-xs leading-relaxed cursor-pointer",
                        selectedSuggestion === i
                          ? "border-[#2563EB] bg-[#E1F3FE] text-[#1F6C9F]"
                          : "border-[#EAEAEA] bg-white hover:border-[#1F6C9F]/30 text-[#4B5563]"
                      )}
                    >
                      <div className="flex items-start gap-2">
                        {selectedSuggestion === i ? (
                          <CheckSvg className="w-3.5 h-3.5 text-[#1F6C9F] mt-0.5 shrink-0" />
                        ) : (
                          <ThumbsUpSvg className="w-3.5 h-3.5 text-[#787774] mt-0.5 shrink-0" />
                        )}
                        <span>{suggestion}</span>
                      </div>
                    </motion.button>
                  ))}

                  <button
                    onClick={() => fetchAiSuggestions(overallRating)}
                    disabled={aiLoading}
                    className="flex items-center gap-1.5 text-xs font-medium text-[#787774] hover:text-[#111111] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <RefreshSvg className={cn("w-3 h-3", aiLoading && "animate-spin")} />
                    Generate more suggestions
                  </button>
                </motion.div>
              )}

              {aiLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-3 p-4 rounded-lg border border-[#EAEAEA] bg-[#FBFBFA]"
                >
                  <div className="w-4 h-4 border-2 border-[#1F6C9F]/30 border-t-[#1F6C9F] rounded-full animate-spin" />
                  <div>
                    <div className="text-xs font-semibold text-[#111111]">AI is writing suggestions...</div>
                    <div className="text-[10px] text-[#787774]">Based on your {overallRating}-star rating</div>
                  </div>
                </motion.div>
              )}

              {/* Customer Name Input */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#787774]">
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#EAEAEA] text-sm text-[#111111] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#111111] transition-colors"
                />
              </div>

              {/* Review Text Area */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#787774] flex items-center gap-1.5">
                    <EditSvg />
                    Your Review
                  </label>
                  <span className="text-[10px] text-[#787774]">{reviewText.length}/500</span>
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
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#EAEAEA] text-sm text-[#111111] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#111111] resize-none transition-colors"
                />
              </div>

              {/* Submit */}
              <div className="flex gap-3">
                <button
                  onClick={() => setStep("rate")}
                  className="px-5 py-3 rounded-[6px] text-sm font-medium border border-[#EAEAEA] hover:bg-[#FBFBFA] bg-white text-[#4B5563] cursor-pointer transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading || !reviewText.trim()}
                  className={cn(
                    "flex-1 py-3 rounded-[6px] text-sm font-semibold text-white bg-[#111111] hover:bg-[#333333] transition-all flex items-center justify-center gap-2 cursor-pointer",
                    (loading || !reviewText.trim()) && "opacity-60 cursor-not-allowed"
                  )}
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <SendSvg />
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
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
              className="border border-[#EAEAEA] bg-white rounded-xl p-8 shadow-[0_2px_8px_rgba(0,0,0,0.02)] space-y-6 text-center"
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.1 }}
                className="w-16 h-16 rounded-full bg-[#EDF3EC] flex items-center justify-center mx-auto text-[#346538] border border-[#EAEAEA]"
              >
                <CheckSvg className="w-8 h-8" />
              </motion.div>

              <div className="space-y-1">
                <h2 className="text-xl font-bold text-[#111111]" style={{ fontFamily: "var(--font-display)" }}>
                  Thank you!
                </h2>
                <p className="text-sm text-[#787774]">
                  Would you also like to share this review on Google?
                </p>
              </div>

              {/* Google Review Card */}
              <div className="rounded-xl border border-[#EAEAEA] bg-white p-5 text-left shadow-[0_1px_3px_rgba(0,0,0,0.01)]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center border border-[#E1F3FE]">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#111111]">Post on Google Reviews</div>
                    <div className="text-xs text-[#787774]">Help others discover {businessInfo.businessName}</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-[#FBFBFA] border border-[#EAEAEA] mb-4">
                  <div className="flex gap-0.5 mb-2">
                    {Array.from({ length: overallRating }).map((_, i) => (
                      <StarSvg key={i} filled={true} className="w-4 h-4" />
                    ))}
                  </div>
                  <p className="text-xs text-[#787774] line-clamp-3">{reviewText}</p>
                </div>

                {copied && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-2.5 rounded-lg bg-[#EDF3EC] border border-[#346538]/20 text-[10px] font-semibold text-[#346538] flex items-center gap-1.5 mb-4"
                  >
                    <CheckSvg className="w-3.5 h-3.5 shrink-0" />
                    <span>Review copied. Paste it on Google.</span>
                  </motion.div>
                )}

                <button
                  onClick={handleGoogleRedirect}
                  className="w-full py-3 rounded-[6px] text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-all flex items-center justify-center gap-2 cursor-pointer font-mono"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                  Post on Google
                </button>
              </div>

              <button
                onClick={() => setSubmitted(true)}
                className="text-xs font-semibold text-[#787774] hover:text-[#111111] cursor-pointer transition-colors"
              >
                Skip, I am done
              </button>

              <p className="text-[10px] text-[#787774] px-4">
                You will be redirected to Google to post your review. We do not auto-submit reviews on your behalf, following Google policies.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-[#787774] py-8">
        Powered by{" "}
        <Link href="/" className="font-semibold text-[#111111]">Rateme</Link>
      </div>
    </div>
  );
}
