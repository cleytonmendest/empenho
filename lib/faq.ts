/* Perguntas frequentes — fonte única para a UI e para o FAQPage JSON-LD. */

export interface QA {
  q: string;
  a: string;
}

export const FAQ: QA[] = [
  {
    q: 'Vocês fazem entrega? Para quais bairros?',
    a: 'Sim! Fazemos entrega rápida em Vargem Pequena, Vargem Grande, Recreio, Barra da Tijuca, Curicica, Camorim e arredores. O prazo e o frete dependem do volume e da distância — a gente combina tudo na hora do orçamento.',
  },
  {
    q: 'Quais as formas de pagamento?',
    a: 'Trabalhamos com dinheiro, PIX, cartão de débito e crédito. Em toda a loja você parcela em até 10x sem juros no cartão, e ainda tem desconto especial para pagamento à vista.',
  },
  {
    q: 'Como faço um orçamento?',
    a: 'É só mandar a sua lista de materiais pelo WhatsApp ou preencher o formulário aqui da página. Conferimos a disponibilidade e te respondemos rapidinho com os valores e o prazo de entrega.',
  },
  {
    q: 'Posso retirar na loja?',
    a: 'Claro. Você compra pelo WhatsApp ou no balcão e retira aqui mesmo, na Estrada dos Bandeirantes, 11.215, em Vargem Pequena. E aproveite para tomar um cafezinho com a gente.',
  },
  {
    q: 'Vocês têm o produto que eu preciso?',
    a: 'Nosso estoque é grande e vai do material básico ao acabamento. Mesmo que um item não esteja no catálogo do site, é bem provável que a gente tenha ou consiga rápido. Pergunte sem compromisso!',
  },
];
