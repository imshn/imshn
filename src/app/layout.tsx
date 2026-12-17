import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Geist, Geist_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';
import { GA_MEASUREMENT_ID } from '@/lib/analytics';
import Motion from '@/components/site/Motion';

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
  alternates: { canonical: '/', types: { 'application/rss+xml': [{ url: '/blog/rss.xml', title: 'Mohammed Shahnawaz: guides' }] } },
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
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Holds the hero's start state before first paint so it doesn't flash. Skipped without JS or
            with reduced motion, and removed after 2.5s if the animation script never runs. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(d){try{if(matchMedia('(prefers-reduced-motion: no-preference)').matches){d.classList.add('motion-init');setTimeout(function(){d.classList.remove('motion-init')},2500)}}catch(e){}})(document.documentElement);`,
          }}
        />
        {/* The gtag queue is set up before paint so early clicks are still recorded; the
            Tag Manager and Analytics libraries load after the page has finished loading.
            Visiting any page with ?notrack=1 turns GA4 off for that browser (owner's own visits);
            ?notrack=0 turns it back on. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var q=location.search,k='imshn_notrack';if(/[?&]notrack=1\\b/.test(q))localStorage.setItem(k,'1');if(/[?&]notrack=0\\b/.test(q))localStorage.removeItem(k);if(localStorage.getItem(k)==='1')window['ga-disable-${GA_MEASUREMENT_ID}']=true;}catch(e){}window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`,
          }}
        />
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-MCQRSGNL" strategy="lazyOnload" />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="lazyOnload" />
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
        <Motion />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
