"""
loja_pacotes.py
===============
Fase de Contratação por Pacotes (Carnaval Ultimate Team).
O jogador utiliza seus créditos iniciais para comprar pacotes por posição,
revelar as opções (Player Pick) e escolher a carta que irá compor seu elenco.
"""

from typing import Any, Dict, List
from engine.state import EstadoJogo, FaseJogo
from engine.phases.base_phase import FaseBase
from engine.packs.pack_opener import AbridorPacotes
from engine.data.packs_config import CONFIG_PACOTES
from engine.cards.lineup import POSICOES_OBRIGATORIAS


class FaseLojaPacotes(FaseBase):
    @property
    def nome(self) -> str:
        return "LOJA_PACOTES"

    def obter_opcoes(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        escola = estado.escolas[escola_id]
        return {
            "fase": self.nome,
            "escola": escola.nome,
            "creditos_disponiveis": escola.creditos,
            "elenco_atual": escola.elenco.to_dict(),
            "elenco_completo": escola.elenco.esta_completo(),
            "pacotes_loja": CONFIG_PACOTES,
            "pack_aberto_aguardando_escolha": estado.pack_aberto_atual
        }

    def processar_escolha(self, estado: EstadoJogo, escola_id: int, escolha: Dict[str, Any]) -> Dict[str, Any]:
        """
        Sub-ações possíveis:
        1. {"acao": "COMPRAR_PACOTE", "pacote_id": "pack_carnavalesco_ouro"}
        2. {"acao": "SELECIONAR_CARTA_PICK", "carta_id": "carn_joao_vitor"}
        3. {"acao": "CONCLUIR_ELENCO"}
        """
        acao = escolha.get("acao", "COMPRAR_PACOTE")
        escola = estado.escolas[escola_id]

        if acao == "COMPRAR_PACOTE":
            pacote_id = escolha.get("pacote_id")
            pacote = AbridorPacotes.obter_pacote_por_id(pacote_id)
            if not pacote:
                raise ValueError(f"Pacote {pacote_id} não encontrado.")

            if escola.creditos < pacote["preco_creditos"]:
                raise ValueError("Créditos insuficientes para comprar este pacote.")

            # Deduz os créditos
            escola.creditos -= pacote["preco_creditos"]

            # Abre o pacote e guarda no estado temporário para o jogador escolher
            cartas_sorteadas = AbridorPacotes.abrir_pacote(pacote_id)
            estado.pack_aberto_atual = {
                "pacote_id": pacote_id,
                "pacote_nome": pacote["nome"],
                "opcoes_cartas": [c.to_dict() for c in cartas_sorteadas]
            }
            # Guarda as instâncias para quando o jogador escolher pelo ID
            self._cache_cartas_abertas = {c.id: c for c in cartas_sorteadas}

            return {
                "sucesso": True,
                "mensagem": f"Pacote '{pacote['nome']}' aberto! Escolha sua carta.",
                "creditos_restantes": escola.creditos,
                "pack_aberto": estado.pack_aberto_atual
            }

        elif acao == "SELECIONAR_CARTA_PICK":
            carta_id = escolha.get("carta_id")
            if not hasattr(self, "_cache_cartas_abertas") or carta_id not in self._cache_cartas_abertas:
                raise ValueError("Carta não encontrada no pacote aberto atualmente.")

            carta_escolhida = self._cache_cartas_abertas[carta_id]
            escola.elenco.escalar_carta(carta_escolhida)
            escola.elenco.atualizar_quimica(nome_escola=escola.nome)

            estado.pack_aberto_atual = None
            self._cache_cartas_abertas = {}

            return {
                "sucesso": True,
                "mensagem": f"{carta_escolhida.nome} [{carta_escolhida.raridade.value}] escalado como titular!",
                "carta_escalada": carta_escolhida.to_dict(),
                "elenco_atual": escola.elenco.to_dict(),
                "elenco_completo": escola.elenco.esta_completo()
            }

        elif acao == "CONCLUIR_ELENCO":
            if not escola.elenco.esta_completo():
                raise ValueError("Você precisa preencher todas as posições obrigatórias antes de avançar para o enredo!")

            return {
                "sucesso": True,
                "mensagem": "Comissão de carnaval formada com sucesso! Próxima parada: Escolha do Enredo."
            }

        else:
            raise ValueError(f"Ação '{acao}' inválida.")

    def simular_ia(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        """Preenche o elenco das escolas da máquina automaticamente com cartas sorteadas."""
        escola = estado.escolas[escola_id]
        if not escola.elenco.esta_completo():
            # Compra pacotes padrão para cada posição necessária
            for pos in POSICOES_OBRIGATORIAS:
                pack_id = f"pack_{pos.value.lower()}_padrao"
                try:
                    cartas = AbridorPacotes.abrir_pacote(pack_id)
                    # IA escolhe a carta de maior overall
                    melhor_carta = max(cartas, key=lambda c: c.overall_base)
                    escola.elenco.escalar_carta(melhor_carta)
                except Exception:
                    pass
            escola.elenco.atualizar_quimica(nome_escola=escola.nome)
        return {}
