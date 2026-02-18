from flask import Blueprint

jikan_bp = Blueprint("jikan_bp", __name__)

from . import routes  # noqa: E402,F401
