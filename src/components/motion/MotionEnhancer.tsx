"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide kinetic layer for every page (including plain content pages):
 * - scroll-reveal for sections/cards via IntersectionObserver (.geo-reveal)
 * - pointer parallax variables --mx/--my for GeoField + hero shapes
 * - gold scroll-progress bar
 * No-ops under prefers-reduced-motion; content is visible without JS
 * (the hidden state is only added by this effect, after first paint).
 */
export function MotionEnhancer() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    // rAF-throttled: at most one style write per frame, no scroll jank.
    let raf = 0;
    let px = 0.5;
    let py = 0.5;
    const flush = () => {
      raf = 0;
      root.style.setProperty("--mx", String(px - 0.5));
      root.style.setProperty("--my", String(py - 0.5));
      const max = document.body.scrollHeight - window.innerHeight;
      root.style.setProperty("--scrollp", max > 0 ? String(window.scrollY / max) : "0");
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(flush);
    };
    const onPointer = (e: PointerEvent) => {
      px = e.clientX / window.innerWidth;
      py = e.clientY / window.innerHeight;
      schedule();
    };
    const onScroll = schedule;
    if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    flush();

    let io: IntersectionObserver | undefined;
    if (!reduced && "IntersectionObserver" in window) {
      const targets = document.querySelectorAll<HTMLElement>(
        "main section, main article, main .geo-card",
      );
      io = new IntersectionObserver(
        (entries) => {
          for (const en of entries) {
            if (en.isIntersecting) {
              en.target.classList.add("geo-in");
              io?.unobserve(en.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.04 },
      );
      targets.forEach((el, i) => {
        // Skip above-the-fold / hero-sized blocks so LCP never waits.
        if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
        // A reveal transform on an ancestor breaks position:sticky inside it.
        if (el.querySelector('[class*="sticky"]')) return;
        el.classList.add("geo-reveal");
        el.style.setProperty("--geo-delay", `${(i % 4) * 70}ms`);
        io?.observe(el);
      });
    }
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      io?.disconnect();
    };
  }, [pathname]);

  return <div aria-hidden className="geo-progress" />;
}
