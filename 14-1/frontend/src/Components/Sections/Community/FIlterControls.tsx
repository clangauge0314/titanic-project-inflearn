"use client";

import React from "react";
import { motion } from "framer-motion";
import { Filter } from "lucide-react";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface FilterControlsProps {
  filter: string;
  onFilterChange: (value: string) => void;
  totalCount: number;
}

const FilterControls = ({
  filter,
  onFilterChange,
  totalCount,
}: FilterControlsProps) => {
  const { language } = useLanguageStore();
  const communityText = languageTexts[language]?.community;

  const getTotalResultsText = () => {
    const text = communityText?.filter?.totalResults || "총 {count}개의 결과";
    return text.replace("{count}", totalCount.toString());
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8"
    >
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-slate-400">{communityText?.filter?.label || "필터"}</span>
        </div>
        <select
          value={filter}
          onChange={(e) => onFilterChange(e.target.value)}
          className="w-[150px] h-11 rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all duration-200"
        >
          <option value="all" className="bg-slate-800 text-white">
            {communityText?.filter?.all || "전체"}
          </option>
          <option value="Survived" className="bg-slate-800 text-green-400">
            {communityText?.filter?.survived || "생존"}
          </option>
          <option value="Perished" className="bg-slate-800 text-red-400">
            {communityText?.filter?.perished || "사망"}
          </option>
        </select>
      </div>

      <div className="text-slate-400 text-sm">
        {getTotalResultsText()}
      </div>
    </motion.div>
  );
};

export default FilterControls;
