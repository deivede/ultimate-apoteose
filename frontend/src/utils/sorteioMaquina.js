import { calculateDeckStats, isEspecialCard } from './synergy';
import catalogoFallback from '../data/catalogoFallback.json';

// Lista padrão de nomes de escolas caso o catálogo ainda não tenha sido carregado
export const ESCOLAS_FALLBACK_NOMES = [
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
 * Embaralha uma cópia de um array (Fisher-Yates)
 */
export function shuffleArray(arr) {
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
  const fonteCatalogo = catalogoCompleto || catalogoFallback;
  const poolPorTipo = {};
  tipos.forEach((t) => {
    poolPorTipo[t] =
      fonteCatalogo && Array.isArray(fonteCatalogo[t]) && fonteCatalogo[t].length > 0
        ? fonteCatalogo[t]
        : Array.isArray(catalogoFallback?.[t])
        ? catalogoFallback[t]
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

    // Sorteia 5 cartas de cada tipo (como no inventário do jogador) e escolhe 1 para equipar
    // Regra: no máximo 1 carta Especial por deck
    const outrosTipos = tipos.filter((t) => t !== 'escola');
    let cpuHasEspecial = isEspecialCard(cartaEscola);

    outrosTipos.forEach((tipo) => {
      const lista = poolPorTipo[tipo];
      if (lista.length > 0) {
        let opcoesSorteadas = shuffleArray(lista).slice(0, Math.min(5, lista.length));
        if (cpuHasEspecial) {
          const semEspecial = opcoesSorteadas.filter((c) => !isEspecialCard(c));
          if (semEspecial.length > 0) {
            opcoesSorteadas = semEspecial;
          } else {
            const fallbackNaoEspecial = lista.filter((c) => !isEspecialCard(c));
            if (fallbackNaoEspecial.length > 0) {
              opcoesSorteadas = [fallbackNaoEspecial[0]];
            }
          }
        }
        let escolhida = opcoesSorteadas[0];
        if (Math.random() < 0.65) {
          let melhorCarta = opcoesSorteadas[0];
          let melhorScore = -1;
          opcoesSorteadas.forEach((candidata) => {
            const deckTeste = { ...cpuDeck, [tipo]: candidata };
            const statsTeste = calculateDeckStats(deckTeste, slotsConfig);
            const score =
              (Number(candidata.geral) || 78) + statsTeste.totalSynergyPoints * 1.5;
            if (score > melhorScore) {
              melhorScore = score;
              melhorCarta = candidata;
            }
          });
          escolhida = melhorCarta;
        } else {
          escolhida = opcoesSorteadas[Math.floor(Math.random() * opcoesSorteadas.length)];
        }
        cpuDeck[tipo] = escolhida;
        if (isEspecialCard(escolhida)) {
          cpuHasEspecial = true;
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
