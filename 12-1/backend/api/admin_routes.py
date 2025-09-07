from fastapi import APIRouter, HTTPException, Depends, status, Request
from fastapi.responses import JSONResponse
from datetime import timedelta
import sys
import os

current_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, current_dir)

from models.schemas import AdminUserCreate, AdminUserResponse, AdminLogin, Token
from utils.admin_operations import AdminUserManager
from utils.auth import create_access_token, verify_token, get_token_expire_time

router = APIRouter(prefix="/admin", tags=["admin"])

try:
    admin_manager = AdminUserManager()
    print("Admin 사용자 관리자 초기화 완료")
except Exception as e:
    print(f"Admin 사용자 관리자 초기화 실패: {e}")
    admin_manager = None


async def get_current_user(request: Request) -> dict:
    token = request.cookies.get("admin_token")
    
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="인증이 필요합니다",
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
        return user
    else:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="사용자 관리 시스템이 사용 불가능합니다",
        )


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
                status_code=500, detail="생성된 사용자 정보를 조회할 수 없습니다."
            )

        return AdminUserResponse(**user_info)

    except HTTPException:
        raise
    except Exception as e:
        print(f"관리자 등록 오류: {e}")
        raise HTTPException(
            status_code=500, detail=f"관리자 계정 생성 중 오류가 발생했습니다: {str(e)}"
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
                detail="사용자명 또는 비밀번호가 올바르지 않습니다",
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
                "token_type": "cookie",
                "expires_in": get_token_expire_time(),
                "message": "로그인 성공"
            }
        )

        response.set_cookie(
            key="admin_token",
            value=access_token,
            max_age=get_token_expire_time(),
            httponly=True,
            secure=False,  
            samesite="lax"
        )

        return response

    except HTTPException:
        raise
    except Exception as e:
        print(f"로그인 오류: {e}")
        raise HTTPException(
            status_code=500, detail=f"로그인 처리 중 오류가 발생했습니다: {str(e)}"
        )


@router.get("/check-auth")
async def check_admin_auth(current_user: dict = Depends(get_current_user)):
    try:
        return {
            "authenticated": True,
            "user_id": current_user["id"],
            "username": current_user["username"],
        }
    except Exception as e:
        raise HTTPException(status_code=401, detail="인증이 필요합니다")
