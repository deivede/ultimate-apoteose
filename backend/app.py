from flask import Flask, jsonify
from flask_cors import CORS
from models import db, Escola, Apuracao
import os
import notas_quesitos as nq
from apuracao import apuracao_bp
from routes import game_bp

app = Flask(__name__)
CORS(app)

# Caminho absoluto para o esm.db que acabamos de migrar
basedir = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'esm.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

# Registra as rotas
app.register_blueprint(apuracao_bp)
app.register_blueprint(game_bp)
@app.route('/api/escolas', methods=['GET'])
def listar_escolas():
    escolas = Escola.query.all()
    lista = []
    for e in escolas:
        lista.append({
            "id": e.id,
            "nome": e.nome,
            "comunidade": e.comunidade,
            "orcamento": e.orcamento
        })
    return jsonify(lista)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
