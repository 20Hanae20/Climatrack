import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import FaceRecognition from "@/models/FaceRecognition";
import Student from "@/models/Student";
import { authOptions } from "@/lib/auth";
import { apiRateLimiter } from "@/lib/rateLimiter";

function euclidean(a: number[], b: number[]) {
  let sum = 0;
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) {
    const d = a[i] - b[i];
    sum += d * d;
  }
  return Math.sqrt(sum);
}

// POST { descriptor: number[], maxDistance?: number }
export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for") ||
    req.headers.get("x-real-ip") ||
    "local";
  try {
    await apiRateLimiter.consume(ip);
  } catch (rlRejected) {
    return NextResponse.json({ error: "Too Many Requests" }, { status: 429 });
  }

  const { getServerSession } = await import("next-auth");
  const session = await getServerSession(authOptions as any);
  if (!session)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const { descriptor, maxDistance = 0.6 } = body;
    if (!descriptor || !Array.isArray(descriptor)) {
      return NextResponse.json(
        { error: "Bad Request - provide descriptor array" },
        { status: 400 }
      );
    }

    await connectDB();
    const records = await FaceRecognition.find().lean();
    let best: { rec: any; dist: number } | null = null;
    for (const r of records) {
      try {
        const emb = JSON.parse(r.embedding) as number[];
        const d = euclidean(emb, descriptor);
        if (!best || d < best.dist) best = { rec: r, dist: d };
      } catch (e) {
        continue;
      }
    }

    if (!best)
      return NextResponse.json(
        { ok: false, message: "No embeddings stored" },
        { status: 404 }
      );

    const matched = best.rec;
    const confidence = Math.max(
      0,
      Math.min(100, Math.round((1 - best.dist / maxDistance) * 100))
    );
    const isValid = best.dist <= maxDistance;

    // load student and user if possible
    const student = await Student.findOne({ _id: matched.studentId })
      .populate({ path: "userId" })
      .lean()
      .catch(() => null);
    const user = (student && (student as any).userId) || null;

    return NextResponse.json({
      ok: true,
      studentId: matched.studentId,
      user,
      distance: best.dist,
      confidence,
      isValid,
    });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: String(err) },
      { status: 500 }
    );
  }
}
