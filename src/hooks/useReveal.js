import { useEffect } from 'react';

/**
 * Entrance transition for `[data-reveal]` elements. Content is visible by
 * default; only elements still below the fold are hidden, and only when motion
 * is welcome, so nothing depends on this running.
 */
export function useReveal() {
  useEffect(() => {
    if (!window.matchMedia || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const pending = [...document.querySelectorAll('[data-reveal]')].filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight,
    );

    const show = (element) => {
      element.classList.remove('reveal-pending');
      observer.unobserve(element);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Also reveal anything already scrolled past (e.g. after a jump link).
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) show(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );

    pending.forEach((element) => {
      element.classList.add('reveal-pending');
      observer.observe(element);
    });

    const showAll = () => pending.forEach(show);
    window.addEventListener('beforeprint', showAll);

    return () => {
      showAll();
      observer.disconnect();
      window.removeEventListener('beforeprint', showAll);
    };
  }, []);
}
