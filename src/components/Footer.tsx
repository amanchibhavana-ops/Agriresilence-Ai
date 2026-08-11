import React from 'react';
import { useApp } from '../context/AppContext';
import { Sprout, ShieldCheck, HeartHandshake } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t, setCurrentPage } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 py-10 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-agri-600 flex items-center justify-center text-white">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">AgriResilience AI</span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              {t.appSubtitle}
            </p>
            <div className="flex items-center gap-4 text-xs text-slate-400 pt-2">
              <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-agri-400" /> Offline Demo Ready</span>
              <span className="flex items-center gap-1"><HeartHandshake className="w-4 h-4 text-agri-400" /> Built for Indian Agriculture</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Features</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => setCurrentPage('analysis')} className="hover:text-agri-400 transition-colors">
                  {t.navAnalysis}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('weather')} className="hover:text-agri-400 transition-colors">
                  {t.navWeather}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('alerts')} className="hover:text-agri-400 transition-colors">
                  {t.navAlerts}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('expert')} className="hover:text-agri-400 transition-colors">
                  {t.navExpert}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact / Emergency Support */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Kisan Helpline</h4>
            <p className="text-xs text-slate-400 mb-2">Toll-Free Agricultural Support:</p>
            <p className="text-base font-bold text-agri-400">1800-180-1551</p>
            <p className="text-xs text-slate-500 mt-3">Government Farmer Call Centre</p>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          <p>{t.footerText}</p>
        </div>
      </div>
    </footer>
  );
};
