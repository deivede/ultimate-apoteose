"""
Serviço responsável pela gestão do Depósito de Cartas do jogador,
sorteio e abertura do Pacote Inicial (36 cartas: 4 de cada tipo,
sendo 14 bronzes, 14 pratas, 6 ouros e 2 especiais) e registro de conquistas.
"""
import random
from datetime import datetime, timezone
from models import db, Jogador, JogadorCarta, JogadorPacote, JogadorConquista
from services.cartas_config import (
    TIPOS_CARTAS_CONFIG,
    obter_catalogo_cartas,
    obter_slots_metadata,
)

PACOTE_INICIAL_MIN_POR_TIPO = 2
PACOTE_INICIAL_METAS_RARIDADE = {
    'bronze': 7,
    'prata': 7,
    'ouro': 5,
    'especial': 0,
}
RARIDADES_ORDEM_ALOCACAO = ('especial', 'bronze', 'ouro', 'prata')

# Configuração oficial dos pacotes de premiação por colocação ao final do desfile
PACOTES_PREMIACAO_CONFIG = {
    'premio_1': {
        'titulo': 'Pacote Campeã (1º Lugar)',
        'descricao': '15 cartas aleatórias de qualquer tipo: 4 bronzes, 4 pratas, 6 ouros e 1 especial.',
        'metas': {'bronze': 4, 'prata': 4, 'ouro': 6, 'especial': 1},
    },
    'premio_2_3': {
        'titulo': 'Pacote Pódio (2º / 3º Lugar)',
        'descricao': '13 cartas aleatórias de qualquer tipo: 4 bronzes, 4 pratas e 5 ouros.',
        'metas': {'bronze': 4, 'prata': 4, 'ouro': 5, 'especial': 0},
    },
    'premio_4_6': {
        'titulo': 'Pacote Desfile das Campeãs (4º ao 6º Lugar)',
        'descricao': '11 cartas aleatórias de qualquer tipo: 3 bronzes, 3 pratas e 5 ouros.',
        'metas': {'bronze': 3, 'prata': 3, 'ouro': 5, 'especial': 0},
    },
    'premio_7_10': {
        'titulo': 'Pacote Grupo Especial (7º ao 10º Lugar)',
        'descricao': '10 cartas aleatórias de qualquer tipo: 4 bronzes, 4 pratas e 2 ouros.',
        'metas': {'bronze': 4, 'prata': 4, 'ouro': 2, 'especial': 0},
    },
    'premio_11_12': {
        'titulo': 'Pacote Acesso (11º / 12º Lugar)',
        'descricao': '10 cartas aleatórias de qualquer tipo: 5 bronzes e 5 pratas.',
        'metas': {'bronze': 5, 'prata': 5, 'ouro': 0, 'especial': 0},
    },
    'premio_estandarte': {
        'titulo': 'Pacote Estandarte de Ouro',
        'descricao': '1 carta especial aleatória de qualquer tipo.',
        'metas': {'bronze': 0, 'prata': 0, 'ouro': 0, 'especial': 1},
    },
}


def obter_tipo_pacote_por_colocacao(posicao):
    """
    Mapeia a colocação final (1 a 12) para o tipo de pacote de premiação:
    - 1º: premio_1 (4B, 4P, 6O, 1E = 15 cartas)
    - 2º a 3º: premio_2_3 (4B, 4P, 5O = 13 cartas)
    - 4º a 6º: premio_4_6 (3B, 3P, 5O = 11 cartas)
    - 7º a 10º: premio_7_10 (4B, 4P, 2O = 10 cartas)
    - 11º e 12º: premio_11_12 (5B, 5P = 10 cartas)
    """
    pos = int(posicao)
    if pos == 1:
        return 'premio_1'
    if pos in (2, 3):
        return 'premio_2_3'
    if pos in (4, 5, 6):
        return 'premio_4_6'
    if pos in (7, 8, 9, 10):
        return 'premio_7_10'
    if pos in (11, 12):
        return 'premio_11_12'
    return None


