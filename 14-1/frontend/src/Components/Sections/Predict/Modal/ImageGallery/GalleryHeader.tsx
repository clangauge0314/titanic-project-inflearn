"use client";

import { Camera, X } from "lucide-react";
import {
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/Components/ui/dialog";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface GalleryHeaderProps {
  title: string;
  subtitle: string;
  onClose: () => void;
}

const GalleryHeader = ({ title, subtitle, onClose }: GalleryHeaderProps) => {
  const { language } = useLanguageStore();
  const predictText = languageTexts[language]?.predict;

  return (
    <>
      <button
        onClick={onClose}
        className="absolute right-4 top-4 z-50 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground bg-slate-800 hover:bg-slate-700 p-2"
      >
        <X className="h-4 w-4 text-white" />
        <span className="sr-only">{predictText?.ticketModal?.gallery?.closeButton || "닫기"}</span>
      </button>

      <DialogHeader>
        <DialogTitle className="text-xl md:text-2xl text-white flex items-center space-x-2">
          <Camera className="w-6 h-6" />
          <span>{title}</span>
        </DialogTitle>
        <DialogDescription className="text-slate-400">
          {subtitle}
        </DialogDescription>
      </DialogHeader>
    </>
  );
};

export default GalleryHeader; 