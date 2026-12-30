"""
Serviço de Trocas de Cartas (DME — Desafio de Montagem de Elenco).
"""
from datetime import datetime, timezone
import random
from models import db, JogadorCarta, JogadorTrocaConcluida
from services.cartas_config import obter_catalogo_cartas
from services.pacote_service import (
    indexar_catalogo,
    obter_raridade_efetiva,
    obter_usos_maximos_por_raridade,
)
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
        'regra': {
            'escolas': ('mocidade', 'imperio serrano'),
            'escolaCheckId': 'todas_mocidade_ou_imperio',
            'escolaLabel': 'Todas as 6 cartas trabalharam na Mocidade ou no Império Serrano',
            'sinergiaMin': 24,
            'sinergiaCheckId': 'sinergia_min_24',
            'sinergiaLabel': 'Sinergia geral de pelo menos 24 pontos',
        },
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
        'regra': {
            'escolas': ('salgueiro', 'grande rio'),
            'escolaCheckId': 'todas_salgueiro_ou_grande_rio',
            'escolaLabel': 'Todas as 6 cartas trabalharam no Salgueiro ou na Grande Rio',
            'sinergiaMin': 24,
            'sinergiaCheckId': 'sinergia_min_24',
            'sinergiaLabel': 'Sinergia geral de pelo menos 24 pontos',
        },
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
        'regra': {
            'escolas': ('salgueiro', 'grande rio'),
            'escolaCheckId': 'todas_salgueiro_ou_grande_rio',
            'escolaLabel': 'Todas as 6 cartas trabalharam no Salgueiro ou na Grande Rio',
            'sinergiaMin': 24,
            'sinergiaCheckId': 'sinergia_min_24',
            'sinergiaLabel': 'Sinergia geral de pelo menos 24 pontos',
        },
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
        'regra': {
            'escolas': ('mangueira',),
            'escolaCheckId': 'todas_mangueira',
            'escolaLabel': 'Todas as 6 cartas trabalharam na Mangueira',
            'sinergiaMin': 20,
            'sinergiaCheckId': 'sinergia_min_20',
            'sinergiaLabel': 'Sinergia total de pelo menos 20 pontos',
        },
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

_TROCAS_POR_ID = {cfg['id']: cfg for cfg in TROCAS_DME_CONFIG}


def obter_cartas_exclusivas_dme():
    """Retorna {(tipo, id)} das cartas Especiais exclusivas de DME (fora de pacotes)."""
    return {
        (str(cfg['recompensa']['tipo']), int(cfg['recompensa']['id']))
        for cfg in TROCAS_DME_CONFIG
        if cfg.get('recompensa') and cfg['recompensa'].get('tipo') and cfg['recompensa'].get('id') is not None
    }


def _buscar_carta_recompensa(recompensa_cfg, catalogo):
    lista = catalogo.get(recompensa_cfg['tipo'], [])
    alvo_id = recompensa_cfg.get('id')
    nome_fb = normalize_str(recompensa_cfg.get('nomeFallback', ''))

    encontrada = next(
        (c for c in lista if alvo_id is not None and int(c.get('id', -1)) == int(alvo_id)),
        None,
    )
    if not encontrada and nome_fb:
        encontrada = next(
            (c for c in lista if nome_fb in normalize_str(c.get('nome', '')) and normalize_str(c.get('raridade', '')) == 'especial'),
            None,
        )
    return {**encontrada, 'raridade': obter_raridade_efetiva(encontrada)} if encontrada else None


def _tem_alguma_escola(carta, termos):
    escolas_norm = [normalize_str(e) for e in (carta.get('escolas') or [])]
    return any(normalize_str(termo) in esc for termo in termos for esc in escolas_norm)


