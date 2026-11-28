import React from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  Baby, 
  Ban, 
  Flame, 
  Info,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

export const SafetyBanner = ({ safetyReport }) => {
  if (!safetyReport) return null;

  const {
    is_safe,
    has_critical_block,
    has_emergency_alert,
    alerts = [],
    pediatric_factor,
    pediatric_formula,
  } = safetyReport;

  const criticalBlocks = alerts.filter(a => a.severity === 'CRITICAL_BLOCK');
  const emergencyAlerts = alerts.filter(a => a.severity === 'EMERGENCY_RED');
  const warnings = alerts.filter(a => a.severity === 'WARNING');
  const cautions = alerts.filter(a => a.severity === 'CAUTION');

  return (
    <div className="space-y-3">
      {/* ── 1. ASADHYA / EMERGENCY RED BANNER ── */}
      {has_emergency_alert && emergencyAlerts.length > 0 && (
        <div className="bg-gradient-to-r from-red-950/90 via-red-900/80 to-red-950/90 border-2 border-[#f87171] rounded-xl p-4 shadow-2xl pulse-red">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-red-900/60 border border-red-700/80 text-red-300 shrink-0 mt-0.5">
              <Flame className="w-5 h-5 text-[#f87171] animate-bounce" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 bg-red-600 text-white rounded font-mono">
                  Level 5 Emergency
                </span>
                <h3 className="text-sm font-bold text-white tracking-wide">
                  Classical Asadhya / Life-Threatening Prognosis Alert
                </h3>
              </div>
              <p className="text-xs text-red-200 mt-1 leading-relaxed">
                One or more top matching Samhita conditions carry a classical <strong>Asadhya (Incurable / High-Risk)</strong> prognosis requiring urgent specialist stabilization.
              </p>

              <div className="mt-3 space-y-2">
                {emergencyAlerts.map((ea, idx) => (
                  <div key={idx} className="bg-black/50 border border-red-800/80 rounded-lg p-2.5 text-xs">
                    <div className="font-semibold text-red-300">{ea.title}</div>
                    <div className="text-red-200/90 mt-1">{ea.description}</div>
                    <div className="mt-1.5 flex items-center gap-2 text-[11px] font-medium text-amber-300 bg-red-950/80 px-2 py-1 rounded border border-red-900">
                      <span>⚡ Mandatory Clinical Action:</span>
                      <span>{ea.action_required}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── 2. PREGNANCY / CRITICAL CONTRAINDICATION BLOCK ── */}
      {has_critical_block && criticalBlocks.length > 0 && (
        <div className="bg-gradient-to-r from-red-950/80 via-red-900/60 to-red-950/80 border border-red-500 rounded-xl p-4 shadow-xl">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-red-900/50 border border-red-700/60 text-red-300 shrink-0 mt-0.5">
              <Ban className="w-5 h-5 text-red-400" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 bg-red-500 text-black rounded font-mono">
                  Strict Clinical Block
                </span>
                <h3 className="text-sm font-bold text-white">
                  Pregnancy & Formulation Safety Guardrail Triggered
                </h3>
              </div>
              <p className="text-xs text-red-200 mt-1">
                The following formulations are strictly contraindicated in the patient's current physiological state:
              </p>

              <div className="mt-3 space-y-2">
                {criticalBlocks.map((cb, idx) => (
                  <div key={idx} className="bg-black/60 border border-red-800/60 rounded-lg p-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-red-300">
                        ⛔ {cb.title}
                      </span>
                      <span className="text-[10px] text-red-400 font-mono">
                        {cb.classical_source}
                      </span>
                    </div>
                    <p className="text-red-200/80 mt-1">{cb.description}</p>
                    <div className="mt-1 text-[11px] text-red-400 font-medium">
                      Action: {cb.action_required}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── 3. PEDIATRIC & RITUCHARYA AMBER WARNINGS ── */}
      {warnings.length > 0 && (
        <div className="bg-[#241a0b]/80 border border-[#fbbf24]/80 rounded-xl p-3.5 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="p-1.5 rounded-lg bg-amber-950/80 border border-amber-700/60 text-[#fbbf24] shrink-0 mt-0.5">
              <AlertTriangle className="w-4 h-4 text-[#fbbf24]" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 bg-[#fbbf24] text-black rounded font-mono">
                  Clinical Precautions ({warnings.length})
                </span>
                <span className="text-xs font-semibold text-amber-200">
                  Dosage Reductions & Seasonal Guidance
                </span>
              </div>

              <div className="mt-2.5 space-y-2">
                {warnings.map((w, idx) => (
                  <div key={idx} className="bg-[#0a0f0d]/80 border border-amber-900/60 rounded-lg p-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#fbbf24] flex items-center gap-1.5">
                        {w.layer.includes('Pediatric') ? <Baby className="w-3.5 h-3.5" /> : <Info className="w-3.5 h-3.5" />}
                        {w.title}
                      </span>
                      <span className="text-[10px] text-amber-400/70 font-mono">
                        {w.classical_source}
                      </span>
                    </div>
                    <p className="text-amber-100/90 mt-1">{w.description}</p>
                    {w.action_required && (
                      <div className="mt-1 text-[11px] text-amber-300 font-medium">
                        ➜ {w.action_required}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── 4. ALL SAFE GREEN BANNER ── */}
      {is_safe && (
        <div className="bg-[#11241a]/80 border border-[#4ade80]/60 rounded-xl p-3 shadow-md flex items-center gap-3">
          <div className="p-1.5 rounded-lg bg-emerald-950 border border-emerald-700 text-[#4ade80] shrink-0">
            <CheckCircle2 className="w-4 h-4 text-[#4ade80]" />
          </div>
          <div className="flex-1">
            <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
              <span>Deterministic 6-Layer Safety Check: Safe to Prescribe</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-900/80 text-emerald-300 font-mono">
                PASS
              </span>
            </h4>
            <p className="text-[11px] text-emerald-300/80 mt-0.5">
              No pregnancy blocks, Asadhya emergencies, or severe viruddha contraindications detected across retrieved formulations.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
