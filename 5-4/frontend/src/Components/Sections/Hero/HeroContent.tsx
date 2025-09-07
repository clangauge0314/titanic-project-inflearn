"use client";

import React from "react";

const HeroContent = () => {

  return (
    <>
      <h1 className="text-6xl lg:text-7xl font-bold mb-6 leading-tight text-center px-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
          <span>내가 </span>
          <span className="text-slate-300">
            타이타닉
          </span>
          <span>에 탔었다면?!</span>
        </div>
      </h1>

      <p className="text-xl md:text-2xl lg:text-3xl mb-4 text-slate-400 font-light leading-relaxed">
        <span className="text-orange-400 font-semibold">PyTorch</span> &{" "}
        <span className="text-sky-400 font-semibold">Next.js</span>{" "}
        로 만든
      </p>

      <p className="text-lg md:text-xl lg:text-2xl mb-12 text-white max-w-4xl mx-auto leading-relaxed text-center">
        <span className="font-semibold">
          AI 생존 확률 예측 웹 서비스
        </span>
      </p>
    </>
  );
};

export default HeroContent;
