import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import { COURSES } from '@/lib/courses';
import HeroArt from '@/components/HeroArt';
import CheckoutButton from '@/components/CheckoutButton';
import LocaleSwitcher from '@/components/LocaleSwitcher';

const LESSONS = { math: 42, physics: 38, music: 36, growth: 24, hypnosis: 30, control: 22 };

export default function Home({ params }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations();
  const fmt = new Intl.NumberFormat(locale === 'de' ? 'de-DE' : 'en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const strip = [...COURSES, ...COURSES];

  return (
    <>
      <header className="nav">
        <a className="logo" href="#top">Lumen<span>.</span></a>
        <nav>
          <a href="#courses">{t('nav.courses')}</a>
          <a href="#why">{t('nav.about')}</a>
        </nav>
        <LocaleSwitcher />
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <p className="kicker">{t('hero.kicker')}</p>
            <h1>{t('hero.title')}</h1>
            <p className="lead">{t('hero.text')}</p>
            <div className="row">
              <a className="btn" href="#courses">{t('hero.cta')}</a>
              <a className="btn ghost" href="#why">{t('hero.cta2')}</a>
            </div>
          </div>
          <HeroArt />
        </section>

        <div className="marquee" aria-label="disciplines">
          <div className="track">
            {strip.map((c, i) => (
              <span key={i}><i>{c.sym}</i>{t(`disciplines.${c.id}`)}</span>
            ))}
          </div>
        </div>

        <section id="courses" className="section">
          <h2>{t('courses.title')}</h2>
          <p className="sub">{t('courses.sub')}</p>
          <div className="grid">
            {COURSES.map(c => (
              <article key={c.id} className="card">
                <div className="sym">{c.sym}</div>
                <h3>{t(`disciplines.${c.id}`)}</h3>
                <p>{t(`courses.items.${c.id}`)}</p>
                <small>{t('courses.lessons', { count: LESSONS[c.id] })}</small>
                <div className="buy">
                  <strong>{fmt.format(c.price / 100)}</strong>
                  <CheckoutButton courseId={c.id} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="why" className="section">
          <h2>{t('why.title')}</h2>
          <div className="why">
            {['a', 'b', 'c'].map(k => (
              <div key={k}><h3>{t(`why.${k}.t`)}</h3><p>{t(`why.${k}.d`)}</p></div>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Lumen. {t('footer.rights')}</span>
        <span>{t('footer.imprint')} · {t('footer.privacy')} · {t('footer.terms')}</span>
      </footer>
    </>
  );
}
