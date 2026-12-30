/**
 * Paleta de cores oficial (primária, secundária e destaque) de cada escola para colorir
 * os carros alegóricos, bandeira e alas do desfile 2D.
 */
export const SCHOOL_PALETTES = {
  portela: { primary: '#0284c7', secondary: '#ffffff', accent: '#facc15' },
  mangueira: { primary: '#16a34a', secondary: '#ec4899', accent: '#facc15' },
  'beija-flor': { primary: '#1d4ed8', secondary: '#ffffff', accent: '#60a5fa' },
  salgueiro: { primary: '#dc2626', secondary: '#ffffff', accent: '#facc15' },
  mocidade: { primary: '#16a34a', secondary: '#ffffff', accent: '#facc15' },
  imperatriz: { primary: '#15803d', secondary: '#ffffff', accent: '#eab308' },
  tijuca: { primary: '#1e3a8a', secondary: '#facc15', accent: '#38bdf8' },
  'vila-isabel': { primary: '#0284c7', secondary: '#ffffff', accent: '#facc15' },
  'grande-rio': { primary: '#16a34a', secondary: '#dc2626', accent: '#ffffff' },
  viradouro: { primary: '#dc2626', secondary: '#ffffff', accent: '#facc15' },
  tuiuti: { primary: '#1e3a8a', secondary: '#facc15', accent: '#ffffff' },
  'porto-da-pedra': { primary: '#dc2626', secondary: '#ffffff', accent: '#f59e0b' },
  'uniao-da-ilha': { primary: '#1d4ed8', secondary: '#dc2626', accent: '#ffffff' },
  'uniao-de-marica': { primary: '#dc2626', secondary: '#ffffff', accent: '#facc15' },
  'imperio-serrano': { primary: '#15803d', secondary: '#ffffff', accent: '#facc15' },
  'sao-clemente': { primary: '#111827', secondary: '#facc15', accent: '#ffffff' },
  estacio: { primary: '#dc2626', secondary: '#ffffff', accent: '#facc15' },
  'unidos-de-padre-miguel': { primary: '#b91c1c', secondary: '#ffffff', accent: '#facc15' },
  caprichosos: { primary: '#1d4ed8', secondary: '#06b6d4', accent: '#ffffff' },
  'default-escola': { primary: '#0284c7', secondary: '#facc15', accent: '#ffffff' }
};

/**
 * Regras declarativas de narração por momento do desfile.
 * Cada entrada define o progresso (`at`), quais quesitos compõem a leitura,
 * os limites de faixa (`high` / `mid`) e os 3 textos correspondentes.
 */
