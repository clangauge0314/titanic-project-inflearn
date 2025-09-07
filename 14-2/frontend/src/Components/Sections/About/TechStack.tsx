"use client";

import React from "react";
import { motion } from "framer-motion";
import { Brain, Code, Server, Palette } from "lucide-react";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

const TechStack = () => {
  const { language } = useLanguageStore();
  const aboutText = languageTexts[language]?.about;

  const technologies = [
    {
      name: aboutText?.techStack?.pytorch?.name || "PyTorch",
      description: aboutText?.techStack?.pytorch?.description || "딥러닝 모델 개발·학습",
      icon: Brain,
      color: "text-orange-400",
    },
    {
      name: aboutText?.techStack?.react?.name || "React",
      description: aboutText?.techStack?.react?.description || "모던 웹 프론트엔드 개발",
      icon: Code,
      color: "text-blue-400",
    },
    {
      name: aboutText?.techStack?.fastapi?.name || "FastAPI",
      description: aboutText?.techStack?.fastapi?.description || "고성능 백엔드 API 서버",
      icon: Server,
      color: "text-green-400",
    },
    {
      name: aboutText?.techStack?.tailwind?.name || "Tailwind CSS",
      description: aboutText?.techStack?.tailwind?.description || "유틸리티 기반 CSS 프레임워크",
      icon: Palette,
      color: "text-cyan-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
      {technologies.map((tech, index) => (
        <motion.div
          key={tech.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700 hover:border-slate-600 transition-all duration-300"
        >
          <div className={`${tech.color} mb-4`}>
            <tech.icon size={48} />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">{tech.name}</h3>
          <p className="text-slate-400 text-sm">{tech.description}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default TechStack;
