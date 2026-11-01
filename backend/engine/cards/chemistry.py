"""
chemistry.py
============
Algoritmo de Entrosamento (Chemistry / Química) do Carnaval Ultimate Team.
Avalia a sinergia entre as cartas do elenco e a escola/enredo:
1. Vertente artística em comum com outros membros do elenco.
2. Identificação com a Escola escolhida (Escola Berço).
3. Afinidade com o Enredo do desfile.

Retorna o total de diamantes de química (0 a 3) para cada carta.
"""

from typing import Dict, List, Optional
from engine.cards.card_model import CartaCarnaval


class CalculadoraEntrosamento:
    """
    Calcula os diamantes de entrosamento (0 a 3) de cada carta no elenco.
    """

    @staticmethod
    def calcular_entrosamento_elenco(
        elenco: Dict[str, CartaCarnaval],
        nome_escola: str,
        vertente_enredo: Optional[str] = None
    ) -> Dict[str, int]:
        """
        Retorna um dicionário {id_carta: diamantes (0 a 3)}.
        Regras de pontuação por carta:
        - +1 ponto se a carta for do mesmo berço/escola que a agremiação.
        - +1 ponto se a carta compartilhar a vertente artística com o Enredo escolhido.
        - +1 ponto se houver 2 ou mais cartas no elenco com a mesma vertente artística.
        Total de pontos mapeia diretamente para os diamantes de química (0 a 3).
        """
        # Contagem de vertentes no elenco titular
        contagem_vertentes: Dict[str, int] = {}
        for carta in elenco.values():
            v = carta.vertente.value
            contagem_vertentes[v] = contagem_vertentes.get(v, 0) + 1

        resultado: Dict[str, int] = {}

        for pos, carta in elenco.items():
            pontos = 0

            # 1. Afinidade de Berço / Escola
            if nome_escola and carta.escola_berco.lower() in nome_escola.lower():
                pontos += 1

            # 2. Afinidade com o Enredo da Temporada
            if vertente_enredo and carta.vertente.value == vertente_enredo:
                pontos += 1

            # 3. Sinergia com o restante do elenco (Parceria de Vertente)
            if contagem_vertentes.get(carta.vertente.value, 0) >= 2:
                pontos += 1

            diamantes = min(3, max(0, pontos))
            carta.pontos_entrosamento = diamantes
            resultado[carta.id] = diamantes

        return resultado
