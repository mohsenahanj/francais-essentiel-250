<div align="center">

# Français Essentiel 250

### Learn practical French, one expression at a time.

**A Persian–French learning experience by Niloufar Academy**

![PWA](https://img.shields.io/badge/PWA-installable-5B5FEF?style=for-the-badge)
![Language](https://img.shields.io/badge/interface-Persian%20%2B%20French-0C9488?style=for-the-badge)
![Expressions](https://img.shields.io/badge/expressions-250-F0A54A?style=for-the-badge)

</div>

---

## Overview

**Français Essentiel 250** is a Persian–French study app built around 250 essential French expressions. The supplied release is a lightweight Progressive Web App (PWA): open it in a browser, add it to your phone's home screen, and use its app-style interface.

The application source currently includes:
- 250 French expressions with Persian-language learning support.
- 17 lessons (as described in the supplied project interface).
- Flashcards and expression browsing.
- Search and learning quizzes.
- Audio playback support through browser capabilities.
- Saved expressions and learning progress stored locally.
- PWA manifest, app icons and a service worker for offline caching.

> The exact availability of audio voices and some browser features depends on the device, browser and network.

## Screenshots & product concept

The images below are project presentation visuals. They illustrate the intended product experience and architecture; they are not substitutes for the executable application source.

<!-- Add the three supplied presentation images to docs/images/ using these filenames:
     overview-smart-review.jpg
     overview-250-expressions.jpg
     architecture-audio-pwa.jpg
-->

<p align="center">
  <img src="docs/images/overview-smart-review.jpg" alt="Smart review and interactive French practice app overview" width="32%">
  <img src="docs/images/overview-250-expressions.jpg" alt="French 250 expressions app presentation" width="32%">
  <img src="docs/images/architecture-audio-pwa.jpg" alt="PWA and Web Audio architecture diagram" width="32%">
</p>

## Install on your phone

Once the app has been deployed to an HTTPS website, install it from the browser. No app-store download is required.

### iPhone / iPad

1. Open the published app URL in **Safari**.
2. Tap the **Share** button.
3. Choose **Add to Home Screen**.
4. Confirm with **Add**.
5. Launch Français Essentiel 250 from your Home Screen.

### Android

1. Open the published app URL in **Chrome**.
2. Open the browser menu.
3. Tap **Install app** or **Add to Home screen**.
4. Confirm the installation.
5. Launch the app from your Home Screen or app launcher.

### Install on desktop

Open the HTTPS app URL in a supported browser such as Chrome or Edge. Use the install icon in the address bar when it is offered.

## Run locally

The supplied project is a static PWA and does not require a package installation or compilation step.

1. Download or clone this repository.
2. Start a local static HTTP server from the project directory. For example:

   ```bash
   python -m http.server 8000
   ```

3. Open `http://localhost:8000` in your browser.

> Service workers require a secure context: HTTPS in production, or localhost for local development. Opening `index.html` directly with a `file://` URL will not provide full PWA functionality.

## Project structure

```text
francais-essentiel-250/
├── index.html              # Application UI, learning content and client-side logic
├── manifest.webmanifest    # Installable PWA metadata
├── sw.js                   # Service worker and offline asset cache
├── icon-192.png            # PWA icon (192 × 192)
├── icon-512.png            # PWA icon (512 × 512)
├── docs/
│   └── images/             # README presentation images (to be added)
└── README.md
```

## Technology

| Area | Implementation in supplied source |
|---|---|
| Application | HTML, CSS and browser JavaScript |
| Installation | Progressive Web App manifest |
| Offline support | Service Worker and Cache API |
| Audio | Browser audio / speech capabilities |
| Local persistence | Browser local storage |
| Interface | Persian (RTL) with French learning content |

This repository documents the delivered implementation, not a claim that the app uses React or a server-side backend.

## Deployment

Deploy the repository as a static website on any HTTPS-capable static host. The site must serve these files from the same app directory:

- `index.html`
- `manifest.webmanifest`
- `sw.js`
- `icon-192.png`
- `icon-512.png`

After deployment, verify that the manifest and service worker load successfully, then test installation on both iOS Safari and Android Chrome.

**GitHub Pages:** after the application files have been committed, open the repository's **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, and save. GitHub Pages will show the published URL when deployment is ready.

## Credits

**Product / learning brand:** Niloufar Academy  
**Design & development:** Mohsen Ahanj  
**GitHub:** [@mohsenahanj](https://github.com/mohsenahanj)

---

<div align="center">

Made for learners building confidence in everyday French.

</div>
