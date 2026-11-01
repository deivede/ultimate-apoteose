"""
base_phase.py
=============
Classe base que define o contrato padrão para todas as fases do Carnaval.
Qualquer nova fase deve herdar de FaseBase e implementar os métodos principais.
Isso torna o sistema totalmente modular e fácil de expandir/editar.
"""

from abc import ABC, abstractmethod
from typing import Any, Dict
from engine.state import EstadoJogo


class FaseBase(ABC):
    """Contrato abstrato para qualquer fase do ciclo carnavalesco."""

    @property
    @abstractmethod
    def nome(self) -> str:
        """Nome identificador da fase."""
        pass

    @abstractmethod
    def obter_opcoes(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        """
        Retorna as opções, dados e contexto disponíveis para o jogador tomar sua decisão.
        Ex: Lista de enredos possíveis, lista de sambas concorrentes, opções de barracão, etc.
        """
        pass

    @abstractmethod
    def processar_escolha(self, estado: EstadoJogo, escola_id: int, escolha: Dict[str, Any]) -> Dict[str, Any]:
        """
        Executa a decisão do jogador, alterando os atributos da escola, orçamento,
        e registrando o histórico. Retorna o resultado para feedback na UI.
        """
        pass

    @abstractmethod
    def simular_ia(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        """
        Processa as decisões para as escolas controladas pelo computador (IA)
        para manter a competição equilibrada e dinâmica.
        """
        pass
