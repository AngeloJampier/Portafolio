import dynamic from 'next/dynamic';

const Layout = dynamic(() => import('@/components/Layout'), {
  ssr: false,
});

export default function EnglishPage() {
  return <Layout>{null}</Layout>;
}

export async function generateMetadata() {
  return {
    title: "Angelo - Frontend Developer",
    description: "Portfolio of Angelo - A passionate Frontend Developer specializing in React, React Native, and AI integration.",
    openGraph: {
      title: "Angelo - Frontend Developer",
      description: "Portfolio of Angelo - A passionate Frontend Developer specializing in React, React Native, and AI integration.",
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: "Angelo - Frontend Developer",
      description: "Portfolio of Angelo - A passionate Frontend Developer specializing in React, React Native, and AI integration.",
    },
  };
}
