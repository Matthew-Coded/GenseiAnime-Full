from flask import Blueprint

watchlist_bp = Blueprint("watchlist_bp", __name__)

from . import routes  # noqa: E402,F401
