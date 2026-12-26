"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { AppRole } from "@/lib/auth";

export type UILanguage = "en" | "bn";

interface AppContextValue {
  role: AppRole;
  studentId: string;
  lang: UILanguage;
  setLang: (lang: UILanguage) => void;
  switchRole: (role: AppRole, studentId?: string) => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AppContext = createContext<AppContextValue>({
  role: "student",
  studentId: "stu_004",
  lang: "en",
  setLang: () => {},
  switchRole: async () => {},
  refreshSession: async () => {},
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<AppRole>("student");
  const [studentId, setStudentId] = useState<string>("stu_004");
  const [lang, setLang] = useState<UILanguage>("en");

  const refreshSession = async () => {
    try {
      const res = await fetch("/api/session", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { role: AppRole; studentId: string };
        setRole(data.role);
        setStudentId(data.studentId);
      }
    } catch {
      // Keep default state
    }
  };

  useEffect(() => {
    void refreshSession();
  }, []);

  const switchRole = async (newRole: AppRole, nextStudentId?: string) => {
    const res = await fetch("/api/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        role: newRole,
        studentId: nextStudentId ?? studentId,
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as { role: AppRole; studentId: string };
      setRole(data.role);
      setStudentId(data.studentId);
    }
  };

  return (
    <AppContext.Provider
      value={{ role, studentId, lang, setLang, switchRole, refreshSession }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
