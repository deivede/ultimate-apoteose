
from app import app
from models import db, CartaCasalMSPB, Item  # importe as tabelas que quiser
with app.app_context():
    # Buscar todos os registros
    casais = CartaCasalMSPB.query.all()
    
    print("\n--- Lista de Escolas ---")
    for casal in casais:
        # Usando o método to_dict() que você já tem no models.py:
        print(casal.to_dict())