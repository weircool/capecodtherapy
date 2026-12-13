# Cape Cod Therapy

Website for Erin Aylmer, MS, MMFT. Built with Next.js and Tailwind CSS.

```bash
npm install
npx vercel env pull .env.local   # database, photo storage and sign-in settings
npm run db:setup                 # creates the tables; safe to run again
npm run dev
```

Add `BETTER_AUTH_SECRET` (any long random string) and `BETTER_AUTH_URL=http://localhost:3000` to `.env.local`.
Local development uses the same database as the live site unless you point `DATABASE_URL` elsewhere.

Colors and fonts: [DESIGN.md](DESIGN.md).

## Admin

Sign in at `/admin`: inquiries and where they came from, articles, page text, photos, search titles.

There is no public sign-up. Create each account from a terminal (it asks for the password):

```bash
npm run user:create -- name@example.com "Full Name"
```

The article editor has an "Ask Claude" panel. It needs `ANTHROPIC_API_KEY` (an API key from the Claude
Console, billed per use) and allows 40 requests a day. Set a monthly spend limit in the Console as well.

Article and page photos can also be made with AI (not the portrait). Erin describes the picture, sees and
edits the full prompt, can press "Claude assist image prompt" for a polished version, then generates and
decides whether to use it. It needs `OPENAI_API_KEY` in Vercel (billed per picture, 20 a day); the Claude
button needs `ANTHROPIC_API_KEY`. `npm run db:setup` creates the table that counts pictures.

The contact form stores contact details and a short message. It is not built for health information,
and storing any would need HIPAA agreements with the hosting and database providers first.

The "Decorate" screen sets the plants, dividers, photo garland and background for each page section.
Artwork is listed in `lib/ornaments.ts`; to add a plant, put a transparent image in `public/images/plants`
and add it there.

## Defaults

Text in `content/` and photos in `app/photos.ts` are the starting values. Anything saved in the admin
replaces them; "Restore original" on the Photos page brings a photo back.

Before launch set `NEXT_PUBLIC_SITE_URL` to the live domain (used in canonical links, the sitemap and structured data).

Wherever the admin takes a photo, "Pick from gallery" offers every earlier upload and the site's original photos.
