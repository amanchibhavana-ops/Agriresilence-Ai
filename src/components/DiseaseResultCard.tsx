import React from 'react';
import { DiseaseResult } from '../types';
import { useApp } from '../context/AppContext';
import { Stethoscope, AlertTriangle, CheckCircle, XCircle, Info, ShieldAlert } from 'lucide-react';

interface Props {
  result: DiseaseResult;
}

export const DiseaseResultCard: React.FC<Props> = ({ result }) => {
  const { language, t } = useApp();

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-red-100 text-red-800 border border-red-300">CRITICAL / అత్యవసరం</span>;
      case 'High':
        return <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-orange-100 text-orange-800 border border-orange-300">HIGH / అధికం</span>;
      case 'Medium':
        return <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-800 border border-amber-300">MEDIUM / మధ్యస్థం</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">LOW / స్వల్పం</span>;
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-agri-100 text-agri-800 flex items-center justify-center">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold text-agri-700 uppercase tracking-wider block">
              {t.possibleDisease}
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              {language === 'te' ? result.diseaseNameTe : result.diseaseName}
            </h3>
          </div>
        </div>

        <div>{getSeverityBadge(result.severity)}</div>
      </div>

      {/* Main Grid: Image + Diagnostic Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Crop Photo Preview */}
        {result.imageUrl && (
          <div className="md:col-span-1 rounded-xl overflow-hidden border border-slate-200 shadow-inner bg-slate-900 flex items-center justify-center max-h-56">
            <img
              src={result.imageUrl}
              alt={result.diseaseName}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Diagnostic Details */}
        <div className={`space-y-4 ${result.imageUrl ? 'md:col-span-2' : 'md:col-span-3'}`}>
          {/* Confidence bar */}
          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
            <div className="flex justify-between items-center text-xs font-semibold text-slate-700 mb-1.5">
              <span>{t.confidenceScore}:</span>
              <span className="text-agri-700 font-extrabold text-sm">{result.confidence}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-agri-600 h-2.5 rounded-full transition-all duration-1000"
                style={{ width: `${result.confidence}%` }}
              />
            </div>
          </div>

          {/* Observed Symptoms */}
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
              {t.symptomsObserved}:
            </span>
            <p className="text-sm text-slate-800 leading-relaxed font-medium bg-slate-50 p-3 rounded-lg border border-slate-100">
              {language === 'te' ? result.symptomsTe : result.symptoms}
            </p>
          </div>

          {/* Environmental Cause */}
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
              {t.possibleCause}:
            </span>
            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
              {language === 'te' ? result.possibleCauseTe : result.possibleCause}
            </p>
          </div>
        </div>
      </div>

      {/* Actionable Advice Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        {/* Recommended Action */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>{t.recommendedActions}</span>
          </div>
          <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed font-medium">
            {language === 'te' ? result.recommendedActionTe : result.recommendedAction}
          </p>
        </div>

        {/* What to Avoid */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
            <XCircle className="w-4 h-4 text-amber-600" />
            <span>{t.whatToAvoid}</span>
          </div>
          <p className="text-xs sm:text-sm text-amber-950 leading-relaxed font-medium">
            {language === 'te' ? result.whatToAvoidTe : result.whatToAvoid}
          </p>
        </div>
      </div>

      {/* AI Disclaimer Box */}
      <div className="bg-slate-100 border border-slate-300 rounded-xl p-3.5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
        <p className="text-xs text-slate-600 leading-relaxed">
          {language === 'te' ? result.disclaimerTe : result.disclaimer}
        </p>
      </div>
    </div>
  );
};
