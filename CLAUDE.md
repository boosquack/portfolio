# Portfolio App

Next.js 16 (App Router, React 19) personal portfolio + blog, deployed to Vercel.

## Stack
- **Framework:** Next.js 16, React 19, TypeScript (strict)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`, not the v3 PostCSS plugin)
- **Animation:** `motion` (Framer Motion successor) — import from `motion/react`
- **Content:** MDX blog posts in `content/*.mdx`, compiled via `content-collections` (see `content-collections.ts`)
- **UI primitives:** Radix UI + local `src/components/ui/*` (shadcn-style, owned components)
- **Icons:** `lucide-react`
- **Package manager:** pnpm (pnpm-lock.yaml is the source of truth; package-lock.json is stale/unused)
- Path alias: `@/*` → `src/*`

## Structure
- `src/app/` — routes (`page.tsx` home, `blog/` listing + `blog/[slug]` posts)
- `src/components/section/` — homepage sections (hero/about/work/projects/hackathons/contact etc.)
- `src/components/magicui/` — animation-heavy leaf components (blur-fade, flickering-grid, dock)
- `src/data/resume.tsx` — single source of truth for resume/profile content
- `content/*.mdx` — blog posts

## Current effort: redesign branch
This branch is mid-redesign toward a minimal, creative-coder aesthetic (see `REDESIGN_PLAN.md` for the full checklist and rationale). Established conventions from that redesign — do not silently revert these:
- Fonts: Geist (sans) + Geist Mono (mono) + Source Serif 4 (serif headlines) via `next/font/google` — updated 2026-09-14 from the prior Inter/JetBrains Mono/Playfair Display convention per explicit user approval, to match the rachelchen.tech reference site's actual computed fonts. CSS variable names (`--font-sans`/`--font-mono`/`--font-serif`) are unchanged.
- Home hero (2026-12-06, explicit user request): layout, ambient pixel-cloud sky (`src/components/hero-sky.tsx`, `--sky-*` tokens) and display type follow the andreas.vision reference as a starting point to iterate from. Display headline font is Playfair Display italic (`--font-display`), the closest free match to that site's licensed TRJN DaVinci (its "w" is the same rounded shape; the looped h/p swashes are not available). The blue sky is a deliberate, approved exception to "minimal decorative color". First-visit word intro lives in `src/components/intro/`.
- Home layout (2026-12-06, explicit user request) mirrors andreas.vision end to end: floating pill nav + black CTA (`navbar.tsx`), work grid with case cards + tile wall (`section/work-section.tsx`), big-title Experience block (`section/experience-section.tsx`), signature footer (`footer.tsx`). White background and `--page-gutter` / `--surface` / `--ink-soft` tokens in `globals.css`. The user plans to customize from here.
- Preserve existing content/IA (`src/data/resume.tsx`, section order); this is a **Redesign - Preserve**, not a greenfield rebuild
- Minimal decorative color, generous whitespace, subtler/faster motion (0.3s, small blur/offset)
- Two-column desktop layout with sticky left-hand section labels
- Home Work section (`work-section.tsx`, 2026-12-07, explicit user request) follows andreas.vision's Work layout: one big rounded (28px) case card per project with the whole cover (no crop) and a black "View" pill, then small tag pills, a large title and a quiet context line, plus underlined external links. Full-bleed (not capped by `--page-gutter`'s 1264px) and pulled up under the hero with a negative `.work-section` margin so the first card peeks above the fold like andreas. Plain server markup under `.works` / `.study-*` in `globals.css`; the card is a `<Link scroll={false}>` into the case-study route. The earlier nam-dang.com pinned rail, hairline grid, ticks and the WebGL cover canvas (`work-covers-gl.ts`) were removed on purpose: do not bring them back unasked. On desktop (>=1200px, like andreas) the cards stack on the left (1.35fr) and a 2-column tile wall (`.works-wall`) sits on the right as in andreas; below that it stacks under the cards. Only the first 3 projects (`FEATURED`) get big cards, like the three highlighted works of the reference; the wall is for the user's own experiments and is currently filled with duplicate placeholder tiles (`WALL_TILES`, cycling through all projects' media in `work-section.tsx`), to be replaced with real experiments. Clips play only while visible (`auto-video.tsx`). Wheel easing stays in `smooth-scroll.tsx`; scroll sound (`src/lib/scroll-sound.ts`, `sound-toggle.tsx`) stays opt-in.
- Home page ends with a "Small talk" accordion (`small-talk-section.tsx`, modeled on andreas.vision's FAQ) above the footer. Its questions and answers live in `src/data/small-talk.tsx` and only use facts from `resume.tsx`; edit them there.
- Home hero scroll scene (2026-12-06, user request, modeled on andreas.vision): `hero-scene.tsx` wraps the hero in a `.hero-runway` (1.8 screens tall) with a sticky stage. Motion `useScroll` (no own scroll listener) writes `--p` (0..1) and `--out` (p/0.3) plus a `data-swapped` attribute (p >= 0.58) on `#hero`. The first headline's words rise and fade with `--out`; `hero-sky.tsx` reads `--p` each frame and contracts the sky into one pixel square that flies into the inline `.hero-slot` (`[data-hero-slot]`) between "Design" and "Engineer"; the second headline (`.hero-after`, copy is a placeholder: "Design [cloud] Engineer who builds AI products") types in on swap. The hero grass strip sinks out through the stage's bottom edge over the same 0.08 to 0.42 window (`--sink` in `.hero-grass`, stage is `overflow: clip`), so sky and grass leave together. Fully scroll-derived and reversible; reduced motion skips it. Keep `body{overflow-x:clip}` (not hidden) or sticky breaks.
- Hero kids (2026-12-06, user request, nostalgic Filipino summer reference): `pixel-kids.ts`, enabled by the `kids` prop on the hero `PixelGrass`. Five tiny chibi kids (big round 7x6 head, short limbs; one with glasses, one ponytail, one curly, a bowl cut) in sandos jog slowly (9 cells/s) along the ridge; two fly patchwork kites. There is a little story, decided by a deterministic simulation cached per canvas width (`simulate(cols)`, fixed script, modes run/tired/brake/wait/turn/stumble/fall/lie/sit/getup/dash): one kid is tired and falls behind (slow, droopy, sweat drop) then gets a second wind; one trips, face-plants in a dust puff, sits up crying, gets up and dashes to catch up; one brakes, turns back and waits beckoning, then pops a "!" and runs on with the others. No stored sprites: each kid is a skeleton (hip, torso, arms, legs with knees and elbows) rasterized per frame from generated poses (`runPose`, `standPose`, `sitPose`, `rotateForward`) that are blended so falls and get-ups are smooth. The sando and hair are cloth that trails left (the wind direction, whichever way the kid faces) and ripples; hair strands anchor at the back of the head. Kites sit up and behind the runner on a sagging quadratic string, with the ribbon tail streaming downwind. The whole show is a pure function of the clock (run, rest `PAUSE` s, repeat); not drawn under reduced motion. Kite pixels with y < 0 draw on a second canvas, `.pixel-grass-sky` (62 rows, on top of the hill via `bottom: 100%`), which is why `.hero-grass` uses `clip-path: inset(-320px 0 0 0)` instead of `overflow: hidden`. Kite height and distance are `length`/`elevation` per flyer in `FLYERS`; the kites can pass behind the lede on short viewports. Inspecting it: the grass loop pauses when its IntersectionObserver (threshold 0.15) sees the wrapper mostly off-screen, so do not CSS-scale `.hero-grass` to zoom; mirror the two canvases into a magnified overlay instead.
- Pixel grass (`pixel-grass.tsx`, user request 2026-12-06) is used twice: the footer hill and a shorter strip along the bottom of the home hero (`.hero-grass`, props `shade/crest/flowerScale/waitForIntro`). The hero is exactly one screen tall (`min-height: 100dvh`) so the works never show on first load. The hero sky now has clouds only along the top edge, scaled to 0.36 (`SKY_SCALE`, 8px cells) so they sit in proportion with the grass. The grass is inspired by baothiento.com but drawn procedurally (no assets or code copied from that site). Low-res 2D canvas scaled with `image-rendering: pixelated`, five greens from `--grass-0..4` (light and dark palettes in `globals.css`), wind + pointer ripple, hill rises once on first view, paused off-screen or in a hidden tab, static under reduced motion. The credit line is a child of it, so keep it clear of the fixed sound pill on mobile.
- Case studies (modeled on andreas.vision): clicking a Work cover or "Case study" opens `/work/[slug]` through an intercepting route (`src/app/@modal/(.)work/[slug]`) that plays the open sequence over the live home page (home shrinks to 80% inside `.site-frame`, the study slides up, then expands; see `src/lib/case-transition.ts`). A direct visit to `/work/[slug]` renders the same content as a plain page (`src/app/work/[slug]`). Content lives in `src/data/case-studies.tsx` (sections feed the left scroll guide, `case-rail.tsx`). The home page must stay inside `.site-frame` in `layout.tsx`, and nothing inside it may rely on `position: fixed` during the transition.
- **Hero scroll scene landing:** the clouds and the hero grass both dissolve cell by cell into the shrinking sky square (`hero-sky.tsx` publishes the square via `src/components/hero-cube.ts`; `pixel-grass.tsx` with the `dissolve` prop erodes with the same rule). Do not slide the grass down with CSS transforms. The square turns grass-green on the way, and `hero-perch.tsx` + `drawPerched` (pixel-kids.ts) seat three kids on D/E/I of the second headline and two kite flyers on the square. Running kids' kites use `stepKite` point-mass physics.

## Design/frontend skill (required reading before UI work)
`.agents/skills/design-taste-frontend/SKILL.md` is an anti-slop frontend skill (installed via `npx skills add`, tracked in `skills-lock.json`). It is **not** auto-loaded by Claude Code's native skill system — read it explicitly.

**Read that file before any change to layout, styling, motion, typography, color, or new sections/components.** It is not needed for pure logic/data/content-collections/config work.

Quick orientation (full detail lives in the file itself):
- Section 0: infer the design read (page kind, vibe, audience) before touching code — for this repo, default to "developer portfolio, minimal/editorial, redesign-preserve" unless told otherwise.
- Section 11 (Redesign Protocol): this repo is in **Preserve** mode — audit before changing, don't touch IA/nav labels/routes/form fields without approval.
- Section 4 + Section 9: bias-correction rules and banned "AI tells" (no em-dashes anywhere on the page, no AI-purple gradients, one accent color, one corner-radius system, hero must fit the viewport, etc.).
- Section 14: run the Final Pre-Flight Check before considering any frontend change done.

If a future task clearly falls outside this skill's scope (dashboards, data tables, multi-step forms — see Section 13), say so and skip it.

## Web research skills (reference-site cloning / audits)
Two MCP servers are configured for pulling in outside reference material (e.g. auditing a site to model the portfolio redesign after):
- **`playwright`** (`.mcp.json`, project scope) — real browser automation: navigate, click, screenshot a live reference site section by section. Requires one-time approval per machine (`claude` will prompt on startup).
- **`firecrawl`** (local scope only, `~/.claude.json`, not committed) — scrape/crawl/map/search sites into clean markdown/HTML at scale. `FIRECRAWL_API_KEY` is already configured locally; never commit a key into this repo.

`.agents/skills/firecrawl/SKILL.md` documents Firecrawl's full tool surface and when to reach for search vs. scrape vs. crawl vs. map vs. interact. Read it before a research/cloning task. Note: this project accesses Firecrawl through the **MCP tools**, not the separate `firecrawl-cli` — the CLI subcommands named in that file map 1:1 to the equivalent MCP tool calls.

Typical reference-site audit flow: `firecrawl map`/`crawl` to enumerate pages → `firecrawl scrape` key pages for structure/copy → `playwright` to visually inspect and screenshot layout, spacing, motion → feed findings into the Redesign Protocol (Section 11 of the design-taste-frontend skill) to decide what to borrow vs. discard.

## Commands
- `pnpm dev` — dev server
- `pnpm build` — production build (also compiles content-collections)
- `pnpm lint` / `pnpm lint:fix`
