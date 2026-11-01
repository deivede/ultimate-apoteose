from flask import Blueprint, jsonify
from models import db, Escola, Apuracao
import notas_quesitos as nq
from quesito import Quesito

apuracao_bp = Blueprint('apuracao_bp', __name__)

@apuracao_bp.route('/api/apuracao', methods=['POST'])
def apuracao():
    escolas = Escola.query.all()
    
    # Limpa a tabela de apuração antes de uma nova apuração
    Apuracao.query.delete()
    db.session.commit()
    
    resultados = []
    
    for escola in escolas:
        # Recuperar os dados equivalentes ao array Escola de apuracao.py original
        # Original: nome, Comunidade, Orçamento, Carnavalesco, Mestre, Coreógrafo, Diretor, Intérprete, Enredo, Casal
        
        # O banco pode ter nulos, vamos tratar com 0
        orcamento = escola.orcamento or 0
        comunidade = escola.comunidade or 0
        
        carnavalesco = escola.carnavalesco.geral if escola.carnavalesco else 0
        mestre = escola.mestre.geral if escola.mestre else 0
        coreografo = escola.coreografo.geral if escola.coreografo else 0
        casal = escola.casal.geral if escola.casal else 0
        diretor = escola.diretor.geral if escola.diretor else 0
        interprete = escola.interprete.geral if escola.interprete else 0
        argumento_enredo = escola.enredo.argumento if escola.enredo else 0
        
        totalApuraçao = []
        
        totalAlegoria, notasAlegoria = Quesito(nq.Alegoria, carnavalesco, orcamento)
        totalApuraçao.append(totalAlegoria)
        
        totalFantasia, notasFantasia = Quesito(nq.Fantasia, carnavalesco, orcamento)
        totalApuraçao.append(totalFantasia)
        
        totalBateria, notasBateria = Quesito(nq.Bateria, mestre)
        totalApuraçao.append(totalBateria)
        
        totalComissao, notasComissao = Quesito(nq.Comissao, coreografo)
        totalApuraçao.append(totalComissao)
        
        totalCasal, notasCasal = Quesito(nq.Casal, casal)
        totalApuraçao.append(totalCasal)
        
        totalEvolucao, notasEvolucao = Quesito(nq.Evoluçao, diretor, comunidade)
        totalApuraçao.append(totalEvolucao)
        
        totalHarmonia, notasHarmonia = Quesito(nq.Harmonia, interprete, comunidade)
        totalApuraçao.append(totalHarmonia)
        
        totalEnredo, notasEnredo = Quesito(nq.Enredo, carnavalesco, argumento_enredo)
        totalApuraçao.append(totalEnredo)
        
        totalSamba, notasSamba = Quesito(nq.Samba, comunidade, argumento_enredo)
        totalApuraçao.append(totalSamba)
        
        totalFinal = round(sum(totalApuraçao), 1)
        
        # Salva no banco de dados SQLite
        nova_apuracao = Apuracao(
            escola=escola.nome,
            
            alegoria_t=totalAlegoria, alegoria_1=notasAlegoria[0], alegoria_2=notasAlegoria[1], alegoria_3=notasAlegoria[2], alegoria_4=notasAlegoria[3],
            fantasia_t=totalFantasia, fantasia_1=notasFantasia[0], fantasia_2=notasFantasia[1], fantasia_3=notasFantasia[2], fantasia_4=notasFantasia[3],
            bateria_t=totalBateria, bateria_1=notasBateria[0], bateria_2=notasBateria[1], bateria_3=notasBateria[2], bateria_4=notasBateria[3],
            comissao_t=totalComissao, comissao_1=notasComissao[0], comissao_2=notasComissao[1], comissao_3=notasComissao[2], comissao_4=notasComissao[3],
            casal_t=totalCasal, casal_1=notasCasal[0], casal_2=notasCasal[1], casal_3=notasCasal[2], casal_4=notasCasal[3],
            evolucao_t=totalEvolucao, evolucao_1=notasEvolucao[0], evolucao_2=notasEvolucao[1], evolucao_3=notasEvolucao[2], evolucao_4=notasEvolucao[3],
            harmonia_t=totalHarmonia, harmonia_1=notasHarmonia[0], harmonia_2=notasHarmonia[1], harmonia_3=notasHarmonia[2], harmonia_4=notasHarmonia[3],
            enredo_t=totalEnredo, enredo_1=notasEnredo[0], enredo_2=notasEnredo[1], enredo_3=notasEnredo[2], enredo_4=notasEnredo[3],
            samba_t=totalSamba, samba_1=notasSamba[0], samba_2=notasSamba[1], samba_3=notasSamba[2], samba_4=notasSamba[3]
        )
        db.session.add(nova_apuracao)
        
        resultados.append({
            "escola": escola.nome,
            "total": totalFinal,
            "quesitos": {
                "alegoria": {"total": totalAlegoria, "notas": notasAlegoria},
                "fantasia": {"total": totalFantasia, "notas": notasFantasia},
                "bateria": {"total": totalBateria, "notas": notasBateria},
                "comissao": {"total": totalComissao, "notas": notasComissao},
                "casal": {"total": totalCasal, "notas": notasCasal},
                "evolucao": {"total": totalEvolucao, "notas": notasEvolucao},
                "harmonia": {"total": totalHarmonia, "notas": notasHarmonia},
                "enredo": {"total": totalEnredo, "notas": notasEnredo},
                "samba": {"total": totalSamba, "notas": notasSamba}
            }
        })
        
    db.session.commit()
    
    # Ordenar por total final (descendente)
    resultados.sort(key=lambda x: x['total'], reverse=True)
    
    return jsonify({"status": "success", "data": resultados})
