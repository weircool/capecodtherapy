import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { query } from "@/lib/db";

// Each picture costs money, so there is a ceiling per day for the whole practice.
const DAILY_LIMIT = 20;

const SIZES = ["1536x1024", "1024x1536", "1024x1024"];

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return fail("Please sign in again.", 401);
  if (!process.env.OPENAI_API_KEY) return fail("Picture making is not set up yet. Add OPENAI_API_KEY in Vercel.", 503);

  const input = await request.json().catch(() => ({}));
  const prompt = typeof input.prompt === "string" ? input.prompt.trim().slice(0, 4000) : "";
  if (!prompt) return fail("Describe the picture first.", 400);
  const size = SIZES.includes(input.size) ? input.size : SIZES[0];

  // Recorded before the call, so parallel requests cannot slip past the limit.
  const [{ count }] = await query<{ count: string }>(
    `with added as (insert into image_requests (user_id) values ($1) returning 1)
     select count(*) from image_requests where created_at > now() - interval '24 hours'`,
    [session.user.id],
  );
  if (Number(count) >= DAILY_LIMIT) return fail("Today's limit for pictures is used up. Try again tomorrow.", 429);

  try {
    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: { authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({
        model: "gpt-image-2.5-flare",
        prompt,
        size,
        quality: "medium",
        output_format: "jpeg",
        output_compression: 85,
      }),
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(240_000)]),
    });
    const result = await response.json();
    if (!response.ok) {
      console.error("generate photo failed", response.status, result.error?.code, result.error?.message);
      return fail(
        result.error?.code === "moderation_blocked"
          ? "That description was turned down by the safety check. Try different words."
          : response.status === 401
            ? "The OpenAI key was not accepted."
            : response.status === 429
              ? "The picture service is busy or out of credit. Try again later."
              : "The picture could not be made just now.",
        502,
      );
    }
    return Response.json({ image: result.data[0].b64_json });
  } catch (error) {
    console.error("generate photo failed", error);
    return fail("The picture could not be made just now.", 502);
  }
}
