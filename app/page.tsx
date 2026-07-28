import Link from 'next/link';
import ImageSlot from '@/components/ImageSlot';
import HeroParallax from '@/components/HeroParallax';
import JsonLd from '@/components/JsonLd';
import { waLink, WA_DEFAULT } from '@/lib/site';
import { localBusinessJsonLd } from '@/lib/seo';
import './home.css';

const wa = waLink(WA_DEFAULT);

const BENEFITS = [
  { icon: 'ph-truck', title: 'Entrega rápida', text: 'Levamos seu material até a obra em Vargem Pequena e região, sem você perder tempo.' },
  { icon: 'ph-credit-card', title: '10x sem juros', text: 'Parcele toda a loja em até 10 vezes sem juros no cartão — e tem desconto à vista.' },
  { icon: 'ph-stack', title: 'Tem de tudo', text: 'Do cimento ao acabamento: hidráulica, elétrica, pisos, tintas, ferramentas e mais.' },
  { icon: 'ph-handshake', title: 'Atendimento próximo', text: 'Gente que entende de obra e te ajuda a comprar certo, sem enrolação. É só chamar.' },
];

const CATS = [
  { id: 'basico', icon: 'ph-stack', title: 'Material básico', desc: 'Cimento, areia, brita, blocos, cal e argamassa.' },
  { id: 'hidraulica', icon: 'ph-drop', title: 'Hidráulica', desc: "Tubos, conexões, registros e caixas d'água." },
  { id: 'eletrica', icon: 'ph-lightning', title: 'Elétrica', desc: 'Fios, cabos, disjuntores, tomadas e iluminação.' },
  { id: 'pisos', icon: 'ph-squares-four', title: 'Pisos & revestimentos', desc: 'Porcelanato, azulejo, rejunte e argamassa colante.' },
  { id: 'tintas', icon: 'ph-paint-roller', title: 'Tintas & acessórios', desc: 'Tintas, massa, vernizes, rolos e pincéis.' },
  { id: 'ferramentas', icon: 'ph-wrench', title: 'Ferramentas & ferragens', desc: 'Manuais, elétricas, parafusos e fechaduras.' },
  { id: 'cobertura', icon: 'ph-house-line', title: 'Telhas & cobertura', desc: 'Telhas, calhas, rufos e impermeabilizantes.' },
  { id: 'banheiro', icon: 'ph-shower', title: 'Banheiro & cozinha', desc: 'Louças, metais, pias, cubas e acessórios.' },
];

const STEPS = [
  { n: '1', title: 'Escolha o material', text: 'Navegue pelas categorias ou mande sua lista pelo WhatsApp. Tem dúvida? A gente ajuda.', arrow: true },
  { n: '2', title: 'Receba o orçamento', text: 'Respondemos rapidinho com preço, formas de pagamento e prazo de entrega.', arrow: true },
  { n: '3', title: 'Entrega ou retirada', text: 'Levamos na sua obra com entrega rápida ou você retira aqui na loja. Você escolhe.', arrow: false },
];

const TESTIMONIALS = [
  { initials: 'JC', name: 'Jorge Carvalho', role: 'Mestre de obras', text: 'Faço minhas compras de obra aqui há anos. Entrega rápida e o pessoal sempre indica o material certo. Loja de confiança.' },
  { initials: 'AM', name: 'Ana Martins', role: 'Cliente — Recreio', text: 'Reformei meu apartamento todo comprando na Empenho. Parcelei em 10x sem juros e recebi tudo em casa no mesmo dia.' },
  { initials: 'RP', name: 'Rogério Pinto', role: 'Pedreiro autônomo', text: 'Atendimento de bairro de verdade. Mando a lista no WhatsApp e já volto com o orçamento. E o cafezinho é ótimo!' },
];

