from pymongo import MongoClient
from config import MONGO_URI, DB_NAME

client = MongoClient(MONGO_URI)
db = client[DB_NAME]

users_col = db["users"]
complaints_col = db["complaints"]
# maintenance_col = db["maintenance_records"]
maintenance_col = db["maintenance"]