def conceder_pacote_por_colocacao(jogador, posicao):
    """
    Cria e adiciona um pacote de premiação fechado ao depósito do jogador de acordo com
    sua colocação no desfile. Retorna None caso fique nas duas últimas posições (11º/12º).
    """
    tipo_pacote = obter_tipo_pacote_por_colocacao(posicao)
    if not tipo_pacote:
        return None

    cfg = PACOTES_PREMIACAO_CONFIG[tipo_pacote]
    pacote = JogadorPacote(
        jogador_id=jogador.id,
        tipo_pacote=tipo_pacote,
        titulo=cfg['titulo'],
        descricao=cfg['descricao'],
        aberto=False,
    )
    db.session.add(pacote)
    return pacote


def conceder_pacotes_estandarte_ouro(jogador, qtd_estandartes):
    """
    Concede 1 Pacote Estandarte de Ouro (2 cartas ouro + 2 cartas especiais)
    para CADA prêmio Estandarte de Ouro conquistado pelo jogador no desfile.
    """
    qtd = max(0, int(qtd_estandartes or 0))
    if qtd == 0:
        return []

    cfg = PACOTES_PREMIACAO_CONFIG['premio_estandarte']
    pacotes_criados = []
    for _ in range(qtd):
        pacote = JogadorPacote(
            jogador_id=jogador.id,
            tipo_pacote='premio_estandarte',
            titulo=cfg['titulo'],
            descricao=cfg['descricao'],
            aberto=False,
        )
        db.session.add(pacote)
        pacotes_criados.append(pacote)

    return pacotes_criados


def _alocar_cotas_pacote_premiacao(metas, disponiveis_por_tipo, contagem_deposito=None):
    """
    Calcula uma alocação balanceada `alloc[tipo][raridade]` para pacotes de premiação:
    - Distribui as cartas de forma o mais equilibrada possível entre todas as 9 categorias
      (em pacotes de 10 a 15 cartas, garante pelo menos 1 carta de CADA uma das 9 categorias
      e no máximo 2 por categoria).
    - Quando houver vagas extras (ou menos de 9 cartas, como no Estandarte de Ouro),
      prioriza as categorias que o jogador tem em MENOR quantidade no depósito atual.
    """
    tipos = [cfg['tipo'] for cfg in TIPOS_CARTAS_CONFIG]
    total_cartas = sum(max(0, int(q)) for q in metas.values())
    if total_cartas == 0:
        return {t: {r: 0 for r in RARIDADES_ORDEM_ALOCACAO} for t in tipos}

    cont_dep = contagem_deposito or {}
    raridades_ativas = [r for r in RARIDADES_ORDEM_ALOCACAO if metas.get(r, 0) > 0]
    tipos_capazes = [
        t for t in tipos
        if any(len(disponiveis_por_tipo[t][r]) > 0 for r in raridades_ativas)
    ]
    if not tipos_capazes:
        return None

    # Monta a cota alvo por tipo priorizando categorias com menos cartas no depósito
    for _tentativa in range(250):
        rem_tipo = {t: 0 for t in tipos}
        ordenados_por_falta = sorted(
            tipos_capazes,
            key=lambda t: (int(cont_dep.get(t, 0)), random.random()),
        )

        if total_cartas >= len(tipos_capazes):
            base = total_cartas // len(tipos_capazes)
            extras = total_cartas - base * len(tipos_capazes)
            for t in tipos_capazes:
                rem_tipo[t] = base
            for t in ordenados_por_falta[:extras]:
                rem_tipo[t] += 1
        else:
            for t in ordenados_por_falta[:total_cartas]:
                rem_tipo[t] = 1

        alloc = {t: {r: 0 for r in RARIDADES_ORDEM_ALOCACAO} for t in tipos}
        ok = True

        # Aloca raridades mais restritas primeiro (especial -> bronze -> ouro -> prata)
        for rar in RARIDADES_ORDEM_ALOCACAO:
            meta = int(metas.get(rar, 0))
            for _step in range(meta):
                elegiveis = [
                    t for t in tipos
                    if rem_tipo[t] > 0
                    and alloc[t][rar] < len(disponiveis_por_tipo[t][rar])
                ]
                if not elegiveis:
                    ok = False
                    break

                # Prefere tipos com menos cartas dessa raridade já alocadas e menos raridades compatíveis
                min_rar = min(alloc[t][rar] for t in elegiveis)
                candidatos = [t for t in elegiveis if alloc[t][rar] == min_rar]
                escolhido = random.choice(candidatos)

                alloc[escolhido][rar] += 1
                rem_tipo[escolhido] -= 1

            if not ok:
                break

        if ok and all(rem_tipo[t] == 0 for t in tipos):
            return alloc

    return None


