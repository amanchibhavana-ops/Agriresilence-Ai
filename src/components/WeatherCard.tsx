import React from 'react';
import { useApp } from '../context/AppContext';
import { locationService } from '../services/locationService';
import { MapPin, Navigation, Thermometer, Droplets, CloudRain, Wind, CloudSun, AlertCircle, RefreshCw } from 'lucide-react';

export const WeatherCard: React.FC = () => {
  const { 
    weather, 
    location, 
    setLocation, 
    locationNotice, 
    fetchUserLocation, 
    isWeatherLoading, 
    language, 
    t 
  } = useApp();

  const availableLocations = locationService.getAvailableLocations();

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
      {/* Location Selector Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
        <div className="flex items-center gap-2 text-slate-800 font-semibold">
          <MapPin className="w-5 h-5 text-agri-600 shrink-0" />
          <span className="text-base sm:text-lg">{t.currentLocation}:</span>
          <span className="text-agri-800 font-bold">{location}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <select
            value={availableLocations.includes(location) ? location : ''}
            onChange={(e) => e.target.value && setLocation(e.target.value)}
            className="text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-agri-500 font-medium text-slate-700"
          >
            <option value="">-- {t.locationSelectPrompt} --</option>
            {availableLocations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>

          <button
            onClick={() => fetchUserLocation()}
            disabled={isWeatherLoading}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-agri-600 hover:bg-agri-700 text-white transition-colors shadow-sm disabled:opacity-50"
            title={t.btnUseLocation}
          >
            {isWeatherLoading ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Navigation className="w-3.5 h-3.5" />
            )}
            <span>{t.btnUseLocation}</span>
          </button>
        </div>
      </div>

      {/* Location Permission Notice if any */}
      {locationNotice && (
        <div className="mb-4 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
          <span>{locationNotice}</span>
        </div>
      )}

      {/* Current Weather Display Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        {/* Main Temperature & Condition */}
        <div className="flex items-center gap-4 bg-gradient-to-br from-agri-50 to-emerald-100/60 p-4 rounded-xl border border-agri-200">
          <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-agri-600 shadow-sm border border-agri-100">
            <CloudSun className="w-9 h-9" />
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-slate-900">{weather.temperature}</span>
              <span className="text-xl font-bold text-slate-600">°C</span>
            </div>
            <span className="text-sm font-semibold text-agri-800 block">
              {language === 'te' ? weather.conditionTe : weather.condition}
            </span>
          </div>
        </div>

        {/* Environmental Parameters Grid */}
        <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {/* Humidity */}
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex flex-col items-center text-center">
            <Droplets className="w-5 h-5 text-blue-500 mb-1" />
            <span className="text-xs text-slate-500 font-medium">{t.humidity}</span>
            <span className="text-base font-bold text-slate-800">{weather.humidity}%</span>
          </div>

          {/* Rain Probability */}
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex flex-col items-center text-center">
            <CloudRain className="w-5 h-5 text-cyan-600 mb-1" />
            <span className="text-xs text-slate-500 font-medium">{t.rainProbability}</span>
            <span className="text-base font-bold text-slate-800">{weather.rainProbability}%</span>
          </div>

          {/* Wind Speed */}
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex flex-col items-center text-center">
            <Wind className="w-5 h-5 text-teal-600 mb-1" />
            <span className="text-xs text-slate-500 font-medium">{t.windSpeed}</span>
            <span className="text-base font-bold text-slate-800">{weather.windSpeed} km/h</span>
          </div>

          {/* Rainfall */}
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex flex-col items-center text-center">
            <Thermometer className="w-5 h-5 text-amber-500 mb-1" />
            <span className="text-xs text-slate-500 font-medium">{t.rainfall}</span>
            <span className="text-base font-bold text-slate-800">{weather.rainfall} mm</span>
          </div>
        </div>
      </div>
    </div>
  );
};
