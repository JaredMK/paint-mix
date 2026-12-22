# Reproduce the studies

These scripts run from this folder inside a checkout at 1683935. For the standalone archive, place the extracted special-guests folder under docs/ in a separate checkout at that commit. No install is needed to read the sheets or inspect the images.

With Node 24, run the following from the repository root. Use a scratch checkout because rendering overwrites the design images.

```sh
npm ci
npm --prefix hall3d ci
npm --prefix docs/special-guests/source ci
npx playwright install chromium
cd docs/special-guests/source
node verify.mjs
node portrait.cjs
node makegift.cjs
node render-gifts.cjs
node hall.cjs
node sheets.cjs
node screens.cjs
node handoff.cjs
node print.cjs
```

Set CHROMIUM_PATH to use an installed Chromium executable. WebGL must be available. The hall script accepts optional zero-based indices, e.g. `node hall.cjs 0 3 5`. The scripts use the repository's hall geometry, visitor meshes, artwork, CSS, icons and top bar. The hall renderer stages scenes in memory. It leaves game files and saves alone.

- `data.cjs` and `cut.cjs` hold the approved direction and proposed writing. The revised rules live in `rules.cjs`. Regenerate images after changing the text.
- `cast.js` dispatches indices 0–2, 3–5, 6–8 and 9–11 to the four files under `models/`. These are static poses with no walk rig. `gift.js` contains the folding stool and the reference bench. `gifts-a.js` and `gifts-b.js` contain the other eleven 3D gifts. Their studio lighting and camera live in `gift-studio.js`. Render a subset with `node render-gifts.cjs 1 4 10`.
- `hall-study.js` uses a 1.56 m eye height and an 80° vertical field of view. The usual distance is 4.12 m, increased to 4.65 m for the pair.
- `common.cjs` supplies fonts and helpers. `screens.cjs` extracts UI snippets at fixed lines from the reference game's app.js. Check those lines if using another version. `print.cjs` generates the PDF and three overview images. The offline HTML uses relative paths, so keep it beside the out folder.
- For the game's current behavior read docs/PROJECT_NOTES.md, hall3d/src/people.js, hall3d/src/talk.js and src/decor.js. In-room gift placement, state, rendering integration and interactions would be separate work.
