"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const REVENUE_PROJECTIONS = [
  {
    year: "Year 1 (Projection)",
    inst: "10 × $6,000",
    emp: "50 × $600",
    learn: "2,000 × $12",
    gov: "0",
    rev: "$0.114M",
  },
  {
    year: "Year 2 (Projection)",
    inst: "60 × $8,000",
    emp: "500 × $900",
    learn: "40,000 × $15",
    gov: "0",
    rev: "$1.53M",
  },
  {
    year: "Year 3 (Projection)",
    inst: "300 × $12,000",
    emp: "3,000 × $1,200",
    learn: "300,000 × $16",
    gov: "2 × $500,000",
    rev: "$13.0M",
  },
  {
    year: "Year 4 (Projection)",
    inst: "1,000 × $15,000",
    emp: "8,000 × $1,500",
    learn: "900,000 × $18",
    gov: "6 × $1,000,000",
    rev: "$49.2M",
  },
  {
    year: "Year 5 (Projection)",
    inst: "2,000 × $18,000",
    emp: "15,000 × $2,000",
    learn: "1,200,000 × $20",
    gov: "8 × $1,250,000",
    rev: "$100.0M",
  },
];

const DECK_SLIDES = [
  {
    num: 1,
    title: "SkillBridge BD — Teach What Jobs Need, and Show the Proof",
    body: (
      <div className="space-y-3 text-sm text-slate-700">
        <p>
          <strong>Problem:</strong> Tertiary unemployment in Bangladesh is <strong>13.54%</strong> (~885,000 people) vs <strong>3.66%</strong> nationally (BBS LFS 2024).
        </p>
        <p>
          <strong>Solution:</strong> Workforce &amp; skills alignment platform connecting employer job requirements, university curriculum governance, bilingual AI career coaching, and graduate outcome tracking.
        </p>
      </div>
    ),
  },
  {
    num: 2,
    title: "Target Customers & Who Pays",
    body: (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
          <strong className="text-slate-900">1. Educational Institutions (Subscription)</strong>
          <p className="mt-1">Private universities, National University colleges, and polytechnics revising CS/Business curricula.</p>
        </div>
        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
          <strong className="text-slate-900">2. Employers (Talent &amp; Demand Tools)</strong>
          <p className="mt-1">IT, Banking, RMG/Garments, Telecom, and E-Commerce teams seeking verified skill matches.</p>
        </div>
        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
          <strong className="text-slate-900">3. Learners (Freemium — Core is Free)</strong>
          <p className="mt-1">Core match &amp; career path free; optional premium mock interviews &amp; coaching add-ons.</p>
        </div>
        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
          <strong className="text-slate-900">4. Governments &amp; Development Agencies</strong>
          <p className="mt-1">National and regional skills intelligence dashboards aligned to qualification frameworks.</p>
        </div>
      </div>
    ),
  },
  {
    num: 3,
    title: "Product Architecture & Trustworthy AI",
    body: (
      <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
        <li>All scores calculated deterministically in code — AI never invents or alters metrics.</li>
        <li>Mixed Bangla &amp; English extraction with exact source-sentence verification and human approval gates.</li>
        <li>Rule-based fallback ensures low-bandwidth reliability and zero vendor lock-in.</li>
      </ul>
    ),
  },
  {
    num: 4,
    title: "5-Year Revenue Model (Projection — Assumptions Only)",
    body: (
      <div className="space-y-3">
        <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded px-3 py-1.5 font-medium">
          Every figure below is a planning Projection / assumption, not current customers or revenue. Years 3–5 pricing reflects a larger share of international customers.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 pr-3">Year</th>
                <th className="py-2 pr-3">Institutions × price</th>
                <th className="py-2 pr-3">Employers × price</th>
                <th className="py-2 pr-3">Paid learners × price</th>
                <th className="py-2 pr-3">Gov contracts × price</th>
                <th className="py-2">Revenue (Projection)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              {REVENUE_PROJECTIONS.map((r) => (
                <tr key={r.year}>
                  <td className="py-2 pr-3 font-bold text-slate-900">{r.year}</td>
                  <td className="py-2 pr-3">{r.inst}</td>
                  <td className="py-2 pr-3">{r.emp}</td>
                  <td className="py-2 pr-3">{r.learn}</td>
                  <td className="py-2 pr-3">{r.gov}</td>
                  <td className="py-2 font-bold text-[#0b6e44]">{r.rev}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    num: 5,
    title: "Year 5 Unit Economics & Cost to Serve (Projection)",
    body: (
      <div className="space-y-3 text-sm text-slate-700">
        <p className="text-xs font-semibold text-amber-800">Projection (model assumptions):</p>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
          <li><strong>Institution annual cost to serve (Projection):</strong> $3,000 × 2,000 = $6.0M</li>
          <li><strong>Employer annual cost to serve (Projection):</strong> $200 × 15,000 = $3.0M</li>
          <li><strong>Paid learner annual cost to serve (Projection):</strong> $3 × 1,200,000 = $3.6M</li>
          <li><strong>Government contract cost to serve (Projection):</strong> $250,000 × 8 = $2.0M</li>
          <li><strong>Total Year 5 Cost to Serve (Projection):</strong> <strong>$14.6M</strong> against $100.0M revenue → <strong>~85% gross margin (Projection)</strong> before sales, research, and administration.</li>
        </ul>
      </div>
    ),
  },
  {
    num: 6,
    title: "Local Go-to-Market: Dhaka Pilot",
    body: (
      <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
        <li><strong>Target:</strong> 10 CS &amp; Business departments in Dhaka (private universities + National University colleges).</li>
        <li><strong>Localization:</strong> Bangla &amp; English UI, BDT pricing, bKash / Nagad &amp; bank invoicing (planned), low-bandwidth pages (works at 360px).</li>
        <li><strong>Pilot structure:</strong> Free 8-week pilot proving Alignment Score lift and evidence CSVs for academic committees.</li>
      </ul>
    ),
  },
  {
    num: 7,
    title: "National Expansion: All 8 Divisions of Bangladesh",
    body: (
      <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
        <li>Scale from Dhaka/Gazipur/Chattogram across all 8 divisions.</li>
        <li>Onboard National University affiliated colleges and technical polytechnics.</li>
        <li>Map courses directly to the <strong>Bangladesh National Qualifications Framework (BNQF)</strong> and local data protection requirements.</li>
      </ul>
    ),
  },
  {
    num: 8,
    title: "Global Expansion & Data Partitions (Projection)",
    body: (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-700">
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-1">
          <strong className="text-slate-900">India (Projection)</strong>
          <p>Languages: English &amp; Hindi • Currency: INR</p>
          <p>Compliance: Digital Personal Data Protection Act 2023 • Indian cloud region</p>
        </div>
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-1">
          <strong className="text-slate-900">Indonesia (Projection)</strong>
          <p>Language: Bahasa Indonesia • Currency: IDR</p>
          <p>Compliance: Personal Data Protection Law 2022 • In-country or approved region</p>
        </div>
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-1">
          <strong className="text-slate-900">Kenya (Projection)</strong>
          <p>Languages: English &amp; Swahili • Currency: KES</p>
          <p>Compliance: Data Protection Act 2019 • Approved location with transfer safeguards</p>
        </div>
        <p className="md:col-span-3 text-xs text-slate-600">
          Each country receives its own skill taxonomy mapping, qualification framework, and isolated data partition.
        </p>
      </div>
    ),
  },
  {
    num: 9,
    title: "Key Risks & How Each Will Be Tested",
    body: (
      <div className="space-y-3 text-xs text-slate-700">
        <div className="p-3 rounded-lg border border-slate-200">
          <strong>1. Long university sales cycles:</strong> Tested via free 8-week department-level pilots (no central IT overhaul needed) measuring time-to-first-curriculum-proposal.
        </div>
        <div className="p-3 rounded-lg border border-slate-200">
          <strong>2. Low willingness to pay:</strong> Tested via tiered BDT institutional subscriptions vs employer talent-sourcing bundles during pilot conversion interviews.
        </div>
        <div className="p-3 rounded-lg border border-slate-200">
          <strong>3. Employer data supply:</strong> Tested via 1-minute job-post ingestion, industry association partnerships (BASIS, BGMEA), and bilingual extraction quality benchmarks.
        </div>
      </div>
    ),
  },
  {
    num: 10,
    title: "Success Targets & Next 90 Days",
    body: (
      <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
        <li><strong>Pilot Target (Goal):</strong> Lift pilot program Alignment Score to <strong>80+</strong> in two review cycles.</li>
        <li><strong>Placement Target (Goal):</strong> Raise 6-month graduate placement rate by <strong>+10 percentage points</strong>.</li>
        <li><strong>First-100-Customers Plan:</strong> 10 university departments, 60 employers, 30 training providers over 90 days (see `/launch`).</li>
      </ul>
    ),
  },
];

export default function PitchDeckPage() {
  const [idx, setIdx] = useState(0);
  const slide = DECK_SLIDES[idx];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0b6e44]">
            10-Slide Business &amp; Expansion Deck
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            SkillBridge BD Pitch Deck
          </h1>
        </div>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-200 text-slate-800">
          Slide {slide.num} of {DECK_SLIDES.length}
        </span>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 min-h-[380px] flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {slide.num}. {slide.title}
          </h2>
          {slide.body}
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
            {DECK_SLIDES.map((s, i) => (
              <button
                key={s.num}
                type="button"
                aria-label={`Pitch slide ${s.num}`}
                onClick={() => setIdx(i)}
                className={`w-2.5 h-2.5 rounded-full ${
                  i === idx ? "bg-[#0b6e44]" : "bg-slate-300"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            disabled={idx === DECK_SLIDES.length - 1}
            onClick={() => setIdx((i) => Math.min(DECK_SLIDES.length - 1, i + 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0b6e44] text-white text-xs font-bold disabled:opacity-40 hover:bg-[#095737]"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
