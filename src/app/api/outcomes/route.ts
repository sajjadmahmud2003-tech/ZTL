import { NextResponse } from "next/server";
import { getServerSession, requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { getOutcomesDashboardData } from "@/lib/queries";
import { sanitizeTextInput } from "@/lib/validation";

export async function GET() {
  const data = getOutcomesDashboardData();
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const session = await getServerSession(request);
  const auth = requireRole(session, ["department_head", "admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = (await request.json()) as {
      studentId?: string;
      cohortGroup?: string;
      status?: "employed" | "further_study" | "unemployed" | "no_response";
      monthsToJob?: number | null;
      consentOutcomes?: boolean;
    };

    const studentId = sanitizeTextInput(body.studentId ?? "stu_004", 40);
    const status = body.status ?? "employed";
    if (!["employed", "further_study", "unemployed", "no_response"].includes(status)) {
      return NextResponse.json({ error: "Invalid outcome status." }, { status: 400 });
    }

    const consentFlag = body.consentOutcomes ? 1 : 0;
    const months =
      status === "employed" && body.monthsToJob !== null && body.monthsToJob !== undefined
        ? Math.max(0, Math.min(36, Number(body.monthsToJob)))
        : null;

    const db = getDb();
    const stu = db
      .prepare("SELECT id, program_id FROM students WHERE id = ?")
      .get(studentId) as { id: string; program_id: string } | undefined;
    if (!stu) {
      return NextResponse.json({ error: "Student not found." }, { status: 404 });
    }

    const defaultCohort =
      stu.program_id === "prog_bsc_cse"
        ? "BSc CSE — Dhaka Main"
        : "BBA — Dhaka NU Cohort";
    const cohortGroup = sanitizeTextInput(body.cohortGroup ?? defaultCohort, 120);
    const outcomeId = `out_${Date.now().toString(36)}`;
    const now = new Date().toISOString();

    db.exec("BEGIN;");
    try {
      db.prepare("UPDATE students SET consent_outcomes = ? WHERE id = ?").run(
        consentFlag,
        stu.id
      );
      db.prepare(
        "INSERT INTO outcomes (id, student_id, cohort_group, status, months_to_job, recorded_at) VALUES (?, ?, ?, ?, ?, ?)"
      ).run(outcomeId, stu.id, cohortGroup, status, months, now);

      db.prepare(
        "INSERT INTO audit_log (id, actor_role, action, entity, before, after, at) VALUES (?, ?, ?, ?, ?, ?, ?)"
      ).run(
        `aud_${Date.now()}`,
        session.role,
        "record_outcome",
        outcomeId,
        "{}",
        JSON.stringify({ student_id: stu.id, status, months_to_job: months, consent: Boolean(consentFlag) }),
        now
      );
      db.exec("COMMIT;");
    } catch (err) {
      db.exec("ROLLBACK;");
      throw err;
    }

    const updated = getOutcomesDashboardData();
    return NextResponse.json({ id: outcomeId, ...updated }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to record outcome." }, { status: 400 });
  }
}
