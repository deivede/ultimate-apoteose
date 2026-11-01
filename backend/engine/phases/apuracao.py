"""
apuracao.py
===========
Fase de Apuração baseada nas Cartas do Elenco (Carnaval Ultimate Team).
Cada quesito da LIESA é avaliado com base no overall efetivo da Carta correspondente:
- Bateria: Mestre de Bateria
- Samba-Enredo & Harmonia: Intérprete + Mestre de Bateria
- Comissão de Frente: Coreógrafo
- Mestre-Sala e Porta-Bandeira: 1º Casal de MS/PB
- Alegorias & Fantasias & Enredo: Carnavalesco
- Evolução: Trabalho conjunto do elenco e entrosamento geral
"""

import random
from typing import Any, Dict, List
from engine.state import EstadoJogo
from engine.phases.base_phase import FaseBase
from engine.cards.card_model import PosicaoCarta

QUESITOS_NOMES = [
    "bateria",
    "samba_enredo",
    "harmonia",
    "evolucao",
    "enredo",
    "alegorias_aderecos",
    "fantasias",
    "comissao_frente",
    "mestre_sala_porta_bandeira"
]


class FaseApuracao(FaseBase):
    @property
    def nome(self) -> str:
        return "APURACAO"

    def _converter_overall_em_nota(self, overall: float) -> float:
        """
        Mapeia o overall efetivo da carta (50 a 99) nas notas reais dos jurados (9.4 a 10.0).
        """
        if overall >= 94:
            odds = [10.0, 10.0, 10.0, 10.0, 10.0, 10.0, 10.0, 10.0, 9.9, 9.9]
        elif overall >= 88:
            odds = [10.0, 10.0, 10.0, 10.0, 10.0, 9.9, 9.9, 9.9, 9.8, 9.8]
        elif overall >= 80:
            odds = [10.0, 10.0, 9.9, 9.9, 9.9, 9.8, 9.8, 9.8, 9.7, 9.7]
        elif overall >= 74:
            odds = [9.9, 9.9, 9.8, 9.8, 9.8, 9.7, 9.7, 9.6, 9.6, 9.5]
        else:
            odds = [9.7, 9.6, 9.6, 9.5, 9.5, 9.4, 9.4, 9.3, 9.2, 9.0]

        return random.choice(odds)

    def obter_opcoes(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        return {
            "fase": self.nome,
            "mensagem": "Quarta-Feira de Cinzas! Os envelopes dos jurados estão lacrados na Apoteose.",
            "quesitos": QUESITOS_NOMES
        }

    def processar_escolha(self, estado: EstadoJogo, escola_id: int, escolha: Dict[str, Any] = None) -> Dict[str, Any]:
        """
        Calcula as notas dos jurados para todas as escolas com base nas cartas de seus elencos.
        """
        resultados = []

        for esc_id, escola in estado.escolas.items():
            elenco = escola.elenco
            
            # Recupera as cartas titulares
            c_carnavalesco = elenco.obter_carta(PosicaoCarta.CARNAVALESCO)
            c_bateria = elenco.obter_carta(PosicaoCarta.MESTRE_BATERIA)
            c_interprete = elenco.obter_carta(PosicaoCarta.INTERPRETE)
            c_casal = elenco.obter_carta(PosicaoCarta.CASAL_MS_PB)
            c_coreografo = elenco.obter_carta(PosicaoCarta.COREOGRAFO)

            # Overalls efetivos das cartas (com químicas e buffs)
            ovr_carn = c_carnavalesco.overall_efetivo if c_carnavalesco else 75.0
            ovr_bat = c_bateria.overall_efetivo if c_bateria else 75.0
            ovr_int = c_interprete.overall_efetivo if c_interprete else 75.0
            ovr_casal = c_casal.overall_efetivo if c_casal else 75.0
            ovr_cor = c_coreografo.overall_efetivo if c_coreografo else 75.0

            # Mapeamento do poder de cada quesito pelas cartas
            poder_quesito = {
                "bateria": ovr_bat,
                "samba_enredo": (ovr_int * 0.6) + (ovr_bat * 0.4),
                "harmonia": (ovr_int * 0.7) + (ovr_bat * 0.3),
                "evolucao": (ovr_bat * 0.4) + (ovr_carn * 0.3) + (ovr_cor * 0.3),
                "enredo": ovr_carn,
                "alegorias_aderecos": ovr_carn,
                "fantasias": ovr_carn,
                "comissao_frente": ovr_cor,
                "mestre_sala_porta_bandeira": ovr_casal
            }

            detalhes_quesitos = {}
            total_geral = 0.0

            for q_nome in QUESITOS_NOMES:
                poder = poder_quesito.get(q_nome, 75.0)
                # 4 jurados avaliam
                notas = [self._converter_overall_em_nota(poder) for _ in range(4)]
                menor = min(notas)
                validas = list(notas)
                validas.remove(menor)
                soma = round(sum(validas), 1)
                total_geral += soma

                detalhes_quesitos[q_nome] = {
                    "notas": notas,
                    "menor_descartada": menor,
                    "validas": validas,
                    "total": soma
                }

            total_geral = round(total_geral, 1)

            resultados.append({
                "escola_id": esc_id,
                "nome": escola.nome,
                "eh_jogador": escola.eh_jogador,
                "total": total_geral,
                "quesitos": detalhes_quesitos
            })

        resultados.sort(key=lambda x: x["total"], reverse=True)
        for i, res in enumerate(resultados, 1):
            res["colocacao"] = i

        campea = resultados[0]
        rebaixada = resultados[-1]

        return {
            "sucesso": True,
            "mensagem": f"A Campeã do Carnaval de {estado.ano} é a {campea['nome']}!",
            "campea": campea["nome"],
            "rebaixada": rebaixada["nome"],
            "classificacao_geral": resultados
        }

    def simular_ia(self, estado: EstadoJogo, escola_id: int) -> Dict[str, Any]:
        return {}
