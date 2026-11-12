import { calculateDeckStats } from './synergy';

/**
 * Total de escolas no desfile (1 escola do jogador + 11 escolas comandadas pela máquina)
 * e total de jurados (4 jurados por quesito x 10 quesitos = 40 jurados).
 */
export const TOTAL_ESCOLAS_DESFILE = 12;
export const JURADOS_POR_QUESITO = 4;
export const TOTAL_JURADOS_APURACAO = 40;

/**
 * Definição oficial dos 10 Quesitos da Apuração do Carnaval
 * Cada quesito possui 4 jurados exclusivos (totalizando 40 jurados no desfile).
 */
export const QUESITOS_CONFIG = [
  {
    id: 'alegoria',
    ordem: 1,
    sigla: 'ALE',
    nome: 'Alegoria',
    nomeCompleto: 'Alegorias e Adereços',
    icone: '🎪',
    formulaLabel: 'Carnavalesco (peso 2) + Diretor de Carnaval (peso 1) ÷ 3',
    componentes: [
      { tipo: 'carnavalesco', label: 'Carnavalesco', peso: 2 },
      { tipo: 'diretor_carnaval', label: 'Diretor de Carnaval', peso: 1 }
    ]
  },
  {
    id: 'fantasia',
    ordem: 2,
    sigla: 'FAN',
    nome: 'Fantasia',
    nomeCompleto: 'Fantasias',
    icone: '👘',
    formulaLabel: 'Carnavalesco (peso 2) + Diretor de Carnaval (peso 1) ÷ 3',
    componentes: [
      { tipo: 'carnavalesco', label: 'Carnavalesco', peso: 2 },
      { tipo: 'diretor_carnaval', label: 'Diretor de Carnaval', peso: 1 }
    ]
  },
  {
    id: 'bateria',
    ordem: 3,
    sigla: 'BAT',
    nome: 'Bateria',
    nomeCompleto: 'Bateria',
    icone: '🥁',
    formulaLabel: 'Geral do Mestre de Bateria (peso 1)',
    componentes: [
      { tipo: 'mestre_bateria', label: 'Mestre de Bateria', peso: 1 }
    ]
  },
  {
    id: 'enredo',
    ordem: 4,
    sigla: 'ENR',
    nome: 'Enredo',
    nomeCompleto: 'Enredo',
    icone: '📜',
    formulaLabel: 'Geral do Carnavalesco (peso 1)',
    componentes: [
      { tipo: 'carnavalesco', label: 'Carnavalesco', peso: 1 }
    ]
  },
  {
    id: 'harmonia',
    ordem: 5,
    sigla: 'HAR',
    nome: 'Harmonia',
    nomeCompleto: 'Harmonia',
    icone: '🎶',
    formulaLabel: 'Diretor de Carnaval (peso 1) + Intérprete (peso 1) ÷ 2',
    componentes: [
      { tipo: 'diretor_carnaval', label: 'Diretor de Carnaval', peso: 1 },
      { tipo: 'interprete', label: 'Intérprete', peso: 1 }
    ]
  },
  {
    id: 'evolucao',
    ordem: 6,
    sigla: 'EVO',
    nome: 'Evolução',
    nomeCompleto: 'Evolução',
    icone: '🏃',
    formulaLabel: 'Geral do Diretor de Carnaval (peso 1)',
    componentes: [
      { tipo: 'diretor_carnaval', label: 'Diretor de Carnaval', peso: 1 }
    ]
  },
  {
    id: 'samba_enredo',
    ordem: 7,
    sigla: 'SAM',
    nome: 'Samba-Enredo',
    nomeCompleto: 'Samba-Enredo',
    icone: '🎤',
    formulaLabel: 'Geral do Intérprete (peso 1)',
    componentes: [
      { tipo: 'interprete', label: 'Intérprete', peso: 1 }
    ]
  },
  {
    id: 'comissao_frente',
    ordem: 8,
    sigla: 'COM',
    nome: 'Comissão de Frente',
    nomeCompleto: 'Comissão de Frente',
    icone: '🎭',
    formulaLabel: 'Geral do Coreógrafo (peso 1)',
    componentes: [
      { tipo: 'coreografo', label: 'Coreógrafo', peso: 1 }
    ]
  },
  {
    id: 'casal_mspb',
    ordem: 9,
    sigla: 'CAS',
    nome: 'Mestre-Sala e Porta-Bandeira',
    nomeCompleto: 'Mestre-Sala e Porta-Bandeira',
    icone: '💃🕺',
    formulaLabel: 'Geral do Casal de MS e PB (peso 1)',
    componentes: [
      { tipo: 'casal_mspb', label: 'Casal de MS e PB', peso: 1 }
    ]
  },
  {
    id: 'conjunto',
    ordem: 10,
    sigla: 'CON',
    nome: 'Conjunto',
    nomeCompleto: 'Conjunto',
    icone: '🌟',
    formulaLabel: 'Média simples dos 6 profissionais do Deck',
    componentes: [
      { tipo: 'carnavalesco', label: 'Carnavalesco', peso: 1 },
      { tipo: 'interprete', label: 'Intérprete', peso: 1 },
      { tipo: 'coreografo', label: 'Coreógrafo', peso: 1 },
      { tipo: 'mestre_bateria', label: 'Mestre de Bateria', peso: 1 },
      { tipo: 'diretor_carnaval', label: 'Diretor de Carnaval', peso: 1 },
      { tipo: 'casal_mspb', label: 'Casal de MS e PB', peso: 1 }
    ]
  }
];

