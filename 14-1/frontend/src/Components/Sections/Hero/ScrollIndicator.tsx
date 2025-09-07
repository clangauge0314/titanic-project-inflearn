"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

const ScrollIndicator = () => {
  const { language } = useLanguageStore();
  const heroText = languageTexts[language]?.hero;

  const handleScrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.8 }}
      className="absolute bottom-8 md:bottom-12 left-0 right-0 z-20 text-center"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="inline-flex flex-col items-center text-slate-400 hover:text-slate-300 cursor-pointer transition-colors group"
        onClick={handleScrollToAbout}
      >
        <motion.span
          className="text-sm mb-3 font-medium"
          animate={{
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {heroText?.scrollIndicator || "자세히 보기"}
        </motion.span>
        <motion.div
          className="p-2 border border-slate-600 rounded-full group-hover:border-slate-500 transition-colors"
          whileHover={{ scale: 1.1 }}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default ScrollIndicator;
