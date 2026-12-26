import { NextResponse } from "next/server";
import { runSkillExtractor } from "@/lib/agents";
import { getServerSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { normalizeTextForDuplicate, sanitizeTextInput } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(request);
    const body = (await request.json()) as {
      employerId?: string;
      title?: string;
      text?: string;
    };

    const employerId = sanitizeTextInput(body.employerId ?? session.employerId ?? "emp_01", 40);
    const title = sanitizeTextInput(body.title ?? "", 200);
    const text = sanitizeTextInput(body.text ?? "", 5000);

    if (title.length < 3 || text.length < 15) {
      return NextResponse.json(
        { error: "Please provide a job title (min 3 chars) and requirement text (min 15 chars)." },
        { status: 400 }
      );
    }

    const db = getDb();
    const existing = db
      .prepare("SELECT id, title, text FROM postings WHERE employer_id = ?")
      .all(employerId) as Array<{ id: string; title: string; text: string }>;

    const normTitle = normalizeTextForDuplicate(title);
    const normText = normalizeTextForDuplicate(text);
    const duplicate = existing.find(
      (p) =>
        normalizeTextForDuplicate(p.title) === normTitle &&
        normalizeTextForDuplicate(p.text) === normText
    );

    if (duplicate) {
      return NextResponse.json(
        {
          error: `Duplicate posting rejected: matches existing posting ${duplicate.id} for this employer.`,
          duplicate_of: duplicate.id,
        },
        { status: 409 }
      );
    }

    const extracted = await runSkillExtractor(title, text, `${employerId}:${title}`, session.role);
    return NextResponse.json({
      employerId,
      title,
      text,
      ...extracted,
    });
  } catch {
    return NextResponse.json({ error: "Failed to extract skills." }, { status: 400 });
  }
}
