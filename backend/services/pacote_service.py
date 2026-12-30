"""
Gestão do Depósito de Cartas do jogador, sorteio/abertura de pacotes
(Pacote Inicial e Pacotes de Premiação) e controle de usos/divisão.
"""
import random
from datetime import datetime, timezone
from models import (
    db,
    JogadorCarta,
    JogadorPacote,
    JogadorConquista,
    JogadorTrocaConcluida,
)
from services.cartas_config import (
    TIPOS_CARTAS_CONFIG,
    obter_catalogo_cartas,
    obter_slots_metadata,
)

PACOTE_INICIAL_MIN_POR_TIPO = 2
PACOTE_INICIAL_METAS_RARIDADE = {'bronze': 7, 'prata': 7, 'ouro': 5, 'especial': 0}
RARIDADES_ORDEM_ALOCACAO = ('especial', 'bronze', 'ouro', 'prata')
TIPOS_ORDEM = tuple(cfg['tipo'] for cfg in TIPOS_CARTAS_CONFIG)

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

_FAIXAS_COLOCACAO = (
    ((1,), 'premio_1'),
    ((2, 3), 'premio_2_3'),
    ((4, 5, 6), 'premio_4_6'),
    ((7, 8, 9, 10), 'premio_7_10'),
    ((11, 12), 'premio_11_12'),
)


def obter_usos_maximos_por_raridade(raridade):
    """Cartas especiais têm 1 uso; demais raridades suportam 2 desfiles."""
    return 1 if str(raridade or '').strip().lower() == 'especial' else 2


def obter_raridade_efetiva(carta_dict):
    """Retorna a raridade explícita ou a deriva do Geral (>=80 ouro, >=77 prata, <77 bronze)."""
    raw = str(carta_dict.get('raridade') or '').strip().lower()
    if raw in ('especial', 'ouro', 'prata', 'bronze'):
        return raw

    geral = carta_dict.get('geral')
    if geral is not None:
        try:
            g = int(geral)
            return 'ouro' if g >= 80 else ('prata' if g >= 77 else 'bronze')
        except (TypeError, ValueError):
            pass
    return 'bronze'


def indexar_catalogo(catalogo=None):
    """Retorna dicionário {(tipo, id): carta_com_raridade_efetiva}."""
    if catalogo is None:
        catalogo = obter_catalogo_cartas()
    indice = {}
    for tipo, lista in catalogo.items():
        for c in lista:
            copia = {**c, 'raridade': obter_raridade_efetiva(c)}
            indice[(tipo, int(copia['id']))] = copia
    return indice


def _agrupar_catalogo_por_tipo_raridade(catalogo=None):
    """Agrupa o catálogo em {tipo: {raridade: [cartas]}}, excluindo cartas exclusivas de DME."""
    if catalogo is None:
        catalogo = obter_catalogo_cartas()

    from services.troca_service import obter_cartas_exclusivas_dme
    exclusivas_dme = obter_cartas_exclusivas_dme()

    agrupado = {}
    for tipo in TIPOS_ORDEM:
        buckets = {r: [] for r in RARIDADES_ORDEM_ALOCACAO}
        for carta in catalogo.get(tipo, []):
            rar = obter_raridade_efetiva(carta)
            if rar == 'especial' and (tipo, int(carta['id'])) in exclusivas_dme:
                continue
            buckets[rar].append({**carta, 'raridade': rar})
        agrupado[tipo] = buckets
    return agrupado


def obter_tipo_pacote_por_colocacao(posicao):
    """Mapeia a colocação final (1 a 12) para o tipo de pacote de premiação."""
    pos = int(posicao)
    return next((tipo for faixa, tipo in _FAIXAS_COLOCACAO if pos in faixa), None)


def _criar_pacote_fechado(jogador_id, tipo_pacote, titulo, descricao):
    pacote = JogadorPacote(
        jogador_id=jogador_id,
        tipo_pacote=tipo_pacote,
        titulo=titulo,
        descricao=descricao,
        aberto=False,
    )
    db.session.add(pacote)
    return pacote


