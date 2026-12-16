
from fastapi import FastAPI

app = FastAPI(
    title="FinSight AI Service",
    description="AI and machine learning services for FinSight",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "FinSight AI Service is running!",
        "status": "healthy"
    }


@app.get("/health")
def health_check():
    return {
        "status": "ok"
    }
