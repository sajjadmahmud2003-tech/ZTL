"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Database,
  GraduationCap,
  Layers,
  Menu,
  Presentation,
  Rocket,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import { useAppContext } from "./AppContext";
import type { AppRole } from "@/lib/auth";

const MENU_ITEMS = [
  { href: "/app", en: "Workspace", bn: "ওয়ার্কস্পেস", icon: Layers },
  { href: "/app/employer", en: "Employer", bn: "নিয়োগদাতা", icon: Briefcase },
  { href: "/app/demand", en: "Demand", bn: "চাহিদা", icon: BarChart3 },
  { href: "/app/curriculum", en: "Curriculum", bn: "পাঠ্যক্রম", icon: BookOpen },
  { href: "/app/admin-review", en: "Committee", bn: "কমিটি অনুমোদন", icon: ClipboardCheck },
  { href: "/app/student", en: "Student Match", bn: "শিক্ষার্থী ম্যাচ", icon: GraduationCap },
  { href: "/app/coach", en: "AI Coach", bn: "এআই কোচ", icon: Bot },
  { href: "/app/outcomes", en: "Outcomes", bn: "ফলাফল", icon: UserCheck },
  { href: "/admin", en: "Admin", bn: "অ্যাডমিন", icon: ShieldCheck },
  { href: "/features", en: "Features", bn: "ফিচারসমূহ", icon: CheckCircle2 },
  { href: "/audit", en: "Self-Test", bn: "অডিট টেস্ট", icon: ClipboardCheck },
];

const DOC_LINKS = [
  { href: "/architecture", en: "Architecture", bn: "আর্কিটেকচার" },
  { href: "/data", en: "Data & Lineage", bn: "ডেটা" },
  { href: "/security", en: "Security", bn: "নিরাপত্তা" },
  { href: "/presentation", en: "Slides (8)", bn: "প্রেজেন্টেশন" },
  { href: "/pitchdeck", en: "Pitch Deck (10)", bn: "পিচ ডেক" },
  { href: "/launch", en: "Launch Plan", bn: "লঞ্চ প্ল্যান" },
];

