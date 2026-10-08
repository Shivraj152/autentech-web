# Lumavane: 4D Scroll-Driven IT & AI Agency Website, Installable App and AI Assistant (One-Shot Build Prompt)

> Paste this whole file as one prompt into Antigravity, Claude Code or Cursor. Build exactly what is described. Do not reduce it to a plain template. The core placeholders in section 20 are already filled; the items still open are listed there. Section 2.1 (motion language) and sections 12 to 19 (camera path, copy deck, data shapes, assets, resilience, leads/privacy, testing, definition of done) and sections 21 to 28 (risk controls, storyboard and 2D spec, resilience additions, SEO additions, content freeze and launch gate, post-launch plan, installable app format, AI assistant) are binding parts of the spec, not suggestions.

> **Precedence (stated once, applies everywhere).** When two parts of this prompt disagree, the higher-ranked one wins: **§19 > §21 > §2.1 > §12 > §4.3 > §28 > §5 > everything else.** A local "this wins" or "supersedes" note (for example 3.2 over the 3 paragraph, or 24.2 over 13.1) stays valid between the two sections it names, as long as it does not override a higher-ranked section. If a conflict cannot be settled by this order, stop and ask; do not guess. Section 0 is a summary and ranks last: the numbered sections are the spec. For an installed phone, section 27 wins over 22.2.

> **Context-length safeguard.** This prompt is long, and the end (testing, Definition of Done, launch gate, chatbot) is what gets lost first when a window is small. In a file-aware agent (Claude Code, Cursor, Antigravity), save it as a file and have the agent read the whole file. In a chat UI with a limited window, use the split pack (`00-core.md` plus parts 01 to 03, same section numbers, same precedence) and load parts in the order given in `00-core.md`. In every setup: (a) before build step 1, write `docs/SPEC-DIGEST.md`, one page listing the precedence rule, the section 8.2 limits, the section 2.1 forbidden list, the 21.1 slice gate the section 0 run of show, the section 27 app-shell rules, the section 28 chatbot rules and the headings of sections 18 and 19; (b) at the start of each build step, re-read the sections that step cites rather than relying on memory; (c) before declaring the build finished, re-read sections 18, 19 and 21 in full. If any section cited by a step cannot be seen in the current context, stop and ask for it. Never guess its content.

## 0. The experience in one page (read this first)

> A summary, not the spec. The numbered sections are binding, and this section ranks last in the precedence rule.

**The idea: from signal to system.** One lime thread runs the whole page. A visitor arrives as a question ("my systems are slow", "I need more customers"). The thread carries them through five rooms where the answer powers on in front of them, past honest proof, and ends in one action: **book a call**. One build, two formats: a cinematic **website** and an installable **app** (section 27). A small grounded **AI assistant** (section 28) answers questions and hands visitors to the booking page.

**Run of show: six beats, one idea each**

| Beat | The visitor thinks | Scenes | What makes it true |
|---|---|---|---|
| Hook | "This is different." | `hero` | The ring ignites in under 1.5 s and the H1 is readable at once |
| Ask | "It speaks my language." | `picker` | Five plain-English tiles, one tap to the answer |
| Show | "I can see how it works." | five department scenes, device demos in `work` | Each object powers on; each demo plays a real flow |
| Prove | "These are real people." | `work`, `testimonials` (Proof) | Sourced numbers or none, consented clients only, concept work always labelled |
| Fit | "Are they right for me?" | `process`, scope check, FAQ, "What we don't do" | Honest limits stated up front |
| Act | "That was easy." | `cta` | One button, the same everywhere: `/book` |

**Execution pattern borrowed from strong product sites.** A B2B travel-video platform site (Unravel, unravelapp.com) was reviewed for *execution only*. Do not fetch it and do not copy its wording, imagery, layout or assets; this table is the whole reference.

| What that site does | Our version |
|---|---|
| One visual metaphor carries every section (an airplane window) | The signal thread (2.1) |
| Shows the product working inside a device frame | `DeviceFrame` and `DemoScreen` concept demos (5.6) |
| A tabbed feature explorer beside a sticky device | `DepartmentExplorer` in 2D (22.2); five scenes in 3D |
| A "Numbers" block under the line "Don't lie" | "Numbers. No spin.", sourced or hidden (5.7) |
| Client logo wall and case-study cards | Consent-only clients and case studies (5.7) |
| One call to action, repeated everywhere | One CTA (section 1) |
| Built to live inside an app | Installable app and app shell (section 27) |

**Taste rules (what makes it feel expensive)**
1. One idea per screen. Empty space is a feature.
2. Lime means "signal" or "the one button". Never decoration. Two accents at most.
3. Motion has weight and a reason (2.1). Nothing bounces for fun.
4. Show the thing working before describing it.
5. Real numbers or none. Silence beats a made-up stat.
6. Short, plain words: two or three lines a card, no banned words.
7. The first screen is fast and readable before anything fancy arrives.
8. Every screen works one-handed on a phone, and booking is never more than two taps away.

**The moments people will describe to a friend:** (1) the data ring ignites, then dissolves into the thread; (2) the dive into the tunnel; (3) five objects power on, each in its own way: neural pulses, a typing terminal, a blinking rack, rising bars, a lattice that builds itself; (4) the thread weaving through the process cards; (5) numbers that tick up once and stop; (6) a phone in a frame playing a WhatsApp booking from first message to confirmed visit; (7) the thread closing into the final ring; (8) "Add to home screen", and it just works.

**Never:** stock photos, fake logos or statistics, sound, popups in the first 20 seconds, a cookie wall, parallax soup, or a stripped-down mobile page.

## 1. Goal

Build a cinematic, scroll-driven website for **Lumavane**, a two-founder, AI-powered IT agency in India serving clients across India and remotely worldwide.

The site must do four things at once:
1. **Wow** the visitor in the first 5 seconds.
2. **Explain** clearly what we offer, with no jargon and no clutter.
3. **Be easy for everyone**: first-time visitors, non-technical business owners, older users, slow phones.
4. **Convert** to a booked call or a quote request.

It ships in two formats from one codebase: the **website** (desktop 3D, 2D, Lite) and an installable **app** (PWA with an app-style shell on phones, section 27).

**Tagline:** "We build software that thinks, scales and sells."
**Primary CTA:** "Book a Free Architecture Call". **Secondary:** WhatsApp, and "Get a Quote".

**One call to action.** Every primary button, everywhere (navbar, hero, department "Talk about this", scope-check result, final CTA, mobile action bar, app tab bar), is the same action: it goes to `/book`. Labels come from `copy.cta` (13). Primary buttons carry `data-cta="primary"` and fire `cta_click` with a `location` (17.4). The only other action offered is WhatsApp. F28 checks this.

## 2. What "4D scroll" means here

3D space plus time. One fixed 3D canvas; scroll is the timeline. **Every scroll step must change something visible**: the camera flies along a path (3D), and objects morph, assemble, pulse, change colour and reveal text over scroll progress (the 4th dimension, time).

