from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import JSONResponse
from models.schemas import Passenger, PredictionResponse
from services.prediction_service import PredictionService
import sys
import os
import traceback

current_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, current_dir)

router = APIRouter()

try:
    base_path = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
    model_path = os.path.join(base_path, "pytorch", "models", "best_titanic_transformer_model.pth")
    scaler_path = os.path.join(base_path, "pytorch", "models", "titanic_scaler.joblib")
    mappings_path = os.path.join(base_path, "pytorch", "models", "categorical_mappings.joblib")
    
    prediction_service = PredictionService(model_path, scaler_path, mappings_path)
    print("예측 서비스 초기화 완료")
except Exception as e:
    print(f"예측 서비스 초기화 실패: {e}")
    prediction_service = None

@router.post("/predict", response_model=PredictionResponse)
async def predict_survival(request: Request, passenger_data: Passenger):
    try:
        if prediction_service is None:
            raise HTTPException(status_code=500, detail="예측 서비스가 초기화되지 않았습니다.")
        
        prediction, probability = prediction_service.predict(passenger_data.dict())
        percentage = f"{probability * 100:.1f}%"
        ip_address = request.client.host 
        
        return PredictionResponse(
            prediction=prediction,
            survival_probability=probability,
            survival_percentage=percentage,
            input_data=passenger_data,
            ip_address=ip_address
        )
        
    except Exception as e:
        error_msg = f"예측 처리 중 오류가 발생했습니다: {str(e)}"
        print(f"예측 오류: {e}")
        print(traceback.format_exc())
        raise HTTPException(status_code=500, detail=error_msg)

@router.options("/predict")
async def predict_options():
    return JSONResponse(content={"message": "OK"})