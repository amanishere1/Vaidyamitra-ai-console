import React, { useState } from 'react';
import { 
  ChevronDown, 
  ChevronUp, 
  BookOpen, 
  Check, 
  AlertTriangle, 
  Pill, 
  Utensils, 
  Ban, 
  Copy, 
  CheckCheck 
} from 'lucide-react';

export const VyadhiCard = ({ vyadhi, rank }) => {
  const [isShlokaExpanded, setIsShlokaExpanded] = useState(rank === 1);
  const [copied, setCopied] = useState(false);

  const copyShloka = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${vyadhi.shloka_text}\n— ${vyadhi.citation}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getMatchBadgeStyle = (percentage) => {
    if (percentage >= 85) return 'bg-[#4ade80] text-black border-[#4ade80]';
    if (percentage >= 70) return 'bg-[#fbbf24] text-black border-[#fbbf24]';
    return 'bg-emerald-900 text-emerald-200 border-emerald-700';
  };

  return (
    <div className={`border rounded-xl transition-all duration-200 overflow-hidden shadow-xl ${
      rank === 1 
        ? 'border-emerald-500/80 bg-[#12231a]' 
        : 'border-[#1c382b] bg-[#111f17] hover:border-emerald-700/60'
    }`}>
      {/* ── CARD HEADER ── */}
      <div className="p-4 border-b border-[#1c382b]/80 bg-[#0d1a13]/80">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Title & Sanskrit Name */}
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 rounded-full bg-[#1c382b] text-emerald-300 text-xs font-bold flex items-center justify-center font-mono border border-emerald-700/60">
              #{rank}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-wide">
                  {vyadhi.vyadhi_name}
                </h3>
                <span className="text-sm font-semibold text-[#4ade80] font-sanskrit">
                  ({vyadhi.sanskrit_name})
                </span>
                {vyadhi.is_asadhya && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-700 uppercase font-mono">
                    Asadhya
                  </span>
                )}
              </div>
              <p className="text-xs text-emerald-400/80 flex items-center gap-1.5 mt-0.5 font-mono">
                <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                <span>{vyadhi.citation}</span>
              </p>
            </div>
          </div>

          {/* Match Score Badge */}
          <div className="flex items-center gap-2">
            <div className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 shadow-md ${getMatchBadgeStyle(vyadhi.match_percentage)}`}>
              <span>Match</span>
              <span className="font-mono text-sm">{vyadhi.match_percentage.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* ── EXPANDABLE SANSKRIT SHLOKA VERSE ── */}
        <div className="border border-[#1c382b] rounded-lg bg-[#0a0f0d]/90 overflow-hidden">
          <div 
            onClick={() => setIsShlokaExpanded(!isShlokaExpanded)}
            className="px-3.5 py-2.5 bg-[#14261c] flex items-center justify-between cursor-pointer hover:bg-[#1a3325] transition"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-200">
              <span className="text-[#4ade80]">॥</span>
              <span>Classical Nidana Shloka Verse (मूल श्लोक)</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={copyShloka}
                className="p-1 rounded hover:bg-emerald-800/60 text-emerald-400 transition"
                title="Copy Shloka"
              >
                {copied ? <CheckCheck className="w-3.5 h-3.5 text-[#4ade80]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
              {isShlokaExpanded ? <ChevronUp className="w-4 h-4 text-emerald-400" /> : <ChevronDown className="w-4 h-4 text-emerald-400" />}
            </div>
          </div>

          {isShlokaExpanded && (
            <div className="p-3.5 text-sm text-emerald-100 font-sanskrit leading-relaxed bg-[#0a0f0d] border-t border-[#1c382b]">
              <p className="italic text-emerald-200 font-medium">
                "{vyadhi.shloka_text}"
              </p>
              <div className="mt-2 text-[11px] text-emerald-500/80 font-mono not-italic flex items-center justify-between">
                <span>Source: {vyadhi.samhita} — {vyadhi.adhyaya}, {vyadhi.shloka_no}</span>
                <span className="text-emerald-400">Verified BAMS Corpus</span>
              </div>
            </div>
          )}
        </div>

        {/* ── ASADHYA NOTE (IF ASADHYA) ── */}
        {vyadhi.is_asadhya && vyadhi.asadhya_note && (
          <div className="bg-red-950/40 border border-red-800/80 rounded-lg p-3 text-xs">
            <span className="font-bold text-red-300 block mb-1">
              ⚠️ Classical Prognosis & Referral Note (असाध्यता निर्देश):
            </span>
            <p className="text-red-200/90 leading-relaxed">
              {vyadhi.asadhya_note}
            </p>
          </div>
        )}

        {/* ── MATCHED LAKSHANAS (SYMPTOMS) ── */}
        <div>
          <h4 className="text-xs font-semibold text-emerald-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-[#4ade80]" />
            Classical Lakshanas & Diagnostic Features:
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {vyadhi.lakshanas.map((lak, i) => (
              <span
                key={i}
                className="text-xs px-2.5 py-1 rounded-md bg-[#0d1c14] border border-[#1c382b] text-emerald-200 flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]"></span>
                {lak}
              </span>
            ))}
          </div>
        </div>

        {/* ── CHIKITSA FORMULATIONS TABLE ── */}
        {vyadhi.chikitsa && vyadhi.chikitsa.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold text-emerald-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Pill className="w-3.5 h-3.5 text-[#4ade80]" />
              Classical Chikitsa Formulations & Posology:
            </h4>
            <div className="border border-[#1c382b] rounded-lg overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#14261c] text-emerald-300 border-b border-[#1c382b] font-mono text-[11px]">
                  <tr>
                    <th className="p-2.5">Formulation (योग)</th>
                    <th className="p-2.5">Dosage & Anupana (मात्रा)</th>
                    <th className="p-2.5">Classical Citation</th>
                    <th className="p-2.5">Contraindications</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1c382b]/60 bg-[#0a0f0d]">
                  {vyadhi.chikitsa.map((c, i) => (
                    <tr key={i} className="hover:bg-[#12241b] transition">
                      <td className="p-2.5 font-semibold text-white">
                        {c.formulation}
                      </td>
                      <td className="p-2.5 text-emerald-200">
                        {c.dosage}
                      </td>
                      <td className="p-2.5 text-emerald-400/80 font-mono text-[11px]">
                        {c.citation}
                      </td>
                      <td className="p-2.5">
                        {c.contraindications && c.contraindications.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {c.contraindications.map((contra, j) => (
                              <span
                                key={j}
                                className="px-1.5 py-0.5 rounded bg-red-950/80 text-red-300 border border-red-900 text-[10px] font-mono uppercase"
                              >
                                {contra.replace('_', ' ')}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-emerald-600 text-[11px]">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── PATHYA & APATHYA COLUMNS ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          {/* Pathya */}
          <div className="bg-[#0e1d15] border border-emerald-900/60 rounded-lg p-3">
            <h5 className="text-xs font-semibold text-[#4ade80] flex items-center gap-1.5 mb-2">
              <Utensils className="w-3.5 h-3.5 text-[#4ade80]" />
              Pathya (Wholesome Ahara & Vihara):
            </h5>
            <ul className="text-xs text-emerald-200/90 space-y-1">
              {vyadhi.pathya.map((p, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <span className="text-[#4ade80] text-sm">•</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Apathya */}
          <div className="bg-[#1b1212] border border-red-900/50 rounded-lg p-3">
            <h5 className="text-xs font-semibold text-red-400 flex items-center gap-1.5 mb-2">
              <Ban className="w-3.5 h-3.5 text-red-400" />
              Apathya (Unwholesome / Strictly Avoid):
            </h5>
            <ul className="text-xs text-red-200/90 space-y-1">
              {vyadhi.apathya.map((ap, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <span className="text-red-400 text-sm">•</span>
                  <span>{ap}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
