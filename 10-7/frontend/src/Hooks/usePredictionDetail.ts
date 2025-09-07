import { useState, useEffect } from "react";
import axios from "axios";
import { PredictionData } from "@/Types/Community";

export const usePredictionDetail = (id: string) => {
  const [prediction, setPrediction] = useState<PredictionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPredictionDetail = async () => {
      if (!id) return;

      setLoading(true);
      setError(null);

      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;
        if (!apiUrl) {
          throw new Error("API URL이 설정되지 않았습니다.");
        }

        const response = await axios.get(`${apiUrl}/predictions/${id}`);
        const data = response.data;

        console.log(data);

        if (data.status === "success") {
          setPrediction(data.prediction);
        } else {
          throw new Error(
            data.message || "예측 결과를 가져오는데 실패했습니다."
          );
        }
      } catch (error: any) {
        console.error("예측 상세 정보를 가져오는 중 오류:", error);

        if (axios.isAxiosError(error)) {
          if (error.response?.status === 404) {
            setError("예측 결과를 찾을 수 없습니다.");
          } else if (error.response) {
            setError(
              `서버 에러 (${error.response.status}): ${
                error.response.data?.detail ||
                "데이터를 가져오는데 실패했습니다."
              }`
            );
          } else if (error.request) {
            setError(
              "서버에 연결할 수 없습니다. 백엔드 서버가 실행 중인지 확인해주세요."
            );
          } else {
            setError(`요청 설정 에러: ${error.message}`);
          }
        } else {
          setError(error.message || "알 수 없는 오류가 발생했습니다.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPredictionDetail();
  }, [id]);

  return {
    prediction,
    loading,
    error,
  };
};
