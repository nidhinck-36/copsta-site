# CopsTA Website

Official landing page for **CopsTA** — the offline-first Duty Passport, Tour Note, Movement Order and Form TR 56/56A TA/DA bill companion for Kerala Police.

- **Live site:** https://nidhinck-36.github.io/copsta-site/
- **Latest release:** https://github.com/nidhinck-36/copsta-releases/releases/latest
- **Developer:** CPO 7634 Nidhin C K, Kannur City

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Single-page site (Malayalam + English UI labels) |
| `assets/site.css` | Design system, layout and responsive rules |
| `assets/site.js` | Mobile menu, install tabs, poster lightbox, scroll-spy |
| `copsta-icon.png` | Cleaned COPSTA shield (384 px, transparent) used in header, hero and footer |
| `apple-touch-icon.png` | 180 px home-screen icon |
| `poster-1-thumb.jpg`, `poster-2-thumb.jpg` | Compressed poster previews (full PNGs open in the lightbox) |
| `developer-thumb.jpg` | Compressed developer photo |
| `copsta-poster-1.png`, `copsta-poster-2.png`, `developer.jpg` | Full-resolution assets |

Feature cards use inline SVG icons, so the page has no broken screenshot dependencies and no external JavaScript.

## Local preview

Serve the folder with any static server (the site uses no build step):

```powershell
cd copsta-site
python -m http.server 8765
# open http://127.0.0.1:8765/
```

## Verification

- HTML tag balance checked (no unclosed or mismatched tags).
- `node --check assets/site.js`.
- Headless Chrome renders checked at 1440 px, 1000 px, and 390 px widths with zero console errors and no horizontal overflow.
- All local assets return HTTP 200; external links point to the existing release, YouTube, WhatsApp and phone destinations.

## Deploying

Upload the contents of this folder (keeping the `assets/` directory) to the root of the `copsta-site` repository on the `main` branch. GitHub Pages serves `index.html` directly.

## Notes

- Version highlights on the page reflect the 1.2.7 release (TA Entries three-column entry, full-screen Personnels editor, optional Duty Places distance, Movement Order rules, cleaned COPSTA emblem).
- The cleaned shield replaces the older icon that carried corner marks; it is rendered with `object-fit: contain` so the aspect ratio stays crisp at every size.
- All original navigation targets, download links, video, posters and developer contact details are preserved.
