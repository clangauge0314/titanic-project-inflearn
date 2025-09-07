from fastapi import APIRouter, HTTPException, status, Request
from fastapi.responses import JSONResponse
from fastapi.security import HTTPBearer
from datetime import timedelta, datetime
from pathlib import Path
from typing import Optional
import sys
import os
import torch

current_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, current_dir)

from models.schemas import AdminUserCreate, AdminUserResponse, AdminLogin, Token
from utils.admin_operations import AdminUserManager
from utils.auth import create_access_token, verify_token, get_token_expire_time

router = APIRouter(prefix="/admin", tags=["admin"])

security = HTTPBearer()

try:
    admin_manager = AdminUserManager()
    print("Admin 사용자 관리자 초기화 완료")
except Exception as e:
    print(f"Admin 사용자 관리자 초기화 실패: {e}")
    admin_manager = None


@router.post("/register", response_model=AdminUserResponse)
async def register_admin(admin_data: AdminUserCreate):
    try:
        if admin_manager is None:
            raise HTTPException(
                status_code=500,
                detail="관리자 사용자 관리 시스템이 초기화되지 않았습니다.",
            )

        admin_id = admin_manager.create_admin_user(
            username=admin_data.username,
            email=admin_data.email,
            password=admin_data.password,
            full_name=admin_data.full_name,
            is_superuser=True,
        )

        if not admin_id:
            raise HTTPException(
                status_code=400,
                detail="관리자 계정 생성에 실패했습니다. 이미 존재하는 사용자명 또는 이메일일 수 있습니다.",
            )

        user_info = admin_manager.get_user_by_id(admin_id)
        if not user_info:
            raise HTTPException(
                status_code=500,
                detail="생성된 사용자 정보를 조회할 수 없습니다.",
            )

        return AdminUserResponse(**user_info)
    except HTTPException:
        raise
    except Exception as e:
        print(f"관리자 등록 오류: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"관리자 계정 생성 중 오류가 발생했습니다. {str(e)}",
        )


@router.post("/login", response_model=Token)
async def login_admin(admin_login: AdminLogin):
    try:
        if admin_manager is None:
            raise HTTPException(
                status_code=500,
                detail="관리자 사용자 관리 시스템이 초기화되지 않았습니다.",
            )

        user_info = admin_manager.authenticate_user(
            username=admin_login.username, password=admin_login.password
        )

        if not user_info:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="사용자명 또는 비밀번호가 올바르지 않습니다.",
                headers={"WWW-Authenticate": "Bearer"},
            )

        access_token_expires = timedelta(minutes=30)
        access_token = create_access_token(
            data={"sub": user_info["username"], "user_id": user_info["id"]},
            expires_delta=access_token_expires,
        )

        response = JSONResponse(
            content={
                "access_token": access_token,
                "token_type": "bearer",
                "expires_in": get_token_expire_time(),
            }
        )

        response.set_cookie(
            key="admin_token",
            value=access_token,
            max_age=get_token_expire_time(),
            httponly=True,
            secure=False,
            samesite="lax",
        )

        return response

    except HTTPException:
        raise
    except Exception as e:
        print(f"로그인 오류: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"로그인 처리 중 오류가 발생했습니다: {str(e)}",
        )


@router.get("/check-auth")
async def check_admin_auth(request: Request):
    try:
        token = request.cookies.get("admin_token")

        if not token:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="토큰이 없습니다",
                headers={"WWW-Authenticate": "Bearer"},
            )

        token_data = verify_token(token)

        if admin_manager:
            user = admin_manager.get_user_by_id(token_data["user_id"])
            if not user:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="사용자를 찾을 수 없습니다",
                    headers={"WWW-Authenticate": "Bearer"},
                )
            return {
                "authenticated": True,
                "user_id": user["id"],
                "username": user["username"],
            }
        else:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="사용자 관리 시스템이 사용 불가능합니다",
            )
    except HTTPException as e:
        raise e
    except Exception as e:
        print(f"인증 확인 오류: {e}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="인증 확인 중 오류가 발생했습니다",
            headers={"WWW-Authenticate": "Bearer"},
        )


@router.post("/logout")
async def logout_admin():
    response = JSONResponse(content={"message": "로그아웃되었습니다"})
    response.delete_cookie(key="admin_token")
    return response


@router.get("/me", response_model=AdminUserResponse)
async def get_current_admin(request: Request):
    token = request.cookies.get("admin_token")

    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="인증이 필요합니다",
            headers={"WWW-Authenticate": "Bearer"},
        )

    try:
        token_data = verify_token(token)

        if admin_manager:
            user = admin_manager.get_user_by_id(token_data["user_id"])
            if not user:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="사용자를 찾을 수 없습니다",
                    headers={"WWW-Authenticate": "Bearer"},
                )
            return AdminUserResponse(**user)
        else:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="사용자 관리 시스템이 사용 불가능합니다",
            )
    except HTTPException:
        raise
    except Exception as e:
        print(f"사용자 정보 조회 오류: {e}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="인증 확인 중 오류가 발생했습니다",
            headers={"WWW-Authenticate": "Bearer"},
        )


