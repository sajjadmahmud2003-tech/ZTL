import { NextResponse } from "next/server";
import { getServerSession, requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { normalizeTextForDuplicate, sanitizeTextInput } from "@/lib/validation";

export async function GET() {
  const db = getDb();
  const employers = db
    .prepare("SELECT id, name, sector, district FROM employers ORDER BY name")
    .all();
  const postings = db
    .prepare(
      `SELECT p.id, p.employer_id, p.title, p.text, p.posted_at, p.status, p.flags_json,
              e.name AS employer_name, e.sector, e.district
       FROM postings p JOIN employers e ON e.id = p.employer_id
       ORDER BY p.posted_at DESC LIMIT 60`
    )
    .all();
  return NextResponse.json({ employers, postings });
}

export async function POST(request: Request) {
  const session = await getServerSession(request);
  const auth = requireRole(session, ["employer", "admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = (await request.json()) as {
      employerId?: string;
      title?: string;
      text?: string;
      flags?: string[];
      skills?: Array<{
        skill_id: string;
        level: number;
        type: "required" | "preferred";
        evidence_sentence: string;
        confidence?: number;
      }>;
    };

    const employerId = sanitizeTextInput(body.employerId ?? session.employerId, 40);
    const title = sanitizeTextInput(body.title ?? "", 200);
    const text = sanitizeTextInput(body.text ?? "", 5000);
    const skills = Array.isArray(body.skills) ? body.skills : [];
    const flags = Array.isArray(body.flags) ? body.flags.map((f) => sanitizeTextInput(f, 60)) : [];

    if (!title || !text) {
      return NextResponse.json({ error: "Title and text are required." }, { status: 400 });
    }

    const db = getDb();
    const emp = db.prepare("SELECT id FROM employers WHERE id = ?").get(employerId);
    if (!emp) {
      return NextResponse.json({ error: "Unknown employer ID." }, { status: 400 });
    }

    const existing = db
      .prepare("SELECT id, title, text FROM postings WHERE employer_id = ?")
      .all(employerId) as Array<{ id: string; title: string; text: string }>;
    const normTitle = normalizeTextForDuplicate(title);
    const normText = normalizeTextForDuplicate(text);
    const dup = existing.find(
      (p) =>
        normalizeTextForDuplicate(p.title) === normTitle &&
        normalizeTextForDuplicate(p.text) === normText
    );
    if (dup) {
      return NextResponse.json(
        { error: `Duplicate posting rejected (${dup.id}).` },
        { status: 409 }
      );
    }

    const postingId = `post_${Date.now().toString(36)}`;
    const status =
      skills.length === 0 || flags.length > 0 ? "needs_review" : "pending";
    const now = new Date().toISOString();

    db.exec("BEGIN;");
    try {
      db.prepare(
        "INSERT INTO postings (id, employer_id, title, text, posted_at, status, flags_json) VALUES (?, ?, ?, ?, ?, ?, ?)"
      ).run(postingId, employerId, title, text, now, status, JSON.stringify(flags));

      const checkSkill = db.prepare("SELECT id FROM skills WHERE id = ?");
      const insSkill = db.prepare(
        "INSERT OR IGNORE INTO posting_skills (posting_id, skill_id, level, type, evidence_sentence, confidence) VALUES (?, ?, ?, ?, ?, ?)"
      );
      for (const sk of skills.slice(0, 15)) {
        if (!checkSkill.get(sk.skill_id)) continue;
        if (!text.includes(sk.evidence_sentence)) continue;
        const lvl = Math.min(5, Math.max(1, Math.round(Number(sk.level) || 3)));
        const typ = sk.type === "preferred" ? "preferred" : "required";
        insSkill.run(
          postingId,
          sk.skill_id,
          lvl,
          typ,
          sk.evidence_sentence,
          Number(sk.confidence ?? 0.85)
        );
      }

      db.prepare(
        "INSERT INTO audit_log (id, actor_role, action, entity, before, after, at) VALUES (?, ?, ?, ?, ?, ?, ?)"
      ).run(
        `aud_${Date.now()}`,
        session.role,
        "submit_posting",
        postingId,
        "{}",
        JSON.stringify({ title, status, skill_count: skills.length, flags }),
        now
      );
      db.exec("COMMIT;");
    } catch (err) {
      db.exec("ROLLBACK;");
      throw err;
    }

    return NextResponse.json({ id: postingId, status, flags }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to save posting." }, { status: 400 });
  }
}
