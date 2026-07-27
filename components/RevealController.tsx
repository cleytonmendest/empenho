'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Scroll-reveal: adds `.in` to every `.reveal` element as it enters the
 * viewport, mirroring the prototype's site.js. Re-scans on route change.
 */
export default function RevealController() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach((el) => {
      if (!el.classList.contains('in')) io.observe(el);
    });

    // Safety net: reveal anything already near the viewport, plus a hard
    // fallback so nothing stays hidden.
    const safety = window.setTimeout(() => {
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight + 200) el.classList.add('in');
      });
    }, 300);
    const fallback = window.setTimeout(() => {
      els.forEach((el) => el.classList.add('in'));
    }, 2600);

    return () => {
      io.disconnect();
      window.clearTimeout(safety);
      window.clearTimeout(fallback);
    };
  }, [pathname]);

  return null;
}
