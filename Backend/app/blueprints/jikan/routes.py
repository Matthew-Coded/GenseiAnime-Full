import requests
from flask import request, jsonify
from app.blueprints.jikan import jikan_bp
from app.extensions import cache

JIKAN_BASE = "https://api.jikan.moe/v4"

DEFAULT_TIMEOUT = 15
DEFAULT_HEADERS = {
    "User-Agent": "GenseiAnime/1.0 (+CodingTemple Capstone)"
}


def safe_jikan_get(path: str, *, params: dict | None = None):
    """
    Calls Jikan and safely returns JSON.
    - Handles 429 rate limit with a clean JSON message (no HTML blob).
    - Handles non-JSON responses gracefully.
    - Adds timeout + user-agent.
    """
    try:
        res = requests.get(
            f"{JIKAN_BASE}{path}",
            params=params or {},
            headers=DEFAULT_HEADERS,
            timeout=DEFAULT_TIMEOUT,
        )
    except requests.RequestException:
        return jsonify({"message": "Failed to reach Jikan. Please try again."}), 502

    if res.status_code == 429:
        return (
            jsonify(
                {
                    "message": "Jikan rate limit exceeded. Please wait and try again.",
                    "status": 429,
                }
            ),
            429,
        )

    try:
        data = res.json()
    except ValueError:
        return jsonify({"message": "Unexpected non-JSON response from Jikan."}), 502

    return jsonify(data), res.status_code


@jikan_bp.route("/search", methods=["GET"])
@cache.cached(timeout=600, query_string=True)
def search_anime():
    q = request.args.get("q", "").strip()
    if not q:
        return jsonify({"message": "q is required"}), 400

    return safe_jikan_get("/anime", params={"q": q, "limit": 12})


@jikan_bp.route("/anime/<int:mal_id>", methods=["GET"])
@cache.cached(timeout=600)
def anime_details(mal_id):
    return safe_jikan_get(f"/anime/{mal_id}")


@jikan_bp.route("/top", methods=["GET"])
@cache.cached(timeout=600, query_string=True)
def top_anime():
    flt = request.args.get("filter")

    params = {"limit": 12}
    if flt:
        params["filter"] = flt

    return safe_jikan_get("/top/anime", params=params)


@jikan_bp.route("/season/now", methods=["GET"])
@cache.cached(timeout=600)
def season_now():
    return safe_jikan_get("/seasons/now", params={"limit": 12})