@router.get("/stats")
async def get_admin_statistics(request: Request):
    token = request.cookies.get("admin_token")
    if not token:
        raise HTTPException(status_code=401, detail="인증이 필요합니다")

    try:
        verify_token(token)
    except HTTPException:
        raise HTTPException(status_code=401, detail="유효하지 않은 토큰입니다")

    from utils.mongo_operations import get_prediction_statistics

    stats = get_prediction_statistics()

    if stats is None:
        raise HTTPException(status_code=500, detail="통계 조회 실패")

    return stats


@router.delete("/predictions/{prediction_id}")
async def delete_prediction(prediction_id: str, request: Request):
    token = request.cookies.get("admin_token")
    if not token:
        raise HTTPException(status_code=401, detail="인증이 필요합니다")

    try:
        verify_token(token)
    except HTTPException:
        raise HTTPException(status_code=401, detail="유효하지 않은 토큰입니다")

    from utils.mongo_operations import delete_prediction_by_id

    success = delete_prediction_by_id(prediction_id)

    if not success:
        raise HTTPException(
            status_code=404, detail="삭제할 예측 결과를 찾을 수 없습니다"
        )

    return {"message": "예측 결과가 성공적으로 삭제되었습니다"}


@router.get("/health")
async def check_system_health(request: Request):
    token = request.cookies.get("admin_token")
    if not token:
        raise HTTPException(status_code=401, detail="인증이 필요합니다")

    try:
        verify_token(token)
    except HTTPException:
        raise HTTPException(status_code=401, detail="유효하지 않은 토큰입니다")

    health_status = {
        "timestamp": datetime.now().isoformat(),
        "fastapi": {"status": "healthy", "message": "FastAPI 서버 정상 작동"},
        "mongodb": {"status": "unknown", "message": ""},
        "pytorch_model": {"status": "unknown", "message": ""},
    }

    try:
        from utils.database import mongodb_instance

        db = mongodb_instance.get_database()
        if db is not None:
            ping_result = db.command("ping")
            if ping_result.get("ok") == 1:
                health_status["mongodb"] = {
                    "status": "healthy",
                    "message": "MongoDB 연결 정상",
                }
            else:
                health_status["mongodb"] = {
                    "status": "error",
                    "message": "MongoDB ping 실패",
                }
        else:
            health_status["mongodb"] = {
                "status": "error",
                "message": "MongoDB 데이터베이스 연결 실패",
            }
    except Exception as e:
        health_status["mongodb"] = {
            "status": "error",
            "message": f"MongoDB 연결 실패: {str(e)}",
        }

    try:
        current_dir = Path.cwd()
        possible_paths = [
            current_dir / "pytorch" / "models",
            current_dir / "models",
            current_dir / ".." / "pytorch" / "models",
            Path(__file__).parent.parent / "pytorch" / "models",
        ]

        model_files = [
            "best_titanic_transformer_model.pth",
            "titanic_scaler.joblib",
            "categorical_mappings.joblib",
        ]

        model_dir = None
        for path in possible_paths:
            if path.exists() and all((path / file).exists() for file in model_files):
                model_dir = path
                break

        if model_dir:
            device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
            model_path = model_dir / "best_titanic_transformer_model.pth"
            scaler_path = model_dir / "titanic_scaler.joblib"

            if model_path.stat().st_size > 0 and scaler_path.stat().st_size > 0:
                health_status["pytorch_model"] = {
                    "status": "healthy",
                    "message": f"PyTorch 모델 파일 정상 (위치: {model_dir}, Device: {device})",
                }
            else:
                health_status["pytorch_model"] = {
                    "status": "error",
                    "message": "모델 파일이 손상되었거나 비어있습니다",
                }
        else:
            search_paths = [str(p) for p in possible_paths]
            health_status["pytorch_model"] = {
                "status": "error",
                "message": f"모델 파일을 찾을 수 없습니다. 검색된 경로: {', '.join(search_paths)}",
            }
    except Exception as e:
        health_status["pytorch_model"] = {
            "status": "error",
            "message": f"모델 상태 확인 실패: {str(e)}",
        }

    return health_status


@router.get("/community/predictions")
async def get_admin_community_predictions(
    request: Request,
    page: int = 1,
    limit: int = 50,
    filter: Optional[str] = None,
    sort_by: str = "created_at",
    sort_order: str = "desc",
):

    token = request.cookies.get("admin_token")
    if not token:
        raise HTTPException(status_code=401, detail="인증이 필요합니다")

    try:
        verify_token(token)
    except HTTPException:
        raise HTTPException(status_code=401, detail="유효하지 않은 토큰입니다")

    try:
        from utils.mongo_operations import get_predictions_for_admin_community
        
        result = get_predictions_for_admin_community(
            page=page,
            limit=limit,
            filter_type=filter,
            sort_by=sort_by,
            sort_order=sort_order,
        )
        
        return result
    except ImportError as e:
        raise HTTPException(status_code=500, detail=f"함수를 찾을 수 없습니다: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"데이터 조회 실패: {str(e)}")
