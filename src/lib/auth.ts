import { cookies } from "next/headers";

export type AppRole = "student" | "department_head" | "employer" | "admin";

export const VALID_ROLES: AppRole[] = [
  "student",
  "department_head",
  "employer",
  "admin",
];

export const ROLE_LABELS: Record<AppRole, { en: string; bn: string }> = {
  student: { en: "Student", bn: "শিক্ষার্থী" },
  department_head: { en: "Department Head", bn: "বিভাগীয় প্রধান" },
  employer: { en: "Employer", bn: "নিয়োগদাতা" },
  admin: { en: "Admin / Committee", bn: "অ্যাডমিন / কমিটি" },
};

export interface SessionContext {
  role: AppRole;
  studentId: string;
  employerId: string;
}

export async function getServerSession(request?: Request): Promise<SessionContext> {
  let role: AppRole = "student";
  let studentId = "stu_004";
  let employerId = "emp_01";

  try {
    const cookieStore = await cookies();
    const cookieRole = cookieStore.get("sb_role")?.value;
    if (cookieRole && VALID_ROLES.includes(cookieRole as AppRole)) {
      role = cookieRole as AppRole;
    }
    const cookieStu = cookieStore.get("sb_student_id")?.value;
    if (cookieStu && /^stu_\d{3}$/.test(cookieStu)) {
      studentId = cookieStu;
    }
    const cookieEmp = cookieStore.get("sb_employer_id")?.value;
    if (cookieEmp && /^emp_\d{2}$/.test(cookieEmp)) {
      employerId = cookieEmp;
    }
  } catch {
    // Fallback when called outside Next request cookie context (e.g. direct unit test)
  }

  // Allow explicit header override for automated API tests (e.g., T10)
  if (request) {
    const headerRole = request.headers.get("x-skillbridge-role");
    if (headerRole && VALID_ROLES.includes(headerRole as AppRole)) {
      role = headerRole as AppRole;
    }
  }

  return { role, studentId, employerId };
}

export function requireRole(
  session: SessionContext,
  allowed: AppRole[]
): { ok: true } | { ok: false; status: 403; error: string } {
  if (!allowed.includes(session.role)) {
    return {
      ok: false,
      status: 403,
      error: `Forbidden: role '${session.role}' is not permitted for this action. Required: ${allowed.join(", ")}.`,
    };
  }
  return { ok: true };
}
