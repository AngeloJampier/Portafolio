import dynamic from 'next/dynamic';
import { Language } from '@/i18n';

// Dynamically import the Layout component
const Layout = dynamic(() => import('@/components/Layout'), {
  ssr: true,
});

interface PageProps {
  params: {
    lang: Language;
  };
}

export default function Page({ params }: PageProps) {
  return <Layout>{null}</Layout>;
}

export function generateStaticParams() {
  return [
    { lang: 'en' },
    { lang: 'es' },
  ];
}

export async function generateMetadata({ params }: PageProps) {
  const { lang } = params;

  const title = lang === 'en'
    ? "Angelo - Frontend Developer"
    : "Angelo - Desarrollador Frontend";

  const description = lang === 'en'
    ? "Portfolio of Angelo - A passionate Frontend Developer specializing in React, React Native, and AI integration."
    : "Portafolio de Angelo - Un apasionado Desarrollador Frontend especializado en React, React Native e integración de IA.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