def sortear_pacote_premiacao(
    tipo_pacote,
    catalogo=None,
    contagem_deposito=None,
    cartas_ja_possuidas=None,
):
    """
    Sorteia cartas para um pacote de premiação garantindo:
    - Exatamente as quantidades de cada raridade definidas para o pacote;
    - Máxima diversificação entre as 9 categorias (1 a 2 cartas por categoria em pacotes
      de 10 a 15 cartas), priorizando as categorias com menos cartas no depósito do jogador;
    - Preferência por cartas ainda não presentes no depósito para evitar repetidas em excesso.
    """
    if tipo_pacote not in PACOTES_PREMIACAO_CONFIG:
        raise ValueError(f'Tipo de pacote desconhecido: {tipo_pacote}')

    if catalogo is None:
        catalogo = obter_catalogo_cartas()

    metas = PACOTES_PREMIACAO_CONFIG[tipo_pacote]['metas']
    possuidas = set(cartas_ja_possuidas or ())
    from services.troca_service import obter_cartas_exclusivas_dme
    exclusivas_dme = obter_cartas_exclusivas_dme()

    disponiveis_por_tipo = {}
    for cfg in TIPOS_CARTAS_CONFIG:
        tipo = cfg['tipo']
        buckets_tipo = {r: [] for r in RARIDADES_ORDEM_ALOCACAO}
        for carta in catalogo.get(tipo, []):
            rar = obter_raridade_efetiva(carta)
            if rar == 'especial' and (tipo, int(carta['id'])) in exclusivas_dme:
                continue
            carta_norm = dict(carta)
            carta_norm['raridade'] = rar
            if rar in buckets_tipo:
                buckets_tipo[rar].append(carta_norm)
        disponiveis_por_tipo[tipo] = buckets_tipo

    alloc = _alocar_cotas_pacote_premiacao(
        metas,
        disponiveis_por_tipo,
        contagem_deposito=contagem_deposito,
    )

    cartas_sorteadas = []
    if alloc is not None:
        for cfg in TIPOS_CARTAS_CONFIG:
            tipo = cfg['tipo']
            for rar in RARIDADES_ORDEM_ALOCACAO:
                qtd = alloc[tipo][rar]
                if qtd <= 0:
                    continue
                pool = disponiveis_por_tipo[tipo][rar]
                novas = [c for c in pool if (tipo, int(c['id'])) not in possuidas]
                repetidas = [c for c in pool if (tipo, int(c['id'])) in possuidas]

                escolhidas = []
                if len(novas) >= qtd:
                    escolhidas = random.sample(novas, qtd)
                else:
                    escolhidas.extend(novas)
                    faltam = qtd - len(escolhidas)
                    if len(repetidas) >= faltam:
                        escolhidas.extend(random.sample(repetidas, faltam))
                    elif repetidas:
                        escolhidas.extend(random.choices(repetidas, k=faltam))
                    elif pool:
                        escolhidas.extend(random.choices(pool, k=faltam))

                cartas_sorteadas.extend(escolhidas)
    else:
        # Fallback seguro caso alguma combinação futura de catálogo não permita alocação exata
        buckets = {r: [] for r in RARIDADES_ORDEM_ALOCACAO}
        for cfg in TIPOS_CARTAS_CONFIG:
            for r in RARIDADES_ORDEM_ALOCACAO:
                buckets[r].extend(disponiveis_por_tipo[cfg['tipo']][r])
        for rar, qtd in metas.items():
            if qtd <= 0:
                continue
            pool = buckets[rar]
            if len(pool) >= qtd:
                cartas_sorteadas.extend(random.sample(pool, qtd))
            elif pool:
                cartas_sorteadas.extend(random.choices(pool, k=qtd))

    random.shuffle(cartas_sorteadas)
    return cartas_sorteadas


