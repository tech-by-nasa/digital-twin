import React from 'react';

export const TelemetryCard = ({ label, value, unit, icon: Icon, colorClass }) => {
  return (
    <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 hover:border-slate-500 transition-all shadow-lg group">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-black text-slate-500 uppercase tracking-widest">{label}</span>
        <div className={`p-2 rounded-lg bg-slate-900 ${colorClass}`}>
          <Icon size={18} />
        </div>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-mono font-bold text-white group-hover:text-cyan-400 transition-colors">
          {value}
        </span>
        <span className="text-sm font-bold text-slate-600">{unit}</span>
      </div>
    </div>
  );
};