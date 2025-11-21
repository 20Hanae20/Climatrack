import { NextResponse } from 'next/server';
import { scrapeAndUpsert } from '@/lib/scraper';
import { getServerAuthSession, authOptions } from '@/lib/auth';
import { apiRateLimiter } from '@/lib/rateLimiter';

export async function POST(req: Request) {
  // Rate-limit by IP
  const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'local';
  try {
    await apiRateLimiter.consume(ip);
  } catch (rlRejected) {
    return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 });
  }

  // Use NextAuth server session
  const { getServerSession } = await import('next-auth');
  const session = await getServerSession(authOptions as any);
  if (!session || (session as any).user?.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized - admin only' }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const url = body.url || process.env.SCRAPER_URL;
    const adminId = body.adminId || (session as any).user?.id || process.env.ADMIN_ID || null;

    const result = await scrapeAndUpsert({ url, adminId });
    return NextResponse.json({ ok: true, result });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
