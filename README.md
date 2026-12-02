# Rabia Ghafoor | Learning ePortfolio

React + Vite, plain CSS, no router library or backend. Hash-based navigation and relative asset URLs are compatible with GitHub Pages project sites.

## Local preview

Install Node.js 22, then open a terminal in this folder:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173). To test the production version, run `npm run build` then `npm run preview`. Do not open index.html directly as a file.

## Add your work

Drop the six PDFs into the exact folders below and the two recordings into `public/audio/`. The project checks for each file and automatically shows it when present. No code changes are required if the names match. Original essay pages have only a heading, PDF viewer and download/open buttons; both podcast pages share the approved three-section layout: The Podcast, Reflection Essay and The Process. Revised essays include space for your process notes. The PDF viewer uses the browser's own PDF interface; on mobile, use Open PDF or Download PDF if inline viewing is unavailable.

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
```

Edit `src/data/site.js` for your biography, reflection, contact, and image paths. Edit `src/data/projects.js` for revised descriptions, both podcast versions, process notes, or filenames. The site title is literally `Project Title` as requested, and the IU mark is a text treatment rather than an official logo. No other student's personal content is included. Music starts only after a click to comply with browser autoplay behavior. Confirm permission to publicly use the reference music before deploying, or replace the track. PDFs and audio placed in public folders will be publicly accessible; remove sensitive information before publishing.

## Site controls

The floating controls include music play/pause, light/dark mode, text zoom (Aa), and preferences for music volume and animations. The text zoom opens A−, a percentage/reset button, and A+, with two-pixel font-size steps from 10 to 24 px (approximately 63–150%). The default is 16 px (100%). Theme, text size, and animation preferences persist locally across reloads. This changes site text size, not the browser or embedded PDF viewer zoom. Translation/language switching is intentionally absent. Podcast playback pauses background music.

## Luxury visual theme

The theme uses ivory and warm charcoal with muted bronze accents (#b18e68 in dark mode). The home hero uses the exact transparent home.png from the supplied reference ZIP, renamed home-floating.png, with a warm CSS filter and a gentle six-second floating animation. It is a rendered 3D-looking PNG, not an interactive 3D model. The figure floats directly over the background and respects both reduced-motion settings and the site animation toggle. Verify permission to publish the reference illustration as well as the music. The constellation is a canvas component mounted across all pages, and stops moving when animations are disabled or the operating system requests reduced motion. The custom dot cursor is desktop-only; text inputs and embedded media retain their native cursors. The homepage timeline shows Unit 1, Unit 2 and Unit 3 with links to the original and revised assignments. No new dependencies are required.

To customize: edit the palette in `src/styles/global.css`, timeline and cursor styling in `src/styles/luxury.css`, particle density/speed/colors in `src/components/ParticleBackground.jsx`, and timeline labels/icons in `src/components/Timeline.jsx`. The timeline uses assignment data from `src/data/projects.js`.

## Updating your existing v3 or v4 project

If you have already edited your local site, merge only the following files from this final version. Preserve your own navbar, biography, essays, podcasts and reflection. If you have modified Home.jsx or CSS locally, merge the corresponding changes rather than overwriting them.

- `public/images/home-floating.png` (new reference image)
- `src/pages/Home.jsx` (replace the monogram hero with the floating image)
- `src/styles/global.css` (muted bronze dark palette)
- `src/styles/luxury.css` (cursor, image tint and floating animation)
- `src/components/ParticleBackground.jsx` (actual canvas particle color and opacity)

The full archive retains the original `IU Project Title` navbar from v3. To change it, edit `src/data/site.js` and `src/components/Navbar.jsx`. Your local edits are not available in this archive.


## GitHub Pages

1. Create a repository on GitHub.
2. Upload the contents of this project folder into the repository root (including the hidden `.github` folder). Do not upload `node_modules` or `dist`.
3. Ensure the default branch is `main`.
4. In repository Settings > Pages > Build and deployment, select GitHub Actions as the source.
5. Push to main or run the included workflow in the Actions tab. When deployment succeeds, open the URL displayed in the deployment job.

No custom domain is required. The workflow installs dependencies and builds the site automatically.
