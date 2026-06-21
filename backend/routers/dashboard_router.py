from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
import models, auth, database

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])

@router.get("/stats")
def get_dashboard_stats(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    # Calculate stats like Focus Score, total study time today, etc.
    # Stub implementation to return the expected structure for Dashboard.tsx
    
    # Calculate total study time
    # This would typically sum up duration from StudySessions table for the current date
    
    return {
        "user_name": current_user.username,
        "stats": {
            "study_time_today": "2h 45m",
            "focus_score": 87,
            "weekly_progress": 12,
            "streak_days": 7
        },
        "neural_score": 94,
        "subjects": [
            {"name": "Mathematics", "progress": 75, "color": "bg-blue-500"},
            {"name": "Physics", "progress": 60, "color": "bg-purple-500"},
            {"name": "Chemistry", "progress": 85, "color": "bg-cyan-500"},
            {"name": "Biology", "progress": 45, "color": "bg-emerald-500"},
        ]
    }
