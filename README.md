# ALSAKAKER — Moonlight Adventure

GitHub Pages edition. Complete English-language HTML5 game with eight stages, seven puzzle gates, all artwork, music, mobile controls and source code.

## Publish on GitHub Pages

1. Extract this ZIP on your computer.
2. Create a GitHub repository.
3. Upload the **contents** of the extracted folder, keeping the `assets/` folder intact. Upload the files, not the ZIP itself. `index.html` must appear directly in the repository root, beside the JavaScript and CSS files.
4. Open repository **Settings → Pages**.
5. Under **Source**, choose **Deploy from a branch**.
6. Choose branch **main**, folder **/(root)**, then **Save**.
7. Open the published URL shown on the Pages settings screen after deployment completes.

No build step, npm install, API key or in-game login is required. Keep every filename and folder unchanged.

Official documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Local play

From this folder, run:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/ . On Windows, `py -m http.server 8000` is another option. Use HTTP: opening the HTML file directly does not run JavaScript modules correctly.

## Developer checks

With Node.js 22 or newer:

```sh
npm test
npm run check
```

No dependencies need installing. Detailed game rules, file structure, controls, QA limits and rights are in `DEVELOPER-GUIDE.md`. Original audio rights are in `AUDIO-CREDITS.md`.

Game progress belongs to each browser and website origin. Existing progress on the original hosted site does not automatically move to GitHub Pages.

The playable game files and assets in this package match the published Moonlight Adventure release byte for byte; only the export layout and development import paths have been adapted for GitHub Pages at the repository root.
