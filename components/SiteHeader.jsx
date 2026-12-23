'use client';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import LocaleSwitcher from './LocaleSwitcher';

// base: '' on the home page (pure #anchors, smooth scroll), '/de' etc. elsewhere.
export default function SiteHeader({ base = '' }) {
  const t = useTranslations('nav');
  const [open, setOpen] = useState(false);

  const links = [
    ['courses', 'courses'],
    ['teach', 'teach'],
    ['manifesto', 'about'],
    ['apply', 'apply'],
  ];

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('menu-open', open);
    if (!open) return;
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    const onResize = () => { if (window.innerWidth > 1024) setOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      html.classList.remove('menu-open');
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`nav${open ? ' is-open' : ''}`}>
        <a className="logo" href={base ? base : '#top'} onClick={close}>Lumen<sup>®</sup></a>
        <nav>
          <a href={`${base}#courses`}>{t('courses')}</a>
          <a href={`${base}#teach`}>{t('teach')}</a>
          <a href={`${base}#manifesto`}>{t('about')}</a>
        </nav>
        <div className="nav-r">
          <LocaleSwitcher />
          <a className="pill dark" href={`${base}#courses`}><span>{t('buy')}</span><i>→</i></a>
          <button
            type="button"
            className="burger"
            aria-label={open ? t('close') : t('open')}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(o => !o)}
          >
            <span /><span />
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`mmenu${open ? ' open' : ''}`} aria-hidden={!open} data-lenis-prevent>
        <span className="mmenu-label">{t('menu')}</span>
        <nav>
          {links.map(([hash, key], i) => (
            <a key={hash} href={`${base}#${hash}`} onClick={close} tabIndex={open ? 0 : -1} style={{ '--i': i }}>
              <small>0{i + 1}</small>{t(key)}
            </a>
          ))}
        </nav>
        <a className="pill acc" href={`${base}#courses`} onClick={close} tabIndex={open ? 0 : -1}>
          <span>{t('buy')}</span><i>→</i>
        </a>
      </div>
    </>
  );
}
