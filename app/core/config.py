import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    PROJECT_NAME: str = "AI Student Optimizer"
    MONGO_URL: str = os.getenv("MONGO_URL", "mongodb://localhost:27017")
    DB_NAME: str = os.getenv("DB_NAME", "student_optimizer_db")
    
    # OpenRouter AI Settings
    OPENROUTER_API_KEY: str = os.getenv("OPENROUTER_API_KEY")
    
settings = Settings()