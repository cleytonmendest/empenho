'use client';

/* =====================================================================
   Captura global de cliques — um único listener cobre WhatsApp,
   telefone, e-mail e redes sociais em QUALQUER página, sem precisar
   instrumentar cada link (mantém as páginas como Server Components).

   Contexto extra via atributos no <a>:
     data-ga-event="product_whatsapp_click"   → sobrescreve o evento
     data-ga-location="hero"                  → param `location`
     data-ga-product="Cimento CP-II"          → param `product_name`
     data-ga-category="basico"                → param `category`
     data-ga-label="..."                      → param `label`
   ===================================================================== */

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { track } from '@/lib/analytics';

const RE_WHATSAPP = /wa\.me|api\.whatsapp\.com|whatsapp\.com\/send/i;
const RE_INSTAGRAM = /instagram\.com/i;
const RE_FACEBOOK = /facebook\.com/i;

/** Deriva uma `location` legível a partir da rota atual. */
function locationFromPath(pathname: string): string {
  if (pathname === '/') return 'home';
  return pathname.replace(/^\//, '').replace(/\//g, '_') || 'home';
}

export default function ClickTracker() {
  const pathname = usePathname();

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const el = (e.target as HTMLElement | null)?.closest('a');
      if (!el) return;
      const href = el.getAttribute('href') || '';
      const ds = el.dataset;

      const extra: Record<string, unknown> = {
        page: pathname,
        ...(ds.gaLocation ? { location: ds.gaLocation } : {}),
        ...(ds.gaProduct ? { product_name: ds.gaProduct } : {}),
        ...(ds.gaCategory ? { category: ds.gaCategory } : {}),
        ...(ds.gaLabel ? { label: ds.gaLabel } : {}),
      };

      // Override explícito de evento.
      if (ds.gaEvent) {
        track(ds.gaEvent, extra);
        return;
      }

      if (RE_WHATSAPP.test(href)) {
        track('whatsapp_click', {
          location: ds.gaLocation || locationFromPath(pathname),
          page: pathname,
        });
        return;
      }
      if (href.startsWith('tel:')) {
        track('phone_click', { phone_number: href.slice(4), page: pathname });
        return;
      }
      if (href.startsWith('mailto:')) {
        track('email_click', { email: href.slice(7), page: pathname });
        return;
      }
      if (RE_INSTAGRAM.test(href)) {
        track('social_click', { network: 'instagram', page: pathname });
        return;
      }
      if (RE_FACEBOOK.test(href)) {
        track('social_click', { network: 'facebook', page: pathname });
        return;
      }
    }

    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, [pathname]);

  return null;
}
