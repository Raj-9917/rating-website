# Node Description Batch 3 of 7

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

- "actions_dashboard_deleteqrcodes": "deleteQRCodes()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1091 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_flagreview": "flagReview()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L897 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_generateaireviewreply": "generateAiReviewReply()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1538 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_getbranches": "getBranches()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L2322 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_getbusinesssettings": "getBusinessSettings()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1272 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_getcachedpublicmenudata": "getCachedPublicMenuData" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1145 | neighbors=[dashboard.ts, getPublicMenu()]
- "actions_dashboard_getcachedpublicreviewpagedata": "getCachedPublicReviewPageData" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1429 | neighbors=[dashboard.ts, getPublicReviewPage()]
- "actions_dashboard_getdatabasereviewtemplates": "getDatabaseReviewTemplates()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1639 | neighbors=[dashboard.ts, generatePublicReviewSuggestions()]
- "actions_dashboard_getloyaltydata": "getLoyaltyData()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1987 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_getorderstatus": "getOrderStatus()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L2473 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_getqrcodes": "getQRCodes()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L915 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_getrevenuetrends": "getRevenueTrends()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L466 | neighbors=[dashboard.ts, getOverviewData()]
- "actions_dashboard_getscantrends": "getScanTrends()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L423 | neighbors=[dashboard.ts, getOverviewData()]
- "actions_dashboard_getstaffdata": "getStaffData()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L2229 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_placeorder": "placeOrder()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L2359 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_replytoreview": "replyToReview()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L879 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_resolveqrlabel": "resolveQRLabel()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L63 | neighbors=[dashboard.ts, defaultQRLabel()]
- "actions_dashboard_submitfeedback": "submitFeedback()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L2541 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_submitpublicreview": "submitPublicReview()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1479 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_updatebusinessbillingplan": "updateBusinessBillingPlan()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1339 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_updatebusinessintegrations": "updateBusinessIntegrations()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1304 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_updatebusinesssettings": "updateBusinessSettings()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1375 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_updatefeedbackstatus": "updateFeedbackStatus()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1971 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_updateorderstatus": "updateOrderStatus()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L766 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_updateqrcode": "updateQRCode()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1112 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_updatestaffpermissions": "updateStaffPermissions()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L2306 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_updateuserprofile": "updateUserProfile()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1413 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_upsertmenuitem": "upsertMenuItem()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L564 | neighbors=[dashboard.ts, page.tsx]
- "branches_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/branches/page.tsx:L1 | neighbors=[BranchesRedirectPage(), daf791a Initial commit]
- "customer_layout": "layout.tsx" | kind=code-symbol | source=rateme/src/app/(customer)/layout.tsx:L1 | neighbors=[daf791a Initial commit, CustomerLayout()]
- "dashboard_dashboard_context_dashboardprovider": "DashboardProvider()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-context.tsx:L49 | neighbors=[dashboard-client-layout.tsx, dashboard-context.tsx]
- "dashboard_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/page.tsx:L1 | neighbors=[daf791a Initial commit, DashboardPage()]
- "lib_utils_generateshortcode": "generateShortCode()" | kind=code-symbol | source=rateme/src/lib/utils.ts:L25 | neighbors=[dashboard.ts, utils.ts]
- "lib_utils_pricing": "PRICING" | kind=code-symbol | source=rateme/src/lib/utils.ts:L82 | neighbors=[utils.ts, page.tsx]
- "loyalty_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/loyalty/page.tsx:L1 | neighbors=[daf791a Initial commit, LoyaltyRedirectPage()]
- "rateme_agents_md": "Next.js Agent Rules" | kind=entity | source=rateme/AGENTS.md | neighbors=[Rateme Claude MD Link, Root Claude MD Rules]
- "rateme_eslint_config": "eslint.config.mjs" | kind=code-symbol | source=rateme/eslint.config.mjs:L1 | neighbors=[daf791a Initial commit, eslintConfig]
- "rateme_postcss_config": "postcss.config.mjs" | kind=code-symbol | source=rateme/postcss.config.mjs:L1 | neighbors=[daf791a Initial commit, config]
- "staff_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/staff/page.tsx:L1 | neighbors=[daf791a Initial commit, StaffRedirectPage()]
- "supabase_middleware_updatesession": "updateSession()" | kind=code-symbol | source=rateme/src/lib/supabase/middleware.ts:L4 | neighbors=[proxy.ts, middleware.ts]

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
