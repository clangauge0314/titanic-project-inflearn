import React from "react";
import { PassengerData } from "@/Types/predict";
import { embarkedOptions } from "@/Constants/predictData";
import {
  Crown,
  Users,
  Anchor,
  TrendingUp,
  BarChart3,
  AlertTriangle,
} from "lucide-react";

export const handleSubmit = (
  e: React.FormEvent,
  formData: PassengerData,
  setPrediction: React.Dispatch<
    React.SetStateAction<{
      prediction: string;
      survival_probability: number;
      survival_percentage: string;
    } | null>
  >
) => {
  e.preventDefault();

  const prob = Math.random();
  setPrediction({
    prediction: prob > 0.5 ? "생존" : "사망",
    survival_probability: prob,
    survival_percentage: `${(prob * 100).toFixed(1)}%`,
  });

  console.log(formData);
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
