import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { use } from 'react';
import { COURSES, themeStyle } from '@/lib/courses';
import { routing, Link } from '@/i18n/routing';
import CourseArt from '@/components/CourseArt';
import CheckoutButton from '@/components/CheckoutButton';
import { SiteHeader, SiteFooter } from '@/components/SiteChrome';

export function generateStaticParams() {
  return routing.locales.flatMap(locale => COURSES.map(c => ({ locale, id: c.id })));
}

export async function generateMetadata({ params }) {
  const { locale, id } = await params;
  const c = COURSES.find(x => x.id === id);
  if (!c) return {};
  const t = await getTranslations({ locale });
  return {
    title: `${t(`courses.items.${id}.t`)} — Lumen`,
    description: t(`courses.items.${id}.d`),
    alternates: { languages: { en: `/en/courses/${id}`, de: `/de/courses/${id}` } }
  };
}

export default function CoursePage({ params }) {
  const { locale, id } = use(params);
  const c = COURSES.find(x => x.id === id);
  if (!c) notFound();
  setRequestLocale(locale);
  const t = useTranslations();
  const nf = locale === 'de' ? 'de-DE' : 'en-IE';
  const price = new Intl.NumberFormat(nf, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(c.price / 100);
  const num = new Intl.NumberFormat(nf);
  const base = `/${locale}`;
  const k = `courses.items.${id}`;
  const discipline = t(`disciplines.${c.d}`);
  const learn = t.raw(`${k}.learn`);
  const modules = t.raw(`${k}.modules`);
  const inc = t.raw('course.inc');
  const per = Math.round(c.lessons / modules.length);
  const related = COURSES.filter(x => x.id !== id).sort((a, b) => (b.d === c.d) - (a.d === c.d)).slice(0, 3);

  return (
    <div className={`course-page theme-${c.d}`} style={themeStyle(c.d)}>
      <SiteHeader base={base} />

      <main>
        <section className="c-hero">
          <CourseArt discipline={c.d} />
          <div className="c-hero-in">
            <Link href={`/?d=${c.d}#courses`} className="c-back">← {t('course.back')}</Link>
            <span className="c-tag">{discipline}</span>
            <h1 data-reveal>{t(`${k}.t`)}</h1>
            <p className="c-lead" data-reveal style={{ '--d': '.1s' }}>{t(`${k}.d`)}</p>
            <div className="c-meta" data-reveal style={{ '--d': '.2s' }}>
              <span>{t('courses.by', { name: c.by })}</span>
              <span>★ {c.rating.toFixed(1)}</span>
              <span>{t('courses.students', { count: num.format(c.students) })}</span>
              <span>{t('courses.lessons', { count: c.lessons })}</span>
            </div>
            <div className="c-buyrow" data-reveal style={{ '--d': '.3s' }}>
              <strong>{price}</strong>
              <CheckoutButton courseId={c.id} />
            </div>
          </div>
        </section>

        <section className="section c-body">
          <div className="c-main">
            <span className="label">{t('course.about')}</span>
            <p className="c-long" data-reveal>{t(`${k}.long`)}</p>

            <span className="label c-gap">{t('course.learn')}</span>
            <div className="c-learn">
              {learn.map((l, i) => (
                <div key={i} data-reveal style={{ '--d': `${i * 0.08}s` }}>
                  <span>{String(i + 1).padStart(2, '0')}</span><p>{l}</p>
                </div>
              ))}
            </div>

            <span className="label c-gap">{t('course.curriculum')}</span>
            <ol className="c-mods">
              {modules.map((m, i) => (
                <li key={i} data-reveal>
                  <span className="c-mod-n">{t('course.module', { n: i + 1 })}</span>
                  <span className="c-mod-t">{m}</span>
                  <span className="c-mod-l">{t('courses.lessons', { count: i === modules.length - 1 ? c.lessons - per * (modules.length - 1) : per })}</span>
                </li>
              ))}
            </ol>

            <span className="label c-gap">{t('course.instructor')}</span>
            <div className="c-teacher" data-reveal>
              <div className="c-avatar">{c.by.replace(/^(Dr\.|Prof\.)\s*/g, '').split(' ').map(w => w[0]).join('')}</div>
              <div>
                <h3>{c.by}</h3>
                <p>{t(`${k}.bio`)}</p>
              </div>
            </div>
          </div>

          <aside className="c-side">
            <div className="c-card">
              <strong className="c-price">{price}</strong>
              <span className="label">{t('course.includes')}</span>
              <ul>{inc.map((x, i) => <li key={i}>{x.replace('{count}', c.lessons)}</li>)}</ul>
              <CheckoutButton courseId={c.id} />
              <small className="c-note">{t('course.refundNote')}</small>
            </div>
          </aside>
        </section>

        <section className="section c-related">
          <div className="c-rel-head">
            <h2>{t('course.more', { discipline })}</h2>
            <Link className="pill" href={`/?d=${c.d}#courses`}><span>{t('course.allIn', { discipline })}</span><i>→</i></Link>
          </div>
          <div className="c-rel-grid">
            {related.map(r => (
              <Link key={r.id} href={`/courses/${r.id}`} className="c-rel" style={themeStyle(r.d)}>
                <span className="c-rel-sym">{r.sym}</span>
                <span className="c-tag">{t(`disciplines.${r.d}`)}</span>
                <h3>{t(`courses.items.${r.id}.t`)}</h3>
                <span className="cby">{t('courses.by', { name: r.by })}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter base={base} />
    </div>
  );
}
