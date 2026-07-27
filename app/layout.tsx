import type { Metadata } from 'next';
import { Sora, Manrope } from 'next/font/google';
import './globals.css';
// Ícones Phosphor auto-hospedados (antes vinham do CDN unpkg).
import '@phosphor-icons/web/regular';
import '@phosphor-icons/web/fill';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import RevealController from '@/components/RevealController';
import Analytics from '@/components/Analytics';
import ClickTracker from '@/components/ClickTracker';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/lib/site';
import { webSiteJsonLd } from '@/lib/seo';

// Fontes auto-hospedadas via next/font (antes vinham do Google Fonts CDN).
// Expostas como variáveis CSS consumidas por --font-head / --font-body.
const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sora',
  display: 'swap',
});
const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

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
    <html lang="pt-BR" className={`${sora.variable} ${manrope.variable}`}>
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
