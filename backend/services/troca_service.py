"""
Serviço de Trocas de Cartas (DME — Desafio de Montagem de Elenco),
inspirado no DME do Ultimate Team.

Cada troca define um conjunto de condições sobre um grupo de cartas do depósito
do jogador. Ao cumprir todas as condições, as cartas entregues são removidas do
depósito e o jogador recebe uma nova instância única (2 usos) da carta especial
de premiação.
"""
from datetime import datetime, timezone
import random
from models import db, JogadorCarta, JogadorTrocaConcluida
from services.cartas_config import obter_catalogo_cartas
from services.pacote_service import obter_raridade_efetiva, obter_usos_maximos_por_raridade
from services.sinergia_service import normalize_str, calcular_sinergias_deck

SLOTS_PROFISSIONAIS_ORDEM = [
    {'tipo': 'carnavalesco', 'label': 'Carnavalesco', 'icone': '🎨'},
    {'tipo': 'interprete', 'label': 'Intérprete', 'icone': '🎤'},
    {'tipo': 'coreografo', 'label': 'Coreógrafo', 'icone': '🎭'},
    {'tipo': 'mestre_bateria', 'label': 'Mestre de Bateria', 'icone': '🥁'},
    {'tipo': 'diretor_carnaval', 'label': 'Diretor de Carnaval', 'icone': '📋'},
    {'tipo': 'casal_mspb', 'label': 'Casal MS e PB', 'icone': '💃🕺'},
]

TIPOS_PROFISSIONAIS = {s['tipo'] for s in SLOTS_PROFISSIONAIS_ORDEM}

SLOTS_UPGRADE_OURO = [
    {'slotKey': f'bronze_{i}', 'raridade': 'bronze', 'label': f'Bronze {i}', 'icone': '🥉'}
    for i in range(1, 6)
] + [
    {'slotKey': f'prata_{i}', 'raridade': 'prata', 'label': f'Prata {i}', 'icone': '🥈'}
    for i in range(1, 6)
]

