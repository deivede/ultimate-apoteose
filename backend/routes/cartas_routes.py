from flask import Blueprint, jsonify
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
from services.cartas_config import obter_catalogo_cartas

cartas_bp = Blueprint('cartas_bp', __name__)


@cartas_bp.route('/api/cartas-escola', methods=['GET'])
def get_cartas_escola():
    escolas = CartaEscola.query.order_by(CartaEscola.id.asc()).all()
    return jsonify([e.to_dict() for e in escolas]), 200


@cartas_bp.route('/api/cartas-carnavalesco', methods=['GET'])
def get_cartas_carnavalesco():
    carnavalescos = CartaCarnavalesco.query.order_by(CartaCarnavalesco.id.asc()).all()
    return jsonify([c.to_dict() for c in carnavalescos]), 200


@cartas_bp.route('/api/cartas-enredo', methods=['GET'])
def get_cartas_enredo():
    enredos = CartaEnredo.query.order_by(CartaEnredo.id.asc()).all()
    return jsonify([e.to_dict() for e in enredos]), 200


@cartas_bp.route('/api/cartas-samba', methods=['GET'])
def get_cartas_samba():
    sambas = CartaSamba.query.order_by(CartaSamba.id.asc()).all()
    return jsonify([s.to_dict() for s in sambas]), 200


@cartas_bp.route('/api/cartas-interprete', methods=['GET'])
def get_cartas_interprete():
    itens = CartaInterprete.query.order_by(CartaInterprete.id.asc()).all()
    return jsonify([i.to_dict() for i in itens]), 200


@cartas_bp.route('/api/cartas-coreografo', methods=['GET'])
def get_cartas_coreografo():
    itens = CartaCoreografo.query.order_by(CartaCoreografo.id.asc()).all()
    return jsonify([i.to_dict() for i in itens]), 200


@cartas_bp.route('/api/cartas-mestre-bateria', methods=['GET'])
def get_cartas_mestre_bateria():
    itens = CartaMestreBateria.query.order_by(CartaMestreBateria.id.asc()).all()
    return jsonify([i.to_dict() for i in itens]), 200


@cartas_bp.route('/api/cartas-diretor-carnaval', methods=['GET'])
def get_cartas_diretor_carnaval():
    itens = CartaDiretorCarnaval.query.order_by(CartaDiretorCarnaval.id.asc()).all()
    return jsonify([i.to_dict() for i in itens]), 200


@cartas_bp.route('/api/cartas-casal-mspb', methods=['GET'])
def get_cartas_casal_mspb():
    itens = CartaCasalMSPB.query.order_by(CartaCasalMSPB.id.asc()).all()
    return jsonify([i.to_dict() for i in itens]), 200


@cartas_bp.route('/api/catalogo', methods=['GET'])
def obter_catalogo_completo():
    """
    Retorna todas as cartas de todos os 9 tipos do banco de dados
    para o sorteio dos decks das 11 escolas adversárias comandadas pela máquina.
    """
    catalogo = obter_catalogo_cartas()
    return jsonify({
        'status': 'success',
        'catalogo': catalogo
    }), 200
