# Node Description Batch 6 of 7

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

- "overview_page_customtooltip": "CustomTooltip()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/overview/page.tsx:L42 | neighbors=[page.tsx]
- "overview_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/overview/page.tsx:L63 | neighbors=[page.tsx]
- "overview_page_overviewdata": "OverviewData" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/overview/page.tsx:L73 | neighbors=[page.tsx]
- "overview_page_overviewpage": "OverviewPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/overview/page.tsx:L81 | neighbors=[page.tsx]
- "overview_page_parsenumberstring": "parseNumberString()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/overview/page.tsx:L74 | neighbors=[page.tsx]
- "overview_page_staggercontainer": "staggerContainer" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/overview/page.tsx:L68 | neighbors=[page.tsx]
- "qr_codes_page_buildqrtargeturl": "buildQRTargetUrl()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/qr-codes/page.tsx:L61 | neighbors=[page.tsx]
- "qr_codes_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/qr-codes/page.tsx:L56 | neighbors=[page.tsx]
- "qr_codes_page_qrcodedata": "QRCodeData" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/qr-codes/page.tsx:L36 | neighbors=[page.tsx]
- "qr_codes_page_qrcodespage": "QRCodesPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/qr-codes/page.tsx:L84 | neighbors=[page.tsx]
- "qr_codes_page_typeconfig": "typeConfig" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/qr-codes/page.tsx:L49 | neighbors=[page.tsx]
- "rateme_claude_md": "Rateme Claude MD Link" | kind=entity | source=rateme/CLAUDE.md | neighbors=[Next.js Agent Rules]
- "rateme_eslint_config_eslintconfig": "eslintConfig" | kind=code-symbol | source=rateme/eslint.config.mjs:L5 | neighbors=[eslint.config.mjs]
- "rateme_postcss_config_config": "config" | kind=code-symbol | source=rateme/postcss.config.mjs:L1 | neighbors=[postcss.config.mjs]
- "register_page_accounttype": "AccountType" | kind=code-symbol | source=rateme/src/app/(auth)/register/page.tsx:L12 | neighbors=[page.tsx]
- "register_page_registerpage": "RegisterPage()" | kind=code-symbol | source=rateme/src/app/(auth)/register/page.tsx:L14 | neighbors=[page.tsx]
- "reviews_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/reviews/page.tsx:L48 | neighbors=[page.tsx]
- "reviews_page_review": "Review" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/reviews/page.tsx:L29 | neighbors=[page.tsx]
- "reviews_page_reviewspage": "ReviewsPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/reviews/page.tsx:L53 | neighbors=[page.tsx]
- "root_claude_md": "Root Claude MD Rules" | kind=entity | source=CLAUDE.md | neighbors=[Next.js Agent Rules]
- "settings_page_branchdata": "BranchData" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/settings/page.tsx:L55 | neighbors=[page.tsx]
- "settings_page_customerloyalty": "CustomerLoyalty" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/settings/page.tsx:L79 | neighbors=[page.tsx]
- "settings_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/settings/page.tsx:L49 | neighbors=[page.tsx]
- "settings_page_loyaltyreward": "LoyaltyReward" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/settings/page.tsx:L92 | neighbors=[page.tsx]
- "settings_page_settingspage": "SettingsPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/settings/page.tsx:L107 | neighbors=[page.tsx]
- "settings_page_staffmember": "StaffMember" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/settings/page.tsx:L64 | neighbors=[page.tsx]
- "settings_page_tiercolors": "tierColors" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/settings/page.tsx:L100 | neighbors=[page.tsx]
- "slug_page_cartitem": "CartItem" | kind=code-symbol | source=rateme/src/app/(customer)/menu/[slug]/page.tsx:L69 | neighbors=[page.tsx]
- "slug_page_categories": "categories" | kind=code-symbol | source=rateme/src/app/(customer)/review/[slug]/page.tsx:L111 | neighbors=[page.tsx]
- "slug_page_checksvg": "CheckSvg()" | kind=code-symbol | source=rateme/src/app/(customer)/review/[slug]/page.tsx:L24 | neighbors=[page.tsx]
- "slug_page_chevronrightsvg": "ChevronRightSvg()" | kind=code-symbol | source=rateme/src/app/(customer)/feedback/[slug]/page.tsx:L22 | neighbors=[page.tsx]
- "slug_page_customerfeedbackpage": "CustomerFeedbackPage()" | kind=code-symbol | source=rateme/src/app/(customer)/feedback/[slug]/page.tsx:L98 | neighbors=[page.tsx]
- "slug_page_editsvg": "EditSvg()" | kind=code-symbol | source=rateme/src/app/(customer)/review/[slug]/page.tsx:L81 | neighbors=[page.tsx]
- "slug_page_feedbacktypes": "feedbackTypes" | kind=code-symbol | source=rateme/src/app/(customer)/feedback/[slug]/page.tsx:L36 | neighbors=[page.tsx]
- "slug_page_menucategory": "MenuCategory" | kind=code-symbol | source=rateme/src/app/(customer)/menu/[slug]/page.tsx:L52 | neighbors=[page.tsx]
- "slug_page_menuitem": "MenuItem" | kind=code-symbol | source=rateme/src/app/(customer)/menu/[slug]/page.tsx:L40 | neighbors=[page.tsx]
- "slug_page_menupagecontent": "MenuPageContent()" | kind=code-symbol | source=rateme/src/app/(customer)/menu/[slug]/page.tsx:L86 | neighbors=[page.tsx]
- "slug_page_plateicon": "PlateIcon()" | kind=code-symbol | source=rateme/src/app/(customer)/menu/[slug]/page.tsx:L31 | neighbors=[page.tsx]
- "slug_page_publicmenupage": "PublicMenuPage()" | kind=code-symbol | source=rateme/src/app/(customer)/menu/[slug]/page.tsx:L875 | neighbors=[page.tsx]
- "slug_page_ratinglabels": "ratingLabels" | kind=code-symbol | source=rateme/src/app/(customer)/review/[slug]/page.tsx:L110 | neighbors=[page.tsx]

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