TROCAS_DME_CONFIG = [
    {
        'id': 'dme_fernando_pinto',
        'titulo': 'Fernando Pinto Especial',
        'subtitulo': 'O gênio visionário de Mocidade e Império Serrano',
        'descricao': (
            'Monte 6 cartas de profissionais — 1 de cada tipo de profissional — '
            'todas com passagem pela Mocidade Independente ou pelo Império Serrano, '
            'alcançando pelo menos 24 pontos de sinergia geral entre si para conquistar '
            'a carta Especial do carnavalesco Fernando Pinto.'
        ),
        'slotsCount': 6,
        'slotTipos': SLOTS_PROFISSIONAIS_ORDEM,
        'recompensa': {'tipo': 'carnavalesco', 'id': 22, 'nomeFallback': 'Fernando Pinto'},
        'requisitosTexto': [
            '6 cartas de Profissionais (1 de cada tipo de profissional)',
            'Todas as 6 cartas com passagem pela Mocidade ou pelo Império Serrano',
            'Sinergia geral entre as 6 cartas de pelo menos 24 pontos',
        ],
    },
    {
        'id': 'dme_quinho',
        'titulo': 'Quinho Especial',
        'subtitulo': 'A voz inconfundível de Salgueiro e Grande Rio',
        'descricao': (
            'Monte 6 cartas de profissionais — 1 de cada tipo de profissional — '
            'todas com passagem pelo Salgueiro ou pela Grande Rio, '
            'alcançando pelo menos 24 pontos de sinergia geral entre si para conquistar '
            'a carta Especial do intérprete Quinho.'
        ),
        'slotsCount': 6,
        'slotTipos': SLOTS_PROFISSIONAIS_ORDEM,
        'recompensa': {'tipo': 'interprete', 'id': 19, 'nomeFallback': 'Quinho'},
        'requisitosTexto': [
            '6 cartas de Profissionais (1 de cada tipo de profissional)',
            'Todas as 6 cartas com passagem pelo Salgueiro ou pela Grande Rio',
            'Sinergia geral entre as 6 cartas de pelo menos 24 pontos',
        ],
    },
    {
        'id': 'dme_odilon',
        'titulo': 'Mestre Odilon Especial',
        'subtitulo': 'A batida lendária de Grande Rio e Salgueiro',
        'descricao': (
            'Monte 6 cartas de profissionais — 1 de cada tipo de profissional — '
            'todas com passagem pela Grande Rio ou pelo Salgueiro, '
            'alcançando pelo menos 24 pontos de sinergia geral entre si para conquistar '
            'a carta Especial do mestre de bateria Mestre Odilon.'
        ),
        'slotsCount': 6,
        'slotTipos': SLOTS_PROFISSIONAIS_ORDEM,
        'recompensa': {'tipo': 'mestre_bateria', 'id': 16, 'nomeFallback': 'Mestre Odilon'},
        'requisitosTexto': [
            '6 cartas de Profissionais (1 de cada tipo de profissional)',
            'Todas as 6 cartas com passagem pela Grande Rio ou pelo Salgueiro',
            'Sinergia geral entre as 6 cartas de pelo menos 24 pontos',
        ],
    },
    {
        'id': 'dme_neide_delegado',
        'titulo': 'Neide e Delegado Especial',
        'subtitulo': 'A nobreza histórica da Estação Primeira de Mangueira',
        'descricao': (
            'Monte 6 cartas de profissionais — 1 de cada tipo de profissional — '
            'todas com passagem pela Estação Primeira de Mangueira, '
            'alcançando pelo menos 20 pontos de sinergia total entre si para conquistar '
            'a carta Especial do casal Neide e Delegado.'
        ),
        'slotsCount': 6,
        'slotTipos': SLOTS_PROFISSIONAIS_ORDEM,
        'recompensa': {'tipo': 'casal_mspb', 'id': 13, 'nomeFallback': 'Neide e Delegado'},
        'requisitosTexto': [
            '6 cartas de Profissionais (1 de cada tipo de profissional)',
            'Todas as 6 cartas com passagem pela Mangueira',
            'Sinergia total entre as 6 cartas de pelo menos 20 pontos',
        ],
    },
    {
        'id': 'dme_upgrade_ouro',
        'titulo': 'Upgrade Ouro (3 Cartas Ouro)',
        'subtitulo': 'Transforme 5 cartas Bronze e 5 cartas Prata em 3 cartas Ouro aleatórias',
        'descricao': (
            'Escale 5 cartas de raridade Bronze e 5 cartas de raridade Prata (de qualquer categoria) '
            'do seu depósito para receber imediatamente 3 cartas Ouro aleatórias.'
        ),
        'modo': 'raridade',
        'slotsCount': 10,
        'slotTipos': SLOTS_UPGRADE_OURO,
        'recompensa': None,
        'recompensaPacote': {
            'titulo': '3 Cartas Ouro Aleatórias',
            'raridade': 'ouro',
            'quantidade': 3,
            'icone': '🥇',
        },
        'requisitosTexto': [
            '5 cartas de raridade Bronze (qualquer categoria)',
            '5 cartas de raridade Prata (qualquer categoria)',
            'Premiação: 3 cartas Ouro aleatórias (2 usos cada)',
        ],
    },
]


def obter_cartas_exclusivas_dme():
    """
    Retorna o conjunto de (tipo, id) de todas as cartas Especiais que são prêmio
    de algum DME. Essas cartas são exclusivas de trocas e não entram nos pacotes.
    """
    exclusivas = set()
    for cfg in TROCAS_DME_CONFIG:
        rec = cfg.get('recompensa')
        if rec and rec.get('tipo') and rec.get('id') is not None:
            exclusivas.add((str(rec['tipo']), int(rec['id'])))
    return exclusivas


def _buscar_carta_recompensa(recompensa_cfg, catalogo):
    tipo = recompensa_cfg['tipo']
    alvo_id = recompensa_cfg.get('id')
    nome_fb = normalize_str(recompensa_cfg.get('nomeFallback', ''))
    lista = catalogo.get(tipo, [])

    encontrada = None
    for c in lista:
        if alvo_id is not None and int(c.get('id', -1)) == int(alvo_id):
            encontrada = c
            break
    if not encontrada and nome_fb:
        for c in lista:
            if nome_fb in normalize_str(c.get('nome', '')) and normalize_str(c.get('raridade', '')) == 'especial':
                encontrada = c
                break

    if not encontrada:
        return None

    res = dict(encontrada)
    res['raridade'] = obter_raridade_efetiva(res)
    return res


