"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Bot, CheckCircle2, GraduationCap, ShieldCheck } from "lucide-react";
import { FormulaExplainer } from "@/components/FormulaExplainer";

interface BreakdownItem {
  skill_id: string;
  skillName: string;
  skillNameBn: string;
  type: "required" | "preferred";
  typeWeight: number;
  requiredLevel: number;
  studentLevel: number;
  matchedLevel: number;
  earnedWeighted: number;
  possibleWeighted: number;
  missingGap: number;
}

interface StudentMatchPayload {
  students: Array<{
    id: string;
    pseudonym: string;
    program_id: string;
    district: string;
    program_name: string;
  }>;
  student: {
    id: string;
    pseudonym: string;
    program_id: string;
    district: string;
    program_name: string;
  };
  studentSkills: Array<{
    skill_id: string;
    level: number;
    source: string;
    name_en: string;
    name_bn: string;
  }>;
  postings: Array<{
    id: string;
    title: string;
    employer_name: string;
    sector: string;
    district: string;
  }>;
  selectedPosting: {
    id: string;
    title: string;
    text: string;
    employer_name: string;
    sector: string;
    district: string;
  };
  matchResult: {
    matchPercent: number | null;
    label: string;
    numerator: number;
    denominator: number;
    breakdown: BreakdownItem[];
    missingSkills: BreakdownItem[];
  };
  fairnessCheck: {
    actualDistrict: string;
    counterfactualDistrict: string;
    actualScore: number | null;
    counterfactualScore: number | null;
    invariant: boolean;
  };
}

