import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { metaFor } from './seo';

/**
 * Motion for the whole site, set up once:
 *  - blocks fade in the first time they are scrolled into view (also blocks that appear after moving to another page),
 *  - the thin progress line under the header,
 *  - background pictures that drift slowly as the page scrolls,
 *  - a soft light that follows the pointer over cards.
 * People who ask their device for less motion get a still page. Without JavaScript everything is simply visible.
 */
export function useMotion() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const m = metaFor(pathname);
    document.title = m.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', m.description);
    if (hash) { const el = document.getElementById(hash.slice(1)); if (el) { el.scrollIntoView(); return; } }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  useEffect(() => {
    const show = (el: Element) => el.classList.add('in');
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach(show); return; }
    const io = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }, { rootMargin: '0px 0px -8% 0px' });
    const scan = () => document.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.getElementById('root') ?? document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty('--progress', String(max > 0 ? Math.min(1, scrollY / max) : 0));
      for (const el of document.querySelectorAll<HTMLElement>('[data-par]')) {
        const box = (el.closest('.backdrop') ?? el.parentElement!).getBoundingClientRect();
        if (box.bottom < -200 || box.top > innerHeight + 200) continue;
        const offset = (box.top + box.height / 2 - innerHeight / 2) * Number(el.dataset.par || 0.1);
        el.style.transform = `translate3d(0, ${(-offset).toFixed(1)}px, 0) scale(1.16)`;
      }
    };
    const on = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const card = (e.target as HTMLElement).closest<HTMLElement>('.glow');
      if (card) { const b = card.getBoundingClientRect(); card.style.setProperty('--mx', `${e.clientX - b.left}px`); card.style.setProperty('--my', `${e.clientY - b.top}px`); }
    };
    paint(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); addEventListener('pointermove', move, { passive: true });
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); removeEventListener('pointermove', move); cancelAnimationFrame(frame); };
  }, []);
}
