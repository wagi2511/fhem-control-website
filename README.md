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

The original screenshots are available as PNGs for full-size views; optimized WebP derivatives are used in-page. The site makes no claim about the origin of readings in these screenshots. The iPad images visibly contain “DEMO”, “Demohaus” and, in the rooms screenshot, “Synthetische Beispieldaten · keine FHEM-Verbindung”. Resolve any discrepancy about their provenance before publishing.

## App Store badge prepared

The hero uses the unmodified official German and English badges downloaded from Apple's marketing-tools endpoint, stored locally as `assets/images/app-store-badge-de.svg` and `assets/images/app-store-badge-en.svg`. Apple's badge artwork and trademarks are not covered by this website's MIT license; Apple's usage guidelines apply. The links target the supplied URL `https://apps.apple.com/app/fhem-control-2-0/id6823746114`; the source repository links target `https://github.com/wagi2511/fhem-control-2.0-source`. None of these website changes is published yet.

**Release gate:** Apple currently returns HTTP 404 for this listing URL (also with `/de/` and `/us/`); the iTunes lookup for ID `6823746114` returns `resultCount: 0`. Recheck public availability before publishing this site. Check Apple's badge usage guidelines when publishing.

## Before any public deployment

The named GitHub repository now exists **privately and empty**; local `origin` points to it, but no site files have been pushed. Do not push this image history, make the repository public or enable GitHub Pages before final approval. The planned product website address is `https://wagi2511.github.io/fhem-control-website/`, already used for canonical, hreflang, Open Graph and sitemap URLs; confirm after GitHub Pages is enabled. The source repository is still private and the App Store URL is not publicly reachable as of this preparation.

**Image/history release gate:** Inspect *all* PNG/WebP originals and derivatives, full-size links, and `previews/` captures for server addresses, names, personally identifying details and readings not approved for publication. Review *all reachable Git commits*, not just the working tree; verify that no excluded images or sensitive versions remain in history. If any file is not approved, replace it and prepare a clean history **before** adding a remote. The iPad screenshots' visible demo/sample-data labels must be reconciled with the owner's description, and explicit approval for public use of the images and readings is still required. Review the current privacy/legal pages before publication. Serving the site via GitHub Pages involves GitHub's own network/data processing; the existing privacy notice is linked, never duplicated here.

**No changes** were made to the app code or hosted privacy repository.
