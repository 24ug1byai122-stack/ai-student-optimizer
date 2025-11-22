from openai import OpenAI
from app.core.config import settings

# Initialize Client pointing to OpenRouter
client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=settings.OPENROUTER_API_KEY,
)

def get_ai_response(user_message: str):
    try:
        completion = client.chat.completions.create(
            extra_headers={
                "HTTP-Referer": "http://localhost:5173", # For OpenRouter rankings
                "X-Title": "AI Student Optimizer",
            },
            model="mistralai/mistral-7b-instruct:free", # Free model! Or use 'openai/gpt-3.5-turbo'
            messages=[
                {
                    "role": "system", 
                    "content": "You are a helpful, encouraging AI academic tutor. Keep answers concise, motivating, and focused on study strategies."
                },
                {
                    "role": "user", 
                    "content": user_message
                },
            ],
        )
        return completion.choices[0].message.content
    except Exception as e:
        print(f"AI Error: {e}")
        return "I'm having trouble connecting to my brain right now. Please try again later."