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
- `assets/images/`: original app icon, small display variants, and selected iPhone/iPad app screenshots. The iPhone settings image containing LAN server addresses is **not** included.
- `previews/`: local desktop and mobile captures of the actual website.

The original screenshots are available as PNGs for full-size views; optimized WebP derivatives are used in-page. The owner approved public use of the visible iPhone and iPad readings. The site makes no claim about the origin of those readings. Screenshots with local server addresses were not added to this website or its Git history.

## App Store badge

The hero uses the unmodified official German and English badges downloaded from Apple's marketing-tools endpoint, stored locally as `assets/images/app-store-badge-de.svg` and `assets/images/app-store-badge-en.svg`. Apple's badge artwork and trademarks are not covered by this website's MIT license; Apple's usage guidelines apply. The links target `https://apps.apple.com/app/fhem-control-2-0/id6823746114`; the source repository links target `https://github.com/wagi2511/fhem-control-2.0-source`.

Apple's German and US product pages were checked and show “FHEM Control 2.0” for iPhone/iPad.

## Hosting and privacy

The GitHub Pages address is `https://wagi2511.github.io/fhem-control-website/`, with `/en/` for English. Canonical, hreflang, Open Graph and sitemap URLs use this address. GitHub Pages serves the static files from `main` / root; `.nojekyll` disables Jekyll processing.

The [German privacy notice](https://wagi2511.github.io/fhem-control-privacy/) and [English privacy notice](https://wagi2511.github.io/fhem-control-privacy/en.html) cover both GitHub Pages sites and the optional browser-local theme preference; the legal pages remain separately linked, not copied. The website itself has no analytics or ads. GitHub processes request data when serving it.

**No changes** were made to the app code.
