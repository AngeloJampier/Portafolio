import en from './en.json';
import es from './es.json';

export type Language = 'en' | 'es';

export type TranslationKey = keyof typeof en;

export const translations = {
  en,
  es,
} as const;

export type Translations = typeof translations;

export const defaultLang: Language = 'en';

export const languages = ['en', 'es'] as const;

export const isValidLanguage = (lang: string): lang is Language => {
  return languages.includes(lang as Language);
};

export const getTranslation = (lang: Language) => {
  return translations[lang] || translations[defaultLang];
};
