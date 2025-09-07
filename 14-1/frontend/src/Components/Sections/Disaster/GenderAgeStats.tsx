"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

const GenderAgeStats = () => {
  const { language } = useLanguageStore();
  const disasterText = languageTexts[language]?.disaster;

  const genderAgeStats = [
    {
      category: disasterText?.genderAgeStats?.categories?.female?.name || "여성",
      rate: "74",
      color: "red",
      description: disasterText?.genderAgeStats?.categories?.female?.description || "여성 승객의 생존률",
    },
    {
      category: disasterText?.genderAgeStats?.categories?.male?.name || "남성",
      rate: "20",
      color: "blue",
      description: disasterText?.genderAgeStats?.categories?.male?.description || "남성 승객의 생존률",
    },
    {
      category: disasterText?.genderAgeStats?.categories?.children?.name || "아동",
      rate: "52",
      color: "green",
      description: disasterText?.genderAgeStats?.categories?.children?.description || "아동 승객의 생존률",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      viewport={{ once: true }}
      className="text-center bg-slate-800/20 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-slate-700"
    >
      <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
        {disasterText?.genderAgeStats?.title || "데이터가 말하는 불평등"}
      </h3>
      <p className="text-lg text-slate-400 max-w-4xl mx-auto leading-relaxed mb-8">
        {disasterText?.genderAgeStats?.subtitle || "타이타닉 재난은 단순한 사고가 아니었습니다. 사회적 계층, 성별, 나이에 따른 생존률의 극명한 차이는 당시 사회의 불평등을 그대로 보여줍니다."}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        {genderAgeStats.map((stat, index) => (
          <motion.div
            key={stat.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="p-4 bg-slate-700/20 rounded-xl"
          >
            <div className={`text-2xl font-bold text-${stat.color}-400 mb-2`}>
              {stat.category} {stat.rate}%
            </div>
            <p className="text-slate-400 text-sm">{stat.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        viewport={{ once: true }}
        className="mt-8 p-4 bg-slate-700/20 rounded-lg border border-slate-600"
      >
        <p className="text-slate-500 text-sm">
          {disasterText?.genderAgeStats?.disclaimer || "※ 위 수치는 여러 역사적 자료를 바탕으로 한 대략적인 값이며, 연구자에 따라 약간 다른 수치를 제시하는 경우가 있습니다."}
        </p>
      </motion.div>
    </motion.div>
  );
};

export default GenderAgeStats;
