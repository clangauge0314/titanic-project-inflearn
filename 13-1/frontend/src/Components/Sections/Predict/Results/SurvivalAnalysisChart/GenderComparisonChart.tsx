"use client";

import { motion } from "framer-motion";

interface GenderComparisonChartProps {
  femaleAverage: number;
  maleAverage: number;
  femaleLabel: string;
  maleLabel: string;
}

const GenderComparisonChart = ({
  femaleAverage,
  maleAverage,
  femaleLabel,
  maleLabel,
}: GenderComparisonChartProps) => {
  return (
    <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-600">
      <div className="text-center">
        <div className="text-slate-400 text-sm mb-2">{femaleLabel}</div>
        <div className="relative h-6 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${femaleAverage}%` }}
            transition={{
              delay: 1.6,
              duration: 1,
              ease: "easeOut",
            }}
            className="h-full bg-pink-400 rounded-full opacity-70"
          />
        </div>
        <div className="text-pink-400 font-medium text-sm mt-1">
          {femaleAverage.toFixed(1)}%
        </div>
      </div>
      <div className="text-center">
        <div className="text-slate-400 text-sm mb-2">{maleLabel}</div>
        <div className="relative h-6 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${maleAverage}%` }}
            transition={{
              delay: 1.8,
              duration: 1,
              ease: "easeOut",
            }}
            className="h-full bg-blue-400 rounded-full opacity-70"
          />
        </div>
        <div className="text-blue-400 font-medium text-sm mt-1">
          {maleAverage.toFixed(1)}%
        </div>
      </div>
    </div>
  );
};

export default GenderComparisonChart; 