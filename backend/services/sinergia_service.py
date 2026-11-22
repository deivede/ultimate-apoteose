"""
Módulo responsável pelo cálculo das sinergias e bônus de Geral do deck.

Regras:
1. Para cada outra carta no deck que compartilha escola (+1 pt no Geral, ou +2 pt para
   a escola com menos integrantes em sinergia quando houver múltiplas escolas),
   respeitando as restrições de Samba (só bonifica Intérprete) e Enredo (só bonifica Carnavalesco).
2. Carnavalesco alinhado com estilo visual/estética da Escola e estilo/enfoque do Enredo
   (+1 pt se compatível, -1 pt se conflitante).
3. Intérprete alinhado com o estilo do Samba-Enredo (+1 pt se compatível, -1 pt se conflitante).
"""
import unicodedata


def normalize_str(s):
    """
    Normaliza string removendo acentos, espaços extras e convertendo para minúsculas.
    """
    if not s:
        return ''
    texto = str(s).strip().lower()
    texto_nfd = unicodedata.normalize('NFD', texto)
    return ''.join(ch for ch in texto_nfd if unicodedata.category(ch) != 'Mn')


def match_style(target, req):
    """
    Verifica se o estilo requerido é compatível com o estilo alvo (suportando estilos híbridos).
    """
    if not target or not req:
        return False
    t = normalize_str(target)
    r = normalize_str(req)
    return t == r or r in t


def get_card_schools(card):
    """
    Retorna a lista de escolas associadas a uma carta do deck.
    """
    if not card:
        return []
    if card.get('tipo') == 'escola':
        nome_escola = card.get('nome') or card.get('nomeCarta', '')
        return [nome_escola] if nome_escola else []
    if card.get('tipo') in ('enredo', 'samba') and card.get('escola'):
        return [card.get('escola')]
    return card.get('escolas', []) or []


def _encontrar_escola_comum(schools_a, schools_b):
    """
    Retorna o primeiro nome de escola presente em ambas as listas (comparação normalizada).
    """
    norm_b = {normalize_str(s) for s in schools_b if s}
    for school in schools_a:
        if school and normalize_str(school) in norm_b:
            return school
    return None


def _listar_pares_escola(card, deck):
    """
    Retorna pares (other_card, escola_em_comum) elegíveis para sinergia de escola com `card`.
    """
    card_schools = get_card_schools(card)
    if not card_schools:
        return []

    pares = []
    for other_card in deck.values():
        if not other_card or other_card.get('uid') == card.get('uid'):
            continue
        # Samba só bonifica Intérprete; Enredo só bonifica Carnavalesco
        if other_card.get('tipo') == 'samba' and card.get('tipo') != 'interprete':
            continue
        if other_card.get('tipo') == 'enredo' and card.get('tipo') != 'carnavalesco':
            continue

        common = _encontrar_escola_comum(card_schools, get_card_schools(other_card))
        if common:
            pares.append((other_card, common))

    return pares


def obter_escola_minoritaria_sinergia(deck):
    """
    Se mais de uma escola estiver provocando sinergia no deck, retorna o nome normalizado
    da escola com o menor número de integrantes provocando sinergia (para receber +2 em vez de +1).
    """
    if not isinstance(deck, dict):
        return None

    school_members = {}

    for card_a in deck.values():
        if not card_a or card_a.get('geral') is None:
            continue
        for card_b, common in _listar_pares_escola(card_a, deck):
            norm_school = normalize_str(common)
            members = school_members.setdefault(norm_school, set())
            members.add(card_a.get('uid') or card_a.get('nome'))
            members.add(card_b.get('uid') or card_b.get('nome'))

    if len(school_members) <= 1:
        return None

    # Retorna a escola com menos integrantes; em caso de empate, a primeira encontrada
    return min(school_members, key=lambda s: len(school_members[s]))


def _avaliar_estilo(card_val, target_val, ok_type, err_type, ok_desc, err_desc):
    """
    Avalia compatibilidade entre dois valores de estilo e retorna o dicionário de bônus (+1) ou conflito (-1).
    """
    if not card_val or not target_val:
        return None

    is_match = match_style(target_val, card_val)
    return {
        'points': 1 if is_match else -1,
        'type': ok_type if is_match else err_type,
        'value': card_val,
        'description': ok_desc if is_match else err_desc,
    }


