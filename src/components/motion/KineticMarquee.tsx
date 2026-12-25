"use client";

const WORDS = [
  "Pursuit of Excellence",
  "Oxford Curriculum",
  "BISE Gujranwala",
  "Science & AI Labs",
  "Smart LMS",
  "100% Solar Backup",
  "Playgroup to Matric",
  "Since 2004",
];

/** Kinetic school-theme marquee strip; pauses on hover, static if reduced motion. */
export function KineticMarquee({ reverse = false }: { reverse?: boolean }) {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="geo-marquee" aria-label={WORDS.join(", ")}>
      <div
        className="geo-marquee-track"
        style={{ animationDirection: reverse ? "reverse" : undefined }}
      >
        {row.map((w, i) => (
          <span key={i} className="geo-marquee-item">
            {w}
            <span aria-hidden className="geo-marquee-star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
