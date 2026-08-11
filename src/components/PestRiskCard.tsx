import React from 'react';
import { useApp } from '../context/AppContext';
import { Bug, AlertOctagon, Eye } from 'lucide-react';

export const PestRiskCard: React.FC = () => {
  const { pestRisk, language, t } = useApp();

  const getRiskBadge = () => {
    switch (pestRisk.level) {
      case 'High':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-red-100 text-red-800 border border-red-300">
            HIGH RISK / అధిక ప్రమాదం
          </span>
        );
      case 'Medium':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-800 border border-amber-300">
            MEDIUM RISK / మధ్యస్థం
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">
            LOW RISK / తక్కువ ప్రమాదం
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-800 flex items-center justify-center">
            <Bug className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">{t.pestRiskTitle}</h3>
            <span className="text-xs text-slate-500 font-medium">{t.pestRiskSub}</span>
          </div>
        </div>

        <div>{getRiskBadge()}</div>
      </div>

      {/* Likely pests */}
      <div>
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
          {t.vulnerablePests}:
        </span>
        <div className="flex flex-wrap gap-2">
          {pestRisk.pests.map((pest, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-slate-100 text-slate-800 text-xs font-semibold rounded-lg border border-slate-200"
            >
              🐛 {pest}
            </span>
          ))}
        </div>
      </div>

      {/* Why risk is present */}
      <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 space-y-1">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
          <AlertOctagon className="w-4 h-4 text-amber-600" />
          <span>{t.whyPestRisk}:</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
          {language === 'te' ? pestRisk.whyTe : pestRisk.why}
        </p>
      </div>

      {/* What to monitor */}
      <div className="bg-blue-50/70 border border-blue-200 p-3.5 rounded-xl space-y-1">
        <div className="flex items-center gap-2 text-xs font-bold text-blue-900">
          <Eye className="w-4 h-4 text-blue-600" />
          <span>{t.whatToMonitor}:</span>
        </div>
        <p className="text-xs sm:text-sm text-blue-950 font-medium">
          {language === 'te' ? pestRisk.whatToMonitorTe : pestRisk.whatToMonitor}
        </p>
      </div>
    </div>
  );
};
