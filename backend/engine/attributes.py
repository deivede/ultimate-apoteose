"""
attributes.py
=============
Sistema central de atributos de uma Escola de Samba.

Neste arquivo ficam definidos:
1. Os atributos fixos e dinâmicos da escola.
2. A estrutura de atributos para cada um dos 9 quesitos oficiais da LIESA.
3. Funções para aplicar modificadores (buffs/debuffs) que ocorrem durante as fases.
"""

from dataclasses import dataclass, field
from typing import Dict, List, Optional


# Os 9 quesitos oficiais do Carnaval do Rio de Janeiro
QUESITOS_OFICIAIS = [
    "bateria",
    "samba_enredo",
    "harmonia",
    "evolucao",
    "enredo",
    "alegorias_aderecos",
    "fantasias",
    "comissao_frente",
    "mestre_sala_porta_bandeira"
]


@dataclass
class ModificadorAtributo:
    """Registra uma alteração aplicada a um atributo (histórico auditável)."""
    origem_fase: str      # Ex: 'ENREDO', 'SAMBA', 'BARRACAO', 'ENSAIOS'
    atributo: str         # Ex: 'harmonia', 'orcamento', 'alegorias_aderecos'
    valor: float          # Ex: +3.5, -50000.0, -1.0
    descricao: str        # Ex: "Escolha de enredo autoral popular impulsionou o canto"


@dataclass
class AtributosEscola:
    """
    Representa todos os atributos de uma escola durante a temporada.
    Cada valor de quesito varia convencionalmente de 0 a 100 (ou outra escala que você preferir),
    sendo posteriormente traduzido para as probabilidades de notas de 9.0 a 10.0 na apuração.
    """
    # Recursos Gerais
    orcamento: float = 3000000.0      # Dinheiro disponível no caixa da escola
    comunidade: float = 75.0          # Engajamento/força da comunidade da escola (0 a 100)
    reputacao: float = 70.0           # Prestígio geral no mundo do samba (0 a 100)
    moral_elenco: float = 80.0        # Satisfação dos componentes e staff (0 a 100)

    # Atributos dos 9 Quesitos (Base de preparação para o Desfile, 0 a 100)
    bateria: float = 75.0
    samba_enredo: float = 75.0
    harmonia: float = 75.0
    evolucao: float = 75.0
    enredo: float = 75.0
    alegorias_aderecos: float = 75.0
    fantasias: float = 75.0
    comissao_frente: float = 75.0
    mestre_sala_porta_bandeira: float = 75.0

    # Histórico de modificações ocorridas na temporada
    historico_modificacoes: List[ModificadorAtributo] = field(default_factory=list)

    def aplicar_modificador(self, atributo: str, delta: float, fase: str, descricao: str = ""):
        """
        Aplica um aumento ou redução em qualquer atributo e registra no histórico.
        Garante que quesitos permaneçam dentro dos limites de 0 a 100.
        """
        if not hasattr(self, atributo):
            raise AttributeError(f"Atributo '{atributo}' não existe em AtributosEscola.")

        valor_atual = getattr(self, atributo)
        novo_valor = valor_atual + delta

        # Se for quesito ou porcentagem, limita entre 0 e 100
        if atributo in QUESITOS_OFICIAIS or atributo in ["comunidade", "reputacao", "moral_elenco"]:
            novo_valor = max(0.0, min(100.0, novo_valor))

        setattr(self, atributo, novo_valor)

        # Registra a mudança
        self.historico_modificacoes.append(
            ModificadorAtributo(
                origem_fase=fase,
                atributo=atributo,
                valor=delta,
                descricao=descricao
            )
        )

    def obter_status_quesitos(self) -> Dict[str, float]:
        """Retorna uma foto atual dos valores de todos os quesitos."""
        return {quesito: getattr(self, quesito) for quesito in QUESITOS_OFICIAIS}

    def to_dict(self) -> dict:
        return {
            "orcamento": self.orcamento,
            "comunidade": self.comunidade,
            "reputacao": self.reputacao,
            "moral_elenco": self.moral_elenco,
            "quesitos": self.obter_status_quesitos(),
            "historico": [
                {
                    "fase": m.origem_fase,
                    "atributo": m.atributo,
                    "valor": m.valor,
                    "descricao": m.descricao
                }
                for m in self.historico_modificacoes
            ]
        }
