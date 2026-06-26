# Node Description Batch 4 of 6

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

- "app_layout_outfit": "outfit" | kind=code-symbol | source=rateme/src/app/layout.tsx:L11 | neighbors=[layout.tsx]
- "app_layout_rootlayout": "RootLayout()" | kind=code-symbol | source=rateme/src/app/layout.tsx:L71 | neighbors=[layout.tsx]
- "app_layout_viewport": "viewport" | kind=code-symbol | source=rateme/src/app/layout.tsx:L62 | neighbors=[layout.tsx]
- "app_page_analyticsshowcase": "AnalyticsShowcase()" | kind=code-symbol | source=rateme/src/app/page.tsx:L509 | neighbors=[page.tsx]
- "app_page_ctasection": "CTASection()" | kind=code-symbol | source=rateme/src/app/page.tsx:L893 | neighbors=[page.tsx]
- "app_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/page.tsx:L28 | neighbors=[page.tsx]
- "app_page_featuressection": "FeaturesSection()" | kind=code-symbol | source=rateme/src/app/page.tsx:L348 | neighbors=[page.tsx]
- "app_page_footer": "Footer()" | kind=code-symbol | source=rateme/src/app/page.tsx:L930 | neighbors=[page.tsx]
- "app_page_herosection": "HeroSection()" | kind=code-symbol | source=rateme/src/app/page.tsx:L130 | neighbors=[page.tsx]
- "app_page_homepage": "HomePage()" | kind=code-symbol | source=rateme/src/app/page.tsx:L961 | neighbors=[page.tsx]
- "app_page_navbar": "Navbar()" | kind=code-symbol | source=rateme/src/app/page.tsx:L45 | neighbors=[page.tsx]
- "app_page_plans": "plans" | kind=code-symbol | source=rateme/src/app/page.tsx:L621 | neighbors=[page.tsx]
- "app_page_pricingsection": "PricingSection()" | kind=code-symbol | source=rateme/src/app/page.tsx:L680 | neighbors=[page.tsx]
- "app_page_staggercontainer": "staggerContainer" | kind=code-symbol | source=rateme/src/app/page.tsx:L33 | neighbors=[page.tsx]
- "app_page_testimonials": "testimonials" | kind=code-symbol | source=rateme/src/app/page.tsx:L824 | neighbors=[page.tsx]
- "app_page_testimonialssection": "TestimonialsSection()" | kind=code-symbol | source=rateme/src/app/page.tsx:L848 | neighbors=[page.tsx]
- "auth_layout_authlayout": "AuthLayout()" | kind=code-symbol | source=rateme/src/app/(auth)/layout.tsx:L8 | neighbors=[layout.tsx]
- "auth_layout_metadata": "metadata" | kind=code-symbol | source=rateme/src/app/(auth)/layout.tsx:L3 | neighbors=[layout.tsx]
- "branches_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/branches/page.tsx:L1 | neighbors=[BranchesRedirectPage()]
- "branches_page_branchesredirectpage": "BranchesRedirectPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/branches/page.tsx:L6 | neighbors=[page.tsx]
- "callback_route_get": "GET()" | kind=code-symbol | source=rateme/src/app/auth/callback/route.ts:L4 | neighbors=[route.ts]
- "customer_layout": "layout.tsx" | kind=code-symbol | source=rateme/src/app/(customer)/layout.tsx:L1 | neighbors=[CustomerLayout()]
- "customer_layout_customerlayout": "CustomerLayout()" | kind=code-symbol | source=rateme/src/app/(customer)/layout.tsx:L1 | neighbors=[layout.tsx]
- "dashboard_dashboard_client_layout_dashboardlayout": "DashboardLayout()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-client-layout.tsx:L50 | neighbors=[dashboard-client-layout.tsx]
- "dashboard_dashboard_client_layout_dashboardlayoutinner": "DashboardLayoutInner()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-client-layout.tsx:L58 | neighbors=[dashboard-client-layout.tsx]
- "dashboard_dashboard_client_layout_sidebaritem": "SidebarItem" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-client-layout.tsx:L30 | neighbors=[dashboard-client-layout.tsx]
- "dashboard_dashboard_client_layout_sidebaritems": "sidebarItems" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-client-layout.tsx:L37 | neighbors=[dashboard-client-layout.tsx]
- "dashboard_dashboard_context_dashboardcontext": "DashboardContext" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-context.tsx:L47 | neighbors=[dashboard-context.tsx]
- "dashboard_dashboard_context_dashboardcontexttype": "DashboardContextType" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-context.tsx:L6 | neighbors=[dashboard-context.tsx]
- "dashboard_layout_dashboardlayout": "DashboardLayout()" | kind=code-symbol | source=rateme/src/app/(dashboard)/layout.tsx:L5 | neighbors=[layout.tsx]
- "dashboard_loading": "loading.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/loading.tsx:L1 | neighbors=[DashboardLoading()]
- "dashboard_loading_dashboardloading": "DashboardLoading()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/loading.tsx:L5 | neighbors=[loading.tsx]
- "dashboard_page": "page.tsx" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/page.tsx:L1 | neighbors=[DashboardPage()]
- "dashboard_page_dashboardpage": "DashboardPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/page.tsx:L3 | neighbors=[page.tsx]
- "feedback_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/feedback/page.tsx:L21 | neighbors=[page.tsx]
- "feedback_page_feedbackitem": "FeedbackItem" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/feedback/page.tsx:L10 | neighbors=[page.tsx]
- "feedback_page_feedbackpage": "FeedbackPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/feedback/page.tsx:L31 | neighbors=[page.tsx]
- "feedback_page_stagger": "stagger" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/feedback/page.tsx:L26 | neighbors=[page.tsx]
- "forgot_password_page_forgotpasswordpage": "ForgotPasswordPage()" | kind=code-symbol | source=rateme/src/app/(auth)/forgot-password/page.tsx:L10 | neighbors=[page.tsx]
- "lib_prisma_globalforprisma": "globalForPrisma" | kind=code-symbol | source=rateme/src/lib/prisma.ts:L5 | neighbors=[prisma.ts]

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
