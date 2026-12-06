from motor.motor_asyncio import AsyncIOMotorClient


conn = AsyncIOMotorClient("mongodb://localhost:27017/")

DB = conn.linkr_db

messages_coll = DB['messages']


