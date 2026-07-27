'use client';

/* =====================================================================
   Carrega o GA4 (via @next/third-parties) e dispara page_view a cada
   troca de rota — o App Router não recarrega a página, então o
   page_view automático só cobre o primeiro acesso.
   ===================================================================== */

import { GoogleAnalytics } from '@next/third-parties/google';
import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef } from 'react';
import { GA_ID, trackPageView } from '@/lib/analytics';

function PageViews() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // O primeiro page_view é enviado automaticamente pelo GoogleAnalytics.
  const skipFirst = useRef(true);

  useEffect(() => {
    if (skipFirst.current) {
      skipFirst.current = false;
      return;
    }
    const qs = searchParams.toString();
    trackPageView(pathname + (qs ? `?${qs}` : ''));
  }, [pathname, searchParams]);

  return null;
}

export default function Analytics() {
  if (!GA_ID) return null;
  return (
    <>
      <GoogleAnalytics gaId={GA_ID} />
      {/* useSearchParams exige um boundary de Suspense no App Router. */}
      <Suspense fallback={null}>
        <PageViews />
      </Suspense>
    </>
  );
}
