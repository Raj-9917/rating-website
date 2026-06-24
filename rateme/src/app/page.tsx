"use client";

import { motion } from "framer-motion";
import {
  QrCode,
  Star,
  BarChart3,
  Sparkles,
  Menu,
  ArrowRight,
  Check,
  TrendingUp,
  Store,
  ChevronRight,
  ShoppingCart,
  Heart,
  X,
  Sparkle,
  ArrowUpRight,
  ShieldCheck,
  Smartphone
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn, formatCurrency, PRICING } from "@/lib/utils";

// Snappy Framer Motion variants to ensure fast rendering
const fadeInUp = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

// ============================================================================
// NAVBAR
// ============================================================================

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-md"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <img src="/logo.png" alt="Rateme" className="w-8 h-8 object-contain rounded-md" />
            <span className="text-base font-bold tracking-tight text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
              Rateme
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">Features</a>
            <a href="#analytics-showcase" className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">Analytics</a>
            <a href="#pricing" className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">Pricing</a>
            <a href="#testimonials" className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">Reviews</a>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              Log In
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 text-xs font-bold text-white rounded-lg bg-[var(--color-primary-500)] hover:bg-[var(--color-primary-600)] transition-colors shadow-sm"
            >
              Get Started Free
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-overlay)] transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          className="md:hidden border-t border-[var(--border)] bg-[var(--bg)] px-4 py-4 space-y-3"
        >
          <a href="#features" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-medium text-[var(--text-secondary)]">Features</a>
          <a href="#analytics-showcase" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-medium text-[var(--text-secondary)]">Analytics</a>
          <a href="#pricing" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-medium text-[var(--text-secondary)]">Pricing</a>
          <a href="#testimonials" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-medium text-[var(--text-secondary)]">Reviews</a>
          <div className="pt-4 border-t border-[var(--border)] flex flex-col gap-2">
            <Link href="/login" className="block text-center py-2.5 text-sm font-medium rounded-lg border border-[var(--border)] text-[var(--text-secondary)]">
              Log In
            </Link>
            <Link href="/register" className="block text-center py-2.5 text-sm font-bold text-white rounded-lg bg-[var(--color-primary-500)]">
              Get Started Free
            </Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}

// ============================================================================
// HERO SECTION
// ============================================================================

