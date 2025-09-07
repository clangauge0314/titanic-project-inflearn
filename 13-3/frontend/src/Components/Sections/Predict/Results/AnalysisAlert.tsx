"use client";

import { Alert, AlertDescription, AlertTitle } from "@/Components/ui/alert";
import { TrendingUp } from "lucide-react";
import { getFormattedSurvivalAnalysis } from "@/Utils/predictUtils";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface AnalysisAlertProps {
  survivalProbability: number;
}

const AnalysisAlert = ({ survivalProbability }: AnalysisAlertProps) => {
  const { language } = useLanguageStore();
  const predictText = languageTexts[language]?.predict;

  const variant = survivalProbability > 0.5 ? "default" : "destructive";
  const colorClass =
    survivalProbability > 0.5
      ? "bg-blue-500/10 border-blue-500/30 text-blue-100"
      : "bg-red-500/10 border-red-500/30 text-red-100";
  const iconColorClass =
    survivalProbability > 0.5 ? "text-blue-400" : "text-red-400";
  const titleColorClass =
    survivalProbability > 0.5 ? "text-blue-100" : "text-red-100";
  const descriptionColorClass =
    survivalProbability > 0.5 ? "text-blue-200" : "text-red-200";

  return (
    <Alert variant={variant} className={colorClass}>
      <TrendingUp className={`h-4 w-4 ${iconColorClass}`} />
      <AlertTitle className={`text-lg font-semibold ${titleColorClass}`}>
        {predictText?.analysisAlert?.title || "분석"}
      </AlertTitle>
      <AlertDescription className={`text-sm ${descriptionColorClass}`}>
        {getFormattedSurvivalAnalysis(survivalProbability, language)}
      </AlertDescription>
    </Alert>
  );
};

export default AnalysisAlert;
