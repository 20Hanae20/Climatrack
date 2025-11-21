import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { authOptions } from '@/lib/auth';
import { apiRateLimiter } from '@/lib/rateLimiter';

// POST { studentId: string, descriptor: number[] }
export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'local';
  try {
    await apiRateLimiter.consume(ip);
  } catch (rlRejected) {
    return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 });
  }

  const { getServerSession } = await import('next-auth');
  const session = await getServerSession(authOptions as any);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  // Only the owner student or admin can register descriptor
  const body = await req.json().catch(() => ({}));
  const { studentId, descriptor } = body;
  if (!studentId || !descriptor || !Array.isArray(descriptor)) {
    return NextResponse.json({ error: 'Bad Request' }, { status: 400 });
  }

  if ((session as any).user.role !== 'ADMIN' && (session as any).user.id !== studentId) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const payload = JSON.stringify(descriptor);
    const existing = await db.faceRecognition.findUnique({ where: { studentId } }).catch(() => null);
    if (existing) {
      await db.faceRecognition.update({ where: { id: existing.id }, data: { embedding: payload } });
    } else {
      await db.faceRecognition.create({ data: { studentId, embedding: payload } });
    }
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
