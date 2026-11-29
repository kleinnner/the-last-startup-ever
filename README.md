# The Last Startup Ever

A fourteen-scene presentation of the GO-V public data estate, the PAX model
lines and the ask. Full-window canvas, keyboard and touch navigation, named
transitions, presenter notes and an overview grid.

- Live: https://go-v.org/last/ — every estate host also serves it at `/last/`
  (e01.org, encyclopegia.org, quallia.org, all 62 corpus hosts, all country portals)
- The earlier three.js cut is kept at /last/cinematic/
- GitHub Pages: https://kleinnner.github.io/the-last-startup-ever/
- Controls: `→`/space next, `←` prev, `Home`/`End`, `1–9` jump, `O` overview,
  `N` notes, `P` play, `F` fullscreen, `?` help. Click left/right thirds, swipe
  on touch. `?play=1` starts the autoplay.

## Why it is 45 KB and not 5 MB

The reference deck was a single 5,039,646-byte HTML file. Its composition:

| Part | Bytes |
|---|---:|
| Inline base64 JPEGs (14) and fonts (5) | 3,374,960 |
| Bundled JS (three.js + deck engine + scenes) | 1,470,913 |
| CSS + markup | ~194,000 |

This version draws every scene with the Canvas 2D API and system fonts:

| File | Bytes |
|---|---:|
| index.html | 3,300 |
| deck.css | 5,653 |
| engine.js | 12,100 |
| scenes.js | 28,300 |
| world.jpg | 145,000 |
| **Total** | **~194,000** |

That is 0.9% of the original: no images, no bundled libraries, no base64, no
third-party scripts. First contentful paint is ~276 ms on the estate origin.

## Files

- `index.html` — shell, chrome, notes, overview, help.
- `deck.css` — typography and chrome.
- `engine.js` — canvas renderer, transition compositor, input, overview, notes.
- `scenes.js` — fourteen procedural scenes, including the per-origin bar chart.

## Licence

Apache 2.0. Copyright 2026 Anticloud FZ LLE.
