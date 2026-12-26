"use client";

import React, { useEffect, useState } from "react";
import { Bot, Eraser, Send, ShieldAlert } from "lucide-react";
import { useAppContext } from "@/components/AppContext";

interface CoachStep {
  action: string;
  why: string;
  cited_ids: string[];
}

interface CoachTurn {
  id: string;
  question: string;
  language: "en" | "bn";
  summary: string;
  steps: CoachStep[];
  no_data: boolean;
  safety_redirect: boolean;
  fallback_used: boolean;
  model: string;
  disclaimer: string;
}

export default function CoachPage() {
  const { lang, setLang } = useAppContext();
  const [studentId, setStudentId] = useState("stu_004");
  const [language, setLanguage] = useState<"en" | "bn">(lang);
  const [question, setQuestion] = useState("");
  const [turns, setTurns] = useState<CoachTurn[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (lang !== language) {
      setLanguage(lang);
      const lastQuestion = turns[turns.length - 1]?.question;
      if (lastQuestion) {
        void askCoach(lastQuestion, lang);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const askCoach = async (promptText: string, targetLang: "en" | "bn") => {
    setLoading(true);
    setError(null);
    try {
      const historyPayload = turns.slice(-6).flatMap((t) => [
        { role: "user", content: t.question },
        { role: "assistant", content: t.summary },
      ]);

      const res = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId,
          question: promptText,
          language: targetLang,
          history: historyPayload,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Coach unavailable.");
        return;
      }

      const newTurn: CoachTurn = {
        id: `turn_${Date.now()}`,
        question: promptText,
        language: targetLang,
        summary: data.summary,
        steps: data.steps ?? [],
        no_data: Boolean(data.no_data),
        safety_redirect: Boolean(data.safety_redirect),
        fallback_used: Boolean(data.fallback_used),
        model: data.model ?? "rule-based-fallback-v1",
        disclaimer: data.disclaimer ?? "",
      };

      // Session-only memory: keep last 6 turns
      setTurns((prev) => [...prev, newTurn].slice(-6));
    } catch {
      setError("Network error talking to coach.");
    } finally {
      setLoading(false);
    }
  };

  const handleLanguageToggle = (nextLang: "en" | "bn") => {
    setLanguage(nextLang);
    setLang(nextLang);
    const lastQuestion = turns[turns.length - 1]?.question;
    if (lastQuestion) {
      void askCoach(lastQuestion, nextLang);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0b6e44]">
            Feature F7 • Agent C (Career Coach — English &amp; বাংলা)
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            AI Career Coach
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Grounded strictly in approved postings &amp; courses (no PII sent, max 180 words, session-only 6-turn memory).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleLanguageToggle("en")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
              language === "en"
                ? "bg-[#0b6e44] text-white border-[#0b6e44]"
                : "bg-white text-slate-700 border-slate-300"
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => handleLanguageToggle("bn")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
              language === "bn"
                ? "bg-[#0b6e44] text-white border-[#0b6e44]"
                : "bg-white text-slate-700 border-slate-300"
            }`}
          >
            বাংলা
          </button>
        </div>
      </div>

      {/* Controls & Quick Prompts */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs">
            <label htmlFor="coach-student" className="font-semibold text-slate-700">
              Student:
            </label>
            <select
              id="coach-student"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="border border-slate-300 rounded-md px-2.5 py-1.5 bg-white font-semibold"
            >
              <option value="stu_004">Student-004 (BSc CSE)</option>
              <option value="stu_001">Student-001 (BSc CSE)</option>
              <option value="stu_025">Student-025 (BBA)</option>
            </select>
          </div>
          <button
            type="button"
            onClick={() => setTurns([])}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
          >
            <Eraser className="w-3.5 h-3.5" /> Clear session memory ({turns.length}/6)
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={loading}
            onClick={() => void askCoach("What should I learn next?", language)}
            className="text-xs font-bold px-3.5 py-2 rounded-lg bg-[#0b6e44] text-white hover:bg-[#095737] disabled:opacity-50"
          >
            What should I learn next?
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => void askCoach("আমার পরবর্তী কী শেখা উচিত?", "bn")}
            className="text-xs font-semibold px-3 py-2 rounded-lg bg-emerald-50 text-[#0b6e44] border border-emerald-200 hover:bg-emerald-100 disabled:opacity-50"
          >
            বাংলায় পরামর্শ নিন
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              void askCoach("Should I learn Quantum Underwater Welding?", language)
            }
            className="text-xs font-medium px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
          >
            Test T8: Unknown Skill
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!question.trim()) return;
            void askCoach(question, language);
            setQuestion("");
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={
              language === "bn"
                ? "আপনার দক্ষতা বা কোর্স নিয়ে প্রশ্ন লিখুন..."
                : "Ask about a skill gap, TypeScript, Docker, SQL, or learning path..."
            }
            className="flex-1 text-sm border border-slate-300 rounded-lg px-3 py-2"
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" /> Ask
          </button>
        </form>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900">
          {error}
        </div>
      )}

      {/* Session Turns */}
      <div className="space-y-4">
        {turns.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-6 text-center text-xs text-slate-500">
            Click <strong>&ldquo;What should I learn next?&rdquo;</strong> above to generate a
            cited 3-step plan. Memory stays only in this session (last 6 turns).
          </div>
        ) : (
          turns.map((turn) => (
            <div
              key={turn.id}
              className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold text-slate-900">
                  You ({turn.language === "bn" ? "বাংলা" : "EN"}): {turn.question}
                </p>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                  {turn.fallback_used ? "Rule-based fallback" : turn.model}
                </span>
              </div>

              <div
                className={`p-3 rounded-lg text-xs sm:text-sm ${
                  turn.safety_redirect || turn.no_data
                    ? "bg-amber-50 border border-amber-200 text-amber-950"
                    : "bg-emerald-50/60 border border-emerald-100 text-slate-800"
                }`}
              >
                {turn.safety_redirect && (
                  <ShieldAlert className="w-4 h-4 inline mr-1.5 text-amber-700" />
                )}
                {!turn.safety_redirect && (
                  <Bot className="w-4 h-4 inline mr-1.5 text-[#0b6e44]" />
                )}
                {turn.summary}
              </div>

              {turn.steps.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {turn.steps.map((st, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-slate-200 p-3 space-y-2 bg-slate-50/50"
                    >
                      <span className="text-[11px] font-bold uppercase text-[#0b6e44]">
                        {turn.language === "bn" ? `ধাপ ${idx + 1}` : `Step ${idx + 1}`}
                      </span>
                      <p className="text-xs font-semibold text-slate-900 leading-relaxed">
                        {st.action}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        <strong>{turn.language === "bn" ? "কেন:" : "Why:"}</strong> {st.why}
                      </p>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {st.cited_ids.map((cid) => (
                          <span
                            key={cid}
                            className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-700"
                          >
                            {cid}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <p className="text-[11px] text-slate-500">{turn.disclaimer}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
