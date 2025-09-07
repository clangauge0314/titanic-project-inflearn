import { useState } from "react";
import axios from "axios";
import { PassengerData, PredictionResponse } from "@/Types/predict";

export const usePrediction = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const predictSurvival = async (passengerData: PassengerData) => {
    setIsLoading(true);
    setError(null);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      
      if (!apiUrl) {
        throw new Error('API URL이 설정되지 않았습니다.');
      }

      const response = await axios.post<PredictionResponse>(
        `${apiUrl}/predict`,
        passengerData,
        {
          headers: {
            "Content-Type": "application/json",
          },
          timeout: 10000, 
        }
      );

      return response.data;
    } catch (error) {
      let errorMessage = "알 수 없는 오류가 발생했습니다.";

      if (axios.isAxiosError(error)) {
        if (error.response) {
          errorMessage = `서버 에러 (${error.response.status}): ${
            (error.response.data as any)?.detail || "예측 실패"
          }`;
        } else if (error.request) {
          errorMessage = "서버에 연결할 수 없습니다. 백엔드 서버가 실행 중인지 확인해주세요.";
        } else {
          errorMessage = `요청 설정 에러: ${error.message}`;
        }
      } else {
        errorMessage = error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다.";
      }

      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    predictSurvival,
    isLoading,
    error,
  };
};
 