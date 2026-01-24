from pydantic import BaseModel, EmailStr, validator
from typing import Optional
from utils.validation import ValidationUtils

class UserBase(BaseModel):
    username: str
    email: EmailStr

class UserCreate(UserBase):
    password: str
    
    @validator('password')
    def validate_password(cls, v):
        ValidationUtils.validate_password(v)
        return v
    
    @validator('username')
    def validate_username(cls, v):
        ValidationUtils.validate_username(v)
        return v

class UserInDB(UserBase):
    id: int
    hashed_password: str
    is_active: bool
    is_superuser: bool

class UserResponse(UserBase):
    id: int
    is_active: bool
    is_superuser: bool

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None