Rules:
- Each section has a scroll-linked animation: assemble on entry, transform mid-scroll, hand off to the next scene on exit.
- A glowing lime **"signal thread"** travels the whole page as one continuous line connecting every scene. This is the brand's unique signature.
- A right-side **chapter rail** (dots + labels) shows progress and lets users jump to any section.
- Animations support understanding, never block it. Text is always readable, and nothing autoplays loud or flashes.

## 2.1 Motion language: physical, fluid, weighted (binding)

Every 3D object and transition must feel **physically present**: soft material with mass and momentum, not floaty, not pure CSS, not "template Three.js". Take inspiration from the tactile feel of premium product sites, but do not copy any existing site. All numbers below live in `data/motionConfig.ts`; shared helpers (`damp`, `spring`, `smoothstep`, pointer store, smoothed scroll-velocity store) live in `lib/motion.ts`. Use `maath/easing` (already a drei dependency) or a ~30-line spring helper. No extra animation libraries. **This section is the single source of truth for springs, easings and degradation; 4.3 and 22.2 link here and never restate its numbers.** UI-layer values (Framer springs, CSS durations) are also stored in `motionConfig.ts` under `ui`.

**Motion model** (all updates run in `useFrame` using the shared scroll-progress ref from 3.1, never React state):

| Thing | Model | Values |
|---|---|---|
| Camera position | Underdamped spring | stiffness 70, damping 12 (about 4% overshoot); deviation from target never above 1.2 world units |
| Camera `lookAt` | Damped follow | lambda 6, so it lags the position slightly and the flight feels weighty |
| Camera FOV | Damped follow | lambda 5 |
| Light objects (points, nodes, pulses) | Spring | stiffness 160, damping 16 |
| Medium objects (terminal panel, data bars) | Spring | stiffness 120, damping 15 (about 5% overshoot) |
| Heavy objects (server rack, lattice, CTA ring) | Spring | stiffness 80, damping 13 (slower, a little more swing) |
| Cursor tilt and shift | Damped follow | lambda 6 |
| Scroll velocity (drives stretch and warp) | Damped, normalised 0 to 1 | lambda 10 |
| Idle breathing | Sine | period 6 to 9 s, scale change 1.5% or less |

Lenis smooths the scroll **input**; the springs above add **mass**. Do not add extra scrub smoothing on top. After scrolling stops the camera must settle within 900 ms with at most one overshoot of 4% or less of the remaining distance.

**1. Fluid, organic morphing**
- Objects assemble, stretch, warp and settle like soft bodies. Deformation is done **on the GPU** in vertex shaders (simplex or curl noise in shared chunks under `components/canvas/shaders/`), never per-vertex in JavaScript.
- Displacement amplitude: 0.04 units or less on solid forms, 0.08 or less on points and lattice. Scroll velocity raises amplitude up to 2x (objects ripple when you scroll fast and settle when you stop).
- **Squash and stretch** along the direction of camera travel: scale the travel axis by up to +6% with velocity and the other two axes inversely, so volume feels preserved. Spring it back to rest.
- Scale, position and rotation changes always use the springs or `smoothstep` above. Nothing snaps.

**2. Power-on / materialise sequence** (plays once per object, triggered when the camera is within 25 world units or its scene window begins, whichever is first; runs on time, not on scroll)

| Object | Sequence | Duration |
|---|---|---|
| Hero ring | 4,000 points start as a noisy cloud and spring into the torus-knot, staggered by a per-point random delay; Bloom ramps up | 1.2 s |
| Neural net | Nodes condense from points layer by layer (120 ms stagger), edges draw on via a shader progress uniform, then pulses start | 1.1 s |
| Terminal panel | Panel unfolds with a spring and a soft-edged shader wipe (ink-reveal feel); typewriter begins only after it settles | 0.9 s |
| Server rack | Units slide in from depth with staggered springs (40 ms), then LEDs ignite one by one in a ripple | 1.0 s |
| Data bars | Bars grow from the centre outward in a wave with about 6% overshoot; grid floor reveals with a radial wipe | 1.0 s |
| Lattice | Vertices condense from scattered points into wireframe, edges draw on; afterwards scroll drives its assembly (springed) | 1.2 s |
| CTA ring | Drawn like liquid: arc length goes 0 to 1 with thickness wobble, then idle breathing | 1.0 s |

- The sequence must **finish before the overlay text is readable**: text reveal may start at 60% of the sequence and is fully visible no earlier than its end. If the visitor jumps to a scene, the sequence plays at 1.6x speed and text never waits more than 700 ms.
- The hero sequence starts as the loader exits. After forming, an object stays formed (no reverse disassembly when scrolling back).

**3. Continuous signal thread** (`SignalThread`, one mesh)
- A single lime thread flows through **every** scene, from hero to CTA, along an organic centripetal Catmull-Rom curve built from the scene origins and camera keyframes. It is offset from the camera axis so it is always visible. Lateral S-curves of 1.5 to 3 units; **never a straight segment longer than about 10 units**.
- Thickness varies along its length (about ±35% of a 0.03 to 0.06 unit base radius, animated slowly) using a vertex-shader radius modulation on a tube with a curve-parameter attribute. Bright pulses travel along it via a shader offset; Bloom picks them up.
- Its head leads the camera slightly (progress + 0.03, springed); behind the head it stays on as a dimmer trail. It threads through each object: through the neural nodes, along the terminal panel edge, weaving between rack units, up through the bars, spiralling in the lattice, and finally closing into the CTA ring.
- Budget: one draw call, 6,000 triangles or fewer (about 600 tubular x 8 radial segments).
- **2D / Lite / mobile:** an SVG path of cubic Béziers along the page edge (never a straight vertical rule), drawn on scroll with `stroke-dashoffset`, with a soft glow and a second offset path for thickness variation.

**4. Hand-offs between scenes (no cuts)**
- The camera flight is continuous. The outgoing object releases up to 300 particles that stream along the thread to the next object, where they condense during its power-on. The outgoing object deforms and thins into the stream; it does **not** just fade.
- One shared particle pool (`HandoffParticles`, a single `Points`, 600 points or fewer).

**5. Cursor and parallax (desktop, `(pointer: fine)` only)**
- Objects tilt and shift toward the pointer with the damped follow above: maximum **6° on the hero ring and 4° on every other object**, and a shift of 0.3 units or less around each object's own centre. The camera adds a parallax of 0.4 units or less.
- Tilt is disabled on touch, on keyboard focus, and with reduced motion.

**6. Easing rules**
- Linear interpolation is allowed only for things that move at constant speed on purpose (continuous rotation, thread flow, texture scroll). Position, scale and opacity changes of objects never use linear easing.
- Opacity fades alone are allowed for hairlines, labels and body text, but **never** as the way a major object appears, disappears or changes.

**7. Forbidden ("template Three.js" tells)**
- Linear-only easing; abrupt cuts between scenes; pure opacity fades for major object changes.
- A lone spinning torus-knot, cube or wireframe sphere used as filler; default `MeshNormalMaterial` or flat unlit materials; drei `<Environment>` presets; `<Stars>`; `<OrbitControls>` auto-rotate; drei `<Float>` with default props as the only motion; rainbow gradients.
- Anything that moves without a reason: every motion must either respond to scroll, respond to the cursor, or signal state (power-on, pulse, LED).

