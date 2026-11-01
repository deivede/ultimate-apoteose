"""
workflow.py
===========
Orquestrador central do fluxo do jogo (Carnaval Ultimate Team).
Workflow:
1. SETUP -> Escolhe a escola do jogador
2. LOJA_PACOTES -> Compra pacotes com créditos iniciais e monta o elenco
3. ESCOLHA_ENREDO -> Define temática (ativa químicas e buffs nas cartas)
4. ESCOLHA_SAMBA -> Afeta intérprete e bateria
5. BARRACAO -> Afeta o carnavalesco e plástica
6. ENSAIOS -> Treinos que concedem buffs ao elenco
7. DESFILE -> Estratégia de pista e eventos
8. APURACAO -> Jurados dão notas baseadas no overall efetivo das cartas
9. MERCADO -> Premiação em créditos e novos pacotes para a temporada seguinte!
"""

from typing import Any, Dict, Optional
from engine.state import EstadoJogo, FaseJogo, DadosEscolaParticipante
from engine.cards.lineup import POSICOES_OBRIGATORIAS
from engine.data.cards_database import DATABASE_CARTAS
from engine.phases import (
    FaseSetup,
    FaseLojaPacotes,
    FaseEnredo,
    FaseSamba,
    FaseBarracao,
    FaseEnsaios,
    FaseDesfile,
    FaseApuracao,
    FaseMercado
)

FASES_INSTANCIAS = {
    FaseJogo.SETUP: FaseSetup(),
    FaseJogo.LOJA_PACOTES: FaseLojaPacotes(),
    FaseJogo.ESCOLHA_ENREDO: FaseEnredo(),
    FaseJogo.ESCOLHA_SAMBA: FaseSamba(),
    FaseJogo.BARRACAO: FaseBarracao(),
    FaseJogo.ENSAIOS: FaseEnsaios(),
    FaseJogo.DESFILE: FaseDesfile(),
    FaseJogo.APURACAO: FaseApuracao(),
    FaseJogo.MERCADO: FaseMercado()
}

PROXIMA_FASE = {
    FaseJogo.SETUP: FaseJogo.LOJA_PACOTES,
    FaseJogo.LOJA_PACOTES: FaseJogo.ESCOLHA_ENREDO,
    FaseJogo.ESCOLHA_ENREDO: FaseJogo.ESCOLHA_SAMBA,
    FaseJogo.ESCOLHA_SAMBA: FaseJogo.BARRACAO,
    FaseJogo.BARRACAO: FaseJogo.ENSAIOS,
    FaseJogo.ENSAIOS: FaseJogo.DESFILE,
    FaseJogo.DESFILE: FaseJogo.APURACAO,
    FaseJogo.APURACAO: FaseJogo.MERCADO,
    FaseJogo.MERCADO: FaseJogo.LOJA_PACOTES
}


class GerenciadorTemporada:
    def __init__(self, estado: Optional[EstadoJogo] = None):
        self.estado = estado or self._criar_estado_inicial_padrao()

    def _criar_estado_inicial_padrao(self) -> EstadoJogo:
        escolas_iniciais = [
            (1, "Beija-Flor de Nilópolis", "Azul e Branco", 1500000.0),
            (2, "Imperatriz Leopoldinense", "Verde, Branco e Ouro", 1400000.0),
            (3, "Acadêmicos do Grande Rio", "Vermelho, Verde e Branco", 1600000.0),
            (4, "Acadêmicos do Salgueiro", "Vermelho e Branco", 1450000.0),
            (5, "Mocidade Independente de Padre Miguel", "Verde e Branco", 1300000.0),
            (6, "Unidos do Viradouro", "Vermelho e Branco", 1550000.0),
            (7, "Estação Primeira de Mangueira", "Verde e Rosa", 1400000.0),
            (8, "Portela", "Azul e Branco", 1350000.0),
            (9, "Paraíso do Tuiuti", "Azul Pavão e Amarelo Ouro", 1200000.0),
            (10, "Unidos de Vila Isabel", "Azul e Branco", 1400000.0),
            (11, "Unidos da Tijuca", "Azul Pavão e Amarelo Ouro", 1300000.0),
            (12, "União de Maricá", "Vermelho, Dourado e Branco", 1250000.0)
        ]

        estado = EstadoJogo(ano=2026, temporada_numero=1, fase_atual=FaseJogo.SETUP)

        for esc_id, nome, cores, creditos in escolas_iniciais:
            estado.escolas[esc_id] = DadosEscolaParticipante(
                id=esc_id,
                nome=nome,
                cores=cores,
                creditos=creditos
            )

        return estado

    def obter_fase_atual(self) -> FaseJogo:
        return self.estado.fase_atual

    def obter_opcoes_fase_atual(self) -> Dict[str, Any]:
        fase_handler = FASES_INSTANCIAS[self.estado.fase_atual]
        escola_id = self.estado.escola_jogador_id or 1
        return fase_handler.obter_opcoes(self.estado, escola_id)

    def executar_escolha_jogador(self, escolha: Dict[str, Any]) -> Dict[str, Any]:
        fase_handler = FASES_INSTANCIAS[self.estado.fase_atual]
        escola_id = self.estado.escola_jogador_id or escolha.get("escola_id_alvo", 1)

        # 1. Executa a decisão do jogador
        resultado = fase_handler.processar_escolha(self.estado, escola_id, escolha)

        # 2. Controla o momento de avançar de fase
        avancar = True
        if self.estado.fase_atual == FaseJogo.LOJA_PACOTES:
            # Na loja, só avança quando o jogador clica em 'CONCLUIR_ELENCO'
            avancar = (escolha.get("acao") == "CONCLUIR_ELENCO")
        elif self.estado.fase_atual == FaseJogo.MERCADO:
            avancar = (escolha.get("acao") == "CONCLUIR_MERCADO")

        if avancar:
            # IA simula suas escolhas para a fase concluída
            if self.estado.fase_atual not in [FaseJogo.SETUP, FaseJogo.APURACAO]:
                for esc_id, escola in self.estado.escolas.items():
                    if esc_id != self.estado.escola_jogador_id:
                        fase_handler.simular_ia(self.estado, esc_id)

            if self.estado.fase_atual in PROXIMA_FASE:
                proxima = PROXIMA_FASE[self.estado.fase_atual]
                self.estado.fase_atual = proxima
                resultado["nova_fase"] = proxima.value

        return resultado

    def obter_resumo_jogo(self) -> Dict[str, Any]:
        escola_jogador = self.estado.obter_escola_jogador()
        return {
            "ano": self.estado.ano,
            "temporada": self.estado.temporada_numero,
            "fase_atual": self.estado.fase_atual.value,
            "escola_jogador": {
                "id": escola_jogador.id,
                "nome": escola_jogador.nome,
                "cores": escola_jogador.cores,
                "creditos": escola_jogador.creditos,
                "elenco": escola_jogador.elenco.to_dict(),
                "elenco_completo": escola_jogador.elenco.esta_completo()
            } if escola_jogador else None,
            "total_escolas": len(self.estado.escolas)
        }
