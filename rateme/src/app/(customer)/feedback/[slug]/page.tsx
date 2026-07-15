"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { getPublicReviewPage, submitFeedback } from "@/app/actions/dashboard";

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

const ChevronRightSvg = () => (
  <svg
    className="w-3.5 h-3.5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const feedbackTypes = [
  {
    key: "RATING",
    label: "General Rating",
    icon: () => (
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    description: "Rate your overall experience",
    accentBg: "bg-[#E1F3FE]",
    accentText: "text-[#1F6C9F]",
    accentBorder: "border-[#1F6C9F]"
  },
  {
    key: "SUGGESTION",
    label: "Suggestion",
    icon: () => (
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1 .4 2.5 1.5 3.5.7.8 1.3 1.5 1.5 2.5" />
        <path d="M9 18h6" />
        <path d="M10 22h4" />
      </svg>
    ),
    description: "Share an idea or recommendation",
    accentBg: "bg-[#FBF3DB]",
    accentText: "text-[#956400]",
    accentBorder: "border-[#956400]"
  },
  {
    key: "COMPLAINT",
    label: "Complaint",
    icon: () => (
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    description: "Let us know what went wrong",
    accentBg: "bg-[#FDEBEC]",
    accentText: "text-[#9F2F2D]",
    accentBorder: "border-[#9F2F2D]"
  },
  {
    key: "PRODUCT_FEEDBACK",
    label: "Food Quality",
    icon: () => (
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
        <path d="M7 2v20" />
        <path d="M21 15V2v0a5 5 0 0 0-5 5v8c0 1.1.9 2 2 2h3" />
        <path d="M18 22V15" />
      </svg>
    ),
    description: "Give feedback on dishes/drinks",
    accentBg: "bg-[#EDF3EC]",
    accentText: "text-[#346538]",
    accentBorder: "border-[#346538]"
  },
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
      <div className="min-h-screen bg-[#FBFBFA] p-6 space-y-6 max-w-lg mx-auto flex flex-col justify-center">
        <div className="flex gap-4 items-center justify-center">
          <div className="w-16 h-16 bg-[#EAEAEA] rounded-xl animate-pulse" />
        </div>
        <div className="h-6 w-32 bg-[#EAEAEA] rounded mx-auto animate-pulse" />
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
          <h3 className="text-base font-bold text-[#9F2F2D]">Feedback Portal Unavailable</h3>
          <p className="text-sm text-[#787774]">{pageError || "Could not find the specified restaurant."}</p>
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
          className="text-center max-w-md w-full p-8 border border-[#EAEAEA] bg-white rounded-xl space-y-6 shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
        >
          <div className="w-20 h-20 rounded-full bg-[#EDF3EC] flex items-center justify-center mx-auto text-[#346538] border border-[#EAEAEA]">
            <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-[#111111]" style={{ fontFamily: "var(--font-display)" }}>Thank You</h2>
            <p className="text-sm text-[#787774] leading-relaxed">
              Your valuable feedback has been submitted directly to the management team at <strong>{businessInfo.businessName}</strong>. We appreciate your comments.
            </p>
          </div>
          <button
            onClick={() => router.push(`/menu/${slug}`)}
            className="w-full py-3 rounded-[6px] text-sm font-semibold text-white bg-[#111111] hover:bg-[#333333] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            Back to Digital Menu
            <ChevronRightSvg />
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBFBFA] flex items-center justify-center p-4" style={{ background: "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(245, 245, 240, 0.4) 0%, #FBFBFA 100%)" }}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md border border-[#EAEAEA] bg-white rounded-xl p-8 shadow-[0_2px_8px_rgba(0,0,0,0.02)] space-y-6"
      >
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-xl bg-[#111111] flex items-center justify-center text-white mx-auto border border-[#EAEAEA]">
            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
              <path d="M7 2v20" />
              <path d="M21 15V2v0a5 5 0 0 0-5 5v8c0 1.1.9 2 2 2h3" />
              <path d="M18 22V15" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-[#111111]" style={{ fontFamily: "var(--font-display)" }}>
            Direct Feedback
          </h1>
          <p className="text-sm text-[#787774] leading-relaxed">
            Send private feedback, suggestions, or complaints directly to <strong>{businessInfo.businessName}</strong>.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Stars Rating */}
          <div className="text-center space-y-2.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#787774]">Rate Your Visit</label>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(0)}
                  className="p-1 transition-transform active:scale-95 cursor-pointer"
                >
                  <StarSvg filled={star <= (hoveredStar || rating)} />
                </button>
              ))}
            </div>
            {rating > 0 && (
              <p className="text-xs text-[#956400] font-semibold">
                {rating === 1 ? "Terrible" : rating === 2 ? "Poor" : rating === 3 ? "Average" : rating === 4 ? "Good" : "Excellent"}
              </p>
            )}
          </div>

          {/* Feedback Type Tabs */}
          <div className="space-y-2.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#787774]">Feedback Type</label>
            <div className="grid grid-cols-2 gap-2">
              {feedbackTypes.map((type) => {
                const isSelected = feedbackType === type.key;
                return (
                  <button
                    key={type.key}
                    type="button"
                    onClick={() => setFeedbackType(type.key as any)}
                    className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                      isSelected
                        ? `${type.accentBg} ${type.accentBorder} ${type.accentText}`
                        : "bg-white border-[#EAEAEA] text-[#787774] hover:border-[#9CA3AF]"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-semibold text-xs">
                      {type.icon()}
                      <span>{type.label}</span>
                    </div>
                    <p className="text-[10px] text-[#787774] mt-1 font-normal leading-tight">
                      {type.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content comment */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#787774]">Comments</label>
            <textarea
              required
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Tell us what you liked or how we can improve..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#EAEAEA] text-sm text-[#111111] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#111111] resize-none transition-colors"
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
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#787774]">Your Name</label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Name"
                      className="w-full px-3 py-2 bg-white border border-[#EAEAEA] rounded-lg text-xs text-[#111111] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#787774]">Your Email</label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="Email (optional)"
                      className="w-full px-3 py-2 bg-white border border-[#EAEAEA] rounded-lg text-xs text-[#111111] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Anonymous check */}
          <div className="flex items-center justify-between border-t border-[#EAEAEA] pt-4">
            <label className="flex items-center gap-2 text-xs font-semibold text-[#111111] cursor-pointer">
              <input
                type="checkbox"
                checked={anonymous}
                onChange={(e) => setAnonymous(e.target.checked)}
                className="w-4 h-4 rounded border-[#EAEAEA] accent-[#111111] cursor-pointer"
              />
              Submit Anonymously
            </label>
            <span className="text-[10px] text-[#787774]">
              {anonymous ? "Name will be hidden" : "Name will be shared"}
            </span>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-[6px] text-sm font-semibold text-white bg-[#111111] hover:bg-[#333333] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Private Feedback"}
            <ChevronRightSvg />
          </button>
        </form>
      </motion.div>
    </div>
  );
}
