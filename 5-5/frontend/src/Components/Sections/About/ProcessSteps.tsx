"use client";

import React from "react";
import { motion } from "framer-motion";

const ProcessSteps = () => {
  const processSteps = [
    {
      step: "1",
      color: "blue",
      title: "데이터 분석",
      description: "타이타닉 데이터셋 분석·전처리",
    },
    {
      step: "2",
      color: "green",
      title: "모델 개발",
      description: "PyTorch를 활용한 딥러닝 모델 구축",
    },
    {
      step: "3",
      color: "purple",
      title: "웹 서비스",
      description: "Next.js와 FastAPI로 웹 서비스 구현",
    },
  ];

  // 색상 매핑 객체
  const colorClasses = {
    blue: {
      bg: "bg-blue-500/20",
      text: "text-blue-400"
    },
    green: {
      bg: "bg-green-500/20",
      text: "text-green-400"
    },
    purple: {
      bg: "bg-purple-500/20",
      text: "text-purple-400"
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      viewport={{ once: true }}
      className="bg-slate-800/30 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-slate-700"
    >
      <h3 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
        개발 단계별 프로세스
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {processSteps.map((step, index) => (
          <motion.div
            key={step.step}
            whileHover={{ scale: 1.05 }}
            className="text-center"
          >
            <div
              className={`${colorClasses[step.color as keyof typeof colorClasses].bg} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}
            >
              <span className={`text-2xl font-bold ${colorClasses[step.color as keyof typeof colorClasses].text}`}>
                {step.step}
              </span>
            </div>
            <h4 className="text-xl font-semibold text-white mb-3">
              {step.title}
            </h4>
            <p className="text-slate-400 text-sm">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ProcessSteps;
