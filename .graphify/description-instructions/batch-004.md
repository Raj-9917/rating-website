# Node Description Batch 5 of 7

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

- "auth_layout_metadata": "metadata" | kind=code-symbol | source=rateme/src/app/(auth)/layout.tsx:L3 | neighbors=[layout.tsx]
- "branches_page_branchesredirectpage": "BranchesRedirectPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/branches/page.tsx:L6 | neighbors=[page.tsx]
- "callback_route_get": "GET()" | kind=code-symbol | source=rateme/src/app/auth/callback/route.ts:L5 | neighbors=[route.ts]
- "customer_layout_customerlayout": "CustomerLayout()" | kind=code-symbol | source=rateme/src/app/(customer)/layout.tsx:L1 | neighbors=[layout.tsx]
- "dashboard_dashboard_client_layout_dashboardlayout": "DashboardLayout()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-client-layout.tsx:L50 | neighbors=[dashboard-client-layout.tsx]
- "dashboard_dashboard_client_layout_dashboardlayoutinner": "DashboardLayoutInner()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-client-layout.tsx:L58 | neighbors=[dashboard-client-layout.tsx]
- "dashboard_dashboard_client_layout_sidebaritem": "SidebarItem" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-client-layout.tsx:L30 | neighbors=[dashboard-client-layout.tsx]
- "dashboard_dashboard_client_layout_sidebaritems": "sidebarItems" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-client-layout.tsx:L37 | neighbors=[dashboard-client-layout.tsx]
- "dashboard_dashboard_context_dashboardcontext": "DashboardContext" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-context.tsx:L47 | neighbors=[dashboard-context.tsx]
- "dashboard_dashboard_context_dashboardcontexttype": "DashboardContextType" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard-context.tsx:L6 | neighbors=[dashboard-context.tsx]
- "dashboard_layout_dashboardlayout": "DashboardLayout()" | kind=code-symbol | source=rateme/src/app/(dashboard)/layout.tsx:L5 | neighbors=[layout.tsx]
- "dashboard_loading_dashboardloading": "DashboardLoading()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/loading.tsx:L10 | neighbors=[loading.tsx]
- "dashboard_page_dashboardpage": "DashboardPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/page.tsx:L3 | neighbors=[page.tsx]
- "feedback_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/feedback/page.tsx:L27 | neighbors=[page.tsx]
- "feedback_page_feedbackitem": "FeedbackItem" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/feedback/page.tsx:L16 | neighbors=[page.tsx]
- "feedback_page_feedbackpage": "FeedbackPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/feedback/page.tsx:L37 | neighbors=[page.tsx]
- "feedback_page_stagger": "stagger" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/feedback/page.tsx:L32 | neighbors=[page.tsx]
- "forgot_password_page_forgotpasswordpage": "ForgotPasswordPage()" | kind=code-symbol | source=rateme/src/app/(auth)/forgot-password/page.tsx:L10 | neighbors=[page.tsx]
- "lib_utils_getinitials": "getInitials()" | kind=code-symbol | source=rateme/src/lib/utils.ts:L45 | neighbors=[utils.ts]
- "lib_utils_haship": "hashIP()" | kind=code-symbol | source=rateme/src/lib/utils.ts:L34 | neighbors=[utils.ts]
- "lib_utils_plan_limits": "PLAN_LIMITS" | kind=code-symbol | source=rateme/src/lib/utils.ts:L75 | neighbors=[utils.ts]
- "lib_utils_slugify": "slugify()" | kind=code-symbol | source=rateme/src/lib/utils.ts:L17 | neighbors=[utils.ts]
- "lib_utils_timeago": "timeAgo()" | kind=code-symbol | source=rateme/src/lib/utils.ts:L54 | neighbors=[utils.ts]
- "lib_utils_truncate": "truncate()" | kind=code-symbol | source=rateme/src/lib/utils.ts:L70 | neighbors=[utils.ts]
- "login_page_loginpage": "LoginPage()" | kind=code-symbol | source=rateme/src/app/(auth)/login/page.tsx:L302 | neighbors=[page.tsx]
- "login_page_loginpagecontent": "LoginPageContent()" | kind=code-symbol | source=rateme/src/app/(auth)/login/page.tsx:L13 | neighbors=[page.tsx]
- "loyalty_page_loyaltyredirectpage": "LoyaltyRedirectPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/loyalty/page.tsx:L6 | neighbors=[page.tsx]
- "menu_page_category": "Category" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/menu/page.tsx:L45 | neighbors=[page.tsx]
- "menu_page_dietarytag": "DietaryTag()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/menu/page.tsx:L61 | neighbors=[page.tsx]
- "menu_page_fadeinup": "fadeInUp" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/menu/page.tsx:L51 | neighbors=[page.tsx]
- "menu_page_menuitem": "MenuItem" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/menu/page.tsx:L32 | neighbors=[page.tsx]
- "menu_page_menumanagementpage": "MenuManagementPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/menu/page.tsx:L86 | neighbors=[page.tsx]
- "menu_page_stagger": "stagger" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/menu/page.tsx:L55 | neighbors=[page.tsx]
- "ordernumber_page_order_statuses": "ORDER_STATUSES" | kind=code-symbol | source=rateme/src/app/(customer)/order/[orderNumber]/page.tsx:L23 | neighbors=[page.tsx]
- "ordernumber_page_orderdata": "OrderData" | kind=code-symbol | source=rateme/src/app/(customer)/order/[orderNumber]/page.tsx:L31 | neighbors=[page.tsx]
- "ordernumber_page_ordertrackingcontent": "OrderTrackingContent()" | kind=code-symbol | source=rateme/src/app/(customer)/order/[orderNumber]/page.tsx:L48 | neighbors=[page.tsx]
- "ordernumber_page_ordertrackingpage": "OrderTrackingPage()" | kind=code-symbol | source=rateme/src/app/(customer)/order/[orderNumber]/page.tsx:L327 | neighbors=[page.tsx]
- "orders_page_order": "Order" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/orders/page.tsx:L32 | neighbors=[page.tsx]
- "orders_page_orderitem": "OrderItem" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/orders/page.tsx:L26 | neighbors=[page.tsx]
- "orders_page_orderspage": "OrdersPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/orders/page.tsx:L53 | neighbors=[page.tsx]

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
