"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, RefreshCw, ShieldAlert, ShieldCheck, XCircle } from "lucide-react";
import { useAppContext } from "@/components/AppContext";

interface AdminPayload {
  postings: Array<{
    id: string;
    title: string;
    status: string;
    flags_json: string;
    employer_name: string;
    sector: string;
    district: string;
  }>;
  proposals: Array<{
    id: string;
    program_name: string;
    course: string;
    credits: number;
    status: string;
    reason: string;
  }>;
  aiRuns: Array<{
    id: string;
    task: string;
    input_ref: string;
    validation: string;
    fallback_used: number;
    model: string;
    latency_ms: number;
    created_at: string;
  }>;
  auditLogs: Array<{
    id: string;
    actor_role: string;
    action: string;
    entity: string;
    after: string;
    at: string;
  }>;
  skills: Array<{ id: string; name_en: string; name_bn: string; category: string }>;
  aliases: Array<{ alias: string; skill_id: string }>;
}

export default function AdminConsolePage() {
  const { role, switchRole } = useAppContext();
  const [data, setData] = useState<AdminPayload | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillBn, setNewSkillBn] = useState("");
  const [newSkillCat, setNewSkillCat] = useState("Software");
  const [aliasSkillId, setAliasSkillId] = useState("sk_js");
  const [aliasText, setAliasText] = useState("");

  const loadAdmin = useCallback(async () => {
    setErr(null);
    const res = await fetch("/api/admin", { cache: "no-store" });
    const json = await res.json();
    if (!res.ok) {
      setErr(json.error || "Admin access required.");
      setData(null);
      return;
    }
    setData(json);
  }, []);

  useEffect(() => {
    void loadAdmin();
  }, [loadAdmin, role]);

  const handlePostingAction = async (id: string, decision: "approved" | "rejected") => {
    setErr(null);
    setMsg(null);
    const res = await fetch(`/api/postings/${id}/approve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ decision, reason: `Admin ${decision}` }),
    });
    const json = await res.json();
    if (!res.ok) {
      setErr(json.error || "Failed.");
      return;
    }
    setMsg(`Posting ${id} marked ${decision}.`);
    await loadAdmin();
  };

  const handleProposalAction = async (id: string, decision: "approved" | "rejected") => {
    setErr(null);
    setMsg(null);
    const res = await fetch(`/api/proposals/${id}/review`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        decision,
        reason: `Admin console ${decision} after review`,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setErr(json.error || "Failed.");
      return;
    }
    setMsg(`Proposal ${id} ${decision}.`);
    await loadAdmin();
  };

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setMsg(null);
    const res = await fetch("/api/admin/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: "add_skill",
        name_en: newSkillName,
        name_bn: newSkillBn || newSkillName,
        category: newSkillCat,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setErr(json.error || "Failed to add skill.");
      return;
    }
    setNewSkillName("");
    setNewSkillBn("");
    setMsg(`Added skill ${json.name_en} (${json.id}).`);
    await loadAdmin();
  };

  const handleAddAlias = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setMsg(null);
    const res = await fetch("/api/admin/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: "add_alias",
        skill_id: aliasSkillId,
        alias: aliasText,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setErr(json.error || "Failed to add alias.");
      return;
    }
    setAliasText("");
    setMsg(`Added alias "${json.alias}" → ${json.skill_id}.`);
    await loadAdmin();
  };

  const handleReset = async () => {
    setErr(null);
    setMsg(null);
    const res = await fetch("/api/admin/reset", { method: "POST" });
    const json = await res.json();
    if (!res.ok) {
      setErr(json.error || "Reset failed.");
      return;
    }
    setMsg("Demo database reset to clean synthetic baseline.");
    await loadAdmin();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0b6e44]">
            Platform Administration
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Admin Console
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Approve/reject postings, manage skills &amp; aliases, review proposals, inspect AI runs, and reset demo data.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {role !== "admin" && (
            <button
              type="button"
              onClick={() => void switchRole("admin")}
              className="px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
            >
              Switch to Admin Role
            </button>
          )}
          <button
            type="button"
            onClick={() => void handleReset()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-rose-300 bg-rose-50 text-rose-900 text-xs font-bold hover:bg-rose-100"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset Demo Data
          </button>
        </div>
      </div>

      {err && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs sm:text-sm text-rose-900 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-rose-700 shrink-0" />
          <span>{err}</span>
        </div>
      )}

      {msg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs sm:text-sm text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{msg}</span>
        </div>
      )}

      {data && (
        <>
          {/* Postings Moderation */}
          <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3">
            <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0b6e44]" />
              Employer Postings Moderation ({data.postings.length})
            </h2>
            <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
              {data.postings.slice(0, 15).map((p) => (
                <div
                  key={p.id}
                  className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-900">{p.title}</span>{" "}
                    <span className="text-slate-500">
                      ({p.id} • {p.employer_name} • {p.sector})
                    </span>
                    <span
                      className={`ml-2 px-2 py-0.5 rounded font-semibold uppercase text-[10px] ${
                        p.status === "approved"
                          ? "bg-emerald-100 text-emerald-900"
                          : p.status === "rejected"
                            ? "bg-rose-100 text-rose-900"
                            : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      {p.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => void handlePostingAction(p.id, "approved")}
                      className="px-2.5 py-1 rounded bg-[#0b6e44] text-white font-semibold hover:bg-[#095737]"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => void handlePostingAction(p.id, "rejected")}
                      className="px-2.5 py-1 rounded bg-rose-600 text-white font-semibold hover:bg-rose-700"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Skills & Aliases Management */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <form
              onSubmit={(e) => void handleAddSkill(e)}
              className="bg-white rounded-xl border border-slate-200 p-4 space-y-3 text-xs"
            >
              <h2 className="font-bold text-sm text-slate-900">
                Add Skill to Taxonomy ({data.skills.length} skills)
              </h2>
              <input
                type="text"
                required
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                placeholder="Skill English name (e.g. GraphQL)"
                className="w-full border border-slate-300 rounded-lg px-3 py-2"
              />
              <input
                type="text"
                value={newSkillBn}
                onChange={(e) => setNewSkillBn(e.target.value)}
                placeholder="Bangla name (optional)"
                className="w-full border border-slate-300 rounded-lg px-3 py-2"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSkillCat}
                  onChange={(e) => setNewSkillCat(e.target.value)}
                  placeholder="Category"
                  className="flex-1 border border-slate-300 rounded-lg px-3 py-2"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#0b6e44] text-white font-bold"
                >
                  Add Skill
                </button>
              </div>
            </form>

            <form
              onSubmit={(e) => void handleAddAlias(e)}
              className="bg-white rounded-xl border border-slate-200 p-4 space-y-3 text-xs"
            >
              <h2 className="font-bold text-sm text-slate-900">
                Add Skill Alias ({data.aliases.length} aliases)
              </h2>
              <select
                value={aliasSkillId}
                onChange={(e) => setAliasSkillId(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white"
              >
                {data.skills.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name_en} ({s.id})
                  </option>
                ))}
              </select>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={aliasText}
                  onChange={(e) => setAliasText(e.target.value)}
                  placeholder="New alias (e.g. ecmascript2024)"
                  className="flex-1 border border-slate-300 rounded-lg px-3 py-2"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-slate-900 text-white font-bold"
                >
                  Add Alias
                </button>
              </div>
            </form>
          </div>

          {/* Proposals Quick Actions */}
          <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base text-slate-900">
                Curriculum Proposals ({data.proposals.length})
              </h2>
              <Link href="/app/admin-review" className="text-xs font-semibold text-[#0b6e44] underline">
                Open Detailed Committee View →
              </Link>
            </div>
            <div className="divide-y divide-slate-100">
              {data.proposals.map((pr) => (
                <div
                  key={pr.id}
                  className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-900">{pr.course}</span>{" "}
                    <span className="text-slate-500">({pr.program_name} • {pr.credits} cr)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-slate-100 font-semibold uppercase text-[10px]">
                      {pr.status}
                    </span>
                    {pr.status === "pending" && (
                      <>
                        <button
                          type="button"
                          onClick={() => void handleProposalAction(pr.id, "approved")}
                          className="px-2.5 py-1 rounded bg-[#0b6e44] text-white font-semibold"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleProposalAction(pr.id, "rejected")}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-rose-600 text-white font-semibold"
                        >
                          <XCircle className="w-3 h-3" /> Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* AI Runs Log */}
          <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3">
            <h2 className="font-bold text-base text-slate-900">
              Recent AI Runs ({data.aiRuns.length})
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-3">Task</th>
                    <th className="py-2 pr-3">Input Ref</th>
                    <th className="py-2 pr-3">Model</th>
                    <th className="py-2 pr-3">Fallback</th>
                    <th className="py-2 pr-3">Validation</th>
                    <th className="py-2">Latency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.aiRuns.slice(0, 12).map((r) => (
                    <tr key={r.id}>
                      <td className="py-2 pr-3 font-semibold">{r.task}</td>
                      <td className="py-2 pr-3 font-mono text-[11px]">{r.input_ref}</td>
                      <td className="py-2 pr-3 text-[11px]">{r.model}</td>
                      <td className="py-2 pr-3">{r.fallback_used ? "Yes" : "No"}</td>
                      <td className="py-2 pr-3 font-mono text-[11px]">{r.validation}</td>
                      <td className="py-2 tabular-nums">{r.latency_ms} ms</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
