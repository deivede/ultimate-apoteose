"""
Módulo responsável pelo cálculo das sinergias e bônus de Geral do deck.

Regras:
1. Para cada outra carta no deck que compartilha escola (+1 pt no Geral, ou +2 pt se a carta
   parceira for de raridade 'especial'), respeitando as restrições de Samba (só bonifica
   Intérprete) e Enredo (só bonifica Carnavalesco).
2. Carnavalesco alinhado com estilo visual/estética da Escola e estilo/enfoque do Enredo
   (+1 pt se compatível, +2 se alvo especial, -1 pt se conflitante).
3. Intérprete alinhado com o estilo do Samba-Enredo (+1 pt se compatível, +2 se samba especial,
   -1 pt se conflitante).
4. Teto máximo de Geral final por carta: 100.
"""
from functools import lru_cache
import unicodedata

MAX_GERAL = 100


@lru_cache(maxsize=512)
def _normalize_cached(texto):
    texto_nfd = unicodedata.normalize('NFD', texto.strip().lower())
    return ''.join(ch for ch in texto_nfd if unicodedata.category(ch) != 'Mn')


def normalize_str(s):
    """
    Normaliza string removendo acentos, espaços extras e convertendo para minúsculas.
    """
    if not s:
        return ''
    return _normalize_cached(str(s))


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
    tipo = card.get('tipo')
    if tipo == 'escola':
        nome_escola = card.get('nome') or card.get('nomeCarta', '')
        return [nome_escola] if nome_escola else []
    if tipo in ('enredo', 'samba') and card.get('escola'):
        return [card.get('escola')]
    return card.get('escolas') or []


def is_carta_especial(card):
    """
    Retorna True se a carta possui raridade 'especial'.
    """
    return bool(card and normalize_str(card.get('raridade')) == 'especial')


def _encontrar_escola_comum(schools_a, norm_schools_b):
    """
    Retorna o primeiro nome de escola de `schools_a` presente no conjunto normalizado `norm_schools_b`.
    """
    for school in schools_a:
        if school and normalize_str(school) in norm_schools_b:
            return school
    return None


def _listar_pares_escola(card, deck, schools_cache=None):
    """
    Retorna pares (other_card, escola_em_comum) elegíveis para sinergia de escola com `card`.
    """
    card_schools = get_card_schools(card)
    if not card_schools:
        return []

    card_uid = card.get('uid')
    card_tipo = card.get('tipo')
    pares = []

    for other_card in deck.values():
        if not other_card or other_card.get('uid') == card_uid:
            continue
        other_tipo = other_card.get('tipo')
        # Samba só bonifica Intérprete; Enredo só bonifica Carnavalesco
        if other_tipo == 'samba' and card_tipo != 'interprete':
            continue
        if other_tipo == 'enredo' and card_tipo != 'carnavalesco':
            continue

        other_uid = other_card.get('uid')
        if schools_cache is not None and other_uid in schools_cache:
            norm_b = schools_cache[other_uid]
        else:
            norm_b = {normalize_str(s) for s in get_card_schools(other_card) if s}

        common = _encontrar_escola_comum(card_schools, norm_b)
        if common:
            pares.append((other_card, common))

    return pares


def _avaliar_estilo(card_val, target_val, ok_type, err_type, ok_desc, err_desc, extra_especial=0):
    """
    Avalia compatibilidade entre dois valores de estilo e retorna bônus (+1/+2) ou conflito (-1).
    """
    if not card_val or not target_val:
        return None

    is_match = match_style(target_val, card_val)
    desc = ok_desc if is_match else err_desc
    if is_match and extra_especial > 0:
        desc = f'{ok_desc} (+{extra_especial} bônus por carta especial)'
    return {
        'points': 1 + extra_especial if is_match else -1,
        'type': ok_type if is_match else err_type,
        'value': card_val,
        'description': desc,
    }


