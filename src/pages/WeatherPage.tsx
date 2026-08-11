import React from 'react';
import { useApp } from '../context/AppContext';
import { WeatherCard } from '../components/WeatherCard';
import { ForecastCard } from '../components/ForecastCard';
import { BestTimeCard } from '../components/BestTimeCard';
import { CloudSun } from 'lucide-react';

export const WeatherPage: React.FC = () => {
  const { t } = useApp();

  return (
    <div className="space-y-8 py-6">
      {/* Page Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2.5">
          <CloudSun className="w-7 h-7 text-sky-600" />
          <span>{t.weatherTitle}</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          Micro-climate environmental tracking tailored to your agricultural field.
        </p>
      </div>

      <WeatherCard />

      <ForecastCard />

      <BestTimeCard />
    </div>
  );
};
