import { NextResponse } from "next/server";
import { getServerSession, requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { getProgramAnalysis } from "@/lib/queries";
import { sanitizeTextInput } from "@/lib/validation";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(request);
  // Strict server-side RBAC: ONLY admin / curriculum committee can approve or reject proposals (T10)
  const auth = requireRole(session, ["admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = await context.params;
  const body = (await request.json().catch(() => ({}))) as {
    decision?: "approved" | "rejected";
    reason?: string;
  };

  const decision = body.decision === "rejected" ? "rejected" : "approved";
  const reason = sanitizeTextInput(body.reason ?? "", 400);
  if (reason.length < 3) {
    return NextResponse.json(
      { error: "Please provide a committee reason (min 3 characters)." },
      { status: 400 }
    );
  }

  const db = getDb();
  const proposal = db
    .prepare("SELECT * FROM proposals WHERE id = ?")
    .get(id) as
    | {
        id: string;
        program_id: string;
        course: string;
        credits: number;
        outcomes: string;
        skills_json: string;
        status: string;
        reason: string;
      }
    | undefined;

  if (!proposal) {
    return NextResponse.json({ error: "Proposal not found." }, { status: 404 });
  }

  if (proposal.status !== "pending") {
    return NextResponse.json(
      { error: `Proposal is already ${proposal.status}.` },
      { status: 409 }
    );
  }

  const beforeAnalysis = getProgramAnalysis(proposal.program_id, []);
  const beforeScore = beforeAnalysis.baseline.alignment.score;

  // Enforce credit limit on approval as well
  if (decision === "approved") {
    const newTotal = beforeAnalysis.currentCredits + proposal.credits;
    if (newTotal > beforeAnalysis.maxCredits) {
      return NextResponse.json(
        {
          error: `Blocked: approving "${proposal.course}" exceeds program credit limit (${newTotal} > ${beforeAnalysis.maxCredits}).`,
        },
        { status: 422 }
      );
    }
  }

  const now = new Date().toISOString();
  db.exec("BEGIN;");
  try {
    db.prepare("UPDATE proposals SET status = ?, reason = ? WHERE id = ?").run(
      decision,
      reason,
      id
    );

    let newCourseId: string | null = null;
    if (decision === "approved") {
      newCourseId = `CRS-${Date.now().toString(36).toUpperCase().slice(-5)}`;
      db.prepare(
        "INSERT INTO courses (id, program_id, title, credits, outcomes) VALUES (?, ?, ?, ?, ?)"
      ).run(
        newCourseId,
        proposal.program_id,
        proposal.course,
        proposal.credits,
        proposal.outcomes || "Approved curriculum addition"
      );

      const skills = JSON.parse(proposal.skills_json || "[]") as Array<{
        skill_id: string;
        level: number;
      }>;
      const insCS = db.prepare(
        "INSERT OR IGNORE INTO course_skills (course_id, skill_id, level) VALUES (?, ?, ?)"
      );
      for (const sk of skills) {
        insCS.run(newCourseId, sk.skill_id, sk.level);
      }
    }

    const afterAnalysis = getProgramAnalysis(proposal.program_id, []);
    const afterScore = afterAnalysis.baseline.alignment.score;

    db.prepare(
      "INSERT INTO audit_log (id, actor_role, action, entity, before, after, at) VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).run(
      `aud_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      session.role,
      `proposal_${decision}`,
      id,
      JSON.stringify({ status: proposal.status, alignment_score: beforeScore }),
      JSON.stringify({
        status: decision,
        reason,
        course_id: newCourseId,
        alignment_score: afterScore,
      }),
      now
    );
    db.exec("COMMIT;");

    return NextResponse.json({
      id,
      status: decision,
      reason,
      newCourseId,
      beforeScore,
      afterScore,
      updatedAt: now,
    });
  } catch (err) {
    db.exec("ROLLBACK;");
    throw err;
  }
}
