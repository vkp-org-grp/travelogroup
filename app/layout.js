import './globals.css';
import Script from 'next/script';
import localFont from 'next/font/local';
import { site } from '@/data/site';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CallBar from '@/components/CallBar';

// Fonts are self-hosted (public/fonts) so the build never depends on reaching Google Fonts.
const display = localFont({
  src: [{ path: '../public/fonts/bricolage-600-800.woff2', weight: '600 800', style: 'normal' }],
  variable: '--font-display',
  display: 'swap',
});

const body = localFont({
  src: [{ path: '../public/fonts/instrument-sans-400-700.woff2', weight: '400 700', style: 'normal' }],
  variable: '--font-body',
  display: 'swap',
});

const mono = localFont({
  src: [
    { path: '../public/fonts/plex-mono-400.woff2', weight: '400', style: 'normal' },
    { path: '../public/fonts/plex-mono-500.woff2', weight: '500', style: 'normal' },
    { path: '../public/fonts/plex-mono-600.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Bulk Air Ticket Booking & Affordable Group Flight Deals',
    template: '%s · Travelogroup',
  },
  description:
    'Book domestic and international group flights with Travelogroup. Explore flight options, compare fares, and plan your next trip with ease.',
  keywords: [
    'group airline tickets',
    'bulk air ticket booking',
    'group flight booking',
    'corporate group travel',
    'school group flights',
  ],
  alternates: { canonical: './' },
  // og:title / og:description are filled from each page's title and description
  openGraph: {
    url: './',
    siteName: site.name,
    type: 'website',
    images: [{ url: '/images/1436491865332-7a61a109cc05.jpg', width: 1920, height: 1275, alt: 'Travelogroup group air travel' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: false, follow: false },
  verification: {
    google: 'eI5w84KxJ3jc1cq46ONo-d6TJd8NEkDRYBOXPXuqhTY',
  },
};

export const viewport = { themeColor: '#0B1E3A' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <Script id="gtm" strategy="afterInteractive">{`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
          var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;
          j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-W6TD58XD');
        `}</Script>
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W6TD58XD"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CallBar />
      </body>
    </html>
  );
}
