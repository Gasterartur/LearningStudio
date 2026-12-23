import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import { COURSES, DISCIPLINES, PLATFORM_FEE } from '@/lib/courses';
import HeroArt from '@/components/HeroArt';
import CourseList from '@/components/CourseList';
import Earnings from '@/components/Earnings';
import ApplyForm from '@/components/ApplyForm';
import { SiteHeader, SiteFooter } from '@/components/SiteChrome';
import Preloader from '@/components/Preloader';

export default function Home({ params }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations();
  const lines = t.raw('hero.lines');
  const words = t('manifesto.text').split(' ');
  const steps = t.raw('steps.items');
  const strip = [...DISCIPLINES, ...DISCIPLINES, ...DISCIPLINES, ...DISCIPLINES];

  return (
    <>
      <Preloader label={t('loader')} />

      <SiteHeader />

      <main id="top">
        <section className="hero">
          <p className="kicker hero-in" style={{ '--d': '1.5s' }}>{t('hero.kicker')}</p>
          <div className="hero-art"><HeroArt /></div>
          <h1 className="hero-title">
            {lines.map((l, i) => (
              <span className="mask" key={i}>
                <span className="line" style={{ '--d': `${1.55 + i * 0.12}s` }}>
                  {i === 1 ? <em>{l}</em> : l}
                </span>
              </span>
            ))}
          </h1>
          <div className="hero-foot hero-in" style={{ '--d': '2s' }}>
            <p className="lead">{t('hero.text')}</p>
            <div className="row">
              <a className="pill acc" href="#courses"><span>{t('hero.ctaLearn')}</span><i>↓</i></a>
              <a className="pill" href="#teach"><span>{t('hero.ctaTeach')}</span><i>→</i></a>
            </div>
          </div>
        </section>

        <div className="marquee">
          <div className="track">
            {strip.map((d, i) => (
              <a key={i} href="#courses" data-filter={d.id} tabIndex={i < DISCIPLINES.length ? 0 : -1}>
                {t(`disciplines.${d.id}`)}<i>{d.sym}</i>
              </a>
            ))}
          </div>
        </div>

        <section className="section sides-sec">
          <span className="label" data-reveal>{t('sides.label')}</span>
          <div className="sides">
            {['learn', 'teach'].map((k, i) => (
              <a key={k} href={k === 'learn' ? '#courses' : '#teach'} className={`side side-${k}`} data-reveal style={{ '--d': `${i * 0.12}s` }}>
                <span className="side-tag">{t(`sides.${k}.tag`)}</span>
                <h2>{t(`sides.${k}.title`)}</h2>
                <ul>{t.raw(`sides.${k}.points`).map((p, j) => <li key={j}>{p}</li>)}</ul>
                <span className="side-cta">{t(`sides.${k}.cta`)} <i>→</i></span>
              </a>
            ))}
          </div>
        </section>

        <section id="courses" className="section">
          <div className="sec-head" data-reveal>
            <span className="label">{t('courses.label')}</span>
            <h2>{t('courses.title')}</h2>
            <p className="sub">{t('courses.sub')}</p>
          </div>
          <CourseList courses={COURSES} disciplines={DISCIPLINES} />
        </section>

        <section id="manifesto" className="manifesto section">
          <span className="label">{t('manifesto.label')}</span>
          <p className="mf-text">
            {words.map((w, i) => <span className="mf-word" key={i}>{w} </span>)}
          </p>
        </section>

        <section id="teach" className="section teach">
          <div className="sec-head" data-reveal>
            <span className="label">{t('steps.label')}</span>
            <h2>{t('steps.title')}</h2>
          </div>
          <div className="teach-grid">
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={i} data-reveal style={{ '--d': `${i * 0.1}s` }}>
                  <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
                  <div><h3>{s.t}</h3><p>{s.d}</p></div>
                </li>
              ))}
            </ol>
            <Earnings share={1 - PLATFORM_FEE} />
          </div>
        </section>

        <section id="apply" className="section apply">
          <div className="apply-head" data-reveal>
            <span className="label">{t('apply.label')}</span>
            <h2>{t('apply.title')}</h2>
            <p className="sub">{t('apply.sub')}</p>
          </div>
          <ApplyForm disciplines={DISCIPLINES} />
        </section>

        <section className="section why">
          <span className="label" data-reveal>{t('why.label')}</span>
          <div className="why-grid">
            {['a', 'b', 'c'].map((k, i) => (
              <div key={k} data-reveal style={{ '--d': `${i * 0.1}s` }}>
                <strong className="big-n">{t(`why.${k}.n`)}</strong>
                <h3>{t(`why.${k}.t`)}</h3>
                <p>{t(`why.${k}.d`)}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
