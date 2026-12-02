import React, { useState, useRef } from 'react';
import {
  User,
  Activity,
  Upload,
  FileText,
  X,
  Sparkles,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Pill,
  Users,
  Briefcase,
  Stethoscope,
  Flame
} from 'lucide-react';
import { DEMO_CASES } from '../data/sampleCases';

const SOCRATES_CHARACTERS = [
  'Burning / Daha',
  'Pricking / Toda',
  'Throbbing',
  'Cramping / Shula',
  'Stiff / Stabdha',
  'Heavy / Gaurava',
  'Colicky',
  'Spreading / Drutagati',
  'Turbid / Avila',
  'Itching / Kandu',
];

const PMH_OPTIONS = [
  'Diabetes Mellitus',
  'Hypertension',
  'IHD / CAD',
  'Asthma / COPD',
  'Chronic Kidney Disease (CKD)',
  'Hypothyroidism',
  'Autoimmune / RA',
  'Tuberculosis',
  'Peptic Ulcer / GERD',
  'Chronic Liver Disease',
  'Anemia',
];

const FAMILY_HISTORY_OPTIONS = [
  'Diabetes / Madhumeha',
  'Hypertension',
  'Premature CAD',
  'Autoimmune / RA',
  'Asthma / Atopy',
  'Kidney Disease',
  'Tuberculosis Exposure',
  'Malignancy',
];

const ROS_GROUPS = [
  {
    key: 'general',
    label: 'General',
    items: [
      { label: 'Fever/Chills', redFlag: false },
      { label: 'Unexplained Weight Loss', redFlag: true },
      { label: 'Night Sweats', redFlag: false },
      { label: 'Severe Fatigue', redFlag: false },
      { label: 'Loss of Appetite/Aruchi', redFlag: false },
      { label: 'Polyuria/Polydipsia', redFlag: false },
    ],
  },
  {
    key: 'cvs',
    label: 'CVS',
    items: [
      { label: 'Chest Pain/Pressure', redFlag: true },
      { label: 'Palpitations', redFlag: false },
      { label: 'Orthopnea', redFlag: true },
      { label: 'Pedal Edema', redFlag: false },
      { label: 'Syncope', redFlag: true },
      { label: 'Exertional Dyspnea', redFlag: true },
    ],
  },
  {
    key: 'respiratory',
    label: 'Respiratory',
    items: [
      { label: 'Chronic Cough (>2 wks)', redFlag: false },
      { label: 'Hemoptysis (Blood in Sputum)', redFlag: true },
      { label: 'Wheezing', redFlag: false },
      { label: 'Shortness of Breath', redFlag: true },
      { label: 'Pleuritic Pain', redFlag: true },
      { label: 'Hoarseness', redFlag: false },
    ],
  },
  {
    key: 'gi',
    label: 'GI',
    items: [
      { label: 'Nausea/Vomiting', redFlag: false },
      { label: 'Hematemesis/Melena', redFlag: true },
      { label: 'Acid Regurgitation/Heartburn', redFlag: false },
      { label: 'Abdominal Lump/Distension', redFlag: false },
      { label: 'Dysphagia', redFlag: true },
      { label: 'Altered Bowel Habits', redFlag: false },
    ],
  },
  {
    key: 'gu',
    label: 'GU',
    items: [
      { label: 'Nocturia', redFlag: false },
      { label: 'Turbid/Fruity/Foamy Urine', redFlag: false },
      { label: 'Dysuria/Hematuria', redFlag: false },
      { label: 'Amenorrhea/Missed Period', redFlag: true },
      { label: 'Abnormal Vaginal Bleed', redFlag: true },
      { label: 'Flank Pain', redFlag: false },
    ],
  },
  {
    key: 'neurological',
    label: 'Neurological',
    items: [
      { label: 'Headache/Photophobia', redFlag: false },
      { label: 'Numbness/Tingling (Hands/Feet)', redFlag: false },
      { label: 'Altered Sensorium/Delirium', redFlag: true },
      { label: 'Tremors/Seizures', redFlag: true },
      { label: 'Focal Weakness', redFlag: true },
      { label: 'Sudden Vision Changes', redFlag: true },
    ],
  },
];

