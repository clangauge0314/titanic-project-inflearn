"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Heart, Skull, Calendar } from "lucide-react";
import { PredictionData } from "@/Types/Community";
import {
  getClassIcon,
  formatDate,
  getSurvivalColor,
  getSurvivalBadgeColor,
} from "@/Utils/communityUtils";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface PredictionCardProps {
  prediction: PredictionData;
  index: number;
}

const PredictionCard = ({ prediction, index }: PredictionCardProps) => {
  const { language } = useLanguageStore();
  const communityText = languageTexts[language]?.community;

  const getEmbarkedPortName = (port: string) => {
    switch (port) {
      case "C":
        return communityText?.predictionCard?.cherbourg || "셰르부르";
      case "Q":
        return communityText?.predictionCard?.queenstown || "퀸스타운";
      default:
        return communityText?.predictionCard?.southampton || "사우샘프턴";
    }
  };

  return (
    <motion.div
      key={prediction._id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link href={`/community/${prediction._id}`}>
        <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/80 transition-all duration-300 hover:scale-105 cursor-pointer group">
          <CardHeader className="pb-3">
            <div className="flex justify-between items-start">
              <div className="flex items-center space-x-2">
                {getClassIcon(prediction.input_data.passenger_class)}
                <span className="text-slate-300 text-sm">
                  {prediction.input_data.passenger_class}{communityText?.predictionCard?.class || "등석"}
                </span>
              </div>
              <Badge
                className={`${getSurvivalBadgeColor(
                  prediction.output_data.prediction
                )} border`}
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
            <CardTitle className="text-lg text-white group-hover:text-blue-400 transition-colors">
              {prediction.input_data.sex === "male" ? communityText?.predictionCard?.male || "남성" : communityText?.predictionCard?.female || "여성"},{" "}
              {prediction.input_data.age}{communityText?.predictionCard?.age || "세"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-sm">
                  {communityText?.predictionCard?.survivalProbability || "생존 확률"}
                </span>
                <span
                  className={`font-bold ${getSurvivalColor(
                    prediction.output_data.prediction
                  )}`}
                >
                  {prediction.output_data.survival_percentage}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
                <div>
                  <span className="block">{communityText?.predictionCard?.familyCount || "가족 수"}</span>
                  <span className="text-white">
                    {prediction.input_data.siblings_spouses +
                      prediction.input_data.parents_children}
                    {communityText?.predictionCard?.people || "명"}
                  </span>
                </div>
                <div>
                  <span className="block">{communityText?.predictionCard?.embarkedPort || "승선 항구"}</span>
                  <span className="text-white">
                    {getEmbarkedPortName(prediction.input_data.embarked_port)}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-1 text-xs text-slate-500 pt-2 border-t border-slate-700">
                <Calendar className="w-3 h-3" />
                <span>{formatDate(prediction.created_at)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
};

export default PredictionCard;
