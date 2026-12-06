# Procreate Artwork Swap-In Guide (`public/art/`)

This portfolio is built **code-first** so every slot renders a lightweight hand-drawn SVG/Rough.js placeholder today. Whenever you finish drawing an illustration in **Procreate**, export it as a transparent **WebP** (or PNG) using the exact filename below and drop it into `public/art/`. Then set `enabled: true` for that slot in `src/data/artSlots.js` — zero layout code needs to change!

## Asset Slots & Export Specs

| Slot ID | File Path | Recommended Canvas | Style Tip |
| :--- | :--- | :--- | :--- |
| `fortune-teller` | `public/art/fortune-teller.webp` | `1200 × 1200 px` (or 3-frame horizontal strip `3600 × 1200 px`) | Export 3 slightly re-traced frames for authentic 5.5 fps stop-motion boil |
| `zine-portrait` | `public/art/zine-portrait.webp` | `900 × 1100 px` (transparent PNG/WebP) | Cutout photo + hand-drawn Procreate dashed border around edges |
| `chat-doodle-1` | `public/art/chat-doodle-1.webp` | `500 × 500 px` | Small playful sticker (sketchbook, cookie, calipers, coffee) |
| `book-cover-*` | `public/art/books/<slug>.webp` | `600 × 900 px` | Optional illustrated book cover shown inside the open bookshelf spread |
| `project-*` | `public/art/projects/<slug>.webp` | `1600 × 1000 px` (16:10) | Hero cover image for each portfolio case-study card & fullscreen sheet |

## Keeping It Lightweight
- Target **< 150 KB** per WebP illustration (Procreate → PNG → WebP at 82% quality).
- For stop-motion jitter on custom art, draw **3 frames** side-by-side in one sprite strip rather than exporting a heavy GIF/MP4.