// Fallback de geral caso o jogador execute a apuração com algum espaço de profissional vazio
const FALLBACK_EMPTY_GERAL = 72;

// Lista padrão de nomes de escolas caso o catálogo ainda não tenha sido carregado
const ESCOLAS_FALLBACK_NOMES = [
  { id: 101, nome: 'Estação Primeira de Mangueira', estilo: 'clássico', estilo2: 'irreverente e pomposo' },
  { id: 102, nome: 'Acadêmicos do Salgueiro', estilo: 'moderno e clássico', estilo2: 'pomposo' },
  { id: 103, nome: 'Portela', estilo: 'clássico', estilo2: 'pomposo' },
  { id: 104, nome: 'Beija-Flor de Nilópolis', estilo: 'clássico', estilo2: 'pomposo' },
  { id: 105, nome: 'Imperatriz Leopoldinense', estilo: 'clássico', estilo2: 'pomposo' },
  { id: 106, nome: 'Unidos do Viradouro', estilo: 'moderno', estilo2: 'pomposo' },
  { id: 107, nome: 'Acadêmicos do Grande Rio', estilo: 'moderno', estilo2: 'irreverente e pomposo' },
  { id: 108, nome: 'Unidos da Tijuca', estilo: 'moderno', estilo2: 'irreverente' },
  { id: 109, nome: 'Unidos de Vila Isabel', estilo: 'moderno e clássico', estilo2: 'pomposo' },
  { id: 110, nome: 'Mocidade Independente de Padre Miguel', estilo: 'moderno', estilo2: 'irreverente' },
  { id: 111, nome: 'União da Ilha do Governador', estilo: 'moderno', estilo2: 'irreverente' },
  { id: 112, nome: 'Paraíso do Tuiuti', estilo: 'moderno', estilo2: 'irreverente' }
];

/**
 * Gera uma variável aleatória aproximadamente Normal(0, 1) via Box-Muller
 */
function randomNormal() {
  const u1 = Math.max(1e-7, Math.random());
  const u2 = Math.random();
  return Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
}

/**
 * Embaralha uma cópia de um array (Fisher-Yates)
 */
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

/**
 * Sorteia 11 decks completos para as 11 escolas adversárias comandadas pela máquina.
 * Para cada escola da máquina:
 * - Atribui uma CartaEscola única (diferente da escola escolhida pelo jogador).
 * - Faz o sorteio das cartas de cada um dos outros 8 espaços a partir do catálogo completo do banco
 *   (simulando o sorteio de 3 cartas por tipo e escolhendo a combinação para o deck da máquina).
 */
