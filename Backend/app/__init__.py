from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
from .models import db
from .extensions import ma, limiter, cache
from .blueprints.user import users_bp
from .blueprints.watchlist import watchlist_bp
from .blueprints.jikan import jikan_bp
from config import config_by_name

load_dotenv()

def create_app(config_name="development"):
    app = Flask(__name__)
    app.config.from_object(config_by_name[config_name])

    # init extensions
    db.init_app(app)
    ma.init_app(app)
    limiter.init_app(app)
    cache.init_app(app)

    CORS(app)

    # register blueprints
    app.register_blueprint(users_bp, url_prefix="/users")
    app.register_blueprint(watchlist_bp, url_prefix="/watchlist")
    app.register_blueprint(jikan_bp, url_prefix="/jikan")

    return app
