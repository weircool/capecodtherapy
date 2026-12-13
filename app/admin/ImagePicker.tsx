"use client";

/* eslint-disable @next/next/no-img-element -- admin preview only */
import { upload } from "@vercel/blob/client";
import { useState } from "react";
import Gallery from "./Gallery";
import PhotoMaker from "./PhotoMaker";
import { quiet } from "./ui";

/** Shrinks the photo in the browser first, which also removes location data from phone photos. */
async function shrink(file: File) {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Could not read that image."))), "image/jpeg", 0.85),
  );
}

export default function ImagePicker({ name, value, generate }: { name: string; value: string; generate?: boolean }) {
  const [url, setUrl] = useState(value);
  const [status, setStatus] = useState("");

  async function pick(file?: File) {
    if (!file) return;
    setStatus("Uploading…");
    try {
      const base = file.name.replace(/\.[^.]+$/, "").replace(/[^\w-]+/g, "-") || "photo";
      const blob = await upload(`photos/${base}.jpg`, await shrink(file), {
        access: "public",
        handleUploadUrl: "/api/upload",
        contentType: "image/jpeg",
      });
      setUrl(blob.url);
      setStatus("Uploaded. Press Save to use it.");
    } catch (error) {
      setStatus(`Upload failed: ${(error as Error).message}`);
    }
  }

  return (
    <div>
      {url && <img src={url} alt="" className="mb-2 h-32 rounded-lg object-cover" />}
      <input type="hidden" name={name} value={url} />
      <div className="flex flex-wrap items-center gap-3">
        {/* The browser's own "Choose File" button is hidden so there is only one, but stays reachable by keyboard. */}
        <label className={`${quiet} inline-block focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink`}>
          Choose a photo
          <input type="file" accept="image/*" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
        </label>
        <Gallery
          current={url}
          onPick={(picked) => {
            setUrl(picked);
            setStatus("Picked. Check the description still fits, then press Save.");
          }}
        />
      </div>
      <p role="status" className="mt-1">{status}</p>
      {generate && <PhotoMaker onPick={pick} />}
    </div>
  );
}
