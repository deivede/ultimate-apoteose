from models import (
    CartaEscola,
    CartaCarnavalesco,
    CartaEnredo,
    CartaSamba,
    CartaInterprete,
    CartaCoreografo,
    CartaMestreBateria,
    CartaDiretorCarnaval,
    CartaCasalMSPB,
)

TIPOS_CARTAS_CONFIG = [
    {
        'tipo': 'escola',
        'tipoLabel': 'Escola',
        'model': CartaEscola,
        'icone': '🏛️',
        'ordem': 1,
        'isProfissional': False,
        'descricao': 'A agremiação que desfilará na Marquês de Sapucaí',
    },
    {
        'tipo': 'carnavalesco',
        'tipoLabel': 'Carnavalesco',
        'model': CartaCarnavalesco,
        'icone': '🎨',
        'ordem': 2,
        'isProfissional': True,
        'descricao': 'Responsável pela concepção artística, alegorias e fantasias',
    },
    {
        'tipo': 'enredo',
        'tipoLabel': 'Enredo',
        'model': CartaEnredo,
        'icone': '📜',
        'ordem': 3,
        'isProfissional': False,
        'descricao': 'Tema e narrativa desenvolvidos no desfile',
    },
    {
        'tipo': 'samba',
        'tipoLabel': 'Samba-Enredo',
        'model': CartaSamba,
        'icone': '🎵',
        'ordem': 4,
        'isProfissional': False,
        'descricao': 'A trilha sonora cantada pela agremiação',
    },
    {
        'tipo': 'interprete',
        'tipoLabel': 'Intérprete',
        'model': CartaInterprete,
        'icone': '🎤',
        'ordem': 5,
        'isProfissional': True,
        'descricao': 'A voz oficial que conduz a comunidade na avenida',
    },
    {
        'tipo': 'coreografo',
        'tipoLabel': 'Coreógrafo',
        'model': CartaCoreografo,
        'icone': '🎭',
        'ordem': 6,
        'isProfissional': True,
        'descricao': 'Responsável pela comissão de frente',
    },
    {
        'tipo': 'mestre_bateria',
        'tipoLabel': 'Mestre de Bateria',
        'model': CartaMestreBateria,
        'icone': '🥁',
        'ordem': 7,
        'isProfissional': True,
        'descricao': 'Comanda o ritmo e as bossas da bateria',
    },
    {
        'tipo': 'diretor_carnaval',
        'tipoLabel': 'Diretor de Carnaval',
        'model': CartaDiretorCarnaval,
        'icone': '📋',
        'ordem': 8,
        'isProfissional': True,
        'descricao': 'Coordena a logística, harmonia e cronograma do desfile',
    },
    {
        'tipo': 'casal_mspb',
        'tipoLabel': 'Mestre-Sala e Porta-Bandeira',
        'model': CartaCasalMSPB,
        'icone': '💃🕺',
        'ordem': 9,
        'isProfissional': True,
        'descricao': 'Defensores do pavilhão oficial da escola',
    },
]


def serializar_carta(record, item_cfg):
    """
    Converte um registro SQLAlchemy de carta em dicionário padronizado para o jogo.
    """
    d = record.to_dict()
    tipo = item_cfg['tipo']
    nome = d.get('nome') or d.get('nomeCarta')
    return {
        'id': d.get('id'),
        'uid': f"{tipo}_{d.get('id')}",
        'tipo': tipo,
        'tipoLabel': item_cfg['tipoLabel'],
        'icone': item_cfg['icone'],
        'isProfissional': item_cfg['isProfissional'],
        'nome': nome,
        'geral': d.get('Geral'),
        'estilo': d.get('estilo'),
        'estilo2': d.get('estilo2'),
        'estilo3': d.get('estilo3'),
        'escola': d.get('escola'),
        'escolas': d.get('escolas', []),
        'raridade': d.get('raridade'),
    }


def obter_slots_metadata():
    """
    Retorna a lista de metadados dos 9 espaços (slots) do deck.
    """
    return [
        {
            'tipo': cfg['tipo'],
            'tipoLabel': cfg['tipoLabel'],
            'icone': cfg['icone'],
            'ordem': cfg['ordem'],
            'isProfissional': cfg['isProfissional'],
            'descricao': cfg['descricao'],
        }
        for cfg in TIPOS_CARTAS_CONFIG
    ]


def obter_catalogo_cartas():
    """
    Retorna todas as cartas de todos os 9 tipos cadastradas no banco de dados.
    """
    catalogo = {}
    for item_cfg in TIPOS_CARTAS_CONFIG:
        model = item_cfg['model']
        tipo = item_cfg['tipo']
        all_records = model.query.all()
        catalogo[tipo] = [serializar_carta(rec, item_cfg) for rec in all_records]
    return catalogo
