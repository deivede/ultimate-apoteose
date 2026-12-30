from functools import wraps
from flask import Blueprint, jsonify, request
from werkzeug.security import generate_password_hash, check_password_hash
from models import db, Jogador, JogadorConquista
from services.pacote_service import (
    criar_pacote_inicial_para_jogador,
    abrir_pacote_inicial,
    abrir_pacote_jogador,
    conceder_pacote_por_colocacao,
    conceder_pacotes_estandarte_ouro,
    obter_deposito_jogador,
    calcular_divisao_atual_jogador,
    consumir_cartas_desfile,
    consumir_carta_troca,
    resetar_progresso_jogador,
)
from services.troca_service import listar_trocas_dme, executar_troca_dme

jogador_bp = Blueprint('jogador_bp', __name__)


def _com_jogador(view_fn):
    """Carrega o Jogador por `jogador_id` ou retorna 404 automaticamente."""
    @wraps(view_fn)
    def wrapper(jogador_id, *args, **kwargs):
        jogador = db.session.get(Jogador, jogador_id)
        if not jogador:
            return jsonify({'error': 'Jogador não encontrado.'}), 404
        return view_fn(jogador, *args, **kwargs)
    return wrapper


def _resposta_deposito(jogador, status_code=200, **extras):
    return jsonify({'status': 'success', **extras, **obter_deposito_jogador(jogador)}), status_code


@jogador_bp.route('/api/auth/register', methods=['POST'])
def registrar_jogador():
    data = request.get_json(silent=True) or {}
    username = str(data.get('username') or '').strip().lower()
    password = str(data.get('password') or '').strip()
    nome_exibicao = str(data.get('nomeExibicao') or username).strip()

    if not username or len(username) < 3:
        return jsonify({'error': 'Informe um nome de usuário com pelo menos 3 caracteres.'}), 400
    if not password or len(password) < 4:
        return jsonify({'error': 'Informe uma senha com pelo menos 4 caracteres.'}), 400
    if Jogador.query.filter_by(username=username).first():
        return jsonify({'error': 'Este nome de usuário já está cadastrado.'}), 409

    jogador = Jogador(
        username=username,
        nome_exibicao=nome_exibicao or username,
        password_hash=generate_password_hash(password),
        pacote_inicial_aberto=False,
    )
    db.session.add(jogador)
    db.session.flush()
    criar_pacote_inicial_para_jogador(jogador)
    db.session.commit()

    return _resposta_deposito(
        jogador,
        status_code=201,
        message='Inscrição realizada com sucesso! Seu Pacote Inicial está disponível no depósito.',
    )


@jogador_bp.route('/api/auth/login', methods=['POST'])
def login_jogador():
    data = request.get_json(silent=True) or {}
    username = str(data.get('username') or '').strip().lower()
    password = str(data.get('password') or '').strip()

    if not username or not password:
        return jsonify({'error': 'Informe usuário e senha para entrar.'}), 400

    jogador = Jogador.query.filter_by(username=username).first()
    if not jogador or not check_password_hash(jogador.password_hash, password):
        return jsonify({'error': 'Usuário ou senha inválidos.'}), 401

    return _resposta_deposito(jogador)


@jogador_bp.route('/api/jogador/<int:jogador_id>/deposito', methods=['GET'])
@_com_jogador
def get_deposito_jogador(jogador):
    return _resposta_deposito(jogador)


@jogador_bp.route('/api/jogador/<int:jogador_id>/pacotes/abrir-inicial', methods=['POST'])
@_com_jogador
def abrir_pacote_inicial_api(jogador):
    try:
        cartas_abertas = abrir_pacote_inicial(jogador)
    except ValueError as err:
        return jsonify({'error': str(err)}), 400
    except RuntimeError as err:
        return jsonify({'error': str(err)}), 500
    return _resposta_deposito(jogador, cartasAbertas=cartas_abertas)


@jogador_bp.route('/api/jogador/<int:jogador_id>/pacotes/<int:pacote_id>/abrir', methods=['POST'])
@_com_jogador
def abrir_pacote_por_id_api(jogador, pacote_id):
    try:
        cartas_abertas = abrir_pacote_jogador(jogador, pacote_id)
    except ValueError as err:
        return jsonify({'error': str(err)}), 400
    except RuntimeError as err:
        return jsonify({'error': str(err)}), 500
    return _resposta_deposito(jogador, cartasAbertas=cartas_abertas)


