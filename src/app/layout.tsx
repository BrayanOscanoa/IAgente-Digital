import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { BRAND } from '@/lib/brand';

const fontSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  weight: ['400', '500', '600', '700', '800'],
});

export const viewport: Viewport = {
  themeColor: '#09090B',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: `${BRAND.name} — ${BRAND.tagline}`,
  description: BRAND.description,
  keywords: [
    'Agencia de Branding B2B',
    'Desarrollo Web Next.js',
    'Marketing Digital Startups',
    'Diseño de Identidad Visual',
    'Pauta Digital LATAM',
    'IAgente Digital',
  ],
  authors: [{ name: BRAND.name }],
  metadataBase: new URL('https://iagentedigital.netlify.app'),
  openGraph: {
    title: `${BRAND.name} | ${BRAND.tagline}`,
    description: BRAND.description,
    type: 'website',
    locale: 'es_PE',
    url: 'https://iagentedigital.netlify.app',
    siteName: BRAND.name,
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: `${BRAND.name} — ${BRAND.tagline}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND.name} | ${BRAND.tagline}`,
    description: BRAND.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${fontSans.variable} scroll-smooth dark`} suppressHydrationWarning>
      <body
        className="bg-dark-bg text-text-primary antialiased selection:bg-brand-violet/30 selection:text-brand-cyan"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
