"""
card_model.py
=============
Modelo de dados para as Cartas de Artistas e Trabalhadores do Carnaval
(Carnaval Ultimate Team - CUT).
"""

from enum import Enum
from dataclasses import dataclass, field
from typing import Dict, List, Optional


class RaridadeCarta(str, Enum):
    BRONZE = "BRONZE"          # Profissionais em ascensão / acesso
    PRATA = "PRATA"            # Profissionais consolidados do Grupo Especial (ex: Mauro Quintaes)
    OURO = "OURO"              # Estrelas do momento / campeões recentes (ex: João Vitor Araújo)
    ESPECIAL = "ESPECIAL"      # Lendas imortais / Hall da Fama (ex: Rosa Magalhães, Joãosinho Trinta)


class PosicaoCarta(str, Enum):
    CARNAVALESCO = "CARNAVALESCO"
    MESTRE_BATERIA = "MESTRE_BATERIA"
    CASAL_MS_PB = "CASAL_MS_PB"
    INTERPRETE = "INTERPRETE"
    COREOGRAFO = "COREOGRAFO"
    DIRETOR_CARNAVAL = "DIRETOR_CARNAVAL"


class VertenteEstilo(str, Enum):
    BARROCO_LUXO = "Barroco e Luxo Acadêmico"
    AFRO_ANCESTRAL = "Afro e Mitológico"
    POPULAR_CULTURA = "Cultura Popular e Folclore"
    CRITICA_SOCIAL = "Crítica Social e Vanguarda"
    TRADICAO_CADENCIA = "Tradição e Cadência Histórica"
    TECNICO_PRECISAO = "Técnica e Precisão Cirúrgica"


@dataclass
class CartaCarnaval:
    """
    Representação de uma carta no estilo EA FC Ultimate Team.
    """
    id: str
    nome: str
    apelido: Optional[str]
    posicao: PosicaoCarta
    raridade: RaridadeCarta
    overall_base: int                                 # 0 a 99
    escola_berco: str                                 # Escola com maior identificação
    vertente: VertenteEstilo                          # Estilo artístico/trabalho dominante
    atributos_especificos: Dict[str, int]             # 4 a 6 atributos detalhados (ex: Plastica, Criatividade)
    
    # Sistema dinâmico de entrosamento e buffs
    pontos_entrosamento: int = 0                      # 0 a 3 diamantes (química)
    modificador_overall: float = 0.0                  # Buffs/debuffs adquiridos no pré-desfile
    historico_buffs: List[str] = field(default_factory=list)

    @property
    def overall_efetivo(self) -> float:
        """
        Calcula o overall final em pista:
        Overall Base + Bônus de Entrosamento + Modificadores do Pré-Desfile.
        - 0 diamantes: sem bônus (ou leve penalidade de -1)
        - 1 diamante: +1 de bônus
        - 2 diamantes: +2 de bônus
        - 3 diamantes: +4 de bônus
        """
        bonus_quimica = {0: -1.0, 1: 1.0, 2: 2.0, 3: 4.0}.get(self.pontos_entrosamento, 0.0)
        total = self.overall_base + bonus_quimica + self.modificador_overall
        return max(50.0, min(99.0, total))

    def aplicar_buff(self, delta: float, motivo: str):
        """Aplica buff/debuff temporário durante o pré-desfile."""
        self.modificador_overall += delta
        self.historico_buffs.append(f"[{'+' if delta >= 0 else ''}{delta:.1f}] {motivo}")

    def to_dict(self) -> dict:
        return {
            "id": self.id,
            "nome": self.nome,
            "apelido": self.apelido or self.nome,
            "posicao": self.posicao.value,
            "raridade": self.raridade.value,
            "overall_base": self.overall_base,
            "overall_efetivo": round(self.overall_efetivo, 1),
            "escola_berco": self.escola_berco,
            "vertente": self.vertente.value,
            "atributos_especificos": self.atributos_especificos,
            "pontos_entrosamento": self.pontos_entrosamento,
            "modificador_overall": self.modificador_overall,
            "historico_buffs": self.historico_buffs
        }
