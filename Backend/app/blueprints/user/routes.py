from flask import request, jsonify
from marshmallow import ValidationError
from werkzeug.security import generate_password_hash, check_password_hash
from app.blueprints.user import users_bp
from app.blueprints.user.schemas import user_schema, user_safe_schema, users_safe_schema, login_schema
from app.models import Users, db
from app.util.auth import encode_token, token_required
from app.extensions import limiter



@users_bp.route("/login", methods=["POST"])
@limiter.limit("5 per minute")
def login():
    try:
        data = login_schema.load(request.json or {})
    except ValidationError as e:
        return jsonify(e.messages), 400

    user = db.session.query(Users).where(Users.email == data["email"]).first()

    if user and check_password_hash(user.password, data["password"]):
        token = encode_token(user.id, role=user.role)
        return jsonify({
            "message": f"Welcome {user.first_name}",
            "token": token,
            "user": user_safe_schema.dump(user)
        }), 200

    return jsonify({"message": "Invalid email or password"}), 401


@users_bp.route("", methods=["POST"])
@limiter.limit("5 per minute")
def create_user():
    try:
        data = user_schema.load(request.json or {})
    except ValidationError as e:
        return jsonify(e.messages), 400

    # hash password
    data["password"] = generate_password_hash(data["password"])

    try:
        new_user = Users(**data)
        db.session.add(new_user)
        db.session.commit()
    except Exception:
        return jsonify({"message": "email is taken"}), 400

    return user_safe_schema.jsonify(new_user), 201


@users_bp.route("", methods=["GET"])
def read_users():
    users = db.session.query(Users).all()
    return users_safe_schema.jsonify(users), 200


@users_bp.route("/profile", methods=["GET"])
@token_required
def read_user():
    user_id = request.logged_in_user_id
    user = db.session.get(Users, user_id)
    return user_safe_schema.jsonify(user), 200


@users_bp.route("", methods=["PUT"])
@token_required
def update_user():
    user_id = request.logged_in_user_id
    user = db.session.get(Users, user_id)

    if not user:
        return jsonify({"message": "User not found"}), 404

    try:
        updates = user_schema.load(request.json or {})
    except ValidationError as e:
        return jsonify(e.messages), 400

    # if password re-hash it
    if "password" in updates and updates["password"]:
        updates["password"] = generate_password_hash(updates["password"])

    for key, value in updates.items():
        setattr(user, key, value)

    db.session.commit()
    return user_schema.jsonify(user), 200


@users_bp.route("", methods=["DELETE"])
@token_required
def delete_user():
    user_id = request.logged_in_user_id
    user = db.session.get(Users, user_id)

    db.session.delete(user)
    db.session.commit()
    return jsonify({"message": f"Successfully deleted user {user_id}"}), 200
