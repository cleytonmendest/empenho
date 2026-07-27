import type { Metadata } from 'next';
import Link from 'next/link';
import Catalog from '@/components/Catalog';
import { waLink } from '@/lib/site';
import './produtos.css';

export const metadata: Metadata = {
  title: 'Produtos',
  description:
    'Catálogo de materiais de construção da Empenho: material básico, hidráulica, elétrica, pisos, tintas, ferramentas, cobertura, banheiro e cozinha.',
};

export default function ProdutosPage() {
  return (
    <main className="p-produtos">
      <section className="phero">
        <div className="wrap">
          <div className="crumb reveal">
            <Link href="/">Início</Link>
            <i className="ph ph-caret-right" />
            <span>Produtos</span>
          </div>
          <h1 className="reveal">Tudo para a sua obra, do alicerce ao acabamento.</h1>
          <p className="reveal">
            Navegue pelas categorias abaixo. Achou o que precisa? É só clicar em{' '}
            <b>Consultar preço</b> que a gente responde no WhatsApp com valor, disponibilidade e prazo
            de entrega.
          </p>
        </div>
      </section>

      <Catalog />

      <section className="helpband">
        <div className="wrap">
          <div className="inner reveal">
            <div>
              <h2>Não achou o que procura?</h2>
              <p>
                Nosso estoque é grande e nem tudo cabe aqui. Manda a lista da sua obra no WhatsApp que
                a gente confere na hora e te passa o orçamento.
              </p>
            </div>
            <div className="acts">
              <a
                href={waLink('Olá, Empenho! Tenho uma lista de materiais para orçamento.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa btn-block"
                data-ga-location="produtos_lista"
              >
                <i className="ph-fill ph-whatsapp-logo" />Enviar minha lista
              </a>
              <a href="tel:+552133871132" className="btn btn-ghost btn-block">
                <i className="ph ph-phone" />(21) 3387-1132
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
