import { NextResponse } from "next/server";
import { isInlineMediaType, isPublicMediaKey } from "~/lib/media-keys";

/**
 * Stream public media from the R2 custom domain through this origin.
 * Redirecting instead breaks WebGL gallery textures (cross-origin, no CORS
 * on the media domain) and next/image optimisation in some paths.
 */
export async function streamFromMediaDomain(
  key: string,
  rangeHeader?: string,
): Promise<NextResponse | null> {
  if (!isPublicMediaKey(key)) return null;
  const mediaUrl = new URL(
    key.split("/").map(encodeURIComponent).join("/"),
    "https://media.msns.edu.pk/",
  );
  try {
    const upstream = await fetch(mediaUrl, {
      headers: rangeHeader ? { Range: rangeHeader } : undefined,
      cache: "no-store",
    });
    if (!upstream.ok || !upstream.body) return null;
    const headers = new Headers();
    const contentType = upstream.headers.get("content-type") ?? undefined;
    if (isInlineMediaType(contentType)) {
      headers.set("Content-Type", contentType!);
    } else {
      headers.set("Content-Type", "application/octet-stream");
      headers.set("Content-Disposition", "attachment");
    }
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Accept-Ranges", "bytes");
    const length = upstream.headers.get("content-length");
    if (length) headers.set("Content-Length", length);
    const range = upstream.headers.get("content-range");
    if (range) headers.set("Content-Range", range);
    headers.set("Cache-Control", "public, max-age=31536000, immutable");
    return new NextResponse(upstream.body, {
      status: upstream.status === 206 ? 206 : 200,
      headers,
    });
  } catch {
    return null;
  }
}
