# Lumavane

> **4D Scroll-Driven IT & AI Agency Website, Installable PWA and Grounded AI Assistant**  
> Founded by Shivraj Singh & Co-founder in Tirupati, Andhra Pradesh, India. Serving clients worldwide.

---

## Architecture Overview

Lumavane is an enterprise-grade digital flagship built with Next.js 15 (App Router), React 19, Three.js, React Three Fiber, Tailwind CSS v4, and GSAP/Lenis.

- **4D Scroll Narrative:** Continuous camera flight across 5 engineering departments along a Catmull-Rom spline with GPU noise signal thread and underdamped spring physics.
- **Hydration Resilience:** Strict 3-state capability guard (`pending` -> `3d` / `2d`) preventing any flash or layout shift. Zero hydration mismatches.
- **Motion Physics (§2.1):** Camera spring physics (stiffness: 70, damping: 12, settle ≤ 900ms, overshoot ≤ 4%) with real-time telemetry exposed on `window.__motion`.
- **Installable PWA (§27):** Hand-written Service Worker (< 4 kB), maskable icons, offline navigation fallback, and custom bottom app shell navigation.
- **Honest Proof & Scope:** Zero fabricated metrics or fake reviews. Live dynamic code generation demo screens and honest starter case studies.
- **Grounded AI Assistant (§28):** In-app floating assistant with streaming responses, strict knowledge grounding, and direct hand-off to `/book`.

---

## Verified Versions (§3.2 Dependency Drift Guard)

| Package | Version | Compatibility Standard |
|---|---|---|
| `react` / `react-dom` | `19.3.0` | React 19 Next-Gen |
| `next` | `15.5.27` | Next.js App Router |
| `three` | `0.173.0` | Three.js Core |
| `@types/three` | `0.173.0` | Three.js Types Match |
| `@react-three/fiber` | `9.8.1` | R3F React 19 Compatible |
| `@react-three/drei` | `10.7.9` | Drei React 19 Compatible |
| `@react-three/postprocessing` | `3.1.3` | Postprocessing R3F 9 Compatible |
| `postprocessing` | `6.36.7` | Postprocessing Core |
| `tailwindcss` | `4.0.7` | Tailwind CSS v4 (@theme inline) |
| `gsap` | `3.12.7` | GSAP ScrollTrigger |
| `lenis` | `1.1.20` | Lenis Smooth Scroll |

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
npm run check:deps
```

### 2. Development Mode
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build & Test
```bash
npm run typecheck
npm run build
npm run start
```

### 4. Verification & Testing
```bash
# Verify OG image generation
npm run check:og

# Run Content Freeze & Launch Gate
npm run check:launch

# Test email delivery dry run
npm run test:email

# Run Playwright E2E test suite
npm run test:e2e
```

---

## Environment Variables (§17.2)

Copy `.env.example` to `.env.local` for production deployment:

```env
# Upstash Redis (Lead Storage & Rate Limiting)
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# Resend (Lead Notification Emails)
RESEND_API_KEY=
LEAD_NOTIFICATION_EMAIL=leads@lumavane.com

# Analytics & Integrations
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_CALCOM_LINK=lumavane/architecture-call

# Admin & Pre-Launch Security
ADMIN_SECRET_KEY=
NEXT_PUBLIC_INDEXABLE=0
```

*Note: All backend services fail-open safely with dev fallbacks when environment variables are omitted.*

---

## Documentation Index

- [`docs/SPEC-DIGEST.md`](docs/SPEC-DIGEST.md) — Comprehensive technical specification digest.
- [`docs/QA-REPORT.md`](docs/QA-REPORT.md) — Definition of Done verification report & bundle budgets.
- [`docs/CONTENT-FREEZE.md`](docs/CONTENT-FREEZE.md) — Content freeze checklist and pre-launch placeholders.
- [`docs/MANUAL-QA.md`](docs/MANUAL-QA.md) — Manual feel, touch, trackpad, and cross-browser testing plan.
- [`docs/MOTION-REFERENCES.md`](docs/MOTION-REFERENCES.md) — Cinematic camera and shader design references.
- [`docs/POST-LAUNCH.md`](docs/POST-LAUNCH.md) — Post-launch operations, monitoring, and scale plan.

---

## License & Registration

© 2026 Lumavane. Registered technology studio in Tirupati, Andhra Pradesh, India. All rights reserved.
