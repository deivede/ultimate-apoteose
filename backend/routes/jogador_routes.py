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
)
from services.troca_service import (
    listar_trocas_dme,
    executar_troca_dme,
)

jogador_bp = Blueprint('jogador_bp', __name__)


@jogador_bp.route('/api/auth/register', methods=['POST'])
def registrar_jogador():
    """
    Inscreve um novo jogador no jogo, criando seu depósito vazio com 1 Pacote Inicial (36 cartas).
    """
    data = request.get_json(silent=True) or {}
    username = str(data.get('username') or '').strip().lower()
    password = str(data.get('password') or '').strip()
    nome_exibicao = str(data.get('nomeExibicao') or username).strip()

    if not username or len(username) < 3:
        return jsonify({'error': 'Informe um nome de usuário com pelo menos 3 caracteres.'}), 400
    if not password or len(password) < 4:
        return jsonify({'error': 'Informe uma senha com pelo menos 4 caracteres.'}), 400

    existente = Jogador.query.filter_by(username=username).first()
    if existente:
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

    deposito = obter_deposito_jogador(jogador)
    return jsonify({
        'status': 'success',
        'message': 'Inscrição realizada com sucesso! Seu Pacote Inicial está disponível no depósito.',
        **deposito,
    }), 201


@jogador_bp.route('/api/auth/login', methods=['POST'])
def login_jogador():
    """
    Autentica o jogador e retorna seus dados + depósito atual de cartas, pacotes e conquistas.
    """
    data = request.get_json(silent=True) or {}
    username = str(data.get('username') or '').strip().lower()
    password = str(data.get('password') or '').strip()

    if not username or not password:
        return jsonify({'error': 'Informe usuário e senha para entrar.'}), 400

    jogador = Jogador.query.filter_by(username=username).first()
    if not jogador or not check_password_hash(jogador.password_hash, password):
        return jsonify({'error': 'Usuário ou senha inválidos.'}), 401

    deposito = obter_deposito_jogador(jogador)
    return jsonify({
        'status': 'success',
        **deposito,
    }), 200


@jogador_bp.route('/api/jogador/<int:jogador_id>/deposito', methods=['GET'])
def get_deposito_jogador(jogador_id):
    """
    Retorna o depósito de cartas, pacotes e conquistas do jogador.
    """
    jogador = db.session.get(Jogador, jogador_id)
    if not jogador:
        return jsonify({'error': 'Jogador não encontrado.'}), 404

    deposito = obter_deposito_jogador(jogador)
    return jsonify({
        'status': 'success',
        **deposito,
    }), 200


@jogador_bp.route('/api/jogador/<int:jogador_id>/pacotes/abrir-inicial', methods=['POST'])
def abrir_pacote_inicial_api(jogador_id):
    """
    Abre o Pacote Inicial (36 cartas: 4 de cada tipo, 14 bronzes, 14 pratas, 6 ouros e 2 especiais)
    e persiste as cartas no depósito do jogador.
    """
    jogador = db.session.get(Jogador, jogador_id)
    if not jogador:
        return jsonify({'error': 'Jogador não encontrado.'}), 404

    try:
        cartas_abertas = abrir_pacote_inicial(jogador)
    except ValueError as err:
        return jsonify({'error': str(err)}), 400
    except RuntimeError as err:
        return jsonify({'error': str(err)}), 500

    deposito = obter_deposito_jogador(jogador)
    return jsonify({
        'status': 'success',
        'cartasAbertas': cartas_abertas,
        **deposito,
    }), 200


@jogador_bp.route('/api/jogador/<int:jogador_id>/pacotes/<int:pacote_id>/abrir', methods=['POST'])
def abrir_pacote_por_id_api(jogador_id, pacote_id):
    """
    Abre qualquer pacote pendente no depósito do jogador (inicial ou premiação por colocação).
    """
    jogador = db.session.get(Jogador, jogador_id)
    if not jogador:
        return jsonify({'error': 'Jogador não encontrado.'}), 404

    try:
        cartas_abertas = abrir_pacote_jogador(jogador, pacote_id)
    except ValueError as err:
        return jsonify({'error': str(err)}), 400
    except RuntimeError as err:
        return jsonify({'error': str(err)}), 500

    deposito = obter_deposito_jogador(jogador)
    return jsonify({
        'status': 'success',
        'cartasAbertas': cartas_abertas,
        **deposito,
    }), 200


