import React, { useState, useEffect } from 'react';
import {
  HeartPulse,
  ShieldCheck,
  BookOpen,
  RotateCcw,
  AlertCircle,
  Activity,
  Sparkles,
  Stethoscope,
  FlaskConical,
  ArrowLeft
} from 'lucide-react';
import { IntakePanel } from './components/IntakePanel';
import { HeroDiagnosisCard } from './components/HeroDiagnosisCard';
import { SamhitaPerspectivesGrid } from './components/SamhitaPerspectivesGrid';
import { ClinicalSynthesisView } from './components/ClinicalSynthesisView';
import { ExaminationAndWorkupSection } from './components/ExaminationAndWorkupSection';
import { DisclaimerFooter } from './components/DisclaimerFooter';
import { INITIAL_CASE_SHEET } from './data/sampleCases';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/analyze';
const HEALTH_URL = API_URL.replace(/\/api\/analyze\/?$/, '/api/health');

export default function App() {
  const [caseSheet, setCaseSheet] = useState(() =>
    JSON.parse(JSON.stringify(INITIAL_CASE_SHEET))
  );

  const [labFile, setLabFile] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [indexedCount, setIndexedCount] = useState(15);

  useEffect(() => {
    fetch(HEALTH_URL)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.indexed_vyadhis) setIndexedCount(d.indexed_vyadhis);
      })
      .catch(() => {});
  }, []);

  const handleReset = () => {
    setCaseSheet(JSON.parse(JSON.stringify(INITIAL_CASE_SHEET)));
    setLabFile(null);
    setAnalysisResult(null);
    setErrorMessage(null);
  };

  const handleAnalyze = async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const payloadSheet = {
        ...caseSheet,
        demographics: {
          ...caseSheet.demographics,
          age:
            caseSheet.demographics.age === '' || caseSheet.demographics.age === null
              ? null
              : Number(caseSheet.demographics.age),
        },
      };

      const data = new FormData();
      data.append('case_sheet', JSON.stringify(payloadSheet));

      if (labFile) {
        data.append('lab_report', labFile);
      }

      const response = await fetch(API_URL, {
        method: 'POST',
        body: data,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Server returned HTTP ${response.status}: ${errorText || response.statusText}`);
      }

      const result = await response.json();
      setAnalysisResult(result);
    } catch (err) {
      console.error('Clinical analysis failed:', err);
      setErrorMessage(
        `${err.message || 'Failed to connect to backend.'} (Endpoint: ${API_URL} — ensure FastAPI server is running on port 8000)`
      );
    } finally {
      setIsLoading(false);
    }
  };

  const topMatches =
    analysisResult?.rag_result?.top_matches ||
    analysisResult?.retrieval?.matches ||
    [];

  const topMatch = topMatches[0] || null;
  const otherMatches = topMatches.slice(1);

  const safetyReport =
    analysisResult?.safety_report ||
    analysisResult?.safety ||
    null;

  const labReport = analysisResult?.lab_report || null;

  const clinicalSynthesis =
    analysisResult?.clinical_synthesis ||
    analysisResult?.rag_result?.clinical_synthesis ||
    (analysisResult?.clinical_summary ? { clinical_summary: analysisResult.clinical_summary } : null);

  const isVerified =
    analysisResult?.retrieval?.is_verified ??
    analysisResult?.rag_result?.is_verified ??
    true;

  const unverifiedReason =
    analysisResult?.rag_result?.unverified_reason ||
    (isVerified === false ? analysisResult?.retrieval?.verification_status : null);

  return (
    <div className="min-h-screen clinical-grid-bg text-slate-100 flex flex-col font-clinical">
      {/* ── TOP CLINICAL HEADER ── */}
      <header className="sticky top-0 z-30 bg-[#050a08]/82 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.45)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand & Emblem */}
          <div className="flex items-center gap-3.5">
            <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-400 to-amber-300 p-[1.5px] shadow-[0_0_24px_rgba(52,211,153,0.28)]">
              <div className="w-full h-full bg-[#060c0a] rounded-[14.5px] flex items-center justify-center">
                <HeartPulse className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-white font-display">
                  Vaidya<span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Mitra</span>
                  <span className="text-slate-400 font-semibold text-sm ml-0.5">-AI</span>
                </h1>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-400/25 font-sanskrit font-semibold">
                  वैद्यमित्र
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-400/20 font-mono">
                  8-Step Triage CDSS
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Samhita Diagnostic Differential, Bedside Pariksha &amp; Red-Flag Emergency Guardrails
              </p>
            </div>
          </div>

          {/* Quick Badges & Controls */}
          <div className="flex items-center gap-2.5">
            <div className="hidden md:flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-slate-300">
              <BookOpen className="w-3.5 h-3.5 text-amber-300" />
              <span className="font-medium tabular-nums">{indexedCount} Classical Vyadhis</span>
            </div>
            <div className="hidden lg:flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-medium">Zero-Chikitsa Safety Mode</span>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] text-slate-200 border border-white/10 hover:border-emerald-400/40 transition-all duration-200 active:scale-[0.98]"
              title="Reset Case Sheet"
            >
              <RotateCcw className="w-3.5 h-3.5 text-emerald-400" />
              <span>Reset Sheet</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── MAIN WORKSPACE CONTENT ── */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ── LEFT COLUMN: 8-STEP CLINICAL CASE SHEET INTAKE ── */}
        <section className="lg:col-span-5 xl:col-span-5 w-full">
          <IntakePanel
            caseSheet={caseSheet}
            setCaseSheet={setCaseSheet}
            labFile={labFile}
            setLabFile={setLabFile}
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
          />
        </section>

        {/* ── RIGHT COLUMN: 4-SECTION DIAGNOSTIC, EXAMINATION & TRIAGE FLOW ── */}
        <section className="lg:col-span-7 xl:col-span-7 w-full flex flex-col gap-6">
          {/* Error Alert */}
          {errorMessage && (
            <div className="bg-rose-950/75 backdrop-blur-xl border border-rose-500/60 rounded-2xl p-4 text-xs text-rose-100 shadow-[0_12px_40px_rgba(244,63,94,0.2)] flex items-start gap-3">
              <div className="p-2 rounded-xl bg-rose-500/20 border border-rose-400/30 shrink-0">
                <AlertCircle className="w-5 h-5 text-rose-400" />
              </div>
              <div className="flex-1">
                <div className="font-bold text-rose-200 uppercase tracking-wider text-xs font-display">
                  Clinical Intake Error
                </div>
                <div className="mt-1 leading-relaxed text-rose-100/85">{errorMessage}</div>
                <button
                  type="button"
                  onClick={handleAnalyze}
                  className="mt-2.5 px-3.5 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold transition text-[11px]"
                >
                  Retry Analysis
                </button>
              </div>
            </div>
          )}

          {/* Loading Skeleton */}
          {isLoading && (
            <div className="glass-card rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-5">
              <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 flex items-center justify-center border border-emerald-400/30 shadow-[0_0_30px_rgba(52,211,153,0.2)]">
                <Activity className="w-8 h-8 animate-spin text-emerald-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-tight font-display">
                  Executing 8-Step Samhita Diagnosis &amp; Red-Flag Triage...
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Synthesizing PC, SOCRATES, ROS &amp; PyMuPDF Biomarkers across Charaka, Sushruta &amp; Madhava Nidana.
                </p>
              </div>

              <div className="w-full max-w-md glass-subcard rounded-xl p-4 text-left space-y-2.5 text-xs">
                {[
                  '1. Parsing 8-Step Case Sheet & PyMuPDF Lab Biomarkers',
                  '2. Hybrid Qdrant + BM25 Retrieval across Classical Samhitas',
                  '3. Deterministic Emergency, PMH, Allergy & ROS Triage Guards',
                  '4. Generating Structured 3–4 Line AyurParam Synthesis (<100w)',
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-slate-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STRICT 4-SECTION RESULTS ORDER (TOP-TO-BOTTOM) */}
          {!isLoading && analysisResult && (
            <div className="space-y-6 pb-4">
              {topMatch ? (
                <HeroDiagnosisCard
                  topMatch={topMatch}
                  safetyReport={safetyReport}
                  labReport={labReport}
                  isVerified={isVerified}
                  unverifiedReason={unverifiedReason}
                />
              ) : (
                <div className="glass-card rounded-2xl p-8 text-center text-xs text-slate-400">
                  No classical Vyadhis met the retrieval threshold for this query.
                </div>
              )}

              {topMatch && (
                <SamhitaPerspectivesGrid
                  samhitaPerspectives={topMatch.samhita_perspectives}
                />
              )}

              <ClinicalSynthesisView
                clinicalSynthesis={clinicalSynthesis}
                environmentalNotes={safetyReport?.environmental_notes || []}
              />

              {topMatch && (
                <ExaminationAndWorkupSection
                  topMatch={topMatch}
                  otherMatches={otherMatches}
                />
              )}
            </div>
          )}

          {/* Initial Empty State / Welcome Guide */}
          {!isLoading && !analysisResult && (
            <div className="glass-card rounded-2xl p-6 sm:p-7 flex flex-col gap-6 relative overflow-hidden">
              {/* Decorative radial orb */}
              <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl" />

              <div className="relative">
                <div className="flex items-center gap-2.5 flex-wrap mb-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
                  <h2 className="text-lg font-extrabold text-white tracking-tight font-display">
                    Samhita Diagnosis, Examination &amp; Red-Flag Triage CDSS
                  </h2>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-400/25 font-sanskrit font-semibold">
                    निदान • परीक्षा • सतर्कता
                  </span>
                </div>
                <p className="text-xs text-slate-300/90 leading-relaxed max-w-2xl">
                  Structured 8-Step clinical case intake combined with hybrid retrieval across Charaka, Sushruta &amp; Madhava Nidana, bedside Ashtasthana + modern physical checklists, and deterministic red-flag guardrails — strictly zero drug or diet prescriptions.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 relative">
                <div className="glass-subcard rounded-xl p-4 border-t-2 border-t-emerald-400/70 hover:border-emerald-400/40 transition-all duration-200">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono font-bold text-emerald-300 tracking-widest">SECTION 01 • HERO &amp; TRIAGE</span>
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="font-bold text-sm text-white font-display">Primary Match + Red-Flag Guards</div>
                  <p className="text-[11.5px] text-slate-400 mt-1.5 leading-relaxed">
                    Match %, highlighted Lakshanas &amp; lab biomarkers, DKA/SBP/Urosepsis/MDR-TB crisis alerts, and pregnancy/age rule-out prompts.
                  </p>
                </div>

                <div className="glass-subcard rounded-xl p-4 border-t-2 border-t-cyan-400/70 hover:border-cyan-400/40 transition-all duration-200">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono font-bold text-cyan-300 tracking-widest">SECTION 02 • TRI-SAMHITA GRID</span>
                    <BookOpen className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="font-bold text-sm text-white font-display">Charaka • Sushruta • Madhava</div>
                  <p className="text-[11.5px] text-slate-400 mt-1.5 leading-relaxed">
                    Side-by-side 3-column perspectives showing verbatim Sanskrit Shlokas, citations, and each Acharya&apos;s diagnostic clinical focus.
                  </p>
                </div>

                <div className="glass-subcard rounded-xl p-4 border-t-2 border-t-amber-400/70 hover:border-amber-400/40 transition-all duration-200">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono font-bold text-amber-300 tracking-widest">SECTION 03 • AYURPARAM 2.9B</span>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                  </div>
                  <div className="font-bold text-sm text-white font-display">3–4 Line Clinical Synthesis</div>
                  <p className="text-[11.5px] text-slate-400 mt-1.5 leading-relaxed">
                    Compact &lt;100-word flattened clinical reasoning connecting Lakshanas, lab cutoffs, subtype phenotype &amp; urgent bedside exam.
                  </p>
                </div>

                <div className="glass-subcard rounded-xl p-4 border-t-2 border-t-teal-400/70 hover:border-teal-400/40 transition-all duration-200">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono font-bold text-teal-300 tracking-widest">SECTION 04 • WORKUP &amp; PARIKSHA</span>
                    <div className="flex items-center gap-1">
                      <FlaskConical className="w-3.5 h-3.5 text-cyan-400" />
                      <Stethoscope className="w-3.5 h-3.5 text-teal-400" />
                    </div>
                  </div>
                  <div className="font-bold text-sm text-white font-display">Labs, Ashtasthana &amp; #2/#3 Rank</div>
                  <p className="text-[11.5px] text-slate-400 mt-1.5 leading-relaxed">
                    Confirmatory biomarkers, 8-fold Ashtasthana + modern physical checklists, and collapsible #2 &amp; #3 differential cards.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/[0.025] border border-white/[0.06] text-xs text-slate-300">
                <ArrowLeft className="w-4 h-4 text-emerald-400 animate-pulse shrink-0" />
                <span>
                  Click any <strong className="text-emerald-300">Load Demo Case</strong> card or fill the 8-Step Clinical Case Sheet on the left to begin.
                </span>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* ── PINNED MANDATORY DISCLAIMER FOOTER ── */}
      <DisclaimerFooter />
    </div>
  );
}
