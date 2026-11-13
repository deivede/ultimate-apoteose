"""
Módulo responsável pelo sorteio de cartas para o inventário do jogador.
"""
import random
from services.cartas_config import (
    TIPOS_CARTAS_CONFIG,
    serializar_carta,
    obter_slots_metadata,
)


def sortear_inventario_jogador(cartas_por_tipo=3):
    """
    Sorteia aleatoriamente `cartas_por_tipo` cartas únicas para cada um dos 9 tipos.
    Retorna o inventário sorteado (27 cartas por padrão) e os metadados dos 9 slots.
    """
    inventory = []

    for item_cfg in TIPOS_CARTAS_CONFIG:
        model = item_cfg['model']
        all_records = model.query.all()
        sampled = random.sample(all_records, min(cartas_por_tipo, len(all_records)))

        for rec in sampled:
            inventory.append(serializar_carta(rec, item_cfg))

    slots_meta = obter_slots_metadata()

    return {
        'inventory': inventory,
        'slots': slots_meta,
        'totalCards': len(inventory),
    }
