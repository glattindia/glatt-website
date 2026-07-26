import { useEffect } from 'react';

const SECTION_IDS = ['top', 'products', 'where-to-buy', 'contact', 'quote'];
const DURATION = 750; // ms — length of the glide between sections.
// Height of the sticky navbar. Sections sit below it, so every scroll target is
// offset by this amount (mirrors scroll-padding-top in index.css). Otherwise
// the navbar overlaps the top of the section and the next section peeks in at
// the bottom.
const NAV_OFFSET = 80;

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

      // Disable CSS smooth scrolling for the duration of the glide. Otherwise
      // the browser re-smooths every per-frame window.scrollTo() call, which
      // fights this animation and produces visible stutter.
      const html = document.documentElement;
      const previousBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';

      const finish = () => {
        animating = false;
        html.style.scrollBehavior = previousBehavior;
      };

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / DURATION, 1);
        window.scrollTo(0, startTop + distance * ease(progress));
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          finish();
        }
      };
      rafId = requestAnimationFrame(step);
    }

    // Document scroll position that puts a section's top just below the navbar.
    function targetFor(el: HTMLElement): number {
      return Math.max(el.offsetTop - NAV_OFFSET, 0);
    }

    // Scroll position that aligns a section's bottom with the viewport bottom.
    // For sections that fit on screen this collapses to targetFor (their top).
    function bottomTargetFor(el: HTMLElement): number {
      const bottomAligned = el.offsetTop + el.offsetHeight - window.innerHeight;
      return Math.max(bottomAligned, targetFor(el));
    }

    // Index of the section currently occupying the top of the viewport.
    function activeIndex(els: HTMLElement[]): number {
      const y = window.scrollY;
      let idx = 0;
      for (let i = 0; i < els.length; i++) {
        if (targetFor(els[i]) <= y + 4) idx = i;
        else break;
      }
      return idx;
    }

    // Advance/retreat one step. If the current section is taller than the
    // viewport, the first gesture glides to reveal its far edge (bottom when
    // going down, top when going up) and only the next gesture moves to the
    // neighbouring section. This keeps tall sections from being skipped on
    // short screens.
    function go(direction: 1 | -1) {
      const els = sections();
      if (els.length === 0) return;
      const y = window.scrollY;
      const index = activeIndex(els);
      const el = els[index];

      if (direction === 1) {
        const bottom = bottomTargetFor(el);
        // Content still below the fold → first glide to the section's bottom;
        // a second gesture then advances to the next section.
        if (bottom > y + 4) {
          animateTo(bottom);
          return;
        }
        const next = Math.min(index + 1, els.length - 1);
        if (next === index) return;
        animateTo(targetFor(els[next]));
      } else {
        const top = targetFor(el);
        // Scrolled below this section's top → first glide back to its top;
        // a second gesture then moves to the previous section.
        if (y > top + 4) {
          animateTo(top);
          return;
        }
        const prev = Math.max(index - 1, 0);
        if (prev === index) return;
        // Land on the previous section's bottom so upward reading is continuous.
        animateTo(bottomTargetFor(els[prev]));
      }
    }

    function onWheel(e: WheelEvent) {
      if (Math.abs(e.deltaY) < 4) return;
      if (animating) {
        e.preventDefault();
        return;
      }

      const els = sections();
      if (els.length === 0) return;

      const y = window.scrollY;
      const direction: 1 | -1 = e.deltaY > 0 ? 1 : -1;
      const last = els.length - 1;
      const lastBottom = bottomTargetFor(els[last]);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      if (direction === 1) {
        // On the last section, let the footer (and any overflow) scroll natively.
        if (activeIndex(els) >= last) {
          if (y < maxScroll - 1) return; // native scroll through footer
          e.preventDefault();
          return;
        }
        e.preventDefault();
        go(1);
      } else {
        // Scrolling up out of the footer: glide back to the last section.
        if (y > lastBottom + 4) {
          e.preventDefault();
          animateTo(lastBottom);
          return;
        }
        // At the very top with nowhere to go up: allow native.
        if (activeIndex(els) <= 0 && y <= targetFor(els[0]) + 4) return;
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
        if (els.length === 0) return;
        const last = els.length - 1;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        // On the last section, let the footer + overflow scroll in natively.
        if (activeIndex(els) >= last && window.scrollY < maxScroll - 1) {
          return;
        }
        e.preventDefault();
        go(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        const els = sections();
        if (els.length === 0) return;
        const lastBottom = bottomTargetFor(els[els.length - 1]);
        // Scrolling up out of the footer: glide back to the last section.
        if (window.scrollY > lastBottom + 4) {
          e.preventDefault();
          animateTo(lastBottom);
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
      // Restore CSS smooth scrolling if we unmount mid-glide.
      document.documentElement.style.scrollBehavior = '';
    };
  }, [enabled]);
}
