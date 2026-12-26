"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { useAppContext } from "@/components/AppContext";

const TOUR_STEPS = [
  {
    step: 1,
    title: "Extract Employer Skills (F1)",
    titleBn: "নিয়োগ বিজ্ঞপ্তি থেকে দক্ষতা শনাক্ত (F1)",
    desc: "Switch to Employer or Admin, load a sample job posting, run Agent A extraction, and confirm skills with source sentences.",
    href: "/app/employer",
    roleNeeded: "employer" as const,
  },
  {
    step: 2,
    title: "Inspect Live Demand & Curriculum Gaps (F2 & F3)",
    titleBn: "চাহিদা ড্যাশবোর্ড ও পাঠ্যক্রম গ্যাপ (F2 & F3)",
    desc: "See recency-weighted skill demand and compare BSc CSE (sample) against live employer requirements.",
    href: "/app/curriculum",
    roleNeeded: "department_head" as const,
  },
  {
    step: 3,
    title: "Simulate & Submit Course Proposal (F4 & F5)",
    titleBn: "কোর্স প্রস্তাবনা ও কমিটি অনুমোদন (F4 & F5)",
    desc: "Tick a proposed course in the What-If Planner, submit it, then approve it as Admin to watch the Alignment Score rise.",
    href: "/app/admin-review",
    roleNeeded: "admin" as const,
  },
  {
    step: 4,
    title: "Check Student Match & Ask AI Coach (F6 & F7)",
    titleBn: "শিক্ষার্থী ম্যাচ ও এআই কোচ (F6 & F7)",
    desc: "View Student-004's weighted match % with formula breakdown, then ask the bilingual coach for a 3-step plan.",
    href: "/app/coach",
    roleNeeded: "student" as const,
  },
  {
    step: 5,
    title: "Track Outcomes & Run Self-Tests (F8 & F10)",
    titleBn: "গ্র্যাজুয়েট ফলাফল ও সেল্ফ-টেস্ট (F8 & F10)",
    desc: "Add a consented graduate outcome, verify privacy protection (<5 hidden), and run T1–T10 at /audit.",
    href: "/app/outcomes",
    roleNeeded: "department_head" as const,
  },
];

export default function AppWorkspacePage() {
  const { role, lang, switchRole } = useAppContext();
  const [activeStep, setActiveStep] = useState(0);

  const currentTour = TOUR_STEPS[activeStep];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            {lang === "bn" ? "স্কিলব্রিজ বিডি ওয়ার্কস্পেস" : "SkillBridge BD Workspace"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            {lang === "bn"
              ? "বর্তমান ডেমো রোল: "
              : "Active demo role: "}
            <strong className="text-[#0b6e44]">{role}</strong>. Use the guided tour or jump
            directly to any module.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/demo-user"
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-50 text-[#0b6e44] border border-emerald-200 hover:bg-emerald-100"
          >
            1-Click Student Session
          </Link>
          <Link
            href="/demo-admin"
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800"
          >
            1-Click Admin Session
          </Link>
        </div>
      </div>

      {/* 5-Step Guided Tour */}
      <section className="bg-white rounded-xl border border-emerald-200 shadow-sm p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0b6e44]">
              5-Step Guided Tour
            </span>
            <h2 className="text-base font-bold text-slate-900">
              {lang === "bn" ? currentTour.titleBn : currentTour.title}
            </h2>
          </div>
          <div className="flex items-center gap-1.5">
            {TOUR_STEPS.map((s, idx) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`w-7 h-7 rounded-full text-xs font-bold transition ${
                  idx === activeStep
                    ? "bg-[#0b6e44] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {s.step}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-700">{currentTour.desc}</p>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={activeStep === 0}
              onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
              className="text-xs px-3 py-1.5 rounded-md border border-slate-300 disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={activeStep === TOUR_STEPS.length - 1}
              onClick={() =>
                setActiveStep((s) => Math.min(TOUR_STEPS.length - 1, s + 1))
              }
              className="text-xs px-3 py-1.5 rounded-md border border-slate-300 disabled:opacity-40"
            >
              Next Step
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void switchRole(currentTour.roleNeeded)}
              className="text-xs px-3 py-1.5 rounded-md bg-emerald-50 text-[#0b6e44] border border-emerald-200 font-semibold hover:bg-emerald-100"
            >
              Switch Role → {currentTour.roleNeeded}
            </button>
            <Link
              href={currentTour.href}
              className="text-xs px-3.5 py-1.5 rounded-md bg-[#0b6e44] text-white font-semibold hover:bg-[#095737] inline-flex items-center gap-1"
            >
              Go to Step {currentTour.step} <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Role Journeys */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
          <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#0b6e44]" />
            User Journey (Student)
          </h3>
          <p className="text-xs text-slate-600">
            See match → see gaps → ask coach → follow 3-step plan.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/app/student" className="text-xs font-semibold px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200">
              1. Student Match (F6)
            </Link>
            <Link href="/app/coach" className="text-xs font-semibold px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200">
              2. AI Career Coach (F7)
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
          <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#0b6e44]" />
            Admin &amp; Department Journey
          </h3>
          <p className="text-xs text-slate-600">
            Confirm skills → view gaps → approve proposal → check audit &amp; outcomes.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/app/employer" className="text-xs font-semibold px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200">
              <Briefcase className="w-3 h-3 inline mr-1" />
              Employer (F1)
            </Link>
            <Link href="/app/demand" className="text-xs font-semibold px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200">
              <BarChart3 className="w-3 h-3 inline mr-1" />
              Demand (F2)
            </Link>
            <Link href="/app/curriculum" className="text-xs font-semibold px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200">
              <BookOpen className="w-3 h-3 inline mr-1" />
              Curriculum (F3–F4)
            </Link>
            <Link href="/app/admin-review" className="text-xs font-semibold px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200">
              <ClipboardCheck className="w-3 h-3 inline mr-1" />
              Committee (F5)
            </Link>
            <Link href="/app/outcomes" className="text-xs font-semibold px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200">
              <UserCheck className="w-3 h-3 inline mr-1" />
              Outcomes (F8)
            </Link>
            <Link href="/admin" className="text-xs font-semibold px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200">
              <CheckCircle2 className="w-3 h-3 inline mr-1" />
              Admin Console
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
