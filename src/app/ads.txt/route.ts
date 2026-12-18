import { NextResponse } from "next/server";

/**
 * Serves ads.txt strictly from verified environment publisher credentials.
 * Returns 404 until an authorized Google AdSense Publisher ID is configured.
 */
export async function GET() {
  const pubId =
    process.env.ADSENSE_PUBLISHER_ID?.trim() ||
    process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID?.trim();

  if (!pubId) {
    return new NextResponse(
      "ads.txt is disabled until a valid ADSENSE_PUBLISHER_ID is configured.",
      {
        status: 404,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      }
    );
  }

  const normalizedPubId = pubId.startsWith("pub-") ? pubId : `pub-${pubId}`;
  const body = `google.com, ${normalizedPubId}, DIRECT, f08c47fec0942fa0\n`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
