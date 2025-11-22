from fastapi import APIRouter
from app.core.database import get_database
from app.services.scheduler_engine import optimize_schedule

router = APIRouter()

@router.get("/generate")
async def generate_routine():
    db = await get_database()
    # Get all tasks from MongoDB
    tasks = await db["tasks"].find().to_list(100)
    
    if not tasks:
        return {"message": "No tasks found to schedule"}

    # Run AI Logic
    routine = optimize_schedule(tasks)
    return routine