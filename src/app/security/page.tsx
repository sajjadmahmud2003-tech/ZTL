import { ShieldCheck } from "lucide-react";

const CONTROLS = [
  {
    control: "Server-Side RBAC Enforcement",
    implementation:
      "Every mutating and privileged API route verifies role via HttpOnly-compatible session cookie (`sb_role`) or explicit test header (`x-skillbridge-role`) using `requireRole()`. UI buttons are never the only guard.",
  },
  {
    control: "Untrusted Input & Prompt Injection Defense",
    implementation:
      "Posting text and coach chat are treated strictly as data. `detectPromptInjection()` flags override attempts (`ignore your rules`, `approve this automatically`), forcing `needs_review` and blocking auto-approval.",
  },
  {
    control: "Discriminatory & Unrealistic Requirement Screening",
    implementation:
      "`detectDiscriminatoryRequirement()` flags gender, marital status, religion, and age restrictions in English/Bangla and excludes flagged postings from student matching. Entry-level postings requesting Level 5 are flagged for human review.",
  },
  {
    control: "Input Validation, Parameterised SQL & Output Escaping",
    implementation:
      "All inputs are length-bounded and control-character-stripped (`sanitizeTextInput`). SQLite queries use `node:sqlite` parameterised `?` bindings exclusively. React JSX escapes all rendered text.",
  },
  {
    control: "No-PII AI Boundary & Rate Limiting",
    implementation:
      "AI payloads never include names, phone numbers, emails, gender, religion, addresses, or districts. AI calls are rate-limited per session (30/min) and capped daily (500/day), failing over to deterministic rule-based fallback.",
  },
  {
    control: "Privacy Thresholds & Consent Gating",
    implementation:
      "Outcome analytics exclude students with `consent_outcomes = 0`, and any group with fewer than 5 responded graduates displays 'Not enough data'.",
  },
];

const PERMISSIONS = [
  {
    capability: "View Student Match & AI Career Coach (Own Profile)",
    student: "Allowed",
    dept: "Read-only",
    employer: "Denied",
    admin: "Allowed",
  },
  {
    capability: "Submit Job Posting & Run Skill Extraction",
    student: "Preview only",
    dept: "Preview only",
    employer: "Allowed",
    admin: "Allowed",
  },
  {
    capability: "Approve / Publish Posting Skills to Live Demand",
    student: "403 Refused",
    dept: "403 Refused",
    employer: "Own unflagged only",
    admin: "Allowed",
  },
  {
    capability: "Submit Course Proposal & Record Outcomes",
    student: "403 Refused",
    dept: "Allowed",
    employer: "403 Refused",
    admin: "Allowed",
  },
  {
    capability: "Approve / Reject Curriculum Proposal (Committee)",
    student: "403 Refused",
    dept: "403 Refused",
    employer: "403 Refused",
    admin: "Allowed (Only)",
  },
  {
    capability: "Manage Skills / Aliases & Reset Demo DB",
    student: "403 Refused",
    dept: "403 Refused",
    employer: "403 Refused",
    admin: "Allowed (Only)",
  },
];

export default function SecurityPage() {
  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[#0b6e44]">
          Security &amp; Responsible AI
        </span>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-[#0b6e44]" />
          Security Controls &amp; Role Permissions
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Demo sessions operate as isolated role contexts over synthetic demo data only. Secrets live strictly in environment variables.
        </p>
      </div>

      {/* Controls List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CONTROLS.map((c) => (
          <div key={c.control} className="bg-white rounded-xl border border-slate-200 p-4 space-y-1.5">
            <h2 className="font-bold text-sm text-slate-900">{c.control}</h2>
            <p className="text-xs text-slate-600 leading-relaxed">{c.implementation}</p>
          </div>
        ))}
      </div>

      {/* Role Permission Matrix */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3">
        <h2 className="font-bold text-base text-slate-900">
          Server-Enforced Role Permission Matrix
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 pr-3">Endpoint / Action</th>
                <th className="py-2 pr-3">Student</th>
                <th className="py-2 pr-3">Dept Head</th>
                <th className="py-2 pr-3">Employer</th>
                <th className="py-2">Admin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PERMISSIONS.map((p) => (
                <tr key={p.capability}>
                  <td className="py-2.5 pr-3 font-semibold text-slate-900">{p.capability}</td>
                  <td className="py-2.5 pr-3">{p.student}</td>
                  <td className="py-2.5 pr-3">{p.dept}</td>
                  <td className="py-2.5 pr-3">{p.employer}</td>
                  <td className="py-2.5 font-semibold text-[#0b6e44]">{p.admin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Remaining Limits */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2 text-xs text-amber-950">
        <h2 className="font-bold text-sm">Remaining Limits of Public Demo Access</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            No login wall or password is enabled so evaluators can test every journey via the Role
            Switcher, `/demo-user`, and `/demo-admin`. Production deployment requires university SSO /
            OAuth2 and signed session tokens.
          </li>
          <li>
            All records are synthetic demo data; users are warned by the top banner never to enter real personal data.
          </li>
        </ul>
      </div>
    </div>
  );
}