**8. Graceful degradation**
- The performance guard (8.2) removes physical effects in this order: vertex displacement and velocity squash-and-stretch, then `dpr` to 1, then Bloom, then 2D mode.
- **2D / Lite / reduced motion:** use CSS `linear()` spring-style easing with a `--ease-out` fallback and at most 3% overshoot for reveals; no displacement, no object looping motion (idle breathing, pulses); the thread is the SVG version above. The only loops allowed in 2D are the CSS background drift and the hero ring defined in the 2D / UI motion budget in 4.3, and both stop under reduced motion.

## 3. Tech stack (required)

| Need | Use |
|---|---|
| Framework | Next.js (App Router) + TypeScript, deploy on Vercel |
| 3D | three, @react-three/fiber, @react-three/drei, @react-three/postprocessing |
| Scroll | Lenis + GSAP ScrollTrigger driving camera path and scene timelines |
| UI motion | Framer Motion (UI/text), GSAP (timelines) |
| Styling | Tailwind CSS v4 + CSS variable tokens |
| Booking | Cal.com inline embed (`@calcom/embed-react`) |
| Forms | Route Handler + Resend + Zod (+ `react-hook-form`, `@hookform/resolvers`), honeypot spam field |
| Rate limit + lead backup | Upstash Redis (`@upstash/redis`, `@upstash/ratelimit`), see section 17 |
| Icons | `lucide-react` |
| SEO | Metadata API, `sitemap.ts`, `robots.ts`, JSON-LD (Organization + ProfessionalService; Service, FAQPage and BreadcrumbList on service pages), statically generated OG images (section 24) |
| Analytics and monitoring | Google Analytics (consent-gated), optional Plausible (cookieless), optional `@vercel/analytics` + `@vercel/speed-insights`, optional `@sentry/nextjs` (section 26) |

Real npm packages only. Run `npm run build` at the end and fix every error.

**Versions:** install the latest stable releases with `npm install` and let npm resolve peer dependencies. Do not downgrade React or Next.js. If R3F, drei or postprocessing report a peer-dependency conflict, choose the releases that declare support for the installed React. Do not use `--force` or `--legacy-peer-deps` without telling me why. Commit the lockfile. Section 3.2 gives the exact version families and the peer-dependency fallback plan, and takes precedence over this paragraph.

**TypeScript:** `navigator.deviceMemory` is not in the DOM types. Add `types/navigator.d.ts` with `interface Navigator { readonly deviceMemory?: number }` (and include it in `tsconfig.json`), so the build does not fail on this spec. Treat an `undefined` `deviceMemory` (Safari, Firefox) as "capable".

### 3.1 Lenis + GSAP ScrollTrigger sync (mandatory, in this exact order)

Create **one** client-only `SmoothScrollProvider` (`lib/scroll.ts` + component) that is the only place Lenis and ScrollTrigger are initialised. Never create a second Lenis instance.

```ts
gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({ autoRaf: false, lerp: 0.1 });   // GSAP ticker owns the loop
lenis.on('scroll', ScrollTrigger.update);                   // 1. Lenis tells ScrollTrigger on every scroll
gsap.ticker.add((time) => lenis.raf(time * 1000));          // 2. GSAP ticker drives Lenis (seconds to ms)
gsap.ticker.lagSmoothing(0);                                // 3. no lag compensation, prevents jitter
```

Rules:
- Run this inside `useGSAP` / `gsap.context` (or `useEffect`) with full cleanup on unmount: `gsap.ticker.remove(fn)`, `lenis.destroy()`, `ScrollTrigger.getAll().forEach(t => t.kill())`. This also keeps React Strict Mode from double-registering.
- Create all ScrollTriggers **after** the provider has initialised, and call `ScrollTrigger.refresh()` after fonts load and after the canvas/fallback mounts, so pinned sections measure correctly.
- Use `scrub: true` (not a number) on scroll-linked timelines, because Lenis already smooths and a numeric scrub double-smooths. Weight and inertia come from the springs in section 2.1, applied in `useFrame`, not from scrub values.
- Do not use CSS `scroll-behavior: smooth` or `overflow-x: hidden` on `html`/`body`; use the recommended Lenis CSS (`html.lenis`, `.lenis-stopped`) in `globals.css`. Use `overflow-x: clip` on wrappers if needed.
- Keep pinned sections (process strip) on `pin: true` with `pinSpacing` on and `anticipatePin: 1`; do not nest pins.
- The camera reads a single shared scroll-progress value (a ref or store updated by one master ScrollTrigger, 0 to 1) inside `useFrame`. **Never push scroll progress through React state.**
- Provide `lenis.stop()` / `lenis.start()` for the loader, mobile menu and modals.
- Disable Lenis entirely when `prefers-reduced-motion` or Lite mode is on, and fall back to native scroll with plain reveal animations.

### 3.2 Package version strategy and peer-dependency fallback plan

Pick **one compatible major-version family** and stay inside it. Check the installed React first (`npm ls react react-dom`), then align:

| Installed React | Use |
|---|---|
| 19.x (Next.js 15 or newer) | `@react-three/fiber` 9.x, `@react-three/drei` 10.x, `@react-three/postprocessing` 3.x |
| 18.x | `@react-three/fiber` 8.x, `@react-three/drei` 9.x, `@react-three/postprocessing` 2.x |

Everything else: latest stable release, caret ranges, **no** canary, beta or rc builds.
- `three` with the matching `@types/three` (use the range R3F/drei declare as peers) and the `postprocessing` version that `@react-three/postprocessing` requires.
- `lenis` (the current package name; do **not** use the deprecated `@studio-freight/lenis`). `gsap` (ScrollTrigger is included) plus `@gsap/react` for `useGSAP`. `framer-motion` (or its successor `motion`; use one, never both).
- Node: current LTS (20.9 or newer). Set `"engines"` in `package.json`.

**When `npm install` reports ERESOLVE / peer conflicts, work through this list in order and stop at the first fix that works:**
1. Read the conflict and run `npm ls <package>` to see which package wants which version.
2. Align the three R3F packages to the installed React using the table above.
3. Upgrade the lagging package to its newest release (many conflicts are fixed in a patch).
4. If one package truly does not support the installed React or Next yet, **pin React/Next to the newest version that every package supports**. This is the only allowed downgrade; record it in the README.
5. Use `overrides` in `package.json` for a single transitive dependency, with a README note explaining why.
6. Last resort: `--legacy-peer-deps` for the single install that needs it, with a README note naming the ignored peer and why it is safe. Never use `--force`. Never drop a required feature to dodge a conflict; stop and ask me instead.

**Drift guard:** `scripts/check-deps.mjs` (run as `npm run check:deps`, and first in `npm run check`) reads the installed React major and exits 1 if the R3F, drei or postprocessing majors do not match the 3.2 table, or if `three` and `@types/three` disagree on the minor version. It prints the mismatch and the fix order. Because these packages move fast, never raise a version range by hand to silence it; follow the fallback list above.

