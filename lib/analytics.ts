/* =====================================================================
   EMPENHO — Google Analytics (GA4) helpers
   ---------------------------------------------------------------------
   Função utilitária central de tracking. Tudo passa por `track()`, que
   é um no-op seguro quando o gtag ainda não carregou ou o ID não foi
   configurado — nunca quebra a página.

   Configure o ID em `.env.local`:
     NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ===================================================================== */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Measurement ID do GA4 (G-XXXXXXXXXX). Vazio => tracking desligado. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? '';

type Params = Record<string, unknown>;

/** Remove chaves nulas/indefinidas para não poluir os relatórios do GA. */
function clean(params: Params): Params {
  return Object.fromEntries(
    Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '')
  );
}

/** Dispara um evento no GA4. No-op seguro fora do browser / sem gtag. */
export function track(event: string, params: Params = {}): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', event, clean(params));
}

/** page_view manual — necessário no App Router (navegação client-side). */
export function trackPageView(path: string, title?: string): void {
  if (!GA_ID || typeof window === 'undefined') return;
  track('page_view', {
    page_path: path,
    page_title: title ?? document.title,
    page_location: window.location.href,
  });
}

/* ----------------------- helpers de conversão ----------------------- */
/* Cliques em links (WhatsApp, tel:, mailto:, redes, "Consultar preço")
   são capturados globalmente pelo ClickTracker — não precisam de helper.
   Os helpers abaixo cobrem interações que NÃO são cliques em <a>. */

/** Envio do formulário de orçamento (lead). */
export function trackLead(formLocation: string, subject?: string): void {
  track('generate_lead', { form_location: formLocation, subject });
}

/* ----------------------- helpers de engajamento --------------------- */

/** Seleção de categoria (cards na home / chips em Produtos). */
export function trackCategory(category: string, source: string): void {
  track('category_select', { category, source });
}

/** Clique em link de navegação (menu desktop / drawer mobile). */
export function trackNav(label: string, isMobile: boolean): void {
  track('nav_click', { link_label: label, is_mobile: isMobile });
}

/** Abertura de uma pergunta no FAQ. */
export function trackFaq(question: string): void {
  track('faq_open', { question });
}

/** Busca dentro do catálogo. */
export function trackSearch(term: string, results: number): void {
  track('search', { search_term: term, results });
}

/** Clique em rede social. */
export function trackSocial(network: string, location: string): void {
  track('social_click', { network, location });
}
