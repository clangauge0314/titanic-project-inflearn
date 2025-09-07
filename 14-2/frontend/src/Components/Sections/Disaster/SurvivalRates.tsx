"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

const SurvivalRates = () => {
  const { language } = useLanguageStore();
  const disasterText = languageTexts[language]?.disaster;

  const survivorsByClass = [
    {
      class: disasterText?.survivalRates?.classes?.first || "1등석",
      rate: 62,
      survived: 200,
      total: 325,
    },
    {
      class: disasterText?.survivalRates?.classes?.second || "2등석",
      rate: 41,
      survived: 119,
      total: 285,
    },
    {
      class: disasterText?.survivalRates?.classes?.third || "3등석",
      rate: 25,
      survived: 181,
      total: 706,
    },
    {
      class: disasterText?.survivalRates?.classes?.crew || "승무원",
      rate: 24,
      survived: 210,
      total: 885,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      viewport={{ once: true }}
      className="bg-slate-800/20 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-slate-700 mb-16"
    >
      <h3 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
        {disasterText?.survivalRates?.title || "등급별 생존률의 잔인한 현실"}
      </h3>

      <div className="space-y-6">
        {survivorsByClass.map((item, index) => (
          <motion.div
            key={item.class}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-slate-700/30 p-6 rounded-xl"
          >
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-xl font-semibold text-white">{item.class}</h4>
              <span className="text-2xl font-bold text-slate-300">
                {item.rate}%
              </span>
            </div>

            <div className="w-full bg-slate-600 rounded-full h-3 mb-3">
              <motion.div
                className="h-3 rounded-full bg-gradient-to-r from-red-500 to-orange-400"
                initial={{ width: 0 }}
                whileInView={{ width: `${item.rate}%` }}
                transition={{ duration: 1, delay: index * 0.2 }}
                viewport={{ once: true }}
              />
            </div>

            <p className="text-slate-400 text-sm">
              {disasterText?.survivalRates?.description?.replace('{survived}', item.survived.toString()).replace('{total}', item.total.toString()) || `생존자 약 ${item.survived}명 / 총 ${item.total}명`}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default SurvivalRates;
