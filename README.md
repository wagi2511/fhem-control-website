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

## App Store badge at release

The App Store controls stay inactive in both languages until a public listing exists. The hero markup contains **commented-out** DE/EN link templates and `assets/site.css` includes sizing for the official badge. On release:

1. Obtain the current **official, language-specific App Store download badge** from Apple's marketing resources and check its usage guidelines. Store the unmodified artwork as `assets/images/app-store-badge-de.svg` and `assets/images/app-store-badge-en.svg` (or update both templates if Apple provides another format). Do not redraw the Apple logo or invent a badge.
2. Verify the public listing URL, activate the corresponding template in each HTML page, and remove the inactive App Store placeholder. Check badge artwork, accessible link text and click-through in both languages on desktop and mobile.
3. Perform the image and Git-history privacy review below **before** making the repository or site public.

## Before any public deployment

This is a **local-only repository**. Do not enable GitHub Pages or claim that the source/App Store links are live yet. The canonical, hreflang, Open Graph and sitemap URLs assume a **future** `https://wagi2511.github.io/fhem-control-website/` GitHub Pages deployment; verify and update all of them if the eventual hostname/path differs. Confirm the public App Store listing and the source repository's visibility before replacing the deliberately inactive buttons with real download/source links.

**Image/history release gate:** Inspect *all* PNG/WebP originals and derivatives, full-size links, and `previews/` captures for server addresses, names, personally identifying details and readings not approved for publication. Review *all reachable Git commits*, not just the working tree; verify that no excluded images or sensitive versions remain in history. If any file is not approved, replace it and prepare a clean history **before** adding a remote. The iPad screenshots' visible demo/sample-data labels must be reconciled with the owner's description, and explicit approval for public use of the images and readings is still required. Review the current privacy/legal pages before publication. Serving the site via GitHub Pages involves GitHub's own network/data processing; the existing privacy notice is linked, never duplicated here.

**No changes** were made to the app, its source repositories or the hosted privacy repository.
