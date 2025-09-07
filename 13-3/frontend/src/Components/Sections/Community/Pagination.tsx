"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
  onPageChange: (page: number) => void;
}

const Pagination = ({
  currentPage,
  totalPages,
  hasPrev,
  hasNext,
  onPageChange,
}: PaginationProps) => {
  const { language } = useLanguageStore();
  const communityText = languageTexts[language]?.community;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="flex justify-center items-center space-x-4"
    >
      <Button
        variant="outline"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={!hasPrev}
        className="bg-slate-800 border-slate-600 text-white hover:bg-slate-700"
      >
        <ChevronLeft className="w-4 h-4 mr-1" />
        {communityText?.pagination?.previous || "이전"}
      </Button>

      <div className="flex space-x-2">
        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
          const page = Math.max(1, currentPage - 2) + i;
          if (page > totalPages) return null;

          return (
            <Button
              key={page}
              variant={currentPage === page ? "default" : "outline"}
              onClick={() => onPageChange(page)}
              className={
                currentPage === page
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 border-slate-600 text-white hover:bg-slate-700"
              }
            >
              {page}
            </Button>
          );
        })}
      </div>

      <Button
        variant="outline"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={!hasNext}
        className="bg-slate-800 border-slate-600 text-white hover:bg-slate-700"
      >
        {communityText?.pagination?.next || "다음"}
        <ChevronRight className="w-4 h-4 ml-1" />
      </Button>
    </motion.div>
  );
};

export default Pagination;
