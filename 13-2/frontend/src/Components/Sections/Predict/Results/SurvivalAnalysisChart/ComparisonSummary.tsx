"use client";

interface ComparisonSummaryProps {
  survivalProbability: number;
  averageSurvivalRate: number;
  higherProbabilityText: string;
  lowerProbabilityText: string;
  percentagePointsText: string;
  higherSurvivalText: string;
  lowerSurvivalText: string;
  favorableConditionsText: string;
  difficultConditionsText: string;
}

const ComparisonSummary = ({
  survivalProbability,
  averageSurvivalRate,
  higherProbabilityText,
  lowerProbabilityText,
  percentagePointsText,
  higherSurvivalText,
  lowerSurvivalText,
  favorableConditionsText,
  difficultConditionsText,
}: ComparisonSummaryProps) => {
  const isHigher = survivalProbability > averageSurvivalRate;
  const difference = Math.abs(survivalProbability - averageSurvivalRate) * 100;

  return (
    <div className="mt-6 pt-6 border-t border-slate-600">
      <div className="text-center">
        {isHigher ? (
          <div className="space-y-2">
            <p className="text-green-400 font-medium">
              {higherProbabilityText}{" "}
              <span className="font-bold text-xl">
                +{difference.toFixed(1)}
                {percentagePointsText}
              </span>{" "}
              {higherSurvivalText}
            </p>
            <p className="text-slate-400 text-sm">{favorableConditionsText}</p>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-red-400 font-medium">
              {lowerProbabilityText}{" "}
              <span className="font-bold text-xl">
                {difference.toFixed(1)}
                {percentagePointsText}
              </span>{" "}
              {lowerSurvivalText}
            </p>
            <p className="text-slate-400 text-sm">{difficultConditionsText}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparisonSummary; 