def conceder_pacote_por_colocacao(jogador, posicao):
    tipo_pacote = obter_tipo_pacote_por_colocacao(posicao)
    if not tipo_pacote:
        return None
    cfg = PACOTES_PREMIACAO_CONFIG[tipo_pacote]
    return _criar_pacote_fechado(jogador.id, tipo_pacote, cfg['titulo'], cfg['descricao'])


def conceder_pacotes_estandarte_ouro(jogador, qtd_estandartes):
    qtd = max(0, int(qtd_estandartes or 0))
    if qtd == 0:
        return []
    cfg = PACOTES_PREMIACAO_CONFIG['premio_estandarte']
    return [
        _criar_pacote_fechado(jogador.id, 'premio_estandarte', cfg['titulo'], cfg['descricao'])
        for _ in range(qtd)
    ]


def _alocar_cotas_pacote_premiacao(metas, disponiveis_por_tipo, contagem_deposito=None):
    """Distribui `metas` de forma equilibrada entre as 9 categorias priorizando as de menor estoque."""
    total_cartas = sum(max(0, int(q)) for q in metas.values())
    if total_cartas == 0:
        return {t: {r: 0 for r in RARIDADES_ORDEM_ALOCACAO} for t in TIPOS_ORDEM}

    cont_dep = contagem_deposito or {}
    raridades_ativas = [r for r in RARIDADES_ORDEM_ALOCACAO if metas.get(r, 0) > 0]
    tipos_capazes = [
        t for t in TIPOS_ORDEM
        if any(disponiveis_por_tipo[t][r] for r in raridades_ativas)
    ]
    if not tipos_capazes:
        return None

    for _ in range(250):
        rem_tipo = {t: 0 for t in TIPOS_ORDEM}
        ordenados = sorted(tipos_capazes, key=lambda t: (int(cont_dep.get(t, 0)), random.random()))

        if total_cartas >= len(tipos_capazes):
            base, extras = divmod(total_cartas, len(tipos_capazes))
            for t in tipos_capazes:
                rem_tipo[t] = base
            for t in ordenados[:extras]:
                rem_tipo[t] += 1
        else:
            for t in ordenados[:total_cartas]:
                rem_tipo[t] = 1

        alloc = _preencher_alocacao_por_raridade(metas, rem_tipo, disponiveis_por_tipo)
        if alloc is not None:
            return alloc
    return None


def _alocar_cotas_pacote_inicial(disponiveis_por_tipo):
    """Aloca as cotas do Pacote Inicial garantindo `PACOTE_INICIAL_MIN_POR_TIPO` por categoria."""
    total_cartas = sum(PACOTE_INICIAL_METAS_RARIDADE.values())
    extras = total_cartas - len(TIPOS_ORDEM) * PACOTE_INICIAL_MIN_POR_TIPO

    for _ in range(250):
        rem_tipo = {t: PACOTE_INICIAL_MIN_POR_TIPO for t in TIPOS_ORDEM}
        tipos_extras = (
            random.sample(TIPOS_ORDEM, extras)
            if extras <= len(TIPOS_ORDEM)
            else random.choices(TIPOS_ORDEM, k=extras)
        )
        for t in tipos_extras:
            rem_tipo[t] += 1

        alloc = _preencher_alocacao_por_raridade(
            PACOTE_INICIAL_METAS_RARIDADE, rem_tipo, disponiveis_por_tipo, fator_preferencia=0.75
        )
        if alloc is not None:
            return alloc

    raise RuntimeError('Não foi possível montar o pacote inicial a partir do catálogo atual.')


