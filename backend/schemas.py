from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime

# --- User Schemas ---
class UserBase(BaseModel):
    username: str
    email: EmailStr

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    telegram_chat_id: Optional[str] = None
    age: Optional[int] = None
    gender: Optional[str] = None
    phone_number: Optional[str] = None
    whatsapp_number: Optional[str] = None
    is_first_login: bool
    
    class Config:
        from_attributes = True

class UserUpdate(BaseModel):
    username: Optional[str] = None
    email: Optional[EmailStr] = None
    age: Optional[int] = None
    gender: Optional[str] = None
    phone_number: Optional[str] = None
    whatsapp_number: Optional[str] = None
    telegram_chat_id: Optional[str] = None
    is_first_login: Optional[bool] = None

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

# --- Task Schemas ---
class TaskBase(BaseModel):
    name: str
    done: bool = False
    blocked: bool = False
    subject: Optional[str] = None
    due_time: Optional[str] = None
    color: Optional[str] = None
    is_top_task: bool = False

class TaskCreate(TaskBase):
    goal_id: Optional[int] = None

class TaskUpdate(BaseModel):
    name: Optional[str] = None
    done: Optional[bool] = None
    blocked: Optional[bool] = None

class TaskResponse(TaskBase):
    id: int
    goal_id: Optional[int] = None
    user_id: int

    class Config:
        from_attributes = True

# --- Goal Schemas ---
class GoalBase(BaseModel):
    title: str
    deadline: datetime
    priority: str = "Medium"
    difficulty: str = "Medium"
    color: str = "from-purple-400 to-purple-600"

class GoalCreate(GoalBase):
    pass

class GoalResponse(GoalBase):
    id: int
    user_id: int
    tasks: List[TaskResponse] = []
    progress: int = 0

    class Config:
        from_attributes = True

# --- Course Schemas ---
class CourseBase(BaseModel):
    title: str
    subject: str
    completed_lessons: int = 0
    total_lessons: int = 1
    color: str = "from-blue-400 to-blue-600"
    next_lesson: Optional[str] = None
    time_left: Optional[str] = None

class CourseCreate(CourseBase):
    pass

class CourseResponse(CourseBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True

# --- Event Schemas ---
class EventBase(BaseModel):
    title: str
    date: datetime
    time: str
    color: str

class EventCreate(EventBase):
    pass

class EventResponse(EventBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True

# --- Library Schemas ---
class LibraryItemBase(BaseModel):
    title: str
    cloud_link: str
    cover_photo_url: Optional[str] = None
    category: Optional[str] = None
    is_saved: bool = False
    is_completed: bool = False
    bookmark_page: Optional[str] = None

class LibraryItemCreate(LibraryItemBase):
    pass

class LibraryItemUpdate(BaseModel):
    is_saved: Optional[bool] = None
    is_completed: Optional[bool] = None
    category: Optional[str] = None
    last_opened: Optional[datetime] = None
    bookmark_page: Optional[str] = None

class LibraryItemResponse(LibraryItemBase):
    id: int
    user_id: int
    last_opened: Optional[datetime] = None

    class Config:
        from_attributes = True

# --- Notification Schemas ---
class SentNotificationBase(BaseModel):
    title: str
    message: str
    is_read: bool = False

class SentNotificationCreate(SentNotificationBase):
    pass

class SentNotificationResponse(SentNotificationBase):
    id: int
    sent_at: datetime
    user_id: int

    class Config:
        from_attributes = True
