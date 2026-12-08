"""
Módulo responsável pela lógica do sorteio dos decks das 11 escolas adversárias
comandadas pela máquina (CPU).
"""
import random
from services.cartas_config import TIPOS_CARTAS_CONFIG, obter_catalogo_cartas
from services.sinergia_service import calcular_sinergias_deck, is_carta_especial, normalize_str

TIPOS_DECK = tuple(cfg['tipo'] for cfg in TIPOS_CARTAS_CONFIG)
OUTROS_TIPOS = tuple(t for t in TIPOS_DECK if t != 'escola')
OPCOES_POR_SLOT = 5
CHANCE_ESCOLHA_OTIMIZADA = 0.65


def _filtrar_opcoes_respeitando_especial(pool, cpu_has_especial):
    """
    Sorteia até 5 opções do pool. Se o deck da máquina já possui carta especial,
    filtra apenas cartas não especiais (com fallback para o pool completo se necessário).
    """
    opcoes = random.sample(pool, min(OPCOES_POR_SLOT, len(pool)))
    if not cpu_has_especial:
        return opcoes

    sem_especial = [c for c in opcoes if not is_carta_especial(c)]
    if sem_especial:
        return sem_especial

    fallback = [c for c in pool if not is_carta_especial(c)]
    return [random.choice(fallback)] if fallback else opcoes


def _escolher_carta_para_slot(cpu_deck, tipo, opcoes):
    """
    Escolhe uma carta dentre as opções sorteadas: na maioria das vezes avalia
    Geral + sinergia com o deck parcial; ocasionalmente escolhe aleatoriamente para diversidade.
    """
    if len(opcoes) == 1 or random.random() >= CHANCE_ESCOLHA_OTIMIZADA:
        return random.choice(opcoes)

    melhor_carta = opcoes[0]
    melhor_score = -1.0

    for candidata in opcoes:
        cpu_deck[tipo] = candidata
        sinergia_pts = calcular_sinergias_deck(cpu_deck)['totalSynergyPoints']
        score = float(candidata.get('geral') or 78) + sinergia_pts * 1.5
        if score > melhor_score:
            melhor_score = score
            melhor_carta = candidata

    return melhor_carta


def _montar_deck_maquina(carta_escola, catalogo, idx):
    cpu_deck = {t: None for t in TIPOS_DECK}
    cpu_deck['escola'] = carta_escola
    cpu_has_especial = is_carta_especial(carta_escola)

    for tipo in OUTROS_TIPOS:
        pool = catalogo.get(tipo)
        if not pool:
            continue

        opcoes = _filtrar_opcoes_respeitando_especial(pool, cpu_has_especial)
        escolhida = _escolher_carta_para_slot(cpu_deck, tipo, opcoes)
        cpu_deck[tipo] = escolhida
        if is_carta_especial(escolhida):
            cpu_has_especial = True

    return {
        'idParticipante': f'cpu_{idx + 1}',
        'isPlayer': False,
        'comandoLabel': '🤖 Máquina',
        'escolaNome': carta_escola.get('nome'),
        'deck': cpu_deck,
        'synergy': calcular_sinergias_deck(cpu_deck),
    }


def sortear_decks_maquina(deck_jogador=None, qtd_escolas=11, catalogo=None):
    """
    Sorteia `qtd_escolas` decks completos (por padrão 11 escolas adversárias)
    para as agremiações comandadas pela máquina:
    - Cada escola recebe uma CartaEscola única diferente da escola do jogador.
    - Para cada um dos outros 8 slots, sorteia 5 opções e escolhe avaliando Geral + sinergia,
      respeitando o limite de no máximo 1 carta especial por deck.
    """
    if catalogo is None:
        catalogo = obter_catalogo_cartas()

    escola_jogador_nome = ''
    if isinstance(deck_jogador, dict) and deck_jogador.get('escola'):
        escola_jogador_nome = normalize_str(
            deck_jogador['escola'].get('nome') or deck_jogador['escola'].get('nomeCarta')
        )

    escolas_disponiveis = [
        e for e in catalogo.get('escola', [])
        if normalize_str(e.get('nome')) != escola_jogador_nome
    ]
    escolas_sorteadas = random.sample(
        escolas_disponiveis,
        min(qtd_escolas, len(escolas_disponiveis))
    )

    return [
        _montar_deck_maquina(carta_escola, catalogo, idx)
        for idx, carta_escola in enumerate(escolas_sorteadas)
    ]