def _tem_escola(carta, termo):
    termo_norm = normalize_str(termo)
    escolas = carta.get('escolas') or []
    return any(termo_norm in normalize_str(e) for e in escolas)


def _calcular_sinergia_entre_profissionais(cartas):
    """
    Calcula o total de pontos de sinergia gerados entre as cartas de profissionais
    selecionadas para a troca, usando a regra oficial do jogo.
    """
    pseudo_deck = {
        f'slot_{idx}': carta
        for idx, carta in enumerate(cartas)
    }
    res = calcular_sinergias_deck(pseudo_deck)
    return int(res.get('totalSynergyPoints', 0))


def avaliar_troca_dme(troca_id, cartas_selecionadas):
    """
    Valida se as cartas selecionadas cumprem integralmente os requisitos da troca DME.
    """
    cfg = next((t for t in TROCAS_DME_CONFIG if t['id'] == troca_id), None)
    if not cfg:
        raise ValueError(f'Troca DME desconhecida: {troca_id}')

    slots_count = cfg['slotsCount']
    qtd = len(cartas_selecionadas)
    tipos_presentes = {c.get('tipo') for c in cartas_selecionadas if c.get('tipo') in TIPOS_PROFISSIONAIS}
    sinergia_total = _calcular_sinergia_entre_profissionais(cartas_selecionadas) if qtd > 0 else 0

    checks = []

    if troca_id == 'dme_fernando_pinto':
        um_de_cada_tipo = qtd == slots_count and tipos_presentes == TIPOS_PROFISSIONAIS
        todas_moc_ou_imp = qtd == slots_count and all(
            _tem_escola(c, 'mocidade') or _tem_escola(c, 'imperio serrano')
            for c in cartas_selecionadas
        )

        checks.extend([
            {
                'id': 'seis_tipos_profissionais',
                'label': f'6 cartas de Profissionais — 1 de cada tipo ({len(tipos_presentes)}/6 tipos)',
                'ok': um_de_cada_tipo,
            },
            {
                'id': 'todas_mocidade_ou_imperio',
                'label': 'Todas as 6 cartas trabalharam na Mocidade ou no Império Serrano',
                'ok': todas_moc_ou_imp,
            },
            {
                'id': 'sinergia_min_24',
                'label': f'Sinergia geral de pelo menos 24 pontos (atual: {sinergia_total} pts)',
                'ok': qtd == slots_count and sinergia_total >= 24,
            },
        ])

    elif troca_id in ('dme_quinho', 'dme_odilon'):
        um_de_cada_tipo = qtd == slots_count and tipos_presentes == TIPOS_PROFISSIONAIS
        todas_salg_ou_grio = qtd == slots_count and all(
            _tem_escola(c, 'salgueiro') or _tem_escola(c, 'grande rio')
            for c in cartas_selecionadas
        )

        checks.extend([
            {
                'id': 'seis_tipos_profissionais',
                'label': f'6 cartas de Profissionais — 1 de cada tipo ({len(tipos_presentes)}/6 tipos)',
                'ok': um_de_cada_tipo,
            },
            {
                'id': 'todas_salgueiro_ou_grande_rio',
                'label': 'Todas as 6 cartas trabalharam no Salgueiro ou na Grande Rio',
                'ok': todas_salg_ou_grio,
            },
            {
                'id': 'sinergia_min_24',
                'label': f'Sinergia geral de pelo menos 24 pontos (atual: {sinergia_total} pts)',
                'ok': qtd == slots_count and sinergia_total >= 24,
            },
        ])

    elif troca_id == 'dme_neide_delegado':
        um_de_cada_tipo = qtd == slots_count and tipos_presentes == TIPOS_PROFISSIONAIS
        todas_mangueira = qtd == slots_count and all(
            _tem_escola(c, 'mangueira')
            for c in cartas_selecionadas
        )

        checks.extend([
            {
                'id': 'seis_tipos_profissionais',
                'label': f'6 cartas de Profissionais — 1 de cada tipo ({len(tipos_presentes)}/6 tipos)',
                'ok': um_de_cada_tipo,
            },
            {
                'id': 'todas_mangueira',
                'label': 'Todas as 6 cartas trabalharam na Mangueira',
                'ok': todas_mangueira,
            },
            {
                'id': 'sinergia_min_20',
                'label': f'Sinergia total de pelo menos 20 pontos (atual: {sinergia_total} pts)',
                'ok': qtd == slots_count and sinergia_total >= 20,
            },
        ])

    elif troca_id == 'dme_upgrade_ouro':
        qtd_bronze = sum(
            1 for c in cartas_selecionadas
            if normalize_str(obter_raridade_efetiva(c)) == 'bronze'
        )
        qtd_prata = sum(
            1 for c in cartas_selecionadas
            if normalize_str(obter_raridade_efetiva(c)) == 'prata'
        )
        checks.extend([
            {
                'id': 'cinco_bronze',
                'label': f'5 cartas de raridade Bronze ({qtd_bronze}/5)',
                'ok': qtd_bronze == 5,
            },
            {
                'id': 'cinco_prata',
                'label': f'5 cartas de raridade Prata ({qtd_prata}/5)',
                'ok': qtd_prata == 5,
            },
            {
                'id': 'total_10_cartas',
                'label': f'Total de 10 cartas selecionadas ({qtd}/10)',
                'ok': qtd == slots_count,
            },
        ])

    valida = len(checks) > 0 and all(ch['ok'] for ch in checks)
    return {
        'valida': valida,
        'sinergiaTotal': sinergia_total,
        'checks': checks,
    }


