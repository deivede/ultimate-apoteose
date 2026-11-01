"""
barracao.py
===========
Fase 3: Gestão de Barracão (Cidade do Samba).
Aqui é onde o projeto visual do carnavalesco ganha vida:
- Construção dos carros alegóricos (chassi, mecânica, esculturas, iluminação)
- Confecção dos protótipos e reprodução das fantasias das alas e destaques
- Alocação orçamentária e gestão de risco de atrasos
"""

import random
from typing import Any, Dict, List
from engine.state import EstadoJogo
from engine.phases.base_phase import FaseBase


class FaseBarracao(FaseBase):
    @property
    def nome(self) -> str:
        return "BARRACAO"

    def obter_opcoes(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        """Apresenta os planos de produção de barracão disponíveis."""
        escola = estado.escolas[escola_id]

        planos_producao = [
            {
                "id": "luxo_maximo",
                "titulo": "Produção Cinematográfica / Super-Alegorias",
                "custo_total": 1200000.0,
                "modificadores": {
                    "alegorias_aderecos": +12.0,
                    "fantasias": +10.0,
                    "reputacao": +5.0
                },
                "descricao": "Acabamento primoroso com iluminação cênica, movimentos robóticos e plumas legítimas. Risco de custo altíssimo."
            },
            {
                "id": "equilibrado",
                "titulo": "Produção Equilibrada / Padrão Grupo Especial",
                "custo_total": 700000.0,
                "modificadores": {
                    "alegorias_aderecos": +6.0,
                    "fantasias": +6.0
                },
                "descricao": "Bom uso de materiais alternativos e acabamento correto sem estourar o orçamento da escola."
            },
            {
                "id": "austeridade",
                "titulo": "Gestão Econômica / Reaproveitamento de Materiais",
                "custo_total": 350000.0,
                "modificadores": {
                    "alegorias_aderecos": -2.0,
                    "fantasias": -1.0,
                    "moral_elenco": -4.0
                },
                "descricao": "Reciclagem de ferragens de anos anteriores e tecidos sintéticos mais baratos para poupar dinheiro."
            }
        ]

        return {
            "fase": self.nome,
            "escola": escola.nome,
            "orcamento_atual": escola.atributos.orcamento,
            "planos_producao": planos_producao
        }

    def processar_escolha(self, estado: EstadoJogo, escola_id: int, escolha: Dict[str, Any]) -> Dict[str, Any]:
        """
        escolha = {
            "plano_id": "luxo_maximo"
        }
        """
        planos = self.obter_opcoes(estado, escola_id)["planos_producao"]
        plano_id = escolha.get("plano_id")
        plano_selecionado = next((p for p in planos if p["id"] == plano_id), None)

        if not plano_selecionado:
            raise ValueError(f"Plano de barracão '{plano_id}' não encontrado.")

        escola = estado.escolas[escola_id]

        # 1. Investimento financeiro
        custo = plano_selecionado.get("custo_total", 0.0)
        escola.atributos.aplicar_modificador(
            atributo="orcamento",
            delta=-custo,
            fase=self.nome,
            descricao=f"Custos de execução no barracão ({plano_selecionado['titulo']})"
        )

        # 2. Impacto nos quesitos plásticos
        for atributo, delta in plano_selecionado.get("modificadores", {}).items():
            escola.atributos.aplicar_modificador(
                atributo=atributo,
                delta=delta,
                fase=self.nome,
                descricao=f"Resultado visual no barracão"
            )

        estado.decisoes_temporada.setdefault(escola_id, {})["barracao"] = plano_selecionado

        return {
            "sucesso": True,
            "mensagem": f"Plano de Barracão executado: {plano_selecionado['titulo']}!",
            "plano_escolhido": plano_selecionado,
            "saldo_orcamento": escola.atributos.orcamento,
            "status_quesitos": escola.atributos.obter_status_quesitos()
        }

    def simular_ia(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        escola = estado.escolas[escola_id]
        planos = self.obter_opcoes(estado, escola_id)["planos_producao"]
        
        # IA escolhe de acordo com seu orçamento
        if escola.atributos.orcamento > 2000000:
            escolhido = planos[0]
        elif escola.atributos.orcamento > 1000000:
            escolhido = planos[1]
        else:
            escolhido = planos[2]

        return self.processar_escolha(estado, escola_id, {"plano_id": escolhido["id"]})
