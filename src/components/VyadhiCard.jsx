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
  CheckCheck,
  Scroll,
  Sparkles,
  Filter,
  ShieldAlert
} from 'lucide-react';

export const VyadhiCard = ({ vyadhi, rank }) => {
  const [activeSamhitaTab, setActiveSamhitaTab] = useState('madhava');
  const [activeFormulationFilter, setActiveFormulationFilter] = useState('all');
  const [copied, setCopied] = useState(false);
  const [isVerseOpen, setIsVerseOpen] = useState(true);

  // Available Samhitas in references
  const samhitaRefs = vyadhi.samhita_references || {};
  const samhitaKeys = [
    { key: 'madhava', label: 'माधव निदान', en: 'Madhava Nidana', color: 'border-amber-600/60 text-amber-300' },
    { key: 'charaka', label: 'चरक संहिता', en: 'Charaka Samhita', color: 'border-emerald-600/60 text-emerald-300' },
    { key: 'sushruta', label: 'सुश्रुत संहिता', en: 'Sushruta Samhita', color: 'border-cyan-600/60 text-cyan-300' },
    { key: 'ashtanga', label: 'अष्टाङ्ग हृदयम्', en: 'Ashtanga Hridaya', color: 'border-purple-600/60 text-purple-300' },
  ];

  // Active reference data
  const currentRef = samhitaRefs[activeSamhitaTab] || {
    text: vyadhi.samhita,
    adhyaya: vyadhi.adhyaya,
    verse: vyadhi.shloka_no,
    shloka: vyadhi.shloka_text
  };

  const copyShloka = (e) => {
    e.stopPropagation();
    const textToCopy = `${currentRef.shloka}\n— ${currentRef.text || vyadhi.samhita} (${currentRef.verse || vyadhi.citation})`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getMatchBadgeStyle = (percentage) => {
    if (percentage >= 85) return 'bg-[#4ade80] text-black border-[#4ade80]';
    if (percentage >= 70) return 'bg-[#fbbf24] text-black border-[#fbbf24]';
    return 'bg-emerald-900 text-emerald-200 border-emerald-700';
  };

  const getSamhitaBadge = (source) => {
    const s = (source || '').toLowerCase();
    if (s.includes('charaka') || s.includes('चरक')) {
      return { bg: 'bg-emerald-950/80 text-emerald-300 border-emerald-800', label: 'चरक संहिता (Charaka)' };
    }
    if (s.includes('sushruta') || s.includes('सुश्रुत')) {
      return { bg: 'bg-cyan-950/80 text-cyan-300 border-cyan-800', label: 'सुश्रुत संहिता (Sushruta)' };
    }
    if (s.includes('ashtanga') || s.includes('अष्टाङ्ग')) {
      return { bg: 'bg-purple-950/80 text-purple-300 border-purple-800', label: 'अष्टाङ्ग हृदयम् (Ashtanga)' };
    }
    if (s.includes('madhava') || s.includes('chakradatta') || s.includes('माधव')) {
      return { bg: 'bg-amber-950/80 text-amber-300 border-amber-800', label: 'माधव / चक्रदत्त (Madhava)' };
    }
    return { bg: 'bg-emerald-900/40 text-emerald-300 border-emerald-800/60', label: 'शास्त्रीय कल्प (Classical)' };
  };

  // Filter formulations
  const filteredChikitsa = (vyadhi.chikitsa || []).filter(c => {
    if (activeFormulationFilter === 'all') return true;
    const src = (c.source_samhita || c.citation || '').toLowerCase();
    return src.includes(activeFormulationFilter.toLowerCase());
  });

  return (
    <div className={`border rounded-xl transition-all duration-200 overflow-hidden shadow-2xl ${
      rank === 1 
        ? 'border-emerald-500/80 bg-[#12231a]' 
        : 'border-[#1c382b] bg-[#111f17] hover:border-emerald-700/60'
    }`}>
      {/* ── CARD HEADER ── */}
      <div className="p-4 border-b border-[#1c382b]/80 bg-[#0d1a13]/90">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Title & Sanskrit Name */}
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-[#1c382b] text-emerald-300 text-xs font-bold flex items-center justify-center font-mono border border-emerald-700/60 shrink-0">
              #{rank}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-wide">
                  {vyadhi.vyadhi_name}
                </h3>
                <span className="text-base font-semibold text-[#4ade80] font-sanskrit">
                  ({vyadhi.sanskrit_name})
                </span>
                {vyadhi.is_asadhya && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-700 uppercase font-mono flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" />
                    Asadhya (असाध्य)
                  </span>
                )}
              </div>

              {/* Samhita Citation Pills */}
              <div className="flex flex-wrap items-center gap-1.5 mt-1.5 text-[11px] font-mono">
                <span className="px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-800/60">
                  माधव निदान
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-800/60">
                  चरक संहिता
                </span>
                <span className="px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-800/60">
                  सुश्रुत संहिता
                </span>
                <span className="px-2 py-0.5 rounded bg-purple-950/80 text-purple-300 border border-purple-800/60">
                  अष्टाङ्ग हृदयम्
                </span>
              </div>
            </div>
          </div>

          {/* Match Score Badge */}
          <div className="flex items-center gap-2">
            <div className={`px-3.5 py-1.5 rounded-full text-xs font-bold border flex items-center gap-1.5 shadow-md ${getMatchBadgeStyle(vyadhi.match_percentage)}`}>
              <span className="uppercase tracking-wider text-[10px]">Lakshana Match</span>
              <span className="font-mono text-sm font-black">{vyadhi.match_percentage.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-5">
        {/* ── 1. MULTI-SAMHITA NIDANA SHLOKA SELECTOR ── */}
        <div className="border border-[#1c382b] rounded-lg bg-[#0a0f0d]/90 overflow-hidden">
          {/* Samhita Tabs */}
          <div className="bg-[#14261c] px-3 pt-2.5 pb-0 flex flex-wrap items-center justify-between gap-2 border-b border-[#1c382b]">
            <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-thin">
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider mr-1 flex items-center gap-1">
                <Scroll className="w-3.5 h-3.5 text-[#4ade80]" />
                <span>निदान श्लोक:</span>
              </span>
              {samhitaKeys.map(({ key, label, en }) => {
                const hasRef = samhitaRefs[key] || (key === 'madhava');
                if (!hasRef) return null;
                const isActive = activeSamhitaTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveSamhitaTab(key)}
                    className={`px-2.5 py-1 rounded-t text-xs font-semibold font-sanskrit transition flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#0a0f0d] text-[#4ade80] border-t-2 border-x border-[#1c382b] border-t-[#4ade80]'
                        : 'text-emerald-400/70 hover:text-white hover:bg-emerald-900/30'
                    }`}
                  >
                    <span>{label}</span>
                    <span className="text-[10px] font-mono opacity-60 not-italic">({en.split(' ')[0]})</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 pb-2">
              <button
                type="button"
                onClick={copyShloka}
                className="px-2 py-1 rounded bg-[#102418] hover:bg-emerald-800/60 text-emerald-300 text-xs transition flex items-center gap-1 border border-emerald-800/60"
                title="Copy Shloka Verse"
              >
                {copied ? <CheckCheck className="w-3.5 h-3.5 text-[#4ade80]" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="text-[10px] font-mono">{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                type="button"
                onClick={() => setIsVerseOpen(!isVerseOpen)}
                className="p-1 rounded text-emerald-400 hover:text-white"
              >
                {isVerseOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Shloka Verse Display */}
          {isVerseOpen && currentRef && (
            <div className="p-4 text-sm text-emerald-100 font-sanskrit leading-relaxed bg-[#0a0f0d]">
              <p className="italic text-emerald-200 font-medium text-[13.5px] leading-relaxed">
                "{currentRef.shloka || vyadhi.shloka_text}"
              </p>
              <div className="mt-3 pt-2 text-[11px] text-emerald-400/80 font-mono not-italic flex flex-wrap items-center justify-between border-t border-[#1c382b]/60 gap-2">
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                  <strong>Reference:</strong> {currentRef.text} — {currentRef.sthana ? `${currentRef.sthana}, ` : ''}{currentRef.adhyaya || vyadhi.adhyaya} ({currentRef.verse || vyadhi.shloka_no})
                </span>
                <span className="text-emerald-500 font-semibold">Classical BAMS Pramana</span>
              </div>
            </div>
          )}
        </div>

        {/* ── ASADHYA NOTE (IF ASADHYA) ── */}
        {vyadhi.is_asadhya && vyadhi.asadhya_note && (
          <div className="bg-red-950/50 border border-red-700/80 rounded-lg p-3 text-xs shadow-lg">
            <span className="font-bold text-red-300 flex items-center gap-1.5 mb-1 text-xs">
              <ShieldAlert className="w-4 h-4 text-red-400" />
              Classical Asadhya Prognosis & Referral Instruction (असाध्यता निर्देश):
            </span>
            <p className="text-red-200/90 leading-relaxed pl-5">
              {vyadhi.asadhya_note}
            </p>
          </div>
        )}

        {/* ── 2. MATCHED LAKSHANAS (SYMPTOMS) ── */}
        <div>
          <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider mb-2 flex items-center gap-1.5 font-mono">
            <Check className="w-3.5 h-3.5 text-[#4ade80]" />
            Matched Classical Lakshanas (लक्षणानि):
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {vyadhi.lakshanas.map((lak, i) => (
              <span
                key={i}
                className="text-xs px-2.5 py-1 rounded-md bg-[#0d1c14] border border-[#1c382b] text-emerald-200 flex items-center gap-1.5 hover:border-emerald-600/60 transition"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]"></span>
                {lak}
              </span>
            ))}
          </div>
        </div>

        {/* ── 3. CHIKITSA FORMULATIONS (योग एवं कल्प) ── */}
        {vyadhi.chikitsa && vyadhi.chikitsa.length > 0 && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                <Pill className="w-3.5 h-3.5 text-[#4ade80]" />
                Classical Chikitsa Formulations (चिकित्सा योग एवं कल्प):
              </h4>

              {/* Samhita Filter Pills */}
              <div className="flex items-center gap-1 text-[11px] font-mono">
                <Filter className="w-3 h-3 text-emerald-400 mr-0.5" />
                <button
                  type="button"
                  onClick={() => setActiveFormulationFilter('all')}
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold transition ${
                    activeFormulationFilter === 'all'
                      ? 'bg-[#4ade80] text-black font-bold'
                      : 'bg-[#111f17] text-emerald-300 border border-[#1c382b]'
                  }`}
                >
                  All ({vyadhi.chikitsa.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFormulationFilter('charaka')}
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold transition ${
                    activeFormulationFilter === 'charaka'
                      ? 'bg-emerald-500 text-black font-bold'
                      : 'bg-[#111f17] text-emerald-300 border border-[#1c382b]'
                  }`}
                >
                  चरक
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFormulationFilter('sushruta')}
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold transition ${
                    activeFormulationFilter === 'sushruta'
                      ? 'bg-cyan-500 text-black font-bold'
                      : 'bg-[#111f17] text-cyan-300 border border-[#1c382b]'
                  }`}
                >
                  सुश्रुत
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFormulationFilter('ashtanga')}
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold transition ${
                    activeFormulationFilter === 'ashtanga'
                      ? 'bg-purple-500 text-black font-bold'
                      : 'bg-[#111f17] text-purple-300 border border-[#1c382b]'
                  }`}
                >
                  अष्टाङ्ग
                </button>
              </div>
            </div>

            {/* Formulations Grid / Table */}
            <div className="border border-[#1c382b] rounded-lg overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#14261c] text-emerald-300 border-b border-[#1c382b] font-mono text-[11px]">
                  <tr>
                    <th className="p-2.5">Formulation (योग व कल्प)</th>
                    <th className="p-2.5">Samhita Source</th>
                    <th className="p-2.5">Posology & Anupana (मात्रा व अनुपान)</th>
                    <th className="p-2.5">Contraindications (वर्ज्य)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1c382b]/60 bg-[#0a0f0d]">
                  {filteredChikitsa.map((c, i) => {
                    const badge = getSamhitaBadge(c.source_samhita || c.citation);
                    return (
                      <tr key={i} className="hover:bg-[#12241b] transition">
                        {/* Formulation Name */}
                        <td className="p-2.5">
                          <div className="font-bold text-white text-xs">
                            {c.formulation}
                          </div>
                          {c.sanskrit_name && (
                            <div className="text-[11px] font-sanskrit text-[#4ade80] font-medium">
                              {c.sanskrit_name}
                            </div>
                          )}
                          {c.karma && (
                            <div className="text-[10px] text-emerald-400/70 font-mono mt-0.5">
                              Karma: {c.karma}
                            </div>
                          )}
                        </td>

                        {/* Source Samhita */}
                        <td className="p-2.5">
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold border font-mono ${badge.bg}`}>
                            {c.source_samhita || badge.label}
                          </span>
                          <div className="text-[10px] text-emerald-400/60 font-mono mt-1">
                            Ref: {c.citation}
                          </div>
                        </td>

                        {/* Dosage & Anupana */}
                        <td className="p-2.5">
                          <div className="text-emerald-200 font-medium">
                            {c.dosage}
                          </div>
                          {c.anupana && (
                            <div className="text-[11px] text-amber-300/80 font-mono mt-0.5">
                              Anupana: <span className="text-white">{c.anupana}</span>
                            </div>
                          )}
                        </td>

                        {/* Contraindications */}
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
                            <span className="text-emerald-500 text-[11px] font-mono">None flagged</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── 4. PATHYA & APATHYA (पथ्य / अपथ्य) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          {/* Pathya */}
          <div className="bg-[#0e1d15] border border-emerald-900/60 rounded-lg p-3">
            <h5 className="text-xs font-bold text-[#4ade80] flex items-center gap-1.5 mb-2 font-mono uppercase">
              <Utensils className="w-3.5 h-3.5 text-[#4ade80]" />
              Pathya — Wholesome Ahara & Vihara (पथ्याहार):
            </h5>
            <ul className="text-xs text-emerald-200/90 space-y-1">
              {vyadhi.pathya.map((p, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-[#4ade80] text-sm leading-4">•</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Apathya */}
          <div className="bg-[#1b1212] border border-red-900/50 rounded-lg p-3">
            <h5 className="text-xs font-bold text-red-400 flex items-center gap-1.5 mb-2 font-mono uppercase">
              <Ban className="w-3.5 h-3.5 text-red-400" />
              Apathya — Strictly Contraindicated Ahara & Vihara (अपथ्य):
            </h5>
            <ul className="text-xs text-red-200/90 space-y-1">
              {vyadhi.apathya.map((ap, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-red-400 text-sm leading-4">•</span>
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
