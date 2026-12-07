import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Metadata } from 'next';
import { ThemeProvider } from '@/components/theme-provider';
import { Inter, Outfit } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import '../globals.css';
import Script from 'next/script';
import { OSProvider, PRE_PAINT_SCRIPT } from '@/components/os/os-provider';
import { OSChrome } from '@/components/os/os-chrome';
import { Wallpaper } from '@/components/os/wallpaper';

const body = Inter({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap',
});

const display = Outfit({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['200', '300', '500', '600'],
  display: 'swap',
});

const BASE_URL = 'https://jeg-dev.com';

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const JSON_LD_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Ezequiel Grigolatto',
    url: BASE_URL,
    image: `${BASE_URL}/images/avatar/my-avatar.png`,
    sameAs: [
      'https://www.linkedin.com/in/ezequiel-grigolatto/',
      'https://github.com/Ezegrigolatto',
    ],
    jobTitle: 'AI Engineer · Full-Stack Developer',
    worksFor: {
      '@type': 'Organization',
      name: 'Megafy',
    },
    description:
      'Ezequiel Grigolatto is an AI Engineer and Full-Stack Developer building production AI systems (LLM agents, RAG, document analysis, computer vision on AWS) and React/Next.js products.',
    knowsAbout: ['LLM agents', 'RAG', 'MCP', 'Computer vision', 'AWS', 'Python', 'TypeScript', 'React', 'Next.js'],
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': BASE_URL,
    },
  };

  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* lazyOnload: GTM + gtag weigh ~300 KB and ran long tasks during hydration */}
        <Script id="google-tag-manager" strategy="lazyOnload">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5MW538FK');
          `}
        </Script>
        <script dangerouslySetInnerHTML={{ __html: PRE_PAINT_SCRIPT }} />
        <noscript>
          <style>{'.lockscreen{display:none!important}.os-content{visibility:visible!important}'}</style>
        </noscript>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#05060a" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#eef1f7" media="(prefers-color-scheme: light)" />
        <meta name="keywords" content={t('keywords')} />
        <meta name="author" content="Ezequiel Grigolatto" />
        <meta name="robots" content="index, follow" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_SCHEMA) }}
        />
      </head>
      <body
        className={`${body.variable} ${display.variable} antialiased`}
        suppressHydrationWarning
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5MW538FK"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <NextIntlClientProvider>
            <OSProvider>
              <div className="os-content">
                <Wallpaper />
                {children}
              </div>
              <OSChrome />
            </OSProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

const locales = ['en', 'es'] as const;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  const canonicalUrl = `${BASE_URL}/${locale}`;

  return {
    title: t('title'),
    description: t('description'),
    keywords: t('keywords'),
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: canonicalUrl,
      siteName: 'jeg-dev.com',
      images: [
        {
          url: `${BASE_URL}/images/avatar/my-avatar.png`,
          width: 1200,
          height: 630,
          alt: t('title'),
        },
      ],
      locale: locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: [`${BASE_URL}/images/avatar/my-avatar.png`],
    },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'x-default': BASE_URL,
        en: `${BASE_URL}/en`,
        es: `${BASE_URL}/es`,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}
