import { NextResponse } from "next/server";
import { findImageByFilename, getFromS3 } from "~/lib/s3";
import { isInlineMediaType, isPublicMediaKey } from "~/lib/media-keys";
import { streamFromMediaDomain } from "~/lib/media-fallback";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ filename: string }> },
) {
  const { filename } = await params;
  if (!filename) {
    return new NextResponse("Filename is required", { status: 400 });
  }
  if (!/^[A-Za-z0-9._-]{1,200}$/.test(filename)) {
    return new NextResponse("Invalid filename", { status: 400 });
  }

  let key: string | null = null;
  try {
    key = await findImageByFilename(filename);
    if (!key) {
      return new NextResponse("Image not found", { status: 404 });
    }

    const response = await getFromS3(key);

    if (!response.Body) {
      return new NextResponse("Image not found", { status: 404 });
    }

    const stream = response.Body.transformToWebStream();

    const headers = new Headers();
    if (isInlineMediaType(response.ContentType)) {
      headers.set("Content-Type", response.ContentType!);
    } else {
      headers.set("Content-Type", "application/octet-stream");
      headers.set("Content-Disposition", "attachment");
    }
    headers.set("X-Content-Type-Options", "nosniff");
    if (response.ContentLength)
      headers.set("Content-Length", response.ContentLength.toString());
    // The filename -> key mapping can change when the gallery is reorganised,
    // so cache for a day rather than pinning the result for a year.
    headers.set(
      "Cache-Control",
      "public, max-age=86400, stale-while-revalidate=604800",
    );

    return new NextResponse(stream, { headers });
  } catch (error) {
    console.error(`Error resolving image ${filename}:`, error);
    // Without R2 credentials getFromS3 fails even though the object is
    // public on the media domain; stream it same-origin instead of 500.
    if (key && isPublicMediaKey(key)) {
      const streamed = await streamFromMediaDomain(key);
      if (streamed) return streamed;
    }
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
