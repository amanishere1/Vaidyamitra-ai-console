import React, { useState, useRef } from 'react';
import { 
  User, 
  Calendar, 
  Activity, 
  Upload, 
  FileText, 
  X, 
  Sparkles, 
  Baby, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { SAMPLE_CASES } from '../data/sampleCases';

export const IntakePanel = ({
  formData,
  setFormData,
  labFile,
  setLabFile,
  onAnalyze,
  isLoading
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const ritus = [
    { id: "Hemanta", name: "Hemanta (हेमन्त)", season: "Early Winter (Nov–Jan)", desc: "Agni strong, avoid Sheeta cold" },
    { id: "Shishira", name: "Shishira (शिशिर)", season: "Late Winter (Jan–Mar)", desc: "Cold dry, Vata-Kapha balance" },
    { id: "Vasanta", name: "Vasanta (वसन्त)", season: "Spring (Mar–May)", desc: "Kapha prakopa ritu" },
    { id: "Grishma", name: "Grishma (ग्रीष्म)", season: "Summer (May–Jul)", desc: "Pitta accumulation, avoid Ushna" },
    { id: "Varsha", name: "Varsha (वर्षा)", season: "Monsoon (Jul–Sep)", desc: "Mandagni, Vata prakopa ritu" },
    { id: "Sharad", name: "Sharad (शरद्)", season: "Autumn (Sep–Nov)", desc: "Pitta prakopa ritu, Rakta shuddhi" },
  ];

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setLabFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setLabFile(e.target.files[0]);
    }
  };

  const loadSampleCase = (sampleCase) => {
    setFormData({
      age: sampleCase.age,
      gender: sampleCase.gender,
      ritu: sampleCase.ritu,
      isPregnant: sampleCase.isPregnant,
      isLactating: sampleCase.isLactating,
      lakshanas: sampleCase.lakshanas,
    });
    // Create a mock txt file from the sample case report
    if (sampleCase.mockReportText) {
      const blob = new Blob([sampleCase.mockReportText], { type: 'text/plain' });
      const file = new File([blob], `${sampleCase.id}_lab_report.txt`, { type: 'text/plain' });
      setLabFile(file);
    } else {
      setLabFile(null);
    }
  };

  return (
    <div className="bg-[#111f17] border border-[#1c382b] rounded-xl p-5 shadow-2xl flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#1c382b] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4ade80] animate-pulse"></span>
            <h2 className="text-lg font-semibold text-white tracking-wide">
              Rogi Pariksha & Intake
            </h2>
            <span className="text-xs px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 font-mono">
              रोगी परीक्षा
            </span>
          </div>
          <p className="text-xs text-emerald-400/70 mt-1">
            Deterministic Ayurvedic Clinical Intake & Lab Ingestion
          </p>
        </div>
      </div>

      {/* Quick-fill Sample Clinical Cases */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-medium text-emerald-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#4ade80]" />
            Quick-Fill Verified Clinical Test Cases:
          </label>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {SAMPLE_CASES.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => loadSampleCase(sc)}
              className="text-left p-2.5 rounded-lg border border-[#1c382b] bg-[#0a0f0d]/80 hover:bg-[#162a1f] hover:border-[#4ade80]/60 transition-all text-xs group"
            >
              <div className="font-semibold text-emerald-200 group-hover:text-[#4ade80] truncate">
                {sc.title}
              </div>
              <div className="text-[10px] text-emerald-400/60 truncate mt-0.5">
                {sc.category} • Age {sc.age}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Form Fields Grid */}
      <div className="space-y-4">
        {/* Age, Gender & Ritu */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Age */}
          <div>
            <label className="text-xs font-medium text-emerald-300 block mb-1">
              Age (वयस् / वर्ष) <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <input
                type="number"
                min="0.1"
                max="120"
                step="0.5"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: parseFloat(e.target.value) || '' })}
                className="w-full bg-[#0a0f0d] border border-[#1c382b] focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] rounded-lg px-3 py-2 text-sm text-white placeholder-emerald-800 transition outline-none"
                placeholder="e.g. 42"
                required
              />
              <span className="absolute right-3 top-2.5 text-xs text-emerald-500/70 font-mono">
                yrs
              </span>
            </div>
            {formData.age && formData.age < 16 && (
              <p className="text-[10px] text-[#fbbf24] mt-1 flex items-center gap-1 font-mono">
                <Baby className="w-3 h-3" /> Sharangdhara pediatric dose rule active
              </p>
            )}
          </div>

          {/* Gender */}
          <div>
            <label className="text-xs font-medium text-emerald-300 block mb-1">
              Gender (लिङ्ग) <span className="text-red-400">*</span>
            </label>
            <select
              value={formData.gender}
              onChange={(e) => {
                const newGender = e.target.value;
                setFormData({
                  ...formData,
                  gender: newGender,
                  isPregnant: newGender === 'female' ? formData.isPregnant : false,
                  isLactating: newGender === 'female' ? formData.isLactating : false,
                });
              }}
              className="w-full bg-[#0a0f0d] border border-[#1c382b] focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] rounded-lg px-3 py-2 text-sm text-white transition outline-none"
            >
              <option value="female">Female (स्त्री)</option>
              <option value="male">Male (पुरुष)</option>
              <option value="other">Other (अन्य)</option>
            </select>
          </div>

          {/* Ritu (Season) */}
          <div>
            <label className="text-xs font-medium text-emerald-300 block mb-1">
              Ritucharya (ऋतु)
            </label>
            <select
              value={formData.ritu}
              onChange={(e) => setFormData({ ...formData, ritu: e.target.value })}
              className="w-full bg-[#0a0f0d] border border-[#1c382b] focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] rounded-lg px-3 py-2 text-sm text-white transition outline-none"
            >
              {ritus.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Conditional Garbhini & Stanyada Checks for Female patients */}
        {formData.gender === 'female' && (
          <div className="bg-[#172b20]/60 border border-emerald-900/60 rounded-lg p-3 transition-all animate-fadeIn">
            <span className="text-xs font-semibold text-emerald-300 block mb-2 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#4ade80]" />
              Special Physiological States (Garbhini / Stanya):
            </span>
            <div className="flex flex-wrap items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={formData.isPregnant}
                  onChange={(e) => setFormData({ ...formData, isPregnant: e.target.checked })}
                  className="w-4 h-4 rounded border-emerald-700 text-[#4ade80] focus:ring-[#4ade80] bg-[#0a0f0d]"
                />
                <span className="text-xs text-emerald-200 group-hover:text-white">
                  Currently Pregnant <strong className="text-rose-400">(गर्भिणी)</strong>
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={formData.isLactating}
                  onChange={(e) => setFormData({ ...formData, isLactating: e.target.checked })}
                  className="w-4 h-4 rounded border-emerald-700 text-[#4ade80] focus:ring-[#4ade80] bg-[#0a0f0d]"
                />
                <span className="text-xs text-emerald-200 group-hover:text-white">
                  Breastfeeding / Lactating <strong className="text-amber-400">(स्तन्यदा)</strong>
                </span>
              </label>
            </div>
          </div>
        )}

        {/* Multilingual Lakshanas Input */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-medium text-emerald-300 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-[#4ade80]" />
              Reported Lakshanas & Clinical Observations <span className="text-red-400">*</span>
            </label>
            <span className="text-[10px] text-emerald-500/80 font-mono">
              English • हिन्दी • संस्कृत
            </span>
          </div>
          <textarea
            rows={4}
            value={formData.lakshanas}
            onChange={(e) => setFormData({ ...formData, lakshanas: e.target.value })}
            placeholder="Describe clinical symptoms, signs, and complaints... e.g. Sarvaangashula (joint pain), morning stiffness (Stabdhata), burning blisters, high fever, elevated CRP, जोड़ों में दर्द और जकड़न..."
            className="w-full bg-[#0a0f0d] border border-[#1c382b] focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] rounded-lg p-3 text-sm text-emerald-100 placeholder-emerald-800 transition outline-none leading-relaxed"
            required
          />
        </div>

        {/* Drag-and-Drop Modern Lab Report Uploader */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-medium text-emerald-300 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-[#4ade80]" />
              Modern Diagnostic Lab Report (Optional PDF / TXT)
            </label>
            <span className="text-[10px] text-emerald-400/60">
              PyMuPDF Automated Marker Parser
            </span>
          </div>

          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all ${
              isDragging
                ? 'border-[#4ade80] bg-[#162a1f]'
                : labFile
                ? 'border-emerald-600/80 bg-[#12241b]'
                : 'border-[#1c382b] bg-[#0a0f0d]/60 hover:border-emerald-700/80 hover:bg-[#12241b]'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.txt"
              onChange={handleFileChange}
              className="hidden"
            />

            {labFile ? (
              <div className="flex items-center justify-between bg-[#172e21] rounded-lg px-3 py-2 border border-emerald-700/60">
                <div className="flex items-center gap-2 truncate">
                  <FileText className="w-4 h-4 text-[#4ade80] shrink-0" />
                  <span className="text-xs font-medium text-emerald-100 truncate">
                    {labFile.name}
                  </span>
                  <span className="text-[10px] text-emerald-400/60 font-mono">
                    ({(labFile.size / 1024).toFixed(1)} KB)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLabFile(null);
                  }}
                  className="p-1 hover:bg-emerald-900/60 rounded text-emerald-400 hover:text-red-400 transition"
                  title="Remove file"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="py-2">
                <Upload className="w-6 h-6 text-emerald-500/80 mx-auto mb-1.5 animate-bounce" />
                <p className="text-xs text-emerald-200">
                  <span className="font-semibold text-[#4ade80]">Click to upload</span> or drag and drop lab report
                </p>
                <p className="text-[10px] text-emerald-500/60 mt-0.5">
                  PDF or TXT (Extracts CRP, RF, ESR, Hb, Ferritin, Platelets, Beta-hCG, etc.)
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="button"
        disabled={isLoading || !formData.lakshanas.trim()}
        onClick={onAnalyze}
        className={`w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg ${
          isLoading || !formData.lakshanas.trim()
            ? 'bg-emerald-950 text-emerald-700 cursor-not-allowed border border-emerald-900/40'
            : 'bg-[#4ade80] hover:bg-[#38c86e] text-black hover:shadow-emerald-900/50 hover:shadow-xl active:scale-[0.99] cursor-pointer'
        }`}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin h-4 w-4 text-emerald-950" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Analyzing Case with Hybrid RAG & 6-Layer Safety...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4 text-black" />
            <span>Analyze Diagnostic Possibilities (निदान सहायता)</span>
          </>
        )}
      </button>
    </div>
  );
};