const COMMENTARY_STAGES = [
  {
    at: 14,
    quesitos: ['comissao_frente', 'comissao'],
    high: 39.8,
    mid: 39.3,
    texts: [
      'A linha de frente surpreendeu quem estava nas frisas! Muitos aplausos na passagem — vamos ver se os jurados tiveram a mesma leitura.',
      'A abertura passou limpa e organizada, sem grandes sustos, mas resta saber se teve o impacto que a cabine espera.',
      'Opa... um integrante acabou escorregando bem ali na frente! Teve o erro, mas daqui de cima não dá para saber se o jurado viu ou se tira ponto.'
    ]
  },
  {
    at: 27,
    quesitos: ['casal_mspb', 'casal'],
    high: 39.8,
    mid: 39.3,
    texts: [
      'Que giro bonito do pavilhão! O público reagiu de imediato — se depender da arquibancada, promete vir coisa boa nos envelopes.',
      'O casal fez o bailado com cuidado contra o vento. Passou seguro, mas o olhar do julgador lá em cima é sempre exigente.',
      'Vento traiçoeiro na pista... a bandeira deu uma leve enrolada no giro! A recuperação foi rápida, então não se sabe se vai descontar décimo.'
    ]
  },
  {
    at: 40,
    quesitos: ['alegoria'],
    high: 39.8,
    mid: 39.3,
    texts: [
      'As alegorias estão sendo aplaudidas pelo público! Muito brilho e acabamento chamando atenção desde o Abre-Alas.',
      'Os carros avançam bem iluminados pela passarela. O conjunto visual agrada, embora alguns detalhes só sejam vistos de perto pela cabine.',
      'Atenção no segundo carro: uma parte da iluminação falhou por alguns segundos. Voltou logo depois, mas fica a dúvida se a cabine anotou.'
    ]
  },
  {
    at: 53,
    quesitos: ['fantasia', 'enredo'],
    average: true,
    high: 39.75,
    mid: 39.25,
    texts: [
      'O colorido das alas está impressionando e a história parece fácil de acompanhar. Clima muito positivo nas arquibancadas.',
      'As alas passam bem vestidas e a narrativa segue seu curso, ainda que alguns setores pareçam mais discretos que outros.',
      'Alguns adereços parecem ter sofrido no calor da pista e parte da história ficou um pouco aberta à interpretação. Vamos ver como o júri avalia.'
    ]
  },
  {
    at: 66,
    quesitos: ['bateria'],
    high: 39.8,
    mid: 39.3,
    texts: [
      'A arquibancada levantou na paradinha! O ritmo empolgou a Sapucaí inteira — sinal forte, mas só a apuração vai confirmar.',
      'Os ritmistas mantêm a pulsação firme no meio da avenida, apostando na regularidade sem arriscar demais.',
      'Hum... pareceu haver uma pequena desencontrada na retomada do ritmo ali perto do recuo. Foi coisa de segundos — será que o jurado percebeu?'
    ]
  },
  {
    at: 78,
    quesitos: ['samba_enredo', 'harmonia'],
    fallbackIds: { samba_enredo: 'samba' },
    average: true,
    high: 39.75,
    mid: 39.25,
    texts: [
      'O refrão está ecoando forte pelo Sambódromo! Dá para ouvir o canto vindo das alas e das arquibancadas ao mesmo tempo.',
      'O carro de som sustenta bem o andamento e boa parte da escola acompanha o canto ao longo da pista.',
      'Em alguns trechos o canto deu uma caída de volume. A comunidade tentou puxar de volta, mas não se sabe se isso pesa na caneta.'
    ]
  },
  {
    at: 89,
    quesitos: ['evolucao'],
    high: 39.8,
    mid: 39.3,
    texts: [
      'A escola caminha solta e bem compacta rumo à dispersão, administrando o relógio com tranquilidade.',
      'Reta final controlada na pista, com os diretores ajustando o passo das últimas alas para fechar no tempo.',
      'Chegou a abrir um pequeno claro entre um carro e a ala de trás... conseguiram fechar rápido, mas fica o mistério se algum jurado viu.'
    ]
  }
];

const FINAL_POSITION_COMMENTS = [
  {
    maxPos: 3,
    text: 'O público gostou muito! A arquibancada inteira está cantando o samba na Apoteose e a escola sai da avenida com moral lá em cima.'
  },
  {
    maxPos: 6,
    text: 'Bons aplausos na dispersão! O público curtiu a apresentação e agora é aguardar os envelopes para ver onde a escola vai chegar.'
  },
  {
    maxPos: 9,
    text: 'Fim de desfile! A torcida aplaude o empenho na avenida, mas o clima é de suspense total para saber o peso de cada detalhe.'
  },
  {
    maxPos: Infinity,
    text: 'A escola encerra a passagem sob aplausos de apoio da comunidade. Houve momentos de tensão na pista — só a apuração vai dizer o estrago.'
  }
];

function getQuesitoScore(playerResult, ids) {
  const list = Array.isArray(ids) ? ids : [ids];
  const found = playerResult.quesitos?.find((item) => list.includes(item.id));
  if (!found) return 39.5;
  return Number(found.totalQuesito ?? found.subtotal ?? 39.5);
}

/**
 * Gera os comentários narrados passo a passo com clima de suspense,
 * sem revelar as notas exatas dos jurados.
 */
export function buildCommentaryTimeline(playerResult) {
  if (!playerResult) return [];

  const nome = playerResult.escolaNome || 'A escola';
  const events = [
    {
      at: 2,
      text: `${nome} está preparada para entrar na avenida! As luzes se acendem e a sirene anuncia o início do desfile.`
    }
  ];

  COMMENTARY_STAGES.forEach((stage) => {
    let score;
    if (stage.average) {
      const scores = stage.quesitos.map((id) => {
        const alt = stage.fallbackIds?.[id];
        return getQuesitoScore(playerResult, alt ? [id, alt] : [id]);
      });
      score = scores.reduce((a, b) => a + b, 0) / scores.length;
    } else {
      score = getQuesitoScore(playerResult, stage.quesitos);
    }

    const tierIdx = score >= stage.high ? 0 : score >= stage.mid ? 1 : 2;
    events.push({ at: stage.at, text: stage.texts[tierIdx] });
  });

  const pos = playerResult.posicaoFinal ?? playerResult.posicao ?? 6;
  const finalComment = FINAL_POSITION_COMMENTS.find((entry) => pos <= entry.maxPos);
  events.push({ at: 98, text: finalComment.text });

  return events;
}
