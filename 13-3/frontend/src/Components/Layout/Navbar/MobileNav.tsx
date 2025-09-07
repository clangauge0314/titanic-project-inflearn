"use client";

import Link from "next/link";
import { Button } from "@/Components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/Components/ui/sheet";
import { DialogTitle } from "@radix-ui/react-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { Ship, Menu } from "lucide-react";
import LanguageSelector from "./LanguageSelector";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

const MobileNav = () => {
  const { language } = useLanguageStore();
  const navbarText = languageTexts[language]?.navbar;

  return (
    <div className="md:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <button className="p-2 text-slate-300 hover:text-orange-400 transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </SheetTrigger>
        <SheetContent
          side="right"
          className="w-80 bg-slate-900/95 backdrop-blur-xl border-slate-700"
        >
          <VisuallyHidden>
            <DialogTitle>{navbarText?.navigationMenu || "Navigation Menu"}</DialogTitle>
          </VisuallyHidden>

          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-6 border-b border-slate-700">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
                  <Ship className="w-5 h-5 text-orange-300" />
                </div>
                <span className="text-slate-200 font-semibold">
                  {navbarText?.menu || "메뉴"}
                </span>
              </div>
            </div>

            <nav className="flex-1 px-6 py-8">
              <div className="space-y-6">
                <div>
                  <Link
                    href="/"
                    className="block text-lg text-slate-300 hover:text-slate-100 transition-colors py-2"
                  >
                    {navbarText?.home || "홈"}
                  </Link>
                </div>
                <div>
                  <Link
                    href="/community"
                    className="block text-lg text-slate-300 hover:text-slate-100 transition-colors py-2"
                  >
                    {navbarText?.community || "커뮤니티"}
                  </Link>
                </div>

                <div className="flex justify-center">
                  <LanguageSelector />
                </div>

                <div className="pt-6">
                  <Button
                    asChild
                    className="w-full bg-red-500 hover:bg-red-600 text-white shadow-lg"
                  >
                    <Link href="/predict">
                      {navbarText?.predict || "예측하기"}
                    </Link>
                  </Button>
                </div>
              </div>
            </nav>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileNav;
