import { NextResponse } from "next/server";
import { getServerSession, requireRole } from "@/lib/auth";
import { resetDatabase } from "@/lib/db";

export async function POST(request: Request) {
  const session = await getServerSession(request);
  const auth = requireRole(session, ["admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  resetDatabase();
  return NextResponse.json({ ok: true, resetAt: new Date().toISOString() });
}
