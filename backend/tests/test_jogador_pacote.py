import os
import sys
import unittest
from collections import Counter

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from app import create_app
from models import db, Jogador, JogadorCarta


class TestJogadorEPacoteInicial(unittest.TestCase):
    def setUp(self):
        self.app = create_app()
        self.app.config['TESTING'] = True
        self.client = self.app.test_client()
        self.test_username = 'tester_pacote_inicial_auto'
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

    def test_fluxo_registro_login_deposito_vazio_e_pacote_inicial_36_cartas(self):
        # 1. Inscreve novo jogador -> depósito inicia vazio com 1 pacote inicial fechado
        res_reg = self.client.post(
            '/api/auth/register',
            json={
                'username': self.test_username,
                'password': 'senha123',
                'nomeExibicao': 'Jogador Teste',
            },
        )
        self.assertEqual(res_reg.status_code, 201)
        reg_data = res_reg.get_json()
        jogador_id = reg_data['jogador']['id']
        self.assertEqual(reg_data['totalCartas'], 0)
        self.assertEqual(reg_data['pacotesPendentes'], 1)
        self.assertFalse(reg_data['jogador']['pacoteInicialAberto'])

        # 2. Login com a conta criada
        res_login = self.client.post(
            '/api/auth/login',
            json={'username': self.test_username, 'password': 'senha123'},
        )
        self.assertEqual(res_login.status_code, 200)
        self.assertEqual(res_login.get_json()['jogador']['id'], jogador_id)

        # 3. Abre o Pacote Inicial -> exatamente 19 cartas únicas:
        #    pelo menos 2 de cada um dos 9 tipos, sendo 7 bronzes, 7 pratas, 5 ouros e 0 especiais
        res_open = self.client.post(f'/api/jogador/{jogador_id}/pacotes/abrir-inicial')
        self.assertEqual(res_open.status_code, 200)
        open_data = res_open.get_json()

        cartas = open_data['cartas']
        self.assertEqual(len(cartas), 19)
        self.assertEqual(open_data['totalCartas'], 19)
        self.assertEqual(open_data['pacotesPendentes'], 0)
        self.assertTrue(open_data['jogador']['pacoteInicialAberto'])

        # Todas únicas
        uids = [c['uid'] for c in cartas]
        self.assertEqual(len(set(uids)), 19)

        # Pelo menos 2 cartas de cada um dos 9 tipos
        contagem_tipos = Counter(c['tipo'] for c in cartas)
        self.assertEqual(len(contagem_tipos), 9)
        for tipo, qtd in contagem_tipos.items():
            self.assertGreaterEqual(qtd, 2, f'Tipo {tipo} deveria ter pelo menos 2 cartas, mas teve {qtd}')

        # Exatamente 7 bronzes, 7 pratas, 5 ouros e 0 especiais
        contagem_raridades = Counter(c['raridade'] for c in cartas)
        self.assertEqual(contagem_raridades['bronze'], 7)
        self.assertEqual(contagem_raridades['prata'], 7)
        self.assertEqual(contagem_raridades['ouro'], 5)
        self.assertEqual(contagem_raridades.get('especial', 0), 0)

        # 4. Tentar abrir o pacote inicial novamente deve ser bloqueado (400)
        res_again = self.client.post(f'/api/jogador/{jogador_id}/pacotes/abrir-inicial')
        self.assertEqual(res_again.status_code, 400)

        # 5. Registrar uma conquista de apuração e verificar persistência
        res_conq = self.client.post(
            f'/api/jogador/{jogador_id}/conquistas',
            json={
                'escolaNome': 'Estação Primeira de Mangueira',
                'posicao': 1,
                'pontuacaoTotal': 399.5,
                'estandartesOuro': 3,
            },
        )
        self.assertEqual(res_conq.status_code, 201)
        conq_data = res_conq.get_json()
        self.assertEqual(conq_data['resumoConquistas']['totalDesfiles'], 1)
        self.assertEqual(conq_data['resumoConquistas']['titulos'], 1)
        self.assertEqual(conq_data['resumoConquistas']['totalEstandartesOuro'], 3)

    def test_cartas_unicas_repetidas_limite_2_desfiles_e_consumo_por_troca(self):
        # 1. Cria jogador e abre pacote inicial (36 cartas)
        res_reg = self.client.post(
            '/api/auth/register',
            json={
                'username': self.test_username,
                'password': 'senha123',
                'nomeExibicao': 'Jogador Instâncias',
            },
        )
        jogador_id = res_reg.get_json()['jogador']['id']
        res_open = self.client.post(f'/api/jogador/{jogador_id}/pacotes/abrir-inicial')
        cartas_iniciais = res_open.get_json()['cartas']
        self.assertEqual(len(cartas_iniciais), 19)

        primeira = cartas_iniciais[0]
        self.assertEqual(primeira['usosRestantes'], 2)
        self.assertEqual(primeira['usosMaximos'], 2)

        # 2. Adiciona uma cópia repetida idêntica da primeira carta no depósito
        with self.app.app_context():
            copia = JogadorCarta(
                jogador_id=jogador_id,
                carta_tipo=primeira['tipo'],
                carta_id=primeira['id'],
                usos_realizados=0,
                usos_maximos=2,
                origem='pacote_premio',
            )
            db.session.add(copia)
            db.session.commit()
            copia_instancia_id = copia.id

        dep_com_copia = self.client.get(f'/api/jogador/{jogador_id}/deposito').get_json()
        self.assertEqual(dep_com_copia['totalCartas'], 20)
        instancias_mesma_carta = [
            c for c in dep_com_copia['cartas']
            if c['tipo'] == primeira['tipo'] and c['id'] == primeira['id']
        ]
        self.assertEqual(len(instancias_mesma_carta), 2)
        self.assertNotEqual(instancias_mesma_carta[0]['uid'], instancias_mesma_carta[1]['uid'])

        # 3. 1º Desfile usando a primeira instância -> usosRestantes vai de 2 para 1; a cópia continua 2/2
        res_d1 = self.client.post(
            f'/api/jogador/{jogador_id}/desfile/consumir',
            json={'instanciaIds': [primeira['instanciaId']]},
        )
        self.assertEqual(res_d1.status_code, 200)
        d1_data = res_d1.get_json()
        self.assertEqual(d1_data['totalCartas'], 20)
        self.assertEqual(len(d1_data['cartasRemovidas']), 0)
        self.assertEqual(d1_data['cartasAtualizadas'][0]['usosRestantes'], 1)

        copia_apos_d1 = next(c for c in d1_data['cartas'] if c['instanciaId'] == copia_instancia_id)
        self.assertEqual(copia_apos_d1['usosRestantes'], 2)

        # 4. 2º Desfile usando a primeira instância -> atinge 2 usos e SOME do depósito (fica 19 cartas)
        res_d2 = self.client.post(
            f'/api/jogador/{jogador_id}/desfile/consumir',
            json={'instanciaIds': [primeira['instanciaId']]},
        )
        self.assertEqual(res_d2.status_code, 200)
        d2_data = res_d2.get_json()
        self.assertEqual(d2_data['totalCartas'], 19)
        self.assertEqual(len(d2_data['cartasRemovidas']), 1)
        self.assertEqual(d2_data['cartasRemovidas'][0]['instanciaId'], primeira['instanciaId'])

        # A cópia repetida continua intacta no depósito com 2/2 usos!
        copia_apos_d2 = next(c for c in d2_data['cartas'] if c['instanciaId'] == copia_instancia_id)
        self.assertEqual(copia_apos_d2['usosRestantes'], 2)

        # 5. Troca usando a cópia repetida -> SOME imediatamente do depósito (fica 18 cartas)
        res_troca = self.client.post(
            f'/api/jogador/{jogador_id}/cartas/{copia_instancia_id}/trocar'
        )
        self.assertEqual(res_troca.status_code, 200)
        troca_data = res_troca.get_json()
        self.assertEqual(troca_data['totalCartas'], 18)
        self.assertEqual(troca_data['cartaRemovida']['instanciaId'], copia_instancia_id)

    def test_premiacao_pacotes_por_colocacao_todas_faixas(self):
        # Cria jogador de teste
        res_reg = self.client.post(
            '/api/auth/register',
            json={
                'username': self.test_username,
                'password': 'senha123',
                'nomeExibicao': 'Jogador Premiação',
            },
        )
        jogador_id = res_reg.get_json()['jogador']['id']

        # Testa todas as 5 faixas premiadas (incluindo 11º/12º: 5 bronzes e 5 pratas) e abre cada pacote
        cenarios = [
            (12, 'premio_11_12', {'bronze': 5, 'prata': 5, 'ouro': 0, 'especial': 0}, 10),
            (10, 'premio_7_10', {'bronze': 4, 'prata': 4, 'ouro': 2, 'especial': 0}, 10),
            (6, 'premio_4_6', {'bronze': 3, 'prata': 3, 'ouro': 5, 'especial': 0}, 11),
            (2, 'premio_2_3', {'bronze': 4, 'prata': 4, 'ouro': 5, 'especial': 0}, 13),
            (1, 'premio_1', {'bronze': 4, 'prata': 4, 'ouro': 6, 'especial': 1}, 15),
        ]

        # Testa transição Grupo de Acesso -> Grupo Especial ao conquistar 1º lugar pela 1ª vez
        r_dep_inicial = self.client.get(f'/api/jogador/{jogador_id}/deposito')
        self.assertEqual(r_dep_inicial.get_json()['resumoConquistas']['divisao'], 'grupo_acesso')

        total_esperado_cartas = 0
        for posicao, tipo_esperado, metas_esperadas, qtd_esperada in cenarios:
            r_conq = self.client.post(
                f'/api/jogador/{jogador_id}/conquistas',
                json={
                    'escolaNome': 'Escola Teste',
                    'posicao': posicao,
                    'pontuacaoTotal': 395.0,
                    'estandartesOuro': 1,
                },
            )
            self.assertEqual(r_conq.status_code, 201)
            conq_json = r_conq.get_json()
            if posicao == 1:
                self.assertTrue(conq_json['subiuGrupoEspecial'])
                self.assertEqual(conq_json['resumoConquistas']['divisao'], 'grupo_especial')
            else:
                self.assertFalse(conq_json['subiuGrupoEspecial'])
                self.assertEqual(conq_json['resumoConquistas']['divisao'], 'grupo_acesso')
            pacote = conq_json['pacoteGanho']
            self.assertIsNotNone(pacote)
            self.assertEqual(pacote['tipoPacote'], tipo_esperado)
            self.assertFalse(pacote['aberto'])

            r_open = self.client.post(
                f'/api/jogador/{jogador_id}/pacotes/{pacote["id"]}/abrir'
            )
            self.assertEqual(r_open.status_code, 200)
            open_data = r_open.get_json()
            abertas = open_data['cartasAbertas']
            self.assertEqual(len(abertas), qtd_esperada)

            cont_rar = Counter(c['raridade'] for c in abertas)
            for rar, esperado in metas_esperadas.items():
                self.assertEqual(
                    cont_rar.get(rar, 0),
                    esperado,
                    f'Posição {posicao}º ({tipo_esperado}): raridade {rar} deveria ter {esperado}',
                )

            # Garante diversificação máxima: todos os 9 tipos presentes (1 a 2 cartas por categoria)
            cont_tipos = Counter(c['tipo'] for c in abertas)
            self.assertEqual(
                len(cont_tipos),
                9,
                f'Posição {posicao}º ({tipo_esperado}) deveria conter todas as 9 categorias: {dict(cont_tipos)}',
            )
            self.assertLessEqual(
                max(cont_tipos.values()),
                2,
                f'Posição {posicao}º ({tipo_esperado}) excedeu 2 cartas em uma categoria: {dict(cont_tipos)}',
            )

            total_esperado_cartas += qtd_esperada
            self.assertEqual(open_data['totalCartas'], total_esperado_cartas)

    def test_premiacao_pacote_por_cada_estandarte_de_ouro(self):
        res_reg = self.client.post(
            '/api/auth/register',
            json={
                'username': self.test_username,
                'password': 'senha123',
                'nomeExibicao': 'Jogador Estandarte',
            },
        )
        jogador_id = res_reg.get_json()['jogador']['id']

        # Em 11º lugar ganha o pacote 11º/12º + 3 pacotes Estandarte de Ouro (1 especial cada)
        r_conq = self.client.post(
            f'/api/jogador/{jogador_id}/conquistas',
            json={
                'escolaNome': 'Escola Estandarte',
                'posicao': 11,
                'pontuacaoTotal': 385.0,
                'estandartesOuro': 3,
            },
        )
        self.assertEqual(r_conq.status_code, 201)
        data = r_conq.get_json()
        self.assertEqual(data['pacoteGanho']['tipoPacote'], 'premio_11_12')
        pacotes_est = data['pacotesEstandarteGanhos']
        self.assertEqual(len(pacotes_est), 3)

        total_cartas = 0
        for pac in pacotes_est:
            self.assertEqual(pac['tipoPacote'], 'premio_estandarte')
            r_open = self.client.post(f'/api/jogador/{jogador_id}/pacotes/{pac["id"]}/abrir')
            self.assertEqual(r_open.status_code, 200)
            open_data = r_open.get_json()
            abertas = open_data['cartasAbertas']
            self.assertEqual(len(abertas), 1)

            cont_rar = Counter(c['raridade'] for c in abertas)
            self.assertEqual(cont_rar['especial'], 1)
            self.assertEqual(cont_rar.get('ouro', 0), 0)
            self.assertEqual(cont_rar.get('bronze', 0), 0)
            self.assertEqual(cont_rar.get('prata', 0), 0)

            total_cartas += 1
            self.assertEqual(open_data['totalCartas'], total_cartas)


    def test_cartas_especiais_exclusivas_de_dme_nunca_saem_em_pacotes(self):
        from services.pacote_service import sortear_pacote_premiacao
        from services.troca_service import obter_cartas_exclusivas_dme

        with self.app.app_context():
            exclusivas = obter_cartas_exclusivas_dme()
            self.assertGreaterEqual(len(exclusivas), 4)

            for _ in range(100):
                for tipo_pacote in ('premio_estandarte', 'premio_1'):
                    cartas = sortear_pacote_premiacao(tipo_pacote)
                    for c in cartas:
                        chave = (c['tipo'], int(c['id']))
                        self.assertNotIn(
                            chave,
                            exclusivas,
                            f'Carta exclusiva de DME saiu no pacote {tipo_pacote}: {c["nome"]} ({chave})',
                        )


    def test_carta_especial_uso_unico_removida_apos_1_desfile(self):
        res_reg = self.client.post(
            '/api/auth/register',
            json={
                'username': self.test_username,
                'password': 'senha123',
                'nomeExibicao': 'Jogador Especial',
            },
        )
        jogador_id = res_reg.get_json()['jogador']['id']

        # Ganha 1 pacote Estandarte de Ouro (1 carta Especial) e abre
        r_conq = self.client.post(
            f'/api/jogador/{jogador_id}/conquistas',
            json={
                'escolaNome': 'Escola Especial',
                'posicao': 11,
                'pontuacaoTotal': 380.0,
                'estandartesOuro': 1,
            },
        )
        pacote_est = r_conq.get_json()['pacotesEstandarteGanhos'][0]
        r_open = self.client.post(f'/api/jogador/{jogador_id}/pacotes/{pacote_est["id"]}/abrir')
        self.assertEqual(r_open.status_code, 200)
        carta_esp = r_open.get_json()['cartas'][0]
        self.assertEqual(carta_esp['raridade'], 'especial')
        self.assertEqual(carta_esp['usosMaximos'], 1)
        self.assertEqual(carta_esp['usosRestantes'], 1)

        # Após 1 único desfile, a carta especial é removida permanentemente do depósito
        r_desf = self.client.post(
            f'/api/jogador/{jogador_id}/desfile/consumir',
            json={'instanciaIds': [carta_esp['instanciaId']]},
        )
        self.assertEqual(r_desf.status_code, 200)
        d_data = r_desf.get_json()
        self.assertEqual(len(d_data['cartasRemovidas']), 1)
        self.assertEqual(d_data['cartasRemovidas'][0]['instanciaId'], carta_esp['instanciaId'])
        self.assertEqual(d_data['totalCartas'], 0)


    def test_acesso_especial_e_rebaixamento_em_11_ou_12_lugar(self):
        res_reg = self.client.post(
            '/api/auth/register',
            json={
                'username': self.test_username,
                'password': 'senha123',
                'nomeExibicao': 'Jogador Acesso Especial',
            },
        )
        jogador_id = res_reg.get_json()['jogador']['id']

        # 1. Começa no Grupo de Acesso; 1º lugar sobe para o Grupo Especial
        r1 = self.client.post(
            f'/api/jogador/{jogador_id}/conquistas',
            json={'escolaNome': 'Portela', 'posicao': 1, 'pontuacaoTotal': 399.5, 'estandartesOuro': 0},
        ).get_json()
        self.assertEqual(r1['conquista']['divisao'], 'grupo_acesso')
        self.assertTrue(r1['subiuGrupoEspecial'])
        self.assertFalse(r1['rebaixadoAcesso'])
        self.assertEqual(r1['resumoConquistas']['divisao'], 'grupo_especial')

        # 2. 5º lugar no Grupo Especial mantém no Grupo Especial
        r2 = self.client.post(
            f'/api/jogador/{jogador_id}/conquistas',
            json={'escolaNome': 'Portela', 'posicao': 5, 'pontuacaoTotal': 396.0, 'estandartesOuro': 0},
        ).get_json()
        self.assertEqual(r2['conquista']['divisao'], 'grupo_especial')
        self.assertFalse(r2['subiuGrupoEspecial'])
        self.assertFalse(r2['rebaixadoAcesso'])
        self.assertEqual(r2['resumoConquistas']['divisao'], 'grupo_especial')

        # 3. 11º lugar no Grupo Especial rebaixa de volta para o Grupo de Acesso
        r3 = self.client.post(
            f'/api/jogador/{jogador_id}/conquistas',
            json={'escolaNome': 'Portela', 'posicao': 11, 'pontuacaoTotal': 390.0, 'estandartesOuro': 0},
        ).get_json()
        self.assertEqual(r3['conquista']['divisao'], 'grupo_especial')
        self.assertFalse(r3['subiuGrupoEspecial'])
        self.assertTrue(r3['rebaixadoAcesso'])
        self.assertEqual(r3['resumoConquistas']['divisao'], 'grupo_acesso')

        # 4. 1º lugar no Grupo de Acesso sobe novamente para o Grupo Especial
        r4 = self.client.post(
            f'/api/jogador/{jogador_id}/conquistas',
            json={'escolaNome': 'Portela', 'posicao': 1, 'pontuacaoTotal': 399.8, 'estandartesOuro': 0},
        ).get_json()
        self.assertEqual(r4['conquista']['divisao'], 'grupo_acesso')
        self.assertTrue(r4['subiuGrupoEspecial'])
        self.assertFalse(r4['rebaixadoAcesso'])
        self.assertEqual(r4['resumoConquistas']['divisao'], 'grupo_especial')

    def test_reset_progresso_jogador_limpa_cartas_e_historico_e_recria_pacote_inicial(self):
        r_reg = self.client.post(
            '/api/auth/register',
            json={'username': 'resetavel', 'password': '1234', 'nomeExibicao': 'Teste Reset'},
        )
        jogador_id = r_reg.get_json()['jogador']['id']

        # Abre pacote inicial (ganha 19 cartas) e registra conquista no histórico
        r_open = self.client.post(f'/api/jogador/{jogador_id}/pacotes/abrir-inicial')
        self.assertEqual(r_open.status_code, 200)
        self.assertEqual(r_open.get_json()['totalCartas'], 19)

        r_conq = self.client.post(
            f'/api/jogador/{jogador_id}/conquistas',
            json={'escolaNome': 'Portela', 'posicao': 1, 'pontuacaoTotal': 399.5, 'estandartesOuro': 2},
        )
        self.assertEqual(r_conq.status_code, 201)
        self.assertEqual(r_conq.get_json()['resumoConquistas']['totalDesfiles'], 1)
        self.assertEqual(r_conq.get_json()['resumoConquistas']['divisao'], 'grupo_especial')

        # Executa o reset
        r_reset = self.client.post(f'/api/jogador/{jogador_id}/reset')
        self.assertEqual(r_reset.status_code, 200)
        reset_data = r_reset.get_json()

        self.assertEqual(reset_data['totalCartas'], 0)
        self.assertEqual(reset_data['cartas'], [])
        self.assertEqual(reset_data['conquistas'], [])
        self.assertEqual(reset_data['resumoConquistas']['totalDesfiles'], 0)
        self.assertEqual(reset_data['resumoConquistas']['titulos'], 0)
        self.assertIsNone(reset_data['resumoConquistas']['melhorPosicao'])
        self.assertEqual(reset_data['resumoConquistas']['totalEstandartesOuro'], 0)
        self.assertEqual(reset_data['resumoConquistas']['divisao'], 'grupo_acesso')
        self.assertFalse(reset_data['jogador']['pacoteInicialAberto'])
        self.assertEqual(reset_data['pacotesPendentes'], 1)
        self.assertEqual(len(reset_data['pacotes']), 1)
        self.assertEqual(reset_data['pacotes'][0]['tipoPacote'], 'inicial')
        self.assertFalse(reset_data['pacotes'][0]['aberto'])

        # Jogador inexistente retorna 404
        r_404 = self.client.post('/api/jogador/999999/reset')
        self.assertEqual(r_404.status_code, 404)


if __name__ == '__main__':
    unittest.main()
