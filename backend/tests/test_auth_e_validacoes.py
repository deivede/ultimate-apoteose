import os
import sys
import unittest
from types import SimpleNamespace

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from app import create_app
from models import db, Jogador, JogadorCarta
from services.pacote_service import (
    obter_tipo_pacote_por_colocacao,
    obter_usos_maximos_por_raridade,
    calcular_divisao_atual_jogador,
)


class TestAuthEValidacoesJogador(unittest.TestCase):
    def setUp(self):
        self.app = create_app()
        self.app.config['TESTING'] = True
        self.client = self.app.test_client()
        self.usernames = ['tester_val_user_a', 'tester_val_user_b']
        self._cleanup_users()

    def tearDown(self):
        self._cleanup_users()

    def _cleanup_users(self):
        with self.app.app_context():
            for uname in self.usernames:
                existing = Jogador.query.filter_by(username=uname).first()
                if existing:
                    db.session.delete(existing)
            db.session.commit()

    def _registrar(self, username, password='senha123', nome='Teste'):
        return self.client.post(
            '/api/auth/register',
            json={'username': username, 'password': password, 'nomeExibicao': nome},
        )

    def test_validacoes_registro_e_login(self):
        # Usuário curto (< 3 caracteres)
        r_short_user = self._registrar('ab', '1234')
        self.assertEqual(r_short_user.status_code, 400)

        # Senha curta (< 4 caracteres)
        r_short_pass = self._registrar(self.usernames[0], '123')
        self.assertEqual(r_short_pass.status_code, 400)

        # Registro válido
        r_ok = self._registrar(self.usernames[0].upper(), '1234', 'Mestre Teste')
        self.assertEqual(r_ok.status_code, 201)
        self.assertEqual(r_ok.get_json()['jogador']['username'], self.usernames[0])

        # Registro duplicado (case-insensitive) -> 409
        r_dup = self._registrar(self.usernames[0], '5678')
        self.assertEqual(r_dup.status_code, 409)

        # Login com campos ausentes -> 400
        r_missing = self.client.post('/api/auth/login', json={'username': self.usernames[0]})
        self.assertEqual(r_missing.status_code, 400)

        # Login com senha incorreta -> 401
        r_wrong_pw = self.client.post(
            '/api/auth/login',
            json={'username': self.usernames[0], 'password': 'errada'},
        )
        self.assertEqual(r_wrong_pw.status_code, 401)

        # Login com usuário inexistente -> 401
        r_no_user = self.client.post(
            '/api/auth/login',
            json={'username': 'usuario_inexistente_xyz', 'password': '1234'},
        )
        self.assertEqual(r_no_user.status_code, 401)

    def test_endpoints_retornam_404_para_jogador_inexistente(self):
        jid = 9999999
        self.assertEqual(self.client.get(f'/api/jogador/{jid}/deposito').status_code, 404)
        self.assertEqual(self.client.post(f'/api/jogador/{jid}/pacotes/abrir-inicial').status_code, 404)
        self.assertEqual(self.client.post(f'/api/jogador/{jid}/pacotes/1/abrir').status_code, 404)
        self.assertEqual(self.client.post(f'/api/jogador/{jid}/conquistas', json={}).status_code, 404)
        self.assertEqual(self.client.post(f'/api/jogador/{jid}/desfile/consumir', json={}).status_code, 404)
        self.assertEqual(self.client.post(f'/api/jogador/{jid}/cartas/1/trocar').status_code, 404)
        self.assertEqual(self.client.get(f'/api/jogador/{jid}/trocas').status_code, 404)
        self.assertEqual(
            self.client.post(f'/api/jogador/{jid}/trocas/dme_quinho/executar', json={}).status_code,
            404,
        )

    def test_validacoes_conquistas_consumo_pacotes_e_trocas(self):
        jogador_a = self._registrar(self.usernames[0]).get_json()['jogador']['id']
        jogador_b = self._registrar(self.usernames[1]).get_json()['jogador']['id']

        # Conquista com dados numéricos inválidos -> 400
        r_bad_conq = self.client.post(
            f'/api/jogador/{jogador_a}/conquistas',
            json={'posicao': 'primeiro', 'pontuacaoTotal': 'abc'},
        )
        self.assertEqual(r_bad_conq.status_code, 400)

        # Consumir desfile com instanciaIds que não é lista -> 400
        r_bad_cons = self.client.post(
            f'/api/jogador/{jogador_a}/desfile/consumir',
            json={'instanciaIds': '1,2,3'},
        )
        self.assertEqual(r_bad_cons.status_code, 400)

        # Consumir desfile com lista vazia ou IDs inválidos -> 200 sem remover nada
        r_noop = self.client.post(
            f'/api/jogador/{jogador_a}/desfile/consumir',
            json={'instanciaIds': ['invalido', None]},
        )
        self.assertEqual(r_noop.status_code, 200)
        self.assertEqual(r_noop.get_json()['cartasRemovidas'], [])

        # Abrir pacote inexistente -> 400
        r_bad_pack = self.client.post(f'/api/jogador/{jogador_a}/pacotes/999999/abrir')
        self.assertEqual(r_bad_pack.status_code, 400)

        # Abre pacote inicial do jogador B e tenta usar carta de B na troca de A -> 404 / 400
        b_open = self.client.post(f'/api/jogador/{jogador_b}/pacotes/abrir-inicial').get_json()
        carta_de_b_id = b_open['cartas'][0]['instanciaId']

        r_steal_troca = self.client.post(
            f'/api/jogador/{jogador_a}/cartas/{carta_de_b_id}/trocar'
        )
        self.assertEqual(r_steal_troca.status_code, 404)

        # DME inexistente -> 400
        r_unknown_dme = self.client.post(
            f'/api/jogador/{jogador_a}/trocas/dme_inexistente/executar',
            json={'instanciaIds': []},
        )
        self.assertEqual(r_unknown_dme.status_code, 400)

        # DME com quantidade errada de cartas ou IDs duplicados -> 400
        r_dup_dme = self.client.post(
            f'/api/jogador/{jogador_b}/trocas/dme_neide_delegado/executar',
            json={'instanciaIds': [carta_de_b_id] * 6},
        )
        self.assertEqual(r_dup_dme.status_code, 400)

    def test_helpers_pacote_service_divisao_colocacao_e_usos(self):
        # Mapeamento de colocação para tipo de pacote
        self.assertEqual(obter_tipo_pacote_por_colocacao(1), 'premio_1')
        self.assertEqual(obter_tipo_pacote_por_colocacao(3), 'premio_2_3')
        self.assertEqual(obter_tipo_pacote_por_colocacao(5), 'premio_4_6')
        self.assertEqual(obter_tipo_pacote_por_colocacao(8), 'premio_7_10')
        self.assertEqual(obter_tipo_pacote_por_colocacao(12), 'premio_11_12')
        self.assertIsNone(obter_tipo_pacote_por_colocacao(13))

        # Usos máximos por raridade (Especial = 1; demais = 2)
        self.assertEqual(obter_usos_maximos_por_raridade('especial'), 1)
        self.assertEqual(obter_usos_maximos_por_raridade('Especial'), 1)
        self.assertEqual(obter_usos_maximos_por_raridade('ouro'), 2)
        self.assertEqual(obter_usos_maximos_por_raridade('prata'), 2)
        self.assertEqual(obter_usos_maximos_por_raridade('bronze'), 2)

        # Transições de divisão (Acesso -> Especial -> Rebaixamento em 12º -> Subida)
        self.assertEqual(calcular_divisao_atual_jogador([]), 'grupo_acesso')
        hist = [
            SimpleNamespace(posicao=2),  # continua acesso
            SimpleNamespace(posicao=1),  # sobe para especial
            SimpleNamespace(posicao=10), # mantém especial
            SimpleNamespace(posicao=12), # rebaixa para acesso
        ]
        self.assertEqual(calcular_divisao_atual_jogador(hist), 'grupo_acesso')
        hist.append(SimpleNamespace(posicao=1))
        self.assertEqual(calcular_divisao_atual_jogador(hist), 'grupo_especial')


if __name__ == '__main__':
    unittest.main()
