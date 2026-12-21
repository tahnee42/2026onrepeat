# 2026, On Repeat

My 25 favourite songs of 2026, told as story slides: one cartoon artwork and one "why it's here" slide per song.

**Live site:** https://tahnee42.github.io/2026onrepeat/

## How it works

It's a plain static site with no build step:

| File | What it holds |
| --- | --- |
| `index.html` | Page shell |
| `style.css` | All styling (the "Sticker Pop" look) |
| `songs.js` | The 25 songs: title, artist, why text, tags and colours |
| `art.js` | The cartoon artwork for each song, drawn as inline SVG |
| `app.js` | Builds the slides and handles tap, swipe and keyboard navigation |

To change a text, edit `songs.js`. To view it locally, open `index.html` in a browser.

## Navigation

- Tap the right side of a slide (or swipe left) to go forward, the left side (or swipe right) to go back.
- Arrow keys work on a computer.
- Every slide has its own link, like `#slide-5`.
- **EN / DE:** switch the language on the first or last slide. Add `?lang=de` to the link to open it in German.
- **Listen along:** start the playlist (shuffle off) and tap "Listen along" at the same moment. Each song shows its artwork for about 35 seconds, then its story for the rest of the song. The song lengths are the `len` values in `songs.js`.
