"use client";

import React, { useState, useEffect } from "react";
import { Dialog, DialogContent } from "@/Components/ui/dialog";
import GalleryHeader from "./GalleryHeader";
import ImageDisplay from "./ImageDisplay";
import ImageInfo from "./ImageInfo";
import ImageThumbnails from "./ImageThumbnails";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface ImageGalleryProps {
  galleryOpen: boolean;
  setGalleryOpen: (open: boolean) => void;
  selectedGallery: any[];
  title: string;
  subtitle: string;
}

const ImageGallery = ({
  galleryOpen,
  setGalleryOpen,
  selectedGallery,
  title,
  subtitle,
}: ImageGalleryProps) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { language } = useLanguageStore();
  const predictText = languageTexts[language]?.predict;

  useEffect(() => {
    if (selectedGallery && selectedGallery.length > 0) {
      setSelectedImageIndex(0);
    }
  }, [selectedGallery]);

  const currentImage =
    selectedGallery &&
    selectedGallery.length > 0 &&
    selectedGallery[selectedImageIndex]
      ? selectedGallery[selectedImageIndex]
      : null;

  const handlePrevious = () => {
    if (!selectedGallery || selectedGallery.length === 0) return;
    setSelectedImageIndex((prev) =>
      prev > 0 ? prev - 1 : selectedGallery.length - 1
    );
  };

  const handleNext = () => {
    if (!selectedGallery || selectedGallery.length === 0) return;
    setSelectedImageIndex((prev) =>
      prev < selectedGallery.length - 1 ? prev + 1 : 0
    );
  };

  const handleClose = () => {
    setGalleryOpen(false);
  };

  return (
    <Dialog open={galleryOpen} onOpenChange={setGalleryOpen}>
      <DialogContent className="max-w-6xl w-[95vw] max-h-[95vh] overflow-y-auto bg-slate-900 border-slate-700">
        <GalleryHeader
          title={title}
          subtitle={subtitle}
          onClose={handleClose}
        />

        {currentImage ? (
          <div className="flex flex-col h-[calc(100vh-8rem)]">
            <ImageDisplay
              currentImage={currentImage}
              selectedImageIndex={selectedImageIndex}
              totalImages={selectedGallery.length}
              onPrevious={handlePrevious}
              onNext={handleNext}
            />

            <div className="flex-shrink-0 space-y-3">
              <ImageInfo
                title={currentImage.title}
                description={currentImage.description}
                source={currentImage.source}
              />

              <ImageThumbnails
                images={selectedGallery}
                selectedIndex={selectedImageIndex}
                onSelect={setSelectedImageIndex}
              />
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-64 text-slate-400">
            {predictText?.imageGallery?.noImage || "이미지를 불러올 수 없습니다."}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ImageGallery; 