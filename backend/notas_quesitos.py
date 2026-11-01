import random

def Alegoria(carnavalesco, dinheiro):
        media_dinheiro = ((dinheiro - 500000) / (5000000 - 500000)) * (5 - 1) + 1
        media_dinheiro = round(media_dinheiro, 1)

        media_carnavalesco = ((carnavalesco - 0) / (100 - 0)) * (5 - 1) + 1
        media_carnavalesco = round(media_carnavalesco, 1)

        media_atributos = (media_carnavalesco + media_dinheiro) / 2

        if media_atributos < 3:
            nota_obtida = random.uniform(9, 9.8)
            nota = round(nota_obtida, 1)
        elif media_atributos >= 3 and media_atributos < 3.7:
            odds=[10, 10, 9.9, 9.9, 9.9, 9.9, 9.8, 9.8, 9.8, 9.7]
            nota = random.choice(odds)
        elif media_atributos >= 3.7 and media_atributos < 4:
            odds=[10, 10, 10, 10, 9.9, 9.9, 9.8, 9.8, 9.8, 9.7]
            nota = random.choice(odds)
        elif media_atributos >= 4 and media_atributos < 4.5:
            odds=[10, 10, 10, 10, 10, 10, 9.9, 9.9, 9.9, 9.8]
            nota = random.choice(odds)
        elif media_atributos >= 4.5:
            odds=[10, 10, 10, 10, 10, 10, 10, 10, 9.9, 9.9]
            nota = random.choice(odds)

        return nota

def Bateria(mestre):
        media_mestre = ((mestre - 0) / (100 - 0)) * (5 - 1) + 1
        media_mestre = round(media_mestre, 1)
            
        if media_mestre < 3.5:
            nota_obtida = random.uniform(9.6, 9.8)
            nota = round(nota_obtida, 1) 
        elif media_mestre >= 3.5 and media_mestre < 4:
            odds=[10, 10, 9.9, 9.9, 9.9, 9.9, 9.8, 9.8, 9.8, 9.7]
            nota = random.choice(odds)
        elif media_mestre >= 4:
            odds=[10, 10, 10, 10, 10, 10, 9.9, 9.9, 9.9, 9.8]
            nota = random.choice(odds)
        elif media_mestre >= 4.3:
            odds=[10, 10, 10, 10, 10, 10, 10, 10, 9.9, 9.9]
            nota = random.choice(odds)

        return nota

def Comissao(coreografo):
        media_coreografo = ((coreografo - 0) / (100 - 0)) * (5 - 1) + 1
        media_coreografo = round(media_coreografo, 1)

        if media_coreografo < 3.5:               
            nota_obtida = random.uniform(9, 9.7)
            nota = round(nota_obtida, 1)
        elif media_coreografo >= 3.5 and media_coreografo < 3.8:
            odds=[10, 10, 9.9, 9.9, 9.9, 9.9, 9.8, 9.8, 9.8, 9.7]
            nota = random.choice(odds)
        elif media_coreografo >= 3.7 and media_coreografo < 4:
            odds=[10, 10, 10, 10, 10, 9.9, 9.9, 9.9, 9.8, 9.8]
            nota = random.choice(odds)
        elif media_coreografo >= 4:
            odds=[10, 10, 10, 10, 10, 10, 9.9, 9.9, 9.8, 9.8]
            nota = random.choice(odds)

        return nota

def Casal(casal):
        media_casal = ((casal - 0) / (100 - 0)) * (5 - 1) + 1
        media_casal = round(media_casal, 1)

        if media_casal < 3.5:               
            nota_obtida = random.uniform(9.3, 9.9)
            nota = round(nota_obtida, 1)
        elif media_casal >= 3.5 and media_casal < 4:
            odds=[10, 10, 10, 10, 10, 9.9, 9.9, 9.9, 9.8, 9.7]
            nota = random.choice(odds)
        elif media_casal >= 4 and media_casal < 4.3:
            odds=[10, 10, 10, 10, 10, 10, 10, 9.9, 9.9, 9.9]
            nota = random.choice(odds)
        elif media_casal >= 4.3:
            odds=[10, 10, 10, 10, 10, 10, 10, 10, 9.9, 9.9]
            nota = random.choice(odds)

        return nota
      
def Fantasia(carnavalesco, dinheiro):
    media_dinheiro = ((dinheiro - 500000) / (5000000 - 500000)) * (5 - 1) + 1
    media_dinheiro = round(media_dinheiro, 1)

    media_carnavalesco = ((carnavalesco - 0) / (100 - 0)) * (5 - 1) + 1
    media_carnavalesco = round(media_carnavalesco, 1)

    media_atributos = (media_carnavalesco + media_dinheiro) / 2

    if media_atributos < 3:
        nota_obtida = random.uniform(9, 9.8)
        nota = round(nota_obtida, 1)
    elif media_atributos >= 3 and media_atributos < 4:
        odds=[10, 10, 9.9, 9.9, 9.9, 9.9, 9.8, 9.8, 9.8, 9.7]
        nota = random.choice(odds)
    elif media_atributos >= 4 and media_atributos < 4.3:
        odds=[10, 10, 10, 10, 10, 9.9, 9.9, 9.9, 9.8, 9.8]
        nota = random.choice(odds)
    elif media_atributos >= 4.3 and media_atributos < 4.5:
        odds=[10, 10, 10, 10, 10, 10, 9.9, 9.9, 9.9, 9.8]
        nota = random.choice(odds)
    elif media_atributos >= 4.5:
        odds=[10, 10, 10, 10, 10, 10, 10, 10, 9.9, 9.9]
        nota = random.choice(odds)
         
    return nota
             
