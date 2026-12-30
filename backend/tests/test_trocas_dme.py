import unittest
from app import create_app
from models import db, Jogador, JogadorCarta
from services.cartas_config import obter_catalogo_cartas
from services.sinergia_service import normalize_str


class TestTrocasDme(unittest.TestCase):
    def setUp(self):
        self.app = create_app()
        self.app.config['TESTING'] = True
        self.client = self.app.test_client()
        self.test_username = 'tester_trocas_dme_auto'
        with self.app.app_context():
            existing = Jogador.query.filter_by(username=self.test_username).first()
            if existing:
                db.session.delete(existing)
                db.session.commit()

    def tearDown(self):
        with self.app.app_context():
            existing = Jogador.query.filter_by(username=self.test_username).first()
            if existing:
                db.session.delete(existing)
                db.session.commit()

    def _criar_jogador_teste(self):
        res = self.client.post(
            '/api/auth/register',
            json={
                'username': self.test_username,
                'password': 'senha123',
                'nomeExibicao': 'Jogador DME',
            },
        )
        return res.get_json()['jogador']['id']

    def test_dme_fernando_pinto_6_profissionais_mocidade_imperio_sinergia_min_24(self):
        jogador_id = self._criar_jogador_teste()

        # 1. Lista os DMEs oficiais (4 especiais + Upgrade Ouro)
        res_list = self.client.get(f'/api/jogador/{jogador_id}/trocas')
        self.assertEqual(res_list.status_code, 200)
        trocas = res_list.get_json()['trocas']
        self.assertEqual(len(trocas), 5)
        fp = next(t for t in trocas if t['id'] == 'dme_fernando_pinto')
        self.assertEqual(fp['slotsCount'], 6)
        self.assertEqual(fp['recompensaCarta']['nome'], 'Fernando Pinto')
        self.assertEqual(fp['recompensaCarta']['raridade'], 'especial')

        # 2. Popula o depósito com 6 profissionais (1 de cada tipo) com passagem por Mocidade ou Império Serrano
        prof_types = [
            'carnavalesco', 'interprete', 'coreografo',
            'mestre_bateria', 'diretor_carnaval', 'casal_mspb'
        ]
        inst_ids_validos = []
        with self.app.app_context():
            cat = obter_catalogo_cartas()
            for tipo in prof_types:
                # Prefere Mocidade (para garantir sinergia geral >= 24 entre os 6)
                candidatos = [
                    c for c in cat[tipo]
                    if any('mocidade' in normalize_str(e) for e in c.get('escolas', []))
                ]
                if not candidatos:
                    candidatos = [
                        c for c in cat[tipo]
                        if any('imperio serrano' in normalize_str(e) for e in c.get('escolas', []))
                    ]
                self.assertGreater(len(candidatos), 0, f'Nenhum candidato Mocidade/Império em {tipo}')
                escolhida = candidatos[0]
                reg = JogadorCarta(
                    jogador_id=jogador_id,
                    carta_tipo=tipo,
                    carta_id=int(escolhida['id']),
                    usos_realizados=0,
                    usos_maximos=2,
                    origem='teste',
                )
                db.session.add(reg)
                db.session.flush()
                inst_ids_validos.append(reg.id)
            db.session.commit()

        # 3. Enviar menos de 6 cartas deve falhar (400)
        res_bad = self.client.post(
            f'/api/jogador/{jogador_id}/trocas/dme_fernando_pinto/executar',
            json={'instanciaIds': inst_ids_validos[:5]},
        )
        self.assertEqual(res_bad.status_code, 400)

        # 4. Enviar os 6 profissionais (1 de cada tipo, Mocidade/Império Serrano, sinergia >= 24)
        res_ok = self.client.post(
            f'/api/jogador/{jogador_id}/trocas/dme_fernando_pinto/executar',
            json={'instanciaIds': inst_ids_validos},
        )
        self.assertEqual(res_ok.status_code, 200)
        data = res_ok.get_json()
        self.assertEqual(data['cartaPremio']['nome'], 'Fernando Pinto')
        self.assertEqual(data['cartaPremio']['tipo'], 'carnavalesco')
        self.assertEqual(data['cartaPremio']['raridade'], 'especial')
        self.assertEqual(data['cartaPremio']['usosMaximos'], 1)
        self.assertEqual(data['cartaPremio']['usosRestantes'], 1)
        self.assertGreaterEqual(data['avaliacao']['sinergiaTotal'], 24)
        # Perdeu as 6 cartas e ganhou 1 (Fernando Pinto Especial) -> total 1 carta no depósito
        self.assertEqual(data['totalCartas'], 1)
        fp_final = next(t for t in data['trocas'] if t['id'] == 'dme_fernando_pinto')
        self.assertTrue(fp_final['concluida'])

    def test_dme_quinho_6_profissionais_salgueiro_grande_rio_sinergia_min_24(self):
        jogador_id = self._criar_jogador_teste()

        res_list = self.client.get(f'/api/jogador/{jogador_id}/trocas')
        self.assertEqual(res_list.status_code, 200)
        trocas = res_list.get_json()['trocas']
        quinho = next(t for t in trocas if t['id'] == 'dme_quinho')
        self.assertEqual(quinho['slotsCount'], 6)
        self.assertEqual(quinho['recompensaCarta']['nome'], 'Quinho')
        self.assertEqual(quinho['recompensaCarta']['tipo'], 'interprete')
        self.assertEqual(quinho['recompensaCarta']['raridade'], 'especial')

        prof_types = [
            'carnavalesco', 'interprete', 'coreografo',
            'mestre_bateria', 'diretor_carnaval', 'casal_mspb'
        ]
        inst_ids_validos = []
        with self.app.app_context():
            cat = obter_catalogo_cartas()
            for tipo in prof_types:
                candidatos = [
                    c for c in cat[tipo]
                    if any('salgueiro' in normalize_str(e) for e in c.get('escolas', []))
                ]
                if not candidatos:
                    candidatos = [
                        c for c in cat[tipo]
                        if any('grande rio' in normalize_str(e) for e in c.get('escolas', []))
                    ]
                self.assertGreater(len(candidatos), 0, f'Nenhum candidato Salgueiro/Grande Rio em {tipo}')
                escolhida = candidatos[0]
                reg = JogadorCarta(
                    jogador_id=jogador_id,
                    carta_tipo=tipo,
                    carta_id=int(escolhida['id']),
                    usos_realizados=0,
                    usos_maximos=2,
                    origem='teste',
                )
                db.session.add(reg)
                db.session.flush()
                inst_ids_validos.append(reg.id)
            db.session.commit()

        # Menos de 6 cartas deve falhar
        res_bad = self.client.post(
            f'/api/jogador/{jogador_id}/trocas/dme_quinho/executar',
            json={'instanciaIds': inst_ids_validos[:5]},
        )
        self.assertEqual(res_bad.status_code, 400)

        # 6 profissionais (1 de cada tipo, Salgueiro/Grande Rio, sinergia >= 24)
        res_ok = self.client.post(
            f'/api/jogador/{jogador_id}/trocas/dme_quinho/executar',
            json={'instanciaIds': inst_ids_validos},
        )
        self.assertEqual(res_ok.status_code, 200)
        data = res_ok.get_json()
        self.assertEqual(data['cartaPremio']['nome'], 'Quinho')
        self.assertEqual(data['cartaPremio']['tipo'], 'interprete')
        self.assertEqual(data['cartaPremio']['raridade'], 'especial')
        self.assertEqual(data['cartaPremio']['usosMaximos'], 1)
        self.assertEqual(data['cartaPremio']['usosRestantes'], 1)
        self.assertGreaterEqual(data['avaliacao']['sinergiaTotal'], 24)
        self.assertEqual(data['totalCartas'], 1)
        quinho_final = next(t for t in data['trocas'] if t['id'] == 'dme_quinho')
        self.assertTrue(quinho_final['concluida'])

    def test_dme_odilon_6_profissionais_grande_rio_salgueiro_sinergia_min_24(self):
        jogador_id = self._criar_jogador_teste()

        res_list = self.client.get(f'/api/jogador/{jogador_id}/trocas')
        self.assertEqual(res_list.status_code, 200)
        trocas = res_list.get_json()['trocas']
        odilon = next(t for t in trocas if t['id'] == 'dme_odilon')
        self.assertEqual(odilon['slotsCount'], 6)
        self.assertEqual(odilon['recompensaCarta']['nome'], 'Mestre Odilon')
        self.assertEqual(odilon['recompensaCarta']['tipo'], 'mestre_bateria')
        self.assertEqual(odilon['recompensaCarta']['raridade'], 'especial')

        prof_types = [
            'carnavalesco', 'interprete', 'coreografo',
            'mestre_bateria', 'diretor_carnaval', 'casal_mspb'
        ]
        inst_ids_validos = []
        with self.app.app_context():
            cat = obter_catalogo_cartas()
            for tipo in prof_types:
                candidatos = [
                    c for c in cat[tipo]
                    if any('salgueiro' in normalize_str(e) for e in c.get('escolas', []))
                ]
                if not candidatos:
                    candidatos = [
                        c for c in cat[tipo]
                        if any('grande rio' in normalize_str(e) for e in c.get('escolas', []))
                    ]
                escolhida = candidatos[0]
                reg = JogadorCarta(
                    jogador_id=jogador_id,
                    carta_tipo=tipo,
                    carta_id=int(escolhida['id']),
                    usos_realizados=0,
                    usos_maximos=2,
                    origem='teste',
                )
                db.session.add(reg)
                db.session.flush()
                inst_ids_validos.append(reg.id)
            db.session.commit()

        res_ok = self.client.post(
            f'/api/jogador/{jogador_id}/trocas/dme_odilon/executar',
            json={'instanciaIds': inst_ids_validos},
        )
        self.assertEqual(res_ok.status_code, 200)
        data = res_ok.get_json()
        self.assertEqual(data['cartaPremio']['nome'], 'Mestre Odilon')
        self.assertEqual(data['cartaPremio']['tipo'], 'mestre_bateria')
        self.assertEqual(data['cartaPremio']['raridade'], 'especial')
        self.assertGreaterEqual(data['avaliacao']['sinergiaTotal'], 24)
        self.assertEqual(data['totalCartas'], 1)
        odilon_final = next(t for t in data['trocas'] if t['id'] == 'dme_odilon')
        self.assertTrue(odilon_final['concluida'])

    def test_dme_neide_delegado_6_profissionais_mangueira_sinergia_min_20(self):
        jogador_id = self._criar_jogador_teste()

        res_list = self.client.get(f'/api/jogador/{jogador_id}/trocas')
        self.assertEqual(res_list.status_code, 200)
        trocas = res_list.get_json()['trocas']
        nd = next(t for t in trocas if t['id'] == 'dme_neide_delegado')
        self.assertEqual(nd['slotsCount'], 6)
        self.assertEqual(nd['recompensaCarta']['nome'], 'Neide e Delegado')
        self.assertEqual(nd['recompensaCarta']['tipo'], 'casal_mspb')
        self.assertEqual(nd['recompensaCarta']['raridade'], 'especial')

        prof_types = [
            'carnavalesco', 'interprete', 'coreografo',
            'mestre_bateria', 'diretor_carnaval', 'casal_mspb'
        ]
        inst_ids_validos = []
        with self.app.app_context():
            cat = obter_catalogo_cartas()
            for tipo in prof_types:
                candidatos = [
                    c for c in cat[tipo]
                    if any('mangueira' in normalize_str(e) for e in c.get('escolas', []))
                ]
                self.assertGreater(len(candidatos), 0, f'Nenhum candidato Mangueira em {tipo}')
                escolhida = candidatos[0]
                reg = JogadorCarta(
                    jogador_id=jogador_id,
                    carta_tipo=tipo,
                    carta_id=int(escolhida['id']),
                    usos_realizados=0,
                    usos_maximos=2,
                    origem='teste',
                )
                db.session.add(reg)
                db.session.flush()
                inst_ids_validos.append(reg.id)
            db.session.commit()

        res_ok = self.client.post(
            f'/api/jogador/{jogador_id}/trocas/dme_neide_delegado/executar',
            json={'instanciaIds': inst_ids_validos},
        )
        self.assertEqual(res_ok.status_code, 200)
        data = res_ok.get_json()
        self.assertEqual(data['cartaPremio']['nome'], 'Neide e Delegado')
        self.assertEqual(data['cartaPremio']['tipo'], 'casal_mspb')
        self.assertEqual(data['cartaPremio']['raridade'], 'especial')
        self.assertGreaterEqual(data['avaliacao']['sinergiaTotal'], 20)
        self.assertEqual(data['totalCartas'], 1)
        nd_final = next(t for t in data['trocas'] if t['id'] == 'dme_neide_delegado')
        self.assertTrue(nd_final['concluida'])

    def test_dme_upgrade_ouro_5_bronze_5_prata_por_3_ouro_aleatorias(self):
        from services.pacote_service import obter_raridade_efetiva
        jogador_id = self._criar_jogador_teste()

        res_list = self.client.get(f'/api/jogador/{jogador_id}/trocas')
        self.assertEqual(res_list.status_code, 200)
        trocas = res_list.get_json()['trocas']
        upg = next(t for t in trocas if t['id'] == 'dme_upgrade_ouro')
        self.assertEqual(upg['slotsCount'], 10)
        self.assertEqual(upg['modo'], 'raridade')
        self.assertEqual(upg['recompensaPacote']['quantidade'], 3)
        self.assertEqual(upg['recompensaPacote']['raridade'], 'ouro')

        inst_ids = []
        with self.app.app_context():
            cat = obter_catalogo_cartas()
            bronzes = []
            pratas = []
            for tipo, lista in cat.items():
                for c in lista:
                    rar = normalize_str(obter_raridade_efetiva(c))
                    if rar == 'bronze' and len(bronzes) < 5:
                        bronzes.append((tipo, int(c['id'])))
                    elif rar == 'prata' and len(pratas) < 5:
                        pratas.append((tipo, int(c['id'])))
            self.assertEqual(len(bronzes), 5)
            self.assertEqual(len(pratas), 5)

            for tipo, cid in bronzes + pratas:
                reg = JogadorCarta(
                    jogador_id=jogador_id,
                    carta_tipo=tipo,
                    carta_id=cid,
                    usos_realizados=0,
                    usos_maximos=2,
                    origem='teste',
                )
                db.session.add(reg)
                db.session.flush()
                inst_ids.append(reg.id)
            db.session.commit()

        # Enviar 4 bronze + 5 prata (9 cartas) deve falhar
        res_bad = self.client.post(
            f'/api/jogador/{jogador_id}/trocas/dme_upgrade_ouro/executar',
            json={'instanciaIds': inst_ids[1:]},
        )
        self.assertEqual(res_bad.status_code, 400)

        # Enviar 5 bronze + 5 prata deve entregar 3 cartas ouro aleatórias
        res_ok = self.client.post(
            f'/api/jogador/{jogador_id}/trocas/dme_upgrade_ouro/executar',
            json={'instanciaIds': inst_ids},
        )
        self.assertEqual(res_ok.status_code, 200)
        data = res_ok.get_json()
        self.assertEqual(len(data['cartasPremio']), 3)
        for carta in data['cartasPremio']:
            self.assertEqual(normalize_str(carta['raridade']), 'ouro')
            self.assertEqual(carta['usosRestantes'], 2)
        # Perdeu 10 cartas e ganhou 3 cartas ouro -> total 3 cartas no depósito
        self.assertEqual(data['totalCartas'], 3)
        upg_final = next(t for t in data['trocas'] if t['id'] == 'dme_upgrade_ouro')
        self.assertTrue(upg_final['concluida'])


if __name__ == '__main__':
    unittest.main()
