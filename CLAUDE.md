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
- Home Work section (`work-section.tsx`, 2026-12-07, explicit user request) now follows kushbothra.com's home, replacing the earlier andreas.vision layout: a handwritten label over a big serif title ("Featured Works", then "Experiments"), a yellow note, a two column project list (8:5 image, then date, title and a two line blurb; tags show on hover; the project status is the yellow sticker), and an Experiments belt (`experiments-belt.tsx`) of folder-tab tiles that slides sideways as the page scrolls through Motion's `useScroll` (no own scroll listener, static under reduced motion). Fonts and styles live in `section-fonts.ts` and the FEATURED WORKS + EXPERIMENTS block of `globals.css`. The belt tiles are placeholders cycling the projects' media (`BELT_TILES`); replace them with real experiments. "View all experiments" links to GitHub for now. Both titles and each project card play the reference's scroll reveal once (`reveal.tsx`: letters rise in one by one, the image uncovers top to bottom over 1s, then date, title and blurb fade in; IntersectionObserver, static under reduced motion). The WebGL covers and tile wall must not return unasked.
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

## Case studies
- Content lives in `src/data/case-studies.tsx` (`CASE_OVERRIDES`, keyed by slug); Naya's is in `src/data/case-naya.ts`. Rendered by `src/components/case/case-content.tsx`, styled by the CASE STUDY BLOCKS section of `globals.css`.
- Block kinds beyond text: `steps`, `tradeoffs` (considered / chose / why), `cards`, `palette` (proportion bar + legend), `specimen` (real fonts via `case-fonts.ts`, loaded only there), `flow` (diagram lanes built in markup), `slots` (screenshots).
- Screenshot slots show a dashed placeholder until the file exists at `public/<src>` (e.g. `public/naya/app-home.png`), then swap to the image automatically. No code change needed.
- Case copy rules: no em dashes, qualitative claims only unless a figure is real, never invent usage or scores.

