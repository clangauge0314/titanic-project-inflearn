"use client";

import Image from "next/image";

interface ImageThumbnailsProps {
  images: any[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

const ImageThumbnails = ({
  images,
  selectedIndex,
  onSelect,
}: ImageThumbnailsProps) => {
  if (!images || images.length <= 1) return null;

  return (
    <div className="flex space-x-2 overflow-x-auto pb-2">
      {images.map((image: any, index: number) => (
        <button
          key={index}
          onClick={() => onSelect(index)}
          className={`relative flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 transition-all ${
            index === selectedIndex
              ? "border-blue-400 scale-105 shadow-lg shadow-blue-400/30"
              : "border-slate-600 hover:border-slate-400"
          }`}
        >
          <Image
            src={image.src}
            alt={image.title}
            fill
            className="object-cover"
            sizes="96px"
          />
        </button>
      ))}
    </div>
  );
};

export default ImageThumbnails; 