"use client";

import Image from "next/image";
import { useState } from "react";

type ProductImageSliderProps = {
  images: string[];
  thumbnail: string;
  title: string;
};

export default function ProductImageSlider({
  images,
  thumbnail,
  title,
}: ProductImageSliderProps) {
  const allImages =
    images && images.length > 0
      ? images
      : [thumbnail];

  const [currentIndex, setCurrentIndex] = useState(0);

  // --------------------------------
  // NEXT IMAGE
  // --------------------------------

  const nextImage = () => {
    setCurrentIndex((current) =>
      current === allImages.length - 1
        ? 0
        : current + 1
    );
  };

  // --------------------------------
  // PREVIOUS IMAGE
  // --------------------------------

  const previousImage = () => {
    setCurrentIndex((current) =>
      current === 0
        ? allImages.length - 1
        : current - 1
    );
  };

  // --------------------------------
  // SELECT THUMBNAIL
  // --------------------------------

  const selectImage = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div>
      {/* MAIN IMAGE */}

      <div className="relative h-[450px] w-full overflow-hidden rounded-3xl bg-white">

        <Image
          src={allImages[currentIndex]}
          alt={`${title} ${currentIndex + 1}`}
          fill
          priority
          className="object-contain p-8"
        />

        {/* SLIDER BUTTONS */}

        {allImages.length > 1 && (
          <>
            {/* LEFT */}

            <button
              type="button"
              onClick={previousImage}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-2xl font-bold text-[#354231] shadow-md transition hover:scale-105 hover:bg-white"
            >
              ‹
            </button>

            {/* RIGHT */}

            <button
              type="button"
              onClick={nextImage}
              aria-label="Next image"
              className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-2xl font-bold text-[#354231] shadow-md transition hover:scale-105 hover:bg-white"
            >
              ›
            </button>
          </>
        )}

        {/* IMAGE COUNTER */}

        {allImages.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-[#354231]/80 px-4 py-1.5 text-xs font-semibold text-white">
            {currentIndex + 1} / {allImages.length}
          </div>
        )}

      </div>

      {/* THUMBNAILS */}

      {allImages.length > 1 && (
        <div className="mt-5 flex gap-3 overflow-x-auto pb-2">

          {allImages.map((image, index) => (
            <button
              type="button"
              key={`${image}-${index}`}
              onClick={() => selectImage(index)}
              aria-label={`View image ${index + 1}`}
              className={`relative h-24 min-w-24 overflow-hidden rounded-xl bg-white transition ${
                currentIndex === index
                  ? "border-2 border-[#354231] ring-2 ring-[#354231]/10"
                  : "border border-[#EAE6DD] hover:border-[#A8B0A2]"
              }`}
            >
              <Image
                src={image}
                alt={`${title} thumbnail ${index + 1}`}
                fill
                className="object-contain p-2"
              />
            </button>
          ))}

        </div>
      )}
    </div>
  );
}