function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-[var(--bg)]">
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
      
      {/* Light Clean Apple Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-b from-[var(--color-primary-50)]/30 to-transparent blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--bg-raised)] text-xs font-semibold text-[var(--text-secondary)] shadow-sm">
            <Sparkle className="w-3.5 h-3.5 text-[var(--color-primary-500)] fill-[var(--color-primary-500)]" />
            Introducing Rateme 2.0
            <ChevronRight className="w-3 h-3 text-[var(--text-muted)]" />
          </span>
        </motion.div>

        {/* Apple-inspired Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.1] max-w-4xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Collect More Reviews.<br className="hidden sm:inline" />
          Build Trust. <span className="text-[var(--color-primary-500)]">Grow Faster.</span>
        </motion.h1>

        {/* Minimal Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-6 max-w-2xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed"
        >
          A premium, minimal platform to boost Google Reviews, build beautiful digital menus,
          track customer analytics, and collect orders — all in one unified, blazing-fast workspace.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-8 flex flex-col sm:flex-row gap-3 items-center justify-center"
        >
          <Link
            href="/register"
            className="w-full sm:w-auto px-6 py-3 text-xs font-bold text-white bg-[var(--color-primary-500)] hover:bg-[var(--color-primary-600)] rounded-xl transition-all duration-200 shadow-sm flex items-center justify-center gap-1.5"
          >
            Start Free 14-Day Trial
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <a
            href="#features"
            className="w-full sm:w-auto px-6 py-3 text-xs font-bold border border-[var(--border)] hover:bg-[var(--bg-overlay)] bg-[var(--bg)] rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5"
          >
            Explore Features
          </a>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="mt-8 flex flex-wrap gap-x-6 gap-y-2 justify-center text-xs text-[var(--text-muted)] font-medium"
        >
          <span className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-[var(--color-success)]" /> No credit card required</span>
          <span className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-[var(--color-success)]" /> Compliant with Google guidelines</span>
          <span className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-[var(--color-success)]" /> Set up in minutes</span>
        </motion.div>

        {/* Central Dashboard Mockup (Linear/Apple-level) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 w-full max-w-4xl rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] shadow-2xl overflow-hidden text-left"
        >
          {/* Header Controls */}
          <div className="h-11 border-b border-[var(--border)] bg-[var(--bg)] px-4 flex items-center justify-between">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-400/20 border border-red-400/40" />
              <span className="w-3 h-3 rounded-full bg-yellow-400/20 border border-yellow-400/40" />
              <span className="w-3 h-3 rounded-full bg-green-400/20 border border-green-400/40" />
            </div>
            <div className="text-[10px] font-mono text-[var(--text-muted)] bg-[var(--bg-overlay)] px-3 py-1 rounded border border-[var(--border)]">
              dashboard.rateme.ai/overview
            </div>
            <div className="w-14" />
          </div>
          
          {/* Mock Dashboard Area */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 bg-[var(--bg)]">
            <div className="md:col-span-2 space-y-6">
              {/* Fake Chart Widget */}
              <div className="border border-[var(--border)] rounded-xl bg-[var(--bg-raised)] p-5 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-muted)]">Performance Overview</span>
                    <h3 className="text-lg font-bold mt-0.5 text-[var(--text-primary)]">Review Volume & Rating Trends</h3>
                  </div>
                  <span className="text-xs font-semibold text-[var(--color-success)] bg-[var(--color-success)]/10 px-2 py-0.5 rounded-full">+18.4%</span>
                </div>
                {/* SVG Chart Preview */}
                <div className="h-44 w-full relative">
                  <svg className="w-full h-full" viewBox="0 0 400 150">
                    <defs>
                      <linearGradient id="glowGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6366F1" stopOpacity="0.1" />
                        <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,130 Q50,90 100,105 T200,60 T300,45 T400,20"
                      fill="url(#glowGrad)"
                      stroke="#6366F1"
                      strokeWidth="2.5"
                    />
                    <circle cx="200" cy="60" r="4" fill="#6366F1" />
                    <circle cx="300" cy="45" r="4" fill="#6366F1" />
                    <circle cx="400" cy="20" r="4" fill="#6366F1" />
                  </svg>
                  {/* Subtle GridLines */}
                  <div className="absolute inset-0 border-b border-[var(--border)] opacity-30" />
                  <div className="absolute inset-y-0 left-1/4 border-r border-[var(--border)] opacity-30" />
                  <div className="absolute inset-y-0 left-2/4 border-r border-[var(--border)] opacity-30" />
                  <div className="absolute inset-y-0 left-3/4 border-r border-[var(--border)] opacity-30" />
                </div>
              </div>

              {/* Fake Action Bar */}
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-[var(--border)] rounded-xl bg-[var(--bg-raised)] p-4 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase">Active QR Codes</span>
                    <div className="text-xl font-bold mt-1 text-[var(--text-primary)]">14 Branded QR</div>
                  </div>
                  <QrCode className="w-8 h-8 text-[var(--color-primary-300)]" />
                </div>
                <div className="border border-[var(--border)] rounded-xl bg-[var(--bg-raised)] p-4 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase">Customer Reviews</span>
                    <div className="text-xl font-bold mt-1 text-[var(--text-primary)]">4.9 Average</div>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[var(--color-star)] text-[var(--color-star)]" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Fake Reviews Stream */}
            <div className="border border-[var(--border)] rounded-xl bg-[var(--bg-raised)] p-5 space-y-4 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-muted)]">Live Feed</span>
                <h3 className="text-sm font-bold mt-0.5 mb-4 text-[var(--text-primary)]">Recent Customer Feedback</h3>
                
                <div className="space-y-3">
                  <div className="p-3 bg-[var(--bg)] border border-[var(--border)] rounded-lg space-y-1 shadow-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-[var(--text-primary)]">Arjun K.</span>
                      <span className="text-[9px] text-[var(--text-muted)] font-medium">Just now</span>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-2.5 h-2.5 fill-[var(--color-star)] text-[var(--color-star)]" />
                      ))}
                    </div>
                    <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed">
                      "Beautiful interface, digital menu scan was super quick and loved the AI assist review draft."
                    </p>
                  </div>

                  <div className="p-3 bg-[var(--bg)] border border-[var(--border)] rounded-lg space-y-1 shadow-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-[var(--text-primary)]">Sarah L.</span>
                      <span className="text-[9px] text-[var(--text-muted)] font-medium">10m ago</span>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-2.5 h-2.5 fill-[var(--color-star)] text-[var(--color-star)]" />
                      ))}
                    </div>
                    <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed">
                      "The ordering page is so smooth. Tap, choose, pay. Done."
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[var(--border)] flex justify-between items-center">
                <span className="text-[10px] font-semibold text-[var(--text-muted)]">Auto-sync with Google</span>
                <span className="w-2 h-2 rounded-full bg-[var(--color-success)] animate-pulse" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================================
