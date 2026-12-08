import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Poppins } from 'next/font/google';
import { Providers } from '../components/Providers';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import './globals.css';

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

const DESCRIPTION =
  'Zindex Technologies builds intelligent software, enterprise platforms like Zindex ERP, AI automation, and digital products that move businesses forward.';

export const metadata: Metadata = {
  metadataBase: new URL('https://zindextechnologies.com'),
  title: {
    default: 'Zindex Technologies — Engineering What Comes Next',
    template: '%s — Zindex Technologies',
  },
  description: DESCRIPTION,
  applicationName: 'Zindex Technologies',
  openGraph: {
    title: 'Zindex Technologies — Engineering What Comes Next',
    description:
      'Intelligent software engineering, enterprise platforms, AI automation, and Zindex ERP.',
    type: 'website',
    siteName: 'Zindex Technologies',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zindex Technologies — Engineering What Comes Next',
    description:
      'Intelligent software engineering, enterprise platforms, AI automation, and Zindex ERP.',
  },
  icons: {
    icon: [
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: '/favicon.png',
  },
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
        <Providers>
          <div className="min-h-screen flex flex-col bg-black text-[#F5F5F5]">
            <Navbar />
            {children}
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
