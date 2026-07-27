import type { Metadata } from 'next';
import Link from 'next/link';
import ImageSlot from '@/components/ImageSlot';
import JsonLd from '@/components/JsonLd';
import { waLink, WA_DEFAULT } from '@/lib/site';
import { breadcrumbJsonLd } from '@/lib/seo';
import './quem-somos.css';

export const metadata: Metadata = {
  title: 'Quem somos',
  description:
    'A história da Empenho: uma loja de bairro de materiais de construção em Vargem Pequena, RJ, desde 1999.',
  alternates: { canonical: '/quem-somos' },
  openGraph: {
    title: 'Quem somos — Empenho Materiais de Construção',
    description:
      'A história da Empenho: uma loja de bairro de materiais de construção em Vargem Pequena, RJ, desde 1999.',
    url: '/quem-somos',
  },
};

const breadcrumb = breadcrumbJsonLd([
  { name: 'Início', path: '/' },
  { name: 'Quem somos', path: '/quem-somos' },
]);

const wa = waLink(WA_DEFAULT);

const VALUES = [
  { icon: 'ph-handshake', title: 'Confiança', text: 'Relação de anos com clientes, pedreiros e mestres de obra da região.' },
  { icon: 'ph-tag', title: 'Preço justo', text: 'Condições honestas, parcelamento sem juros e desconto à vista.' },
  { icon: 'ph-chats-circle', title: 'Atendimento próximo', text: 'Quem entende de obra te orienta a comprar certo, sem enrolação.' },
  { icon: 'ph-stack', title: 'Variedade', text: 'Do básico ao acabamento, tudo o que a sua obra precisa em um lugar.' },
];

const TIMELINE = [
  { icon: 'ph-flag', yr: '1999', title: 'O começo', text: 'A Empenho abre as portas em Vargem Pequena como uma pequena loja de ferragens e materiais básicos.' },
  { icon: 'ph-arrows-out', yr: 'Anos 2000', title: 'Crescimento com o bairro', text: 'Ampliamos o mix de produtos e nos tornamos a loja de confiança para reformas e construções da região.' },
  { icon: 'ph-truck', yr: 'Hoje', title: 'Entrega rápida & atendimento completo', text: 'Entrega própria na região, parcelamento em 10x sem juros e atendimento pelo WhatsApp. O mesmo empenho de sempre.' },
];

const STATS = [
  { b: '25+', s: 'anos de história' },
  { b: '6', s: 'bairros atendidos' },
  { b: '10x', s: 'sem juros na loja' },
  { b: '☕', s: 'melhor café da região' },
];

export default function QuemSomosPage() {
  return (
    <main className="p-quem">
      <JsonLd data={breadcrumb} />

      <section className="phero">
        <div className="wrap">
          <div className="crumb reveal">
            <Link href="/">Início</Link>
            <i className="ph ph-caret-right" />
            <span>Quem somos</span>
          </div>
          <h1 className="reveal">
            Uma loja de bairro construída com a confiança de quem ergue a região.
          </h1>
          <p className="reveal">
            Desde 1999, a Empenho é parte da história das obras em Vargem Pequena. Conheça quem está
            por trás do balcão.
          </p>
        </div>
      </section>

      <section className="story">
        <div className="wrap story-grid">
          <div className="reveal">
            <span className="eyebrow">Nossa história</span>
            <h2>Começamos pequenos, com um propósito grande</h2>
            <p>
              A Empenho abriu as portas em 1999 com uma ideia simples e teimosa: ser a loja onde o
              cliente é tratado pelo nome e sai com o material certo na mão. Naquela época, era uma
              loja modesta — mas o atendimento já era o nosso maior diferencial.
            </p>
            <p>
              Ao longo de mais de duas décadas, crescemos junto com o bairro. Ampliamos o estoque,
              montamos entrega própria e passamos a atender de pequenas reformas a obras inteiras. O
              que não mudou foi o jeito: honesto, próximo e sempre com um cafezinho à disposição.
            </p>
            <p>
              Hoje somos referência em materiais de construção na Vargem e região — e seguimos com o
              mesmo empenho do primeiro dia. Está no nome.
            </p>
            <div className="sign">
              Equipe Empenho<span>Vargem Pequena, Rio de Janeiro</span>
            </div>
          </div>
          <div className="story-visual reveal">
            <div className="stack">
              <ImageSlot className="tall" placeholder="Fachada da loja" />
              <ImageSlot className="short" placeholder="Atendimento no balcão" />
            </div>
            <div className="yr-badge">
              <b>1999</b>
              <span>DESDE</span>
            </div>
          </div>
        </div>
      </section>

      <section className="values">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow center">No que acreditamos</span>
            <h2>Os valores que sustentam a Empenho</h2>
            <p>Mais do que vender material, a gente ajuda o cliente a construir bem — do começo ao fim.</p>
          </div>
          <div className="val-grid">
            {VALUES.map((v) => (
              <article key={v.title} className="val reveal">
                <span className="ic"><i className={`ph ${v.icon}`} /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="timeline">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow center">Nossa trajetória</span>
            <h2>Mais de 25 anos ao lado de quem constrói</h2>
          </div>
          <div className="tl">
            {TIMELINE.map((t) => (
              <div key={t.yr} className="tl-item reveal">
                <span className="dot"><i className={`ph-fill ${t.icon}`} /></span>
                <div className="yr">{t.yr}</div>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="statband">
        <div className="wrap stat-grid">
          {STATS.map((s) => (
            <div key={s.s} className="stat reveal">
              <b>{s.b}</b>
              <span>{s.s}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="ctaband">
        <div className="wrap">
          <div className="inner reveal">
            <h2>Vem fazer parte dessa história</h2>
            <p>
              Seja para uma pequena reforma ou uma obra inteira, a Empenho está aqui para ajudar.
              Mande sua lista que a gente cuida do resto.
            </p>
            <div className="acts">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa" data-ga-location="quem_somos_cta">
                <i className="ph-fill ph-whatsapp-logo" />Pedir orçamento
              </a>
              <Link href="/produtos" className="btn btn-ghost">
                Ver produtos <i className="ph ph-arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
