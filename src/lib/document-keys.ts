const ALLOWED_EXTENSIONS = new Set(["pdf", "jpg", "jpeg", "png", "webp"]);

/** Validate document slug segments: no traversal, allowlisted extensions only. */
export function validateDocumentSlug(slug: string[]): string[] | null {
  if (!slug.length || slug.length > 4) return null;
  const segments = slug.map((s) => {
    try {
      return decodeURIComponent(s);
    } catch {
      return "";
    }
  });
  for (const s of segments) {
    if (
      !s ||
      s === "." ||
      s === ".." ||
      s.includes("/") ||
      s.includes("\\") ||
      s.includes("\0") ||
      s.length > 200
    )
      return null;
  }
  const ext = segments[segments.length - 1]!.split(".").pop()?.toLowerCase();
  if (!ext || !ALLOWED_EXTENSIONS.has(ext)) return null;
  return segments;
}
