from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class Users(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)

    first_name = db.Column(db.String(80), nullable=False)
    last_name  = db.Column(db.String(80), nullable=False)
    email      = db.Column(db.String(120), unique=True, nullable=False)
    password   = db.Column(db.String(255), nullable=False)

    role = db.Column(db.String(30), default="user")

    created_at = db.Column(db.DateTime, default=datetime.utcnow)


class Anime(db.Model):
    __tablename__ = "anime"

    id = db.Column(db.Integer, primary_key=True)

    mal_id = db.Column(db.Integer, unique=True, nullable=False)

    title = db.Column(db.String(255), nullable=False)
    image_url = db.Column(db.String(500), nullable=True)
    score = db.Column(db.Float, nullable=True)

    created_at = db.Column(db.DateTime, default=datetime.utcnow)


class WatchlistItem(db.Model):
    __tablename__ = "watchlist_items"

    id = db.Column(db.Integer, primary_key=True)

    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    anime_id = db.Column(db.Integer, db.ForeignKey("anime.id"), nullable=False)

    # "plan_to_watch" | "watching" | "completed" | "dropped"
    status = db.Column(db.String(30), nullable=False, default="plan_to_watch")

    rating = db.Column(db.Integer, nullable=True)  # 1-10
    notes = db.Column(db.Text, nullable=True)
    is_favorite = db.Column(db.Boolean, default=False)

    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    user = db.relationship("Users", backref="watchlist_items")
    anime = db.relationship("Anime", backref="watchlist_items")
