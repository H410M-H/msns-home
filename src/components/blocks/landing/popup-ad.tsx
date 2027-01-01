"use client";

import { useEffect, useState } from "react";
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

/** Latest board result only: newest 10th year + newest 9th year in records. */
const latest = (ninth: boolean) => {
  const rows = allAchievers.filter((a) => a.name.includes("(9th)") === ninth);
  const year = Math.max(...rows.map((a) => a.year));
  return { year, list: rows.filter((a) => a.year === year).sort((x, y) => y.marks - x.marks).slice(0, 3) };
};
const tenth = latest(false);
const ninth = latest(true);

const MEDALS = ["🥇", "🥈", "🥉"];

export default function PopupAd() {
  const [isVisible, setIsVisible] = useState(false);
  const [posts, setPosts] = useState(FALLBACK_POSTS);

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 350);
    // Recent/all announcement + result images, newest first.
    fetchGalleryImages(
      (k) =>
        k.includes("social_posts") ||
        k.includes("notification") ||
        k.includes("results/"),
      4,
    )
      .then((imgs) => {
        if (imgs.length > 0) setPosts(imgs);
      })
      .catch(() => undefined);
    return () => clearTimeout(t);
  }, []);

  if (!isVisible) return null;

  return (
    <PopupShell
      labelledBy="popup-ad-title"
      onClose={() => setIsVisible(false)}
      wide
    >
      <div className="px-5 pb-6 sm:px-8 sm:pb-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/50 bg-emerald-400/20 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-emerald-100 uppercase backdrop-blur">
            <Award size={13} /> Results announced
          </span>
          <h2
            id="popup-ad-title"
            className="mt-3 text-2xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-4xl"
          >
            M.S. Naz High School
          </h2>
          <p className="mt-1 text-sm text-white/85">
            Latest board toppers — 10th ({tenth.year}) and 9th ({ninth.year}), in one place.
          </p>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {[{label:`10th Class · ${tenth.year}`,data:tenth,total:1200},{label:`9th Class · ${ninth.year}`,data:ninth,total:600}].map(({label,data,total})=>(
          <div key={label}>
            <h3 className="text-sm font-black tracking-wide text-amber-200 uppercase">🏆 {label} toppers</h3>
            <ol className="mt-2 flex flex-col gap-2">
              {data.list.map((a,i)=>(
                <li key={a.rollNo+a.name} className="flex min-h-11 items-center justify-between gap-3 rounded-2xl border border-white/25 bg-white/10 px-4 py-2.5 backdrop-blur">
                  <span className="min-w-0 truncate text-sm font-bold text-white">{MEDALS[i]} {a.name.replace(" (9th)","")}<span className="ml-2 hidden text-xs font-medium text-white/65 sm:inline">Roll {a.rollNo}</span></span>
                  <span className="shrink-0 rounded-full bg-white/15 px-3 py-1 text-sm font-extrabold text-amber-200">{a.marks} / {total}</span>
                </li>))}
            </ol>
          </div>))}
        </div>
        <Link href="/achievements" className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/5 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/20">All achievers &amp; full results <ArrowRight size={15} /></Link>

        {/* Recent announcements / result images */}
        <h3 className="mt-6 flex items-center gap-2 text-sm font-bold tracking-wide text-white uppercase">
          <Megaphone size={16} className="text-amber-300" /> Recent
          announcements &amp; results
        </h3>
        <div className="-mx-5 mt-3 flex snap-x gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0">
          {posts.slice(0, 4).map((post, i) => (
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