After a green build, write a "Verified versions" section in the README (paste `npm ls --depth=0`), keep the lockfile, and do not run `npm update` afterwards.

## 4. Visual identity: "Obsidian + Signal"

```css
:root{
  --bg:#05060a; --bg-2:#0b0d14;
  --ink:#f4f6fb; --ink-soft:rgba(244,246,251,.68); --ink-faint:rgba(244,246,251,.4);
  --signal:#c6ff3d; --violet:#7b5cff; --cyan:#38e1ff;
  --glass:rgba(255,255,255,.05); --hair:rgba(255,255,255,.12);
}
```

### 4.1 Tailwind v4 token mapping (CSS-first, no `tailwind.config.js`)

Do **not** create `tailwind.config.js`. Use `@tailwindcss/postcss` and configure everything in `app/globals.css`. Keep the `:root` variables above as the runtime source of truth (so the light theme can override them), and expose them to Tailwind with `@theme inline` so utilities like `bg-bg`, `text-ink`, `text-signal`, `border-hair`, `font-display` work:

```css
@import "tailwindcss";

@theme inline {
  --color-bg: var(--bg);
  --color-bg-2: var(--bg-2);
  --color-ink: var(--ink);
  --color-ink-soft: var(--ink-soft);
  --color-ink-faint: var(--ink-faint);
  --color-signal: var(--signal);
  --color-violet: var(--violet);
  --color-cyan: var(--cyan);
  --color-glass: var(--glass);
  --color-hair: var(--hair);

  --font-display: var(--font-sora), ui-sans-serif, system-ui, sans-serif;
  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-jetbrains), ui-monospace, monospace;
}

:root[data-theme="light"] { /* redefine --bg, --ink, --glass, --hair etc. here */ }
```

- `@theme inline` is required (not plain `@theme`) so utilities reference the live CSS variables and the theme toggle works at runtime.
- `next/font` must set `variable: "--font-sora"`, `"--font-inter"`, `"--font-jetbrains"` and apply the variable classes on `<html>`.
- Put custom effects (glass, grain, focus ring, gradient text) in `@utility` or `@layer components` blocks in the same file.
- Set the theme before first paint with a tiny inline script in `layout.tsx` (reads saved theme, sets `data-theme`) and add `suppressHydrationWarning` on `<html>` only.

### 4.2 Typography and look

- Fonts via `next/font`: **Sora** (headings), **Inter** (body), **JetBrains Mono** (code).
- Big tight headlines, small wide-spaced uppercase labels, gradient text (`--signal` to `--cyan`) on key words only.
- Glass cards: blur 18px, 1px hairline border, subtle inner highlight.
- Generous spacing, one idea per screen, max two accent colours visible at once. Clean beats busy.
- Subtle grain (4%), custom lime cursor with lag ring on desktop only.
- Provide a **light theme toggle** for readability and accessibility (tokens and rules in 4.3).

### 4.3 Design tokens (add to `:root`; expose with `@theme inline` as in 4.1)

```css
:root {
  /* layout: spacing uses Tailwind's 4px scale (1 = 4px) */
  --section-y: clamp(80px, 12vh, 160px);
  --gutter: clamp(20px, 5vw, 64px);
  --container: 1280px;     /* max content width */
  --measure: 62ch;         /* max paragraph width */

  /* radius */
  --radius-sm: 8px; --radius-md: 14px; --radius-lg: 22px; --radius-xl: 32px; --radius-pill: 999px;

  /* elevation (dark-theme friendly) */
  --shadow-1: inset 0 1px 0 rgba(255,255,255,.06), 0 8px 24px -12px rgba(0,0,0,.6);
  --shadow-2: inset 0 1px 0 rgba(255,255,255,.08), 0 20px 48px -20px rgba(0,0,0,.75);
  --shadow-3: inset 0 1px 0 rgba(255,255,255,.10), 0 40px 80px -30px rgba(0,0,0,.85);
  --glow-signal: 0 0 0 1px rgba(198,255,61,.35), 0 0 32px -6px rgba(198,255,61,.35);
  --glow-violet: 0 0 0 1px rgba(123,92,255,.35), 0 0 40px -8px rgba(123,92,255,.40);

  /* motion */
  --ease-out: cubic-bezier(.22, 1, .36, 1);
  --ease-in-out: cubic-bezier(.65, 0, .35, 1);
  --ease-snap: cubic-bezier(.34, 1.56, .64, 1);   /* tiny overshoot, buttons only */
  --dur-1: 120ms; --dur-2: 200ms; --dur-3: 320ms; --dur-4: 600ms; --dur-5: 1000ms;

  --signal-fill: #c6ff3d;  /* primary button background in BOTH themes; its text is always #05060a */
}
```

Map them in `@theme inline` too (`--radius-*`, `--shadow-*`, `--ease-*`) so Tailwind utilities can use them.

| Token use | Rule |
|---|---|
| Radius | `sm` chips and inputs, `md` buttons, `lg` cards, `xl` large panels and the mega menu, `pill` navbar and tags |
| Shadow | `shadow-1` cards at rest, `shadow-2` hover or raised, `shadow-3` mega menu, modals, consent banner |
| Glow | `glow-signal` on the primary button and focus ring; `glow-violet` on at most one feature per screen |
| Section rhythm | `--section-y` top and bottom padding for normal-flow sections; text blocks never wider than `--measure` |

**Type scale** (fluid, `font-display` = Sora, body = Inter):

| Role | Size | Line height | Tracking | Weight |
|---|---|---|---|---|
| Display (H1) | `clamp(2.75rem, 1rem + 7vw, 6.5rem)` | 0.98 | -0.04em | 700 |
| H2 | `clamp(2rem, 1rem + 4.5vw, 4rem)` | 1.05 | -0.03em | 600 |
| H3 | `1.5rem` | 1.2 | -0.02em | 600 |
| Body | `1.0625rem` (17px; never below 16px) | 1.65 | 0 | 400 |
| Small | `0.875rem` | 1.5 | 0 | 400 |
| Label (uppercase) | `0.75rem` | 1.2 | 0.18em | 600 |
| Code | `0.875rem` JetBrains Mono | 1.6 | 0 | 400 |

**Breakpoints:** sm 640, md 768 (the 3D cut-off), lg 1024, xl 1280, 2xl 1536. **Z-index scale:** canvas 0 · grain 1 · content 10 · chapter rail 20 · navbar 30 · WhatsApp button 40 · chat launcher 40 · mega menu 50 · chat panel 55 · consent banner 60 · loader 100 · cursor 110.

