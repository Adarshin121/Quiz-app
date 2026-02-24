from fastapi import APIRouter
from app.schemas.question_schema import QuestionRequest, QuestionResponse
from app.services.ai_service import generate_questions

router = APIRouter()

@router.post("/generate", response_model=QuestionResponse)
def generate_question(data: QuestionRequest):
    questions = generate_questions(
        data.topic,
        data.difficulty,
        data.num_questions
    )
    return {"questions": questions}