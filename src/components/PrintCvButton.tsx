"use client";

import { Printer } from "lucide-react";

export function PrintCvButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
    >
      <Printer className="h-4 w-4 text-slate-500" aria-hidden="true" />
      <span>CV Yazdır / PDF</span>
    </button>
  );
}
