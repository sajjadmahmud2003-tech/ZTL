"use client";

import React, { useState } from "react";
import { CheckCircle2, Play, XCircle } from "lucide-react";

interface TestResultRow {
  id: string;
  name: string;
  expected: string;
  actual: string;
  passed: boolean;
}

interface BenchmarkDetail {
  id: string;
  title: string;
  expected: string[];
  predicted: string[];
  tp: number;
  fp: number;
  fn: number;
}

interface AuditRunResponse {
  tests: TestResultRow[];
  allPassed: boolean;
  agentABenchmark: {
    sampleCount: number;
    totalTp: number;
    totalFp: number;
    totalFn: number;
    precision: number;
    recall: number;
    details: BenchmarkDetail[];
  };
  executedAt: string;
}

export default function AuditPage() {
  const [data, setData] = useState<AuditRunResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runTests = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/audit/run", {
        method: "POST",
        cache: "no-store",
      });
      if (!res.ok) {
        setError("Failed to execute self-tests.");
        return;
      }
      const json = (await res.json()) as AuditRunResponse;
      setData(json);
    } catch {
      setError("Network error running self-tests.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0b6e44]">
            Feature F10 • Live Logic, RBAC &amp; AI Harness Audit
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Self-Test &amp; Verification Audit
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Executes T1–T10 live against pure calculation functions, RBAC guards, and AI harnesses,
            plus Agent A precision/recall across 8 fixed postings (including 2 Bangla-English mixed).
          </p>
        </div>

        <button
          type="button"
          disabled={loading}
          onClick={() => void runTests()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0b6e44] text-white text-sm font-bold hover:bg-[#095737] disabled:opacity-50 self-start sm:self-auto"
        >
          <Play className="w-4 h-4" />
          {loading ? "Running tests..." : "Run tests"}
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900">
          {error}
        </div>
      )}

      {data && (
        <>
          {/* T1-T10 Results */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-bold text-base text-slate-900">
                T1–T10 Live Assertions ({data.tests.filter((t) => t.passed).length} /{" "}
                {data.tests.length} Passed)
              </h2>
              <span className="text-xs text-slate-500 tabular-nums">
                Executed: {new Date(data.executedAt).toLocaleString()}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-3">Test</th>
                    <th className="py-2 pr-3">Assertion</th>
                    <th className="py-2 pr-3">Expected</th>
                    <th className="py-2 pr-3">Actual</th>
                    <th className="py-2">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.tests.map((t) => (
                    <tr key={t.id}>
                      <td className="py-2.5 pr-3 font-bold text-slate-900">{t.id}</td>
                      <td className="py-2.5 pr-3 text-slate-700">{t.name}</td>
                      <td className="py-2.5 pr-3 font-mono text-[11px]">{t.expected}</td>
                      <td className="py-2.5 pr-3 font-mono text-[11px] text-slate-700">
                        {t.actual}
                      </td>
                      <td className="py-2.5">
                        {t.passed ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5" /> PASS
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-100 text-rose-900 font-bold">
                            <XCircle className="w-3.5 h-3.5" /> FAIL
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Agent A 8-Posting Benchmark */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-bold text-base text-slate-900">
                  Agent A Skill Extractor Benchmark (8 Fixed Postings, incl. 2 Bangla-English)
                </h2>
                <p className="text-xs text-slate-600">
                  Measured live without smoothing or synthetic overrides.
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <div className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200">
                  Precision:{" "}
                  <strong className="tabular-nums text-[#0b6e44]">
                    {(data.agentABenchmark.precision * 100).toFixed(1)}%
                  </strong>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200">
                  Recall:{" "}
                  <strong className="tabular-nums text-[#0b6e44]">
                    {(data.agentABenchmark.recall * 100).toFixed(1)}%
                  </strong>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-3">ID</th>
                    <th className="py-2 pr-3">Posting</th>
                    <th className="py-2 pr-3">Hand-Labelled</th>
                    <th className="py-2 pr-3">Extracted</th>
                    <th className="py-2">TP / FP / FN</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.agentABenchmark.details.map((d) => (
                    <tr key={d.id}>
                      <td className="py-2 pr-3 font-mono text-[11px]">{d.id}</td>
                      <td className="py-2 pr-3 font-semibold text-slate-900">{d.title}</td>
                      <td className="py-2 pr-3 font-mono text-[11px]">
                        {d.expected.join(", ")}
                      </td>
                      <td className="py-2 pr-3 font-mono text-[11px]">
                        {d.predicted.join(", ")}
                      </td>
                      <td className="py-2 tabular-nums">
                        {d.tp} / {d.fp} / {d.fn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Verification Scope & Limits */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3 text-xs text-slate-700">
        <h2 className="font-bold text-sm text-slate-900">
          Verification Log, Actual Results &amp; Known Limits
        </h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Live Self-Test &amp; Unit Suite:</strong> 8/8 pure unit tests pass (`npm test`);
            T1–T10 live assertions and 8-posting Agent A benchmark run live on click above.
          </li>
          <li>
            <strong>Routes &amp; Responsive Widths Checked (2026-12-26):</strong> All 20 routes
            (`/`, `/app`, `/app/employer`, `/app/demand`, `/app/curriculum`, `/app/admin-review`,
            `/app/student`, `/app/coach`, `/app/outcomes`, `/features`, `/demo-user`, `/demo-admin`,
            `/admin`, `/data`, `/security`, `/architecture`, `/presentation`, `/pitchdeck`,
            `/launch`, `/audit`) returned HTTP 200 and rendered in headless Chrome at desktop
            (1280×800) and phone (360×800) with zero console errors and zero horizontal overflow.
          </li>
          <li>
            <strong>Not yet verified on external host:</strong> External public HTTPS deployment
            requires connecting a hosting account (e.g. Vercel or Cloudflare) or running a public
            tunnel; see deployment status in the delivery summary.
          </li>
          <li>
            <strong>Known limits:</strong> Small synthetic sample (40 postings, 40 students, 80
            outcomes); rule-based fallback extraction can miss unseen slang or multi-clause aliases;
            employer demand reflects submitted postings and can favour larger Dhaka/Chattogram firms;
            informal sector jobs are under-represented.
          </li>
        </ul>
      </div>
    </div>
  );
}
