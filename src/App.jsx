import React, { useState } from 'react';
import { 
  HeartPulse, 
  Sparkles, 
  ShieldCheck, 
  BookOpen, 
  RotateCcw, 
  AlertCircle, 
  Activity, 
  CheckCircle2, 
  Stethoscope, 
  FileText,
  Search,
  Layers,
  ChevronRight
} from 'lucide-react';
import { IntakePanel } from './components/IntakePanel';
import { SafetyBanner } from './components/SafetyBanner';
import { LabMarkersView } from './components/LabMarkersView';
import { VyadhiCard } from './components/VyadhiCard';
import { ClinicalSynthesisView } from './components/ClinicalSynthesisView';
import { DisclaimerFooter } from './components/DisclaimerFooter';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/analyze';

export default function App() {
  const [formData, setFormData] = useState({
    age: '',
    gender: 'Female',
    ritu: 'Hemanta',
    isPregnant: false,
    isLactating: false,
    lakshanas: '',
  });

  const [labFile, setLabFile] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const handleReset = () => {
    setFormData({
      age: '',
      gender: 'Female',
      ritu: 'Hemanta',
      isPregnant: false,
      isLactating: false,
      lakshanas: '',
    });
    setLabFile(null);
    setAnalysisResult(null);
    setErrorMessage(null);
  };

  const handleAnalyze = async () => {
    if (!formData.lakshanas.trim()) {
      setErrorMessage("Please enter patient Lakshanas (symptoms) or select a sample case.");
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const data = new FormData();
      if (formData.age) data.append('age', formData.age.toString());
      data.append('gender', formData.gender);
      data.append('ritu', formData.ritu);
      data.append('is_pregnant', formData.isPregnant ? 'true' : 'false');
      data.append('is_lactating', formData.isLactating ? 'true' : 'false');
      data.append('lakshanas', formData.lakshanas);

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
      console.error("Clinical analysis failed:", err);
      setErrorMessage(
        err.message || "Failed to connect to VaidyaMitra-AI backend. Ensure the FastAPI server is running on http://localhost:8000."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const topMatches = 
    analysisResult?.rag_result?.top_matches || 
    analysisResult?.retrieval?.matches || 
    analysisResult?.matches || 
    analysisResult?.top_matches || 
    [];

  const safetyReport = 
    analysisResult?.safety_report || 
    analysisResult?.safety;

  const labReport = analysisResult?.lab_report;

  const clinicalSynthesis = 
    analysisResult?.rag_result?.clinical_synthesis || 
    analysisResult?.clinical_synthesis ||
    (analysisResult?.clinical_summary ? { clinical_summary: analysisResult.clinical_summary, insights: analysisResult.clinical_summary } : null);

  const isVerified = 
    analysisResult?.rag_result?.is_verified ?? 
    analysisResult?.retrieval?.is_verified ?? 
    true;

  const unverifiedReason = 
    analysisResult?.rag_result?.unverified_reason || 
    (analysisResult?.retrieval?.is_verified === false ? analysisResult?.retrieval?.verification_status : null);

  return (
    <div className="min-h-screen bg-[#0a0f0d] text-emerald-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-black">
      {/* ── TOP CLINICAL HEADER ── */}
      <header className="bg-[#0f1f16]/95 border-b border-[#1c382b] backdrop-blur sticky top-0 z-30 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand & Emblem */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4ade80] to-emerald-800 p-0.5 shadow-lg shadow-emerald-950">
              <div className="w-full h-full bg-[#0a0f0d] rounded-[10px] flex items-center justify-center">
                <HeartPulse className="w-5 h-5 text-[#4ade80]" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black tracking-wider text-white">
                  VaidyaMitra<span className="text-[#4ade80] font-normal">-AI</span>
                </h1>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/80 font-sanskrit font-semibold">
                  वैद्यमित्र
                </span>
                <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-emerald-900/50 text-emerald-300 border border-emerald-800 font-mono">
                  BAMS Copilot
                </span>
              </div>
              <p className="text-[11px] text-emerald-400/80">
                Samhita-Grounded Diagnostic Intelligence & 6-Layer Deterministic Patient Safety
              </p>
            </div>
          </div>

          {/* Quick Badges & Controls */}
          <div className="flex items-center gap-2.5">
            <div className="hidden md:flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-[#111f17] border border-[#1c382b] text-emerald-300">
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              <span>10 Classical Vyadhis</span>
            </div>
            <div className="hidden lg:flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-[#111f17] border border-[#1c382b] text-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5 text-[#4ade80]" />
              <span>100% Deterministic Safety</span>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-[#14261c] hover:bg-[#1a3827] text-emerald-300 border border-[#1c382b] transition hover:text-white"
              title="Reset Case"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── MAIN WORKSPACE CONTENT ── */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ── LEFT COLUMN: ROGI INTAKE & LAB INGESTION ── */}
        <section className="lg:col-span-5 xl:col-span-5 w-full">
          <IntakePanel
            formData={formData}
            setFormData={setFormData}
            labFile={labFile}
            setLabFile={setLabFile}
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
          />
        </section>

        {/* ── RIGHT COLUMN: DIAGNOSTIC POSSIBILITIES & SAFETY REPORT ── */}
        <section className="lg:col-span-7 xl:col-span-7 w-full flex flex-col gap-5">
          {/* Error Alert */}
          {errorMessage && (
            <div className="bg-red-950/80 border-2 border-[#f87171] rounded-xl p-4 text-xs text-red-200 shadow-2xl flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#f87171] shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="font-bold text-red-300 uppercase tracking-wider text-xs">
                  Clinical Intake Error
                </div>
                <div className="mt-1 leading-relaxed">{errorMessage}</div>
                <button
                  type="button"
                  onClick={handleAnalyze}
                  className="mt-2 px-3 py-1 rounded bg-red-900 hover:bg-red-800 text-white font-bold transition text-[11px]"
                >
                  Retry Analysis
                </button>
              </div>
            </div>
          )}

          {/* Loading Skeleton */}
          {isLoading && (
            <div className="bg-[#111f17] border border-[#1c382b] rounded-xl p-8 shadow-2xl flex flex-col items-center justify-center text-center space-y-5 animate-pulse">
              <div className="w-14 h-14 rounded-2xl bg-[#1c382b] flex items-center justify-center text-[#4ade80] border border-emerald-500/40">
                <Activity className="w-8 h-8 animate-spin text-[#4ade80]" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-wide">
                  Performing Multi-Modal Samhita Analysis...
                </h3>
                <p className="text-xs text-emerald-400/80 mt-1">
                  Cross-referencing symptoms across classical texts and evaluating deterministic safety guardrails.
                </p>
              </div>

              {/* Progress Steps Indicators */}
              <div className="w-full max-w-md bg-[#0a0f0d] border border-[#1c382b] rounded-lg p-3 text-left space-y-2 text-xs">
                <div className="flex items-center gap-2 text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-ping" />
                  <span>1. PyMuPDF Lab Biomarker Extraction (CRP, ESR, Hb, RF)</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-ping" />
                  <span>2. Hybrid Search (Qdrant Vector + rank_bm25 on Lakshanas)</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-ping" />
                  <span>3. 6-Layer Deterministic Safety Guardrail Check</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-ping" />
                  <span>4. AyurParam 2.9B Posology & Chikitsa Sutra Synthesis</span>
                </div>
              </div>
            </div>
          )}

          {/* Results View */}
          {!isLoading && analysisResult && (
            <div className="space-y-5">
              {/* Report Header Banner */}
              <div className="bg-gradient-to-r from-[#14291e] to-[#111f17] border border-[#1c382b] rounded-xl p-4 shadow-xl flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">
                      Diagnostic Possibilities Report
                    </span>
                    <span className="text-xs text-white/50">•</span>
                    <span className="text-xs text-emerald-300 font-mono">
                      {topMatches.length} Classical Vyadhi Matches
                    </span>
                  </div>
                  <p className="text-xs text-emerald-200/80 mt-1 truncate max-w-xl">
                    Query: <span className="text-white italic">"{analysisResult.query}"</span>
                  </p>
                </div>

                {topMatches.length > 0 && (
                  <div className="flex items-center gap-2 bg-[#0a0f0d] px-3 py-1.5 rounded-lg border border-[#1c382b]">
                    <span className="text-[11px] text-emerald-400/80">Top Match:</span>
                    <span className="text-xs font-bold text-white">
                      {topMatches[0].vyadhi_name}
                    </span>
                    <span className="text-xs font-mono font-bold text-[#4ade80]">
                      ({topMatches[0].match_percentage.toFixed(1)}%)
                    </span>
                  </div>
                )}
              </div>

              {/* 1. Safety Guardrails Banner (Red, Amber, Green) */}
              <SafetyBanner safetyReport={safetyReport} />

              {/* 2. Extracted Lab Markers View */}
              <LabMarkersView labReport={labReport} />

              {/* 3. AyurParam Clinical Synthesis */}
              <ClinicalSynthesisView
                clinicalSynthesis={clinicalSynthesis}
                isVerified={isVerified}
                unverifiedReason={unverifiedReason}
              />

              {/* 4. Ranked Vyadhi Cards */}
              <div className="space-y-4">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300 font-mono flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#4ade80]" />
                    <span>Ranked Classical Vyadhi Profiles ({topMatches.length})</span>
                  </h3>
                  <span className="text-[11px] text-emerald-400/70">
                    Arranged by normalized composite match score
                  </span>
                </div>

                {topMatches.length > 0 ? (
                  topMatches.map((vyadhi, index) => (
                    <VyadhiCard
                      key={vyadhi.id || index}
                      vyadhi={vyadhi}
                      rank={index + 1}
                    />
                  ))
                ) : (
                  <div className="bg-[#111f17] border border-[#1c382b] rounded-xl p-6 text-center text-xs text-emerald-400/70">
                    No classical Vyadhis met the retrieval threshold for this query.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Initial Empty State / Welcome Guide */}
          {!isLoading && !analysisResult && (
            <div className="bg-[#111f17] border border-[#1c382b] rounded-xl p-6 shadow-2xl flex flex-col gap-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#4ade80]" />
                  <h2 className="text-base font-bold text-white tracking-wide">
                    Ayurvedic Diagnostic Possibilities Engine
                  </h2>
                  <span className="text-xs px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-sanskrit">
                    निदान पञ्चक
                  </span>
                </div>
                <p className="text-xs text-emerald-300/80 leading-relaxed">
                  Welcome, Vaidya. VaidyaMitra-AI acts as your Samhita co-pilot, retrieving verbatim classical Nidana Shlokas, validating against laboratory biomarkers, and running a 100% deterministic 6-layer patient safety engine.
                </p>
              </div>

              {/* Step by step guide */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-[#0a0f0d] border border-[#1c382b] rounded-lg p-3.5 flex flex-col gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-950 text-[#4ade80] border border-emerald-800 flex items-center justify-center font-bold text-xs">
                    1
                  </div>
                  <div className="font-semibold text-xs text-white">Select a Case or Enter Symptoms</div>
                  <p className="text-[11px] text-emerald-400/70 leading-relaxed">
                    Use quick-fill buttons (Amavata, Pregnant Amlapitta, Visarpa Emergency, Pediatric Pandu) or type symptoms in English, Hindi, or Sanskrit.
                  </p>
                </div>

                <div className="bg-[#0a0f0d] border border-[#1c382b] rounded-lg p-3.5 flex flex-col gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-950 text-[#4ade80] border border-emerald-800 flex items-center justify-center font-bold text-xs">
                    2
                  </div>
                  <div className="font-semibold text-xs text-white">Upload Lab Report (Optional)</div>
                  <p className="text-[11px] text-emerald-400/70 leading-relaxed">
                    Drop a PDF or TXT lab report. PyMuPDF will extract biomarkers (CRP, ESR, Hb, Ferritin, RF) to correlate with classical Lakshanas.
                  </p>
                </div>

                <div className="bg-[#0a0f0d] border border-[#1c382b] rounded-lg p-3.5 flex flex-col gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-950 text-[#4ade80] border border-emerald-800 flex items-center justify-center font-bold text-xs">
                    3
                  </div>
                  <div className="font-semibold text-xs text-white">Review Possibilities & Safety</div>
                  <p className="text-[11px] text-emerald-400/70 leading-relaxed">
                    View ranked Samhita citations, verbatim Shlokas, contraindicated formulations, pediatric reductions, and seasonal warnings.
                  </p>
                </div>
              </div>

              {/* 6-Layer Safety Highlight */}
              <div className="bg-[#0a0f0d]/80 border border-[#1c382b] rounded-lg p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-300 uppercase tracking-wider mb-2 font-mono">
                  <ShieldCheck className="w-4 h-4 text-[#4ade80]" />
                  <span>Deterministic 6-Layer Clinical Safety Engine</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] text-emerald-400/90 font-mono">
                  <div className="bg-[#111f17] p-2 rounded border border-[#1c382b]/80">
                    🛡️ Pregnancy & Lactation Block
                  </div>
                  <div className="bg-[#111f17] p-2 rounded border border-[#1c382b]/80">
                    ⚖️ Pediatric Sharangdhara Matra
                  </div>
                  <div className="bg-[#111f17] p-2 rounded border border-[#1c382b]/80">
                    🍂 Ritucharya Seasonal Rules
                  </div>
                  <div className="bg-[#111f17] p-2 rounded border border-[#1c382b]/80">
                    🍯 Anupana & Viruddha Check
                  </div>
                  <div className="bg-[#111f17] p-2 rounded border border-[#1c382b]/80">
                    🚨 Asadhya Emergency Referral
                  </div>
                  <div className="bg-[#111f17] p-2 rounded border border-[#1c382b]/80">
                    ⚗️ Rasa-Shastra Toxic Caution
                  </div>
                </div>
              </div>

              {/* Prompt to start */}
              <div className="text-center py-2 text-xs text-emerald-400/80">
                <span>👈 Fill out patient pariksha on the left and click </span>
                <strong className="text-white">"Analyze Rogi Case"</strong>
                <span> to begin.</span>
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
