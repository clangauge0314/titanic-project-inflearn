"use client";

import { ExternalLink } from "lucide-react";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface ImageInfoProps {
  title: string;
  description: string;
  source: string;
}

const ImageInfo = ({ title, description, source }: ImageInfoProps) => {
  const { language } = useLanguageStore();
  const predictText = languageTexts[language]?.predict;

  return (
    <div className="bg-slate-800/50 rounded-lg p-4">
      <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
      <p className="text-slate-300 text-sm mb-3">{description}</p>
      <div className="flex items-center space-x-2">
        <ExternalLink className="w-4 h-4 text-blue-400" />
        <a
          href={source}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300 text-sm transition-colors"
        >
          {predictText?.imageGallery?.viewSource || "이미지 출처 보기"}
        </a>
      </div>
    </div>
  );
};

export default ImageInfo; 