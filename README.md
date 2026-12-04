# FHEM Control 2.0 — product website

Static, self-contained product website for version 1.4.0. German lives at `/`, English at `/en/`. No build step, framework, npm package, externally loaded font, cookies, analytics or advertising. A small vanilla-JavaScript file remembers only the optional theme preference in browser local storage (or follows the operating system by default).

## Local preview / Lokale Vorschau

With Python 3 installed, from this directory run:

```sh
python -m http.server 8765 --bind 127.0.0.1
```

Visit `http://127.0.0.1:8765/` (Deutsch) and `http://127.0.0.1:8765/en/` (English). The site also works as static files, but an HTTP server provides a more realistic GitHub Pages preview. Stop the server with Ctrl+C. There is no npm installation or app build.

Mit Python 3 im Projektordner denselben Befehl ausführen und die genannten lokalen Adressen öffnen. Für Vorschau und Bereitstellung sind keine npm-Abhängigkeiten nötig.

Browser captures of the actual local preview / Browser-Aufnahmen der lokalen Vorschau:

| Layout | Screenshot |
| --- | --- |
| Desktop, German, light | [Hero](previews/desktop-de-light.png) · [iPhone gallery](previews/desktop-de-gallery.png) · [iPad gallery](previews/desktop-de-ipad.png) |
| Mobile, German, light | [Hero](previews/mobile-de-light.png) · [iPhone gallery](previews/mobile-de-gallery.png) · [iPad gallery](previews/mobile-de-ipad.png) |
| Tablet, German, light | [Preview](previews/tablet-de-light.png) |
| Desktop and mobile, English, dark | [Desktop](previews/desktop-en-dark.png) · [Mobile](previews/mobile-en-dark.png) |

## Structure

- `index.html`, `en/index.html`: complete German and English pages, separate metadata and language links.
- `assets/site.css`, `assets/site.js`: responsive design, reduced-motion support and theme selection.
- `assets/images/`: original app icon, small display variants, and selected iPhone/iPad captures with **real measurements**. The iPhone settings image containing LAN server addresses is **not** included.
- `previews/`: local desktop and mobile captures of the actual website.

The original screenshots are available as PNGs for full-size views; optimized WebP derivatives are used in-page. **Both iPhone and iPad screenshots show real readings.** The iPad interface visibly says “DEMO” / “Demohaus”; these values are real according to the owner, not invented sample measurements. The app separately has an offline demo mode with example data. The screenshots are not evidence of which mode or server supplied the readings.

## Before any public deployment

This is a **local-only repository**. Do not enable GitHub Pages or claim that the source/App Store links are live yet. The canonical, hreflang, Open Graph and sitemap URLs assume a **future** `https://wagi2511.github.io/fhem-control-website/` GitHub Pages deployment; verify and update all of them if the eventual hostname/path differs. Confirm the public App Store listing and the source repository's visibility before replacing the deliberately inactive buttons with real download/source links. **Before publishing any repository history or site assets, confirm that the real iPad screenshots and their visible readings may be made public, or replace them with approved images and prepare a clean history.** Review the current privacy/legal pages before publication. Serving the site via GitHub Pages involves GitHub's own network/data processing; the existing privacy notice is linked, never duplicated here.

**No changes** were made to the app, its source repositories or the hosted privacy repository.
