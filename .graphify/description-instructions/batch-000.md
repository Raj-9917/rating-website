# Node Description Batch 1 of 7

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
For an entity node (any other kind — e.g. a person, place, event, object),
describe what the entity is and its role, grounded in its type, its
relations (neighbors) and the provided citations/evidence — e.g.
"Lady Carfax, a wealthy heiress who disappears en route to Lausanne.".
Ground entity descriptions in the citations/evidence when present; do not
speculate beyond the context, so a node with no supporting context may be
left out of the reply.
LANGUAGE: each entry has a `lang=` marker giving the language of its source.
Write that entry's description in EXACTLY that language. Do not translate to
a single common language — match each node's source language individually.
No marketing language.
Respond ONLY with a JSON object mapping each node id (as a string) to its
one-sentence description — no prose, no markdown fences.

- "actions_dashboard": "dashboard.ts" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1 | neighbors=[adjustCustomerPoints(), checkAndSyncGoogleReviewsBackground(), createBranch(), createCategory(), createQRCode(), createUniqueShortCode()] | lang=en
- "commit:repo:github.com/Raj-9917/rating-website@daf791ac3031291317945b0d8f6ded17a7a94ffd": "daf791a Initial commit" | kind=Commit | source=git | neighbors=[auth.ts, dashboard.ts, page.tsx, page.tsx, layout.tsx, page.tsx] | lang=pt
- "slug_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(customer)/review/[slug]/page.tsx:L1 | neighbors=[271e20a fix: order tracking page, CONFI…, daf791a Initial commit, dashboard.ts, generatePublicReviewSuggestions(), getPublicMenu(), getPublicReviewPage()] | lang=en
- "lib_utils": "utils.ts" | kind=code-symbol | source=rateme/src/lib/utils.ts:L1 | neighbors=[dashboard.ts, page.tsx, page.tsx, page.tsx, daf791a Initial commit, dashboard-client-layout.tsx] | lang=en
- "settings_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/settings/page.tsx:L1 | neighbors=[daf791a Initial commit, dashboard.ts, adjustCustomerPoints(), createBranch(), getBranches(), getBusinessSettings()] | lang=en
- "dashboard_dashboard_context": "dashboard-context.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-context.tsx:L1 | neighbors=[page.tsx, page.tsx, 2dc2851 Optimize Analytics and Feedback…, 62852af Fix Server Actions 500 error on…, 9b177e6 Optimize loading speed, pre-fet…, ca08c67 Implement SWR cache in dashboar…] | lang=en
- "app_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/page.tsx:L1 | neighbors=[AccessModelSection(), CTASection(), FeaturesSection(), Footer(), HeroSection(), HomePage()] | lang=en
- "menu_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/menu/page.tsx:L1 | neighbors=[271e20a fix: order tracking page, CONFI…, 876e6c0 Initial commit with project fil…, ca08c67 Implement SWR cache in dashboar…, daf791a Initial commit, dashboard.ts, createCategory()] | lang=en
- "overview_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/overview/page.tsx:L1 | neighbors=[2b98c14 Make stats trend metrics condit…, 876e6c0 Initial commit with project fil…, 9b177e6 Optimize loading speed, pre-fet…, ca08c67 Implement SWR cache in dashboar…, daf791a Initial commit, dashboard-context.tsx] | lang=en
- "qr_codes_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/qr-codes/page.tsx:L1 | neighbors=[876e6c0 Initial commit with project fil…, daf791a Initial commit, dashboard.ts, createQRCode(), deleteQRCode(), deleteQRCodes()] | lang=en
- "orders_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/orders/page.tsx:L1 | neighbors=[271e20a fix: order tracking page, CONFI…, 876e6c0 Initial commit with project fil…, ca08c67 Implement SWR cache in dashboar…, daf791a Initial commit, dashboard.ts, getOrders()] | lang=en
- "reviews_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/reviews/page.tsx:L1 | neighbors=[876e6c0 Initial commit with project fil…, ca08c67 Implement SWR cache in dashboar…, daf791a Initial commit, dashboard.ts, flagReview(), generateAiReviewReply()] | lang=en
- "feedback_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/feedback/page.tsx:L1 | neighbors=[2dc2851 Optimize Analytics and Feedback…, 876e6c0 Initial commit with project fil…, daf791a Initial commit, dashboard.ts, getFeedback(), updateFeedbackStatus()] | lang=en
- "ui_skeleton": "skeleton.tsx" | kind=code-symbol | source=rateme/src/components/ui/skeleton.tsx:L1 | neighbors=[page.tsx, page.tsx, 876e6c0 Initial commit with project fil…, loading.tsx, page.tsx, page.tsx] | lang=en
- "analytics_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/analytics/page.tsx:L1 | neighbors=[dashboard.ts, getOverviewData(), AnalyticsData, AnalyticsPage(), fadeInUp, stagger] | lang=en
- "dashboard_dashboard_client_layout": "dashboard-client-layout.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-client-layout.tsx:L1 | neighbors=[c8b192b Fix account creation owner disp…, ca08c67 Implement SWR cache in dashboar…, daf791a Initial commit, auth.ts, signOutUser(), DashboardLayout()] | lang=en
- "ai_insights_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/ai-insights/page.tsx:L1 | neighbors=[dashboard.ts, getReviews(), AIInsightsPage(), fadeInUp, ReviewItem, stagger] | lang=en
- "lib_utils_cn": "cn()" | kind=code-symbol | source=rateme/src/lib/utils.ts:L4 | neighbors=[page.tsx, page.tsx, dashboard-client-layout.tsx, page.tsx, page.tsx, utils.ts] | lang=en
- "branch:repo:github.com/Raj-9917/rating-website#main": "main" | kind=Branch | source=git | neighbors=[12efefd Update root .gitignore with sim…, 271e20a fix: order tracking page, CONFI…, 2b98c14 Make stats trend metrics condit…, 2dc2851 Optimize Analytics and Feedback…, 62852af Fix Server Actions 500 error on…, 876e6c0 Initial commit with project fil…] | lang=en
- "commit:repo:github.com/Raj-9917/rating-website@876e6c08b5f245ee4fd85ce82d74adf1bc886367": "876e6c0 Initial commit with project files and graphify artifacts" | kind=Commit | source=git | neighbors=[271e20a fix: order tracking page, CONFI…, dashboard.ts, page.tsx, page.tsx, main, loading.tsx] | lang=en
- "actions_auth": "auth.ts" | kind=code-symbol | source=rateme/src/app/actions/auth.ts:L1 | neighbors=[hashPassword(), loginLocalUser(), registerLocalUser(), signOutUser(), syncUserToDatabase(), verifyPassword()] | lang=en
- "dashboard_dashboard_context_usedashboard": "useDashboard()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-context.tsx:L355 | neighbors=[page.tsx, page.tsx, dashboard-client-layout.tsx, dashboard-context.tsx, page.tsx, page.tsx] | lang=en
- "commit:repo:github.com/Raj-9917/rating-website@ca08c67d5ec2968641231241f0e24b87580cca8f": "ca08c67 Implement SWR cache in dashboard tabs to resolve slow/flashing loading …" | kind=Commit | source=git | neighbors=[2b98c14 Make stats trend metrics condit…, dashboard.ts, main, 9b177e6 Optimize loading speed, pre-fet…, dashboard-client-layout.tsx, dashboard-context.tsx] | lang=en
- "login_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(auth)/login/page.tsx:L1 | neighbors=[daf791a Initial commit, auth.ts, loginLocalUser(), syncUserToDatabase(), utils.ts, cn()] | lang=en
- "register_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(auth)/register/page.tsx:L1 | neighbors=[daf791a Initial commit, auth.ts, registerLocalUser(), syncUserToDatabase(), utils.ts, cn()] | lang=en
- "ui_skeleton_skeletonpage": "SkeletonPage()" | kind=code-symbol | source=rateme/src/components/ui/skeleton.tsx:L7 | neighbors=[page.tsx, page.tsx, loading.tsx, page.tsx, page.tsx, page.tsx] | lang=en
- "ui_skeleton_skeletonpageheader": "SkeletonPageHeader()" | kind=code-symbol | source=rateme/src/components/ui/skeleton.tsx:L21 | neighbors=[page.tsx, page.tsx, loading.tsx, page.tsx, page.tsx, page.tsx] | lang=en
- "lib_utils_formatcurrency": "formatCurrency()" | kind=code-symbol | source=rateme/src/lib/utils.ts:L8 | neighbors=[page.tsx, utils.ts, page.tsx, page.tsx, page.tsx, page.tsx] | lang=en
- "ordernumber_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(customer)/order/[orderNumber]/page.tsx:L1 | neighbors=[271e20a fix: order tracking page, CONFI…, dashboard.ts, getOrderStatus(), utils.ts, formatCurrency(), ORDER_STATUSES] | lang=en
- "commit:repo:github.com/Raj-9917/rating-website@271e20a217b181ae8b47838a5770ce6b975eff3b": "271e20a fix: order tracking page, CONFIRMED status, and bug fixes" | kind=Commit | source=git | neighbors=[dashboard.ts, main, 876e6c0 Initial commit with project fil…, page.tsx, page.tsx, page.tsx] | lang=en
- "dashboard_loading": "loading.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/loading.tsx:L1 | neighbors=[876e6c0 Initial commit with project fil…, daf791a Initial commit, DashboardLoading(), skeleton.tsx, SkeletonChart(), SkeletonPage()] | lang=en
- "app_layout": "layout.tsx" | kind=code-symbol | source=rateme/src/app/layout.tsx:L1 | neighbors=[metadata, RootLayout(), viewport, daf791a Initial commit, inter, jetbrainsMono] | lang=en
- "src_proxy": "proxy.ts" | kind=code-symbol | source=rateme/src/proxy.ts:L1 | neighbors=[62852af Fix Server Actions 500 error on…, daf791a Initial commit, e591fb8 Restore proxy.ts file conventio…, config, proxy(), middleware.ts] | lang=en
- "supabase_client": "client.ts" | kind=code-symbol | source=rateme/src/lib/supabase/client.ts:L1 | neighbors=[daf791a Initial commit, dashboard-client-layout.tsx, page.tsx, page.tsx, page.tsx, page.tsx] | lang=en
- "actions_dashboard_getoverviewdata": "getOverviewData()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L276 | neighbors=[dashboard.ts, getRevenueTrends(), getScanTrends(), page.tsx, dashboard-context.tsx, page.tsx] | lang=en
- "commit:repo:github.com/Raj-9917/rating-website@2dc285158830a2f1c1eeba7a5cc1f9c31ab2ef12": "2dc2851 Optimize Analytics and Feedback pages: integrate with useDashboard cach…" | kind=Commit | source=git | neighbors=[page.tsx, main, 271e20a fix: order tracking page, CONFI…, dashboard-context.tsx, page.tsx, 9b177e6 Optimize loading speed, pre-fet…] | lang=en
- "commit:repo:github.com/Raj-9917/rating-website@9b177e695895478fda12404a3b9420abfc962b37": "9b177e6 Optimize loading speed, pre-fetch dashboard tabs, fix reviews display f…" | kind=Commit | source=git | neighbors=[dashboard.ts, main, 2dc2851 Optimize Analytics and Feedback…, dashboard-context.tsx, page.tsx, ca08c67 Implement SWR cache in dashboar…] | lang=en
- "forgot_password_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(auth)/forgot-password/page.tsx:L1 | neighbors=[daf791a Initial commit, ForgotPasswordPage(), utils.ts, cn(), client.ts, createClient()] | lang=en
- "supabase_client_createclient": "createClient()" | kind=code-symbol | source=rateme/src/lib/supabase/client.ts:L3 | neighbors=[dashboard-client-layout.tsx, page.tsx, page.tsx, page.tsx, page.tsx, client.ts] | lang=en
- "ui_skeleton_skeletonstatsgrid": "SkeletonStatsGrid()" | kind=code-symbol | source=rateme/src/components/ui/skeleton.tsx:L68 | neighbors=[loading.tsx, page.tsx, page.tsx, page.tsx, page.tsx, skeleton.tsx] | lang=en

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
