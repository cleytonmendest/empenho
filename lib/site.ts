/* =====================================================================
   EMPENHO — contact constants (single source of truth)
   ===================================================================== */

export const SITE = {
  /** Domínio canônico (usado em metadata, sitemap e dados estruturados). */
  url: 'https://empenhoconstrucao.com.br',
  name: 'Empenho Materiais de Construção',
  founded: '1999',

  waNumber: '5521970454147', // E.164 (sem +)
  waDisplay: '(21) 97045-4147',
  phone1: '(21) 3387-1132',
  phone1Tel: '+552133871132',
  phone2: '(21) 2442-6796',
  phone2Tel: '+552124426796',
  email: 'empenhoconstrucao@hotmail.com',

  address: 'Estrada dos Bandeirantes, 11.215 — Vargem Pequena, Rio de Janeiro – RJ',
  // Componentes do endereço para schema.org/PostalAddress.
  street: 'Estrada dos Bandeirantes, 11.215',
  locality: 'Vargem Pequena',
  region: 'RJ',
  postalCode: '22783-115', // * confirmar com a loja
  country: 'BR',
  geo: { lat: -22.975, lng: -43.495 }, // * coordenadas aproximadas

  instagram: 'https://instagram.com/empenhoferragens',
  facebook: 'https://facebook.com/empenhoferragens',

  /** Bairros atendidos — usados em areaServed e textos. */
  areaServed: [
    'Vargem Pequena',
    'Vargem Grande',
    'Recreio dos Bandeirantes',
    'Barra da Tijuca',
    'Curicica',
    'Camorim',
  ],
} as const;

/** Build a wa.me link, optionally pre-filling a message. */
export function waLink(msg?: string): string {
  return `https://wa.me/${SITE.waNumber}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;
}

/** The default "quero um orçamento" message used across CTAs. */
export const WA_DEFAULT = 'Olá, Empenho! Gostaria de um orçamento.';
