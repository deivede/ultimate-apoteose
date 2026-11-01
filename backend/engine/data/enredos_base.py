"""
enredos_base.py
===============
Catálogo de temas e enredos com vertentes que geram entrosamento com as Cartas.
"""

from engine.cards.card_model import VertenteEstilo

ENREDOS_DISPONIVEIS = [
    {
        "id": "afro_ancestral",
        "titulo": "Ori: A Chama Ancestral que Ilumina o Orum",
        "categoria": "Afro / Mitológico",
        "vertente_alvo": VertenteEstilo.AFRO_ANCESTRAL.value,
        "custo_pesquisa": 150000.0,
        "impacto_creditos": -150000.0,
        "buffs_posicoes": {
            "CARNAVALESCO": +3.0,
            "INTERPRETE": +2.0,
            "MESTRE_BATERIA": +3.0
        },
        "descricao": "Enredo ancestral. Gera entrosamento máximo com profissionais da vertente Afro e fortalece o ritmo da bateria."
    },
    {
        "id": "barroco_imperio",
        "titulo": "O Canto das Três Marias: O Barroco Dourado das Minas Gerais",
        "categoria": "Barroco e Luxo Acadêmico",
        "vertente_alvo": VertenteEstilo.BARROCO_LUXO.value,
        "custo_pesquisa": 250000.0,
        "impacto_creditos": -250000.0,
        "buffs_posicoes": {
            "CARNAVALESCO": +5.0,
            "CASAL_MS_PB": +3.0
        },
        "descricao": "Luxo imperial e riqueza estética. Dá enorme bônus a carnavalescos refinados como Rosa Magalhães e ao bailado do casal."
    },
    {
        "id": "patrocinado_cidade",
        "titulo": "Das Minas ao Eldorado: O Canto de uma Terra Fértil",
        "categoria": "Patrocinado / CEP",
        "vertente_alvo": VertenteEstilo.POPULAR_CULTURA.value,
        "custo_pesquisa": 0.0,
        "impacto_creditos": +800000.0,  # Aporte financeiro!
        "buffs_posicoes": {
            "CARNAVALESCO": -2.0,       # Tema engessado exige malabarismo plástico
            "DIRETOR_CARNAVAL": +2.0
        },
        "descricao": "Alto patrocínio comercial em créditos. Mais verba para pacotes, mas exige habilidade do carnavalesco para evitar notas frias."
    },
    {
        "id": "critica_social",
        "titulo": "Brasil, Mostra a Tua Cara: Os Palhaços do Picadeiro Real",
        "categoria": "Crítica Social e Vanguarda",
        "vertente_alvo": VertenteEstilo.CRITICA_SOCIAL.value,
        "custo_pesquisa": 100000.0,
        "impacto_creditos": -100000.0,
        "buffs_posicoes": {
            "CARNAVALESCO": +4.0,
            "COREOGRAFO": +4.0
        },
        "descricao": "Irreverência e teatralização. Favorece carnavalescos arrojados (como Paulo Barros e Leandro Vieira) e comissões teatrais."
    }
]
