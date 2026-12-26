import { NextResponse } from "next/server";
import { getProgramAnalysis } from "@/lib/queries";

function csvEscape(val: string | number): string {
  const s = String(val);
  if (/[",\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const programId = searchParams.get("programId") ?? "prog_bsc_cse";
  const data = getProgramAnalysis(programId, []);

  const headers = [
    "Program",
    "Alignment_Score",
    "Skill_ID",
    "Skill_EN",
    "Skill_BN",
    "Status",
    "Demand",
    "Target_Level",
    "Taught_Level",
    "Coverage",
    "Gap_Priority",
    "Posting_Count",
    "Source_Posting_IDs",
  ];

  const rows = data.baseline.gaps.map((g) => [
    data.program.name,
    data.baseline.alignment.label,
    g.skill_id,
    g.name_en,
    g.name_bn,
    g.status,
    g.demand,
    g.targetLevel,
    g.taughtLevel,
    g.coverage,
    g.priority,
    g.postingCount,
    g.postingIds.join("; "),
  ]);

  const csv = [
    headers.map(csvEscape).join(","),
    ...rows.map((r) => r.map(csvEscape).join(",")),
  ].join("\n");

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="skillbridge-${data.program.id}-evidence-report.csv"`,
    },
  });
}
