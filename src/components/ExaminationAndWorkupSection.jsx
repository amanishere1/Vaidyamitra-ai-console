import React, { useState } from 'react';
import {
  FlaskConical,
  Stethoscope,
  Activity,
  ChevronDown,
  ChevronUp,
  ShieldAlert,
  BookOpen,
  Check
} from 'lucide-react';

/**
 * SECTION 4: Recommended Lab Workup + Bedside Examinations (Ashtasthana + Modern)
 *            + Collapsible Other Ranked Possibilities (#2 & #3)
 */
export const ExaminationAndWorkupSection = ({ topMatch, otherMatches = [] }) => {
  const [showOtherPossibilities, setShowOtherPossibilities] = useState(false);
  const [expandedAltIndex, setExpandedAltIndex] = useState(null);

  if (!topMatch) return null;

  const modernMarkers = topMatch.modern_markers || [];
  const ashtasthanaExams = topMatch.examinations?.ayurvedic_ashtasthana || [];
  const modernExams = topMatch.examinations?.modern_physical || [];
  const differentialCards = otherMatches.slice(0, 2); // Ranked #2 & #3

  return (
    <div className="space-y-5">
      {/* Section Heading */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="text-[11px] font-bold uppercase tracking-widest text-teal-300 font-mono">
          Section 04 • Diagnostic Workup, Bedside Pariksha &amp; Differential Rank
        </span>
        <span className="text-[10px] font-mono text-slate-400">
          Ashtasthana + Modern Clinical Protocol
        </span>
      </div>

      {/* ── 4A. RECOMMENDED LAB WORKUP ── */}
      {modernMarkers.length > 0 && (
        <div className="glass-card rounded-2xl p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3 mb-3.5">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2 font-display">
              <div className="p-1.5 rounded-lg bg-cyan-500/15 border border-cyan-400/25">
                <FlaskConical className="w-3.5 h-3.5 text-cyan-300" />
              </div>
              Recommended Confirmatory Lab Workup &amp; Biomarker Cutoffs
            </h3>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-200 border border-cyan-400/30">
              {modernMarkers.length} Investigations
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {modernMarkers.map((marker, idx) => (
              <div
                key={idx}
                className="glass-subcard rounded-xl px-3.5 py-2.5 text-xs text-slate-200 flex items-start gap-2.5 hover:border-cyan-400/30 transition"
              >
                <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                <span className="leading-snug">{marker}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── 4B. BEDSIDE EXAMINATIONS (ASHTASTHANA + MODERN) ── */}
      {(ashtasthanaExams.length > 0 || modernExams.length > 0) && (
        <div className="glass-card rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-3.5">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2 font-display">
              <div className="p-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/25">
                <Stethoscope className="w-3.5 h-3.5 text-emerald-300" />
              </div>
              Bedside Clinical Examinations <span className="font-sanskrit text-amber-300 font-semibold">(अष्टस्थान एवं आधुनिक परीक्षा)</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Ayurvedic Ashtasthana */}
            <div className="glass-subcard rounded-xl p-4 border-t-2 border-t-emerald-400/60">
              <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider mb-3 flex items-center gap-1.5 font-mono">
                <Activity className="w-3.5 h-3.5" />
                Ayurvedic Ashtasthana Pariksha (अष्टस्थान परीक्षा)
              </h4>
              {ashtasthanaExams.length > 0 ? (
                <ul className="space-y-2.5 text-xs text-slate-200">
                  {ashtasthanaExams.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-500 italic">No Ashtasthana parameters specified.</p>
              )}
            </div>

            {/* Modern Physical */}
            <div className="glass-subcard rounded-xl p-4 border-t-2 border-t-cyan-400/60">
              <h4 className="text-xs font-bold text-cyan-300 uppercase tracking-wider mb-3 flex items-center gap-1.5 font-mono">
                <Stethoscope className="w-3.5 h-3.5" />
                Modern Physical &amp; Target-Organ Examination
              </h4>
              {modernExams.length > 0 ? (
                <ul className="space-y-2.5 text-xs text-slate-200">
                  {modernExams.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-1.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-500 italic">No modern physical exams specified.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── 4C. COLLAPSIBLE OTHER RANKED POSSIBILITIES (#2 & #3) ── */}
      {differentialCards.length > 0 && (
        <div className="glass-card rounded-2xl overflow-hidden">
          <button
            type="button"
            onClick={() => setShowOtherPossibilities(!showOtherPossibilities)}
            className="w-full px-4 sm:px-5 py-3.5 bg-white/[0.025] hover:bg-white/[0.06] transition flex flex-wrap items-center justify-between gap-2 text-left"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <BookOpen className="w-4 h-4 text-amber-300" />
              <span className="text-xs font-bold uppercase tracking-wider text-white font-mono">
                Other Ranked Differential Possibilities (#2 &amp; #3)
              </span>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-400/25">
                {differentialCards.map((d, i) => `#${i + 2} ${d.sanskrit_name} (${d.match_percentage.toFixed(1)}%)`).join(' • ')}
              </span>
            </div>

            {showOtherPossibilities ? (
              <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
            )}
          </button>

          {showOtherPossibilities && (
            <div className="p-4 sm:p-5 space-y-3 border-t border-white/[0.08]">
              {differentialCards.map((alt, idx) => {
                const rankNum = idx + 2;
                const isExpanded = expandedAltIndex === idx;
                const perspectives = alt.samhita_perspectives || {};

                return (
                  <div
                    key={alt.id || rankNum}
                    className="glass-subcard rounded-xl overflow-hidden"
                  >
                    <div
                      onClick={() => setExpandedAltIndex(isExpanded ? null : idx)}
                      className="p-3.5 flex flex-wrap items-center justify-between gap-2 cursor-pointer hover:bg-white/[0.04] transition"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-white/[0.06] border border-white/10 text-amber-300 text-xs font-bold flex items-center justify-center font-mono">
                          #{rankNum}
                        </span>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-bold text-white font-display">{alt.vyadhi_name}</span>
                            <span className="text-xs font-sanskrit text-amber-300 font-semibold">
                              ({alt.sanskrit_name})
                            </span>
                            {alt.is_asadhya && (
                              <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-400/30 flex items-center gap-1">
                                <ShieldAlert className="w-2.5 h-2.5" /> Red-Flag / Asadhya
                              </span>
                            )}
                          </div>
                          {alt.pratyatma_lakshana && (
                            <div className="text-[11px] text-slate-400 font-sanskrit mt-0.5">
                              {alt.pratyatma_lakshana}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 tabular-nums">
                          {alt.match_percentage.toFixed(1)}% Match
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="p-4 pt-3 border-t border-white/[0.07] space-y-3 text-xs">
                        <div>
                          <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1.5">
                            Key Diagnostic Lakshanas:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {(alt.lakshanas || []).slice(0, 6).map((lak, lIdx) => (
                              <span
                                key={lIdx}
                                className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.07] text-slate-200 text-[11px]"
                              >
                                {lak}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {[
                            { k: 'charaka', label: 'Charaka', color: 'text-emerald-300' },
                            { k: 'sushruta', label: 'Sushruta', color: 'text-cyan-300' },
                            { k: 'madhava_nidana', label: 'Madhava Nidana', color: 'text-amber-300' },
                          ].map(({ k, label, color }) => {
                            const p = perspectives[k];
                            return (
                              <div key={k} className="bg-white/[0.025] border border-white/[0.07] rounded-lg p-2.5 text-[11px]">
                                <div className={`font-bold ${color}`}>{label}</div>
                                <div className="text-[10px] font-mono text-slate-500 truncate mt-0.5">
                                  {p?.citation || 'Not in current extract'}
                                </div>
                                <div className="text-slate-300 mt-1 line-clamp-3">
                                  {p?.clinical_focus || '—'}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {alt.emergency_red_flags?.length > 0 && (
                          <div className="text-[11px] text-rose-200 bg-rose-950/30 border border-rose-500/30 rounded-lg p-2.5">
                            <strong className="text-rose-300">Red Flags to Watch: </strong>
                            {alt.emergency_red_flags.slice(0, 2).join(' | ')}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
