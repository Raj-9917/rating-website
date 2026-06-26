# Node Description Batch 6 of 6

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

- "rateme_postcss_config": "postcss.config.mjs" | kind=code-symbol | source=rateme/postcss.config.mjs:L1 | neighbors=[config]
- "rateme_postcss_config_config": "config" | kind=code-symbol | source=rateme/postcss.config.mjs:L1 | neighbors=[postcss.config.mjs]
- "register_page_accounttype": "AccountType" | kind=code-symbol | source=rateme/src/app/(auth)/register/page.tsx:L12 | neighbors=[page.tsx]
- "register_page_registerpage": "RegisterPage()" | kind=code-symbol | source=rateme/src/app/(auth)/register/page.tsx:L14 | neighbors=[page.tsx]
- "reviews_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/reviews/page.tsx:L42 | neighbors=[page.tsx]
- "reviews_page_review": "Review" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/reviews/page.tsx:L23 | neighbors=[page.tsx]
- "reviews_page_reviewspage": "ReviewsPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/reviews/page.tsx:L47 | neighbors=[page.tsx]
- "root_claude_md": "Root Claude MD Rules" | kind=entity | source=CLAUDE.md | neighbors=[Next.js Agent Rules]
- "settings_page_branchdata": "BranchData" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/settings/page.tsx:L52 | neighbors=[page.tsx]
- "settings_page_customerloyalty": "CustomerLoyalty" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/settings/page.tsx:L76 | neighbors=[page.tsx]
- "settings_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/settings/page.tsx:L46 | neighbors=[page.tsx]
- "settings_page_loyaltyreward": "LoyaltyReward" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/settings/page.tsx:L89 | neighbors=[page.tsx]
- "settings_page_settingspage": "SettingsPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/settings/page.tsx:L104 | neighbors=[page.tsx]
- "settings_page_staffmember": "StaffMember" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/settings/page.tsx:L61 | neighbors=[page.tsx]
- "settings_page_tiercolors": "tierColors" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/settings/page.tsx:L97 | neighbors=[page.tsx]
- "slug_page_cartitem": "CartItem" | kind=code-symbol | source=rateme/src/app/(customer)/menu/[slug]/page.tsx:L46 | neighbors=[page.tsx]
- "slug_page_categories": "categories" | kind=code-symbol | source=rateme/src/app/(customer)/review/[slug]/page.tsx:L12 | neighbors=[page.tsx]
- "slug_page_customerfeedbackpage": "CustomerFeedbackPage()" | kind=code-symbol | source=rateme/src/app/(customer)/feedback/[slug]/page.tsx:L16 | neighbors=[page.tsx]
- "slug_page_feedbacktypes": "feedbackTypes" | kind=code-symbol | source=rateme/src/app/(customer)/feedback/[slug]/page.tsx:L9 | neighbors=[page.tsx]
- "slug_page_menucategory": "MenuCategory" | kind=code-symbol | source=rateme/src/app/(customer)/menu/[slug]/page.tsx:L26 | neighbors=[page.tsx]
- "slug_page_menuitem": "MenuItem" | kind=code-symbol | source=rateme/src/app/(customer)/menu/[slug]/page.tsx:L14 | neighbors=[page.tsx]
- "slug_page_menupagecontent": "MenuPageContent()" | kind=code-symbol | source=rateme/src/app/(customer)/menu/[slug]/page.tsx:L51 | neighbors=[page.tsx]
- "slug_page_publicmenupage": "PublicMenuPage()" | kind=code-symbol | source=rateme/src/app/(customer)/menu/[slug]/page.tsx:L577 | neighbors=[page.tsx]
- "slug_page_ratinglabels": "ratingLabels" | kind=code-symbol | source=rateme/src/app/(customer)/review/[slug]/page.tsx:L11 | neighbors=[page.tsx]
- "slug_page_restaurantinfo": "RestaurantInfo" | kind=code-symbol | source=rateme/src/app/(customer)/menu/[slug]/page.tsx:L35 | neighbors=[page.tsx]
- "slug_page_reviewpage": "ReviewPage()" | kind=code-symbol | source=rateme/src/app/(customer)/review/[slug]/page.tsx:L20 | neighbors=[page.tsx]
- "src_proxy_config": "config" | kind=code-symbol | source=rateme/src/proxy.ts:L14 | neighbors=[proxy.ts]
- "src_proxy_proxy": "proxy()" | kind=code-symbol | source=rateme/src/proxy.ts:L4 | neighbors=[proxy.ts]
- "staff_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/staff/page.tsx:L1 | neighbors=[StaffRedirectPage()]
- "staff_page_staffredirectpage": "StaffRedirectPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/staff/page.tsx:L6 | neighbors=[page.tsx]
- "test_db_route_get": "GET()" | kind=code-symbol | source=rateme/src/app/api/test-db/route.ts:L4 | neighbors=[route.ts]
- "logo_png": "App Logo" | kind=entity | source=rateme/public/logo.png
- "next_svg": "Next.js Logo" | kind=entity | source=rateme/public/next.svg
- "rateme_prisma_config": "prisma.config.ts" | kind=code-symbol | source=rateme/prisma.config.ts:L1
- "rateme_readme_md": "Project README" | kind=entity | source=rateme/README.md
- "vercel_svg": "Vercel Logo" | kind=entity | source=rateme/public/vercel.svg

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: D:\rating website\.graphify\description-instructions\batch-005.json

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
