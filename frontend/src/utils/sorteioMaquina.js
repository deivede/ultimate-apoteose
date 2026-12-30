import { calculateDeckStats, isEspecialCard } from './synergy';
import catalogoFallback from '../data/catalogoFallback.json';

// Lista padrão de nomes de escolas caso o catálogo ainda não tenha sido carregado
export const ESCOLAS_FALLBACK_NOMES = [
  { id: 101, nome: 'Estação Primeira de Mangueira', estilo: 2, estilo2: 1 },
  { id: 102, nome: 'Acadêmicos do Salgueiro', estilo: 0, estilo2: 0 },
  { id: 103, nome: 'Portela', estilo: 0, estilo2: 2 },
  { id: 104, nome: 'Beija-Flor de Nilópolis', estilo: 1, estilo2: 1 },
  { id: 105, nome: 'Imperatriz Leopoldinense', estilo: 2, estilo2: 2 },
  { id: 106, nome: 'Unidos do Viradouro', estilo: 0, estilo2: 1 },
  { id: 107, nome: 'Acadêmicos do Grande Rio', estilo: -1, estilo2: 1 },
  { id: 108, nome: 'Unidos da Tijuca', estilo: -1, estilo2: 0 },
  { id: 109, nome: 'Unidos de Vila Isabel', estilo: 0, estilo2: 1 },
  { id: 110, nome: 'Mocidade Independente de Padre Miguel', estilo: -1, estilo2: -1 },
  { id: 111, nome: 'União da Ilha do Governador', estilo: 0, estilo2: -1 },
  { id: 112, nome: 'Paraíso do Tuiuti', estilo: 1, estilo2: 1 }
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

function normText(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function getEffectiveRarity(card) {
  const raw = normText(card?.raridade);
  if (raw === 'especial' || raw === 'ouro' || raw === 'prata' || raw === 'bronze') {
    return raw;
  }
  const g = Number(card?.geral);
  if (!Number.isNaN(g) && card?.geral != null) {
    if (g >= 80) return 'ouro';
    if (g >= 77) return 'prata';
    return 'bronze';
  }
  return 'bronze';
}

function cardMatchesSchool(card, schoolNameNorm) {
  if (!schoolNameNorm || !card) return false;
  if (card.escola && normText(card.escola) === schoolNameNorm) return true;
  if (Array.isArray(card.escolas)) {
    return card.escolas.some((e) => normText(e) === schoolNameNorm);
  }
  return false;
}

/**
 * Sorteia 11 decks completos para as 11 escolas adversárias comandadas pela máquina.
 * - divisao === 'grupo_acesso': nível inicial, cartas mais variadas (bronze/prata/ouro) e sinergia moderada.
 * - divisao === 'grupo_especial': nível avançado (desbloqueado após o 1º título), adversárias priorizam
 *   cartas Ouro/Especial e montam elencos fortemente otimizados para sinergia de escola e estilo.
 */
export function sortearDecksMaquina(
  deckJogador,
  catalogoCompleto,
  slotsConfig,
  divisao = 'grupo_acesso'
) {
  const isGrupoEspecial = divisao === 'grupo_especial';

  // Ordem estratégica: enredo e samba antes de carnavalesco e intérprete para maximizar sinergias
  const tipos = [
    'escola',
    'enredo',
    'carnavalesco',
    'samba',
    'interprete',
    'diretor_carnaval',
    'mestre_bateria',
    'coreografo',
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

  // No Grupo Especial, prioriza escolas de raridade Ouro/Prata
  let escolasSorteadas;
  if (isGrupoEspecial) {
    const eliteEscolas = escolasDisponiveis.filter((e) => {
      const r = getEffectiveRarity(e);
      return r === 'ouro' || r === 'prata';
    });
    const restoEscolas = escolasDisponiveis.filter((e) => getEffectiveRarity(e) === 'bronze');
    escolasSorteadas = [
      ...shuffleArray(eliteEscolas),
      ...shuffleArray(restoEscolas)
    ].slice(0, 11);
  } else {
    escolasSorteadas = shuffleArray(escolasDisponiveis).slice(0, 11);
  }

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

    const schoolNameNorm = normText(cartaEscola?.nome);
    const outrosTipos = tipos.filter((t) => t !== 'escola');
    let cpuHasEspecial = isEspecialCard(cartaEscola);

    outrosTipos.forEach((tipo) => {
      const lista = poolPorTipo[tipo];
      if (lista.length === 0) return;

      // Respeita sempre a regra de no máximo 1 carta Especial por deck
      let poolValido = cpuHasEspecial
        ? lista.filter((c) => !isEspecialCard(c))
        : lista;
      if (poolValido.length === 0) poolValido = lista;

      if (isGrupoEspecial) {
        // GRUPO ESPECIAL: cartas de maior raridade + busca ativa por sinergias com a escola e elenco
        const comMesmaEscola = poolValido.filter((c) => cardMatchesSchool(c, schoolNameNorm));
        const eliteRaridade = poolValido.filter((c) => {
          const r = getEffectiveRarity(c);
          return r === 'especial' || r === 'ouro' || r === 'prata';
        });
        const baseElite = eliteRaridade.length >= 4 ? eliteRaridade : poolValido;

        // Monta leque amplo de candidatas combinando cartas da mesma escola + cartas de elite
        const candidatasMap = new Map();
        shuffleArray(comMesmaEscola)
          .slice(0, 6)
          .forEach((c) => candidatasMap.set(c.uid || `${tipo}_${c.id}`, c));
        shuffleArray(baseElite)
          .slice(0, 10)
          .forEach((c) => candidatasMap.set(c.uid || `${tipo}_${c.id}`, c));

        const opcoes = Array.from(candidatasMap.values());
        const ranqueadas = opcoes
          .map((candidata) => {
            const deckTeste = { ...cpuDeck, [tipo]: candidata };
            const statsTeste = calculateDeckStats(deckTeste, slotsConfig);
            const rar = getEffectiveRarity(candidata);
            const bonusRaridade =
              rar === 'especial' ? 4.5 : rar === 'ouro' ? 2.5 : rar === 'prata' ? 0.5 : -2.0;
            const bonusMesmaEscola = cardMatchesSchool(candidata, schoolNameNorm) ? 2.0 : 0;
            const score =
              (Number(candidata.geral) || 78) +
              statsTeste.totalSynergyPoints * 2.8 +
              bonusRaridade +
              bonusMesmaEscola;
            return { candidata, score };
          })
          .sort((a, b) => b.score - a.score);

        // Escolhe a melhor combinação em ~92% das vezes (ou a 2ª melhor em 8% para variação natural)
        const escolhida =
          ranqueadas.length > 1 && Math.random() < 0.08
            ? ranqueadas[1].candidata
            : ranqueadas[0].candidata;

        cpuDeck[tipo] = escolhida;
        if (isEspecialCard(escolhida)) {
          cpuHasEspecial = true;
        }
      } else {
        // GRUPO DE ACESSO: mesma dificuldade clássica anterior (sorteio de 5 cartas, 65% melhor sinergia*1.5)
        let opcoesSorteadas = shuffleArray(poolValido).slice(
          0,
          Math.min(5, poolValido.length)
        );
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
      comandoLabel: isGrupoEspecial ? '👑 Máquina (Especial)' : '🤖 Máquina (Acesso)',
      escolaNome: cartaEscola.nome,
      deck: cpuDeck
    };
  });
}
