# Perfect Palette handover for Fable

The last gameplay release covered here is **Build pm-v217** (`22af064`, PR #207). Its GitHub Pages deployment succeeded. The takeover baseline was **pm-v198**. Build **pm-v218** adds this handover.

Read `docs/PROJECT_NOTES.md` in full and fetch the latest `main` before starting. The notes are the source of truth for product decisions. Perfect Palette is a static web game with a Capacitor iOS wrapper and a three.js museum. The installed iOS app bundles its web files. Pending physical-device profiling, keep the current architecture and focus on targeted improvements. [GitHub Pages](https://jaredmk.github.io/paint-mix/) · [pm-v217 deployment](https://github.com/JaredMK/paint-mix/actions/runs/50717771155)

## What shipped since pm-v198

| Builds | Changes |
| --- | --- |
| pm-v199–202 | Expanded museum decor, premium finishes, architecture, lighting, visitors, and front entrance options. Added adjustable wing elevations and staircases. Audited paint coverage and improved mixing presentation. |
| pm-v203–205 | Added six hours of free brushes for new players. Removed the eight-exhibit cap. Exhibits can keep growing in the Great Hall, while paid wings let players arrange and decorate a larger museum. Added **Finish all paintings** in Debug tools. |
| pm-v206 | Shipped the prior code review fixes. The catalog supplies recipes and save indices at startup and loads artwork paths as needed. Improved offline upgrades and museum resource handling. Gallery gives a museum preview after the first finished starter, then lets the player hang both paintings and pick a free Apprentice exhibit after their second distinct starter. Gallery hints only suggest an actionable change that improves the mix. |
| pm-v207–209 | **Finish** skips a second swirl if no paint was added after the first Mix. After the museum introduction, **Choose next painting** hangs the finished work and keeps the player in Gallery. Styled the Endless Paints picker. Separated Brush Refills from paint drops and awarded one every fifth level and whenever an exhibit opens, including the free Apprentice exhibit. |
| pm-v210–212 | Added 14 licensed gallery tracks, including three koto-led tracks. The full catalog is now 24 tracks. Players can browse, preview and reuse purchases throughout the museum. Exhibit recommendations were removed at Jared’s request. Fixed the exterior façade and courtyard clipping into Old Masters and other off-axis rooms. |
| pm-v213–215 | Fixed a blank startup caused by a cached older app module importing a removed music export. Kept the compatibility export, added a visible startup fallback, and verified automatic worker recovery with saves intact. Added **Set up furnished museum**. Reproduced the leftover Undo/Clear/Mix edges in WebKit and fixed the mixer row’s paint bounds. |
| pm-v216–217 | Added full tappable exhibit names to the hall map, with side labels for crowded halls. Turning off Unlimited brushes in Debug ends the remaining welcome period for that save. Turning Debug mode off clears its override. TikTok Duet uses the home splash background in both recording crops, landscape 9:8 and portrait 9:16. The portrait crop leaves room for controls on shorter screens. |

## Next assignment

Jared reports occasional uneven mixing animation and wants the paint to feel like it is really mixing. Investigate the mixer and museum in parallel if you have the capacity. If time is tight, prioritize the strongest reproducible mixing issue.

- **Mixer.** Exercise Endless and Gallery. Test adding paint after an initial mix, finishing without new paint, and the transition from swirl to scored result. Look for frame drops and jumps between renders. Aim for thick paint with distinct streaks that fold together, progressively blend, and settle into the exact computed color. Keep scoring, the two-step flow, Gallery’s brush stroke, and the paint scrape → swirl → low harp timing intact. A first Mix that reaches 100% already scores immediately. Preserve reduced-motion behavior.
- **Museum.** Use the furnished fixture to test the entrance, quick turns in busy rooms, wing and stair transitions, and opening or closing Exhibits and Decorate. Measure frame time, long frames and memory where available. Compare before and after along the same route on the same device. The full scene was slow in cloud software WebGL, which is useful for functional checks. Physical iPhone performance still needs measurement.

## Where to start

- **Mixer:** `src/app.js` contains `table()`, `playMix()`, `tryMix()`, the screen redraw, and result timing. `src/style.css` contains the SVG swirl and paint animation. `src/mix.js` defines `PMT` and the mixing interfaces. `src/spectral.js` computes the color and `src/sound.js` handles sound timing. Tests are `tools/test-paint-display.mjs` and `tools/test-paint-mixing.mjs`. If you change paint rules or trace data, also follow the catalog and audit steps in the project notes.
- **Museum:** `hall3d/src/plan.js` lays out rooms and walkable space, `build.js` builds and culls the scene, `game.js` runs the hall, `nav.js` handles walking, and `ui.js` draws the Exhibits map. Use **Settings → Debug tools → Debug mode → Set up furnished museum**, then confirm. It backs up the real save, opens all **22 exhibits / 184 paintings** across the Great Hall and four wings, and starts the entrance walk. Use **Put back the real save** to restore it. Setup and restore passed at both phone sizes in Chromium.
- **Sharing:** Museum **Share** creates a read-only snapshot. `src/museum.js` packs and stores it, and `src/visit.js` opens the guest walk-through. A mocked visit passed in WebKit. A full furnished museum share between two physical iPhones remains unverified.

## Release checklist

1. Work on a branch. Bump `BUILD` in `src/build.js` and `VERSION` in `sw.js` together from the latest main. If you edit `hall3d/src/`, run `npm --prefix hall3d run build` and include the rebuilt `src/hall3d.js`.
2. Run `npm run build:app` and relevant browser regressions at **390×844** and **360×640**. Separate browser evidence from physical iPhone results.
3. Open and merge the PR under the existing project workflow, verify the GitHub Pages deployment for the merge commit, and report the exact build ID shown at the bottom of Settings.
4. On a Mac, run `npm ci`, `npm run ios:build`, and `npm run ios:open` from an up-to-date checkout, then run on the iPhone through Xcode. For this pass, the most valuable device test is the oldest iPhone Jared plans to support.
