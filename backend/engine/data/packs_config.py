"""
packs_config.py
===============
Configuração dos Pacotes de Cartas disponíveis na loja do jogo.
Define preços em Créditos e probabilidades (odds) por raridade.
"""

from engine.cards.card_model import PosicaoCarta, RaridadeCarta

CONFIG_PACOTES = [
    # -------------------------------------------------------------
    # Pacotes Específicos por Posição (Player Picks de 3 escolhe 1)
    # -------------------------------------------------------------
    {
        "id": "pack_carnavalesco_padrao",
        "nome": "Pacote de Carnavalesco",
        "tipo": "PICK",
        "posicao_filtrada": PosicaoCarta.CARNAVALESCO.value,
        "preco_creditos": 150000,
        "quantidade_opcoes": 3,
        "odds_raridade": {
            RaridadeCarta.BRONZE.value: 0.50,
            RaridadeCarta.PRATA.value: 0.35,
            RaridadeCarta.OURO.value: 0.13,
            RaridadeCarta.ESPECIAL.value: 0.02
        },
        "descricao": "Abra e escolha 1 entre 3 Carnavalescos disponíveis para assinar o seu projeto."
    },
    {
        "id": "pack_carnavalesco_premium",
        "nome": "Pacote Ouro de Carnavalesco",
        "tipo": "PICK",
        "posicao_filtrada": PosicaoCarta.CARNAVALESCO.value,
        "preco_creditos": 450000,
        "quantidade_opcoes": 3,
        "odds_raridade": {
            RaridadeCarta.BRONZE.value: 0.05,
            RaridadeCarta.PRATA.value: 0.40,
            RaridadeCarta.OURO.value: 0.45,
            RaridadeCarta.ESPECIAL.value: 0.10
        },
        "descricao": "Alta chance de carnavalescos consagrados e lendas como Rosa Magalhães e João Vitor Araújo."
    },
    {
        "id": "pack_bateria_padrao",
        "nome": "Pacote de Mestre de Bateria",
        "tipo": "PICK",
        "posicao_filtrada": PosicaoCarta.MESTRE_BATERIA.value,
        "preco_creditos": 120000,
        "quantidade_opcoes": 3,
        "odds_raridade": {
            RaridadeCarta.BRONZE.value: 0.50,
            RaridadeCarta.PRATA.value: 0.35,
            RaridadeCarta.OURO.value: 0.12,
            RaridadeCarta.ESPECIAL.value: 0.03
        },
        "descricao": "Defina o comandante do ritmo da sua agremiação (Ciça, Marcão, etc.)."
    },
    {
        "id": "pack_bateria_ouro",
        "nome": "Pacote Ouro de Bateria",
        "tipo": "PICK",
        "posicao_filtrada": PosicaoCarta.MESTRE_BATERIA.value,
        "preco_creditos": 350000,
        "quantidade_opcoes": 3,
        "odds_raridade": {
            RaridadeCarta.BRONZE.value: 0.05,
            RaridadeCarta.PRATA.value: 0.45,
            RaridadeCarta.OURO.value: 0.40,
            RaridadeCarta.ESPECIAL.value: 0.10
        },
        "descricao": "Garantia de mestres de alto gabarito técnico para garantir a nota 10."
    },
    {
        "id": "pack_interprete_padrao",
        "nome": "Pacote de Voz Oficial (Intérprete)",
        "tipo": "PICK",
        "posicao_filtrada": PosicaoCarta.INTERPRETE.value,
        "preco_creditos": 130000,
        "quantidade_opcoes": 3,
        "odds_raridade": {
            RaridadeCarta.BRONZE.value: 0.50,
            RaridadeCarta.PRATA.value: 0.35,
            RaridadeCarta.OURO.value: 0.12,
            RaridadeCarta.ESPECIAL.value: 0.03
        },
        "descricao": "Escolha a voz que vai conduzir o hino da sua escola no carro de som."
    },
    {
        "id": "pack_casal_padrao",
        "nome": "Pacote de 1º Casal de MS e PB",
        "tipo": "PICK",
        "posicao_filtrada": PosicaoCarta.CASAL_MS_PB.value,
        "preco_creditos": 140000,
        "quantidade_opcoes": 3,
        "odds_raridade": {
            RaridadeCarta.BRONZE.value: 0.45,
            RaridadeCarta.PRATA.value: 0.40,
            RaridadeCarta.OURO.value: 0.12,
            RaridadeCarta.ESPECIAL.value: 0.03
        },
        "descricao": "O bailado sagrado que defende o pavilhão da agremiação."
    },
    {
        "id": "pack_coreografo_padrao",
        "nome": "Pacote de Coreógrafo (Comissão de Frente)",
        "tipo": "PICK",
        "posicao_filtrada": PosicaoCarta.COREOGRAFO.value,
        "preco_creditos": 120000,
        "quantidade_opcoes": 3,
        "odds_raridade": {
            RaridadeCarta.BRONZE.value: 0.50,
            RaridadeCarta.PRATA.value: 0.35,
            RaridadeCarta.OURO.value: 0.12,
            RaridadeCarta.ESPECIAL.value: 0.03
        },
        "descricao": "O cartão de visitas da escola na avenida."
    }
]
