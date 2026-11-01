"""
game_routes.py
==============
Endpoints da API REST para o ciclo de vida e workflow do jogo.
Permite ao frontend consultar o estado, opções da fase atual e enviar decisões.
"""

from flask import Blueprint, jsonify, request
from engine.workflow import GerenciadorTemporada

game_bp = Blueprint('game_bp', __name__)

# Instância global em memória para a partida atual (posteriormente pode ser salva no SQLite/sessão)
gerenciador_ativo = GerenciadorTemporada()


@game_bp.route('/api/game/state', methods=['GET'])
def get_game_state():
    """Retorna o snapshot geral do jogo (ano, fase atual, escola do jogador, quesitos)."""
    return jsonify(gerenciador_ativo.obter_resumo_jogo())


@game_bp.route('/api/game/phase-options', methods=['GET'])
def get_phase_options():
    """Retorna as opções e contexto da fase atual para exibição na tela."""
    opcoes = gerenciador_ativo.obter_opcoes_fase_atual()
    return jsonify({
        "fase_atual": gerenciador_ativo.obter_fase_atual().value,
        "dados": opcoes
    })


@game_bp.route('/api/game/action', methods=['POST'])
def execute_phase_action():
    """
    Recebe a escolha feita pelo jogador para a fase atual e processa o avanço.
    Exemplos de payload:
    - SETUP: {"modo": "SELECIONAR_EXISTENTE", "escola_id_alvo": 1}
    - ENREDO: {"enredo_id": "afro_ancestral"}
    - SAMBA: {"samba_id": "samba_explosao"}
    - BARRACAO: {"plano_id": "luxo_maximo"}
    - ENSAIOS: {"programa_id": "foco_ritmo_canto"}
    - DESFILE: {"estrategia_id": "estrategia_ousada"}
    - APURACAO: {}
    - MERCADO: {"acao": "CONTRATAR", "artista_id": 101} ou {"acao": "CONCLUIR_MERCADO"}
    """
    dados = request.get_json() or {}
    try:
        resultado = gerenciador_ativo.executar_escolha_jogador(dados)
        return jsonify({
            "status": "sucesso",
            "resultado": resultado,
            "resumo": gerenciador_ativo.obter_resumo_jogo()
        })
    except Exception as e:
        return jsonify({"status": "erro", "mensagem": str(e)}), 400


@game_bp.route('/api/game/reset', methods=['POST'])
def reset_game():
    """Reinicia o jogo para o estado inicial (Setup)."""
    global gerenciador_ativo
    gerenciador_ativo = GerenciadorTemporada()
    return jsonify({
        "status": "sucesso",
        "mensagem": "Novo jogo iniciado!",
        "resumo": gerenciador_ativo.obter_resumo_jogo()
    })
