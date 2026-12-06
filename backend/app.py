from db import messages_coll
from fastapi import FastAPI
from schemas import CreateLink
import secrets as sc
import uvicorn


app = FastAPI()

@app.post("/create-link/")
async def create_message_link(payload: CreateLink):
    data = payload.dict()
    data['link_id'] = sc.token_urlsafe(25)

    await messages_coll.insert_one(data)

    return {
        "link": f"/message/{data['link_id']}"
    }


@app.get("/health-check/")
async def health_check():
    return {
        "status": "ok"
    }


if __name__ == "__main__":
    uvicorn.run(app=app)
