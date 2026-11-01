export const SLOTS_CONFIG = [
  {
    id: 'carnavalesco',
    name: 'Carnavalesco',
    category: 'Artes & Conceito',
    icon: 'palette',
    quesitos: ['Enredo', 'Alegorias', 'Fantasias'],
    description: 'Cria o tema, os figurinos e os carros alegóricos da escola.',
    badgeColor: '#ec4899',
    accentColor: '#f43f5e'
  },
  {
    id: 'interprete',
    name: 'Intérprete',
    category: 'Música & Voz',
    icon: 'mic',
    quesitos: ['Samba-Enredo', 'Harmonia'],
    description: 'Puxa o samba com potência, empolgação e afinação na avenida.',
    badgeColor: '#3b82f6',
    accentColor: '#2563eb'
  },
  {
    id: 'diretor_harmonia',
    name: 'Diretor de Harmonia',
    category: 'Organização & Pista',
    icon: 'whistle',
    quesitos: ['Harmonia', 'Evolução'],
    description: 'Controla o canto dos componentes, o andamento das alas e o tempo de pista.',
    badgeColor: '#10b981',
    accentColor: '#059669'
  },
  {
    id: 'coreografo',
    name: 'Coreógrafo',
    category: 'Dança & Efeito',
    icon: 'sparkles',
    quesitos: ['Comissão de Frente'],
    description: 'Comanda o abre-alas dramático e as surpresas da comissão de frente.',
    badgeColor: '#8b5cf6',
    accentColor: '#7c3aed'
  },
  {
    id: 'mestre_bateria',
    name: 'Mestre de Bateria',
    category: 'Ritmo & Cadência',
    icon: 'drum',
    quesitos: ['Bateria'],
    description: 'Comanda os ritmistas, as bossas e o coração pulsante da escola.',
    badgeColor: '#f59e0b',
    accentColor: '#d97706'
  },
  {
    id: 'casal_ms_pb',
    name: 'Mestre-Sala e Porta-Bandeira',
    category: 'Tradição & Bailado',
    icon: 'flag',
    quesitos: ['Mestre-Sala e Porta-Bandeira'],
    description: 'Conduz o pavilhão sagrado com cortejo, elegância e precisão.',
    badgeColor: '#06b6d4',
    accentColor: '#0891b2'
  }
];

