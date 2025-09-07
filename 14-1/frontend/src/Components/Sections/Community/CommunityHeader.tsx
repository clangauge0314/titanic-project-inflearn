"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

const CommunityHeader = () => {
  const { language } = useLanguageStore();
  const communityText = languageTexts[language]?.community;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      <Link
        href="/"
        className="inline-flex items-center space-x-2 text-slate-400 hover:text-white transition-colors mb-6 group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span>{communityText?.header?.backToHome || "홈으로 돌아가기"}</span>
      </Link>

      <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
        {communityText?.header?.title || "커뮤니티 예측 결과"}
      </h1>
      <p className="text-xl text-slate-400 max-w-3xl mx-auto">
        {communityText?.header?.subtitle || "다른 사용자들의 타이타닉 생존 예측 결과를 확인해보세요."}
      </p>
    </motion.div>
  );
};

export default CommunityHeader;
