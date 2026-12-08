import os
import sys
import unittest

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from flask import Flask
from models import (
    db,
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
from services.cartas_config import (
    TIPOS_CARTAS_CONFIG,
    serializar_carta,
    obter_slots_metadata,
    obter_catalogo_cartas,
)
from services.sorteio_service import sortear_inventario_jogador
from services.maquina_service import sortear_decks_maquina


class TestServices(unittest.TestCase):
    def setUp(self):
        self.app = Flask(__name__)
        self.app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
        self.app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
        self.app.config['TESTING'] = True
        db.init_app(self.app)
        self.ctx = self.app.app_context()
        self.ctx.push()
        db.create_all()
        self._seed_test_cards()

    def tearDown(self):
        db.session.remove()
        db.drop_all()
        self.ctx.pop()

    def _seed_test_cards(self):
        escolas = []
        nomes_escolas = [
            'Mangueira', 'Salgueiro', 'Portela', 'Beija-Flor',
            'Imperatriz', 'Viradouro', 'Grande Rio', 'Tijuca',
            'Vila Isabel', 'Mocidade', 'União da Ilha', 'Tuiuti',
        ]
        for nome in nomes_escolas:
            e = CartaEscola(nomeCarta=nome, estilo='clássico', estilo2='pomposo')
            escolas.append(e)
        db.session.add_all(escolas)
        db.session.commit()

        for i in range(6):
            rar = 'especial' if i == 0 else ('ouro' if i == 1 else 'prata')
            db.session.add(CartaCarnavalesco(
                nome=f'Carnavalesco {i}', Geral=80 + i,
                estilo='clássico', estilo2='pomposo', estilo3='fantasioso',
                raridade=rar,
                escolas=[escolas[i]],
            ))
            db.session.add(CartaEnredo(
                nome=f'Enredo {i}', estilo='clássico', estilo2='fantasioso',
                escola=escolas[i].nomeCarta, raridade=rar,
            ))
            db.session.add(CartaSamba(
                nome=f'Samba {i}', estilo='lírico',
                escola=escolas[i].nomeCarta, raridade=rar,
            ))
            db.session.add(CartaInterprete(
                nome=f'Interprete {i}', Geral=80 + i, estilo='lírico',
                raridade=rar, escolas=[escolas[i]],
            ))
            db.session.add(CartaCoreografo(
                nome=f'Coreografo {i}', Geral=79 + i,
                raridade=rar, escolas=[escolas[i]],
            ))
            db.session.add(CartaMestreBateria(
                nome=f'Mestre {i}', Geral=81 + i,
                raridade=rar, escolas=[escolas[i]],
            ))
            db.session.add(CartaDiretorCarnaval(
                nome=f'Diretor {i}', Geral=78 + i,
                raridade=rar, escolas=[escolas[i]],
            ))
            db.session.add(CartaCasalMSPB(
                nome=f'Casal {i}', Geral=82 + i,
                raridade=rar, escolas=[escolas[i]],
            ))
        db.session.commit()

    def test_obter_slots_metadata(self):
        slots = obter_slots_metadata()
        self.assertEqual(len(slots), 9)
        self.assertEqual(slots[0]['tipo'], 'escola')
        self.assertFalse(slots[0]['isProfissional'])
        self.assertEqual(slots[1]['tipo'], 'carnavalesco')
        self.assertTrue(slots[1]['isProfissional'])

    def test_serializar_carta_e_catalogo(self):
        catalogo = obter_catalogo_cartas()
        self.assertEqual(len(catalogo), 9)
        self.assertEqual(len(catalogo['escola']), 12)
        self.assertEqual(len(catalogo['carnavalesco']), 6)

        primeira_escola = catalogo['escola'][0]
        self.assertTrue(primeira_escola['uid'].startswith('escola_'))
        self.assertEqual(primeira_escola['tipo'], 'escola')
        self.assertIn('raridade', primeira_escola)

        primeiro_carn = catalogo['carnavalesco'][0]
        self.assertEqual(primeiro_carn['raridade'], 'especial')

    def test_sortear_inventario_jogador_padrao_5_por_tipo(self):
        resultado = sortear_inventario_jogador()
        self.assertEqual(resultado['totalCards'], 45)
        self.assertEqual(len(resultado['inventory']), 45)
        self.assertEqual(len(resultado['slots']), 9)

        por_tipo = {}
        for carta in resultado['inventory']:
            por_tipo[carta['tipo']] = por_tipo.get(carta['tipo'], 0) + 1
        for cfg in TIPOS_CARTAS_CONFIG:
            self.assertEqual(por_tipo[cfg['tipo']], 5)

    def test_sortear_decks_maquina_exclui_escola_jogador_e_limita_especial(self):
        deck_jogador = {'escola': {'nome': 'Mangueira'}}
        decks_cpu = sortear_decks_maquina(deck_jogador=deck_jogador, qtd_escolas=11)

        self.assertEqual(len(decks_cpu), 11)
        nomes_cpu = [d['escolaNome'] for d in decks_cpu]
        self.assertNotIn('Mangueira', nomes_cpu)
        self.assertEqual(len(set(nomes_cpu)), 11)

        for participante in decks_cpu:
            self.assertFalse(participante['isPlayer'])
            self.assertIn('synergy', participante)
            self.assertEqual(len(participante['deck']), 9)
            especiais = 0
            for slot_tipo, carta in participante['deck'].items():
                self.assertIsNotNone(carta, f'Slot {slot_tipo} não deveria ser None')
                if (carta.get('raridade') or '').lower() == 'especial':
                    especiais += 1
            self.assertLessEqual(especiais, 1, 'Deck da máquina não pode ter mais de 1 carta especial')


if __name__ == '__main__':
    unittest.main()
