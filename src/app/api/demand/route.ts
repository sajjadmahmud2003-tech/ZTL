import { NextResponse } from "next/server";
import { getDemandDashboardData } from "@/lib/queries";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sector = searchParams.get("sector") ?? "All";
  const data = getDemandDashboardData(sector);
  return NextResponse.json(data);
}