// FEATURES SECTION (ONE PER SCREEN, MASSIVE SCREENSHOT PLACEHOLDERS, MINIMAL TEXT)
// ============================================================================

function FeaturesSection() {
  const listFeatures = [
    {
      badge: "Smart QR Engine",
      title: "Custom Branded & Dynamic QR Codes",
      description: "Generate beautiful, professional QR codes that blend perfectly with your brand identity. Link dynamically to reviews, digital menus, or table orders. Switch targets instantly without ever re-printing.",
      highlight: "Unlimited Scans & Live Tracking",
      preview: (
        <div className="relative w-full h-full min-h-[300px] border border-[var(--border)] rounded-2xl bg-[var(--bg)] shadow-md flex items-center justify-center overflow-hidden p-8">
          <div className="absolute inset-0 grid-pattern opacity-10" />
          <div className="relative flex flex-col items-center gap-4 text-center">
            <div className="p-5 border border-[var(--border)] rounded-3xl bg-[var(--bg-raised)] shadow-lg hover:scale-105 transition-transform duration-300">
              <QrCode className="w-32 h-32 text-[var(--color-primary-500)]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[var(--text-primary)]">Table No. 04 QR</h4>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">Target: Digital Menu & feedback</p>
            </div>
            <div className="flex gap-2">
              <span className="text-[10px] font-bold border border-[var(--border)] px-2.5 py-1 rounded-full bg-[var(--bg-raised)]">SVG Download</span>
              <span className="text-[10px] font-bold border border-[var(--border)] px-2.5 py-1 rounded-full bg-[var(--bg-raised)]">Dynamic Target</span>
            </div>
          </div>
        </div>
      )
    },
    {
      badge: "AI Review Assistant",
      title: "Draft 5-Star Reviews in Seconds",
      description: "Our compliant AI Assistant helps happy customers write polished, authentic reviews directly on the spot. By reducing friction, you turn brief, casual visits into permanent, SEO-boosting five-star feedback.",
      highlight: "Complies fully with Google policy",
      preview: (
        <div className="relative w-full h-full min-h-[300px] border border-[var(--border)] rounded-2xl bg-[var(--bg)] shadow-md overflow-hidden p-6 flex flex-col justify-between">
          <div className="h-8 border-b border-[var(--border)] flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-secondary)]">AI Smart Draft</span>
            <Sparkles className="w-4 h-4 text-[var(--color-primary-500)] fill-[var(--color-primary-500)]/10" />
          </div>
          
          <div className="my-6 space-y-3">
            <div className="flex gap-1 justify-center">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-[var(--color-star)] text-[var(--color-star)]" />
              ))}
            </div>
            <div className="p-3.5 bg-[var(--bg-raised)] border border-[var(--border)] rounded-xl space-y-2">
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed italic">
                "Had a wonderful experience at Rateme. The staff was incredibly welcoming, the food arrived hot and fresh, and the setup is extremely efficient. Highly recommend visiting!"
              </p>
              <div className="flex justify-end gap-1.5">
                <span className="text-[9px] font-bold bg-[var(--color-primary-500)] text-white px-2 py-0.5 rounded cursor-pointer">Copy & Open Google</span>
              </div>
            </div>
          </div>
          
          <div className="text-[10px] text-[var(--text-muted)] text-center font-medium">
            Boost review rate by up to 260% in the first 30 days.
          </div>
        </div>
      )
    },
    {
      badge: "Digital Menus & Orders",
      title: "Interactive, Mobile-First Ordering",
      description: "Build sleek, responsive menus that look stunning on any screen. Enable customers to browse items, filter by dietary requirements, and check out instantly with table-based WhatsApp routing and online payments.",
      highlight: "Instant updates, zero printing delay",
      preview: (
        <div className="relative w-full h-full min-h-[300px] border border-[var(--border)] rounded-2xl bg-[var(--bg)] shadow-md overflow-hidden flex justify-center items-center p-6">
          {/* Mobile Shell Mockup */}
          <div className="w-56 border-4 border-[var(--border)] rounded-[2.5rem] overflow-hidden bg-[var(--bg)] shadow-xl relative aspect-[9/16]">
            <div className="h-4 bg-[var(--border)] flex justify-center items-center">
              <span className="w-10 h-2.5 rounded-full bg-[var(--bg)]" />
            </div>
            <div className="p-3 space-y-3">
              <div className="flex items-center gap-2">
                <Store className="w-4 h-4 text-[var(--color-primary-500)]" />
                <span className="text-[10px] font-bold">Cafe Milano</span>
              </div>
              <div className="h-16 w-full rounded-lg bg-[var(--bg-overlay)] flex items-center justify-center text-[10px] text-[var(--text-muted)] font-semibold">
                Beautiful Food Image
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-bold">Truffle Pasta</span>
                  <span className="text-[9px] font-bold text-[var(--color-primary-500)]">₹420</span>
                </div>
                <p className="text-[8px] text-[var(--text-muted)]">Creamy white sauce with wild truffles</p>
                <div className="flex justify-between items-center">
                  <span className="text-[7px] text-[var(--color-success)] bg-[var(--color-success)]/10 px-1 rounded font-bold">Veg</span>
                  <span className="text-[8px] font-bold bg-[var(--color-primary-500)] text-white px-2 py-0.5 rounded-full cursor-pointer">+ Add</span>
                </div>
              </div>
              <div className="border-t border-[var(--border)] pt-2.5 flex justify-between items-center">
                <span className="text-[8px] text-[var(--text-muted)]">1 item in cart</span>
                <ShoppingCart className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="features" className="relative py-24 sm:py-32 bg-[var(--bg)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-32">
        
        {/* Features Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-[var(--color-primary-400)] uppercase tracking-wider">Features Overview</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mt-2" style={{ fontFamily: "var(--font-display)" }}>
            Engineered to grow your business.
          </h2>
          <p className="text-base text-[var(--text-secondary)] mt-4">
            Everything designed with Stripe-level precision, Notion-level cleanliness, and Apple-level speed.
          </p>
        </div>

        {/* Feature Blocks */}
        {listFeatures.map((feat, index) => (
          <div key={feat.badge} className={cn(
            "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
            index % 2 === 1 && "lg:flex-row-reverse"
          )}>
            
            {/* Visual Preview Panel */}
            <div className={cn(
              "w-full h-full flex justify-center items-center bg-[var(--bg-raised)] rounded-3xl p-6 border border-[var(--border)] shadow-sm",
              index % 2 === 1 && "lg:order-last"
            )}>
              {feat.preview}
            </div>

            {/* Text description */}
            <div className="space-y-6">
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[var(--color-primary-500)] bg-[var(--color-primary-500)]/10 px-3 py-1 rounded-full">
                {feat.badge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
                {feat.title}
              </h3>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {feat.description}
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                <Check className="w-4 h-4 text-[var(--color-success)]" />
                <span>{feat.highlight}</span>
              </div>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

// ============================================================================
// STRIPE-STYLE ANALYTICS SHOWCASE
// ============================================================================

function AnalyticsShowcase() {
  return (
    <section id="analytics-showcase" className="relative py-24 sm:py-32 bg-[var(--bg-raised)] border-y border-[var(--border)]">
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          
          <div className="lg:col-span-2 space-y-6">
            <span className="text-xs font-bold text-[var(--color-primary-400)] uppercase tracking-wider">Stripe-Inspired Analytics</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
              Data that guides your growth.
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Track and evaluate reviews, order trends, scanning habits, and conversion rates inside a beautiful dashboard. Understand visitor satisfaction through advanced, privacy-compliant indicators.
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded bg-[var(--color-primary-500)]/10 flex items-center justify-center">
                  <Check className="w-3.5 h-3.5 text-[var(--color-primary-500)]" />
                </div>
                <span className="text-xs font-semibold text-[var(--text-primary)]">Real-time scan tracking and referral links</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded bg-[var(--color-primary-500)]/10 flex items-center justify-center">
                  <Check className="w-3.5 h-3.5 text-[var(--color-primary-500)]" />
                </div>
                <span className="text-xs font-semibold text-[var(--text-primary)]">DPDP privacy-compliant data collection</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded bg-[var(--color-primary-500)]/10 flex items-center justify-center">
                  <Check className="w-3.5 h-3.5 text-[var(--color-primary-500)]" />
                </div>
                <span className="text-xs font-semibold text-[var(--text-primary)]">Automated monthly reports sent directly to email</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 border border-[var(--border)] rounded-2xl bg-[var(--bg)] p-6 shadow-md space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center border-b border-[var(--border)] pb-4">
              <div>
                <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase">Live Analytics Stream</span>
                <h3 className="text-base font-bold text-[var(--text-primary)] mt-0.5">Scan to Review Ratio</h3>
              </div>
              <div className="flex gap-2">
                <span className="text-[10px] font-bold border border-[var(--border)] px-2.5 py-1 rounded bg-[var(--bg-raised)] cursor-pointer">7 Days</span>
                <span className="text-[10px] font-bold border border-[var(--border)] px-2.5 py-1 rounded bg-[var(--bg-raised)] cursor-pointer">30 Days</span>
              </div>
            </div>

            {/* Performance Indicators */}
            <div className="grid grid-cols-3 gap-4">
              <div className="p-3 bg-[var(--bg-raised)] border border-[var(--border)] rounded-xl">
                <span className="text-[9px] font-bold text-[var(--text-muted)] uppercase">Scans</span>
                <div className="text-lg font-bold text-[var(--text-primary)] mt-0.5">8,429</div>
                <span className="text-[9px] text-[var(--color-success)] font-semibold">+22.4%</span>
              </div>
              <div className="p-3 bg-[var(--bg-raised)] border border-[var(--border)] rounded-xl">
                <span className="text-[9px] font-bold text-[var(--text-muted)] uppercase">Reviews</span>
                <div className="text-lg font-bold text-[var(--text-primary)] mt-0.5">1,942</div>
                <span className="text-[9px] text-[var(--color-success)] font-semibold">+18.1%</span>
              </div>
              <div className="p-3 bg-[var(--bg-raised)] border border-[var(--border)] rounded-xl">
                <span className="text-[9px] font-bold text-[var(--text-muted)] uppercase">Conv. Rate</span>
                <div className="text-lg font-bold text-[var(--text-primary)] mt-0.5">23.0%</div>
                <span className="text-[9px] text-[var(--color-success)] font-semibold">+2.1%</span>
              </div>
            </div>

            {/* Analytics Mini Table */}
            <div className="space-y-3">
              <span className="text-[9px] font-bold text-[var(--text-muted)] uppercase block">Top Performing Branches</span>
              <div className="border border-[var(--border)] rounded-xl overflow-hidden text-xs">
                <div className="grid grid-cols-4 bg-[var(--bg-raised)] px-4 py-2 font-bold text-[var(--text-secondary)] border-b border-[var(--border)]">
                  <div className="col-span-2">Branch Name</div>
                  <div className="text-right">Scans</div>
                  <div className="text-right">Reviews</div>
                </div>
                <div className="divide-y divide-[var(--border)]">
                  <div className="grid grid-cols-4 px-4 py-2 text-[var(--text-primary)]">
                    <div className="col-span-2 font-semibold">Downtown Cafe</div>
                    <div className="text-right">4,291</div>
                    <div className="text-right text-[var(--color-success)]">+1,102</div>
                  </div>
                  <div className="grid grid-cols-4 px-4 py-2 text-[var(--text-primary)]">
                    <div className="col-span-2 font-semibold">Metro Food Court</div>
                    <div className="text-right">2,810</div>
                    <div className="text-right text-[var(--color-success)]">+619</div>
                  </div>
                  <div className="grid grid-cols-4 px-4 py-2 text-[var(--text-primary)]">
                    <div className="col-span-2 font-semibold">Airport Terminal 2</div>
                    <div className="text-right">1,328</div>
                    <div className="text-right text-[var(--color-success)]">+221</div>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

// ============================================================================
// PRICING SECTION (3 SIMPLE SLATE-BORDERED CARDS, HIGHLIGHT MIDDLE TIER)
// ============================================================================

const plans = [
  {
    name: "Starter",
    key: "STARTER" as const,
    description: "Perfect for single-location shops and cafes starting out.",
    priceMonthly: 299,
    priceAnnual: 249,
    features: [
      "1 Business Branch",
      "1 Digital Menu",
      "5 QR Codes",
      "Unlimited Reviews",
      "Basic Analytics & Trends",
      "Email Support",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Growth",
    key: "GROWTH" as const,
    description: "Ideal for growing operations requiring more scan tools.",
    priceMonthly: 799,
    priceAnnual: 649,
    features: [
      "Up to 3 Business Branches",
      "3 Digital Menus",
      "25 QR Codes",
      "AI Review Draft Suggestions",
      "AI Smart Business Insights",
      "Online Ordering Integration",
      "3 Staff Accounts",
      "Priority Email Support",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Pro",
    key: "PRO" as const,
    description: "For large operations and established multi-location brands.",
    priceMonthly: 1499,
    priceAnnual: 1249,
    features: [
      "Up to 10 Business Branches",
      "10 Digital Menus",
      "100 QR Codes",
      "AI Review & Smart Insights",
      "WhatsApp Online Ordering",
      "Customer CRM & Loyalty",
      "10 Staff Accounts",
      "Table QR System tracking",
      "Dedicated WhatsApp Support",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
];

function PricingSection() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="relative py-24 sm:py-32 bg-[var(--bg)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[var(--color-primary-400)] uppercase tracking-wider">Pricing Plans</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mt-2" style={{ fontFamily: "var(--font-display)" }}>
            Transparent pricing for any scale.
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-4">
            Try any plan free for 14 days. No credit card required. Cancel anytime.
          </p>

          {/* Toggle */}
          <div className="mt-8 inline-flex items-center gap-1.5 border border-[var(--border)] rounded-full p-1 bg-[var(--bg-raised)]">
            <button
              onClick={() => setAnnual(false)}
              className={cn(
                "px-4 py-1.5 text-xs font-bold rounded-full transition-all duration-200 cursor-pointer",
                !annual ? "bg-[var(--color-primary-500)] text-white shadow-sm" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={cn(
                "px-4 py-1.5 text-xs font-bold rounded-full transition-all duration-200 flex items-center gap-1 cursor-pointer",
                annual ? "bg-[var(--color-primary-500)] text-white shadow-sm" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              Annually
              <span className="text-[9px] bg-[var(--color-success)] text-white px-1.5 py-0.5 rounded-full font-bold">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid (Exactly 3 cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
          {plans.map((plan) => {
            const displayPrice = annual ? plan.priceAnnual : plan.priceMonthly;

            return (
              <div
                key={plan.name}
                className={cn(
                  "relative rounded-2xl border p-6 flex flex-col justify-between transition-all duration-200",
                  plan.popular
                    ? "border-[var(--color-primary-500)] bg-[var(--bg-raised)] shadow-lg ring-1 ring-[var(--color-primary-500)]/20"
                    : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--color-primary-300)]"
                )}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-3 py-0.5 text-[10px] font-bold text-white rounded-full bg-[var(--color-primary-500)] shadow-sm">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Plan Header */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
                      {plan.name}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] mt-1">{plan.description}</p>
                  </div>

                  <div className="flex items-baseline gap-1 pt-2">
                    <span className="text-3xl font-black text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
                      {formatCurrency(displayPrice)}
                    </span>
                    <span className="text-xs text-[var(--text-muted)] font-medium">/month</span>
                  </div>
                  {annual && (
                    <span className="text-[10px] text-[var(--text-muted)] block font-semibold">
                      Billed {formatCurrency(displayPrice * 12)}/year
                    </span>
                  )}

                  {/* Divider */}
                  <div className="border-t border-[var(--border)] my-4" />

                  {/* Features List */}
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                        <Check className="w-3.5 h-3.5 text-[var(--color-success)] mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Button Action */}
                <div className="pt-8">
                  <Link
                    href="/register"
                    className={cn(
                      "block text-center py-2.5 px-4 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer",
                      plan.popular
                        ? "bg-[var(--color-primary-500)] hover:bg-[var(--color-primary-600)] text-white shadow-sm"
                        : "border border-[var(--border)] hover:border-[var(--color-primary-500)]/30 hover:bg-[var(--bg-overlay)] text-[var(--text-secondary)]"
                    )}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enterprise Bottom Strip */}
        <div className="mt-12 text-center border border-[var(--border)] rounded-2xl p-6 bg-[var(--bg-raised)] max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left space-y-1">
            <h4 className="text-sm font-bold text-[var(--text-primary)]">Looking for Enterprise or White-Label?</h4>
            <p className="text-xs text-[var(--text-secondary)]">Manage unlimited branches, custom AI configurations, and private domain servers.</p>
          </div>
          <Link
            href="/contact"
            className="px-4 py-2 border border-[var(--border)] hover:bg-[var(--bg-overlay)] rounded-xl text-xs font-bold text-[var(--text-primary)] whitespace-nowrap"
          >
            Contact Sales
          </Link>
        </div>

      </div>
    </section>
  );
}

// ============================================================================
// TESTIMONIALS
// ============================================================================

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Spice Garden Restaurant",
    content: "Our Google Reviews jumped from 3.2 to 4.7 stars in just 3 months. The AI review suggestions are brilliant — customers love how easy it is!",
    rating: 5,
    avatar: "PS",
  },
  {
    name: "Rahul Mehta",
    role: "Urban Brew Café",
    content: "The digital menu with QR codes saved us ₹50,000 on printing costs. Plus, the table ordering feature doubled our takeaway sales.",
    rating: 5,
    avatar: "RM",
  },
  {
    name: "Ananya Reddy",
    role: "Glow Beauty Salon",
    content: "The analytics dashboard gives us incredible insights. We found out which services customers love most and optimized our offerings.",
    rating: 5,
    avatar: "AR",
  },
];

function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32 bg-[var(--bg-raised)] border-t border-[var(--border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[var(--color-star)] uppercase tracking-wider">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mt-2" style={{ fontFamily: "var(--font-display)" }}>
            Loved by forward-thinking brands.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((test) => (
            <div key={test.name} className="border border-[var(--border)] rounded-2xl bg-[var(--bg)] p-6 space-y-4 shadow-sm">
              <div className="flex gap-0.5">
                {Array.from({ length: test.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[var(--color-star)] text-[var(--color-star)]" />
                ))}
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed italic">
                "{test.content}"
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="w-8 h-8 rounded-full bg-[var(--color-primary-500)] text-white flex items-center justify-center text-xs font-bold">
                  {test.avatar}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[var(--text-primary)]">{test.name}</h4>
                  <span className="text-[10px] text-[var(--text-muted)] font-medium">{test.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

// ============================================================================
// CTA SECTION
// ============================================================================

function CTASection() {
  return (
    <section className="relative py-20 bg-[var(--bg)]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="border border-[var(--border)] rounded-3xl bg-[var(--bg-raised)] p-8 sm:p-12 text-center space-y-6 shadow-md relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-[var(--color-primary-500)]/5 blur-3xl rounded-full pointer-events-none" />
          
          <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
            Ready to upgrade your customer experience?
          </h2>
          <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
            Join thousands of businesses already scaling their brand presence and review scores with Rateme. Set up is complete under 2 minutes.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Link
              href="/register"
              className="w-full sm:w-auto px-6 py-3 text-xs font-bold text-white bg-[var(--color-primary-500)] hover:bg-[var(--color-primary-600)] rounded-xl transition-all duration-200 shadow-sm"
            >
              Start Free 14-Day Trial
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-6 py-3 text-xs font-bold border border-[var(--border)] hover:bg-[var(--bg-overlay)] bg-[var(--bg)] rounded-xl transition-all duration-200"
            >
              Talk to Sales
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// FOOTER
// ============================================================================

function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-12 text-xs text-[var(--text-muted)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-[var(--border)] pb-8">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5">
            <img src="/logo.png" alt="Rateme" className="w-8 h-8 object-contain rounded-md" />
            <span className="font-bold text-[var(--text-primary)]">Rateme</span>
          </Link>
          {/* Links */}
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            <a href="#features" className="hover:text-[var(--text-primary)] transition-colors">Features</a>
            <a href="#pricing" className="hover:text-[var(--text-primary)] transition-colors">Pricing</a>
            <a href="/login" className="hover:text-[var(--text-primary)] transition-colors">Login</a>
            <a href="/register" className="hover:text-[var(--text-primary)] transition-colors">Register</a>
          </div>
        </div>
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Rateme. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
            <span>for businesses globally 🌍</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[var(--bg)]">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <AnalyticsShowcase />
      <PricingSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  );
}
