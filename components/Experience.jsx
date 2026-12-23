'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// Global motion layer: smooth scroll, custom cursor, reveals, parallax,
// scroll-linked manifesto highlight and velocity-driven marquee.
export default function Experience() {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(pointer: fine)').matches;
    const cleanups = [];

    // reveal on enter
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.15 });
    document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
    cleanups.push(() => io.disconnect());

    const nav = document.querySelector('.nav');
    const onScroll = () => nav?.classList.toggle('scrolled', scrollY > 60);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    cleanups.push(() => removeEventListener('scroll', onScroll));

    if (reduce) {
      document.querySelectorAll('.mf-word').forEach(w => (w.style.opacity = 1));
      return () => cleanups.forEach(f => f());
    }

    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -40 }, lerp: 0.09 });
    cleanups.push(() => lenis.destroy());

    // cursor
    const dot = document.querySelector('.cursor');
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    const onMove = e => { mx = e.clientX; my = e.clientY; };
    addEventListener('mousemove', onMove);
    cleanups.push(() => removeEventListener('mousemove', onMove));
    const onOver = e => {
      if (!dot) return;
      // Menu (.nav) keeps the plain dot; elsewhere interactive elements enlarge it.
      const t = e.target.closest('.nav') ? null : e.target.closest('a,button,[data-cursor]');
      dot.classList.toggle('big', !!t);
      dot.dataset.label = t?.dataset.cursor || '';
    };
    if (fine) { addEventListener('mouseover', onOver); cleanups.push(() => removeEventListener('mouseover', onOver)); }

    // loop: cursor easing, parallax, marquee, manifesto
    const layers = [...document.querySelectorAll('[data-depth]')];
    const track = document.querySelector('.track');
    const words = [...document.querySelectorAll('.mf-word')];
    const mf = document.querySelector('.manifesto');
    let x = 0, speed = 1, last = scrollY, raf;
    const tick = () => {
      cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18;
      if (dot && fine) dot.style.transform = `translate(${cx}px,${cy}px)`;

      const px = mx / innerWidth - 0.5, py = my / innerHeight - 0.5;
      for (const l of layers) {
        const d = +l.dataset.depth;
        l.style.transform = `translate(${-px * d}px,${-py * d + scrollY * d * -0.01}px)`;
      }

      const v = scrollY - last; last = scrollY;
      speed += ((v >= 0 ? 1 : -1) * (1 + Math.min(Math.abs(v) * 0.15, 6)) - speed) * 0.08;
      if (track) {
        x -= speed * 0.9;
        const half = track.scrollWidth / 2;
        if (x <= -half) x += half; if (x > 0) x -= half;
        track.style.transform = `translate3d(${x}px,0,0)`;
      }

      if (mf && words.length) {
        const r = mf.getBoundingClientRect();
        const p = Math.min(Math.max((innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.3), 0), 1);
        const n = p * words.length;
        words.forEach((w, i) => (w.style.opacity = Math.min(Math.max(n - i, 0.12), 1)));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    cleanups.push(() => cancelAnimationFrame(raf));

    return () => cleanups.forEach(f => f());
  }, []);

  return <div className="cursor" aria-hidden="true" />;
}
