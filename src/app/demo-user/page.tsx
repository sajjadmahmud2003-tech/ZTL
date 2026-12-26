"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { GraduationCap } from "lucide-react";
import { useAppContext } from "@/components/AppContext";

export default function DemoUserPage() {
  const router = useRouter();
  const { switchRole } = useAppContext();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    void switchRole("student", "stu_004").then(() => {
      setReady(true);
      router.replace("/app/student");
    });
  }, [router, switchRole]);

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl border border-slate-200 p-6 text-center space-y-4 my-10">
      <div className="w-12 h-12 rounded-full bg-emerald-100 text-[#0b6e44] flex items-center justify-center mx-auto">
        <GraduationCap className="w-6 h-6" />
      </div>
      <h1 className="text-lg font-bold text-slate-900">
        {ready ? "Student Session Ready" : "Starting Student Demo Session..."}
      </h1>
      <p className="text-xs text-slate-600">
        Isolated synthetic profile loaded for <strong>Student-004</strong> (BSc CSE).
      </p>
      <button
        type="button"
        onClick={() => router.push("/app/student")}
        className="w-full py-2.5 rounded-lg bg-[#0b6e44] text-white text-xs font-bold hover:bg-[#095737]"
      >
        Open Student Match (/app/student)
      </button>
    </div>
  );
}
