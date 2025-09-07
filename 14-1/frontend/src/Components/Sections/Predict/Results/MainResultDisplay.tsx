"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  getSurvivalColor, 
  getSurvivalBgColor, 
  getSurvivalIcon, 
  getProgressColor 
} from "@/Utils/predictUtils";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface MainResultDisplayProps {
  prediction: string;
  survivalProbability: number;
  survivalPercentage: string;
}

const MainResultDisplay = ({
  prediction,
  survivalProbability,
  survivalPercentage,
}: MainResultDisplayProps) => {
  const { language } = useLanguageStore();
  const predictText = languageTexts[language]?.predict;

  return (
    <div
      className={`text-center p-6 rounded-2xl border ${getSurvivalBgColor(
        survivalProbability
      )}`}
    >
      <div className="flex items-center justify-center space-x-3 mb-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            delay: 0.2,
            type: "spring",
            stiffness: 200,
          }}
        >
          {getSurvivalIcon(survivalProbability)}
        </motion.div>

        <div
          className={`px-6 py-3 rounded-full font-bold text-2xl ${
            prediction === "Survived"
              ? "bg-green-500 text-white"
              : "bg-red-500 text-white"
          }`}
        >
          {prediction === "Survived"
            ? predictText?.results?.survived || "생존"
            : predictText?.results?.died || "사망"}
        </div>
      </div>

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mb-6"
      >
        <div
          className={`text-7xl font-bold mb-2 ${getSurvivalColor(
            survivalProbability
          )}`}
        >
          {survivalPercentage}
        </div>
        <p className="text-white text-xl font-medium">
          {predictText?.results?.survivalProbability || "생존 확률"}
        </p>
      </motion.div>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ delay: 0.6, duration: 1 }}
        className="w-full bg-slate-700 rounded-full h-4 mb-4 overflow-hidden"
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{
            width: `${survivalProbability * 100}%`,
          }}
          transition={{
            delay: 0.8,
            duration: 1.2,
            ease: "easeOut",
          }}
          className={`h-full rounded-full ${getProgressColor(
            survivalProbability
          )}`}
        />
      </motion.div>
    </div>
  );
};

export default MainResultDisplay;
