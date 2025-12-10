import type { Metadata } from 'next';
import '@/styles/globals.css';
import ClientLayout from './layout.client';

export const metadata: Metadata = {
  title: 'Angelo - Frontend Developer',
  description: 'Portfolio of Angelo - A passionate Frontend Developer specializing in React, React Native, and AI integration.',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
