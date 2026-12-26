import { NextResponse } from "next/server";
import { runCareerCoach } from "@/lib/agents";
import { getServerSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { getProgramAnalysis, getSkillCatalog } from "@/lib/queries";
import { sanitizeTextInput } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(request);
    const body = (await request.json()) as {
      studentId?: string;
      question?: string;
      language?: "en" | "bn";
      history?: Array<{ role: string; content: string }>;
    };

    const studentId = sanitizeTextInput(
      body.studentId ?? session.studentId ?? "stu_004",
      40
    );
    const question = sanitizeTextInput(
      body.question ?? "What should I learn next?",
      600
    );
    const language = body.language === "bn" ? "bn" : "en";
    // Keep only last 6 turns of session memory (never persisted)
    const history = Array.isArray(body.history) ? body.history.slice(-6) : [];

    const db = getDb();
    const student = db
      .prepare("SELECT id, program_id, consent_coach FROM students WHERE id = ? OR pseudonym = ?")
      .get(studentId, studentId) as
      | { id: string; program_id: string; consent_coach: number }
      | undefined;

    if (!student) {
      return NextResponse.json({ error: "Student profile not found." }, { status: 404 });
    }

    if (!student.consent_coach) {
      return NextResponse.json(
        { error: "Student has opted out of AI coaching." },
        { status: 403 }
      );
    }

    // Notice: NEVER send name, phone, email, gender, religion, address, or district to AI!
    const skillRows = db
      .prepare("SELECT skill_id, level FROM student_skills WHERE student_id = ?")
      .all(student.id) as Array<{ skill_id: string; level: number }>;
    const studentSkillMap = new Map(skillRows.map((r) => [r.skill_id, r.level]));

    const analysis = getProgramAnalysis(student.program_id, []);
    const { skills, aliases } = getSkillCatalog();

    // Retrieve up to 5 most recent approved postings per skill and courses teaching each skill
    const postingRows = db
      .prepare(
        `SELECT ps.skill_id, p.id, p.title, p.posted_at
         FROM posting_skills ps
         JOIN postings p ON p.id = ps.posting_id
         WHERE p.status = 'approved'
         ORDER BY p.posted_at DESC`
      )
      .all() as Array<{
      skill_id: string;
      id: string;
      title: string;
      posted_at: string;
    }>;

    const postingsBySkill = new Map<string, Array<{ id: string; title: string }>>();
    for (const r of postingRows) {
      const arr = postingsBySkill.get(r.skill_id) ?? [];
      if (arr.length < 5 && !arr.some((x) => x.id === r.id)) {
        arr.push({ id: r.id, title: r.title });
        postingsBySkill.set(r.skill_id, arr);
      }
    }

    const courseRows = db
      .prepare(
        `SELECT cs.skill_id, c.id, c.title
         FROM course_skills cs
         JOIN courses c ON c.id = cs.course_id
         WHERE c.program_id = ?`
      )
      .all(student.program_id) as Array<{
      skill_id: string;
      id: string;
      title: string;
    }>;
    const coursesBySkill = new Map<string, Array<{ id: string; title: string }>>();
    for (const r of courseRows) {
      const arr = coursesBySkill.get(r.skill_id) ?? [];
      arr.push({ id: r.id, title: r.title });
      coursesBySkill.set(r.skill_id, arr);
    }

    const coachResponse = await runCareerCoach({
      studentId: student.id,
      studentProgramId: student.program_id,
      studentSkillMap,
      question,
      language,
      gaps: analysis.baseline.gaps,
      allSkills: skills,
      allAliases: aliases,
      coursesBySkill,
      postingsBySkill,
      sessionHistory: history,
    });

    return NextResponse.json(coachResponse);
  } catch {
    return NextResponse.json({ error: "Coach request failed." }, { status: 400 });
  }
}
