/**
 * Plant artwork that can be placed around each section of the site.
 * Used by the pages and by the Decorate screen in the admin.
 */

/** `side` is the edge the plant grows from, so it can be mirrored for the other one. `tuck` hides that % off the edge. */
export const plants = {
  grass: { label: "Beach grass", src: "/images/grass.png", width: 1024, height: 1536, side: "left", tuck: 29 },
  rose: { label: "Rosa rugosa with grass", src: "/images/rose.png", width: 1024, height: 1536, side: "right", tuck: 10 },
  blossom: { label: "Rosa rugosa blossoms", src: "/images/plants/blossom.webp", width: 839, height: 1433, side: "left", tuck: 4 },
  rosehips: { label: "Rose hips", src: "/images/plants/rosehips.webp", width: 1019, height: 1344, side: "left", tuck: 4 },
  plum: { label: "Beach plum", src: "/images/plum.png", width: 1024, height: 1536, side: "left", tuck: 33 },
  blueberry: { label: "Blueberries", src: "/images/plants/blueberry.webp", width: 1008, height: 1458, side: "left", tuck: 4 },
  cranberry: { label: "Cranberries", src: "/images/plants/cranberry.webp", width: 992, height: 1424, side: "left", tuck: 4 },
  sealavender: { label: "Sea lavender", src: "/images/plants/sealavender.webp", width: 1000, height: 1487, side: "left", tuck: 4 },
} as const;

export const dividers = {
  vine: { label: "Root vine", src: "/images/plants/vine.webp", width: 1536, height: 251 },
  garland: { label: "Flower garland", src: "/images/plants/garland.webp", width: 1536, height: 818 },
} as const;

export const sizes = { small: "Small", medium: "Medium", large: "Large" } as const;
export const backgrounds = { "": "As designed", foam: "Cream", white: "White", tide: "Sea glass", dune: "Dark green" } as const;

export type Plant = keyof typeof plants;
export type Ornament = {
  background: keyof typeof backgrounds;
  left: Plant | "";
  leftSize: keyof typeof sizes;
  right: Plant | "";
  rightSize: keyof typeof sizes;
  divider: keyof typeof dividers | "";
  garland: boolean;
};

const none: Ornament = { background: "", left: "", leftSize: "small", right: "", rightSize: "small", divider: "", garland: false };

type Spot = {
  id: string;
  label: string;
  /** Background the design gives this section, shown in the admin preview. */
  base: keyof typeof backgrounds | "photo";
  /** The section has snapshot photos that a garland can sit under. */
  photos?: boolean;
  start?: Partial<Ornament>;
};

const servicePage = (slug: string, label: string) => ({
  label,
  path: `/${slug}`,
  spots: [
    { id: `${slug}.intro`, label: "Main text", base: "foam" },
    { id: `${slug}.reach`, label: "Reach out band", base: "dune" },
    { id: `${slug}.other`, label: "Other services list", base: "foam" },
  ] as Spot[],
});

export const decoratedPages: Record<string, { label: string; path: string; spots: Spot[] }> = {
  home: {
    label: "Home",
    path: "/",
    spots: [
      { id: "home.hero", label: "Top banner", base: "photo", start: { left: "plum", leftSize: "medium", right: "rose", rightSize: "large" } },
      { id: "home.mission", label: "Family unity", base: "dune", photos: true, start: { left: "grass", right: "grass" } },
      { id: "home.about", label: "About", base: "foam", photos: true },
      { id: "home.why", label: "Why family therapy", base: "white", photos: true },
      { id: "home.stories", label: "Testimonials", base: "foam" },
      { id: "home.contact", label: "Contact form", base: "tide" },
    ],
  },
  "couples-therapy": servicePage("couples-therapy", "Couples Therapy"),
  "child-therapy": servicePage("child-therapy", "Child Therapy"),
  "family-therapy": servicePage("family-therapy", "Family Therapy"),
  "individual-therapy": servicePage("individual-therapy", "Individual Therapy"),
  blog: {
    label: "Articles",
    path: "/blog",
    spots: [
      { id: "blog.list", label: "List of articles", base: "foam" },
      { id: "blog.post", label: "Each article", base: "foam" },
    ],
  },
};

export const ornamentDefaults: Record<string, Ornament> = Object.fromEntries(
  Object.values(decoratedPages).flatMap((page) => page.spots.map((spot) => [spot.id, { ...none, ...spot.start }])),
);

/** Keeps only known choices, so nothing unexpected is saved or rendered. */
export function cleanOrnament(value: Partial<Record<keyof Ornament, unknown>>, fallback: Ornament): Ornament {
  const choice = <T extends string>(allowed: object, v: unknown, otherwise = "") =>
    (typeof v === "string" && Object.hasOwn(allowed, v) ? v : otherwise) as T;
  return {
    background: choice(backgrounds, value.background),
    left: choice(plants, value.left),
    leftSize: choice(sizes, value.leftSize, fallback.leftSize),
    right: choice(plants, value.right),
    rightSize: choice(sizes, value.rightSize, fallback.rightSize),
    divider: choice(dividers, value.divider),
    garland: value.garland === true || value.garland === "on",
  };
}
