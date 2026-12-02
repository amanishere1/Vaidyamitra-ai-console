import React from 'react';
import { FileCheck, AlertCircle, CheckCircle2 } from 'lucide-react';

export const LabMarkersView = ({ labReport }) => {
  if (!labReport || !labReport.markers || labReport.markers.length === 0) {
    return null;
  }

  const { markers } = labReport;
  const abnormalCount = markers.filter((m) => m.is_abnormal).length;

  return (
    <div className="glass-subcard rounded-xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 border-b border-white/[0.07] pb-2.5">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-400/25">
            <FileCheck className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <h3 className="text-xs font-bold text-white uppercase tracking-wider font-display">
            PyMuPDF Extracted Clinical Lab Biomarkers
          </h3>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400 font-mono text-[11px]">
            {markers.length} detected
          </span>
          {abnormalCount > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-400/35 text-[10px] font-bold font-mono flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {abnormalCount} Abnormal
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {markers.map((marker, idx) => (
          <div
            key={idx}
            className={`px-3 py-2.5 rounded-xl border text-xs transition-all flex flex-col gap-1 ${
              marker.is_abnormal
                ? 'bg-rose-950/35 border-rose-500/40 text-rose-100'
                : 'bg-white/[0.02] border-white/[0.07] text-slate-200'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-white truncate flex items-center gap-1.5">
                {marker.is_abnormal ? (
                  <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                )}
                <span className="truncate">{marker.name}</span>
              </span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-md font-mono tabular-nums shrink-0 ${
                  marker.is_abnormal
                    ? 'bg-rose-500/25 text-rose-200 border border-rose-400/30'
                    : 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/25'
                }`}
              >
                {marker.value} {marker.unit}
              </span>
            </div>
            <div className="text-[11px] text-slate-400 leading-snug line-clamp-2">
              {marker.interpretation}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
