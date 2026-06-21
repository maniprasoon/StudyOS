from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
from typing import List
from pydantic import BaseModel
from datetime import datetime
import models, database, auth, notifications

router = APIRouter(prefix="/api/calendar", tags=["calendar"])

class EventCreate(BaseModel):
    title: str
    date: str # YYYY-MM-DD
    time: str # HH:MM

class EventResponse(BaseModel):
    id: int
    title: str
    date: datetime
    time: str

    class Config:
        orm_mode = True

@router.get("/", response_model=List[EventResponse])
def get_events(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    return db.query(models.Event).filter(models.Event.user_id == current_user.id).all()

@router.post("/", response_model=EventResponse)
def create_event(event: EventCreate, background_tasks: BackgroundTasks, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    # Parse date string to datetime object
    date_obj = datetime.strptime(event.date, "%Y-%m-%d")
    db_event = models.Event(
        title=event.title,
        date=date_obj,
        time=event.time,
        color="from-purple-400 to-indigo-500",
        user_id=current_user.id
    )
    db.add(db_event)
    db.commit()
    db.refresh(db_event)

    subject = f"New Event Scheduled: {event.title}"
    body = (
        f"Hello {current_user.username},\n\n"
        f"Your event '{event.title}' is scheduled for {event.date} at {event.time}.\n\n"
        "Stay productive with StudyOS!"
    )

    background_tasks.add_task(
        notifications.notify_user_channels,
        current_user.id,
        current_user.email,
        current_user.telegram_chat_id,
        current_user.phone_number,
        current_user.whatsapp_number,
        subject,
        body,
    )

    db_event.date = db_event.date.strftime("%Y-%m-%d")
    return db_event

@router.delete("/{event_id}")
def delete_event(event_id: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    db_event = db.query(models.Event).filter(models.Event.id == event_id, models.Event.user_id == current_user.id).first()
    if not db_event:
        raise HTTPException(status_code=404, detail="Event not found")
    db.delete(db_event)
    db.commit()
    return {"message": "Event deleted"}
