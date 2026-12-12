/**
 * Every photo on the site. To swap one, put the new file in public/images and
 * change `src` (and `alt`) here. `position` sets which part stays visible when
 * the photo is cropped.
 *
 * `ai-*` files are AI-generated. The owner's own photo for each of those slots
 * is already in public/images:
 *   hero  -> /images/dunes.jpg      (position "50% 8%")
 *   path  -> /images/shoulders.jpg
 *   wade  -> /images/wading.jpg
 */
export const photos = {
  hero: {
    src: "/images/ai-sunset.png",
    alt: "Sunset over beach grass and a sandy path through the dunes",
    position: "50% 55%",
  },
  path: {
    src: "/images/ai-path.png",
    alt: "A parent and two children walking a dune path to the ocean",
    position: "50% 50%",
  },
  wade: {
    src: "/images/ai-wade.png",
    alt: "A child and an adult wading in shallow water",
    position: "50% 50%",
  },
  dunes: {
    src: "/images/dunes.jpg",
    alt: "Sunset over the dunes and beach roses on Cape Cod",
    position: "50% 12%",
  },
  tree: {
    src: "/images/tree.jpg",
    alt: "A child climbing among tree trunks beside a stream",
    position: "50% 50%",
  },
  erin: {
    src: "/images/erin.jpg",
    alt: "Erin Aylmer smiling",
    position: "50% 30%",
  },
};

export type Photo = (typeof photos)[keyof typeof photos];
