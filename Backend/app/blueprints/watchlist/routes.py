from flask import request, jsonify
from marshmallow import ValidationError

from app.blueprints.watchlist import watchlist_bp
from app.blueprints.watchlist.schemas import watchlist_schema, watchlists_schema
from app.models import db, WatchlistItem, Anime
from app.util.auth import token_required


@watchlist_bp.route("", methods=["POST"])
@token_required
def add_to_watchlist():
    """
    Body (minimal):
    {
      "mal_id": 5114,
      "title": "Fullmetal Alchemist: Brotherhood",
      "image_url": "...",
      "score": 9.1,
      "status": "plan_to_watch"
    }
    """
    user_id = request.logged_in_user_id
    payload = request.json or {}

    mal_id = payload.get("mal_id")
    title = payload.get("title")
    if not mal_id or not title:
        return jsonify({"message": "mal_id and title are required"}), 400

    anime = db.session.query(Anime).where(Anime.mal_id == mal_id).first()
    if not anime:
        anime = Anime(
            mal_id=mal_id,
            title=title,
            image_url=payload.get("image_url"),
            score=payload.get("score"),
        )
        db.session.add(anime)
        db.session.commit()

    # prevent duplicates
    existing = db.session.query(WatchlistItem).where(
        WatchlistItem.user_id == user_id,
        WatchlistItem.anime_id == anime.id
    ).first()
    if existing:
        return jsonify({"message": "Already in watchlist"}), 409

    item = WatchlistItem(
        user_id=user_id,
        anime_id=anime.id,
        status=payload.get("status", "plan_to_watch"),
        rating=payload.get("rating"),
        notes=payload.get("notes"),
        is_favorite=payload.get("is_favorite", False)
    )

    db.session.add(item)
    db.session.commit()
    return watchlist_schema.jsonify(item), 201


@watchlist_bp.route("", methods=["GET"])
@token_required
def get_my_watchlist():
    user_id = request.logged_in_user_id
    items = db.session.query(WatchlistItem).where(WatchlistItem.user_id == user_id).all()

    result = []
    for item in items:
        result.append({
            **watchlist_schema.dump(item),
            "anime": {
                "mal_id": item.anime.mal_id,
                "title": item.anime.title,
                "image_url": item.anime.image_url,
                "score": item.anime.score,
            }
        })

    return jsonify(result), 200


@watchlist_bp.route("/<int:item_id>", methods=["GET"])
@token_required
def get_watchlist_item(item_id):
    user_id = request.logged_in_user_id
    item = db.session.get(WatchlistItem, item_id)
    if not item or item.user_id != user_id:
        return jsonify({"message": "Not found"}), 404

    return jsonify({
        **watchlist_schema.dump(item),
        "anime": {
            "mal_id": item.anime.mal_id,
            "title": item.anime.title,
            "image_url": item.anime.image_url,
            "score": item.anime.score,
        }
    }), 200


@watchlist_bp.route("/<int:item_id>", methods=["PUT"])
@token_required
def update_watchlist_item(item_id):
    user_id = request.logged_in_user_id
    item = db.session.get(WatchlistItem, item_id)
    if not item or item.user_id != user_id:
        return jsonify({"message": "Not found"}), 404

    payload = request.json or {}

    # only allow updates to these
    allowed = ["status", "rating", "notes", "is_favorite"]
    for key in allowed:
        if key in payload:
            setattr(item, key, payload[key])

    db.session.commit()
    return watchlist_schema.jsonify(item), 200


@watchlist_bp.route("/<int:item_id>", methods=["DELETE"])
@token_required
def delete_watchlist_item(item_id):
    user_id = request.logged_in_user_id
    item = db.session.get(WatchlistItem, item_id)
    if not item or item.user_id != user_id:
        return jsonify({"message": "Not found"}), 404

    db.session.delete(item)
    db.session.commit()
    return jsonify({"message": "Deleted"}), 200
