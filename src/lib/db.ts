import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  COURSES_SEED,
  EMPLOYERS_SEED,
  generateOutcomesSeed,
  generateStudentsSeed,
  INSTITUTIONS_SEED,
  POSTINGS_SEED,
  PROGRAMS_SEED,
  SKILLS_SEED,
} from "./seed-data";

let dbInstance: DatabaseSync | null = null;
let resolvedDbPath: string | null = null;

function resolveDbPath(): string {
  if (resolvedDbPath) return resolvedDbPath;
  if (process.env.SKILLBRIDGE_DB_PATH) {
    resolvedDbPath = process.env.SKILLBRIDGE_DB_PATH;
    return resolvedDbPath;
  }
  const localDir = path.join(process.cwd(), "data");
  try {
    fs.mkdirSync(localDir, { recursive: true });
    const probe = path.join(localDir, ".write_test");
    fs.writeFileSync(probe, "ok");
    fs.unlinkSync(probe);
    resolvedDbPath = path.join(localDir, "skillbridge.db");
    return resolvedDbPath;
  } catch {
    resolvedDbPath = path.join(os.tmpdir(), "skillbridge-bd.db");
    return resolvedDbPath;
  }
}

export function getDbPath(): string {
  return resolveDbPath();
}

export function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;
  const dbPath = resolveDbPath();
  dbInstance = new DatabaseSync(dbPath);
  dbInstance.exec("PRAGMA busy_timeout = 5000;");
  dbInstance.exec("PRAGMA journal_mode = WAL;");
  dbInstance.exec("PRAGMA foreign_keys = ON;");
  initSchema(dbInstance);
  ensureSeeded(dbInstance);
  return dbInstance;
}

