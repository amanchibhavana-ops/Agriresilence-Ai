import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  FileText, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  CloudRain, 
  Eye, 
  Clock, 
  UserCheck 
} from 'lucide-react';

export const AdvisoryCard: React.FC = () => {
  const { advisory, language, t } = useApp();

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
        <div className="w-10 h-10 rounded-xl bg-agri-600 text-white flex items-center justify-center shadow-sm">
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">{t.advisoryTitle}</h3>
          <span className="text-xs text-slate-500 font-medium">Clear Actionable Agricultural Guidance</span>
        </div>
      </div>

      {/* 8 Core Agricultural Questions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 1 & 2: What May Be Wrong & Severity */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <span>1. {t.whatMayBeWrong}?</span>
          </div>
          <p className="text-sm font-bold text-agri-900">
            {language === 'te' ? advisory.issueTe : advisory.issue}
          </p>
          <div className="text-xs text-slate-600 pt-1 border-t border-slate-200 flex items-center gap-2">
            <span>2. Severity:</span>
            <span className="font-extrabold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
              {advisory.severity}
            </span>
          </div>
        </div>

        {/* 3. What To Do Now */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>3. {t.whatToDoNow}?</span>
          </div>
          <p className="text-xs sm:text-sm text-emerald-950 font-medium leading-relaxed">
            {language === 'te' ? advisory.whatToDoTe : advisory.whatToDo}
          </p>
        </div>

        {/* 4. What To Avoid */}
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
            <XCircle className="w-4 h-4 text-rose-600" />
            <span>4. {t.whatToAvoid}?</span>
          </div>
          <p className="text-xs sm:text-sm text-rose-950 font-medium leading-relaxed">
            {language === 'te' ? advisory.whatToAvoidTe : advisory.whatToAvoid}
          </p>
        </div>

        {/* 5. When To Act */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
            <Clock className="w-4 h-4 text-amber-600" />
            <span>5. {t.whenToAct}?</span>
          </div>
          <p className="text-xs sm:text-sm text-amber-950 font-bold leading-relaxed">
            {language === 'te' ? advisory.whenToActTe : advisory.whenToAct}
          </p>
        </div>

        {/* 6. Weather Consideration */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-blue-900 font-bold text-sm">
            <CloudRain className="w-4 h-4 text-blue-600" />
            <span>6. {t.weatherConsiderations}?</span>
          </div>
          <p className="text-xs sm:text-sm text-blue-950 font-medium leading-relaxed">
            {language === 'te' ? advisory.weatherConsiderationTe : advisory.weatherConsideration}
          </p>
        </div>

        {/* 7. What To Monitor */}
        <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-teal-900 font-bold text-sm">
            <Eye className="w-4 h-4 text-teal-600" />
            <span>7. {t.whatToMonitor}?</span>
          </div>
          <p className="text-xs sm:text-sm text-teal-950 font-medium leading-relaxed">
            {language === 'te' ? advisory.whatToMonitorTe : advisory.whatToMonitor}
          </p>
        </div>
      </div>

      {/* 8. When to Ask an Expert */}
      <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 space-y-2">
        <div className="flex items-center gap-2 text-purple-900 font-bold text-sm">
          <UserCheck className="w-4 h-4 text-purple-600" />
          <span>8. {t.whenAskExpert}?</span>
        </div>
        <p className="text-xs sm:text-sm text-purple-950 font-medium leading-relaxed">
          {language === 'te' ? advisory.whenAskExpertTe : advisory.whenAskExpert}
        </p>
      </div>
    </div>
  );
};