export function sortearDecksMaquina(deckJogador, catalogoCompleto, slotsConfig) {
  const tipos = [
    'escola',
    'carnavalesco',
    'enredo',
    'samba',
    'interprete',
    'coreografo',
    'mestre_bateria',
    'diretor_carnaval',
    'casal_mspb'
  ];

  // Garante que temos listas de cartas para todos os 9 tipos
  const poolPorTipo = {};
  tipos.forEach((t) => {
    poolPorTipo[t] =
      catalogoCompleto && Array.isArray(catalogoCompleto[t]) && catalogoCompleto[t].length > 0
        ? catalogoCompleto[t]
        : [];
  });

  // Seleciona 11 escolas distintas da escola equipada pelo jogador
  const nomeEscolaJogador = deckJogador?.escola?.nome?.trim().toLowerCase() || '';
  let escolasDisponiveis = poolPorTipo.escola.filter(
    (e) => (e.nome || '').trim().toLowerCase() !== nomeEscolaJogador
  );

  if (escolasDisponiveis.length < 11) {
    escolasDisponiveis = ESCOLAS_FALLBACK_NOMES.filter(
      (e) => e.nome.trim().toLowerCase() !== nomeEscolaJogador
    ).map((e) => ({
      ...e,
      uid: `escola_${e.id}`,
      tipo: 'escola',
      tipoLabel: 'Escola',
      icone: '🏛️',
      isProfissional: false
    }));
  }

  const escolasSorteadas = shuffleArray(escolasDisponiveis).slice(0, 11);

  // Para cada uma das 11 escolas da máquina, realiza o sorteio de seu deck
  return escolasSorteadas.map((cartaEscola, idx) => {
    const cpuDeck = {
      escola: cartaEscola,
      carnavalesco: null,
      enredo: null,
      samba: null,
      interprete: null,
      coreografo: null,
      mestre_bateria: null,
      diretor_carnaval: null,
      casal_mspb: null
    };

    // Sorteia 3 cartas de cada tipo (como no inventário do jogador) e escolhe 1 para equipar
    const outrosTipos = tipos.filter((t) => t !== 'escola');
    outrosTipos.forEach((tipo) => {
      const lista = poolPorTipo[tipo];
      if (lista.length > 0) {
        const tresOpcoes = shuffleArray(lista).slice(0, Math.min(3, lista.length));
        // A máquina avalia as 3 opções sorteadas para aquele slot (com uma leve chance de escolha aleatória
        // para gerar diversidade natural entre as 11 escolas da máquina)
        if (Math.random() < 0.65) {
          let melhorCarta = tresOpcoes[0];
          let melhorScore = -1;
          tresOpcoes.forEach((candidata) => {
            const deckTeste = { ...cpuDeck, [tipo]: candidata };
            const statsTeste = calculateDeckStats(deckTeste, slotsConfig);
            const score =
              (Number(candidata.geral) || 78) + statsTeste.totalSynergyPoints * 1.5;
            if (score > melhorScore) {
              melhorScore = score;
              melhorCarta = candidata;
            }
          });
          cpuDeck[tipo] = melhorCarta;
        } else {
          cpuDeck[tipo] = tresOpcoes[Math.floor(Math.random() * tresOpcoes.length)];
        }
      }
    });

    return {
      idParticipante: `cpu_${idx + 1}`,
      isPlayer: false,
      comandoLabel: '🤖 Máquina',
      escolaNome: cartaEscola.nome,
      deck: cpuDeck
    };
  });
}

/**
 * Sorteia quantas notas 10.0 cada um dos 40 jurados irá distribuir entre as 12 escolas,
 * de forma que cada jurado possa querer dar mais ou menos notas 10 que a média selecionada,
 * mas na média dos 40 jurados o valor seja EXATAMENTE igual a `mediaSelecionada` (0 a 9).
 */
export function sortearCotasDezDos40Jurados(mediaSelecionada = 4) {
  const media = Math.max(0, Math.min(9, Math.round(Number(mediaSelecionada))));
  const cotas = new Array(TOTAL_JURADOS_APURACAO).fill(media);

  if (media === 0) {
    return cotas;
  }

  const minPorJurado = Math.max(0, media - 3);
  const maxPorJurado = Math.min(TOTAL_ESCOLAS_DESFILE, media + 3);

  const numTrocas = 45;
  for (let t = 0; t < numTrocas; t++) {
    const idxMais = Math.floor(Math.random() * TOTAL_JURADOS_APURACAO);
    const idxMenos = Math.floor(Math.random() * TOTAL_JURADOS_APURACAO);
    if (
      idxMais !== idxMenos &&
      cotas[idxMais] < maxPorJurado &&
      cotas[idxMenos] > minPorJurado
    ) {
      cotas[idxMais] += 1;
      cotas[idxMenos] -= 1;
    }
  }

  return shuffleArray(cotas);
}

