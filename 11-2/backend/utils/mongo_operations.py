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
                logger.warning(
                    f"IP {ip_address}의 예측 결과를 찾을 수 없어 삭제되지 않음"
                )
                return False

        except Exception as e:
            logger.error(f"IP {ip_address}의 예측 결과 삭제 실패: {e}")
            return False

    def get_predictions_for_community(
        self, page: int = 1, limit: int = 12, prediction_filter: Optional[str] = None
    ) -> Dict[str, Any]:
        if self.collection is None:
            return {
                "predictions": [],
                "total_count": 0,
                "page": page,
                "limit": limit,
                "total_pages": 0,
            }

        try:
            filter_query = {}
            if prediction_filter and prediction_filter in ["Survived", "Perished"]:
                filter_query["output_data.prediction"] = prediction_filter

            total_count = self.collection.count_documents(filter_query)
            total_pages = (total_count + limit - 1) // limit

            skip = (page - 1) * limit

            cursor = (
                self.collection.find(filter_query)
                .sort("created_at", -1)
                .skip(skip)
                .limit(limit)
            )
            predictions = []

            for doc in cursor:
                prediction_data = {
                    "_id": str(doc["_id"]),
                    "input_data": doc.get("input_data", {}),
                    "output_data": doc.get("output_data", {}),
                    "created_at": doc.get("created_at"),
                    "updated_at": doc.get("updated_at"),
                    "model_version": doc.get("model_version", "1.0.0"),
                    "api_version": doc.get("api_version", "1.0.0"),
                }
                predictions.append(prediction_data)

            return {
                "predictions": predictions,
                "total_count": total_count,
                "page": page,
                "limit": limit,
                "total_pages": total_pages,
                "has_next": page < total_pages,
                "has_prev": page > 1,
            }

        except Exception as e:
            return {
                "predictions": [],
                "total_count": 0,
                "page": page,
                "limit": limit,
                "total_pages": 0,
                "has_next": False,
                "has_prev": False,
            }

    def get_recent_predictions(self, limit: int = 50) -> List[Dict[str, Any]]:
        if self.collection is None:
            return []

        try:
            cursor = (
                self.collection.find({}, {"ip": 0}).sort("created_at", -1).limit(limit)
            )
            predictions = []

            for doc in cursor:
                doc["_id"] = str(doc["_id"])
                predictions.append(doc)

            logger.info(f"최근 예측 결과 {len(predictions)}개 조회됨")
            return predictions

        except Exception as e:
            logger.error(f"최근 예측 결과 조회 실패: {e}")
            return []

    def get_prediction_by_id(self, record_id: str) -> Optional[Dict[str, Any]]:
        if self.collection is None:
            return None
        
        try:
            doc = self.collection.find_one({"_id": ObjectId(record_id)})
            if doc:
                doc["_id"] = str(doc["_id"])
                logger.info(f"예측 결과 조회 성공: {record_id}")
                return doc
            else:
                logger.warning(f"예측 결과를 찾을 수 없음: {record_id}")
                return None
                
        except Exception as e:
            logger.error(f"예측 결과 조회 실패: {e}")
            return None
