# For Sona — A Private Romantic Website

A cinematic, responsive, glassmorphic love story website built with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## How to Personalize Everything (Super Easy!)

**Every single name, date, caption, timeline story, reason, and love letter paragraph lives in one file:**

- [`src/data/content.ts`](src/data/content.ts)

### 1. Update Names & Relationship Start Date
In `src/data/content.ts`, edit `SITE_CONFIG`:
- `herName` — already set to **`Sona`**
- `yourName` — replace `'Your Person'` with your name
- `relationshipStartDate` — set your exact start date (ISO format, e.g. `'2026-01-14T18:00:00'`) for the live ticking counter

### 2. Add or Replace Photos
Put your images inside `public/media/photos/`:
- `public/media/photos/sona-and-me.jpg` (included)
- `public/media/photos/silly-smiles.jpg` (included)
- `public/media/photos/sona-portrait.jpg` (included)

Then add or edit entries in `PHOTO_ITEMS` inside `src/data/content.ts`.

### 3. Add or Replace Videos (MP4)
Put your MP4 videos inside `public/media/videos/`:
- `public/media/videos/memory-1.mp4` (included)
- `public/media/videos/memory-2.mp4` (included)
- `public/media/videos/memory-3.mp4` (included)

Then add or edit entries in `VIDEO_ITEMS` inside `src/data/content.ts`.

### 4. Add Your Own Background Song
Drop any MP3 file at:
- `public/media/music/our-song.mp3`

If no MP3 is present yet, the website automatically plays a gentle, built-in romantic piano/music-box melody so the play/pause button works immediately.

## Deploy on Vercel or Netlify

Both `vercel.json` and `netlify.toml` are already configured.

- **Vercel**: Push this folder to GitHub → Import in Vercel → Deploy (auto-detects Vite).
- **Netlify**: Push to GitHub → New Site from Git → Build command `npm run build`, Publish directory `dist`.
