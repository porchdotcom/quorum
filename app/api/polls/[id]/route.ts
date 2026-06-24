import { NextRequest, NextResponse } from "next/server";
import { getRedis } from "@/lib/redis";
import { Poll, PollMode, Question } from "@/lib/types";
import { nanoid } from "nanoid";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const redis = await getRedis();
  const raw = await redis.get(`poll:${id}`);
  if (!raw) return NextResponse.json({ error: "poll not found" }, { status: 404 });

  return NextResponse.json(JSON.parse(raw) as Poll);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const redis = await getRedis();
  const raw = await redis.get(`poll:${id}`);
  if (!raw) return NextResponse.json({ error: "poll not found" }, { status: 404 });

  const poll: Poll = JSON.parse(raw);
  const body = (await req.json()) as Partial<{
    mode: PollMode;
    title: string;
    context: string;
    questions: Question[];
  }>;

  if (body.mode !== undefined) poll.mode = body.mode;
  if (body.title !== undefined) poll.title = body.title;
  if (body.context !== undefined) poll.context = body.context;
  if (body.questions !== undefined) {
    // Preserve question ids so existing responses stay aligned; mint ids only for new questions.
    poll.questions = body.questions.map((q) => ({
      ...q,
      id: q.id || `q${nanoid(6)}`,
    }));
  }

  await redis.set(`poll:${id}`, JSON.stringify(poll));
  return NextResponse.json({ ok: true, poll });
}
