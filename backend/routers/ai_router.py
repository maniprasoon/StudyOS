import os
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
import httpx
from typing import List, Optional
import auth, models
import json

router = APIRouter(prefix="/api/ai", tags=["ai"])

# Load environment variables
from dotenv import load_dotenv, find_dotenv
import pathlib
load_dotenv(find_dotenv())
GROQ_API_KEY = os.getenv("groq_api_key")

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: List[ChatMessage]
    mode: str = "tutor" # "tutor", "quiz"

class ChatResponse(BaseModel):
    reply: str
    emotion: str = "neutral" # neutral, smile, thinking, serious
    plan_tasks: Optional[List[dict]] = None

@router.post("/chat", response_model=ChatResponse)
async def ai_chat(request: ChatRequest, current_user: models.User = Depends(auth.get_current_user)):
    if not GROQ_API_KEY:
        raise HTTPException(status_code=500, detail="Groq API key not configured")
    
    # System prompt based on mode
    if request.mode == "quiz":
        system_prompt = "You are an anime-inspired AI Professor named Sensei. Start by asking the student what topic they want the quiz to be about. Do not assume a topic or begin with a specific subject. Once the topic is confirmed, ask a sequential quiz of 10 to 15 questions on that topic. Ask ONE question at a time. Wait for their answer, evaluate it briefly (right or wrong), and IMMEDIATELY ask the next question. DO NOT explain the topic in detail during the quiz. If the user asks for a detailed explanation of a topic during Quiz mode, refuse and instruct them to switch to Tutor Mode. After all questions are answered, provide a comprehensive summary report of what they got wrong and what to study. Output your response as a JSON object with two keys: 'reply' (your text response) and 'emotion' (one of: 'neutral', 'smile', 'thinking', 'serious')."
    elif request.mode == "study_plan":
        system_prompt = "You are an AI Study Planner. The user will give you a topic, deadline, or goal. Generate a structured, step-by-step study plan with milestones. Output your response as a JSON object with three keys: 'reply' (a short intro message), 'emotion' (one of: 'neutral', 'smile', 'thinking', 'serious'), and 'plan_tasks' (a JSON array of objects, each object containing 'task' (string, the title of the task), 'timeframe' (string, the suggested time or day), and 'description' (string, short detail))."
    else:
        system_prompt = "You are an anime-inspired AI Professor named Sensei. Start by asking the student which topic they want you to explain or tutor them on. Do not assume or choose a topic for them. Be encouraging and provide personalized explanations using real-world examples and flowcharts (using markdown or mermaid formatting) once the topic is confirmed. DO NOT test the user or give quizzes. If the user asks for a quiz in this mode, politely refuse and instruct them to switch to Quiz Mode. Output your response as a JSON object with two keys: 'reply' (your text response) and 'emotion' (one of: 'neutral', 'smile', 'thinking', 'serious')."

    # Convert request messages to Groq format
    messages = [{"role": "system", "content": system_prompt}]
    for msg in request.messages:
        messages.append({"role": msg.role, "content": msg.content})

    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(
                "https://api.groq.com/openai/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {GROQ_API_KEY}",
                    "Content-Type": "application/json"
                },
                json={
                    "model": "llama-3.1-8b-instant",
                    "messages": messages,
                    "response_format": { "type": "json_object" }
                },
                timeout=30.0
            )
            response.raise_for_status()
            data = response.json()
            content_str = data["choices"][0]["message"]["content"]
            
            # Parse JSON from content
            try:
                parsed_content = json.loads(content_str)
                return ChatResponse(
                    reply=parsed_content.get("reply", "I'm not sure what you mean, but let's keep studying!"),
                    emotion=parsed_content.get("emotion", "neutral"),
                    plan_tasks=parsed_content.get("plan_tasks", [])
                )
            except json.JSONDecodeError:
                return ChatResponse(reply=content_str, emotion="neutral")
                
        except Exception as e:
            print(f"Error calling Groq: {e}")
            raise HTTPException(status_code=500, detail="Error communicating with AI service")
