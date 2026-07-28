/* =====================================================================
   EMPENHO — dados estruturados (JSON-LD) e helpers de SEO.
   schema.org via https://schema.org — foco em busca local.
   ===================================================================== */

import { SITE } from './site';

const ID_BUSINESS = `${SITE.url}/#loja`;
const ID_WEBSITE = `${SITE.url}/#site`;

/** Endereço postal reutilizável. */
const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: SITE.street,
  addressLocality: SITE.locality,
  addressRegion: SITE.region,
  postalCode: SITE.postalCode,
  addressCountry: SITE.country,
};

/** Horário de funcionamento (Seg–Sex 7h–18h, Sáb 7h–14h).
   Feriados (também 7h–14h) não têm dayOfWeek padrão em schema.org, então
   ficam só no texto exibido, não nos dados estruturados. */
const openingHours = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '07:00',
    closes: '18:00',
  },
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: 'Saturday',
    opens: '07:00',
    closes: '14:00',
  },
];

/**
 * LocalBusiness (HardwareStore) — o dado estruturado mais importante para
 * uma loja de bairro. Renderizado na home e na página de contato.
 */
export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HardwareStore',
    '@id': ID_BUSINESS,
    name: SITE.name,
    description:
      'Loja de materiais de construção em Vargem Pequena, RJ, desde 1999. Material básico, hidráulica, elétrica, pisos, tintas e ferramentas com entrega rápida na região.',
    url: SITE.url,
    telephone: SITE.phone1Tel,
    email: SITE.email,
    image: `${SITE.url}/opengraph-image`,
    logo: `${SITE.url}/icon.svg`,
    priceRange: '$$',
    currenciesAccepted: 'BRL',
    paymentAccepted: 'Dinheiro, PIX, Cartão de débito, Cartão de crédito',
    foundingDate: SITE.founded,
    address: postalAddress,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    hasMap: `https://www.openstreetmap.org/?mlat=${SITE.geo.lat}&mlon=${SITE.geo.lng}#map=16/${SITE.geo.lat}/${SITE.geo.lng}`,
    openingHoursSpecification: openingHours,
    areaServed: SITE.areaServed.map((name) => ({ '@type': 'Place', name })),
    sameAs: [SITE.instagram, SITE.facebook, `https://wa.me/${SITE.waNumber}`],
  };
}

/** WebSite — habilita o nome do site e a sitelinks search box no Google. */
export function webSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': ID_WEBSITE,
    url: SITE.url,
    name: SITE.name,
    inLanguage: 'pt-BR',
    publisher: { '@id': ID_BUSINESS },
  };
}

/** BreadcrumbList para páginas internas. */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}

/** FAQPage — elegível para rich results de perguntas frequentes. */
export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}
