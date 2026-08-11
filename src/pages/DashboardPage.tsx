import React from 'react';
import { useApp } from '../context/AppContext';
import { WeatherCard } from '../components/WeatherCard';
import { BestTimeCard } from '../components/BestTimeCard';
import { PestRiskCard } from '../components/PestRiskCard';
import { AlertCard } from '../components/AlertCard';
import { Stethoscope, CloudSun, FileText, HelpCircle, LayoutDashboard, ShieldCheck } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { setCurrentPage, alerts, diseaseResult, selectedCrop, t } = useApp();

  return (
    <div className="space-y-8 py-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2.5">
            <LayoutDashboard className="w-7 h-7 text-agri-600" />
            <span>{t.dashboardTitle}</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
            Real-time field condition dashboard for <span className="font-bold text-agri-800">🌾 {selectedCrop}</span>
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setCurrentPage('analysis')}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-agri-600 hover:bg-agri-700 text-white font-extrabold text-xs shadow-sm transition-colors"
          >
            <Stethoscope className="w-4 h-4" />
            <span>{t.btnAnalyzeCrop}</span>
          </button>

          <button
            onClick={() => setCurrentPage('weather')}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-300 transition-colors"
          >
            <CloudSun className="w-4 h-4 text-sky-600" />
            <span>{t.btnCheckWeather}</span>
          </button>

          <button
            onClick={() => setCurrentPage('expert')}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-300 transition-colors"
          >
            <HelpCircle className="w-4 h-4 text-purple-600" />
            <span>{t.btnAskExpert}</span>
          </button>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 columns: Weather & Best Time to Act & Crop Status */}
        <div className="lg:col-span-2 space-y-8">
          <WeatherCard />

          <BestTimeCard />

          {/* Crop Health Overview card */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-agri-600" />
                <h3 className="text-lg font-bold text-slate-900">{t.cropHealthStatus}</h3>
              </div>
              <button
                onClick={() => setCurrentPage('analysis')}
                className="text-xs text-agri-700 hover:text-agri-900 font-bold flex items-center gap-1"
              >
                <span>{t.btnAnalyzeCrop} →</span>
              </button>
            </div>

            {diseaseResult ? (
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl space-y-2">
                <div className="flex justify-between items-center text-xs text-emerald-900 font-bold">
                  <span>Last AI Diagnostic Result:</span>
                  <span className="bg-emerald-200 text-emerald-900 px-2.5 py-0.5 rounded-full">
                    {diseaseResult.confidence}% Confidence
                  </span>
                </div>
                <p className="text-base font-extrabold text-emerald-950">{diseaseResult.diseaseName}</p>
                <p className="text-xs text-emerald-800 leading-relaxed">{diseaseResult.recommendedAction}</p>
              </div>
            ) : (
              <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl text-center space-y-2">
                <p className="text-sm font-semibold text-slate-700">No recent crop diagnostic run yet.</p>
                <p className="text-xs text-slate-500">Upload a leaf photo to diagnose diseases and receive tailored recommendations.</p>
                <button
                  onClick={() => setCurrentPage('analysis')}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-agri-600 text-white font-extrabold text-xs shadow-sm hover:bg-agri-700"
                >
                  <Stethoscope className="w-4 h-4" />
                  <span>{t.btnAnalyzeCrop}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right 1 column: Pest Risk & Active Field Alerts */}
        <div className="space-y-8">
          <PestRiskCard />

          {/* Active Field Alerts */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">{t.activeAlerts}</h3>
              <button
                onClick={() => setCurrentPage('alerts')}
                className="text-xs text-agri-700 hover:text-agri-900 font-bold"
              >
                View All ({alerts.length}) →
              </button>
            </div>

            <div className="space-y-3">
              {alerts.slice(0, 2).map((alert) => (
                <AlertCard key={alert.id} alert={alert} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
