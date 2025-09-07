"use client";

import React from "react";
import { motion } from "framer-motion";
import { Share2 } from "lucide-react";

const ShareCountdown = ({ countdownSeconds }: { countdownSeconds: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6 text-center mt-10"
    >
      <div className="flex items-center justify-center space-x-3 mb-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Share2 className="w-8 h-8 text-blue-400" />
        </motion.div>
        <h3 className="text-xl font-bold text-white">공유하기</h3>
      </div>
      <div className="text-4xl font-bold text-blue-400 mb-4">
        {countdownSeconds}
      </div>
      <p className="text-slate-400 text-sm">
        초 후에 개인정보 수집 동의 창이 나타납니다.
      </p>
    </motion.div>
  );
};

export default ShareCountdown;
