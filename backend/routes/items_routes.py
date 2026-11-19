from datetime import datetime, timezone
from flask import Blueprint, jsonify, request
from models import db, Item

items_bp = Blueprint('items_bp', __name__)


@items_bp.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'online',
        'service': 'Flask REST API',
        'database': 'connected',
        'timestamp': datetime.now(timezone.utc).isoformat()
    }), 200


@items_bp.route('/api/items', methods=['GET'])
def get_items():
    items = Item.query.order_by(Item.id.desc()).all()
    return jsonify([item.to_dict() for item in items]), 200


@items_bp.route('/api/items', methods=['POST'])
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


@items_bp.route('/api/items/<int:item_id>', methods=['DELETE'])
def delete_item(item_id):
    item = db.session.get(Item, item_id)
    if not item:
        return jsonify({'error': 'Item not found'}), 404

    db.session.delete(item)
    db.session.commit()
    return jsonify({'message': f'Item {item_id} deleted successfully'}), 200
