import { NextRequest, NextResponse } from 'next/server';
import { redis } from '@/lib/ratelimit';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const adminToken = process.env.ADMIN_TOKEN;
  if (!adminToken) {
    return new NextResponse('Not Found', { status: 404 });
  }

  const authHeader = req.headers.get('authorization');
  if (authHeader !== `Bearer ${adminToken}`) {
    return new NextResponse('Unauthorized', { status: 401 });
  }

  const type = req.nextUrl.searchParams.get('type') || 'leads';

  if (!redis) {
    return new NextResponse('Redis unconfigured', { status: 503 });
  }

  try {
    if (type === 'feedback') {
      const rawFeedback = await redis.lrange('lumavane:feedback', 0, -1);
      const rows = ['Timestamp,Path,Helpful,Comment'];
      rawFeedback.forEach((item) => {
        try {
          const f = typeof item === 'string' ? JSON.parse(item) : item;
          rows.push(`"${f.ts}","${f.path}","${f.helpful}","${(f.comment || '').replace(/"/g, '""')}"`);
        } catch (e) {}
      });
      return new NextResponse(rows.join('\n'), {
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="lumavane-feedback.csv"',
        },
      });
    }

    // Export Leads as CSV
    const rawLeads = await redis.lrange('lumavane:leads', 0, -1);
    const rows = [
      'Lead ID,Created At,Full Name,Email,Phone,Company,Location,Department,Currency,Budget Tier,Timeline,Project Size,Preferred Times,Bottleneck',
    ];

    rawLeads.forEach((item) => {
      try {
        const l = typeof item === 'string' ? JSON.parse(item) : item;
        rows.push(
          `"${l.id}","${l.createdAt}","${(l.fullName || '').replace(/"/g, '""')}","${l.email}","${l.phone || ''}","${(l.company || '').replace(/"/g, '""')}","${(l.location || '').replace(/"/g, '""')}","${l.department}","${l.currency}","${l.budgetTier}","${l.timeline}","${l.projectSize || ''}","${(l.preferredTimes || '').replace(/"/g, '""')}","${(l.bottleneck || '').replace(/"/g, '""')}"`
        );
      } catch (e) {}
    });

    return new NextResponse(rows.join('\n'), {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="lumavane-leads.csv"',
      },
    });
  } catch (err) {
    return new NextResponse('Failed to export data', { status: 500 });
  }
}
