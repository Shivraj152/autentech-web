# Lumavane Specification Digest

This document is the mandatory pre-build digest required before Step 1 of the build order.

---

## 1. Precedence Rule (§Precedence)
When two parts of the prompt disagree, the higher-ranked one wins:
**§19 (Definition of Done) > §21 (Risk Controls) > §2.1 (Motion Language) > §12 (Camera Path) > §4.3 (Design Tokens & UI Motion) > §28 (AI Assistant) > §5 (Scroll Flow) > everything else.**

- Local notes (e.g. §3.2 over §3 paragraph, §24.2 over §13.1) stay valid between named sections unless overriding a higher-ranked section.
- For installed phone PWA: **§27 wins over §22.2**.
- §0 is a summary and ranks last.

---

## 2. Hard Performance Budgets (§8.2)

| Area | Limit |
|---|---|
| First-load JS for `/` (excluding lazy 3D chunk) | ≤ 170 kB |
| Lazy 3D chunk (three, R3F, drei, postprocessing, scenes), gzip | ≤ 600 kB (hard ceiling 750 kB with written justification in §21.3) |
| First-load JS for inner pages (`/book`, `/about`, `/services/*`, `/privacy`, `/terms`) | ≤ 150 kB (NO 3D libraries in bundles) |
| Transferred page weight in 2D mode (first load, fonts included) | ≤ 500 kB |
| Draw calls per frame (`gl.info.render.calls`) | ≤ 60 |
| Triangles per frame | ≤ 300,000 |
| Lights | ≤ 3 (1 ambient + 2 point or directional); **no shadows**, no HDR maps |
| Textures | None required. If used: ≤ 2, each ≤ 512x512 WebP/KTX2 |
| Post-processing | 1 `EffectComposer`, Bloom only (vignette optional), `multisampling={0}` |
| Fonts | ≤ 3 families, ≤ 5 files total, Latin subset, `display: swap` |
| Per scene (isolated) | ≤ 8 draw calls, ≤ 40,000 triangles each |

**Instance caps**: Hero points ≤ 4,000; Neural nodes ≤ 120, edges ≤ 300; Data bars ≤ 225 (15x15); Server rack ≤ 8 units, LEDs ≤ 96; Lattice icosahedron detail ≤ 2; Signal thread ≤ 6,000 tris; Handoff particles ≤ 600 points.

---

## 3. Forbidden List - "Template Three.js" Tells (§2.1 Item 7)
- Linear-only easing.
- Abrupt cuts between scenes.
- Pure opacity fades for major object changes (must deform/stream).
- A lone spinning torus-knot, cube, or wireframe sphere used as filler.
- Default `MeshNormalMaterial` or flat unlit materials.
- drei `<Environment>` presets, `<Stars>`, `<OrbitControls>` auto-rotate, drei `<Float>` with default props as only motion.
- Rainbow gradients.
- Anything moving without reason (must respond to scroll, cursor, or state).

---

## 4. Vertical Slice Gate (§21.1)
Before building scenes 2 to 5:
- Build loader, `useCapability`, Lenis + ScrollTrigger sync, camera rig, signal thread, hero ring, neural-net scene, one hand-off, 2D fallback, and F17 motion test.
- Verify per-scene budget (≤ 8 draw calls, ≤ 40k tris) and F17 pass.
- Log "Slice review" in `docs/QA-REPORT.md` (frame-strip screenshots at progress 0, 0.25, 0.5, 0.75, 1.0).
- Standardise scene contract: `{ id, build(), powerOn(elapsed), update(dt, sceneProgress, velocity), dispose() }`.

---

## 5. Run of Show (§0)

