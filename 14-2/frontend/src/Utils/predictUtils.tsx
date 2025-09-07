import React from "react";
import { PassengerData } from "@/Types/Predict";
import { embarkedOptions } from "@/Constants/predictData";
import {
  Crown,
  Users,
  Anchor,
  TrendingUp,
  BarChart3,
  AlertTriangle,
} from "lucide-react";

export const handleSubmit = async (
  e: React.FormEvent,
  formData: PassengerData,
  setPrediction: React.Dispatch<
    React.SetStateAction<{
      prediction: string;
      survival_probability: number;
      survival_percentage: string;
    } | null>
  >,
  predictSurvival: (passengerData: PassengerData) => Promise<any>
) => {
  e.preventDefault();

  try {
    const result = await predictSurvival(formData);
    setPrediction(result);
    console.log("API 예측 결과:", result);
  } catch (error) {
    console.error("예측 요청 에러:", error);
  }
};

export const getClassIcon = (pclass: number) => {
  switch (pclass) {
    case 1:
      return <Crown className="w-5 h-5 text-yellow-400" />;
    case 2:
      return <Users className="w-5 h-5 text-slate-400" />;
    case 3:
      return <Anchor className="w-5 h-5 text-orange-400" />;
    default:
      return null;
  }
};

export const getEmbarkedName = (embarked: string) => {
  const option = embarkedOptions.find(
    (o: { value: string }) => o.value === embarked
  );
  return option ? option.label.split(" - ")[1].replace(/[()]/g, "") : embarked;
};

export const getSurvivalColor = (probability: number) => {
  if (probability >= 0.7) return "text-green-400";
  if (probability >= 0.5) return "text-yellow-400";
  if (probability >= 0.3) return "text-orange-400";
  return "text-red-400";
};

export const getSurvivalBgColor = (probability: number) => {
  if (probability >= 0.7) return "bg-green-500/20 border-green-500/30";
  if (probability >= 0.5) return "bg-yellow-500/20 border-yellow-500/30";
  if (probability >= 0.3) return "bg-orange-500/20 border-orange-500/30";
  return "bg-red-500/20 border-red-500/30";
};

export const getSurvivalIcon = (probability: number) => {
  if (probability >= 0.7)
    return <TrendingUp className="w-12 h-12 text-green-400" />;
  if (probability >= 0.5)
    return <BarChart3 className="w-12 h-12 text-yellow-400" />;
  if (probability >= 0.3)
    return <AlertTriangle className="w-12 h-12 text-orange-400" />;
  return <AlertTriangle className="w-12 h-12 text-red-400" />;
};

export const getProgressColor = (probability: number) => {
  if (probability >= 0.7) return "bg-green-400";
  if (probability >= 0.5) return "bg-yellow-400";
  if (probability >= 0.3) return "bg-orange-400";
  return "bg-red-400";
};

export const formatSurvivalAnalysis = (survivalProbability: number): string => {
  if (survivalProbability >= 0.7) {
    return "매우 높은 생존 가능성을 보여줍니다. 여성, 어린이, 상위 객실 등급이 생존에 유리했습니다.";
  } else if (survivalProbability >= 0.5) {
    return "보통 수준의 생존 가능성을 보여줍니다. 몇 가지 요인들이 복합적으로 작용했습니다.";
  } else if (survivalProbability >= 0.3) {
    return "상대적으로 낮은 생존 가능성을 보여줍니다. 성별, 나이, 객실 등급 등이 영향을 주었습니다.";
  } else {
    return "매우 낮은 생존 가능성을 보여줍니다. 당시 상황에서는 불리한 조건들이 많았습니다.";
  }
};

export const getFormattedSurvivalAnalysis = (survivalProbability: number, language: string): string => {
  const messages = {
    ko: {
      high: "매우 높은 생존 가능성을 보여줍니다. 여성, 어린이, 상위 객실 등급이 생존에 유리했습니다.",
      medium: "보통 수준의 생존 가능성을 보여줍니다. 몇 가지 요인들이 복합적으로 작용했습니다.",
      low: "상대적으로 낮은 생존 가능성을 보여줍니다. 성별, 나이, 객실 등급 등이 영향을 주었습니다.",
      veryLow: "매우 낮은 생존 가능성을 보여줍니다. 당시 상황에서는 불리한 조건들이 많았습니다.",
    },
    en: {
      high: "Shows very high survival probability. Being female, young, and in upper cabin class was advantageous for survival.",
      medium: "Shows moderate survival probability. Several factors worked together complexly.",
      low: "Shows relatively low survival probability. Gender, age, cabin class, etc. had an impact.",
      veryLow: "Shows very low survival probability. There were many unfavorable conditions at the time.",
    },
    ja: {
      high: "非常に高い生存確率を示しています。女性、子供、上級客室等級が生存に有利でした。",
      medium: "普通レベルの生存確率を示しています。いくつかの要因が複合的に作用しました。",
      low: "比較的低い生存確率を示しています。性別、年齢、客室等級などが影響を与えました。",
      veryLow: "非常に低い生存確率を示しています。当時の状況では不利な条件が多くありました。",
    },
  };

  const langMessages = messages[language as keyof typeof messages] || messages.ko;

  if (survivalProbability >= 0.7) {
    return langMessages.high;
  } else if (survivalProbability >= 0.5) {
    return langMessages.medium;
  } else if (survivalProbability >= 0.3) {
    return langMessages.low;
  } else {
    return langMessages.veryLow;
  }
};
