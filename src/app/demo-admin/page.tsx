"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { useAppContext } from "@/components/AppContext";

export default function DemoAdminPage() {
  const router = useRouter();
  const { switchRole } = useAppContext();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    void switchRole("admin").then(() => {
      setReady(true);
      router.replace("/app/admin-review");
    });
  }, [router, switchRole]);

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl border border-slate-200 p-6 text-center space-y-4 my-10">
      <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center mx-auto">
        <ShieldCheck className="w-6 h-6" />
      </div>
      <h1 className="text-lg font-bold text-slate-900">
        {ready ? "Admin Session Ready" : "Starting Admin Demo Session..."}
      </h1>
      <p className="text-xs text-slate-600">
        Committee &amp; platform moderation session enabled over synthetic demo data.
      </p>
      <button
        type="button"
        onClick={() => router.push("/app/admin-review")}
        className="w-full py-2.5 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
      >
        Open Committee Review (/app/admin-review)
      </button>
    </div>
  );
}
