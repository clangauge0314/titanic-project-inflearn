"use client";

import { Globe } from "lucide-react";
import { useState } from "react";
import { useLanguageStore, getText } from "@/Store/languageStore";
import LoadingScreen from "@/Components/Common/LoadingScreen/LoadingScreen";

const LanguageSelector = () => {
  const { language, setLanguage } = useLanguageStore();
  const [isLoading, setIsLoading] = useState(false);

  const handleLanguageChange = (newLanguage: "ko" | "ja" | "en") => {
    if (newLanguage === language) return;

    setIsLoading(true);

    setLanguage(newLanguage);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  return (
    <>
      <div className="flex items-center space-x-2">
        <Globe className="w-4 h-4 text-slate-400" />
        <select
          value={language}
          onChange={(e) =>
            handleLanguageChange(e.target.value as "ko" | "ja" | "en")
          }
          className="flex h-9 w-[140px] rounded-xl border border-slate-600 bg-slate-800/50 backdrop-blur-sm px-3 py-1 text-white focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all duration-200"
        >
          <option value="ko" className="bg-slate-800 text-white">
            🇰🇷 한국어
          </option>
          <option value="ja" className="bg-slate-800 text-white">
            🇯🇵 日本語
          </option>
          <option value="en" className="bg-slate-800 text-white">
            🇺🇸 English
          </option>
        </select>
      </div>

      <LoadingScreen
        isLoading={isLoading}
        onLoadingComplete={() => setIsLoading(false)}
        title={getText("languageChanging")}
        subtitle={getText("languageChangeWait")}
      />
    </>
  );
};

export default LanguageSelector;
