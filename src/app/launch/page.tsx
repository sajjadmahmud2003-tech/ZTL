import Link from "next/link";
import { Rocket } from "lucide-react";

const CHANNELS = [
  {
    channel: "Department Head Visits (Dhaka Universities & NU Colleges)",
    goal: "15 department meetings / month → 4 pilot signups",
    cost: "BDT 15,000 / month (local travel & printed gap briefs)",
  },
  {
    channel: "University Career Clubs & Student Tech Societies",
    goal: "6 campus workshops / month → 600 active student profiles",
    cost: "BDT 20,000 / month (workshop logistics)",
  },
  {
    channel: "Employer & Industry Association Outreach (BASIS, BGMEA, Banks)",
    goal: "25 employer intakes / month → 80+ live postings",
    cost: "BDT 10,000 / month (outreach events & partner briefings)",
  },
  {
    channel: "LinkedIn (Department Heads, HR Leads, Hiring Managers)",
    goal: "40 qualified demo requests / month",
    cost: "BDT 25,000 / month (targeted sponsored posts)",
  },
  {
    channel: "Facebook Student & Alumni Groups (Dhaka, Gazipur, Chattogram)",
    goal: "1,000 monthly learners using free Student Match & Coach",
    cost: "BDT 15,000 / month (community posts & boosted guides)",
  },
];

