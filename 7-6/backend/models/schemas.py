from pydantic import BaseModel, Field
from typing import Literal, Optional

class Passenger(BaseModel):
    pclass: int = Field(..., ge=1, le=3, example=1, description="객실 등급 (1, 2, 또는 3)")
    sex: Literal['male', 'female'] = Field(..., example="female", description="성별")
    age: float = Field(..., ge=0, le=120, example=30.0, description="나이")
    sibsp: int = Field(..., ge=0, example=0, description="탑승한 형제자매/배우자 수")
    parch: int = Field(..., ge=0, example=0, description="탑승한 부모/자녀 수")
    fare: float = Field(..., ge=0, example=75.25, description="탑승 요금")
    embarked: Literal['C', 'Q', 'S'] = Field(..., example="C", description="승선 항구")

class PredictionResponse(BaseModel):
    prediction: str = Field(..., description="생존 예측 결과 (Survived/Perished)")
    survival_probability: float = Field(..., description="생존 확률 (0.0-1.0)")
    survival_percentage: str = Field(..., description="생존 확률 백분율")
    input_data: Passenger = Field(..., description="입력된 승객 정보")
    ip_address: Optional[str] = Field(None, description="요청한 IP 주소")
    record_updated: bool = Field(False, description="기존 레코드 업데이트 여부")