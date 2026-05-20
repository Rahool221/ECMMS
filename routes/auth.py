from flask import Blueprint, request, jsonify
import jwt
from datetime import datetime, timedelta

from db import users_col
from utils import hash_password, verify_password, now_iso
from config import JWT_SECRET


auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")

@auth_bp.post("/register")
def register():
    data = request.json or {}
    fullName = data.get("fullName", "").strip()
    phone = data.get("phone", "").strip()
    password = data.get("password", "").strip()

    if not fullName or not phone or not password:
        return jsonify({"error": "fullName, phone, password required"}), 400

    if users_col.find_one({"phone": phone}):
        return jsonify({"error": "Phone already registered"}), 409

    user = {
        "fullName": fullName,
        "phone": phone,
        "email": data.get("email"),
        "passwordHash": hash_password(password),
        "role": "CONSUMER",
        "address": data.get("address"),
        "createdAt": now_iso()
    }
    result = users_col.insert_one(user)

    return jsonify({"message": "Registered", "userId": str(result.inserted_id)}), 201

@auth_bp.post("/login")
def login():
    data = request.json or {}
    phone = data.get("phone", "").strip()
    password = data.get("password", "").strip()

    user = users_col.find_one({"phone": phone})
    if not user or not verify_password(password, user["passwordHash"]):
        return jsonify({"error": "Invalid phone or password"}), 401

    payload = {
        "userId": str(user["_id"]),
        "role": user.get("role", "CONSUMER"),
        "exp": datetime.utcnow() + timedelta(days=7)
    }

    token = jwt.encode(payload, JWT_SECRET, algorithm="HS256")
    return jsonify({
        "token": token,
        "user": {
            "id": str(user["_id"]),
            "fullName": user["fullName"],
            "phone": user["phone"],
            "role": user.get("role", "CONSUMER")
        }
    })