def abrir_pacote_jogador(jogador, pacote_id):
    """
    Abre qualquer pacote fechado pertencente ao jogador (Pacote Inicial ou Pacotes de Premiação),
    criando novas instâncias únicas (com 2 usos cada) no depósito do jogador.
    """
    pacote = JogadorPacote.query.filter_by(
        id=int(pacote_id),
        jogador_id=jogador.id,
    ).first()
    if not pacote:
        raise ValueError('Pacote não encontrado no depósito do jogador.')
    if pacote.aberto:
        raise ValueError('Este pacote já foi aberto.')

    if pacote.tipo_pacote == 'inicial':
        return abrir_pacote_inicial(jogador)

    # Mapeia o depósito atual para equilibrar categorias com menos cartas e evitar repetidas
    cartas_atuais = JogadorCarta.query.filter_by(jogador_id=jogador.id).all()
    contagem_deposito = {cfg['tipo']: 0 for cfg in TIPOS_CARTAS_CONFIG}
    cartas_ja_possuidas = set()
    for reg in cartas_atuais:
        if reg.carta_tipo in contagem_deposito:
            contagem_deposito[reg.carta_tipo] += 1
        cartas_ja_possuidas.add((reg.carta_tipo, int(reg.carta_id)))

    cartas_sorteadas = sortear_pacote_premiacao(
        pacote.tipo_pacote,
        contagem_deposito=contagem_deposito,
        cartas_ja_possuidas=cartas_ja_possuidas,
    )
    agora = datetime.now(timezone.utc)

    for carta in cartas_sorteadas:
        db.session.add(
            JogadorCarta(
                jogador_id=jogador.id,
                carta_tipo=carta['tipo'],
                carta_id=int(carta['id']),
                usos_realizados=0,
                usos_maximos=obter_usos_maximos_por_raridade(carta.get('raridade')),
                origem=pacote.tipo_pacote,
                obtida_em=agora,
            )
        )

    pacote.aberto = True
    pacote.aberto_em = agora
    db.session.commit()

    return cartas_sorteadas


def obter_usos_maximos_por_raridade(raridade):
    """
    Cartas de raridade 'especial' só podem ser usadas uma única vez (1 desfile);
    demais raridades (bronze, prata, ouro) suportam 2 desfiles.
    """
    return 1 if str(raridade or '').strip().lower() == 'especial' else 2


def obter_raridade_efetiva(carta_dict):
    """
    Determina a raridade efetiva da carta de forma consistente com o frontend (CardItem.jsx):
    - Se `raridade` for 'especial', 'ouro', 'prata' ou 'bronze', usa diretamente.
    - Caso seja None/vazio (ex: Carnavalesco ou Intérprete sem tag explícita), deriva pelo Geral:
      >= 80 -> ouro, >= 77 -> prata, < 77 -> bronze.
    """
    raw = str(carta_dict.get('raridade') or '').strip().lower()
    if raw in ('especial', 'ouro', 'prata', 'bronze'):
        return raw

    geral = carta_dict.get('geral')
    if geral is not None:
        try:
            g = int(geral)
            if g >= 80:
                return 'ouro'
            if g >= 77:
                return 'prata'
            return 'bronze'
        except (TypeError, ValueError):
            pass

    return 'bronze'


