import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from apscheduler.schedulers.background import BackgroundScheduler

import database, models
from routers import auth_router, courses_router, tasks_router, dashboard_router
from notifications import process_notifications

# Create the database tables
models.Base.metadata.create_all(bind=database.engine)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Notification Scheduler Setup
scheduler = BackgroundScheduler()

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Starting notification scheduler...")
    # Run notifications job every day at 8:00 AM (or every 1 hour for testing, adjust as needed)
    scheduler.add_job(process_notifications, "interval", hours=1)
    scheduler.start()
    
    # Seed demo user
    db = database.SessionLocal()
    import auth
    demo_user = db.query(models.User).filter(models.User.email == "demo@studyos.com").first()
    if not demo_user:
        logger.info("Creating demo user...")
        demo_user = models.User(
            username="demo_user",
            email="demo@studyos.com",
            hashed_password=auth.get_password_hash("password123"),
            is_first_login=True
        )
        db.add(demo_user)
        db.commit()
    db.close()

    yield
    logger.info("Shutting down notification scheduler...")
    scheduler.shutdown()

app = FastAPI(title="StudyOS API", lifespan=lifespan)

# CORS middleware for local frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API Routers
from routers import auth_router, dashboard_router, tasks_router, courses_router, users_router, ai_router, library_router, notifications_router, calendar_router

app.include_router(auth_router.router)
app.include_router(dashboard_router.router)
app.include_router(tasks_router.router)
app.include_router(courses_router.router)
app.include_router(users_router.router)
app.include_router(ai_router.router)
app.include_router(library_router.router)
app.include_router(notifications_router.router)
app.include_router(calendar_router.router)

@app.get("/")
def read_root():
    return {"message": "StudyOS Backend API is running!"}
