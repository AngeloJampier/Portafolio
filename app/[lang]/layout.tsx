import { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { isValidLanguage } from '@/i18n';

interface LangLayoutProps {
  children: ReactNode;
  params: {
    lang: string;
  };
}

export function generateStaticParams() {
  return [
    { lang: 'en' },
    { lang: 'es' },
  ];
}

export default function LangLayout({ children, params }: LangLayoutProps) {
  const { lang } = params;

  // Validate language
  if (!isValidLanguage(lang)) {
    notFound();
  }

  // Return children without provider - language handling is done client-side
  return <>{children}</>;
}
