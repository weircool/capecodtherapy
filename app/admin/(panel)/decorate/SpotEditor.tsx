"use client";

import Image from "next/image";
import { useState } from "react";
import { backgrounds, dividers, plants, sizes, type Ornament } from "@/lib/ornaments";
import { card, input } from "../../ui";

const grounds = { foam: "bg-foam", white: "bg-white", tide: "bg-tide/30", dune: "bg-dune", photo: "bg-[url(/images/ai-sunset.png)] bg-cover" };
const previewWidth = { small: "w-[11%]", medium: "w-[15%]", large: "w-[20%]" };

export default function SpotEditor({ id, label, base, photos, saved }: { id: string; label: string; base: string; photos: boolean; saved: Ornament }) {
  const [value, setValue] = useState(saved);
  const hero = base === "photo";
  const ground = (value.background || base || "foam") as keyof typeof grounds;

  const select = (field: keyof Ornament, text: string, options: [string, string][]) => (
    <label>
      {text}
      <select className={input} name={`${id}.${field}`} value={String(value[field])} onChange={(e) => setValue({ ...value, [field]: e.target.value })}>
        {options.map(([key, name]) => (
          <option key={key} value={key}>{name}</option>
        ))}
      </select>
    </label>
  );

  const corner = (side: "left" | "right") => {
    const name = value[side];
    if (!name) return null;
    const plant = plants[name];
    return (
      <Image
        src={plant.src}
        alt=""
        width={plant.width}
        height={plant.height}
        sizes="140px"
        className={`absolute bottom-0 h-auto ${previewWidth[value[`${side}Size`]]} ${side === "left" ? "left-0" : "right-0"}`}
        style={{ transform: `translateX(${side === "left" ? -plant.tuck : plant.tuck}%)${plant.side === side ? "" : " scaleX(-1)"}` }}
      />
    );
  };

  const plantOptions: [string, string][] = [["", "None"], ...Object.entries(plants).map(([key, p]) => [key, p.label] as [string, string])];
  const sizeOptions = Object.entries(sizes) as [string, string][];

  return (
    <fieldset className={`${card} grid gap-3 sm:grid-cols-2`}>
      <legend className="float-left w-full font-serif text-xl font-bold">{label}</legend>

      {/* A rough picture of the section, so choices can be tried before saving. */}
      <div className={`relative aspect-[16/6] overflow-hidden rounded-xl border border-ink/20 sm:col-span-2 ${grounds[ground]}`}>
        {value.divider && (
          <Image src={dividers[value.divider].src} alt="" width={dividers[value.divider].width} height={dividers[value.divider].height} sizes="400px" className={`mx-auto h-auto pt-1 ${value.divider === "vine" ? "w-3/4" : "w-2/5"}`} />
        )}
        <div aria-hidden="true" className={`absolute left-1/4 top-[38%] grid w-1/2 gap-2 ${ground === "dune" ? "text-foam" : "text-ink"}`}>
          <span className="h-2.5 w-2/3 rounded bg-current opacity-60" />
          <span className="h-1.5 rounded bg-current opacity-30" />
          <span className="h-1.5 w-5/6 rounded bg-current opacity-30" />
        </div>
        {value.garland && (
          <Image src={dividers.garland.src} alt="" width={dividers.garland.width} height={dividers.garland.height} sizes="300px" className="absolute bottom-0 left-[30%] h-auto w-2/5" />
        )}
        {corner("left")}
        {corner("right")}
      </div>

      {select("left", "Left corner", plantOptions)}
      {select("leftSize", "Left size", sizeOptions)}
      {select("right", "Right corner", plantOptions)}
      {select("rightSize", "Right size", sizeOptions)}
      {!hero && select("divider", "Across the top", [["", "Nothing"], ...Object.entries(dividers).map(([key, d]) => [key, d.label] as [string, string])])}
      {!hero && select("background", "Background", Object.entries(backgrounds) as [string, string][])}
      {photos && (
        <label className="flex items-center gap-2 sm:col-span-2">
          <input type="checkbox" name={`${id}.garland`} checked={value.garland} onChange={(e) => setValue({ ...value, garland: e.target.checked })} />
          Flower garland under the photos
        </label>
      )}
      {hero && <p className="text-sm sm:col-span-2">The banner keeps its photo (change it under Photos). The left plant is hidden on phones so the headline stays clear.</p>}
    </fieldset>
  );
}
