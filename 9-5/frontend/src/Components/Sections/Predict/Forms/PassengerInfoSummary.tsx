"use client";

import React from "react";
import { motion } from "framer-motion";
import { User, Ship, Users } from "lucide-react";
import { PassengerData } from "@/Types/predict";
import { getClassIcon, getEmbarkedName } from "@/Utils/predictUtils";

interface PassengerInfoSummaryProps {
  formData: PassengerData;
}

const PassengerInfoSummary = ({ formData }: PassengerInfoSummaryProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-slate-700/20 rounded-2xl p-4 border border-slate-600"
    >
      <h4 className="text-white font-semibold mb-3 flex items-center space-x-2">
        <User className="w-4 h-4" />
        <span>탑승 정보 확인</span>
      </h4>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="flex items-center space-x-2">
          {getClassIcon(formData.pclass)}
          <span className="text-white">{formData.pclass}등석</span>
        </div>
        <div className="flex items-center space-x-2">
          <div
            className={`w-3 h-3 rounded-full ${
              formData.sex === "male" ? "bg-blue-400" : "bg-pink-400"
            }`}
          />
          <span className="text-white">
            {formData.sex === "male"
              ? "남성"
              : "여성"}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-orange-400 rounded-full" />
          <span className="text-white">
            {formData.age}세
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Ship className="w-3 h-3 text-sky-400" />
          <span className="text-white">
            {getEmbarkedName(formData.embarked)}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Users className="w-3 h-3 text-purple-400" />
          <span className="text-white">
            가족 {formData.sibsp + formData.parch}명
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default PassengerInfoSummary;
