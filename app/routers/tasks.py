from fastapi import APIRouter, Body, HTTPException, status
from typing import List
from app.core.database import get_database
from app.models.task import TaskModel

router = APIRouter()

@router.post("/", response_description="Add new task", response_model=TaskModel)
async def create_task(task: TaskModel = Body(...)):
    db = await get_database()
    task_dict = task.dict(exclude=["id"]) # Exclude ID (Mongo creates it)
    new_task = await db["tasks"].insert_one(task_dict)
    created_task = await db["tasks"].find_one({"_id": new_task.inserted_id})
    return created_task

@router.get("/", response_description="List all tasks", response_model=List[TaskModel])
async def list_tasks():
    db = await get_database()
    tasks = await db["tasks"].find().to_list(100)
    return tasks

@router.delete("/{id}", response_description="Delete a task")
async def delete_task(id: str):
    # Note: Implements deletion by ID (requires ObjectId import if strictly validating)
    # For simplicity in this snippet we assume ID is passed correctly
    from bson import ObjectId
    db = await get_database()
    delete_result = await db["tasks"].delete_one({"_id": ObjectId(id)})
    if delete_result.deleted_count == 1:
        return {"message": "Task deleted"}
    raise HTTPException(status_code=404, detail="Task not found")