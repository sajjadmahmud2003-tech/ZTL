import { Cpu, Database, ShieldCheck, UserCheck } from "lucide-react";

export default function ArchitecturePage() {
  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[#0b6e44]">
          System Architecture
        </span>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
          SkillBridge BD Architecture &amp; AI Harness
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Separation of concerns: deterministic code computes all scores; bounded AI agents extract skills and explain retrieved evidence; humans approve every state transition.
        </p>
      </div>

      {/* Visual Block Diagram */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-stretch">
          {/* Layer 1: Browser */}
          <div className="rounded-xl border-2 border-slate-300 bg-slate-50 p-4 space-y-2">
            <span className="text-[11px] font-bold uppercase text-slate-500">
              1. Browser Client (Next.js App)
            </span>
            <h2 className="font-bold text-sm text-slate-900">Role-Aware Views (EN / বাংলা)</h2>
            <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
              <li>Employer Posting Intake (`/app/employer`)</li>
              <li>Demand &amp; Curriculum (`/app/demand`, `/app/curriculum`)</li>
              <li>Committee Review (`/app/admin-review`)</li>
              <li>Student Match &amp; Coach (`/app/student`, `/app/coach`)</li>
              <li>Outcomes &amp; Audit (`/app/outcomes`, `/audit`)</li>
            </ul>
          </div>

          {/* Layer 2: Server Functions & Validators */}
          <div className="rounded-xl border-2 border-[#0b6e44] bg-emerald-50/50 p-4 space-y-2">
            <span className="text-[11px] font-bold uppercase text-[#0b6e44]">
              2. Server Functions &amp; Guards
            </span>
            <h2 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0b6e44]" />
              RBAC + Pure Calculations
            </h2>
            <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
              <li>`requireRole()` on every endpoint</li>
              <li>Prompt injection &amp; discrimination scanner</li>
              <li>Duplicate &amp; credit-limit validators</li>
              <li>Deterministic scoring (`calculations.ts`)</li>
              <li>Session rate limiter &amp; daily AI cap</li>
            </ul>
          </div>

          {/* Layer 3: AI Agents & Fallbacks */}
          <div className="rounded-xl border-2 border-amber-400 bg-amber-50/50 p-4 space-y-2">
            <span className="text-[11px] font-bold uppercase text-amber-800">
              3. Bounded Agents &amp; Fallback
            </span>
            <h2 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-amber-700" />
              Agents A, B, C + Validators
            </h2>
            <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
              <li>
                <strong>Agent A (Extractor):</strong> JSON schema + exact substring check (max 15 skills)
              </li>
              <li>
                <strong>Agent B (Gap Explainer):</strong> Read-only, &le;60 words/gap, ID-cited
              </li>
              <li>
                <strong>Agent C (Coach):</strong> EN/BN, &le;180 words, no PII, ID-cited, 6-turn session memory
              </li>
              <li>
                <strong>Fallback:</strong> Deterministic keyword/alias &amp; template engine (15s timeout / no key)
              </li>
            </ul>
          </div>

          {/* Layer 4: Database, Approvals & Logs */}
          <div className="rounded-xl border-2 border-slate-700 bg-slate-900 text-white p-4 space-y-2">
            <span className="text-[11px] font-bold uppercase text-emerald-300">
              4. SQLite DB &amp; Governance
            </span>
            <h2 className="font-bold text-sm flex items-center gap-1.5">
              <Database className="w-4 h-4 text-emerald-400" />
              Persistence &amp; Audit
            </h2>
            <ul className="text-xs text-slate-200 space-y-1 list-disc pl-4">
              <li>15 relational tables (`node:sqlite`, parameterised SQL)</li>
              <li>Human approval gate on postings, proposals &amp; aliases</li>
              <li>`ai_runs` telemetry (model, latency, fallback, validation)</li>
              <li>Immutable `audit_log` for every state change</li>
            </ul>
          </div>
        </div>

        {/* Human-in-the-loop Flow */}
        <div className="border-t border-slate-200 pt-4">
          <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5 mb-2">
            <UserCheck className="w-4 h-4 text-[#0b6e44]" />
            Human-in-the-Loop Decision Gates
          </h3>
          <div className="flex flex-wrap gap-2 text-xs">
            {[
              "Posting Submitted (Untrusted)",
              "→ Agent A Extracts + Substring Check",
              "→ Human Approves Posting Skills",
              "→ Deterministic Demand & Gap Calculation",
              "→ Dept Head Proposes Course",
              "→ Admin Committee Approves (with Audit)",
              "→ Student Match & Coach Grounded in Approved IDs",
            ].map((step) => (
              <span
                key={step}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 border border-slate-200 font-medium text-slate-800"
              >
                {step}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
