import dynamic from 'next/dynamic';

const Layout = dynamic(() => import('@/components/Layout'), {
  ssr: false,
});

export default function SpanishPage() {
  return <Layout>{null}</Layout>;
}

export async function generateMetadata() {
  return {
    title: "Angelo - Desarrollador Frontend",
    description: "Portafolio de Angelo - Un apasionado Desarrollador Frontend especializado en React, React Native e integración de IA.",
    openGraph: {
      title: "Angelo - Desarrollador Frontend",
      description: "Portafolio de Angelo - Un apasionado Desarrollador Frontend especializado en React, React Native e integración de IA.",
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: "Angelo - Desarrollador Frontend",
      description: "Portafolio de Angelo - Un apasionado Desarrollador Frontend especializado en React, React Native e integración de IA.",
    },
  };
}
