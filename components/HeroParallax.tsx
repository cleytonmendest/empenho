'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

/**
 * Background layer for the home hero banner.
 *
 * Renders the store photo as a full-bleed cover image and applies a subtle
 * parallax (the background drifts slower than the page) as the user scrolls.
 * Honors `prefers-reduced-motion` and falls back to a branded gradient while
 * no photo is supplied (or if it fails to load).
 *
 * Drop the real photo at `public/hero-loja.jpg` (or pass a different `src`).
 */
export default function HeroParallax({
  src = '/hero-loja.jpg',
  alt = 'Fachada da loja Empenho Materiais de Construção',
}: {
  src?: string;
  alt?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      // Only parallax while the hero is roughly in view.
      const y = Math.min(window.scrollY, window.innerHeight);
      el.style.transform = `translate3d(0, ${y * 0.35}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="hero-bg" ref={ref} aria-hidden="true">
      {src && (
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="100vw"
          // Ancora o enquadramento mais alto: prioriza a placa (topo da foto)
          // e empurra o carro estacionado (base) para fora do corte do hero.
          style={{ objectFit: 'cover', objectPosition: 'center 28%' }}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(false)}
          className={loaded ? 'is-loaded' : undefined}
        />
      )}
    </div>
  );
}