def _preencher_alocacao_por_raridade(metas, rem_tipo, disponiveis_por_tipo, fator_preferencia=1.0):
    alloc = {t: {r: 0 for r in RARIDADES_ORDEM_ALOCACAO} for t in TIPOS_ORDEM}
    for rar in RARIDADES_ORDEM_ALOCACAO:
        for _ in range(int(metas.get(rar, 0))):
            elegiveis = [
                t for t in TIPOS_ORDEM
                if rem_tipo[t] > 0 and alloc[t][rar] < len(disponiveis_por_tipo[t][rar])
            ]
            if not elegiveis:
                return None
            min_rar = min(alloc[t][rar] for t in elegiveis)
            preferenciais = [t for t in elegiveis if alloc[t][rar] == min_rar]
            escolhido = random.choice(
                preferenciais if (fator_preferencia >= 1.0 or random.random() < fator_preferencia) else elegiveis
            )
            alloc[escolhido][rar] += 1
            rem_tipo[escolhido] -= 1

    return alloc if all(rem_tipo[t] == 0 for t in TIPOS_ORDEM) else None


def _sortear_do_pool_evitando_repetidas(pool, qtd, tipo, possuidas):
    novas = [c for c in pool if (tipo, int(c['id'])) not in possuidas]
    if len(novas) >= qtd:
        return random.sample(novas, qtd)

    escolhidas = list(novas)
    faltam = qtd - len(escolhidas)
    repetidas = [c for c in pool if (tipo, int(c['id'])) in possuidas]
    if len(repetidas) >= faltam:
        escolhidas.extend(random.sample(repetidas, faltam))
    elif repetidas:
        escolhidas.extend(random.choices(repetidas, k=faltam))
    elif pool:
        escolhidas.extend(random.choices(pool, k=faltam))
    return escolhidas


def sortear_pacote_premiacao(tipo_pacote, catalogo=None, contagem_deposito=None, cartas_ja_possuidas=None):
    """Sorteia cartas para um pacote de premiação equilibrando categorias e evitando repetidas."""
    if tipo_pacote not in PACOTES_PREMIACAO_CONFIG:
        raise ValueError(f'Tipo de pacote desconhecido: {tipo_pacote}')

    metas = PACOTES_PREMIACAO_CONFIG[tipo_pacote]['metas']
    possuidas = set(cartas_ja_possuidas or ())
    disponiveis = _agrupar_catalogo_por_tipo_raridade(catalogo)
    alloc = _alocar_cotas_pacote_premiacao(metas, disponiveis, contagem_deposito=contagem_deposito)

    cartas_sorteadas = []
    if alloc is not None:
        for tipo in TIPOS_ORDEM:
            for rar in RARIDADES_ORDEM_ALOCACAO:
                qtd = alloc[tipo][rar]
                if qtd > 0:
                    cartas_sorteadas.extend(
                        _sortear_do_pool_evitando_repetidas(disponiveis[tipo][rar], qtd, tipo, possuidas)
                    )
    else:
        for rar, qtd in metas.items():
            if qtd <= 0:
                continue
            pool = [c for t in TIPOS_ORDEM for c in disponiveis[t][rar]]
            if len(pool) >= qtd:
                cartas_sorteadas.extend(random.sample(pool, qtd))
            elif pool:
                cartas_sorteadas.extend(random.choices(pool, k=qtd))

    random.shuffle(cartas_sorteadas)
    return cartas_sorteadas


def sortear_pacote_inicial(catalogo=None):
    """Sorteia as cartas do Pacote Inicial conforme `PACOTE_INICIAL_METAS_RARIDADE`."""
    disponiveis = _agrupar_catalogo_por_tipo_raridade(catalogo)
    alloc = _alocar_cotas_pacote_inicial(disponiveis)
    return [
        carta
        for tipo in TIPOS_ORDEM
        for rar in RARIDADES_ORDEM_ALOCACAO
        if alloc[tipo][rar] > 0
        for carta in random.sample(disponiveis[tipo][rar], alloc[tipo][rar])
    ]