/**
 * Converte a média de Geral de um quesito (tipicamente entre 75 e 90)
 * em um fator normalizado de qualidade q no intervalo [0.02, 0.98].
 */
export function calcularFatorQualidade(mediaQuesito) {
  const minRef = 74.0;
  const maxRef = 88.5;
  const raw = (mediaQuesito - minRef) / (maxRef - minRef);
  return Math.max(0.03, Math.min(0.98, raw));
}

/**
 * Calcula para um determinado Deck todas as médias dos 10 quesitos e detalhes dos profissionais.
 */
export function calcularMediasQuesitosDoDeck(deck, slotsConfig) {
  const deckStats = calculateDeckStats(deck, slotsConfig);

  const obterGeralProfissional = (tipo) => {
    const carta = deck?.[tipo];
    if (!carta) {
      return {
        equipado: false,
        nome: 'Espaço Vazio (Sem Carta)',
        baseGeral: FALLBACK_EMPTY_GERAL,
        bonusPoints: 0,
        finalGeral: FALLBACK_EMPTY_GERAL
      };
    }

    const bonusInfo = deckStats.cardBonusesMap[carta.uid];
    const baseGeral = Number(carta.geral) || FALLBACK_EMPTY_GERAL;
    const bonusPoints = bonusInfo ? bonusInfo.bonusPoints : 0;
    const finalGeral = bonusInfo ? bonusInfo.finalGeral : baseGeral;

    return {
      equipado: true,
      nome: carta.nome,
      baseGeral,
      bonusPoints,
      finalGeral
    };
  };

  const mediasPorQuesito = {};
  const detalhesPorQuesito = {};

  QUESITOS_CONFIG.forEach((qConfig) => {
    let somaPonderada = 0;
    let somaPesos = 0;

    const detalhesComponentes = qConfig.componentes.map((comp) => {
      const info = obterGeralProfissional(comp.tipo);
      somaPonderada += info.finalGeral * comp.peso;
      somaPesos += comp.peso;
      return {
        ...comp,
        ...info
      };
    });

    const mediaQuesito =
      somaPesos > 0 ? Number((somaPonderada / somaPesos).toFixed(2)) : FALLBACK_EMPTY_GERAL;

    mediasPorQuesito[qConfig.id] = mediaQuesito;
    detalhesPorQuesito[qConfig.id] = detalhesComponentes;
  });

  return {
    deckStats,
    mediasPorQuesito,
    detalhesPorQuesito
  };
}

/**
 * Executa a Apuração Oficial Completa com as 12 Escolas (1 do Jogador + 11 da Máquina)
 * avaliadas simultaneamente pelos 40 Jurados ao longo dos 10 Quesitos.
 */
