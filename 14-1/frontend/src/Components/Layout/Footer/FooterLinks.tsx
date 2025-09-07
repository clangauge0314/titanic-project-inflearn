"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

const FooterLinks = () => {
  const { language } = useLanguageStore();
  const footerText = languageTexts[language]?.footer;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true }}
      >
        <h4 className="text-lg font-semibold text-white mb-4">
          {footerText?.links?.project?.title || "프로젝트"}
        </h4>
        <ul className="space-y-2">
          <li>
            <Link
              href="#about"
              className="text-slate-400 hover:text-white transition-colors"
            >
              {footerText?.links?.project?.about || "소개"}
            </Link>
          </li>
          <li>
            <Link
              href="/predict"
              className="text-slate-400 hover:text-white transition-colors"
            >
              {footerText?.links?.project?.predict || "예측하기"}
            </Link>
          </li>
          <li>
            <Link
              href="/community"
              className="text-slate-400 hover:text-white transition-colors"
            >
              {footerText?.links?.project?.community || "커뮤니티"}
            </Link>
          </li>
          <li>
            <Link
              href="/admin"
              className="text-slate-400 hover:text-white transition-colors"
            >
              {footerText?.links?.project?.admin || "관리자"}
            </Link>
          </li>
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <h4 className="text-lg font-semibold text-white mb-4">
          {footerText?.links?.tech?.title || "기술스택"}
        </h4>
        <ul className="space-y-2 text-slate-400">
          <li>{footerText?.links?.tech?.pytorch || "PyTorch"}</li>
          <li>{footerText?.links?.tech?.react || "React"}</li>
          <li>{footerText?.links?.tech?.fastapi || "FastAPI"}</li>
          <li>{footerText?.links?.tech?.tailwind || "Tailwind CSS"}</li>
        </ul>
      </motion.div>
    </>
  );
};

export default FooterLinks;