**Motion rules (UI layer).** Section 2.1 is the single source of truth for springs, easings, the forbidden list and degradation, with numbers in `data/motionConfig.ts`. This block does not restate them; it only adds the CSS and UI rules below, and 2.1 wins on any overlap.
- Hover and press: 120 to 200ms, `--ease-out`, `transform` and `opacity` only. Hover lift at most `translateY(-2px)` or `scale(1.02)`.
- Reveals: 600ms, `--ease-out` (or the CSS `linear()` spring from 2.1 item 8 where supported), 24px upward translate plus fade, 60ms stagger, played **once** per element.
- Scroll-linked scene changes use scrub (3.1); camera and object physics are in 2.1 and keyframes in 12.
- Equivalents: GSAP `expo.out` is `--ease-out`, `power3.inOut` is `--ease-in-out`. Framer Motion: `ease: [0.22, 1, 0.36, 1]`, springs `{ stiffness: 260, damping: 28 }` (stored in `motionConfig.ts` as `ui.spring`).
- Never animate layout properties (`width`, `height`, `top`, `left`, `margin`). No more than 3 looping animations visible at once (the 2D budget below is stricter).

**2D / UI motion budget** (2D, Lite, mobile, no-JS-enhanced and all inner pages):
- **At most 2 reveal animations in flight at once.** One reveal controller (a single `IntersectionObserver`) starts the first 2 elements that enter together; any further element in the same batch appears with the 150ms opacity-only variant instead of waiting, so text is never delayed.
- **Loops:** only the page background drift (40 s) and the hero signal ring. Nothing else loops in 2D.
- **Reduced motion = opacity-only, 150ms, no translate, no scale.** All loops stop, the typewriter shows its final text immediately, Lenis is off.
- `transform` and `opacity` only; no layout-property animation.

**Colour budget:** lime covers at most about 10% of any screen (CTAs, active states, signal thread, key words, focus ring). Violet is for glow and secondary shapes. Cyan only ends the gradient on key words and tiny highlights. Contrast: `--ink` and `--signal` on `--bg` pass 7:1; essential body text uses `--ink` or `--ink-soft` (4.5:1 or better); `--ink-faint` is for decorative or large non-essential text only.

**Light theme** (inner pages and Lite/2D mode only; the 3D experience is always dark, so the toggle is hidden while the canvas is mounted; dark is the default on every route and the transition rules are in section 23.6):

```css
:root[data-theme="light"] {
  --bg: #f6f7fb; --bg-2: #ffffff; --ink: #0b0d14;
  --ink-soft: rgba(11,13,20,.72); --ink-faint: rgba(11,13,20,.5);
  --signal: #4d7c0f; --violet: #5b3fe0; --cyan: #0e7490;
  --glass: rgba(11,13,20,.04); --hair: rgba(11,13,20,.12);
}
```

### 4.4 Visual references (written mood board; no images are attached)

Do not search for, download or embed reference images. Build to this description:
- **Feel:** a dark data-centre at night, seen through glass. Calm, precise, expensive. Think instrument panel, not arcade.
- **Light:** one bright lime signal against near-black, a soft violet bloom behind objects, no other light sources. Objects are dark and glassy with thin emissive edges.
- **Composition:** one hero object per scene, one headline, at most 6 list items. Overlay text takes at most 5 of 12 grid columns and sits opposite the 3D object. Plenty of empty space; nothing centred "just because".
- **Type:** huge, tight, confident headlines paired with small, wide-spaced uppercase labels. Mono only for code and tiny data labels.
- **Surfaces:** glass cards with a hairline border and a faint top highlight; elevation comes from shadow tokens, never from heavy borders.
- **Avoid:** rainbow or purple-to-pink gradients, stock robot or brain imagery, emoji as icons, drop-shadowed text, more than two accent colours per screen, centred-everything layouts, busy backgrounds behind body text.
- **Icons:** `lucide-react`, 1.5px stroke, one size per context (20px in lists, 28px in tiles).
- **Logo:** exact construction in section 15.1.

## 5. Scroll flow (one fixed canvas, HTML overlays)

Scroll length and camera positions: section 12. All wording: section 13. Scene ids and the one-name-per-scene map: 12.1.

**5.0 Loader:** black screen, 0 to 100 counter using drei `useProgress`, thin lime line. Text/SEO content is server-rendered immediately; the loader only covers the canvas. The loader has a hard maximum of 8 seconds and a 5-second first-frame timeout that falls back to 2D (section 23.1).

**5.1 Hero, "Signal":** ~4,000 instanced points forming a rotating torus-knot data ring (lime/violet), mouse parallax, bloom. H1: "We build software that thinks, scales and sells." One-line plain-English subtext ("Websites, apps, AI and cloud for growing businesses."), two CTAs, honest stat row ("Remote-first", "India + Global", "5 departments"), scroll cue.

**5.2 "What do you need?" quick picker (unique feature):** right after the hero, 5 big tiles in plain words ("I need a website or app", "I want to use AI", "My systems are slow or down", "I need to understand my data", "I need growth and customers"). Clicking one jumps to that scene using `scrollToScene()` (section 16.1) and highlights it. Exact wording is in section 13. Helps non-technical users instantly.

**5.3 Five department scenes.** Each has its own 3D object that **assembles as you scroll in**, reacts to the cursor, and a short overlay card list (plain language, one line each):

| # | Department | 3D scene | Services |
|---|---|---|---|
| 1 | AI & Automation | Floating neural network, pulses travelling along edges | Custom AI models, LLM integration, AI chatbots, NLP, RPA bots, WhatsApp/AI lead automation |
| 2 | Software Engineering | Glass panel with typewriter code terminal cycling React / Node / Python | Web apps, mobile apps, e-commerce, ERP/CRM, UI/UX design, Web3, QA/testing, maintenance |
| 3 | Cloud & Operations | Server rack with blinking emissive LEDs, slow orbit | AWS/Azure/GCP, DevOps CI/CD, monitoring, cybersecurity basics, managed IT support |
| 4 | Data & Analytics | Live instanced 3D bar chart on a grid floor, heights animate smoothly | Data pipelines, dashboards, predictive ML, BI reporting |
| 5 | Strategy & Growth | Wireframe lattice that builds itself | Virtual CTO, security/compliance readiness, AI strategy, SEO, Google/Meta Ads, social, content |

Each overlay ends with a "Talk about this" button that pre-selects the department in the booking form.

**5.4 Process strip:** pinned horizontal scroll. Free audit, Strategy and proposal, Build/setup, Launch and optimise, Monthly reporting. Glass cards slide in; the signal thread runs through them.

**5.5 Quick scope check (unique feature):** a 3-step widget (department, size, timeline). The result is composed from pre-written messages (section 13), then it routes to `/book` with the answers pre-filled. **No prices shown.** Analytics: `scope_check_start`, `scope_check_step` and `scope_check_complete` (events table in 17.4).

**5.6 Concept projects:** device-frame carousel (phone or laptop `DeviceFrame` per project) with tilt-to-cursor depth layers in 3D mode.
1. Clinic Appointment and Lead System
2. Coaching Centre Admission Funnel
3. Real-Estate WhatsApp Site-Visit System
4. AI WhatsApp Sales Assistant

Label every card **"Concept Project"**; any metrics are marked "sample". **Never show fake clients, fake reviews or fake results.**

