import './globals.css';
import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { Analytics } from '@vercel/analytics/react';
import Nav from '../components/nav';
import { FooterLinks } from '../components/footer-links';
import { THEME_INIT_SCRIPT } from '../lib/theme';

export const metadata: Metadata = {
  metadataBase: new URL('https://arunjacob.com'),
  // No `alternates` here: metadata set on the root layout is inherited, so a
  // canonical of "/" made /work and /newsletter declare themselves duplicates
  // of the homepage. Each page sets its own canonical instead.
  icons: {
    icon: '/favicon.svg',
  },
  title: {
    default: 'Arun Jacob — Front-end leaning full-stack engineer',
    template: '%s | Arun Jacob',
  },
  description:
    'Front-end leaning full-stack engineer with 10+ years across healthcare and banking. I build React and React Native products and the Node.js services behind them. Currently building GlassNudge and FedNews. Based in Woodstock, Ontario.',
  authors: [{ name: 'Arun Jacob', url: 'https://arunjacob.com' }],
  openGraph: {
    title: 'Arun Jacob — Front-end leaning full-stack engineer',
    description:
      'Ten years across healthcare and banking, working in TypeScript end to end. Building GlassNudge and FedNews. Based in Woodstock, Ontario.',
    url: 'https://arunjacob.com',
    siteName: 'Arun Jacob',
    locale: 'en_CA',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
  twitter: {
    title: 'Arun Jacob — Front-end leaning full-stack engineer',
    description:
      'Ten years across healthcare and banking, working in TypeScript end to end. Building GlassNudge and FedNews.',
    card: 'summary_large_image',
  },
};

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#050505',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <div className="relative isolate min-h-screen">
          <div aria-hidden="true" className="site-grid" />
          <main className="relative z-10 mx-auto w-full max-w-[1086px] px-5 sm:px-8">
            <Nav />
            {children}
          </main>
          <FooterLinks />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
