"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Download, FileSpreadsheet, Send } from "lucide-react";
import { useAppContext } from "@/components/AppContext";
import { FormulaExplainer } from "@/components/FormulaExplainer";

interface GapItem {
  skill_id: string;
  name_en: string;
  name_bn: string;
  category: string;
  demand: number;
  targetLevel: number;
  taughtLevel: number;
  coverage: number;
  priority: number;
  status: "covered" | "partial" | "missing";
  postingCount: number;
  postingIds: string[];
}

interface CandidateCourse {
  id: string;
  program_id: string;
  title: string;
  credits: number;
  outcomes: string;
  skills: Array<{ skill_id: string; level: number }>;
}

interface CurriculumPayload {
  programs: Array<{ id: string; name: string; max_credits: number; institution_name: string }>;
  program: { id: string; name: string; max_credits: number; institution_name: string };
  currentCredits: number;
  maxCredits: number;
  exceedsCreditLimit: boolean;
  totalCreditsIfAdded: number;
  baseline: {
    alignment: { score: number | null; label: string };
    gaps: GapItem[];
    counts: { covered: number; partial: number; missing: number };
  };
  simulated: {
    alignment: { score: number | null; label: string };
    counts: { covered: number; partial: number; missing: number };
  };
  candidateCourses: CandidateCourse[];
  proposals: Array<{
    id: string;
    course: string;
    credits: number;
    status: string;
    reason: string;
    created_at: string;
  }>;
  explanations: Array<{ skill_id: string; explanation: string; cited_ids: string[] }>;
  postingMetaMap: Record<
    string,
    { id: string; title: string; employer_name: string; sector: string; district: string }
  >;
}

