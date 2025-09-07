import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/Components/ui/card';
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/Components/ui/table';
import { PredictionRecord, FilterState } from '@/Types/Admin';
import { DASHBOARD_CONFIG, ANIMATION_CONFIG } from '@/Constants/adminDashboardData';
import FilterControls from './FilterControls';
import PredictionTable from './PredictionTable';
import PredictionCard from './PredictionCard';

interface PredictionsSectionProps {
  predictions: PredictionRecord[];
  loading: boolean;
  filterState: FilterState;
  onFilterChange: (newFilter: Partial<FilterState>) => void;
  onSortOrderToggle: () => void;
  onDelete: (predictionId: string) => void;
}

export default function PredictionsSection({
  predictions,
  loading,
  filterState,
  onFilterChange,
  onSortOrderToggle,
  onDelete
}: PredictionsSectionProps) {
  return (
    <motion.div
      initial={ANIMATION_CONFIG.predictions.initial}
      animate={ANIMATION_CONFIG.predictions.animate}
      transition={ANIMATION_CONFIG.predictions.transition}
      className="mb-8"
    >
      <h2 className="text-2xl font-bold text-white mb-6">
        {DASHBOARD_CONFIG.sections.predictions}
      </h2>

      <div className="mb-6">
        <FilterControls
          filterState={filterState}
          onFilterChange={onFilterChange}
          onSortOrderToggle={onSortOrderToggle}
        />
      </div>

      <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700 hidden lg:block overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-700 bg-slate-800/80">
                  <TableHead className="text-slate-200 font-semibold px-6 py-4 text-left">승객 정보</TableHead>
                  <TableHead className="text-slate-200 font-semibold px-6 py-4 text-center">클래스</TableHead>
                  <TableHead className="text-slate-200 font-semibold px-6 py-4 text-center">예측 결과</TableHead>
                  <TableHead className="text-slate-200 font-semibold px-6 py-4 text-center">생존 확률</TableHead>
                  <TableHead className="text-slate-200 font-semibold px-6 py-4 text-center">생성 시간</TableHead>
                  <TableHead className="text-slate-200 font-semibold px-6 py-4 text-center">작업</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <PredictionTable
                  predictions={predictions}
                  loading={loading}
                  onDelete={onDelete}
                />
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="lg:hidden space-y-4">
        {loading ? (
          <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
            <CardContent className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 text-blue-500 animate-spin" />
            </CardContent>
          </Card>
        ) : predictions.length === 0 ? (
          <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
            <CardContent className="text-center py-8 text-slate-400">
              데이터가 없습니다
            </CardContent>
          </Card>
        ) : (
          predictions.map((prediction) => (
            <PredictionCard
              key={prediction._id}
              prediction={prediction}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </motion.div>
  );
} 