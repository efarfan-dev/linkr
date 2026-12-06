from pydantic import BaseModel, field_validator
from typing import Optional, Union 


class CreateLink(BaseModel):
    message: str 
    expiration: Union[str, int]
    password: Optional[str] = None 

    @field_validator("expiration")
    def validate_expiration(cls, val):
        mapping = {
            "1 hour": 3600,
            "24 hours": 86400,
            "7 days": 604800
        }

        if val in mapping:
            return mapping[val]

        else:
            raise ValueError("Invalid Option for expiration")



