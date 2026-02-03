import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  metadataBase: new URL('https://tanveerpy.github.io/roofing'),
  title: {
    default: 'ProRoof Calculator | Free Roofing Material & Waste Estimator',
    template: '%s | ProRoof Calculator',
  },
  description: 'Instantly calculate roof area, shingle bundles, and waste factors. Free professional roofing estimator for contractors and homeowners. Accurate, private, and easy to use.',
  keywords: ['roofing calculator', 'shingle estimator', 'roof pitch calculator', 'roofing waste factor', 'roofing material cost', 'DIY roofing'],
  authors: [{ name: 'ProRoof Team' }],
  creator: 'ProRoof Team',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: 'ProRoof Calculator | Free Roofing Material & Waste Estimator',
    description: 'Accurate roof area and material calculation with waste factor adjustment.',
    url: 'https://tanveerpy.github.io/roofing',
    siteName: 'ProRoof Calculator',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-site-verification', // User needs to add this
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
