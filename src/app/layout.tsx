import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Roofing Material & Waste Estimator | Professional Tool',
  description: 'Instantly calculate roof area, shingle bundles, and waste factors. Free professional roofing estimator for contractors and homeowners.',
  openGraph: {
    title: 'Roofing Material & Waste Estimator',
    description: 'Accurate roof area and material calculation with waste factor adjustment.',
    type: 'website',
  },
};

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CookieBanner } from '@/components/ui/CookieBanner';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={cn(
        "min-h-screen bg-background font-sans antialiased flex flex-col",
        inter.variable
      )}>
        <CookieBanner />
        <Header />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
