"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Expand,
  GraduationCap,
  Megaphone,
} from "lucide-react";
import { allAchievers } from "~/data/achievers";
import { PopupShell, fetchGalleryImages } from "./popup-shell";

const FALLBACK_POSTS = [
  {
    src: "/api/images/resolve/social_posts_1",
    alt: "Parents meeting and school announcement",
  },
  {
    src: "/api/images/resolve/social_posts_2",
    alt: "Parent-teacher conference announcement",
  },
];

/** Matric (10th) achievers grouped by year, best marks first. */
const byYear = (() => {
  const map = new Map<number, typeof allAchievers>();
  for (const a of allAchievers) {
    if (a.name.includes("(9th)")) continue;
    map.set(a.year, [...(map.get(a.year) ?? []), a]);
  }
  return [...map.entries()]
    .map(([year, list]) => ({
      year,
      list: [...list].sort((x, y) => y.marks - x.marks),
    }))
    .sort((a, b) => b.year - a.year);
})();

const MEDALS = ["🥇", "🥈", "🥉"];

export default function PopupAd() {
  const [isVisible, setIsVisible] = useState(false);
  const [posts, setPosts] = useState(FALLBACK_POSTS);
  const [year, setYear] = useState(byYear[0]?.year ?? 2026);
  const selected = useMemo(
    () => byYear.find((y) => y.year === year) ?? byYear[0],
    [year],
  );

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 350);
    // Recent/all announcement + result images, newest first.
    fetchGalleryImages(
      (k) =>
        k.includes("social_posts") ||
        k.includes("notification") ||
        k.includes("results/"),
      8,
    )
      .then((imgs) => {
        if (imgs.length > 0) setPosts(imgs);
      })
      .catch(() => undefined);
    return () => clearTimeout(t);
  }, []);

  if (!isVisible || !selected) return null;
  const topper = selected.list[0];

  return (
    <PopupShell
      step={2}
      labelledBy="popup-ad-title"
      onClose={() => setIsVisible(false)}
      wide
    >
      <div className="px-5 pb-6 sm:px-8 sm:pb-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/50 bg-emerald-400/20 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-emerald-100 uppercase backdrop-blur">
            <Award size={13} /> Board toppers · every year
          </span>
          <h2
            id="popup-ad-title"
            className="mt-3 text-2xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-4xl"
          >
            M.S. Naz High School
          </h2>
          <p className="mt-1 text-sm text-white/85">
            Ranked{" "}
            <strong className="text-amber-300">2nd in Ghakhar City</strong> —
            pick a year to see its topper and marks.
          </p>
        </div>

        {/* Year selector: every year we have records for */}
        <div
          className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
          role="tablist"
          aria-label="Result year"
        >
          {byYear.map(({ year: y, list }) => (
            <button
              key={y}
              role="tab"
              aria-selected={y === year}
              onClick={() => setYear(y)}
              className={`min-h-11 shrink-0 rounded-full border px-4 py-2 text-sm font-bold backdrop-blur transition focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none ${
                y === year
                  ? "border-amber-300 bg-amber-400 text-emerald-950 shadow-lg shadow-amber-400/30"
                  : "border-white/35 bg-white/10 text-white hover:bg-white/25"
              }`}
            >
              {y} · {list[0]?.marks}
            </button>
          ))}
        </div>

        {/* Selected year: topper hero + podium */}
        <div className="mt-4 grid gap-3 sm:grid-cols-5">
          <div className="rounded-3xl border border-amber-300/50 bg-amber-400/15 p-5 text-center backdrop-blur sm:col-span-2">
            <p className="text-[11px] font-black tracking-[0.2em] text-amber-200 uppercase">
              🏆 {selected.year} topper
            </p>
            <p className="mt-2 text-xl font-extrabold text-white">
              {topper?.name}
            </p>
            <p className="mt-1 text-4xl font-black text-amber-300 drop-shadow">
              {topper?.marks}
              <span className="text-base font-bold text-white/70"> / 1200</span>
            </p>
            {topper && topper.rollNo !== "-" && (
              <p className="mt-1 text-xs text-white/75">
                Roll No: {topper.rollNo}
              </p>
            )}
          </div>
          <ol className="flex flex-col gap-2 sm:col-span-3">
            {selected.list.slice(0, 3).map((a, i) => (
              <li
                key={a.rollNo + a.name}
                className="flex min-h-11 items-center justify-between gap-3 rounded-2xl border border-white/25 bg-white/10 px-4 py-2.5 backdrop-blur"
              >
                <span className="min-w-0 truncate text-sm font-bold text-white">
                  {MEDALS[i]} {a.name}
                  <span className="ml-2 hidden text-xs font-medium text-white/65 sm:inline">
                    Roll {a.rollNo}
                  </span>
                </span>
                <span className="shrink-0 rounded-full bg-white/15 px-3 py-1 text-sm font-extrabold text-amber-200">
                  {a.marks}
                </span>
              </li>
            ))}
            <li>
              <Link
                href="/achievements"
                className="flex min-h-11 items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/5 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none"
              >
                All achievers &amp; full results <ArrowRight size={15} />
              </Link>
            </li>
          </ol>
        </div>

        {/* Recent announcements / result images */}
        <h3 className="mt-6 flex items-center gap-2 text-sm font-bold tracking-wide text-white uppercase">
          <Megaphone size={16} className="text-amber-300" /> Recent
          announcements &amp; results
        </h3>
        <div className="-mx-5 mt-3 flex snap-x gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0">
          {posts.slice(0, 8).map((post, i) => (
            <a
              key={post.src + i}
              href={post.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View announcement image ${i + 1} full size`}
              className="group relative block aspect-square w-[38vw] max-w-[160px] shrink-0 snap-center overflow-hidden rounded-2xl border border-white/30 bg-white/10 shadow-lg backdrop-blur focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none sm:w-auto sm:max-w-none"
            >
              <Image
                src={post.src}
                alt={post.alt}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 38vw, 25vw"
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

        <div className="mt-5 grid grid-cols-2 gap-3">
          <Link
            href="/admission"
            className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber-400 px-4 py-3 text-sm font-extrabold text-emerald-950 shadow-lg shadow-amber-400/30 transition hover:bg-amber-300 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <GraduationCap size={17} /> Admission open
          </Link>
          <a
            href="https://lms.msns.edu.pk"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-3 text-sm font-extrabold text-white backdrop-blur transition hover:bg-white/25 focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none"
          >
            LMS portal <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </PopupShell>
  );
}
