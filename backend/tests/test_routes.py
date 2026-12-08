import os
import sys
import unittest

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from flask import Flask
from models import (
    db,
    Item,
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
from routes import register_routes
from app import seed_initial_data


class TestRoutes(unittest.TestCase):
    def setUp(self):
        self.app = Flask(__name__)
        self.app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
        self.app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
        self.app.config['TESTING'] = True

        db.init_app(self.app)
        register_routes(self.app)

        self.ctx = self.app.app_context()
        self.ctx.push()
        seed_initial_data()
        self._seed_minimal_cards()
        self.client = self.app.test_client()

    def tearDown(self):
        db.session.remove()
        db.drop_all()
        self.ctx.pop()

    def _seed_minimal_cards(self):
        e1 = CartaEscola(nomeCarta='Mangueira', estilo='clássico', estilo2='pomposo')
        e2 = CartaEscola(nomeCarta='Portela', estilo='clássico', estilo2='pomposo')
        db.session.add_all([e1, e2])
        db.session.commit()

        db.session.add_all([
            CartaCarnavalesco(nome='Leandro Vieira', Geral=84, estilo='clássico', estilo2='pomposo', estilo3='fantasioso', escolas=[e1]),
            CartaEnredo(nome='Enredo Mangueira', estilo='clássico', estilo2='fantasioso', escola='Mangueira'),
            CartaSamba(nome='Samba Mangueira', estilo='lírico', escola='Mangueira'),
            CartaInterprete(nome='Dowglas Diniz', Geral=82, estilo='lírico', escolas=[e1]),
            CartaCoreografo(nome='Rodrigo Negri', Geral=83, escolas=[e1]),
            CartaMestreBateria(nome='Mestre Taranta', Geral=81, escolas=[e1]),
            CartaDiretorCarnaval(nome='Dudu Azevedo', Geral=82, escolas=[e1]),
            CartaCasalMSPB(nome='Matheus e Cintya', Geral=84, escolas=[e1]),
        ])
        db.session.commit()

    def test_health_check(self):
        res = self.client.get('/api/health')
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        self.assertEqual(data['status'], 'online')
        self.assertEqual(data['database'], 'connected')

    def test_items_crud(self):
        # GET inicial (3 itens semeados pelo seed_initial_data)
        res_get = self.client.get('/api/items')
        self.assertEqual(res_get.status_code, 200)
        self.assertEqual(len(res_get.get_json()), 3)

        # POST sem título deve retornar 400
        res_bad = self.client.post('/api/items', json={'description': 'Sem título'})
        self.assertEqual(res_bad.status_code, 400)

        # POST válido deve retornar 201
        res_post = self.client.post('/api/items', json={
            'title': 'Novo Item',
            'description': 'Criado no teste',
            'status': 'completed',
        })
        self.assertEqual(res_post.status_code, 201)
        created = res_post.get_json()
        self.assertEqual(created['title'], 'Novo Item')

        # DELETE item existente
        res_del = self.client.delete(f"/api/items/{created['id']}")
        self.assertEqual(res_del.status_code, 200)

        # DELETE item inexistente deve retornar 404
        res_del_404 = self.client.delete('/api/items/99999')
        self.assertEqual(res_del_404.status_code, 404)

    def test_cartas_endpoints_and_catalogo(self):
        endpoints = [
            '/api/cartas-escola',
            '/api/cartas-carnavalesco',
            '/api/cartas-enredo',
            '/api/cartas-samba',
            '/api/cartas-interprete',
            '/api/cartas-coreografo',
            '/api/cartas-mestre-bateria',
            '/api/cartas-diretor-carnaval',
            '/api/cartas-casal-mspb',
        ]
        for ep in endpoints:
            res = self.client.get(ep)
            self.assertEqual(res.status_code, 200, f'Falha no endpoint {ep}')
            self.assertGreaterEqual(len(res.get_json()), 1)

        res_cat = self.client.get('/api/catalogo')
        self.assertEqual(res_cat.status_code, 200)
        cat_data = res_cat.get_json()
        self.assertEqual(cat_data['status'], 'success')
        self.assertEqual(len(cat_data['catalogo']), 9)

    def test_jogo_endpoints(self):
        # 1. GET /api/sorteio
        res_sorteio = self.client.get('/api/sorteio')
        self.assertEqual(res_sorteio.status_code, 200)
        sorteio_data = res_sorteio.get_json()
        self.assertEqual(sorteio_data['status'], 'success')
        self.assertEqual(len(sorteio_data['slots']), 9)
        self.assertGreaterEqual(sorteio_data['totalCards'], 9)

        # 2. POST /api/sorteio-maquina (incluindo fallback para qtdEscolas inválido)
        res_maq = self.client.post('/api/sorteio-maquina', json={
            'deck': {'escola': {'nome': 'Mangueira'}},
            'qtdEscolas': 'invalido',
        })
        self.assertEqual(res_maq.status_code, 200)
        maq_data = res_maq.get_json()
        self.assertEqual(maq_data['status'], 'success')
        self.assertEqual(maq_data['totalEscolasMaquina'], 1)  # Apenas Portela resta além da Mangueira
        self.assertEqual(maq_data['decksMaquina'][0]['escolaNome'], 'Portela')

        # 3. POST /api/deck/calculate (com carta especial + conflito de estilo)
        res_calc = self.client.post('/api/deck/calculate', json={
            'deck': {
                'escola': {'uid': 'escola_1', 'tipo': 'escola', 'nome': 'Mangueira', 'raridade': 'especial'},
                'coreografo': {
                    'uid': 'coreografo_1',
                    'tipo': 'coreografo',
                    'tipoLabel': 'Coreógrafo',
                    'nome': 'Rodrigo Negri',
                    'geral': 83,
                    'escolas': ['Mangueira'],
                },
                'samba': {'uid': 'samba_1', 'tipo': 'samba', 'nome': 'Samba', 'estilo': 'lírico'},
                'interprete': {
                    'uid': 'int_1',
                    'tipo': 'interprete',
                    'tipoLabel': 'Intérprete',
                    'nome': 'Intérprete',
                    'geral': 82,
                    'estilo': 'oba-oba',
                    'escolas': [],
                },
            }
        })
        self.assertEqual(res_calc.status_code, 200)
        calc_data = res_calc.get_json()
        self.assertEqual(calc_data['status'], 'success')
        # Coreógrafo: +2 (escola especial), Intérprete: -1 (conflito samba) -> total = 1
        self.assertEqual(calc_data['cards']['coreografo_1']['finalGeral'], 85)
        self.assertEqual(calc_data['cards']['int_1']['finalGeral'], 81)
        self.assertEqual(calc_data['totalSynergyPoints'], 1)


if __name__ == '__main__':
    unittest.main()
