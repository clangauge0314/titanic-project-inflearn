from datetime import datetime
from typing import Dict, Any, Optional, List, Tuple
import logging
from bson import ObjectId

from .database import mongodb_instance

logger = logging.getLogger(__name__)

predictions_collection = None


def get_predictions_collection():
    global predictions_collection
    if predictions_collection is None:
        try:
            db = mongodb_instance.get_database()
            if db is not None:
                predictions_collection = db["titanic_predictions"]
        except Exception as e:
            logger.error(f"컬렉션 접근 실패: {e}")
    return predictions_collection


class PredictionHistory:
    def __init__(self, collection_name: str = "titanic_predictions"):
        self.collection_name = collection_name
        self.db = None
        self.collection = None

        try:
            self.db = mongodb_instance.get_database()
            if self.db is not None:
                self.collection = self.db[collection_name]
                logger.info(f"PredictionHistory 초기화 완료: {collection_name}")
            else:
                logger.warning("MongoDB 데이터베이스 연결 실패")
        except Exception as e:
            logger.error(f"PredictionHistory 초기화 실패: {e}")

    def save_prediction_result(
        self,
        input_data: Dict[str, Any],
        output_data: Dict[str, Any],
        ip_address: Optional[str] = None,
    ) -> Tuple[Optional[str], bool]:
        if self.collection is None:
            logger.error("MongoDB 컬렉션이 사용 불가능합니다.")
            return None, False

        try:
            current_time = datetime.utcnow()

            document = {
                "input_data": input_data,
                "output_data": output_data,
                "model_version": "1.0.0",
                "api_version": "1.0.0",
            }

            if ip_address:
                document["ip_address"] = ip_address

                existing_record = self.collection.find_one({"ip_address": ip_address})

                if existing_record:
                    document["updated_at"] = current_time
                    document["created_at"] = existing_record.get(
                        "created_at", current_time
                    ) 

                    result = self.collection.update_one(
                        {"ip_address": ip_address}, {"$set": document}
                    )

                    if result.modified_count > 0:
                        record_id = str(existing_record["_id"])
                        logger.info(
                            f"IP {ip_address}의 기존 레코드 업데이트됨: {record_id}"
                        )
                        return record_id, True
                    else:
                        logger.warning(f"IP {ip_address}의 레코드 업데이트 실패")
                        return None, False
                else:
                    document["created_at"] = current_time
                    result = self.collection.insert_one(document)
                    record_id = str(result.inserted_id)
                    logger.info(f"IP {ip_address}의 새 레코드 생성됨: {record_id}")
                    return record_id, False
            else:
                document["created_at"] = current_time
                result = self.collection.insert_one(document)
                record_id = str(result.inserted_id)
                logger.info(f"새 레코드 생성됨 (IP 없음): {record_id}")
                return record_id, False

        except Exception as e:
            logger.error(f"문서 저장/업데이트 실패: {e}")
            return None, False

    def delete_prediction_by_ip(self, ip_address: str) -> bool:
        if self.collection is None:
            logger.error("MongoDB 컬렉션이 사용 불가능합니다.")
            return False
        
        try:
            result = self.collection.delete_one({"ip_address": ip_address})
            
            if result.deleted_count > 0:
                logger.info(f"IP {ip_address}의 예측 결과 삭제 성공")
                return True
            else:
                logger.warning(f"IP {ip_address}의 예측 결과를 찾을 수 없어 삭제되지 않음")
                return False
                
        except Exception as e:
            logger.error(f"IP {ip_address}의 예측 결과 삭제 실패: {e}")
            return False


