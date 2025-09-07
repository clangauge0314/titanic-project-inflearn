"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  progress: number;
  width?: string;
  showPercentage?: boolean;
  className?: string;
}

const ProgressBar = ({
  progress,
  width = "w-64",
  showPercentage = true,
  className = "",
}: ProgressBarProps) => {
  return (
    <div className={`mx-auto mb-4 ${width} ${className}`}>
      <div className="bg-slate-800 rounded-full h-2 overflow-hidden">
        <motion.div
          className="h-full bg-slate-600 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>
      {showPercentage && (
        <div className="text-right text-slate-400 text-sm mt-2">
          {progress}%
        </div>
      )}
    </div>
  );
};

export default ProgressBar;
