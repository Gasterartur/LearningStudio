import { useTranslations } from 'next-intl';
import LocaleSwitcher from './LocaleSwitcher';

// base: '' on the home page (pure #anchors, smooth scroll), '/de' etc. elsewhere.
export function SiteHeader({ base = '' }) {
  const t = useTranslations();
  return (
    <header className="nav">
      <a className="logo" href={base ? base : '#top'}>Lumen<sup>®</sup></a>
      <nav>
        <a href={`${base}#courses`}>{t('nav.courses')}</a>
        <a href={`${base}#teach`}>{t('nav.teach')}</a>
        <a href={`${base}#manifesto`}>{t('nav.about')}</a>
      </nav>
      <div className="nav-r">
        <LocaleSwitcher />
        <a className="pill dark" href={`${base}#courses`}><span>{t('nav.buy')}</span><i>→</i></a>
      </div>
    </header>
  );
}

export function SiteFooter({ base = '' }) {
  const t = useTranslations();
  return (
    <footer className="foot">
      <div className="foot-cta" data-reveal>
        <h2>{t('cta.title')}</h2>
        <div className="row">
          <a className="pill acc" href={`${base}#courses`}><span>{t('cta.learn')}</span><i>↑</i></a>
          <a className="pill light" href={`${base}#apply`}><span>{t('cta.teach')}</span><i>↑</i></a>
        </div>
      </div>
      <div className="wordmark" aria-hidden="true">Lumen</div>
      <div className="foot-row">
        <span>© {new Date().getFullYear()} Lumen. {t('footer.rights')}</span>
        <span>{t('footer.imprint')} · {t('footer.privacy')} · {t('footer.terms')}</span>
      </div>
    </footer>
  );
}
