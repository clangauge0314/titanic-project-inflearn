"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Progress } from "@/Components/ui/progress";
import { PredictionData } from "@/Types/Community";
import {
  getSurvivalIcon,
  getSurvivalColor,
  getProgressColor,
  getSurvivalComparison,
} from "@/Utils/communityDetailUtils";
import { AVERAGE_SURVIVAL_RATE } from "@/Constants/communityDetailData";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface SurvivalProbabilityCardProps {
  prediction: PredictionData | null;
}

export default function SurvivalProbabilityCard({
  prediction,
}: SurvivalProbabilityCardProps) {
  if (!prediction) {
    return null;
  }

  const { language } = useLanguageStore();
  const communityText = languageTexts[language]?.community;

  const survivalComparison = getSurvivalComparison(
    prediction.output_data.survival_probability,
    AVERAGE_SURVIVAL_RATE
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <Card className="bg-slate-800/30 backdrop-blur-sm border-slate-700">
        <CardHeader>
          <CardTitle className="text-2xl text-white flex items-center space-x-2">
            {getSurvivalIcon(prediction.output_data.survival_probability)}
            <span>{communityText?.detail?.survivalProbabilityPrediction || "생존 확률 예측"}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div
              className={`text-6xl font-bold mb-2 ${getSurvivalColor(
                prediction.output_data.survival_probability
              )}`}
            >
              {prediction.output_data.survival_percentage}
            </div>
            <p className="text-slate-400">{communityText?.detail?.survivalProbability || "생존 확률"}</p>
          </div>

          <div className="relative">
            <Progress
              value={prediction.output_data.survival_probability * 100}
              className="h-4 bg-slate-700"
            />
            <div
              className={`absolute inset-0 h-4 rounded-full transition-all duration-1000 ${getProgressColor(
                prediction.output_data.survival_probability
              )}`}
              style={{
                width: `${prediction.output_data.survival_probability * 100}%`,
              }}
            />
          </div>

          <div className="bg-slate-700/20 rounded-lg p-4">
            <h4 className="text-white font-semibold mb-3">
              {communityText?.detail?.averageComparison || "평균 생존률 비교"}
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">{communityText?.detail?.thisPassenger || "이 승객"}</span>
                <span
                  className={`font-bold ${getSurvivalColor(
                    prediction.output_data.survival_probability
                  )}`}
                >
                  {(prediction.output_data.survival_probability * 100).toFixed(
                    1
                  )}
                  %
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">{communityText?.detail?.titanicOverall || "타이타닉 전체 평균"}</span>
                <span className="text-slate-300">
                  {(AVERAGE_SURVIVAL_RATE * 100).toFixed(1)}%
                </span>
              </div>
              <div className="text-center mt-4">
                <p className={`text-sm ${survivalComparison.color}`}>
                  {survivalComparison.message}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
