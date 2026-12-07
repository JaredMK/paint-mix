# Paint Mix

Match the colour by squirting red, yellow, blue, black and white into the bowl, then Mix. A spin-off of the Paint Mix
mini-game in Tic Tac Chaos (its colour maths, scoring bands and table are copied from there, `src/mix.js`).

- **Endless**: a new colour after every mix, no timer, no game over. A streak counts mixes of 85% or better; anything
  under resets it. Every 5 good mixes is a level; the targets get more involved (more paints, uneven amounts) and from
  level 6 the bowl holds 7, then 8 squirts.
- **Paintings**: eight colouring-book pictures, from 8 colours to 20 (`src/paintings.js`: flat SVG shapes drawn by
  hand, each colour a recipe the bowl can make). One colour at a time: match it, and the paint you actually mixed is
  brushed into its part of the picture. Finished, your version sits beside the original with its average match and
  stars (70 / 85 / 92%). The gallery keeps your best version of each; a painting left part way waits where it was.
- Works offline once loaded (service worker), installs to the home screen. Progress, the round in progress and the
  test-week stats live in localStorage. Long-press the title on the home screen for the stats and "Copy as text".

Plain static files: open `index.html` through any web server. Deployed by GitHub Pages from `main`.
When you change a file, bump `VERSION` in `sw.js` so installed copies pick it up.

Fonts: Luckiest Guy and Comic Neue (SIL Open Font License 1.1), embedded in `src/fonts.css`.
