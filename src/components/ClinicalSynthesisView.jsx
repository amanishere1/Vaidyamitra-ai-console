import React, { useState } from 'react';
import {
  Sparkles,
  Copy,
  CheckCheck,
  Stethoscope,
  Info,
  SunMedium
} from 'lucide-react';

/**
 * SECTION 3: AyurParam 2.9B Clinical Synthesis Box
 * Concise 3-4 line Diagnostic, Differential & Red-Flag Synthesis (NO Chikitsa / Pathya-Apathya).
 */
export const ClinicalSynthesisView = ({ clinicalSynthesis, environmentalNotes = [] }) => {
  const [copied, setCopied] = useState(false);

  if (!clinicalSynthesis) return null;

  const modelName = clinicalSynthesis?.model || 'ayurparam:2.9b';
  const isFallback = clinicalSynthesis?.is_fallback || false;
  const summary = clinicalSynthesis?.clinical_summary || '';

  const copySummary = () => {
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const lines = summary
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  return (
    <div className="space-y-3">
      {/* Section Label */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="text-[11px] font-bold uppercase tracking-widest text-amber-300 font-mono">
          Section 03 • AyurParam 2.9B Clinical Synthesis
        </span>
        <span className="text-[10px] font-mono text-slate-400">
          3–4 Line Diagnostic &amp; Red-Flag Reasoning
        </span>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden border border-amber-400/25">
        {/* Header */}
        <div className="px-4 sm:px-5 py-3.5 bg-gradient-to-r from-amber-500/[0.08] via-emerald-500/[0.05] to-transparent border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-400/15 border border-amber-400/30">
              <Sparkles className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-display">
                  AyurParam 2.9B Clinical Synthesis
                </h3>
                <span
                  className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${
                    isFallback
                      ? 'bg-amber-500/15 text-amber-200 border-amber-400/30'
                      : 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                  }`}
                >
                  {isFallback ? 'Deterministic Samhita Synthesis' : modelName}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Correlating symptom cluster, biomarker profile, differential trap &amp; urgent bedside check
              </p>
            </div>
          </div>

          {summary && (
            <button
              type="button"
              onClick={copySummary}
              className="px-3 py-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.08] transition text-xs flex items-center gap-1.5 border border-white/10 bg-white/[0.03]"
              title="Copy clinical synthesis"
            >
              {copied ? <CheckCheck className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="text-[10px] font-mono">{copied ? 'Copied' : 'Copy'}</span>
            </button>
          )}
        </div>

        {/* Concise 3–4 Line Body */}
        <div className="p-4 sm:p-5 space-y-3.5">
          <div className="glass-subcard rounded-xl p-4 flex items-start gap-3">
            <Stethoscope className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
            <div className="space-y-2 text-xs sm:text-[13px] text-slate-100 leading-relaxed flex-1">
              {lines.length > 0 ? (
                lines.map((line, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {line}
                  </p>
                ))
              ) : (
                <p className="italic text-slate-500">No clinical summary generated for this case.</p>
              )}
            </div>
          </div>

          {/* Optional Ritucharya Etiologic Note (Non-drug diagnostic context) */}
          {environmentalNotes.length > 0 && (
            <div className="space-y-2">
              {environmentalNotes.map((en, idx) => (
                <div
                  key={idx}
                  className="bg-amber-500/[0.07] border border-amber-400/25 rounded-xl px-3.5 py-2.5 text-[11.5px] text-slate-200 flex items-start gap-2.5"
                >
                  <SunMedium className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-amber-300">{en.title}: </strong>
                    <span className="text-slate-300">{en.description}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Grounding Note */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-400 font-mono pt-2 border-t border-white/[0.07]">
            <span className="flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              Strict Diagnosis &amp; Red-Flag Triage Output • Zero Chikitsa, Herbs, or Pathya-Apathya Generated
            </span>
            <span className="text-amber-300 font-sanskrit font-semibold text-xs">निर्णयस्तु वैद्यस्य</span>
          </div>
        </div>
      </div>
    </div>
  );
};