export default function CurriculumPage() {
  const { role, switchRole } = useAppContext();
  const [programId, setProgramId] = useState("prog_bsc_cse");
  const [selectedSimIds, setSelectedSimIds] = useState<string[]>([]);
  const [data, setData] = useState<CurriculumPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState<string | null>(null);
  const [submitErr, setSubmitErr] = useState<string | null>(null);

  const loadAnalysis = useCallback(async (progId: string, simIds: string[]) => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({
        programId: progId,
        simulate: simIds.join(","),
      });
      const res = await fetch(`/api/curriculum?${qs.toString()}`, { cache: "no-store" });
      if (res.ok) {
        const json = (await res.json()) as CurriculumPayload;
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAnalysis(programId, selectedSimIds);
  }, [programId, selectedSimIds, loadAnalysis]);

  const toggleCourse = (courseId: string) => {
    setSubmitMsg(null);
    setSubmitErr(null);
    setSelectedSimIds((prev) =>
      prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId]
    );
  };

  const handleSubmitProposal = async () => {
    if (selectedSimIds.length === 0) return;
    setSubmitting(true);
    setSubmitMsg(null);
    setSubmitErr(null);
    try {
      const candidateId = selectedSimIds[0];
      const res = await fetch("/api/proposals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          programId,
          candidateId,
          reason: "Closes high-priority industry skill gaps identified in live demand.",
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setSubmitErr(json.error || "Failed to submit proposal.");
      } else {
        setSubmitMsg(
          `Proposal ${json.id} submitted (${json.course}) with status: ${json.status}. Ready for Curriculum Committee review.`
        );
        await loadAnalysis(programId, selectedSimIds);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const explMap = new Map(data?.explanations.map((e) => [e.skill_id, e]) ?? []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0b6e44]">
            Features F3, F4, F9 • Agent B (Gap Explainer)
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Curriculum Gap Analysis &amp; What-If Planner
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Compare taught courses against live employer demand, simulate new courses, and export CSV evidence.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Select academic program"
            value={programId}
            onChange={(e) => {
              setProgramId(e.target.value);
              setSelectedSimIds([]);
              setSubmitMsg(null);
              setSubmitErr(null);
            }}
            className="text-xs sm:text-sm font-semibold border border-slate-300 rounded-lg px-3 py-2 bg-white"
          >
            {(data?.programs ?? [
              { id: "prog_bsc_cse", name: "BSc CSE (sample)" },
              { id: "prog_bba", name: "BBA (sample)" },
            ]).map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <a
            href={`/api/curriculum/export?programId=${encodeURIComponent(programId)}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800"
          >
            <Download className="w-3.5 h-3.5" />
            Download report
          </a>
        </div>
      </div>

      {loading && !data ? (
        <div className="bg-white rounded-xl border border-slate-200 p-6 text-xs text-slate-500">
          Computing alignment score and gaps...
        </div>
      ) : data ? (
        <>
          {/* KPI Summary */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <p className="text-xs text-slate-500 font-medium">Alignment Score</p>
              <p className="text-3xl font-extrabold text-[#0b6e44] tabular-nums mt-1">
                {data.baseline.alignment.label}
                <span className="text-sm font-normal text-slate-400"> / 100</span>
              </p>
              <p className="text-[11px] text-slate-500 mt-1">{data.program.institution_name}</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <p className="text-xs text-slate-500 font-medium">Covered Skills</p>
              <p className="text-2xl font-bold text-emerald-700 tabular-nums mt-1">
                {data.baseline.counts.covered}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">Coverage = 100%</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <p className="text-xs text-slate-500 font-medium">Partial Gaps</p>
              <p className="text-2xl font-bold text-amber-600 tabular-nums mt-1">
                {data.baseline.counts.partial}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">Taught below target level</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <p className="text-xs text-slate-500 font-medium">Missing Skills</p>
              <p className="text-2xl font-bold text-rose-600 tabular-nums mt-1">
                {data.baseline.counts.missing}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">0 courses mapped</p>
            </div>
          </div>

          <FormulaExplainer
            formula="Coverage(skill) = min(taughtLevel / targetLevel, 1); AlignmentScore = round(100 × Σ(Demand × Coverage) / Σ Demand); GapPriority = Demand × (1 − Coverage)"
            notes="Target pilot goal (not a claimed outcome): raise Alignment Score to 80+ over two review cycles."
          />

          {/* F4: What-If Course Planner */}
          <section className="bg-white rounded-xl border border-emerald-200 p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-bold text-base text-slate-900">
                  What-If Course Planner (F4)
                </h2>
                <p className="text-xs text-slate-600">
                  Tick a proposed course to preview score before &amp; after, then submit for Committee approval.
                </p>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs">
                <div>
                  <span className="text-slate-500">Before:</span>{" "}
                  <strong className="tabular-nums text-slate-900">
                    {data.baseline.alignment.label}
                  </strong>
                </div>
                <span className="text-slate-400">→</span>
                <div>
                  <span className="text-slate-500">After:</span>{" "}
                  <strong className="tabular-nums text-[#0b6e44]">
                    {data.simulated.alignment.label}
                  </strong>
                </div>
                <span className="text-slate-300">|</span>
                <div className={data.exceedsCreditLimit ? "text-rose-700 font-bold" : "text-slate-700"}>
                  Credits: {data.totalCreditsIfAdded} / {data.maxCredits}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {data.candidateCourses.map((c) => {
                const checked = selectedSimIds.includes(c.id);
                return (
                  <label
                    key={c.id}
                    className={`cursor-pointer rounded-lg border p-3 text-xs space-y-1.5 transition ${
                      checked
                        ? "border-[#0b6e44] bg-emerald-50/70"
                        : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 font-bold text-slate-900">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCourse(c.id)}
                          className="accent-[#0b6e44]"
                        />
                        <span>{c.title}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold shrink-0">
                        +{c.credits} cr
                      </span>
                    </div>
                    <p className="text-slate-600 leading-relaxed">{c.outcomes}</p>
                  </label>
                );
              })}
            </div>

            {data.exceedsCreditLimit && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-700 shrink-0" />
                <span>
                  Credit limit warning: {data.totalCreditsIfAdded} credits exceeds{" "}
                  {data.program.name} limit of {data.maxCredits}. Submitting will be blocked with this reason.
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="text-xs text-slate-500">
                {(role !== "department_head" && role !== "admin") && (
                  <span>
                    Current role is <strong>{role}</strong>.{" "}
                    <button
                      type="button"
                      onClick={() => void switchRole("department_head")}
                      className="underline font-semibold text-[#0b6e44]"
                    >
                      Switch to Department Head
                    </button>{" "}
                    to submit proposals.
                  </span>
                )}
              </div>
              <button
                type="button"
                disabled={submitting || selectedSimIds.length === 0}
                onClick={() => void handleSubmitProposal()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0b6e44] text-white text-xs font-bold hover:bg-[#095737] disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                {submitting ? "Submitting..." : "Submit Proposal"}
              </button>
            </div>

            {submitErr && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900">
                {submitErr}
              </div>
            )}
            {submitMsg && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  {submitMsg}
                </span>
                <Link href="/app/admin-review" className="font-bold underline text-[#0b6e44]">
                  Review in Committee (/app/admin-review) →
                </Link>
              </div>
            )}

            {/* Existing Proposals */}
            {data.proposals.length > 0 && (
              <div className="border-t border-slate-100 pt-3 space-y-2">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Program Proposals ({data.proposals.length})
                </h3>
                <div className="divide-y divide-slate-100">
                  {data.proposals.map((pr) => (
                    <div
                      key={pr.id}
                      className="py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <span className="font-semibold text-slate-900">{pr.course}</span>{" "}
                        <span className="text-slate-500">({pr.credits} cr • {pr.id})</span>
                        <p className="text-[11px] text-slate-500">{pr.reason}</p>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded font-bold uppercase text-[11px] ${
                          pr.status === "approved"
                            ? "bg-emerald-100 text-emerald-900"
                            : pr.status === "rejected"
                              ? "bg-rose-100 text-rose-900"
                              : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {pr.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* F3: Ranked Gaps Table with Evidence Postings */}
          <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-[#0b6e44]" />
                Skill Gaps &amp; Supporting Postings ({data.baseline.gaps.length})
              </h2>
              <span className="text-xs text-slate-500">Sorted by Gap Priority descending</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-3">Skill</th>
                    <th className="py-2 pr-3">Status</th>
                    <th className="py-2 pr-3">Demand</th>
                    <th className="py-2 pr-3">Taught / Target</th>
                    <th className="py-2 pr-3">Priority</th>
                    <th className="py-2">Evidence Postings</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.baseline.gaps.map((g) => {
                    const expl = explMap.get(g.skill_id);
                    const isOpen = expandedSkill === g.skill_id;
                    return (
                      <React.Fragment key={g.skill_id}>
                        <tr>
                          <td className="py-2.5 pr-3">
                            <span className="font-bold text-slate-900">{g.name_en}</span>
                            <span className="block text-[11px] text-slate-500">{g.name_bn}</span>
                          </td>
                          <td className="py-2.5 pr-3">
                            <span
                              className={`px-2 py-0.5 rounded font-semibold uppercase text-[10px] ${
                                g.status === "covered"
                                  ? "bg-emerald-100 text-emerald-900"
                                  : g.status === "partial"
                                    ? "bg-amber-100 text-amber-900"
                                    : "bg-rose-100 text-rose-900"
                              }`}
                            >
                              {g.status}
                            </span>
                          </td>
                          <td className="py-2.5 pr-3 tabular-nums font-semibold">
                            {g.demand.toFixed(1)}
                          </td>
                          <td className="py-2.5 pr-3 tabular-nums">
                            L{g.taughtLevel} / L{g.targetLevel}
                          </td>
                          <td className="py-2.5 pr-3 tabular-nums font-bold text-rose-700">
                            {g.priority.toFixed(2)}
                          </td>
                          <td className="py-2.5">
                            <button
                              type="button"
                              onClick={() => setExpandedSkill(isOpen ? null : g.skill_id)}
                              className="text-[#0b6e44] font-semibold underline"
                            >
                              {isOpen ? "Hide" : `View ${g.postingIds.length} postings`}
                            </button>
                          </td>
                        </tr>
                        {isOpen && (
                          <tr className="bg-slate-50">
                            <td colSpan={6} className="p-3 space-y-2">
                              {expl && (
                                <p className="text-xs text-slate-700 bg-white border border-slate-200 rounded p-2">
                                  <strong>Agent B Gap Note:</strong> {expl.explanation}
                                </p>
                              )}
                              <div className="flex flex-wrap gap-2">
                                {g.postingIds.map((pid) => {
                                  const pm = data.postingMetaMap[pid];
                                  return (
                                    <div
                                      key={pid}
                                      className="text-[11px] bg-white border border-slate-200 rounded px-2.5 py-1.5"
                                    >
                                      <span className="font-bold text-slate-900">{pid}</span>:{" "}
                                      {pm ? `${pm.title} — ${pm.employer_name} (${pm.district})` : pid}
                                    </div>
                                  );
                                })}
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </>
      ) : null}
    </div>
  );
}
