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


def obter_escola_minoritaria_sinergia(deck):
    """
    Se mais de uma escola estiver provocando sinergia no deck, retorna o nome normalizado
    da escola com o menor número de integrantes provocando sinergia (para receber +2 em vez de +1).
    """
    if not isinstance(deck, dict):
        return None

    school_members = {}

    for _, card_a in deck.items():
        if not card_a or card_a.get('geral') is None:
            continue
        schools_a = get_card_schools(card_a)
        if not schools_a:
            continue

        for _, card_b in deck.items():
            if not card_b or card_b.get('uid') == card_a.get('uid'):
                continue
            if card_b.get('tipo') == 'samba' and card_a.get('tipo') != 'interprete':
                continue
            if card_b.get('tipo') == 'enredo' and card_a.get('tipo') != 'carnavalesco':
                continue

            schools_b = get_card_schools(card_b)
            common = None
            for ms in schools_a:
                for os_name in schools_b:
                    if normalize_str(ms) == normalize_str(os_name):
                        common = ms
                        break
                if common:
                    break

            if common:
                norm_school = normalize_str(common)
                if norm_school not in school_members:
                    school_members[norm_school] = set()
                school_members[norm_school].add(card_a.get('uid') or card_a.get('nome'))
                school_members[norm_school].add(card_b.get('uid') or card_b.get('nome'))

    if len(school_members) <= 1:
        return None

    counts = [(s, len(members)) for s, members in school_members.items()]
    min_count = min(c for _, c in counts)
    min_schools = [s for s, c in counts if c == min_count]

    # Retorna a escola com menos integrantes; em caso de empate, a primeira a ter gerado sinergia
    return min_schools[0]


def calcular_bonus_carta(card, deck, minority_school=None):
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

    if minority_school is None:
        minority_school = obter_escola_minoritaria_sinergia(deck)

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
                is_minority_boost = (
                    minority_school is not None and normalize_str(common) == minority_school
                )
                pts = 2 if is_minority_boost else 1
                school_bonuses.append({
                    'points': pts,
                    'type': 'escola',
                    'school': common,
                    'isMinorityBoost': is_minority_boost,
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

        # Harmonia / Conflito com a Escola (Estilo Visual e Porte/Estética)
        if escola_card:
            if c_estilo and escola_card.get('estilo'):
                if match_style(escola_card.get('estilo'), c_estilo):
                    style_bonuses.append({
                        'points': 1,
                        'type': 'estilo_escola',
                        'value': c_estilo,
                        'description': (
                            f'Harmonia de Estilo com a Escola ({escola_card.get("nome")}): '
                            f'"{c_estilo}" compatível com "{escola_card.get("estilo")}"'
                        ),
                    })
                else:
                    style_bonuses.append({
                        'points': -1,
                        'type': 'conflito_estilo_escola',
                        'value': c_estilo,
                        'description': (
                            f'Conflito de Estilo com a Escola ({escola_card.get("nome")}): '
                            f'"{c_estilo}" diferente de "{escola_card.get("estilo")}"'
                        ),
                    })

            if c_estilo2 and escola_card.get('estilo2'):
                if match_style(escola_card.get('estilo2'), c_estilo2):
                    style_bonuses.append({
                        'points': 1,
                        'type': 'estilo_escola',
                        'value': c_estilo2,
                        'description': (
                            f'Harmonia Estética com a Escola ({escola_card.get("nome")}): '
                            f'"{c_estilo2}" compatível com "{escola_card.get("estilo2")}"'
                        ),
                    })
                else:
                    style_bonuses.append({
                        'points': -1,
                        'type': 'conflito_estilo_escola',
                        'value': c_estilo2,
                        'description': (
                            f'Conflito Estético com a Escola ({escola_card.get("nome")}): '
                            f'"{c_estilo2}" diferente de "{escola_card.get("estilo2")}"'
                        ),
                    })

        # Congruências / Conflitos com a carta Enredo: +1 ponto por congruência, -1 se diferente
        if enredo_card:
            if c_estilo and enredo_card.get('estilo'):
                if match_style(enredo_card.get('estilo'), c_estilo):
                    style_bonuses.append({
                        'points': 1,
                        'type': 'congruencia_enredo',
                        'value': c_estilo,
                        'description': f'Congruência de Estilo com Enredo ("{enredo_card.get("nome")}"): "{c_estilo}"',
                    })
                else:
                    style_bonuses.append({
                        'points': -1,
                        'type': 'conflito_estilo_enredo',
                        'value': c_estilo,
                        'description': (
                            f'Conflito de Estilo com Enredo ("{enredo_card.get("nome")}"): '
                            f'"{c_estilo}" diferente de "{enredo_card.get("estilo")}"'
                        ),
                    })

            if c_estilo3 and enredo_card.get('estilo2'):
                if match_style(enredo_card.get('estilo2'), c_estilo3):
                    style_bonuses.append({
                        'points': 1,
                        'type': 'congruencia_enredo',
                        'value': c_estilo3,
                        'description': f'Congruência Temática com Enredo ("{enredo_card.get("nome")}"): "{c_estilo3}"',
                    })
                else:
                    style_bonuses.append({
                        'points': -1,
                        'type': 'conflito_estilo_enredo',
                        'value': c_estilo3,
                        'description': (
                            f'Conflito Temático com Enredo ("{enredo_card.get("nome")}"): '
                            f'"{c_estilo3}" diferente de "{enredo_card.get("estilo2")}"'
                        ),
                    })

    # 3. Bônus / Conflito do Intérprete (Harmonia ou divergência com o Samba-Enredo)
    if card.get('tipo') == 'interprete' and card.get('estilo'):
        samba_card = deck.get('samba')
        if samba_card and samba_card.get('estilo'):
            if match_style(samba_card.get('estilo'), card.get('estilo')):
                style_bonuses.append({
                    'points': 1,
                    'type': 'estilo_samba',
                    'value': card.get('estilo'),
                    'description': f'Harmonia de Estilo com Samba-Enredo: "{card.get("estilo")}"',
                })
            else:
                style_bonuses.append({
                    'points': -1,
                    'type': 'conflito_estilo_samba',
                    'value': card.get('estilo'),
                    'description': (
                        f'Conflito de Estilo com Samba-Enredo: '
                        f'"{card.get("estilo")}" diferente de "{samba_card.get("estilo")}"'
                    ),
                })

    school_points = sum(sb['points'] for sb in school_bonuses)
    style_points = sum(sb['points'] for sb in style_bonuses)
    bonus_total = school_points + style_points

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

    minority_school = obter_escola_minoritaria_sinergia(deck)

    for slot_tipo, card in deck.items():
        card_result = calcular_bonus_carta(card, deck, minority_school=minority_school)
        if not card_result:
            continue

        total_synergy += card_result['bonusTotal']
        uid_key = card.get('uid', slot_tipo)
        results[uid_key] = card_result

    return {
        'cards': results,
        'totalSynergyPoints': total_synergy,
    }
