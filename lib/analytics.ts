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

export type WaLocation =
  | 'fab'
  | 'header'
  | 'header_drawer'
  | 'footer'
  | 'hero'
  | 'cta_band'
  | 'sidebar'
  | 'contato'
  | 'produtos'
  | 'quem_somos'
  | string;

/** Clique em qualquer CTA de WhatsApp. */
export function trackWhatsApp(location: WaLocation, messageType = 'orcamento'): void {
  track('whatsapp_click', { location, message_type: messageType });
}

/** Clique no "Consultar preço" de um produto específico. */
export function trackProductWhatsApp(productName: string, category: string): void {
  track('product_whatsapp_click', { product_name: productName, category });
}

/** Envio do formulário de orçamento (lead). */
export function trackLead(formLocation: string, subject?: string): void {
  track('generate_lead', { form_location: formLocation, subject });
}

/** Clique em um número de telefone (tel:). */
export function trackPhone(phone: string): void {
  track('phone_click', { phone_number: phone });
}

/** Clique em e-mail (mailto:). */
export function trackEmail(email: string): void {
  track('email_click', { email });
}

/* ----------------------- helpers de engajamento --------------------- */

/** CTA genérico que não é WhatsApp (ex.: "Ver produtos"). */
export function trackCta(text: string, location: string): void {
  track('cta_click', { cta_text: text, location });
}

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
