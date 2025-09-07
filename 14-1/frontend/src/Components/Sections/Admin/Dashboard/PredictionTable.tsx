import { Loader2, Trash2 } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { TableCell, TableRow } from "@/Components/ui/table";
import { PredictionRecord } from "@/Types/Admin";
import { BADGE_VARIANTS } from "@/Constants/adminDashboardData";
import { formatDate, getGenderDisplay, formatSurvivalProbability, safeGet } from "@/Utils/adminDashboardUtils";

interface PredictionTableProps {
  predictions: PredictionRecord[];
  loading: boolean;
  onDelete: (predictionId: string) => void;
}

export default function PredictionTable({
  predictions,
  loading,
  onDelete,
}: PredictionTableProps) {
  if (loading) {
    return (
      <TableRow>
        <TableCell colSpan={6} className="text-center py-8">
          <Loader2 className="w-6 h-6 mx-auto text-blue-500 animate-spin" />
        </TableCell>
      </TableRow>
    );
  }

  if (predictions.length === 0) {
    return (
      <TableRow>
        <TableCell colSpan={6} className="text-center py-8 text-slate-400">
          데이터가 없습니다
        </TableCell>
      </TableRow>
    );
  }

  return (
    <>
      {predictions.map((prediction) => {
        if (!prediction?.passenger_info || !prediction?.prediction) {
          return null;
        }

        const passengerInfo = prediction.passenger_info;
        const predictionData = prediction.prediction;

        return (
          <TableRow key={prediction._id} className="border-slate-700 hover:bg-slate-700/30 transition-colors duration-200">
            <TableCell className="text-white px-6 py-4">
              <div>
                <div className="font-medium text-white">
                  {safeGet(passengerInfo, "name", "이름 없음")}
                </div>
                <div className="text-sm text-slate-400 mt-1">
                  {safeGet(passengerInfo, "age", 0)}세,{" "}
                  {getGenderDisplay(safeGet(passengerInfo, "sex", ""))}
                </div>
              </div>
            </TableCell>
            <TableCell className="text-slate-300 px-6 py-4 text-center">
              <span className="inline-flex items-center justify-center w-16 h-8 bg-slate-700 rounded-full text-sm font-medium">
                {safeGet(passengerInfo, "pclass", 0)}등석
              </span>
            </TableCell>
            <TableCell className="px-6 py-4 text-center">
              <Badge
                variant={predictionData.survived ? "default" : "destructive"}
                className={
                  predictionData.survived
                    ? BADGE_VARIANTS.survived
                    : BADGE_VARIANTS.died
                }
              >
                {predictionData.survived ? "생존" : "사망"}
              </Badge>
            </TableCell>
            <TableCell className="text-slate-300 px-6 py-4 text-center">
              <span className="font-mono text-lg font-semibold">
                {formatSurvivalProbability(
                  safeGet(predictionData, "survival_probability", 0)
                )}
              </span>
            </TableCell>
            <TableCell className="text-slate-300 px-6 py-4 text-center">
              <div className="text-sm">
                {formatDate(prediction.created_at)}
              </div>
            </TableCell>
            <TableCell className="px-6 py-4 text-center">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDelete(prediction._id)}
                className="border-red-500/60 bg-red-600 text-white hover:bg-red-700 hover:border-red-400 shadow-lg hover:shadow-red-500/25 transition-all duration-200"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </TableCell>
          </TableRow>
        );
      })}
    </>
  );
}
