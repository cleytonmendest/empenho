import type { Metadata } from 'next';
import Link from 'next/link';
import QuoteForm from '@/components/QuoteForm';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { SITE, waLink, WA_DEFAULT } from '@/lib/site';
import { breadcrumbJsonLd, faqJsonLd, localBusinessJsonLd } from '@/lib/seo';
import { FAQ } from '@/lib/faq';
import './contato.css';

export const metadata: Metadata = {
  title: 'Contato',
  description:
    'Fale com a Empenho Materiais de Construção em Vargem Pequena, RJ. WhatsApp, telefone, endereço, horário e orçamento online.',
  alternates: { canonical: '/contato' },
  openGraph: {
    title: 'Contato — Empenho Materiais de Construção',
    description:
      'Fale com a Empenho em Vargem Pequena, RJ. WhatsApp, telefone, endereço, horário e orçamento online.',
    url: '/contato',
  },
};

const contatoJsonLd = [
  localBusinessJsonLd(),
  faqJsonLd(FAQ),
  breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'Contato', path: '/contato' },
  ]),
];

export default function ContatoPage() {
  return (
    <main className="p-contato">
      <JsonLd data={contatoJsonLd} />

      <section className="phero">
        <div className="wrap">
          <div className="crumb reveal">
            <Link href="/">Início</Link>
            <i className="ph ph-caret-right" />
            <span>Contato</span>
          </div>
          <h1 className="reveal">Vamos falar sobre a sua obra?</h1>
          <p className="reveal">
            Estamos pertinho de você, em Vargem Pequena. Chame no WhatsApp, ligue ou venha tomar um
            café na loja — o jeito que for melhor pra você.
          </p>
        </div>
      </section>

      <section className="contact">
        <div className="wrap contact-grid">
          <div className="ci-card reveal">
            <h2>Fale com a gente</h2>
            <p>Atendimento de segunda a sábado. Respondemos rapidinho.</p>
            <div className="contact-rows">
              <a className="crow wa" href={waLink(WA_DEFAULT)} target="_blank" rel="noopener noreferrer" data-ga-location="contato_card">
                <span className="ic"><i className="ph-fill ph-whatsapp-logo" /></span>
                <span><b>(21) 97045-4147</b><span>WhatsApp — a forma mais rápida</span></span>
              </a>
              <a className="crow" href="tel:+552133871132">
                <span className="ic"><i className="ph-fill ph-phone" /></span>
                <span><b>(21) 3387-1132 · (21) 2442-6796</b><span>Telefones da loja</span></span>
              </a>
              <a className="crow" href={`mailto:${SITE.email}`}>
                <span className="ic"><i className="ph-fill ph-envelope-simple" /></span>
                <span><b>{SITE.email}</b><span>E-mail</span></span>
              </a>
              <a
                className="crow"
                href="https://www.openstreetmap.org/?mlat=-22.975&mlon=-43.495#map=15/-22.975/-43.495"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="ic"><i className="ph-fill ph-map-pin" /></span>
                <span><b>Estrada dos Bandeirantes, 11.219</b><span>Vargem Pequena — Rio de Janeiro, RJ</span></span>
              </a>
              <div className="crow">
                <span className="ic"><i className="ph-fill ph-clock" /></span>
                <span><b>Seg a Sex 7h–18h · Sáb e feriados 7h–14h</b><span>Horário de funcionamento</span></span>
              </div>
            </div>
            <div className="ci-socials">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i className="ph-fill ph-instagram-logo" />
              </a>
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <i className="ph-fill ph-facebook-logo" />
              </a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <i className="ph-fill ph-whatsapp-logo" />
              </a>
            </div>
          </div>

          <QuoteForm />
        </div>
      </section>

      <section className="mapwrap">
        <div className="wrap">
          <div className="mapfull reveal">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=-43.520%2C-22.988%2C-43.470%2C-22.962&layer=mapnik&marker=-22.975%2C-43.495"
              loading="lazy"
              title="Mapa da loja Empenho"
            />
          </div>
        </div>
      </section>

      <section className="faq" id="faq">
        <div className="wrap faq-grid">
          <div className="faq-aside reveal">
            <span className="eyebrow">Dúvidas frequentes</span>
            <h2>A gente responde</h2>
            <p>As perguntas que mais ouvimos no balcão. Não achou a sua? Chama no WhatsApp.</p>
            <a
              href={waLink('Olá, Empenho! Tenho uma dúvida.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa"
              data-ga-location="contato_faq"
            >
              <i className="ph-fill ph-whatsapp-logo" />Tirar dúvida agora
            </a>
          </div>
          <Faq />
        </div>
      </section>
    </main>
  );
}
