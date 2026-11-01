"""
setup.py
========
Fase inicial do jogo: Configuração da Nova Partida.
O jogador escolhe:
Opção A: Comandar uma das 12 escolas tradicionais do Grupo Especial do RJ.
Opção B: Criar uma escola inédita (nome, cores, comunidade) substituindo uma das 12 existentes.
"""

from typing import Any, Dict, List
from engine.state import EstadoJogo, DadosEscolaParticipante, FaseJogo
from engine.phases.base_phase import FaseBase
from engine.attributes import AtributosEscola


class FaseSetup(FaseBase):
    @property
    def nome(self) -> str:
        return "SETUP"

    def obter_opcoes(self, estado: EstadoJogo, escola_id: int = 0) -> Dict[str, Any]:
        """Retorna a lista de escolas oficiais disponíveis para seleção ou substituição."""
        return {
            "mensagem": "Selecione uma escola existente ou crie uma nova para substituir uma das 12.",
            "escolas_disponiveis": [
                {
                    "id": esc.id,
                    "nome": esc.nome,
                    "cores": esc.cores,
                    "orcamento": esc.atributos.orcamento,
                    "comunidade": esc.atributos.comunidade,
                    "reputacao": esc.atributos.reputacao
                }
                for esc in estado.escolas.values()
            ]
        }

    def processar_escolha(self, estado: EstadoJogo, escola_id: int, escolha: Dict[str, Any]) -> Dict[str, Any]:
        """
        escolha = {
            "modo": "SELECIONAR_EXISTENTE" ou "CRIAR_NOVA",
            "escola_id_alvo": 1, # Se selecionou existente ou se vai substituir essa
            "dados_nova_escola": { # apenas se CRIAR_NOVA
                "nome": "Império da Madrugada",
                "cores": "Preto, Dourado e Branco",
                "comunidade_nome": "Madrugada"
            }
        }
        """
        modo = escolha.get("modo", "SELECIONAR_EXISTENTE")
        escola_alvo_id = escolha.get("escola_id_alvo")

        if escola_alvo_id not in estado.escolas:
            raise ValueError(f"Escola alvo com ID {escola_alvo_id} não encontrada.")

        if modo == "SELECIONAR_EXISTENTE":
            estado.escola_jogador_id = escola_alvo_id
            estado.escolas[escola_alvo_id].eh_jogador = True
            mensagem = f"Você assumiu o comando da tradicional {estado.escolas[escola_alvo_id].nome}!"

        elif modo == "CRIAR_NOVA":
            nova_info = escolha.get("dados_nova_escola", {})
            nome = nova_info.get("nome", "Nova Escola de Samba")
            cores = nova_info.get("cores", "Azul e Branco")
            comunidade = nova_info.get("comunidade_nome", "Bairro")

            # Mantém os recursos base da substituída ou inicializa balanceado
            escola_substituida = estado.escolas[escola_alvo_id]
            atributos_base = AtributosEscola(
                orcamento=escola_substituida.atributos.orcamento,
                comunidade=escola_substituida.atributos.comunidade,
                reputacao=escola_substituida.atributos.reputacao
            )

            nova_escola = DadosEscolaParticipante(
                id=escola_alvo_id,
                nome=nome,
                cores=cores,
                comunidade_nome=comunidade,
                eh_jogador=True,
                substituiu_id=escola_alvo_id,
                atributos=atributos_base
            )

            estado.escolas[escola_alvo_id] = nova_escola
            estado.escola_jogador_id = escola_alvo_id
            mensagem = f"Escola '{nome}' fundada com sucesso no lugar de {escola_substituida.nome}!"

        else:
            raise ValueError(f"Modo '{modo}' inválido.")

        return {
            "sucesso": True,
            "mensagem": mensagem,
            "escola_jogador": {
                "id": estado.escola_jogador_id,
                "nome": estado.escolas[estado.escola_jogador_id].nome
            }
        }

    def simular_ia(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        # As IAs já estão configuradas no carregamento inicial do estado
        return {}
