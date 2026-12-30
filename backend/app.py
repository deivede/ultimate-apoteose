import os
import sys

# Ensure backend directory is in python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from flask import Flask
from flask_cors import CORS
from sqlalchemy import text
from werkzeug.security import generate_password_hash
from config import Config
from models import db, Item, Jogador
from routes import register_routes
from services.pacote_service import criar_pacote_inicial_para_jogador


def _migrar_tabela_jogador_cartas():
    """
    Migra a tabela `jogador_cartas` no SQLite caso ela ainda esteja na versão anterior
    (sem `usos_realizados`/`usos_maximos` ou com a restrição UNIQUE antiga que impedia
    cartas repetidas como instâncias independentes).
    """
    if db.engine.dialect.name != 'sqlite':
        return
    try:
        cols_rows = db.session.execute(text("PRAGMA table_info(jogador_cartas)")).fetchall()
        if not cols_rows:
            return
        col_names = {row[1] for row in cols_rows}
        schema_row = db.session.execute(
            text("SELECT sql FROM sqlite_master WHERE type='table' AND name='jogador_cartas'")
        ).fetchone()
        table_sql = (schema_row[0] or '') if schema_row else ''

        needs_migration = (
            'usos_realizados' not in col_names
            or 'usos_maximos' not in col_names
            or 'uq_jogador_carta' in table_sql
            or 'UNIQUE' in table_sql.upper()
        )
        if not needs_migration:
            return

        db.session.execute(text("ALTER TABLE jogador_cartas RENAME TO jogador_cartas_old"))
        db.session.execute(text("""
            CREATE TABLE jogador_cartas (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                jogador_id INTEGER NOT NULL REFERENCES jogadores(id),
                carta_tipo VARCHAR(40) NOT NULL,
                carta_id INTEGER NOT NULL,
                usos_realizados INTEGER NOT NULL DEFAULT 0,
                usos_maximos INTEGER NOT NULL DEFAULT 2,
                origem VARCHAR(50) NOT NULL DEFAULT 'pacote_inicial',
                obtida_em DATETIME NOT NULL
            )
        """))
        db.session.execute(text(
            "CREATE INDEX IF NOT EXISTS ix_jogador_cartas_jogador_id ON jogador_cartas (jogador_id)"
        ))

        usos_real_expr = "usos_realizados" if "usos_realizados" in col_names else "0"
        usos_max_expr = "usos_maximos" if "usos_maximos" in col_names else "2"
        db.session.execute(text(f"""
            INSERT INTO jogador_cartas (id, jogador_id, carta_tipo, carta_id, usos_realizados, usos_maximos, origem, obtida_em)
            SELECT id, jogador_id, carta_tipo, carta_id, {usos_real_expr}, {usos_max_expr}, origem, obtida_em
            FROM jogador_cartas_old
        """))
        db.session.execute(text("DROP TABLE jogador_cartas_old"))
        db.session.commit()
    except Exception:
        db.session.rollback()


def _migrar_tabela_jogador_conquistas():
    """
    Garante a coluna `divisao` na tabela `jogador_conquistas` em bancos SQLite já existentes
    e preenche o histórico cronológico corretamente (Acesso -> Especial no 1º lugar;
    Especial -> Acesso em 11º ou 12º lugar).
    """
    if db.engine.dialect.name != 'sqlite':
        return
    try:
        cols_rows = db.session.execute(text("PRAGMA table_info(jogador_conquistas)")).fetchall()
        if not cols_rows:
            return
        col_names = {row[1] for row in cols_rows}
        if 'divisao' not in col_names:
            db.session.execute(
                text("ALTER TABLE jogador_conquistas ADD COLUMN divisao VARCHAR(32) NOT NULL DEFAULT 'grupo_acesso'")
            )
            # Reconstroi cronologicamente a divisão de cada desfile já salvo
            rows = db.session.execute(
                text("SELECT id, jogador_id, posicao FROM jogador_conquistas ORDER BY jogador_id ASC, id ASC")
            ).fetchall()
            divisao_por_jogador = {}
            for row_id, jog_id, pos in rows:
                div_atual = divisao_por_jogador.get(jog_id, 'grupo_acesso')
                db.session.execute(
                    text("UPDATE jogador_conquistas SET divisao = :div WHERE id = :rid"),
                    {'div': div_atual, 'rid': row_id},
                )
                if div_atual == 'grupo_acesso' and int(pos) == 1:
                    divisao_por_jogador[jog_id] = 'grupo_especial'
                elif div_atual == 'grupo_especial' and int(pos) in (11, 12):
                    divisao_por_jogador[jog_id] = 'grupo_acesso'
            db.session.commit()
    except Exception:
        db.session.rollback()


def seed_initial_data():
    """
    Garante a criação das tabelas, popula itens de demonstração
    e garante uma conta inicial de teste (usuário: jogador / senha: 1234)
    com o depósito vazio e 1 Pacote Inicial aguardando abertura.
    """
    db.create_all()
    _migrar_tabela_jogador_cartas()
    _migrar_tabela_jogador_conquistas()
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

    if Jogador.query.filter_by(username='jogador').first() is None:
        teste = Jogador(
            username='jogador',
            nome_exibicao='Carnavalesco (Teste)',
            password_hash=generate_password_hash('1234'),
            pacote_inicial_aberto=False,
        )
        db.session.add(teste)
        db.session.flush()
        criar_pacote_inicial_para_jogador(teste)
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
