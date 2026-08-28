const products = [
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Ração Quatree Supreme Senior + 7 Pequenas para Cães",
    image: "images/PRODUTOS/racao-caes.png",
    price: 299.5,
    shipping: 15.0,
    description:
      "Ração com 10,1kg de proteína bruta para melhor saúde e manutenção.",
    features: [
      "Proteínas de alta qualidade",
      "Sem corantes artificiais",
      "Tamanho da raça: Pequena",
      "Ingredientes naturais e conservantes 100% naturais.",
      "Enriquecido com glucosamina e condroitina para saúde articular.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Ração Quatree Supreme Senior + 7 Pequenas 2,5kg para Cães",
    image: "images/PRODUTOS/racao-caes1.png",
    price: 299.5,
    shipping: 8.0,
    description:
      "Ração com fórmula especial para cães seniores, promovendo longevidade.",
    features: [
      "Unidades por kit: 1.",
      "Peso do Alimento: 2.5 kg",
      "Tamanho da raça: Pequena",
      "Sabor: Frango/Salmão/Cereais integrais/Vegetais",
      "Enriquecido com glucosamina e condroitina para saúde articular.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Ração Quatree Supreme Dermasense Para Cão 2,5kg",
    image: "images/PRODUTOS/racao-caes2.png",
    price: 99.5,
    shipping: 8.0,
    description:
      "Ração com 27% de proteína bruta para melhor saúde e manutenção. Fórmula especial para cães seniores, promovendo longevidade.",
    features: [
      "Unidades por kit: 1.",
      "Peso líquido: 2.64 kg",
      "Tamanho da raça: Pequena",
      "Sabor: Cordeiro e Salmão com Mandioca e Maçã",
      "Necessidades especiais: dermatite.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Ração Quatree Supreme Para Cão Adulto Raças Pequenas 10kg",
    image: "images/PRODUTOS/racao-caes3.png",
    price: 199.9,
    shipping: 8.0,
    description:
      "Ração com 27% de proteína bruta para melhor saúde e manutenção. Fórmula especial para cães seniores, promovendo longevidade.",
    features: [
      "Unidades por kit: 1.",
      "Peso líquido: 10.22 kg",
      "Peso alimento: 10 kg",
      "Tamanho da raça: Pequena",
      "Sabor: Frango/Batata doce",
      "Necessidades especiais: adulto, obesidade, pequeno porte.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Quatree Supreme Cão Filhote",
    image: "images/PRODUTOS/racao-caes4.png",
    price: 39.9,
    shipping: 8.0,
    description:
      "Ração Quatree Supreme Cão, 1kg, super premium com 27% de proteína bruta para melhor saúde e manutenção. Uma ração pequena de alta digestibilidade que melhora a flora intestinal e auxilia na saúde da pele e pelagem.",
    features: [
      "Sabor: Frango/Batata doce",
      "Alimento com conservantes 100% naturais e livre de transgênicos",
      "Rico em Ômega 3 e 6 para reforçar defesas naturais",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Ração Seca Magnus Premium Carne Cão Adulto",
    image: "images/PRODUTOS/racao-caes5.png",
    price: 135.9,
    shipping: 12.0,
    description:
      "A ração contém 21% de proteína bruta para nutrição completa do seu pet. Contendo ainda 1,5% de cálcio que fortalece ossos, pelagem e dentes.",
    features: [
      "Tamanho | 15kg",
      "Rico em minerais essenciais como fósforo, potássio e ferro.",
      "Ajuda na saúde da pelagem, pele e unhas.",
      "Alimento seco prolonga a durabilidade.",
      "Contém antioxidantes fortalecendo o sistema imunológico.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Origens Shitzu E Lhasa Adultos 3 Kg",
    image: "images/PRODUTOS/racao-caes6.png",
    price: 79.9,
    shipping: 12.0,
    description:
      "A ração com 21% de proteína bruta para nutrição completa do seu cão. Contém 1,5% de cálcio que fortalece ossos e dentes.",
    features: [
      "Peso do Alimento: 3 kg.",
      "Tamanho da raça: Pequena.",
      "Unidades por kit: 1.",
      "Sabor: Frango.",
      "É protetor da saúde bucal.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Ração Origens Cães Adultos Porte Peq.",
    image: "images/PRODUTOS/racao-caes7.png",
    price: 79.99,
    shipping: 12.0,
    description:
      "A ração Origens para adultos e de porte pequeno.  com 21% de proteína bruta para nutrição completa do seu cão. Contém 3 kg de cálcio que fortalece ossos e dentes. O melhor para o seu cão e gato.",
    features: [
      "Sabor: Frango E Cereais.",
      "Tamanho da raça: Pequena.",
      "Unidades por kit: 1.",
      "Sabor: Frango/Cereais.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Ração Gran Plus Choice Adultos Sabor Frango E Carne 15kg",
    image: "images/PRODUTOS/racao-caes8.png",
    price: 139.99,
    shipping: 12.0,
    description:
      "A Gran Plus Choice cães adultos e de médio/grande porte com proteína aliado para nutrição completa e equilibrada.",
    features: [
      "Minerais que fortalecem ossos e músculos.",
      "Vitaminas A, D e E promovem um sistema imunológico forte e saudável. Mantêm a pele, pelagem e unhas saudáveis.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Ração Cães Menu Adulto M/g Frango E Arroz 10,1kg Gran Plus",
    image: "images/PRODUTOS/racao-caes9.png",
    price: 199.99,
    shipping: 12.0,
    description:
      "A Gran Plus Choice é um alimento seco armazena por mais tempo sem deteriorar. Contribui para saúde dos músculos e ossos do seu cão.",
    features: [
      "Tamanho da raça: Média/Grande.",
      "Ração rica em proteínas animais de alto valor biológico.",
      "Minerais essenciais como cálcio e fósforo.",
      "Fibras e ácidos graxos promovem saúde da pele.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Ração Gran Plus Cães Menu Adultos Mini Carne E Arroz 15kg",
    image: "images/PRODUTOS/racao-caes10.png",
    price: 275.19,
    shipping: 12.0,
    description:
      "A Gran Plus Plus Cães Adultos Mini Carne E Arroz é um alimento seco armazena por mais tempo sem deteriorar. Contribui para saúde dos músculos e ossos do seu cão.",
    features: [
      "Sabor: Carne/Arroz.",
      "28% de proteína bruta para energia e vitalidade diária.",
      "Alimento seco formulado para cães adultos de pequeno porte.",
      "Mix de ingredientes selecionados com sabor irresistível.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Ração Seca Gran Plus Menu Seca Filhote Cão Sabor Carne e Arroz 15kg",
    image: "images/PRODUTOS/racao-caes11.png",
    price: 275.19,
    shipping: 12.0,
    description:
      "A Gran Plus Plus Cães Adultos Mini Carne E Arroz é um alimento seco armazena por mais tempo sem deteriorar. Contribui para saúde dos músculos e ossos do seu cão.",
    features: [
      "Sabor: Carne/Arroz.",
      "28% de proteína bruta para energia e vitalidade diária.",
      "Alimento seco formulado para cães adultos de pequeno porte.",
      "Mix de ingredientes selecionados com sabor irresistível.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Ração Cães Unna Adulto Pequeno Porte 10,1kg",
    image: "images/PRODUTOS/racao-caes12.png",
    price: 109.9,
    shipping: 12.0,
    description:
      "A Ração Cães Unna  possui o tamanho pequeno, é rica em minerais essenciais como cálcio e fósforo.",
    features: [
      "Sabor: Carne E Arroz.",
      "Proteína bruta de 23% para nutrição completa e energia.",
      "Contribui para a saúde da pelagem e pele do animal e a proteger a saúde bucal do cão.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Petisco Bifinho Dogssimo 1kg",
    image: "images/PRODUTOS/petisco.png",
    price: 39.99,
    shipping: 12.0,
    description:
      "O petisco é a escolha perfeita para mimar seu cão com um sabor irresistível. Com uma textura macia, são ideais para cães de todas as idades. Excelente forma de recompensa durante o treinamento.",
    features: [
      "Sabor | Frango.",
      "Outros Benefícios | Alívio do estresse, Controle do tártaro, Fortalecimento da arcada dentária.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Petisco Bifinho Dogssimo Sabor Picanha 1kg Super Premium",
    image: "images/PRODUTOS/petisco1.png",
    price: 39.99,
    shipping: 12.0,
    description:
      "O petisco é a escolha perfeita para mimar seu cão com um sabor irresistível. Com uma textura macia, são ideais para cães de todas as idades. Excelente forma de recompensa durante o treinamento.",
    features: [
      "Sabor | Picanha.",
      "Outros Benefícios | Alívio do estresse, Controle do tártaro, Fortalecimento da arcada dentária.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Petisco Bifinho Dogssimo Sabor Caene 1kg Super Premium",
    image: "images/PRODUTOS/petisco2.png",
    price: 39.99,
    shipping: 12.0,
    description:
      "O petisco é a escolha perfeita para mimar seu cão com um sabor irresistível. Com uma textura macia, são ideais para cães de todas as idades. Excelente forma de recompensa durante o treinamento.",
    features: [
      "Sabor | Carne.",
      "Outros Benefícios | Alívio do estresse, Controle do tártaro, Fortalecimento da arcada dentária.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Petisco Bifinho Magnus Mastigáveis Sabor Frango Para Cães",
    image: "images/PRODUTOS/petisco3.png",
    price: 24.99,
    shipping: 12.0,
    description:
      "Magnus Bifinho Mastigável Sabor Frango Para Cães é um alimento específico indicado para cães adultos de todos os portes. Aproveite os momentos de diversão e alegria com o melhor amigo.",
    features: [
      "Peso líquido: 500 g.",
      "Snack sabor Frango para cães.",
      "Embalagem de 500g.",
      "Textura macia.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Petisco Magnus Bifinho Carne 500g P/ Cães Adultos E Filhotes",
    image: "images/PRODUTOS/petisco4.png",
    price: 24.99,
    shipping: 12.0,
    description:
      "Magnus Bifinho Mastigável Sabor Frango Para Cães é um alimento específico indicado para cães adultos de todos os portes. Aproveite os momentos de diversão e alegria com o melhor amigo.",
    features: [
      "Peso líquido: 500 g.",
      "Snack sabor Frango para cães.",
      "Embalagem de 500g.",
      "Textura macia.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Petisco Dental Raças Mini Cães Anti Bafo E Tártaro Natural",
    image: "images/PRODUTOS/petisco5.png",
    price: 29.99,
    shipping: 12.0,
    description:
      "O petisco Dental Raças Mini Cães Anti Bafo E Tártaro Natural é um alimento específico indicado para cães adultos de todos os portes. Aproveite os momentos de diversão e alegria com o melhor amigo.",
    features: [
      "Peso líquido: 500 g.",
      "Snack sabor Frango para cães.",
      "Embalagem de 500g.",
      "Textura macia.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Osso Petisco Dingo Mini Dental Bone 70g Pacote C/ 7un Cães",
    image: "images/PRODUTOS/petisco6.png",
    price: 35.99,
    shipping: 12.0,
    description:
      "O Osso Petisco Dingo Mini Dental Bone 70g Pacote C/ 7un Cães é um alimento específico indicado para cães adultos de todos os portes. Aproveite os momentos de diversão e alegria com o melhor amigo.",
    features: [
      "Peso líquido: 70 g.",
      "Feito com frango de verdade para um sabor irresistível.",
      "Textura crocante que ajuda na limpeza dental do seu cão.",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Osso Petisco Dingo Mini Dental Bone 70g Pacote com Frango - 7un Cães",
    image: "images/PRODUTOS/petisco7.png",
    price: 35.99,
    shipping: 12.0,
    description:
      "O Osso Petisco Dingo Mini Dental Bone 70g Pacote C/ 7un Cães é um alimento específico indicado para cães adultos de todos os portes. Aproveite os momentos de diversão e alegria com o melhor amigo.",
    features: [
      "Peso líquido: 70 g.",
      "Totalmente digerível.",
      "Promove limpeza dental pela mastigação..",
    ],
  },
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Display C/ 30 Ossos Petisco Osso Nó Mini Bone Original Dingo 10 g",
    image: "images/PRODUTOS/petisco8.png",
    price: 139.99,
    shipping: 12.0,
    description:
      "Osso Dingo Mini com 1 unidade no Display com 30 unidades, recheados com frango protege os dentes do seu cão, ajudando a combater placa e o acúmulo de tártaro com Dingo® Mini.",
    features: [
      "Peso líquido: 10 g.",
      "Textura seca que ajuda na limpeza dos dentes.",
    ],
  },
  {
    id: "comedouro-bebedouro-duplo",
    category: "cachorros",
    name: "Comedouro E Bebedouro Automático Inteligente Alimentador",
    image: "images/PRODUTOS/comedouro-caes1.png",
    price: 78.9,
    shipping: 12.0,
    description:
      "Comedouro E Bebedouro Automático Inteligente Alimentador para Cães e Gatos com 2 reservatórios de 2,2 L cada, com comprimento x Largura x Altura | 31 cm x 31 cm x 24 cm. A altura não é ajustável. Disponíveis nas cores: preta, cinza, branca, bege e azul.",
    features: ["Marca | Hannover Home", "Tipo de alimentação | Sem energia"],
  },
  {
    id: "comedouro-bebedouro-duplo",
    category: "cachorros",
    name: "Bebedouro E Comedouro Alimentador Gravidade Pet Cães Gatos Cor Cinza",
    image: "images/PRODUTOS/comedouro-caes2.png",
    price: 99.99,
    shipping: 12.0,
    description:
      "Comedouro E Bebedouro Automático Inteligente com 2 reservatórios.",
    features: [
      "Capacidade em peso: 2.8 kg.",
      "Capacidade do comedouro de 2,8 litros.",
      "Capacidade do bebedouro de 1 litro.",
      "Sistema automático que reabastece água e comida.",
      "Dimensões aproximadas: A=24 x C=25,5 x L=29,5.",
    ],
  },
  {
    id: "comedouro-bebedouro-duplo",
    category: "cachorros",
    name: "Fonte Bebedouro Automático Usb Miw 1,5l Para Gatos E Cães",
    image: "images/PRODUTOS/comedouro-caes3.png",
    price: 99.99,
    shipping: 12.0,
    description: "O melhor para alimentar seu animal de estimação.",
    features: [
      "Quantidade de filtros: 1",
      "Voltagem: 127/220V",
      "Capacidade em peso: 500 g",
      "Capacidade em volume: 1.5 L",
      "Fabricado em plástico",
      "Recomendado para cães Pastor alemão, Buldogue francês e gatos Persa e Siamês.",
    ],
  },
  {
    id: "comedouro-bebedouro-duplo",
    category: "cachorros",
    name: "Fonte Bebedouro Automático Usb Miw 1,5l Para Gatos E Cães",
    image: "images/PRODUTOS/comedouro-caes4.png",
    price: 95.99,
    shipping: 12.0,
    description:
      "Disponivel na cor transparente ou na cor verde-claro. Contém um filtro com capacidade em peso de 2 kg. O tipo de alimentação é por cabo USB.",
    features: [
      "Quantidade de filtros: 1",
      "Comprimento x Largura x Altura | 16 cm x 11.5 cm x 12 cm",
      "Fabricado em ABS",
      "Marca | MIW",
    ],
  },
  {
    id: "comedouro-bebedouro-duplo",
    category: "cachorros",
    name: "Comedouro Madeira Pet Tigelas Porcelana 210ml Cachorro Gato",
    image: "images/PRODUTOS/comedouro-caes5.png",
    price: 39.99,
    shipping: 12.0,
    description:
      "Disponivel na cor branca ou na cor preta. Contém um filtro com capacidade em peso de 2 kg. Capacidade em volume: 210 mL. Fabricado em madeira e porcelana. O melhor para alimentar seu animal de estimação.",
    features: [
      "Cor | Branco",
      "Capacidade em volume | 210 mL",
      "Dimensões",
      "Diâmetro |10,5 cm",
      "Altura | 5 cm",
      "Material | Madeira e Porcelana",
      "Não é dobrável",
      "Não é antiemgasgo",
      "Não é antiderrapante",
      "Não é antibacteriano",
      "Não é automático e não é interativo",
      "Não é portátil",
      "Não possui câmera integrada e não possui temporizador.",
      "Sem conexão Wi-Fi e não é controlado por smartphone.",
      "Não possui bateria recarregável",
      "Não requer pilhas",
    ],
  },
  {
    id: "comedouro-bebedouro-duplo",
    category: "cachorros",
    name: "Comedouro G Madeira Elevado Duplo P/ Cães E Gatos - G",
    image: "images/PRODUTOS/comedouro-caes7.png",
    price: 49.99,
    shipping: 12.0,
    description:
      "Disponivel na cor branca ou na cor preta. Contém um filtro com capacidade em peso de 2 kg. Fabricado em madeira e porcelana.",
    features: [
      "Estrutura em madeira com 47 cm de comprimento e 23,5 cm de largura que sustenta dois recipientes simultaneamente.",
      "Suporte com 25 cm de altura que posiciona as tigelas elevadas durante a alimentação.",
      "Configuração dupla que permite o uso conjunto de água e alimento em uma única peça com operação manual.",
      "Diâmetro de 21 cm em cada espaço de encaixe que acomoda recipientes de tamanho compatível com a estrutura.",
      "Não é automático e não é interativo",
      "Não possui câmera integrada, sem temporizador e sem conexão Wi-Fi.",
      "Não possui bateria recarregável e não requer pilhas",
    ],
  },
  {
    id: "comedouro-bebedouro-duplo",
    category: "cachorros",
    name: "Comedouro G Madeira Elevado Duplo P/ Cães E Gatos",
    image: "images/PRODUTOS/comedouro-caes7.png",
    price: 39.99,
    shipping: 12.0,
    description:
      "Comedouro G Madeira Elevado Duplo P/ Cães E Gatos - G. Disponivel na cor branca ou na cor preta. Fabricado em madeira e porcelana. O melhor para alimentar seu animal de estimação.",
    features: [
      "Cor | Madeira Pinus",
      "Quantidade de filtros: 0",
      "Capacidade em peso: 1 kg",
      "Capacidade em volume: 480 mL",
      "Possui uma configuração dupla permitindo o uso conjunto de água e alimento em única peça com operação manual.",
      "Não é dobrável",
      "Não é antiemgasgo.",
      "Não é antibacteriano.",
      "Não é automático.",
      "Não é interativo",
      "Não possui câmera integrada",
      " Não possui temporizador.",
      "Sem conexão Wi-Fi.",
      "Não é controlado por smartphone.",
      "Não possui bateria recarregável.",
      "Não requer pilhas.",
    ],
  },
  {
    id: "cama",
    category: "cachorros",
    name: "Cama Pet Cachorro Gato M | kit caminha + Manta + Almofadinha fundo Macia Confortável",
    image: "images/PRODUTOS/caminha-caes.png",
    price: 99.99,
    shipping: 12.0,
    description:
      "Cama Pet Cachorro Gato, possui o fundo impermeável Antiodor Macia Confortável. Na cor marrom com coroas. Enxoval com 3 peças direto da fábrica.",
    features: [
      "Tamanho: Médio.",
      "Dimensões | 60x60cm.",
      "Fundo impermeável, antiodor e macio.",
      "Kit caminha + Manta + Almofadinha Lavável",
      "Zíper para fácil remoção dos enchimentos.",
      "Capa lavável em modo delicado.",
      "Cama com medidas externas de 60x60cm e internas de 60x60cm.",
      "Almofadinha macia, confortável, com tecido antialergico.",
      "Mantinha de 90cmx1,10m.",
      "Enchimento composto por fibra siliconada virgem que mantém o volume da base após ciclos repetidos de lavagem.",
      "Troca de cores: Disponível na cor marrom com coroas ou na cor rosa com corações.",
      "O melhor para alimentar seu animal de estimação.",
    ],
  },
  {
    id: "cama",
    category: "cachorros",
    name: "Cama Para Cachorro Gato Caminha Pet",
    image: "images/PRODUTOS/caminha-caes1.png",
    price: 99.99,
    shipping: 12.0,
    description:
      "Cama Para Cachorro Gato Caminha Pet 57x53x14 Lavável Máquina. Direto Fábrica. Disponivel na cor branca ou na cor preta.  O melhor para alimentar seu animal de estimação.",
    features: [
      "Tamanho: Médio.",
      "Disponíveis nas cores rosa ou amarela, com detalhes de ossinhos ou da Patrulha Canina.",
      "Composição de 50% algodão e 50% poliéster que permite a higienização completa do produto em máquinas de lavar.",
      "Suporta até 30 kg de peso distribuído adequadamente para animais de portes pequeno e médio.",
      "Estrutura retangular com dimensões externas de 57x53x14 cm.",
      "Acompanha travesseiro de 35x34 cm removível que permite a limpeza independente.",
      "Enchimento composto por fibra siliconada virgem que mantém o volume da base após ciclos repetidos de lavagem.",
    ],
  },
  {
    id: "caminha-cachorro-1",
    category: "cachorros",
    name: "Caminha Macia para Cães A",
    image: "images/PRODUTOS/caminha-cachorro-10.jpg",
    price: 99.9,
    shipping: 18.0,
    description:
      "Caminha macia para cães com tecido acolchoado e design ergonômico. O melhor para alimentar seu animal de estimação.",
    features: [
      "Lavável fácil.",
      "Base antiderrapante.",
      "Tecido acolchoado",
      "Lavar à máquina",
      "Design anatômico",
      "Composição de 50% algodão e 50% poliéster que permite a higienização completa do produto em máquinas de lavar.",
      "Suporta até 30 kg de peso distribuído adequadamente para animais de portes pequeno e médio.",
      "57x53x14 Lavável Máquina. Direto Fábrica.",
      "Disponivel na cor branca ou na cor preta.",
      "Estrutura retangular com dimensões externas de 57x53x14 cm.",
      "Acompanha travesseiro de 35x34 cm removível que permite a limpeza independente.",
      "Enchimento composto por fibra siliconada virgem que mantém o volume da base após ciclos repetidos de lavagem.",
    ],
  },
  {
    id: "caminha-cachorro-1",
    category: "cachorros",
    name: "Caminha Macia para Cães A",
    image: "images/PRODUTOS/caminha-cachorro.jpg",
    price: 99.9,
    shipping: 18.0,
    description:
      "Caminha macia para cães com tecido acolchoado e design ergonômico.",
    features: [
      "Tecido acolchoado",
      "Lavar à máquina",
      "Design anatômico",
      "Composição de 50% algodão e 50% poliéster que permite a higienização completa do produto em máquinas de lavar.",
      "Suporta até 30 kg de peso distribuído adequadamente para animais de portes pequeno e médio.",
      "Estrutura retangular com dimensões externas de 57x53x14 cm.",
      "Acompanha travesseiro de 35x34 cm removível que permite a limpeza independente.",
      "Enchimento composto por fibra siliconada virgem que mantém o volume da base após ciclos repetidos de lavagem.",
    ],
  },
  {
    id: "cama",
    category: "cachorros",
    name: "Kit Cama Caminha Pet Para Cachorro Lavável - Tamanho P",
    image: "images/PRODUTOS/caminha-caes2.png",
    price: 69.99,
    shipping: 12.0,
    description:
      "Kit Cama Caminha Pet Para Cachorro - Lavável Máquina. Disponivel na cor da imagem, na cor vermelha com detalhes preto, azul, rosa claro e detalhes marrom. Contém 01 almofada, 01 manta, 01 jogo americano (tapete em formato de osso).",
    features: [
      "Tamanho: Médio.",
      "Composição de 50% algodão e 50% poliéster que permite a higienização completa do produto em máquinas de lavar.",
      "Suporta até 3 kg de peso distribuído adequadamente para cães e gatos de portes pequeno e médio.",
      "O tecido é 100% poliéster, enchimentos laterais fibras siliconadas, enchimento do colchão(ou almofada) é fibras siliconadas.",
    ],
  },
  {
    id: "racao-gato-premium",
    category: "gatos",
    name: "Ração Premium para Gatos",
    image:
      "https://images.pexels.com/photos/127028/pexels-photo-127028.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 79.9,
    shipping: 12.0,
    description:
      "Ração balanceada para gatos com sabor salmão, vitaminas essenciais e fácil digestão.",
    features: [
      "Sabor salmão irresistível",
      "Equilíbrio de vitaminas e minerais",
      "Fácil digestão",
    ],
  },
  {
    id: "comedouro-bebedouro-duplo",
    category: "gatos",
    name: "Comedouro E Bebedouro Automático Duplo Para Cães E Gatos",
    price: 99.9,
    image: "images/PRODUTOS/comedouro-gatos1.png",
    shipping: 12.0,
    description:
      "Alimentador automático 2 em 1 para cães e gatos com reservatórios separados para ração e água, ideal para viagens curtas e uso diário.",
    features: [
      "Bebedouro com comedouro alimentador automático",
      "Comprimento x Largura x Altura | 23 cm x 25 cm x 21 cm",
      "Cor | Cinza",
      "Capacidade em volume | 2,2 L",
      "Capacidade em peso | 2,5 kg",
    ],
  },
  {
    id: "comedouro-bebedouro-2em1",
    category: "gatos",
    name: "Comedouro E Bebedouro Automático 2 Em 1 Para Pets",
    price: 28.9,
    image: "images/PRODUTOS/comedouro-gatos.png",
    shipping: 12.0,
    description:
      "Comedouro e bebedouro automático compacto para manter o pet alimentado e hidratado com praticidade.",
    features: [
      "Design 2 em 1 compacto",
      "Ideal para viagem e uso diário",
      "Fácil reposição de água e ração",
    ],
  },
  {
    id: "comedouro-bebedouro-2em1",
    category: "cachorros",
    name: "Comedouro Pet Mdf Tijela Dupla 400ml",
    price: 45.9,
    image: "images/PRODUTOS/comedouro-caes.png",
    shipping: 12.0,
    description: "Comedouro Pet Mdf Tijela Dupla 400ml.",
    features: [
      "Design 2 em 1 compacto",
      "Comprimento x largura x altura | 35 cm x 15 cm x 15 cm",
      "Não pe dobrável",
    ],
  },
  {
    id: "bebedouro-gato",
    category: "gatos",
    name: "Bebedouro",
    price: 30.5,
    image: "https://via.placeholder.com/300x150?text=Bebedouro",
    shipping: 12.0,
    description:
      "Bebedouro simples e prático para manter água fresca disponível ao seu pet.",
    features: [
      "Funcionamento silencioso",
      "Reservatório fácil de limpar",
      "Ideal para gatos e cães pequenos",
    ],
  },
  {
    id: "porta-racao-gato",
    category: "gatos",
    name: "Porta Ração",
    price: 45.0,
    image: "https://via.placeholder.com/300x150?text=Porta+Racao",
    shipping: 12.0,
    description:
      "Recipiente prático para armazenar ração, mantendo-a seca e protegida do excesso de umidade.",
    features: [
      "Tampa hermética",
      "Material resistente",
      "Ideal para ração seca",
    ],
  },
  {
    id: "racao-premium-gatos",
    category: "gatos",
    name: "Ração Premium",
    price: 120.0,
    image: "https://via.placeholder.com/300x150?text=Racao",
    shipping: 12.0,
    description:
      "Ração premium para pets com ingredientes selecionados, fornecendo energia e sabor de qualidade.",
    features: [
      "Fórmula nutritiva",
      "Textura crocante",
      "Ideal para gatos exigentes",
    ],
  },
  {
    id: "petisco-gato",
    category: "gatos",
    name: "Petisco",
    price: 15.0,
    image: "https://via.placeholder.com/300x150?text=Petisco",
    shipping: 12.0,
    description:
      "Petisco saboroso para gatos, ótimo para treinamento e recompensa durante o dia a dia.",
    features: [
      "Sabor irresistível",
      "Textura crocante",
      "Pequenas porções para controle de peso",
    ],
  },
  {
    id: "coleira-gato",
    category: "gatos",
    name: "Coleira",
    price: 20.0,
    image: "https://via.placeholder.com/300x150?text=Coleira",
    shipping: 12.0,
    description:
      "Coleira leve e ajustável para gatos, confortável e segura para uso diário.",
    features: ["Ajuste rápido", "Material suave", "Design seguro para gatos"],
  },
  {
    id: "medicamento-gato",
    category: "gatos",
    name: "Medicamento",
    price: 55.0,
    image: "https://via.placeholder.com/300x150?text=Medicamento",
    shipping: 12.0,
    description:
      "Medicamento básico para tratamentos comuns, indicado para cuidados pontuais do pet.",
    features: ["Uso fácil", "Dose recomendada", "Para cuidados de rotina"],
  },
  {
    id: "antipulgas-gato",
    category: "gatos",
    name: "Antipulgas",
    price: 35.0,
    image: "https://via.placeholder.com/300x150?text=Antipulgas",
    shipping: 12.0,
    description:
      "Proteção antipulgas para manter seu pet livre de parasitas com eficácia prolongada.",
    features: ["Ação rápida", "Proteção contínua", "Fácil aplicação"],
  },
  {
    id: "brinquedo-gato",
    category: "gatos",
    name: "Brinquedo",
    price: 18.0,
    image: "https://via.placeholder.com/300x150?text=Brinquedo",
    shipping: 12.0,
    description:
      "Brinquedo divertido para gatos, que estimula brincadeira e atividade física.",
    features: [
      "Material seguro",
      "Estimula a atividade",
      "Ideal para uso diário",
    ],
  },
  {
    id: "shampoo-gato",
    category: "gatos",
    name: "Shampoo",
    price: 22.0,
    image: "https://via.placeholder.com/300x150?text=Shampoo",
    shipping: 12.0,
    description:
      "Shampoo suave para gatos, limpando sem irritar a pele sensível do seu pet.",
    features: [
      "Fórmula delicada",
      "Aroma suave",
      "Seguro para peles sensíveis",
    ],
  },
  {
    id: "shampoo-cachorro",
    category: "higiene",
    name: "Shampoo Neutro para Cães",
    image:
      "https://images.pexels.com/photos/714616/pexels-photo-714616.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 25.9,
    shipping: 10.0,
    description:
      "Shampoo neutro hidratante para cães, ideal para pelagens sensíveis e limpesa diária.",
    features: [
      "Fórmula suave e hidratante",
      "Aroma leve",
      "Seguro para peles sensíveis",
    ],
  },
  {
    id: "perfume-gato",
    category: "higiene",
    name: "Perfume Floral para Gatos",
    image:
      "https://images.pexels.com/photos/208984/pexels-photo-208984.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 19.9,
    shipping: 8.0,
    description:
      "Perfume floral delicado para gatos, conferindo aroma suave e fresco na pelagem.",
    features: [
      "Fragrância delicada",
      "Fórmula sem álcool",
      "Seguro para animais",
    ],
  },
  {
    id: "brinquedo-passaros-madeira",
    category: "pássaros",
    name: "Brinquedo de Madeira para Pássaros",
    image:
      "https://images.pexels.com/photos/617278/pexels-photo-617278.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 39.9,
    shipping: 10.0,
    description:
      "Brinquedo de madeira para pássaros, perfeito para estimular o bico e o corpo.",
    features: [
      "Design colorido e seguro",
      "Ajuda a estimular o bico",
      "Material resistente",
    ],
  },
  {
    id: "kit-aquario-iniciante",
    category: "peixes",
    name: "Kit Iniciante para Aquário",
    image:
      "https://images.pexels.com/photos/208984/pexels-photo-208984.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 149.9,
    shipping: 20.0,
    description:
      "Kit completo para montar um aquário inicial com filtro silencioso e luz LED.",
    features: [
      "Filtro silencioso",
      "Led colorido",
      "Capacidade para até 30 litros",
    ],
  },
  {
    id: "coleira-cachorro-ajustavel",
    category: "raças",
    name: "Coleira Ajustável para Cães",
    image:
      "https://images.pexels.com/photos/356378/pexels-photo-356378.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 45.9,
    shipping: 10.0,
    description:
      "Coleira ajustável para cães com material resistente e acabamento confortável.",
    features: [
      "Ajustável para diferentes tamanhos",
      "Cores vibrantes",
      "Material resistente e confortável",
    ],
  },
  {
    id: "caminha-cachorro-2",
    category: "conforto",
    name: "Caminha Macia para Cães A",
    image: "images/PRODUTOS/caminha-cachorro-1.jpg",
    price: 99.9,
    shipping: 18.0,
    description:
      "Caminha confortável para cães com material durável e lavável.",
    features: ["Tecido acolchoado", "Lavar à máquina", "Design anatômico"],
  },
  {
    id: "caminha-gato",
    category: "conforto",
    name: "Caminha Macia para Gatos",
    image:
      "https://images.pexels.com/photos/1170986/pexels-photo-1170986.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 99.9,
    shipping: 18.0,
    description:
      "Caminha aconchegante para gatos, ideal para descanso e sonecas.",
    features: ["Tecido acolchoado", "Lavar à máquina", "Design anatômico"],
  },
  {
    id: "comedouro-multipes",
    category: "outros pets",
    name: "Comedouro Automático para Pequenos Pets",
    image:
      "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 129.9,
    shipping: 18.0,
    description:
      "Comedouro automático programável ideal para hamsters e coelhos, com limpeza fácil.",
    features: [
      "Porções programáveis",
      "Ideal para hamsters e coelhos",
      "Fácil de limpar",
    ],
  },
  {
    id: "brinquedo-interativo-cachorro",
    category: "lazer",
    name: "Brinquedo Interativo para Cães",
    image:
      "https://images.pexels.com/photos/46024/pexels-photo-46024.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 49.9,
    shipping: 12.0,
    description:
      "Brinquedo interativo para cães, feito para estimular o raciocínio e a brincadeira.",
    features: [
      "Estimula o raciocínio",
      "Ideal para cães ativos",
      "Durável e lavável",
    ],
  },
  {
    id: "saco-coleta-fezes",
    category: "jardim",
    name: "Saco para Coleta de Fezes",
    image:
      "https://images.pexels.com/photos/733416/pexels-photo-733416.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 19.9,
    shipping: 8.0,
    description:
      "Saco biodegradável para coleta de fezes, resistente e prático para passeios.",
    features: [
      "Biodegradável",
      "Dispensador portátil",
      "Resistente a vazamentos",
    ],
  },
  {
    id: "casa-gato-arranhador",
    category: "casa",
    name: "Casa para Gatos com Arranhador",
    image:
      "https://images.pexels.com/photos/1170986/pexels-photo-1170986.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 249.9,
    shipping: 28.0,
    description:
      "Casa para gatos com arranhador integrado, oferecendo descanso e diversão em um só produto.",
    features: [
      "Arranhador integrado",
      "Fácil montagem",
      "Perfeito para ambientes internos",
    ],
  },
  {
    id: "piscina-inflavel-pets",
    category: "piscina",
    name: "Piscina Inflável para Pets",
    image:
      "https://images.pexels.com/photos/6775562/pexels-photo-6775562.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 139.9,
    shipping: 20.0,
    description:
      "Piscina inflável para pets, ideal para refrescar cães e pequenos animais nos dias de calor.",
    features: [
      "Material resistente",
      "Use em áreas externas",
      "Fácil de encher e drenar",
    ],
  },
  {
    id: "arranhador-gato",
    category: "outros pets",
    name: "Arranhador para Gatos",
    image:
      "https://images.pexels.com/photos/1170986/pexels-photo-1170986.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 69.9,
    shipping: 14.0,
    description:
      "Arranhador para gatos com design moderno, ideal para preservar móveis e manter as unhas em forma.",
    features: [
      "Perfeito para gatos de todas as idades",
      "Protege móveis",
      "Design moderno",
    ],
  },
];

const categories = [
  "todos",
  "cachorros",
  "gatos",
  "pássaros",
  "peixes",
  "outros pets",
  "higiene",
  "alimentação",
  "saúde",
  "conforto",
  "lazer",
  "casa",
  "jardim",
  "piscina",
  "raças",
];

let cart = [];

function formatPrice(value) {
  return value.toFixed(2).replace(".", ",");
}

function renderCategories() {
  const buttonsContainer = document.getElementById("category-buttons");
  buttonsContainer.innerHTML = "";

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.textContent =
      category === "todos"
        ? "Todos"
        : category.charAt(0).toUpperCase() + category.slice(1);
    button.dataset.category = category;
    button.className = category === "todos" ? "active" : "";
    button.onclick = () => {
      document
        .querySelectorAll(".category-filter button")
        .forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      renderProducts(category);
    };
    buttonsContainer.appendChild(button);
  });
}

function renderProducts(filter) {
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";

  const filteredProducts =
    filter === "todos"
      ? products
      : products.filter((product) => product.category === filter);

  // Validation helpers for checkout
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidCEP(cep) {
    return /^[0-9]{5}-?[0-9]{3}$/.test(cep);
  }

  function isValidCardNumber(num) {
    const cleaned = (num || "").replace(/\s+/g, "");
    if (!/^[0-9]{13,19}$/.test(cleaned)) return false;
    // Luhn check
    let sum = 0;
    let shouldDouble = false;
    for (let i = cleaned.length - 1; i >= 0; i--) {
      let d = parseInt(cleaned.charAt(i), 10);
      if (shouldDouble) {
        d *= 2;
        if (d > 9) d -= 9;
      }
      sum += d;
      shouldDouble = !shouldDouble;
    }
    return sum % 10 === 0;
  }

  function isValidExpiry(mmYY) {
    if (!/^(0[1-9]|1[0-2])\/(\d{2})$/.test(mmYY)) return false;
    const [mm, yy] = mmYY.split("/").map((s) => parseInt(s, 10));
    const now = new Date();
    const currentYear = now.getFullYear() % 100;
    const currentMonth = now.getMonth() + 1;
    if (yy < currentYear) return false;
    if (yy === currentYear && mm < currentMonth) return false;
    return true;
  }

  function isValidCVC(cvc) {
    return /^[0-9]{3,4}$/.test(cvc);
  }

  function showFieldError(el, msg) {
    if (!el) return;
    el.classList.add("invalid");
    let next = el.nextElementSibling;
    if (!next || !next.classList || !next.classList.contains("error")) {
      next = document.createElement("div");
      next.className = "error";
      el.parentNode.insertBefore(next, el.nextSibling);
    }
    next.textContent = msg;
  }

  function clearFieldError(el) {
    if (!el) return;
    el.classList.remove("invalid");
    const next = el.nextElementSibling;
    if (next && next.classList && next.classList.contains("error"))
      next.remove();
  }

  // attach simple validation on checkout payment submit
  document.addEventListener("DOMContentLoaded", () => {
    const payBtn = document.getElementById("checkout-pay-btn");
    if (payBtn) {
      payBtn.addEventListener("click", (e) => {
        e.preventDefault();
        clearFieldError(document.getElementById("checkout-card-number"));
        clearFieldError(document.getElementById("checkout-card-exp"));
        clearFieldError(document.getElementById("checkout-card-cvc"));
        const num = document.getElementById("checkout-card-number");
        const exp = document.getElementById("checkout-card-exp");
        const cvc = document.getElementById("checkout-card-cvc");
        let ok = true;
        if (!num || !isValidCardNumber(num.value)) {
          showFieldError(num, "Número de cartão inválido");
          ok = false;
        }
        if (!exp || !isValidExpiry(exp.value)) {
          showFieldError(exp, "Validade inválida (MM/AA)");
          ok = false;
        }
        if (!cvc || !isValidCVC(cvc.value)) {
          showFieldError(cvc, "CVC inválido");
          ok = false;
        }
        if (ok) {
          checkoutFinalize();
        } else {
          showToast("Corrija os campos de pagamento.");
        }
      });
    }
  });
  filteredProducts.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <div class="product-card-content">
        <h3>${product.name}</h3>
        <p class="product-description">${product.description || ""}</p>
        <p>${product.features.slice(0, 2).join(" • ")}</p>
        <ul class="product-features">
          ${product.features.map((feature) => `<li>${feature}</li>`).join("")}
        </ul>
        <div class="product-footer">
          <div class="info-row">
            <span>Preço</span>
            <strong>R$ ${formatPrice(product.price)}</strong>
          </div>
          <div class="info-row">
            <span>Frete</span>
            <strong>R$ ${formatPrice(product.shipping)}</strong>
          </div>
          <button class="buy-now" onclick="buyNow('${product.id}')">Comprar Agora</button>
          <button class="add-cart" onclick="addToCart('${product.id}')">Continuar Comprando</button>
        </div>
      </div>
    `;
    productList.appendChild(card);
  });
}

function updateCartDisplay() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cart-count").textContent = totalItems;
  document.getElementById("cart-count-modal").textContent = totalItems;
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartDisplay();
  showToast(`Produto adicionado: ${product.name}`);
}

// Add ad-hoc service/item to cart (for bookings and services)
function addServiceToCart(name, price = 0, meta = {}) {
  const id = `service-${Date.now()}`;
  const item = {
    id,
    name,
    price: Number(price) || 0,
    shipping: 0,
    quantity: 1,
    meta,
  };
  cart.push(item);
  updateCartDisplay();
  showToast(`Serviço adicionado ao carrinho: ${name}`);
}

function buyNow(productId) {
  addToCart(productId);
  openCart();
}

function renderCart() {
  const cartItemsContainer = document.getElementById("cart-items");
  const totalElement = document.getElementById("modal-total");
  const shippingElement = document.getElementById("cart-shipping");

  cartItemsContainer.innerHTML = "";
  let total = 0;
  let shippingTotal = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Seu carrinho está vazio.</p>";
  }

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const card = document.createElement("div");
    card.className = "cart-item";
    card.innerHTML = `
      <strong>${item.name}</strong>
      <p>${item.quantity} x R$ ${formatPrice(item.price)}</p>
      <div class="cart-item-controls">
        <span>Subtotal: R$ ${formatPrice(itemTotal)}</span>
        <div>
          <button onclick="decreaseQuantity('${item.id}')">-</button>
          <button onclick="increaseQuantity('${item.id}')">+</button>
          <button onclick="removeFromCart('${item.id}')">Remover</button>
        </div>
      </div>
    `;
    cartItemsContainer.appendChild(card);
  });

  // determine shipping based on logged user address or selected fields
  const usuario = getLoggedUser();
  let addressForFrete = usuario;
  // if no logged user, try to read selects from modal (user can change address manually)
  const estadoEl = document.getElementById("frete-estado");
  const cidadeEl = document.getElementById("frete-cidade");
  const bairroEl = document.getElementById("frete-bairro");
  if (!addressForFrete && estadoEl && cidadeEl && bairroEl) {
    addressForFrete = {
      estado: estadoEl.value,
      cidade: cidadeEl.value,
      bairro: bairroEl.value,
    };
  }

  const freteInfo = determineShipping(addressForFrete);
  if (freteInfo == null) {
    // sob consulta
    shippingElement.textContent = "sob consulta";
    totalElement.textContent = formatPrice(total);
  } else {
    shippingTotal = freteInfo;
    shippingElement.textContent = formatPrice(shippingTotal);
    totalElement.textContent = formatPrice(total + shippingTotal);
  }
}

function openCart() {
  renderCart();
  // populate frete selects with user data when logged
  const usuario = getLoggedUser();
  const estadoSelect = document.getElementById("frete-estado");
  const cidadeSelect = document.getElementById("frete-cidade");
  const bairroSelect = document.getElementById("frete-bairro");

  if (usuario) {
    if (estadoSelect) estadoSelect.value = usuario.estado || "pe";
    if (cidadeSelect) cidadeSelect.value = usuario.cidade || "recife";
    populateBairroSelect(
      cidadeSelect ? cidadeSelect.value : null,
      usuario.bairro,
    );
    if (bairroSelect && usuario.bairro) bairroSelect.value = usuario.bairro;
  } else {
    populateBairroSelect(cidadeSelect ? cidadeSelect.value : null, null);
  }

  // when cidade changes, refresh bairros
  if (cidadeSelect) {
    cidadeSelect.onchange = () => {
      populateBairroSelect(cidadeSelect.value, null);
      renderCart();
    };
  }

  // when user changes shipping selects, recalc and optionally save
  ["frete-estado", "frete-cidade", "frete-bairro"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.onchange = () => {
      // save to usuarioLogado if present
      const u = getLoggedUser();
      if (u) {
        const estado = document.getElementById("frete-estado").value;
        const cidade = document.getElementById("frete-cidade").value;
        const bairro = document.getElementById("frete-bairro").value;
        u.estado = estado;
        u.cidade = cidade;
        u.bairro = bairro;
        localStorage.setItem("usuarioLogado", JSON.stringify(u));
      }
      renderCart();
    };
  });

  document.getElementById("cart-modal-overlay").classList.remove("hidden");
}

// helper: get logged user object or null
function getLoggedUser() {
  try {
    const u = JSON.parse(localStorage.getItem("usuarioLogado"));
    return u && Object.keys(u).length ? u : null;
  } catch (e) {
    return null;
  }
}

// helper to normalize text (remove accents, lowercase)
function normalizeText(s) {
  if (!s) return "";
  return String(s)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

// helper: determine shipping based on address object (estado, cidade, bairro)
function determineShipping(address) {
  if (!address || !address.estado) return null; // sob consulta
  const estado = normalizeText(address.estado);
  const cidade = normalizeText(address.cidade);
  const bairro = normalizeText(address.bairro);

  // Fora de Pernambuco -> sob consulta
  if (estado !== "pe" && estado !== "pernambuco") return null;

  // Recife rules
  if (cidade.includes("recife")) {
    // Boa Vista + bairros vizinhos da região central -> R$6,00
    const centralKeywords = [
      "boa vista",
      "recife antigo",
      "centro",
      "derby",
      "espinheiro",
      "graças",
      "cabanga",
      "coelhos",
      "ilha do Leite",
      "ilha Joana Bezerra",
      "paissandu",
      "santo amaro",
      "santo antonio",
      "sao jose",
      "soledade",
    ];
    for (const kw of centralKeywords) {
      if (bairro.includes(kw)) return 6.0;
    }
    // demais bairros do Recife
    return 12.0;
  }

  // Olinda, Jaboatão dos Guararapes, Caruaru -> R$12
  if (
    cidade.includes("olinda") ||
    cidade.includes("jaboatao") ||
    cidade.includes("jaboatao dos guararapes") ||
    cidade.includes("caruaru")
  ) {
    return 12.0;
  }

  // Demais cidades de Pernambuco -> R$12
  if (estado === "pe" || estado === "pernambuco") return 12.0;

  return null; // default sob consulta
}

// populate bairro select with some common options and user's bairro
function populateBairroSelect(cidade, userBairro) {
  const bairroSelect = document.getElementById("frete-bairro");
  if (!bairroSelect) return;
  bairroSelect.innerHTML = "";
  const addOption = (val, label) => {
    const o = document.createElement("option");
    o.value = val;
    o.textContent = label;
    bairroSelect.appendChild(o);
  };

  if (!cidade) {
    addOption("", "Selecione o bairro");
    return;
  }

  if (cidade.includes("recife")) {
    addOption("boa vista", "Boa Vista");
    addOption("centro", "Centro");
    addOption("cabanga", "cabanga");
    addOption("coelhos", "coelhos");
    addOption("ilha do Leite", "ilha do Leite");
    addOption("ilha Joana Bezerra", "ilha Joana Bezerra");
    addOption("paissandu", "paissandu");
    addOption("espinheiro", "Espinheiro");
    addOption("deramado", "Demais bairros");
  } else if (cidade.includes("olinda")) {
    addOption("olinda-centro", "Olinda Centro");
    addOption("demais", "Demais bairros de Olinda");
  } else {
    addOption(userBairro || "", userBairro || "Outro bairro");
  }

  // if user has bairro not in list, add it
  if (userBairro) {
    const exists = Array.from(bairroSelect.options).some(
      (o) => o.value === userBairro.toLowerCase(),
    );
    if (!exists) {
      addOption(userBairro.toLowerCase(), userBairro);
    }
  }
}

function closeCart(event) {
  if (event && event.target.id === "cart-modal-overlay") {
    document.getElementById("cart-modal-overlay").classList.add("hidden");
  } else if (!event) {
    document.getElementById("cart-modal-overlay").classList.add("hidden");
  }
}

function increaseQuantity(productId) {
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;
  item.quantity += 1;
  updateCartDisplay();
  renderCart();
}

function decreaseQuantity(productId) {
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;
  if (item.quantity > 1) {
    item.quantity -= 1;
  } else {
    cart = cart.filter((entry) => entry.id !== productId);
  }
  updateCartDisplay();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter((entry) => entry.id !== productId);
  updateCartDisplay();
  renderCart();
}

function checkoutCart() {
  if (cart.length === 0) {
    showToast("Seu carrinho está vazio.");
    return;
  }
  // open checkout modal to perform login/address/payment steps
  openCheckout();
}

function openCheckout() {
  const overlay = document.getElementById("checkout-modal-overlay");
  if (!overlay) return;
  overlay.classList.remove("hidden");

  const user = getLoggedUser();
  if (user) {
    // skip login, go to address step
    showCheckoutStep("address");
    fillAddressFieldsFromUser(user);
  } else {
    showCheckoutStep("login");
  }
}

function closeCheckout(event) {
  if (event && event.target && event.target.id === "checkout-modal-overlay") {
    document.getElementById("checkout-modal-overlay").classList.add("hidden");
  } else if (!event) {
    document.getElementById("checkout-modal-overlay").classList.add("hidden");
  }
}

function showCheckoutStep(step) {
  const login = document.getElementById("checkout-step-login");
  const addr = document.getElementById("checkout-step-address");
  const pay = document.getElementById("checkout-step-payment");
  if (login) login.classList.add("hidden");
  if (addr) addr.classList.add("hidden");
  if (pay) pay.classList.add("hidden");

  if (step === "login")
    document.getElementById("checkout-step-login").classList.remove("hidden");
  if (step === "address")
    document.getElementById("checkout-step-address").classList.remove("hidden");
  if (step === "payment")
    document.getElementById("checkout-step-payment").classList.remove("hidden");
}

function checkoutHandleLogin() {
  const email = (
    document.getElementById("checkout-login-email").value || ""
  ).trim();
  const senha = (
    document.getElementById("checkout-login-senha").value || ""
  ).trim();
  const msg = document.getElementById("checkout-login-msg");
  msg.textContent = "";
  if (!email || !senha) {
    msg.textContent = "Preencha email e senha.";
    return;
  }
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const usuario = usuarios.find((u) => u.email === email && u.senha === senha);
  if (!usuario) {
    msg.textContent = "Email ou senha inválidos.";
    return;
  }
  // set usuarioLogado
  localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
  fillAddressFieldsFromUser(usuario);
  showCheckoutStep("address");
}

function showSignupFromCheckout() {
  document.getElementById("checkout-login-box").style.display = "none";
  document.getElementById("checkout-signup-box").style.display = "block";
}

function showLoginFromCheckout() {
  document.getElementById("checkout-login-box").style.display = "block";
  document.getElementById("checkout-signup-box").style.display = "none";
}

function checkoutHandleSignup() {
  const nome = (
    document.getElementById("checkout-cad-nome").value || ""
  ).trim();
  const email = (
    document.getElementById("checkout-cad-email").value || ""
  ).trim();
  const senha = (
    document.getElementById("checkout-cad-senha").value || ""
  ).trim();
  const msg = document.getElementById("checkout-cad-msg");
  msg.textContent = "";
  if (!nome || !email || !senha) {
    msg.textContent = "Preencha todos os campos.";
    return;
  }
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  if (usuarios.find((u) => u.email === email)) {
    msg.textContent = "Email já cadastrado.";
    return;
  }
  const usuario = { nome, email, senha };
  usuarios.push(usuario);
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
  fillAddressFieldsFromUser(usuario);
  showCheckoutStep("address");
}

function fillAddressFieldsFromUser(u) {
  if (!u) return;
  const setIf = (id, val) => {
    const el = document.getElementById(id);
    if (el && val) el.value = val;
  };
  setIf("checkout-del-endereco", u.endereco || "");
  setIf("checkout-del-numero", u.numero || "");
  setIf("checkout-del-complemento", u.complemento || "");
  setIf("checkout-del-bairro", u.bairro || "");
  setIf("checkout-del-cidade", u.cidade || "");
  setIf("checkout-del-estado", u.estado || "");
  setIf("checkout-del-cep", u.cep || "");
}

function checkoutBackToLogin() {
  showCheckoutStep("login");
}

function checkoutConfirmAddresses() {
  // copy delivery to billing if checkbox checked
  const same = document.getElementById("checkout-same-billing").checked;
  const u = JSON.parse(localStorage.getItem("usuarioLogado")) || {};
  u.endereco = document.getElementById("checkout-del-endereco").value.trim();
  u.numero = document.getElementById("checkout-del-numero").value.trim();
  u.complemento = document
    .getElementById("checkout-del-complemento")
    .value.trim();
  u.bairro = document.getElementById("checkout-del-bairro").value.trim();
  u.cidade = document
    .getElementById("checkout-del-cidade")
    .value.trim()
    .toLowerCase();
  u.estado = document
    .getElementById("checkout-del-estado")
    .value.trim()
    .toLowerCase();
  u.cep = document.getElementById("checkout-del-cep").value.trim();

  if (!same) {
    // use billing fields
    u.billing = {
      endereco: document.getElementById("checkout-bill-endereco").value.trim(),
      numero: document.getElementById("checkout-bill-numero").value.trim(),
      complemento: document
        .getElementById("checkout-bill-complemento")
        .value.trim(),
      bairro: document.getElementById("checkout-bill-bairro").value.trim(),
      cidade: document
        .getElementById("checkout-bill-cidade")
        .value.trim()
        .toLowerCase(),
      estado: document
        .getElementById("checkout-bill-estado")
        .value.trim()
        .toLowerCase(),
      cep: document.getElementById("checkout-bill-cep").value.trim(),
    };
  } else {
    u.billing = null;
  }

  localStorage.setItem("usuarioLogado", JSON.stringify(u));
  showCheckoutStep("payment");
}

// show/hide billing fields when checkbox toggled
document.addEventListener("DOMContentLoaded", () => {
  const chk = document.getElementById("checkout-same-billing");
  if (chk) {
    chk.addEventListener("change", () => {
      const billing = document.getElementById("checkout-billing");
      if (chk.checked) billing.style.display = "none";
      else billing.style.display = "block";
    });
  }
});

function checkoutBackToAddress() {
  showCheckoutStep("address");
}

function checkoutFinalize() {
  // basic validation
  const name = (
    document.getElementById("checkout-card-name").value || ""
  ).trim();
  const number = (
    document.getElementById("checkout-card-number").value || ""
  ).trim();
  const expiry = (
    document.getElementById("checkout-card-expiry").value || ""
  ).trim();
  const cvc = (document.getElementById("checkout-card-cvc").value || "").trim();
  if (!name || !number || !expiry || !cvc) {
    showToast("Preencha todos os dados de pagamento.");
    return;
  }

  // finalize order
  cart = [];
  updateCartDisplay();
  renderCart();
  document.getElementById("checkout-modal-overlay").classList.add("hidden");
  showToast("Compra finalizada com sucesso!");
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

window.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderProducts("todos");
  updateCartDisplay();
});

// Bind buscar CEP button in cart modal
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("frete-buscar-cep");
  const cepInput = document.getElementById("frete-cep");
  if (btn) btn.addEventListener("click", buscarCepCarrinho);
  if (cepInput) {
    cepInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        buscarCepCarrinho();
      }
    });
  }
});

function buscarCepCarrinho() {
  const cepEl = document.getElementById("frete-cep");
  const msg = document.getElementById("frete-cep-msg");
  if (!cepEl) return;
  const cep = (cepEl.value || "").replace(/\D/g, "");
  if (!cep) {
    if (msg) msg.textContent = "Informe um CEP válido.";
    return;
  }
  if (msg) msg.textContent = "Buscando...";

  fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then((r) => r.json())
    .then((data) => {
      if (data.erro) {
        if (msg) msg.textContent = "CEP não encontrado.";
        return;
      }
      const uf = data.uf || "";
      const localidade = (data.localidade || "").toLowerCase();
      const bairro = (data.bairro || "").toLowerCase();

      const estadoSelect = document.getElementById("frete-estado");
      const cidadeSelect = document.getElementById("frete-cidade");

      if (estadoSelect) estadoSelect.value = uf ? uf.toLowerCase() : "pe";

      // map localidade to our city options
      if (cidadeSelect) {
        if (localidade.includes("recife")) cidadeSelect.value = "recife";
        else if (localidade.includes("olinda")) cidadeSelect.value = "olinda";
        else if (
          localidade.includes("jaboatao") ||
          localidade.includes("jaboat")
        )
          cidadeSelect.value = "jaboatao dos guararapes";
        else cidadeSelect.value = "outra";

        populateBairroSelect(cidadeSelect.value, bairro);
      }

      const bairroSelect = document.getElementById("frete-bairro");
      if (bairroSelect && bairro) {
        // try to select matching option
        const opt = Array.from(bairroSelect.options).find(
          (o) =>
            o.value === bairro || o.textContent.toLowerCase().includes(bairro),
        );
        if (opt) bairroSelect.value = opt.value;
        else {
          // add option
          const o = document.createElement("option");
          o.value = bairro;
          o.textContent = data.bairro || bairro;
          bairroSelect.appendChild(o);
          bairroSelect.value = bairro;
        }
      }

      if (msg) msg.textContent = "Endereço preenchido.";

      // save to usuarioLogado if present
      const u = getLoggedUser();
      if (u) {
        u.cep = cep;
        u.estado = (uf || u.estado || "").toLowerCase();
        u.cidade = (data.localidade || u.cidade || "").toLowerCase();
        u.bairro = data.bairro || u.bairro || "";
        localStorage.setItem("usuarioLogado", JSON.stringify(u));
      }

      renderCart();
    })
    .catch((err) => {
      if (msg) msg.textContent = "Erro ao consultar CEP.";
    });
}
