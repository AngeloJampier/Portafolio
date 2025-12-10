'use client';

import { createContext, useContext, ReactNode } from 'react';
import { useLanguage } from '@/hooks/useLanguage';

interface LanguageContextType {
  lang: string;
  t: (key: string) => string;
  switchLang: (lang: string) => void;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const { lang, t, switchLang } = useLanguage();

  return (
    <LanguageContext.Provider value={{ lang, t, switchLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguageContext() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguageContext must be used within a LanguageProvider');
  }
  return context;
}
