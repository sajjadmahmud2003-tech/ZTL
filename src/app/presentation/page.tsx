"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    num: 1,
    tag: "Problem",
    title: "Bangladesh's Graduate Skills Gap",
    points: [
      "Labour Force Survey 2024 (BBS): tertiary-educated unemployment is 13.54% (~885,000 graduates) vs 3.66% nationally.",
      "University curriculum revisions are slow, committee-heavy, and disconnected from live hiring requirements.",
      "Students lack visibility into exact skill gaps, and graduate placement outcomes rarely feed back into course design.",
    ],
  },
  {
    num: 2,
    tag: "User",
    title: "Built for Department Heads, Students & Employers",
    points: [
      "Primary User: Head of Computer Science or Business at a private university or National University affiliated college in Dhaka.",
      "Students: see transparent skills match % and receive bilingual (EN / বাংলা) 3-step learning plans.",
      "Employers & Committee Admins: submit mixed Bangla-English requirements and govern curriculum changes with audit trails.",
    ],
  },
  {
    num: 3,
    tag: "Workflow",
    title: "Closed-Loop Workforce & Curriculum Engine",
    points: [
      "1. Employer submits requirement → Agent A extracts skills with exact source sentences → Human confirms.",
      "2. Weighted demand updates → Department compares BSc CSE / BBA coverage → Simulates course additions (credit-checked).",
      "3. Curriculum Committee approves with reason → Alignment Score updates → Students match & coach → Graduate outcomes feed next cycle.",
    ],
  },
  {
    num: 4,
    tag: "Demo",
    title: "Live Synthetic Demo (F1–F10)",
    points: [
      "Preloaded with 2 institutions, 2 programs (BSc CSE, BBA), 24 courses, 60 bilingual skills, 15 employers, 40 postings, 40 students, and 80 outcomes.",
      "One-click sessions via /demo-user and /demo-admin plus visible Role Switcher.",
      "Every score includes a 'How was this calculated?' panel and CSV evidence export (/app/curriculum).",
    ],
  },
  {
    num: 5,
    tag: "AI Harness",
    title: "Bounded Agents + Deterministic Code",
    points: [
      "AI never calculates scores: Demand, Target Level, Coverage, Alignment Score, Student Match, and Placement Rate are 100% pure deterministic functions.",
      "Agent A (Extractor): JSON schema + exact substring evidence check + max 15 skills.",
      "Agent B (Gap Explainer) & Agent C (Coach): read-only over retrieved IDs; automatic Rule-based fallback on timeout or missing key.",
    ],
  },
  {
    num: 6,
    tag: "Safety",
    title: "Security, Privacy & Responsible AI",
    points: [
      "Untrusted posting text screened for prompt injection, discriminatory criteria (gender/religion/age/marital), and unrealistic entry-level Level 5 asks.",
      "Skills-only student matching: district, gender, name, and institution never affect match scores.",
      "Consent-gated outcomes; cohorts with <5 graduates display 'Not enough data'; zero PII ever sent to AI.",
    ],
  },
  {
    num: 7,
    tag: "Rollout",
    title: "Dhaka Pilot → National → Regional",
    points: [
      "Phase 1 (90 Days): 10 CS/Business departments in Dhaka, 60 employers, 30 training providers via free 8-week pilot.",
      "Phase 2 (National): All 8 divisions, National University colleges, polytechnics, BNQF alignment.",
      "Phase 3 (Global): Localized taxonomies & data partitions for India, Indonesia, and Kenya.",
    ],
  },
  {
    num: 8,
    tag: "Ask",
    title: "Pilot Target & Ask",
    points: [
      "Pilot Target (not a claimed result): raise a pilot program's Alignment Score from baseline to 80+ in two review cycles.",
      "Outcome Target: raise 6-month graduate placement rate by +10 percentage points.",
      "Ask: partner with 10 Dhaka departments and 60 hiring employers for the initial 8-week validated pilot.",
    ],
  },
];

export default function PresentationPage() {
  const [idx, setIdx] = useState(0);
  const slide = SLIDES[idx];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0b6e44]">
            8-Slide Product Presentation
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            SkillBridge BD Presentation
          </h1>
        </div>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-200 text-slate-800">
          Slide {slide.num} of {SLIDES.length}
        </span>
      </div>

      {/* Slide Canvas */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 min-h-[340px] flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <span className="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-emerald-100 text-emerald-900">
            {slide.tag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {slide.title}
          </h2>
          <ul className="space-y-3 pt-2">
            {slide.points.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                <span className="w-2 h-2 rounded-full bg-[#0b6e44] mt-2 shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <button
            type="button"
            disabled={idx === 0}
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 text-xs font-bold disabled:opacity-40 hover:bg-slate-50"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>

          <div className="flex gap-1.5">
            {SLIDES.map((s, i) => (
              <button
                key={s.num}
                type="button"
                aria-label={`Slide ${s.num}`}
                onClick={() => setIdx(i)}
                className={`w-2.5 h-2.5 rounded-full ${
                  i === idx ? "bg-[#0b6e44]" : "bg-slate-300"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            disabled={idx === SLIDES.length - 1}
            onClick={() => setIdx((i) => Math.min(SLIDES.length - 1, i + 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0b6e44] text-white text-xs font-bold disabled:opacity-40 hover:bg-[#095737]"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
