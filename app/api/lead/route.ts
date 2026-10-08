import { NextRequest, NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { leadSchema, LeadResponse } from '@/lib/validation';
import { checkRateLimit } from '@/lib/ratelimit';
import { processLead } from '@/lib/leads';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const leadId = crypto.randomUUID();
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';
  const isFormUrlEncoded = req.headers.get('content-type')?.includes('application/x-www-form-urlencoded');

  let rawData: Record<string, unknown> = {};

  try {
    if (isFormUrlEncoded) {
      const formData = await req.formData();
      formData.forEach((value, key) => {
        if (key === 'consent') {
          rawData[key] = value === 'true' || value === 'on';
        } else if (key === 'startedAt') {
          rawData[key] = Number(value);
        } else {
          rawData[key] = value;
        }
      });
    } else {
      rawData = await req.json();
    }
  } catch (err) {
    if (isFormUrlEncoded) {
      return NextResponse.redirect(new URL('/book?error=validation', req.url), 303);
    }
    return NextResponse.json<LeadResponse>(
      { ok: false, errors: { form: ['Invalid request payload'] } },
      { status: 400 }
    );
  }

  // 1. Zod Validation (§6, §17.1)
  const result = leadSchema.safeParse(rawData);

  if (!result.success) {
    const fieldErrors = result.error.flatten().fieldErrors;
    console.info(
      JSON.stringify({
        event: 'lead_validation_failed',
        leadId,
        errors: Object.keys(fieldErrors),
        ts: Date.now(),
      })
    );
    if (isFormUrlEncoded) {
      return NextResponse.redirect(new URL('/book?error=validation', req.url), 303);
    }
    return NextResponse.json<LeadResponse>({ ok: false, errors: fieldErrors }, { status: 400 });
  }

  const lead = result.data;
  console.info(JSON.stringify({ event: 'lead_received', leadId, department: lead.department, ts: Date.now() }));

  // 2. Honeypot check (§6, §17.1)
  if (lead.website && lead.website.length > 0) {
    console.info(JSON.stringify({ event: 'lead_honeypot', leadId, reason: 'honeypot_filled', ts: Date.now() }));
    // Return fake success (§17.1)
    if (isFormUrlEncoded) {
      return NextResponse.redirect(new URL('/book?sent=1', req.url), 303);
    }
    return NextResponse.json<LeadResponse>({ ok: true, leadId });
  }

  // 3. Time Trap check (§23.3: submit under 2500ms is considered a bot)
  const isTrapActive = process.env.LEAD_DRY_RUN === 'trap' || !process.env.LEAD_DRY_RUN;
  if (isTrapActive && lead.startedAt) {
    const elapsed = Date.now() - lead.startedAt;
    if (elapsed < 2500) {
      console.info(JSON.stringify({ event: 'lead_honeypot', leadId, reason: 'too_fast', elapsed, ts: Date.now() }));
      if (isFormUrlEncoded) {
        return NextResponse.redirect(new URL('/book?sent=1', req.url), 303);
      }
      return NextResponse.json<LeadResponse>({ ok: true, leadId });
    }
  }

  // 4. Rate Limiting via Upstash Redis (§17.1, §23.3)
  const rateLimitResult = await checkRateLimit(ip, 'lead');
  if (!rateLimitResult.success) {
    console.info(JSON.stringify({ event: 'lead_rate_limited', leadId, ip, ts: Date.now() }));
    if (isFormUrlEncoded) {
      return NextResponse.redirect(new URL('/book?error=rate_limit', req.url), 303);
    }
    return NextResponse.json<LeadResponse>(
      { ok: false, errors: { form: ['Too many requests. Please try again later.'] }, reason: 'rate_limit' },
      { status: 429 }
    );
  }

  // 5. Store and Email lead (§17.1, §23.3)
  const { stored, emailed } = await processLead(lead, leadId);

  // If neither stored nor emailed -> 502 with form failure UX (§17.1 step 5)
  if (!stored && !emailed) {
    if (isFormUrlEncoded) {
      return NextResponse.redirect(new URL('/book?error=server', req.url), 303);
    }
    return NextResponse.json<LeadResponse>(
      { ok: false, errors: { form: ['Message could not be saved. Please try again.'] }, reason: 'server' },
      { status: 502 }
    );
  }

  if (isFormUrlEncoded) {
    return NextResponse.redirect(new URL('/book?sent=1', req.url), 303);
  }

  return NextResponse.json<LeadResponse>({ ok: true, leadId });
}
