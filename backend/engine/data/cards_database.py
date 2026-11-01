"""
cards_database.py
=================
Banco de dados inicial com cartas de profissionais reais do Carnaval
para alimentar os pacotes do Carnaval Ultimate Team (CUT).
"""

from engine.cards.card_model import CartaCarnaval, PosicaoCarta, RaridadeCarta, VertenteEstilo

DATABASE_CARTAS = [
    # ==========================================
    # CARNAVALESCOS
    # ==========================================
    CartaCarnaval(
        id="carn_rosa_magalhaes",
        nome="Rosa Magalhães",
        apelido="A Professora",
        posicao=PosicaoCarta.CARNAVALESCO,
        raridade=RaridadeCarta.ESPECIAL,
        overall_base=96,
        escola_berco="Imperatriz Leopoldinense",
        vertente=VertenteEstilo.BARROCO_LUXO,
        atributos_especificos={
            "pesquisa_historica": 99,
            "acabamento_plastico": 98,
            "fantasias": 97,
            "clareza_narrativa": 96,
            "inovacao": 90
        }
    ),
    CartaCarnaval(
        id="carn_joao_vitor",
        nome="João Vitor Araújo",
        apelido="João Vitor",
        posicao=PosicaoCarta.CARNAVALESCO,
        raridade=RaridadeCarta.OURO,
        overall_base=88,
        escola_berco="Paraíso do Tuiuti",
        vertente=VertenteEstilo.POPULAR_CULTURA,
        atributos_especificos={
            "pesquisa_historica": 89,
            "acabamento_plastico": 88,
            "fantasias": 87,
            "clareza_narrativa": 90,
            "inovacao": 89
        }
    ),
    CartaCarnaval(
        id="carn_mauro_quintaes",
        nome="Mauro Quintaes",
        apelido="Quintaes",
        posicao=PosicaoCarta.CARNAVALESCO,
        raridade=RaridadeCarta.PRATA,
        overall_base=80,
        escola_berco="Porto da Pedra",
        vertente=VertenteEstilo.CRITICA_SOCIAL,
        atributos_especificos={
            "pesquisa_historica": 81,
            "acabamento_plastico": 79,
            "fantasias": 80,
            "clareza_narrativa": 82,
            "inovacao": 81
        }
    ),
    CartaCarnaval(
        id="carn_leandro_vieira",
        nome="Leandro Vieira",
        apelido="Leandro Vieira",
        posicao=PosicaoCarta.CARNAVALESCO,
        raridade=RaridadeCarta.OURO,
        overall_base=91,
        escola_berco="Estação Primeira de Mangueira",
        vertente=VertenteEstilo.CRITICA_SOCIAL,
        atributos_especificos={
            "pesquisa_historica": 95,
            "acabamento_plastico": 91,
            "fantasias": 90,
            "clareza_narrativa": 93,
            "inovacao": 94
        }
    ),
    CartaCarnaval(
        id="carn_paulo_barros",
        nome="Paulo Barros",
        apelido="O Mago dos Efeitos",
        posicao=PosicaoCarta.CARNAVALESCO,
        raridade=RaridadeCarta.OURO,
        overall_base=89,
        escola_berco="Unidos da Tijuca",
        vertente=VertenteEstilo.CRITICA_SOCIAL,
        atributos_especificos={
            "pesquisa_historica": 82,
            "acabamento_plastico": 89,
            "fantasias": 85,
            "clareza_narrativa": 87,
            "inovacao": 98
        }
    ),
    CartaCarnaval(
        id="carn_joaosinho_trinta",
        nome="Joãosinho Trinta",
        apelido="Joãosinho",
        posicao=PosicaoCarta.CARNAVALESCO,
        raridade=RaridadeCarta.ESPECIAL,
        overall_base=97,
        escola_berco="Beija-Flor de Nilópolis",
        vertente=VertenteEstilo.BARROCO_LUXO,
        atributos_especificos={
            "pesquisa_historica": 94,
            "acabamento_plastico": 99,
            "fantasias": 98,
            "clareza_narrativa": 97,
            "inovacao": 99
        }
    ),
    CartaCarnaval(
        id="carn_cahê_rodrigues",
        nome="Cahê Rodrigues",
        apelido="Cahê",
        posicao=PosicaoCarta.CARNAVALESCO,
        raridade=RaridadeCarta.PRATA,
        overall_base=79,
        escola_berco="União da Ilha",
        vertente=VertenteEstilo.POPULAR_CULTURA,
        atributos_especificos={
            "pesquisa_historica": 80,
            "acabamento_plastico": 79,
            "fantasias": 78,
            "clareza_narrativa": 80,
            "inovacao": 77
        }
    ),
    CartaCarnaval(
        id="carn_jovem_promessa",
        nome="Danilo Abreu",
        apelido="Danilinho",
        posicao=PosicaoCarta.CARNAVALESCO,
        raridade=RaridadeCarta.BRONZE,
        overall_base=72,
        escola_berco="Inocentes de Belford Roxo",
        vertente=VertenteEstilo.POPULAR_CULTURA,
        atributos_especificos={
            "pesquisa_historica": 73,
            "acabamento_plastico": 71,
            "fantasias": 72,
            "clareza_narrativa": 74,
            "inovacao": 76
        }
    ),

    # ==========================================
    # MESTRES DE BATERIA
    # ==========================================
    CartaCarnaval(
        id="bat_mestre_cica",
        nome="Mestre Ciça",
        apelido="Ciça",
        posicao=PosicaoCarta.MESTRE_BATERIA,
        raridade=RaridadeCarta.OURO,
        overall_base=92,
        escola_berco="Unidos do Viradouro",
        vertente=VertenteEstilo.TECNICO_PRECISAO,
        atributos_especificos={
            "pressao_surdos": 95,
            "criatividade_bossas": 94,
            "sustentacao_ritmo": 92,
            "afinado_tamborins": 90
        }
    ),
    CartaCarnaval(
        id="bat_mestre_marcandre",
        nome="Mestre Marcão",
        apelido="Marcão",
        posicao=PosicaoCarta.MESTRE_BATERIA,
        raridade=RaridadeCarta.PRATA,
        overall_base=83,
        escola_berco="Acadêmicos do Salgueiro",
        vertente=VertenteEstilo.TRADICAO_CADENCIA,
        atributos_especificos={
            "pressao_surdos": 88,
            "criatividade_bossas": 81,
            "sustentacao_ritmo": 85,
            "afinado_tamborins": 82
        }
    ),
    CartaCarnaval(
        id="bat_mestre_rodrigo",
        nome="Mestre Rodrigo Explosão",
        apelido="Explosão",
        posicao=PosicaoCarta.MESTRE_BATERIA,
        raridade=RaridadeCarta.BRONZE,
        overall_base=73,
        escola_berco="Império da Tijuca",
        vertente=VertenteEstilo.AFRO_ANCESTRAL,
        atributos_especificos={
            "pressao_surdos": 76,
            "criatividade_bossas": 72,
            "sustentacao_ritmo": 74,
            "afinado_tamborins": 70
        }
    ),
    CartaCarnaval(
        id="bat_mestre_andre",
        nome="Mestre André",
        apelido="O Criador das Bossas",
        posicao=PosicaoCarta.MESTRE_BATERIA,
        raridade=RaridadeCarta.ESPECIAL,
        overall_base=97,
        escola_berco="Mocidade Independente de Padre Miguel",
        vertente=VertenteEstilo.TRADICAO_CADENCIA,
        atributos_especificos={
            "pressao_surdos": 98,
            "criatividade_bossas": 99,
            "sustentacao_ritmo": 97,
            "afinado_tamborins": 96
        }
    ),

    # ==========================================
    # INTÉRPRETES
    # ==========================================
    CartaCarnaval(
        id="int_neguinho",
        nome="Neguinho da Beija-Flor",
        apelido="Neguinho",
        posicao=PosicaoCarta.INTERPRETE,
        raridade=RaridadeCarta.ESPECIAL,
        overall_base=96,
        escola_berco="Beija-Flor de Nilópolis",
        vertente=VertenteEstilo.TRADICAO_CADENCIA,
        atributos_especificos={
            "potencia_vocal": 97,
            "sustentacao_desfile": 98,
            "afinacao": 95,
            "carisma_publico": 99
        }
    ),
    CartaCarnaval(
        id="int_tinga",
        nome="Tinga",
        apelido="Tinga",
        posicao=PosicaoCarta.INTERPRETE,
        raridade=RaridadeCarta.OURO,
        overall_base=90,
        escola_berco="Unidos de Vila Isabel",
        vertente=VertenteEstilo.POPULAR_CULTURA,
        atributos_especificos={
            "potencia_vocal": 91,
            "sustentacao_desfile": 90,
            "afinacao": 89,
            "carisma_publico": 92
        }
    ),
    CartaCarnaval(
        id="int_wander_pires",
        nome="Wander Pires",
        apelido="Wander Pires",
        posicao=PosicaoCarta.INTERPRETE,
        raridade=RaridadeCarta.OURO,
        overall_base=89,
        escola_berco="Mocidade Independente de Padre Miguel",
        vertente=VertenteEstilo.TECNICO_PRECISAO,
        atributos_especificos={
            "potencia_vocal": 93,
            "sustentacao_desfile": 88,
            "afinacao": 91,
            "carisma_publico": 86
        }
    ),
    CartaCarnaval(
        id="int_marquinho_art_samba",
        nome="Marquinho Art'Samba",
        apelido="Art'Samba",
        posicao=PosicaoCarta.INTERPRETE,
        raridade=RaridadeCarta.PRATA,
        overall_base=82,
        escola_berco="Estação Primeira de Mangueira",
        vertente=VertenteEstilo.TRADICAO_CADENCIA,
        atributos_especificos={
            "potencia_vocal": 84,
            "sustentacao_desfile": 82,
            "afinacao": 81,
            "carisma_publico": 83
        }
    ),
    CartaCarnaval(
        id="int_voz_acesso",
        nome="Beto do Terreiro",
        apelido="Beto",
        posicao=PosicaoCarta.INTERPRETE,
        raridade=RaridadeCarta.BRONZE,
        overall_base=71,
        escola_berco="Vigário Geral",
        vertente=VertenteEstilo.POPULAR_CULTURA,
        atributos_especificos={
            "potencia_vocal": 74,
            "sustentacao_desfile": 70,
            "afinacao": 72,
            "carisma_publico": 73
        }
    ),

    # ==========================================
    # CASAL DE MESTRE-SALA E PORTA-BANDEIRA
    # ==========================================
    CartaCarnaval(
        id="casal_selminha_claudinho",
        nome="Selminha Sorriso e Claudinho",
        apelido="Selminha & Claudinho",
        posicao=PosicaoCarta.CASAL_MS_PB,
        raridade=RaridadeCarta.ESPECIAL,
        overall_base=96,
        escola_berco="Beija-Flor de Nilópolis",
        vertente=VertenteEstilo.TRADICAO_CADENCIA,
        atributos_especificos={
            "sincronismo": 98,
            "elegancia_bailado": 97,
            "conducao_bandeira": 99,
            "giros_rapidez": 94
        }
    ),
    CartaCarnaval(
        id="casal_julinho_rute",
        nome="Julinho Nascimento e Rute Alves",
        apelido="Julinho & Rute",
        posicao=PosicaoCarta.CASAL_MS_PB,
        raridade=RaridadeCarta.OURO,
        overall_base=92,
        escola_berco="Unidos do Viradouro",
        vertente=VertenteEstilo.TECNICO_PRECISAO,
        atributos_especificos={
            "sincronismo": 94,
            "elegancia_bailado": 93,
            "conducao_bandeira": 93,
            "giros_rapidez": 91
        }
    ),
    CartaCarnaval(
        id="casal_sidclei_marcella",
        nome="Sidclei Santos e Marcella Alves",
        apelido="Sidclei & Marcella",
        posicao=PosicaoCarta.CASAL_MS_PB,
        raridade=RaridadeCarta.OURO,
        overall_base=91,
        escola_berco="Acadêmicos do Salgueiro",
        vertente=VertenteEstilo.TRADICAO_CADENCIA,
        atributos_especificos={
            "sincronismo": 92,
            "elegancia_bailado": 94,
            "conducao_bandeira": 92,
            "giros_rapidez": 89
        }
    ),
    CartaCarnaval(
        id="casal_marcinho_cristiane",
        nome="Marcinho e Cristiane",
        apelido="Marcinho & Cristiane",
        posicao=PosicaoCarta.CASAL_MS_PB,
        raridade=RaridadeCarta.PRATA,
        overall_base=81,
        escola_berco="Paraíso do Tuiuti",
        vertente=VertenteEstilo.POPULAR_CULTURA,
        atributos_especificos={
            "sincronismo": 82,
            "elegancia_bailado": 81,
            "conducao_bandeira": 83,
            "giros_rapidez": 80
        }
    ),
    CartaCarnaval(
        id="casal_jovem_promessa",
        nome="Lucas e Iasmim",
        apelido="Lucas & Iasmim",
        posicao=PosicaoCarta.CASAL_MS_PB,
        raridade=RaridadeCarta.BRONZE,
        overall_base=72,
        escola_berco="Arranco do Engenho de Dentro",
        vertente=VertenteEstilo.TECNICO_PRECISAO,
        atributos_especificos={
            "sincronismo": 73,
            "elegancia_bailado": 72,
            "conducao_bandeira": 71,
            "giros_rapidez": 74
        }
    ),

    # ==========================================
    # COREÓGRAFOS (COMISSÃO DE FRENTE)
    # ==========================================
    CartaCarnaval(
        id="cor_priscilla_rodrigo",
        nome="Priscilla Mota e Rodrigo Negri",
        apelido="Priscilla & Rodrigo",
        posicao=PosicaoCarta.COREOGRAFO,
        raridade=RaridadeCarta.OURO,
        overall_base=94,
        escola_berco="Unidos do Viradouro",
        vertente=VertenteEstilo.TECNICO_PRECISAO,
        atributos_especificos={
            "truque_cenico": 96,
            "impacto_visual": 95,
            "sincronia_danca": 94,
            "emocao_narrativa": 93
        }
    ),
    CartaCarnaval(
        id="cor_carlinhos_jesus",
        nome="Carlinhos de Jesus",
        apelido="Carlinhos de Jesus",
        posicao=PosicaoCarta.COREOGRAFO,
        raridade=RaridadeCarta.ESPECIAL,
        overall_base=95,
        escola_berco="Estação Primeira de Mangueira",
        vertente=VertenteEstilo.TRADICAO_CADENCIA,
        atributos_especificos={
            "truque_cenico": 92,
            "impacto_visual": 96,
            "sincronia_danca": 97,
            "emocao_narrativa": 96
        }
    ),
    CartaCarnaval(
        id="cor_marcelo_misailidis",
        nome="Marcelo Misailidis",
        apelido="Misailidis",
        posicao=PosicaoCarta.COREOGRAFO,
        raridade=RaridadeCarta.PRATA,
        overall_base=83,
        escola_berco="Beija-Flor de Nilópolis",
        vertente=VertenteEstilo.BARROCO_LUXO,
        atributos_especificos={
            "truque_cenico": 85,
            "impacto_visual": 84,
            "sincronia_danca": 82,
            "emocao_narrativa": 83
        }
    ),
    CartaCarnaval(
        id="cor_coreografo_acesso",
        nome="Tiago Gomes",
        apelido="Tiago",
        posicao=PosicaoCarta.COREOGRAFO,
        raridade=RaridadeCarta.BRONZE,
        overall_base=73,
        escola_berco="Estácio de Sá",
        vertente=VertenteEstilo.AFRO_ANCESTRAL,
        atributos_especificos={
            "truque_cenico": 72,
            "impacto_visual": 75,
            "sincronia_danca": 73,
            "emocao_narrativa": 74
        }
    )
]
