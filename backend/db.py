import os

from motor.motor_asyncio import AsyncIOMotorClient


conn = AsyncIOMotorClient(os.environ.get("MONGODB_URI", "mongodb://localhost:27017/"))

DB = conn.linkr_db

messages_coll = DB['messages']


