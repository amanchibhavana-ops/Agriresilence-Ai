import React from 'react';
import { useApp } from '../context/AppContext';
import { Globe } from 'lucide-react';

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useApp();

  return (
    <button
      onClick={() => setLanguage(language === 'en' ? 'te' : 'en')}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-agri-100 hover:bg-agri-200 text-agri-900 border border-agri-300 transition-colors shadow-sm"
      title="Switch Language / భాషను మార్చండి"
    >
      <Globe className="w-4 h-4 text-agri-700" />
      <span>{language === 'en' ? 'తెలుగు' : 'English'}</span>
    </button>
  );
};
