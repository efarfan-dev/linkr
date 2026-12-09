from db import messages_coll
from fastapi import FastAPI
from schemas import CreateLink, BooleanOnlyResponse, ValidatePassword,CreateLinkResponse, RevealMessageResponse
from datetime import timedelta, timezone, datetime 
from fastapi.middleware.cors import CORSMiddleware
import secrets as sc
import uvicorn


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=['*'],
    allow_origins=[
        "http://localhost:8080"
    ]
)

@app.on_event("startup")
async def startup_event():
    await messages_coll.create_index(
        "expiration",
        expireAfterSeconds=0
    )
    print("[+] Mongo index created...")

@app.post("/create-link/", response_model=CreateLinkResponse)
async def create_message_link(payload: CreateLink):
    data = payload.dict()
    print(data)
    data['link_id'] = sc.token_urlsafe(25)

    if data['expiration'] != "n/a":
        data['expiration'] = datetime.now(timezone.utc) + timedelta(seconds=data['expiration'])

    await messages_coll.insert_one(data)

    return {
        "slug": f"/message/{data['link_id']}"
    }

@app.get("/reveal-message/{link_id}", response_model=RevealMessageResponse)
async def reveal_message(link_id: str):
    msg = await messages_coll.find_one({
        "link_id": link_id
    })

    return msg 

@app.post("/expire-message/{link_id}", response_model=BooleanOnlyResponse)
async def expire_message(link_id: str):
    msg = await messages_coll.find_one({
        "link_id": link_id
    })

    if msg['expiration'] == "n/a":
        await messages_coll.delete_one({
            "link_id": link_id
        })

    return {
        "success": True
    }

@app.post("/validate-password/{link_id}", response_model=BooleanOnlyResponse)
async def validate_password(payload: ValidatePassword, link_id: str):
    found_msg = await messages_coll.find_one({
        "link_id": link_id
    })

    return {
        "success": found_msg['passwod'] == payload.password
    }

@app.get("/health-check/")
async def health_check():
    return {
        "status": "ok"
    }


if __name__ == "__main__":
    uvicorn.run(app=app)