def criar_pacote_inicial_para_jogador(jogador):
    existente = JogadorPacote.query.filter_by(jogador_id=jogador.id, tipo_pacote='inicial').first()
    if existente:
        return existente
    return _criar_pacote_fechado(
        jogador.id,
        'inicial',
        'Pacote Inicial do Carnavalesco',
        '19 cartas sortidas: pelo menos 2 de cada categoria (7 bronzes, 7 pratas e 5 ouros, sem especiais).',
    )


def _persistir_abertura_pacote(jogador, pacote, cartas_sorteadas, origem, marcar_inicial=False):
    agora = datetime.now(timezone.utc)
    for carta in cartas_sorteadas:
        db.session.add(
            JogadorCarta(
                jogador_id=jogador.id,
                carta_tipo=carta['tipo'],
                carta_id=int(carta['id']),
                usos_realizados=0,
                usos_maximos=obter_usos_maximos_por_raridade(carta.get('raridade')),
                origem=origem,
                obtida_em=agora,
            )
        )
    pacote.aberto = True
    pacote.aberto_em = agora
    if marcar_inicial:
        jogador.pacote_inicial_aberto = True
    db.session.commit()


def abrir_pacote_inicial(jogador):
    """Abre o Pacote Inicial do jogador e persiste as cartas no depósito."""
    if jogador.pacote_inicial_aberto:
        raise ValueError('O Pacote Inicial já foi aberto por este jogador.')

    pacote = (
        JogadorPacote.query.filter_by(jogador_id=jogador.id, tipo_pacote='inicial', aberto=False).first()
        or criar_pacote_inicial_para_jogador(jogador)
    )
    cartas_sorteadas = sortear_pacote_inicial()
    _persistir_abertura_pacote(jogador, pacote, cartas_sorteadas, 'pacote_inicial', marcar_inicial=True)
    return cartas_sorteadas


def abrir_pacote_jogador(jogador, pacote_id):
    """Abre qualquer pacote fechado pertencente ao jogador (inicial ou de premiação)."""
    pacote = JogadorPacote.query.filter_by(id=int(pacote_id), jogador_id=jogador.id).first()
    if not pacote:
        raise ValueError('Pacote não encontrado no depósito do jogador.')
    if pacote.aberto:
        raise ValueError('Este pacote já foi aberto.')

    if pacote.tipo_pacote == 'inicial':
        return abrir_pacote_inicial(jogador)

    cartas_atuais = JogadorCarta.query.filter_by(jogador_id=jogador.id).all()
    contagem_deposito = {t: 0 for t in TIPOS_ORDEM}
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
    _persistir_abertura_pacote(jogador, pacote, cartas_sorteadas, pacote.tipo_pacote)
    return cartas_sorteadas


def consumir_cartas_desfile(jogador, instancia_ids):
    """Incrementa 1 uso em cada carta escalada; remove as que atingirem `usos_maximos`."""
    ids_unicos = []
    for raw_id in (instancia_ids or []):
        try:
            iid = int(raw_id)
            if iid not in ids_unicos:
                ids_unicos.append(iid)
        except (TypeError, ValueError):
            continue

    if not ids_unicos:
        return {'cartasRemovidas': [], 'cartasAtualizadas': []}

    registros = JogadorCarta.query.filter(
        JogadorCarta.jogador_id == jogador.id,
        JogadorCarta.id.in_(ids_unicos),
    ).all()

    cartas_removidas, cartas_atualizadas = [], []
    for reg in registros:
        reg.usos_realizados = int(reg.usos_realizados) + 1
        info_base = {
            'instanciaId': reg.id,
            'uid': f"{reg.carta_tipo}_{reg.carta_id}_inst_{reg.id}",
            'tipo': reg.carta_tipo,
            'cartaId': reg.carta_id,
        }
        if reg.usos_realizados >= int(reg.usos_maximos):
            cartas_removidas.append(info_base)
            db.session.delete(reg)
        else:
            cartas_atualizadas.append({
                **info_base,
                'usosRealizados': reg.usos_realizados,
                'usosMaximos': reg.usos_maximos,
                'usosRestantes': reg.usos_restantes,
            })

    db.session.commit()
    return {'cartasRemovidas': cartas_removidas, 'cartasAtualizadas': cartas_atualizadas}


