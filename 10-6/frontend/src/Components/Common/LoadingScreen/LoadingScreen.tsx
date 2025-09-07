"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import LoadingSpinner from "./LoadingSpinner";
import ProgressBar from "./ProgressBar";
import { useLoadingProgress } from "@/Hooks/useLoadingProgress";

interface LoadingScreenProps {
  isLoading: boolean;
  onLoadingComplete: () => void;
  title?: string;
  subtitle?: string;
}

const LoadingScreen = ({
  isLoading,
  onLoadingComplete,
  title,
  subtitle,
}: LoadingScreenProps) => {
  const { progress } = useLoadingProgress({
    isLoading,
    onComplete: onLoadingComplete,
  });

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-slate-900 flex items-center justify-center z-50"
        >
          <div className="relative z-10 text-center text-white">
            <LoadingSpinner size="lg" className="mx-auto mb-8" />

            <h1 className="text-3xl font-bold mb-6 text-slate-300">{title}</h1>

            <ProgressBar progress={progress} />

            <p className="text-slate-400">{subtitle}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
