'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORIES } from '@/lib/catalog';
import { waLink } from '@/lib/site';
import { trackCategory, trackSearch } from '@/lib/analytics';

function askLink(name: string) {
  return waLink(`Olá, Empenho! Tenho interesse em: ${name}. Pode me passar preço e disponibilidade?`);
}

export default function Catalog() {
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState(CATEGORIES[0]?.id ?? '');
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const q = query.trim().toLowerCase();

  // Filtered categories (and items) for the current search.
  const filtered = useMemo(() => {
    if (!q) return CATEGORIES.map((c) => ({ cat: c, items: c.items }));
    return CATEGORIES.map((c) => ({
      cat: c,
      items: c.items.filter((it) => it.name.toLowerCase().includes(q)),
    })).filter((g) => g.items.length > 0);
  }, [q]);

  const isEmpty = filtered.length === 0;

  // Dispara `search` no GA após o usuário parar de digitar (debounce).
  useEffect(() => {
    if (!q) return;
    const results = filtered.reduce((n, g) => n + g.items.length, 0);
    const id = setTimeout(() => trackSearch(q, results), 800);
    return () => clearTimeout(id);
  }, [q, filtered]);

  // Highlight the chip for whichever section is in view.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActiveCat((en.target as HTMLElement).id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    Object.values(sectionRefs.current).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [filtered]);

  return (
    <>
      <div className="filterbar">
        <div className="wrap">
          <div className="search">
            <i className="ph ph-magnifying-glass" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar produto (ex.: cimento, fio, tinta)…"
              aria-label="Buscar produto"
            />
          </div>
          <div className="chips">
            {CATEGORIES.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className={`chip${activeCat === c.id ? ' on' : ''}`}
                onClick={() => trackCategory(c.id, 'produtos_chip')}
              >
                <i className={`ph ${c.icon}`} />
                {c.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div id="cat-sections">
        {filtered.map(({ cat, items }) => (
          <section
            key={cat.id}
            className="catsec"
            id={cat.id}
            ref={(el) => {
              sectionRefs.current[cat.id] = el;
            }}
          >
            <div className="wrap">
              <div className="catsec-head reveal">
                <span className="catsec-ic"><i className={`ph ${cat.icon}`} /></span>
                <div>
                  <h2>{cat.title}</h2>
                  <p>{cat.desc}</p>
                </div>
              </div>
              <div className="pgrid">
                {items.map((it) => (
                  <article key={it.name} className="pcard reveal">
                    <div className="pthumb">
                      <i className={`ph ${cat.icon}`} />
                      <span>Foto do produto</span>
                    </div>
                    <div className="pbody">
                      <h4>{it.name}</h4>
                      <p>{it.note}</p>
                      <a
                        className="pask"
                        href={askLink(it.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-ga-event="product_whatsapp_click"
                        data-ga-product={it.name}
                        data-ga-category={cat.id}
                      >
                        <i className="ph-fill ph-whatsapp-logo" />
                        Consultar preço
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {isEmpty && (
        <div id="cat-empty" style={{ display: 'block' }}>
          <i className="ph ph-magnifying-glass" style={{ fontSize: '2rem', display: 'block', marginBottom: 10 }} />
          Nenhum produto encontrado. Tente outra busca ou fale com a gente no WhatsApp.
        </div>
      )}
    </>
  );
}
