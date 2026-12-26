import { NextResponse } from "next/server";
import { getServerSession, requireRole } from "@/lib/auth";
import { getAdminOverviewData } from "@/lib/queries";

export async function GET(request: Request) {
  const session = await getServerSession(request);
  const auth = requireRole(session, ["admin", "department_head"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const data = getAdminOverviewData();
  return NextResponse.json(data);
}
