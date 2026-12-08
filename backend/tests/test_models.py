import os
import sys
import unittest
from sqlalchemy.exc import IntegrityError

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


class TestModels(unittest.TestCase):
    def setUp(self):
        self.app = Flask(__name__)
        self.app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
        self.app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
        self.app.config['TESTING'] = True
        db.init_app(self.app)
        self.ctx = self.app.app_context()
        self.ctx.push()
        db.create_all()

    def tearDown(self):
        db.session.remove()
        db.drop_all()
        self.ctx.pop()

    def test_item_creation_and_to_dict(self):
        item = Item(title='Teste Item', description='Descrição teste', status='active')
        db.session.add(item)
        db.session.commit()

        d = item.to_dict()
        self.assertIsNotNone(d['id'])
        self.assertEqual(d['title'], 'Teste Item')
        self.assertEqual(d['description'], 'Descrição teste')
        self.assertEqual(d['status'], 'active')
        self.assertIsNotNone(d['created_at'])

    def test_carta_escola_creation_and_constraints(self):
        escola = CartaEscola(
            nomeCarta='Estação Primeira de Mangueira',
            estilo='clássico',
            estilo2='irreverente e pomposo',
            raridade='lendária',
        )
        db.session.add(escola)
        db.session.commit()

        self.assertEqual(escola.to_dict(), {
            'id': escola.id,
            'nomeCarta': 'Estação Primeira de Mangueira',
            'estilo': 'clássico',
            'estilo2': 'irreverente e pomposo',
            'raridade': 'lendária',
        })

        # Testa violação de CheckConstraint em estilo
        escola_invalida = CartaEscola(
            nomeCarta='Escola Inválida',
            estilo='futurista',
            estilo2='pomposo',
        )
        db.session.add(escola_invalida)
        with self.assertRaises(IntegrityError):
            db.session.commit()
        db.session.rollback()

    def test_carta_carnavalesco_and_many_to_many_escolas(self):
        mangueira = CartaEscola(nomeCarta='Mangueira', estilo='clássico', estilo2='pomposo')
        viradouro = CartaEscola(nomeCarta='Viradouro', estilo='moderno', estilo2='pomposo')
        db.session.add_all([mangueira, viradouro])
        db.session.commit()

        carnavalesco = CartaCarnavalesco(
            nome='Leandro Vieira',
            Geral=84,
            estilo='clássico',
            estilo2='pomposo',
            estilo3='fantasioso',
            escolas=[mangueira, viradouro],
        )
        db.session.add(carnavalesco)
        db.session.commit()

        d = carnavalesco.to_dict()
        self.assertEqual(d['nome'], 'Leandro Vieira')
        self.assertEqual(d['Geral'], 84)
        self.assertEqual(d['estilo'], 'clássico')
        self.assertEqual(d['estilo2'], 'pomposo')
        self.assertEqual(d['estilo3'], 'fantasioso')
        self.assertEqual(set(d['escolas']), {'Mangueira', 'Viradouro'})

    def test_carta_enredo_and_samba_to_dict_and_constraints(self):
        enredo = CartaEnredo(
            nome='História pra Ninar Gente Grande',
            estilo='moderno',
            estilo2='objetivo',
            escola='Estação Primeira de Mangueira',
        )
        samba = CartaSamba(
            nome='Brasil com Z é pra Cabra da Peste',
            estilo='oba-oba',
            escola='Estação Primeira de Mangueira',
        )
        db.session.add_all([enredo, samba])
        db.session.commit()

        self.assertEqual(enredo.to_dict()['nome'], 'História pra Ninar Gente Grande')
        self.assertEqual(enredo.to_dict()['estilo2'], 'objetivo')
        self.assertEqual(samba.to_dict()['estilo'], 'oba-oba')

        samba_invalido = CartaSamba(nome='Samba Inválido', estilo='rock', escola='Mangueira')
        db.session.add(samba_invalido)
        with self.assertRaises(IntegrityError):
            db.session.commit()
        db.session.rollback()

    def test_demais_profissionais_models_and_relationships(self):
        escola = CartaEscola(nomeCarta='Portela', estilo='clássico', estilo2='pomposo')
        db.session.add(escola)
        db.session.commit()

        interprete = CartaInterprete(nome='Gilsinho', Geral=85, estilo='oba-oba', raridade='ouro', escolas=[escola])
        coreografo = CartaCoreografo(nome='Patrick Carvalho', Geral=81, raridade='prata', escolas=[escola])
        mestre = CartaMestreBateria(nome='Mestre Nilo Sérgio', Geral=86, raridade='ouro', escolas=[escola])
        diretor = CartaDiretorCarnaval(nome='Junior Schall', Geral=83, raridade='bronze', escolas=[escola])
        casal = CartaCasalMSPB(nome='Marlon e Lucinha', Geral=85, raridade='especial', escolas=[escola])

        db.session.add_all([interprete, coreografo, mestre, diretor, casal])
        db.session.commit()

        self.assertEqual(interprete.to_dict()['escolas'], ['Portela'])
        self.assertEqual(interprete.to_dict()['raridade'], 'ouro')
        self.assertEqual(coreografo.to_dict()['Geral'], 81)
        self.assertEqual(coreografo.to_dict()['raridade'], 'prata')
        self.assertEqual(mestre.to_dict()['Geral'], 86)
        self.assertEqual(mestre.to_dict()['raridade'], 'ouro')
        self.assertEqual(diretor.to_dict()['Geral'], 83)
        self.assertEqual(diretor.to_dict()['raridade'], 'bronze')
        self.assertEqual(casal.to_dict()['Geral'], 85)
        self.assertEqual(casal.to_dict()['raridade'], 'especial')


if __name__ == '__main__':
    unittest.main()
