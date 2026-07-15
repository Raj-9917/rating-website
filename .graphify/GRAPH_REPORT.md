# Graph Report - .  (2026-07-15)

## Corpus Check
- 76 files · ~89,366 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 353 nodes · 729 edges · 19 communities detected
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output
- Edge kinds: contains: 270 · MODIFIES: 168 · imports: 153 · imports_from: 70 · ON_BRANCH: 28 · PARENT_OF: 26 · calls: 12 · references: 2


## Input Scope
- Requested: auto
- Resolved: committed (source: default-auto)
- Included files: 76 · Candidates: 121
- Excluded: 1 untracked · 98868 ignored · 0 sensitive · 0 missing committed
- Recommendation: Use --scope all or graphify.yaml inputs.corpus for a knowledge-base folder.

## Graph Freshness
- Built from Git commit: `0840a1d`
- Compare this hash to `git rev-parse HEAD` before trusting freshness-sensitive graph output.
## God Nodes (most connected - your core abstractions)
1. `cn()` - 16 edges
2. `useDashboard()` - 11 edges
3. `SkeletonPage()` - 10 edges
4. `SkeletonPageHeader()` - 10 edges
5. `formatCurrency()` - 10 edges
6. `getOverviewData()` - 6 edges
7. `SkeletonStatsGrid()` - 6 edges
8. `createClient()` - 6 edges
9. `syncGoogleReviews()` - 5 edges
10. `SkeletonChart()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Root Claude MD Rules` --references--> `Next.js Agent Rules`  [EXTRACTED]
  CLAUDE.md → rateme/AGENTS.md
- `Rateme Claude MD Link` --references--> `Next.js Agent Rules`  [EXTRACTED]
  rateme/CLAUDE.md → rateme/AGENTS.md

## Communities

### Community 0 - "Business Dashboard & Public Pages"
Cohesion: 0.06
Nodes (39): deleteQRCode(), deleteQRCodes(), flagReview(), generateAiReviewReply(), getFeedback(), getMenuData(), getOrders(), getQRCodes() (+31 more)

### Community 1 - "Supabase Auth & Navigation Layout"
Cohesion: 0.06
Nodes (23): hashPassword(), loginLocalUser(), registerLocalUser(), signOutUser(), syncUserToDatabase(), verifyPassword(), inter, jetbrainsMono (+15 more)

### Community 2 - "Orders, Feedback & Live Analytics"
Cohesion: 0.05
Nodes (14): getOrderStatus(), fadeInUp, plans, revealAnimation, staggerContainer, testimonials, formatCurrency(), generateShortCode() (+6 more)

### Community 3 - "Prisma Database Schema Initialization"
Cohesion: 0.11
Nodes (22): main, 0840a1d chore: add robots.txt and update graphify ontology, 12efefd Update root .gitignore with simplified ignore rules, 271e20a fix: order tracking page, CONFIRMED status, and bug fixes, 2b98c14 Make stats trend metrics conditional on having actual positive values instead of hardcoding positive trends for empty profiles, 2dc2851 Optimize Analytics and Feedback pages: integrate with useDashboard cached context variables and background pre-fetching, 35e69b2 feat: migrate from prisma to drizzle, update configuration, and refresh graphify ontology, 62852af Fix Server Actions 500 error on Vercel by bypassing proxy for action requests and change dashboard fallback to User (+14 more)

### Community 4 - "Landing Page & Common Utils"
Cohesion: 0.10
Nodes (23): checkAndSyncGoogleReviewsBackground(), createQRCode(), createUniqueShortCode(), defaultQRLabel(), generatePublicReviewSuggestions(), getCachedPublicMenuData, getCachedPublicReviewPageData, getDatabaseReviewTemplates() (+15 more)

### Community 5 - "AI Review Reply & Insights"
Cohesion: 0.08
Nodes (11): placeOrder(), submitFeedback(), submitPublicReview(), CartItem, categories, feedbackTypes, MenuCategory, MenuItem (+3 more)

### Community 6 - "Interactive Menu Management"
Cohesion: 0.08
Nodes (24): analytics_events, AnalyticsEventType, branches, businesses, BusinessType, categories, customer_visits, feedback (+16 more)