const ROLE_OPTIONS: Array<{ value: AppRole; en: string; bn: string }> = [
  { value: "student", en: "Student", bn: "শিক্ষার্থী" },
  { value: "department_head", en: "Department Head", bn: "বিভাগীয় প্রধান" },
  { value: "employer", en: "Employer", bn: "নিয়োগদাতা" },
  { value: "admin", en: "Admin", bn: "অ্যাডমিন" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { role, lang, setLang, switchRole } = useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f8f7] text-slate-900">
      {/* Synthetic Demo & No-PII Safety Banner */}
      <div className="bg-amber-50 border-b border-amber-200 px-3 py-1.5 text-xs text-amber-950 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-medium">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
          <span>
            {lang === "bn"
              ? "সিন্থেটিক ডেমো ডেটা — অনুগ্রহ করে কোনো প্রকৃত ব্যক্তিগত তথ্য (নাম, ফোন, ইমেইল, ঠিকানা) দেবেন না।"
              : "Synthetic demo data — do not enter real personal data (names, phone, email, or addresses)."}
          </span>
        </div>
        <div className="flex items-center gap-2 text-[11px]">
          <Link href="/demo-user" className="underline font-semibold text-emerald-800 hover:text-emerald-950">
            /demo-user
          </Link>
          <span className="text-amber-400">|</span>
          <Link href="/demo-admin" className="underline font-semibold text-emerald-800 hover:text-emerald-950">
            /demo-admin
          </Link>
        </div>
      </div>

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-1.5 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <span className="w-8 h-8 rounded-lg bg-[#0b6e44] text-white font-bold text-sm flex items-center justify-center">
                SB
              </span>
              <div className="leading-tight">
                <span className="font-bold text-sm sm:text-base text-slate-900 block">
                  SkillBridge BD
                </span>
                <span className="text-[10px] text-slate-500 hidden sm:block">
                  {lang === "bn" ? "চাকরির চাহিদা অনুযায়ী শিক্ষা" : "Teach what jobs need"}
                </span>
              </div>
            </Link>
          </div>

          {/* Role Switcher & Language Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <label className="sr-only" htmlFor="role-switcher">
              Active Demo Role
            </label>
            <select
              id="role-switcher"
              value={role}
              onChange={(e) => void switchRole(e.target.value as AppRole)}
              className="text-xs sm:text-sm font-medium bg-emerald-50 border border-emerald-200 text-emerald-950 rounded-md px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#0b6e44]"
            >
              {ROLE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {lang === "bn" ? opt.bn : opt.en}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "bn" : "en")}
              className="text-xs font-semibold px-2.5 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-800"
              aria-label="Toggle English or Bangla"
            >
              {lang === "en" ? "বাংলা" : "EN"}
            </button>
          </div>
        </div>

        {/* Desktop Primary Menu */}
        <nav className="hidden lg:block border-t border-slate-100 bg-slate-50/70">
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4 overflow-x-auto">
            <div className="flex items-center gap-1 py-1.5">
              {MENU_ITEMS.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/app" && pathname.startsWith(item.href + "/"));
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? "bg-[#0b6e44] text-white"
                        : "text-slate-700 hover:bg-slate-200/70"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{lang === "bn" ? item.bn : item.en}</span>
                  </Link>
                );
              })}
            </div>
            <div className="flex items-center gap-2 py-1.5 text-[11px] text-slate-500 shrink-0">
              {DOC_LINKS.map((d) => (
                <Link
                  key={d.href}
                  href={d.href}
                  className={`px-2 py-1 rounded hover:text-slate-900 whitespace-nowrap ${
                    pathname === d.href ? "font-semibold text-[#0b6e44] underline" : ""
                  }`}
                >
                  {lang === "bn" ? d.bn : d.en}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-3 py-3 space-y-3">
            <div className="grid grid-cols-2 gap-1.5">
              {MENU_ITEMS.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2 px-2.5 py-2 rounded-md text-xs font-medium ${
                      active
                        ? "bg-[#0b6e44] text-white"
                        : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{lang === "bn" ? item.bn : item.en}</span>
                  </Link>
                );
              })}
            </div>
            <div className="border-t border-slate-100 pt-2 flex flex-wrap gap-2">
              {DOC_LINKS.map((d) => (
                <Link
                  key={d.href}
                  href={d.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-xs px-2 py-1 rounded bg-slate-100 text-slate-700"
                >
                  {lang === "bn" ? d.bn : d.en}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-7">
        {children}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-10 py-6 px-3 sm:px-6 text-xs text-slate-600">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-slate-800">
              SkillBridge BD — AI School Workforce & Skills Alignment Platform (Synthetic Demo)
            </p>
            <p className="mt-0.5 text-slate-500">
              All scores are computed deterministically by code. AI extracts skills and explains gaps; humans approve.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/features" className="hover:underline text-[#0b6e44] font-medium">
              Features (F1–F10)
            </Link>
            <Link href="/architecture" className="hover:underline">
              Architecture
            </Link>
            <Link href="/data" className="hover:underline">
              Data & Privacy
            </Link>
            <Link href="/security" className="hover:underline">
              Security
            </Link>
            <Link href="/presentation" className="hover:underline inline-flex items-center gap-1">
              <Presentation className="w-3 h-3" /> Slides
            </Link>
            <Link href="/pitchdeck" className="hover:underline">
              Pitch Deck
            </Link>
            <Link href="/launch" className="hover:underline inline-flex items-center gap-1">
              <Rocket className="w-3 h-3" /> Launch
            </Link>
            <Link href="/audit" className="hover:underline font-medium">
              Audit & Tests
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
