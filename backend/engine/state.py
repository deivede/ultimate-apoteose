"""
state.py
========
Estado global da partida adaptado ao Carnaval Ultimate Team (CUT).
Mantém créditos, inventário de cartas, elenco titular e fases.
"""

from enum import Enum
from dataclasses import dataclass, field
from typing import Dict, List, Optional
from engine.cards.card_model import CartaCarnaval
from engine.cards.lineup import ElencoEscola


class FaseJogo(str, Enum):
    SETUP = "SETUP"                      # Escolha da Escola
    LOJA_PACOTES = "LOJA_PACOTES"        # Compra de Pacotes e Escolha de Cartas (Player Picks)
    ESCOLHA_ENREDO = "ESCOLHA_ENREDO"    # Enredo (Sinergia de Vertente e Química)
    ESCOLHA_SAMBA = "ESCOLHA_SAMBA"      # Samba-Enredo (Impacto em Intérprete e Bateria)
    BARRACAO = "BARRACAO"                # Produção (Buffs de Alegoria/Fantasia no Carnavalesco)
    ENSAIOS = "ENSAIOS"                  # Treinamentos e Aprimoramento de Cartas
    DESFILE = "DESFILE"                  # Consolidação na pista e eventos
    APURACAO = "APURACAO"                # Notas geradas a partir do poder das Cartas
    MERCADO = "MERCADO"                  # Fim de temporada / Novos pacotes


@dataclass
class DadosEscolaParticipante:
    """Dados de uma agremiação na partida."""
    id: int
    nome: str
    cores: str = "Azul e Branco"
    eh_jogador: bool = False
    creditos: float = 1200000.0          # Créditos para comprar pacotes e gerir o ano
    elenco: ElencoEscola = field(default_factory=ElencoEscola)
    enredo_escolhido: Optional[dict] = None


@dataclass
class EstadoJogo:
    ano: int = 2026
    temporada_numero: int = 1
    fase_atual: FaseJogo = FaseJogo.SETUP
    escola_jogador_id: Optional[int] = None
    escolas: Dict[int, DadosEscolaParticipante] = field(default_factory=dict)
    
    # Armazena temporariamente as cartas abertas no pacote atual que aguardam escolha do jogador
    pack_aberto_atual: Optional[dict] = None
    
    decisoes_temporada: Dict[str, dict] = field(default_factory=dict)

    def obter_escola_jogador(self) -> Optional[DadosEscolaParticipante]:
        if self.escola_jogador_id in self.escolas:
            return self.escolas[self.escola_jogador_id]
        return None
