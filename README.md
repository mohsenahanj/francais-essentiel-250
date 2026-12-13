<div align="center">

<img src="asset/baner.jpeg" alt="Français Essentiel 250 — Niloufar Academy" width="100%">

# Français Essentiel 250

### Learn practical French, one expression at a time.

**A Persian–French learning experience by Niloufar Academy**

![PWA](https://img.shields.io/badge/PWA-installable-5B5FEF?style=for-the-badge)
![Language](https://img.shields.io/badge/interface-Persian%20%2B%20French-0C9488?style=for-the-badge)
![Expressions](https://img.shields.io/badge/expressions-250-F0A54A?style=for-the-badge)

</div>

---

## Discover the app

**Français Essentiel 250** is a Persian–French learning app focused on 250 essential French expressions. It brings together practical vocabulary, interactive review, quizzes and audio-supported learning in an installable Progressive Web App (PWA).

Designed for learners who want to understand and use everyday French with more confidence.

## App experience

<table>
  <tr>
    <td width="50%" align="center">
      <img src="asset/img1.jpeg" alt="Smart review, flashcards and interactive French practice" width="100%">
      <br><strong>Smart review & interactive practice</strong>
    </td>
    <td width="50%" align="center">
      <img src="asset/img2.jpeg" alt="250 essential French expressions learning app" width="100%">
      <br><strong>250 essential French expressions</strong>
    </td>
  </tr>
</table>

## Technology & architecture

<img src="asset/img3.jpeg" alt="PWA, service worker and Web Audio architecture" width="100%">

The presentation above illustrates the app's PWA and browser-audio concepts.

## Key features

- **250 essential expressions** with Persian-language learning support.
- **Flashcards and review** to practise expressions repeatedly.
- **Quizzes and exercises** for active recall.
- **Search** to find expressions quickly.
- **Audio playback** using supported browser audio and speech capabilities.
- **Saved expressions and local progress** stored in the browser.
- **Installable PWA** with a web app manifest and service worker.

Audio voices and some browser features depend on device, browser and network support.

## Install on your phone

After the app is published on an HTTPS website, install it directly from your browser. No app-store download is required.

### iPhone & iPad

1. Open the app's website in **Safari**.
2. Tap the **Share** button.
3. Select **Add to Home Screen**.
4. Confirm by tapping **Add**.
5. Open the app from your Home Screen.

### Android

1. Open the app's website in **Chrome**.
2. Tap the browser's three-dot menu.
3. Select **Install app** or **Add to Home screen**.
4. Confirm the installation.
5. Open the app from your Home Screen or app launcher.

### Desktop

Open the HTTPS website in Chrome or Edge. If installation is supported, use the install icon in the address bar or the browser menu.

> **Installation link:** the direct installable app link will be added here after the application is deployed. A GitHub repository page is not itself the installed app.

## Run locally

The supplied application is a static PWA. To run it locally:

1. Clone or download this repository.
2. Open a terminal in the project directory.
3. Start a local static server:

   ```bash
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000` in your browser.

Service workers require a secure context: HTTPS in production or localhost during local development. Opening `index.html` directly with a `file://` URL will not provide full PWA functionality.

## Project structure

```text
francais-essentiel-250/
├── asset/
│   ├── baner.jpeg
│   ├── img1.jpeg
│   ├── img2.jpeg
│   └── img3.jpeg
├── index.html
├── manifest.webmanifest
├── sw.js
├── icon-192.png
├── icon-512.png
└── README.md
```

## Technology

| Area | Technology |
|---|---|
| Application | HTML, CSS and browser JavaScript |
| Installability | Progressive Web App (PWA) |
| Offline support | Service Worker and Cache API |
| Audio | Browser audio and speech capabilities |
| Local persistence | Browser local storage |
| Interface | Persian (RTL) with French learning content |

## Deployment

The application must be deployed to an HTTPS-enabled static host for PWA installation and service-worker functionality.

For GitHub Pages:

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/(root)`.
4. Save and wait for the deployment to finish.
5. Open the published Pages URL and test installation on mobile.

The public repository and the deployed app are different links. The app-install instructions become actionable once GitHub Pages or another HTTPS host is enabled and the application source files are present.

## Credits

**Learning brand:** Niloufar Academy  
**Design & development:** Mohsen Ahanj  
**GitHub:** [@mohsenahanj](https://github.com/mohsenahanj)

---

<div align="center">

Made for learners building confidence in everyday French.

</div>
