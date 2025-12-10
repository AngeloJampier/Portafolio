'use client';

import { motion } from 'framer-motion';
import { FiGlobe } from 'react-icons/fi';
import { useLanguage } from '@/hooks/useLanguage';
import { Language } from '@/i18n';

export default function LanguageSwitch() {
  const { lang, switchLang } = useLanguage();

  const handleLanguageSwitch = () => {
    const newLang: Language = lang === 'en' ? 'es' : 'en';
    switchLang(newLang);
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleLanguageSwitch}
      className="hidden md:flex items-center gap-1.5 glass-button px-2.5 py-1.5 rounded-lg text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-transparent"
      aria-label={`Switch to ${lang === 'en' ? 'Spanish' : 'English'}`}
    >
      <FiGlobe className="text-sm" />
      <span className="font-semibold">{lang === 'en' ? 'EN' : 'ES'}</span>
    </motion.button>
  );
}
