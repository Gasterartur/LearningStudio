import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import { Link } from '@/i18n/routing';

export default function Success({ params, searchParams }) {
  const { locale } = use(params);
  const sp = use(searchParams);
  setRequestLocale(locale);
  const t = useTranslations('success');
  return (
    <main className="done">
      <h1>{t('title')}</h1>
      <p>{t('text')}</p>
      {sp.demo && <p className="demo">{t('demo')}</p>}
      <Link className="btn" href="/">{t('back')}</Link>
    </main>
  );
}
