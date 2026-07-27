import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import RevealController from '@/components/RevealController';
import Analytics from '@/components/Analytics';
import ClickTracker from '@/components/ClickTracker';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/lib/site';
import { webSiteJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Empenho — Materiais de Construção em Vargem Pequena, RJ',
    template: '%s — Empenho Materiais de Construção',
  },
  description:
    'Desde 1999 em Vargem Pequena. Material básico, hidráulica, elétrica, pisos, tintas e ferramentas com entrega rápida na região. Faça seu orçamento pelo WhatsApp.',
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: '/' },
  verification: {
    google: 'uEdC7iAPbdZRyO16onKGGgk5MwLhX_e7Y13kqiZL_XI',
  },
  keywords: [
    'material de construção Vargem Pequena',
    'loja de construção Rio de Janeiro',
    'materiais de construção RJ',
    'cimento areia brita',
    'hidráulica elétrica tintas',
    'ferragens Vargem Pequena',
    'entrega de material de construção',
    'Empenho materiais de construção',
  ],
  category: 'business',
  formatDetection: { telephone: true, address: true, email: true },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE.url,
    siteName: SITE.name,
    title: 'Empenho — Materiais de Construção em Vargem Pequena, RJ',
    description:
      'Desde 1999 em Vargem Pequena. Tudo para a sua obra com entrega rápida na região e orçamento pelo WhatsApp.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Empenho — Materiais de Construção em Vargem Pequena, RJ',
    description:
      'Desde 1999 em Vargem Pequena. Tudo para a sua obra com entrega rápida na região e orçamento pelo WhatsApp.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&family=Archivo:wght@400;500;600;700;800&family=Oswald:wght@400;500;600;700&family=Work+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/regular/style.css"
        />
        <link
          rel="stylesheet"
          href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/fill/style.css"
        />
      </head>
      <body>
        <JsonLd data={webSiteJsonLd()} />
        <Header />
        {children}
        <Footer />
        <FloatingWhatsApp />
        <RevealController />
        <ClickTracker />
        <Analytics />
      </body>
    </html>
  );
}
