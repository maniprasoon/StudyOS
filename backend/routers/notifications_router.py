from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
import models, schemas, auth, database

router = APIRouter(prefix="/api/notifications", tags=["notifications"])

@router.get("/", response_model=List[schemas.SentNotificationResponse])
def get_notifications(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    return db.query(models.SentNotification).filter(models.SentNotification.user_id == current_user.id).order_by(models.SentNotification.sent_at.desc()).all()

@router.put("/{notification_id}/read", response_model=schemas.SentNotificationResponse)
def mark_read(notification_id: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    notif = db.query(models.SentNotification).filter(models.SentNotification.id == notification_id, models.SentNotification.user_id == current_user.id).first()
    if notif:
        notif.is_read = True
        db.commit()
        db.refresh(notif)
    return notif
