'use client';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';

export default function Earnings({ share }) {
  const t = useTranslations('earn');
  const locale = useLocale();
  const fmt = new Intl.NumberFormat(locale === 'de' ? 'de-DE' : 'en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const [price, setPrice] = useState(49);
  const [students, setStudents] = useState(60);
  const payout = price * students * share;

  return (
    <div className="earn" data-reveal>
      <h3>{t('title')}</h3>
      <label>
        <span>{t('price')} <b>{fmt.format(price)}</b></span>
        <input type="range" min="19" max="299" step="5" value={price} onChange={e => setPrice(+e.target.value)} />
      </label>
      <label>
        <span>{t('students')} <b>{students}</b></span>
        <input type="range" min="5" max="500" step="5" value={students} onChange={e => setStudents(+e.target.value)} />
      </label>
      <div className="earn-out">
        <span>{t('result')}</span>
        <strong>{fmt.format(payout)}</strong>
      </div>
      <small>{t('note', { share: Math.round(share * 100) })}</small>
    </div>
  );
}