**Device demos: show the system working.** Each card plays its concept inside a `DeviceFrame` (phone for items 1, 3 and 4; laptop for item 2). `DemoScreen` runs a short scripted UI sequence from `Project.demo` (a chat bubble arrives, a slot is chosen, a status chip changes, a confirmation appears). It is built from HTML and CSS, not video, so it needs no assets, is at most 4 KB of data per project and works offline.
- It plays **once** when 60% visible, then holds its final frame with a "Replay demo" button. No infinite loop, so the 2D motion budget (4.3) holds. Under reduced motion it shows the final frame at once.
- `DeviceFrame` is drawn in CSS and SVG: 1.5px `--line` border, 36px radius (phone) or 14px (laptop), glass surface, a lime glow at 8% opacity, no brand marks and no real device imagery. Inside the screen, every demo carries the badge "Concept Project · sample data".
- **Optional real recordings:** set `demo.video` to files in `public/assets/demos/` (MP4, plus WebM if available; 720p at most; 1.2 MB or less each; poster 60 KB or less, WebP). Use `<video muted playsinline preload="none">`; it also plays once when 60% visible. At most one demo plays at a time and at most 3 videos exist on the page. On Save-Data or slow connections (`lib/net.ts`) show the poster only.
- Events: `demo_play` and `demo_replay` (17.4).

**5.7 Proof, "Numbers. No spin."** (scene id `testimonials`, display name Proof). One scene built to be honest on day one and to grow as real proof arrives. Each layer is hidden unless it is real:
1. **Numbers:** up to 4 `CountUp` figures from `data/metrics.ts`. A figure renders only if it has a `source` and a `verifiedOn` date. The count-up runs once when the row is 60% visible (1,200 ms, `--ease-out`, tabular numerals), counts as one reveal in the 4.3 budget, and shows the final value at once under reduced motion. The server renders the final value (no hydration mismatch) and the accessible label is always the final value. With no verified metric, render the **commitments row** instead (`copy.proof.commitments`, 13): facts about how we work, never results.
2. **Clients:** a quiet logo row from `data/clients.ts`, rendered only when at least 3 entries have `consentGivenOn`. With fewer than 3 the row does not exist: no empty wall, no placeholder logos.
3. **Feedback and case studies:** the testimonials carousel (empty-state card: "Be our first success story.") and, when `data/caseStudies.ts` has approved entries, cards linking to `/work/[slug]`.

Never show fake clients, fake reviews, unsourced numbers, or wording such as "trusted by" without real clients. Defaults for all four data files are empty arrays.

**5.8 FAQ:** 6 short accordion questions (cost, timeline, support, ownership of code, working remotely, data safety). Plain answers.

**5.9 Final CTA:** giant "Let's build something that moves." with the lime ring animation, Book Call and WhatsApp buttons.

## 6. Pages

| Route | Content |
|---|---|
| `/` | Full scroll experience |
| `/book` | Qualification form (left) + Cal.com calendar (right); the "What we don't do" note (section 13) sits above the form |
| `/services/[slug]` | 5 clean 2D SEO pages, same tokens |
| `/work/[slug]` | Case study (problem, what we built, result with its source, quote). Exists only for approved entries in `data/caseStudies.ts`; none ship by default, so `generateStaticParams` returns an empty list and the home page shows no case-study cards |
| `/offline` | Branded offline page for the installed app (section 27); `noindex`, not in the sitemap |
| `/about` | **Two founder cards** (photo slot, short bio, role, LinkedIn button each), story, tools, and the "What we don't do" note (section 13) |
| `/privacy`, `/terms` | Plain-language placeholders flagged "review with a professional" |

**Qualification form:** full name, work email, phone/WhatsApp (optional), company, city and country, department needed, currency and budget tier (selects, see 14.1), biggest technology bottleneck (textarea), timeline. Plus a required consent checkbox, an optional project-size field and an optional "Best times to talk (with your time zone)" field (`preferredTimes`: **free text, max 200 characters**, no date picker and no parsing; helper text "Optional. We'll confirm a time by email."; it is also the route when the calendar is unavailable, section 23.3). The form is a native `<form method="post" action="/api/lead">` that also works without JavaScript (23.4). Leads are rate-limited, stored, then emailed to `LEAD_TO_EMAIL` (full pipeline in section 17); success state with a link to pick a time; honeypot field.

**One shared Zod schema (single source of truth):**
- Define the schema once in `lib/validation.ts` and export `leadSchema`, `type LeadInput = z.infer<typeof leadSchema>`, and a `LeadResponse` type (`{ ok: true } | { ok: false; errors: Record<string, string[]> }`).
- The client form (`react-hook-form` + `zodResolver(leadSchema)`, or `leadSchema.safeParse` on submit) and the Route Handler (`app/api/lead/route.ts`) **both import this same file**. No duplicated field names, rules or messages anywhere.
- Define the department list, budget ranges, timeline options and project sizes once as `as const` arrays in `data/formOptions.ts` (exact values in section 14), then build the form `<select>` options and the `z.enum([...])` values from those same arrays so they can never drift apart.
- Schema must trim and normalise strings, validate email, treat phone as optional and normalise it as described in 14.1, cap the bottleneck textarea length (e.g. 10 to 1000 chars), and include the honeypot as `website: z.string().max(0)` (must stay empty), `consent: z.literal(true)`, optional `projectSize`, optional `preferredTimes` (`z.string().trim().max(200).optional()`: plain text, never parsed or validated as a date, escaped in the email, never sent to analytics), `startedAt` (number, the time-trap timestamp from 23.3) and `currency`.
- The server **never trusts the client**: it re-runs `leadSchema.safeParse(await req.json())`, returns 400 with `error.flatten().fieldErrors` in the `LeadResponse` shape on failure, and the form maps those errors back onto the matching fields. On a honeypot hit, return a fake success without sending an email.
- Escape user input before placing it into the email HTML. Rate limiting uses Upstash Redis (section 17), never an in-memory Map.
- Both sides use the same inferred type, so any schema change produces a TypeScript error where the form or handler is out of sync.

## 7. Navigation, footer, ease of use

