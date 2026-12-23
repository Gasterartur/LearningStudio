'use client';
import { useEffect, useRef, useState } from 'react';
import { Link } from '@/i18n/routing';
import { useLocale, useTranslations } from 'next-intl';
import CheckoutButton from './CheckoutButton';

export default function CourseList({ courses, disciplines }) {
  const t = useTranslations();
  const locale = useLocale();
  const nf = locale === 'de' ? 'de-DE' : 'en-IE';
  const fmt = new Intl.NumberFormat(nf, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const num = new Intl.NumberFormat(nf);
  const [filter, setFilter] = useState('all');
  const [active, setActive] = useState(null);
  const prev = useRef(null);

  // Filter from ?d=<discipline> (links from course pages) and from the
  // discipline marquee (<a data-filter>), which also scrolls here via #courses.
  useEffect(() => {
    const valid = id => disciplines.some(d => d.id === id);
    const q = new URLSearchParams(location.search).get('d');
    if (valid(q)) {
      setFilter(q);
      history.replaceState(null, '', location.pathname + location.hash);
      requestAnimationFrame(() => document.getElementById('courses')?.scrollIntoView());
    }
    const onClick = e => {
      const a = e.target.closest('[data-filter]');
      if (a && valid(a.dataset.filter)) setFilter(a.dataset.filter);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [disciplines]);

  const move = e => {
    if (prev.current) prev.current.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
  };
  const shown = filter === 'all' ? courses : courses.filter(c => c.d === filter);

  return (
    <>
      <div className="chips" role="tablist">
        {[{ id: 'all' }, ...disciplines].map(d => (
          <button key={d.id} role="tab" aria-selected={filter === d.id}
            className={filter === d.id ? 'on' : ''} onClick={() => setFilter(d.id)}>
            {d.id === 'all' ? t('courses.all') : t(`disciplines.${d.id}`)}
          </button>
        ))}
      </div>
      <div className="clist" onMouseMove={move} onMouseLeave={() => setActive(null)}>
        {shown.map((c, i) => (
          <div key={filter + c.id} className="crow" style={{ "--i": i }} onMouseEnter={e => { move(e); setActive(c); }}>
            <span className="cnum">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <span className="ctag">{t(`disciplines.${c.d}`)}</span>
              <h3 className="cname"><Link href={`/courses/${c.id}`} className="crow-link">{t(`courses.items.${c.id}.t`)}</Link></h3>
              <span className="cby">{t('courses.by', { name: c.by })}</span>
            </div>
            <p className="cdesc">
              {t(`courses.items.${c.id}.d`)}<br />
              <small>★ {c.rating.toFixed(1)} · {t('courses.students', { count: num.format(c.students) })} · {t('courses.lessons', { count: c.lessons })}</small>
            </p>
            <span className="cprice">{fmt.format(c.price / 100)}</span>
            <CheckoutButton courseId={c.id} />
          </div>
        ))}
        <div ref={prev} className={`cprev${active ? ' on' : ''}`} aria-hidden="true">
          <div className="cprev-in">{active?.sym}</div>
        </div>
      </div>
    </>
  );
}
