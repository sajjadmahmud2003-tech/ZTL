"use client";

import React, { useState } from "react";
import { Calculator, ChevronDown, ChevronUp } from "lucide-react";

export function FormulaExplainer({
  title = "How was this calculated?",
  formula,
  notes,
}: {
  title?: string;
  formula: string;
  notes?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-slate-200 rounded-lg bg-slate-50 text-xs">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full px-3 py-2 flex items-center justify-between text-left font-medium text-slate-700 hover:bg-slate-100 rounded-lg"
      >
        <span className="inline-flex items-center gap-1.5">
          <Calculator className="w-3.5 h-3.5 text-[#0b6e44]" />
          {title}
        </span>
        {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      {open && (
        <div className="px-3 pb-3 pt-1 border-t border-slate-200 space-y-1.5 text-slate-600">
          <p className="font-mono text-[11px] bg-white border border-slate-200 rounded p-2 text-slate-800 break-words">
            {formula}
          </p>
          {notes && <p className="text-[11px] leading-relaxed">{notes}</p>}
          <p className="text-[11px] text-emerald-800 font-medium">
            Calculated deterministically by server code (never by AI).
          </p>
        </div>
      )}
    </div>
  );
}
