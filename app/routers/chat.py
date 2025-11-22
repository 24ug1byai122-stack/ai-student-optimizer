from fastapi import APIRouter
from app.models.task import ChatRequest
from app.services.ai_tutor import get_ai_response

router = APIRouter()

@router.post("/")
async def chat_endpoint(request: ChatRequest):
    response_text = get_ai_response(request.message)
    return {"reply": response_text}