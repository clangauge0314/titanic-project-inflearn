"use client";

import Link from "next/link";
import { Button } from "@/Components/ui/button";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

const DesktopNav = () => {
  const { language } = useLanguageStore();
  const navbarText = languageTexts[language]?.navbar;

  return (
    <div className="hidden md:flex items-center space-x-6">
      <Link
        href="/"
        className="text-slate-300 hover:text-slate-100 transition-colors"
      >
        {navbarText?.home || "홈"}
      </Link>
      <Link
        href="/community"
        className="text-slate-300 hover:text-slate-100 transition-colors"
      >
        {navbarText?.community || "커뮤니티"}
      </Link>

      <Button
        asChild
        size="sm"
        className="bg-red-500 hover:bg-red-600 text-white shadow-lg"
      >
        <Link href="/predict">{navbarText?.predict || "예측하기"}</Link>
      </Button>
    </div>
  );
};

export default DesktopNav;
