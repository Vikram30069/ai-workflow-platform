from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import joblib
import os

router = APIRouter()

class StudentMetrics(BaseModel):
    attendance_rate: float
    assignments_completed: float
    payment_delays: int
    engagement_score: float

class PredictionResponse(BaseModel):
    risk_score: float
    is_at_risk: bool

# Try to load the model, otherwise use a fallback heuristic
MODEL_PATH = os.path.join(os.path.dirname(__file__), "../../../ai_pipeline/dropout_model.pkl")
model = None
try:
    if os.path.exists(MODEL_PATH):
        model = joblib.load(MODEL_PATH)
except Exception as e:
    print(f"Could not load ML model: {e}")

@router.post("/predict-risk", response_model=PredictionResponse)
def predict_risk(metrics: StudentMetrics):
    if model:
        # Assuming the model returns a probability of class 1 (dropout)
        # Note: input needs to be a 2D array [[]]
        try:
            features = [[metrics.attendance_rate, metrics.assignments_completed, metrics.payment_delays, metrics.engagement_score]]
            prob = model.predict_proba(features)[0][1]
            return {"risk_score": prob, "is_at_risk": prob > 0.5}
        except Exception:
            pass
    
    # Fallback heuristic if model is not trained/loaded
    risk_prob = (
        (1 - metrics.attendance_rate) * 0.4 +
        (min(metrics.payment_delays, 5) / 5) * 0.3 +
        (1 - min(metrics.engagement_score, 100) / 100) * 0.3
    )
    return {"risk_score": risk_prob, "is_at_risk": risk_prob > 0.5}
