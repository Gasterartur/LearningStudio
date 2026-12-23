import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Instrument_Serif, Inter_Tight } from 'next/font/google';
import { routing } from '@/i18n/routing';
import Experience from '@/components/Experience';
import './globals.css';

const serif = Instrument_Serif({ weight: '400', style: ['normal', 'italic'], subsets: ['latin', 'latin-ext'], variable: '--f-serif' });
const sans = Inter_Tight({ subsets: ['latin', 'latin-ext'], variable: '--f-sans' });

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    title: t('title'),
    description: t('description'),
    alternates: { languages: { en: '/en', de: '/de' } }
  };
}

export default async function RootLayout({ children, params }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return (
    <html lang={locale} className={`${serif.variable} ${sans.variable}`}>
      <body>
        <NextIntlClientProvider>
          {children}
          <Experience />
        </NextIntlClientProvider>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
