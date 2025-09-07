"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/Components/ui/button";
import { Play, Info } from "lucide-react";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

const HeroButtons = () => {
  const { language } = useLanguageStore();
  const heroText = languageTexts[language]?.hero;

  return (
    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
      <div>
        <Button
          asChild
          size="lg"
          className="bg-red-500 hover:bg-red-600 text-white text-lg px-10 py-7 rounded-2xl shadow-2xl hover:shadow-orange-500/30 transition-all duration-300 border-0 min-w-[200px] hover:scale-105 hover:-translate-y-0.5 active:scale-95"
        >
          <Link href="/predict" className="flex items-center space-x-3">
            <Play className="w-6 h-6" />
            <span className="font-semibold">{heroText?.buttons?.predict || "예측 시작하기"}</span>
          </Link>
        </Button>
      </div>

      <div>
        <Button
          asChild
          variant="outline"
          size="lg"
          className="border-2 border-slate-500 bg-slate-800 backdrop-blur-sm hover:bg-slate-700 text-white hover:text-white text-lg px-10 py-7 rounded-2xl transition-all duration-300 min-w-[200px] hover:scale-105 hover:-translate-y-0.5 active:scale-95"
        >
          <Link href="#about" className="flex items-center space-x-3">
            <Info className="w-5 h-5" />
            <span className="font-semibold">{heroText?.buttons?.learnMore || "자세히 보기"}</span>
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default HeroButtons;