| Beat | Visitor Thinks | Scene ID | Key Element |
|---|---|---|---|
| Hook | "This is different." | `hero` | Data ring ignites in < 1.5s; H1 readable at once |
| Ask | "It speaks my language." | `picker` | 5 plain-English tiles, 1 tap to answer |
| Show | "I can see how it works." | 5 departments, `work` | Objects power on; interactive scripted `DeviceFrame` demos |
| Prove | "These are real people." | `work`, `testimonials` (Proof) | Sourced numbers or commitments row, consent-only logos |
| Fit | "Are they right for me?" | `process`, scope check, FAQ, "What we don't do" | Honest limits stated up front |
| Act | "That was easy." | `cta` | One button, same everywhere: `/book` |

---

## 6. App-Shell Rules (§27)
- Below 768px in standalone mode (`html[data-display="standalone"]`):
  - Top bar (48px + safe-area): Logo/back button, theme toggle, WhatsApp button.
  - Bottom tab bar (`AppTabBar`): 4 tabs (Home, Services sheet, Work jump, Book CTA at least 56px + safe-area).
  - Replaces burger, `MobileActionBar`, and floating WhatsApp button.
  - Two-tap rule and thumb zone (< 40% screen for primary actions) strictly enforced.
  - Precache `/offline`; network-first with 3s timeout for navigation; `/api/*` and `/book` NEVER cached.

---

## 7. AI Assistant Chatbot Rules (§28)
- Grounded assistant powered by Claude via server-side Anthropic API (`app/api/chat/route.ts`).
- Grounded strictly in `data/departments.ts`, `copy.faq`, `copy.whatWeDontDo`.
- NEVER invent prices, timelines, client names, statistics, or guarantees.
- Always identify as an AI assistant; max 120 words per reply; 500-char user input cap; rate-limited (10 req/10 min) with fail-open fallback.
- Lazy client bundle ≤ 25 kB gzip; launcher (44px) appears after 20s or hero exit; hidden in loader, on `/book`, offline, and print.

---

## 8. Headings of Sections 18 (Testing) & 19 (Definition of Done)

### Section 18 Flows:
- F1: Home on desktop
- F2: Home on mobile (390px)
- F3: 3D to 2D switch (Lite toggle)
- F4: Quick picker jumps
- F5: Chapter rail and nav
- F6: Carousel accessibility & swipe
- F7: Lead form happy path & prefill
- F8: Zod validation on client & server
- F9: Honeypot trap
- F10: Upstash Redis rate limiting
- F11: Lead failure UX & WhatsApp fallback
- F12: Reduced motion compliance
- F13: All routes (H1, metadata, related pairs, offline, 404)
- F14: Consent banner & Google Analytics gating
- F15: Cal.com embed failure 4-action fallback
- F16: WebGL context loss recovery
- F17: Motion model metrics (`window.__motion`)
- F18: Slow network & 5s 3D load timeout
- F19: Blocked analytics resiliency
- F20: No-JavaScript functionality
- F21: Print styles
- F22: Page feedback survey
- F23: Frozen frames & camera smoothness
- F24: Lead backup paths & time trap
- F25: Dark and light theme parity
- F26: PWA installable & offline caching
- F27: App shell & two-tap rule
- F28: Proof honesty, device demos, single CTA check
- F29: Chat launcher & panel accessibility
- F30: Chat grounding & hand-off to `/book`
- F31: Chat resilience & privacy

### Section 19 Definition of Done Checklist:
1. Build and types (`npm run check` exits 0)
2. Lighthouse performance & accessibility targets
3. Flows F1 to F31, axe scans, console gate
4. Budgets and scroll length (1,300 - 1,500 vh)
5. Clean 3D to 2D switch & theme parity
6. Motion language recordings in `docs/qa-clips/`
7. Bundle and per-scene report
8. Assets, SEO & app format validation
9. Runs with empty environment variables
10. Placeholders documented & tracked
11. README and documentation
12. Email delivery test script
13. Manual device and feel pass (`docs/MANUAL-QA.md`)
14. Launch gate check (`npm run check:launch`)
15. AI assistant performance and privacy checks
