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

CARTAS_MODEL_ROUTES = {
    'escola': CartaEscola,
    'carnavalesco': CartaCarnavalesco,
    'enredo': CartaEnredo,
    'samba': CartaSamba,
    'interprete': CartaInterprete,
    'coreografo': CartaCoreografo,
    'mestre-bateria': CartaMestreBateria,
    'diretor-carnaval': CartaDiretorCarnaval,
    'casal-mspb': CartaCasalMSPB,
}


def _criar_listagem_carta(model):
    def listar():
        itens = model.query.order_by(model.id.asc()).all()
        return jsonify([item.to_dict() for item in itens]), 200
    return listar


for _slug, _model in CARTAS_MODEL_ROUTES.items():
    cartas_bp.add_url_rule(
        f'/api/cartas-{_slug}',
        endpoint=f'get_cartas_{_slug.replace("-", "_")}',
        view_func=_criar_listagem_carta(_model),
        methods=['GET'],
    )


@cartas_bp.route('/api/catalogo', methods=['GET'])
def obter_catalogo_completo():
    """
    Retorna todas as cartas de todos os 9 tipos do banco de dados
    para o sorteio dos decks das 11 escolas adversárias comandadas pela máquina.
    """
    return jsonify({
        'status': 'success',
        'catalogo': obter_catalogo_cartas()
    }), 200
