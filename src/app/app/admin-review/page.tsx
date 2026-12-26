"use client";

import React, { useCallback, useEffect, useState } from "react";
import { CheckCircle2, ClipboardCheck, ShieldAlert, XCircle } from "lucide-react";
import { useAppContext } from "@/components/AppContext";

interface ProposalRow {
  id: string;
  program_id: string;
  program_name: string;
  max_credits: number;
  course: string;
  credits: number;
  outcomes: string;
  status: string;
  reason: string;
  created_at: string;
}

interface AuditEntry {
  id: string;
  actor_role: string;
  action: string;
  entity: string;
  before: string;
  after: string;
  at: string;
}

export default function AdminReviewPage() {
  const { role, switchRole } = useAppContext();
  const [proposals, setProposals] = useState<ProposalRow[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditEntry[]>([]);
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setErr(null);
    try {
      const res = await fetch("/api/admin", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        setErr(data.error || "Access denied.");
      } else {
        setProposals(data.proposals ?? []);
        setAuditLogs(data.auditLogs ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData, role]);

  const handleDecision = async (
    proposalId: string,
    decision: "approved" | "rejected"
  ) => {
    setErr(null);
    setMsg(null);
    const reason =
      reasons[proposalId]?.trim() ||
      (decision === "approved"
        ? "Approved by Curriculum Committee to close high-priority demand gaps."
        : "Rejected pending syllabus credit rebalance.");

    const res = await fetch(`/api/proposals/${proposalId}/review`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ decision, reason }),
    });
    const data = await res.json();
    if (!res.ok) {
      setErr(data.error || "Committee decision failed.");
      return;
    }

    setMsg(
      decision === "approved"
        ? `Proposal ${proposalId} approved! Program Alignment Score updated: ${data.beforeScore} → ${data.afterScore}. Audit entry logged.`
        : `Proposal ${proposalId} rejected with reason. Audit entry logged.`
    );
    await loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0b6e44]">
            Feature F5 • Curriculum Committee Governance
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Committee Proposal Approval
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Only Admin / Curriculum Committee can approve or reject proposed course updates (enforced server-side).
          </p>
        </div>

        {role !== "admin" && (
          <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-xs">
            <span className="text-amber-900">
              Current role: <strong>{role}</strong>
            </span>
            <button
              type="button"
              onClick={() => void switchRole("admin")}
              className="px-3 py-1 rounded bg-slate-900 text-white font-semibold hover:bg-slate-800"
            >
              Switch to Admin
            </button>
          </div>
        )}
      </div>

      {err && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs sm:text-sm text-rose-900 flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
          <div>{err}</div>
        </div>
      )}

      {msg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs sm:text-sm text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{msg}</span>
        </div>
      )}

      {/* Proposals Queue */}
      <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-4">
        <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
          <ClipboardCheck className="w-4 h-4 text-[#0b6e44]" />
          Course Proposals ({proposals.length})
        </h2>

        {loading ? (
          <p className="text-xs text-slate-500">Loading proposals...</p>
        ) : proposals.length === 0 ? (
          <p className="text-xs text-slate-500">
            No proposals yet. Switch to Admin or Department Head to submit one from /app/curriculum.
          </p>
        ) : (
          <div className="space-y-3">
            {proposals.map((pr) => (
              <div
                key={pr.id}
                className="rounded-lg border border-slate-200 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-[#0b6e44]">
                      {pr.program_name}
                    </span>
                    <h3 className="font-bold text-sm text-slate-900">
                      {pr.course} ({pr.credits} credits)
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">{pr.outcomes}</p>
                    <p className="text-[11px] text-slate-500 mt-1">
                      ID: {pr.id} • Reason: {pr.reason}
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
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

                {pr.status === "pending" && (
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2 border-t border-slate-100">
                    <input
                      type="text"
                      value={reasons[pr.id] ?? ""}
                      onChange={(e) =>
                        setReasons((prev) => ({ ...prev, [pr.id]: e.target.value }))
                      }
                      placeholder="Committee reason (e.g. Approved to raise alignment score)"
                      className="flex-1 text-xs border border-slate-300 rounded-lg px-3 py-2"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void handleDecision(pr.id, "approved")}
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#0b6e44] text-white text-xs font-bold hover:bg-[#095737]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDecision(pr.id, "rejected")}
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Reject
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Audit Log */}
      <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3">
        <h2 className="font-bold text-base text-slate-900">
          Audit Log ({auditLogs.length})
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 pr-3">Time</th>
                <th className="py-2 pr-3">Actor Role</th>
                <th className="py-2 pr-3">Action</th>
                <th className="py-2 pr-3">Entity</th>
                <th className="py-2">After</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {auditLogs.slice(0, 15).map((a) => (
                <tr key={a.id}>
                  <td className="py-2 pr-3 text-slate-500 tabular-nums whitespace-nowrap">
                    {new Date(a.at).toLocaleString()}
                  </td>
                  <td className="py-2 pr-3 font-semibold">{a.actor_role}</td>
                  <td className="py-2 pr-3 font-mono text-[11px] text-[#0b6e44]">
                    {a.action}
                  </td>
                  <td className="py-2 pr-3 font-mono text-[11px]">{a.entity}</td>
                  <td className="py-2 font-mono text-[11px] text-slate-700 break-all">
                    {a.after}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
