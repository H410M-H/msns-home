"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";
import { HeroHome } from "~/components/blocks/landing/HeroSection";
import { Toaster } from "~/components/ui/sonner";
import ErrorBoundary from "~/components/error-boundary";
import { KineticMarquee } from "~/components/motion/KineticMarquee";

const FeaturesSection = dynamic(() =>
  import("~/components/blocks/landing/FeaturesSection").then(
    (m) => m.FeaturesSection,
  ),
);

const InfiniteGallery = dynamic(
  () => import("~/components/blocks/landing/InfiniteGallery"),
  {
    ssr: false,
    loading: () => (
      <div className="relative flex h-[70vh] w-full items-center justify-center bg-slate-950 md:h-screen">
        <div className="flex flex-col items-center gap-4">
          <div className="relative h-12 w-12">
            <div className="absolute inset-0 rounded-full border-2 border-white/10" />
            <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-emerald-400" />
          </div>
          <p className="text-sm tracking-wide text-white/40 uppercase">
            Loading Gallery…
          </p>
        </div>
      </div>
    ),
  },
);

// Lazy-load PopupAd — it shows after 4s anyway, no need to block initial paint
const PopupAd = dynamic(() => import("~/components/blocks/landing/popup-ad"), {
  ssr: false,
});

const NinthResultPopup = dynamic(
  () => import("~/components/blocks/landing/ninth-result-popup"),
  { ssr: false },
);

const LMSAppShowcase = dynamic(() =>
  import("~/components/blocks/landing/LMSAppShowcase").then(
    (m) => m.LMSAppShowcase,
  ),
);

const QuickLinksSection = dynamic(() =>
  import("~/components/blocks/landing/QuickLinksSection").then(
    (m) => m.QuickLinksSection,
  ),
);

const TestimonialsSection = dynamic(
  () =>
    import("~/components/blocks/landing/Testimonials").then(
      (m) => m.TestimonialsSection,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
      </div>
    ),
  },
);

const CTASection = dynamic(() =>
  import("~/components/blocks/landing/CTASection").then((m) => m.CTASection),
);

interface GalleryImage {
  key: string;
  url: string;
  lastModified?: string;
  size?: number;
}

export default function HomeClient() {
  const [galleryImages, setGalleryImages] = useState<
    { src: string; alt: string }[]
  >([]);
  const [showNinthResult, setShowNinthResult] = useState(true);
  const [showPopupAd, setShowPopupAd] = useState(false);

  useEffect(() => {
    // Defer gallery fetch until after initial paint to avoid blocking LCP
    const raf = requestAnimationFrame(() => {
      const timer = setTimeout(() => {
        void fetchGallery();
      }, 1500);
      return () => clearTimeout(timer);
    });

    async function fetchGallery() {
      try {
        const res = await fetch("/api/gallery");
        if (!res.ok) throw new Error("Failed to fetch gallery");
        const data = (await res.json()) as { images: GalleryImage[] };

        if (Array.isArray(data?.images) && data.images.length > 0) {
          const imagesOnly = data.images.filter((img) => {
            const filename = img?.key?.split("/").pop() ?? "";
            const isVideo =
              /\.(mp4|webm|ogg|mov)$/i.test(filename) ||
              img.key?.startsWith("videos/");
            return (
              !isVideo &&
              typeof img.url === "string" &&
              img.key?.toLowerCase().startsWith("gallery/landing/")
            );
          });

          setGalleryImages(
            imagesOnly.map((img) => ({
              src: img.url,
              alt:
                img.key.split("/").pop()?.replace(/[-_]/g, " ") ??
                "Gallery Image",
            })),
          );
        }
      } catch (err) {
        console.error("Error fetching gallery images:", err);
      }
    }

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <main className="min-h-screen bg-linear-to-br from-green-800/60 to-emerald-50 font-sans">
      <HeroHome />
      {showNinthResult && (
        <ErrorBoundary
          fallback={null}
        >
          <NinthResultPopup
            onClose={() => {
              setShowNinthResult(false);
              setShowPopupAd(true);
            }}
          />
        </ErrorBoundary>
      )}
      {showPopupAd && (
        <ErrorBoundary>
          <PopupAd />
        </ErrorBoundary>
      )}
      <Toaster richColors closeButton />
      <KineticMarquee />
      <FeaturesSection />
      <ErrorBoundary><InfiniteGallery images={galleryImages} speed={1.0} visibleCount={12} /></ErrorBoundary>
      <LMSAppShowcase />
      <QuickLinksSection />
      <TestimonialsSection />
      <KineticMarquee reverse />
      <CTASection />
    </main>
  );
}
