import React from 'react';
import {
  Flame,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Check,
  Activity,
  Sparkles,
  AlertCircle,
  GitBranch,
  Zap
} from 'lucide-react';
import { LabMarkersView } from './LabMarkersView';

/**
 * SECTION 1: Top #1 Match Hero Card
 * Displays:
 *   - Red-Flag / CRITICAL EMERGENCY REFERRAL banner & Diagnostic Rule-Out Prompts
 *   - #1 Primary Samhita Match, Match %, Pratyatma Lakshana & Pradhana Dosha
 *   - Highlighted Matched Lakshanas & Modern Markers (plus PyMuPDF extracted lab chips)
 *   - Classical Subtypes Stratification (e.g., 10 Kaphaja / 6 Pittaja / 4 Vataja in Prameha)
 *   - Sadhya-Asadhyata Prognostic & Emergency Red-Flags Strip
 */
export const HeroDiagnosisCard = ({
  topMatch,
  safetyReport,
  labReport,
  isVerified,
  unverifiedReason,
}) => {
  if (!topMatch) return null;

  const emergencyReferrals = safetyReport?.emergency_referrals || [];
  const ruleOutPrompts = safetyReport?.rule_out_prompts || [];
  const hasEmergency = safetyReport?.has_emergency_alert && emergencyReferrals.length > 0;

  const matchedLakshanas = topMatch.matched_lakshanas || [];
  const allLakshanas = topMatch.lakshanas || [];
  const matchedMarkers = topMatch.matched_markers || [];
  const subtypes = topMatch.subtypes_summary || {};
  const emergencyRedFlags = topMatch.emergency_red_flags || [];

  const getMatchBadgeTheme = (pct) => {
    if (pct >= 85) {
      return {
        box: 'bg-gradient-to-br from-emerald-400 via-teal-300 to-emerald-500 text-slate-950 border-emerald-300/80 shadow-[0_10px_30px_rgba(16,185,129,0.35)]',
        bar: 'bg-emerald-400',
      };
    }
    if (pct >= 70) {
      return {
        box: 'bg-gradient-to-br from-amber-300 via-amber-400 to-orange-400 text-slate-950 border-amber-300/80 shadow-[0_10px_30px_rgba(245,158,11,0.3)]',
        bar: 'bg-amber-400',
      };
    }
    return {
      box: 'bg-white/[0.06] text-emerald-200 border-emerald-400/35',
      bar: 'bg-teal-400',
    };
  };

  const matchTheme = getMatchBadgeTheme(topMatch.match_percentage || 0);

  const formatSubtypeTitle = (key) => {
    return key
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (l) => l.toUpperCase());
  };

  return (
    <div className="space-y-4">
      {/* ── SECTION BADGE ── */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400 font-mono">
          Section 01 • Primary Samhita Match &amp; Red-Flag Triage
        </span>
        <span
          className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${
            isVerified
              ? 'bg-emerald-500/10 text-emerald-300 border-emerald-400/30'
              : 'bg-amber-500/10 text-amber-300 border-amber-400/30'
          }`}
        >
          {isVerified ? '✓ Verified Samhita Retrieval (>=55%)' : unverifiedReason || 'Low Similarity Flag (<55%)'}
        </span>
      </div>

      {/* ── A. CRITICAL EMERGENCY REFERRAL BANNER ── */}
      {hasEmergency && (
        <div className="relative overflow-hidden bg-gradient-to-br from-rose-950/90 via-red-950/85 to-[#1a080d]/95 border border-rose-500/70 rounded-2xl p-4 sm:p-5 shadow-[0_16px_50px_rgba(244,63,94,0.22)] pulse-red">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-rose-500/20 border border-rose-400/40 shrink-0 mt-0.5">
              <Flame className="w-5 h-5 text-rose-400 animate-pulse" />
            </div>
            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 bg-gradient-to-r from-rose-500 to-red-400 text-slate-950 rounded-full font-mono">
                  CRITICAL EMERGENCY REFERRAL
                </span>
                <span className="text-xs font-semibold text-rose-200 font-mono">
                  {emergencyReferrals.length} Active Crisis Trigger{emergencyReferrals.length > 1 ? 's' : ''}
                </span>
              </div>

              <div className="space-y-2.5">
                {emergencyReferrals.map((ea, idx) => (
                  <div
                    key={idx}
                    className="bg-[#080305]/70 border border-rose-500/30 rounded-xl p-3.5 text-xs"
                  >
                    <div className="font-bold text-rose-200 font-display text-[13px]">{ea.title}</div>
                    <p className="text-rose-100/85 mt-1 leading-relaxed">{ea.description}</p>
                    <div className="mt-2.5 bg-amber-500/10 border border-amber-400/30 rounded-lg px-3 py-2 text-[11px] text-amber-200 font-medium flex items-start gap-2">
                      <Zap className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-amber-300">Immediate Action: </strong>
                        {ea.action_required}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── B. DIAGNOSTIC RULE-OUT PROMPTS (PREGNANCY / FEMALE / AGE / STEALTH MIMICS) ── */}
      {ruleOutPrompts.length > 0 && (
        <div className="bg-amber-950/25 backdrop-blur-xl border border-amber-400/40 rounded-2xl p-4 shadow-[0_12px_36px_rgba(245,158,11,0.1)] space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-amber-400/15 border border-amber-400/30">
              <AlertTriangle className="w-4 h-4 text-amber-300" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300 font-mono">
              Mandatory Diagnostic Rule-Out Prompts ({ruleOutPrompts.length})
            </span>
          </div>
          <div className="space-y-2.5">
            {ruleOutPrompts.map((rp, idx) => (
              <div
                key={idx}
                className="bg-[#080c0a]/85 border border-amber-400/20 rounded-xl p-3.5 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-amber-200 font-display">{rp.title}</span>
                  <span className="text-[10px] font-mono text-amber-300/75 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-400/20">
                    {rp.classical_source}
                  </span>
                </div>
                <p className="text-slate-200/90 mt-1.5 leading-relaxed">{rp.description}</p>
                {rp.action_required && (
                  <div className="mt-2 text-[11px] text-emerald-300 font-mono bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-400/25">
                    ➜ Rule-Out Step: {rp.action_required}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── C. TOP #1 MATCH HERO CARD ── */}
      <div className="glass-card rounded-2xl overflow-hidden border border-emerald-400/35 relative">
        {/* Subtle Top Luminous Accent Line */}
        <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300" />

        {/* Hero Header */}
        <div className="p-5 sm:p-6 border-b border-white/[0.08] bg-gradient-to-b from-emerald-950/25 to-transparent">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2 flex-1 min-w-[240px]">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-0.5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 text-slate-950 text-[10px] font-black uppercase tracking-widest font-mono shadow-sm">
                  #1 Primary Match
                </span>
                <span className="text-lg sm:text-xl font-bold text-amber-300 font-sanskrit">
                  {topMatch.sanskrit_name}
                </span>
                {topMatch.is_asadhya ? (
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-400/35 uppercase font-mono flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" />
                    Asadhya / Yapya Risk Flagged
                  </span>
                ) : (
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 uppercase font-mono flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Sadhya / Stratify Severity
                  </span>
                )}
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug font-display">
                {topMatch.vyadhi_name}
              </h2>

              {topMatch.pratyatma_lakshana && (
                <div className="shloka-box rounded-xl px-3.5 py-2.5 mt-2 border border-white/[0.06]">
                  <span className="text-amber-300 font-bold font-mono text-[10px] uppercase tracking-widest block mb-0.5">
                    Pratyatma Lakshana (प्रत्यात्म लक्षण — Cardinal Hallmark)
                  </span>
                  <span className="font-sanskrit text-sm text-slate-100 leading-relaxed">
                    {topMatch.pratyatma_lakshana}
                  </span>
                </div>
              )}

              {topMatch.pradhana_dosha && (
                <div className="text-xs text-slate-300 pt-1 flex items-start gap-2">
                  <Activity className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-emerald-300 font-mono text-[11px]">Dosha–Dushya: </strong>
                    <span className="font-sanskrit text-slate-200">{topMatch.pradhana_dosha}</span>
                  </span>
                </div>
              )}
            </div>

            {/* Match Score Display */}
            <div className="flex flex-col items-end shrink-0">
              <div className={`px-5 py-3 rounded-2xl border text-center ${matchTheme.box}`}>
                <div className="text-[10px] font-black uppercase tracking-widest opacity-75 font-mono">
                  Hybrid Match
                </div>
                <div className="text-3xl sm:text-4xl font-black font-mono tabular-nums leading-none mt-1">
                  {topMatch.match_percentage.toFixed(1)}%
                </div>
              </div>
              <div className="mt-2 w-full">
                <div className="w-full h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${matchTheme.bar}`}
                    style={{ width: `${Math.min(100, Math.max(10, topMatch.match_percentage))}%` }}
                  />
                </div>
                <div className="text-[10px] font-mono text-slate-400 mt-1 text-right tabular-nums">
                  Semantic {(topMatch.vector_score * 100).toFixed(0)}% • BM25 {topMatch.bm25_score.toFixed(1)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Body: Matched Lakshanas, Lab Markers, Subtypes & Red-Flag / Sadhya-Asadhyata */}
        <div className="p-5 sm:p-6 space-y-5">
          {/* Matched Lakshanas */}
          <div>
            <h4 className="text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5 font-mono">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              Matched Lakshanas &amp; Classical Presentation
            </h4>
            <div className="flex flex-wrap gap-2">
              {allLakshanas.map((lak, idx) => {
                const isDirectMatch = matchedLakshanas.includes(lak);
                return (
                  <span
                    key={idx}
                    className={`text-xs px-3 py-1.5 rounded-lg border flex items-center gap-2 transition ${
                      isDirectMatch
                        ? 'bg-emerald-500/15 border-emerald-400/50 text-white font-semibold shadow-[0_0_16px_rgba(52,211,153,0.12)]'
                        : 'bg-white/[0.025] border-white/[0.07] text-slate-300'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isDirectMatch ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-slate-600'
                      }`}
                    />
                    <span className="leading-snug">{lak}</span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* Matched Lab Markers (if uploaded report or query markers matched) */}
          {(matchedMarkers.length > 0 || (labReport?.markers && labReport.markers.length > 0)) && (
            <div className="space-y-3 pt-1">
              {matchedMarkers.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold text-cyan-300 uppercase tracking-wider mb-2 flex items-center gap-1.5 font-mono">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    Matched Diagnostic Biomarkers (Corpus Correlation)
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {matchedMarkers.map((mk, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-400/35 text-cyan-100 font-medium"
                      >
                        {mk}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* PyMuPDF Uploaded Lab Markers */}
              {labReport && <LabMarkersView labReport={labReport} />}
            </div>
          )}

          {/* Subtypes Summary */}
          {Object.keys(subtypes).length > 0 && (
            <div className="glass-subcard rounded-xl p-4">
              <h4 className="text-[11px] font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5 font-mono">
                <GitBranch className="w-3.5 h-3.5 text-emerald-400" />
                Classical Subtypes &amp; Prognostic Phenotypes (भेद वर्गीकरण)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {Object.entries(subtypes).map(([groupKey, items]) => {
                  const keyLower = groupKey.toLowerCase();
                  const accent =
                    keyLower.includes('asadhya') || keyLower.includes('vataja') || keyLower.includes('upadrava')
                      ? {
                          box: 'border-rose-400/25 border-l-2 border-l-rose-400 bg-rose-950/15',
                          title: 'text-rose-300',
                        }
                      : keyLower.includes('yapya') || keyLower.includes('pittaja') || keyLower.includes('differential')
                      ? {
                          box: 'border-amber-400/25 border-l-2 border-l-amber-400 bg-amber-950/15',
                          title: 'text-amber-300',
                        }
                      : {
                          box: 'border-emerald-400/25 border-l-2 border-l-emerald-400 bg-emerald-950/15',
                          title: 'text-emerald-300',
                        };

                  return (
                    <div key={groupKey} className={`rounded-xl border p-3 ${accent.box}`}>
                      <div className={`text-[10px] font-bold uppercase tracking-wider font-mono mb-2 ${accent.title}`}>
                        {formatSubtypeTitle(groupKey)}
                      </div>
                      <ul className="space-y-1.5 text-[11px] text-slate-200/90">
                        {Array.isArray(items) &&
                          items.map((sub, i) => (
                            <li key={i} className="flex items-start gap-1.5 leading-snug">
                              <span className="text-slate-500 mt-0.5">•</span>
                              <span>{sub}</span>
                            </li>
                          ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Red-Flag / Sadhya-Asadhyata Prognosis & Screening Strip */}
          {(topMatch.asadhya_note || emergencyRedFlags.length > 0) && (
            <div
              className={`rounded-xl border p-4 space-y-3 ${
                hasEmergency
                  ? 'bg-rose-950/30 border-rose-500/40'
                  : topMatch.is_asadhya
                  ? 'bg-amber-950/20 border-amber-400/35'
                  : 'glass-subcard'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 font-mono ${
                    hasEmergency ? 'text-rose-300' : topMatch.is_asadhya ? 'text-amber-300' : 'text-emerald-300'
                  }`}
                >
                  <ShieldAlert className="w-4 h-4" />
                  Sadhya–Asadhyata Prognosis &amp; Red-Flag Screening Checklist
                </span>
                <span
                  className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${
                    hasEmergency
                      ? 'bg-rose-500/20 text-rose-200 border-rose-400/40'
                      : 'bg-white/[0.04] text-emerald-300 border-white/10'
                  }`}
                >
                  {safetyReport?.triage_level?.replace(/_/g, ' ') || 'SCREEN RED FLAGS'}
                </span>
              </div>

              {topMatch.asadhya_note && (
                <p className="text-xs text-slate-200 leading-relaxed bg-black/30 px-3.5 py-2.5 rounded-lg border border-white/[0.06]">
                  <strong className="text-amber-300 font-mono text-[11px]">Samhita Prognosis: </strong>
                  {topMatch.asadhya_note}
                </p>
              )}

              {emergencyRedFlags.length > 0 && (
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-rose-300 font-mono mb-2">
                    Urgent Emergency Red-Flags to Exclude at Bedside:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {emergencyRedFlags.map((flag, i) => (
                      <div
                        key={i}
                        className="text-[11px] bg-rose-950/30 border border-rose-500/30 text-rose-100/90 rounded-lg px-3 py-2 flex items-start gap-2"
                      >
                        <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{flag}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
