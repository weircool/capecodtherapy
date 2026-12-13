import { list } from "@vercel/blob";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

// The photos that came with the site. The plant artwork is left out; Decorate handles that.
const originals = ["ai-sunset.png", "ai-path.png", "ai-wade.png", "dunes.jpg", "shoulders.jpg", "wading.jpg", "tree.jpg", "erin.jpg"];

/** Every picture a signed-in admin can reuse: uploads newest first, then the originals. */
export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return Response.json({ error: "Please sign in again." }, { status: 401 });
  try {
    const { blobs } = await list({ prefix: "photos/", limit: 1000 });
    const uploads = blobs.sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime()).map((blob) => blob.url);
    return Response.json(
      { photos: [...uploads, ...originals.map((name) => `/images/${name}`)] },
      { headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    console.error("gallery failed", error);
    return Response.json({ error: "The gallery could not be opened just now." }, { status: 502 });
  }
}