def _alocar_cotas_pacote_inicial(disponiveis_por_tipo):
    """
    Encontra uma distribuição aleatória válida `alloc[tipo][raridade]` tal que:
    - Para cada um dos 9 tipos: sum_r alloc[tipo][r] >= PACOTE_INICIAL_MIN_POR_TIPO (3)
    - Para cada raridade r: sum_t alloc[t][r] == PACOTE_INICIAL_METAS_RARIDADE[r]
      (10 bronze, 10 prata, 10 ouro, 3 especial -> 33 cartas no total)
    - Para todo (t, r): 0 <= alloc[t][r] <= len(disponiveis_por_tipo[t][r])
    """
    tipos = [cfg['tipo'] for cfg in TIPOS_CARTAS_CONFIG]
    total_cartas = sum(PACOTE_INICIAL_METAS_RARIDADE.values())
    extras = total_cartas - len(tipos) * PACOTE_INICIAL_MIN_POR_TIPO

    # Tenta alocação aleatória rápida (converge normalmente na 1ª tentativa)
    for _ in range(250):
        alloc = {t: {r: 0 for r in RARIDADES_ORDEM_ALOCACAO} for t in tipos}
        rem_tipo = {t: PACOTE_INICIAL_MIN_POR_TIPO for t in tipos}
        # Distribui as cartas excedentes (ex: 6 extras para ir de 27 a 33) entre os tipos aleatoriamente
        tipos_extras = random.sample(tipos, extras) if extras <= len(tipos) else random.choices(tipos, k=extras)
        for t_extra in tipos_extras:
            rem_tipo[t_extra] += 1

        ok = True

        for rar in RARIDADES_ORDEM_ALOCACAO:
            meta = PACOTE_INICIAL_METAS_RARIDADE[rar]
            restante = meta

            for _step in range(meta):
                elegiveis = [
                    t for t in tipos
                    if rem_tipo[t] > 0
                    and alloc[t][rar] < len(disponiveis_por_tipo[t][rar])
                ]
                if not elegiveis:
                    ok = False
                    break

                min_atual = min(alloc[t][rar] for t in elegiveis)
                preferenciais = [t for t in elegiveis if alloc[t][rar] == min_atual]
                escolhido = random.choice(preferenciais if random.random() < 0.75 else elegiveis)

                alloc[escolhido][rar] += 1
                rem_tipo[escolhido] -= 1
                restante -= 1

            if not ok or restante != 0:
                ok = False
                break

        if ok and all(rem_tipo[t] == 0 for t in tipos):
            return alloc

    raise RuntimeError(
        'Não foi possível montar o pacote inicial com pelo menos 3 cartas de cada tipo '
        '(10 bronzes, 10 pratas, 10 ouros e 3 especiais) a partir do catálogo atual.'
    )


def sortear_pacote_inicial(catalogo=None):
    """
    Sorteia 36 cartas únicas para o Pacote Inicial:
    - Exatamente 4 cartas de cada um dos 9 tipos (36 cartas)
    - Exatamente 14 bronzes, 14 pratas, 6 ouros e 2 especiais
    """
    if catalogo is None:
        catalogo = obter_catalogo_cartas()

    from services.troca_service import obter_cartas_exclusivas_dme
    exclusivas_dme = obter_cartas_exclusivas_dme()

    disponiveis_por_tipo = {}
    for cfg in TIPOS_CARTAS_CONFIG:
        tipo = cfg['tipo']
        buckets = {r: [] for r in RARIDADES_ORDEM_ALOCACAO}
        for carta in catalogo.get(tipo, []):
            rar_efetiva = obter_raridade_efetiva(carta)
            if rar_efetiva == 'especial' and (tipo, int(carta['id'])) in exclusivas_dme:
                continue
            carta_norm = dict(carta)
            # Garante que a carta carregue sua raridade efetiva explícita
            carta_norm['raridade'] = rar_efetiva
            buckets[rar_efetiva].append(carta_norm)
        disponiveis_por_tipo[tipo] = buckets

    alloc = _alocar_cotas_pacote_inicial(disponiveis_por_tipo)

    cartas_sorteadas = []
    for cfg in TIPOS_CARTAS_CONFIG:
        tipo = cfg['tipo']
        for rar in RARIDADES_ORDEM_ALOCACAO:
            qtd = alloc[tipo][rar]
            if qtd > 0:
                escolhidas = random.sample(disponiveis_por_tipo[tipo][rar], qtd)
                cartas_sorteadas.extend(escolhidas)

    return cartas_sorteadas


