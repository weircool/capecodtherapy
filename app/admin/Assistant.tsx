"use client";

import { useRef, useState } from "react";
import { button, card, input, quiet } from "./ui";

const quick = [
  ["Draft it", "Write a first draft of this article from the title and summary, about 500 words."],
  ["Plainer", "Rewrite the article in plainer, warmer language. Keep the meaning and the headings."],
  ["Shorter", "Make the article about a third shorter without losing the main points."],
  ["Check it", "Do not rewrite. List any claims that need a source, or that could be read as advice or a promise."],
  ["Title ideas", "Suggest five titles and a two-sentence summary."],
];

export default function Assistant() {
  const box = useRef<HTMLDivElement>(null);
  const abort = useRef<AbortController | null>(null);
  const [instruction, setInstruction] = useState("");
  const [answer, setAnswer] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [previous, setPrevious] = useState<string | null>(null);

  const field = (name: string) => box.current?.closest("form")?.elements.namedItem(name) as HTMLInputElement | null;

  async function ask(text: string) {
    if (!text.trim() || busy) return;
    setBusy(true);
    setAnswer("");
    setNote("Claude is writing…");
    abort.current = new AbortController();
    try {
      const response = await fetch("/api/assist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        signal: abort.current.signal,
        body: JSON.stringify({
          instruction: text,
          title: field("title")?.value,
          excerpt: field("excerpt")?.value,
          body: field("body")?.value,
        }),
      });
      if (!response.ok || !response.body) {
        setNote((await response.json().catch(() => null))?.error ?? "That did not work.");
        return;
      }
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let buffer = "";
      let finished = false;
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        const lines = (buffer + value).split("\n");
        buffer = lines.pop()!;
        for (const line of lines) {
          const data = JSON.parse(line);
          if (data.text) setAnswer((current) => current + data.text);
          if (data.error) setNote(data.error);
          if (data.done) {
            finished = true;
            setNote(
              data.stopReason === "refusal"
                ? "Claude declined this request. Try asking another way."
                : data.stopReason === "max_tokens"
                  ? "The answer was cut off because it got too long."
                  : "Read it through before using it.",
            );
          }
        }
      }
      if (!finished) setNote((current) => (current === "Claude is writing…" ? "The answer stopped early." : current));
    } catch (error) {
      setNote((error as Error).name === "AbortError" ? "Stopped." : "The connection dropped.");
    } finally {
      setBusy(false);
    }
  }

  function put(mode: "replace" | "append") {
    const body = field("body");
    if (!body) return;
    setPrevious(body.value);
    body.value = mode === "append" && body.value.trim() ? `${body.value.trimEnd()}\n\n${answer}` : answer;
    setNote("Added to the article. Press Save to keep it.");
  }

  return (
    <div ref={box} className={`${card} grid gap-3 border border-tide`}>
      <h2 className="text-xl!">Ask Claude</h2>
      <p className="text-sm">
        What you type here is sent to Anthropic. Never include anything about a client.
      </p>
      <div className="flex flex-wrap gap-2">
        {quick.map(([label, text]) => (
          <button key={label} type="button" className={quiet} disabled={busy} onClick={() => ask(text)}>
            {label}
          </button>
        ))}
      </div>
      <label>
        Or say what you want
        <textarea className={input} rows={2} value={instruction} onChange={(e) => setInstruction(e.target.value)} />
      </label>
      <div className="flex flex-wrap gap-3">
        <button type="button" className={button} disabled={busy || !instruction.trim()} onClick={() => ask(instruction)}>
          Ask
        </button>
        {busy && (
          <button type="button" className={quiet} onClick={() => abort.current?.abort()}>
            Stop
          </button>
        )}
      </div>
      <p role="status" className="font-semibold">{note}</p>
      {answer && (
        <>
          <div className="max-h-96 overflow-y-auto whitespace-pre-wrap rounded-lg border border-tide p-3" data-answer>
            {answer}
          </div>
          {!busy && (
            <div className="flex flex-wrap gap-3">
              <button type="button" className={quiet} onClick={() => put("replace")}>Replace article</button>
              <button type="button" className={quiet} onClick={() => put("append")}>Add to end</button>
              {previous !== null && (
                <button
                  type="button"
                  className={quiet}
                  onClick={() => {
                    const body = field("body");
                    if (body) body.value = previous;
                    setPrevious(null);
                    setNote("Put back.");
                  }}
                >
                  Undo
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
