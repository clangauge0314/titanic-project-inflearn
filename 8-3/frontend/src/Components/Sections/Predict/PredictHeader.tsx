"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const PredictHeader = () => {
  return (
    <div className="text-center mb-12">
      <Link
        href="/"
        className="inline-flex items-center space-x-2 text-slate-400 hover:text-white transition-colors mb-6 group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span>홈으로 돌아가기</span>
      </Link>

      <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
        타이타닉 생존 확률 예측
      </h1>
      <p className="text-xl text-slate-400 max-w-3xl mx-auto">
        승객 정보를 입력하여 AI가 예측한 생존 확률을 확인해보세요
      </p>
    </div>
  );
};

export default PredictHeader;