def criar_pacote_inicial_para_jogador(jogador):
    """
    Garante que um jogador recém-inscrito possua o Pacote Inicial aguardando abertura no depósito.
    """
    existente = JogadorPacote.query.filter_by(
        jogador_id=jogador.id,
        tipo_pacote='inicial'
    ).first()
    if existente:
        return existente

    pacote = JogadorPacote(
        jogador_id=jogador.id,
        tipo_pacote='inicial',
        titulo='Pacote Inicial do Carnavalesco',
        descricao='19 cartas sortidas: pelo menos 2 de cada categoria (7 bronzes, 7 pratas e 5 ouros, sem especiais).',
        aberto=False,
    )
    db.session.add(pacote)
    return pacote


def abrir_pacote_inicial(jogador):
    """
    Abre o Pacote Inicial do jogador, salva as 36 cartas no depósito (JogadorCarta)
    e marca o pacote como aberto.
    """
    if jogador.pacote_inicial_aberto:
        raise ValueError('O Pacote Inicial já foi aberto por este jogador.')

    pacote = JogadorPacote.query.filter_by(
        jogador_id=jogador.id,
        tipo_pacote='inicial',
        aberto=False
    ).first()
    if not pacote:
        pacote = criar_pacote_inicial_para_jogador(jogador)

    cartas_sorteadas = sortear_pacote_inicial()
    agora = datetime.now(timezone.utc)

    for carta in cartas_sorteadas:
        db.session.add(
            JogadorCarta(
                jogador_id=jogador.id,
                carta_tipo=carta['tipo'],
                carta_id=int(carta['id']),
                usos_realizados=0,
                usos_maximos=obter_usos_maximos_por_raridade(carta.get('raridade')),
                origem='pacote_inicial',
                obtida_em=agora,
            )
        )

    pacote.aberto = True
    pacote.aberto_em = agora
    jogador.pacote_inicial_aberto = True
    db.session.commit()

    return cartas_sorteadas


def consumir_cartas_desfile(jogador, instancia_ids):
    """
    Registra 1 uso de desfile em cada instância de carta utilizada no deck do jogador.
    - Cada carta única suporta no máximo `usos_maximos` (2) desfiles.
    - Ao atingir o limite (2º desfile), a instância é removida do depósito do jogador.
    """
    if not instancia_ids:
        return {'cartasRemovidas': [], 'cartasAtualizadas': []}

    ids_unicos = []
    for raw_id in instancia_ids:
        try:
            iid = int(raw_id)
            if iid not in ids_unicos:
                ids_unicos.append(iid)
        except (TypeError, ValueError):
            continue

    if not ids_unicos:
        return {'cartasRemovidas': [], 'cartasAtualizadas': []}

    registros = (
        JogadorCarta.query
        .filter(
            JogadorCarta.jogador_id == jogador.id,
            JogadorCarta.id.in_(ids_unicos),
        )
        .all()
    )

    cartas_removidas = []
    cartas_atualizadas = []

    for reg in registros:
        reg.usos_realizados = int(reg.usos_realizados) + 1
        uid_inst = f"{reg.carta_tipo}_{reg.carta_id}_inst_{reg.id}"
        if reg.usos_realizados >= int(reg.usos_maximos):
            cartas_removidas.append({
                'instanciaId': reg.id,
                'uid': uid_inst,
                'tipo': reg.carta_tipo,
                'cartaId': reg.carta_id,
            })
            db.session.delete(reg)
        else:
            cartas_atualizadas.append({
                'instanciaId': reg.id,
                'uid': uid_inst,
                'tipo': reg.carta_tipo,
                'cartaId': reg.carta_id,
                'usosRealizados': reg.usos_realizados,
                'usosMaximos': reg.usos_maximos,
                'usosRestantes': reg.usos_restantes,
            })

    db.session.commit()
    return {
        'cartasRemovidas': cartas_removidas,
        'cartasAtualizadas': cartas_atualizadas,
    }


def consumir_carta_troca(jogador, instancia_id):
    """
    Remove imediatamente uma instância única de carta do depósito do jogador ao ser usada em troca.
    """
    reg = JogadorCarta.query.filter_by(
        id=int(instancia_id),
        jogador_id=jogador.id,
    ).first()
    if not reg:
        raise ValueError('Carta não encontrada no depósito do jogador.')

    info = {
        'instanciaId': reg.id,
        'uid': f"{reg.carta_tipo}_{reg.carta_id}_inst_{reg.id}",
        'tipo': reg.carta_tipo,
        'cartaId': reg.carta_id,
    }
    db.session.delete(reg)
    db.session.commit()
    return info


