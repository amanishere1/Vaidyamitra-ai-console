import React from 'react';
import { FileCheck, AlertCircle, CheckCircle2 } from 'lucide-react';

export const LabMarkersView = ({ labReport }) => {
  if (!labReport || !labReport.markers || labReport.markers.length === 0) {
    return null;
  }

  const { markers } = labReport;
  const abnormalCount = markers.filter(m => m.is_abnormal).length;

  return (
    <div className="bg-[#111f17] border border-[#1c382b] rounded-xl p-4 shadow-xl">
      <div className="flex items-center justify-between mb-3 border-b border-[#1c382b] pb-2.5">
        <div className="flex items-center gap-2">
          <FileCheck className="w-4 h-4 text-[#4ade80]" />
          <h3 className="text-xs font-semibold text-white uppercase tracking-wider">
            PyMuPDF Extracted Clinical Lab Biomarkers
          </h3>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-emerald-400/80 font-mono">
            {markers.length} detected
          </span>
          {abnormalCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-red-950 text-red-300 border border-red-800 text-[10px] font-bold">
              {abnormalCount} Abnormal
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {markers.map((marker, idx) => (
          <div
            key={idx}
            className={`px-3 py-2 rounded-lg border text-xs transition-all flex flex-col gap-0.5 ${
              marker.is_abnormal
                ? 'bg-red-950/40 border-red-800/80 text-red-200'
                : 'bg-[#0a0f0d] border-[#1c382b] text-emerald-200'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-semibold text-white truncate">
                {marker.name}
              </span>
              <span
                className={`text-[10px] font-bold px-1.5 py-0.2 rounded font-mono ${
                  marker.is_abnormal
                    ? 'bg-red-900 text-red-200'
                    : 'bg-emerald-950 text-emerald-400'
                }`}
              >
                {marker.value} {marker.unit}
              </span>
            </div>
            <div className="text-[10px] opacity-80 truncate mt-0.5">
              {marker.interpretation}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
