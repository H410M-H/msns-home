import { type NextRequest, NextResponse } from "next/server";
import { isBearerAuthorized } from "~/lib/gallery-auth";
import { getAdmission, listAdmissions } from "~/lib/admissions";

export const dynamic = "force-dynamic";

/**
 * Admin list/fetch for persisted applications. Bearer secret from
 * ADMISSION_ADMIN_SECRET (falls back to GALLERY_API_SECRET), timing-safe.
 * List returns metadata only; ?id=MSN-ADM-... returns one application.
 */
export async function GET(request: NextRequest) {
  const secret =
    process.env.ADMISSION_ADMIN_SECRET ?? process.env.GALLERY_API_SECRET;
  if (!secret || !isBearerAuthorized(request, secret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = request.nextUrl.searchParams.get("id");
  try {
    if (id) {
      const application = await getAdmission(id);
      if (!application)
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json(
        { application },
        { headers: { "Cache-Control": "private, no-store" } },
      );
    }
    const applications = await listAdmissions();
    return NextResponse.json(
      { applications },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (error) {
    console.error("[admission] admin list failed:", error);
    return NextResponse.json({ error: "Failed to list" }, { status: 500 });
  }
}
