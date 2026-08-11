import React from 'react';
import { useApp } from '../context/AppContext';
import { Clock, CheckCircle2, AlertTriangle, XCircle, Sparkles } from 'lucide-react';

export const BestTimeCard: React.FC = () => {
  const { advisory, language, t } = useApp();
  const windowInfo = advisory.sprayWindow;

  const getStatusBadge = () => {
    switch (windowInfo.status) {
      case 'SAFE':
        return (
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 font-extrabold text-xs sm:text-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{t.statusSafe}</span>
          </div>
        );
      case 'CAUTION':
        return (
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-800 font-extrabold text-xs sm:text-sm">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <span>{t.statusCaution}</span>
          </div>
        );
      default:
        return (
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 border border-red-300 text-red-800 font-extrabold text-xs sm:text-sm">
            <XCircle className="w-4 h-4 text-red-600" />
            <span>{t.statusAvoid}</span>
          </div>
        );
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-agri-600 text-white flex items-center justify-center shadow-sm">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">{t.bestTimeTitle}</h3>
            <span className="text-xs text-slate-500 font-medium">Optimal Window for Pesticide / Foliar Spray</span>
          </div>
        </div>

        <div>{getStatusBadge()}</div>
      </div>

      {/* Recommended vs Avoid Windows */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Recommended Time Window */}
        <div className="bg-gradient-to-br from-emerald-50 to-agri-100/50 border border-emerald-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>{t.recommendedWindow}:</span>
          </div>
          <p className="text-base font-extrabold text-emerald-900">
            {language === 'te' ? windowInfo.recommendedTimeTe : windowInfo.recommendedTime}
          </p>
          <div className="text-xs text-emerald-800 pt-1 border-t border-emerald-200/60">
            <span className="font-semibold">{t.windowReason}:</span>{' '}
            {language === 'te' ? windowInfo.reasonTe : windowInfo.reason}
          </div>
        </div>

        {/* Avoid Time Window */}
        <div className="bg-gradient-to-br from-red-50 to-rose-100/40 border border-red-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-red-900 font-bold text-sm">
            <XCircle className="w-4 h-4 text-red-600" />
            <span>{t.avoidWindow}:</span>
          </div>
          <p className="text-base font-extrabold text-red-900">
            {language === 'te' ? windowInfo.avoidTimeTe : windowInfo.avoidTime}
          </p>
          <div className="text-xs text-red-800 pt-1 border-t border-red-200/60">
            <span className="font-semibold">{t.avoidReason}:</span>{' '}
            {language === 'te' ? windowInfo.avoidReasonTe : windowInfo.avoidReason}
          </div>
        </div>
      </div>
    </div>
  );
};
