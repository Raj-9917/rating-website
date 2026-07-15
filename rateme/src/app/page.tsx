"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

// Standardized premium SVG Icons with a unified 1.5px stroke width
function IconCheck({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function IconArrowRight({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function IconQR({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="7" y="7" width="1" height="1" fill="currentColor" />
      <rect x="16" y="7" width="1" height="1" fill="currentColor" />
      <rect x="7" y="16" width="1" height="1" fill="currentColor" />
      <line x1="10" y1="10" x2="14" y2="10" />
      <line x1="10" y1="14" x2="10" y2="14" />
    </svg>
  );
}

function IconX({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function IconMenu({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="18" x2="16" y2="18" />
    </svg>
  );
}

function IconSparkles({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.34 6.34l2.83 2.83M14.83 14.83l2.83 2.83M6.34 17.66l2.83-2.83M14.83 9.17l2.83-2.83" />
    </svg>
  );
}

// Snappy Framer Motion variants mimicking standard IntersectionObserver reveals
const revealAnimation = {
  hidden: { opacity: 0, y: 12 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.6, 
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
    } 
  },
};

// ============================================================================
// NAVBAR
// ============================================================================
function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -6, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-[#EAEAEA] bg-[#FBFBFA]/85 backdrop-blur-md"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-sm font-bold tracking-tight text-[#111111]" style={{ fontFamily: "var(--font-display)" }}>
              rateme.
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-[11px] font-semibold text-[#787774] hover:text-[#111111] transition-colors">Features</a>
            <a href="#open-access" className="text-[11px] font-semibold text-[#787774] hover:text-[#111111] transition-colors">Access Model</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/login" className="text-[11px] font-semibold text-[#787774] hover:text-[#111111] transition-colors">
              Log In
            </Link>
            <Link href="/register" className="px-3 py-1.5 text-[11px] font-semibold text-white rounded-[6px] bg-[#111111] hover:bg-[#333333] transition-colors">
              Create Workspace
            </Link>
          </div>

          <button
            className="md:hidden p-1 rounded-md text-[#787774] hover:bg-[#F7F6F3] transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <IconX className="w-4 h-4" /> : <IconMenu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden border-t border-[#EAEAEA] bg-[#FBFBFA] px-6 py-4 space-y-3"
        >
          <a href="#features" onClick={() => setMobileOpen(false)} className="block py-1 text-xs font-semibold text-[#787774]">Features</a>
          <a href="#open-access" onClick={() => setMobileOpen(false)} className="block py-1 text-xs font-semibold text-[#787774]">Access Model</a>
          <div className="pt-3 border-t border-[#EAEAEA] flex flex-col gap-2">
            <Link href="/login" className="block text-center py-2 text-xs font-semibold rounded-[6px] border border-[#EAEAEA] text-[#787774]">
              Log In
            </Link>
            <Link href="/register" className="block text-center py-2 text-xs font-semibold text-white rounded-[6px] bg-[#111111]">
              Create Workspace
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
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-28 pb-16 overflow-hidden bg-[#FBFBFA]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#F7F6F3]/40 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center flex flex-col items-center">
        {/* Badge in desaturated pale blue */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E1F3FE] text-[9px] font-bold uppercase tracking-wider text-[#1F6C9F]">
            <IconSparkles className="w-3 h-3" />
            Workspace Core Unlocked
          </span>
        </motion.div>

        {/* Editorial Serif Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#111111] leading-[1.1] max-w-4xl font-serif"
          style={{ letterSpacing: "-0.03em" }}
        >
          Review collection made clear.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="mt-6 max-w-2xl text-xs sm:text-sm text-[#787774] leading-relaxed font-sans"
        >
          Boost local verification metrics, configure digital menu items, monitor feedback parameters, and assemble customer loyalty programs in a unified bone-white terminal. Unrestricted and open-source.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="mt-8 flex flex-col sm:flex-row gap-3 items-center justify-center w-full sm:w-auto"
        >
          <Link
            href="/register"
            className="w-full sm:w-auto px-5 py-2.5 text-[11px] font-semibold text-white bg-[#111111] hover:bg-[#333333] rounded-[6px] transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
          >
            Create Free Workspace
            <IconArrowRight className="w-3.5 h-3.5" />
          </Link>
          <a
            href="#features"
            className="w-full sm:w-auto px-5 py-2.5 text-[11px] font-semibold border border-[#EAEAEA] hover:bg-[#F7F6F3] bg-white rounded-[6px] text-[#111111] transition-all flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
          >
            Explore Functions
          </a>
        </motion.div>

        {/* Checkmarks under Hero */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="mt-8 flex flex-wrap gap-x-6 gap-y-2 justify-center text-[10px] text-[#787774] font-medium font-mono"
        >
          <span className="flex items-center gap-1"><IconCheck className="w-3 h-3 text-[#346538]" /> No credit cards required</span>
          <span className="flex items-center gap-1"><IconCheck className="w-3 h-3 text-[#346538]" /> Compliant with verify systems</span>
          <span className="flex items-center gap-1"><IconCheck className="w-3 h-3 text-[#346538]" /> Open-source deployment</span>
        </motion.div>

        {/* Abstract Schematic Wireframe (Replaces mock data dashboard) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="mt-16 w-full max-w-4xl rounded-lg border border-[#EAEAEA] bg-white overflow-hidden text-left"
        >
          <div className="h-10 border-b border-[#EAEAEA] bg-[#FBFBFA] px-4 flex items-center justify-between">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EAEAEA]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#EAEAEA]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#EAEAEA]" />
            </div>
            <div className="text-[9px] font-mono text-[#787774] bg-white border border-[#EAEAEA] px-4 py-0.5 rounded-[4px]">
              rateme.ai/dashboard
            </div>
            <div className="w-10" />
          </div>
          
          {/* Wireframe Layout representation */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6 bg-[#FBFBFA] font-mono text-[9px] text-[#787774]">
            {/* Sidebar outline */}
            <div className="border border-[#EAEAEA] rounded bg-white p-4 space-y-3">
              <div className="h-2.5 w-16 bg-[#111111]/5 rounded" />
              <div className="space-y-1.5 pt-2">
                <div className="h-2 w-full bg-[#111111]/5 rounded" />
                <div className="h-2 w-5/6 bg-[#111111]/5 rounded" />
                <div className="h-2 w-4/5 bg-[#111111]/5 rounded" />
                <div className="h-2 w-full bg-[#111111]/5 rounded" />
              </div>
            </div>
            {/* Content main panels */}
            <div className="md:col-span-3 space-y-6">
              <div className="border border-[#EAEAEA] rounded bg-white p-5 space-y-4">
                <div className="flex justify-between items-center border-b border-[#EAEAEA]/60 pb-3">
                  <span className="font-bold text-[#111111]">Dashboard Layout</span>
                  <span className="px-2 py-0.5 rounded border border-[#EAEAEA] bg-[#FBFBFA]">Active</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="border border-[#EAEAEA] p-3 rounded space-y-2">
                    <span className="text-[8px] text-[#787774] uppercase block">Branches</span>
                    <div className="h-4 w-12 bg-[#111111]/5 rounded" />
                  </div>
                  <div className="border border-[#EAEAEA] p-3 rounded space-y-2">
                    <span className="text-[8px] text-[#787774] uppercase block">QR Codes</span>
                    <div className="h-4 w-12 bg-[#111111]/5 rounded" />
                  </div>
                  <div className="border border-[#EAEAEA] p-3 rounded space-y-2">
                    <span className="text-[8px] text-[#787774] uppercase block">Integrations</span>
                    <div className="h-4 w-12 bg-[#111111]/5 rounded" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================================
// FEATURES SECTION (BENTO GRID ARCHITECTURE)
// ============================================================================
function FeaturesSection() {
  const listFeatures = [
    {
      badge: "Dynamic QR Engine",
      badgeColor: "bg-[#E1F3FE] text-[#1F6C9F]",
      title: "Print once. Point anywhere.",
      description: "Produce structural, high-contrast QR parameters. Route customers dynamically to custom digital menus, direct review screens, or feedback pathways without reprinting layouts.",
      highlight: "Unlimited scans, zero cost limits",
      preview: (
        <div className="relative w-full h-full min-h-[180px] border border-[#EAEAEA] rounded-lg bg-[#FBFBFA] flex flex-col items-center justify-center p-6 text-center">
          <div className="p-4 border border-[#EAEAEA] rounded-lg bg-white shadow-sm">
            <IconQR className="w-16 h-16 text-[#111111]" />
          </div>
          <div className="mt-3">
            <span className="text-[9px] text-[#787774] font-mono block">Dynamic Endpoint Routing</span>
          </div>
        </div>
      )
    },
    {
      badge: "AI Review Engine",
      badgeColor: "bg-[#FBF3DB] text-[#956400]",
      title: "Formulate verified drafts",
      description: "Support clients with custom semantic assists. Resolve writing hesitation instantly by offering clean, coherent feedback structures compliant with verification terms.",
      highlight: "Pure guidelines alignment",
      preview: (
        <div className="relative w-full h-full min-h-[180px] border border-[#EAEAEA] rounded-lg bg-[#FBFBFA] p-5 flex flex-col justify-center text-center font-mono text-[9px] text-[#787774]">
          <div className="border border-[#EAEAEA] p-3 rounded bg-white space-y-2">
            <div className="h-2 w-full bg-[#111111]/5 rounded" />
            <div className="h-2 w-5/6 bg-[#111111]/5 rounded" />
            <div className="h-2 w-2/3 bg-[#111111]/5 rounded" />
          </div>
          <span className="mt-3 text-[8px] text-[#787774]">Structured Draft Engine Flow</span>
        </div>
      )
    },
    {
      badge: "Mobile Menus",
      badgeColor: "bg-[#EDF3EC] text-[#346538]",
      title: "Mobile first menus",
      description: "Set up beautiful digital layouts with clean category separations. Let guests scan, read descriptions, filter allergens, and complete order requests straight to WhatsApp logs.",
      highlight: "Instant updates, zero printing costs",
      preview: (
        <div className="relative w-full h-full min-h-[180px] border border-[#EAEAEA] rounded-lg bg-[#FBFBFA] flex items-center justify-center p-4">
          <div className="w-40 border-2 border-[#EAEAEA] rounded-[16px] overflow-hidden bg-white shadow-sm aspect-[9/16] font-mono text-[8px]">
            <div className="h-3 bg-[#FBFBFA] border-b border-[#EAEAEA]" />
            <div className="p-3 space-y-2 text-left">
              <div className="h-2.5 w-16 bg-[#111111]/5 rounded" />
              <div className="h-10 w-full rounded bg-[#FBFBFA] border border-[#EAEAEA] flex items-center justify-center text-[#787774]">
                Layout Outline
              </div>
              <div className="h-2.5 w-8 bg-[#111111]/5 rounded" />
            </div>
          </div>
        </div>
      )
    },
    {
      badge: "Pure Insights",
      badgeColor: "bg-[#FDEBEC] text-[#9F2F2D]",
      title: "Data logs, not clutter",
      description: "Observe branch ratings, dynamic scan ratios, and conversion trends. Read neat layout charts and download SVG data configurations cleanly without tracking cookies.",
      highlight: "Complete customer privacy preserved",
      preview: (
        <div className="relative w-full h-full min-h-[180px] border border-[#EAEAEA] rounded-lg bg-[#FBFBFA] p-5 flex flex-col justify-center font-mono text-[8px] text-[#787774] space-y-3">
          <div className="border border-[#EAEAEA] p-3 rounded bg-white space-y-2">
            <div className="flex justify-between border-b border-[#EAEAEA] pb-1">
              <span>Section</span>
              <span>Metric</span>
            </div>
            <div className="h-2 w-full bg-[#111111]/5 rounded" />
            <div className="h-2 w-5/6 bg-[#111111]/5 rounded" />
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="features" className="relative py-28 bg-white border-t border-[#EAEAEA]">
      <div className="mx-auto max-w-5xl px-6 space-y-24">
        
        {/* Features Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[10px] font-bold text-[#787774] uppercase tracking-wider font-mono">Functional Summary</span>
          <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#111111] font-serif" style={{ letterSpacing: "-0.03em" }}>
            Engineered with direct parameters.
          </h2>
          <p className="text-xs sm:text-sm text-[#787774] max-w-lg mx-auto leading-relaxed">
            Configure operations cleanly without third-party scripts. Speed, structure, and readability are our core standards.
          </p>
        </div>

        {/* Bento Box Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {listFeatures.map((feat) => (
            <motion.div
              key={feat.title}
              variants={revealAnimation}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="border border-[#EAEAEA] rounded-lg p-6 flex flex-col justify-between bg-[#F9F9F8] min-h-[380px]"
            >
              <div className="space-y-4">
                <span className={cn("inline-block text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full font-mono", feat.badgeColor)}>
                  {feat.badge}
                </span>
                <h3 className="text-xl font-normal text-[#111111] font-serif" style={{ letterSpacing: "-0.02em" }}>
                  {feat.title}
                </h3>
                <p className="text-xs text-[#787774] leading-relaxed">
                  {feat.description}
                </p>
              </div>

              <div className="my-6 flex-grow flex items-center justify-center">
                {feat.preview}
              </div>

              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#111111] font-mono">
                <IconCheck className="w-3.5 h-3.5 text-[#346538]" />
                <span>{feat.highlight}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

// ============================================================================
// ACCESS MODEL SECTION (REPLACED PRICING WITH FREE OPEN SOURCE STATEMENT)
// ============================================================================
function AccessModelSection() {
  const unlockedFeatures = [
    {
      title: "Unlimited Locations",
      desc: "Register your central brand and scale to infinite branch targets without billing constraints."
    },
    {
      title: "Dynamic QR Targets",
      desc: "Configure physical points once, then switch destinations between digital layouts dynamically."
    },
    {
      title: "Shared Staff Access",
      desc: "Invite managers and floor personnel to moderate local review feeds without seat limits."
    },
    {
      title: "Compliant Draft Assist",
      desc: "Deploy semantic generation interfaces directly on client devices during feedback moments."
    }
  ];

  return (
    <section id="open-access" className="relative py-28 bg-[#FBFBFA] border-t border-[#EAEAEA]">
      <div className="mx-auto max-w-5xl px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-[10px] font-bold text-[#787774] uppercase tracking-wider font-mono">Zero Subscription Policy</span>
          <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#111111] font-serif" style={{ letterSpacing: "-0.03em" }}>
            Unrestricted access. Unlocked limits.
          </h2>
          <p className="text-xs sm:text-sm text-[#787774] max-w-lg mx-auto leading-relaxed">
            We reject complex tier structures and billing limits. Rateme operates on a direct, completely unlocked model for all features.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {unlockedFeatures.map((feat) => (
            <div key={feat.title} className="p-6 rounded-lg border border-[#EAEAEA] bg-white space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#EDF3EC] flex items-center justify-center shrink-0">
                  <IconCheck className="w-3.5 h-3.5 text-[#346538]" />
                </div>
                <h3 className="text-xs font-bold text-[#111111] font-mono">{feat.title}</h3>
              </div>
              <p className="text-xs text-[#787774] leading-relaxed pl-7">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 text-center border border-[#EAEAEA] rounded-lg p-6 bg-white max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left space-y-1">
            <h4 className="text-xs font-bold text-[#111111]">Want to review the database structures?</h4>
            <p className="text-[10px] text-[#787774]">Access schemas and locally deploy private instances using Docker containers.</p>
          </div>
          <Link
            href="/register"
            className="px-4 py-2 border border-[#EAEAEA] hover:bg-[#F7F6F3] bg-white rounded-[6px] text-xs font-bold text-[#111111] whitespace-nowrap cursor-pointer"
          >
            Launch Workspace
          </Link>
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
    <section className="relative py-24 bg-white border-t border-[#EAEAEA]">
      <div className="mx-auto max-w-5xl px-6">
        <div className="border border-[#EAEAEA] rounded-lg bg-[#FBFBFA] p-8 sm:p-12 text-center space-y-6 shadow-sm relative overflow-hidden">
          <h2 className="text-3xl font-normal tracking-tight text-[#111111] font-serif" style={{ letterSpacing: "-0.03em" }}>
            Deploy your local workspace.
          </h2>
          <p className="text-xs sm:text-sm text-[#787774] max-w-md mx-auto leading-relaxed">
            Join other operations scaling verification metrics and menu structures. Setup completes under three minutes.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Link
              href="/register"
              className="w-full sm:w-auto px-5 py-2.5 text-[11px] font-semibold text-white bg-[#111111] hover:bg-[#333333] rounded-[6px] transition-all shadow-sm cursor-pointer"
            >
              Get Started Free
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto px-5 py-2.5 text-[11px] font-semibold border border-[#EAEAEA] hover:bg-[#F7F6F3] bg-white rounded-[6px] text-[#111111] transition-all cursor-pointer"
            >
              Access Dashboard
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
    <footer className="border-t border-[#EAEAEA] bg-[#FBFBFA] pt-16 pb-12 text-[11px] text-[#787774] font-mono">
      <div className="mx-auto max-w-5xl px-6">
        {/* Main Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-[#EAEAEA]">
          {/* Column 1: Brand Info */}
          <div className="col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <span className="text-sm font-bold tracking-tight text-[#111111] font-sans">
                rateme.
              </span>
            </Link>
            <p className="text-xs text-[#787774] max-w-[240px] leading-relaxed font-sans">
              Review collection made clear. Open-source local verification systems.
            </p>
            <div className="flex items-center gap-1.5 pt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#346538] animate-pulse" />
              <span className="text-[10px] text-[#787774] font-semibold">All systems operational</span>
            </div>
          </div>

          {/* Column 2: Product */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold text-[#111111] uppercase tracking-wider">Product</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="hover:text-[#111111] transition-colors">QR Engine</a></li>
              <li><a href="#features" className="hover:text-[#111111] transition-colors">Menu Builder</a></li>
              <li><a href="#features" className="hover:text-[#111111] transition-colors">AI Assist</a></li>
              <li><a href="#features" className="hover:text-[#111111] transition-colors">Insights</a></li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold text-[#111111] uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[#111111] transition-colors">Setup Guide</a></li>
              <li><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-[#111111] transition-colors">GitHub</a></li>
              <li><a href="#" className="hover:text-[#111111] transition-colors">Status Page</a></li>
              <li><a href="#" className="hover:text-[#111111] transition-colors">API Schemas</a></li>
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold text-[#111111] uppercase tracking-wider">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[#111111] transition-colors">MIT License</a></li>
              <li><a href="#" className="hover:text-[#111111] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#111111] transition-colors">Terms of Use</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px]">
          <p>© {new Date().getFullYear()} Rateme. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <span>Constructed with precision.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FBFBFA]">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <AccessModelSection />
      <CTASection />
      <Footer />
    </main>
  );
}
