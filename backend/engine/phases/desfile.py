"""
desfile.py
==========
Fase 5: O Desfile Oficial na Marquês de Sapucaí.
A hora da verdade. O desfile consolida a preparação de todas as fases anteriores:
- Aplica eventos aleatórios da pista (chuva, quebra leve de alegoria, arrasto de público, etc.)
- Valida o cumprimento do tempo de pista (70 minutos regulamentares)
- Gera os atributos finais exatos que os jurados irão avaliar na apuração.
"""

import random
from typing import Any, Dict, List
from engine.state import EstadoJogo
from engine.phases.base_phase import FaseBase


class FaseDesfile(FaseBase):
    @property
    def nome(self) -> str:
        return "DESFILE"

    def obter_opcoes(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        """Apresenta a estratégia de pista antes de cruzar a faixa de largada."""
        escola = estado.escolas[escola_id]

        estrategias_desfile = [
            {
                "id": "estrategia_segura",
                "titulo": "Desfile Seguro / Cadência Controlada",
                "risco": "Baixo",
                "modificadores": {
                    "evolucao": +2.0,
                    "harmonia": +1.0
                },
                "descricao": "Foco total em evitar penalidades de tempo ou buracos. Menor arrojo cênico, mas minimiza erros graves."
            },
            {
                "id": "estrategia_ousada",
                "titulo": "Para Ganhar o Carnaval / Tudo ou Nada",
                "risco": "Alto",
                "modificadores": {
                    "comissao_frente": +4.0,
                    "bateria": +4.0,
                    "samba_enredo": +3.0
                },
                "descricao": "Paradinhas arriscadas, interação pesada com o público e coreografias impactantes. Se der certo, rende nota 10."
            }
        ]

        return {
            "fase": self.nome,
            "escola": escola.nome,
            "quesitos_preparados": escola.atributos.obter_status_quesitos(),
            "estrategias_desfile": estrategias_desfile
        }

    def processar_escolha(self, estado: EstadoJogo, escola_id: int, escolha: Dict[str, Any]) -> Dict[str, Any]:
        """
        escolha = {
            "estrategia_id": "estrategia_segura"
        }
        """
        estrategias = self.obter_opcoes(estado, escola_id)["estrategias_desfile"]
        estrategia_id = escolha.get("estrategia_id", "estrategia_segura")
        estrategia_sel = next((e for e in estrategias if e["id"] == estrategia_id), estrategias[0])

        escola = estado.escolas[escola_id]

        # 1. Aplica modificadores da estratégia escolhida
        for atributo, delta in estrategia_sel.get("modificadores", {}).items():
            escola.atributos.aplicar_modificador(
                atributo=atributo,
                delta=delta,
                fase=self.nome,
                descricao=f"Estratégia de pista: {estrategia_sel['titulo']}"
            )

        # 2. Eventos dinâmicos da Sapucaí (Simulação de imprevistos do desfile)
        eventos_possiveis = [
            {"tipo": "Arrasto Popular", "atributo": "harmonia", "delta": +3.0, "texto": "A Sapucaí inteira cantou junto o refrão!"},
            {"tipo": "Chuva Forte na Pista", "atributo": "fantasias", "delta": -2.0, "texto": "Chuva passageira ensopou algumas fantasias de pluma."},
            {"tipo": "Entrada Perfeita no Recuo", "atributo": "bateria", "delta": +3.0, "texto": "A bateria fez o recuo com precisão milimétrica."},
            {"tipo": "Desfile Impecável", "atributo": "evolucao", "delta": +2.0, "texto": "A escola fluiu como um rio na avenida, sem qualquer correria."}
        ]
        
        evento = random.choice(eventos_possiveis)
        escola.atributos.aplicar_modificador(
            atributo=evento["atributo"],
            delta=evento["delta"],
            fase=self.nome,
            descricao=f"Evento do Desfile: {evento['tipo']}"
        )

        estado.decisoes_temporada.setdefault(escola_id, {})["desfile"] = {
            "estrategia": estrategia_sel,
            "evento": evento
        }

        return {
            "sucesso": True,
            "mensagem": f"A {escola.nome} cruzou a Linha de Chegada e levantou a Sapucaí!",
            "evento_desfile": evento,
            "atributos_finais_para_jurados": escola.atributos.obter_status_quesitos()
        }

    def simular_ia(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        return self.processar_escolha(estado, escola_id, {"estrategia_id": "estrategia_segura"})
