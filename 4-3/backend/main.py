# backend/main.py
import uvicorn
import sys
import os

current_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, current_dir)

from fastapi import FastAPI

app = FastAPI(
    title="Titanic Survival Prediction API",
    description="1912년 타이타닉호 승객 생존 확률 예측 API",
    version="1.0.0",
)


@app.get("/")
async def root():
    return {
        "message": "Titanic Survival Prediction API",
    }


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
