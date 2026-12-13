import Anthropic from "@anthropic-ai/sdk";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { query } from "@/lib/db";

// Shares the daily ceiling with the article assistant: both bill the same Claude key.
const DAILY_LIMIT = 40;

const SYSTEM = `You write prompts for an image generation model, for the website of Cape Cod Family Therapy, an online therapy practice in Massachusetts. Erin, the therapist, describes a picture in their own words, and you turn that into a professional prompt.

Keep what Erin asked for: their subject, and anything they said about mood, color, place or time of day. Fill in what a skilled art director would add: composition and where the eye goes, viewpoint, light, palette, texture, depth, and the medium (for a photograph, lens and focus). Leave calm open space, since the picture may be cropped on a website.

The pictures should feel warm, calm and hopeful. People, if any, are shown from behind or at a distance and unposed, so that nobody looks like an identifiable client. The picture has no text, lettering, logos or watermarks.

Reply with the prompt only, as one paragraph of 60 to 120 words.`;

const fail = (error: string, status: number) => Response.json({ error }, { status });
const clip = (value: unknown, max: number) => (typeof value === "string" ? value.slice(0, max).trim() : "");

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return fail("Please sign in again.", 401);
  if (!process.env.ANTHROPIC_API_KEY) return fail("Claude is not set up yet. Add ANTHROPIC_API_KEY in Vercel.", 503);

  const input = await request.json().catch(() => ({}));
  const description = clip(input.description, 4000);
  if (!description) return fail("Say what the picture should show.", 400);

  // Recorded before the call, so parallel requests cannot slip past the limit.
  const [{ count }] = await query<{ count: string }>(
    `with added as (insert into assist_requests (user_id) values ($1) returning 1)
     select count(*) from assist_requests where created_at > now() - interval '24 hours'`,
    [session.user.id],
  );
  if (Number(count) >= DAILY_LIMIT) return fail("Today's limit for Claude is used up. Try again tomorrow.", 429);

  try {
    const message = await new Anthropic().beta.messages.create(
      {
        model: "claude-opus-5-5",
        max_tokens: 4000,
        output_config: { effort: "low" },
        // If a safety check declines the request, the API retries it on another model.
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        system: SYSTEM,
        messages: [
          {
            role: "user",
            content: `Style: ${clip(input.style, 100)}\nShape: ${clip(input.shape, 100)}\nWhat Erin wrote:\n${description}`,
          },
        ],
      },
      { signal: request.signal },
    );
    const prompt = message.content
      .flatMap((block) => (block.type === "text" ? [block.text] : []))
      .join("")
      .trim();
    if (message.stop_reason !== "end_turn" || !prompt) return fail("Claude could not write a prompt for that. Try different words.", 502);
    return Response.json({ prompt });
  } catch (error) {
    console.error("image prompt failed", error);
    return fail(
      error instanceof Anthropic.AuthenticationError
        ? "The API key was not accepted."
        : error instanceof Anthropic.RateLimitError
          ? "Claude is busy. Wait a minute and try again."
          : "Claude could not answer just now.",
      502,
    );
  }
}
