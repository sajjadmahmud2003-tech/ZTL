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
  Rocket,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="rounded-2xl bg-gradient-to-br from-[#063b26] via-[#0b6e44] to-[#108a56] text-white p-6 sm:p-10 shadow-md">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold tracking-wide">
            <span>SkillBridge BD</span>
            <span>•</span>
            <span>Synthetic Demo Platform</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Teach what jobs need, and show the proof.
          </h1>
          <p className="text-sm sm:text-base text-emerald-50 leading-relaxed">
            An AI-assisted workforce and curriculum alignment platform built for Computer Science and
            Business departments in Dhaka and across Bangladesh. Turn real employer requirements
            into weighted skill demand, surface curriculum gaps with posting evidence, simulate
            course updates, coach students in English &amp; বাংলা, and track verified graduate
            outcomes.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/app"
              className="inline-flex items-center gap-2 bg-white text-[#063b26] hover:bg-emerald-50 font-bold text-sm px-5 py-2.5 rounded-lg shadow transition"
            >
              Try the demo
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/demo-user"
              className="inline-flex items-center gap-2 bg-emerald-800/80 hover:bg-emerald-900 border border-emerald-300/40 text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition"
            >
              Student Demo (1-Click)
            </Link>
            <Link
              href="/demo-admin"
              className="inline-flex items-center gap-2 bg-emerald-800/80 hover:bg-emerald-900 border border-emerald-300/40 text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition"
            >
              Admin Demo (1-Click)
            </Link>
            <Link
              href="/launch"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-emerald-100 hover:text-white underline underline-offset-4 px-2 py-1"
            >
              <Rocket className="w-4 h-4" />
              Launch &amp; GTM Plan
            </Link>
          </div>
        </div>
      </section>

      {/* Problem & Target Metrics */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-rose-700">
            The Problem (BBS LFS 2024)
          </p>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">13.54% vs 3.66%</p>
          <p className="text-xs text-slate-600 leading-relaxed">
            Tertiary-educated unemployment in Bangladesh is <strong>13.54%</strong> (~885,000
            graduates) against <strong>3.66%</strong> nationally (Labour Force Survey 2024, BBS).
            Curriculum review is slow, opinion-driven, and disconnected from live hiring signals.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0b6e44]">
            Pilot Targets (Not Claims)
          </p>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">80+ Score &amp; +10 pp</p>
          <p className="text-xs text-slate-600 leading-relaxed">
            Target: raise a pilot department&apos;s Alignment Score from baseline to{" "}
            <strong>80+</strong> within two review cycles, and improve 6-month graduate placement by{" "}
            <strong>10 percentage points</strong>.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Why AI + Deterministic Code
          </p>
          <p className="text-2xl font-bold text-slate-900">100% Auditable</p>
          <p className="text-xs text-slate-600 leading-relaxed">
            Employer posts arrive in mixed Bangla and English with informal skill names. AI
            extracts and normalizes skills with exact evidence sentences;{" "}
            <strong>all scores are calculated by deterministic code</strong>, never by AI.
          </p>
        </div>
      </section>

      {/* Core Workflow Cards */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900">
            End-to-End Closed Loop (F1–F10)
          </h2>
          <Link href="/features" className="text-xs font-semibold text-[#0b6e44] hover:underline">
            View all Feature Claims &amp; Status →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              href: "/app/employer",
              icon: Briefcase,
              tag: "F1",
              title: "Employer Requirement → Skills",
              desc: "Extract skills, levels (1–5), required/preferred, and exact source sentences.",
            },
            {
              href: "/app/demand",
              icon: BarChart3,
              tag: "F2",
              title: "Live Demand Dashboard",
              desc: "Recency-weighted demand scores across IT, Banking, RMG, Telecom & E-Commerce.",
            },
            {
              href: "/app/curriculum",
              icon: BookOpen,
              tag: "F3 / F4 / F9",
              title: "Gap Analysis & What-If Planner",
              desc: "Compare BSc CSE & BBA against live demand, simulate courses, export CSV evidence.",
            },
            {
              href: "/app/admin-review",
              icon: ClipboardCheck,
              tag: "F5",
              title: "Committee Approval & Audit",
              desc: "Admin approves/rejects course proposals with reasons; program score updates live.",
            },
            {
              href: "/app/student",
              icon: GraduationCap,
              tag: "F6",
              title: "Student Skills Match",
              desc: "Transparent weighted match % for Student-004 with formula breakdown & fairness check.",
            },
            {
              href: "/app/coach",
              icon: Bot,
              tag: "F7",
              title: "AI Career Coach (EN / বাংলা)",
              desc: "3-step learning plan citing real posting IDs and course IDs with no-data guards.",
            },
            {
              href: "/app/outcomes",
              icon: UserCheck,
              tag: "F8",
              title: "Graduate Outcomes Loop",
              desc: "Consent-gated placement & response rates; groups under 5 protected for privacy.",
            },
            {
              href: "/audit",
              icon: ShieldCheck,
              tag: "F10",
              title: "Live Logic & AI Self-Tests",
              desc: "Run T1–T10 deterministic & security assertions plus 8-posting Agent A benchmark.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="bg-white rounded-xl border border-slate-200 p-4 hover:border-[#0b6e44] hover:shadow-sm transition flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="p-2 rounded-lg bg-emerald-50 text-[#0b6e44]">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      {card.tag}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-slate-900">{card.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
                </div>
                <span className="text-xs font-semibold text-[#0b6e44] inline-flex items-center gap-1">
                  Open <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Quick Links to Docs & Decks */}
      <section className="bg-white rounded-xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-bold text-sm text-slate-900">
            Documentation, Governance &amp; Business Plan
          </h2>
          <p className="text-xs text-slate-600">
            Inspect system architecture, data lineage, security controls, 8-slide demo deck, and
            10-slide financial projections.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { href: "/architecture", label: "Architecture" },
            { href: "/security", label: "Security" },
            { href: "/data", label: "Data & Privacy" },
            { href: "/presentation", label: "Presentation (8)" },
            { href: "/pitchdeck", label: "Pitch Deck (10)" },
            { href: "/launch", label: "Launch Plan" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 inline-flex items-center gap-1"
            >
              <CheckCircle2 className="w-3 h-3 text-[#0b6e44]" />
              {l.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
