import React from 'react';
import { ShieldCheck, HeartPulse, Sparkles } from 'lucide-react';

export const DisclaimerFooter = () => {
  return (
    <footer className="sticky bottom-0 z-40 bg-[#0d1712]/95 backdrop-blur-md border-t border-[#1c382b] py-2.5 px-4 shadow-2xl">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        {/* Left: Core Philosophy */}
        <div className="flex items-center gap-2.5">
          <div className="w-2 h-2 rounded-full bg-[#4ade80] animate-ping" />
          <div className="flex items-center gap-2">
            <span className="text-white font-bold tracking-wider text-xs">
              Final decision is YOURS, Vaidya.
            </span>
            <span className="text-xs font-semibold text-[#4ade80] font-sanskrit">
              (निर्णयस्तु वैद्यस्य।)
            </span>
          </div>
        </div>

        {/* Center: Clinical Subtext */}
        <div className="text-[11px] text-emerald-400/80 text-center sm:text-left">
          <span>
            Evidence-based Samhita decision-support companion • Not a replacement for Rogi-Roga Pariksha or Yukti.
          </span>
        </div>

        {/* Right: AyushTech Innovate 2026 Citation & Version */}
        <div className="flex items-center gap-3 text-[11px] text-emerald-500/70 font-mono">
          <span className="flex items-center gap-1">
            <HeartPulse className="w-3.5 h-3.5 text-emerald-400" />
            <span>AyushTech Innovate 2026</span>
          </span>
          <span className="text-emerald-800">|</span>
          <span className="text-emerald-400 font-semibold">v1.0.0</span>
        </div>
      </div>
    </footer>
  );
};
