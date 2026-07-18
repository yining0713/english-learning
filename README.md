# Echo — English from video

A lightweight study app for English teachers and small classes (~20 students). Students watch a short clip with a synced transcript, tap words for meanings, and see grammar tips for each line.

Works as a mobile web app on iPhone (Add to Home Screen). No App Store account required.

## Why a web app (not native iOS)?

For a small class, a phone-friendly website is easier to share and maintain:

- Students open a link — no TestFlight / App Store review
- You can update lessons without shipping a new binary
- Still feels app-like on iOS via **Share → Add to Home Screen**

## Features

- **Lesson player** — video + timed transcript highlighting
- **Vocabulary** — tap highlighted words for meaning and example
- **Grammar tips** — short explanations tied to each transcript line
- **Teacher studio** — create lessons, export/import JSON to share with students
- **Demo lessons** included so you can try the flow immediately

## Quick start

Requires **Node.js 20.11+** (Node 22 LTS also works). Check with `node -v`.

```bash
npm install
npm run dev
```

Open the local URL (usually `http://localhost:5173`) on your phone or laptop.

```bash
npm run build
npm run preview
```

## How to use with your class

1. Host each video somewhere students can reach (Google Drive direct link, Dropbox, Cloudflare R2, school storage). Prefer a direct `.mp4` URL.
2. Open **Teacher studio** in the app.
3. Add title, video URL, timed transcript lines, vocabulary, and grammar notes.
4. **Export JSON**.
5. Share lessons with students in one of two ways:
   - **Easiest for the whole class:** rename the export to `lessons.json`, put it in `public/`, redeploy. Every student sees those lessons automatically.
   - **Per device:** students use **Import JSON** in Teacher studio.

Custom lessons created in the browser are also stored in `localStorage` on that device.

## Lesson JSON shape

```json
{
  "id": "cafe-order",
  "title": "Ordering at a Café",
  "description": "Everyday dialogue",
  "level": "A2",
  "videoUrl": "https://example.com/clip.mp4",
  "durationLabel": "3 min",
  "vocabulary": [
    {
      "word": "latte",
      "meaning": "Coffee with espresso and steamed milk",
      "example": "I ordered a latte."
    }
  ],
  "segments": [
    {
      "id": "s1",
      "start": 0,
      "end": 4.5,
      "text": "Hi there! What can I get for you today?",
      "grammar": {
        "title": "Offering help",
        "explanation": "A friendly shop phrase meaning “What would you like?”"
      }
    }
  ]
}
```

## Deploy (simple options)

Any static host works after `npm run build` (output in `dist/`):

- Cloudflare Pages
- Netlify
- GitHub Pages
- Vercel

Share one URL with your 20 students. That’s the whole “backend” for this scale.

## Stack

- Vite + React + TypeScript
- React Router
- No database required for the MVP