## Hero text setup
- The opening headline follows kushbothra.com: "hey folks!" (handwritten), "I'm Josh [photo], a designer who became a builder somewhere [pinwheel] along the way.", two rows of colour chips with pattern tiles, and the PSC'26 award line. All of it lives in `src/components/hero-bits.tsx` and `page.tsx`; styles are the HERO TEXT SETUP block at the end of `globals.css`.
- The chip colours (yellow, green, blue, red) are a deliberate exception to the one-accent rule, requested by the owner. They fade with `--out` and are hidden once the second headline types in; the scroll scene underneath is unchanged.
- Portrait is `public/josh-avatar.jpg`. Award wording is the owner's; keep it matching the trophy.
- Cursor (`cursor-follow.tsx`, 2026-12-13, follows ameliazhang.vercel.app at the owner's request, replacing the kushbothra "You" dot): a 14px see-through dot that stretches into a paper-white pill over `data-cursor` elements, showing that label as written ("View Project" on work cards). Hidden until the first mouse move and on touch screens.


### Text reveal (from kushbothra.com)
- Hero headline words rise from a mask (`.hero-before .intro-word` clip + `hero-word-rise`, 1.1s expo-out, 1.4em travel). The second line starts 100ms after the first (`:nth-of-type(n+9)`). Plays on every home load; the first-visit pixel intro still drives `.hero-after`.
- Section heads (`.kw-head` wrapped in `Reveal`) stagger: handwritten label, then title letters (150ms + 35ms each), then note / "View all experiments" at 650ms.

### Experiments belt (kushbothra.com, ported from its source)
- `experiments-belt.tsx` is time-driven, not scroll-driven: while on screen it advances one tile per 2.6s with an eased step (28% linear drift + 72% cosine ease), tiles toward the right edge lag the left ones by up to 0.9s, the row loops forever (tiles repeated to fill the screen) and can be dragged. Pauses off screen, on keyboard focus and while dragging; static and hand-scrollable under reduced motion. rAF only, no scroll listener.
- Heading letters stagger at 20ms each, like the reference.

### Hero chip palette
- Chips and tiles use the site's soft palette, not the reference's primaries: sage (Product Engineering, white flower on leaves tile), orchid (Prototyping, crescent moon with circling stars tile), butter (Design Systems, dots tile), sky blue (Apps, eye tile). Ink text on all of them. Hero words have 0.16em extra word spacing, and the photo and pinwheel have real spaces around them, like the reference.

### Hero centring (Firefox)
- Firefox once placed the hero about 52px left of the screen centre (nav stayed centred). The stage, `.hero-copy`, `.hero-display` and `.hero-before` are now explicit full-width `minmax(0, 1fr)` tracks with `text-align: center`, not shrink-to-fit grid items centred with `justify-items`/`justify-self`. Keep it that way; do not go back to centring these with shrink-to-fit boxes. (HERO CENTRING block at the end of globals.css.)

## About block (home, ported from kushbothra.com #about)
- Home order is now: hero, Featured Works, About (`section#about`), Experiments, small talk. The standalone Experience section was removed from `page.tsx` (`experience-section.tsx` is left unused); `work-section.tsx` exports `FeaturedWorks` and `Experiments` separately.
- `about-section.tsx`: a floating vertical rail of tabs (Bio / Story / Work, role=tablist, arrow keys, "YOU" cursor on the open one) beside one selection frame (corner handles) holding the text on the left and the collage on the right; the rail turns horizontal and the frame stacks below 900px. `about-words.tsx`: headline whose two slots swap words every 4s (second slot 2s behind), each word with a design tool or devtools look; timers only run on screen and not under reduced motion. `about-collage.tsx`: two columns drifting in opposite directions at 40px/s via rAF (no scroll listener), pause on hover/focus/off screen, draggable, static under reduced motion.
- Copy and tiles live in `src/data/about.ts` (draft text, edit freely) and `DATA.work` / `DATA.education` feed the Work tab. CSS is the ABOUT block at the end of `globals.css` (`.ab-*`, `.sw-*`). Beware: `.sw-line` sets `margin:0`, so overrides need `.sw-line.ab-head`.
- The headline word effects (`about-words.tsx` + the `.sw-*` block) are a direct port of the reference's CSS: em units, 40px max via `cqw`, in/out blur-rise 0.6s/0.45s, dress animations delayed 0.35s (tag 0.6s), looks select / keys / redline / inspect / diff / pixel with the reference's colours. Do not restyle them from memory; compare against kushbothra.com. A full-bleed hairline (`.ab::before`) sits ~40px under Featured Works, then a ~220px gap before the frame; Experiments gets the same gap with no line.

## Himmel case study
- Content: `src/data/case-himmel.ts` (same shape as `case-naya.ts`), registered in `CASE_OVERRIDES` in `src/data/case-studies.tsx`. Screens are the Figma mockups at `public/himmel/*.png` (375x812, 1x, placeholder copy) and the cover is `public/himmel-cover.png`, composed from them.
- Role claim is design only (look, scrapbook system, how the AI surfaces). The AI pipeline in the public repo was committed by teammates, so the AI section describes it as the team's work. Keep it that way unless that changes.
- Facts come from the Himmel repo (README, `docs/DESIGN.md`, ADRs, `apps/web/src/ai`, `eval/`). No scores or usage numbers; do not add any without a source.
- Case blocks added for it: `links` (outbound links) and `specimen` faces `himmel-script|serif|sans` (fonts in `case-fonts.ts`, loaded only for the specimen block).
- `public/himmel-cover.svg` is the old placeholder and is no longer referenced.

## noot case study
- Content: `src/data/case-noot.ts`; media in `public/noot/` (cover, one clip + poster per section). `public/videos/noot-walkthrough.mp4` is the home card.
- noot, Camiguin Trip and latag use the same full-page rail layout as Naya and Himmel (2026-12-13, owner request: no grey surround or modal-like sheet). Do not set `layout: "experiment"` on them again unasked. `case-clip.tsx` panels still grow in on scroll.
- Framed as the owner's solo project (2026-12-11, owner request: no "redesign/study" wording, no tool credit on the page). No reference link on the page (owner removed it 2026-12-11); do not re-add it unasked. Do not claim a team, users, shipping or React: the demo is a single HTML page on sample data.

## Camiguin Trip case study
- Content: `src/data/case-camiguin.ts` (rail layout, like noot); media in `public/camiguin/` (cover, three 8:5 clips with posters, two stills).
- It is a prototype for an upcoming trip. Do not claim syncing, offline/PWA, live data or bookings that are not made. Keep the Phili '26 and @patrickdcz credits.

## Project thumbnails
- Cards use stills in `public/thumbs/<slug>.jpg` (1600x1000, owner request 2026-12-11): the project's real screen in a rounded window over its own patterned background, logo badge bottom right. Keep a new project in the same system.

## Hero is one screen (2026-12-13, owner request)
- The pinned scroll scene (second headline "Design Engineer who builds AI products", lede, perched kids) was removed for too much white space. `hero-scene.tsx` and `hero-perch.tsx` are unused. Do not bring the scene back unasked.
- The five hero kids sit on the Work headline with their kites (`headline-perch.tsx`, reusing `drawPerched`; seats measured per glyph). The owner tried a shrinking landing frame in the sidebar and rejected it: do not bring it back.
- The drag highlighter (yellow marks) is off at the owner's request: `highlighter-canvas.tsx` is no longer mounted in `layout.tsx`.
- Cursor styles live in `cursor-follow.css`, imported by the component, not in `globals.css`.
- Playground (2026-12-13, owner request): a wall with no gaps after terishim.com/playground (`playground-tiles.tsx` + `.css`), two columns, with the two full-width pieces below them (owner request): the Dungaw clip, the ASCII hover tile and an embedded "Claude Code Wrapped" parody (`public/experiments/claude-code-wrapped.html`, self-contained, OFL fonts inline). Every number in the Wrapped is made up on purpose and labelled so; keep the "larp edition" chip and never swap in real usage data. Tiles are not links; the name shows in the cursor pill. No work from the case studies on this page (latag tiles removed at the owner's request, 2026-12-13).
- Delivery tracking table (`delivery-table.tsx` + `.css`, rows in `src/data/delivery-table.ts`): full width below the two columns, recreated from a clip the owner supplied; all data is made up and captioned as sample data. Add the original designer's name to the caption once known.
- Studio intro (`neu-intro.tsx` + `.css`): full width under the delivery table at the bottom of the wall, motion recreated from a clip of neuperception.com that the owner supplied. Headline is the owner's; pictures are stills of the other playground pieces (`public/experiments/intro/`), no case-study work. Keep the visible "Motion after Neu Perception" credit; do not add their images, name or copy.
- The ASCII hover menu is Teri Shim's design (terishim.com/playground), recreated in our code. Keep its visible credit. Do not add other people's clips or projects as the owner's work.
- Phone and tablet nav (`mobile-nav.tsx` + `.css`, 2026-12-13, owner request): below 1024px a top pill and dropdown card after terishim.com replaces the old bottom bar. Contacts in the card match the sidebar; do not add availability claims the owner has not made.
