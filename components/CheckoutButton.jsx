'use client';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';

export default function CheckoutButton({ courseId }) {
  const t = useTranslations();
  const locale = useLocale();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(false);

  async function go() {
    setBusy(true); setErr(false);
    try {
      const r = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId, locale })
      });
      const { url } = await r.json();
      if (!url) throw new Error('no url');
      window.location.href = url;
    } catch { setErr(true); setBusy(false); }
  }
  return (
    <>
      <button className="btn" onClick={go} disabled={busy}>{busy ? '…' : t('courses.buy')}</button>
      {err && <p className="err">{t('error')}</p>}
    </>
  );
}
