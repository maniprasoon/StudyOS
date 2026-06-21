from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import models, schemas, auth, database

router = APIRouter(prefix="/api/courses", tags=["courses"])

@router.get("/", response_model=List[schemas.CourseResponse])
def get_courses(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    return db.query(models.Course).filter(models.Course.user_id == current_user.id).all()

@router.post("/", response_model=schemas.CourseResponse)
def create_course(course: schemas.CourseCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    db_course = models.Course(**course.model_dump(), user_id=current_user.id)
    db.add(db_course)
    db.commit()
    db.refresh(db_course)
    return db_course

@router.put("/{course_id}/progress", response_model=schemas.CourseResponse)
def update_course_progress(course_id: int, completed_lessons: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    course = db.query(models.Course).filter(models.Course.id == course_id, models.Course.user_id == current_user.id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    course.completed_lessons = completed_lessons
    db.commit()
    db.refresh(course)
    return course
