import { NextResponse } from "next/server";
import { getServerSession, requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { sanitizeTextInput } from "@/lib/validation";

export async function POST(request: Request) {
  const session = await getServerSession(request);
  const auth = requireRole(session, ["admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = (await request.json()) as {
      mode?: "add_skill" | "add_alias";
      name_en?: string;
      name_bn?: string;
      category?: string;
      skill_id?: string;
      alias?: string;
    };

    const db = getDb();
    const now = new Date().toISOString();

    if (body.mode === "add_alias") {
      const skillId = sanitizeTextInput(body.skill_id ?? "", 60);
      const alias = sanitizeTextInput(body.alias ?? "", 80).toLowerCase();
      if (!skillId || !alias) {
        return NextResponse.json(
          { error: "skill_id and alias are required." },
          { status: 400 }
        );
      }
      const exists = db.prepare("SELECT id FROM skills WHERE id = ?").get(skillId);
      if (!exists) {
        return NextResponse.json({ error: "Skill not found." }, { status: 404 });
      }
      db.prepare("INSERT OR IGNORE INTO skill_aliases (alias, skill_id) VALUES (?, ?)").run(
        alias,
        skillId
      );
      db.prepare(
        "INSERT INTO audit_log (id, actor_role, action, entity, before, after, at) VALUES (?, ?, ?, ?, ?, ?, ?)"
      ).run(
        `aud_${Date.now()}`,
        session.role,
        "add_skill_alias",
        skillId,
        "{}",
        JSON.stringify({ alias, skill_id: skillId }),
        now
      );
      return NextResponse.json({ ok: true, alias, skill_id: skillId }, { status: 201 });
    }

    const name_en = sanitizeTextInput(body.name_en ?? "", 80);
    const name_bn = sanitizeTextInput(body.name_bn ?? name_en, 80);
    const category = sanitizeTextInput(body.category ?? "General", 50);
    if (name_en.length < 2) {
      return NextResponse.json({ error: "Skill name is required." }, { status: 400 });
    }
    const id = `sk_${name_en
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_|_$/g, "")
      .slice(0, 24)}_${Date.now().toString(36).slice(-3)}`;

    db.prepare(
      "INSERT INTO skills (id, name_en, name_bn, category) VALUES (?, ?, ?, ?)"
    ).run(id, name_en, name_bn, category);
    db.prepare("INSERT OR IGNORE INTO skill_aliases (alias, skill_id) VALUES (?, ?)").run(
      name_en.toLowerCase(),
      id
    );
    db.prepare(
      "INSERT INTO audit_log (id, actor_role, action, entity, before, after, at) VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).run(
      `aud_${Date.now()}`,
      session.role,
      "add_skill",
      id,
      "{}",
      JSON.stringify({ name_en, name_bn, category }),
      now
    );

    return NextResponse.json({ id, name_en, name_bn, category }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to update skill catalog." }, { status: 400 });
  }
}
