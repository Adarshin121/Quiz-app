import os
import requests
import json
import re
from dotenv import load_dotenv

load_dotenv()

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")


def generate_questions(topic, difficulty, num_questions):

    if not OPENROUTER_API_KEY:
        print("API key not found.")
        return []

    prompt = f"""
Generate {num_questions} multiple choice questions on {topic}.
Difficulty: {difficulty}

Return ONLY a valid JSON array in this format:

[
  {{
    "question": "Question text",
    "options": ["Option1", "Option2", "Option3", "Option4"],
    "answer": "Correct option exactly as written in options"
  }}
]
"""

    try:
        response = requests.post(
            "https://openrouter.ai/api/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {OPENROUTER_API_KEY}",
                "Content-Type": "application/json",
                "HTTP-Referer": "http://localhost:3000",
                "X-Title": "AI Quiz App"
            },
            json={
                "model": "mistralai/mistral-7b-instruct",
                "messages": [
                    {"role": "user", "content": prompt}
                ],
                "temperature": 0.7
            },
            timeout=60
        )

        # If request failed
        if response.status_code != 200:
            print("OpenRouter HTTP Error:", response.text)
            return []

        result = response.json()

        # If OpenRouter returned error
        if "error" in result:
            print("OpenRouter API Error:", result["error"])
            return []

        if "choices" not in result:
            print("Unexpected response structure:", result)
            return []

        content = result["choices"][0]["message"]["content"]

        # Remove markdown if AI wrapped JSON inside ```json ```
        content = re.sub(r"```json|```", "", content).strip()

        # Extract JSON array safely
        match = re.search(r"\[.*\]", content, re.DOTALL)
        if not match:
            print("JSON array not found in AI response:", content)
            return []

        json_text = match.group()

        questions = json.loads(json_text)

        # Basic validation
        if not isinstance(questions, list):
            print("AI response is not a list.")
            return []

        return questions

    except Exception as e:
        print("Unexpected Error:", str(e))
        return []