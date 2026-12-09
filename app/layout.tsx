import type { Metadata } from 'next';
import { Fraunces, IBM_Plex_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { DEFAULT_ROBOTS_DIRECTIVES } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-fraunces',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  applicationName: SITE_CONFIG.name,
  authors: [{ name: SITE_CONFIG.name, url: `${SITE_CONFIG.url}/` }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  title: {
    default: 'Noida Estate Journal – Noida Real Estate Guides & Rates',
    template: '%s | Noida Estate Journal',
  },
  description: SITE_CONFIG.description,
  keywords: [
    'Noida Estate Journal',
    'Noida real estate',
    'Noida property rates 2026',
    'Noida Expressway luxury flats',
    'Greater Noida West 3 BHK',
    'Yamuna Expressway YEIDA plots',
    'UP RERA check Noida',
  ],
  alternates: {
    canonical: `${SITE_CONFIG.url}/`,
  },
  appleWebApp: {
    capable: true,
    title: SITE_CONFIG.name,
    statusBarStyle: 'default',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `${SITE_CONFIG.url}/`,
    siteName: SITE_CONFIG.name,
    title: 'Noida Estate Journal – Noida Real Estate Guides & Rates',
    description: SITE_CONFIG.description,
    images: [
      {
        url: `${SITE_CONFIG.url}/images/hero_noida_skyline_1796716394999.jpg`,
        width: 1200,
        height: 675,
        alt: 'Noida-Greater Noida Expressway luxury residential skyline',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Noida Estate Journal – Noida Real Estate Guides & Rates',
    description: SITE_CONFIG.description,
    images: [`${SITE_CONFIG.url}/images/hero_noida_skyline_1796716394999.jpg`],
  },
  verification: {
    google: 'ZS7Ji6uzAvCK4ZWV-kfNVwciVcpp0w9o9JPaGPKRc4Q',
  },
  robots: DEFAULT_ROBOTS_DIRECTIVES,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.shortName,
    url: `${SITE_CONFIG.url}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_CONFIG.url}/icon`,
      width: 192,
      height: 192,
    },
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phoneDisplay,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Tower B, Sector 125, Noida Expressway',
      addressLocality: 'Noida',
      addressRegion: 'Uttar Pradesh',
      postalCode: '201313',
      addressCountry: 'IN',
    },
  };

  return (
    <html
      lang="en-IN"
      className={`${fraunces.variable} ${plusJakartaSans.variable} ${ibmPlexMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-white text-[#111315] antialiased selection:bg-[#14532D] selection:text-white"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