export const INITIAL_CARDS = [
  // Carnavalescos
  {
    id: 'card_carn_1',
    role: 'carnavalesco',
    name: 'Rosa de Albuquerque',
    title: 'Gênia Barroca',
    rarity: 'Lendária',
    tier: 5,
    notaGeral: 9.9,
    cost: 45000,
    attributes: {
      criatividade: 99,
      luxo: 96,
      acabamento: 98,
      pontualidade: 88
    },
    specialSkill: 'Carrossel Dourado: +0.2 em Alegorias caso o orçamento esteja acima de 70%.',
    impactQuesitos: { 'Alegorias': '+0.3', 'Fantasias': '+0.2', 'Enredo': '+0.2' },
    sinergia: 'Combina perfeitamente com Coreógrafos de linguagem teatral.',
    bio: 'Mais de 30 carnavais de consagração e múltiplos estandartes de ouro com enredos históricos marcantes.',
    avatarSeed: 'rosa'
  },
  {
    id: 'card_carn_2',
    role: 'carnavalesco',
    name: 'Leandro Antunes',
    title: 'Visionário Contemporâneo',
    rarity: 'Épica',
    tier: 4,
    notaGeral: 9.7,
    cost: 32000,
    attributes: {
      criatividade: 95,
      luxo: 89,
      acabamento: 92,
      pontualidade: 94
    },
    specialSkill: 'Efeito Pop: +0.2 em Enredo com temas afro-brasileiros ou de cultura popular.',
    impactQuesitos: { 'Enredo': '+0.3', 'Alegorias': '+0.1', 'Fantasias': '+0.1' },
    sinergia: 'Excelente química com Mestres de Bateria ousados.',
    bio: 'Conhecido pelas paletas vibrantes e esculturas colossais que desafiam as alturas da Sapucaí.',
    avatarSeed: 'leandro'
  },
  {
    id: 'card_carn_3',
    role: 'carnavalesco',
    name: 'Tadeu do Barracão',
    title: 'Mestre da Raiz',
    rarity: 'Rara',
    tier: 3,
    notaGeral: 9.4,
    cost: 18000,
    attributes: {
      criatividade: 90,
      luxo: 82,
      acabamento: 94,
      pontualidade: 96
    },
    specialSkill: 'Economia Criativa: reduz custos de alegoria em 15% mantendo notas altas.',
    impactQuesitos: { 'Alegorias': '+0.1', 'Fantasias': '+0.2' },
    sinergia: 'Gera bônus de comunidade se a escola tiver alta identidade local.',
    bio: 'Veterano do samba que sabe transformar sucata e tecidos humildes em ouro puro na avenida.',
    avatarSeed: 'tadeu'
  },

  // Intérpretes
  {
    id: 'card_int_1',
    role: 'interprete',
    name: 'Tinguinha da Viola',
    title: 'Voz de Trovão',
    rarity: 'Lendária',
    tier: 5,
    notaGeral: 10.0,
    cost: 48000,
    attributes: {
      potenciaVocal: 100,
      afinado: 98,
      carisma: 99,
      folegoPista: 97
    },
    specialSkill: 'Grito de Guerra Lendário: contagia as arquibancadas e eleva a Harmonia em +0.3.',
    impactQuesitos: { 'Samba-Enredo': '+0.3', 'Harmonia': '+0.3' },
    sinergia: 'Máxima harmonia quando escalado com Baterias de andamento moderado.',
    bio: 'Uma lenda viva dos sambódromos; o microfone ganha vida própria quando ele pisa na avenida.',
    avatarSeed: 'tinguinha'
  },
  {
    id: 'card_int_2',
    role: 'interprete',
    name: 'Marquinhos Melodia',
    title: 'Garganta de Aço',
    rarity: 'Épica',
    tier: 4,
    notaGeral: 9.6,
    cost: 29000,
    attributes: {
      potenciaVocal: 93,
      afinado: 96,
      carisma: 94,
      folegoPista: 92
    },
    specialSkill: 'Segunda Voz Perfeita: anula oscilações de afinação em caso de chuva.',
    impactQuesitos: { 'Samba-Enredo': '+0.2', 'Harmonia': '+0.2' },
    sinergia: 'Aumenta a empolgação da ala de compositores.',
    bio: 'Consistente, afinado como um instrumento de cordas e amado pelos componentes das alas.',
    avatarSeed: 'marquinhos'
  },

  // Diretores de Harmonia
  {
    id: 'card_harm_1',
    role: 'diretor_harmonia',
    name: 'Mestre Claudinho Relógio',
    title: 'General da Pista',
    rarity: 'Lendária',
    tier: 5,
    notaGeral: 9.9,
    cost: 42000,
    attributes: {
      disciplina: 99,
      cantoDasAlas: 98,
      controleCronometro: 100,
      lideranca: 97
    },
    specialSkill: 'Sem Buracos: impede abertura de clarões mesmo em alegorias pesadas com problemas.',
    impactQuesitos: { 'Evolução': '+0.3', 'Harmonia': '+0.2' },
    sinergia: 'Equilibra o andamento perfeito com a Bateria.',
    bio: 'Nunca deixou uma escola estourar o tempo nem correr nos últimos minutos da dispersão.',
    avatarSeed: 'claudinho'
  },
  {
    id: 'card_harm_2',
    role: 'diretor_harmonia',
    name: 'Dona Jurema do Samba',
    title: 'Coração da Comunidade',
    rarity: 'Épica',
    tier: 4,
    notaGeral: 9.6,
    cost: 28000,
    attributes: {
      disciplina: 92,
      cantoDasAlas: 99,
      controleCronometro: 93,
      lideranca: 96
    },
    specialSkill: 'Canto Uníssono: faz todas as 30 alas cantarem o samba do início ao fim.',
    impactQuesitos: { 'Harmonia': '+0.3', 'Evolução': '+0.1' },
    sinergia: 'Excelente sinergia com Intérpretes carismáticos.',
    bio: 'Respeitada por todos os chefes de ala, sua autoridade materna mantém a escola cantando alto.',
    avatarSeed: 'jurema'
  },

  // Coreógrafos
  {
    id: 'card_core_1',
    role: 'coreografo',
    name: 'Patrick Montiel',
    title: 'Mago do Ilusionismo',
    rarity: 'Lendária',
    tier: 5,
    notaGeral: 10.0,
    cost: 46000,
    attributes: {
      impactoVisual: 100,
      precisaoTecnica: 97,
      originalidade: 99,
      efeitoSurpresa: 100
    },
    specialSkill: 'Truque de Ilusão: nota 10 garantida em Comissão de Frente em caso de desfile noturno.',
    impactQuesitos: { 'Comissão de Frente': '+0.4' },
    sinergia: 'Ganha bônus de nota com temas que permitam maquiagem artística elaborada.',
    bio: 'Criador de comissões antológicas com trocas de roupa mágicas e personagens voadores.',
    avatarSeed: 'patrick'
  },
  {
    id: 'card_core_2',
    role: 'coreografo',
    name: 'Helena Soares',
    title: 'Dança das Tradições',
    rarity: 'Épica',
    tier: 4,
    notaGeral: 9.5,
    cost: 27000,
    attributes: {
      impactoVisual: 92,
      precisaoTecnica: 98,
      originalidade: 91,
      efeitoSurpresa: 94
    },
    specialSkill: 'Saudação dos Orixás: pureza e reverência impecável para os jurados mais conservadores.',
    impactQuesitos: { 'Comissão de Frente': '+0.2' },
    sinergia: 'Perfeita união com Casais de Mestre-Sala tradicionais.',
    bio: 'Formada em dança clássica e afro, traz elegância e respeito às matrizes do samba.',
    avatarSeed: 'helena'
  },

  // Mestres de Bateria
  {
    id: 'card_bat_1',
    role: 'mestre_bateria',
    name: 'Mestre Lourival da Cadência',
    title: 'Patriarca do Ritmo',
    rarity: 'Lendária',
    tier: 5,
    notaGeral: 10.0,
    cost: 50000,
    attributes: {
      cadencia: 99,
      ousadiaBossas: 98,
      afinacaoSurdos: 100,
      firmezaDirecao: 99
    },
    specialSkill: 'Bossa do Paradão: 32 tempos sem marcação que levantam as arquibancadas inteiras.',
    impactQuesitos: { 'Bateria': '+0.4', 'Harmonia': '+0.1' },
    sinergia: 'Aumenta a precisão de tempo do Diretor de Harmonia.',
    bio: 'Comanda mais de 280 ritmistas com a precisão de uma orquestra sinfônica popular.',
    avatarSeed: 'lourival'
  },
  {
    id: 'card_bat_2',
    role: 'mestre_bateria',
    name: 'Mestre Beto Swing',
    title: 'Fúria dos Tamborins',
    rarity: 'Épica',
    tier: 4,
    notaGeral: 9.6,
    cost: 31000,
    attributes: {
      cadencia: 96,
      ousadiaBossas: 97,
      afinacaoSurdos: 94,
      firmezaDirecao: 95
    },
    specialSkill: 'Carreto Veloz: aceleração precisa na medida para recuperar atrasos de pista.',
    impactQuesitos: { 'Bateria': '+0.2', 'Evolução': '+0.1' },
    sinergia: 'Combina muito bem com sambas de ritmo acelerado.',
    bio: 'Jovem maestro de bateria famoso pelos desenhos criativos dos tamborins e caixas rufadas.',
    avatarSeed: 'beto'
  },

  // Casal de Mestre-Sala e Porta-Bandeira
  {
    id: 'card_casal_1',
    role: 'casal_ms_pb',
    name: 'Luciano & Marcella',
    title: 'Majestades do Asfalto',
    rarity: 'Lendária',
    tier: 5,
    notaGeral: 10.0,
    cost: 49000,
    attributes: {
      sincronismo: 100,
      posturaElegancia: 100,
      giroBandeira: 99,
      cumplicidade: 99
    },
    specialSkill: 'Vento Favorável: o pavilhão nunca se enrola, garantindo desfraldamento majestoso.',
    impactQuesitos: { 'Mestre-Sala e Porta-Bandeira': '+0.4' },
    sinergia: 'Bônus mútuo caso as fantasias de ambos pesem menos de 15kg.',
    bio: 'Dança fluida como a água e passos de reverência milimétricos que arrancam lágrimas do público.',
    avatarSeed: 'casal1'
  },
  {
    id: 'card_casal_2',
    role: 'casal_ms_pb',
    name: 'Julinho & Rute',
    title: 'Nobreza Imperial',
    rarity: 'Épica',
    tier: 4,
    notaGeral: 9.7,
    cost: 33000,
    attributes: {
      sincronismo: 96,
      posturaElegancia: 98,
      giroBandeira: 96,
      cumplicidade: 95
    },
    specialSkill: 'Meia Volta Perfeita: notas 10 em todas as cabines de jurados.',
    impactQuesitos: { 'Mestre-Sala e Porta-Bandeira': '+0.2' },
    sinergia: 'Potencializa o prestígio da comunidade na apuração.',
    bio: 'Mais de 10 anos desfilando juntos, conhecem cada centímetro da Marquês de Sapucaí.',
    avatarSeed: 'casal2'
  }
];

export const INITIAL_SCHOOL = {
  nome: 'G.R.E.S. Estrela da Leopoldina',
  cores: 'Verde e Dourado',
  comunidade: 95,
  orcamentoTotal: 300000,
  prestígio: 'Grupo Especial',
  ano: 2026,
  temporada: 'Temporada Oficial',
  fase: 'Montagem do Desfile'
};
