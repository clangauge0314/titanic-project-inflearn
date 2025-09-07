"use client";

import { motion } from "framer-motion";
import { Clock, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { PredictionData } from "@/Types/Community";
import { formatDate } from "@/Utils/communityDetailUtils";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface PredictionInfoCardProps {
  prediction: PredictionData;
}

export default function PredictionInfoCard({
  prediction,
}: PredictionInfoCardProps) {
  if (!prediction) return null;

  const { language } = useLanguageStore();
  const communityText = languageTexts[language]?.community;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="mt-8"
    >
      <Card className="bg-slate-800/30 backdrop-blur-sm border-slate-700">
        <CardHeader>
          <CardTitle className="text-xl text-white flex items-center space-x-2">
            <Info className="w-5 h-5" />
            <span>{communityText?.detail?.predictionInfo || "예측 정보"}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 text-blue-400" />
                <div>
                  <p className="text-slate-400 text-sm">{communityText?.detail?.predictionCreated || "예측 생성 시간"}</p>
                  <p className="text-white text-sm">
                    {formatDate(prediction.created_at)}
                  </p>
                </div>
              </div>

              {prediction.updated_at && (
                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-orange-400" />
                  <div>
                    <p className="text-slate-400 text-sm">{communityText?.detail?.lastUpdated || "마지막 업데이트"}</p>
                    <p className="text-white text-sm">
                      {formatDate(prediction.updated_at)}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-slate-400 text-sm">{communityText?.detail?.modelVersion || "모델 버전"}</p>
                <p className="text-white text-sm">{prediction.model_version}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">{communityText?.detail?.apiVersion || "API 버전"}</p>
                <p className="text-white text-sm">{prediction.api_version}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">{communityText?.detail?.modelConfidence || "모델 신뢰도"}</p>
                <p className="text-white text-sm capitalize">
                  {prediction.output_data.model_confidence}%
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
