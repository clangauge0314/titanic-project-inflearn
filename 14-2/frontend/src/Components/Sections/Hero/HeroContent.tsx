"use client";

import React from "react";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

const HeroContent = () => {
  const { language } = useLanguageStore();
  const heroText = languageTexts[language]?.hero;

  const renderTitle = () => {
    if (language === "ja") {
      return (
        <h1 className="text-6xl lg:text-7xl font-bold mb-6 leading-tight text-center px-4">
          <div className="text-center">
            <span className="text-white">
              {heroText?.title?.part1 || "私が"}
              <span className="text-slate-300">
                {heroText?.title?.part2 || "タイタニック"}
              </span>
              {heroText?.title?.part3 || "に乗っていたら?!"}
            </span>
          </div>
        </h1>
      );
    }

    return (
      <h1 className="text-6xl lg:text-7xl font-bold mb-6 leading-tight text-center px-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
          <span>{heroText?.title?.part1 || "내가 "}</span>
          <span className="text-slate-300">
            {heroText?.title?.part2 || "타이타닉"}
          </span>
          <span>{heroText?.title?.part3 || "에 탔다면?!"}</span>
        </div>
      </h1>
    );
  };

  return (
    <>
      {renderTitle()}

      <p className="text-xl md:text-2xl lg:text-3xl mb-4 text-slate-400 font-light leading-relaxed">
        <span className="text-orange-400 font-semibold">{heroText?.subtitle?.part1 || "PyTorch"}</span> &{" "}
        <span className="text-sky-400 font-semibold">{heroText?.subtitle?.part2 || "React"}</span>{" "}
        {heroText?.subtitle?.part3 || "로 만든"}
      </p>

      <p className="text-lg md:text-xl lg:text-2xl mb-12 text-white max-w-4xl mx-auto leading-relaxed text-center">
        <span className="font-semibold">
          {heroText?.description || "AI 생존 확률 예측 웹 서비스"}
        </span>
      </p>
    </>
  );
};

export default HeroContent;
