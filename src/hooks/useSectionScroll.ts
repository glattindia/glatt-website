import { useEffect } from 'react';

const SECTION_IDS = ['top', 'products', 'where-to-buy', 'contact', 'quote'];
const DURATION = 500; // ms — length of the glide between sections.

// easeInOutCubic for a smooth, natural acceleration/deceleration.
function ease(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Full-page "glide" navigation: one wheel/keyboard gesture moves the page to
 * the next/previous section over a fixed, controllable duration so the target
 * section ends up fully visible. Falls back to native scrolling when the user
 * prefers reduced motion.
 */
export function useSectionScroll(enabled: boolean) {
  useEffect(() => {
    // Always start at the top on (re)load instead of a restored position.
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reduceMotion) return;

    let animating = false;
    let rafId = 0;

    const sections = () =>
      SECTION_IDS.map((id) => document.getElementById(id)).filter(
        (el): el is HTMLElement => el !== null
      );

    function animateTo(targetTop: number) {
      const startTop = window.scrollY;
      const distance = targetTop - startTop;
      if (Math.abs(distance) < 2) return;

      animating = true;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / DURATION, 1);
        window.scrollTo(0, startTop + distance * ease(progress));
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          animating = false;
        }
      };
      rafId = requestAnimationFrame(step);
    }

    // Find the section currently closest to the top of the viewport.
    function currentIndex(els: HTMLElement[]): number {
      const y = window.scrollY;
      let closest = 0;
      let min = Infinity;
      els.forEach((el, i) => {
        const d = Math.abs(el.offsetTop - y);
        if (d < min) {
          min = d;
          closest = i;
        }
      });
      return closest;
    }

    function go(direction: 1 | -1) {
      const els = sections();
      if (els.length === 0) return;
      const index = currentIndex(els);
      const next = Math.min(Math.max(index + direction, 0), els.length - 1);
      if (next === index) return;
      animateTo(els[next].offsetTop);
    }

    function onWheel(e: WheelEvent) {
      if (Math.abs(e.deltaY) < 4) return;
      if (animating) {
        e.preventDefault();
        return;
      }

      const els = sections();
      if (els.length === 0) return;

      const direction: 1 | -1 = e.deltaY > 0 ? 1 : -1;
      const index = currentIndex(els);
      const last = els.length - 1;
      const lastTop = els[last].offsetTop;
      const inFooterZone = window.scrollY > lastTop + 4;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      if (direction === 1) {
        // Scrolling down past the last section: let the footer scroll in natively.
        if (index >= last) {
          if (window.scrollY < maxScroll - 1) return; // native scroll to footer
          e.preventDefault();
          return;
        }
        e.preventDefault();
        go(1);
      } else {
        // Scrolling up out of the footer: glide back to the last section.
        if (inFooterZone) {
          e.preventDefault();
          animateTo(lastTop);
          return;
        }
        if (index <= 0) return; // native at the very top
        e.preventDefault();
        go(-1);
      }
    }

    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      // Don't hijack keys while typing in the quote form.
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        const els = sections();
        const last = els.length - 1;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        // At the last section, let the footer scroll in natively.
        if (
          els.length > 0 &&
          currentIndex(els) >= last &&
          window.scrollY < maxScroll - 1
        ) {
          return;
        }
        e.preventDefault();
        go(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        const els = sections();
        const lastTop = els.length > 0 ? els[els.length - 1].offsetTop : 0;
        // Scrolling up out of the footer: glide back to the last section.
        if (els.length > 0 && window.scrollY > lastTop + 4) {
          e.preventDefault();
          animateTo(lastTop);
          return;
        }
        e.preventDefault();
        go(-1);
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);
}
