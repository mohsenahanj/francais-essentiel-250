<div align="center">

<img src="asset/baner.jpeg" alt="Français Essentiel 250 — Niloufar Academy" width="100%">

# Français Essentiel 250

### Learn practical French, one expression at a time.

**A Persian–French learning experience by Niloufar Academy**

[🇮🇷 فارسی — راهنمای فارسی](README.fa.md) · [🇬🇧 English](README.md)

[🇮🇷 فارسی](README.fa.md) · [🇬🇧 English](README.md)

![PWA](https://img.shields.io/badge/PWA-installable-5B5FEF?style=for-the-badge)
![Language](https://img.shields.io/badge/interface-Persian%20%2B%20French-0C9488?style=for-the-badge)
![Expressions](https://img.shields.io/badge/expressions-250-F0A54A?style=for-the-badge)

</div>

---

## Discover the app

**Français Essentiel 250** is a Persian–French learning app focused on 250 essential French expressions. It brings together practical vocabulary, interactive review, quizzes and audio-supported learning in an installable Progressive Web App (PWA).

## App experience

<table>
<tr>
<td width="50%" align="center"><img src="asset/img1.jpeg" alt="Smart review and interactive French practice" width="100%"><br><strong>Smart review & interactive practice</strong></td>
<td width="50%" align="center"><img src="asset/img2.jpeg" alt="250 essential French expressions" width="100%"><br><strong>250 essential French expressions</strong></td>
</tr>
</table>

## Technology & architecture

<img src="asset/img3.jpeg" alt="PWA and Web Audio architecture" width="100%">

## Key features

- **250 essential expressions** with Persian-language learning support.
- Flashcards, review, quizzes and exercises.
- Search for expressions.
- Audio playback using supported browser capabilities.
- Saved expressions and local learning progress.
- Installable PWA with a web app manifest and service worker.

Audio voices and some features depend on device, browser and network support.

## Install on your phone

The easiest installation method is a **Progressive Web App (PWA)**. The complete app is included in this repository. Once GitHub Pages is enabled, visitors can open the published HTTPS link and add the app to their Home Screen. It then launches in an app-like window; the service worker caches the app shell for offline use.

**Important:** a GitHub repository link or a downloaded `.html` file is not an installed PWA. Reliable PWA installation and service workers require HTTPS (or localhost during development). The app runs from the hosted web address and its service worker caches the required files on the phone; it does not install a raw HTML file as a native app.

### iPhone & iPad

1. Open the published app link in **Safari**.
2. Tap **Share**.
3. Choose **Add to Home Screen**.
4. Confirm with **Add**.
5. Launch the app from the Home Screen.

### Android

1. Open the published app link in **Chrome**.
2. Tap the three-dot menu.
3. Choose **Install app** or **Add to Home screen**.
4. Confirm and launch it from the Home Screen.

### Offline use

After the first successful online visit, the service worker can store the app shell and configured assets in the browser cache. Only cached resources are available offline; online audio or other network-dependent features may still require internet access.

**Direct app link (after enabling GitHub Pages):** https://mohsenahanj.github.io/francais-essentiel-250/  
Open this link on the phone, then follow the iPhone or Android steps above. GitHub Pages must first be enabled in Settings → Pages.

## Run locally

The application files are already included in this repository. To run locally:

```bash
git clone https://github.com/mohsenahanj/francais-essentiel-250.git
cd francais-essentiel-250
python -m http.server 8000
```

Open `http://localhost:8000`. Service workers require HTTPS in production or localhost during development. Opening the HTML file directly with `file://` does not provide full PWA functionality.

## Project structure

```text
francais-essentiel-250/
├── asset/
│   ├── baner.jpeg
│   ├── img1.jpeg
│   ├── img2.jpeg
│   └── img3.jpeg
├── index.html              # Application entry point
├── app.css · app.js        # UI and app logic
├── data.js · audio.js      # 250 expressions and French audio
├── extras.js               # install guide and feedback form
├── manifest.webmanifest
├── sw.js
├── icon-192.png
├── icon-512.png
├── README.md               # English
└── README.fa.md            # فارسی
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

For GitHub Pages, open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, then save. Once the full application source is committed and deployment succeeds, test the Pages URL on iPhone Safari and Android Chrome.

The repository URL and deployed app URL are different. Enable GitHub Pages in Settings → Pages; after deployment succeeds, the Pages URL above is the install link.

## Credits

**Learning brand:** Niloufar Academy  
**Design & development:** Mohsen Ahanj  
**GitHub:** [@mohsenahanj](https://github.com/mohsenahanj)

<div align="center">Made for learners building confidence in everyday French.</div>
