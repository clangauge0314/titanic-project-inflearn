"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  value: number;
  maxValue?: number;
  color: string;
  label: string;
  showPercentage?: boolean;
  delay?: number;
  duration?: number;
  height?: string;
  showValue?: boolean;
  valueColor?: string;
}

const ProgressBar = ({
  value,
  maxValue = 1,
  color,
  label,
  showPercentage = true,
  delay = 0,
  duration = 1.2,
  height = "h-8",
  showValue = true,
  valueColor = "text-white"
}: ProgressBarProps) => {
  const percentage = (value / maxValue) * 100;

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className={`w-4 h-4 rounded-full ${color}`} />
          <span className="text-white font-medium">{label}</span>
        </div>
        {showValue && (
          <span className={`font-bold text-lg ${valueColor}`}>
            {showPercentage ? `${percentage.toFixed(1)}%` : value}
          </span>
        )}
      </div>
      <div className={`relative ${height} bg-slate-800 rounded-lg overflow-hidden`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{
            delay,
            duration,
            ease: "easeOut",
          }}
          className={`h-full rounded-lg ${color} opacity-80`}
        />
        <div className="absolute inset-0 flex items-center px-3">
          <span className="text-white text-sm font-medium">
            {percentage > 15 ? `${percentage.toFixed(1)}%` : ""}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar; 