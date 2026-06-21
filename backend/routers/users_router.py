from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import models, schemas, auth, database

router = APIRouter(prefix="/api/users", tags=["users"])

@router.get("/settings", response_model=schemas.UserResponse)
def get_user_settings(current_user: models.User = Depends(auth.get_current_user)):
    return current_user

@router.put("/settings", response_model=schemas.UserResponse)
def update_user_settings(settings: schemas.UserUpdate, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    if settings.username is not None:
        # Check uniqueness
        db_user = db.query(models.User).filter(models.User.username == settings.username, models.User.id != current_user.id).first()
        if db_user:
            raise HTTPException(status_code=400, detail="Username already taken")
        current_user.username = settings.username
    
    if settings.email is not None:
        db_user = db.query(models.User).filter(models.User.email == settings.email, models.User.id != current_user.id).first()
        if db_user:
            raise HTTPException(status_code=400, detail="Email already registered")
        current_user.email = settings.email

    if settings.age is not None:
        current_user.age = settings.age
    if settings.gender is not None:
        current_user.gender = settings.gender
    if settings.phone_number is not None:
        current_user.phone_number = settings.phone_number
    if settings.whatsapp_number is not None:
        current_user.whatsapp_number = settings.whatsapp_number
    if settings.telegram_chat_id is not None:
        current_user.telegram_chat_id = settings.telegram_chat_id
    if settings.is_first_login is not None:
        current_user.is_first_login = settings.is_first_login

    db.commit()
    db.refresh(current_user)
    return current_user
