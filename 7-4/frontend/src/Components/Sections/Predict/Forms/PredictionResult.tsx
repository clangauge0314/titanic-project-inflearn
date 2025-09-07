"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/Components/ui/card";
import { Heart } from "lucide-react";

const PredictionResult = () => {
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
            <span>예측 결과</span>
          </CardTitle>
          <CardDescription className="text-slate-400">
            AI 모델이 분석한 승객의 생존 확률입니다
          </CardDescription>
        </CardHeader>
        <CardContent>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default PredictionResult;
