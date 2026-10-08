import type { Metadata, Viewport } from 'next';
import { Sora, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SITE_NAME, TAGLINE, locale, dir, PUBLIC_EMAIL, PHONE_DISPLAY, LOCATION } from '@/data/site';
import { copy } from '@/data/copy';
import { SmoothScrollProvider } from '@/lib/scroll';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import WhatsAppFab from '@/components/ui/WhatsAppFab';
import LiteToggle from '@/components/ui/LiteToggle';
import ConsentBanner from '@/components/ui/ConsentBanner';
import Cursor from '@/components/ui/Cursor';
import InstallPrompt from '@/components/ui/InstallPrompt';
import AppShell from '@/components/ui/AppShell';
import ChatLauncher from '@/components/chat/ChatLauncher';

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
  weight: ['400', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  weight: ['400'],
});

export const viewport: Viewport = {
  themeColor: '#05060a',
  viewportFit: 'cover',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://lumavane.com'),
  title: {
    default: copy.meta.title,
    template: `%s | ${SITE_NAME}`,
  },
  description: copy.meta.description,
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: 'black-translucent',
  },
  openGraph: {
    title: copy.meta.title,
    description: copy.meta.description,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: copy.meta.title,
    description: copy.meta.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    name: SITE_NAME,
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://lumavane.com',
    description: copy.meta.description,
    email: PUBLIC_EMAIL,
    telephone: PHONE_DISPLAY,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Tirupati',
      addressCountry: 'India',
    },
  };

  return (
    <html
      lang={locale}
      dir={dir}
      data-theme="dark"
      data-mode="pending"
      data-display="browser"
      suppressHydrationWarning
      className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Inline script before first paint (§4.1, §8.3, §23.4, §23.6, §27.5) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  document.documentElement.classList.add('js');
                  var isStandalone = window.matchMedia('(display-mode: standalone)').matches ||
                    window.navigator.standalone === true ||
                    window.location.search.indexOf('debug=standalone') !== -1;
                  document.documentElement.setAttribute('data-display', isStandalone ? 'standalone' : 'browser');

                  var isHome = window.location.pathname === '/';
                  var savedTheme = localStorage.getItem('lumavane_theme') || 'dark';
                  var theme = isHome ? 'dark' : savedTheme;
                  document.documentElement.setAttribute('data-theme', theme);
                } catch(e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-bg text-ink min-h-screen relative overflow-x-clip selection:bg-signal selection:text-bg">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-signal focus:text-bg focus:rounded-md focus:font-semibold"
        >
          Skip to content
        </a>

        <div className="print-header hidden font-mono text-xs mb-4">
          Lumavane · {process.env.NEXT_PUBLIC_SITE_URL || 'https://lumavane.com'}
        </div>

        <SmoothScrollProvider>
          <AppShell>
            <Navbar />
            <main id="main-content" className="relative z-10">
              {children}
            </main>
            <Footer />
            <WhatsAppFab />
            <LiteToggle />
            <ChatLauncher />
            <ConsentBanner />
            <InstallPrompt />
            <Cursor />
          </AppShell>
        </SmoothScrollProvider>

        <noscript>
          <div className="fixed bottom-4 left-4 right-4 z-50 p-4 bg-bg-2 border border-hair rounded-lg text-sm text-ink-soft text-center shadow-2">
            Some animations need JavaScript. Everything on this page still works.
          </div>
        </noscript>
      </body>
    </html>
  );
}
