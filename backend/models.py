from datetime import datetime, timezone
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class Item(db.Model):
    __tablename__ = 'items'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    title = db.Column(db.String(120), nullable=False)
    description = db.Column(db.Text, nullable=True)
    status = db.Column(db.String(50), default='active', nullable=False)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'status': self.status,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }


# ==================== TABELAS DE JUNÇÃO N:N ====================

def _criar_tabela_juncao_escola(nome_tabela, col_fk, fk_target):
    return db.Table(
        nome_tabela,
        db.Column(col_fk, db.Integer, db.ForeignKey(fk_target), primary_key=True),
        db.Column('escola_id', db.Integer, db.ForeignKey('CartaEscola.id'), primary_key=True),
    )


carnavalesco_escolas = _criar_tabela_juncao_escola('CarnavalescoEscolas', 'carnavalesco_id', 'CartaCarnavalesco.id')
interprete_escolas = _criar_tabela_juncao_escola('InterpreteEscolas', 'interprete_id', 'CartaInterprete.id')
coreografo_escolas = _criar_tabela_juncao_escola('CoreografoEscolas', 'coreografo_id', 'CartaCoreografo.id')
mestre_bateria_escolas = _criar_tabela_juncao_escola('MestreBateriaEscolas', 'mestre_id', 'CartaMestreBateria.id')
diretor_carnaval_escolas = _criar_tabela_juncao_escola('DiretorCarnavalEscolas', 'diretor_id', 'CartaDiretorCarnaval.id')
casal_mspb_escolas = _criar_tabela_juncao_escola('CasalMSPBEscolas', 'casal_id', 'CartaCasalMSPB.id')


# ==================== MIXIN BASE PARA PROFISSIONAIS ====================

class ProfissionalBaseMixin:
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    nome = db.Column(db.String(150), nullable=False)
    Geral = db.Column(db.Integer, nullable=True)

    def to_dict(self):
        return {
            'id': self.id,
            'nome': self.nome,
            'Geral': self.Geral,
            'escolas': [e.nomeCarta for e in self.escolas],
        }


# ==================== MODELOS ====================

class CartaEscola(db.Model):
    __tablename__ = 'CartaEscola'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    nomeCarta = db.Column(db.String(150), nullable=False)
    estilo = db.Column(db.String(30), nullable=True)
    estilo2 = db.Column(db.String(40), nullable=True)
    raridade = db.Column(db.String(30), nullable=True)

    __table_args__ = (
        db.CheckConstraint("estilo IN ('moderno', 'clássico', 'moderno e clássico')", name='check_estilo_escola'),
        db.CheckConstraint("estilo2 IN ('pomposo', 'irreverente', 'irreverente e pomposo', 'pomposo e irreverente')", name='check_estilo2_escola'),
    )

    def to_dict(self):
        return {
            'id': self.id,
            'nomeCarta': self.nomeCarta,
            'estilo': self.estilo,
            'estilo2': self.estilo2,
            'raridade': self.raridade
        }


class CartaCarnavalesco(ProfissionalBaseMixin, db.Model):
    __tablename__ = 'CartaCarnavalesco'

    estilo = db.Column(db.String(20), nullable=True)
    estilo2 = db.Column(db.String(30), nullable=True)
    estilo3 = db.Column(db.String(30), nullable=True)
    raridade = db.Column(db.String(30), nullable=True)

    __table_args__ = (
        db.CheckConstraint("estilo IN ('moderno', 'clássico')", name='check_estilo_carnavalesco'),
        db.CheckConstraint("estilo2 IN ('irreverente', 'pomposo')", name='check_estilo2_carnavalesco'),
        db.CheckConstraint("estilo3 IN ('fantasioso', 'objetivo')", name='check_estilo3_carnavalesco'),
    )

    escolas = db.relationship('CartaEscola', secondary=carnavalesco_escolas, lazy='subquery',
                              backref=db.backref('carnavalescos', lazy=True))

    def to_dict(self):
        data = super().to_dict()
        data.update({
            'estilo': self.estilo,
            'estilo2': self.estilo2,
            'estilo3': self.estilo3,
            'raridade': self.raridade,
        })
        return data


