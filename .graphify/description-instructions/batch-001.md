# Node Description Batch 2 of 7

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

- "actions_dashboard_syncgooglereviews": "syncGoogleReviews()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L2618 | neighbors=[dashboard.ts, checkAndSyncGoogleReviewsBackground(), dashboard-context.tsx, page.tsx, page.tsx]
- "callback_route": "route.ts" | kind=code-symbol | source=rateme/src/app/auth/callback/route.ts:L1 | neighbors=[auth.ts, GET(), server.ts, createClient(), daf791a Initial commit]
- "commit:repo:github.com/Raj-9917/rating-website@2b98c14133e3a88d49e8cb377134c50cbab54494": "2b98c14 Make stats trend metrics conditional on having actual positive values i…" | kind=Commit | source=git | neighbors=[dashboard.ts, main, ca08c67 Implement SWR cache in dashboar…, page.tsx, 62852af Fix Server Actions 500 error on…]
- "commit:repo:github.com/Raj-9917/rating-website@62852afcb3b32067d520dce80877367e86c1e5c6": "62852af Fix Server Actions 500 error on Vercel by bypassing proxy for action re…" | kind=Commit | source=git | neighbors=[main, 2b98c14 Make stats trend metrics condit…, dashboard-context.tsx, proxy.ts, e591fb8 Restore proxy.ts file conventio…]
- "ui_skeleton_skeletonchart": "SkeletonChart()" | kind=code-symbol | source=rateme/src/components/ui/skeleton.tsx:L88 | neighbors=[page.tsx, page.tsx, loading.tsx, page.tsx, skeleton.tsx]
- "ui_skeleton_skeletontable": "SkeletonTable()" | kind=code-symbol | source=rateme/src/components/ui/skeleton.tsx:L111 | neighbors=[page.tsx, page.tsx, page.tsx, page.tsx, skeleton.tsx]
- "actions_auth_loginlocaluser": "loginLocalUser()" | kind=code-symbol | source=rateme/src/app/actions/auth.ts:L157 | neighbors=[auth.ts, hashPassword(), verifyPassword(), page.tsx]
- "actions_dashboard_createqrcode": "createQRCode()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L979 | neighbors=[dashboard.ts, createUniqueShortCode(), defaultQRLabel(), page.tsx]
- "actions_dashboard_getreviews": "getReviews()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L836 | neighbors=[dashboard.ts, page.tsx, dashboard-context.tsx, page.tsx]
- "commit:repo:github.com/Raj-9917/rating-website@c8b192baedcefe2a3b495e1a49f4b95f15d72806": "c8b192b Fix account creation owner display issue: activate middleware and remov…" | kind=Commit | source=git | neighbors=[main, e591fb8 Restore proxy.ts file conventio…, dashboard-client-layout.tsx, d6da281 Update helper script to support…]
- "commit:repo:github.com/Raj-9917/rating-website@e591fb889384faa98b69d274a44fcfa457a5b709": "e591fb8 Restore proxy.ts file convention for Next.js 16 compatibility" | kind=Commit | source=git | neighbors=[c8b192b Fix account creation owner disp…, main, 62852af Fix Server Actions 500 error on…, proxy.ts]
- "supabase_server": "server.ts" | kind=code-symbol | source=rateme/src/lib/supabase/server.ts:L1 | neighbors=[dashboard.ts, route.ts, daf791a Initial commit, createClient()]
- "actions_auth_hashpassword": "hashPassword()" | kind=code-symbol | source=rateme/src/app/actions/auth.ts:L144 | neighbors=[auth.ts, loginLocalUser(), registerLocalUser()]
- "actions_auth_registerlocaluser": "registerLocalUser()" | kind=code-symbol | source=rateme/src/app/actions/auth.ts:L208 | neighbors=[auth.ts, hashPassword(), page.tsx]
- "actions_auth_syncusertodatabase": "syncUserToDatabase()" | kind=code-symbol | source=rateme/src/app/actions/auth.ts:L16 | neighbors=[auth.ts, page.tsx, page.tsx]
- "actions_dashboard_defaultqrlabel": "defaultQRLabel()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L48 | neighbors=[dashboard.ts, createQRCode(), resolveQRLabel()]
- "actions_dashboard_generatepublicreviewsuggestions": "generatePublicReviewSuggestions()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1730 | neighbors=[dashboard.ts, getDatabaseReviewTemplates(), page.tsx]
- "actions_dashboard_getfeedback": "getFeedback()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1885 | neighbors=[dashboard.ts, dashboard-context.tsx, page.tsx]
- "actions_dashboard_getmenudata": "getMenuData()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L502 | neighbors=[dashboard.ts, dashboard-context.tsx, page.tsx]
- "actions_dashboard_getorders": "getOrders()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L699 | neighbors=[dashboard.ts, dashboard-context.tsx, page.tsx]
- "actions_dashboard_getpublicmenu": "getPublicMenu()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1172 | neighbors=[dashboard.ts, getCachedPublicMenuData, page.tsx]
- "actions_dashboard_getpublicreviewpage": "getPublicReviewPage()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1456 | neighbors=[dashboard.ts, getCachedPublicReviewPageData, page.tsx]
- "actions_dashboard_getuserbranch": "getUserBranch()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L82 | neighbors=[dashboard.ts, dashboard-context.tsx, page.tsx]
- "auth_layout": "layout.tsx" | kind=code-symbol | source=rateme/src/app/(auth)/layout.tsx:L1 | neighbors=[AuthLayout(), metadata, daf791a Initial commit]
- "commit:repo:github.com/Raj-9917/rating-website@12efefddb0a06ea0ca5619d07bf4d8d332323ad5": "12efefd Update root .gitignore with simplified ignore rules" | kind=Commit | source=git | neighbors=[main, d6da281 Update helper script to support…, e1ff75c Add update-git.ps1 helper script]
- "commit:repo:github.com/Raj-9917/rating-website@d6da281025f02cabcf45b486cd7414add2d8f69b": "d6da281 Update helper script to support optional manual Vercel deployment" | kind=Commit | source=git | neighbors=[12efefd Update root .gitignore with sim…, main, c8b192b Fix account creation owner disp…]
- "commit:repo:github.com/Raj-9917/rating-website@e1ff75c058d0a5671ef9d6eaa22c70948c333c95": "e1ff75c Add update-git.ps1 helper script" | kind=Commit | source=git | neighbors=[daf791a Initial commit, main, 12efefd Update root .gitignore with sim…]
- "dashboard_layout": "layout.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/layout.tsx:L1 | neighbors=[daf791a Initial commit, dashboard-client-layout.tsx, DashboardLayout()]
- "supabase_middleware": "middleware.ts" | kind=code-symbol | source=rateme/src/lib/supabase/middleware.ts:L1 | neighbors=[daf791a Initial commit, proxy.ts, updateSession()]
- "supabase_server_createclient": "createClient()" | kind=code-symbol | source=rateme/src/lib/supabase/server.ts:L4 | neighbors=[dashboard.ts, route.ts, server.ts]
- "actions_auth_signoutuser": "signOutUser()" | kind=code-symbol | source=rateme/src/app/actions/auth.ts:L9 | neighbors=[auth.ts, dashboard-client-layout.tsx]
- "actions_auth_verifypassword": "verifyPassword()" | kind=code-symbol | source=rateme/src/app/actions/auth.ts:L150 | neighbors=[auth.ts, loginLocalUser()]
- "actions_dashboard_adjustcustomerpoints": "adjustCustomerPoints()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L2165 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_checkandsyncgooglereviewsbackground": "checkAndSyncGoogleReviewsBackground()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L782 | neighbors=[dashboard.ts, syncGoogleReviews()]
- "actions_dashboard_createbranch": "createBranch()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L2336 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_createcategory": "createCategory()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L628 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_createuniqueshortcode": "createUniqueShortCode()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L69 | neighbors=[dashboard.ts, createQRCode()]
- "actions_dashboard_deletecategory": "deleteCategory()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L687 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_deletemenuitem": "deleteMenuItem()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L616 | neighbors=[dashboard.ts, page.tsx]
- "actions_dashboard_deleteqrcode": "deleteQRCode()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1066 | neighbors=[dashboard.ts, page.tsx]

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
