# Rabia Ghafoor | Learning ePortfolio

React + Vite, plain CSS, no router library or backend. Hash-based navigation and relative asset URLs are compatible with GitHub Pages project sites.

## Local preview

Install Node.js 22, then open a terminal in this folder:

```sh
npm install
npm run dev
```
To test the production version, run `npm run build` then `npm run preview`. Do not open index.html directly as a file.


```text
Rabia-Ghafoor-Portfolio/
├── .github/workflows/deploy.yml
├── public/
│   ├── audio/
│   │   ├── original-podcast.mp3       (add your file)
│   │   └── revised-podcast.mp3        (add your file)
│   ├── documents/
│   │   ├── original/
│   │   │   ├── reading-as-a-lens.pdf  (add your file)
│   │   │   ├── inquiry-based-research.pdf
│   │   │   └── podcast-reflection.pdf
│   │   └── revised/
│   │       ├── reading-as-a-lens.pdf
│   │       ├── inquiry-based-research.pdf
│   │       └── podcast-reflection.pdf
│   ├── images/
│   │   └── home-floating.png          (reference hero illustration; add your photos alongside)
│   ├── music/ambient.mp3              (from your reference ZIP)
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Controls.jsx
│   │   ├── Icon.jsx
│   │   ├── PageHeading.jsx
│   │   ├── PdfViewer.jsx
│   │   ├── PodcastPlayer.jsx
│   │   ├── WorkCard.jsx
│   │   ├── ParticleBackground.jsx
│   │   ├── CustomCursor.jsx
│   │   └── Timeline.jsx
│   ├── data/
│   │   ├── site.js
│   │   ├── navigation.js
│   │   └── projects.js
│   ├── hooks/
│   │   ├── useMediaFile.js
│   │   ├── usePreferences.js
│   │   └── useRoute.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── PodcastDetail.jsx
│   │   ├── OriginalDetail.jsx
│   │   ├── Detail.jsx
│   │   └── Reflection.jsx
│   ├── styles/
│   │   ├── global.css
│   │   ├── components.css
│   │   ├── animations.css
│   │   └── luxury.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
