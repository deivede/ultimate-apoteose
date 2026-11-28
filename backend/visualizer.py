
from app import app
from models import db, CartaCasalMSPB, CartaCarnavalesco, CartaCoreografo, CartaSamba, CartaDiretorCarnaval, CartaEscola, CartaMestreBateria, CartaInterprete, Item  # importe as tabelas que quiser
with app.app_context():
    # Buscar todos os registros
    casais = CartaCasalMSPB.query.all()
    carnavalescos = CartaCarnavalesco.query.all()
    coreografos = CartaCoreografo.query.all()
    sambas = CartaSamba.query.all()
    diretores = CartaDiretorCarnaval.query.all()
    escolas = CartaEscola.query.all()
    mestres = CartaMestreBateria.query.all()
    interpretes = CartaInterprete.query.all()
    
    
    def printModels(profissionais):
        for profissional in profissionais:
            # Usando o método to_dict() que você já tem no models.py:
            print(profissional.to_dict())

    printModels(carnavalescos)