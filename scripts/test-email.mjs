import { Resend } from 'resend';

const apiKey = process.env.RESEND_API_KEY;
const toEmail = process.env.LEAD_TO_EMAIL || 'shivrajsingh1031111@gmail.com';
const fromEmail = process.env.RESEND_FROM || 'onboarding@resend.dev';

async function main() {
  console.log('--- AutenTech Manual Email Test (§23.3) ---');
  if (!apiKey) {
    console.error('[ERROR] RESEND_API_KEY is not configured in environment.');
    process.exit(1);
  }

  const resend = new Resend(apiKey);
  const sampleLeadId = 'test-' + Date.now();

  try {
    console.log(`Sending sample lead email from ${fromEmail} to ${toEmail}...`);
    const res = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      subject: `[AutenTech Test Lead] Sample Delivery Check (ID: ${sampleLeadId.slice(0, 8)})`,
      text: `This is a test enquiry sent via AutenTech email pipeline.\nLead ID: ${sampleLeadId}\nTimestamp: ${new Date().toISOString()}`,
      html: `<h2>AutenTech Email Pipeline Verification</h2><p>Lead ID: <strong>${sampleLeadId}</strong></p><p>Sent at: ${new Date().toISOString()}</p>`,
    });

    console.log('[SUCCESS] Email sent successfully! Resend Response ID:', res.data?.id || res);
    console.log('Confirm delivery in inbox (not spam) as required by Launch Gate.');
  } catch (err) {
    console.error('[ERROR] Failed to send email:', err.message);
    process.exit(1);
  }
}

main();
