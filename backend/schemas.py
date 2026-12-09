from pydantic import BaseModel, field_validator
from typing import Optional, Union 
from datetime import datetime


class ValidatePassword(BaseModel):
    password: str 


class RevealMessageResponse(BaseModel):
    message: str 
    password: Optional[str] = None 


class CreateLinkResponse(BaseModel):
    slug: str 


class BooleanOnlyResponse(BaseModel):
    success: bool 


class CreateLink(BaseModel):
    message: str 
    expiration: Optional[Union[str, int, datetime]] = "n/a" 
    password: Optional[str] = None 

    @field_validator("expiration")
    def validate_expiration(cls, val):
        mapping = {
            "n/a": "n/a",
            "10 seconds": 10,
            "1 hour": 3600,
            "24 hours": 86400,
            "7 days": 604800
        }

        if val in mapping:
            return mapping[val]

        else:
            raise ValueError("Invalid Option for expiration")



