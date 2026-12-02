import React, { useState } from 'react';
import { BookOpen, Copy, CheckCheck, CheckCircle2, AlertCircle } from 'lucide-react';

/**
 * SECTION 2: 3-Column Grid for Charaka, Sushruta, and Madhava Nidana Perspective Cards
 */
export const SamhitaPerspectivesGrid = ({ samhitaPerspectives }) => {
  const [copiedKey, setCopiedKey] = useState(null);

  if (!samhitaPerspectives) return null;

  const cards = [
    {
      key: 'charaka',
      title: 'Charaka Samhita',
      sanskrit: 'चरक संहिता',
      topBar: 'from-emerald-400 to-teal-500',
      borderClass: 'border-emerald-400/25 hover:border-emerald-400/50',
      headerBg: 'bg-emerald-500/[0.06] border-b border-white/[0.06]',
      accentText: 'text-emerald-300',
      badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
      shlokaAccent: 'border-l-emerald-400',
    },
    {
      key: 'sushruta',
      title: 'Sushruta Samhita',
      sanskrit: 'सुश्रुत संहिता',
      topBar: 'from-cyan-400 to-sky-500',
      borderClass: 'border-cyan-400/25 hover:border-cyan-400/50',
      headerBg: 'bg-cyan-500/[0.06] border-b border-white/[0.06]',
      accentText: 'text-cyan-300',
      badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
      shlokaAccent: 'border-l-cyan-400',
    },
    {
      key: 'madhava_nidana',
      title: 'Madhava Nidana',
      sanskrit: 'माधव निदान',
      topBar: 'from-amber-400 to-orange-400',
      borderClass: 'border-amber-400/25 hover:border-amber-400/50',
      headerBg: 'bg-amber-500/[0.06] border-b border-white/[0.06]',
      accentText: 'text-amber-300',
      badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
      shlokaAccent: 'border-l-amber-400',
    },
  ];

  const handleCopy = (key, data, title) => {
    const text = `${data.shloka}\n— ${title} (${data.citation})\nClinical Focus: ${data.clinical_focus}`;
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div className="space-y-3">
      {/* Section Heading */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400 font-mono">
            Section 02 • Classical Samhita Perspectives
          </span>
          <span className="text-xs font-sanskrit text-amber-300/90">
            (चरक • सुश्रुत • माधव निदान)
          </span>
        </div>
        <span className="text-[10px] font-mono text-slate-400">
          Verbatim Samhita Citations &amp; Acharya Diagnostic Focus
        </span>
      </div>

      {/* Strict 3-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map((cfg) => {
          const data = samhitaPerspectives[cfg.key] || {
            available: false,
            citation: 'Not in current PDF extract',
            shloka: 'Not in current PDF extract',
            clinical_focus: 'Not detailed in current corpus entry.',
          };

          const isAvailable = Boolean(data.available);
          const hasRealShloka =
            data.shloka &&
            !data.shloka.toLowerCase().includes('not in current pdf extract');

          return (
            <div
              key={cfg.key}
              className={`glass-card rounded-2xl transition-all duration-200 overflow-hidden flex flex-col ${
                isAvailable ? cfg.borderClass : 'opacity-80'
              }`}
            >
              {/* Top Gradient Jewel Ribbon */}
              <div className={`h-1 w-full bg-gradient-to-r ${cfg.topBar}`} />

              {/* Card Header */}
              <div
                className={`px-4 py-3 flex items-center justify-between gap-2 ${
                  isAvailable ? cfg.headerBg : 'bg-white/[0.02] border-b border-white/[0.06]'
                }`}
              >
                <div>
                  <div className={`text-xs font-bold tracking-wide font-display ${cfg.accentText}`}>
                    {cfg.title}
                  </div>
                  <div className="text-sm font-sanskrit text-white font-semibold mt-0.5">
                    {cfg.sanskrit}
                  </div>
                </div>

                <div>
                  {isAvailable ? (
                    <span
                      className={`text-[9px] font-mono px-2 py-0.5 rounded-full border flex items-center gap-1 ${cfg.badgeClass}`}
                    >
                      <CheckCircle2 className="w-2.5 h-2.5" />
                      Cited
                    </span>
                  ) : (
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-full border bg-white/[0.04] text-slate-400 border-white/10 flex items-center gap-1">
                      <AlertCircle className="w-2.5 h-2.5" />
                      Partial
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3 text-xs">
                <div className="space-y-3">
                  {/* Citation */}
                  <div className="text-[11px] font-mono text-slate-300 flex items-start gap-2">
                    <BookOpen className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${cfg.accentText}`} />
                    <span className="leading-snug">{data.citation}</span>
                  </div>

                  {/* Shloka Quote */}
                  <div
                    className={`rounded-xl p-3 border border-white/[0.07] border-l-2 ${cfg.shlokaAccent} ${
                      hasRealShloka
                        ? 'bg-[#060b09]/90 text-amber-100/95 font-sanskrit leading-relaxed text-[13px]'
                        : 'bg-white/[0.02] text-slate-500 italic font-mono text-[11px]'
                    }`}
                  >
                    {hasRealShloka ? `"${data.shloka}"` : `Verse: ${data.shloka}`}
                  </div>

                  {/* Clinical Focus */}
                  <div className="text-slate-300 leading-relaxed text-[11.5px]">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block mb-1">
                      Diagnostic Clinical Focus
                    </span>
                    {data.clinical_focus}
                  </div>
                </div>

                {/* Footer / Copy Action */}
                {hasRealShloka && (
                  <div className="pt-2.5 border-t border-white/[0.07] flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleCopy(cfg.key, data, cfg.title)}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] text-slate-300 hover:text-white text-[10px] font-mono transition flex items-center gap-1.5 border border-white/10"
                    >
                      {copiedKey === cfg.key ? (
                        <>
                          <CheckCheck className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-300">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy Reference</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
