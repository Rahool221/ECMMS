import bcrypt
from bson import ObjectId
from datetime import datetime

def hash_password(password: str) -> str:
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(password.encode("utf-8"), salt).decode("utf-8")

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode("utf-8"), hashed.encode("utf-8"))

def oid(id_str: str):
    return ObjectId(id_str)

def now_iso():
    return datetime.utcnow().isoformat()
