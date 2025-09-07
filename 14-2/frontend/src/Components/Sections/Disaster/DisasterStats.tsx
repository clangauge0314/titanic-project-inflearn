"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users, Heart, Skull, TrendingUp } from "lucide-react";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

const DisasterStats = () => {
  const { language } = useLanguageStore();
  const disasterText = languageTexts[language]?.disaster;

  const stats = [
    {
      icon: Users,
      number: "2,224",
      label: disasterText?.stats?.passengers?.label || "승객 수",
      description: disasterText?.stats?.passengers?.description || "타이타닉호에 승선한 총 승객 수",
    },
    {
      icon: Heart,
      number: "710",
      label: disasterText?.stats?.survivors?.label || "생존자",
      description: disasterText?.stats?.survivors?.description || "재난에서 생존한 승객 수",
    },
    {
      icon: Skull,
      number: "1,514",
      label: disasterText?.stats?.casualties?.label || "사망자",
      description: disasterText?.stats?.casualties?.description || "재난으로 사망한 승객 수",
    },
    {
      icon: TrendingUp,
      number: "31.8%",
      label: disasterText?.stats?.survivalRate?.label || "생존률",
      description: disasterText?.stats?.survivalRate?.description || "전체 승객 대비 생존률",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="bg-slate-800/30 backdrop-blur-sm p-6 rounded-2xl border border-slate-700 text-center"
        >
          <div className="text-red-400 mb-4 flex justify-center">
            <stat.icon size={48} />
          </div>
          <div className="text-3xl md:text-4xl font-bold text-white mb-2">
            {stat.number}
          </div>
          <div className="text-lg font-semibold text-slate-300 mb-3">
            {stat.label}
          </div>
          <p className="text-slate-400 text-sm">{stat.description}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default DisasterStats;
