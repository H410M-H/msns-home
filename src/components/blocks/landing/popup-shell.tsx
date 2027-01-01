"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

/**
 * Shared transparent-glass shell for the two homepage popups.
 * Accessible dialog: labelled, Esc to close, focus lands on close,
 * body scroll locked while open, backdrop tap closes, safe-area
 * padding on mobile, respects prefers-reduced-motion.
 */
export function PopupShell({
  step,
  labelledBy,
  onClose,
  wide,
  children,
}: {
  step: 1 | 2;
  labelledBy: string;
  onClose: () => void;
  wide?: boolean;
  children: ReactNode;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-emerald-950/35 p-3 backdrop-blur-md sm:items-center sm:p-6"
      style={{
        paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <style jsx>{`
        @keyframes popupIn {
          from {
            transform: translateY(28px) scale(0.97);
            opacity: 0;
          }
          to {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .popup-panel {
            animation: none !important;
          }
        }
      `}</style>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`popup-panel relative max-h-[92dvh] w-full [animation:popupIn_0.45s_ease-out] overflow-y-auto overscroll-contain rounded-[1.75rem] border border-white/35 bg-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] backdrop-blur-2xl ${
          wide ? "max-w-4xl" : "max-w-3xl"
        }`}
      >
        {/* glass sheen */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-white/5 to-emerald-400/10"
        />
        <div className="relative">
          <div className="flex items-center justify-between px-5 pt-4 sm:px-7">
            <div
              className="flex items-center gap-2"
              aria-label={`Popup ${step} of 2`}
            >
              {[1, 2].map((n) => (
                <span
                  key={n}
                  className={`h-1.5 rounded-full transition-all ${
                    n === step ? "w-8 bg-amber-300" : "w-3 bg-white/40"
                  }`}
                />
              ))}
              <span className="ml-1 text-[11px] font-semibold tracking-widest text-white/80 uppercase">
                {step} / 2
              </span>
            </div>
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close popup"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur transition hover:bg-white/30 focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none"
            >
              <X size={20} />
            </button>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

/** Fetch newest gallery images whose key matches, with static fallback. */
export async function fetchGalleryImages(
  match: (key: string) => boolean,
  limit: number,
): Promise<{ src: string; alt: string }[]> {
  const res = await fetch("/api/gallery");
  if (!res.ok) return [];
  const data = (await res.json()) as {
    images?: { key: string; url: string; lastModified?: string }[];
  };
  if (!Array.isArray(data.images)) return [];
  return data.images
    .filter((img) => match(img.key.toLowerCase()))
    .sort(
      (a, b) =>
        new Date(b.lastModified ?? 0).getTime() -
        new Date(a.lastModified ?? 0).getTime(),
    )
    .slice(0, limit)
    .map((img) => ({
      src: img.url,
      alt:
        (img.key.split("/").pop() ?? "MSNS image")
          .replace(/^\d+_\d+_?/, "")
          .replace(/\.[^/.]+$/, "")
          .replace(/[-_]/g, " ") || "MSNS image",
    }));
}
