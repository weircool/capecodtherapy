import Image from "next/image";
import { getOrnaments } from "@/lib/content";
import { dividers, plants, type Ornament, type Plant } from "@/lib/ornaments";

const widths = {
  small: "w-24 md:w-[12vw] md:max-w-[192px]",
  medium: "w-28 md:w-[15vw] md:max-w-[240px]",
  large: "w-32 md:w-[20vw] md:max-w-[310px]",
};
const grounds = { foam: "bg-foam text-ink", white: "bg-white text-ink", tide: "bg-tide/30 text-ink", dune: "bg-dune text-foam" };

function Corner({ name, size, side, className }: { name: Plant; size: Ornament["leftSize"]; side: "left" | "right"; className: string }) {
  const plant = plants[name];
  const shift = side === "left" ? -plant.tuck : plant.tuck;
  return (
    <Image
      src={plant.src}
      alt=""
      width={plant.width}
      height={plant.height}
      sizes="(min-width: 768px) 310px, 128px"
      className={`pointer-events-none absolute h-auto ${widths[size]} ${side === "left" ? "left-0" : "right-0"} ${className}`}
      style={{ transform: `translateX(${shift}%)${plant.side === side ? "" : " scaleX(-1)"}` }}
    />
  );
}

/** A page section with whatever background and plants were chosen for it in the admin. */
export default async function Decorated({
  spot,
  base,
  className = "",
  as: Tag = "section",
  id,
  children,
}: {
  spot: string;
  /** Classes for the section's designed background, used unless another is chosen. */
  base?: string;
  className?: string;
  as?: "section" | "div";
  id?: string;
  children: React.ReactNode;
}) {
  const { background, left, leftSize, right, rightSize, divider } = (await getOrnaments())[spot];
  const planted = left || right;
  return (
    <Tag id={id} className={`relative overflow-hidden ${background ? grounds[background] : (base ?? "")} ${className}`}>
      {divider && (
        <Image
          src={dividers[divider].src}
          alt=""
          width={dividers[divider].width}
          height={dividers[divider].height}
          sizes="(min-width: 768px) 800px, 100vw"
          className={`pointer-events-none mx-auto h-auto w-full px-6 ${divider === "vine" ? "max-w-4xl pt-4" : "max-w-xl pt-6"}`}
        />
      )}
      {/* Text stays above the plants; the extra phone padding keeps them clear of it. */}
      <div className={`relative z-10 ${planted ? "max-md:pb-28" : ""}`}>{children}</div>
      {left && <Corner name={left} size={leftSize} side="left" className="-bottom-4" />}
      {right && <Corner name={right} size={rightSize} side="right" className="-bottom-4" />}
    </Tag>
  );
}

/** Plants framing the top banner, above the photo. */
export async function HeroPlants() {
  const { left, leftSize, right, rightSize } = (await getOrnaments())["home.hero"];
  return (
    <>
      {left && <Corner name={left} size={leftSize} side="left" className="bottom-0 z-20 hidden md:block" />}
      {right && <Corner name={right} size={rightSize} side="right" className="bottom-4 z-20 md:bottom-0" />}
    </>
  );
}

/** A garland tucked under snapshot photos, when chosen for the section. */
export async function Garland({ spot, className = "", children }: { spot: string; className?: string; children: React.ReactNode }) {
  const { garland } = (await getOrnaments())[spot];
  if (!garland) return <div className={className}>{children}</div>;
  const art = dividers.garland;
  return (
    // Room below the photos, so the garland frames them without covering faces.
    <div className={`relative pb-[22%] ${className}`}>
      {children}
      <Image
        src={art.src}
        alt=""
        width={art.width}
        height={art.height}
        sizes="(min-width: 768px) 600px, 100vw"
        className="pointer-events-none absolute inset-x-[-6%] bottom-0 z-10 h-auto w-[112%] max-w-none"
      />
    </div>
  );
}
