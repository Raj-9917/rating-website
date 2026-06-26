# Node Description Batch 3 of 6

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
Write every description in English (en). Do not switch languages.
No marketing language.
Respond ONLY with a JSON object mapping each node id (as a string) to its
one-sentence description — no prose, no markdown fences.

- "actions_dashboard_getqrcodes": "getQRCodes()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L591 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_getrevenuetrends": "getRevenueTrends()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L297 | neighbors=[dashboard.ts, getOverviewData()]
- "actions_dashboard_getscantrends": "getScanTrends()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L246 | neighbors=[dashboard.ts, getOverviewData()]
- "actions_dashboard_getstaffdata": "getStaffData()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1599 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_placeorder": "placeOrder()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1720 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_replytoreview": "replyToReview()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L552 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_submitfeedback": "submitFeedback()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1815 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_submitpublicreview": "submitPublicReview()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L897 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_updatebusinesssettings": "updateBusinessSettings()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L794 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_updatefeedbackstatus": "updateFeedbackStatus()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1368 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_updateorderstatus": "updateOrderStatus()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L498 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_updatestaffpermissions": "updateStaffPermissions()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1664 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_updateuserprofile": "updateUserProfile()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L830 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_upsertmenuitem": "upsertMenuItem()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L394 | neighbors=[dashboard.ts, page.tsx]
- "auth_layout": "layout.tsx" | kind=code-symbol | source=rateme/src/app/(auth)/layout.tsx:L1 | neighbors=[AuthLayout(), metadata]
- "dashboard_dashboard_context_dashboardprovider": "DashboardProvider()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-context.tsx:L49 | neighbors=[dashboard-client-layout.tsx, dashboard-context.tsx]
- "dashboard_layout": "layout.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/layout.tsx:L1 | neighbors=[dashboard-client-layout.tsx, DashboardLayout()]
- "lib_utils_pricing": "PRICING" | kind=code-symbol | source=rateme/src/lib/utils.ts:L82 | neighbors=[page.tsx, utils.ts]
- "prisma_seed_hashpassword": "hashPassword()" | kind=code-symbol | source=rateme/prisma/seed.js:L8 | neighbors=[seed.js, main()]
- "prisma_seed_main": "main()" | kind=code-symbol | source=rateme/prisma/seed.js:L22 | neighbors=[seed.js, hashPassword()]
- "rateme_agents_md": "Next.js Agent Rules" | kind=entity | source=rateme/AGENTS.md | neighbors=[Rateme Claude MD Link, Root Claude MD Rules]
- "supabase_middleware": "middleware.ts" | kind=code-symbol | source=rateme/src/lib/supabase/middleware.ts:L1 | neighbors=[proxy.ts, updateSession()]
- "supabase_middleware_updatesession": "updateSession()" | kind=code-symbol | source=rateme/src/lib/supabase/middleware.ts:L4 | neighbors=[proxy.ts, middleware.ts]
- "test_db_route": "route.ts" | kind=code-symbol | source=rateme/src/app/api/test-db/route.ts:L1 | neighbors=[prisma.ts, GET()]
- "20260620195458_init_migration_coupons": "coupons" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L298 | neighbors=[migration.sql]
- "20260620195458_init_migration_loyalty_rewards": "loyalty_rewards" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L393 | neighbors=[migration.sql]
- "20260620195458_init_migration_review_templates": "review_templates" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L228 | neighbors=[migration.sql]
- "actions_dashboard_formatrelativetime": "formatRelativeTime()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L651 | neighbors=[dashboard.ts]
- "actions_dashboard_getlastorderbyphoneorordernumber": "getLastOrderByPhoneOrOrderNumber()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1003 | neighbors=[dashboard.ts]
- "ai_insights_page_aiinsightspage": "AIInsightsPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/ai-insights/page.tsx:L31 | neighbors=[page.tsx]
- "ai_insights_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/ai-insights/page.tsx:L21 | neighbors=[page.tsx]
- "ai_insights_page_reviewitem": "ReviewItem" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/ai-insights/page.tsx:L10 | neighbors=[page.tsx]
- "ai_insights_page_stagger": "stagger" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/ai-insights/page.tsx:L26 | neighbors=[page.tsx]
- "analytics_page_analyticsdata": "AnalyticsData" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/analytics/page.tsx:L34 | neighbors=[page.tsx]
- "analytics_page_analyticspage": "AnalyticsPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/analytics/page.tsx:L47 | neighbors=[page.tsx]
- "analytics_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/analytics/page.tsx:L24 | neighbors=[page.tsx]
- "analytics_page_stagger": "stagger" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/analytics/page.tsx:L29 | neighbors=[page.tsx]
- "app_layout_inter": "inter" | kind=code-symbol | source=rateme/src/app/layout.tsx:L5 | neighbors=[layout.tsx]
- "app_layout_jetbrainsmono": "jetbrainsMono" | kind=code-symbol | source=rateme/src/app/layout.tsx:L17 | neighbors=[layout.tsx]
- "app_layout_metadata": "metadata" | kind=code-symbol | source=rateme/src/app/layout.tsx:L23 | neighbors=[layout.tsx]

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: D:\rating website\.graphify\description-instructions\batch-002.json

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
