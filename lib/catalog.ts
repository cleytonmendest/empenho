/* =====================================================================
   EMPENHO — catálogo de produtos (dados).
   Sem carrinho: cada item leva a um orçamento no WhatsApp.
   Edite livremente os arrays abaixo para incluir/remover produtos.
   ===================================================================== */

export interface Category {
  id: string;
  icon: string; // phosphor class, e.g. "ph-stack"
  title: string;
  desc: string;
  items: { name: string; note: string }[];
}

const item = (name: string, note: string) => ({ name, note });

export const CATEGORIES: Category[] = [
  {
    id: 'basico',
    icon: 'ph-stack',
    title: 'Material básico',
    desc: 'A base de toda obra — do alicerce ao reboco.',
    items: [
      item('Cimento CP-II 50kg', 'Marcas de confiança, saco de 50kg'),
      item('Areia fina e média', 'A granel, saco ou metro cúbico'),
      item('Brita 0 e 1', 'Pedra britada para concreto'),
      item('Bloco de concreto', 'Estrutural e de vedação'),
      item('Tijolo baiano', '6 e 8 furos'),
      item('Cal hidratada', 'Para argamassa e reboco'),
      item('Argamassa pronta', 'Assentamento e reboco'),
      item('Cimento branco', 'Acabamento e rejunte'),
    ],
  },
  {
    id: 'hidraulica',
    icon: 'ph-drop',
    title: 'Hidráulica',
    desc: 'Tubos, conexões e tudo para a parte de água e esgoto.',
    items: [
      item('Tubo PVC esgoto', '40mm a 100mm'),
      item('Tubo PVC água fria', 'Soldável e roscável'),
      item('Conexões PVC', 'Joelho, luva, tê e adaptadores'),
      item('Registro de gaveta', 'Bruto e acabamento'),
      item("Caixa d'água 1000L", 'Polietileno com tampa'),
      item('Torneiras', 'Cozinha, banheiro e jardim'),
      item('Sifão e ligações', 'Flexíveis e cromados'),
      item('Fita veda-rosca', 'Vedação de roscas'),
    ],
  },
  {
    id: 'eletrica',
    icon: 'ph-lightning',
    title: 'Elétrica',
    desc: 'Material elétrico para instalações seguras.',
    items: [
      item('Fio flexível 2,5mm', 'Rolo com 100m, várias cores'),
      item('Cabo flexível', '4mm, 6mm e 10mm'),
      item('Disjuntores', 'Mono, bi e tripolar'),
      item('Tomadas e interruptores', 'Linha completa'),
      item('Eletroduto', 'Flexível e rígido'),
      item('Lâmpadas LED', 'Bulbo, tubular e refletor'),
      item('Quadro de distribuição', 'Embutir e sobrepor'),
      item('Fita isolante', 'Alta qualidade'),
    ],
  },
  {
    id: 'pisos',
    icon: 'ph-squares-four',
    title: 'Pisos & revestimentos',
    desc: 'Pisos, azulejos e o que precisa para assentar.',
    items: [
      item('Porcelanato', 'Diversos formatos e acabamentos'),
      item('Piso cerâmico', 'Interno e externo'),
      item('Azulejo', 'Cozinha e banheiro'),
      item('Rejunte', 'Várias cores'),
      item('Argamassa colante AC-II / AC-III', 'Para pisos e revestimentos'),
      item('Soleiras e cantoneiras', 'Acabamento de bordas'),
    ],
  },
  {
    id: 'tintas',
    icon: 'ph-paint-roller',
    title: 'Tintas & acessórios',
    desc: 'Para pintar com acabamento profissional.',
    items: [
      item('Tinta acrílica 18L', 'Interna e externa, fosca ou acetinada'),
      item('Tinta esmalte', 'Base água e solvente'),
      item('Massa corrida e acrílica', 'Para correção de paredes'),
      item('Selador e fundo', 'Preparação de superfície'),
      item('Rolos e bandejas', 'Lã, espuma e antigota'),
      item('Pincéis e trinchas', 'Diversos tamanhos'),
      item('Fita crepe', 'Para acabamento'),
      item('Lixas', 'Parede, madeira e ferro'),
    ],
  },
  {
    id: 'ferramentas',
    icon: 'ph-wrench',
    title: 'Ferramentas & ferragens',
    desc: 'Ferramentas manuais, elétricas e ferragens.',
    items: [
      item('Furadeira e parafusadeira', 'Com e sem fio'),
      item('Martelos e marretas', 'Vários pesos'),
      item('Trena e nível', 'Medição precisa'),
      item('Parafusos e buchas', 'Todos os tamanhos'),
      item('Fechaduras', 'Interna, externa e de banheiro'),
      item('Cadeados', 'Latão e reforçados'),
      item('Discos de corte e desbaste', 'Para esmerilhadeira'),
      item('Trena, esquadro e espátulas', 'Acessórios de obra'),
    ],
  },
  {
    id: 'cobertura',
    icon: 'ph-house-line',
    title: 'Telhas & cobertura',
    desc: 'Tudo para fechar e proteger a sua obra.',
    items: [
      item('Telha cerâmica', 'Portuguesa e romana'),
      item('Telha de fibrocimento', 'Diversos comprimentos'),
      item('Calhas e rufos', 'Galvanizados'),
      item('Manta asfáltica', 'Impermeabilização'),
      item('Pregos para telha', 'Com vedação'),
      item('Cumeeira', 'Cerâmica e fibrocimento'),
    ],
  },
  {
    id: 'banheiro',
    icon: 'ph-shower',
    title: 'Banheiro & cozinha',
    desc: 'Louças, metais e acessórios para acabamento.',
    items: [
      item('Vaso sanitário', 'Com caixa acoplada'),
      item('Caixa acoplada', 'Acionamento duplo'),
      item('Pias e cubas', 'Banheiro e cozinha'),
      item('Torneira de cozinha', 'Mesa e parede'),
      item('Chuveiros e duchas', 'Elétrico e a gás'),
      item('Assento sanitário', 'Diversos modelos'),
    ],
  },
];
