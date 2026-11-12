import os
import sys
import random
from datetime import datetime, timezone

# Ensure backend directory is in python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from flask import Flask, jsonify, request
from flask_cors import CORS
from config import Config
from models import (
    db, Item, CartaEscola, CartaCarnavalesco, CartaEnredo, CartaSamba,
    CartaInterprete, CartaCoreografo, CartaMestreBateria, CartaDiretorCarnaval, CartaCasalMSPB
)

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Enable CORS for frontend communication
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # Initialize extensions
    db.init_app(app)

    # Ensure tables exist and seed demo items on initial setup
    with app.app_context():
        db.create_all()
        if Item.query.count() == 0:
            sample_items = [
                Item(title="Welcome to your new project", description="Clean boilerplate with Flask backend & React Vite frontend.", status="completed"),
                Item(title="Explore API endpoints", description="Check /api/health and /api/items to see how data flows.", status="active"),
                Item(title="Build your new business logic", description="Add your new database models, services, and UI components.", status="pending")
            ]
            db.session.add_all(sample_items)
            db.session.commit()

    # Routes
    @app.route('/api/health', methods=['GET'])
    def health_check():
        return jsonify({
            'status': 'online',
            'service': 'Flask REST API',
            'database': 'connected',
            'timestamp': datetime.now(timezone.utc).isoformat()
        }), 200

    @app.route('/api/items', methods=['GET'])
    def get_items():
        items = Item.query.order_by(Item.id.desc()).all()
        return jsonify([item.to_dict() for item in items]), 200

    @app.route('/api/items', methods=['POST'])
    def create_item():
        data = request.get_json() or {}
        title = data.get('title', '').strip()
        description = data.get('description', '').strip()

        if not title:
            return jsonify({'error': 'Title is required'}), 400

        item = Item(
            title=title,
            description=description,
            status=data.get('status', 'active')
        )
        db.session.add(item)
        db.session.commit()

        return jsonify(item.to_dict()), 201

    @app.route('/api/items/<int:item_id>', methods=['DELETE'])
    def delete_item(item_id):
        item = Item.query.get(item_id)
        if not item:
            return jsonify({'error': 'Item not found'}), 404

        db.session.delete(item)
        db.session.commit()
        return jsonify({'message': f'Item {item_id} deleted successfully'}), 200

    @app.route('/api/cartas-escola', methods=['GET'])
    def get_cartas_escola():
        escolas = CartaEscola.query.order_by(CartaEscola.id.asc()).all()
        return jsonify([e.to_dict() for e in escolas]), 200

    @app.route('/api/cartas-carnavalesco', methods=['GET'])
    def get_cartas_carnavalesco():
        carnavalescos = CartaCarnavalesco.query.order_by(CartaCarnavalesco.id.asc()).all()
        return jsonify([c.to_dict() for c in carnavalescos]), 200

    @app.route('/api/cartas-enredo', methods=['GET'])
    def get_cartas_enredo():
        enredos = CartaEnredo.query.order_by(CartaEnredo.id.asc()).all()
        return jsonify([e.to_dict() for e in enredos]), 200

    @app.route('/api/cartas-samba', methods=['GET'])
    def get_cartas_samba():
        sambas = CartaSamba.query.order_by(CartaSamba.id.asc()).all()
        return jsonify([s.to_dict() for s in sambas]), 200

    @app.route('/api/cartas-interprete', methods=['GET'])
    def get_cartas_interprete():
        itens = CartaInterprete.query.order_by(CartaInterprete.id.asc()).all()
        return jsonify([i.to_dict() for i in itens]), 200

    @app.route('/api/cartas-coreografo', methods=['GET'])
    def get_cartas_coreografo():
        itens = CartaCoreografo.query.order_by(CartaCoreografo.id.asc()).all()
        return jsonify([i.to_dict() for i in itens]), 200

    @app.route('/api/cartas-mestre-bateria', methods=['GET'])
    def get_cartas_mestre_bateria():
        itens = CartaMestreBateria.query.order_by(CartaMestreBateria.id.asc()).all()
        return jsonify([i.to_dict() for i in itens]), 200

    @app.route('/api/cartas-diretor-carnaval', methods=['GET'])
    def get_cartas_diretor_carnaval():
        itens = CartaDiretorCarnaval.query.order_by(CartaDiretorCarnaval.id.asc()).all()
        return jsonify([i.to_dict() for i in itens]), 200

    @app.route('/api/cartas-casal-mspb', methods=['GET'])
    def get_cartas_casal_mspb():
        itens = CartaCasalMSPB.query.order_by(CartaCasalMSPB.id.asc()).all()
        return jsonify([i.to_dict() for i in itens]), 200

    @app.route('/api/sorteio', methods=['GET'])
    def sortear_cartas():
        """
        Sorteia aleatoriamente 3 cartas de cada um dos 9 tipos da dinâmica do jogo.
        Retorna o inventário com as 27 cartas e as definições dos 9 slots do deck.
        """
        tipos_config = [
            {
                'tipo': 'escola',
                'tipoLabel': 'Escola',
                'model': CartaEscola,
                'icone': '🏛️',
                'ordem': 1,
                'isProfissional': False,
                'descricao': 'A agremiação que desfilará na Marquês de Sapucaí'
            },
            {
                'tipo': 'carnavalesco',
                'tipoLabel': 'Carnavalesco',
                'model': CartaCarnavalesco,
                'icone': '🎨',
                'ordem': 2,
                'isProfissional': True,
                'descricao': 'Responsável pela concepção artística, alegorias e fantasias'
            },
            {
                'tipo': 'enredo',
                'tipoLabel': 'Enredo',
                'model': CartaEnredo,
                'icone': '📜',
                'ordem': 3,
                'isProfissional': False,
                'descricao': 'Tema e narrativa desenvolvidos no desfile'
            },
            {
                'tipo': 'samba',
                'tipoLabel': 'Samba-Enredo',
                'model': CartaSamba,
                'icone': '🎵',
                'ordem': 4,
                'isProfissional': False,
                'descricao': 'A trilha sonora cantada pela agremiação'
            },
            {
                'tipo': 'interprete',
                'tipoLabel': 'Intérprete',
                'model': CartaInterprete,
                'icone': '🎤',
                'ordem': 5,
                'isProfissional': True,
                'descricao': 'A voz oficial que conduz a comunidade na avenida'
            },
            {
                'tipo': 'coreografo',
                'tipoLabel': 'Coreógrafo',
                'model': CartaCoreografo,
                'icone': '🎭',
                'ordem': 6,
                'isProfissional': True,
                'descricao': 'Responsável pela comissão de frente'
            },
            {
                'tipo': 'mestre_bateria',
                'tipoLabel': 'Mestre de Bateria',
                'model': CartaMestreBateria,
                'icone': '🥁',
                'ordem': 7,
                'isProfissional': True,
                'descricao': 'Comanda o ritmo e as bossas da bateria'
            },
            {
                'tipo': 'diretor_carnaval',
                'tipoLabel': 'Diretor de Carnaval',
                'model': CartaDiretorCarnaval,
                'icone': '📋',
                'ordem': 8,
                'isProfissional': True,
                'descricao': 'Coordena a logística, harmonia e cronograma do desfile'
            },
            {
                'tipo': 'casal_mspb',
                'tipoLabel': 'Mestre-Sala e Porta-Bandeira',
                'model': CartaCasalMSPB,
                'icone': '💃🕺',
                'ordem': 9,
                'isProfissional': True,
                'descricao': 'Defensores do pavilhão oficial da escola'
            }
        ]

        inventory = []
        slots_meta = []

        for item_cfg in tipos_config:
            model = item_cfg['model']
            tipo = item_cfg['tipo']
            tipo_label = item_cfg['tipoLabel']
            icone = item_cfg['icone']
            is_prof = item_cfg['isProfissional']
            
            all_records = model.query.all()
            # Sorteia aleatoriamente 3 cartas únicas daquele tipo
            sampled = random.sample(all_records, min(3, len(all_records)))

            for rec in sampled:
                d = rec.to_dict()
                nome = d.get('nome') or d.get('nomeCarta')
                card = {
                    'id': d.get('id'),
                    'uid': f"{tipo}_{d.get('id')}",
                    'tipo': tipo,
                    'tipoLabel': tipo_label,
                    'icone': icone,
                    'isProfissional': is_prof,
                    'nome': nome,
                    'geral': d.get('Geral'),
                    'estilo': d.get('estilo'),
                    'estilo2': d.get('estilo2'),
                    'estilo3': d.get('estilo3'),
                    'escola': d.get('escola'),
                    'escolas': d.get('escolas', [])
                }
                inventory.append(card)

            slots_meta.append({
                'tipo': tipo,
                'tipoLabel': tipo_label,
                'icone': icone,
                'ordem': item_cfg['ordem'],
                'isProfissional': is_prof,
                'descricao': item_cfg['descricao']
            })

        return jsonify({
            'status': 'success',
            'inventory': inventory,
            'slots': slots_meta,
            'totalCards': len(inventory),
            'timestamp': datetime.now(timezone.utc).isoformat()
        }), 200

    @app.route('/api/catalogo', methods=['GET'])
    def obter_catalogo_completo():
        """
        Retorna todas as cartas de todos os 9 tipos do banco de dados
        para permitir o sorteio dos decks das 11 escolas adversárias comandadas pela máquina.
        """
        tipos_config = [
            {'tipo': 'escola', 'tipoLabel': 'Escola', 'model': CartaEscola, 'icone': '🏛️', 'isProfissional': False},
            {'tipo': 'carnavalesco', 'tipoLabel': 'Carnavalesco', 'model': CartaCarnavalesco, 'icone': '🎨', 'isProfissional': True},
            {'tipo': 'enredo', 'tipoLabel': 'Enredo', 'model': CartaEnredo, 'icone': '📜', 'isProfissional': False},
            {'tipo': 'samba', 'tipoLabel': 'Samba-Enredo', 'model': CartaSamba, 'icone': '🎵', 'isProfissional': False},
            {'tipo': 'interprete', 'tipoLabel': 'Intérprete', 'model': CartaInterprete, 'icone': '🎤', 'isProfissional': True},
            {'tipo': 'coreografo', 'tipoLabel': 'Coreógrafo', 'model': CartaCoreografo, 'icone': '🎭', 'isProfissional': True},
            {'tipo': 'mestre_bateria', 'tipoLabel': 'Mestre de Bateria', 'model': CartaMestreBateria, 'icone': '🥁', 'isProfissional': True},
            {'tipo': 'diretor_carnaval', 'tipoLabel': 'Diretor de Carnaval', 'model': CartaDiretorCarnaval, 'icone': '📋', 'isProfissional': True},
            {'tipo': 'casal_mspb', 'tipoLabel': 'Mestre-Sala e Porta-Bandeira', 'model': CartaCasalMSPB, 'icone': '💃🕺', 'isProfissional': True},
        ]

        catalogo = {}
        for item_cfg in tipos_config:
            model = item_cfg['model']
            tipo = item_cfg['tipo']
            all_records = model.query.all()
            cartas_tipo = []
            for rec in all_records:
                d = rec.to_dict()
                nome = d.get('nome') or d.get('nomeCarta')
                cartas_tipo.append({
                    'id': d.get('id'),
                    'uid': f"{tipo}_{d.get('id')}",
                    'tipo': tipo,
                    'tipoLabel': item_cfg['tipoLabel'],
                    'icone': item_cfg['icone'],
                    'isProfissional': item_cfg['isProfissional'],
                    'nome': nome,
                    'geral': d.get('Geral'),
                    'estilo': d.get('estilo'),
                    'estilo2': d.get('estilo2'),
                    'estilo3': d.get('estilo3'),
                    'escola': d.get('escola'),
                    'escolas': d.get('escolas', [])
                })
            catalogo[tipo] = cartas_tipo

        return jsonify({
            'status': 'success',
            'catalogo': catalogo
        }), 200

    @app.route('/api/deck/calculate', methods=['POST'])
    def calculate_deck_bonuses_api():
        """
        Recebe o deck atual e calcula os bônus de sinergia:
        1. Para cada outra carta no deck que compartilha escola (+1 pt no Geral)
        2. Carnavalesco alinhado com estilo da Escola e Enredo (+1 pt no Geral)
        3. Intérprete alinhado com estilo do Samba (+1 pt no Geral)
        """
        data = request.get_json() or {}
        deck = data.get('deck', {})

        def normalize_str(s):
            if not s:
                return ''
            return s.strip().lower()

        def match_style(target, req):
            if not target or not req:
                return False
            t = normalize_str(target)
            r = normalize_str(req)
            return t == r or r in t

        def get_schools(card):
            if not card:
                return []
            if card.get('tipo') == 'escola':
                return [card.get('nome') or card.get('nomeCarta', '')]
            if card.get('tipo') in ('enredo', 'samba') and card.get('escola'):
                return [card.get('escola')]
            return card.get('escolas', [])

        results = {}
        total_synergy = 0

        for slot_tipo, card in deck.items():
            if not card or card.get('geral') is None:
                continue

            base_geral = int(card['geral'])
            card_schools = get_schools(card)
            school_bonuses = []
            style_bonus = None

            # 1. Bônus de Escola
            if card_schools:
                for other_tipo, other_card in deck.items():
                    if not other_card or other_card.get('uid') == card.get('uid'):
                        continue

                    # Regra: Carta Samba só aumenta bônus do Intérprete
                    if other_card.get('tipo') == 'samba' and card.get('tipo') != 'interprete':
                        continue

                    # Regra: Carta Enredo só aumenta bônus do Carnavalesco
                    if other_card.get('tipo') == 'enredo' and card.get('tipo') != 'carnavalesco':
                        continue

                    other_schools = get_schools(other_card)
                    common = None
                    for ms in card_schools:
                        for os in other_schools:
                            if normalize_str(ms) == normalize_str(os):
                                common = ms
                                break
                        if common:
                            break
                    if common:
                        school_bonuses.append({
                            'points': 1,
                            'type': 'escola',
                            'school': common,
                            'partnerName': other_card.get('nome') or other_card.get('nomeCarta'),
                            'partnerTipo': other_card.get('tipoLabel')
                        })

            # 2. Bônus Carnavalesco (Harmonia com Escola e Congruências com Enredo)
            style_bonuses = []
            if card.get('tipo') == 'carnavalesco':
                c_estilo = card.get('estilo')
                c_estilo3 = card.get('estilo3')
                escola_card = deck.get('escola')
                enredo_card = deck.get('enredo')

                # Harmonia com a Escola (Estilo Visual e Porte/Estética)
                if escola_card:
                    # Dimensão 1: Estilo Visual (moderno / clássico)
                    if c_estilo and escola_card.get('estilo') and match_style(escola_card.get('estilo'), c_estilo):
                        style_bonuses.append({
                            'points': 1,
                            'type': 'estilo_escola',
                            'description': f'Harmonia de Estilo com a Escola ({escola_card.get("nome")}): "{c_estilo}" compatível com "{escola_card.get("estilo")}"'
                        })
                    # Dimensão 2: Porte / Estética (pomposo / irreverente)
                    c_estilo2 = card.get('estilo2')
                    if c_estilo2 and escola_card.get('estilo2') and match_style(escola_card.get('estilo2'), c_estilo2):
                        style_bonuses.append({
                            'points': 1,
                            'type': 'estilo_escola',
                            'description': f'Harmonia Estética com a Escola ({escola_card.get("nome")}): "{c_estilo2}" compatível com "{escola_card.get("estilo2")}"'
                        })

                # Congruências com a carta Enredo: +1 ponto para cada congruência
                if enredo_card:
                    # Congruência 1: Estilo (moderno / clássico)
                    if c_estilo and enredo_card.get('estilo') and match_style(enredo_card.get('estilo'), c_estilo):
                        style_bonuses.append({
                            'points': 1,
                            'type': 'congruencia_enredo',
                            'description': f'Congruência de Estilo com Enredo ("{enredo_card.get("nome")}"): "{c_estilo}"'
                        })
                    # Congruência 2: Enfoque / Abordagem temática (fantasioso / objetivo)
                    if c_estilo3 and enredo_card.get('estilo2') and match_style(enredo_card.get('estilo2'), c_estilo3):
                        style_bonuses.append({
                            'points': 1,
                            'type': 'congruencia_enredo',
                            'description': f'Congruência Temática com Enredo ("{enredo_card.get("nome")}"): "{c_estilo3}"'
                        })

            # 3. Bônus Intérprete
            if card.get('tipo') == 'interprete' and card.get('estilo'):
                samba_card = deck.get('samba')
                if samba_card and samba_card.get('estilo'):
                    if match_style(samba_card.get('estilo'), card.get('estilo')):
                        style_bonuses.append({
                            'points': 1,
                            'type': 'estilo_samba',
                            'description': f'Harmonia de Estilo com Samba-Enredo: "{card.get("estilo")}"'
                        })

            style_points = sum(sb['points'] for sb in style_bonuses)
            bonus_total = len(school_bonuses) + style_points
            total_synergy += bonus_total
            results[card.get('uid', slot_tipo)] = {
                'baseGeral': base_geral,
                'bonusTotal': bonus_total,
                'finalGeral': base_geral + bonus_total,
                'schoolBonuses': school_bonuses,
                'styleBonuses': style_bonuses,
                'styleBonus': style_bonuses[0] if len(style_bonuses) == 1 else (style_bonuses if style_bonuses else None)
            }

        return jsonify({
            'status': 'success',
            'cards': results,
            'totalSynergyPoints': total_synergy
        }), 200

    return app

app = create_app()

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
