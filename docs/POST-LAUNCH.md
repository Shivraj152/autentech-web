# Lumavane Post-Launch Operational Plan (§26.3)

## 1. Monitoring & Alert Thresholds (§26.1)
Check weekly in Vercel Logs, Resend Dashboard, and Upstash Console:
- **Lead Delivery:** Any `lead_email_failed` or `lead_store_failed` requires immediate attention. Check Resend logs and Upstash Redis connection.
- **Form Server Errors:** Any 5xx from `/api/lead` or `/api/chat`.
- **Web Vitals:** LCP p75 > 2.5 s or CLS > 0.1.
- **3D Fallback Rate:** `webgl_fallback` > 25% of 3D-eligible sessions.
- **Calendar Health:** `calendar_fallback_shown` > 10% of `/book` page views.

## 2. Launch Day (Day 0) Checklist
1. Run `npm run check:launch` to confirm zero unapproved placeholders.
2. Set `NEXT_PUBLIC_INDEXABLE=1` in Vercel environment and redeploy.
3. Submit `https://lumavane.com/sitemap.xml` in Google Search Console.
4. Test real lead submission from mobile phone on cellular data. Verify:
   - Upstash lead storage (`LPUSH lumavane:leads`)
   - Resend email receipt in primary inbox (not spam folder)
   - Cal.com booking sync
5. Confirm GA consent banner logic (no analytics scripts loaded before click).
6. Verify Service Worker registration and PWA installation on Android and iOS.

## 3. Week 1 Review
1. Review visitor page feedback in `/api/admin/leads?type=feedback`.
2. Inspect Real-User Web Vitals in Vercel Speed Insights.
3. Complete the multi-device manual QA matrix in `docs/MANUAL-QA.md`.
4. Review assistant chat requests and grounding accuracy.

## 4. Monthly Maintenance
1. Run `npm audit` and security updates.
2. Do not upgrade `three`, R3F, or `lenis` without running the full test suite (`npm run check`).
3. Replace empty testimonials with approved client quotes in `data/testimonials.ts`.
4. Add real verified metrics to `data/metrics.ts` (retire commitments row once >= 2 verified metrics exist).
5. Add client case studies with written consent to `data/caseStudies.ts`.