def avaliar_troca_dme(troca_id, cartas_selecionadas):
    """Valida se as cartas selecionadas cumprem integralmente os requisitos da troca DME."""
    cfg = _TROCAS_POR_ID.get(troca_id)
    if not cfg:
        raise ValueError(f'Troca DME desconhecida: {troca_id}')

    slots_count = cfg['slotsCount']
    qtd = len(cartas_selecionadas)
    sinergia_total = (
        int(calcular_sinergias_deck({f'slot_{i}': c for i, c in enumerate(cartas_selecionadas)}).get('totalSynergyPoints', 0))
        if qtd > 0
        else 0
    )

    if cfg.get('modo') == 'raridade':
        qtd_bronze = sum(1 for c in cartas_selecionadas if normalize_str(obter_raridade_efetiva(c)) == 'bronze')
        qtd_prata = sum(1 for c in cartas_selecionadas if normalize_str(obter_raridade_efetiva(c)) == 'prata')
        checks = [
            {'id': 'cinco_bronze', 'label': f'5 cartas de raridade Bronze ({qtd_bronze}/5)', 'ok': qtd_bronze == 5},
            {'id': 'cinco_prata', 'label': f'5 cartas de raridade Prata ({qtd_prata}/5)', 'ok': qtd_prata == 5},
            {'id': 'total_10_cartas', 'label': f'Total de 10 cartas selecionadas ({qtd}/10)', 'ok': qtd == slots_count},
        ]
    else:
        regra = cfg['regra']
        tipos_presentes = {c.get('tipo') for c in cartas_selecionadas if c.get('tipo') in TIPOS_PROFISSIONAIS}
        checks = [
            {
                'id': 'seis_tipos_profissionais',
                'label': f'6 cartas de Profissionais — 1 de cada tipo ({len(tipos_presentes)}/6 tipos)',
                'ok': qtd == slots_count and tipos_presentes == TIPOS_PROFISSIONAIS,
            },
            {
                'id': regra['escolaCheckId'],
                'label': regra['escolaLabel'],
                'ok': qtd == slots_count and all(_tem_alguma_escola(c, regra['escolas']) for c in cartas_selecionadas),
            },
            {
                'id': regra['sinergiaCheckId'],
                'label': f"{regra['sinergiaLabel']} (atual: {sinergia_total} pts)",
                'ok': qtd == slots_count and sinergia_total >= regra['sinergiaMin'],
            },
        ]

    return {
        'valida': bool(checks) and all(ch['ok'] for ch in checks),
        'sinergiaTotal': sinergia_total,
        'checks': checks,
    }


def listar_trocas_dme(jogador, catalogo=None):
    """Lista os DMEs disponíveis com a carta de premiação e contagem de conclusões do jogador."""
    if catalogo is None:
        catalogo = obter_catalogo_cartas()

    contagem = {}
    for row in JogadorTrocaConcluida.query.filter_by(jogador_id=jogador.id).all():
        contagem[row.troca_id] = contagem.get(row.troca_id, 0) + 1

    return [
        {
            'id': cfg['id'],
            'titulo': cfg['titulo'],
            'subtitulo': cfg['subtitulo'],
            'descricao': cfg['descricao'],
            'modo': cfg.get('modo', 'profissionais'),
            'slotsCount': cfg['slotsCount'],
            'slotTipos': cfg.get('slotTipos', []),
            'requisitosTexto': cfg['requisitosTexto'],
            'recompensaCarta': _buscar_carta_recompensa(cfg['recompensa'], catalogo) if cfg.get('recompensa') else None,
            'recompensaPacote': cfg.get('recompensaPacote'),
            'concluida': contagem.get(cfg['id'], 0) > 0,
            'vezesConcluida': contagem.get(cfg['id'], 0),
        }
        for cfg in TROCAS_DME_CONFIG
    ]


