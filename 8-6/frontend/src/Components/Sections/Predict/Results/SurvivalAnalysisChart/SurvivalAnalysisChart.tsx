"use client";

import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";
import { AVERAGE_SURVIVAL_RATE, GENDER_SURVIVAL_RATES, CHART_ANIMATION_DELAYS, CHART_ANIMATION_DURATIONS } from "@/Constants/predictData";
import { getSurvivalColor, getProgressColor } from "@/Utils/predictUtils";
import { ProgressBar, GenderComparisonChart, ComparisonSummary } from "./index";

interface SurvivalAnalysisChartProps {
  survivalProbability: number;
}

const SurvivalAnalysisChart = ({
  survivalProbability,
}: SurvivalAnalysisChartProps) => {

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
      className="bg-slate-700/20 rounded-2xl p-6"
    >
      <h4 className="text-white font-semibold text-lg mb-6 flex items-center space-x-2">
        <BarChart3 className="w-5 h-5" />
        <span>생존률 비교 분석</span>
      </h4>

      <div className="space-y-6">
        <ProgressBar
          value={survivalProbability}
          color={getProgressColor(survivalProbability)}
          label="당신의 예측결과"
          delay={CHART_ANIMATION_DELAYS.YOUR_RESULT}
          duration={CHART_ANIMATION_DURATIONS.PROGRESS_BAR}
          valueColor={getSurvivalColor(survivalProbability)}
        />

        <ProgressBar
          value={AVERAGE_SURVIVAL_RATE}
          color="bg-slate-400"
          label="타이타닉 전체 평균"
          delay={CHART_ANIMATION_DELAYS.TITANIC_AVERAGE}
          duration={CHART_ANIMATION_DURATIONS.TITANIC_AVERAGE}
          valueColor="text-slate-300"
        />

        <GenderComparisonChart
          femaleAverage={GENDER_SURVIVAL_RATES.FEMALE * 100}
          maleAverage={GENDER_SURVIVAL_RATES.MALE * 100}
          femaleLabel="여성 평균"
          maleLabel="남성 평균"
        />

        <ComparisonSummary
          survivalProbability={survivalProbability}
          averageSurvivalRate={AVERAGE_SURVIVAL_RATE}
          higherProbabilityText="평균보다"
          lowerProbabilityText="평균보다"
          percentagePointsText="%p"
          higherSurvivalText="높은 생존 확률"
          lowerSurvivalText="낮은 생존 확률"
          favorableConditionsText="당신의 조건들이 생존에 유리하게 작용했습니다."
          difficultConditionsText="당시 상황에서는 어려운 조건들이 있었습니다."
        />
      </div>
    </motion.div>
  );
};

export default SurvivalAnalysisChart; 