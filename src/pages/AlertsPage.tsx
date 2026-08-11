import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AlertCard } from '../components/AlertCard';
import { Bell, Filter } from 'lucide-react';

export const AlertsPage: React.FC = () => {
  const { alerts, t } = useApp();
  const [filterCategory, setFilterCategory] = useState<'All' | 'Weather' | 'Disease' | 'Pest'>('All');

  const filteredAlerts = filterCategory === 'All' 
    ? alerts 
    : alerts.filter((a) => a.category === filterCategory);

  return (
    <div className="space-y-8 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2.5">
            <Bell className="w-7 h-7 text-amber-600" />
            <span>{t.alertsTitle}</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">{t.alertsSub}</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 w-full sm:w-auto overflow-x-auto">
          <button
            onClick={() => setFilterCategory('All')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
              filterCategory === 'All' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterAll}
          </button>
          <button
            onClick={() => setFilterCategory('Weather')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
              filterCategory === 'Weather' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterWeather}
          </button>
          <button
            onClick={() => setFilterCategory('Disease')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
              filterCategory === 'Disease' ? 'bg-white text-amber-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterDisease}
          </button>
          <button
            onClick={() => setFilterCategory('Pest')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
              filterCategory === 'Pest' ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.filterPest}
          </button>
        </div>
      </div>

      {/* Alert Items List */}
      <div className="space-y-4">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((alert) => (
            <AlertCard key={alert.id} alert={alert} />
          ))
        ) : (
          <div className="bg-white rounded-2xl p-8 text-center text-slate-500 border border-slate-200">
            No active alerts found in this category.
          </div>
        )}
      </div>
    </div>
  );
};
