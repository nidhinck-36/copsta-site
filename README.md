# CopsTA Website

Official landing page and app-like workspace for **CopsTA** - the offline-first Duty Passport, Tour Note, Movement Order and Form TR 56/56A TA/DA bill companion for Kerala Police.

- **Live site:** https://nidhinck-36.github.io/copsta-site/
- **Latest release:** https://github.com/nidhinck-36/copsta-releases/releases/latest
- **Developer:** CPO 7634 Nidhin C K, Kannur City

## Page layout

The page keeps the compact sticky top bar and a short dark hero strip, followed by a four-tab workspace:

| Tab | Hash | Contents |
| --- | --- | --- |
| Overview | `#overview` | Release highlights, bento feature cards, poster gallery, tutorial and developer cards |
| Enroute Stops | `#enroute` | Selector rules, Add Duty Place popup fields, Return Journey scope, TA engine totals, merged halts and report propagation |
| SOP Guide | `#sop` | Bilingual **TA Entries - Duty Passport Records** guide with the annotated en-route visual and an EN / ML / Both language toggle |
| Downloads | `#downloads` | Windows Portable, Windows Installer and Android APK steps, release links, brochure PDF and installation warnings |

Tabs work with `#hash` links, browser back/forward, and Left/Right/Home/End keyboard navigation. Without JavaScript all four panels remain visible in full, and a notice explains the fallback.

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Tabbed page markup, inline SVG icon sprite, poster and SOP lightbox |
| `assets/site.css` | Design system, glass/bento cards, sticky bars, responsive rules, reduced-motion support |
| `assets/site.js` | Hash/keyboard tab switching, image fallback chains, SOP language toggle, poster/SOP lightbox |
| `assets/sop/10-ta-entries.webp` | Local annotated en-route SOP visual (older embedded version pill removed from this copy) |
| `CopsTA-Brochure.pdf` | Local version-free two-page brochure PDF |
| `qr.png` | Local QR code for the releases page |
| `copsta-icon.png` | Shield emblem used in the top bar, hero, footer and desktop watermark |
| `apple-touch-icon.png` | 180 px home-screen icon |
| `poster-1-thumb.jpg`, `poster-2-thumb.jpg` | Poster card previews (full PNGs open in the lightbox) |
| `developer-thumb.jpg` | Compressed developer photo |
| `copsta-poster-1.png`, `copsta-poster-2.png`, `developer.jpg` | Full-resolution assets |

Cards use inline SVG icons. Poster cards and the lightbox include fallback filename chains (`copsta_poster1.png` / `copsta_poster2.png`, `poster1.jpg` / `poster2.jpg`, thumbnails and the current hyphenated full PNGs). No build step or external JavaScript is required.

## Local preview

```powershell
cd copsta-site
python -m http.server 8765
# open http://127.0.0.1:8765/
```

## Verification

- HTML structure, unique IDs and ARIA tab/panel targets checked.
- `node --check assets/site.js`.
- All local references and primary image assets resolve; no broken local links.
- Headless Chrome checks cover desktop and mobile widths (1440, 390, 360 and 320 px), all four tabs, direct hash URLs, history navigation, keyboard tab switching, SOP language modes, poster/SOP lightboxes and the no-JavaScript fallback.
- No horizontal page overflow at any tested width.

## Deploying

Upload the contents of this folder (keeping the `assets/` directory) to the root of the `copsta-site` repository on the `main` branch. GitHub Pages serves `index.html` directly.

## Notes

- Version placement: `v1.2.9` appears only in the bottom footer (`Official GitHub Releases (v1.2.9)`); header, hero, opening fold, tabs and panels stay version-free.
- The desktop watermark is decorative, low-opacity, `pointer-events: none`, and hidden on small screens.
- External links kept intact: GitHub Releases, YouTube tutorial, WhatsApp chat and phone contact.