def _sortear_recompensas_dme(cfg, catalogo):
    recompensa_pacote = cfg.get('recompensaPacote')
    if recompensa_pacote:
        rar_alvo = normalize_str(recompensa_pacote.get('raridade', 'ouro'))
        quantidade = int(recompensa_pacote.get('quantidade', 3))
        pool = [
            {**c, 'raridade': obter_raridade_efetiva(c)}
            for lista in catalogo.values()
            for c in lista
            if normalize_str(obter_raridade_efetiva(c)) == rar_alvo
        ]
        if not pool:
            raise RuntimeError(f'Nenhuma carta de raridade {rar_alvo} encontrada no catálogo.')
        return random.sample(pool, quantidade) if len(pool) >= quantidade else [random.choice(pool) for _ in range(quantidade)]

    recompensa_carta = _buscar_carta_recompensa(cfg['recompensa'], catalogo)
    if not recompensa_carta:
        raise RuntimeError('Carta de premiação desta troca não foi encontrada no catálogo.')
    return [recompensa_carta]


def executar_troca_dme(jogador, troca_id, instancia_ids):
    """Valida e executa uma troca DME, removendo as cartas entregues e entregando a premiação."""
    cfg = _TROCAS_POR_ID.get(troca_id)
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
        raise ValueError(f'É necessário selecionar exatamente {cfg["slotsCount"]} cartas diferentes do seu depósito.')

    registros = JogadorCarta.query.filter(
        JogadorCarta.jogador_id == jogador.id,
        JogadorCarta.id.in_(ids_unicos),
    ).all()
    if len(registros) != cfg['slotsCount']:
        raise ValueError('Uma ou mais cartas selecionadas não estão mais no seu depósito.')

    catalogo = obter_catalogo_cartas()
    indice = indexar_catalogo(catalogo)

    cartas_selecionadas = []
    for reg in registros:
        base = indice.get((reg.carta_tipo, int(reg.carta_id)))
        if not base:
            raise ValueError('Carta inválida no depósito.')
        cartas_selecionadas.append({
            **base,
            'instanciaId': reg.id,
            'uid': f"{reg.carta_tipo}_{reg.carta_id}_inst_{reg.id}",
        })

    avaliacao = avaliar_troca_dme(troca_id, cartas_selecionadas)
    if not avaliacao['valida']:
        pendencias = [ch['label'] for ch in avaliacao['checks'] if not ch['ok']]
        raise ValueError('Requisitos não atendidos: ' + '; '.join(pendencias))

    recompensas_base = _sortear_recompensas_dme(cfg, catalogo)
    agora = datetime.now(timezone.utc)

    cartas_trocadas = [
        {'instanciaId': reg.id, 'tipo': reg.carta_tipo, 'cartaId': reg.carta_id}
        for reg in registros
    ]
    for reg in registros:
        db.session.delete(reg)

    novas_instancias = []
    for base in recompensas_base:
        usos_max = obter_usos_maximos_por_raridade(base.get('raridade'))
        inst = JogadorCarta(
            jogador_id=jogador.id,
            carta_tipo=base['tipo'],
            carta_id=int(base['id']),
            usos_realizados=0,
            usos_maximos=usos_max,
            origem=troca_id,
            obtida_em=agora,
        )
        db.session.add(inst)
        novas_instancias.append((inst, base, usos_max))

    db.session.add(JogadorTrocaConcluida(jogador_id=jogador.id, troca_id=troca_id, concluida_em=agora))
    db.session.commit()

    cartas_premio = [
        {
            **base,
            'instanciaId': inst.id,
            'uid': f"{inst.carta_tipo}_{inst.carta_id}_inst_{inst.id}",
            'usosRealizados': 0,
            'usosMaximos': usos_max,
            'usosRestantes': usos_max,
            'origem': troca_id,
        }
        for inst, base, usos_max in novas_instancias
    ]

    return {
        'cartaPremio': cartas_premio[0],
        'cartasPremio': cartas_premio,
        'cartasTrocadas': cartas_trocadas,
        'avaliacao': avaliacao,
    }
