import { useEffect } from 'react';

const DURATION = 750;
const WHEEL_IDLE_MS = 160;
const PIXEL_TOLERANCE = 2;

function ease(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function useSectionScroll(enabled: boolean) {
  useEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    window.scrollTo({ top: 0, behavior: 'instant' });
    return () => {
      history.scrollRestoration = previous;
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const nativeScroll = window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)');
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > .site-section'));
    const root = document.documentElement;
    let rafId = 0;
    let lastWheelTime = -Infinity;

    function animateTo(target: number) {
      const start = window.scrollY;
      const distance = target - start;
      const startedAt = performance.now();

      function step(now: number) {
        const progress = Math.min((now - startedAt) / DURATION, 1);
        window.scrollTo({ top: start + distance * ease(progress), behavior: 'instant' });
        rafId = progress < 1 ? requestAnimationFrame(step) : 0;
      }

      rafId = requestAnimationFrame(step);
    }

    function advance(direction: 1 | -1): boolean {
      if (rafId) return true;

      const y = window.scrollY;
      const offset = parseFloat(getComputedStyle(root).scrollPaddingTop);
      const height = window.innerHeight;
      const space = height - offset;
      if (space <= 0) return false;

      const maxScroll = root.scrollHeight - height;
      const stops = [0];

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        const top = Math.max(0, y + rect.top - offset);
        const bottom = y + rect.bottom - height;
        stops.push(top);

        // Use additional viewport-sized steps only when a section cannot fit.
        for (let next = top + space; next < bottom - PIXEL_TOLERANCE; next += space) {
          stops.push(next);
        }
        if (bottom > top + PIXEL_TOLERANCE) stops.push(bottom);
      }
      stops.push(maxScroll);

      const target = direction === 1
        ? stops.find((stop) => stop > y + PIXEL_TOLERANCE)
        : stops.reverse().find((stop) => stop < y - PIXEL_TOLERANCE);

      if (target === undefined) return false;
      animateTo(target);
      return true;
    }

    function onWheel(e: WheelEvent) {
      if (nativeScroll.matches || e.defaultPrevented || e.ctrlKey || e.shiftKey ||
          Math.abs(e.deltaY) <= Math.abs(e.deltaX) ||
          (e.target instanceof Element && e.target.closest('[role="dialog"]'))) return;

      // A trackpad keeps sending wheel events after the initial gesture.
      const now = performance.now();
      const continuing = now - lastWheelTime < WHEEL_IDLE_MS;
      lastWheelTime = now;
      if (rafId || continuing || advance(e.deltaY > 0 ? 1 : -1)) e.preventDefault();
    }

    function onKey(e: KeyboardEvent) {
      if (nativeScroll.matches || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.target instanceof HTMLElement &&
          (e.target.isContentEditable || e.target.closest('input, textarea, select, [role="dialog"]'))) return;

      const direction = e.key === 'ArrowDown' || e.key === 'PageDown' ? 1
        : e.key === 'ArrowUp' || e.key === 'PageUp' ? -1 : 0;
      if (direction && (e.repeat || advance(direction))) e.preventDefault();
    }

    function cancelGlide() {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', cancelGlide);
    window.addEventListener('hashchange', cancelGlide);
    nativeScroll.addEventListener('change', cancelGlide);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', cancelGlide);
      window.removeEventListener('hashchange', cancelGlide);
      nativeScroll.removeEventListener('change', cancelGlide);
      cancelGlide();
    };
  }, [enabled]);
}
