import type { Metadata } from 'next';
import { Toaster } from "@/components/ui/toaster";
import './globals.css';
import { LanguageProvider } from '@/context/language-context';
import { BackgroundEffects } from '@/components/background-effects';

export const metadata: Metadata = {
  title: 'KISAN',
  description: 'Your smart farming companion',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-animated-gradient">
        <LanguageProvider>
          <BackgroundEffects />
          {children}
          <Toaster />
        </LanguageProvider>
      </body>
    </html>
  );
}
