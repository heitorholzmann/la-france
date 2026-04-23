// Centralized data for the entire presentation.
// Edit texts, images, stats, playlist, and timeline here.

export const BG_MUSIC_YT_ID = "p_hdmt4vpBo"; // Camille — Le Festin (Ratatouille OST, embeddable upload)

export const slides = [
  // 1 — Hero
  {
    id: "hero",
    type: "hero",
    bg: "https://images.unsplash.com/photo-1638560597507-6b46ddd1deea?crop=entropy&cs=srgb&fm=jpg&q=85",
    eyebrow: "Une présentation",
    titleLines: ["La", "France"],
    subtitle: "Elegância, cultura e uma história que encantou o mundo",
    signature: "— Berço da arte, da moda e da liberté",
  },

  // 2 — Bem-vindo à França
  {
    id: "welcome",
    type: "info",
    bg: "https://images.unsplash.com/photo-1592561849308-3ab187d49881?crop=entropy&cs=srgb&fm=jpg&q=85",
    eyebrow: "Bienvenue",
    title: "Bem-vindo à França",
    paragraphs: [
      "A França é um país localizado na Europa Ocidental, famoso por sua capital luminosa, Paris, e por uma rica tapeçaria de paisagens que vão dos Alpes à Riviera. Seu idioma oficial é o francês, e seu território combina modernidade urbana com vilarejos medievais preservados.",
      "Reconhecida como uma das maiores potências culturais do planeta, a França moldou profundamente a história das artes, da filosofia, da culinária e da moda ocidentais — uma influência que se estende até os dias de hoje.",
    ],
    stats: [
      { label: "Habitantes", value: "68M" },
      { label: "Patrimônios UNESCO", value: "49" },
      { label: "Turistas / ano", value: "90M+" },
      { label: "Regiões", value: "18" },
    ],
  },

  // 3 — Comida Típica
  {
    id: "food",
    type: "food",
    bg: "https://images.unsplash.com/photo-1675125530520-cbd142b630b0?crop=entropy&cs=srgb&fm=jpg&q=85",
    eyebrow: "La Cuisine",
    title: "Comida Típica",
    intro:
      "A culinária francesa possui séculos de tradição e é reconhecida como uma das melhores e mais sofisticadas do mundo. Lar de escolas de gastronomia como a famosa Le Cordon Bleu, a França é destino certo para aqueles que apreciam uma boa mesa.",
    body:
      "Apesar das comidas típicas francesas apresentarem variações regionais, algumas características são marcantes em todas elas: o uso de ingredientes frescos, de alta qualidade, e o cuidado com o preparo e a apresentação dos pratos. Queijos e vinhos são pilares da mesa francesa, acompanhados pela carne de pato, o azeite de oliva, a noz-moscada e vegetais sazonais como berinjela e abobrinha.",
    dishes: [
      {
        name: "Croissant",
        origin: "Viennoiserie clássica",
        description:
          "Folheado dourado em camadas delicadas — o café da manhã mais parisiense que existe, feito de manteiga e paciência.",
        image:
          "https://images.unsplash.com/photo-1679449223735-444c4f71f0dd?crop=entropy&cs=srgb&fm=jpg&q=85",
      },
      {
        name: "Ratatouille",
        origin: "Provença",
        description:
          "Ensopado rústico de vegetais mediterrâneos — berinjela, abobrinha, tomate e ervas — cozidos lentamente até virarem poesia.",
        image:
          "https://images.unsplash.com/photo-1572453800999-e8d2d1589b7c?crop=entropy&cs=srgb&fm=jpg&q=85",
      },
      {
        name: "Gratin Dauphinois et Steak crème Champignon",
        origin: "Dauphiné",
        description:
          "Clássico prato francês gratinado de batatas com creme de leite, acompanhado de um suculento bife ao molho cremoso de champignon.",
        image:
          "/gratin.jpg",
      },
      {
        name: "Limonada Francesa",
        origin: "Paris",
        description:
          "Uma refrescante limonada com o toque sofisticado francês, ideal para acompanhar pratos refinados em um dia de verão.",
        image:
          "/limonada.png",
      },
    ],
  },

  // 4 — Músicas & Danças
  {
    id: "music",
    type: "music",
    bg: "https://images.unsplash.com/photo-1724500123028-fb58c362b826?crop=entropy&cs=srgb&fm=jpg&q=85",
    eyebrow: "La Chanson",
    title: "Músicas & Danças",
    paragraphs: [
      "A música francesa é uma das mais ricas da Europa, mesclando a chanson poética, o cabaret parisiense, o jazz manouche de Django Reinhardt e a herança erudita de Debussy e Ravel. Do acordeão nas ruas de Montmartre ao yé-yé dos anos 60, a França nunca deixou de cantar.",
      "Entre as danças tradicionais se destacam a valsa musette, o colmar, o can-can do Moulin Rouge e as danças folclóricas bretãs — cada uma carregando um pedaço do espírito festivo e elegante do país.",
    ],
    playlist: [
      {
        title: "Colmar",
        artist: "Dança folclórica francesa",
        youtubeId: "8JKKymBuHQE",
      },
      {
        title: "Non, Je Ne Regrette Rien",
        artist: "Édith Piaf",
        youtubeId: "Q3Kvu6Kgp88",
      },
      {
        title: "Happy Day in Paris",
        artist: "French Cafe 24 x 7",
        youtubeId: "wgNPCKuX9ds",
      },
    ],
  },

  // 5 — Religiões
  {
    id: "religion",
    type: "info",
    bg: "https://images.unsplash.com/photo-1712105128884-88955752e1f2?crop=entropy&cs=srgb&fm=jpg&q=85",
    eyebrow: "La Foi",
    title: "Religiões",
    paragraphs: [
      "A França é um Estado oficialmente laico desde a lei de 1905, que consagrou a separação entre Igreja e Estado. Apesar disso, o catolicismo moldou profundamente sua arquitetura, suas festas e seu calendário cultural — de Notre-Dame a Chartres.",
      "Hoje, o país abriga uma das paisagens religiosas mais diversas da Europa: convivem católicos, muçulmanos, protestantes, judeus, budistas e uma vasta população sem religião, fruto do pensamento iluminista e do secularismo.",
    ],
    stats: [
      { label: "Catolicismo", value: "47%" },
      { label: "Sem religião", value: "40%" },
      { label: "Islamismo", value: "5%" },
      { label: "Outros", value: "8%" },
    ],
  },

  // 6 — Curiosidades
  {
    id: "curiosities",
    type: "list",
    bg: "https://images.unsplash.com/photo-1505857807163-e4c177d2c3f1?crop=entropy&cs=srgb&fm=jpg&q=85",
    eyebrow: "Le Saviez-Vous",
    title: "Curiosidades",
    items: [
      {
        title: "A Torre Eiffel foi temporária",
        text: "Construída em 1889 para a Exposição Universal, deveria ser desmontada após 20 anos. Foi salva porque se revelou útil como antena de rádio.",
      },
      {
        title: "Mais de 400 tipos de queijo",
        text: "O General De Gaulle certa vez perguntou: 'Como governar um país com 246 variedades de queijo?' — hoje o número passa de 400.",
      },
      {
        title: "Consumo lendário de baguete",
        text: "Estima-se que se vendam cerca de 10 bilhões de baguetes por ano. Em 2022, a UNESCO declarou a baguete Patrimônio Imaterial da Humanidade.",
      },
      {
        title: "Capital mundial do turismo",
        text: "A França é há décadas o país mais visitado do mundo, recebendo mais turistas por ano do que sua própria população.",
      },
    ],
  },

  // 7 — Reflexão Pessoal
  {
    id: "reflection",
    type: "quote",
    bg: "https://images.unsplash.com/photo-1662486717731-293f2b6ebfa2?crop=entropy&cs=srgb&fm=jpg&q=85",
    eyebrow: "Réflexion Personnelle",
    quote:
      "Mais do que monumentos, o que mais nos impressionou é a 'Art de Vivre'. A França ensina que o tempo não deve ser apenas gasto, mas saboreado. Seja em um café demorado na calçada ou no respeito sagrado pela hora do almoço, aprendemos que a produtividade não vale nada sem a apreciação da vida.",
    author: "Reflexão sobre a essência francesa",
  },

  // 8 — Pensamento Crítico
  {
    id: "critical",
    type: "columns",
    bg: "https://images.unsplash.com/photo-1640174055151-bd0b8365e296?crop=entropy&cs=srgb&fm=jpg&q=85",
    eyebrow: "Pensée Critique",
    title: "Os Paradoxos da França",
    intro:
      "Estudar a França é aceitar suas contradições. O país do Iluminismo também foi o país do colonialismo; a terra da liberté convive com tensões sociais profundas. Pensar a França exige olhar para seus brilhos e suas sombras.",
    columns: [
      {
        title: "Luzes",
        items: [
          "Berço da Declaração dos Direitos do Homem (1789)",
          "Epicentro do Iluminismo, da filosofia e das artes",
          "Estado social robusto e cultura do bem-viver",
          "Capital mundial do turismo, da moda e da gastronomia",
        ],
      },
      {
        title: "Sombras",
        items: [
          "Passado colonial violento na África e no Oriente Médio",
          "Debates sobre laicidade e integração de minorias",
          "Desigualdades entre centros urbanos e banlieues",
          "Tensões em torno da imigração e da identidade nacional",
        ],
      },
    ],
  },

  // 9 — Tradição
  {
    id: "tradition",
    type: "info",
    bg: "https://images.unsplash.com/photo-1760372055346-6eeb72076946?crop=entropy&cs=srgb&fm=jpg&q=85",
    eyebrow: "La Tradition",
    title: "Tradição & Cultura",
    paragraphs: [
      "A tradição francesa se expressa em pequenos rituais: o café da manhã com croissant, o aperitivo antes do jantar, o passeio dominical pela praça do vilarejo. Esses gestos, repetidos há séculos, formam o tecido invisível do cotidiano.",
      "Festas como o 14 de Julho (Fête Nationale), a Fête de la Musique e os mercados de Natal alsacianos reafirmam todos os anos o vínculo entre o povo francês e sua memória coletiva.",
    ],
    stats: [
      { label: "Vinhedos", value: "750k" },
      { label: "Queijos tradicionais", value: "400+" },
      { label: "Festivais anuais", value: "2.500" },
      { label: "Museus", value: "1.200+" },
    ],
  },

  // 10 — Evolução Histórica
  {
    id: "history",
    type: "timeline",
    bg: "https://images.unsplash.com/photo-1699303088143-b04d23643bd9?crop=entropy&cs=srgb&fm=jpg&q=85",
    eyebrow: "L'Histoire",
    title: "Evolução Histórica",
    entries: [
      {
        year: "52 a.C.",
        title: "Gália Romana",
        text: "Júlio César conquista a Gália na Batalha de Alésia, integrando o território ao Império Romano.",
      },
      {
        year: "800",
        title: "Carlos Magno",
        text: "Coroado imperador em Roma, unifica grande parte da Europa e funda as bases da futura França medieval.",
      },
      {
        year: "1337–1453",
        title: "Guerra dos Cem Anos",
        text: "Século de conflitos com a Inglaterra; Joana d'Arc torna-se símbolo da resistência francesa.",
      },
      {
        year: "1789",
        title: "Revolução Francesa",
        text: "Queda da Bastilha e a Declaração dos Direitos do Homem reescrevem a ideia de cidadania no mundo.",
      },
      {
        year: "1804",
        title: "Império Napoleônico",
        text: "Napoleão Bonaparte é coroado imperador e difunde o Código Civil pela Europa.",
      },
      {
        year: "1870",
        title: "Terceira República",
        text: "Após a derrota para a Prússia, nasce uma república duradoura que consolida a laicidade.",
      },
      {
        year: "1914–1945",
        title: "Duas Guerras Mundiais",
        text: "A França sofre perdas enormes, é ocupada e libertada; De Gaulle simboliza a resistência.",
      },
      {
        year: "1957",
        title: "União Europeia",
        text: "Cofundadora do Tratado de Roma, a França torna-se pilar da construção europeia.",
      },
      {
        year: "Hoje",
        title: "República Contemporânea",
        text: "Potência cultural, diplomática e tecnológica, a França continua reinventando-se no século XXI.",
      },
    ],
  },

  // 11 — Influência de Massa
  {
    id: "influence",
    type: "columns-three",
    bg: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Louis_Vuitton_flagship_store_at_Avenue_des_Champs-%C3%89lys%C3%A9es_%2822288053650%29.jpg",
    eyebrow: "L'Influence",
    title: "Influência de Massa",
    intro:
      "Poucos países irradiam tanta influência cultural quanto a França. Paris continua a ser capital simbólica da moda, do cinema autoral e do pensamento, exportando estética, ideias e modos de viver para o mundo inteiro.",
    columns: [
      {
        icon: "✦",
        title: "Moda",
        text: "De Chanel a Dior, de Saint Laurent a Balenciaga: a alta-costura nasceu em Paris e ainda dita o ritmo das passarelas do mundo.",
      },
      {
        icon: "✦",
        title: "Cinema",
        text: "A Nouvelle Vague reinventou a linguagem do cinema; o Festival de Cannes continua sendo a vitrine mais cobiçada do planeta.",
      },
      {
        icon: "✦",
        title: "Filosofia",
        text: "Descartes, Voltaire, Rousseau, Sartre, Beauvoir, Foucault — a filosofia francesa moldou a modernidade e segue em movimento.",
      },
    ],
  },

  // 12 — Conclusão
  {
    id: "merci",
    type: "hero",
    variant: "outro",
    bg: "https://images.unsplash.com/photo-1767593270074-5ac5b4925eb2?crop=entropy&cs=srgb&fm=jpg&q=85",
    eyebrow: "Fin",
    titleLines: ["Merci"],
    subtitle: "Obrigado por esta viagem à alma francesa — à prochaine.",
    signature: "— Paris • Lumière éternelle",
  },
];