class CartaEnredo(db.Model):
    __tablename__ = 'CartaEnredo'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    nome = db.Column(db.String(255), nullable=False)
    estilo = db.Column(db.String(20), nullable=True)
    estilo2 = db.Column(db.String(20), nullable=True)
    escola = db.Column(db.String(150), nullable=True)
    raridade = db.Column(db.String(30), nullable=True)

    __table_args__ = (
        db.CheckConstraint("estilo IN ('clássico', 'moderno')", name='check_estilo_enredo'),
        db.CheckConstraint("estilo2 IN ('fantasioso', 'objetivo')", name='check_estilo2_enredo'),
    )

    def to_dict(self):
        return {
            'id': self.id,
            'nome': self.nome,
            'estilo': self.estilo,
            'estilo2': self.estilo2,
            'escola': self.escola,
            'raridade': self.raridade
        }


class CartaSamba(db.Model):
    __tablename__ = 'CartaSamba'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    nome = db.Column(db.String(255), nullable=False)
    estilo = db.Column(db.String(30), nullable=True)
    escola = db.Column(db.String(150), nullable=True)
    raridade = db.Column(db.String(30), nullable=True)

    __table_args__ = (
        db.CheckConstraint("estilo IN ('lírico', 'oba-oba')", name='check_estilo_samba'),
    )

    def to_dict(self):
        return {
            'id': self.id,
            'nome': self.nome,
            'estilo': self.estilo,
            'escola': self.escola,
            'raridade': self.raridade
        }


class CartaInterprete(ProfissionalBaseMixin, db.Model):
    __tablename__ = 'CartaInterprete'

    estilo = db.Column(db.String(30), nullable=True)
    raridade = db.Column(db.String(30), nullable=True)

    __table_args__ = (
        db.CheckConstraint("estilo IN ('oba-oba', 'lírico')", name='check_estilo_interprete'),
    )

    escolas = db.relationship('CartaEscola', secondary=interprete_escolas, lazy='subquery',
                              backref=db.backref('interpretes', lazy=True))

    def to_dict(self):
        data = super().to_dict()
        data.update({
            'estilo': self.estilo,
            'raridade': self.raridade
        })
        return data


class CartaCoreografo(ProfissionalBaseMixin, db.Model):
    __tablename__ = 'CartaCoreografo'

    raridade = db.Column(db.String(30), nullable=True)

    escolas = db.relationship('CartaEscola', secondary=coreografo_escolas, lazy='subquery',
                              backref=db.backref('coreografos', lazy=True))

    def to_dict(self):
        data = super().to_dict()
        data['raridade'] = self.raridade
        return data


class CartaMestreBateria(ProfissionalBaseMixin, db.Model):
    __tablename__ = 'CartaMestreBateria'

    raridade = db.Column(db.String(30), nullable=True)

    escolas = db.relationship('CartaEscola', secondary=mestre_bateria_escolas, lazy='subquery',
                              backref=db.backref('mestres_bateria', lazy=True))

    def to_dict(self):
        data = super().to_dict()
        data['raridade'] = self.raridade
        return data


class CartaDiretorCarnaval(ProfissionalBaseMixin, db.Model):
    __tablename__ = 'CartaDiretorCarnaval'

    raridade = db.Column(db.String(30), nullable=True)

    escolas = db.relationship('CartaEscola', secondary=diretor_carnaval_escolas, lazy='subquery',
                              backref=db.backref('diretores_carnaval', lazy=True))

    def to_dict(self):
        data = super().to_dict()
        data['raridade'] = self.raridade
        return data


class CartaCasalMSPB(ProfissionalBaseMixin, db.Model):
    __tablename__ = 'CartaCasalMSPB'

    raridade = db.Column(db.String(30), nullable=True)

    escolas = db.relationship('CartaEscola', secondary=casal_mspb_escolas, lazy='subquery',
                              backref=db.backref('casais_mspb', lazy=True))

    def to_dict(self):
        data = super().to_dict()
        data['raridade'] = self.raridade
        return data
