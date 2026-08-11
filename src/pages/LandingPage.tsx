import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sprout, 
  Sparkles, 
  Stethoscope, 
  CloudSun, 
  Bug, 
  Clock, 
  ShieldAlert, 
  HelpCircle, 
  CheckCircle2, 
  ArrowRight,
  CloudRain,
  AlertTriangle,
  FileSpreadsheet
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setCurrentPage, t } = useApp();

  return (
    <div className="space-y-16 py-6 sm:py-10">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl agri-gradient text-white p-8 sm:p-12 lg:p-16 shadow-xl">
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-agri-200 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-agri-300" />
            <span>AI-Driven Climate & Agriculture Intelligence</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            {t.heroTitle}
          </h1>

          <p className="text-base sm:text-xl text-agri-100 font-normal leading-relaxed max-w-2xl">
            "{t.appSubtitle}"
          </p>

          <p className="text-xs sm:text-sm text-agri-200/90 leading-relaxed max-w-2xl">
            {t.heroDesc}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={() => setCurrentPage('analysis')}
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-agri-50 text-agri-950 font-extrabold text-sm sm:text-base shadow-lg transition-transform hover:scale-105 flex items-center gap-2"
            >
              <Stethoscope className="w-5 h-5 text-agri-700" />
              <span>{t.btnAnalyzeCrop}</span>
            </button>

            <button
              onClick={() => setCurrentPage('dashboard')}
              className="px-6 py-3.5 rounded-xl bg-agri-700/80 hover:bg-agri-700 text-white font-extrabold text-sm sm:text-base border border-white/30 backdrop-blur-md transition-transform hover:scale-105 flex items-center gap-2"
            >
              <span>{t.btnGetStarted}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* Problem Section */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-red-600 uppercase tracking-widest">The Problem</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">{t.sectionProblemTitle}</h2>
          <p className="text-sm sm:text-base text-slate-600">{t.sectionProblemDesc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-red-100 text-red-700 flex items-center justify-center">
              <CloudRain className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{t.prob1Title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.prob1Desc}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{t.prob2Title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.prob2Desc}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{t.prob3Title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.prob3Desc}</p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="bg-gradient-to-br from-agri-50 to-emerald-100/50 p-8 sm:p-12 rounded-3xl border border-agri-200 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-agri-700 uppercase tracking-widest">The Solution</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">{t.sectionSolutionTitle}</h2>
          <p className="text-sm sm:text-base text-slate-700">{t.sectionSolutionDesc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-agri-200 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-agri-100 text-agri-800 flex items-center justify-center font-bold">
              <Stethoscope className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{t.sol1Title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.sol1Desc}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-agri-200 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-agri-100 text-agri-800 flex items-center justify-center font-bold">
              <CloudSun className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{t.sol2Title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.sol2Desc}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-agri-200 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-agri-100 text-agri-800 flex items-center justify-center font-bold">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{t.sol3Title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.sol3Desc}</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">{t.howItWorksTitle}</h2>
          <p className="text-sm sm:text-base text-slate-600">{t.howItWorksDesc}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 relative">
            <span className="w-8 h-8 rounded-full bg-agri-600 text-white font-extrabold text-xs flex items-center justify-center">1</span>
            <h3 className="text-base font-bold text-slate-900">{t.step1Title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{t.step1Desc}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 relative">
            <span className="w-8 h-8 rounded-full bg-agri-600 text-white font-extrabold text-xs flex items-center justify-center">2</span>
            <h3 className="text-base font-bold text-slate-900">{t.step2Title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{t.step2Desc}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 relative">
            <span className="w-8 h-8 rounded-full bg-agri-600 text-white font-extrabold text-xs flex items-center justify-center">3</span>
            <h3 className="text-base font-bold text-slate-900">{t.step3Title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{t.step3Desc}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 relative">
            <span className="w-8 h-8 rounded-full bg-agri-600 text-white font-extrabold text-xs flex items-center justify-center">4</span>
            <h3 className="text-base font-bold text-slate-900">{t.step4Title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{t.step4Desc}</p>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">{t.featuresTitle}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <Stethoscope className="w-7 h-7 text-agri-600" />
            <h3 className="text-base font-bold text-slate-900">{t.feature1Title}</h3>
            <p className="text-xs text-slate-600">{t.feature1Desc}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <CloudSun className="w-7 h-7 text-agri-600" />
            <h3 className="text-base font-bold text-slate-900">{t.feature2Title}</h3>
            <p className="text-xs text-slate-600">{t.feature2Desc}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <Bug className="w-7 h-7 text-agri-600" />
            <h3 className="text-base font-bold text-slate-900">{t.feature3Title}</h3>
            <p className="text-xs text-slate-600">{t.feature3Desc}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <Clock className="w-7 h-7 text-agri-600" />
            <h3 className="text-base font-bold text-slate-900">{t.feature4Title}</h3>
            <p className="text-xs text-slate-600">{t.feature4Desc}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <ShieldAlert className="w-7 h-7 text-agri-600" />
            <h3 className="text-base font-bold text-slate-900">{t.feature5Title}</h3>
            <p className="text-xs text-slate-600">{t.feature5Desc}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <HelpCircle className="w-7 h-7 text-agri-600" />
            <h3 className="text-base font-bold text-slate-900">{t.feature6Title}</h3>
            <p className="text-xs text-slate-600">{t.feature6Desc}</p>
          </div>
        </div>
      </section>

      {/* Farmer Benefits */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-center">{t.benefitsTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
          <div className="flex items-center gap-3 bg-slate-800/80 p-4 rounded-xl border border-slate-700">
            <CheckCircle2 className="w-5 h-5 text-agri-400 shrink-0" />
            <span className="text-xs sm:text-sm font-medium">{t.benefit1}</span>
          </div>

          <div className="flex items-center gap-3 bg-slate-800/80 p-4 rounded-xl border border-slate-700">
            <CheckCircle2 className="w-5 h-5 text-agri-400 shrink-0" />
            <span className="text-xs sm:text-sm font-medium">{t.benefit2}</span>
          </div>

          <div className="flex items-center gap-3 bg-slate-800/80 p-4 rounded-xl border border-slate-700">
            <CheckCircle2 className="w-5 h-5 text-agri-400 shrink-0" />
            <span className="text-xs sm:text-sm font-medium">{t.benefit3}</span>
          </div>

          <div className="flex items-center gap-3 bg-slate-800/80 p-4 rounded-xl border border-slate-700">
            <CheckCircle2 className="w-5 h-5 text-agri-400 shrink-0" />
            <span className="text-xs sm:text-sm font-medium">{t.benefit4}</span>
          </div>
        </div>
      </section>
    </div>
  );
};
