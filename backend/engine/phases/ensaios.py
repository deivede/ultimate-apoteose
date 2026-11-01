"""
ensaios.py
==========
Fase 4: Calendário de Ensaios (Quadra, Rua e Sapucaí).
Onde o chão da escola é trabalhado:
- Ensaio de Quadra: Afinação do canto dos componentes e união da comunidade.
- Ensaio de Rua: Treino de evolução de alas, ritmo e compactação.
- Ensaio Técnico no Sambódromo: Teste de acústica do recuo da bateria, marcação do 1º casal e comissão de frente.
"""

import random
from typing import Any, Dict, List
from engine.state import EstadoJogo
from engine.phases.base_phase import FaseBase


class FaseEnsaios(FaseBase):
    @property
    def nome(self) -> str:
        return "ENSAIOS"

    def obter_opcoes(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        """Apresenta os programas de ensaios com focos específicos."""
        escola = estado.escolas[escola_id]

        programas_ensaio = [
            {
                "id": "foco_ritmo_canto",
                "titulo": "Maratona de Canto e Bateria (Foco Chão Forte)",
                "custo": 120000.0,
                "modificadores": {
                    "harmonia": +10.0,
                    "bateria": +8.0,
                    "comunidade": +6.0,
                    "evolucao": +4.0
                },
                "descricao": "Intensificação de ensaios de comunidade e bossas da bateria. Deixa o canto na ponta da língua."
            },
            {
                "id": "foco_artistas_solistas",
                "titulo": "Lapidação de Solistas (Comissão de Frente & Casal de MS/PB)",
                "custo": 100000.0,
                "modificadores": {
                    "comissao_frente": +10.0,
                    "mestre_sala_porta_bandeira": +10.0,
                    "evolucao": +3.0
                },
                "descricao": "Ensaios exaustivos em estúdio e na pista para coreografias de 40 pontos no casal e comissão."
            },
            {
                "id": "foco_evolucao_total",
                "titulo": "Treinos Táticos de Rua (Evolução sem Buracos)",
                "custo": 80000.0,
                "modificadores": {
                    "evolucao": +11.0,
                    "harmonia": +5.0,
                    "comunidade": +4.0
                },
                "descricao": "Foco na cadência da caminhada das alas, fechamento de espaçamentos e transições entre carros alegóricos."
            },
            {
                "id": "ensaio_geral_completo",
                "titulo": "Preparação Equilibrada Geral",
                "custo": 90000.0,
                "modificadores": {
                    "bateria": +5.0,
                    "harmonia": +5.0,
                    "evolucao": +5.0,
                    "comissao_frente": +5.0,
                    "mestre_sala_porta_bandeira": +5.0
                },
                "descricao": "Divisão proporcional de tempo e atenção entre todos os segmentos da agremiação."
            }
        ]

        return {
            "fase": self.nome,
            "escola": escola.nome,
            "orcamento_atual": escola.atributos.orcamento,
            "programas_ensaio": programas_ensaio
        }

    def processar_escolha(self, estado: EstadoJogo, escola_id: int, escolha: Dict[str, Any]) -> Dict[str, Any]:
        """
        escolha = {
            "programa_id": "foco_ritmo_canto"
        }
        """
        programas = self.obter_opcoes(estado, escola_id)["programas_ensaio"]
        programa_id = escolha.get("programa_id")
        programa_selecionado = next((p for p in programas if p["id"] == programa_id), None)

        if not programa_selecionado:
            raise ValueError(f"Programa de ensaio '{programa_id}' não encontrado.")

        escola = estado.escolas[escola_id]

        # 1. Custo logístico dos ensaios (lanches, transportes, segurança)
        custo = programa_selecionado.get("custo", 0.0)
        escola.atributos.aplicar_modificador(
            atributo="orcamento",
            delta=-custo,
            fase=self.nome,
            descricao=f"Custos logísticos de ensaios ({programa_selecionado['titulo']})"
        )

        # 2. Incremento nos quesitos treinados
        for atributo, delta in programa_selecionado.get("modificadores", {}).items():
            escola.atributos.aplicar_modificador(
                atributo=atributo,
                delta=delta,
                fase=self.nome,
                descricao=f"Aprimoramento técnico nos ensaios"
            )

        estado.decisoes_temporada.setdefault(escola_id, {})["ensaios"] = programa_selecionado

        return {
            "sucesso": True,
            "mensagem": f"Ensaios concluídos com sucesso: {programa_selecionado['titulo']}!",
            "programa_escolhido": programa_selecionado,
            "saldo_orcamento": escola.atributos.orcamento,
            "status_quesitos": escola.atributos.obter_status_quesitos()
        }

    def simular_ia(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        programas = self.obter_opcoes(estado, escola_id)["programas_ensaio"]
        escolhido = random.choice(programas)
        return self.processar_escolha(estado, escola_id, {"programa_id": escolhido["id"]})
