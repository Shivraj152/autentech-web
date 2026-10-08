# Lumavane Content Freeze Tracking Table (§25.1, §25.2)

This table tracks all placeholder content, square bracket markers, and `// CONFIRM` business policy items required before setting `NEXT_PUBLIC_INDEXABLE=1`.

| Item | Location / File | Owner | Status | Date Confirmed |
|---|---|---|---|---|
| Second Founder Name & Role | `data/site.ts:19` | Founder B | PENDING | |
| Founder Bios (`[BIO: 2 to 3 lines]`) | `data/site.ts:15,21` | Founders | PENDING | |
| Founder 2 LinkedIn URL | `data/site.ts:22` | Founder B | PENDING | |
| Cal.com link | `NEXT_PUBLIC_CAL_LINK` | Founders | PENDING | |
| Registered Name & Number | `data/site.ts:28,29` | Founders / Legal | OPTIONAL | |
| Working Hours IST (`[WORKING HOURS]`) | `data/site.ts:10` | Founders | PENDING | |
| USD Budget Tiers Confirmation | `data/formOptions.ts:36-39` | Founders | PENDING | |
| Commitments Row (`copy.proof.commitments`) | `data/copy.ts:89-91` | Founders | CONFIRMED | |
| What We Don't Do Limits | `data/copy.ts:140-144` | Founders | CONFIRMED | |
| Code Ownership Policy | `data/copy.ts:121`, `app/terms/page.tsx:39` | Founders / Legal | PENDING | |
| Support Plans Policy | `data/copy.ts:117` | Founders | PENDING | |
| Data Retention Period (`[RETENTION PERIOD]`) | `app/privacy/page.tsx:43` | Legal Reviewer | PENDING | |
| International Transfers Clause | `app/privacy/page.tsx:37` | Legal Reviewer | PENDING | |
| Children Clause | `app/privacy/page.tsx:55` | Legal Reviewer | PENDING | |
| Payment Terms (`[PAYMENT TERMS]`) | `app/terms/page.tsx:33` | Legal Reviewer | PENDING | |
| Limits of Liability (`[LEGAL REVIEW REQUIRED]`) | `app/terms/page.tsx:51` | Legal Reviewer | PENDING | |
| Governing Law (`[JURISDICTION]`) | `app/terms/page.tsx:56` | Legal Reviewer | PENDING | |
| Policy Revision Date (`[DATE]`) | `app/privacy/page.tsx:60`, `app/terms/page.tsx:61` | Founders | PENDING | |
| Real Verified Metrics (`data/metrics.ts`) | `data/metrics.ts` | Founders | PENDING (Empty default) | |
| Consented Client Logos (`data/clients.ts`) | `data/clients.ts` | Founders | PENDING (Empty default) | |
| Approved Case Studies (`data/caseStudies.ts`) | `data/caseStudies.ts` | Founders | PENDING (Empty default) | |
| Approved Testimonials (`data/testimonials.ts`) | `data/testimonials.ts` | Founders | PENDING (Empty default) | |
| Anthropic API Key (`ANTHROPIC_API_KEY`) | Server Env | Founders | PENDING | |
| Resend & Upstash Credentials | Server Env | Founders | PENDING | |