def listar_trocas_dme(jogador, catalogo=None):
    """
    Retorna a lista de trocas (DMEs) disponíveis com os dados completos da carta
    especial de premiação e o histórico de conclusão do jogador.
    """
    if catalogo is None:
        catalogo = obter_catalogo_cartas()

    concluidas_rows = (
        JogadorTrocaConcluida.query
        .filter_by(jogador_id=jogador.id)
        .all()
    )
    contagem_conclusoes = {}
    for row in concluidas_rows:
        contagem_conclusoes[row.troca_id] = contagem_conclusoes.get(row.troca_id, 0) + 1

    resultado = []
    for cfg in TROCAS_DME_CONFIG:
        recompensa_carta = (
            _buscar_carta_recompensa(cfg['recompensa'], catalogo)
            if cfg.get('recompensa')
            else None
        )
        vezes = contagem_conclusoes.get(cfg['id'], 0)
        resultado.append({
            'id': cfg['id'],
            'titulo': cfg['titulo'],
            'subtitulo': cfg['subtitulo'],
            'descricao': cfg['descricao'],
            'modo': cfg.get('modo', 'profissionais'),
            'slotsCount': cfg['slotsCount'],
            'slotTipos': cfg.get('slotTipos', []),
            'requisitosTexto': cfg['requisitosTexto'],
            'recompensaCarta': recompensa_carta,
            'recompensaPacote': cfg.get('recompensaPacote'),
            'concluida': vezes > 0,
            'vezesConcluida': vezes,
        })

    return resultado


