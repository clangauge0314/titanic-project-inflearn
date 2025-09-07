"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Ship, Github, Mail } from "lucide-react";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

const FooterIntro = () => {
  const { language } = useLanguageStore();
  const footerText = languageTexts[language]?.footer;

  return (
    <div className="md:col-span-2">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="flex items-center space-x-3 mb-4"
      >
        <div className="p-2 bg-slate-800 rounded-lg">
          <Ship className="w-6 h-6 text-slate-400" />
        </div>
        <span className="text-xl font-bold text-white">
          Survive The Titanic
        </span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true }}
        className="text-slate-400 leading-relaxed mb-6 max-w-md"
      >
        {footerText?.intro || "PyTorch와 React를 활용하여 만든 타이타닉 생존 확률 예측 AI 서비스입니다. 실제 역사적 데이터를 통해 머신러닝의 힘을 체험해보세요."}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="flex space-x-4"
      >
        <Link
          href="https://github.com/clangauge0314"
          className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
          target="_blank"
        >
          <Github className="w-5 h-5 text-slate-400 hover:text-white transition-colors" />
        </Link>
        <Link
          href={"mailto:dakgangjung122@gmail.com"}
          className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
        >
          <Mail className="w-5 h-5 text-slate-400 hover:text-white transition-colors" />
        </Link>
      </motion.div>
    </div>
  );
};

export default FooterIntro;
