from datetime import datetime, timezone
from flask import Blueprint, jsonify, request
from services.sorteio_service import sortear_inventario_jogador
from services.maquina_service import sortear_decks_maquina
from services.sinergia_service import calcular_sinergias_deck

jogo_bp = Blueprint('jogo_bp', __name__)


@jogo_bp.route('/api/sorteio', methods=['GET'])
def sortear_cartas():
    """
    Sorteia aleatoriamente 5 cartas de cada um dos 9 tipos da dinâmica do jogo.
    Retorna o inventário com as 45 cartas e as definições dos 9 slots do deck.
    """
    resultado = sortear_inventario_jogador(cartas_por_tipo=5)
    return jsonify({
        'status': 'success',
        'inventory': resultado['inventory'],
        'slots': resultado['slots'],
        'totalCards': resultado['totalCards'],
        'timestamp': datetime.now(timezone.utc).isoformat()
    }), 200


@jogo_bp.route('/api/sorteio-maquina', methods=['POST'])
def sortear_decks_maquina_api():
    """
    Sorteia os 11 decks completos para as escolas adversárias comandadas pela máquina.
    Aceita opcionalmente o `deck` do jogador no corpo da requisição para evitar repetir a escola.
    """
    data = request.get_json(silent=True) or {}
    deck_jogador = data.get('deck', {})
    try:
        qtd_escolas = max(1, min(20, int(data.get('qtdEscolas', 11))))
    except (TypeError, ValueError):
        qtd_escolas = 11

    decks_maquina = sortear_decks_maquina(deck_jogador=deck_jogador, qtd_escolas=qtd_escolas)
    return jsonify({
        'status': 'success',
        'decksMaquina': decks_maquina,
        'totalEscolasMaquina': len(decks_maquina),
        'timestamp': datetime.now(timezone.utc).isoformat()
    }), 200


@jogo_bp.route('/api/deck/calculate', methods=['POST'])
def calculate_deck_bonuses_api():
    """
    Recebe o deck atual e calcula os bônus de sinergia usando o serviço dedicado.
    """
    data = request.get_json(silent=True) or {}
    deck = data.get('deck', {})

    resultado = calcular_sinergias_deck(deck)

    return jsonify({
        'status': 'success',
        'cards': resultado['cards'],
        'totalSynergyPoints': resultado['totalSynergyPoints']
    }), 200
