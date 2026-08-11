import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { HelpCircle, Send, CheckCircle2, Clock, MessageSquare, User, MapPin } from 'lucide-react';

export const ExpertForm: React.FC = () => {
  const { 
    selectedCrop, 
    location, 
    diseaseResult, 
    expertQueries, 
    submitExpertQuery, 
    language, 
    t 
  } = useApp();

  const [name, setName] = useState('');
  const [problem, setProblem] = useState('');
  const [question, setQuestion] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !problem || !question) return;

    submitExpertQuery({
      name,
      crop: selectedCrop,
      location,
      problem,
      question,
      imageUrl: diseaseResult?.imageUrl,
    });

    setSubmittedNotice(true);
    setName('');
    setProblem('');
    setQuestion('');

    setTimeout(() => {
      setSubmittedNotice(false);
    }, 6000);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Responded':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
            {t.statusResponded}
          </span>
        );
      case 'Under Review':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
            {t.statusUnderReview}
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-800 border border-slate-300">
            {t.statusPending}
          </span>
        );
    }
  };

  return (
    <div className="space-y-8">
      {/* Form Card */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 space-y-6">
        <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
          <div className="w-10 h-10 rounded-xl bg-agri-600 text-white flex items-center justify-center shadow-sm">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">{t.expertTitle}</h3>
            <span className="text-xs text-slate-500 font-medium">{t.expertSub}</span>
          </div>
        </div>

        {submittedNotice && (
          <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl text-emerald-900 text-sm font-semibold flex items-center gap-3 animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{t.submitSuccess}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">{t.formName} *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ramesh Kumar"
                className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-agri-500 font-medium text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">{t.formCrop}</label>
              <input
                type="text"
                disabled
                value={selectedCrop}
                className="w-full text-sm bg-slate-100 border border-slate-300 rounded-xl px-3 py-2.5 font-bold text-slate-700 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">{t.formLocation}</label>
              <input
                type="text"
                disabled
                value={location}
                className="w-full text-sm bg-slate-100 border border-slate-300 rounded-xl px-3 py-2.5 font-bold text-slate-700 cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">{t.formProblem} *</label>
            <input
              type="text"
              required
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="e.g. Concentric leaf spots with yellow halo after heavy rainfall"
              className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-agri-500 font-medium text-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">{t.formQuestion} *</label>
            <textarea
              required
              rows={3}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g. Should I prune lower leaves or spray fungicide immediately?"
              className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-agri-500 font-medium text-slate-800"
            />
          </div>

          {diseaseResult?.imageUrl && (
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center gap-3">
              <img
                src={diseaseResult.imageUrl}
                alt="Attached Analysis"
                className="w-12 h-12 object-cover rounded-lg border border-slate-300 shrink-0"
              />
              <div className="text-xs">
                <span className="font-bold text-slate-800 block">{t.formImageAttached}</span>
                <span className="text-slate-500">AI Diagnostic: {diseaseResult.diseaseName}</span>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 px-6 bg-agri-700 hover:bg-agri-800 text-white font-extrabold rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>{t.btnSubmitQuery}</span>
          </button>
        </form>
      </div>

      {/* Consultation Requests History */}
      <div className="space-y-4">
        <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-agri-600" />
          <span>{t.recentRequests}</span>
        </h4>

        <div className="space-y-3">
          {expertQueries.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900 flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-slate-500" /> {item.name}
                    </span>
                    <span className="text-xs text-slate-400">• {item.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-agri-800">
                    <span>🌾 {item.crop}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" /> {item.location}
                    </span>
                  </div>
                </div>

                <div>{getStatusBadge(item.status)}</div>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl text-xs sm:text-sm text-slate-700 space-y-1 border border-slate-100">
                <p>
                  <span className="font-bold text-slate-900">Problem: </span> {item.problem}
                </p>
                <p>
                  <span className="font-bold text-slate-900">Question: </span> {item.question}
                </p>
              </div>

              {item.expertResponse && (
                <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-xl text-xs sm:text-sm text-emerald-950 space-y-1">
                  <span className="font-bold text-emerald-900 block">{t.expertReply}</span>
                  <p className="leading-relaxed">
                    {language === 'te' ? item.expertResponseTe : item.expertResponse}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
