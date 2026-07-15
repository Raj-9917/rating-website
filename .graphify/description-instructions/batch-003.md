# Node Description Batch 4 of 7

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

- "test_db_route": "route.ts" | kind=code-symbol | source=rateme/src/app/api/test-db/route.ts:L1 | neighbors=[daf791a Initial commit, GET()]
- "actions_dashboard_formatrelativetime": "formatRelativeTime()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L36 | neighbors=[dashboard.ts]
- "actions_dashboard_getlastorderbyphoneorordernumber": "getLastOrderByPhoneOrOrderNumber()" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L1589 | neighbors=[dashboard.ts]
- "actions_dashboard_qrbranding": "QRBranding" | kind=code-symbol | source=rateme/src/app/actions/dashboard.ts:L31 | neighbors=[dashboard.ts]
- "ai_insights_page_aiinsightspage": "AIInsightsPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/ai-insights/page.tsx:L36 | neighbors=[page.tsx]
- "ai_insights_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/ai-insights/page.tsx:L26 | neighbors=[page.tsx]
- "ai_insights_page_reviewitem": "ReviewItem" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/ai-insights/page.tsx:L15 | neighbors=[page.tsx]
- "ai_insights_page_stagger": "stagger" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/ai-insights/page.tsx:L31 | neighbors=[page.tsx]
- "analytics_page_analyticsdata": "AnalyticsData" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/analytics/page.tsx:L39 | neighbors=[page.tsx]
- "analytics_page_analyticspage": "AnalyticsPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/analytics/page.tsx:L52 | neighbors=[page.tsx]
- "analytics_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/analytics/page.tsx:L29 | neighbors=[page.tsx]
- "analytics_page_stagger": "stagger" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/analytics/page.tsx:L34 | neighbors=[page.tsx]
- "app_layout_inter": "inter" | kind=code-symbol | source=rateme/src/app/layout.tsx:L5 | neighbors=[layout.tsx]
- "app_layout_jetbrainsmono": "jetbrainsMono" | kind=code-symbol | source=rateme/src/app/layout.tsx:L17 | neighbors=[layout.tsx]
- "app_layout_metadata": "metadata" | kind=code-symbol | source=rateme/src/app/layout.tsx:L4 | neighbors=[layout.tsx]
- "app_layout_outfit": "outfit" | kind=code-symbol | source=rateme/src/app/layout.tsx:L11 | neighbors=[layout.tsx]
- "app_layout_rootlayout": "RootLayout()" | kind=code-symbol | source=rateme/src/app/layout.tsx:L52 | neighbors=[layout.tsx]
- "app_layout_viewport": "viewport" | kind=code-symbol | source=rateme/src/app/layout.tsx:L43 | neighbors=[layout.tsx]
- "app_page_accessmodelsection": "AccessModelSection()" | kind=code-symbol | source=rateme/src/app/page.tsx:L426 | neighbors=[page.tsx]
- "app_page_analyticsshowcase": "AnalyticsShowcase()" | kind=code-symbol | source=rateme/src/app/page.tsx:L509 | neighbors=[page.tsx]
- "app_page_ctasection": "CTASection()" | kind=code-symbol | source=rateme/src/app/page.tsx:L500 | neighbors=[page.tsx]
- "app_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/page.tsx:L28 | neighbors=[page.tsx]
- "app_page_featuressection": "FeaturesSection()" | kind=code-symbol | source=rateme/src/app/page.tsx:L290 | neighbors=[page.tsx]
- "app_page_footer": "Footer()" | kind=code-symbol | source=rateme/src/app/page.tsx:L534 | neighbors=[page.tsx]
- "app_page_herosection": "HeroSection()" | kind=code-symbol | source=rateme/src/app/page.tsx:L152 | neighbors=[page.tsx]
- "app_page_homepage": "HomePage()" | kind=code-symbol | source=rateme/src/app/page.tsx:L601 | neighbors=[page.tsx]
- "app_page_iconarrowright": "IconArrowRight()" | kind=code-symbol | source=rateme/src/app/page.tsx:L17 | neighbors=[page.tsx]
- "app_page_iconcheck": "IconCheck()" | kind=code-symbol | source=rateme/src/app/page.tsx:L9 | neighbors=[page.tsx]
- "app_page_iconmenu": "IconMenu()" | kind=code-symbol | source=rateme/src/app/page.tsx:L51 | neighbors=[page.tsx]
- "app_page_iconqr": "IconQR()" | kind=code-symbol | source=rateme/src/app/page.tsx:L26 | neighbors=[page.tsx]
- "app_page_iconsparkles": "IconSparkles()" | kind=code-symbol | source=rateme/src/app/page.tsx:L61 | neighbors=[page.tsx]
- "app_page_iconx": "IconX()" | kind=code-symbol | source=rateme/src/app/page.tsx:L42 | neighbors=[page.tsx]
- "app_page_navbar": "Navbar()" | kind=code-symbol | source=rateme/src/app/page.tsx:L85 | neighbors=[page.tsx]
- "app_page_plans": "plans" | kind=code-symbol | source=rateme/src/app/page.tsx:L621 | neighbors=[page.tsx]
- "app_page_pricingsection": "PricingSection()" | kind=code-symbol | source=rateme/src/app/page.tsx:L680 | neighbors=[page.tsx]
- "app_page_revealanimation": "revealAnimation" | kind=code-symbol | source=rateme/src/app/page.tsx:L70 | neighbors=[page.tsx]
- "app_page_staggercontainer": "staggerContainer" | kind=code-symbol | source=rateme/src/app/page.tsx:L33 | neighbors=[page.tsx]
- "app_page_testimonials": "testimonials" | kind=code-symbol | source=rateme/src/app/page.tsx:L824 | neighbors=[page.tsx]
- "app_page_testimonialssection": "TestimonialsSection()" | kind=code-symbol | source=rateme/src/app/page.tsx:L848 | neighbors=[page.tsx]
- "auth_layout_authlayout": "AuthLayout()" | kind=code-symbol | source=rateme/src/app/(auth)/layout.tsx:L8 | neighbors=[layout.tsx]

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: D:\rating website\.graphify\description-instructions\batch-003.json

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
