"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/Components/ui/card";
import { Heart } from "lucide-react";
import MainResultDisplay from "../Results/MainResultDisplay";
import SurvivalAnalysisChart from "../Results/SurvivalAnalysisChart/SurvivalAnalysisChart";
import AnalysisAlert from "../Results/AnalysisAlert";
import ShareCountdown from "../Results/ShareCountdown";
import PrivacyModal from "../Results/PrivacyModal/PrivacyModal";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface PredictionResultProps {
  prediction: {
    prediction: string;
    survival_probability: number;
    survival_percentage: string;
  } | null;
}

const PredictionResult = ({ prediction }: PredictionResultProps) => {
  const [countdownSeconds, setCountdownSeconds] = useState(5);
  const [showCountdown, setShowCountdown] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const { language } = useLanguageStore();
  const predictText = languageTexts[language]?.predict;

  useEffect(() => {
    if (prediction) {
      setCountdownSeconds(5);
      setShowCountdown(true);
      
      const timer = setInterval(() => {
        setCountdownSeconds(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setShowModal(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    } else {
      setShowCountdown(false);
    }
  }, [prediction]);
  
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      <Card className="bg-slate-800/30 backdrop-blur-sm border-slate-700 h-fit">
        <CardHeader>
          <CardTitle className="text-2xl text-white flex items-center space-x-2">
            <Heart className="w-6 h-6" />
            <span>{predictText?.predictionResult?.title || "예측 결과"}</span>
          </CardTitle>
          <CardDescription className="text-slate-400">
            {predictText?.predictionResult?.description || "AI 모델이 분석한 승객의 생존 확률입니다"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {prediction && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <MainResultDisplay
                prediction={prediction.prediction}
                survivalProbability={prediction.survival_probability}
                survivalPercentage={prediction.survival_percentage}
              />

              <SurvivalAnalysisChart
                survivalProbability={prediction.survival_probability}
              />

              <AnalysisAlert
                survivalProbability={prediction.survival_probability}
              />
            </motion.div>
          )}

          {showCountdown && prediction && (
            <ShareCountdown countdownSeconds={countdownSeconds} />
          )}

          <PrivacyModal
            isOpen={showModal}
            onClose={() => setShowModal(false)}
            onAgree={() => {
              console.log("개인정보 수집 동의됨");
              setShowModal(false);
            }}
            onDisagree={() => {
              console.log("개인정보 수집 거부됨");
              setShowModal(false);
            }}
          />
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default PredictionResult;
