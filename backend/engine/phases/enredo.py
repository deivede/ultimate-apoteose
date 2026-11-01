"""
enredo.py
=========
Fase de Escolha do Enredo (Carnaval Ultimate Team).
O enredo selecionado:
1. Define a vertente temática que desbloqueia entrosamento químico (+diamantes) nas cartas.
2. Aplica buffs diretos de overall nas cartas alinhadas com o tema.
"""

import random
from typing import Any, Dict
from engine.state import EstadoJogo
from engine.phases.base_phase import FaseBase
from engine.data.enredos_base import ENREDOS_DISPONIVEIS
from engine.cards.card_model import PosicaoCarta


class FaseEnredo(FaseBase):
    @property
    def nome(self) -> str:
        return "ESCOLHA_ENREDO"

    def obter_opcoes(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        escola = estado.escolas[escola_id]
        return {
            "fase": self.nome,
            "escola": escola.nome,
            "creditos_atuais": escola.creditos,
            "elenco_atual": escola.elenco.to_dict(),
            "enredos_disponiveis": ENREDOS_DISPONIVEIS
        }

    def processar_escolha(self, estado: EstadoJogo, escola_id: int, escolha: Dict[str, Any]) -> Dict[str, Any]:
        enredo_id = escolha.get("enredo_id")
        enredo_sel = next((e for e in ENREDOS_DISPONIVEIS if e["id"] == enredo_id), None)
        if not enredo_sel:
            raise ValueError(f"Enredo '{enredo_id}' não encontrado.")

        escola = estado.escolas[escola_id]
        escola.enredo_escolhido = enredo_sel

        # 1. Ajuste de créditos
        impacto_creditos = enredo_sel.get("impacto_creditos", 0.0)
        escola.creditos += impacto_creditos

        # 2. Recalcula o entrosamento do elenco considerando a vertente do enredo
        vertente = enredo_sel.get("vertente_alvo")
        escola.elenco.atualizar_quimica(nome_escola=escola.nome, vertente_enredo=vertente)

        # 3. Aplica buffs nas cartas específicas do elenco
        buffs_pos = enredo_sel.get("buffs_posicoes", {})
        for pos_str, delta in buffs_pos.items():
            pos_enum = getattr(PosicaoCarta, pos_str, None)
            if pos_enum:
                carta = escola.elenco.obter_carta(pos_enum)
                if carta:
                    carta.aplicar_buff(delta, f"Sinergia com enredo: {enredo_sel['titulo']}")

        return {
            "sucesso": True,
            "mensagem": f"Enredo definido: '{enredo_sel['titulo']}'!",
            "enredo_escolhido": enredo_sel,
            "elenco_atualizado": escola.elenco.to_dict()
        }

    def simular_ia(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        enredo = random.choice(ENREDOS_DISPONIVEIS)
        return self.processar_escolha(estado, escola_id, {"enredo_id": enredo["id"]})
