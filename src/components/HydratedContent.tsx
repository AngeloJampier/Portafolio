'use client';

import { ReactNode, useState, useEffect } from 'react';

interface HydratedContentProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export default function HydratedContent({ children, fallback }: HydratedContentProps) {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return fallback || <div className="min-h-screen bg-slate-900" />;
  }

  return <>{children}</>;
}
