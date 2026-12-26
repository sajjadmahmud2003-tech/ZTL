import { NextResponse } from "next/server";
import { getProgramAnalysis } from "@/lib/queries";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const programId = searchParams.get("programId") ?? "prog_bsc_cse";
  const simulateRaw = searchParams.get("simulate") ?? "";
  const simulateCourseIds = simulateRaw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const data = getProgramAnalysis(programId, simulateCourseIds);
  return NextResponse.json(data);
}
