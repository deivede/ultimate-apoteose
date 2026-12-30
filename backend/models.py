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
    estilo = db.Column(db.Integer, nullable=True)
    estilo2 = db.Column(db.Integer, nullable=True)
    raridade = db.Column(db.String(30), nullable=True)

    __table_args__ = (
        db.CheckConstraint("estilo IN (-2, -1, 0, 1, 2)", name='check_estilo_escola'),
        db.CheckConstraint("estilo2 IN (-2, -1, 0, 1, 2)", name='check_estilo2_escola'),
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

    estilo = db.Column(db.Integer, nullable=True)
    estilo2 = db.Column(db.Integer, nullable=True)
    estilo3 = db.Column(db.Integer, nullable=True)
    raridade = db.Column(db.String(30), nullable=True)

    __table_args__ = (
        db.CheckConstraint("estilo IN (-2, -1, 0, 1, 2)", name='check_estilo_carnavalesco'),
        db.CheckConstraint("estilo2 IN (-2, -1, 0, 1, 2)", name='check_estilo2_carnavalesco'),
        db.CheckConstraint("estilo3 IN (-2, -1, 0, 1, 2)", name='check_estilo3_carnavalesco'),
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
    estilo = db.Column(db.Integer, nullable=True)
    estilo2 = db.Column(db.Integer, nullable=True)
    escola = db.Column(db.String(150), nullable=True)
    raridade = db.Column(db.String(30), nullable=True)

    __table_args__ = (
        db.CheckConstraint("estilo IN (-2, -1, 0, 1, 2)", name='check_estilo_enredo'),
        db.CheckConstraint("estilo2 IN (-2, -1, 0, 1, 2)", name='check_estilo2_enredo'),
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
    estilo = db.Column(db.Integer, nullable=True)
    escola = db.Column(db.String(150), nullable=True)
    raridade = db.Column(db.String(30), nullable=True)

    __table_args__ = (
        db.CheckConstraint("estilo IN (-2, -1, 0, 1, 2)", name='check_estilo_samba'),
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

    estilo = db.Column(db.Integer, nullable=True)
    raridade = db.Column(db.String(30), nullable=True)

    __table_args__ = (
        db.CheckConstraint("estilo IN (-2, -1, 0, 1, 2)", name='check_estilo_interprete'),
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



# ==================== MODELOS DE JOGADOR, DEPÓSITO, PACOTES E CONQUISTAS ====================

class Jogador(db.Model):
    __tablename__ = 'jogadores'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    username = db.Column(db.String(80), unique=True, nullable=False, index=True)
    nome_exibicao = db.Column(db.String(120), nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    pacote_inicial_aberto = db.Column(db.Boolean, default=False, nullable=False)
    criado_em = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)

    cartas = db.relationship('JogadorCarta', backref='jogador', lazy=True, cascade='all, delete-orphan')
    pacotes = db.relationship('JogadorPacote', backref='jogador', lazy=True, cascade='all, delete-orphan')
    conquistas = db.relationship('JogadorConquista', backref='jogador', lazy=True, cascade='all, delete-orphan')
    trocas_concluidas = db.relationship('JogadorTrocaConcluida', backref='jogador', lazy=True, cascade='all, delete-orphan')

    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'nomeExibicao': self.nome_exibicao,
            'pacoteInicialAberto': self.pacote_inicial_aberto,
            'criadoEm': self.criado_em.isoformat() if self.criado_em else None,
        }


class JogadorCarta(db.Model):
    """
    Cada linha representa uma INSTÂNCIA ÚNICA de uma carta no depósito do jogador.
    Cartas repetidas criam novas linhas independentes, cada uma com seu próprio contador de uso.
    Uma carta pode ser usada em no máximo `usos_maximos` (2) desfiles; ao atingir o limite
    ou ser utilizada em uma troca, a instância é removida do depósito.
    """
    __tablename__ = 'jogador_cartas'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    jogador_id = db.Column(db.Integer, db.ForeignKey('jogadores.id'), nullable=False, index=True)
    carta_tipo = db.Column(db.String(40), nullable=False)
    carta_id = db.Column(db.Integer, nullable=False)
    usos_realizados = db.Column(db.Integer, default=0, nullable=False)
    usos_maximos = db.Column(db.Integer, default=2, nullable=False)
    origem = db.Column(db.String(50), default='pacote_inicial', nullable=False)
    obtida_em = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)

    @property
    def usos_restantes(self):
        return max(0, int(self.usos_maximos) - int(self.usos_realizados))


class JogadorPacote(db.Model):
    __tablename__ = 'jogador_pacotes'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    jogador_id = db.Column(db.Integer, db.ForeignKey('jogadores.id'), nullable=False, index=True)
    tipo_pacote = db.Column(db.String(40), default='inicial', nullable=False)
    titulo = db.Column(db.String(120), nullable=False)
    descricao = db.Column(db.String(255), nullable=True)
    aberto = db.Column(db.Boolean, default=False, nullable=False)
    criado_em = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)
    aberto_em = db.Column(db.DateTime, nullable=True)

    def to_dict(self):
        return {
            'id': self.id,
            'tipoPacote': self.tipo_pacote,
            'titulo': self.titulo,
            'descricao': self.descricao,
            'aberto': self.aberto,
            'criadoEm': self.criado_em.isoformat() if self.criado_em else None,
            'abertoEm': self.aberto_em.isoformat() if self.aberto_em else None,
        }


class JogadorConquista(db.Model):
    __tablename__ = 'jogador_conquistas'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    jogador_id = db.Column(db.Integer, db.ForeignKey('jogadores.id'), nullable=False, index=True)
    escola_nome = db.Column(db.String(150), nullable=False)
    posicao = db.Column(db.Integer, nullable=False)
    pontuacao_total = db.Column(db.Float, nullable=False)
    estandartes_ouro = db.Column(db.Integer, default=0, nullable=False)
    divisao = db.Column(db.String(32), default='grupo_acesso', nullable=False)
    criado_em = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)

    def to_dict(self):
        div = self.divisao or 'grupo_acesso'
        return {
            'id': self.id,
            'escolaNome': self.escola_nome,
            'posicao': self.posicao,
            'pontuacaoTotal': self.pontuacao_total,
            'estandartesOuro': self.estandartes_ouro,
            'divisao': div,
            'divisaoNome': 'Grupo Especial' if div == 'grupo_especial' else 'Grupo de Acesso',
            'criadoEm': self.criado_em.isoformat() if self.criado_em else None,
        }



class JogadorTrocaConcluida(db.Model):
    __tablename__ = 'jogador_trocas_concluidas'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    jogador_id = db.Column(db.Integer, db.ForeignKey('jogadores.id'), nullable=False, index=True)
    troca_id = db.Column(db.String(60), nullable=False)
    concluida_em = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)

    def to_dict(self):
        return {
            'id': self.id,
            'trocaId': self.troca_id,
            'concluidaEm': self.concluida_em.isoformat() if self.concluida_em else None,
        }
