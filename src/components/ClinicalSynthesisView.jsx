import React, { useState } from 'react';
import { 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  Copy, 
  CheckCheck, 
  AlertTriangle, 
  Info,
  Stethoscope
} from 'lucide-react';

export const ClinicalSynthesisView = ({ clinicalSynthesis, isVerified, unverifiedReason }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [copied, setCopied] = useState(false);

  if (!clinicalSynthesis && isVerified) return null;

  const modelName = clinicalSynthesis?.model || 'ayurparam:2.9b';
  const isFallback = clinicalSynthesis?.is_fallback || false;
  const summary = clinicalSynthesis?.clinical_summary || clinicalSynthesis?.insights || '';

  const copySummary = () => {
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper to format text with clean bolding and paragraph breaks
  const renderFormattedText = (text) => {
    if (!text) return null;
    const paragraphs = text.split('\n').filter(p => p.trim().length > 0);

    return paragraphs.map((p, idx) => {
      // If it looks like a heading
      if (p.startsWith('#')) {
        const cleanTitle = p.replace(/^#+\s*/, '');
        return (
          <h4 key={idx} className="text-xs font-bold text-emerald-300 uppercase tracking-wider mt-2 mb-1 font-mono">
            {cleanTitle}
          </h4>
        );
      }

      // Format bold markdown **text**
      const parts = p.split(/(\*\*[^*]+\*\*)/g);
      return (
        <p key={idx} className="text-xs text-emerald-100/95 leading-relaxed my-1.5 font-normal">
          {parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={i} className="text-white font-semibold">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return part;
          })}
        </p>
      );
    });
  };

  return (
    <div className="bg-[#111f17] border border-[#1c382b] rounded-xl overflow-hidden shadow-xl">
      {/* ── HEADER ── */}
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className="p-3.5 bg-gradient-to-r from-[#14291e] to-[#0f1f16] border-b border-[#1c382b] flex items-center justify-between cursor-pointer hover:bg-[#183225] transition"
      >
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-emerald-950/80 border border-emerald-800/60 text-[#4ade80]">
            <Sparkles className="w-4 h-4 text-[#4ade80]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                AyurParam 2.9B Clinical Rationale & Summary
              </h3>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                isFallback 
                  ? 'bg-amber-950/60 text-amber-300 border-amber-800/80' 
                  : 'bg-emerald-950 text-emerald-400 border-emerald-800'
              }`}>
                {isFallback ? 'Deterministic Rationale Engine' : modelName}
              </span>
            </div>
            <p className="text-[11px] text-emerald-400/70">
              Concise reasoning correlating patient Lakshanas, lab markers, and Samhita Nidana
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {summary && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                copySummary();
              }}
              className="p-1 rounded text-emerald-400 hover:text-white hover:bg-emerald-800/50 transition text-xs flex items-center gap-1"
              title="Copy clinical summary"
            >
              {copied ? <CheckCheck className="w-3.5 h-3.5 text-[#4ade80]" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="text-[10px] font-mono">{copied ? 'Copied' : 'Copy'}</span>
            </button>
          )}
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 text-emerald-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-emerald-400" />
          )}
        </div>
      </div>

      {/* ── EXPANDABLE CONTENT ── */}
      {isExpanded && (
        <div className="p-4 space-y-3">
          {/* Unverified Samhita Retrieval Warning */}
          {!isVerified && (
            <div className="p-3 rounded-lg bg-amber-950/50 border border-amber-800/80 text-xs text-amber-200 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-[#fbbf24] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-amber-300 uppercase tracking-wider text-[11px]">
                  Unverified / Low Retrieval Similarity Flag
                </div>
                <div className="text-amber-200/90 mt-0.5">
                  {unverifiedReason || "No exact Samhita match reached the 55% confidence threshold. The matched Vyadhis are partial or indicative. Formal diagnosis requires comprehensive Rogi Pariksha by a Vaidya."}
                </div>
              </div>
            </div>
          )}

          {/* Clinical Summary Content Box */}
          {summary ? (
            <div className="bg-[#0a0f0d]/90 rounded-lg p-3.5 border border-[#1c382b]/80 relative">
              <div className="flex items-start gap-2.5">
                <Stethoscope className="w-4 h-4 text-[#4ade80] shrink-0 mt-0.5" />
                <div className="flex-1">
                  {renderFormattedText(summary)}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-xs text-emerald-400/60 italic p-3 text-center">
              No clinical summary generated for this case.
            </div>
          )}

          {/* Grounding note */}
          <div className="flex items-center gap-1.5 text-[10px] text-emerald-400/60 font-mono pt-1">
            <Info className="w-3 h-3 text-emerald-500 shrink-0" />
            <span>Strict Samhita Grounding: AyurParam only provides clinical reasoning on retrieved verses. Structured Shlokas, posology, and Pathya/Apathya below are retrieved verbatim from Samhita corpus.</span>
          </div>
        </div>
      )}
    </div>
  );
};
