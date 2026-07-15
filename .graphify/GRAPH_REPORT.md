# Graph Report - .  (2026-07-15)

## Corpus Check
- 69 files · ~96,203 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 258 nodes · 500 edges · 14 communities detected
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output
- Edge kinds: contains: 199 · imports: 129 · MODIFIES: 71 · imports_from: 62 · ON_BRANCH: 13 · calls: 12 · PARENT_OF: 12 · references: 2


## Input Scope
- Requested: auto
- Resolved: committed (source: default-auto)
- Included files: 69 · Candidates: 176
- Excluded: 25 untracked · 98897 ignored · 0 sensitive · 9 missing committed
- Recommendation: Use --scope all or graphify.yaml inputs.corpus for a knowledge-base folder.

## Graph Freshness
- Built from Git commit: `876e6c0`
- Compare this hash to `git rev-parse HEAD` before trusting freshness-sensitive graph output.
## God Nodes (most connected - your core abstractions)
1. `cn()` - 16 edges
2. `useDashboard()` - 11 edges
3. `SkeletonPage()` - 10 edges
4. `SkeletonPageHeader()` - 10 edges
5. `formatCurrency()` - 9 edges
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

### Community 3 - "Prisma Database Schema Initialization"
Cohesion: 0.06
Nodes (12): eslintConfig, config, metadata, metadata, viewport, updateSession(), createClient(), config (+4 more)

### Community 5 - "AI Review Reply & Insights"
Cohesion: 0.14
Nodes (12): AccountType, SidebarItem, sidebarItems, DashboardProvider(), signOutUser(), syncUserToDatabase(), hashPassword(), verifyPassword() (+4 more)

### Community 4 - "Landing Page & Common Utils"
Cohesion: 0.08
Nodes (11): feedbackTypes, MenuItem, MenuCategory, RestaurantInfo, CartItem, revealAnimation, ratingLabels, categories (+3 more)

### Community 2 - "Orders, Feedback & Live Analytics"
Cohesion: 0.06
Nodes (12): ORDER_STATUSES, OrderData, getOrderStatus(), revealAnimation, formatCurrency(), generateShortCode(), PLAN_LIMITS, PRICING (+4 more)

### Community 0 - "Business Dashboard & Public Pages"
Cohesion: 0.08
Nodes (31): DashboardContextType, DashboardContext, useDashboard(), ReviewItem, fadeInUp, stagger, fadeInUp, stagger (+23 more)

### Community 7 - "Prisma Database Seed Script"
Cohesion: 0.18
Nodes (8): MenuItem, Category, fadeInUp, stagger, upsertMenuItem(), deleteMenuItem(), createCategory(), deleteCategory()

### Community 6 - "Interactive Menu Management"
Cohesion: 0.18
Nodes (15): fadeInUp, staggerContainer, 12efefd Update root .gitignore with simplified ignore rules, 271e20a fix: order tracking page, CONFIRMED status, and bug fixes, 2b98c14 Make stats trend metrics conditional on having actual positive values instead of hardcoding positive trends for empty profiles, 2dc2851 Optimize Analytics and Feedback pages: integrate with useDashboard cached context variables and background pre-fetching, 62852af Fix Server Actions 500 error on Vercel by bypassing proxy for action requests and change dashboard fallback to User, 9b177e6 Optimize loading speed, pre-fetch dashboard tabs, fix reviews display for new users (+7 more)

### Community 8 - "QR Code Generation & Management"
Cohesion: 0.20
Nodes (7): QRCodeData, typeConfig, fadeInUp, getQRCodes(), deleteQRCode(), deleteQRCodes(), updateQRCode()

### Community 1 - "Supabase Auth & Navigation Layout"
Cohesion: 0.08
Nodes (34): fadeInUp, BranchData, StaffMember, CustomerLoyalty, LoyaltyReward, tierColors, QRBranding, defaultQRLabel() (+26 more)

### Community 9 - "App Root Layout & Fonts"
Cohesion: 0.67
Nodes (3): Root Claude MD Rules, Next.js Agent Rules, Rateme Claude MD Link

### Community 12 - "Auth Page Layout & Metadata"
Cohesion: 1.00
Nodes (1): Project README

### Community 10 - "Proxy Config & Supabase Session Middleware"
Cohesion: 1.00
Nodes (1): App Logo

### Community 11 - "Prisma DB Client & Test Route"
Cohesion: 1.00
Nodes (1): Next.js Logo

### Community 13 - "AI Coding Assistant Rules"
Cohesion: 1.00
Nodes (1): Vercel Logo

## Knowledge Gaps
- **66 isolated node(s):** `eslintConfig`, `config`, `metadata`, `AccountType`, `feedbackTypes` (+61 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `Auth Page Layout & Metadata`** (1 nodes): `Project README`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Proxy Config & Supabase Session Middleware`** (1 nodes): `App Logo`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Prisma DB Client & Test Route`** (1 nodes): `Next.js Logo`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `AI Coding Assistant Rules`** (1 nodes): `Vercel Logo`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `AI Review Reply & Insights` to `Business Dashboard & Public Pages`, `Orders, Feedback & Live Analytics`, `Prisma Database Seed Script`, `Interactive Menu Management`, `QR Code Generation & Management`, `Supabase Auth & Navigation Layout`, `Landing Page & Common Utils`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Why does `formatCurrency()` connect `Orders, Feedback & Live Analytics` to `Business Dashboard & Public Pages`, `Prisma Database Seed Script`, `Interactive Menu Management`, `Supabase Auth & Navigation Layout`, `Landing Page & Common Utils`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Why does `useDashboard()` connect `Business Dashboard & Public Pages` to `AI Review Reply & Insights`, `Prisma Database Seed Script`, `Interactive Menu Management`, `QR Code Generation & Management`, `Supabase Auth & Navigation Layout`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **What connects `eslintConfig`, `config`, `metadata` to the rest of the system?**
  _66 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Prisma Database Schema Initialization` be split into smaller, more focused modules?**
  _Cohesion score 0.05832147937411095 - nodes in this community are weakly interconnected._
- **Should `AI Review Reply & Insights` be split into smaller, more focused modules?**
  _Cohesion score 0.14492753623188406 - nodes in this community are weakly interconnected._
- **Should `Landing Page & Common Utils` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._