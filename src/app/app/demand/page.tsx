"use client";

import React, { useCallback, useEffect, useState } from "react";
import { CheckCircle2, Clock, Filter, RefreshCw } from "lucide-react";
import { useAppContext } from "@/components/AppContext";
import { FormulaExplainer } from "@/components/FormulaExplainer";

interface DemandSkill {
  skill_id: string;
  name_en: string;
  name_bn: string;
  category: string;
  demand: number;
  targetLevel: number;
  postingCount: number;
  postingIds: string[];
}

interface PendingPosting {
  id: string;
  title: string;
  posted_at: string;
  status: string;
  flags_json: string;
  employer_name: string;
  sector: string;
  district: string;
}

export default function DemandPage() {
  const { role, switchRole } = useAppContext();
  const [sector, setSector] = useState("All");
  const [sectors, setSectors] = useState<string[]>(["All"]);
  const [ranked, setRanked] = useState<DemandSkill[]>([]);
  const [approvedCount, setApprovedCount] = useState(0);
  const [lastUpdated, setLastUpdated] = useState("");
  const [pending, setPending] = useState<PendingPosting[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const loadDemand = useCallback(async (selectedSector: string) => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/demand?sector=${encodeURIComponent(selectedSector)}`,
        { cache: "no-store" }
      );
      const data = await res.json();
      setRanked(data.ranked ?? []);
      setSectors(data.sectors ?? ["All"]);
      setApprovedCount(data.approvedPostingsCount ?? 0);
      setLastUpdated(data.lastUpdatedAt ?? "");
      setPending(data.pendingPostings ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDemand(sector);
  }, [sector, loadDemand]);

  const handleApprovePending = async (postingId: string) => {
    setErr(null);
    setMsg(null);
    const res = await fetch(`/api/postings/${postingId}/approve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ decision: "approved", reason: "Confirmed on demand queue" }),
    });
    const data = await res.json();
    if (!res.ok) {
      setErr(data.error || "Cannot approve posting.");
      return;
    }
    setMsg(`Approved posting ${postingId}. Ranked skill demand refreshed.`);
    await loadDemand(sector);
  };

  const maxDemand = ranked[0]?.demand ?? 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0b6e44]">
            Feature F2 • Live Labour Market Signal
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Live Skill Demand Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Weighted by requirement type (required=2, preferred=1) and recency (0–30d=1.0, 31–90d=0.5, &gt;90d=0).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <label htmlFor="sector-filter" className="text-slate-600 font-medium">
              Sector:
            </label>
            <select
              id="sector-filter"
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="font-semibold text-slate-900 bg-transparent focus:outline-none"
            >
              {sectors.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={() => void loadDemand(sector)}
            className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500 font-medium">Active Ranked Skills</p>
          <p className="text-2xl font-bold text-slate-900 tabular-nums mt-1">
            {ranked.length}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500 font-medium">Approved Postings</p>
          <p className="text-2xl font-bold text-[#0b6e44] tabular-nums mt-1">
            {approvedCount}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500 font-medium flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> Last Updated
          </p>
          <p className="text-sm font-semibold text-slate-900 mt-1.5 tabular-nums">
            {lastUpdated ? new Date(lastUpdated).toLocaleString() : "Loading..."}
          </p>
        </div>
      </div>

      <FormulaExplainer
        formula="Demand(skill) = Σ (typeWeight × recencyWeight); Target level = ceil(median requested level where recencyWeight > 0)"
        notes="Required = 2, Preferred = 1. Age 0–30 days = 1.0, 31–90 days = 0.5, >90 days = 0."
      />

      {err && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900 flex flex-wrap items-center justify-between gap-2">
          <span>{err}</span>
          {role !== "admin" && (
            <button
              type="button"
              onClick={() => void switchRole("admin")}
              className="px-2.5 py-1 rounded bg-slate-900 text-white font-semibold"
            >
              Switch to Admin
            </button>
          )}
        </div>
      )}

      {msg && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
          <span>{msg}</span>
        </div>
      )}

      {/* Pending Postings Queue */}
      {pending.length > 0 && (
        <div className="bg-white rounded-xl border border-amber-200 p-4 space-y-3">
          <h2 className="text-sm font-bold text-slate-900">
            Pending / Review Queue ({pending.length})
          </h2>
          <div className="divide-y divide-slate-100">
            {pending.map((p) => (
              <div
                key={p.id}
                className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div>
                  <span className="font-bold text-slate-900">{p.title}</span>{" "}
                  <span className="text-slate-500">
                    ({p.id} • {p.employer_name} • {p.sector})
                  </span>
                  <span className="ml-2 px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-semibold">
                    {p.status}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => void handleApprovePending(p.id)}
                  className="px-3 py-1.5 rounded-md bg-[#0b6e44] text-white font-semibold hover:bg-[#095737] self-start sm:self-auto"
                >
                  Approve Posting
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Ranked Table */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
        <h2 className="font-bold text-base text-slate-900 mb-3">
          Ranked Skill Demand ({sector})
        </h2>
        {loading ? (
          <p className="text-xs text-slate-500 py-4">Loading live demand...</p>
        ) : ranked.length === 0 ? (
          <p className="text-xs text-slate-500 py-4">No active demand data for this sector.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-3">#</th>
                  <th className="py-2 pr-3">Skill</th>
                  <th className="py-2 pr-3">Category</th>
                  <th className="py-2 pr-3">Demand Score</th>
                  <th className="py-2 pr-3">Target Level</th>
                  <th className="py-2 pr-3">Postings</th>
                  <th className="py-2">Visual Signal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ranked.map((item, idx) => (
                  <tr key={item.skill_id}>
                    <td className="py-2.5 pr-3 tabular-nums text-slate-400 font-semibold">
                      {idx + 1}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span className="font-bold text-slate-900">{item.name_en}</span>
                      <span className="block text-[11px] text-slate-500">{item.name_bn}</span>
                    </td>
                    <td className="py-2.5 pr-3 text-slate-600">{item.category}</td>
                    <td className="py-2.5 pr-3 tabular-nums font-bold text-[#0b6e44]">
                      {item.demand.toFixed(1)}
                    </td>
                    <td className="py-2.5 pr-3 tabular-nums">Level {item.targetLevel}</td>
                    <td className="py-2.5 pr-3 tabular-nums">{item.postingCount}</td>
                    <td className="py-2.5 w-32 sm:w-44">
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-[#0b6e44] h-2 rounded-full"
                          style={{
                            width: `${Math.max(8, Math.round((item.demand / maxDemand) * 100))}%`,
                          }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
