"use client";

import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

export default function LoadingState() {
  const { language } = useLanguageStore();
  const communityText = languageTexts[language]?.community;

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="bg-slate-800 p-6 rounded-lg text-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400 mx-auto mb-4"></div>
        <p>{communityText?.loading?.communityDetail || "커뮤니티 상세 정보를 불러오는 중..."}</p>
      </div>
    </div>
  );
}