export default function StudentPage() {
  const [studentId, setStudentId] = useState("stu_004");
  const [postingId, setPostingId] = useState("post_01");
  const [data, setData] = useState<StudentMatchPayload | null>(null);
  const [loading, setLoading] = useState(true);

  const loadMatch = useCallback(async (stuId: string, postId: string) => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({ studentId: stuId, postingId: postId });
      const res = await fetch(`/api/student?${qs.toString()}`, { cache: "no-store" });
      if (res.ok) {
        const json = (await res.json()) as StudentMatchPayload;
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMatch(studentId, postingId);
  }, [studentId, postingId, loadMatch]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0b6e44]">
            Feature F6 • Skills-Only Student Match
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Student Skills Match
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Transparent weighted match score using skills only — never gender, name, district, or institution.
          </p>
        </div>
        <Link
          href="/app/coach"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0b6e44] text-white text-xs font-bold hover:bg-[#095737] self-start sm:self-auto"
        >
          <Bot className="w-4 h-4" /> Ask AI Career Coach →
        </Link>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="student-select" className="block text-xs font-semibold text-slate-700 mb-1">
            Sample Student (Pseudonymous)
          </label>
          <select
            id="student-select"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white font-medium"
          >
            {(data?.students ?? [{ id: "stu_004", pseudonym: "Student-004", program_name: "BSc CSE (sample)" }]).map((s) => (
              <option key={s.id} value={s.id}>
                {s.pseudonym} — {s.program_name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="posting-select" className="block text-xs font-semibold text-slate-700 mb-1">
            Target Job Posting (Approved)
          </label>
          <select
            id="posting-select"
            value={postingId}
            onChange={(e) => setPostingId(e.target.value)}
            className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white font-medium"
          >
            {(data?.postings ?? [{ id: "post_01", title: "Junior Full-Stack Engineer (Dhaka)", employer_name: "Padma Stack", sector: "IT" }]).map((p) => (
              <option key={p.id} value={p.id}>
                {p.id}: {p.title} ({p.sector})
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading && !data ? (
        <div className="bg-white rounded-xl border border-slate-200 p-6 text-xs text-slate-500">
          Computing student match...
        </div>
      ) : data ? (
        <>
          {/* Match Result + Fairness Check */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl border border-emerald-200 p-5 space-y-1">
              <p className="text-xs font-semibold text-slate-500">
                Match Score ({data.student.pseudonym})
              </p>
              <p className="text-4xl font-extrabold text-[#0b6e44] tabular-nums">
                {data.matchResult.label}
              </p>
              <p className="text-xs font-mono text-slate-600">
                100 × {data.matchResult.numerator} / {data.matchResult.denominator} ={" "}
                {data.matchResult.matchPercent !== null
                  ? ((100 * data.matchResult.numerator) / data.matchResult.denominator).toFixed(1)
                  : "N/A"}{" "}
                → {data.matchResult.label}
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-1">
              <p className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-[#0b6e44]" />
                Missing / Below-Target Skills
              </p>
              <p className="text-2xl font-bold text-rose-700 tabular-nums">
                {data.matchResult.missingSkills.length}
              </p>
              <p className="text-xs text-slate-600">
                {data.matchResult.missingSkills.length === 0
                  ? "All posting requirements met!"
                  : data.matchResult.missingSkills
                      .map((m) => `${m.skillName} (gap ${m.missingGap})`)
                      .join(", ")}
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-1">
              <p className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0b6e44]" />
                Responsible AI Fairness Check
              </p>
              <p className="text-xs font-bold text-emerald-800 flex items-center gap-1 mt-1">
                <CheckCircle2 className="w-4 h-4" />
                District-Invariant: {data.fairnessCheck.invariant ? "Verified" : "Failed"}
              </p>
              <p className="text-[11px] text-slate-600">
                {data.fairnessCheck.actualDistrict}: {data.fairnessCheck.actualScore}% vs{" "}
                {data.fairnessCheck.counterfactualDistrict}:{" "}
                {data.fairnessCheck.counterfactualScore}% (skills-only matching)
              </p>
            </div>
          </div>

          <FormulaExplainer
            formula="StudentMatch = round_half_up(100 × Σ(min(studentLevel, requiredLevel) × typeWeight) / Σ(requiredLevel × typeWeight))"
            notes="required typeWeight = 2, preferred typeWeight = 1. Personal attributes (district, gender, name, institution) are excluded from matching."
          />

          {/* Per-Skill Breakdown Table */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3">
            <h2 className="font-bold text-base text-slate-900">
              Per-Skill Match Breakdown — {data.selectedPosting.title}
            </h2>
            <p className="text-xs text-slate-600 italic">
              {data.selectedPosting.employer_name} ({data.selectedPosting.district}): &ldquo;
              {data.selectedPosting.text}&rdquo;
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-3">Skill</th>
                    <th className="py-2 pr-3">Type (Weight)</th>
                    <th className="py-2 pr-3">Student Level</th>
                    <th className="py-2 pr-3">Required Level</th>
                    <th className="py-2 pr-3">Formula Term</th>
                    <th className="py-2">Gap</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.matchResult.breakdown.map((b) => (
                    <tr key={b.skill_id}>
                      <td className="py-2.5 pr-3">
                        <span className="font-bold text-slate-900">{b.skillName}</span>
                        <span className="block text-[11px] text-slate-500">{b.skillNameBn}</span>
                      </td>
                      <td className="py-2.5 pr-3">
                        <span
                          className={`px-2 py-0.5 rounded font-semibold ${
                            b.type === "required"
                              ? "bg-emerald-100 text-emerald-900"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {b.type} (×{b.typeWeight})
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 tabular-nums font-semibold">
                        L{b.studentLevel}
                      </td>
                      <td className="py-2.5 pr-3 tabular-nums">L{b.requiredLevel}</td>
                      <td className="py-2.5 pr-3 font-mono text-[11px] text-slate-700">
                        min({b.studentLevel},{b.requiredLevel})×{b.typeWeight} ={" "}
                        <strong>{b.earnedWeighted}</strong> / {b.possibleWeighted}
                      </td>
                      <td className="py-2.5 tabular-nums">
                        {b.missingGap > 0 ? (
                          <span className="text-rose-700 font-bold">-{b.missingGap} level</span>
                        ) : (
                          <span className="text-emerald-700 font-semibold">Met</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Student's Own Skill Profile */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3">
            <h2 className="font-bold text-sm text-slate-900">
              {data.student.pseudonym} Recorded Skills ({data.studentSkills.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              {data.studentSkills.map((s) => (
                <span
                  key={s.skill_id}
                  className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-800"
                >
                  <strong>{s.name_en}</strong> • L{s.level}{" "}
                  <span className="text-[10px] text-slate-500">({s.source})</span>
                </span>
              ))}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
