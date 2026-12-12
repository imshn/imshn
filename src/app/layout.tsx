import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Geist, Geist_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';
import { GA_MEASUREMENT_ID } from '@/lib/analytics';

const sans = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

const siteUrl = 'https://imshn.vercel.app';
const title = 'Hire a Freelance Full-Stack Developer | Mohammed Shahnawaz';
const description =
  'Freelance full-stack developer with 6+ years of experience. I build MVPs, SaaS products, web apps, AI features and Shopify stores for clients worldwide.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: 'Mohammed Shahnawaz',
  authors: [{ name: 'Mohammed Shahnawaz', url: siteUrl }],
  creator: 'Mohammed Shahnawaz',
  keywords: [
    'freelance full-stack developer',
    'hire full stack developer',
    'MVP development',
    'hire developer in India',
    'hire Next.js developer',
    'SaaS developer',
    'React developer',
    'Shopify developer',
    'AI integration developer',
    'Node.js developer',
    'web app development',
    'Mohammed Shahnawaz',
  ],
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  category: 'technology',
  openGraph: {
    title,
    description,
    url: '/',
    siteName: 'Mohammed Shahnawaz',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title, description },
  verification: { google: 'x7X_3UeYU9912nqoI' },
  other: { 'msvalidate.01': '9B9FBB5C88DED97B631F30B0C81E3248' },
};

export const viewport: Viewport = {
  themeColor: '#FAFAF8',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <head>
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MCQRSGNL');`}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
        </Script>
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MCQRSGNL"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
