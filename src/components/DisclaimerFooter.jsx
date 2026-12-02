import React from 'react';
import { HeartPulse, ShieldCheck } from 'lucide-react';

export const DisclaimerFooter = () => {
  return (
    <footer className="sticky bottom-0 z-40 bg-[#050a08]/88 backdrop-blur-xl border-t border-white/[0.08] py-2.5 px-4 shadow-[0_-12px_40px_rgba(0,0,0,0.6)]">
      <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs">
        {/* Left: Core Philosophy */}
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>
          <div className="flex items-center gap-2">
            <span className="text-slate-100 font-bold tracking-wide text-xs font-display">
              Final decision is YOURS, Vaidya.
            </span>
            <span className="text-xs font-semibold text-amber-300 font-sanskrit px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-400/25">
              निर्णयस्तु वैद्यस्य
            </span>
          </div>
        </div>

        {/* Center: Clinical Subtext */}
        <div className="text-[11px] text-slate-400 text-center sm:text-left">
          Samhita-grounded Diagnosis, Examination &amp; Red-Flag Triage CDSS • Not a replacement for clinical Pariksha or Yukti.
        </div>

        {/* Right: Version */}
        <div className="flex items-center gap-2.5 text-[11px] text-slate-400 font-mono">
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.06]">
            <HeartPulse className="w-3.5 h-3.5 text-emerald-400" />
            <span>AyushTech 2026</span>
          </span>
          <span className="flex items-center gap-1 text-emerald-300 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            v2.0 Triage CDSS
          </span>
        </div>
      </div>
    </footer>
  );
};
