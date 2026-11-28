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


def obter_mapa_pontos_escolas(deck):
    """
    Calcula a pontuação de cada escola em sinergia no deck em ordem decrescente:
    Se houver N escolas fazendo sinergia, a 1ª a gerar sinergia concede +N pontos,
    a 2ª concede +(N-1), ..., e a última concede +1.
    """
    if not isinstance(deck, dict):
        return {}

    ordered_schools = []
    seen = set()

    for card_a in deck.values():
        if not card_a or card_a.get('geral') is None:
            continue
        for _, common in _listar_pares_escola(card_a, deck):
            norm_school = normalize_str(common)
            if norm_school and norm_school not in seen:
                seen.add(norm_school)
                ordered_schools.append(norm_school)

    total_schools = len(ordered_schools)
    return {
        norm_school: total_schools - idx
        for idx, norm_school in enumerate(ordered_schools)
    }


def is_carta_especial(card):
    """
    Retorna True se a carta possui raridade 'especial'.
    """
    return bool(card and normalize_str(card.get('raridade')) == 'especial')


def _avaliar_estilo(card_val, target_val, ok_type, err_type, ok_desc, err_desc, multiplier=1):
    """
    Avalia compatibilidade entre dois valores de estilo e retorna o dicionário de bônus (+1 ou +2) ou conflito (-1).
    """
    if not card_val or not target_val:
        return None

    is_match = match_style(target_val, card_val)
    desc = ok_desc if is_match else err_desc
    if is_match and multiplier > 1:
        desc = f'{ok_desc} ({multiplier}x carta especial)'
    return {
        'points': 1 * multiplier if is_match else -1,
        'type': ok_type if is_match else err_type,
        'value': card_val,
        'description': desc,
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
            e_mult = 2 if is_carta_especial(escola) else 1
            regras.extend([
                (c1, escola.get('estilo'), 'estilo_escola', 'conflito_estilo_escola',
                 f'Harmonia de Estilo com a Escola ({e_nome}): "{c1}" compatível com "{escola.get("estilo")}"',
                 f'Conflito de Estilo com a Escola ({e_nome}): "{c1}" diferente de "{escola.get("estilo")}"',
                 e_mult),
                (c2, escola.get('estilo2'), 'estilo_escola', 'conflito_estilo_escola',
                 f'Harmonia Estética com a Escola ({e_nome}): "{c2}" compatível com "{escola.get("estilo2")}"',
                 f'Conflito Estético com a Escola ({e_nome}): "{c2}" diferente de "{escola.get("estilo2")}"',
                 e_mult),
            ])
        if enredo:
            en_nome = enredo.get('nome')
            en_mult = 2 if is_carta_especial(enredo) else 1
            regras.extend([
                (c1, enredo.get('estilo'), 'congruencia_enredo', 'conflito_estilo_enredo',
                 f'Congruência de Estilo com Enredo ("{en_nome}"): "{c1}"',
                 f'Conflito de Estilo com Enredo ("{en_nome}"): "{c1}" diferente de "{enredo.get("estilo")}"',
                 en_mult),
                (c3, enredo.get('estilo2'), 'congruencia_enredo', 'conflito_estilo_enredo',
                 f'Congruência Temática com Enredo ("{en_nome}"): "{c3}"',
                 f'Conflito Temático com Enredo ("{en_nome}"): "{c3}" diferente de "{enredo.get("estilo2")}"',
                 en_mult),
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
            s_mult = 2 if is_carta_especial(samba) else 1
            item = _avaliar_estilo(
                c_est, s_est,
                'estilo_samba', 'conflito_estilo_samba',
                f'Harmonia de Estilo com Samba-Enredo: "{c_est}"',
                f'Conflito de Estilo com Samba-Enredo: "{c_est}" diferente de "{s_est}"',
                multiplier=s_mult,
            )
            if item:
                bonuses.append(item)

    return bonuses


def calcular_bonus_carta(card, deck, school_points_map=None):
    """
    Calcula os bônus de escola e de estilo para uma única carta dentro de um deck.
    Retorna None caso a carta não exista ou não possua atributo 'geral'.
    """
    if not card or card.get('geral') is None:
        return None

    base_geral = int(card['geral'])
    if school_points_map is None:
        school_points_map = obter_mapa_pontos_escolas(deck)

    school_bonuses = []
    for other_card, common in _listar_pares_escola(card, deck):
        norm_school = normalize_str(common)
        base_pts = school_points_map.get(norm_school, 1)
        partner_is_especial = is_carta_especial(other_card)
        pts = base_pts * 2 if partner_is_especial else base_pts
        school_bonuses.append({
            'points': pts,
            'type': 'escola',
            'school': common,
            'isPriorityBoost': pts > 1,
            'isEspecialBoost': partner_is_especial,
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
    school_points_map = obter_mapa_pontos_escolas(deck)

    for slot_tipo, card in deck.items():
        card_result = calcular_bonus_carta(card, deck, school_points_map=school_points_map)
        if not card_result:
            continue

        total_synergy += card_result['bonusTotal']
        results[card.get('uid', slot_tipo)] = card_result

    return {
        'cards': results,
        'totalSynergyPoints': total_synergy,
    }
