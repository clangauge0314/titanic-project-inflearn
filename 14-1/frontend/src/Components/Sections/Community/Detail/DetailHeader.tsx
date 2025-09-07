"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Heart, Skull } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/Components/ui/badge";
import { PredictionData } from "@/Types/Community";
import { getClassIcon, getClassName } from "@/Utils/communityDetailUtils";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface DetailHeaderProps {
  prediction: PredictionData | null;
}

export default function DetailHeader({ prediction }: DetailHeaderProps) {
  if (!prediction) {
    return null;
  }

  const { language } = useLanguageStore();
  const communityText = languageTexts[language]?.community;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-8"
    >
      <Link
        href="/community"
        className="inline-flex items-center space-x-2 text-slate-400 hover:text-white transition-colors mb-6 group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span>{communityText?.detail?.backToCommunity || "커뮤니티로 돌아가기"}</span>
      </Link>

      <div className="flex items-center space-x-4 mb-4">
        {getClassIcon(prediction.input_data.passenger_class)}
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          {prediction.input_data.sex === "male" ? communityText?.predictionCard?.male || "남성" : communityText?.predictionCard?.female || "여성"},{" "}
          {prediction.input_data.age}{communityText?.predictionCard?.age || "세"} {communityText?.detail?.passenger || "승객"}
        </h1>
        <Badge
          className={
            prediction.output_data.prediction === "Survived"
              ? "bg-green-500/20 text-green-400 border-green-500/30"
              : "bg-red-500/20 text-red-400 border-red-500/30"
          }
        >
          {prediction.output_data.prediction === "Survived" ? (
            <>
              <Heart className="w-3 h-3 mr-1" />
              {communityText?.filter?.survived || "생존"}
            </>
          ) : (
            <>
              <Skull className="w-3 h-3 mr-1" />
              {communityText?.filter?.perished || "사망"}
            </>
          )}
        </Badge>
      </div>

      <p className="text-slate-400">
        {getClassName(prediction.input_data.passenger_class)} {communityText?.detail?.survivalPrediction || "탑승객의 생존 예측 결과"}
      </p>
    </motion.div>
  );
}
