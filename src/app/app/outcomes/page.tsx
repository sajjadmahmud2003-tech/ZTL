"use client";

import React, { useCallback, useEffect, useState } from "react";
import { CheckCircle2, Lock, PlusCircle, ShieldAlert } from "lucide-react";
import { useAppContext } from "@/components/AppContext";
import { FormulaExplainer } from "@/components/FormulaExplainer";

interface PlacementMetrics {
  placementRate: number | null;
  label: string;
  responseRate: number;
  cohortSize: number;
  consentedCount: number;
  responded: number;
  employed: number;
  furtherStudy: number;
  seeking: number;
  avgMonthsToJob: number | null;
  privacyProtected: boolean;
}

interface OutcomesPayload {
  overall: PlacementMetrics;
  byProgram: Array<{ group: string; metrics: PlacementMetrics }>;
  byCohort: Array<{ group: string; metrics: PlacementMetrics }>;
  totalOutcomeRecords: number;
  excludedNonConsentCount: number;
  students: Array<{
    id: string;
    pseudonym: string;
    program_id: string;
    consent_outcomes: number;
  }>;
}

export default function OutcomesPage() {
  const { role, switchRole } = useAppContext();
  const [data, setData] = useState<OutcomesPayload | null>(null);
  const [loading, setLoading] = useState(true);

  const [studentId, setStudentId] = useState("stu_004");
  const [status, setStatus] = useState<"employed" | "further_study" | "unemployed">("employed");
  const [monthsToJob, setMonthsToJob] = useState("2");
  const [consent, setConsent] = useState(true);
  const [cohortGroup, setCohortGroup] = useState("BSc CSE — Dhaka Main");
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const loadOutcomes = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/outcomes", { cache: "no-store" });
      if (res.ok) {
        const json = (await res.json()) as OutcomesPayload;
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadOutcomes();
  }, [loadOutcomes]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setErr(null);

    const res = await fetch("/api/outcomes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentId,
        cohortGroup,
        status,
        monthsToJob: status === "employed" ? Number(monthsToJob) : null,
        consentOutcomes: consent,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setErr(json.error || "Failed to add outcome.");
      return;
    }
    setData(json);
    setMsg(
      consent
        ? "Consented graduate outcome recorded. Placement rate, response rate, and time-to-job updated."
        : "Outcome saved with consent OFF — excluded from placement analytics."
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0b6e44]">
            Feature F8 • Consent-Gated Graduate Outcomes
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Graduate Outcomes &amp; Placement Loop
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Tracks 6-month graduate placement, response rate, and time-to-job. Groups under 5 graduates show &ldquo;Not enough data&rdquo;.
          </p>
        </div>

        {(role !== "department_head" && role !== "admin") && (
          <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-xs">
            <span>Role: <strong>{role}</strong></span>
            <button
              type="button"
              onClick={() => void switchRole("department_head")}
              className="px-2.5 py-1 rounded bg-[#0b6e44] text-white font-semibold"
            >
              Switch to Dept Head
            </button>
          </div>
        )}
      </div>

      {loading && !data ? (
        <div className="bg-white rounded-xl border border-slate-200 p-6 text-xs text-slate-500">
          Loading graduate outcomes...
        </div>
      ) : data ? (
        <>
          {/* Overall Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-emerald-200 p-4">
              <p className="text-xs text-slate-500 font-medium">Overall Placement Rate</p>
              <p className="text-3xl font-extrabold text-[#0b6e44] tabular-nums mt-1">
                {data.overall.label}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                {data.overall.employed} employed / ({data.overall.responded} − {data.overall.furtherStudy})
              </p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <p className="text-xs text-slate-500 font-medium">Response Rate</p>
              <p className="text-2xl font-bold text-slate-900 tabular-nums mt-1">
                {data.overall.responseRate}%
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                {data.overall.responded} consented responses
              </p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <p className="text-xs text-slate-500 font-medium">Avg Time to Job</p>
              <p className="text-2xl font-bold text-slate-900 tabular-nums mt-1">
                {data.overall.avgMonthsToJob !== null
                  ? `${data.overall.avgMonthsToJob} mo`
                  : "N/A"}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">Months after graduation</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <p className="text-xs text-slate-500 font-medium">Privacy Exclusions</p>
              <p className="text-2xl font-bold text-amber-700 tabular-nums mt-1">
                {data.excludedNonConsentCount}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">Non-consent records excluded</p>
            </div>
          </div>

          <FormulaExplainer
            formula="PlacementRate = round(100 × employed / (responded − further_study)); ResponseRate = round(100 × responded / cohortSize)"
            notes="Students without outcome consent are excluded. Groups with fewer than 5 responded graduates return 'Not enough data'."
          />

          {/* Add Sample Outcome Form */}
          <form
            onSubmit={(e) => void handleSubmit(e)}
            className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
                <PlusCircle className="w-4 h-4 text-[#0b6e44]" />
                Record Graduate Outcome
              </h2>
              <button
                type="button"
                onClick={() => {
                  setStudentId("stu_004");
                  setCohortGroup("BSc CSE — Dhaka Main");
                  setStatus("employed");
                  setMonthsToJob("2");
                  setConsent(true);
                }}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-50 text-[#0b6e44] border border-emerald-200 hover:bg-emerald-100"
              >
                Load sample outcome
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Student</label>
                <select
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-2.5 py-2 bg-white"
                >
                  {data.students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.pseudonym}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Cohort Group</label>
                <select
                  value={cohortGroup}
                  onChange={(e) => setCohortGroup(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-2.5 py-2 bg-white"
                >
                  <option value="BSc CSE — Dhaka Main">BSc CSE — Dhaka Main</option>
                  <option value="BBA — Dhaka NU Cohort">BBA — Dhaka NU Cohort</option>
                  <option value="BSc CSE — 2024 Alumni">BSc CSE — 2024 Alumni</option>
                  <option value="BBA — 2024 Alumni">BBA — 2024 Alumni</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Outcome Status</label>
                <select
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as "employed" | "further_study" | "unemployed")
                  }
                  className="w-full border border-slate-300 rounded-lg px-2.5 py-2 bg-white"
                >
                  <option value="employed">Employed</option>
                  <option value="further_study">Further Study</option>
                  <option value="unemployed">Seeking / Unemployed</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Months to Job
                </label>
                <input
                  type="number"
                  min={0}
                  max={36}
                  disabled={status !== "employed"}
                  value={monthsToJob}
                  onChange={(e) => setMonthsToJob(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-2.5 py-2 disabled:bg-slate-100"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="accent-[#0b6e44]"
                />
                Graduate consent recorded for outcome analytics
              </label>

              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#0b6e44] text-white text-xs font-bold hover:bg-[#095737]"
              >
                Add Outcome
              </button>
            </div>

            {err && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-700" />
                <span>{err}</span>
              </div>
            )}
            {msg && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>{msg}</span>
              </div>
            )}
          </form>

          {/* Cohort Breakdown (shows small group privacy protection!) */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3">
            <h2 className="font-bold text-base text-slate-900">
              Outcomes by Cohort Group (Privacy Threshold: n &ge; 5)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-3">Cohort Group</th>
                    <th className="py-2 pr-3">Placement Rate</th>
                    <th className="py-2 pr-3">Response Rate</th>
                    <th className="py-2 pr-3">Consented Responses</th>
                    <th className="py-2">Avg Time to Job</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.byCohort.map((row) => (
                    <tr key={row.group}>
                      <td className="py-2.5 pr-3 font-bold text-slate-900">{row.group}</td>
                      <td className="py-2.5 pr-3">
                        {row.metrics.privacyProtected ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-semibold">
                            <Lock className="w-3 h-3" /> {row.metrics.label} (&lt;5 graduates)
                          </span>
                        ) : (
                          <span className="font-bold text-[#0b6e44] tabular-nums">
                            {row.metrics.label}
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 pr-3 tabular-nums">{row.metrics.responseRate}%</td>
                      <td className="py-2.5 pr-3 tabular-nums">
                        {row.metrics.responded} / {row.metrics.cohortSize}
                      </td>
                      <td className="py-2.5 tabular-nums">
                        {row.metrics.avgMonthsToJob !== null
                          ? `${row.metrics.avgMonthsToJob} months`
                          : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
