# Design notes

Taken from the previous Next.js + Sanity build at commit `ad1a31d`, before the rebuild.

## Colors

| Token   | Hex       | Use             |
|---------|-----------|-----------------|
| `beige` | `#ebe9e2` | Page background |
| `green` | `#7eab94` | Text (sage)     |

**Contrast:** `#7eab94` on `#ebe9e2` is about 2.1:1. WCAG AA requires 4.5:1 for
body text and 3:1 for large text, so this pairing fails both. Before adding real
copy, choose a darker green for text and keep `#7eab94` for decoration.

The rest of the old palette (cyan, gray, red, orange, yellow ramps in
`tailwind.config.ts`) and the tile pattern images came from the Sanity starter
template and are not part of this design.

## Fonts

- **Allura** (Google Fonts, weight 400, `latin` subset), loaded with
  `next/font/google`, `display: 'swap'`.
- It was set on `body`, so it applied to all text.
- Allura is a script face with a single weight. It suits the name or short
  headings, is hard to read in paragraphs, and `font-medium` on it produces a
  synthetic bold.
- No body font has been chosen. The template's Inter and IBM Plex Mono were
  removed in commit `44125b6`.

## Layout

The homepage was one centered line, "Erin Aylmer, MFT", at `text-3xl` /
`sm:text-4xl` / `md:text-5xl`, `tracking-tight`, filling the screen height.

Page title and description: "Erin Aylmer, MFT".