function initSchema(db: DatabaseSync): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS institutions (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      district TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS programs (
      id TEXT PRIMARY KEY,
      institution_id TEXT NOT NULL REFERENCES institutions(id),
      name TEXT NOT NULL,
      max_credits INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS courses (
      id TEXT PRIMARY KEY,
      program_id TEXT NOT NULL REFERENCES programs(id),
      title TEXT NOT NULL,
      credits INTEGER NOT NULL,
      outcomes TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS skills (
      id TEXT PRIMARY KEY,
      name_en TEXT NOT NULL,
      name_bn TEXT NOT NULL,
      category TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS skill_aliases (
      alias TEXT PRIMARY KEY,
      skill_id TEXT NOT NULL REFERENCES skills(id)
    );

    CREATE TABLE IF NOT EXISTS course_skills (
      course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      skill_id TEXT NOT NULL REFERENCES skills(id),
      level INTEGER NOT NULL,
      PRIMARY KEY (course_id, skill_id)
    );

    CREATE TABLE IF NOT EXISTS employers (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      sector TEXT NOT NULL,
      district TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS postings (
      id TEXT PRIMARY KEY,
      employer_id TEXT NOT NULL REFERENCES employers(id),
      title TEXT NOT NULL,
      text TEXT NOT NULL,
      posted_at TEXT NOT NULL,
      status TEXT NOT NULL,
      flags_json TEXT NOT NULL DEFAULT '[]'
    );

    CREATE TABLE IF NOT EXISTS posting_skills (
      posting_id TEXT NOT NULL REFERENCES postings(id) ON DELETE CASCADE,
      skill_id TEXT NOT NULL REFERENCES skills(id),
      level INTEGER NOT NULL,
      type TEXT NOT NULL,
      evidence_sentence TEXT NOT NULL,
      confidence REAL NOT NULL DEFAULT 0.9,
      PRIMARY KEY (posting_id, skill_id)
    );

    CREATE TABLE IF NOT EXISTS students (
      id TEXT PRIMARY KEY,
      pseudonym TEXT NOT NULL,
      program_id TEXT NOT NULL REFERENCES programs(id),
      district TEXT NOT NULL DEFAULT 'Dhaka',
      consent_outcomes INTEGER NOT NULL DEFAULT 1,
      consent_coach INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS student_skills (
      student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
      skill_id TEXT NOT NULL REFERENCES skills(id),
      level INTEGER NOT NULL,
      source TEXT NOT NULL,
      PRIMARY KEY (student_id, skill_id)
    );

    CREATE TABLE IF NOT EXISTS proposals (
      id TEXT PRIMARY KEY,
      program_id TEXT NOT NULL REFERENCES programs(id),
      course TEXT NOT NULL,
      credits INTEGER NOT NULL DEFAULT 3,
      outcomes TEXT NOT NULL DEFAULT '',
      skills_json TEXT NOT NULL DEFAULT '[]',
      status TEXT NOT NULL,
      reason TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS outcomes (
      id TEXT PRIMARY KEY,
      student_id TEXT NOT NULL REFERENCES students(id),
      cohort_group TEXT NOT NULL DEFAULT '2025 Cohort',
      status TEXT NOT NULL,
      months_to_job REAL,
      recorded_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS ai_runs (
      id TEXT PRIMARY KEY,
      task TEXT NOT NULL,
      input_ref TEXT NOT NULL,
      output TEXT NOT NULL,
      validation TEXT NOT NULL,
      fallback_used INTEGER NOT NULL,
      model TEXT NOT NULL,
      latency_ms INTEGER NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS audit_log (
      id TEXT PRIMARY KEY,
      actor_role TEXT NOT NULL,
      action TEXT NOT NULL,
      entity TEXT NOT NULL,
      before TEXT NOT NULL,
      after TEXT NOT NULL,
      at TEXT NOT NULL
    );
  `);
}

function daysAgoIso(days: number): string {
  return new Date(Date.now() - days * 86400000).toISOString();
}

function ensureSeeded(db: DatabaseSync): void {
  const row = db.prepare("SELECT COUNT(*) AS cnt FROM institutions").get() as {
    cnt: number;
  };
  if (row.cnt > 0) return;
  seedDatabase(db);
}

export function resetDatabase(): void {
  const db = getDb();
  db.exec(`
    DELETE FROM audit_log;
    DELETE FROM ai_runs;
    DELETE FROM outcomes;
    DELETE FROM proposals;
    DELETE FROM student_skills;
    DELETE FROM students;
    DELETE FROM posting_skills;
    DELETE FROM postings;
    DELETE FROM employers;
    DELETE FROM course_skills;
    DELETE FROM skill_aliases;
    DELETE FROM skills;
    DELETE FROM courses;
    DELETE FROM programs;
    DELETE FROM institutions;
  `);
  seedDatabase(db);
  db.prepare(
    "INSERT INTO audit_log (id, actor_role, action, entity, before, after, at) VALUES (?, ?, ?, ?, ?, ?, ?)"
  ).run(
    `aud_${Date.now()}`,
    "admin",
    "reset_demo_data",
    "database",
    "{}",
    JSON.stringify({ note: "Demo database reset to synthetic baseline" }),
    new Date().toISOString()
  );
}

function seedDatabase(db: DatabaseSync): void {
  db.exec("BEGIN;");
  try {
    const insInst = db.prepare(
      "INSERT INTO institutions (id, name, type, district) VALUES (?, ?, ?, ?)"
    );
    for (const inst of INSTITUTIONS_SEED) {
      insInst.run(inst.id, inst.name, inst.type, inst.district);
    }

    const insProg = db.prepare(
      "INSERT INTO programs (id, institution_id, name, max_credits) VALUES (?, ?, ?, ?)"
    );
    for (const prog of PROGRAMS_SEED) {
      insProg.run(prog.id, prog.institution_id, prog.name, prog.max_credits);
    }

    const insSkill = db.prepare(
      "INSERT INTO skills (id, name_en, name_bn, category) VALUES (?, ?, ?, ?)"
    );
    const insAlias = db.prepare(
      "INSERT OR IGNORE INTO skill_aliases (alias, skill_id) VALUES (?, ?)"
    );
    for (const sk of SKILLS_SEED) {
      insSkill.run(sk.id, sk.name_en, sk.name_bn, sk.category);
      insAlias.run(sk.name_en.toLowerCase(), sk.id);
      insAlias.run(sk.name_bn.toLowerCase(), sk.id);
      for (const alias of sk.aliases) {
        insAlias.run(alias.toLowerCase(), sk.id);
      }
    }

    const insCourse = db.prepare(
      "INSERT INTO courses (id, program_id, title, credits, outcomes) VALUES (?, ?, ?, ?, ?)"
    );
    const insCourseSkill = db.prepare(
      "INSERT INTO course_skills (course_id, skill_id, level) VALUES (?, ?, ?)"
    );
    for (const c of COURSES_SEED) {
      insCourse.run(c.id, c.program_id, c.title, c.credits, c.outcomes);
      for (const cs of c.skills) {
        insCourseSkill.run(c.id, cs.skill_id, cs.level);
      }
    }

    const insEmp = db.prepare(
      "INSERT INTO employers (id, name, sector, district) VALUES (?, ?, ?, ?)"
    );
    for (const emp of EMPLOYERS_SEED) {
      insEmp.run(emp.id, emp.name, emp.sector, emp.district);
    }

    const insPosting = db.prepare(
      "INSERT INTO postings (id, employer_id, title, text, posted_at, status, flags_json) VALUES (?, ?, ?, ?, ?, ?, ?)"
    );
    const insPostSkill = db.prepare(
      "INSERT INTO posting_skills (posting_id, skill_id, level, type, evidence_sentence, confidence) VALUES (?, ?, ?, ?, ?, ?)"
    );
    for (const p of POSTINGS_SEED) {
      insPosting.run(
        p.id,
        p.employer_id,
        p.title,
        p.text,
        daysAgoIso(p.days_ago),
        p.status,
        JSON.stringify(p.flags)
      );
      for (const ps of p.skills) {
        insPostSkill.run(
          p.id,
          ps.skill_id,
          ps.level,
          ps.type,
          ps.evidence_sentence,
          0.92
        );
      }
    }

    const students = generateStudentsSeed();
    const insStudent = db.prepare(
      "INSERT INTO students (id, pseudonym, program_id, district, consent_outcomes, consent_coach) VALUES (?, ?, ?, ?, ?, ?)"
    );
    const insStudentSkill = db.prepare(
      "INSERT INTO student_skills (student_id, skill_id, level, source) VALUES (?, ?, ?, ?)"
    );
    for (const s of students) {
      insStudent.run(
        s.id,
        s.pseudonym,
        s.program_id,
        s.district,
        s.consent_outcomes,
        s.consent_coach
      );
      for (const ss of s.skills) {
        insStudentSkill.run(s.id, ss.skill_id, ss.level, ss.source);
      }
    }

    const outcomes = generateOutcomesSeed();
    const insOutcome = db.prepare(
      "INSERT INTO outcomes (id, student_id, cohort_group, status, months_to_job, recorded_at) VALUES (?, ?, ?, ?, ?, ?)"
    );
    for (const o of outcomes) {
      insOutcome.run(
        o.id,
        o.student_id,
        o.cohort_group,
        o.status,
        o.months_to_job,
        daysAgoIso(o.days_ago)
      );
    }

    // Seed 1 initial pending proposal so Admin Review always shows realistic history, plus 1 audit entry
    db.prepare(
      "INSERT INTO proposals (id, program_id, course, credits, outcomes, skills_json, status, reason, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    ).run(
      "prop_seed_01",
      "prog_bba",
      "Power BI, Digital Payments & E-Commerce Analytics",
      3,
      "Build Power BI dashboards, track SEO/e-commerce funnels, and analyze MFS/FinTech KPIs.",
      JSON.stringify([
        { skill_id: "sk_powerbi", level: 3 },
        { skill_id: "sk_ecom", level: 3 },
        { skill_id: "sk_seo", level: 3 },
        { skill_id: "sk_fintech", level: 3 },
        { skill_id: "sk_sql", level: 3 },
      ]),
      "pending",
      "Addresses top Banking & E-Commerce demand gaps in Dhaka NU BBA cohort.",
      daysAgoIso(2)
    );

    db.prepare(
      "INSERT INTO ai_runs (id, task, input_ref, output, validation, fallback_used, model, latency_ms, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    ).run(
      "airun_seed_01",
      "skill_extractor",
      "post_07",
      JSON.stringify({ skills_extracted: 4, bilingual: true }),
      "passed_schema_and_substring_check",
      1,
      "rule-based-fallback-v1",
      14,
      daysAgoIso(2)
    );

    db.prepare(
      "INSERT INTO audit_log (id, actor_role, action, entity, before, after, at) VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).run(
      "aud_seed_01",
      "department_head",
      "submit_proposal",
      "prop_seed_01",
      "{}",
      JSON.stringify({ program_id: "prog_bba", course: "Power BI, Digital Payments & E-Commerce Analytics", status: "pending" }),
      daysAgoIso(2)
    );

    db.exec("COMMIT;");
  } catch (err) {
    db.exec("ROLLBACK;");
    throw err;
  }
}
