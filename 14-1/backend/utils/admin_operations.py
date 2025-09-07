from datetime import datetime
from typing import Dict, Any, Optional
import logging
from bson import ObjectId

from .database import mongodb_instance
from .auth import get_password_hash, verify_password

logger = logging.getLogger(__name__)

class AdminUserManager:
    
    def __init__(self, collection_name: str = "admin"):
        self.collection_name = collection_name
        self.db = None
        self.collection = None
        
        try:
            self.db = mongodb_instance.get_database()
            if self.db is not None:
                self.collection = self.db[collection_name]
                logger.info(f"AdminUserManager 초기화 완료: {collection_name}")
                
                self.collection.create_index("username", unique=True)
                self.collection.create_index("email", unique=True)
            else:
                logger.warning("MongoDB 데이터베이스 연결 실패")
        except Exception as e:
            logger.error(f"AdminUserManager 초기화 실패: {e}")
    
    def create_admin_user(
        self, 
        username: str, 
        email: str, 
        password: str, 
        full_name: str,
        is_superuser: bool = False
    ) -> Optional[str]:
        if self.collection is None:
            logger.error("MongoDB 컬렉션이 사용 불가능합니다.")
            return None
        
        try:
            if self.collection.find_one({"username": username}):
                logger.warning(f"이미 존재하는 사용자명: {username}")
                return None
                
            if self.collection.find_one({"email": email}):
                logger.warning(f"이미 존재하는 이메일: {email}")
                return None
            
            hashed_password = get_password_hash(password)
            
            admin_user = {
                "username": username,
                "email": email,
                "password_hash": hashed_password,
                "full_name": full_name,
                "is_active": True,
                "is_superuser": is_superuser,
                "created_at": datetime.utcnow(),
                "last_login": None
            }
            
            result = self.collection.insert_one(admin_user)
            admin_id = str(result.inserted_id)
            
            logger.info(f"관리자 사용자 생성 완료: {username} ({admin_id})")
            return admin_id
            
        except Exception as e:
            logger.error(f"관리자 사용자 생성 실패: {e}")
            return None
    
    def authenticate_user(self, username: str, password: str) -> Optional[Dict[str, Any]]:
        if self.collection is None:
            logger.error("MongoDB 컬렉션이 사용 불가능합니다.")
            return None
        
        try:
            user = self.collection.find_one({"username": username})
            if not user:
                logger.warning(f"존재하지 않는 사용자: {username}")
                return None
            
            if not user.get("is_active", False):
                logger.warning(f"비활성화된 계정: {username}")
                return None
            
            if not verify_password(password, user["password_hash"]):
                logger.warning(f"잘못된 비밀번호: {username}")
                return None
            
            self.collection.update_one(
                {"_id": user["_id"]},
                {"$set": {"last_login": datetime.utcnow()}}
            )
            
            user_info = {
                "id": str(user["_id"]),
                "username": user["username"],
                "email": user["email"],
                "full_name": user["full_name"],
                "is_active": user["is_active"],
                "is_superuser": user.get("is_superuser", False),
                "created_at": user["created_at"],
                "last_login": datetime.utcnow()
            }
            
            logger.info(f"사용자 인증 성공: {username}")
            return user_info
            
        except Exception as e:
            logger.error(f"사용자 인증 실패: {e}")
            return None
    
    def get_user_by_id(self, user_id: str) -> Optional[Dict[str, Any]]:
        if self.collection is None:
            return None
        
        try:
            user = self.collection.find_one({"_id": ObjectId(user_id)})
            if user:
                return {
                    "id": str(user["_id"]),
                    "username": user["username"],
                    "email": user["email"],
                    "full_name": user["full_name"],
                    "is_active": user["is_active"],
                    "is_superuser": user.get("is_superuser", False),
                    "created_at": user["created_at"],
                    "last_login": user.get("last_login")
                }
            return None
            
        except Exception as e:
            logger.error(f"사용자 조회 실패: {e}")
            return None
    
    def get_user_by_username(self, username: str) -> Optional[Dict[str, Any]]:
        if self.collection is None:
            return None
        
        try:
            user = self.collection.find_one({"username": username})
            if user:
                return {
                    "id": str(user["_id"]),
                    "username": user["username"],
                    "email": user["email"],
                    "full_name": user["full_name"],
                    "is_active": user["is_active"],
                    "is_superuser": user.get("is_superuser", False),
                    "created_at": user["created_at"],
                    "last_login": user.get("last_login")
                }
            return None
            
        except Exception as e:
            logger.error(f"사용자 조회 실패: {e}")
            return None 