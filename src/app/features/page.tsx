import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const FEATURE_CLAIMS = [
  {
    id: "F1",
    claim: "Employer requirement to skills",
    where: "/app/employer",
    doStep: 'Click "Load sample job", then Extract',
    see: "Skills with level, required/preferred and the source sentence for each, plus Approve button.",
    status: "Working",
  },
  {
    id: "F2",
    claim: "Live demand dashboard",
    where: "/app/demand",
    doStep: "Approve the posting from F1, or filter by sector",
    see: "Ranked skill demand with scores, posting count and last-updated time change.",
    status: "Working",
  },
  {
    id: "F3",
    claim: "Curriculum gap analysis",
    where: "/app/curriculum",
    doStep: 'Choose "BSc CSE (sample)"',
    see: "Alignment Score, covered/partial/missing skills, priority, and the postings behind each gap.",
    status: "Working",
  },
  {
    id: "F4",
    claim: "What-if course planner",
    where: "/app/curriculum",
    doStep: "Tick a proposed course and submit",
    see: "Score before and after, then a pending proposal.",
    status: "Working",
  },
  {
    id: "F5",
    claim: "Committee approval",
    where: "/app/admin-review",
    doStep: "Approve or reject the proposal with a reason",
    see: "Program score updates on approval and an audit entry appears.",
    status: "Working",
  },
  {
    id: "F6",
    claim: "Student skills match",
    where: "/app/student",
    doStep: 'Choose sample student "Student-004" and a job',
    see: "Match %, per-skill breakdown showing the formula, and missing skills.",
    status: "Working",
  },
  {
    id: "F7",
    claim: "AI career coach (English and Bangla)",
    where: "/app/coach",
    doStep: 'Click "What should I learn next?" then toggle বাংলা',
    see: '3-step plan citing posting IDs and course IDs, with a "why" explanation.',
    status: "Working",
  },
  {
    id: "F8",
    claim: "Graduate outcomes",
    where: "/app/outcomes",
    doStep: "Add a sample outcome with consent ticked",
    see: "Placement rate, response rate and time-to-job update; small groups are hidden.",
    status: "Working",
  },
  {
    id: "F9",
    claim: "Evidence report",
    where: "/app/curriculum",
    doStep: "Click Download report",
    see: "CSV of gaps, demand and source posting IDs.",
    status: "Working",
  },
  {
    id: "F10",
    claim: "Self-test of logic and AI",
    where: "/audit",
    doStep: "Click Run tests",
    see: "Live pass/fail for T1–T10 with expected and actual values.",
    status: "Working",
  },
];

export default function FeaturesPage() {
  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[#0b6e44]">
          Published Feature Claims
        </span>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
          SkillBridge BD Feature Verification Matrix (F1–F10)
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Every feature claim links directly to its interactive route and verification steps.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">Feature</th>
                <th className="py-3 px-4">Route</th>
                <th className="py-3 px-4">Do</th>
                <th className="py-3 px-4">See</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {FEATURE_CLAIMS.map((f) => (
                <tr key={f.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-bold text-[#0b6e44]">{f.id}</td>
                  <td className="py-3 px-4 font-semibold text-slate-900">{f.claim}</td>
                  <td className="py-3 px-4">
                    <Link
                      href={f.where}
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#0b6e44] hover:underline"
                    >
                      {f.where} <ArrowRight className="w-3 h-3" />
                    </Link>
                  </td>
                  <td className="py-3 px-4 text-slate-700">{f.doStep}</td>
                  <td className="py-3 px-4 text-slate-600">{f.see}</td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold text-[11px]">
                      <CheckCircle2 className="w-3 h-3" /> {f.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
