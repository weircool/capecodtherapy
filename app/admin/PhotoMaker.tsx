"use client";

/* eslint-disable @next/next/no-img-element -- admin preview only */
import { useState } from "react";
import { input, quiet } from "./ui";

const styles = {
  photo: [
    "Photograph",
    "Natural, warm photograph set on Cape Cod: soft morning or evening light, calm muted colors, gentle depth of field. If people appear, show them from behind or at a distance, unposed. No text, lettering, logos or watermarks.",
  ],
  watercolor: [
    "Watercolor painting",
    "Hand-painted watercolor and ink illustration with soft washes in sea blues, marsh greens and sunset coral, with open space. Cape Cod coastal setting. No text, lettering, logos or watermarks.",
  ],
} as const;

const shapes = { "1536x1024": "Wide", "1024x1536": "Tall", "1024x1024": "Square" };

/** Describe a picture, check and edit the full prompt, then generate. `onPick` receives the chosen picture. */
export default function PhotoMaker({ onPick }: { onPick: (file: File) => Promise<void> }) {
  const [idea, setIdea] = useState("");
  const [style, setStyle] = useState<keyof typeof styles>("photo");
  const [size, setSize] = useState<keyof typeof shapes>("1536x1024");
  const [prompt, setPrompt] = useState<string | null>(null);
  const [suggestion, setSuggestion] = useState("");
  const [image, setImage] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  const compose = () => {
    if (!idea.trim()) return setStatus("Say what the picture should show.");
    setPrompt(`${idea.trim().replace(/\.+$/, "")}. ${styles[style][1]}`);
    setStatus("Nothing has been made yet. Change any words, then press Generate.");
  };

  /** Claude rewrites what is there. It only replaces the prompt once Erin accepts it. */
  async function assist() {
    const description = prompt?.trim() || idea.trim();
    if (!description) return setStatus("Say what the picture should show.");
    setBusy(true);
    setStatus("Claude is writing a prompt…");
    try {
      const response = await fetch("/api/image-prompt", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ description, style: styles[style][0], shape: shapes[size] }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      setSuggestion(result.prompt);
      setStatus("Read Claude's version, then choose whether to use it.");
    } catch (error) {
      setStatus((error as Error).message || "Claude could not answer just now.");
    }
    setBusy(false);
  }

  async function generate() {
    setBusy(true);
    setStatus("Making the picture. This can take up to a minute…");
    try {
      const response = await fetch("/api/generate-photo", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ prompt, size }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      setImage(`data:image/jpeg;base64,${result.image}`);
      setStatus("");
    } catch (error) {
      setStatus((error as Error).message || "The picture could not be made just now.");
    }
    setBusy(false);
  }

  async function accept() {
    setBusy(true);
    const blob = await (await fetch(image)).blob();
    await onPick(new File([blob], `${idea.slice(0, 40) || "picture"}.jpg`, { type: "image/jpeg" }));
    setImage("");
    setBusy(false);
  }

  return (
    <details className="mt-3 rounded-lg border border-ink/30 p-3">
      <summary className="cursor-pointer font-semibold">Or make a new picture with AI</summary>
      <div className="mt-3 grid gap-3">
        <label>
          What should it show?
          <input
            className={input}
            value={idea}
            placeholder="Marsh grass and a wooden walkway at sunrise"
            onChange={(e) => setIdea(e.target.value)}
            onKeyDown={(e) => {
              // Enter would otherwise save the whole page.
              if (e.key === "Enter") {
                e.preventDefault();
                compose();
              }
            }}
          />
        </label>
        <div className="flex flex-wrap gap-3">
          <label>
            Style
            <select className={input} value={style} onChange={(e) => setStyle(e.target.value as keyof typeof styles)}>
              {Object.entries(styles).map(([key, [label]]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </label>
          <label>
            Shape
            <select className={input} value={size} onChange={(e) => setSize(e.target.value as keyof typeof shapes)}>
              {Object.entries(shapes).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" className={quiet} disabled={busy} onClick={compose}>
            {prompt === null ? "Show the prompt" : "Rewrite the prompt from the above"}
          </button>
          <button type="button" className={quiet} disabled={busy} onClick={assist}>
            Claude assist image prompt
          </button>
        </div>
        {suggestion && (
          <div className="rounded-lg bg-tide/30 p-3">
            <p className="font-semibold">Claude suggests</p>
            <p className="my-2 whitespace-pre-wrap">{suggestion}</p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className={quiet}
                onClick={() => {
                  setPrompt(suggestion);
                  setSuggestion("");
                  setStatus("Change any words, then press Generate.");
                }}
              >
                Use this prompt
              </button>
              <button type="button" className={quiet} onClick={() => { setSuggestion(""); setStatus(""); }}>
                No thanks
              </button>
            </div>
          </div>
        )}
        {prompt !== null && (
          <>
            <label>
              Prompt that will be sent
              <textarea className={input} rows={5} maxLength={4000} value={prompt} onChange={(e) => setPrompt(e.target.value)} />
            </label>
            <p className="text-sm">The prompt is sent to OpenAI. Never include anything about a client.</p>
            <div>
              <button type="button" className={quiet} disabled={busy || !prompt.trim()} onClick={generate}>
                {image ? "Generate another" : "Generate"}
              </button>
            </div>
          </>
        )}
        <p role="status">{status}</p>
        {image && (
          <>
            <img src={image} alt="The new picture" className="max-h-96 rounded-lg" />
            <div>
              <button type="button" className={quiet} disabled={busy} onClick={accept}>Use this picture</button>
            </div>
          </>
        )}
      </div>
    </details>
  );
}