def Harmonia(interprete, comunidade):
    media_comunidade = ((comunidade - 0) / (10 - 0)) * (5 - 1) + 1
    media_comunidade = round(media_comunidade, 1)

    media_interprete = ((interprete - 0) / (100 - 0)) * (5 - 1) + 1
    media_interprete = round(media_interprete, 1)

    media_atributos = (media_comunidade + media_interprete) / 2

    if media_atributos < 3:
        nota_obtida = random.uniform(9.4, 9.8)
        nota = round(nota_obtida, 1)
    elif media_atributos >= 3 and media_atributos < 4:
        odds=[10, 10, 10, 10, 9.9, 9.9, 9.9, 9.8, 9.8, 9.7]
        nota = random.choice(odds)
    elif media_atributos >= 4 and media_atributos < 4.3:
        odds=[10, 10, 10, 10, 10, 10, 9.9, 9.9, 9.9, 9.8]
        nota = random.choice(odds)
    elif media_atributos >= 4.3:
        odds=[10, 10, 10, 10, 10, 10, 10, 10, 9.9, 9.9]
        nota = random.choice(odds)
         
    return nota

def Evoluçao(diretor, comunidade):
    media_comunidade = ((comunidade - 0) / (10 - 0)) * (5 - 1) + 1
    media_comunidade = round(media_comunidade, 1)

    media_diretor = ((diretor - 0) / (100 - 0)) * (5 - 1) + 1
    media_diretor = round(media_diretor, 1)

    media_atributos = (media_comunidade + media_diretor) / 2

    if media_atributos < 3:
        nota_obtida = random.uniform(9, 9.7)
        nota = round(nota_obtida, 1)
    elif media_atributos >= 3 and media_atributos < 4:
        odds=[10, 10, 10, 10, 9.9, 9.9, 9.8, 9.8, 9.8, 9.7]
        nota = random.choice(odds)
    elif media_atributos >= 4 and media_atributos < 4.3:
        odds=[10, 10, 10, 10, 10, 9.9, 9.9, 9.9, 9.8, 9.8]
        nota = random.choice(odds)
    elif media_atributos >= 4.3:
        odds=[10, 10, 10, 10, 10, 10, 10, 9,9, 9.9, 9.9]
        nota = random.choice(odds)
         
    return nota

def Enredo(carnavalesco, argumento):
    media_carnavalesco = ((carnavalesco - 0) / (100 - 0)) * (5 - 1) + 1
    media_carnavalesco = round(media_carnavalesco, 1)

    media_argumento = ((argumento - 0) / (10 - 0)) * (5 - 1) + 1
    media_argumento = round(media_argumento, 1)

    media_atributos = (media_carnavalesco + media_argumento) / 2

    if media_atributos < 3:
        nota_obtida = random.uniform(9, 9.7)
        nota = round(nota_obtida, 1)
    elif media_atributos >= 3 and media_atributos < 4:
        odds=[10, 10, 10, 10, 9.9, 9.9, 9.8, 9.8, 9.7, 9.7]
        nota = random.choice(odds)
    elif media_atributos >= 4 and media_atributos < 4.5:
        odds=[10, 10, 10, 10, 10, 10, 9.9, 9.9, 9.8, 9.8]
        nota = random.choice(odds)
    elif media_atributos >= 4.5:
        odds=[10, 10, 10, 10, 10, 10, 10, 10, 9.9, 9.9]
        nota = random.choice(odds)
         
    return nota

def Samba(comunidade, argumento):
    media_comunidade = ((comunidade - 0) / (10 - 0)) * (5 - 1) + 1
    media_comunidade = round(media_comunidade, 1)

    media_argumento = ((argumento - 0) / (10 - 0)) * (5 - 1) + 1
    media_argumento = round(media_argumento, 1)

    media_atributos = (media_comunidade + media_argumento) / 2

    if media_atributos < 3:
        nota_obtida = random.uniform(9.4, 9.8)
        nota = round(nota_obtida, 1)
    elif media_atributos >= 3 and media_atributos < 4:
        odds=[10, 10, 10, 10, 10, 9.9, 9.9, 9.8, 9.8, 9.7]
        nota = random.choice(odds)
    elif media_atributos >= 4 and media_atributos < 4.3:
        odds=[10, 10, 10, 10, 10, 10, 10, 9.9, 9.9, 9.8]
        nota = random.choice(odds)
    elif media_atributos >= 4.3:
        odds=[10, 10, 10, 10, 10, 10, 10, 10, 9.9, 9.8]
        nota = random.choice(odds)
         
    return nota
