
from pathlib import Path

import joblib
from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(
    title="FinSight AI Service",
    description="AI and machine learning services for FinSight",
    version="1.0.0"
)

# Load the trained ML model once when the service starts
BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "ml" / "transaction_classifier.pkl"

model = joblib.load(MODEL_PATH)


class TransactionRequest(BaseModel):
    description: str = Field(min_length=2, max_length=500)


@app.get("/")
def home():
    return {
        "message": "FinSight AI Service is running!",
        "status": "healthy"
    }


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.post("/predict-category")
def predict_category(transaction: TransactionRequest):
    prediction = model.predict([transaction.description])

    return {
        "description": transaction.description,
        "predicted_category": prediction[0]
    }
