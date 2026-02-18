import jwt
from datetime import datetime, timedelta
from functools import wraps
from flask import request, jsonify, current_app

def encode_token(user_id: int, role: str = "user"):
    payload = {
        "exp": datetime.utcnow() + timedelta(hours=24),
        "iat": datetime.utcnow(),
        "sub": str(user_id),
        "role": role,
    }
    secret = current_app.config["JWT_SECRET"]
    return jwt.encode(payload, secret, algorithm="HS256")

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        auth = request.headers.get("Authorization", "")
        if not auth.startswith("Bearer "):
            return jsonify({"message": "Missing Bearer token"}), 401

        token = auth.split(" ", 1)[1].strip()
        try:
            secret = current_app.config["JWT_SECRET"]
            payload = jwt.decode(token, secret, algorithms=["HS256"])
            request.logged_in_user_id = int(payload["sub"])
            request.logged_in_user_role = payload.get("role", "user")
        except Exception as e:
            print("JWT ERROR:", e)
            return jsonify({"message": str(e)}), 401


        return f(*args, **kwargs)
    return decorated
