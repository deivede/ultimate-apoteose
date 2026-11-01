"""
pack_opener.py
==============
Mecanismo de abertura de pacotes e sorteio de cartas.
Considera as probabilidades (odds) e gera as opções de Player Pick.
"""

import copy
import random
from typing import Dict, List, Optional
from engine.cards.card_model import CartaCarnaval, PosicaoCarta, RaridadeCarta
from engine.data.cards_database import DATABASE_CARTAS
from engine.data.packs_config import CONFIG_PACOTES


class AbridorPacotes:
    """
    Controla o sorteio de cartas com base nas probabilidades de cada pack.
    """

    @staticmethod
    def obter_pacote_por_id(pacote_id: str) -> Optional[dict]:
        return next((p for p in CONFIG_PACOTES if p["id"] == pacote_id), None)

    @classmethod
    def abrir_pacote(cls, pacote_id: str) -> List[CartaCarnaval]:
        """
        Sorteia cartas para o pacote solicitado (Player Pick de X escolhe 1).
        """
        pacote = cls.obter_pacote_por_id(pacote_id)
        if not pacote:
            raise ValueError(f"Pacote com id '{pacote_id}' não existe.")

        posicao_alvo = pacote.get("posicao_filtrada")
        quantidade = pacote.get("quantidade_opcoes", 3)
        odds = pacote.get("odds_raridade", {})

        # Filtra o banco pelas cartas da posição solicitada
        pool_posicao = [c for c in DATABASE_CARTAS if c.posicao.value == posicao_alvo]
        if not pool_posicao:
            pool_posicao = DATABASE_CARTAS

        cartas_sorteadas: List[CartaCarnaval] = []
        ids_ja_sorteados = set()

        for _ in range(quantidade):
            # 1. Sorteia a raridade de acordo com os pesos das odds
            raridades = list(odds.keys())
            pesos = list(odds.values())
            raridade_escolhida = random.choices(raridades, weights=pesos, k=1)[0]

            # 2. Busca cartas daquela raridade que ainda não foram sorteadas neste pack
            candidatos = [
                c for c in pool_posicao 
                if c.raridade.value == raridade_escolhida and c.id not in ids_ja_sorteados
            ]

            # Se não houver candidato dessa raridade, pega qualquer um disponível da posição
            if not candidatos:
                candidatos = [c for c in pool_posicao if c.id not in ids_ja_sorteados]

            # Se ainda assim esgotar, permite repetição com deepcopy
            if not candidatos:
                candidatos = pool_posicao

            carta_escolhida = random.choice(candidatos)
            ids_ja_sorteados.add(carta_escolhida.id)
            
            # Retorna uma cópia independente para a sessão do jogador
            cartas_sorteadas.append(copy.deepcopy(carta_escolhida))

        return cartas_sorteadas
