'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import BrandMark from './BrandMark';
import { waLink, WA_DEFAULT } from '@/lib/site';
import { trackNav } from '@/lib/analytics';

const NAV = [
  { href: '/', label: 'Início' },
  { href: '/produtos', label: 'Produtos' },
  { href: '/quem-somos', label: 'Quem somos' },
  { href: '/contato', label: 'Contato' },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the drawer whenever the route changes.
  useEffect(() => setDrawerOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  // On the home page the header sits over the dark hero banner until the user
  // scrolls — switch to light text/logo so it stays readable.
  const overHero = pathname === '/' && !scrolled;
  const headerClass = [scrolled ? 'scrolled' : '', overHero ? 'over-hero' : '']
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <>
      <header id="header" className={headerClass}>
        <div className="wrap nav">
          <Link href="/" className="brand" aria-label="Empenho — início">
            <BrandMark />
            <span className="bt">
              <b>EMPENHO</b>
              <small>Materiais de Construção</small>
            </span>
          </Link>
          <nav className="navlinks">
            {NAV.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={isActive(l.href) ? 'active' : undefined}
                onClick={() => trackNav(l.label, false)}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="nav-cta">
            <a href={waLink(WA_DEFAULT)} target="_blank" rel="noopener noreferrer" className="btn btn-wa" data-ga-location="header">
              <i className="ph-fill ph-whatsapp-logo" />
              Orçamento no WhatsApp
            </a>
            <button className="menu-btn" aria-label="Abrir menu" onClick={() => setDrawerOpen(true)}>
              <i className="ph ph-list" />
            </button>
          </div>
        </div>
      </header>

      <div className={`drawer${drawerOpen ? ' open' : ''}`} onClick={(e) => {
        if (e.target === e.currentTarget) setDrawerOpen(false);
      }}>
        <div className="drawer-panel">
          <button className="drawer-close" aria-label="Fechar menu" onClick={() => setDrawerOpen(false)}>
            <i className="ph ph-x" />
          </button>
          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => {
                trackNav(l.label, true);
                setDrawerOpen(false);
              }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={waLink(WA_DEFAULT)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa"
            data-ga-location="header_drawer"
            style={{ justifyContent: 'center', marginTop: 14 }}
          >
            <i className="ph-fill ph-whatsapp-logo" />
            Orçamento no WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
