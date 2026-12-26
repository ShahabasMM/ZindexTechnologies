import ZindexService from "./ZindexService";
import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Poppins } from 'next/font/google';
import { Providers } from '../components/Providers';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import './globals.css';
import { SEO, siteUrl, indexable, JsonLd, absoluteUrl } from '@/lib/seo';

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

const sans = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: siteUrl || undefined,
  title: {
    default: 'Zindex Technologies | Software Development & ERP Solutions',
    template: `%s | ${SEO.name}`,
  },
  description: SEO.description,
  applicationName: SEO.name,
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  robots: { index: indexable, follow: indexable },
  icons: {
    icon: [
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`dark ${mono.variable} ${sans.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="bg-black text-[#F5F5F5] antialiased selection:bg-[#80FB7F]/30 selection:text-white">
        <JsonLd data={siteUrl && indexable ? {
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'Organization', '@id': `${siteUrl.origin}/#organization`, name: SEO.name, alternateName: SEO.brand, url: siteUrl.origin, logo: absoluteUrl(SEO.logo), description: SEO.description, email: SEO.email, areaServed: [{ '@type': 'AdministrativeArea', name: 'Kerala' }, { '@type': 'Country', name: 'India' }], ...(SEO.socialProfiles.length ? { sameAs: SEO.socialProfiles } : {}) },
            { '@type': 'WebSite', '@id': `${siteUrl.origin}/#website`, url: siteUrl.origin, name: SEO.name, description: SEO.description, publisher: { '@id': `${siteUrl.origin}/#organization` } },
          ],
        } : null} />
        <ZindexService><Providers>
          <div className="min-h-screen flex flex-col bg-black text-[#F5F5F5]">
            <Navbar />
            <main id="main-content" className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers></ZindexService>
      </body>
    </html>
  );
}
