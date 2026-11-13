"""
Módulo responsável pelo cálculo das sinergias e bônus de Geral do deck.

Regras:
1. Para cada outra carta no deck que compartilha escola (+1 pt no Geral),
   respeitando as restrições de Samba (só bonifica Intérprete) e Enredo (só bonifica Carnavalesco).
2. Carnavalesco alinhado com estilo visual e estética da Escola (+1 pt cada)
   e congruências temáticas/visuais com o Enredo (+1 pt cada).
3. Intérprete alinhado com o estilo do Samba-Enredo (+1 pt).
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


def calcular_bonus_carta(card, deck):
    """
    Calcula os bônus de escola e de estilo para uma única carta dentro de um deck.
    Retorna None caso a carta não exista ou não possua atributo 'geral'.
    """
    if not card or card.get('geral') is None:
        return None

    base_geral = int(card['geral'])
    card_schools = get_card_schools(card)
    school_bonuses = []
    style_bonuses = []

    # 1. Bônus de Escola
    if card_schools:
        for _, other_card in deck.items():
            if not other_card or other_card.get('uid') == card.get('uid'):
                continue

            # Regra: Carta Samba só aumenta bônus do Intérprete
            if other_card.get('tipo') == 'samba' and card.get('tipo') != 'interprete':
                continue

            # Regra: Carta Enredo só aumenta bônus do Carnavalesco
            if other_card.get('tipo') == 'enredo' and card.get('tipo') != 'carnavalesco':
                continue

            other_schools = get_card_schools(other_card)
            common = None
            for ms in card_schools:
                for os_name in other_schools:
                    if normalize_str(ms) == normalize_str(os_name):
                        common = ms
                        break
                if common:
                    break

            if common:
                school_bonuses.append({
                    'points': 1,
                    'type': 'escola',
                    'school': common,
                    'partnerName': other_card.get('nome') or other_card.get('nomeCarta'),
                    'partnerTipo': other_card.get('tipoLabel'),
                })

    # 2. Bônus do Carnavalesco (Harmonia com Escola e Congruências com Enredo)
    if card.get('tipo') == 'carnavalesco':
        c_estilo = card.get('estilo')
        c_estilo2 = card.get('estilo2')
        c_estilo3 = card.get('estilo3')
        escola_card = deck.get('escola')
        enredo_card = deck.get('enredo')

        # Harmonia com a Escola (Estilo Visual e Porte/Estética)
        if escola_card:
            if c_estilo and escola_card.get('estilo') and match_style(escola_card.get('estilo'), c_estilo):
                style_bonuses.append({
                    'points': 1,
                    'type': 'estilo_escola',
                    'description': (
                        f'Harmonia de Estilo com a Escola ({escola_card.get("nome")}): '
                        f'"{c_estilo}" compatível com "{escola_card.get("estilo")}"'
                    ),
                })

            if c_estilo2 and escola_card.get('estilo2') and match_style(escola_card.get('estilo2'), c_estilo2):
                style_bonuses.append({
                    'points': 1,
                    'type': 'estilo_escola',
                    'description': (
                        f'Harmonia Estética com a Escola ({escola_card.get("nome")}): '
                        f'"{c_estilo2}" compatível com "{escola_card.get("estilo2")}"'
                    ),
                })

        # Congruências com a carta Enredo: +1 ponto para cada congruência
        if enredo_card:
            if c_estilo and enredo_card.get('estilo') and match_style(enredo_card.get('estilo'), c_estilo):
                style_bonuses.append({
                    'points': 1,
                    'type': 'congruencia_enredo',
                    'description': f'Congruência de Estilo com Enredo ("{enredo_card.get("nome")}"): "{c_estilo}"',
                })

            if c_estilo3 and enredo_card.get('estilo2') and match_style(enredo_card.get('estilo2'), c_estilo3):
                style_bonuses.append({
                    'points': 1,
                    'type': 'congruencia_enredo',
                    'description': f'Congruência Temática com Enredo ("{enredo_card.get("nome")}"): "{c_estilo3}"',
                })

    # 3. Bônus do Intérprete (Harmonia com o Samba-Enredo)
    if card.get('tipo') == 'interprete' and card.get('estilo'):
        samba_card = deck.get('samba')
        if samba_card and samba_card.get('estilo'):
            if match_style(samba_card.get('estilo'), card.get('estilo')):
                style_bonuses.append({
                    'points': 1,
                    'type': 'estilo_samba',
                    'description': f'Harmonia de Estilo com Samba-Enredo: "{card.get("estilo")}"',
                })

    style_points = sum(sb['points'] for sb in style_bonuses)
    bonus_total = len(school_bonuses) + style_points

    return {
        'baseGeral': base_geral,
        'bonusTotal': bonus_total,
        'finalGeral': base_geral + bonus_total,
        'schoolBonuses': school_bonuses,
        'styleBonuses': style_bonuses,
        'styleBonus': style_bonuses[0] if len(style_bonuses) == 1 else (style_bonuses if style_bonuses else None),
    }


def calcular_sinergias_deck(deck):
    """
    Calcula os bônus de sinergia para todas as cartas equipadas no deck.
    Retorna um dicionário com os resultados por carta e o total de pontos de sinergia.
    """
    results = {}
    total_synergy = 0

    if not isinstance(deck, dict):
        return {'cards': {}, 'totalSynergyPoints': 0}

    for slot_tipo, card in deck.items():
        card_result = calcular_bonus_carta(card, deck)
        if not card_result:
            continue

        total_synergy += card_result['bonusTotal']
        uid_key = card.get('uid', slot_tipo)
        results[uid_key] = card_result

    return {
        'cards': results,
        'totalSynergyPoints': total_synergy,
    }
