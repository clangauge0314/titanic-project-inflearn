"use client";

import React from "react";
import { motion } from "framer-motion";
import DisasterStats from "./DisasterStats";
import SurvivalRates from "./SurvivalRates";
import GenderAgeStats from "./GenderAgeStats";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

const Disaster = () => {
  const { language } = useLanguageStore();
  const disasterText = languageTexts[language]?.disaster;

  return (
    <section id="disaster" className="min-h-screen bg-slate-950 py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            {disasterText?.title || "타이타닉 재난의 실태"}
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            {disasterText?.subtitle || "1912년 4월 15일, 인류사상 가장 비극적인 해난 사고 중 하나가 발생했습니다. 이 데이터는 우리에게 무엇을 말하고 있을까요?"}
          </p>
        </motion.div>

        <DisasterStats />
        <SurvivalRates />
        <GenderAgeStats />
      </div>
    </section>
  );
};

export default Disaster;
