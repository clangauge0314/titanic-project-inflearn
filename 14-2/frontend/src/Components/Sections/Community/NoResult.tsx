"use client";

import React from "react";
import { motion } from "framer-motion";
import { Ship } from "lucide-react";
import { Button } from "@/Components/ui/button";
import Link from "next/link";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface NoResultsProps {
  filter: string;
}

const NoResults = ({ filter }: NoResultsProps) => {
  const { language } = useLanguageStore();
  const communityText = languageTexts[language]?.community;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-center py-16"
    >
      <Ship className="w-16 h-16 mx-auto mb-4 text-slate-600" />
      <h3 className="text-xl font-semibold text-white mb-2">
        {communityText?.noResults?.title || "결과가 없습니다."}
      </h3>
      <p className="text-slate-400 mb-6">
        {communityText?.noResults?.description || "검색 조건에 맞는 예측 결과를 찾을 수 없습니다."}
      </p>
      <Button asChild>
        <Link href="/predict">{communityText?.noResults?.tryAgain || "다시 시도해 보세요."}</Link>
      </Button>
    </motion.div>
  );
};

export default NoResults;
