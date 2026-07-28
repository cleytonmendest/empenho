import Link from 'next/link';
import BrandMark from './BrandMark';
import { SITE, waLink } from '@/lib/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <div className="brand">
              <BrandMark />
              <span className="bt">
                <b>EMPENHO</b>
                <small>Materiais de Construção</small>
              </span>
            </div>
            <p>
              Materiais de construção desde 1999 em Vargem Pequena. Atendimento de bairro, entrega
              rápida e o material certo para a sua obra.
            </p>
            <div className="socials">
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
          <div className="foot-col">
            <h4>Produtos</h4>
            <Link href="/produtos#basico">Material básico</Link>
            <Link href="/produtos#hidraulica">Hidráulica</Link>
            <Link href="/produtos#eletrica">Elétrica</Link>
            <Link href="/produtos#tintas">Tintas</Link>
            <Link href="/produtos#ferramentas">Ferramentas</Link>
          </div>
          <div className="foot-col">
            <h4>A loja</h4>
            <Link href="/quem-somos">Quem somos</Link>
            <Link href="/produtos">Catálogo</Link>
            <Link href="/contato">Contato</Link>
            <Link href="/contato#faq">Dúvidas</Link>
          </div>
          <div className="foot-col">
            <h4>Contato</h4>
            <a href={waLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp {SITE.waDisplay}
            </a>
            <a href="tel:+552133871132">{SITE.phone1}</a>
            <span className="fl">Estr. dos Bandeirantes, 11.219</span>
            <span className="fl">Vargem Pequena — RJ</span>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {year} Empenho Materiais de Construção. Todos os direitos reservados.</span>
          <span>Seg–Sex 7h–18h · Sáb e feriados 7h–14h</span>
        </div>
      </div>
    </footer>
  );
}
