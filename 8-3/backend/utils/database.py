import os
import logging
from typing import Optional
from pymongo import MongoClient
from pymongo.database import Database
from pymongo.errors import ServerSelectionTimeoutError, ConnectionFailure
from dotenv import load_dotenv

load_dotenv()

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class MongoDB:
    def __init__(self):
        self.client: Optional[MongoClient] = None
        self.database: Optional[Database] = None
        self.mongo_url = os.getenv('MONGO_URL')
        self.database_name = os.getenv('MONGO_DB_NAME', 'titanic_db')
        
        if not self.mongo_url:
            raise ValueError("MONGO_URL이 .env 파일에 설정되지 않았습니다.")
        
        if not self.mongo_url.startswith('mongodb+srv://'):
            logger.warning("MongoDB Atlas URL은 mongodb+srv:// 로 시작해야 합니다.")
    
    def connect(self) -> Database:
        try:
            if self.client is None:
                logger.info("MongoDB Atlas에 연결 중...")
                
                self.client = MongoClient(
                    self.mongo_url,
                    serverSelectionTimeoutMS=10000, 
                    connectTimeoutMS=20000,         
                    socketTimeoutMS=0,              
                    maxPoolSize=10,                
                    retryWrites=True,               
                    w='majority'                    
                )
                
                self.client.admin.command('ping')
                logger.info("MongoDB Atlas 연결 성공!")
                
                databases = self.client.list_database_names()
                logger.info(f"사용 가능한 데이터베이스: {databases}")
                
            self.database = self.client[self.database_name]
            
            collections = self.database.list_collection_names()
            logger.info(f"'{self.database_name}' 데이터베이스의 컬렉션: {collections}")
            
            return self.database
            
        except ServerSelectionTimeoutError as e:
            logger.error(f"MongoDB Atlas 서버 선택 타임아웃: {e}")
            logger.error("네트워크 연결이나 Atlas 클러스터 상태를 확인해주세요.")
            raise e
        except ConnectionFailure as e:
            logger.error(f"MongoDB Atlas 연결 실패: {e}")
            logger.error("MongoDB URL과 인증 정보를 확인해주세요.")
            raise e
        except Exception as e:
            logger.error(f"MongoDB Atlas 연결 중 예상치 못한 오류: {e}")
            raise e
    
    def disconnect(self):
        if self.client:
            self.client.close()
            self.client = None
            self.database = None
            logger.info("MongoDB Atlas 연결이 종료되었습니다.")
    
    def get_database(self) -> Database:
        if self.database is None:
            return self.connect()
        return self.database
    
    def health_check(self) -> bool:
        try:
            if self.client:
                result = self.client.admin.command('ping')
                if result.get('ok') == 1.0:
                    return True
            return False
        except Exception as e:
            logger.error(f"MongoDB Atlas 헬스체크 실패: {e}")
            return False
    
    def get_cluster_info(self) -> dict:
        try:
            if self.client:
                server_status = self.client.admin.command('serverStatus')
                return {
                    'host': server_status.get('host'),
                    'version': server_status.get('version'),
                    'uptime': server_status.get('uptime'),
                    'connections': server_status.get('connections', {})
                }
            return {}
        except Exception as e:
            logger.error(f"클러스터 정보 조회 실패: {e}")
            return {}

mongodb_instance = MongoDB()

def get_database() -> Database:
    return mongodb_instance.get_database()

def close_database():
    mongodb_instance.disconnect()

def health_check() -> bool:
    return mongodb_instance.health_check()

def get_cluster_info() -> dict:
    return mongodb_instance.get_cluster_info() 