export default function HomePage() {
  return (
    <main className="p-home">
      <JsonLd data={localBusinessJsonLd()} />

      {/* ============ HERO ============ */}
      <section className="hero">
        <HeroParallax />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="wrap hero-inner">
          <div className="hero-copy reveal">
            <span className="pill">
              <span className="dot" />
              Atendendo a região desde 1999
            </span>
            <h1>
              Tudo para a sua obra, com o <em>atendimento de bairro</em> que você confia.
            </h1>
            <p className="lead">
              Do alicerce ao acabamento, a Empenho tem o material certo, preço justo e entrega rápida
              em Vargem Pequena e região. Faça seu orçamento agora pelo WhatsApp.
            </p>
            <div className="hero-cta">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa" data-ga-location="home_hero">
                <i className="ph-fill ph-whatsapp-logo" />
                Pedir orçamento
              </a>
              <Link href="/produtos" className="btn btn-ghost">
                Ver produtos <i className="ph ph-arrow-right" />
              </Link>
            </div>
            <div className="hero-trust">
              <div className="ti"><b>25+</b><span>anos na região</span></div>
              <div className="ti"><b>10x</b><span>sem juros na loja</span></div>
              <div className="ti"><b>Entrega</b><span>rápida no bairro</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ REGION STRIP ============ */}
      <section className="strip">
        <div className="wrap">
          <span className="lab"><i className="ph-fill ph-map-pin" />Entregamos em</span>
          <div className="regs">
            <span>Vargem Pequena</span><span>Vargem Grande</span><span>Recreio</span>
            <span>Barra da Tijuca</span><span>Curicica</span><span>Camorim</span>
          </div>
        </div>
      </section>

      {/* ============ BENEFITS ============ */}
      <section className="benefits">
        <div className="wrap">
          <div className="ben-grid">
            {BENEFITS.map((b) => (
              <article key={b.title} className="ben reveal">
                <span className="ic"><i className={`ph ${b.icon}`} /></span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CATEGORIES ============ */}
      <section className="cats" id="categorias">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow center">Nossos produtos</span>
            <h2>Categorias para todas as etapas da obra</h2>
            <p>
              Reunimos tudo o que a sua construção ou reforma precisa em um só lugar. Não achou? É só
              perguntar — provavelmente a gente tem.
            </p>
          </div>
          <div className="cat-grid">
            {CATS.map((c) => (
              <Link key={c.id} href={`/produtos#${c.id}`} className="cat reveal">
                <span className="ic"><i className={`ph ${c.icon}`} /></span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </Link>
            ))}
          </div>
          <div className="cats-foot reveal">
            <Link href="/produtos" className="btn btn-primary">
              <i className="ph ph-squares-four" />Ver catálogo completo
            </Link>
          </div>
        </div>
      </section>

      {/* ============ ABOUT PREVIEW ============ */}
      <section className="about" id="sobre">
        <div className="wrap about-grid">
          <div className="about-visual reveal">
            <div className="stack">
              <ImageSlot className="tall" placeholder="Interior da loja / prateleiras" />
              <ImageSlot className="short" placeholder="Equipe / balcão de atendimento" />
            </div>
            <div className="badge-card">
              <div className="b"><b>1999</b><span>desde a fundação</span></div>
              <div className="sep" />
              <div className="b"><b>Família</b><span>negócio do bairro</span></div>
            </div>
          </div>
          <div className="about-copy reveal">
            <span className="eyebrow">Quem somos</span>
            <h2>Uma loja de bairro que cresceu junto com a região</h2>
            <p>
              A Empenho nasceu em 1999 com um propósito simples: oferecer material de construção de
              qualidade, com preço honesto e o atendimento de quem conhece cada cliente pelo nome.
            </p>
            <p>
              Mais de duas décadas depois, seguimos sendo a loja de confiança de pedreiros, mestres de
              obra e famílias que estão construindo o seu sonho aqui na Vargem.
            </p>
            <div className="feat-list">
              <div className="feat">
                <span className="ck"><i className="ph-fill ph-check" /></span>
                <div><b>Quem entende de obra te atende</b><span>Indicamos o material certo para cada etapa.</span></div>
              </div>
              <div className="feat">
                <span className="ck"><i className="ph-fill ph-check" /></span>
                <div><b>Preço de loja de bairro</b><span>Condições justas e parcelamento sem juros.</span></div>
              </div>
              <div className="feat">
                <span className="ck"><i className="ph-fill ph-check" /></span>
                <div><b>Perto de você</b><span>E ainda servimos o melhor cafezinho da região. ☕</span></div>
              </div>
            </div>
            <Link href="/quem-somos" className="btn btn-primary">
              <i className="ph ph-arrow-right" />Conhecer a Empenho
            </Link>
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="how">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow center">Como comprar</span>
            <h2>Fazer seu pedido é rápido e sem complicação</h2>
            <p>Sem cadastro, sem espera. Três passos e o seu material está a caminho da obra.</p>
          </div>
          <div className="step-grid">
            {STEPS.map((s) => (
              <article key={s.n} className="step reveal">
                <span className="n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {s.arrow && <i className="ph ph-arrow-right arr" />}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="testi">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow center">Quem compra, indica</span>
            <h2>A confiança de quem constrói na região</h2>
            <p>Clientes, pedreiros e mestres de obra que fazem da Empenho a loja deles.</p>
          </div>
          <div className="testi-grid">
            {TESTIMONIALS.map((t) => (
              <article key={t.name} className="tcard reveal">
                <div className="stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <i key={i} className="ph-fill ph-star" />
                  ))}
                </div>
                <p>&quot;{t.text}&quot;</p>
                <div className="tperson">
                  <span className="avi">{t.initials}</span>
                  <div><b>{t.name}</b><span>{t.role}</span></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA BAND ============ */}
      <section className="ctaband">
        <div className="wrap">
          <div className="inner reveal">
            <div className="cta-grid">
              <div>
                <h2>Manda a lista da sua obra que a gente faz o orçamento.</h2>
                <span className="coffee">
                  <i className="ph-fill ph-coffee" />E quando passar na loja, o cafezinho é por nossa conta.
                </span>
              </div>
              <div className="cta-actions">
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-block" data-ga-location="home_cta_band">
                  <i className="ph-fill ph-whatsapp-logo" />Falar no WhatsApp
                </a>
                <a href="tel:+552133871132" className="btn btn-light btn-block">
                  <i className="ph-fill ph-phone" />(21) 3387-1132
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CONTACT PREVIEW ============ */}
      <section className="contactp" id="contato">
        <div className="wrap cp-grid">
          <div className="reveal">
            <span className="eyebrow">Onde estamos</span>
            <h2 style={{ fontSize: 'clamp(1.9rem,3.2vw,2.4rem)' }}>
              Venha tomar um café e conferir de perto
            </h2>
            <div className="contact-rows">
              <div className="crow">
                <span className="ic"><i className="ph-fill ph-map-pin" /></span>
                <div><b>Estrada dos Bandeirantes, 11.219</b><span>Vargem Pequena — Rio de Janeiro, RJ</span></div>
              </div>
              <div className="crow">
                <span className="ic"><i className="ph-fill ph-phone" /></span>
                <div><b>(21) 3387-1132 · (21) 2442-6796</b><span>WhatsApp (21) 97045-4147</span></div>
              </div>
              <div className="crow">
                <span className="ic"><i className="ph-fill ph-clock" /></span>
                <div><b>Seg a Sex 7h–18h · Sáb e feriados 7h–14h</b><span>Horário da loja</span></div>
              </div>
            </div>
            <Link href="/contato" className="btn btn-primary">
              <i className="ph ph-arrow-right" />Ver contato e rotas
            </Link>
          </div>
          <div className="map-embed reveal">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=-43.515%2C-22.985%2C-43.475%2C-22.965&layer=mapnik&marker=-22.975%2C-43.495"
              loading="lazy"
              title="Mapa da loja Empenho"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
