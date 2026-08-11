import { en } from './en';
import { te } from './te';
import { Language } from '../types';

export const translations: Record<Language, typeof en> = {
  en,
  te,
};

export const getTranslation = (lang: Language) => {
  return translations[lang] || translations.en;
};
