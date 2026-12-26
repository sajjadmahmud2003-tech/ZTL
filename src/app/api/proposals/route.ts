import { NextResponse } from "next/server";
import { getServerSession, requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { PROPOSED_COURSE_CATALOG } from "@/lib/seed-data";
import { sanitizeTextInput } from "@/lib/validation";

export async function POST(request: Request) {
  const session = await getServerSession(request);
  const auth = requireRole(session, ["department_head", "admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = (await request.json()) as {
      programId?: string;
      candidateId?: string;
      courseTitle?: string;
      credits?: number;
      reason?: string;
    };

    const programId = sanitizeTextInput(body.programId ?? "prog_bsc_cse", 40);
    const db = getDb();
    const program = db
      .prepare("SELECT id, name, max_credits FROM programs WHERE id = ?")
      .get(programId) as { id: string; name: string; max_credits: number } | undefined;

    if (!program) {
      return NextResponse.json({ error: "Program not found." }, { status: 404 });
    }

    const currentCreditsRow = db
      .prepare("SELECT COALESCE(SUM(credits), 0) AS total FROM courses WHERE program_id = ?")
      .get(programId) as { total: number };

    const template = PROPOSED_COURSE_CATALOG.find(
      (c) => c.id === body.candidateId && c.program_id === programId
    );

    const courseTitle = sanitizeTextInput(
      template?.title ?? body.courseTitle ?? "",
      180
    );
    const credits = Math.max(
      1,
      Math.min(12, Math.round(Number(template?.credits ?? body.credits ?? 3)))
    );
    const outcomes = template?.outcomes ?? "Proposed curriculum enhancement module.";
    const skills = template?.skills ?? [];
    const reason = sanitizeTextInput(
      body.reason ?? "Submitted via What-If Course Planner to close top industry demand gaps.",
      400
    );

    if (!courseTitle) {
      return NextResponse.json({ error: "Course title is required." }, { status: 400 });
    }

    const projectedCredits = currentCreditsRow.total + credits;
    if (projectedCredits > program.max_credits) {
      return NextResponse.json(
        {
          error: `Blocked: adding "${courseTitle}" (${credits} credits) raises total credits to ${projectedCredits}, exceeding ${program.name} credit limit of ${program.max_credits}.`,
          credit_limit_blocked: true,
        },
        { status: 422 }
      );
    }

    const proposalId = `prop_${Date.now().toString(36)}`;
    const now = new Date().toISOString();

    db.prepare(
      "INSERT INTO proposals (id, program_id, course, credits, outcomes, skills_json, status, reason, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    ).run(
      proposalId,
      programId,
      courseTitle,
      credits,
      outcomes,
      JSON.stringify(skills),
      "pending",
      reason,
      now
    );

    db.prepare(
      "INSERT INTO audit_log (id, actor_role, action, entity, before, after, at) VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).run(
      `aud_${Date.now()}`,
      session.role,
      "submit_proposal",
      proposalId,
      "{}",
      JSON.stringify({ programId, courseTitle, credits, status: "pending" }),
      now
    );

    return NextResponse.json(
      { id: proposalId, status: "pending", course: courseTitle, credits },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Failed to create proposal." }, { status: 400 });
  }
}
