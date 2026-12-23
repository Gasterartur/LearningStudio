import { useTranslations } from 'next-intl';

export { default as SiteHeader } from './SiteHeader';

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
