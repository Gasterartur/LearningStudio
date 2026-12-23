'use client';
import { useEffect, useState } from 'react';

export default function Preloader({ label }) {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('seen') || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setGone(true); document.documentElement.classList.add('skip', 'ready'); return;
    }
    const start = performance.now(), dur = 1400;
    let raf;
    const step = t => {
      const p = Math.min((t - start) / dur, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(step);
      else {
        sessionStorage.setItem('seen', '1');
        setDone(true);
        document.documentElement.classList.add('ready');
        setTimeout(() => setGone(true), 1000);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (gone) return null;
  return (
    <div className={`loader${done ? ' out' : ''}`}>
      <span className="loader-label">{label}</span>
      <span className="loader-n">{String(n).padStart(3, '0')}</span>
    </div>
  );
}
