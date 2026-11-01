"""
mercado.py
==========
Fase 7: O Jogo das Cadeiras (Mercado de Transferências do Carnaval).
Ocorre imediatamente após a Apuração:
- Escolas comemoram ou demitem profissionais após o resultado.
- Janela de contratações de artistas (Carnavalescos, Mestres de Bateria, Intérpretes, Casais, etc.).
- Renovação orçamentária para a nova temporada (premiação, cotas de TV e patrocínios).
- Ao finalizar o mercado, o ano avança (ex: 2026 -> 2027) e a nova temporada reinicia na fase de ENREDO.
"""

from typing import Any, Dict, List
from engine.state import EstadoJogo, FaseJogo
from engine.phases.base_phase import FaseBase


class FaseMercado(FaseBase):
    @property
    def nome(self) -> str:
        return "MERCADO"

    def obter_opcoes(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        """Apresenta os profissionais disponíveis no mercado e o elenco atual da escola."""
        escola = estado.escolas[escola_id]

        # Lista de artistas disponíveis para contratação na janela
        artistas_mercado = [
            {
                "id": 101,
                "nome": "Leandro de Castro",
                "funcao": "Carnavalesco",
                "salario_temporada": 400000.0,
                "reputacao": 92.0,
                "estilo": "Plástica Grandiosa e Barroca",
                "bonus_quesito": {"alegorias_aderecos": +8.0, "fantasias": +7.0, "enredo": +5.0}
            },
            {
                "id": 102,
                "nome": "Mestre Ciça Jr.",
                "funcao": "Mestre de Bateria",
                "salario_temporada": 250000.0,
                "reputacao": 95.0,
                "estilo": "Cadência Firme e Bossas Arrojadas",
                "bonus_quesito": {"bateria": +9.0, "harmonia": +4.0}
            },
            {
                "id": 103,
                "nome": "Neguinho da Favela",
                "funcao": "Intérprete Oficial",
                "salario_temporada": 300000.0,
                "reputacao": 94.0,
                "estilo": "Voz Marcante e Condução Empolgante",
                "bonus_quesito": {"harmonia": +8.0, "samba_enredo": +6.0}
            },
            {
                "id": 104,
                "nome": "Priscilla e Rodrigo (Casal)",
                "funcao": "1º Casal de MS/PB",
                "salario_temporada": 220000.0,
                "reputacao": 96.0,
                "estilo": "Bailado Tradicional e Sincronismo Absoluto",
                "bonus_quesito": {"mestre_sala_porta_bandeira": +10.0}
            }
        ]

        return {
            "fase": self.nome,
            "escola": escola.nome,
            "saldo_caixa": escola.atributos.orcamento,
            "artistas_disponiveis": artistas_mercado
        }

    def processar_escolha(self, estado: EstadoJogo, escola_id: int, escolha: Dict[str, Any]) -> Dict[str, Any]:
        """
        escolha = {
            "acao": "CONTRATAR" ou "CONCLUIR_MERCADO",
            "artista_id": 101 # se CONTRATAR
        }
        """
        acao = escolha.get("acao", "CONCLUIR_MERCADO")
        escola = estado.escolas[escola_id]

        if acao == "CONTRATAR":
            artista_id = escolha.get("artista_id")
            artistas = self.obter_opcoes(estado, escola_id)["artistas_disponiveis"]
            artista = next((a for a in artistas if a["id"] == artista_id), None)

            if not artista:
                raise ValueError(f"Artista ID {artista_id} não encontrado.")

            if escola.atributos.orcamento < artista["salario_temporada"]:
                raise ValueError("Orçamento insuficiente para bancar a contratação deste artista.")

            # Aplica salário no caixa
            escola.atributos.aplicar_modificador(
                atributo="orcamento",
                delta=-artista["salario_temporada"],
                fase=self.nome,
                descricao=f"Contratação de {artista['nome']} ({artista['funcao']})"
            )

            # Aplica bônus de habilidade nos quesitos
            for q, bonus in artista.get("bonus_quesito", {}).items():
                escola.atributos.aplicar_modificador(
                    atributo=q,
                    delta=bonus,
                    fase=self.nome,
                    descricao=f"Talento do novo {artista['funcao']}: {artista['nome']}"
                )

            return {
                "sucesso": True,
                "mensagem": f"{artista['nome']} contratado como {artista['funcao']}!",
                "saldo_restante": escola.atributos.orcamento
            }

        elif acao == "CONCLUIR_MERCADO":
            # Avança a temporada para o próximo ano
            estado.ano += 1
            estado.temporada_numero += 1

            # Reseta as decisões temporárias da temporada anterior
            estado.decisoes_temporada.clear()

            # Concede a nova verba anual de subvenção da LIESA / TV para todas as escolas
            for esc in estado.escolas.values():
                esc.atributos.aplicar_modificador(
                    atributo="orcamento",
                    delta=4000000.0,
                    fase=self.nome,
                    descricao=f"Subvenção e cotas de patrocínio do Carnaval de {estado.ano}"
                )

            return {
                "sucesso": True,
                "mensagem": f"Mercado fechado! Bem-vindo ao ciclo do Carnaval de {estado.ano}!",
                "novo_ano": estado.ano,
                "proxima_fase": estado.fase_atual.value
            }

        else:
            raise ValueError(f"Ação de mercado '{acao}' inválida.")

    def simular_ia(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        return {}
