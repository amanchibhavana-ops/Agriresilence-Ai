import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { ImageUploader } from '../components/ImageUploader';
import { DiseaseResultCard } from '../components/DiseaseResultCard';
import { AdvisoryCard } from '../components/AdvisoryCard';
import { BestTimeCard } from '../components/BestTimeCard';
import { PestRiskCard } from '../components/PestRiskCard';
import { Stethoscope, ArrowDown } from 'lucide-react';

export const CropAnalysisPage: React.FC = () => {
  const { diseaseResult, t } = useApp();
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleAnalysisComplete = () => {
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="space-y-8 py-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2.5">
          <Stethoscope className="w-7 h-7 text-agri-600" />
          <span>{t.cropAnalysisTitle}</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">{t.cropAnalysisSub}</p>
      </div>

      {/* Upload Component */}
      <ImageUploader onAnalyzeSuccess={handleAnalysisComplete} />

      {/* Diagnostic & Advisory Results Section */}
      {diseaseResult && (
        <div ref={resultsRef} className="space-y-8 pt-4 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex items-center gap-2 text-agri-800 font-extrabold text-sm sm:text-base border-b border-agri-200 pb-2">
            <span>Diagnostic & Climate Advisory Output</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </div>

          <DiseaseResultCard result={diseaseResult} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <AdvisoryCard />
            </div>
            <div className="space-y-8">
              <BestTimeCard />
              <PestRiskCard />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