def executar_troca_dme(jogador, troca_id, instancia_ids):
    """
    Valida e executa uma troca DME:
    1. Garante que todas as instâncias pertencem ao jogador e são distintas.
    2. Valida todas as condições da troca DME.
    3. Remove permanentemente as cartas entregues do depósito do jogador.
    4. Adiciona a nova instância única (2 usos) da carta Especial de premiação ao depósito.
    """
    cfg = next((t for t in TROCAS_DME_CONFIG if t['id'] == troca_id), None)
    if not cfg:
        raise ValueError('Troca DME não encontrada.')

    if not isinstance(instancia_ids, list):
        raise ValueError('Selecione as cartas do seu depósito para concluir a troca.')

    ids_unicos = []
    for raw_id in instancia_ids:
        try:
            iid = int(raw_id)
        except (TypeError, ValueError):
            raise ValueError('ID de carta inválido na troca.')
        if iid not in ids_unicos:
            ids_unicos.append(iid)

    if len(ids_unicos) != cfg['slotsCount']:
        raise ValueError(
            f'É necessário selecionar exatamente {cfg["slotsCount"]} cartas diferentes do seu depósito.'
        )

    registros = (
        JogadorCarta.query
        .filter(
            JogadorCarta.jogador_id == jogador.id,
            JogadorCarta.id.in_(ids_unicos),
        )
        .all()
    )
    if len(registros) != cfg['slotsCount']:
        raise ValueError('Uma ou mais cartas selecionadas não estão mais no seu depósito.')

    catalogo = obter_catalogo_cartas()
    indice = {}
    for tipo, lista in catalogo.items():
        for c in lista:
            c_copy = dict(c)
            c_copy['raridade'] = obter_raridade_efetiva(c_copy)
            indice[(tipo, int(c_copy['id']))] = c_copy

    cartas_selecionadas = []
    for reg in registros:
        base_carta = indice.get((reg.carta_tipo, int(reg.carta_id)))
        if not base_carta:
            raise ValueError('Carta inválida no depósito.')
        item = dict(base_carta)
        item['instanciaId'] = reg.id
        item['uid'] = f"{reg.carta_tipo}_{reg.carta_id}_inst_{reg.id}"
        cartas_selecionadas.append(item)

    avaliacao = avaliar_troca_dme(troca_id, cartas_selecionadas)
    if not avaliacao['valida']:
        pendencias = [ch['label'] for ch in avaliacao['checks'] if not ch['ok']]
        raise ValueError('Requisitos não atendidos: ' + '; '.join(pendencias))

    recompensa_pacote = cfg.get('recompensaPacote')
    recompensa_cartas_base = []

    if recompensa_pacote:
        raridade_alvo = normalize_str(recompensa_pacote.get('raridade', 'ouro'))
        quantidade = int(recompensa_pacote.get('quantidade', 3))
        pool = []
        for tipo, lista in catalogo.items():
            for c in lista:
                rar = normalize_str(obter_raridade_efetiva(c))
                if rar == raridade_alvo:
                    c_copy = dict(c)
                    c_copy['raridade'] = obter_raridade_efetiva(c_copy)
                    pool.append(c_copy)
        if not pool:
            raise RuntimeError(f'Nenhuma carta de raridade {raridade_alvo} encontrada no catálogo.')
        if len(pool) >= quantidade:
            recompensa_cartas_base = random.sample(pool, quantidade)
        else:
            recompensa_cartas_base = [random.choice(pool) for _ in range(quantidade)]
    else:
        recompensa_carta = _buscar_carta_recompensa(cfg['recompensa'], catalogo)
        if not recompensa_carta:
            raise RuntimeError('Carta de premiação desta troca não foi encontrada no catálogo.')
        recompensa_cartas_base = [recompensa_carta]

    agora = datetime.now(timezone.utc)

    # 1. Remove as cartas trocadas do depósito do jogador
    cartas_trocadas = []
    for reg in registros:
        cartas_trocadas.append({
            'instanciaId': reg.id,
            'tipo': reg.carta_tipo,
            'cartaId': reg.carta_id,
        })
        db.session.delete(reg)

    # 2. Entrega a(s) carta(s) de premiação como nova(s) instância(s) única(s) (Especial = 1 uso; demais = 2 usos)
    novas_instancias = []
    for base in recompensa_cartas_base:
        usos_max = obter_usos_maximos_por_raridade(base.get('raridade'))
        nova_inst = JogadorCarta(
            jogador_id=jogador.id,
            carta_tipo=base['tipo'],
            carta_id=int(base['id']),
            usos_realizados=0,
            usos_maximos=usos_max,
            origem=troca_id,
            obtida_em=agora,
        )
        db.session.add(nova_inst)
        novas_instancias.append((nova_inst, base, usos_max))

    # 3. Registra a conclusão da troca
    db.session.add(
        JogadorTrocaConcluida(
            jogador_id=jogador.id,
            troca_id=troca_id,
            concluida_em=agora,
        )
    )
    db.session.commit()

    cartas_premio_entregues = []
    for nova_inst, base, usos_max in novas_instancias:
        item = dict(base)
        item['instanciaId'] = nova_inst.id
        item['uid'] = f"{nova_inst.carta_tipo}_{nova_inst.carta_id}_inst_{nova_inst.id}"
        item['usosRealizados'] = 0
        item['usosMaximos'] = usos_max
        item['usosRestantes'] = usos_max
        item['origem'] = troca_id
        cartas_premio_entregues.append(item)

    return {
        'cartaPremio': cartas_premio_entregues[0],
        'cartasPremio': cartas_premio_entregues,
        'cartasTrocadas': cartas_trocadas,
        'avaliacao': avaliacao,
    }
