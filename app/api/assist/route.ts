import Anthropic from "@anthropic-ai/sdk";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { query } from "@/lib/db";

// Each request costs money, so there is a ceiling per day for the whole practice.
const DAILY_LIMIT = 40;

const SYSTEM = `You help Erin Aylmer, MS, MMFT, write articles for the website of Cape Cod Family Therapy, which offers couples, family, child and individual therapy online throughout Massachusetts. Erin reads and edits everything before it is published.

Readers are adults going through a hard time. Write warmly and plainly, in short paragraphs, without jargon or sales language.

Because this is published under a therapist's name:
- Give general information, not advice about a particular person or family.
- Do not invent statistics, studies, quotations, client stories or credentials. If a claim would need a source, say so in square brackets so Erin can check it, for example [needs a source].
- Do not describe Erin or the practice as licensed, and do not promise outcomes.
- Where a topic touches on danger or crisis, say to call or text 988, or 911 in an emergency.

The editor supports blank lines between paragraphs, "## " headings, and "- " lists. Use nothing else.

When asked to write or revise the article, reply with the article text only, with no introduction or closing remarks, so it can be placed straight into the editor. Do not repeat the title as a heading. When asked for something else, such as title ideas or a summary, reply with just that.`;

const clip = (value: unknown, max: number) => (typeof value === "string" ? value.slice(0, max) : "");

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return Response.json({ error: "Please sign in again." }, { status: 401 });
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ error: "Claude is not set up yet. Add ANTHROPIC_API_KEY in Vercel." }, { status: 503 });
  }

  const input = await request.json().catch(() => ({}));
  const instruction = clip(input.instruction, 4000).trim();
  if (!instruction) return Response.json({ error: "Say what you would like help with." }, { status: 400 });

  // Recorded before the call, so parallel requests cannot slip past the limit.
  const [{ count }] = await query<{ count: string }>(
    `with added as (insert into assist_requests (user_id) values ($1) returning 1)
     select count(*) from assist_requests where created_at > now() - interval '24 hours'`,
    [session.user.id],
  );
  if (Number(count) >= DAILY_LIMIT) {
    return Response.json({ error: "Today's limit for Claude is used up. Try again tomorrow." }, { status: 429 });
  }

  const article = [
    `<title>${clip(input.title, 300)}</title>`,
    `<summary>${clip(input.excerpt, 1000)}</summary>`,
    `<article>\n${clip(input.body, 40000)}\n</article>`,
  ].join("\n");

  const client = new Anthropic();
  const stream = client.beta.messages.stream(
    {
      model: "claude-opus-5-5",
      max_tokens: 16000,
      output_config: { effort: "medium" },
      // If a safety check declines the request, the API retries it on another model.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: SYSTEM,
      messages: [{ role: "user", content: `The article as it stands:\n${article}\n\nRequest: ${instruction}` }],
    },
    { signal: request.signal },
  );

  // One JSON object per line: {text}, then {done, stopReason} or {error}.
  const encoder = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      const send = (data: object) => controller.enqueue(encoder.encode(JSON.stringify(data) + "\n"));
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") send({ text: event.delta.text });
        }
        const message = await stream.finalMessage();
        send({ done: true, stopReason: message.stop_reason });
      } catch (error) {
        if (request.signal.aborted) return;
        console.error("assist failed", error);
        send({
          error:
            error instanceof Anthropic.AuthenticationError
              ? "The API key was not accepted."
              : error instanceof Anthropic.RateLimitError
                ? "Claude is busy. Wait a minute and try again."
                : "Claude could not answer just now.",
        });
      }
      controller.close();
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body, { headers: { "content-type": "application/x-ndjson", "cache-control": "no-store" } });
}
