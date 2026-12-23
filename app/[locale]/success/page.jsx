import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import { Link } from '@/i18n/routing';

export default function Success({ params, searchParams }) {
  const { locale } = use(params);
  const sp = use(searchParams);
  setRequestLocale(locale);
  const t = useTranslations('success');
  const teach = sp.type === 'teach';
  return (
    <main className="done">
      <span className="done-sym">✓</span>
      <h1>{teach ? t('teachTitle') : t('title')}</h1>
      <p>{teach ? t('teachText') : t('text')}</p>
      {sp.demo && <p className="demo">{t('demo')}</p>}
      <Link className="pill dark" href="/"><span>{t('back')}</span><i>←</i></Link>
    </main>
  );
}