const RITUS = [
  { id: 'Hemanta', name: 'Hemanta (हेमन्त • Early Winter)' },
  { id: 'Shishira', name: 'Shishira (शिशिर • Late Winter)' },
  { id: 'Vasanta', name: 'Vasanta (वसन्त • Spring)' },
  { id: 'Grishma', name: 'Grishma (ग्रीष्म • Summer)' },
  { id: 'Varsha', name: 'Varsha (वर्षा • Monsoon)' },
  { id: 'Sharad', name: 'Sharad (शरद् • Autumn)' },
];

export const IntakePanel = ({
  caseSheet,
  setCaseSheet,
  labFile,
  setLabFile,
  onAnalyze,
  isLoading,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [openSteps, setOpenSteps] = useState({
    step4: false,
    step5: false,
    step6: false,
    step7: false,
    step8: false,
  });
  const fileInputRef = useRef(null);

  const toggleStep = (stepKey) => {
    setOpenSteps((prev) => ({ ...prev, [stepKey]: !prev[stepKey] }));
  };

  // State update helpers
  const updateSection = (section, field, value) => {
    setCaseSheet((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const toggleArrayItem = (section, field, item) => {
    setCaseSheet((prev) => {
      const current = prev[section][field] || [];
      const exists = current.includes(item);
      return {
        ...prev,
        [section]: {
          ...prev[section],
          [field]: exists ? current.filter((x) => x !== item) : [...current, item],
        },
      };
    });
  };

  const loadDemoCase = (demo) => {
    setCaseSheet(JSON.parse(JSON.stringify(demo.caseSheet)));
    if (demo.mockReportText) {
      const blob = new Blob([demo.mockReportText], { type: 'text/plain' });
      const file = new File([blob], `${demo.id}_lab_report.txt`, { type: 'text/plain' });
      setLabFile(file);
    } else {
      setLabFile(null);
    }
  };

  // Filled-count badge calculators for Steps 4-8
  const step4Count =
    (caseSheet.pmh.conditions?.length || 0) +
    (caseSheet.pmh.surgeries?.trim() ? 1 : 0) +
    (caseSheet.pmh.infectious_history?.trim() ? 1 : 0);

  const step5Count =
    (caseSheet.drug_allergy.current_medications?.trim() ? 1 : 0) +
    (caseSheet.drug_allergy.allergies?.trim() ? 1 : 0);

  const step6Count =
    (caseSheet.family_history.conditions?.length || 0) +
    (caseSheet.family_history.notes?.trim() ? 1 : 0);

  const step7Count = Object.values(caseSheet.social_personal || {}).filter(
    (v) => typeof v === 'string' && v.trim().length > 0
  ).length;

  const step8Count = Object.values(caseSheet.ros || {}).reduce(
    (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
    0
  );

  // Can submit if PC OR any SOCRATES field OR any ROS item OR Lab report is filled
  const hasAnyClinicalSignal = Boolean(
    caseSheet.presenting_complaint.complaint?.trim() ||
    caseSheet.hpc_socrates.site?.trim() ||
    caseSheet.hpc_socrates.associations?.trim() ||
    (caseSheet.hpc_socrates.character?.length || 0) > 0 ||
    step8Count > 0 ||
    labFile
  );

  const demo = caseSheet.demographics;
  const pc = caseSheet.presenting_complaint;
  const hpc = caseSheet.hpc_socrates;

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => setIsDragging(false);
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setLabFile(e.dataTransfer.files[0]);
    }
  };

  const renderBadge = (count) => (
    <span
      className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border tabular-nums transition ${
        count > 0
          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35 font-bold'
          : 'bg-white/[0.03] text-slate-500 border-white/[0.07]'
      }`}
    >
      {count} filled
    </span>
  );

  return (
    <div className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col gap-4 relative overflow-hidden">
      {/* Subtle Top Border Accent */}
      <div className="h-[2px] w-full bg-gradient-to-r from-emerald-400/70 via-teal-400/60 to-amber-300/60 -mt-4 sm:-mt-5 -mx-4 sm:-mx-5 mb-1" />

      {/* Header */}
      <div className="border-b border-white/[0.08] pb-3.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />
            <h2 className="text-base sm:text-lg font-extrabold text-white tracking-tight font-display">
              8-Step Clinical Case Sheet
            </h2>
          </div>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-400/25 font-sanskrit font-semibold">
            अष्टविध रोगी परीक्षा
          </span>
        </div>
        <p className="text-[11px] text-slate-400 mt-1">
          Structured intake for Samhita Diagnosis, Examination &amp; Red-Flag Triage
        </p>
      </div>

      {/* ── 3 ONE-CLICK "LOAD DEMO CASE" BUTTONS ── */}
      <div>
        <div className="text-[11px] font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Load Demo Case (Auto-Populates 8-Step Sheet + Lab Report):</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {DEMO_CASES.map((dc) => (
            <button
              key={dc.id}
              type="button"
              onClick={() => loadDemoCase(dc)}
              className="text-left p-2.5 rounded-xl border border-white/[0.08] bg-white/[0.025] hover:bg-white/[0.06] hover:border-emerald-400/45 hover:-translate-y-0.5 transition-all duration-200 group shadow-sm"
            >
              <div className="text-[11.5px] font-bold text-slate-100 group-hover:text-emerald-300 leading-tight font-display">
                {dc.buttonLabel}
              </div>
              <span className={`inline-block mt-1.5 text-[9px] font-mono px-2 py-0.5 rounded-full border ${dc.badgeClass}`}>
                {dc.badge}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* =====================================================================
          ALWAYS OPEN: CORE INTAKE (STEP 1, STEP 2, STEP 3 + LAB UPLOADER)
         ===================================================================== */}

      {/* ── STEP 1: DEMOGRAPHICS ── */}
      <div className="glass-subcard rounded-xl p-3.5 space-y-3">
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-2">
          <span className="text-xs font-bold text-white flex items-center gap-2 font-mono uppercase tracking-wider">
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-400/25 text-[10px]">
              Step 01
            </span>
            Demographics &amp; Desha–Kala
          </span>
          <User className="w-3.5 h-3.5 text-emerald-400" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label className="text-[11px] font-medium text-slate-300 block mb-1">Patient Name</label>
            <input
              type="text"
              value={demo.name}
              onChange={(e) => updateSection('demographics', 'name', e.target.value)}
              placeholder="Optional patient name"
              className="clinical-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-medium text-slate-300 block mb-1">Age (yrs)</label>
              <input
                type="number"
                min="0.1"
                max="120"
                step="0.5"
                value={demo.age}
                onChange={(e) =>
                  updateSection(
                    'demographics',
                    'age',
                    e.target.value === '' ? '' : parseFloat(e.target.value)
                  )
                }
                placeholder="e.g. 42"
                className="clinical-input tabular-nums"
              />
            </div>

            <div>
              <label className="text-[11px] font-medium text-slate-300 block mb-1">
                Sex <span className="font-sanskrit text-amber-300">(लिङ्ग)</span>
              </label>
              <select
                value={demo.sex}
                onChange={(e) => {
                  const newSex = e.target.value;
                  setCaseSheet((prev) => ({
                    ...prev,
                    demographics: {
                      ...prev.demographics,
                      sex: newSex,
                      is_pregnant: newSex === 'female' ? prev.demographics.is_pregnant : false,
                      is_lactating: newSex === 'female' ? prev.demographics.is_lactating : false,
                    },
                  }));
                }}
                className="clinical-input"
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div>
            <label className="text-[11px] font-medium text-slate-300 block mb-1">Occupation</label>
            <input
              type="text"
              value={demo.occupation}
              onChange={(e) => updateSection('demographics', 'occupation', e.target.value)}
              placeholder="e.g. Desk / Farmer"
              className="clinical-input"
            />
          </div>

          <div>
            <label className="text-[11px] font-medium text-slate-300 block mb-1">Location / Desha</label>
            <input
              type="text"
              value={demo.location_desha}
              onChange={(e) => updateSection('demographics', 'location_desha', e.target.value)}
              placeholder="e.g. Pune / Anupa"
              className="clinical-input"
            />
          </div>

          <div>
            <label className="text-[11px] font-medium text-slate-300 block mb-1">
              Ritu <span className="font-sanskrit text-amber-300">(ऋतु)</span>
            </label>
            <select
              value={demo.ritu}
              onChange={(e) => updateSection('demographics', 'ritu', e.target.value)}
              className="clinical-input"
            >
              {RITUS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {demo.age !== '' && demo.age < 30 && (
          <div className="text-[10.5px] text-amber-200 font-mono flex items-center gap-2 bg-amber-500/10 border border-amber-400/25 px-3 py-1.5 rounded-lg">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            {demo.age < 16
              ? 'Pediatric (<16y) diagnostic differential guards active'
              : '<30y Young-Onset Krisha Pramehi (T1DM) & Reproductive Rule-Out guards active'}
          </div>
        )}

        {/* Conditional Pregnancy / Lactation Toggle */}
        {demo.sex === 'female' && (
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl px-3.5 py-2 flex flex-wrap items-center gap-5">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-200">
              <input
                type="checkbox"
                checked={demo.is_pregnant}
                onChange={(e) => updateSection('demographics', 'is_pregnant', e.target.checked)}
                className="w-3.5 h-3.5 rounded accent-rose-400"
              />
              <span>
                Pregnant <strong className="text-rose-300 font-sanskrit">(गर्भिणी)</strong>
              </span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-200">
              <input
                type="checkbox"
                checked={demo.is_lactating}
                onChange={(e) => updateSection('demographics', 'is_lactating', e.target.checked)}
                className="w-3.5 h-3.5 rounded accent-amber-400"
              />
              <span>
                Lactating <strong className="text-amber-300 font-sanskrit">(स्तन्यदा)</strong>
              </span>
            </label>
          </div>
        )}
      </div>

      {/* ── STEP 2: PRESENTING COMPLAINT + DURATION ── */}
      <div className="glass-subcard rounded-xl p-3.5 space-y-2.5">
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-2">
          <span className="text-xs font-bold text-white flex items-center gap-2 font-mono uppercase tracking-wider">
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-400/25 text-[10px]">
              Step 02
            </span>
            Presenting Complaint (PC) &amp; Duration
          </span>
          <span className="text-[10px] font-mono text-amber-300/80 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-400/20">
            EN • हि • सं
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <div className="sm:col-span-8">
            <label className="text-[11px] font-medium text-slate-300 block mb-1">Chief Complaint(s)</label>
            <textarea
              rows={2}
              value={pc.complaint}
              onChange={(e) => updateSection('presenting_complaint', 'complaint', e.target.value)}
              placeholder="e.g. Prabhuta Avila Mutrata (polyuria), symmetrical joint pain + stiffness, burning blisters..."
              className="clinical-input leading-relaxed"
            />
          </div>

          <div className="sm:col-span-4">
            <label className="text-[11px] font-medium text-slate-300 block mb-1">Duration</label>
            <input
              type="text"
              value={pc.duration}
              onChange={(e) => updateSection('presenting_complaint', 'duration', e.target.value)}
              placeholder="e.g. 6 months / 3 days"
              className="clinical-input py-2.5"
            />
          </div>
        </div>
      </div>

      {/* ── STEP 3: HPC WITH SOCRATES ── */}
      <div className="glass-subcard rounded-xl p-3.5 space-y-3">
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-2">
          <span className="text-xs font-bold text-white flex items-center gap-2 font-mono uppercase tracking-wider">
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-400/25 text-[10px]">
              Step 03
            </span>
            History of Presenting Complaint (SOCRATES)
          </span>
          <Activity className="w-3.5 h-3.5 text-emerald-400" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label className="text-[11px] font-medium text-slate-300 block mb-1">
              Site <span className="font-sanskrit text-amber-300/90">(स्थान)</span>
            </label>
            <input
              type="text"
              value={hpc.site}
              onChange={(e) => updateSection('hpc_socrates', 'site', e.target.value)}
              placeholder="e.g. Bilateral MCP/PIP, Abdomen, Mutravaha"
              className="clinical-input"
            />
          </div>

          <div>
            <label className="text-[11px] font-medium text-slate-300 block mb-1">
              Onset <span className="font-sanskrit text-amber-300/90">(उत्पत्ति क्रम)</span>
            </label>
            <select
              value={hpc.onset}
              onChange={(e) => updateSection('hpc_socrates', 'onset', e.target.value)}
              className="clinical-input"
            >
              <option value="">Select onset pattern...</option>
              <option value="Sudden / Acute">Sudden / Acute</option>
              <option value="Subacute Progressive">Subacute Progressive</option>
              <option value="Gradual / Insidious">Gradual / Insidious</option>
              <option value="Episodic / Intermittent">Episodic / Intermittent</option>
            </select>
          </div>
        </div>

        {/* Character Chips */}
        <div>
          <label className="text-[11px] font-medium text-slate-300 block mb-1.5">
            Character Chips <span className="font-sanskrit text-amber-300/90">(लक्षण स्वरूप)</span>
          </label>
          <div className="flex flex-wrap gap-1.5">
            {SOCRATES_CHARACTERS.map((chip) => {
              const active = (hpc.character || []).includes(chip);
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => toggleArrayItem('hpc_socrates', 'character', chip)}
                  className={`text-[11px] px-2.5 py-1 rounded-full border transition-all duration-150 ${
                    active
                      ? 'bg-gradient-to-r from-emerald-400 to-teal-300 text-slate-950 border-emerald-300 font-bold shadow-[0_0_14px_rgba(52,211,153,0.3)]'
                      : 'bg-white/[0.025] text-slate-300 border-white/[0.08] hover:border-emerald-400/45 hover:text-white'
                  }`}
                >
                  {active ? '✓ ' : ''}
                  {chip}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label className="text-[11px] font-medium text-slate-300 block mb-1">Radiation / Spread</label>
            <input
              type="text"
              value={hpc.radiation}
              onChange={(e) => updateSection('hpc_socrates', 'radiation', e.target.value)}
              placeholder="e.g. Jaw/arm, Stocking numbness, Loin-to-groin"
              className="clinical-input"
            />
          </div>

          <div>
            <label className="text-[11px] font-medium text-slate-300 block mb-1">
              Associations <span className="font-sanskrit text-amber-300/90">(सहलक्षण)</span>
            </label>
            <input
              type="text"
              value={hpc.associations}
              onChange={(e) => updateSection('hpc_socrates', 'associations', e.target.value)}
              placeholder="e.g. Fruity breath, Morning anorexia, Fever"
              className="clinical-input"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <div>
            <label className="text-[11px] font-medium text-slate-300 block mb-1">Periodicity / Time</label>
            <input
              type="text"
              value={hpc.periodicity}
              onChange={(e) => updateSection('hpc_socrates', 'periodicity', e.target.value)}
              placeholder="e.g. Morning >1h / Nocturnal"
              className="clinical-input"
            />
          </div>

          <div>
            <label className="text-[11px] font-medium text-slate-300 block mb-1">Aggravating Factors</label>
            <input
              type="text"
              value={hpc.aggravating_factors}
              onChange={(e) => updateSection('hpc_socrates', 'aggravating_factors', e.target.value)}
              placeholder="e.g. Cold, Curd, Heavy meals"
              className="clinical-input"
            />
          </div>

          <div>
            <label className="text-[11px] font-medium text-slate-300 block mb-1">Relieving Factors</label>
            <input
              type="text"
              value={hpc.relieving_factors}
              onChange={(e) => updateSection('hpc_socrates', 'relieving_factors', e.target.value)}
              placeholder="e.g. Warm water, Rest"
              className="clinical-input"
            />
          </div>
        </div>

        {/* 0-10 Severity Slider + Previous Treatments */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center pt-0.5">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[11px] font-medium text-slate-300">Severity (0–10)</label>
              <span
                className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full tabular-nums ${
                  (hpc.severity ?? 0) >= 8
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-400/35'
                    : (hpc.severity ?? 0) >= 5
                    ? 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                    : 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                }`}
              >
                {hpc.severity ?? 5} / 10
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={hpc.severity ?? 5}
              onChange={(e) => updateSection('hpc_socrates', 'severity', parseInt(e.target.value, 10))}
              className="w-full clinical-slider"
            />
          </div>

          <div>
            <label className="text-[11px] font-medium text-slate-300 block mb-1">Previous Treatments</label>
            <input
              type="text"
              value={hpc.previous_treatments}
              onChange={(e) => updateSection('hpc_socrates', 'previous_treatments', e.target.value)}
              placeholder="Prior Rx tried & response"
              className="clinical-input"
            />
          </div>
        </div>
      </div>

      {/* ── LAB REPORT PDF / TXT UPLOADER (ALWAYS OPEN CORE INTAKE) ── */}
      <div className="glass-subcard rounded-xl p-3.5">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-semibold text-slate-200 flex items-center gap-2">
            <FileText className="w-3.5 h-3.5 text-cyan-400" />
            Lab Report PDF / TXT (Optional Biomarker Triage)
          </label>
          <span className="text-[10px] text-cyan-300 font-mono px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/20">
            PyMuPDF
          </span>
        </div>

        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border border-dashed rounded-xl p-3 text-center cursor-pointer transition-all duration-200 ${
            isDragging
              ? 'border-emerald-400 bg-emerald-500/10 ring-2 ring-emerald-400/20'
              : labFile
              ? 'border-emerald-400/45 bg-emerald-500/[0.07]'
              : 'border-white/15 bg-[#060b09]/70 hover:border-cyan-400/45 hover:bg-white/[0.03]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.txt"
            onChange={(e) => {
              if (e.target.files?.[0]) setLabFile(e.target.files[0]);
            }}
            className="hidden"
          />

          {labFile ? (
            <div className="flex items-center justify-between bg-[#060b09]/90 rounded-lg px-3 py-1.5 border border-emerald-400/30">
              <div className="flex items-center gap-2 truncate">
                <FileText className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs text-white truncate font-medium">{labFile.name}</span>
                <span className="text-[10px] text-slate-400 font-mono tabular-nums">
                  ({(labFile.size / 1024).toFixed(1)} KB)
                </span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLabFile(null);
                }}
                className="p-1 rounded-md text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2 text-xs text-slate-300">
              <Upload className="w-4 h-4 text-cyan-400" />
              <span>
                <strong className="text-emerald-300">Upload PDF / TXT</strong>{' '}
                <span className="text-slate-400">(HbA1c, Ketones, SAAG, PMN, CBNAAT, PSA, Beta-hCG)</span>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* =====================================================================
          COLLAPSIBLE ACCORDIONS: STEPS 4 TO 8 (WITH FILLED-COUNT BADGES)
         ===================================================================== */}
      <div className="space-y-2">
        {/* ── STEP 4: PAST MEDICAL HISTORY (PMH) ── */}
        <div className="glass-subcard rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => toggleStep('step4')}
            className="w-full px-3.5 py-2.5 flex items-center justify-between hover:bg-white/[0.04] transition text-left"
          >
            <div className="flex items-center gap-2">
              <ClipboardList className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-xs font-bold text-slate-100 font-mono">Step 04 • Past Medical History (PMH)</span>
            </div>
            <div className="flex items-center gap-2">
              {renderBadge(step4Count)}
              {openSteps.step4 ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
            </div>
          </button>

          {openSteps.step4 && (
            <div className="p-3.5 pt-2.5 border-t border-white/[0.07] space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {PMH_OPTIONS.map((cond) => {
                  const checked = (caseSheet.pmh.conditions || []).includes(cond);
                  return (
                    <label
                      key={cond}
                      className={`text-[11px] px-2.5 py-1 rounded-lg border cursor-pointer flex items-center gap-1.5 transition ${
                        checked
                          ? 'bg-emerald-500/15 border-emerald-400/50 text-white font-semibold'
                          : 'bg-white/[0.02] border-white/[0.08] text-slate-300 hover:border-emerald-400/35'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleArrayItem('pmh', 'conditions', cond)}
                        className="accent-emerald-400 w-3 h-3"
                      />
                      <span>{cond}</span>
                    </label>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] font-medium text-slate-300 block mb-1">Past Surgeries</label>
                  <input
                    type="text"
                    value={caseSheet.pmh.surgeries}
                    onChange={(e) => updateSection('pmh', 'surgeries', e.target.value)}
                    placeholder="e.g. Appendectomy, C-section, None"
                    className="clinical-input"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-slate-300 block mb-1">Infectious History</label>
                  <input
                    type="text"
                    value={caseSheet.pmh.infectious_history}
                    onChange={(e) => updateSection('pmh', 'infectious_history', e.target.value)}
                    placeholder="e.g. TB, COVID-19, Hepatitis, Chikungunya"
                    className="clinical-input"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── STEP 5: DRUG HISTORY & ALLERGIES ── */}
        <div className="glass-subcard rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => toggleStep('step5')}
            className="w-full px-3.5 py-2.5 flex items-center justify-between hover:bg-white/[0.04] transition text-left"
          >
            <div className="flex items-center gap-2">
              <Pill className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-xs font-bold text-slate-100 font-mono">Step 05 • Drug History &amp; Allergies</span>
            </div>
            <div className="flex items-center gap-2">
              {renderBadge(step5Count)}
              {openSteps.step5 ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
            </div>
          </button>

          {openSteps.step5 && (
            <div className="p-3.5 pt-2.5 border-t border-white/[0.07] space-y-2.5">
              <div>
                <label className="text-[11px] font-medium text-slate-300 block mb-1">
                  Current Medications (Mimic, ATT, SGLT2i / Steroid / NSAID Screen)
                </label>
                <input
                  type="text"
                  value={caseSheet.drug_allergy.current_medications}
                  onChange={(e) => updateSection('drug_allergy', 'current_medications', e.target.value)}
                  placeholder="e.g. Empagliflozin, NSAIDs, Topical Steroids, Warfarin"
                  className="clinical-input"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-rose-300 block mb-1">
                  Known Drug / Food / Contrast Allergies
                </label>
                <input
                  type="text"
                  value={caseSheet.drug_allergy.allergies}
                  onChange={(e) => updateSection('drug_allergy', 'allergies', e.target.value)}
                  placeholder="e.g. Penicillin, Sulfa, IV Contrast, NKDA"
                  className="clinical-input"
                />
              </div>
            </div>
          )}
        </div>

        {/* ── STEP 6: FAMILY HISTORY ── */}
        <div className="glass-subcard rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => toggleStep('step6')}
            className="w-full px-3.5 py-2.5 flex items-center justify-between hover:bg-white/[0.04] transition text-left"
          >
            <div className="flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-amber-300" />
              <span className="text-xs font-bold text-slate-100 font-mono">
                Step 06 • Family History <span className="font-sanskrit text-amber-300">(कुलज वृत्त)</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              {renderBadge(step6Count)}
              {openSteps.step6 ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
            </div>
          </button>

          {openSteps.step6 && (
            <div className="p-3.5 pt-2.5 border-t border-white/[0.07] space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {FAMILY_HISTORY_OPTIONS.map((cond) => {
                  const checked = (caseSheet.family_history.conditions || []).includes(cond);
                  return (
                    <label
                      key={cond}
                      className={`text-[11px] px-2.5 py-1 rounded-lg border cursor-pointer flex items-center gap-1.5 transition ${
                        checked
                          ? 'bg-amber-500/15 border-amber-400/50 text-white font-semibold'
                          : 'bg-white/[0.02] border-white/[0.08] text-slate-300 hover:border-amber-400/35'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleArrayItem('family_history', 'conditions', cond)}
                        className="accent-amber-400 w-3 h-3"
                      />
                      <span>{cond}</span>
                    </label>
                  );
                })}
              </div>

              <input
                type="text"
                value={caseSheet.family_history.notes}
                onChange={(e) => updateSection('family_history', 'notes', e.target.value)}
                placeholder="Additional family pedigree notes..."
                className="clinical-input"
              />
            </div>
          )}
        </div>

        {/* ── STEP 7: SOCIAL & PERSONAL HISTORY ── */}
        <div className="glass-subcard rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => toggleStep('step7')}
            className="w-full px-3.5 py-2.5 flex items-center justify-between hover:bg-white/[0.04] transition text-left"
          >
            <div className="flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5 text-teal-300" />
              <span className="text-xs font-bold text-slate-100 font-mono">
                Step 07 • Social &amp; Personal History <span className="font-sanskrit text-amber-300">(विहार / व्यसन)</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              {renderBadge(step7Count)}
              {openSteps.step7 ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
            </div>
          </button>

          {openSteps.step7 && (
            <div className="p-3.5 pt-2.5 border-t border-white/[0.07] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="text-[11px] font-medium text-slate-300 block mb-1">Exposures (Dust/Fumes)</label>
                <input
                  type="text"
                  value={caseSheet.social_personal.exposures}
                  onChange={(e) => updateSection('social_personal', 'exposures', e.target.value)}
                  placeholder="Silica, smoke, allergens"
                  className="clinical-input"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-300 block mb-1">Smoking / Tobacco</label>
                <input
                  type="text"
                  value={caseSheet.social_personal.smoking_tobacco}
                  onChange={(e) => updateSection('social_personal', 'smoking_tobacco', e.target.value)}
                  placeholder="Never / Pack-years / Gutka"
                  className="clinical-input"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-300 block mb-1">Alcohol Intake</label>
                <input
                  type="text"
                  value={caseSheet.social_personal.alcohol}
                  onChange={(e) => updateSection('social_personal', 'alcohol', e.target.value)}
                  placeholder="None / Social / Heavy daily"
                  className="clinical-input"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-300 block mb-1">Dietary Habits (Nidana)</label>
                <input
                  type="text"
                  value={caseSheet.social_personal.diet_habits}
                  onChange={(e) => updateSection('social_personal', 'diet_habits', e.target.value)}
                  placeholder="Curd at night, spicy, irregular"
                  className="clinical-input"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-300 block mb-1">Sleep Pattern (Nidra)</label>
                <input
                  type="text"
                  value={caseSheet.social_personal.sleep_pattern}
                  onChange={(e) => updateSection('social_personal', 'sleep_pattern', e.target.value)}
                  placeholder="Divaswapna / Nocturia / Night shift"
                  className="clinical-input"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-300 block mb-1">ADLs / Physical Activity</label>
                <input
                  type="text"
                  value={caseSheet.social_personal.adls_exercise}
                  onChange={(e) => updateSection('social_personal', 'adls_exercise', e.target.value)}
                  placeholder="Sedentary / Heavy labor"
                  className="clinical-input"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-300 block mb-1">Travel History</label>
                <input
                  type="text"
                  value={caseSheet.social_personal.travel_history}
                  onChange={(e) => updateSection('social_personal', 'travel_history', e.target.value)}
                  placeholder="Recent endemic/forest travel"
                  className="clinical-input"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-300 block mb-1">Sexual / Obstetric Context</label>
                <input
                  type="text"
                  value={caseSheet.social_personal.sexual_history}
                  onChange={(e) => updateSection('social_personal', 'sexual_history', e.target.value)}
                  placeholder="LMP / Postpartum / STI screen"
                  className="clinical-input"
                />
              </div>
            </div>
          )}
        </div>

        {/* ── STEP 8: REVIEW OF SYSTEMS (ROS — 6 COMPACT CHECKBOX GROUPS) ── */}
        <div className="glass-subcard rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => toggleStep('step8')}
            className="w-full px-3.5 py-2.5 flex items-center justify-between hover:bg-white/[0.04] transition text-left"
          >
            <div className="flex items-center gap-2">
              <Stethoscope className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-xs font-bold text-slate-100 font-mono">Step 08 • Review of Systems (ROS — 6 Systems)</span>
            </div>
            <div className="flex items-center gap-2">
              {renderBadge(step8Count)}
              {openSteps.step8 ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
            </div>
          </button>

          {openSteps.step8 && (
            <div className="p-3.5 pt-2.5 border-t border-white/[0.07] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ROS_GROUPS.map((grp) => (
                <div key={grp.key} className="bg-white/[0.02] border border-white/[0.07] rounded-xl p-2.5 space-y-1.5">
                  <div className="text-[10.5px] font-bold font-mono uppercase tracking-wider text-emerald-300 border-b border-white/[0.07] pb-1">
                    {grp.label}
                  </div>
                  <div className="space-y-1">
                    {grp.items.map((opt) => {
                      const checked = (caseSheet.ros[grp.key] || []).includes(opt.label);
                      return (
                        <label
                          key={opt.label}
                          className={`flex items-center gap-1.5 text-[11px] cursor-pointer ${
                            checked
                              ? opt.redFlag
                                ? 'text-rose-300 font-bold'
                                : 'text-white font-semibold'
                              : 'text-slate-300/85 hover:text-white'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleArrayItem('ros', grp.key, opt.label)}
                            className={`w-3 h-3 shrink-0 ${opt.redFlag ? 'accent-rose-400' : 'accent-emerald-400'}`}
                          />
                          <span className="truncate">{opt.label}</span>
                          {opt.redFlag && (
                            <Flame className="w-2.5 h-2.5 text-rose-400 shrink-0" title="Red-Flag Triage Marker" />
                          )}
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="button"
        disabled={isLoading || !hasAnyClinicalSignal}
        onClick={onAnalyze}
        className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2.5 font-display ${
          isLoading || !hasAnyClinicalSignal
            ? 'bg-white/[0.04] text-slate-600 cursor-not-allowed border border-white/[0.07]'
            : 'bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 text-slate-950 shadow-[0_10px_32px_rgba(16,185,129,0.32)] hover:shadow-[0_14px_40px_rgba(16,185,129,0.48)] hover:brightness-105 active:scale-[0.99] cursor-pointer'
        }`}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin h-4 w-4 text-slate-950" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Running 8-Step Samhita Diagnosis &amp; Triage...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4 text-slate-950" />
            <span>
              Analyze 8-Step Case &amp; Triage Red Flags{' '}
              <span className="font-sanskrit font-bold">(निदान एवं परीक्षण)</span>
            </span>
          </>
        )}
      </button>
    </div>
  );
};
