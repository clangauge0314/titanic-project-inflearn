"use client";

import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface ErrorStateProps {
  error: string;
}

export default function ErrorState({ error }: ErrorStateProps) {
  const { language } = useLanguageStore();
  const communityText = languageTexts[language]?.community;

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="bg-slate-800 p-6 rounded-lg text-white text-center">
        <div className="text-red-400 text-4xl mb-4">⚠️</div>
        <h2 className="text-xl font-semibold mb-2">{communityText?.error?.title || "오류가 발생했습니다"}</h2>
        <p className="text-slate-300">{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
        >
          {communityText?.error?.retry || "다시 시도"}
        </button>
      </div>
    </div>
  );
}
