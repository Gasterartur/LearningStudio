'use client';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';

export default function ApplyForm({ disciplines }) {
  const t = useTranslations();
  const locale = useLocale();
  const [state, setState] = useState('idle'); // idle | busy | sent | demo | invalid | error

  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState('busy');
    try {
      const r = await fetch('/api/apply', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, locale })
      });
      const j = await r.json();
      if (r.status === 400) return setState('invalid');
      if (!r.ok) throw new Error();
      if (j.url) return void (window.location.href = j.url);
      setState(j.demo ? 'demo' : 'sent');
    } catch { setState('error'); }
  }

  if (state === 'sent' || state === 'demo') {
    return (
      <div className="apply-done">
        <span className="done-sym">✓</span>
        <p>{t('apply.sent')}</p>
        {state === 'demo' && <small className="demo">{t('apply.demo')}</small>}
      </div>
    );
  }

  return (
    <form className="apply-form" onSubmit={submit} noValidate>
      <label><span>{t('apply.name')}</span><input name="name" required autoComplete="name" /></label>
      <label><span>{t('apply.email')}</span><input name="email" type="email" required autoComplete="email" /></label>
      <label><span>{t('apply.discipline')}</span>
        <select name="discipline" defaultValue={disciplines[0].id}>
          {disciplines.map(d => <option key={d.id} value={d.id}>{t(`disciplines.${d.id}`)}</option>)}
        </select>
      </label>
      <label><span>{t('apply.topic')}</span><input name="topic" required maxLength={140} placeholder={t('apply.topicPh')} /></label>
      <label className="full"><span>{t('apply.pitch')}</span><textarea name="pitch" rows="2" required maxLength={1000} /></label>
      <label className="full"><span>{t('apply.content')}</span>
        <textarea name="content" rows="5" required maxLength={4000} placeholder={t('apply.contentPh')} />
        <small className="hint">{t('apply.contentHint')}</small>
      </label>
      <div className="full apply-foot">
        {state === 'invalid' && <small className="err">{t('apply.invalid')}</small>}
        {state === 'error' && <small className="err">{t('error')}</small>}
        <button className="pill acc" disabled={state === 'busy'}><span>{state === 'busy' ? '…' : t('apply.submit')}</span><i>→</i></button>
      </div>
    </form>
  );
}
