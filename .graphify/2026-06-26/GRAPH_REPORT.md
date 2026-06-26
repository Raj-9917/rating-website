# Graph Report - .  (2026-06-26)

## Corpus Check
- 72 files · ~92,070 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 257 nodes · 469 edges · 17 communities detected
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output
- Edge kinds: contains: 195 · imports: 88 · MODIFIES: 66 · imports_from: 54 · references: 34 · ON_BRANCH: 12 · PARENT_OF: 11 · calls: 9


## Input Scope
- Requested: auto
- Resolved: committed (source: default-auto)
- Included files: 72 · Candidates: 156
- Excluded: 1 untracked · 135566 ignored · 0 sensitive · 0 missing committed
- Recommendation: Use --scope all or graphify.yaml inputs.corpus for a knowledge-base folder.

## Graph Freshness
- Built from Git commit: `271e20a`
- Compare this hash to `git rev-parse HEAD` before trusting freshness-sensitive graph output.
## God Nodes (most connected - your core abstractions)
1. `cn()` - 15 edges
2. `users` - 11 edges
3. `branches` - 11 edges
4. `useDashboard()` - 11 edges
5. `formatCurrency()` - 9 edges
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
Nodes (34): adjustCustomerPoints(), createBranch(), createCategory(), deleteCategory(), deleteMenuItem(), generatePublicReviewSuggestions(), getBranches(), getBusinessSettings() (+26 more)

### Community 1 - "Supabase Auth & Navigation Layout"
Cohesion: 0.07
Nodes (15): metadata, main, 12efefd Update root .gitignore with simplified ignore rules, 62852af Fix Server Actions 500 error on Vercel by bypassing proxy for action requests and change dashboard fallback to User, c8b192b Fix account creation owner display issue: activate middleware and remove default profile fallbacks, d6da281 Update helper script to support optional manual Vercel deployment, daf791a Initial commit, e1ff75c Add update-git.ps1 helper script (+7 more)

### Community 2 - "Orders, Feedback & Live Analytics"
Cohesion: 0.09
Nodes (21): flagReview(), generateAiReviewReply(), getFeedback(), getReviews(), replyToReview(), updateFeedbackStatus(), fadeInUp, ReviewItem (+13 more)

### Community 3 - "Prisma Database Schema Initialization"
Cohesion: 0.13
Nodes (12): hashPassword(), loginLocalUser(), registerLocalUser(), signOutUser(), syncUserToDatabase(), verifyPassword(), SidebarItem, sidebarItems (+4 more)

### Community 4 - "Landing Page & Common Utils"
Cohesion: 0.19
Nodes (24): analytics_events, audit_logs, branches, businesses, categories, coupons, customer_visits, feedbacks (+16 more)

### Community 5 - "AI Review Reply & Insights"
Cohesion: 0.10
Nodes (10): getOrders(), getOrderStatus(), updateOrderStatus(), 271e20a fix: order tracking page, CONFIRMED status, and bug fixes, formatCurrency(), PLAN_LIMITS, ORDER_STATUSES, OrderData (+2 more)

### Community 6 - "Interactive Menu Management"
Cohesion: 0.13
Nodes (10): placeOrder(), submitFeedback(), submitPublicReview(), CartItem, categories, feedbackTypes, MenuCategory, MenuItem (+2 more)

### Community 7 - "Prisma Database Seed Script"
Cohesion: 0.13
Nodes (5): fadeInUp, plans, staggerContainer, testimonials, PRICING

### Community 8 - "QR Code Generation & Management"
Cohesion: 0.18
Nodes (7): 2b98c14 Make stats trend metrics conditional on having actual positive values instead of hardcoding positive trends for empty profiles, 9b177e6 Optimize loading speed, pre-fetch dashboard tabs, fix reviews display for new users, ca08c67 Implement SWR cache in dashboard tabs to resolve slow/flashing loading issue and make reviews and orders badge counts dynamic, globalForPrisma, fadeInUp, OverviewData, staggerContainer

### Community 9 - "App Root Layout & Fonts"
Cohesion: 0.25
Nodes (8): adapter, crypto, hashPassword(), main(), { Pool }, prisma, { PrismaClient }, { PrismaPg }

### Community 10 - "Proxy Config & Supabase Session Middleware"
Cohesion: 0.29
Nodes (5): createQRCode(), getQRCodes(), fadeInUp, QRCodeData, typeConfig

### Community 11 - "Prisma DB Client & Test Route"
Cohesion: 0.29
Nodes (5): inter, jetbrainsMono, metadata, outfit, viewport

### Community 12 - "Auth Page Layout & Metadata"
Cohesion: 0.67
Nodes (3): Next.js Agent Rules, Rateme Claude MD Link, Root Claude MD Rules

### Community 13 - "AI Coding Assistant Rules"
Cohesion: 1.00
Nodes (1): App Logo

### Community 14 - "Branches Redirect Page"
Cohesion: 1.00
Nodes (1): Next.js Logo

### Community 15 - "Customer Experience Layout"
Cohesion: 1.00
Nodes (1): Project README

### Community 16 - "Dashboard Loading State"
Cohesion: 1.00
Nodes (1): Vercel Logo

## Knowledge Gaps
- **74 isolated node(s):** `eslintConfig`, `nextConfig`, `config`, `review_templates`, `coupons` (+69 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `AI Coding Assistant Rules`** (1 nodes): `App Logo`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Branches Redirect Page`** (1 nodes): `Next.js Logo`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Customer Experience Layout`** (1 nodes): `Project README`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Dashboard Loading State`** (1 nodes): `Vercel Logo`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `Prisma Database Schema Initialization` to `Orders, Feedback & Live Analytics`, `Prisma Database Seed Script`, `AI Review Reply & Insights`, `Business Dashboard & Public Pages`, `QR Code Generation & Management`, `Proxy Config & Supabase Session Middleware`, `Interactive Menu Management`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Why does `formatCurrency()` connect `AI Review Reply & Insights` to `Orders, Feedback & Live Analytics`, `Prisma Database Seed Script`, `Business Dashboard & Public Pages`, `QR Code Generation & Management`, `Interactive Menu Management`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Why does `useDashboard()` connect `Orders, Feedback & Live Analytics` to `Prisma Database Schema Initialization`, `Business Dashboard & Public Pages`, `AI Review Reply & Insights`, `QR Code Generation & Management`, `Proxy Config & Supabase Session Middleware`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **What connects `eslintConfig`, `nextConfig`, `config` to the rest of the system?**
  _74 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Business Dashboard & Public Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.07084785133565621 - nodes in this community are weakly interconnected._
- **Should `Supabase Auth & Navigation Layout` be split into smaller, more focused modules?**
  _Cohesion score 0.06747638326585695 - nodes in this community are weakly interconnected._
- **Should `Orders, Feedback & Live Analytics` be split into smaller, more focused modules?**
  _Cohesion score 0.08735632183908046 - nodes in this community are weakly interconnected._