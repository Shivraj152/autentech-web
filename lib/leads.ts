import { Resend } from 'resend';
import { redis } from './ratelimit';
import { LeadInput } from './validation';
import { PUBLIC_EMAIL } from '@/data/site';
import { BUDGET_LABELS, DEPARTMENT_LABELS, TIMELINE_LABELS, PROJECT_SIZE_LABELS } from '@/data/formOptions';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function processLead(
  lead: LeadInput,
  leadId: string
): Promise<{ stored: boolean; emailed: boolean; reason?: string }> {
  let stored = false;
  let emailed = false;

  // Check test dry run
  if (process.env.LEAD_DRY_RUN === '1') {
    console.info(
      JSON.stringify({
        event: 'lead_stored',
        leadId,
        department: lead.department,
        ts: Date.now(),
      })
    );
    console.info(
      JSON.stringify({
        event: 'lead_email_sent',
        leadId,
        department: lead.department,
        ts: Date.now(),
      })
    );
    return { stored: true, emailed: true };
  }

  if (process.env.LEAD_DRY_RUN === 'fail') {
    console.info(
      JSON.stringify({
        event: 'lead_store_failed',
        leadId,
        department: lead.department,
        ts: Date.now(),
      })
    );
    console.info(
      JSON.stringify({
        event: 'lead_email_failed',
        leadId,
        department: lead.department,
        ts: Date.now(),
      })
    );
    return { stored: false, emailed: false, reason: 'Dry run failure simulation' };
  }

  // 1. Store lead in Upstash Redis first (§17.1 Step 3)
  if (redis) {
    try {
      const record = {
        id: leadId,
        ...lead,
        createdAt: new Date().toISOString(),
      };
      await redis.lpush('lumavane:leads', JSON.stringify(record));
      stored = true;
      console.info(
        JSON.stringify({
          event: 'lead_stored',
          leadId,
          department: lead.department,
          ts: Date.now(),
        })
      );
    } catch (err) {
      console.info(
        JSON.stringify({
          event: 'lead_store_failed',
          leadId,
          department: lead.department,
          ts: Date.now(),
        })
      );
    }
  } else {
    console.info(
      JSON.stringify({
        event: 'lead_store_failed',
        leadId,
        department: lead.department,
        reason: 'Redis unconfigured',
        ts: Date.now(),
      })
    );
  }

  // 2. Check daily email cap (§23.3)
  const dailyCap = parseInt(process.env.LEAD_DAILY_CAP || '100', 10);
  if (redis) {
    try {
      const todayKey = `lumavane:daily_emails:${new Date().toISOString().slice(0, 10)}`;
      const currentCount = await redis.incr(todayKey);
      if (currentCount === 1) {
        await redis.expire(todayKey, 86400 * 2);
      }
      if (currentCount > dailyCap) {
        console.info(
          JSON.stringify({
            event: 'lead_daily_cap_reached',
            leadId,
            currentCount,
            dailyCap,
            ts: Date.now(),
          })
        );
        return { stored, emailed: false, reason: 'Daily cap reached' };
      }
    } catch (e) {
      // ignore cap count error
    }
  }

  // 3. Send email via Resend (§17.1 Step 4)
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.LEAD_TO_EMAIL || PUBLIC_EMAIL;
  const fromEmail = process.env.RESEND_FROM || 'onboarding@resend.dev';
  const backupEmail = process.env.LEAD_BACKUP_EMAIL;

  if (resendKey) {
    try {
      const resend = new Resend(resendKey);

      const deptLabel = DEPARTMENT_LABELS[lead.department] || lead.department;
      const budgetLabel =
        lead.currency === 'USD'
          ? BUDGET_LABELS.USD[lead.budgetTier]
          : BUDGET_LABELS.INR[lead.budgetTier];
      const timelineLabel = TIMELINE_LABELS[lead.timeline] || lead.timeline;
      const sizeLabel = lead.projectSize ? PROJECT_SIZE_LABELS[lead.projectSize] : 'Not specified';

      const subject = `[Lumavane Lead] ${deptLabel} (ID: ${leadId.slice(0, 8)})`;

      const plainText = `
New Architecture Enquiry:
Lead ID: ${leadId}
Full Name: ${lead.fullName}
Email: ${lead.email}
Phone: ${lead.phone || 'None provided'}
Company: ${lead.company}
Location: ${lead.location}
Department: ${deptLabel}
Budget Tier: ${budgetLabel} (${lead.currency})
Timeline: ${timelineLabel}
Project Size: ${sizeLabel}
Preferred Times: ${lead.preferredTimes || 'None provided'}

Bottleneck / Description:
${lead.bottleneck}
      `.trim();

      const htmlContent = `
<h2>New Architecture Enquiry (${escapeHtml(deptLabel)})</h2>
<p><strong>Lead ID:</strong> ${escapeHtml(leadId)}</p>
<p><strong>Name:</strong> ${escapeHtml(lead.fullName)}</p>
<p><strong>Email:</strong> <a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a></p>
<p><strong>Phone:</strong> ${escapeHtml(lead.phone || 'None')}</p>
<p><strong>Company:</strong> ${escapeHtml(lead.company)}</p>
<p><strong>Location:</strong> ${escapeHtml(lead.location)}</p>
<p><strong>Department:</strong> ${escapeHtml(deptLabel)}</p>
<p><strong>Budget:</strong> ${escapeHtml(budgetLabel)} (${escapeHtml(lead.currency)})</p>
<p><strong>Timeline:</strong> ${escapeHtml(timelineLabel)}</p>
<p><strong>Project Size:</strong> ${escapeHtml(sizeLabel)}</p>
<p><strong>Preferred Times:</strong> ${escapeHtml(lead.preferredTimes || 'None')}</p>
<hr />
<h3>Bottleneck / Description:</h3>
<p style="white-space: pre-wrap;">${escapeHtml(lead.bottleneck)}</p>
      `;

      await resend.emails.send({
        from: fromEmail,
        to: toEmail,
        bcc: backupEmail ? [backupEmail] : undefined,
        replyTo: lead.email,
        subject,
        text: plainText,
        html: htmlContent,
      });

      emailed = true;
      console.info(
        JSON.stringify({
          event: 'lead_email_sent',
          leadId,
          department: lead.department,
          ts: Date.now(),
        })
      );
    } catch (err) {
      console.info(
        JSON.stringify({
          event: 'lead_email_failed',
          leadId,
          department: lead.department,
          error: (err as Error).message,
          ts: Date.now(),
        })
      );
    }
  } else {
    console.info(
      JSON.stringify({
        event: 'lead_email_failed',
        leadId,
        department: lead.department,
        reason: 'RESEND_API_KEY unconfigured',
        ts: Date.now(),
      })
    );
  }

  return { stored, emailed };
}
