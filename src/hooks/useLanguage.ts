'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useCallback, useMemo } from 'react';
import { Language, getTranslation } from '@/i18n';

export function useLanguage() {
  const router = useRouter();
  const pathname = usePathname();

  // Extract current language from pathname or default to 'en'
  const currentLang = useMemo(() => {
    const pathLang = pathname.split('/')[1];
    // If path starts with language, use it; otherwise default to 'en'
    return (pathLang === 'es' || pathLang === 'en' ? pathLang : 'en') as Language;
  }, [pathname]);

  // Get translations for current language
  const t = useCallback((key: string) => {
    try {
      const keys = key.split('.');
      let value: any = getTranslation(currentLang);

      for (const k of keys) {
        value = value?.[k];
      }

      // Return the value if found (arrays are allowed, but plain objects are not)
      return (value !== undefined && (typeof value !== 'object' || Array.isArray(value))) ? value : key;
    } catch {
      // Fallback to key if translation fails
      return key;
    }
  }, [currentLang]);

  // Switch language function
  const switchLang = useCallback((newLang: Language) => {
    if (newLang === currentLang) return;

    // Replace language in pathname
    const segments = pathname.split('/');
    segments[1] = newLang;
    const newPath = segments.join('/');

    // Navigate to new path
    router.push(newPath);
  }, [currentLang, pathname, router]);

  return {
    lang: currentLang,
    t,
    switchLang,
  };
}
