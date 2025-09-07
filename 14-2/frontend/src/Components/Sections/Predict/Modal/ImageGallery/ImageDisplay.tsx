"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface ImageDisplayProps {
  currentImage: any;
  selectedImageIndex: number;
  totalImages: number;
  onPrevious: () => void;
  onNext: () => void;
}

const ImageDisplay = ({
  currentImage,
  selectedImageIndex,
  totalImages,
  onPrevious,
  onNext,
}: ImageDisplayProps) => {
  const { language } = useLanguageStore();
  const predictText = languageTexts[language]?.predict;

  if (!currentImage) {
    return (
      <div className="relative h-[60vh] bg-black rounded-lg overflow-hidden mb-4 flex items-center justify-center">
        <div className="text-slate-400">{predictText?.imageGallery?.noImage || "이미지를 불러올 수 없습니다."}</div>
      </div>
    );
  }
  return (
    <div className="relative h-[60vh] bg-black rounded-lg overflow-hidden mb-4">
      <Image
        src={currentImage.src}
        alt={currentImage.title}
        fill
        className="object-contain"
        sizes="(max-width: 768px) 100vw, 90vw"
        priority
      />

      {totalImages > 1 && (
        <>
          <button
            onClick={onPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black/90 text-white p-3 rounded-full transition-all backdrop-blur-sm"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <button
            onClick={onNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black/90 text-white p-3 rounded-full transition-all backdrop-blur-sm"
          >
            <ArrowRight className="w-6 h-6" />
          </button>
        </>
      )}

      <div className="absolute top-4 right-4 bg-black/70 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm">
        {selectedImageIndex + 1} / {totalImages}
      </div>
    </div>
  );
};

export default ImageDisplay; 