# Node Description Batch 5 of 6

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

- "lib_utils_generateshortcode": "generateShortCode()" | kind=code-symbol | source=rateme/src/lib/utils.ts:L25 | neighbors=[utils.ts]
- "lib_utils_getinitials": "getInitials()" | kind=code-symbol | source=rateme/src/lib/utils.ts:L45 | neighbors=[utils.ts]
- "lib_utils_haship": "hashIP()" | kind=code-symbol | source=rateme/src/lib/utils.ts:L34 | neighbors=[utils.ts]
- "lib_utils_plan_limits": "PLAN_LIMITS" | kind=code-symbol | source=rateme/src/lib/utils.ts:L75 | neighbors=[utils.ts]
- "lib_utils_slugify": "slugify()" | kind=code-symbol | source=rateme/src/lib/utils.ts:L17 | neighbors=[utils.ts]
- "lib_utils_timeago": "timeAgo()" | kind=code-symbol | source=rateme/src/lib/utils.ts:L54 | neighbors=[utils.ts]
- "lib_utils_truncate": "truncate()" | kind=code-symbol | source=rateme/src/lib/utils.ts:L70 | neighbors=[utils.ts]
- "login_page_loginpage": "LoginPage()" | kind=code-symbol | source=rateme/src/app/(auth)/login/page.tsx:L302 | neighbors=[page.tsx]
- "login_page_loginpagecontent": "LoginPageContent()" | kind=code-symbol | source=rateme/src/app/(auth)/login/page.tsx:L13 | neighbors=[page.tsx]
- "loyalty_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/loyalty/page.tsx:L1 | neighbors=[LoyaltyRedirectPage()]
- "loyalty_page_loyaltyredirectpage": "LoyaltyRedirectPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/loyalty/page.tsx:L6 | neighbors=[page.tsx]
- "menu_page_category": "Category" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/menu/page.tsx:L38 | neighbors=[page.tsx]
- "menu_page_dietarytag": "DietaryTag()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/menu/page.tsx:L54 | neighbors=[page.tsx]
- "menu_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/menu/page.tsx:L44 | neighbors=[page.tsx]
- "menu_page_menuitem": "MenuItem" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/menu/page.tsx:L25 | neighbors=[page.tsx]
- "menu_page_menumanagementpage": "MenuManagementPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/menu/page.tsx:L79 | neighbors=[page.tsx]
- "menu_page_stagger": "stagger" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/menu/page.tsx:L48 | neighbors=[page.tsx]
- "orders_page_order": "Order" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/orders/page.tsx:L26 | neighbors=[page.tsx]
- "orders_page_orderitem": "OrderItem" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/orders/page.tsx:L20 | neighbors=[page.tsx]
- "orders_page_orderspage": "OrdersPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/orders/page.tsx:L47 | neighbors=[page.tsx]
- "overview_page_customtooltip": "CustomTooltip()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/overview/page.tsx:L51 | neighbors=[page.tsx]
- "overview_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/overview/page.tsx:L36 | neighbors=[page.tsx]
- "overview_page_overviewdata": "OverviewData" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/overview/page.tsx:L67 | neighbors=[page.tsx]
- "overview_page_overviewpage": "OverviewPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/overview/page.tsx:L102 | neighbors=[page.tsx]
- "overview_page_staggercontainer": "staggerContainer" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/overview/page.tsx:L41 | neighbors=[page.tsx]
- "prisma_seed_adapter": "adapter" | kind=code-symbol | source=rateme/prisma/seed.js:L19 | neighbors=[seed.js]
- "prisma_seed_crypto": "crypto" | kind=code-symbol | source=rateme/prisma/seed.js:L6 | neighbors=[seed.js]
- "prisma_seed_pool": "{ Pool }" | kind=code-symbol | source=rateme/prisma/seed.js:L5 | neighbors=[seed.js]
- "prisma_seed_prisma": "prisma" | kind=code-symbol | source=rateme/prisma/seed.js:L20 | neighbors=[seed.js]
- "prisma_seed_prismaclient": "{ PrismaClient }" | kind=code-symbol | source=rateme/prisma/seed.js:L3 | neighbors=[seed.js]
- "prisma_seed_prismapg": "{ PrismaPg }" | kind=code-symbol | source=rateme/prisma/seed.js:L4 | neighbors=[seed.js]
- "qr_codes_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/qr-codes/page.tsx:L51 | neighbors=[page.tsx]
- "qr_codes_page_qrcodedata": "QRCodeData" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/qr-codes/page.tsx:L31 | neighbors=[page.tsx]
- "qr_codes_page_qrcodespage": "QRCodesPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/qr-codes/page.tsx:L56 | neighbors=[page.tsx]
- "qr_codes_page_typeconfig": "typeConfig" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/qr-codes/page.tsx:L44 | neighbors=[page.tsx]
- "rateme_claude_md": "Rateme Claude MD Link" | kind=entity | source=rateme/CLAUDE.md | neighbors=[Next.js Agent Rules]
- "rateme_eslint_config": "eslint.config.mjs" | kind=code-symbol | source=rateme/eslint.config.mjs:L1 | neighbors=[eslintConfig]
- "rateme_eslint_config_eslintconfig": "eslintConfig" | kind=code-symbol | source=rateme/eslint.config.mjs:L5 | neighbors=[eslint.config.mjs]
- "rateme_next_config": "next.config.ts" | kind=code-symbol | source=rateme/next.config.ts:L1 | neighbors=[nextConfig]
- "rateme_next_config_nextconfig": "nextConfig" | kind=code-symbol | source=rateme/next.config.ts:L4 | neighbors=[next.config.ts]

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: D:\rating website\.graphify\description-instructions\batch-004.json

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
