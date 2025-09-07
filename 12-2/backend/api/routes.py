from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import JSONResponse
from models.schemas import Passenger, PredictionResponse
from services.prediction_service import PredictionService
from utils.mongo_operations import PredictionHistory
import sys
import os
import traceback
from datetime import datetime
from typing import Optional

current_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, current_dir)

router = APIRouter()

try:
    base_path = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
    model_path = os.path.join(
        base_path, "pytorch", "models", "best_titanic_transformer_model.pth"
    )
    scaler_path = os.path.join(base_path, "pytorch", "models", "titanic_scaler.joblib")
    mappings_path = os.path.join(
        base_path, "pytorch", "models", "categorical_mappings.joblib"
    )

    prediction_service = PredictionService(model_path, scaler_path, mappings_path)
    print("예측 서비스 초기화 완료")
except Exception as e:
    print(f"예측 서비스 초기화 실패: {e}")
    prediction_service = None

try:
    prediction_history = PredictionHistory()
    print("MongoDB 예측 기록 서비스 초기화 완료")
except Exception as e:
    print(f"MongoDB 서비스 초기화 실패: {e}")
    prediction_history = None


def get_client_ip(request: Request) -> str:
    forwarded_for = request.headers.get("X-Forwarded-For")
    if forwarded_for:
        return forwarded_for.split(",")[0].strip()

    real_ip = request.headers.get("X-Real-IP")
    if real_ip:
        return real_ip

    if request.client:
        return request.client.host

    return "unknown"


@router.post("/predict", response_model=PredictionResponse)
async def predict_survival(request: Request, passenger_data: Passenger):
    try:
        if prediction_service is None:
            raise HTTPException(
                status_code=500, detail="예측 서비스가 초기화되지 않았습니다."
            )

        client_ip = get_client_ip(request)
        print(f"예측 요청 IP: {client_ip}")

        prediction, probability = prediction_service.predict(passenger_data.dict())
        percentage = f"{probability * 100:.1f}%"

        mongo_id = None
        is_update = False
        if prediction_history is not None:
            try:
                input_data = {
                    "passenger_class": passenger_data.pclass,
                    "sex": passenger_data.sex,
                    "age": passenger_data.age,
                    "siblings_spouses": passenger_data.sibsp,
                    "parents_children": passenger_data.parch,
                    "fare": passenger_data.fare,
                    "embarked_port": passenger_data.embarked,
                    "request_timestamp": datetime.utcnow().isoformat(),
                }

                output_data = {
                    "prediction": prediction,
                    "survival_probability": probability,
                    "survival_percentage": percentage,
                    "model_confidence": "high",
                    "prediction_timestamp": datetime.utcnow().isoformat(),
                }

                mongo_id, is_update = prediction_history.save_prediction_result(
                    input_data, output_data, client_ip
                )

                if is_update:
                    print(f"IP {client_ip}의 기존 예측 결과가 업데이트됨: {mongo_id}")
                else:
                    print(f"IP {client_ip}의 새 예측 결과가 저장됨: {mongo_id}")

            except Exception as mongo_error:
                print(f"MongoDB 저장/업데이트 실패 (예측은 계속 진행): {mongo_error}")

        response_data = {
            "prediction": prediction,
            "survival_probability": probability,
            "survival_percentage": percentage,
            "input_data": passenger_data.dict(),
            "ip_address": client_ip,
            "record_updated": is_update,
            "saved_to_db": mongo_id is not None,
            "record_id": mongo_id,
        }

        return JSONResponse(content=response_data)

    except Exception as e:
        error_msg = f"예측 처리 중 오류가 발생했습니다: {str(e)}"
        print(f"예측 오류: {e}")
        print(traceback.format_exc())
        raise HTTPException(status_code=500, detail=error_msg)


@router.delete("/predictions/by-ip")
async def delete_prediction_by_ip(request: Request):
    try:
        if prediction_history is None:
            raise HTTPException(
                status_code=500, detail="MongoDB 서비스가 사용 불가능합니다."
            )

        client_ip = get_client_ip(request)
        print(f"예측 결과 삭제 요청 IP: {client_ip}")

        deleted = prediction_history.delete_prediction_by_ip(client_ip)

        if deleted:
            return JSONResponse(
                content={
                    "status": "success",
                    "message": f"IP {client_ip}의 예측 결과가 삭제되었습니다.",
                    "ip_address": client_ip,
                }
            )
        else:
            return JSONResponse(
                content={
                    "status": "warning",
                    "message": f"IP {client_ip}의 예측 결과를 찾을 수 없습니다.",
                    "ip_address": client_ip,
                }
            )

    except Exception as e:
        error_msg = f"예측 결과 삭제 중 오류: {str(e)}"
        print(error_msg)
        raise HTTPException(status_code=500, detail=error_msg)


@router.get("/community/predictions")
async def get_community_predictions(
    page: int = 1, limit: int = 12, filter: Optional[str] = None
):
    try:
        if prediction_history is None:
            raise HTTPException(
                status_code=500, detail="MongoDB 서비스가 사용 불가능합니다."
            )

        if page < 1:
            page = 1
        if limit < 1 or limit > 50:
            limit = 12

        valid_filters = ["Survived", "Perished"]
        prediction_filter = filter if filter in valid_filters else None

        result = prediction_history.get_predictions_for_community(
            page=page, limit=limit, prediction_filter=prediction_filter
        )

        return {"status": "success", **result}

    except Exception as e:
        error_msg = f"커뮤니티 예측 결과 조회 중 오류: {str(e)}"
        print(error_msg)
        raise HTTPException(status_code=500, detail=error_msg)


@router.get("/community/predictions/recent")
async def get_recent_predictions(limit: int = 50):
    try:
        if prediction_history is None:
            raise HTTPException(
                status_code=500, detail="MongoDB 서비스가 사용 불가능합니다."
            )

        predictions = prediction_history.get_recent_predictions(limit)

        return {
            "status": "success",
            "count": len(predictions),
            "predictions": predictions,
        }

    except Exception as e:
        error_msg = f"예측 결과 조회 중 오류: {str(e)}"
        print(error_msg)
        raise HTTPException(status_code=500, detail=error_msg)


@router.get("/predictions/{record_id}")
async def get_prediction_by_id(record_id: str):
    try:
        if prediction_history is None:
            raise HTTPException(
                status_code=500, detail="MongoDB 서비스가 사용 불가능합니다."
            )

        prediction = prediction_history.get_prediction_by_id(record_id)

        if not prediction:
            raise HTTPException(status_code=404, detail="예측 결과를 찾을 수 없습니다.")

        return {"status": "success", "prediction": prediction}

    except HTTPException:
        raise
    except Exception as e:
        error_msg = f"예측 결과 조회 중 오류: {str(e)}"
        print(error_msg)
        raise HTTPException(status_code=500, detail=error_msg)


@router.options("/predict")
async def predict_options():
    return JSONResponse(content={"message": "OK"})
