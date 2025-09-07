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

interface PredictionCardProps {
  prediction: PredictionData;
  index: number;
}

const PredictionCard = ({ prediction, index }: PredictionCardProps) => {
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
                  {prediction.input_data.passenger_class}등석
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
                    생존
                  </>
                ) : (
                  <>
                    <Skull className="w-3 h-3 mr-1" />
                    사망
                  </>
                )}
              </Badge>
            </div>
            <CardTitle className="text-lg text-white group-hover:text-blue-400 transition-colors">
              {prediction.input_data.sex === "male" ? "남성" : "여성"},{" "}
              {prediction.input_data.age}세
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-sm">
                  생존 확률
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
                  <span className="block">가족 수</span>
                  <span className="text-white">
                    {prediction.input_data.siblings_spouses +
                      prediction.input_data.parents_children}
                    명
                  </span>
                </div>
                <div>
                  <span className="block">승선 항구</span>
                  <span className="text-white">
                    {prediction.input_data.embarked_port === "C"
                      ? "셰르부르"
                      : prediction.input_data.embarked_port === "Q"
                      ? "퀸스타운"
                      : "사우샘프턴"}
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
