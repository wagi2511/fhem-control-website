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

**App Store verified:** Apple's German and US product pages now return HTTP 200 and show “FHEM Control 2.0” for iPhone/iPad. Check Apple's badge usage guidelines when publishing.

## Before any public deployment

The named GitHub repository now exists **privately and empty**; local `origin` points to it, but no site files have been pushed. Do not push this image history, make the repository public or enable GitHub Pages before final approval. The planned product website address is `https://wagi2511.github.io/fhem-control-website/`, already used for canonical, hreflang, Open Graph and sitemap URLs; confirm after GitHub Pages is enabled. The source repository and its prepared GitHub Release are still private/draft.

**Image/history release gate:** Inspect *all* PNG/WebP originals and derivatives, full-size links, and `previews/` captures for server addresses, names, personally identifying details and readings not approved for publication. Review *all reachable Git commits*, not just the working tree; verify that no excluded images or sensitive versions remain in history. If any file is not approved, replace it and prepare a clean history **before pushing this image history**. The iPad screenshots' visible demo/sample-data labels must be reconciled with the owner's description, and explicit approval for public use of the images and readings is still required.

**Legal release gate:** The existing German/English privacy and legal links answer HTTP 200. The linked privacy notice's website section describes its own GitHub Pages privacy site as having *no scripts*; this product website uses a small local theme script and optionally stores the selected theme in `localStorage`. Confirm whether the existing notice covers this separate website or needs an owner-approved clarification before deploying it. Serving the product site via GitHub Pages also involves GitHub's own data processing; the existing notice is linked, never duplicated here.

After explicit final approval and resolution of both release gates: push the vetted website history to the private `origin`, switch the website repository to public, configure GitHub Pages from `main` / root, and verify both language URLs and the final outbound links. Only then make the prepared source repository public and publish its existing **draft** `v1.4.0` release; verify that its tag points to the exact final `main` commit and its links resolve. Do not turn on Pages or publish the release as part of this preparation.

**No changes** were made to the app code or hosted privacy repository.