def calcular_divisao_atual_jogador(conquistas_cronologicas):
    """
    Calcula a divisão atual do jogador percorrendo o histórico cronológico de desfiles:
    - Começa no 'grupo_acesso'.
    - 1º lugar no 'grupo_acesso' -> sobe para 'grupo_especial'.
    - 11º ou 12º lugar no 'grupo_especial' -> rebaixado de volta para 'grupo_acesso'.
    """
    divisao = 'grupo_acesso'
    for c in conquistas_cronologicas:
        pos = int(c.posicao)
        if divisao == 'grupo_acesso' and pos == 1:
            divisao = 'grupo_especial'
        elif divisao == 'grupo_especial' and pos in (11, 12):
            divisao = 'grupo_acesso'
    return divisao


def obter_deposito_jogador(jogador):
    """
    Retorna o estado completo do depósito do jogador:
    - dados do jogador
    - lista completa de cartas possuídas (serializadas no padrão do jogo)
    - pacotes (pendentes e abertos)
    - conquistas e resumo de desempenho
    - metadados dos 9 slots
    """
    catalogo = obter_catalogo_cartas()
    indice_cartas = {}
    for tipo, lista in catalogo.items():
        for c in lista:
            c_copy = dict(c)
            c_copy['raridade'] = obter_raridade_efetiva(c_copy)
            indice_cartas[(tipo, int(c_copy['id']))] = c_copy

    registros = (
        JogadorCarta.query
        .filter_by(jogador_id=jogador.id)
        .order_by(JogadorCarta.id.asc())
        .all()
    )

    cartas_jogador = []
    for reg in registros:
        carta_obj = indice_cartas.get((reg.carta_tipo, int(reg.carta_id)))
        if carta_obj:
            item = dict(carta_obj)
            # Cada instância no depósito é única (permite cartas repetidas com contadores independentes)
            item['instanciaId'] = reg.id
            item['uid'] = f"{reg.carta_tipo}_{reg.carta_id}_inst_{reg.id}"
            item['usosRealizados'] = int(reg.usos_realizados)
            item['usosMaximos'] = int(reg.usos_maximos)
            item['usosRestantes'] = reg.usos_restantes
            item['origem'] = reg.origem
            cartas_jogador.append(item)

    pacotes = (
        JogadorPacote.query
        .filter_by(jogador_id=jogador.id)
        .order_by(JogadorPacote.aberto.asc(), JogadorPacote.criado_em.desc())
        .all()
    )

    conquistas = (
        JogadorConquista.query
        .filter_by(jogador_id=jogador.id)
        .order_by(JogadorConquista.criado_em.desc(), JogadorConquista.id.desc())
        .all()
    )

    conquistas_cronologicas = list(reversed(conquistas))
    melhor_posicao = min((c.posicao for c in conquistas), default=None)
    total_titulos = sum(1 for c in conquistas if c.posicao == 1)
    total_estandartes = sum(c.estandartes_ouro for c in conquistas)
    divisao = calcular_divisao_atual_jogador(conquistas_cronologicas)
    divisao_nome = 'Grupo Especial' if divisao == 'grupo_especial' else 'Grupo de Acesso'

    return {
        'jogador': jogador.to_dict(),
        'cartas': cartas_jogador,
        'totalCartas': len(cartas_jogador),
        'pacotes': [p.to_dict() for p in pacotes],
        'pacotesPendentes': sum(1 for p in pacotes if not p.aberto),
        'conquistas': [c.to_dict() for c in conquistas],
        'resumoConquistas': {
            'totalDesfiles': len(conquistas),
            'titulos': total_titulos,
            'melhorPosicao': melhor_posicao,
            'totalEstandartesOuro': total_estandartes,
            'divisao': divisao,
            'divisaoNome': divisao_nome,
        },
        'slots': obter_slots_metadata(),
    }
