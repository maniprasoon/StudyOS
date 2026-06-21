import os
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import httpx
import models, schemas, auth, database

router = APIRouter(prefix="/api/library", tags=["library"])

# Load environment variables
from dotenv import load_dotenv, find_dotenv
import pathlib
load_dotenv(find_dotenv())
GEMINI_API_KEY = os.getenv("gemini_api_key")

@router.get("/", response_model=List[schemas.LibraryItemResponse])
def get_library_items(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    return db.query(models.LibraryItem).filter(models.LibraryItem.user_id == current_user.id).all()

@router.post("/", response_model=schemas.LibraryItemResponse)
async def create_library_item(item: schemas.LibraryItemCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    category = "General"
    
    # Optional: LLM categorization using Gemini
    if GEMINI_API_KEY:
        try:
            async with httpx.AsyncClient() as client:
                res = await client.post(
                    f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={GEMINI_API_KEY}",
                    json={
                        "contents": [{"parts": [{"text": f"Categorize the following book title into one of these categories: 'Textbooks', 'Reference', 'Fiction', 'Science', 'History', 'Technology'. Title: '{item.title}'. Reply with ONLY the category name."}]}]
                    },
                    timeout=10.0
                )
                if res.ok:
                    data = res.json()
                    gen_cat = data.get("candidates", [{}])[0].get("content", {}).get("parts", [{}])[0].get("text", "").strip()
                    if gen_cat:
                        category = gen_cat
        except Exception as e:
            print(f"LLM categorization failed: {e}")

    db_item = models.LibraryItem(
        title=item.title,
        cloud_link=item.cloud_link,
        cover_photo_url=item.cover_photo_url,
        category=category,
        user_id=current_user.id
    )
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.put("/{item_id}", response_model=schemas.LibraryItemResponse)
def update_library_item(item_id: int, updates: schemas.LibraryItemUpdate, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    db_item = db.query(models.LibraryItem).filter(models.LibraryItem.id == item_id, models.LibraryItem.user_id == current_user.id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")

    if updates.is_saved is not None:
        db_item.is_saved = updates.is_saved
    if updates.last_opened is not None:
        db_item.last_opened = updates.last_opened
    if updates.is_completed is not None:
        db_item.is_completed = updates.is_completed
    if updates.bookmark_page is not None:
        db_item.bookmark_page = updates.bookmark_page

    db.commit()
    db.refresh(db_item)
    return db_item
