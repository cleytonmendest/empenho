# Empenho — Materiais de Construção

Site institucional (Next.js 14, App Router, TypeScript) recriado a partir do
design do Claude Design. Loja de bairro em Vargem Pequena, RJ, desde 1999 —
identidade terracota/tijolo, CTA principal no WhatsApp, catálogo sem carrinho.

## Rodando

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
npm run start    # serve o build
```

## Estrutura

```
app/
  layout.tsx            # header, footer, FAB, fontes (Sora/Manrope) e ícones Phosphor
  globals.css           # design system compartilhado (cores, botões, header, footer…)
  page.tsx + home.css   # Início
  produtos/             # Catálogo (busca + chips), CSS escopado em .p-produtos
  quem-somos/           # História, valores, linha do tempo
  contato/              # Contatos, formulário WhatsApp, mapa, FAQ
components/
  Header.tsx            # nav fixa + drawer mobile (client)
  Footer.tsx, FloatingWhatsApp.tsx, BrandMark.tsx
  RevealController.tsx  # animação reveal-on-scroll (client)
  Catalog.tsx           # grade de produtos com busca e chips ativos (client)
  QuoteForm.tsx, Faq.tsx
  ImageSlot.tsx         # placeholder de imagem — passe `src` p/ usar foto real
lib/
  site.ts               # contatos (WhatsApp, telefones, endereço) — fonte única
  catalog.ts            # categorias e produtos — edite à vontade
```

> O CSS de cada página vem do protótipo original, com seletores escopados sob
> uma classe de página (`.p-home`, `.p-produtos`, etc.) para evitar colisões
> globais. O sistema compartilhado fica em `app/globals.css`.

## Personalização

- **Contatos:** `lib/site.ts` (WhatsApp, telefones, e-mail, endereço, redes).
- **Produtos/categorias:** `lib/catalog.ts`.
- **Cores/tipografia:** variáveis CSS no topo de `app/globals.css` (`--acc-*`,
  `--font-head`, `--font-body`). A paleta padrão é Terracota.
- **Fotos:** os blocos `<ImageSlot>` mostram placeholders. Para colocar fotos
  reais, passe `src` (ex.: `<ImageSlot src="/loja.jpg" alt="Fachada" />`) e
  coloque as imagens em `public/`.

## SEO

- **Metadata** por página (`title`, `description`, `canonical`, Open Graph e
  Twitter) via a API de `metadata` do App Router. Base em `app/layout.tsx`,
  sobrescrita em cada página. Domínio canônico: `SITE.url` em `lib/site.ts`.
- **Dados estruturados (JSON-LD)** em `lib/seo.ts`, injetados pelo componente
  `components/JsonLd.tsx`:
  - `WebSite` — em todas as páginas (layout).
  - `HardwareStore` (LocalBusiness) — home e contato, com endereço, geo,
    horário, formas de pagamento, bairros atendidos e redes sociais.
  - `BreadcrumbList` — quem-somos e contato.
  - `FAQPage` — contato (elegível para rich results); fonte em `lib/faq.ts`.
- **`app/sitemap.ts`** → `/sitemap.xml` e **`app/robots.ts`** → `/robots.txt`.
- **Imagem social** gerada em `app/opengraph-image.tsx` (`next/og`, 1200×630,
  runtime edge) e **favicon** em `app/icon.svg`.

Valide os dados estruturados no [Rich Results Test](https://search.google.com/test/rich-results)
depois do deploy.

## Pontos a confirmar com a loja

- Coordenadas exatas (`geo` em `lib/site.ts` ainda é aproximado — afeta o
  LocalBusiness JSON-LD e a busca local; o CEP e o horário já estão confirmados).
- Domínio de produção (`SITE.url`) — confirme antes de gerar sitemap/canonical.
- Logo oficial (o atual é uma marca de "tijolinhos" como placeholder).
- Fotos: o hero usa o gradiente da marca (sem foto). A fachada otimizada está
  em `public/hero-loja.jpg` (recortada acima do carro) e a original completa em
  `public/fachada-original.jpg`, prontas para entrar numa seção dedicada da
  página. Faltam fotos de interior/produtos para os blocos `<ImageSlot>`.

## Notas

- Ícones via [Phosphor Icons](https://phosphoricons.com) (pacote `@phosphor-icons/web`,
  auto-hospedado) e fontes Sora/Manrope via `next/font/google` (auto-hospedadas) —
  ambos importados em `app/layout.tsx`. Sem dependência de CDN externo em runtime.
- Sem backend: o formulário de orçamento monta a mensagem e abre o WhatsApp.
