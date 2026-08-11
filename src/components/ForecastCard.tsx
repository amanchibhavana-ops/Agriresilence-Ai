import React from 'react';
import { useApp } from '../context/AppContext';
import { CloudSun, Sun, CloudRain, CloudDrizzle, CloudLightning, Calendar, Droplets } from 'lucide-react';

export const ForecastCard: React.FC = () => {
  const { forecast, language, t } = useApp();

  const getWeatherIcon = (iconType: string) => {
    switch (iconType) {
      case 'sun':
        return <Sun className="w-7 h-7 text-amber-500" />;
      case 'cloud-rain':
        return <CloudRain className="w-7 h-7 text-blue-500" />;
      case 'cloud-drizzle':
        return <CloudDrizzle className="w-7 h-7 text-teal-500" />;
      case 'cloud-lightning':
        return <CloudLightning className="w-7 h-7 text-indigo-600" />;
      default:
        return <CloudSun className="w-7 h-7 text-sky-500" />;
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200">
      <div className="flex items-center gap-2 mb-5 pb-3 border-b border-slate-100">
        <Calendar className="w-5 h-5 text-agri-600" />
        <h3 className="text-lg font-bold text-slate-800">{t.forecast7Days}</h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {forecast.map((item, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-xl border transition-all text-center flex flex-col justify-between ${
              idx === 0
                ? 'bg-gradient-to-b from-agri-50 to-emerald-100/40 border-agri-300 ring-2 ring-agri-500/20'
                : 'bg-slate-50/70 hover:bg-white border-slate-200 hover:shadow-md'
            }`}
          >
            <div>
              <span className="text-xs font-bold text-slate-700 block">
                {language === 'te' ? item.dayTe : item.day}
              </span>
              <span className="text-[11px] text-slate-400 block mb-2">{item.date}</span>
            </div>

            <div className="my-2 flex justify-center">{getWeatherIcon(item.icon)}</div>

            <div className="space-y-1">
              <span className="text-xs font-medium text-slate-600 line-clamp-1 h-8 flex items-center justify-center">
                {language === 'te' ? item.conditionTe : item.condition}
              </span>

              <div className="flex items-center justify-center gap-1.5 text-xs font-bold pt-1">
                <span className="text-slate-900">{item.tempMax}°</span>
                <span className="text-slate-400 font-normal">/</span>
                <span className="text-slate-500 font-normal">{item.tempMin}°</span>
              </div>

              <div className="flex items-center justify-center gap-1 text-[11px] text-blue-600 pt-1 font-semibold">
                <Droplets className="w-3 h-3" />
                <span>{item.rainProbability}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