@jogador_bp.route('/api/jogador/<int:jogador_id>/conquistas', methods=['POST'])
def registrar_conquista_api(jogador_id):
    """
    Registra o resultado de uma apuração concluída no histórico de conquistas do jogador
    e concede o pacote de premiação correspondente à colocação (exceto 11º e 12º lugares).
    """
    jogador = db.session.get(Jogador, jogador_id)
    if not jogador:
        return jsonify({'error': 'Jogador não encontrado.'}), 404

    data = request.get_json(silent=True) or {}
    escola_nome = str(data.get('escolaNome') or 'Agremiação').strip()
    try:
        posicao = int(data.get('posicao', 12))
        pontuacao_total = float(data.get('pontuacaoTotal', 0.0))
        estandartes_ouro = int(data.get('estandartesOuro', 0))
    except (TypeError, ValueError):
        return jsonify({'error': 'Dados de conquista inválidos.'}), 400

    conquistas_anteriores = (
        JogadorConquista.query
        .filter_by(jogador_id=jogador.id)
        .order_by(JogadorConquista.criado_em.asc(), JogadorConquista.id.asc())
        .all()
    )
    divisao_deste_desfile = calcular_divisao_atual_jogador(conquistas_anteriores)

    conquista = JogadorConquista(
        jogador_id=jogador.id,
        escola_nome=escola_nome,
        posicao=posicao,
        pontuacao_total=pontuacao_total,
        estandartes_ouro=estandartes_ouro,
        divisao=divisao_deste_desfile,
    )
    db.session.add(conquista)

    pacote_ganho = conceder_pacote_por_colocacao(jogador, posicao)
    pacotes_estandarte = conceder_pacotes_estandarte_ouro(jogador, estandartes_ouro)
    db.session.commit()

    subiu_grupo_especial = (divisao_deste_desfile == 'grupo_acesso') and (posicao == 1)
    rebaixado_acesso = (divisao_deste_desfile == 'grupo_especial') and (posicao in (11, 12))

    deposito = obter_deposito_jogador(jogador)
    return jsonify({
        'status': 'success',
        'conquista': conquista.to_dict(),
        'pacoteGanho': pacote_ganho.to_dict() if pacote_ganho else None,
        'pacotesEstandarteGanhos': [p.to_dict() for p in pacotes_estandarte],
        'subiuGrupoEspecial': subiu_grupo_especial,
        'rebaixadoAcesso': rebaixado_acesso,
        **deposito,
    }), 201


@jogador_bp.route('/api/jogador/<int:jogador_id>/desfile/consumir', methods=['POST'])
def consumir_cartas_desfile_api(jogador_id):
    """
    Registra 1 uso de desfile para cada instância de carta escalada no deck do jogador.
    Cartas que atingirem o limite de 2 desfiles são removidas permanentemente do depósito.
    """
    jogador = db.session.get(Jogador, jogador_id)
    if not jogador:
        return jsonify({'error': 'Jogador não encontrado.'}), 404

    data = request.get_json(silent=True) or {}
    instancia_ids = data.get('instanciaIds', [])
    if not isinstance(instancia_ids, list):
        return jsonify({'error': 'instanciaIds deve ser uma lista de IDs de instância.'}), 400

    resumo_consumo = consumir_cartas_desfile(jogador, instancia_ids)
    deposito = obter_deposito_jogador(jogador)
    return jsonify({
        'status': 'success',
        **resumo_consumo,
        **deposito,
    }), 200


@jogador_bp.route('/api/jogador/<int:jogador_id>/cartas/<int:instancia_id>/trocar', methods=['POST'])
def consumir_carta_troca_api(jogador_id, instancia_id):
    """
    Remove a instância de carta do depósito quando utilizada em uma troca.
    """
    jogador = db.session.get(Jogador, jogador_id)
    if not jogador:
        return jsonify({'error': 'Jogador não encontrado.'}), 404

    try:
        carta_removida = consumir_carta_troca(jogador, instancia_id)
    except ValueError as err:
        return jsonify({'error': str(err)}), 404

    deposito = obter_deposito_jogador(jogador)
    return jsonify({
        'status': 'success',
        'cartaRemovida': carta_removida,
        **deposito,
    }), 200


@jogador_bp.route('/api/jogador/<int:jogador_id>/trocas', methods=['GET'])
def listar_trocas_dme_api(jogador_id):
    """
    Lista todas as opções de Trocas (DME) disponíveis com suas cartas especiais de recompensa.
    """
    jogador = db.session.get(Jogador, jogador_id)
    if not jogador:
        return jsonify({'error': 'Jogador não encontrado.'}), 404

    trocas = listar_trocas_dme(jogador)
    return jsonify({
        'status': 'success',
        'trocas': trocas,
    }), 200


@jogador_bp.route('/api/jogador/<int:jogador_id>/trocas/<string:troca_id>/executar', methods=['POST'])
def executar_troca_dme_api(jogador_id, troca_id):
    """
    Executa uma troca DME: valida os requisitos, remove as 4 cartas trocadas do depósito
    e concede a carta Especial de premiação ao jogador.
    """
    jogador = db.session.get(Jogador, jogador_id)
    if not jogador:
        return jsonify({'error': 'Jogador não encontrado.'}), 404

    data = request.get_json(silent=True) or {}
    instancia_ids = data.get('instanciaIds', [])

    try:
        resultado_troca = executar_troca_dme(jogador, troca_id, instancia_ids)
    except ValueError as err:
        return jsonify({'error': str(err)}), 400
    except RuntimeError as err:
        return jsonify({'error': str(err)}), 500

    deposito = obter_deposito_jogador(jogador)
    trocas = listar_trocas_dme(jogador)
    return jsonify({
        'status': 'success',
        **resultado_troca,
        'trocas': trocas,
        **deposito,
    }), 200
