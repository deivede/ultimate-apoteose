import os
import sys
import unittest

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from services.sinergia_service import (
    normalize_str,
    match_style,
    get_card_schools,
    is_carta_especial,
    calcular_bonus_carta,
    calcular_sinergias_deck,
)


class TestSinergiaService(unittest.TestCase):
    def test_normalize_str(self):
        self.assertEqual(normalize_str('  Clássico '), 'classico')
        self.assertEqual(normalize_str('Estação Primeira de Mangueira'), 'estacao primeira de mangueira')
        self.assertEqual(normalize_str(None), '')
        self.assertEqual(normalize_str(''), '')

    def test_match_style(self):
        self.assertTrue(match_style('clássico', 'Classico'))
        self.assertTrue(match_style('moderno e clássico', 'clássico'))
        self.assertTrue(match_style('irreverente e pomposo', 'irreverente'))
        self.assertFalse(match_style('moderno', 'clássico'))
        self.assertFalse(match_style(None, 'clássico'))
        self.assertFalse(match_style('clássico', ''))

    def test_get_card_schools(self):
        self.assertEqual(get_card_schools(None), [])
        self.assertEqual(
            get_card_schools({'tipo': 'escola', 'nome': 'Portela'}),
            ['Portela'],
        )
        self.assertEqual(
            get_card_schools({'tipo': 'enredo', 'escola': 'Mangueira'}),
            ['Mangueira'],
        )
        self.assertEqual(
            get_card_schools({'tipo': 'samba', 'escola': 'Salgueiro'}),
            ['Salgueiro'],
        )
        self.assertEqual(
            get_card_schools({'tipo': 'carnavalesco', 'escolas': ['Portela', 'Viradouro']}),
            ['Portela', 'Viradouro'],
        )

    def test_calcular_bonus_carta_sem_geral(self):
        escola = {'uid': 'escola_1', 'tipo': 'escola', 'nome': 'Mangueira', 'geral': None}
        self.assertIsNone(calcular_bonus_carta(escola, {'escola': escola}))
        self.assertIsNone(calcular_bonus_carta(None, {}))

    def test_calcular_bonus_carnavalesco_completo(self):
        deck = {
            'escola': {
                'uid': 'escola_1',
                'tipo': 'escola',
                'tipoLabel': 'Escola',
                'nome': 'Mangueira',
                'estilo': 'moderno e clássico',
                'estilo2': 'irreverente e pomposo',
            },
            'carnavalesco': {
                'uid': 'carnavalesco_1',
                'tipo': 'carnavalesco',
                'tipoLabel': 'Carnavalesco',
                'nome': 'Leandro Vieira',
                'geral': 84,
                'estilo': 'clássico',
                'estilo2': 'pomposo',
                'estilo3': 'fantasioso',
                'escolas': ['Mangueira'],
            },
            'enredo': {
                'uid': 'enredo_1',
                'tipo': 'enredo',
                'tipoLabel': 'Enredo',
                'nome': 'Enredo Teste',
                'estilo': 'clássico',
                'estilo2': 'fantasioso',
                'escola': 'Mangueira',
            },
            'samba': {
                'uid': 'samba_1',
                'tipo': 'samba',
                'tipoLabel': 'Samba-Enredo',
                'nome': 'Samba Teste',
                'estilo': 'lírico',
                'escola': 'Mangueira',
            },
        }

        res = calcular_bonus_carta(deck['carnavalesco'], deck)
        # Bônus de escola: Escola (+1) + Enredo (+1). Samba NÃO bonifica carnavalesco!
        self.assertEqual(len(res['schoolBonuses']), 2)
        # Bônus de estilo: 2 com Escola (estilo + estilo2) + 2 com Enredo (estilo + estilo3/estilo2) = 4
        self.assertEqual(len(res['styleBonuses']), 4)
        self.assertEqual(res['bonusTotal'], 6)
        self.assertEqual(res['finalGeral'], 90)

    def test_restricoes_samba_e_enredo_com_interprete_e_outros(self):
        deck = {
            'enredo': {
                'uid': 'enredo_1',
                'tipo': 'enredo',
                'tipoLabel': 'Enredo',
                'nome': 'Enredo Mangueira',
                'escola': 'Mangueira',
            },
            'samba': {
                'uid': 'samba_1',
                'tipo': 'samba',
                'tipoLabel': 'Samba-Enredo',
                'nome': 'Samba Mangueira',
                'estilo': 'oba-oba',
                'escola': 'Mangueira',
            },
            'interprete': {
                'uid': 'interprete_1',
                'tipo': 'interprete',
                'tipoLabel': 'Intérprete',
                'nome': 'Marquinhos Art Samba',
                'geral': 82,
                'estilo': 'oba-oba',
                'escolas': ['Mangueira'],
            },
            'mestre_bateria': {
                'uid': 'mestre_1',
                'tipo': 'mestre_bateria',
                'tipoLabel': 'Mestre de Bateria',
                'nome': 'Mestre Wesley',
                'geral': 80,
                'escolas': ['Mangueira'],
            },
        }

        # Intérprete recebe bônus de escola de Samba (+1) e Mestre (+1), mas NÃO de Enredo.
        # Além disso, recebe +1 pelo estilo "oba-oba" com o Samba.
        res_int = calcular_bonus_carta(deck['interprete'], deck)
        self.assertEqual(len(res_int['schoolBonuses']), 2)
        self.assertEqual(len(res_int['styleBonuses']), 1)
        self.assertEqual(res_int['bonusTotal'], 3)
        self.assertEqual(res_int['finalGeral'], 85)

        # Mestre de Bateria recebe bônus de escola apenas do Intérprete (+1), pois Samba e Enredo têm restrição.
        res_mestre = calcular_bonus_carta(deck['mestre_bateria'], deck)
        self.assertEqual(len(res_mestre['schoolBonuses']), 1)
        self.assertEqual(res_mestre['bonusTotal'], 1)
        self.assertEqual(res_mestre['finalGeral'], 81)

    def test_calcular_sinergias_deck(self):
        self.assertEqual(calcular_sinergias_deck(None), {'cards': {}, 'totalSynergyPoints': 0})

        deck = {
            'escola': {
                'uid': 'escola_1',
                'tipo': 'escola',
                'tipoLabel': 'Escola',
                'nome': 'Portela',
            },
            'coreografo': {
                'uid': 'coreografo_1',
                'tipo': 'coreografo',
                'tipoLabel': 'Coreógrafo',
                'nome': 'Coreógrafo Portela',
                'geral': 80,
                'escolas': ['Portela'],
            },
        }
        resultado = calcular_sinergias_deck(deck)
        self.assertEqual(resultado['totalSynergyPoints'], 1)
        self.assertIn('coreografo_1', resultado['cards'])
        self.assertEqual(resultado['cards']['coreografo_1']['finalGeral'], 81)

    def test_limite_maximo_geral_100(self):
        """Garante que o Geral final da carta nunca ultrapasse 100 após as somas de sinergia."""
        deck = {
            'escola': {
                'uid': 'escola_1',
                'tipo': 'escola',
                'tipoLabel': 'Escola',
                'nome': 'Mangueira',
                'estilo': 'moderno',
                'estilo2': 'pomposo',
            },
            'enredo': {
                'uid': 'enredo_1',
                'tipo': 'enredo',
                'tipoLabel': 'Enredo',
                'nome': 'Enredo Especial',
                'escola': 'Mangueira',
                'estilo': 'moderno',
                'estilo2': 'fantasioso',
                'raridade': 'especial',
            },
            'carnavalesco': {
                'uid': 'carn_97',
                'tipo': 'carnavalesco',
                'tipoLabel': 'Carnavalesco',
                'nome': 'Carnavalesco Topo',
                'geral': 97,
                'estilo': 'moderno',
                'estilo2': 'pomposo',
                'estilo3': 'fantasioso',
                'escolas': ['Mangueira'],
            },
            'coreografo': {
                'uid': 'cor_1',
                'tipo': 'coreografo',
                'tipoLabel': 'Coreógrafo',
                'nome': 'Coreógrafo Mangueira',
                'geral': 80,
                'escolas': ['Mangueira'],
                'raridade': 'especial',
            },
        }
        # Sem teto, carn_97 somaria 97 + 1 (escola) + 2 (enredo especial) + 2 (coreografo especial) + 2 (estilo escola) + 4 (estilo enredo especial) = 108.
        # Com o teto, para exatamente em 100 (bônus efetivo = 3).
        res = calcular_bonus_carta(deck['carnavalesco'], deck)
        self.assertEqual(res['baseGeral'], 97)
        self.assertEqual(res['finalGeral'], 100)
        self.assertEqual(res['bonusTotal'], 3)

    def test_is_carta_especial(self):
        self.assertTrue(is_carta_especial({'raridade': 'especial'}))
        self.assertTrue(is_carta_especial({'raridade': ' Especial '}))
        self.assertFalse(is_carta_especial({'raridade': 'ouro'}))
        self.assertFalse(is_carta_especial({'raridade': None}))
        self.assertFalse(is_carta_especial(None))

    def test_bonus_carta_especial_escola_e_estilo(self):
        """Parceiros especiais dão +2 na sinergia de escola e +2 em cada compatibilidade de estilo."""
        deck = {
            'escola': {
                'uid': 'escola_esp',
                'tipo': 'escola',
                'tipoLabel': 'Escola',
                'nome': 'Mangueira',
                'estilo': 'clássico',
                'estilo2': 'pomposo',
                'raridade': 'especial',
            },
            'carnavalesco': {
                'uid': 'carn_1',
                'tipo': 'carnavalesco',
                'tipoLabel': 'Carnavalesco',
                'nome': 'Carnavalesco Teste',
                'geral': 80,
                'estilo': 'clássico',
                'estilo2': 'pomposo',
                'estilo3': 'fantasioso',
                'escolas': ['Mangueira'],
            },
            'samba': {
                'uid': 'samba_esp',
                'tipo': 'samba',
                'tipoLabel': 'Samba-Enredo',
                'nome': 'Samba Especial',
                'estilo': 'lírico',
                'escola': 'Mangueira',
                'raridade': 'especial',
            },
            'interprete': {
                'uid': 'int_1',
                'tipo': 'interprete',
                'tipoLabel': 'Intérprete',
                'nome': 'Intérprete Teste',
                'geral': 80,
                'estilo': 'lírico',
                'escolas': ['Mangueira'],
            },
        }

        res_carn = calcular_bonus_carta(deck['carnavalesco'], deck)
        # Escola especial (+2) + Intérprete comum (+1) = 3 pts de escola
        # Estilo escola (+2) + Estética escola (+2) = 4 pts de estilo
        self.assertEqual(sum(b['points'] for b in res_carn['schoolBonuses']), 3)
        self.assertTrue(any(b['isEspecialBoost'] for b in res_carn['schoolBonuses']))
        self.assertEqual(sum(b['points'] for b in res_carn['styleBonuses']), 4)
        self.assertEqual(res_carn['bonusTotal'], 7)
        self.assertEqual(res_carn['finalGeral'], 87)

        res_int = calcular_bonus_carta(deck['interprete'], deck)
        # Escola especial (+2) + Samba especial (+2) + Carnavalesco comum (+1) = 5 pts de escola
        # Estilo samba especial (+2)
        self.assertEqual(sum(b['points'] for b in res_int['schoolBonuses']), 5)
        self.assertEqual(sum(b['points'] for b in res_int['styleBonuses']), 2)
        self.assertEqual(res_int['bonusTotal'], 7)
        self.assertEqual(res_int['finalGeral'], 87)

    def test_conflitos_estilo_penalizam_menos_um(self):
        """Estilos conflitantes aplicam -1 mesmo quando a carta alvo é especial."""
        deck = {
            'escola': {
                'uid': 'escola_1',
                'tipo': 'escola',
                'tipoLabel': 'Escola',
                'nome': 'Tijuca',
                'estilo': 'moderno',
                'estilo2': 'irreverente',
                'raridade': 'especial',
            },
            'enredo': {
                'uid': 'enredo_1',
                'tipo': 'enredo',
                'tipoLabel': 'Enredo',
                'nome': 'Enredo Moderno',
                'estilo': 'moderno',
                'estilo2': 'objetivo',
                'escola': 'Tijuca',
            },
            'carnavalesco': {
                'uid': 'carn_1',
                'tipo': 'carnavalesco',
                'tipoLabel': 'Carnavalesco',
                'nome': 'Carnavalesco Clássico',
                'geral': 84,
                'estilo': 'clássico',
                'estilo2': 'pomposo',
                'estilo3': 'fantasioso',
                'escolas': [],
            },
            'samba': {
                'uid': 'samba_1',
                'tipo': 'samba',
                'tipoLabel': 'Samba-Enredo',
                'nome': 'Samba Lírico',
                'estilo': 'lírico',
                'escola': 'Tijuca',
                'raridade': 'especial',
            },
            'interprete': {
                'uid': 'int_1',
                'tipo': 'interprete',
                'tipoLabel': 'Intérprete',
                'nome': 'Intérprete Oba-Oba',
                'geral': 82,
                'estilo': 'oba-oba',
                'escolas': [],
            },
        }

        res_carn = calcular_bonus_carta(deck['carnavalesco'], deck)
        # 2 conflitos com Escola (-2) + 2 conflitos com Enredo (-2) = -4
        self.assertEqual(res_carn['bonusTotal'], -4)
        self.assertEqual(res_carn['finalGeral'], 80)
        types_carn = [b['type'] for b in res_carn['styleBonuses']]
        self.assertEqual(types_carn.count('conflito_estilo_escola'), 2)
        self.assertEqual(types_carn.count('conflito_estilo_enredo'), 2)

        res_int = calcular_bonus_carta(deck['interprete'], deck)
        self.assertEqual(res_int['bonusTotal'], -1)
        self.assertEqual(res_int['finalGeral'], 81)
        self.assertEqual(res_int['styleBonuses'][0]['type'], 'conflito_estilo_samba')

    def test_metrica_numerica_estilo_5_posicoes(self):
        """Valida suporte à métrica numérica (-2, -1, 0, 1, 2) incluindo valor 0 (equilibrado)."""
        self.assertTrue(match_style(1, 2))
        self.assertTrue(match_style(-2, -1))
        self.assertTrue(match_style(0, -1))
        self.assertTrue(match_style(1, 0))
        self.assertTrue(match_style(0, 0))
        self.assertFalse(match_style(1, -1))
        self.assertFalse(match_style(-2, 2))

        deck = {
            'escola': {'uid': 'e1', 'tipo': 'escola', 'nome': 'Salgueiro', 'estilo': 0, 'estilo2': 0},
            'carnavalesco': {
                'uid': 'c1', 'tipo': 'carnavalesco', 'nome': 'Carnavalesco Num',
                'geral': 80, 'estilo': -1, 'estilo2': 1, 'estilo3': 1, 'escolas': [],
            },
            'samba': {'uid': 's1', 'tipo': 'samba', 'nome': 'Samba Num', 'estilo': 2},
            'interprete': {
                'uid': 'i1', 'tipo': 'interprete', 'nome': 'Intérprete Num',
                'geral': 80, 'estilo': -2, 'escolas': [],
            },
        }
        res_c = calcular_bonus_carta(deck['carnavalesco'], deck)
        # Escola com 0 em ambos os eixos (equilibrada) dá +2 em cada eixo (+4 total)
        self.assertEqual(res_c['bonusTotal'], 4)
        res_i = calcular_bonus_carta(deck['interprete'], deck)
        # Samba +2 vs Intérprete -2 -> conflito extremo (-3)
        self.assertEqual(res_i['bonusTotal'], -3)
        self.assertEqual(res_i['finalGeral'], 77)

        # Carnavalesco vs Escola + Enredo com intensidades variadas (+2/+2=+3, +1/-2=-2, +2/+1=+2, 0/-1=+2)
        deck_carn = {
            'escola': {'uid': 'e1', 'tipo': 'escola', 'nome': 'Beija-Flor', 'estilo': 2, 'estilo2': -2},
            'enredo': {'uid': 'en1', 'tipo': 'enredo', 'nome': 'Enredo', 'estilo': 1, 'estilo2': 0},
            'carnavalesco': {
                'uid': 'c1', 'tipo': 'carnavalesco', 'nome': 'Carnavalesco',
                'geral': 80, 'estilo': 2, 'estilo2': 1, 'estilo3': -1, 'escolas': [],
            },
        }
        # Escola: estilo (2 vs 2 -> +3) + estilo2 (1 vs -2 -> -2) = +1
        # Enredo: estilo (2 vs 1 -> +2) + estilo3/2 (-1 vs 0 -> +2) = +4
        # Total = +5
        res_carn_5 = calcular_bonus_carta(deck_carn['carnavalesco'], deck_carn)
        self.assertEqual(res_carn_5['bonusTotal'], 5)
        self.assertEqual(res_carn_5['finalGeral'], 85)

    def test_sinergia_interprete_samba_matriz_completa(self):
        """Valida toda a matriz 5x5 de sinergia entre Intérprete e Samba-Enredo."""
        casos = [
            # Mesmo polo positivo
            (1, 1, 1),
            (2, 1, 2),
            (1, 2, 2),
            (2, 2, 3),
            # Mesmo polo negativo
            (-1, -1, 1),
            (-2, -1, 2),
            (-1, -2, 2),
            (-2, -2, 3),
            # Equilibrado (0) em qualquer uma das cartas -> sempre +2
            (0, -2, 2),
            (0, -1, 2),
            (0, 0, 2),
            (0, 1, 2),
            (0, 2, 2),
            (-2, 0, 2),
            (-1, 0, 2),
            (1, 0, 2),
            (2, 0, 2),
            # Polos opostos (conflito)
            (1, -1, -1),
            (-1, 1, -1),
            (2, -1, -2),
            (-1, 2, -2),
            (-2, 1, -2),
            (1, -2, -2),
            (2, -2, -3),
            (-2, 2, -3),
        ]
        for est_int, est_samba, esperado in casos:
            deck = {
                'samba': {'uid': 's1', 'tipo': 'samba', 'nome': 'Samba', 'estilo': est_samba},
                'interprete': {
                    'uid': 'i1', 'tipo': 'interprete', 'nome': 'Intérprete',
                    'geral': 80, 'estilo': est_int, 'escolas': [],
                },
            }
            res = calcular_bonus_carta(deck['interprete'], deck)
            self.assertEqual(
                res['bonusTotal'],
                esperado,
                f'Falha para interprete={est_int}, samba={est_samba}',
            )
            self.assertEqual(res['finalGeral'], 80 + esperado)

        # Samba especial soma +1 extra apenas quando há sinergia positiva
        deck_esp_ok = {
            'samba': {'uid': 's1', 'tipo': 'samba', 'nome': 'Samba Esp', 'estilo': 2, 'raridade': 'especial'},
            'interprete': {'uid': 'i1', 'tipo': 'interprete', 'nome': 'Int', 'geral': 80, 'estilo': 2, 'escolas': []},
        }
        self.assertEqual(calcular_bonus_carta(deck_esp_ok['interprete'], deck_esp_ok)['bonusTotal'], 4)

        deck_esp_err = {
            'samba': {'uid': 's1', 'tipo': 'samba', 'nome': 'Samba Esp', 'estilo': 2, 'raridade': 'especial'},
            'interprete': {'uid': 'i1', 'tipo': 'interprete', 'nome': 'Int', 'geral': 80, 'estilo': -2, 'escolas': []},
        }
        self.assertEqual(calcular_bonus_carta(deck_esp_err['interprete'], deck_esp_err)['bonusTotal'], -3)


if __name__ == '__main__':
    unittest.main()
