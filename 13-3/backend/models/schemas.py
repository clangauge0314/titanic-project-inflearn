from pydantic import BaseModel, Field, EmailStr
from typing import Literal, Optional
from datetime import datetime

class Passenger(BaseModel):
    pclass: int = Field(
        ..., ge=1, le=3, example=1, description="객실 등급 (1, 2, 또는 3)"
    )
    sex: Literal["male", "female"] = Field(..., example="female", description="성별")
    age: float = Field(..., ge=0, le=120, example=30.0, description="나이")
    sibsp: int = Field(..., ge=0, example=0, description="탑승한 형제자매/배우자 수")
    parch: int = Field(..., ge=0, example=0, description="탑승한 부모/자녀 수")
    fare: float = Field(..., ge=0, example=75.25, description="탑승 요금")
    embarked: Literal["C", "Q", "S"] = Field(..., example="C", description="승선 항구")


class PredictionResponse(BaseModel):
    prediction: str = Field(..., description="생존 예측 결과 (Survived/Perished)")
    survival_probability: float = Field(..., description="생존 확률 (0.0-1.0)")
    survival_percentage: str = Field(..., description="생존 확률 백분율")
    input_data: Passenger = Field(..., description="입력된 승객 정보")
    ip_address: Optional[str] = Field(None, description="요청한 IP 주소")
    record_updated: bool = Field(False, description="기존 레코드 업데이트 여부")


class AdminUserCreate(BaseModel):
    username: str = Field(
        ..., min_length=3, max_length=50, description="관리자 사용자명"
    )
    email: EmailStr = Field(..., description="관리자 이메일")
    password: str = Field(..., min_length=8, description="비밀번호 (최소 8자)")
    full_name: str = Field(..., max_length=100, description="관리자 실명")


class AdminUserResponse(BaseModel):
    id: str = Field(..., description="관리자 ID")
    username: str = Field(..., description="관리자 사용자명")
    email: str = Field(..., description="관리자 이메일")
    full_name: str = Field(..., description="관리자 실명")
    is_active: bool = Field(..., description="활성 상태")
    is_superuser: bool = Field(..., description="슈퍼유저 여부")
    created_at: datetime = Field(..., description="생성 시간")
    last_login: Optional[datetime] = Field(None, description="마지막 로그인 시간")


class AdminLogin(BaseModel):
    username: str = Field(..., description="관리자 사용자명")
    password: str = Field(..., description="비밀번호")


class Token(BaseModel):
    access_token: str = Field(..., description="JWT 액세스 토큰")
    token_type: str = Field(default="bearer", description="토큰 타입")
    expires_in: int = Field(..., description="토큰 만료 시간 (초)")


class TokenData(BaseModel):
    username: Optional[str] = None
    user_id: Optional[str] = None
