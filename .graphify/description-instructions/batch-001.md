# Node Description Batch 2 of 6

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

- "20260620195458_init_migration_categories": "categories" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L137 | neighbors=[migration.sql, menus, menu_items]
- "20260620195458_init_migration_customer_visits": "customer_visits" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L368 | neighbors=[migration.sql, branches, users]
- "20260620195458_init_migration_feedbacks": "feedbacks" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L242 | neighbors=[migration.sql, branches, users]
- "20260620195458_init_migration_invoices": "invoices" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L280 | neighbors=[migration.sql, businesses, subscriptions]
- "20260620195458_init_migration_menu_items": "menu_items" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L152 | neighbors=[migration.sql, categories, order_items]
- "20260620195458_init_migration_menus": "menus" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L122 | neighbors=[migration.sql, categories, branches]
- "20260620195458_init_migration_order_items": "order_items" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L340 | neighbors=[migration.sql, menu_items, orders]
- "20260620195458_init_migration_reviews": "reviews" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L203 | neighbors=[migration.sql, branches, users]
- "20260620195458_init_migration_staff_assignments": "staff_assignments" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L405 | neighbors=[migration.sql, branches, users]
- "20260620195458_init_migration_subscriptions": "subscriptions" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L258 | neighbors=[migration.sql, invoices, businesses]
- "20260620195458_init_migration_support_tickets": "support_tickets" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L447 | neighbors=[migration.sql, businesses, users]
- "actions_auth_hashpassword": "hashPassword()" | kind=code-symbol | source=rateme/src/app/actions/auth.ts:L132 | neighbors=[auth.ts, loginLocalUser(), registerLocalUser()]
- "actions_auth_registerlocaluser": "registerLocalUser()" | kind=code-symbol | source=rateme/src/app/actions/auth.ts:L194 | neighbors=[auth.ts, hashPassword(), page.tsx]
- "actions_auth_syncusertodatabase": "syncUserToDatabase()" | kind=code-symbol | source=rateme/src/app/actions/auth.ts:L14 | neighbors=[auth.ts, page.tsx, page.tsx]
- "actions_dashboard_generatepublicreviewsuggestions": "generatePublicReviewSuggestions()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1137 | neighbors=[dashboard.ts, getDatabaseReviewTemplates(), page.tsx]
- "actions_dashboard_getfeedback": "getFeedback()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1288 | neighbors=[dashboard.ts, dashboard-context.tsx, page.tsx]
- "actions_dashboard_getmenudata": "getMenuData()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L347 | neighbors=[dashboard.ts, dashboard-context.tsx, page.tsx]
- "actions_dashboard_getorders": "getOrders()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L454 | neighbors=[dashboard.ts, dashboard-context.tsx, page.tsx]
- "actions_dashboard_getpublicmenu": "getPublicMenu()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L697 | neighbors=[dashboard.ts, getCachedPublicMenuData, page.tsx]
- "actions_dashboard_getpublicreviewpage": "getPublicReviewPage()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L869 | neighbors=[dashboard.ts, getCachedPublicReviewPageData, page.tsx]
- "actions_dashboard_getuserbranch": "getUserBranch()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L13 | neighbors=[dashboard.ts, dashboard-context.tsx, page.tsx]
- "supabase_server": "server.ts" | kind=code-symbol | source=rateme/src/lib/supabase/server.ts:L1 | neighbors=[dashboard.ts, route.ts, createClient()]
- "supabase_server_createclient": "createClient()" | kind=code-symbol | source=rateme/src/lib/supabase/server.ts:L4 | neighbors=[dashboard.ts, route.ts, server.ts]
- "20260620195458_init_migration_audit_logs": "audit_logs" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L432 | neighbors=[migration.sql, users]
- "20260620195458_init_migration_loyalty_points": "loyalty_points" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L379 | neighbors=[migration.sql, users]
- "20260620195458_init_migration_notifications": "notifications" | kind=code-symbol | source=rateme/prisma/migrations/20260620195458_init/migration.sql:L417 | neighbors=[migration.sql, users]
- "actions_auth_signoutuser": "signOutUser()" | kind=code-symbol | source=rateme/src/app/actions/auth.ts:L7 | neighbors=[auth.ts, dashboard-client-layout.tsx]
- "actions_auth_verifypassword": "verifyPassword()" | kind=code-symbol | source=rateme/src/app/actions/auth.ts:L138 | neighbors=[auth.ts, loginLocalUser()]
- "actions_dashboard_adjustcustomerpoints": "adjustCustomerPoints()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1536 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_createbranch": "createBranch()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1697 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_createqrcode": "createQRCode()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L622 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_deletemenuitem": "deleteMenuItem()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L436 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_flagreview": "flagReview()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L571 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_generateaireviewreply": "generateAiReviewReply()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L952 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_getbranches": "getBranches()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1684 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_getbusinesssettings": "getBusinessSettings()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L767 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_getcachedpublicmenudata": "getCachedPublicMenuData" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L663 | neighbors=[dashboard.ts, getPublicMenu()]
- "actions_dashboard_getcachedpublicreviewpagedata": "getCachedPublicReviewPageData" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L851 | neighbors=[dashboard.ts, getPublicReviewPage()]
- "actions_dashboard_getdatabasereviewtemplates": "getDatabaseReviewTemplates()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1044 | neighbors=[dashboard.ts, generatePublicReviewSuggestions()]
- "actions_dashboard_getloyaltydata": "getLoyaltyData()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1386 | neighbors=[dashboard.ts, page.tsx]

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: D:\rating website\.graphify\description-instructions\batch-001.json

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
