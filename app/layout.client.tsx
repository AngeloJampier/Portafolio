'use client';

import { ThemeProvider } from '@/contexts/ThemeContext';
import { PerformanceProvider } from '@/contexts/PerformanceContext';
import { LanguageProvider } from '@/providers/LanguageProvider';

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      <PerformanceProvider>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </PerformanceProvider>
    </ThemeProvider>
  );
}