def consumir_carta_troca(jogador, instancia_id):
    """Remove imediatamente uma instância de carta do depósito ao ser usada em troca."""
    reg = JogadorCarta.query.filter_by(id=int(instancia_id), jogador_id=jogador.id).first()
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
    """Calcula a divisão atual percorrendo o histórico cronológico de desfiles."""
    divisao = 'grupo_acesso'
    for c in conquistas_cronologicas:
        pos = int(c.posicao)
        if divisao == 'grupo_acesso' and pos == 1:
            divisao = 'grupo_especial'
        elif divisao == 'grupo_especial' and pos in (11, 12):
            divisao = 'grupo_acesso'
    return divisao


def obter_deposito_jogador(jogador):
    """Retorna o estado completo do depósito do jogador (cartas, pacotes, conquistas e slots)."""
    indice_cartas = indexar_catalogo()
    registros = JogadorCarta.query.filter_by(jogador_id=jogador.id).order_by(JogadorCarta.id.asc()).all()

    cartas_jogador = []
    for reg in registros:
        carta_obj = indice_cartas.get((reg.carta_tipo, int(reg.carta_id)))
        if carta_obj:
            cartas_jogador.append({
                **carta_obj,
                'instanciaId': reg.id,
                'uid': f"{reg.carta_tipo}_{reg.carta_id}_inst_{reg.id}",
                'usosRealizados': int(reg.usos_realizados),
                'usosMaximos': int(reg.usos_maximos),
                'usosRestantes': reg.usos_restantes,
                'origem': reg.origem,
            })

    pacotes = (
        JogadorPacote.query.filter_by(jogador_id=jogador.id)
        .order_by(JogadorPacote.aberto.asc(), JogadorPacote.criado_em.desc())
        .all()
    )
    conquistas = (
        JogadorConquista.query.filter_by(jogador_id=jogador.id)
        .order_by(JogadorConquista.criado_em.desc(), JogadorConquista.id.desc())
        .all()
    )

    divisao = calcular_divisao_atual_jogador(list(reversed(conquistas)))
    return {
        'jogador': jogador.to_dict(),
        'cartas': cartas_jogador,
        'totalCartas': len(cartas_jogador),
        'pacotes': [p.to_dict() for p in pacotes],
        'pacotesPendentes': sum(1 for p in pacotes if not p.aberto),
        'conquistas': [c.to_dict() for c in conquistas],
        'resumoConquistas': {
            'totalDesfiles': len(conquistas),
            'titulos': sum(1 for c in conquistas if c.posicao == 1),
            'melhorPosicao': min((c.posicao for c in conquistas), default=None),
            'totalEstandartesOuro': sum(c.estandartes_ouro for c in conquistas),
            'divisao': divisao,
            'divisaoNome': 'Grupo Especial' if divisao == 'grupo_especial' else 'Grupo de Acesso',
        },
        'slots': obter_slots_metadata(),
    }


def resetar_progresso_jogador(jogador):
    """
    Reseta completamente as cartas, pacotes, histórico de desfiles (conquistas)
    e trocas concluídas do jogador, disponibilizando um novo Pacote Inicial.
    """
    JogadorCarta.query.filter_by(jogador_id=jogador.id).delete(synchronize_session=False)
    JogadorConquista.query.filter_by(jogador_id=jogador.id).delete(synchronize_session=False)
    JogadorPacote.query.filter_by(jogador_id=jogador.id).delete(synchronize_session=False)
    JogadorTrocaConcluida.query.filter_by(jogador_id=jogador.id).delete(synchronize_session=False)

    jogador.pacote_inicial_aberto = False
    db.session.flush()
    criar_pacote_inicial_para_jogador(jogador)
    db.session.commit()
