"use client";

/* eslint-disable @next/next/no-img-element -- admin preview only */
import { useState } from "react";
import { quiet } from "./ui";

/** A button that shows every saved picture; `onPick` receives the address of the chosen one. */
export default function Gallery({ current, onPick }: { current: string; onPick: (url: string) => void }) {
  const [photos, setPhotos] = useState<string[] | null>(null);
  const [status, setStatus] = useState("");

  async function toggle() {
    if (photos) return setPhotos(null);
    setStatus("Opening the gallery…");
    try {
      const response = await fetch("/api/gallery");
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      setPhotos(result.photos);
      setStatus("");
    } catch (error) {
      setStatus((error as Error).message || "The gallery could not be opened just now.");
    }
  }

  return (
    <>
      <button type="button" className={quiet} aria-expanded={photos !== null} onClick={toggle}>
        {photos ? "Close the gallery" : "Pick from gallery"}
      </button>
      <p role="status" className="w-full empty:hidden">{status}</p>
      {photos && (
        <ul className="grid max-h-96 w-full grid-cols-2 gap-2 overflow-y-auto rounded-lg border border-ink/30 p-2 sm:grid-cols-4">
          {photos.map((url, i) => (
            <li key={url}>
              <button
                type="button"
                aria-label={`Use picture ${i + 1}`}
                aria-pressed={url === current}
                className="block w-full cursor-pointer rounded-md border-4 border-transparent hover:border-tide aria-pressed:border-coral"
                onClick={() => {
                  onPick(url);
                  setPhotos(null);
                }}
              >
                <img src={url} alt="" loading="lazy" className="h-24 w-full rounded object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