export default function LaunchPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0b6e44]">
            Go-To-Market &amp; Rollout Plan (Planning Document)
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Rocket className="w-6 h-6 text-[#0b6e44]" />
            Launch &amp; First-100-Customers Plan
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            All milestones and customer targets below are plans — no invented customers, logos, or testimonials.
          </p>
        </div>
        <Link
          href="/app"
          className="px-4 py-2 rounded-lg bg-[#0b6e44] text-white text-xs font-bold hover:bg-[#095737]"
        >
          Try the Demo →
        </Link>
      </div>

      {/* Bilingual Launch Posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-2">
          <h2 className="font-bold text-sm text-slate-900">
            Ready Launch Post — English
          </h2>
          <div className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3 leading-relaxed space-y-2">
            <p className="font-bold">Teach what jobs need, and show the proof.</p>
            <p>
              In Bangladesh, 13.54% of tertiary-educated graduates face unemployment against 3.66%
              nationally (BBS LFS 2024). Curriculum committees still update courses without live
              hiring evidence, and students cannot see which exact skills they are missing.
            </p>
            <p>
              Today we are launching the <strong>SkillBridge BD</strong> public pilot: paste any
              English or Bangla-English job requirement, see exact skill gaps against BSc CSE or
              BBA syllabi, simulate course updates before committee review, and give every student
              a bilingual AI career plan backed by real postings. Try our free 8-week department
              pilot!
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-2">
          <h2 className="font-bold text-sm text-slate-900">
            Ready Launch Post — বাংলা (Bangla)
          </h2>
          <div className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3 leading-relaxed space-y-2">
            <p className="font-bold">চাকরির বাজারের চাহিদা অনুযায়ী শিক্ষা, প্রমাণসহ।</p>
            <p>
              বাংলাদেশে উচ্চশিক্ষিতদের মধ্যে বেকারত্বের হার ১৩.৫৪% (জাতীয় গড় ৩.৬৬%, বিবিএস
              শ্রমশক্তি জরিপ ২০২৪)। নিয়োগদাতাদের চাহিদার সাথে বিশ্ববিদ্যালয়ের পাঠ্যক্রমের এই
              ব্যবধান দূর করতে চালু হলো <strong>SkillBridge BD</strong>।
            </p>
            <p>
              নিয়োগ বিজ্ঞপ্তি থেকে স্বয়ংক্রিয়ভাবে দক্ষতা শনাক্ত করুন, পাঠ্যক্রমের গ্যাপ দেখুন,
              নতুন কোর্সের প্রভাব যাচাই করুন এবং শিক্ষার্থীদের জন্য বাংলা ও ইংরেজিতে ৩ ধাপের
              ক্যারিয়ার গাইড পান। ঢাকার ১০টি বিভাগের জন্য ৮ সপ্তাহের ফ্রি পাইলটে যোগ দিন।
            </p>
          </div>
        </div>
      </div>

      {/* Channel Plan */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3">
        <h2 className="font-bold text-base text-slate-900">
          Channel Plan (Monthly Goals &amp; Cost Assumptions)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 pr-3">Channel</th>
                <th className="py-2 pr-3">Monthly Goal (Target)</th>
                <th className="py-2">Cost Assumption</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CHANNELS.map((c) => (
                <tr key={c.channel}>
                  <td className="py-2.5 pr-3 font-semibold text-slate-900">{c.channel}</td>
                  <td className="py-2.5 pr-3 text-slate-700">{c.goal}</td>
                  <td className="py-2.5 text-slate-600">{c.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* First 100 Customers Plan */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-4">
        <h2 className="font-bold text-base text-slate-900">
          First-100-Customers Plan (10 Departments • 60 Employers • 30 Training Providers)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
            <h3 className="font-bold text-slate-900">10 University Departments</h3>
            <p className="text-slate-700">
              <strong>Criteria:</strong> CS &amp; Business departments in Dhaka private universities and NU-affiliated colleges with &ge;200 final-year students and upcoming annual syllabus review.
            </p>
            <p className="text-slate-700">
              <strong>Offer &amp; Conversion:</strong> Free 8-week pilot with custom gap report; target 40% paid conversion (4+ departments) at BDT/USD institutional tier.
            </p>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
            <h3 className="font-bold text-slate-900">60 Hiring Employers</h3>
            <p className="text-slate-700">
              <strong>Criteria:</strong> Active entry-level hiring (&ge;5 roles/quarter) across IT, Banking, RMG, Telecom, and E-Commerce in Dhaka, Gazipur, and Chattogram.
            </p>
            <p className="text-slate-700">
              <strong>Offer &amp; Conversion:</strong> Free skill-extraction &amp; candidate-match feed during pilot; target 25% conversion to Employer Talent plan.
            </p>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
            <h3 className="font-bold text-slate-900">30 Training Providers</h3>
            <p className="text-slate-700">
              <strong>Criteria:</strong> Dhaka coding bootcamps, accounting/RMG institutes, and career centers teaching top missing skills (Docker, Power BI, AML/KYC).
            </p>
            <p className="text-slate-700">
              <strong>Offer &amp; Conversion:</strong> Course listing alignment in student coach plans; target 30% partner conversion.
            </p>
          </div>
        </div>

        <div className="space-y-1.5 text-xs">
          <h3 className="font-bold text-slate-900">Outreach Script (Department Head Cold Visit / Email)</h3>
          <p className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-700 italic">
            &ldquo;Dear Professor [Name], we mapped 40 recent Dhaka &amp; Chattogram job postings in
            IT/Business against standard BSc CSE &amp; BBA syllabi and saw exactly which missing
            skills cost graduates interviews. We&apos;d like to run a free 8-week pilot for your
            department — zero IT setup, ready in 10 minutes — giving your curriculum committee an
            evidence CSV and your final-year students a Bangla/English career coach. Can we show
            you your department&apos;s baseline score this Thursday?&rdquo;
          </p>
        </div>

        <div className="space-y-2 text-xs">
          <h3 className="font-bold text-slate-900">90-Day Execution Calendar</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3 rounded-lg border border-slate-200">
              <strong>Days 1–30 (Foundation &amp; Supply):</strong> Onboard 25 employers (IT/Banking/RMG), ingest 100+ verified postings, run campus visits to first 5 Dhaka departments.
            </div>
            <div className="p-3 rounded-lg border border-slate-200">
              <strong>Days 31–60 (Active 8-Week Pilots):</strong> Complete 10 department baselines, run 6 career club workshops (student onboarding), onboard 30 training providers.
            </div>
            <div className="p-3 rounded-lg border border-slate-200">
              <strong>Days 61–90 (Committee Review &amp; Conversion):</strong> Deliver curriculum evidence CSVs for committee sign-off, collect 6-month alumni baseline, convert pilot cohorts to annual contracts.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
