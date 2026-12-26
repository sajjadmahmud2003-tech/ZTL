import { NextResponse } from "next/server";
import { getServerSession, requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(request);
  const auth = requireRole(session, ["admin", "employer"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = await context.params;
  const body = (await request.json().catch(() => ({}))) as {
    decision?: "approved" | "rejected";
    reason?: string;
  };
  const decision = body.decision === "rejected" ? "rejected" : "approved";

  const db = getDb();
  const posting = db
    .prepare("SELECT id, status, flags_json FROM postings WHERE id = ?")
    .get(id) as { id: string; status: string; flags_json: string } | undefined;

  if (!posting) {
    return NextResponse.json({ error: "Posting not found." }, { status: 404 });
  }

  const flags = JSON.parse(posting.flags_json || "[]") as string[];
  const skillCount = (
    db
      .prepare("SELECT COUNT(*) AS cnt FROM posting_skills WHERE posting_id = ?")
      .get(id) as { cnt: number }
  ).cnt;

  // Prevent approving a posting with prompt injection, discrimination, or 0 skills unless admin explicitly overrides
  if (
    decision === "approved" &&
    (flags.includes("prompt_injection_flagged") ||
      flags.includes("gender_restriction") ||
      flags.includes("marital_status") ||
      flags.includes("religion_restriction") ||
      skillCount === 0) &&
    session.role !== "admin"
  ) {
    return NextResponse.json(
      {
        error:
          "Flagged or zero-skill postings require Admin review and cannot be approved directly by Employer.",
      },
      { status: 403 }
    );
  }

  const now = new Date().toISOString();
  db.prepare("UPDATE postings SET status = ? WHERE id = ?").run(decision, id);
  db.prepare(
    "INSERT INTO audit_log (id, actor_role, action, entity, before, after, at) VALUES (?, ?, ?, ?, ?, ?, ?)"
  ).run(
    `aud_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    session.role,
    `posting_${decision}`,
    id,
    JSON.stringify({ status: posting.status }),
    JSON.stringify({ status: decision, reason: body.reason ?? "" }),
    now
  );

  return NextResponse.json({ id, status: decision, updatedAt: now });
}
