import { NextResponse } from "next/server";
import { getServerSession, VALID_ROLES, type AppRole } from "@/lib/auth";

export async function GET(request: Request) {
  const session = await getServerSession(request);
  return NextResponse.json(session);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      role?: string;
      studentId?: string;
      employerId?: string;
    };

    const role = body.role;
    if (!role || !VALID_ROLES.includes(role as AppRole)) {
      return NextResponse.json(
        { error: "Invalid role. Must be student, department_head, employer, or admin." },
        { status: 400 }
      );
    }

    const studentId =
      body.studentId && /^stu_\d{3}$/.test(body.studentId)
        ? body.studentId
        : "stu_004";
    const employerId =
      body.employerId && /^emp_\d{2}$/.test(body.employerId)
        ? body.employerId
        : "emp_01";

    const response = NextResponse.json({ role, studentId, employerId });
    response.cookies.set("sb_role", role, {
      path: "/",
      sameSite: "lax",
      httpOnly: false,
      maxAge: 60 * 60 * 24,
    });
    response.cookies.set("sb_student_id", studentId, {
      path: "/",
      sameSite: "lax",
      httpOnly: false,
      maxAge: 60 * 60 * 24,
    });
    response.cookies.set("sb_employer_id", employerId, {
      path: "/",
      sameSite: "lax",
      httpOnly: false,
      maxAge: 60 * 60 * 24,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }
}
