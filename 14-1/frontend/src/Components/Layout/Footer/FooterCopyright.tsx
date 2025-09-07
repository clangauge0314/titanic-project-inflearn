"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

const FooterCopyright = () => {
  const { language } = useLanguageStore();
  const footerText = languageTexts[language]?.footer;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      viewport={{ once: true }}
      className="border-t border-slate-800 pt-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-center">
        <p className="text-slate-400 text-sm mb-4 md:mb-0">
          {footerText?.copyright || "© 2025 Survive The Titanic."}
        </p>

        <motion.div
          className="flex items-center space-x-1 text-slate-400 text-sm"
          whileHover={{ scale: 1.05 }}
        >
          <span>{footerText?.contact || "연락처"}</span>
          <Heart className="w-4 h-4 text-red-400" />
          <span>dakgangjung122@gmail.com</span>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default FooterCopyright;