### Community 7 - "Prisma Database Seed Script"
Cohesion: 0.11
Nodes (17): adjustCustomerPoints(), createBranch(), getBranches(), getBusinessSettings(), getLoyaltyData(), getStaffData(), updateBusinessBillingPlan(), updateBusinessIntegrations() (+9 more)

### Community 8 - "QR Code Generation & Management"
Cohesion: 0.14
Nodes (13): branches, businesses, categories, menu_items, menus, notifications, order_items, orders (+5 more)

### Community 9 - "App Root Layout & Fonts"
Cohesion: 0.14
Nodes (13): branches, businesses, categories, menu_items, menus, notifications, order_items, orders (+5 more)

### Community 10 - "Proxy Config & Supabase Session Middleware"
Cohesion: 0.32
Nodes (12): main, 12efefd Update root .gitignore with simplified ignore rules, 271e20a fix: order tracking page, CONFIRMED status, and bug fixes, 2b98c14 Make stats trend metrics conditional on having actual positive values instead of hardcoding positive trends for empty profiles, 2dc2851 Optimize Analytics and Feedback pages: integrate with useDashboard cached context variables and background pre-fetching, 62852af Fix Server Actions 500 error on Vercel by bypassing proxy for action requests and change dashboard fallback to User, 9b177e6 Optimize loading speed, pre-fetch dashboard tabs, fix reviews display for new users, c8b192b Fix account creation owner display issue: activate middleware and remove default profile fallbacks (+4 more)

### Community 11 - "Prisma DB Client & Test Route"
Cohesion: 0.18
Nodes (8): createCategory(), deleteCategory(), deleteMenuItem(), upsertMenuItem(), Category, fadeInUp, MenuItem, stagger

### Community 12 - "Auth Page Layout & Metadata"
Cohesion: 0.25
Nodes (7): analytics_events, customer_visits, feedback, loyalty_points, loyalty_rewards, review_templates, staff_assignments

### Community 13 - "AI Coding Assistant Rules"
Cohesion: 0.40
Nodes (2): users, globalForDb

### Community 14 - "Community 14"
Cohesion: 0.67
Nodes (3): Next.js Agent Rules, Rateme Claude MD Link, Root Claude MD Rules

### Community 15 - "Community 15"
Cohesion: 1.00
Nodes (1): App Logo

### Community 16 - "Community 16"
Cohesion: 1.00
Nodes (1): Next.js Logo

### Community 17 - "Community 17"
Cohesion: 1.00
Nodes (1): Project README

### Community 18 - "Community 18"
Cohesion: 1.00
Nodes (1): Vercel Logo

## Knowledge Gaps
- **118 isolated node(s):** `branches`, `businesses`, `categories`, `menu_items`, `menus` (+113 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `AI Coding Assistant Rules`** (2 nodes): `users`, `globalForDb`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 15`** (1 nodes): `App Logo`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 16`** (1 nodes): `Next.js Logo`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 17`** (1 nodes): `Project README`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 18`** (1 nodes): `Vercel Logo`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `Supabase Auth & Navigation Layout` to `Business Dashboard & Public Pages`, `Orders, Feedback & Live Analytics`, `Prisma DB Client & Test Route`, `Prisma Database Schema Initialization`, `Prisma Database Seed Script`, `AI Review Reply & Insights`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Why does `formatCurrency()` connect `Orders, Feedback & Live Analytics` to `Business Dashboard & Public Pages`, `Prisma DB Client & Test Route`, `Prisma Database Schema Initialization`, `Prisma Database Seed Script`, `AI Review Reply & Insights`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Why does `useDashboard()` connect `Business Dashboard & Public Pages` to `Supabase Auth & Navigation Layout`, `Prisma DB Client & Test Route`, `Prisma Database Schema Initialization`, `Prisma Database Seed Script`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._
- **What connects `branches`, `businesses`, `categories` to the rest of the system?**
  _118 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Business Dashboard & Public Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.062310949788263764 - nodes in this community are weakly interconnected._
- **Should `Supabase Auth & Navigation Layout` be split into smaller, more focused modules?**
  _Cohesion score 0.06363636363636363 - nodes in this community are weakly interconnected._
- **Should `Orders, Feedback & Live Analytics` be split into smaller, more focused modules?**
  _Cohesion score 0.05226480836236934 - nodes in this community are weakly interconnected._