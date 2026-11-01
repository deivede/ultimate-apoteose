def Quesito(quesito_func, p1, p2=0):
    notas = []
    i = 1

    while i <= 4:
        if p2 != 0:
          nota = quesito_func(p1, p2)
          notas.append(nota)
        else:
          nota = quesito_func(p1)
          notas.append(nota)
           
        if i == 1:
          menorNota = nota
        else: 
          if nota < menorNota:
            menorNota = nota               
        i += 1

    notasCorte = notas.copy()
    notasCorte.remove(menorNota)
    totalNotas = sum(notasCorte)
    totalJurados = round(totalNotas, 1)

    return totalJurados, notas
