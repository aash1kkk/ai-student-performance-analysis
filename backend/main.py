from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import os
import numpy as np

app = FastAPI()

# Allow CORS so the React app can call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Models
MODEL_DIR = "models"
try:
    cgpa_model = joblib.load(os.path.join(MODEL_DIR, "cgpa_model.pkl"))
    risk_model = joblib.load(os.path.join(MODEL_DIR, "risk_model.pkl"))
except Exception as e:
    print("Warning: Models could not be loaded. Please run train_models.py.")

class StudentData(BaseModel):
    attendance: float
    assignments: float
    current_cgpa: float

@app.post("/predict")
def predict_performance(data: StudentData):
    try:
        # Prepare input Data
        features = np.array([[data.attendance, data.assignments, data.current_cgpa]])
        
        # Predict
        predicted_cgpa = cgpa_model.predict(features)[0]
        predicted_risk = risk_model.predict(features)[0]
        
        return {
            "predictedCGPA": round(predicted_cgpa, 2),
            "riskLevel": predicted_risk
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
def health_check():
    return {"status": "healthy"}
