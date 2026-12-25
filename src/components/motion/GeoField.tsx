"use client";

/**
 * Fixed geometric field behind every page: shield-green/gold rings, a wire
 * cube, triangles and dots drifting in 3D, parallaxed by --mx/--my which
 * MotionEnhancer sets from the pointer. Pure CSS transforms, pointer-events
 * none, hidden from AT, frozen under prefers-reduced-motion (globals.css).
 */
export function GeoField() {
  return (
    <div aria-hidden className="geo-field">
      <span className="geo-shape geo-ring geo-a" />
      <span className="geo-shape geo-ring geo-b" />
      <span className="geo-shape geo-cube geo-c">
        <i /><i /><i /><i /><i /><i />
      </span>
      <span className="geo-shape geo-tri geo-d" />
      <span className="geo-shape geo-tri geo-e" />
      <span className="geo-shape geo-dot geo-f" />
      <span className="geo-shape geo-dot geo-g" />
      <span className="geo-shape geo-shield geo-h" />
      <span className="geo-shape geo-plus geo-i" />
      <span className="geo-shape geo-plus geo-j" />
    </div>
  );
}
