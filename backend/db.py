import os

from motor.motor_asyncio import AsyncIOMotorClient


mongo_uri = (
    os.environ.get("MY_MONGODB_URI")
    or os.environ.get("MONGODB_URI")
    or "mongodb://localhost:27017/"
)
conn = AsyncIOMotorClient("mongodb+srv://Vercel-Admin-linkr-db:xvKnsnNeOfGBnd05@linkr-db.cbxirjn.mongodb.net/?retryWrites=true&w=majority")

DB = conn.linkr_db

messages_coll = DB['messages']


