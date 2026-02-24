from pydantic import BaseModel
from typing import List

class QuestionRequest(BaseModel):
    topic: str
    difficulty: str
    num_questions: int

class MCQ(BaseModel):
    question: str
    options: List[str]
    answer: str

class QuestionResponse(BaseModel):
    questions: List[MCQ]