from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Carnavalesco(db.Model):
    __tablename__ = 'Carnavalesco'
    codigo = db.Column(db.Integer, primary_key=True)
    geral = db.Column(db.Float)

class Mestre(db.Model):
    __tablename__ = 'Mestre'
    codigo = db.Column(db.Integer, primary_key=True)
    geral = db.Column(db.Float)

class Coreografo(db.Model):
    __tablename__ = 'Coreografo'
    codigo = db.Column(db.Integer, primary_key=True)
    geral = db.Column(db.Float)

class Casal(db.Model):
    __tablename__ = 'Casal'
    codigo = db.Column(db.Integer, primary_key=True)
    geral = db.Column(db.Float)

class Diretor(db.Model):
    __tablename__ = 'Diretor'
    codigo = db.Column(db.Integer, primary_key=True)
    geral = db.Column(db.Float)

class Interpretes(db.Model):
    __tablename__ = 'Interpretes'
    codigo = db.Column(db.Integer, primary_key=True)
    geral = db.Column(db.Float)

class Enredos(db.Model):
    __tablename__ = 'Enredos'
    codigo = db.Column(db.Integer, primary_key=True)
    argumento = db.Column(db.Float)

class Escola(db.Model):
    __tablename__ = 'Escolas'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    nome = db.Column(db.String)
    comunidade = db.Column(db.Float)
    orcamento = db.Column(db.Float)
    
    carnavalesco_id = db.Column(db.Integer, db.ForeignKey('Carnavalesco.codigo'))
    mestre_id = db.Column(db.Integer, db.ForeignKey('Mestre.codigo'))
    coreografo_id = db.Column(db.Integer, db.ForeignKey('Coreografo.codigo'))
    diretor_id = db.Column(db.Integer, db.ForeignKey('Diretor.codigo'))
    interprete_id = db.Column(db.Integer, db.ForeignKey('Interpretes.codigo'))
    enredo_id = db.Column(db.Integer, db.ForeignKey('Enredos.codigo'))
    casal_id = db.Column(db.Integer, db.ForeignKey('Casal.codigo'))
    
    carnavalesco = db.relationship('Carnavalesco')
    mestre = db.relationship('Mestre')
    coreografo = db.relationship('Coreografo')
    diretor = db.relationship('Diretor')
    interprete = db.relationship('Interpretes')
    enredo = db.relationship('Enredos')
    casal = db.relationship('Casal')

class Apuracao(db.Model):
    __tablename__ = 'Apuracao'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    escola = db.Column(db.String)
    
    alegoria_t = db.Column(db.Float)
    alegoria_1 = db.Column(db.Float)
    alegoria_2 = db.Column(db.Float)
    alegoria_3 = db.Column(db.Float)
    alegoria_4 = db.Column(db.Float)

    fantasia_t = db.Column(db.Float)
    fantasia_1 = db.Column(db.Float)
    fantasia_2 = db.Column(db.Float)
    fantasia_3 = db.Column(db.Float)
    fantasia_4 = db.Column(db.Float)

    bateria_t = db.Column(db.Float)
    bateria_1 = db.Column(db.Float)
    bateria_2 = db.Column(db.Float)
    bateria_3 = db.Column(db.Float)
    bateria_4 = db.Column(db.Float)

    comissao_t = db.Column(db.Float)
    comissao_1 = db.Column(db.Float)
    comissao_2 = db.Column(db.Float)
    comissao_3 = db.Column(db.Float)
    comissao_4 = db.Column(db.Float)

    casal_t = db.Column(db.Float)
    casal_1 = db.Column(db.Float)
    casal_2 = db.Column(db.Float)
    casal_3 = db.Column(db.Float)
    casal_4 = db.Column(db.Float)

    evolucao_t = db.Column(db.Float)
    evolucao_1 = db.Column(db.Float)
    evolucao_2 = db.Column(db.Float)
    evolucao_3 = db.Column(db.Float)
    evolucao_4 = db.Column(db.Float)

    harmonia_t = db.Column(db.Float)
    harmonia_1 = db.Column(db.Float)
    harmonia_2 = db.Column(db.Float)
    harmonia_3 = db.Column(db.Float)
    harmonia_4 = db.Column(db.Float)

    enredo_t = db.Column(db.Float)
    enredo_1 = db.Column(db.Float)
    enredo_2 = db.Column(db.Float)
    enredo_3 = db.Column(db.Float)
    enredo_4 = db.Column(db.Float)

    samba_t = db.Column(db.Float)
    samba_1 = db.Column(db.Float)
    samba_2 = db.Column(db.Float)
    samba_3 = db.Column(db.Float)
    samba_4 = db.Column(db.Float)
