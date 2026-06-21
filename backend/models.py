from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Float, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime

from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    age = Column(Integer, nullable=True)
    gender = Column(String, nullable=True)
    phone_number = Column(String, nullable=True)
    whatsapp_number = Column(String, nullable=True)
    telegram_chat_id = Column(String, nullable=True)
    is_first_login = Column(Boolean, default=True)

    courses = relationship("Course", back_populates="owner")
    goals = relationship("Goal", back_populates="owner")
    tasks = relationship("Task", back_populates="owner")
    events = relationship("Event", back_populates="owner")
    achievements = relationship("Achievement", back_populates="owner")
    library_items = relationship("LibraryItem", back_populates="owner")
    sent_notifications = relationship("SentNotification", back_populates="owner")

class Course(Base):
    __tablename__ = "courses"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    subject = Column(String, index=True)
    completed_lessons = Column(Integer, default=0)
    total_lessons = Column(Integer, default=1)
    color = Column(String, default="from-blue-400 to-blue-600")
    next_lesson = Column(String, nullable=True)
    time_left = Column(String, nullable=True)
    user_id = Column(Integer, ForeignKey("users.id"))

    owner = relationship("User", back_populates="courses")

class Goal(Base):
    __tablename__ = "goals"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    deadline = Column(DateTime)
    priority = Column(String, default="Medium")
    difficulty = Column(String, default="Medium")
    color = Column(String, default="from-purple-400 to-purple-600")
    user_id = Column(Integer, ForeignKey("users.id"))

    owner = relationship("User", back_populates="goals")
    tasks = relationship("Task", back_populates="goal")

class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    done = Column(Boolean, default=False)
    blocked = Column(Boolean, default=False)
    subject = Column(String, nullable=True)
    due_time = Column(String, nullable=True) # e.g., "2:00 PM"
    color = Column(String, nullable=True)
    is_top_task = Column(Boolean, default=False)
    
    goal_id = Column(Integer, ForeignKey("goals.id"), nullable=True)
    user_id = Column(Integer, ForeignKey("users.id"))

    goal = relationship("Goal", back_populates="tasks")
    owner = relationship("User", back_populates="tasks")

class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    date = Column(DateTime)
    time = Column(String)
    color = Column(String)
    user_id = Column(Integer, ForeignKey("users.id"))

    owner = relationship("User", back_populates="events")

class Achievement(Base):
    __tablename__ = "achievements"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    achievement_type = Column(String)
    target = Column(Integer)
    progress = Column(Integer, default=0)
    user_id = Column(Integer, ForeignKey("users.id"))

    owner = relationship("User", back_populates="achievements")

class LibraryItem(Base):
    __tablename__ = "library_items"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    cloud_link = Column(String)
    cover_photo_url = Column(String, nullable=True)
    category = Column(String) # Textbooks, Reference, etc.
    is_saved = Column(Boolean, default=False)
    is_completed = Column(Boolean, default=False)
    bookmark_page = Column(String, nullable=True)
    last_opened = Column(DateTime, nullable=True)
    user_id = Column(Integer, ForeignKey("users.id"))

    owner = relationship("User", back_populates="library_items")

class SentNotification(Base):
    __tablename__ = "sent_notifications"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    message = Column(String)
    sent_at = Column(DateTime, default=datetime.utcnow)
    is_read = Column(Boolean, default=False)
    user_id = Column(Integer, ForeignKey("users.id"))

    owner = relationship("User", back_populates="sent_notifications")
