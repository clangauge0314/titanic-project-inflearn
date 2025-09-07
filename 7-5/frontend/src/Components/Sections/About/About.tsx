"use client";

import React from "react";
import { motion } from "framer-motion";
import TechStack from "./TechStack";
import ProcessSteps from "./ProcessSteps";

const About = () => {
  return (
    <section id="about" className="min-h-screen bg-slate-900 py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            웹사이트 제작 과정
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            실제 타이타닉 데이터를 활용하여 AI 모델을 학습시키고, 모던 웹 기술로
            사용자 친화적인 예측 서비스를 구축했습니다.
          </p>
        </motion.div>

        <TechStack />
        <ProcessSteps />
      </div>
    </section>
  );
};

export default About;
