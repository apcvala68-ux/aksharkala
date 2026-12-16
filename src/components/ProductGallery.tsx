"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "@/components/icons";

interface ProductGalleryProps {
  images: string[];
  title: string;
}

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const [activeThumb, setActiveThumb] = useState(0);

  // If no images exist, show fallback
  if (!images || images.length === 0) {
    return (
      <div
        className="w-full aspect-[4/5] flex items-center justify-center text-[13px] uppercase"
        style={{ background: "#F2E6D4", border: "1px solid #E4D3BA", color: "#5A464B", letterSpacing: ".12em" }}
      >
        No image available
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col md:flex-row gap-3 md:gap-4 h-auto md:h-[560px]">
      {/* Desktop Thumbnails */}
      <div className="hidden md:flex flex-col gap-3 w-[74px] lg:w-[86px] overflow-y-auto no-scrollbar">
        {images.map((thumb, i) => (
          <button
            key={i}
            onClick={() => setActiveThumb(i)}
            aria-label={`View image ${i + 1}`}
            aria-pressed={activeThumb === i}
            className="w-full aspect-[3/4] relative cursor-pointer group overflow-hidden flex-shrink-0 transition-colors"
            style={{
              border: activeThumb === i ? "2px solid #D4A24C" : "1px solid #E4D3BA",
              background: "#F2E6D4",
            }}
          >
            <Image
              src={thumb}
              alt={`${title} - Thumbnail ${i + 1}`}
              fill
              sizes="96px"
              className={`object-cover transition-opacity ${activeThumb === i ? "opacity-100" : "opacity-70 group-hover:opacity-100"}`}
            />
          </button>
        ))}
      </div>

      {/* Desktop Main Image */}
      <div
        className="hidden md:block flex-1 relative overflow-hidden group cursor-zoom-in"
        style={{ background: "#F2E6D4", border: "1px solid #E4D3BA" }}
      >
        <Image
          src={images[activeThumb]}
          alt={title}
          fill
          sizes="60vw"
          className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
          priority
        />
      </div>

      {/* Mobile Carousel */}
      <div className="block md:hidden w-full relative">
        <div
          id="mobile-carousel"
          className="w-full aspect-[4/5] overflow-x-auto snap-x snap-mandatory flex scroll-smooth no-scrollbar"
          style={{ background: "#F2E6D4", border: "1px solid #E4D3BA" }}
          onScroll={(e) => {
            const scrollLeft = e.currentTarget.scrollLeft;
            const width = e.currentTarget.clientWidth;
            if (width > 0) {
              const idx = Math.round(scrollLeft / width);
              if (idx !== activeThumb && idx >= 0 && idx < images.length) {
                setActiveThumb(idx);
              }
            }
          }}
        >
          {images.map((thumb, idx) => (
            <div key={idx} className="w-full h-full flex-shrink-0 snap-start relative">
              <Image
                src={thumb}
                alt={`${title} - Image ${idx + 1}`}
                fill
                sizes="100vw"
                className="object-cover object-center"
                priority={idx === 0}
              />
            </div>
          ))}
        </div>

        {images.length > 1 && (
          <div className="absolute inset-y-0 w-full flex justify-between items-center px-3 pointer-events-none">
            <button
              onClick={() => {
                const carousel = document.getElementById("mobile-carousel");
                if (carousel) {
                  const newIdx = activeThumb === 0 ? images.length - 1 : activeThumb - 1;
                  carousel.scrollTo({ left: newIdx * carousel.clientWidth, behavior: "smooth" });
                }
              }}
              className="w-10 h-10 rounded-full flex items-center justify-center pointer-events-auto active:scale-95 transition-transform"
              style={{ background: "rgba(94,15,40,.85)" }}
              aria-label="Previous image"
            >
              <ChevronLeft size={18} className="text-[#E9C27A]" />
            </button>
            <button
              onClick={() => {
                const carousel = document.getElementById("mobile-carousel");
                if (carousel) {
                  const newIdx = activeThumb === images.length - 1 ? 0 : activeThumb + 1;
                  carousel.scrollTo({ left: newIdx * carousel.clientWidth, behavior: "smooth" });
                }
              }}
              className="w-10 h-10 rounded-full flex items-center justify-center pointer-events-auto active:scale-95 transition-transform"
              style={{ background: "rgba(94,15,40,.85)" }}
              aria-label="Next image"
            >
              <ChevronRight size={18} className="text-[#E9C27A]" />
            </button>
          </div>
        )}

        {images.length > 1 && (
          <div className="w-full h-[2px] relative mt-4 overflow-hidden" style={{ background: "#E4D3BA" }}>
            <div
              className="h-full transition-all duration-300 ease-out"
              style={{
                width: `${((activeThumb + 1) / images.length) * 100}%`,
                background: "#B8862B",
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