export function gerarApuracaoCompleta(
  deckJogador,
  slotsConfig,
  mediaNotasDezSelecionada = 4,
  decksMaquinaExistentes = null,
  catalogoCompleto = null
) {
  // 1. Garante os 11 decks das escolas comandadas pela máquina
  const participantesMaquina =
    Array.isArray(decksMaquinaExistentes) && decksMaquinaExistentes.length === 11
      ? decksMaquinaExistentes
      : sortearDecksMaquina(deckJogador, catalogoCompleto, slotsConfig);

  // 2. Monta a lista oficial das 12 escolas participantes do desfile
  const participanteJogador = {
    idParticipante: 'player',
    isPlayer: true,
    comandoLabel: '🎮 Você',
    escolaNome: deckJogador?.escola
      ? deckJogador.escola.nome
      : 'Sua Agremiação (Sem Carta Escola)',
    deck: deckJogador
  };

  const todasParticipantes = [participanteJogador, ...participantesMaquina].map((part) => {
    const { deckStats, mediasPorQuesito, detalhesPorQuesito } = calcularMediasQuesitosDoDeck(
      part.deck,
      slotsConfig
    );
    return {
      ...part,
      enredoNome: part.deck?.enredo ? part.deck.enredo.nome : 'Enredo não selecionado',
      sambaNome: part.deck?.samba ? part.deck.samba.nome : 'Samba não selecionado',
      deckStats,
      mediasPorQuesito,
      detalhesPorQuesito,
      quesitosAvaliados: []
    };
  });

  // 3. Sorteia a cota de notas 10 de cada um dos 40 jurados (média exata = mediaNotasDezSelecionada)
  const cotasDos40Jurados = sortearCotasDezDos40Jurados(mediaNotasDezSelecionada);

  // 4. Para cada um dos 10 quesitos e cada um dos 4 jurados daquele quesito,
  // avalia simultaneamente as 12 escolas!
  const sigmaJurado = 2.05;

  QUESITOS_CONFIG.forEach((qConfig, qIdx) => {
    // Inicializa estrutura do quesito para cada uma das 12 escolas
    const avaliacoesPorEscolaNoQuesito = {};
    todasParticipantes.forEach((p) => {
      avaliacoesPorEscolaNoQuesito[p.idParticipante] = [];
    });

    // Os 4 jurados exclusivos deste quesito avaliam as 12 escolas
    for (let jIdx = 0; jIdx < JURADOS_POR_QUESITO; jIdx++) {
      const globalIdx = qIdx * JURADOS_POR_QUESITO + jIdx; // 0..39
      const numeroJuradoGlobal = globalIdx + 1; // 1..40
      const cotaDesteJurado = cotasDos40Jurados[globalIdx];

      // Calcula o desempenho percebido por este jurado para cada uma das 12 escolas
      const rankingJurado = todasParticipantes.map((p) => {
        const mediaBase = p.mediasPorQuesito[qConfig.id];
        const scorePercebido = mediaBase + randomNormal() * sigmaJurado;
        return {
          idParticipante: p.idParticipante,
          mediaBase,
          scorePercebido
        };
      });

      // Ordena as 12 escolas da maior nota percebida (1º) para a menor (12º) neste jurado
      rankingJurado.sort((a, b) => b.scorePercebido - a.scorePercebido);

      const scoreCorteDez =
        cotaDesteJurado > 0
          ? rankingJurado[cotaDesteJurado - 1].scorePercebido
          : rankingJurado[0].scorePercebido + 1.2;

      // Atribui a nota de cada uma das 12 escolas neste jurado
      rankingJurado.forEach((itemRank, posIdx) => {
        const colocacaoNoJurado = posIdx + 1; // 1º a 12º
        let notaFinal = 10.0;

        if (cotaDesteJurado > 0 && colocacaoNoJurado <= cotaDesteJurado) {
          notaFinal = 10.0;
        } else {
          const deficitParaCorte = Math.max(0.05, scoreCorteDez - itemRank.scorePercebido);
          const q = calcularFatorQualidade(itemRank.mediaBase);
          const fatorAmortecimento = 1.65 + 0.85 * q;
          const decimasPerdidas = Math.max(
            1,
            Math.min(10, Math.ceil(deficitParaCorte / fatorAmortecimento))
          );
          notaFinal = Math.max(9.0, Math.min(9.9, Number((10.0 - decimasPerdidas * 0.1).toFixed(1))));
        }

        avaliacoesPorEscolaNoQuesito[itemRank.idParticipante].push({
          cabine: jIdx + 1,
          numeroJuradoGlobal,
          nota: notaFinal,
          colocacaoNoJurado,
          cotaDezJurado: cotaDesteJurado,
          totalEscolas: TOTAL_ESCOLAS_DESFILE
        });
      });
    }

    // Registra o resultado consolidado deste quesito para cada uma das 12 escolas
    // e também calcula a chance estimada de 10 comparando a média da escola com as outras 11 escolas reais
    todasParticipantes.forEach((p) => {
      const avs = avaliacoesPorEscolaNoQuesito[p.idParticipante];
      const notas = avs.map((a) => a.nota);
      const totalQuesito = Number(notas.reduce((acc, n) => acc + n, 0).toFixed(1));
      const mediaQuesito = p.mediasPorQuesito[qConfig.id];

      // Calcula chance real de Top K contra as outras 11 escolas do sorteio atual
      let probDez = 0;
      if (mediaNotasDezSelecionada > 0) {
        let superadosEsperados = 0;
        todasParticipantes.forEach((outra) => {
          if (outra.idParticipante === p.idParticipante) return;
          const diff = (mediaQuesito - outra.mediasPorQuesito[qConfig.id]) / (sigmaJurado * 1.414);
          superadosEsperados += 1 / (1 + Math.exp(-1.702 * diff));
        });
        const posEsperada = 12 - superadosEsperados;
        const margem = (mediaNotasDezSelecionada + 0.5 - posEsperada) / 1.85;
        probDez = Math.max(
          1,
          Math.min(98, Math.round((1 / (1 + Math.exp(-1.702 * margem))) * 100))
        );
      }

      p.quesitosAvaliados.push({
        ...qConfig,
        detalhesComponentes: p.detalhesPorQuesito[qConfig.id],
        mediaQuesito,
        probDez,
        fatorQualidade: calcularFatorQualidade(mediaQuesito),
        avaliacoesJurados: avs,
        notas,
        totalQuesito,
        qtdDezQuesito: notas.filter((n) => n === 10.0).length
      });
    });
  });

  // 5. Consolida totais das 12 escolas e gera o Ranking / Tabela Final
  const escolasComTotais = todasParticipantes.map((p) => {
    const somaTotal = p.quesitosAvaliados.reduce((acc, q) => acc + q.totalQuesito, 0);
    const totalGeral = Number(somaTotal.toFixed(1));
    const totalNotasDez = p.quesitosAvaliados.reduce((acc, q) => acc + q.qtdDezQuesito, 0);
    const mediaGeralProfissionais = Number(p.deckStats.averageFinalGeral) || FALLBACK_EMPTY_GERAL;

    return {
      ...p,
      quesitos: p.quesitosAvaliados,
      totalGeral,
      totalNotasDez,
      mediaGeralProfissionais,
      totalSynergyPoints: p.deckStats.totalSynergyPoints
    };
  });

  // Ordena a classificação final (1º ao 12º):
  // 1) Maior Pontuação Total
  // 2) Maior número de notas 10.0
  // 3) Maior Média Geral dos Profissionais no Deck
  const classificacaoFinal = [...escolasComTotais].sort((a, b) => {
    if (b.totalGeral !== a.totalGeral) return b.totalGeral - a.totalGeral;
    if (b.totalNotasDez !== a.totalNotasDez) return b.totalNotasDez - a.totalNotasDez;
    return b.mediaGeralProfissionais - a.mediaGeralProfissionais;
  });

  const notaLider = classificacaoFinal[0]?.totalGeral || 400.0;

  classificacaoFinal.forEach((esc, idx) => {
    esc.posicaoFinal = idx + 1;
    esc.diferencaParaLiderCamp = Number((notaLider - esc.totalGeral).toFixed(1));
    esc.diferencaPara400 = Number((400.0 - esc.totalGeral).toFixed(1));
  });

  const dadosJogador =
    classificacaoFinal.find((e) => e.isPlayer) || classificacaoFinal[0];

  const somaCotas40Jurados = cotasDos40Jurados.reduce((acc, c) => acc + c, 0);
  const mediaRealCotasJurados = Number((somaCotas40Jurados / TOTAL_JURADOS_APURACAO).toFixed(1));
  const minCotaJurado = Math.min(...cotasDos40Jurados);
  const maxCotaJurado = Math.max(...cotasDos40Jurados);

  return {
    escola: dadosJogador.escolaNome,
    enredo: dadosJogador.enredoNome,
    samba: dadosJogador.sambaNome,
    posicaoJogador: dadosJogador.posicaoFinal,
    mediaNotasDezConfig: mediaNotasDezSelecionada,
    somaCotas40Jurados,
    mediaRealCotasJurados,
    minCotaJurado,
    maxCotaJurado,
    totalEscolasHipoteticas: TOTAL_ESCOLAS_DESFILE,
    totalJurados: TOTAL_JURADOS_APURACAO,
    quesitos: dadosJogador.quesitos,
    totalGeral: dadosJogador.totalGeral,
    maximoPossivel: 400.0,
    diferencaParaLider: dadosJogador.diferencaParaLiderCamp,
    diferencaPara400: dadosJogador.diferencaPara400,
    totalNotasDez: dadosJogador.totalNotasDez,
    totalNotas: 40,
    deckCompleto: dadosJogador.deckStats.isComplete,
    profissionaisPreenchidos: dadosJogador.deckStats.geralCount,
    // Todas as 12 escolas e decks da máquina para comparação e inspeção
    classificacaoFinal,
    decksMaquina: participantesMaquina
  };
}
