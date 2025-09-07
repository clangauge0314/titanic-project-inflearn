import uvicorn
import sys
import os
from contextlib import asynccontextmanager
from dotenv import load_dotenv

load_dotenv()

current_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, current_dir)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.routes import router
from api.admin_routes import router as admin_router

from utils.database import mongodb_instance, health_check, get_cluster_info

@asynccontextmanager
async def lifespan(app: FastAPI):
    print("타이타닉 예측 서버 시작 중...")
    
    try:
        db = mongodb_instance.connect()
        print("MongoDB Atlas 연결 성공!")
        
        cluster_info = get_cluster_info()
        if cluster_info:
            print(f"연결된 Atlas 클러스터: {cluster_info.get('host')}")
            print(f"MongoDB 버전: {cluster_info.get('version')}")
        
    except Exception as e:
        print(f"MongoDB Atlas 연결 실패: {e}")
    
    yield
    
    print("서버 종료 중...")
    mongodb_instance.disconnect()

app = FastAPI(
    title="Titanic Survival Prediction API",
    description="1912년 타이타닉호 승객 생존 확률 예측 API",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix="/api")
app.include_router(admin_router, prefix="/api")


@app.get("/")
async def root():
    return {
        "message": "Titanic Survival Prediction API",
    }

@app.get("/api/health")
async def health():
    mongo_status = health_check()
    cluster_info = get_cluster_info() if mongo_status else {}
    
    return {
        "status": "healthy",
        "mongodb_atlas": {
            "connected": mongo_status,
            "cluster_host": cluster_info.get('host'),
            "mongodb_version": cluster_info.get('version'),
            "uptime_seconds": cluster_info.get('uptime')
        }
    }

@app.get("/api/atlas-info")
async def atlas_info():
    try:
        cluster_info = get_cluster_info()
        db = mongodb_instance.get_database()
        collections = db.list_collection_names()
        
        return {
            "cluster_info": cluster_info,
            "database_name": mongodb_instance.database_name,
            "collections": collections
        }
    except Exception as e:
        return {"error": str(e)}


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8001, reload=True)
