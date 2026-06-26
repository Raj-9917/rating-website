# Graph Report - .  (2026-06-25)

## Corpus Check
- Corpus is ~45,199 words - fits in a single context window. You may not need a graph.

## Summary
- 236 nodes · 367 edges · 21 communities detected
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output
- Edge kinds: contains: 188 · imports: 84 · imports_from: 52 · references: 34 · calls: 9


## Input Scope
- Requested: auto
- Resolved: all (source: default-auto)
- Included files: 54 · Candidates: recursive
- Excluded: 0 untracked · 0 ignored · 0 sensitive · 0 missing committed
## God Nodes (most connected - your core abstractions)
1. `cn()` - 15 edges
2. `users` - 11 edges
3. `branches` - 11 edges
4. `useDashboard()` - 11 edges
5. `formatCurrency()` - 8 edges
6. `businesses` - 7 edges
7. `getOverviewData()` - 6 edges
8. `createClient()` - 6 edges
9. `qr_codes` - 5 edges
10. `orders` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Root Claude MD Rules` --references--> `Next.js Agent Rules`  [EXTRACTED]
  CLAUDE.md → rateme/AGENTS.md
- `Rateme Claude MD Link` --references--> `Next.js Agent Rules`  [EXTRACTED]
  rateme/CLAUDE.md → rateme/AGENTS.md

## Communities

### Community 0 - "Business Dashboard & Public Pages"
Cohesion: 0.07
Nodes (26): getFeedback(), getOrders(), getOverviewData(), getRevenueTrends(), getReviews(), getScanTrends(), updateFeedbackStatus(), updateOrderStatus() (+18 more)

### Community 1 - "Supabase Auth & Navigation Layout"
Cohesion: 0.09
Nodes (27): adjustCustomerPoints(), createBranch(), flagReview(), generateAiReviewReply(), generatePublicReviewSuggestions(), getBranches(), getBusinessSettings(), getCachedPublicMenuData (+19 more)

### Community 2 - "Orders, Feedback & Live Analytics"
Cohesion: 0.11
Nodes (13): hashPassword(), loginLocalUser(), registerLocalUser(), signOutUser(), syncUserToDatabase(), verifyPassword(), SidebarItem, sidebarItems (+5 more)

### Community 3 - "Prisma Database Schema Initialization"
Cohesion: 0.19
Nodes (24): analytics_events, audit_logs, branches, businesses, categories, coupons, customer_visits, feedbacks (+16 more)

### Community 4 - "Landing Page & Common Utils"
Cohesion: 0.09
Nodes (6): fadeInUp, plans, staggerContainer, testimonials, PLAN_LIMITS, PRICING

### Community 5 - "AI Review Reply & Insights"
Cohesion: 0.13
Nodes (10): placeOrder(), submitFeedback(), submitPublicReview(), CartItem, categories, feedbackTypes, MenuCategory, MenuItem (+2 more)

### Community 6 - "Interactive Menu Management"
Cohesion: 0.20
Nodes (7): deleteMenuItem(), getMenuData(), upsertMenuItem(), Category, fadeInUp, MenuItem, stagger

### Community 7 - "Prisma Database Seed Script"
Cohesion: 0.25
Nodes (8): adapter, crypto, hashPassword(), main(), { Pool }, prisma, { PrismaClient }, { PrismaPg }

### Community 8 - "QR Code Generation & Management"
Cohesion: 0.29
Nodes (5): createQRCode(), getQRCodes(), fadeInUp, QRCodeData, typeConfig

### Community 9 - "App Root Layout & Fonts"
Cohesion: 0.29
Nodes (5): inter, jetbrainsMono, metadata, outfit, viewport

### Community 10 - "Proxy Config & Supabase Session Middleware"
Cohesion: 0.50
Nodes (2): config, updateSession()

### Community 11 - "Prisma DB Client & Test Route"
Cohesion: 0.50
Nodes (1): globalForPrisma

### Community 12 - "Auth Page Layout & Metadata"
Cohesion: 0.67
Nodes (1): metadata

### Community 13 - "AI Coding Assistant Rules"
Cohesion: 0.67
Nodes (3): Next.js Agent Rules, Rateme Claude MD Link, Root Claude MD Rules

### Community 19 - "ESLint Configuration"
Cohesion: 1.00
Nodes (1): eslintConfig

### Community 20 - "Next.js Configuration"
Cohesion: 1.00
Nodes (1): nextConfig

### Community 21 - "PostCSS Configuration"
Cohesion: 1.00
Nodes (1): config

### Community 23 - "Application Logo Asset"
Cohesion: 1.00
Nodes (1): App Logo

### Community 24 - "Next.js Brand Asset"
Cohesion: 1.00
Nodes (1): Next.js Logo

### Community 26 - "Project README Documentation"
Cohesion: 1.00
Nodes (1): Project README

### Community 27 - "Vercel Brand Asset"
Cohesion: 1.00
Nodes (1): Vercel Logo

## Knowledge Gaps
- **72 isolated node(s):** `eslintConfig`, `nextConfig`, `config`, `review_templates`, `coupons` (+67 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `Proxy Config & Supabase Session Middleware`** (2 nodes): `config`, `updateSession()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Prisma DB Client & Test Route`** (1 nodes): `globalForPrisma`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Auth Page Layout & Metadata`** (1 nodes): `metadata`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `ESLint Configuration`** (1 nodes): `eslintConfig`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Next.js Configuration`** (1 nodes): `nextConfig`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `PostCSS Configuration`** (1 nodes): `config`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Application Logo Asset`** (1 nodes): `App Logo`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Next.js Brand Asset`** (1 nodes): `Next.js Logo`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Project README Documentation`** (1 nodes): `Project README`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Vercel Brand Asset`** (1 nodes): `Vercel Logo`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `Orders, Feedback & Live Analytics` to `Business Dashboard & Public Pages`, `Landing Page & Common Utils`, `Interactive Menu Management`, `QR Code Generation & Management`, `Supabase Auth & Navigation Layout`, `AI Review Reply & Insights`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Why does `formatCurrency()` connect `Business Dashboard & Public Pages` to `Landing Page & Common Utils`, `Interactive Menu Management`, `Supabase Auth & Navigation Layout`, `AI Review Reply & Insights`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Why does `useDashboard()` connect `Business Dashboard & Public Pages` to `Orders, Feedback & Live Analytics`, `Interactive Menu Management`, `QR Code Generation & Management`, `Supabase Auth & Navigation Layout`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **What connects `eslintConfig`, `nextConfig`, `config` to the rest of the system?**
  _72 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Business Dashboard & Public Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.06970128022759602 - nodes in this community are weakly interconnected._
- **Should `Supabase Auth & Navigation Layout` be split into smaller, more focused modules?**
  _Cohesion score 0.0873440285204991 - nodes in this community are weakly interconnected._
- **Should `Orders, Feedback & Live Analytics` be split into smaller, more focused modules?**
  _Cohesion score 0.10804597701149425 - nodes in this community are weakly interconnected._