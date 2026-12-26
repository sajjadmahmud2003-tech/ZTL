import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { getStudentMatchData } from "@/lib/queries";

export async function GET(request: Request) {
  const session = await getServerSession(request);
  const { searchParams } = new URL(request.url);
  const studentId = searchParams.get("studentId") ?? session.studentId ?? "stu_004";
  const postingId = searchParams.get("postingId") ?? undefined;
  const data = getStudentMatchData(studentId, postingId);
  return NextResponse.json(data);
}
