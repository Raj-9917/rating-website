# Node Description Batch 1 of 6

Graphify is running in assistant/skill mode (no API key). You are the host
assistant (Claude Code / Codex / Gemini CLI). Read the prompt below and write
your JSON answer to the answer file.

## Prompt

You are documenting nodes in a knowledge graph.
For each entry below, write ONE concise factual plain-language sentence
describing what it is or does. Use only the provided context.
For a code symbol (kind=code-symbol — a function, class, or constant),
describe what the function/symbol does based on its name, source location
and neighbors — e.g. "Resolves the configured ontology profile from graphify.yaml.".
Write every description in English (en). Do not switch languages.
No marketing language.
Respond ONLY with a JSON object mapping each node id (as a string) to its
one-sentence description — no prose, no markdown fences.

- "actions_dashboard": "dashboard.ts" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1 | neighbors=[adjustCustomerPoints(), createBranch(), createQRCode(), deleteMenuItem(), flagReview(), formatRelativeTime()]
- "lib_utils": "utils.ts" | kind=code-symbol | source=rateme/src/lib/utils.ts:L1 | neighbors=[page.tsx, page.tsx, page.tsx, dashboard-client-layout.tsx, page.tsx, page.tsx]
- "settings_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/settings/page.tsx:L1 | neighbors=[dashboard.ts, adjustCustomerPoints(), createBranch(), getBranches(), getBusinessSettings(), getLoyaltyData()]
- "20260620195458_init_migration": "migration.sql" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L1 | neighbors=[analytics_events, audit_logs, branches, businesses, categories, coupons]
- "dashboard_dashboard_context": "dashboard-context.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-context.tsx:L1 | neighbors=[page.tsx, page.tsx, dashboard-client-layout.tsx, dashboard.ts, getFeedback(), getMenuData()]
- "slug_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(customer)/review/[slug]/page.tsx:L1 | neighbors=[dashboard.ts, generatePublicReviewSuggestions(), getPublicMenu(), getPublicReviewPage(), placeOrder(), submitFeedback()]
- "app_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/page.tsx:L1 | neighbors=[AnalyticsShowcase(), CTASection(), fadeInUp, FeaturesSection(), Footer(), HeroSection()]
- "lib_utils_cn": "cn()" | kind=code-symbol | source=rateme/src/lib/utils.ts:L4 | neighbors=[page.tsx, page.tsx, dashboard-client-layout.tsx, page.tsx, page.tsx, utils.ts]
- "menu_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/menu/page.tsx:L1 | neighbors=[dashboard.ts, deleteMenuItem(), getMenuData(), upsertMenuItem(), dashboard-context.tsx, useDashboard()]
- "dashboard_dashboard_client_layout": "dashboard-client-layout.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-client-layout.tsx:L1 | neighbors=[auth.ts, signOutUser(), DashboardLayout(), DashboardLayoutInner(), SidebarItem, sidebarItems]
- "overview_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/overview/page.tsx:L1 | neighbors=[dashboard.ts, getOverviewData(), dashboard-context.tsx, useDashboard(), utils.ts, cn()]
- "reviews_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/reviews/page.tsx:L1 | neighbors=[dashboard.ts, flagReview(), generateAiReviewReply(), getReviews(), replyToReview(), dashboard-context.tsx]
- "20260620195458_init_migration_branches": "branches" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L104 | neighbors=[migration.sql, analytics_events, businesses, customer_visits, feedbacks, menus]
- "20260620195458_init_migration_users": "users" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L65 | neighbors=[migration.sql, audit_logs, businesses, customer_visits, feedbacks, loyalty_points]
- "actions_auth": "auth.ts" | kind=code-symbol | source=rateme/src/app/actions/auth.ts:L1 | neighbors=[hashPassword(), loginLocalUser(), registerLocalUser(), signOutUser(), syncUserToDatabase(), verifyPassword()]
- "dashboard_dashboard_context_usedashboard": "useDashboard()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-context.tsx:L324 | neighbors=[page.tsx, page.tsx, dashboard-client-layout.tsx, dashboard-context.tsx, page.tsx, page.tsx]
- "feedback_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/feedback/page.tsx:L1 | neighbors=[dashboard.ts, getFeedback(), updateFeedbackStatus(), dashboard-context.tsx, useDashboard(), fadeInUp]
- "orders_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/orders/page.tsx:L1 | neighbors=[dashboard.ts, getOrders(), updateOrderStatus(), dashboard-context.tsx, useDashboard(), utils.ts]
- "qr_codes_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/qr-codes/page.tsx:L1 | neighbors=[dashboard.ts, createQRCode(), getQRCodes(), dashboard-context.tsx, useDashboard(), utils.ts]
- "ai_insights_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/ai-insights/page.tsx:L1 | neighbors=[dashboard.ts, getReviews(), AIInsightsPage(), fadeInUp, ReviewItem, stagger]
- "analytics_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/analytics/page.tsx:L1 | neighbors=[dashboard.ts, getOverviewData(), AnalyticsData, AnalyticsPage(), fadeInUp, stagger]
- "login_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(auth)/login/page.tsx:L1 | neighbors=[auth.ts, loginLocalUser(), syncUserToDatabase(), utils.ts, cn(), LoginPage()]
- "register_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(auth)/register/page.tsx:L1 | neighbors=[auth.ts, registerLocalUser(), syncUserToDatabase(), utils.ts, cn(), AccountType]
- "lib_utils_formatcurrency": "formatCurrency()" | kind=code-symbol | source=rateme/src/lib/utils.ts:L8 | neighbors=[page.tsx, page.tsx, utils.ts, page.tsx, page.tsx, page.tsx]
- "prisma_seed": "seed.js" | kind=code-symbol | source=rateme/prisma/seed.js:L1 | neighbors=[adapter, crypto, hashPassword(), main(), { Pool }, prisma]
- "20260620195458_init_migration_businesses": "businesses" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L82 | neighbors=[migration.sql, branches, users, invoices, qr_codes, subscriptions]
- "actions_dashboard_getoverviewdata": "getOverviewData()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L132 | neighbors=[dashboard.ts, getRevenueTrends(), getScanTrends(), page.tsx, dashboard-context.tsx, page.tsx]
- "app_layout": "layout.tsx" | kind=code-symbol | source=rateme/src/app/layout.tsx:L1 | neighbors=[inter, jetbrainsMono, metadata, outfit, RootLayout(), viewport]
- "supabase_client": "client.ts" | kind=code-symbol | source=rateme/src/lib/supabase/client.ts:L1 | neighbors=[dashboard-client-layout.tsx, page.tsx, page.tsx, page.tsx, page.tsx, createClient()]
- "supabase_client_createclient": "createClient()" | kind=code-symbol | source=rateme/src/lib/supabase/client.ts:L3 | neighbors=[dashboard-client-layout.tsx, page.tsx, page.tsx, page.tsx, page.tsx, client.ts]
- "20260620195458_init_migration_orders": "orders" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L314 | neighbors=[migration.sql, order_items, branches, tables, users]
- "20260620195458_init_migration_qr_codes": "qr_codes" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L172 | neighbors=[migration.sql, analytics_events, branches, businesses, tables]
- "forgot_password_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(auth)/forgot-password/page.tsx:L1 | neighbors=[ForgotPasswordPage(), utils.ts, cn(), client.ts, createClient()]
- "20260620195458_init_migration_tables": "tables" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L190 | neighbors=[migration.sql, orders, qr_codes, branches]
- "actions_auth_loginlocaluser": "loginLocalUser()" | kind=code-symbol | source=rateme/src/app/actions/auth.ts:L145 | neighbors=[auth.ts, hashPassword(), verifyPassword(), page.tsx]
- "actions_dashboard_getreviews": "getReviews()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L516 | neighbors=[dashboard.ts, page.tsx, dashboard-context.tsx, page.tsx]
- "callback_route": "route.ts" | kind=code-symbol | source=rateme/src/app/auth/callback/route.ts:L1 | neighbors=[auth.ts, GET(), server.ts, createClient()]
- "lib_prisma": "prisma.ts" | kind=code-symbol | source=rateme/src/lib/prisma.ts:L1 | neighbors=[auth.ts, dashboard.ts, globalForPrisma, route.ts]
- "src_proxy": "proxy.ts" | kind=code-symbol | source=rateme/src/proxy.ts:L1 | neighbors=[config, proxy(), middleware.ts, updateSession()]
- "20260620195458_init_migration_analytics_events": "analytics_events" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L352 | neighbors=[migration.sql, branches, qr_codes]

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: D:\rating website\.graphify\description-instructions\batch-000.json

Keep each description factual and concise (one sentence). No markdown, no prose
outside the JSON object. It is acceptable to omit a node if context is
insufficient — but include every node you can ground confidently.

Example answer format:
```json
{
  "node_id_1": "Resolves the configured ontology profile from graphify.yaml.",
  "node_id_2": "Colonel James Barclay, an antagonist in The Crooked Man."
}
```
