"""
lineup.py
=========
Gerencia o elenco titular (Line-up) da escola de samba.
Armazena a escalação dos trabalhadores para o desfile.
"""

from typing import Dict, Optional, Any
from engine.cards.card_model import CartaCarnaval, PosicaoCarta
from engine.cards.chemistry import CalculadoraEntrosamento


POSICOES_OBRIGATORIAS = [
    PosicaoCarta.CARNAVALESCO,
    PosicaoCarta.MESTRE_BATERIA,
    PosicaoCarta.INTERPRETE,
    PosicaoCarta.CASAL_MS_PB,
    PosicaoCarta.COREOGRAFO
]


class ElencoEscola:
    """
    Mantém as cartas titulares escaladas para a temporada.
    """
    def __init__(self):
        # Mapeamento {PosicaoCarta.value: CartaCarnaval}
        self.titulares: Dict[str, CartaCarnaval] = {}

    def escalar_carta(self, carta: CartaCarnaval):
        """Escala uma carta na sua respectiva posição titular."""
        self.titulares[carta.posicao.value] = carta

    def remover_carta(self, posicao: PosicaoCarta):
        pos_str = posicao.value
        if pos_str in self.titulares:
            del self.titulares[pos_str]

    def obter_carta(self, posicao: PosicaoCarta) -> Optional[CartaCarnaval]:
        return self.titulares.get(posicao.value)

    def esta_completo(self) -> bool:
        """Verifica se todas as posições essenciais foram preenchidas."""
        return all(pos.value in self.titulares for pos in POSICOES_OBRIGATORIAS)

    def atualizar_quimica(self, nome_escola: str, vertente_enredo: Optional[str] = None):
        """Recalcula o entrosamento de todas as cartas titulares."""
        CalculadoraEntrosamento.calcular_entrosamento_elenco(
            self.titulares,
            nome_escola=nome_escola,
            vertente_enredo=vertente_enredo
        )

    def to_dict(self) -> Dict[str, Any]:
        return {
            pos.value: (self.titulares[pos.value].to_dict() if pos.value in self.titulares else None)
            for pos in POSICOES_OBRIGATORIAS
        }
