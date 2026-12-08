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


if __name__ == '__main__':
    unittest.main()
