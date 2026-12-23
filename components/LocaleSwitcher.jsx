'use client';
import { useLocale } from 'next-intl';
import { Link, usePathname, routing } from '@/i18n/routing';

export default function LocaleSwitcher() {
  const current = useLocale();
  const pathname = usePathname();
  return (
    <div className="lang">
      {routing.locales.map(l => (
        <Link key={l} href={pathname} locale={l} className={l === current ? 'on' : ''}>{l.toUpperCase()}</Link>
      ))}
    </div>
  );
}
