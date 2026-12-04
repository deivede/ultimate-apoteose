"""
Módulo responsável pela lógica do sorteio dos decks das 11 escolas adversárias
comandadas pela máquina (CPU).
"""
import random
from services.cartas_config import TIPOS_CARTAS_CONFIG, obter_catalogo_cartas
from services.sinergia_service import calcular_sinergias_deck, is_carta_especial, normalize_str


def sortear_decks_maquina(deck_jogador=None, qtd_escolas=11, catalogo=None):
    """
    Sorteia `qtd_escolas` decks completos (por padrão 11 escolas adversárias)
    para as agremiações comandadas pela máquina:
    - Cada escola da máquina recebe uma CartaEscola única e diferente da escola do jogador.
    - Para cada um dos outros 8 slots, sorteia 3 opções do catálogo e escolhe
      a carta avaliando o Geral e os pontos de sinergia com o restante do deck.
    """
    if catalogo is None:
        catalogo = obter_catalogo_cartas()

    tipos = [cfg['tipo'] for cfg in TIPOS_CARTAS_CONFIG]
    outros_tipos = [t for t in tipos if t != 'escola']

    escola_jogador_nome = ''
    if isinstance(deck_jogador, dict) and deck_jogador.get('escola'):
        escola_jogador_nome = normalize_str(
            deck_jogador['escola'].get('nome') or deck_jogador['escola'].get('nomeCarta')
        )

    todas_escolas = catalogo.get('escola', [])
    escolas_disponiveis = [
        e for e in todas_escolas
        if normalize_str(e.get('nome')) != escola_jogador_nome
    ]

    escolas_sorteadas = random.sample(
        escolas_disponiveis,
        min(qtd_escolas, len(escolas_disponiveis))
    )

    decks_maquina = []

    for idx, carta_escola in enumerate(escolas_sorteadas):
        cpu_deck = {t: None for t in tipos}
        cpu_deck['escola'] = carta_escola

        cpu_has_especial = is_carta_especial(carta_escola)

        for tipo in outros_tipos:
            pool = catalogo.get(tipo, [])
            if not pool:
                continue

            opcoes_sorteadas = random.sample(pool, min(5, len(pool)))
            if cpu_has_especial:
                sem_especial = [c for c in opcoes_sorteadas if not is_carta_especial(c)]
                if sem_especial:
                    opcoes_sorteadas = sem_especial
                else:
                    fallback_nao_esp = [c for c in pool if not is_carta_especial(c)]
                    if fallback_nao_esp:
                        opcoes_sorteadas = [random.choice(fallback_nao_esp)]

            # A máquina avalia as opções sorteadas considerando Geral + sinergia
            if random.random() < 0.65:
                melhor_carta = opcoes_sorteadas[0]
                melhor_score = -1.0

                for candidata in opcoes_sorteadas:
                    deck_teste = dict(cpu_deck)
                    deck_teste[tipo] = candidata
                    sinergia_info = calcular_sinergias_deck(deck_teste)
                    geral_base = float(candidata.get('geral') or 78)
                    score = geral_base + sinergia_info['totalSynergyPoints'] * 1.5

                    if score > melhor_score:
                        melhor_score = score
                        melhor_carta = candidata

                escolhida = melhor_carta
            else:
                escolhida = random.choice(opcoes_sorteadas)

            cpu_deck[tipo] = escolhida
            if is_carta_especial(escolhida):
                cpu_has_especial = True

        sinergia_final = calcular_sinergias_deck(cpu_deck)

        decks_maquina.append({
            'idParticipante': f'cpu_{idx + 1}',
            'isPlayer': False,
            'comandoLabel': '🤖 Máquina',
            'escolaNome': carta_escola.get('nome'),
            'deck': cpu_deck,
            'synergy': sinergia_final,
        })

    return decks_maquina