def _calcular_bonus_estilo(card, deck):
    """
    Calcula os bônus/conflitos de estilo para Carnavalesco (vs Escola/Enredo) e Intérprete (vs Samba).
    """
    bonuses = []
    tipo = card.get('tipo')

    if tipo == 'carnavalesco':
        escola = deck.get('escola')
        enredo = deck.get('enredo')
        c1, c2, c3 = card.get('estilo'), card.get('estilo2'), card.get('estilo3')

        regras = []
        if escola:
            e_nome = escola.get('nome')
            regras.extend([
                (c1, escola.get('estilo'), 'estilo_escola', 'conflito_estilo_escola',
                 f'Harmonia de Estilo com a Escola ({e_nome}): "{c1}" compatível com "{escola.get("estilo")}"',
                 f'Conflito de Estilo com a Escola ({e_nome}): "{c1}" diferente de "{escola.get("estilo")}"'),
                (c2, escola.get('estilo2'), 'estilo_escola', 'conflito_estilo_escola',
                 f'Harmonia Estética com a Escola ({e_nome}): "{c2}" compatível com "{escola.get("estilo2")}"',
                 f'Conflito Estético com a Escola ({e_nome}): "{c2}" diferente de "{escola.get("estilo2")}"'),
            ])
        if enredo:
            en_nome = enredo.get('nome')
            regras.extend([
                (c1, enredo.get('estilo'), 'congruencia_enredo', 'conflito_estilo_enredo',
                 f'Congruência de Estilo com Enredo ("{en_nome}"): "{c1}"',
                 f'Conflito de Estilo com Enredo ("{en_nome}"): "{c1}" diferente de "{enredo.get("estilo")}"'),
                (c3, enredo.get('estilo2'), 'congruencia_enredo', 'conflito_estilo_enredo',
                 f'Congruência Temática com Enredo ("{en_nome}"): "{c3}"',
                 f'Conflito Temático com Enredo ("{en_nome}"): "{c3}" diferente de "{enredo.get("estilo2")}"'),
            ])

        for regra in regras:
            item = _avaliar_estilo(*regra)
            if item:
                bonuses.append(item)

    elif tipo == 'interprete' and card.get('estilo'):
        samba = deck.get('samba')
        if samba and samba.get('estilo'):
            c_est = card.get('estilo')
            s_est = samba.get('estilo')
            item = _avaliar_estilo(
                c_est, s_est,
                'estilo_samba', 'conflito_estilo_samba',
                f'Harmonia de Estilo com Samba-Enredo: "{c_est}"',
                f'Conflito de Estilo com Samba-Enredo: "{c_est}" diferente de "{s_est}"',
            )
            if item:
                bonuses.append(item)

    return bonuses


def calcular_bonus_carta(card, deck, minority_school=None):
    """
    Calcula os bônus de escola e de estilo para uma única carta dentro de um deck.
    Retorna None caso a carta não exista ou não possua atributo 'geral'.
    """
    if not card or card.get('geral') is None:
        return None

    base_geral = int(card['geral'])
    if minority_school is None:
        minority_school = obter_escola_minoritaria_sinergia(deck)

    school_bonuses = []
    for other_card, common in _listar_pares_escola(card, deck):
        is_minority_boost = (
            minority_school is not None and normalize_str(common) == minority_school
        )
        school_bonuses.append({
            'points': 2 if is_minority_boost else 1,
            'type': 'escola',
            'school': common,
            'isMinorityBoost': is_minority_boost,
            'partnerName': other_card.get('nome') or other_card.get('nomeCarta'),
            'partnerTipo': other_card.get('tipoLabel'),
        })

    style_bonuses = _calcular_bonus_estilo(card, deck)
    bonus_total = (
        sum(sb['points'] for sb in school_bonuses)
        + sum(sb['points'] for sb in style_bonuses)
    )

    return {
        'baseGeral': base_geral,
        'bonusTotal': bonus_total,
        'finalGeral': base_geral + bonus_total,
        'schoolBonuses': school_bonuses,
        'styleBonuses': style_bonuses,
        'styleBonus': style_bonuses[0] if len(style_bonuses) == 1 else (style_bonuses or None),
    }


def calcular_sinergias_deck(deck):
    """
    Calcula os bônus de sinergia para todas as cartas equipadas no deck.
    Retorna um dicionário com os resultados por carta e o total de pontos de sinergia.
    """
    if not isinstance(deck, dict):
        return {'cards': {}, 'totalSynergyPoints': 0}

    results = {}
    total_synergy = 0
    minority_school = obter_escola_minoritaria_sinergia(deck)

    for slot_tipo, card in deck.items():
        card_result = calcular_bonus_carta(card, deck, minority_school=minority_school)
        if not card_result:
            continue

        total_synergy += card_result['bonusTotal']
        results[card.get('uid', slot_tipo)] = card_result

    return {
        'cards': results,
        'totalSynergyPoints': total_synergy,
    }