def _calcular_bonus_estilo(card, deck):
    """
    Calcula os bônus/conflitos de estilo para Carnavalesco (vs Escola/Enredo) e Intérprete (vs Samba).
    """
    tipo = card.get('tipo')
    regras = []

    if tipo == 'carnavalesco':
        escola = deck.get('escola')
        enredo = deck.get('enredo')
        c1, c2, c3 = card.get('estilo'), card.get('estilo2'), card.get('estilo3')

        if escola:
            e_nome = escola.get('nome')
            e_extra = 1 if is_carta_especial(escola) else 0
            regras.extend([
                (c1, escola.get('estilo'), 'estilo_escola', 'conflito_estilo_escola',
                 f'Harmonia de Estilo com a Escola ({e_nome}): "{c1}" compatível com "{escola.get("estilo")}"',
                 f'Conflito de Estilo com a Escola ({e_nome}): "{c1}" diferente de "{escola.get("estilo")}"',
                 e_extra),
                (c2, escola.get('estilo2'), 'estilo_escola', 'conflito_estilo_escola',
                 f'Harmonia Estética com a Escola ({e_nome}): "{c2}" compatível com "{escola.get("estilo2")}"',
                 f'Conflito Estético com a Escola ({e_nome}): "{c2}" diferente de "{escola.get("estilo2")}"',
                 e_extra),
            ])

        if enredo:
            en_nome = enredo.get('nome')
            en_extra = 1 if is_carta_especial(enredo) else 0
            regras.extend([
                (c1, enredo.get('estilo'), 'congruencia_enredo', 'conflito_estilo_enredo',
                 f'Congruência de Estilo com Enredo ("{en_nome}"): "{c1}"',
                 f'Conflito de Estilo com Enredo ("{en_nome}"): "{c1}" diferente de "{enredo.get("estilo")}"',
                 en_extra),
                (c3, enredo.get('estilo2'), 'congruencia_enredo', 'conflito_estilo_enredo',
                 f'Congruência Temática com Enredo ("{en_nome}"): "{c3}"',
                 f'Conflito Temático com Enredo ("{en_nome}"): "{c3}" diferente de "{enredo.get("estilo2")}"',
                 en_extra),
            ])

    elif tipo == 'interprete' and card.get('estilo'):
        samba = deck.get('samba')
        if samba and samba.get('estilo'):
            c_est = card.get('estilo')
            s_est = samba.get('estilo')
            regras.append((
                c_est, s_est,
                'estilo_samba', 'conflito_estilo_samba',
                f'Harmonia de Estilo com Samba-Enredo: "{c_est}"',
                f'Conflito de Estilo com Samba-Enredo: "{c_est}" diferente de "{s_est}"',
                1 if is_carta_especial(samba) else 0,
            ))

    return [item for regra in regras if (item := _avaliar_estilo(*regra)) is not None]


def calcular_bonus_carta(card, deck, schools_cache=None):
    """
    Calcula os bônus de escola e de estilo para uma única carta dentro de um deck.
    Retorna None caso a carta não exista ou não possua atributo 'geral'.
    """
    if not card or card.get('geral') is None:
        return None

    base_geral = int(card['geral'])

    school_bonuses = []
    for other_card, common in _listar_pares_escola(card, deck, schools_cache=schools_cache):
        partner_is_especial = is_carta_especial(other_card)
        school_bonuses.append({
            'points': 2 if partner_is_especial else 1,
            'type': 'escola',
            'school': common,
            'isPriorityBoost': False,
            'isEspecialBoost': partner_is_especial,
            'partnerName': other_card.get('nome') or other_card.get('nomeCarta'),
            'partnerTipo': other_card.get('tipoLabel'),
        })

    style_bonuses = _calcular_bonus_estilo(card, deck)
    raw_bonus_total = (
        sum(sb['points'] for sb in school_bonuses)
        + sum(sb['points'] for sb in style_bonuses)
    )
    final_geral = min(MAX_GERAL, base_geral + raw_bonus_total)
    bonus_total = final_geral - base_geral

    return {
        'baseGeral': base_geral,
        'bonusTotal': bonus_total,
        'finalGeral': final_geral,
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

    # Pré-computa o conjunto normalizado de escolas por carta uma única vez por avaliação de deck
    schools_cache = {
        card.get('uid'): {normalize_str(s) for s in get_card_schools(card) if s}
        for card in deck.values()
        if card and card.get('uid') is not None
    }

    results = {}
    total_synergy = 0

    for slot_tipo, card in deck.items():
        card_result = calcular_bonus_carta(card, deck, schools_cache=schools_cache)
        if not card_result:
            continue

        total_synergy += card_result['bonusTotal']
        results[card.get('uid', slot_tipo)] = card_result

    return {
        'cards': results,
        'totalSynergyPoints': total_synergy,
    }
