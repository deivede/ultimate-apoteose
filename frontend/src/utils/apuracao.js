import { calculateDeckStats } from './synergy';
import catalogoFallback from '../data/catalogoFallback.json';
import { sortearDecksMaquina, shuffleArray } from './sorteioMaquina';

export { sortearDecksMaquina };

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
    formulaLabel: 'Diretor de Carnaval (peso 2) + Intérprete (peso 1) ÷ 3',
    componentes: [
      { tipo: 'diretor_carnaval', label: 'Diretor de Carnaval', peso: 2 },
      { tipo: 'interprete', label: 'Intérprete', peso: 1 }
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
    formulaLabel: 'Coreógrafo (peso 2) + Carnavalesco (peso 1) ÷ 3',
    componentes: [
      { tipo: 'coreografo', label: 'Coreógrafo', peso: 2 },
      { tipo: 'carnavalesco', label: 'Carnavalesco', peso: 1 }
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

/**
 * Gera uma variável aleatória aproximadamente Normal(0, 1) via Box-Muller
 */
function randomNormal() {
  const u1 = Math.max(1e-7, Math.random());
  const u2 = Math.random();
  return Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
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
export function calcularMediasQuesitosDoDeck(deck, slotsConfig, enableCascading = true) {
  const deckStats = calculateDeckStats(deck, slotsConfig, enableCascading);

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
    const bonusPoints = bonusInfo ? (bonusInfo.bonusTotal ?? bonusInfo.bonusPoints ?? 0) : 0;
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
  catalogoCompleto = null,
  enableCascadingPlayer = true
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
      slotsConfig,
      part.isPlayer ? enableCascadingPlayer : true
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

  // 6. Sorteio dos 7 Prêmios Estandarte de Ouro ao final da apuração
  const estandarteDeOuro = sortearEstandarteDeOuro(classificacaoFinal);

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
    decksMaquina: participantesMaquina,
    estandarteDeOuro
  };
}

export const ESTANDARTE_OURO_CATEGORIAS = [
  { id: 'escola', nome: 'Melhor Escola', icone: '🏛️', slotTipo: 'escola', quesitoId: null, quesitoLabel: 'Classificação Geral' },
  { id: 'samba', nome: 'Samba-Enredo', icone: '🎵', slotTipo: 'samba', quesitoId: 'samba_enredo', quesitoLabel: 'Samba-Enredo' },
  { id: 'enredo', nome: 'Enredo', icone: '📜', slotTipo: 'enredo', quesitoId: 'enredo', quesitoLabel: 'Enredo' },
  { id: 'comissao_frente', nome: 'Comissão de Frente', icone: '🎭', slotTipo: 'coreografo', quesitoId: 'comissao_frente', quesitoLabel: 'Comissão de Frente' },
  { id: 'casal_mspb', nome: 'Mestre-Sala e Porta-Bandeira', icone: '💃🕺', slotTipo: 'casal_mspb', quesitoId: 'casal_mspb', quesitoLabel: 'Mestre-Sala e Porta-Bandeira' },
  { id: 'bateria', nome: 'Bateria', icone: '🥁', slotTipo: 'mestre_bateria', quesitoId: 'bateria', quesitoLabel: 'Bateria' },
  { id: 'interprete', nome: 'Intérprete', icone: '🎤', slotTipo: 'interprete', quesitoId: 'samba_enredo', quesitoLabel: 'Samba-Enredo / Harmonia' }
];

const RARIDADE_PESOS = {
  ouro: 2.5,
  prata: 1.45,
  bronze: 0.85,
  comum: 0.85,
  especial: 0
};

const POSICAO_PESOS = [5.0, 3.8, 2.8, 2.1, 1.5, 1.1, 0.8, 0.55, 0.4, 0.3, 0.22, 0.15];

function normalizarRaridade(raridade) {
  if (!raridade) return 'comum';
  return String(raridade)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Sorteia os 7 vencedores do Prêmio Estandarte de Ouro com base na classificação
 * das notas na apuração (em seu respectivo quesito) + raridade da carta + aleatoriedade.
 * Cartas com raridade 'especial' não são elegíveis (peso 0).
 */
export function sortearEstandarteDeOuro(classificacaoFinal) {
  if (!Array.isArray(classificacaoFinal) || classificacaoFinal.length === 0) {
    return { premios: [], contagemPorEscola: {} };
  }

  const contagemPorEscola = {};

  const premios = ESTANDARTE_OURO_CATEGORIAS.map((cat) => {
    // Calcula a classificação das 12 escolas no quesito respectivo desta categoria
    const ranqueadas = classificacaoFinal.map((esc) => {
      let notaQuesito = esc.totalGeral;
      let desempate = esc.totalNotasDez;

      if (cat.id === 'interprete') {
        const qSamba = esc.quesitos.find((q) => q.id === 'samba_enredo');
        const qHarmonia = esc.quesitos.find((q) => q.id === 'harmonia');
        notaQuesito = Number(
          (((qSamba?.totalQuesito || 0) * 2 + (qHarmonia?.totalQuesito || 0)) / 3).toFixed(2)
        );
        desempate = (qSamba?.qtdDezQuesito || 0) + (qHarmonia?.qtdDezQuesito || 0);
      } else if (cat.quesitoId) {
        const qObj = esc.quesitos.find((q) => q.id === cat.quesitoId);
        notaQuesito = qObj ? qObj.totalQuesito : 0;
        desempate = qObj ? qObj.qtdDezQuesito : 0;
      }

      const carta = esc.deck?.[cat.slotTipo] || null;
      const raridadeNorm = normalizarRaridade(carta?.raridade);

      return {
        escola: esc,
        carta,
        raridadeNorm,
        notaQuesito,
        desempate
      };
    });

    // Ordena pela nota do quesito (e desempata pela classificação geral da escola)
    ranqueadas.sort((a, b) => {
      if (b.notaQuesito !== a.notaQuesito) return b.notaQuesito - a.notaQuesito;
      if (b.desempate !== a.desempate) return b.desempate - a.desempate;
      return a.escola.posicaoFinal - b.escola.posicaoFinal;
    });

    // Calcula os pesos de cada candidata elegível (cartas 'especial' têm peso 0)
    const candidatas = ranqueadas.map((item, idx) => {
      const posicaoNoQuesito = idx + 1;
      const posPeso = POSICAO_PESOS[Math.min(idx, POSICAO_PESOS.length - 1)];
      const rarPeso = RARIDADE_PESOS[item.raridadeNorm] ?? RARIDADE_PESOS.comum;
      const isEspecial = item.raridadeNorm === 'especial';
      const weight = !item.carta || isEspecial ? 0 : posPeso * rarPeso;

      return {
        ...item,
        posicaoNoQuesito,
        weight,
        isEspecial
      };
    });

    const totalWeight = candidatas.reduce((acc, c) => acc + c.weight, 0);
    let vencedor = null;

    if (totalWeight > 0) {
      let r = Math.random() * totalWeight;
      for (const cand of candidatas) {
        if (cand.weight <= 0) continue;
        r -= cand.weight;
        if (r <= 0) {
          vencedor = cand;
          break;
        }
      }
      if (!vencedor) {
        vencedor = candidatas.find((c) => c.weight > 0) || null;
      }
    }

    if (vencedor) {
      const idEsc = vencedor.escola.idParticipante;
      contagemPorEscola[idEsc] = (contagemPorEscola[idEsc] || 0) + 1;
    }

    return {
      ...cat,
      vencedor: vencedor
        ? {
            idParticipante: vencedor.escola.idParticipante,
            escolaNome: vencedor.escola.escolaNome,
            isPlayer: vencedor.escola.isPlayer,
            cartaNome: vencedor.carta?.nome || vencedor.escola.escolaNome,
            raridade: vencedor.carta?.raridade || 'comum',
            raridadeNorm: vencedor.raridadeNorm,
            posicaoNoQuesito: vencedor.posicaoNoQuesito,
            notaQuesito: vencedor.notaQuesito,
            chancePercent: totalWeight > 0 ? Math.round((vencedor.weight / totalWeight) * 100) : 0
          }
        : null,
      totalElegiveis: candidatas.filter((c) => c.weight > 0).length
    };
  });

  return { premios, contagemPorEscola };
}
