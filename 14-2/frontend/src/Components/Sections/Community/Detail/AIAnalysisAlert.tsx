"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/Components/ui/alert";
import { PredictionData } from "@/Types/Community";
import { getAIAnalysisMessage } from "@/Utils/communityDetailUtils";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface AIAnalysisAlertProps {
  prediction: PredictionData;
}

export default function AIAnalysisAlert({ prediction }: AIAnalysisAlertProps) {
  if (!prediction) return null;
  
  const { language } = useLanguageStore();
  const communityText = languageTexts[language]?.community;
  
  const isHighProbability = prediction.output_data.survival_probability > 0.5;
  const analysisMessage = getAIAnalysisMessage(
    prediction.output_data.survival_probability,
    language
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      className="mt-8"
    >
      <Alert
        className={`${
          isHighProbability
            ? "bg-blue-500/10 border-blue-500/30 text-blue-100"
            : "bg-red-500/10 border-red-500/30 text-red-100"
        }`}
      >
        <TrendingUp
          className={`h-4 w-4 ${
            isHighProbability ? "text-blue-400" : "text-red-400"
          }`}
        />
        <AlertTitle
          className={`text-lg font-semibold ${
            isHighProbability ? "text-blue-100" : "text-red-100"
          }`}
        >
          {communityText?.detail?.aiAnalysis || "AI 분석 결과"}
        </AlertTitle>
        <AlertDescription
          className={`text-sm ${
            isHighProbability ? "text-blue-200" : "text-red-200"
          }`}
        >
          {analysisMessage}
        </AlertDescription>
      </Alert>
    </motion.div>
  );
}