@jogador_bp.route('/api/jogador/<int:jogador_id>/conquistas', methods=['POST'])
@_com_jogador
def registrar_conquista_api(jogador):
    data = request.get_json(silent=True) or {}
    escola_nome = str(data.get('escolaNome') or 'Agremiação').strip()
    try:
        posicao = int(data.get('posicao', 12))
        pontuacao_total = float(data.get('pontuacaoTotal', 0.0))
        estandartes_ouro = int(data.get('estandartesOuro', 0))
    except (TypeError, ValueError):
        return jsonify({'error': 'Dados de conquista inválidos.'}), 400

    conquistas_anteriores = (
        JogadorConquista.query.filter_by(jogador_id=jogador.id)
        .order_by(JogadorConquista.criado_em.asc(), JogadorConquista.id.asc())
        .all()
    )
    divisao = calcular_divisao_atual_jogador(conquistas_anteriores)

    conquista = JogadorConquista(
        jogador_id=jogador.id,
        escola_nome=escola_nome,
        posicao=posicao,
        pontuacao_total=pontuacao_total,
        estandartes_ouro=estandartes_ouro,
        divisao=divisao,
    )
    db.session.add(conquista)
    pacote_ganho = conceder_pacote_por_colocacao(jogador, posicao)
    pacotes_estandarte = conceder_pacotes_estandarte_ouro(jogador, estandartes_ouro)
    db.session.commit()

    return _resposta_deposito(
        jogador,
        status_code=201,
        conquista=conquista.to_dict(),
        pacoteGanho=pacote_ganho.to_dict() if pacote_ganho else None,
        pacotesEstandarteGanhos=[p.to_dict() for p in pacotes_estandarte],
        subiuGrupoEspecial=(divisao == 'grupo_acesso') and (posicao == 1),
        rebaixadoAcesso=(divisao == 'grupo_especial') and (posicao in (11, 12)),
    )


@jogador_bp.route('/api/jogador/<int:jogador_id>/desfile/consumir', methods=['POST'])
@_com_jogador
def consumir_cartas_desfile_api(jogador):
    data = request.get_json(silent=True) or {}
    instancia_ids = data.get('instanciaIds', [])
    if not isinstance(instancia_ids, list):
        return jsonify({'error': 'instanciaIds deve ser uma lista de IDs de instância.'}), 400
    return _resposta_deposito(jogador, **consumir_cartas_desfile(jogador, instancia_ids))


@jogador_bp.route('/api/jogador/<int:jogador_id>/cartas/<int:instancia_id>/trocar', methods=['POST'])
@_com_jogador
def consumir_carta_troca_api(jogador, instancia_id):
    try:
        carta_removida = consumir_carta_troca(jogador, instancia_id)
    except ValueError as err:
        return jsonify({'error': str(err)}), 404
    return _resposta_deposito(jogador, cartaRemovida=carta_removida)


@jogador_bp.route('/api/jogador/<int:jogador_id>/trocas', methods=['GET'])
@_com_jogador
def listar_trocas_dme_api(jogador):
    return jsonify({'status': 'success', 'trocas': listar_trocas_dme(jogador)}), 200


@jogador_bp.route('/api/jogador/<int:jogador_id>/trocas/<string:troca_id>/executar', methods=['POST'])
@_com_jogador
def executar_troca_dme_api(jogador, troca_id):
    data = request.get_json(silent=True) or {}
    try:
        resultado_troca = executar_troca_dme(jogador, troca_id, data.get('instanciaIds', []))
    except ValueError as err:
        return jsonify({'error': str(err)}), 400
    except RuntimeError as err:
        return jsonify({'error': str(err)}), 500
    return _resposta_deposito(jogador, **resultado_troca, trocas=listar_trocas_dme(jogador))


@jogador_bp.route('/api/jogador/<int:jogador_id>/reset', methods=['POST'])
@_com_jogador
def resetar_jogador_api(jogador):
    resetar_progresso_jogador(jogador)
    return _resposta_deposito(
        jogador,
        message='Cartas e histórico resetados com sucesso! Um novo Pacote Inicial está disponível.',
    )
