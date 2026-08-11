import React from 'react';
import { AlertItem } from '../types';
import { useApp } from '../context/AppContext';
import { Bell, AlertTriangle, ShieldAlert, Info, CheckCircle } from 'lucide-react';

interface Props {
  alert: AlertItem;
}

export const AlertCard: React.FC<Props> = ({ alert }) => {
  const { language, t } = useApp();

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return {
          cardBg: 'bg-red-50/70 border-red-300',
          badgeBg: 'bg-red-600 text-white',
          icon: <ShieldAlert className="w-5 h-5 text-red-600" />,
        };
      case 'HIGH':
        return {
          cardBg: 'bg-orange-50/70 border-orange-300',
          badgeBg: 'bg-orange-600 text-white',
          icon: <AlertTriangle className="w-5 h-5 text-orange-600" />,
        };
      case 'MEDIUM':
        return {
          cardBg: 'bg-amber-50/70 border-amber-300',
          badgeBg: 'bg-amber-600 text-white',
          icon: <Bell className="w-5 h-5 text-amber-600" />,
        };
      default:
        return {
          cardBg: 'bg-emerald-50/70 border-emerald-300',
          badgeBg: 'bg-emerald-600 text-white',
          icon: <Info className="w-5 h-5 text-emerald-600" />,
        };
    }
  };

  const style = getSeverityStyle(alert.severity);

  return (
    <div className={`rounded-2xl p-5 border shadow-sm ${style.cardBg} space-y-3`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white rounded-xl shadow-xs">{style.icon}</div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                {alert.category} Alert
              </span>
              <span className="text-[11px] text-slate-400">• {alert.date}</span>
            </div>
            <h4 className="text-base font-bold text-slate-900 leading-snug">
              {language === 'te' ? alert.titleTe : alert.title}
            </h4>
          </div>
        </div>

        <span className={`px-3 py-1 rounded-full text-[11px] font-extrabold ${style.badgeBg} shadow-xs`}>
          {alert.severity}
        </span>
      </div>

      <div className="bg-white/80 p-3 rounded-xl border border-slate-200/80 text-xs sm:text-sm text-slate-700 leading-relaxed">
        <span className="font-semibold text-slate-900">Reason: </span>
        {language === 'te' ? alert.reasonTe : alert.reason}
      </div>

      <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-agri-950 leading-relaxed flex items-start gap-2">
        <CheckCircle className="w-4 h-4 text-agri-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-agri-800">{t.recommendedActions}: </span>
          <span>{language === 'te' ? alert.recommendedActionTe : alert.recommendedAction}</span>
        </div>
      </div>
    </div>
  );
};
