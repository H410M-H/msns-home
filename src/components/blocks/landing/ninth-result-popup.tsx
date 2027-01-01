"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ArrowRight, Expand, Trophy } from "lucide-react";
import confetti from "canvas-confetti";
import { PopupShell, fetchGalleryImages } from "./popup-shell";

const FALLBACK = [270675, 270676, 270677, 270678, 270686].map((id, i) => ({
  src: `/api/images/resolve/${id}`,
  alt: `9th class result ${i + 1}`,
}));

export default function NinthResultPopup({ onClose }: { onClose: () => void }) {
  const [isVisible, setIsVisible] = useState(false);
  const [images, setImages] = useState(FALLBACK);
  const handleClose = useCallback(() => {
    setIsVisible(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setIsVisible(true);
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        try {
          void confetti({
            particleCount: 90,
            spread: 75,
            origin: { y: 0.25 },
            zIndex: 80,
            colors: ["#fbbf24", "#34d399", "#ffffff"],
          })?.catch(() => undefined);
        } catch {
          /* decorative only */
        }
      }
    }, 600);
    // Recent/all result images, newest first; static fallback stays if empty.
    fetchGalleryImages((k) => k.includes("results/"), 12)
      .then((imgs) => {
        if (imgs.length > 0) setImages(imgs);
      })
      .catch(() => undefined);
    return () => clearTimeout(showTimer);
  }, []);

  if (!isVisible) return null;
  return (
    <PopupShell
      step={1}
      labelledBy="ninth-popup-title"
      onClose={handleClose}
      wide
    >
      <div className="px-5 pb-6 text-center sm:px-8 sm:pb-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/50 bg-amber-400/20 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-amber-200 uppercase backdrop-blur">
          <Trophy size={13} /> Results announced
        </span>
        <h2
          id="ninth-popup-title"
          className="mt-4 text-3xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-5xl"
        >
          9th Class{" "}
          <span className="bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">
            Outstanding Results
          </span>
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-white/85 sm:text-base">
          Congratulations to our brilliant students. Swipe through the latest
          result images — tap any image to view it full size.
        </p>
        <div className="-mx-5 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0">
          {images.map((img, i) => (
            <a
              key={img.src + i}
              href={img.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View result image ${i + 1} full size`}
              className="group relative block aspect-[3/4] w-[42vw] max-w-[180px] shrink-0 snap-center overflow-hidden rounded-2xl border border-white/30 bg-white/10 shadow-lg backdrop-blur focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none sm:w-auto sm:max-w-none"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 42vw, 25vw"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <span className="absolute right-2 bottom-2 flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur">
                <Expand size={10} /> View
              </span>
            </a>
          ))}
        </div>
        <button
          onClick={handleClose}
          className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-amber-400 px-6 py-2.5 text-sm font-extrabold text-emerald-950 shadow-lg shadow-amber-400/30 transition hover:bg-amber-300 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
        >
          See our board toppers <ArrowRight size={16} />
        </button>
      </div>
    </PopupShell>
  );
}
