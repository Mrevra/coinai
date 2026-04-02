from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import pandas as pd
import numpy as np
import xgboost as xgb

app = FastAPI(title="COINAI AI Engine", description="Microservice for trading signal prediction")

class OHLCVData(BaseModel):
    timestamp: int
    open: float
    high: float
    low: float
    close: float
    volume: float

class PredictionRequest(BaseModel):
    asset: str
    data: List[OHLCVData]

class PredictionResponse(BaseModel):
    asset: str
    signal: str  # "buy", "sell", "hold"
    confidence: float

# Dummy model logic for MVP (replace with trained model loading)
def generate_signal(df: pd.DataFrame) -> (str, float):
    if df.empty or len(df) < 5:
        return "hold", 0.5
    
    # Simple mock logic based on last price close change
    last_close = df.iloc[-1]['close']
    prev_close = df.iloc[-2]['close']
    
    change = (last_close - prev_close) / prev_close
    
    if change > 0.02:
        return "buy", 0.75 + min(change * 5, 0.2)
    elif change < -0.02:
        return "sell", 0.75 + min(abs(change) * 5, 0.2)
    return "hold", 0.6

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/predict", response_model=PredictionResponse)
def predict_signal(request: PredictionRequest):
    try:
        # Convert to DataFrame
        df = pd.DataFrame([vars(h) for h in request.data])
        
        signal, confidence = generate_signal(df)
        
        return PredictionResponse(
            asset=request.asset,
            signal=signal,
            confidence=confidence
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
