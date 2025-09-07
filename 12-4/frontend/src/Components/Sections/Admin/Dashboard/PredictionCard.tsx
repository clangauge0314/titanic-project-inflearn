import { Trash2 } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { Card, CardContent } from "@/Components/ui/card";
import { PredictionRecord } from "@/Types/Admin";
import { formatDate, getGenderDisplay, formatSurvivalProbability, safeGet } from "@/Utils/adminDashboardUtils";

interface PredictionCardProps {
  prediction: PredictionRecord;
  onDelete: (predictionId: string) => void;
}

export default function PredictionCard({
  prediction,
  onDelete,
}: PredictionCardProps) {
  if (!prediction?.passenger_info || !prediction?.prediction) {
    return null;
  }

  const passengerInfo = prediction.passenger_info;
  const predictionData = prediction.prediction;

  return (
    <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700 hover:bg-slate-800/70 transition-all duration-200">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1">
            <h3 className="text-white font-semibold text-lg mb-2">
              {safeGet(passengerInfo, "name", "이름 없음")}
            </h3>
            <div className="flex items-center gap-3 text-slate-400 text-sm">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                {safeGet(passengerInfo, "age", 0)}세
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                {getGenderDisplay(safeGet(passengerInfo, "sex", ""))}
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                {safeGet(passengerInfo, "pclass", 0)}등석
              </span>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDelete(prediction._id)}
            className="border-red-500/60 bg-red-600 text-white hover:bg-red-700 hover:border-red-400 shadow-lg hover:shadow-red-500/25 transition-all duration-200 flex-shrink-0"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <Badge
              variant={predictionData.survived ? "default" : "destructive"}
              className="text-sm px-3 py-1"
            >
              {predictionData.survived ? "생존" : "사망"}
            </Badge>
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-200">
                {formatSurvivalProbability(
                  safeGet(predictionData, "survival_probability", 0)
                )}
              </div>
              <div className="text-xs text-slate-400">생존 확률</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-slate-400 text-xs mb-1">생성 시간</div>
            <div className="text-slate-300 text-sm">
              {formatDate(prediction.created_at, {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
