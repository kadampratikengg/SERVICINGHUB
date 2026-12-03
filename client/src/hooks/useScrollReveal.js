import { useEffect, useState } from 'react';

/**
 * Observes elements with [data-reveal] and [data-text-reveal] inside containerRef
 * (or document) and marks them visible early so text glides into position before reading.
 */
export const useScrollReveal = (containerRef, deps = []) => {
  useEffect(() => {
    const rootEl = containerRef?.current || document;
    const revealTargets = Array.from(rootEl.querySelectorAll('[data-reveal]'));
    const textTargets = Array.from(rootEl.querySelectorAll('[data-text-reveal]'));
    const targets = [...revealTargets, ...textTargets];

    if (targets.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const markVisible = (el) => {
      if (el.hasAttribute('data-reveal')) {
        el.setAttribute('data-reveal-visible', 'true');
      }
      if (el.hasAttribute('data-text-reveal')) {
        el.setAttribute('data-text-visible', 'true');
      }
    };

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach(markVisible);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markVisible(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      // Trigger slightly early so text glides cleanly into place before reading
      { threshold: 0.06, rootMargin: '0px 0px 40px 0px' }
    );

    targets.forEach((el) => {
      const alreadyVisible =
        el.getAttribute('data-reveal-visible') === 'true' ||
        el.getAttribute('data-text-visible') === 'true';
      if (!alreadyVisible) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};

/**
 * Animates a numeric value from 0 to target when `active` becomes true.
 */
export const useCountUp = (target, { duration = 1200, decimals = 0, active = true } = {}) => {
  const [value, setValue] = useState(active ? 0 : target);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setValue(target);
      return;
    }

    let frameId;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setValue(Number(current.toFixed(decimals)));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, duration, decimals, active]);

  return value;
};
