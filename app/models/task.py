from pydantic import BaseModel, Field, BeforeValidator
from typing import Optional, List, Annotated

# Helper to convert MongoDB ObjectId to string
PyObjectId = Annotated[str, BeforeValidator(str)]

class TaskModel(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    title: str
    deadline: str
    priority: str
    estimated_time: int
    completed: bool = False

    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "title": "Math Final",
                "deadline": "2025-11-25",
                "priority": "High",
                "estimated_time": 120
            }
        }

class ChatRequest(BaseModel):
    message: str