import os
import sys

# Ensure backend directory is in python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from flask import Flask
from flask_cors import CORS
from config import Config
from models import db, Item
from routes import register_routes


def seed_initial_data():
    """
    Garante a criação das tabelas e popula itens de demonstração caso a tabela esteja vazia.
    """
    db.create_all()
    if Item.query.count() == 0:
        sample_items = [
            Item(
                title="Welcome to your new project",
                description="Clean boilerplate with Flask backend & React Vite frontend.",
                status="completed",
            ),
            Item(
                title="Explore API endpoints",
                description="Check /api/health and /api/items to see how data flows.",
                status="active",
            ),
            Item(
                title="Build your new business logic",
                description="Add your new database models, services, and UI components.",
                status="pending",
            ),
        ]
        db.session.add_all(sample_items)
        db.session.commit()


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Enable CORS for frontend communication
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # Initialize extensions
    db.init_app(app)

    # Ensure tables exist and seed demo items on initial setup
    with app.app_context():
        seed_initial_data()

    # Register modular Blueprints (routes/items_routes, routes/cartas_routes, routes/jogo_routes)
    register_routes(app)

    return app


app = create_app()

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
