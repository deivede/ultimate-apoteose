"""
samba.py
========
Fase 2: Escolha do Samba-Enredo.
O samba é a trilha sonora do desfile e um dos quesitos mais decisivos.
O jogador pode optar por:
1. Concurso / Disputa de Sambas de Terreiro (movimenta a quadra, aquece a comunidade).
2. Encomenda Direta a Compositores Renomados (garantia técnica, maior custo financeiro).
"""

import random
from typing import Any, Dict, List
from engine.state import EstadoJogo
from engine.phases.base_phase import FaseBase


class FaseSamba(FaseBase):
    @property
    def nome(self) -> str:
        return "ESCOLHA_SAMBA"

    def obter_opcoes(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        """Gera ou exibe os sambas finalistas concorrentes para a escola."""
        escola = estado.escolas[escola_id]
        
        # Opções de sambas concorrentes para a escolha do jogador
        opcoes_samba = [
            {
                "id": "samba_explosao",
                "nome_parceria": "Parceria de Zé do Morro & Cia",
                "estilo": "Samba Valente / Explosivo",
                "custo": 80000.0,
                "modificadores": {
                    "samba_enredo": +7.0,
                    "harmonia": +6.0,
                    "bateria": +5.0,
                    "comunidade": +5.0
                },
                "descricao": "Refrão forte que contagia a quadra. Facilita o canto dos componentes e sustenta o andamento da bateria."
            },
            {
                "id": "samba_lirico",
                "nome_parceria": "Parceria dos Poetas da Velha Guarda",
                "estilo": "Melódico / Tradicional / Poético",
                "custo": 50000.0,
                "modificadores": {
                    "samba_enredo": +9.0,
                    "harmonia": +3.0,
                    "enredo": +4.0,
                    "comunidade": +2.0
                },
                "descricao": "Letra impecável e rica em poesia. Encanta jurados exigentes de samba e enredo, mas exige ensaio dobrado no canto."
            },
            {
                "id": "samba_encomendado",
                "nome_parceria": "Escritório de Compositores Campeões (Encomenda)",
                "estilo": "Técnico / Funcional para Desfile",
                "custo": 250000.0,
                "modificadores": {
                    "samba_enredo": +8.0,
                    "harmonia": +5.0,
                    "evolucao": +4.0,
                    "comunidade": -2.0  # Parte da ala de compositores pode chiar
                },
                "descricao": "Feito sob medida para a avenida. Garante métrica perfeita para a evolução da escola, porém com alto custo."
            }
        ]

        return {
            "fase": self.nome,
            "escola": escola.nome,
            "orcamento_atual": escola.atributos.orcamento,
            "opcoes_samba": opcoes_samba
        }

    def processar_escolha(self, estado: EstadoJogo, escola_id: int, escolha: Dict[str, Any]) -> Dict[str, Any]:
        """
        escolha = {
            "samba_id": "samba_explosao"
        }
        """
        opcoes = self.obter_opcoes(estado, escola_id)["opcoes_samba"]
        samba_id = escolha.get("samba_id")
        samba_selecionado = next((s for s in opcoes if s["id"] == samba_id), None)

        if not samba_selecionado:
            raise ValueError(f"Samba '{samba_id}' não encontrado.")

        escola = estado.escolas[escola_id]

        # 1. Custo da disputa/encomenda
        custo = samba_selecionado.get("custo", 0.0)
        escola.atributos.aplicar_modificador(
            atributo="orcamento",
            delta=-custo,
            fase=self.nome,
            descricao=f"Custos do samba ({samba_selecionado['nome_parceria']})"
        )

        # 2. Modificadores nos quesitos musicais e de conjunto
        for atributo, delta in samba_selecionado.get("modificadores", {}).items():
            escola.atributos.aplicar_modificador(
                atributo=atributo,
                delta=delta,
                fase=self.nome,
                descricao=f"Efeito do samba-enredo campeão"
            )

        estado.decisoes_temporada.setdefault(escola_id, {})["samba"] = samba_selecionado

        return {
            "sucesso": True,
            "mensagem": f"Samba da {samba_selecionado['nome_parceria']} consagrado campeão na quadra!",
            "samba_escolhido": samba_selecionado,
            "saldo_orcamento": escola.atributos.orcamento,
            "status_quesitos": escola.atributos.obter_status_quesitos()
        }

    def simular_ia(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        opcoes = self.obter_opcoes(estado, escola_id)["opcoes_samba"]
        escolhido = random.choice(opcoes)
        return self.processar_escolha(estado, escola_id, {"samba_id": escolhido["id"]})
