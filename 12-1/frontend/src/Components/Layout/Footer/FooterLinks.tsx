"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const FooterLinks = () => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true }}
      >
        <h4 className="text-lg font-semibold text-white mb-4">프로젝트</h4>
        <ul className="space-y-2">
          <li>
            <Link
              href="#about"
              className="text-slate-400 hover:text-white transition-colors"
            >
              소개
            </Link>
          </li>
          <li>
            <Link
              href="/predict"
              className="text-slate-400 hover:text-white transition-colors"
            >
              예측하기
            </Link>
          </li>
          <li>
            <Link
              href="/community"
              className="text-slate-400 hover:text-white transition-colors"
            >
              커뮤니티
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
        <h4 className="text-lg font-semibold text-white mb-4">기술스택</h4>
        <ul className="space-y-2 text-slate-400">
          <li>PyTorch</li>
          <li>React</li>
          <li>FastAPI</li>
          <li>Tailwind CSS</li>
        </ul>
      </motion.div>
    </>
  );
};

export default FooterLinks;
