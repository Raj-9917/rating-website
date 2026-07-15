# Node Description Batch 7 of 7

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

- "slug_page_refreshsvg": "RefreshSvg()" | kind=code-symbol | source=rateme/src/app/(customer)/review/[slug]/page.tsx:L96 | neighbors=[page.tsx]
- "slug_page_restaurantinfo": "RestaurantInfo" | kind=code-symbol | source=rateme/src/app/(customer)/menu/[slug]/page.tsx:L58 | neighbors=[page.tsx]
- "slug_page_revealanimation": "revealAnimation" | kind=code-symbol | source=rateme/src/app/(customer)/menu/[slug]/page.tsx:L74 | neighbors=[page.tsx]
- "slug_page_reviewpage": "ReviewPage()" | kind=code-symbol | source=rateme/src/app/(customer)/review/[slug]/page.tsx:L164 | neighbors=[page.tsx]
- "slug_page_sendsvg": "SendSvg()" | kind=code-symbol | source=rateme/src/app/(customer)/review/[slug]/page.tsx:L66 | neighbors=[page.tsx]
- "slug_page_sparklessvg": "SparklesSvg()" | kind=code-symbol | source=rateme/src/app/(customer)/review/[slug]/page.tsx:L38 | neighbors=[page.tsx]
- "slug_page_starsvg": "StarSvg()" | kind=code-symbol | source=rateme/src/app/(customer)/review/[slug]/page.tsx:L10 | neighbors=[page.tsx]
- "slug_page_thumbsupsvg": "ThumbsUpSvg()" | kind=code-symbol | source=rateme/src/app/(customer)/review/[slug]/page.tsx:L52 | neighbors=[page.tsx]
- "src_proxy_config": "config" | kind=code-symbol | source=rateme/src/proxy.ts:L13 | neighbors=[proxy.ts]
- "src_proxy_proxy": "proxy()" | kind=code-symbol | source=rateme/src/proxy.ts:L4 | neighbors=[proxy.ts]
- "staff_page_staffredirectpage": "StaffRedirectPage()" | kind=code-symbol | source=rateme/src/app/(dashboard)/dashboard/staff/page.tsx:L6 | neighbors=[page.tsx]
- "test_db_route_get": "GET()" | kind=code-symbol | source=rateme/src/app/api/test-db/route.ts:L6 | neighbors=[route.ts]
- "ui_skeleton_skeleton": "Skeleton()" | kind=code-symbol | source=rateme/src/components/ui/skeleton.tsx:L3 | neighbors=[skeleton.tsx]
- "ui_skeleton_skeletoncard": "SkeletonCard()" | kind=code-symbol | source=rateme/src/components/ui/skeleton.tsx:L38 | neighbors=[skeleton.tsx]
- "logo_png": "App Logo" | kind=entity | source=rateme/public/logo.png
- "next_svg": "Next.js Logo" | kind=entity | source=rateme/public/next.svg
- "rateme_readme_md": "Project README" | kind=entity | source=rateme/README.md
- "vercel_svg": "Vercel Logo" | kind=entity | source=rateme/public/vercel.svg

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: D:\rating website\.graphify\description-instructions\batch-006.json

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
