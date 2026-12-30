"""
Pacote de rotas (Blueprints) da API REST do Ultimate Apoteose.
"""
from routes.items_routes import items_bp
from routes.cartas_routes import cartas_bp
from routes.jogo_routes import jogo_bp
from routes.jogador_routes import jogador_bp


def register_routes(app):
    """
    Registra todos os Blueprints da aplicação Flask.
    """
    app.register_blueprint(items_bp)
    app.register_blueprint(cartas_bp)
    app.register_blueprint(jogo_bp)
    app.register_blueprint(jogador_bp)