- Floating glass navbar: logo, section links, "Book a Call". Active link follows scroll. Mobile: burger with slide-down sheet.
- **Services mega menu:** 5 tiles with icon and one-line description.
- Sticky **WhatsApp button** (bottom-right) on every page.
- Visible **"Lite mode" toggle** that switches off 3D and heavy motion for anyone who prefers it.
- **Two-tap rule:** from any screen on any route, the booking form is at most 2 interactions away (F27). **Thumb rule on phones:** primary actions sit in the lower 40% of the screen; nothing essential is reachable only from the top.
- **App shell:** below 768px, when the site is installed as an app, the navbar and bottom bars give way to the app shell in section 27.
- "Skip to content" link, clear headings, buttons at least 44px tall, plain English everywhere, no more than 2 to 3 lines per card.
- Footer: logo, short description, service links, contact (shivrajsingh1031111@gmail.com, +91 7319959112, WhatsApp, Tirupati, India), LinkedIn icon (https://www.linkedin.com/in/shiv-raj-singh), Privacy, Terms.
- Registration line: no registered name or number has been supplied, so render nothing. Keep `data/site.ts` support for optional registration info so it can be added later; the line renders **only if** both values exist.
- **No compliance badges** (SOC2, ISO, GDPR-certified). Leave a commented slot for when they're real.

## 8. Performance and fallback (critical)

- Server-render all text. Canvas is client-only via `next/dynamic` with `ssr:false`.
- Do **not** mount Three.js if width < 768, `deviceMemory < 4`, `prefers-reduced-motion`, no WebGL, Lite mode is on, or the connection is slow or data-saving (`saveData`, or `effectiveType` of `slow-2g`, `2g` or `3g`; an absent API counts as capable; section 23.1). The 3D chunk also has a 5-second load timeout that falls back to 2D (23.1). Show the 2D fallback: CSS gradient mesh, glowing CSS orbs, SVG illustration per department, scroll-reveal animations. Phones still get scroll animation, in lightweight form.

### 8.1 Hydration guard (mandatory, prevents hydration mismatches)

The server cannot know the device, so the server render and the **first client render must be identical**. Implement `lib/useCapability.ts` as a three-state hook:

```ts
type Mode = 'pending' | '3d' | '2d';
// 'pending' on the server AND on the first client render
const [mode, setMode] = useState<Mode>('pending');
useEffect(() => {
  // only here: read window.innerWidth, navigator.deviceMemory, matchMedia('(prefers-reduced-motion)'),
  // WebGL support test (create a canvas context), and the saved Lite-mode flag
  setMode(supported ? '3d' : '2d');
}, []);
```

Rules:
- Never read `window`, `navigator`, `localStorage` or `matchMedia` during render, in `useState` initialisers, or in module scope of client components. Only inside `useEffect`.
- In `pending`, render the shared HTML content plus a **neutral static background** (the same CSS gradient used by the 2D fallback) so there is no layout shift and no empty flash. Do not mount the Loader, Canvas, custom cursor, or fallback illustrations yet.
- After `mode` resolves, mount `<Scene />` (dynamic, `ssr:false`) for `'3d'` or `<Fallback2D />` for `'2d'`. The HTML overlay structure and heading order stay the same in both modes, so only the background layer swaps.
- `Cursor`, `Loader`, theme toggle state and any random values (data bars, particle seeds) must also be client-mounted only. Use seeded or `useEffect`-generated values, never `Math.random()` or `Date.now()` during render.
- Initialise Lenis/ScrollTrigger only after `mode` resolves, then call `ScrollTrigger.refresh()`.
- Re-evaluate on resize (debounced) and on Lite-mode toggle, and unmount the Canvas cleanly (dispose geometries and materials) when switching to 2D.
- Do **not** hide errors with `suppressHydrationWarning` (allowed only on `<html>` for the theme attribute). The build must produce zero hydration warnings in the browser console.
- Desktop: `dpr` capped at `[1, 1.75]`, instancing for points/bars/nodes, one shared light setup, no heavy textures, pause rendering when the tab is hidden.
- Targets: Lighthouse mobile 85+, desktop 95+, SEO 100, accessibility 95+. These must be **measured**, not assumed (section 19). Hard budgets are in 8.2.
- Every animation respects `prefers-reduced-motion`. Full keyboard access, visible `--signal` focus ring, WCAG AA contrast, alt text and ARIA labels.

### 8.2 Hard performance budgets (measure, report, and fix if exceeded)

| Area | Limit |
|---|---|
| First-load JS for `/` (excluding the lazy 3D chunk), as reported by `next build` | ≤ 170 kB |
| Lazy 3D chunk (three, R3F, drei, postprocessing, scenes), loaded only in 3D mode after hydration, **gzip** | ≤ 600 kB (hard ceiling 750 kB only with the written justification in 21.3) |
| First-load JS for inner pages (`/book`, `/about`, `/services/*`, `/privacy`, `/terms`) | ≤ 150 kB, with **no** 3D libraries in their bundles |
| Transferred page weight in 2D mode (first load, fonts included) | ≤ 500 kB |
| Draw calls per frame (`gl.info.render.calls`) | ≤ 60 |
| Triangles per frame | ≤ 300,000 |
| Lights | ≤ 3 (1 ambient + 2 point or directional); **no shadows**, no HDR environment maps |
| Textures | None required. If any are used: ≤ 2, each ≤ 512x512 WebP or KTX2 |
| Post-processing | One `EffectComposer`, Bloom only (vignette optional), `multisampling={0}` |
| Fonts | ≤ 3 families, ≤ 5 files total, Latin subset, `display: swap` |
| Per scene (neural net, terminal, rack, bars, lattice, CTA ring), measured in isolation | ≤ 8 draw calls and ≤ 40,000 triangles each (section 21.2, including the cut list to apply when a limit is exceeded) |

**Instance and object caps:** hero points ≤ 4,000 (one `Points` or `InstancedMesh`); neural net ≤ 120 nodes (one `InstancedMesh`) and ≤ 300 edges (one `LineSegments`); data bars ≤ 225 (15x15, one `InstancedMesh`); server rack ≤ 8 units and ≤ 96 LEDs (instanced); lattice a single wireframe geometry (icosahedron detail ≤ 2). Pulses on edges are a shader or a few instances, not one mesh per pulse. The signal thread (one mesh, 6,000 triangles or fewer) and the hand-off particle pool (one `Points`, 600 points or fewer) from section 2.1 count toward the draw-call budget.

**Runtime guard:**
- Scenes more than one scene away from the camera set `visible = false` and skip their `useFrame` work.
- Use drei `PerformanceMonitor`/`AdaptiveDpr`: if fps stays under 40 for 2 seconds, step down in this order, one step per second: turn off vertex displacement and velocity squash-and-stretch (section 2.1), drop `dpr` to 1, then disable Bloom. If fps stays under 30 for 5 more seconds, switch to 2D mode and show a small notice: "Switched to Lite mode for smoother scrolling." (This also fires the `webgl_fallback` analytics event with reason `low_fps`.)
- A dev-only perf overlay (drei `Stats`) is available with `?debug=perf` and is **excluded from production builds**.
- Import drei helpers individually; never import example bundles wholesale. Verify bundle sizes in the `next build` output (and with `@next/bundle-analyzer` when `ANALYZE=1`).

### 8.3 `<html>` class and attribute contract (binding; one writer per token)

Everything CSS or tests key off at the document level lives on `<html>`. Each token has exactly one writer. Our own writes (apart from the inline head script) go through `lib/htmlState.ts`, so tokens cannot collide.

| Token | Values | Written by, and when | Used for |
|---|---|---|---|
| `html.js` | present or absent | Inline head script (23.4), before first paint | Hidden initial states for reveals apply only under `html.js`; without JS everything is visible |
| `html[data-theme]` | `dark` (default) or `light` | Inline head script before first paint; the theme toggle afterwards (the 320 ms transition runs only on the toggle) | The effective token set. On `/` it is `dark` from first paint whatever the saved choice is (23.6), and that never overwrites the saved choice |
| `html[data-mode]` | `pending`, `3d` or `2d` | The server renders `pending`; `useCapability` (8.1) updates it from its effect, and again on Lite toggle, resize or fallback | Which background layer is mounted; the test hook for F3 and F25 |
| `html.scroll-3d` | present only while `data-mode="3d"` | `useCapability`, in the same update as `data-mode` | Tall scene heights from section 12 (23.4); never in `pending`, `2d` or no-JS |
| `html.lenis` | present while Lenis runs | Lenis itself; never set by hand. Absent when Lenis is disabled (reduced motion, Lite) | The recommended Lenis CSS (3.1) |
| `html.lenis-stopped` | present while `lenis.stop()` is active | Lenis itself (loader, mobile menu, modals) | The scroll-lock CSS |
| `html[data-display]` | `browser` (default) or `standalone` | Inline head script before first paint: `standalone` when `matchMedia('(display-mode: standalone)').matches` or iOS `navigator.standalone === true`, or when `?debug=standalone` is present (development or `NEXT_PUBLIC_E2E=1` only). The server renders `browser` | Turns on the app shell and hides the install prompt (section 27); the test hook for F27 |

Rules: `scroll-3d` and `data-mode="3d"` always change together. Lenis may also add `lenis-smooth` and `lenis-scrolling`; we never style or depend on them. No new `<html>` token may be added without a row in this table. `suppressHydrationWarning` stays on `<html>` only (8.1). Tests read these tokens rather than internal state.

## 9. SEO and tracking

Title: "Lumavane | AI, Software Development & Digital Marketing Agency". Unique title and meta description per route, Open Graph image, sitemap, robots, JSON-LD. One H1 per page. Google Analytics via `NEXT_PUBLIC_GA_ID`, loaded only after visitor consent (section 17.3); skip entirely if empty. Optional cookieless analytics and monitoring are in section 26. Pages stay `noindex` until `NEXT_PUBLIC_INDEXABLE=1` (section 25.2). OG images and service-page content rules are in section 24.

## 10. File structure

```
app/ layout.tsx page.tsx globals.css sitemap.ts robots.ts manifest.ts
     not-found.tsx error.tsx global-error.tsx icon.svg apple-icon.tsx
     opengraph-image.tsx twitter-image.tsx
     book/ about/ services/[slug]/ work/[slug]/ offline/ privacy/ terms/
     pwa-icon/[size]/route.tsx
     api/lead/route.ts  api/feedback/route.ts  api/admin/leads/route.ts  api/health/route.ts
     services/[slug]/opengraph-image.tsx
components/
  canvas/ Scene CameraRig Hero3D NeuralNet ServerRack DataBars LatticeGrid TerminalPanel CtaRing SignalThread HandoffParticles shaders/
  ui/ Loader Navbar MegaMenu Footer Carousel3D Cursor GlassCard ChapterRail LiteToggle WhatsAppFab
      ConsentBanner Avatar Logo PageFeedback MobileActionBar
      DeviceFrame DemoScreen CountUp InstallPrompt AppShell AppTabBar
  sections/ Hero QuickPicker Departments DepartmentExplorer Process ScopeCheck Work ProofWall Testimonials Faq FinalCta
  fallback/ Fallback2D
data/ types.ts departments.ts projects.ts testimonials.ts metrics.ts clients.ts caseStudies.ts site.ts faq.ts copy.ts
      formOptions.ts cameraPath.ts motionConfig.ts
lib/ useCapability.ts htmlState.ts (the only writer of html classes and data attributes, 8.3)
     scroll.ts (Lenis + ScrollTrigger provider, scrollToScene) pwa.ts (service worker registration, install prompt state)
     validation.ts (shared Zod schemas: lead + feedback) leads.ts ratelimit.ts analytics.ts motion.ts net.ts og.tsx
types/ navigator.d.ts
tests/e2e/ (Playwright flows F1 to F31)   playwright.config.ts
scripts/ launch-check.mjs check-og.mjs test-email.mjs check-deps.mjs
docs/ SPEC-DIGEST.md QA-REPORT.md qa-clips/ (per-scene screen recordings, 19 row 6) MANUAL-QA.md MOTION-REFERENCES.md CONTENT-FREEZE.md POST-LAUNCH.md
public/ sw.js (hand-written service worker, section 27)
public/assets/ logo.svg team/ og/ demos/ (optional recordings) fonts/ (optional)
README.md  .env.example
```

Keep all brand text, links and contact info in `data/site.ts` and all page wording in `data/copy.ts`, so two people can edit them in one place.

## 11. Build order

**Verification gate after every step:** run `npm run build` (and `npx tsc --noEmit`), then list what you changed and what you verified. If any error remains, **stop and fix it before starting the next step**. Do not continue past a broken step.

1. Scaffold Next.js (TS, Tailwind, App Router), install packages, create `scripts/check-deps.mjs` (3.2), then run the **dependency drift check**: read every peer warning printed by `npm install`, run `npm ls react react-dom three @react-three/fiber @react-three/drei @react-three/postprocessing`, and compare `package.json` with the 3.2 table (React 19: R3F 9, drei 10, postprocessing 3; React 18: 8, 9, 2). Fix any mismatch with the 3.2 fallback order, and write the outcome under "Verified versions" in the README. Repeat this check at the start of every later session and after every install, before touching scene code.
2. Tokens, fonts, `data/site.ts`.
3. Tailwind v4 `@theme inline` tokens, `useCapability` hydration guard, then Lenis + ScrollTrigger sync (section 3.1), `lib/motion.ts` and `data/motionConfig.ts` (section 2.1), canvas, camera spline, signal thread, and each scene one by one with its power-on sequence and hand-off.
   **Vertical-slice gate (section 21.1):** finish the loader, capability hook, scroll sync, camera rig, signal thread, hero, neural net, one hand-off, the 2D equivalents and F17 first. Review it before building the other four scenes, and reuse its scene contract.
4. HTML overlays and sections (2D spec in 22.2, no-JS rules in 23.4), including `DeviceFrame`, `DemoScreen`, the Proof scene and `DepartmentExplorer` (5.6, 5.7, 22.2), then the shared Zod schemas, `/book`, form API, feedback API, other pages.
5. Capability check, Lite mode, 2D fallback, then the app format (section 27): manifest, icons, service worker, offline page, install prompt and app shell.
6. SEO, legal pages, footer, accessibility pass.
7. `npm run build`, fix errors, confirm zero hydration warnings in the console and no scroll jitter or broken pins, then verify the total scroll length is within the section 12 cap, then explain Vercel deployment and every environment variable in section 17.2 (also write `.env.example`).
8. Add the Playwright tests (section 18), run `npm run check`, record the motion clips in `docs/qa-clips/` (section 19, row 6), fill in `docs/QA-REPORT.md` against the section 19 checklist, and fix every FAIL. Do not declare the build finished while any row is FAIL.
9. Generate `docs/MANUAL-QA.md`, `docs/MOTION-REFERENCES.md`, `docs/CONTENT-FREEZE.md` and `docs/POST-LAUNCH.md` (sections 18, 22.3, 25, 26), the three scripts in `scripts/`, and the README launch steps. Items that need a human stay NOT VERIFIED or BLOCKED BY CONTENT and are listed in the final report.
