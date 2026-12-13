<div align="center">

<img src="asset/baner.jpeg" alt="Français Essentiel 250 — Niloufar Academy" width="100%">

# Français Essentiel 250

### 250 essential French expressions — learn, listen, practise and remember.

**A Persian–French learning PWA by Niloufar Academy**

[🇮🇷 فارسی](README.fa.md) · [🇬🇧 English](README.md)

![PWA](https://img.shields.io/badge/Progressive%20Web%20App-installable-5B5FEF?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-application-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-custom%20UI-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111)
![Offline](https://img.shields.io/badge/offline-precached%20assets-16865A?style=for-the-badge)

**[Open the app](https://mohsenahanj.github.io/francais-essentiel-250/)** · **[View the source](https://github.com/mohsenahanj/francais-essentiel-250/tree/main/site)**

</div>

---

## Overview

**Français Essentiel 250** is a lightweight French-learning application for Persian speakers. It organises **250 carefully structured expressions into 17 lessons**, with Persian meanings, contextual examples and French audio. The learning flow combines lesson browsing, search, flashcards, quizzes and a spaced-review routine.

The app is delivered as a **Progressive Web App (PWA)**: it runs in the browser, can be added to a phone's Home Screen and pre-caches its core resources for supported offline use.

## At a glance

- **250 expressions** with French examples and Persian translations.
- **17 thematic lessons**, from expressing an opinion to work, education, society and everyday French.
- **Language register labels:** _courant_ (standard), _soutenu_ (formal) and _familier_ (informal).
- **Exam-skill tags:** CE, CO, EE and EO.
- **Audio practice:** tap French words or expressions to hear the supplied recordings; playback speed can be reduced.
- **Active learning:** flashcards, lesson quizzes, random quizzes and listening practice.
- **Personal progress:** favourites, learned items, daily goals, streaks and spaced repetition.
- **PWA installation:** standalone display, app icons, install guidance and a service worker.
- **Responsive interface:** designed around a phone-sized experience, with Persian RTL UI and French LTR text.

## Screenshots

<table>
<tr>
<td width="50%" align="center"><img src="asset/img1.jpeg" alt="Interactive review and practice" width="100%"><br><strong>Interactive review</strong></td>
<td width="50%" align="center"><img src="asset/img2.jpeg" alt="French expressions and lesson content" width="100%"><br><strong>250 expressions</strong></td>
</tr>
<tr>
<td colspan="2" align="center"><img src="asset/img3.jpeg" alt="Application and PWA overview" width="100%"><br><strong>Learning experience</strong></td>
</tr>
</table>

## How it is built

This project deliberately uses the browser platform instead of a large application framework. **There is no React, Vue, Angular, jQuery, Bootstrap or third-party JavaScript runtime dependency.** The interface and learning logic are implemented with native web technologies.

| Layer                            | Implementation                                                                                      |
| -------------------------------- | --------------------------------------------------------------------------------------------------- |
| App shell                        | HTML5                                                                                               |
| Layout, visual design and motion | Custom CSS3, CSS variables, media queries and CSS animations                                        |
| Application logic                | Vanilla JavaScript (ES6+)                                                                           |
| Expression content               | Structured JavaScript data in **data.js**                                                           |
| Audio assets                     | Embedded MP3 data in **audio.js**; played with the native HTML Audio API and Web Audio API fallback |
| Local progress                   | **localStorage**                                                                                    |
| Install metadata                 | Web App Manifest (**manifest.webmanifest**)                                                         |
| Offline app shell                | Service Worker + Cache API (**sw.js**)                                                              |
| Typography                       | Google Fonts (Nunito and Vazirmatn) plus locally bundled WOFF2 display fonts (Limelight, Great Vibes and Playfair Display)            |
| Feedback                         | FormSubmit AJAX endpoint with an email fallback                                                     |
| Hosting and deployment           | GitHub Pages, deployed by GitHub Actions                                                            |

### Source-code map

| File                             | Responsibility                                                                      |
| -------------------------------- | ----------------------------------------------------------------------------------- |
| **site/index.html**              | App shell, metadata, manifest and script loading                                    |
| **site/app.css**                 | Design tokens, responsive layout, components, themes and animations                 |
| **site/app.js**                  | Navigation, lesson views, search, cards, quizzes, audio controls and learning state |
| **site/data.js**                 | The 250 French expressions, translations, examples, registers and skill tags        |
| **site/audio.js**                | Embedded audio recordings used by the pronunciation feature                         |
| **site/extras.js**               | PWA installation guidance and feedback form                                         |
| **site/manifest.webmanifest**    | App name, display mode, colours and icons                                           |
| **site/sw.js**                   | Pre-caches configured app files and serves cached resources when available          |
| **site/asset/**                  | App artwork and locally bundled font files                                          |
| **.github/workflows/static.yml** | Publishes the site directory to GitHub Pages                                        |

### Audio implementation

The pronunciation clips are bundled as encoded MP3 data in **audio.js**; they are not generated by a live text-to-speech API. Playback uses the browser's native **HTMLAudioElement**. If normal playback fails, the app attempts an **AudioContext / Web Audio API** fallback. The slow-playback control adjusts playback rate.

### Offline and installation behaviour

The service worker pre-caches the files listed in **sw.js**, including the app shell, data, audio, icons and local assets. After a successful first load and cache installation, those cached resources can be served without a network connection. **The first visit requires a connection**, and features that contact external services (such as sending feedback or loading remote fonts) may still need the internet.

Learning progress and favourites are stored in the browser's local storage on that device. They are not synchronised to an account or cloud service.

## Install on a phone

Use the published HTTPS address: **[mohsenahanj.github.io/francais-essentiel-250](https://mohsenahanj.github.io/francais-essentiel-250/)**.

### iPhone and iPad

1. Open the app in **Safari**.
2. Tap **Share**.
3. Choose **Add to Home Screen**.
4. Keep **Open as Web App** enabled if the option appears, then tap **Add**.

### Android

1. Open the app in **Chrome**.
2. Open the three-dot menu.
3. Choose **Install app** or **Add to Home screen**.
4. Confirm the installation.

> A repository page or a downloaded HTML file is not a PWA installation. The app must be served from HTTPS (or localhost during development) for the service worker and standard PWA installation flow to work.

## Run locally

No build step or package installation is required.

```bash
git clone https://github.com/mohsenahanj/francais-essentiel-250.git
cd francais-essentiel-250
python -m http.server 8000 --directory site
```

Open **http://localhost:8000** in your browser. Use localhost rather than opening index.html with a file:// URL.

## Deployment

The production site is published from the **site/** directory by the GitHub Actions workflow in **.github/workflows/static.yml**.

- GitHub Pages **Source** must be set to **GitHub Actions**.
- A push to **main** starts the deployment workflow automatically.
- The workflow uploads the contents of **site/** as the Pages artifact.

The repository README and source code live in GitHub; the installable app is served from the Pages URL linked above.

## Privacy and external services

- Favourites, review status, goals and learning progress are stored locally in the browser using **localStorage**.
- The app does not require user registration or an account.
- The feedback form sends the message and any optional contact details to the configured FormSubmit endpoint. The form also offers an email-client fallback.
- Google Fonts may be requested when the app is online. Local display-font files are bundled in the repository.
- No live speech-generation API or third-party JavaScript framework is used.

## Credits

- **Learning brand and educational content:** Niloufar Academy
- **Design and development:** Mohsen Ahanj
- **Repository:** [github.com/mohsenahanj/francais-essentiel-250](https://github.com/mohsenahanj/francais-essentiel-250)

---

<div align="center">Built for Persian speakers who want to understand and use French with more confidence.</div>
