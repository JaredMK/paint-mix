// node tools/test-paint-display.mjs — browser regressions for two-step mixing, swatches and practice sets.
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { paintMix, PM_PAINT } from '../src/mix.js';

const browser = await chromium.launch();
const rgb = c => 'rgb(' + c.join(', ') + ')';
async function check(width, height) {
  const page = await browser.newPage({ viewport: { width, height }, serviceWorkers: 'block' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.origin !== 'https://palette.test') return route.abort();
    const file = u.pathname === '/' ? 'index.html' : u.pathname.slice(1);
    return route.fulfill({ path: fileURLToPath(new URL('../' + file, import.meta.url)) });
  });
  await page.goto('https://palette.test/');
  await page.waitForFunction(() => localStorage.getItem('paintmix.v1'));
  const { rooms, save } = await page.evaluate(async () => {
    const { EXHIBITS } = await import('/src/exhibits.js');
    const sets = EXHIBITS.filter(x => !x.first);
    const s = JSON.parse(localStorage.getItem('paintmix.v1'));
    s.screen = 'play';
    return { save: s, rooms: sets.map(x => ({ id: x.id, keys: x.keys, pots: x.card.pots })) };
  });
  // The outgoing page saves the brush timer when hidden. Seed the new document after that save.
  await page.addInitScript(({ save: s, rooms }) => {
    if (location.search === '?home') s.screen = 'home';
    if (location.search === '?limited') s.econ.open[rooms[0].id] = true;
    if (location.search === '?all') for (const x of rooms) s.econ.open[x.id] = true;
    if (location.search === '?gallery') {
      s.screen = 'exhibit';
      s.pt.room = 'first';
      s.pt.seen.first = true;
      s.xp = 200;
    }
    localStorage.setItem('paintmix.v1', JSON.stringify(s));
  }, { save, rooms });
  const add = key => page.locator(`.pmpot[data-v="${key}"]`).click();
  const mix = () => page.locator('[data-act="mix"]').click();
  // Read in one step: a render between finding the element and reading it would leave a detached node with no style.
  const fill = async selector => (await page.waitForFunction(sel => { const el = document.querySelector(sel); return el && getComputedStyle(el).fill; }, selector)).jsonValue();
  const picker = page.locator('[data-act="paintsets"]'), menu = page.locator('.unl.paintsets');
  const choices = menu.locator('[data-act="paintsetpick"]');
  async function openPaints(current) {
    assert.equal(await picker.getAttribute('data-v'), current);
    await picker.click();
    await menu.waitFor();
    const active = await menu.locator('[data-act="paintsetpick"][aria-pressed="true"]').evaluateAll(els => els.map(el => el.dataset.v));
    assert.deepEqual(active, [current]);
  }
  async function pickPaints(id) {
    await menu.locator(`[data-act="paintsetpick"][data-v="${id}"]`).click();
    await menu.waitFor({ state: 'hidden' });
  }
  async function finishUnchanged(pct) {
    assert.equal(await page.locator('[data-act="mix"]').innerText(), 'Finish');
    await mix();
    // Check the first result render. Waiting for the score could hide an extra swirl.
    assert.equal(await page.locator('.pmswl, .pmblobs.go, .pmstir').count(), 0);
    assert.deepEqual(await page.locator('.pmline:not(.late) b:not(.cnt)').allTextContents(), [String(pct)]);
  }
  const blue = rgb(PM_PAINT.b.c), orange = rgb(paintMix({ r: 1, y: 1 }));
  await page.reload();
  await page.waitForSelector('.pmpot');
  assert.equal(await picker.count(), 0, 'No practice picker until an exhibit opens');
  await page.goto('https://palette.test/?limited');
  assert.equal(await page.locator('.tgc').evaluate(el => getComputedStyle(el).backgroundColor), orange);
  await add('r');
  // The limited account should have just First paintings and one open exhibit.
  await openPaints('');
  assert.deepEqual(await choices.evaluateAll(els => els.map(el => el.dataset.v)), ['', rooms[0].id]);
  await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('.unl.paintsets')).opacity) > 0.5);
  await menu.click({ position: { x: 4, y: 4 } });
  await menu.waitFor({ state: 'hidden' });
  await openPaints('');
  await page.keyboard.press('Escape');
  await menu.waitFor({ state: 'hidden' });
  assert.ok(await picker.evaluate(el => document.activeElement === el));
  await openPaints('');
  await menu.locator('[data-act="paintsetsclose"]').click();
  await menu.waitFor({ state: 'hidden' });
  await openPaints('');
  await pickPaints('');
  assert.equal(await fill('.pmblob'), rgb(PM_PAINT.r.c));
  await mix();
  assert.equal(await page.locator('.pmswl').count(), 1);
  assert.ok(await picker.isDisabled());
  await page.waitForSelector('.pmbase');
  assert.ok(await picker.isEnabled());
  await finishUnchanged(41);
  assert.equal(await fill('.pmfin'), rgb(PM_PAINT.r.c));

  // Repeat the first target, this time adding fresh paint after the trial.
  await page.goto('https://palette.test/?all');
  await add('r');
  await add('b');
  await mix();
  const purple = rgb(paintMix({ r: 1, b: 1 }));
  await page.waitForSelector('.pmbase');
  assert.equal(await fill('.pmbase'), purple);
  assert.equal(await fill('.tgdab path'), purple);
  for (let i = 0; i < 6; i++) await add('b');
  const disabled = '.pmpot:disabled .pmtn svg';
  const opacity = () => page.locator(disabled).evaluateAll(els => els.map(el => getComputedStyle(el).opacity));
  assert.deepEqual(await opacity(), ['1', '1', '1']);
  await mix();
  assert.deepEqual(await page.locator('.pmarms path').evaluateAll(els => els.map(el => getComputedStyle(el).stroke)), [purple, blue]);
  // The stir is painted on a canvas over the well and leaves once the bowl holds the mixed color.
  await page.waitForSelector('.pmstir', { state: 'attached' });
  const final = rgb(paintMix({ r: 1, b: 7 }));
  assert.equal(await fill('.pmfin'), final);
  assert.equal(await fill('.tgdab path'), final);
  // the mix hangs over the target's lower edge, so a close match still shows against the page
  assert(await page.evaluate(() => { const [d, c] = ['.tgdab path', '.tgc'].map(q => document.querySelector(q).getBoundingClientRect()); return d.top > c.top && d.bottom > c.bottom + 6; }), 'the mix hangs off the target');
  await page.waitForSelector('.tgrec:not(.late)');
  assert.deepEqual(await opacity(), ['1', '1', '1']);
  assert.equal(await page.locator('.pmstir').count(), 0);
  await openPaints('');
  const ids = await choices.evaluateAll(els => els.map(el => el.dataset.v));
  assert.deepEqual(ids.sort(), ['', ...rooms.map(x => x.id)].sort());
  const clippedRows = await choices.locator('span:first-child').evaluateAll(labels =>
    labels.filter(el => el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight).map(el => el.innerText));
  assert.deepEqual(clippedRows, []);
  for (const x of rooms) {
    await pickPaints(x.id);
    const names = await page.locator('.pmpot[data-v]').evaluateAll(els => els.map(el => el.getAttribute('aria-label')));
    const clipped = await page.locator('.pmnm').evaluateAll(els => els.filter(el => el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight).map(el => el.innerText));
    assert.deepEqual(clipped, [], x.id);
    assert.deepEqual(names, x.keys.map(k => x.pots[k] || PM_PAINT[k].name), x.id);
    await openPaints(x.id);
  }
  await pickPaints('');
  assert.deepEqual(await page.locator('.pmpot[data-v]').evaluateAll(els => els.map(el => el.dataset.v)), ['r', 'y', 'b']);

  // Starting over after the first mix: Clear empties even a full bowl, Undo brings the mix back, and the second mix scores alone.
  const button = act => page.locator(`[data-act="${act}"]`), bowl = () => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')).round);
  await page.goto('https://palette.test/?all');
  for (let i = 0; i < 8; i++) await add('b');
  await mix();
  await page.waitForSelector('.pmbase');
  assert.equal((await bowl()).res, null, 'a full bowl is a first try, not the score');
  assert.equal(await button('clear').evaluate(el => el.classList.contains('dfull')), true);
  await button('clear').click({ force: true });
  assert.equal(await page.locator('.pmbase, .pmblob').count(), 0);
  assert.equal(await fill('.tgdab path'), blue, 'the first color stays beside the target');
  assert.ok(await button('clear').isDisabled() && await button('mix').isDisabled());
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/redo-${width}.png` });
  await button('undo').click();
  assert.equal(await fill('.pmbase'), blue);
  assert.equal((await bowl()).pre, 8);
  await button('clear').click({ force: true });
  await add('r');
  await add('r');
  assert.equal(await button('mix').innerText(), 'Finish');
  await mix();
  assert.deepEqual(Object.entries((await bowl()).res.m).filter(([, n]) => n), [['r', 2]], 'the second mix scores alone');
  assert.equal(await fill('.pmfin'), rgb(PM_PAINT.r.c));

  // In a painting: Clear takes the fresh paint, then the mix; the next color starts with both tries again.
  const cur = () => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')).pt.cur.boat);
  await page.goto('https://palette.test/?gallery');
  await page.locator('[data-act="open"][data-v="boat"]').click();
  await add('r');
  await mix();
  await page.waitForSelector('.pmbase');
  await add('w');
  await button('clear').click();
  assert.deepEqual((await cur()).seq, ['r'], 'Clear takes the fresh paint first');
  await button('clear').click();
  assert.deepEqual((await cur()).seq, []);
  assert.equal(await fill('.pmdab'), rgb(PM_PAINT.r.c));
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/redo-painting-${width}.png` });
  await add('b');
  await mix();
  assert.equal(await fill('.pmfin'), blue);
  await button('next').click();
  await add('r');
  assert.equal(await button('mix').innerText(), 'Mix');

  // Undo returns Sailboat's Sky to the trial color. Only the brush stroke should play.
  await page.goto('https://palette.test/?gallery');
  await page.locator('[data-act="open"][data-v="boat"]').click();
  await add('b');
  await mix();
  await page.waitForSelector('.pmbase');
  await add('w');
  await page.locator('[data-act="undo"]').click();
  await finishUnchanged(26);
  await page.waitForFunction(() => {
    const path = document.querySelector('#ptbrush');
    const left = Number(path?.getAttribute('stroke-dashoffset'));
    return left > 0 && left < path.getTotalLength();
  });
  assert.equal(await page.locator('.pmbox.art .pton').first().evaluate(el => getComputedStyle(el).fill), blue);

  // The bottom of Home should look the same after leaving a mix in progress.
  await page.goto('https://palette.test/?home');
  await page.evaluate(() => document.fonts.ready.then(() => true));
  const footer = () => page.screenshot({ clip: { x: 0, y: height - 30, width, height: 30 } });
  const before = await footer();
  await page.locator('.home [data-act="play"]').click();
  const buttons = page.locator('.pmbtns');
  const fits = () => buttons.evaluate(row => {
    const bottom = row.getBoundingClientRect().bottom;
    return getComputedStyle(row).contain === 'paint' && bottom <= innerHeight &&
      [...row.children].every(button => button.getBoundingClientRect().bottom + (button.disabled ? 1 : 4) <= bottom);
  });
  assert.ok(await fits(), 'disabled mix buttons and their shadows fit inside the row');
  await add('r');
  assert.ok(await fits(), 'enabled mix buttons and their shadows fit inside the row');
  await mix();
  await page.locator('.play [data-act="home"]').click();
  assert.equal(await buttons.count(), 0);
  // Antialiased edges may differ by a few levels between rasters; leftover buttons differ by far more.
  const after = await footer();
  const off = await page.evaluate(async shots => {
    const [a, b] = await Promise.all(shots.map(async src => {
      const img = new Image();
      img.src = 'data:image/png;base64,' + src;
      await img.decode();
      const c = new OffscreenCanvas(img.width, img.height).getContext('2d');
      c.drawImage(img, 0, 0);
      return c.getImageData(0, 0, img.width, img.height).data;
    }));
    return a.length === b.length ? a.reduce((m, v, i) => Math.max(m, Math.abs(v - b[i])), 0) : 255;
  }, [before, after].map(x => x.toString('base64')));
  assert.ok(off <= 12, `returning from the mixer repaints the bottom of Home (off by ${off})`);
  assert.deepEqual(errors, []);
  await page.close();
  console.log(`Passed at ${width}×${height} including ${rooms.length} practice sets.`);
}
// A painting under way is on show whole at every height: Safari's bars leave an iPhone about 660 to 780 tall, and a
// landscape's box is short on any phone.
async function checkPainting(width, height) {
  const page = await browser.newPage({ viewport: { width, height }, serviceWorkers: 'block' });
  await page.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.origin !== 'https://palette.test') return route.abort();
    return route.fulfill({ path: fileURLToPath(new URL('../' + (u.pathname === '/' ? 'index.html' : u.pathname.slice(1)), import.meta.url)) });
  });
  await page.goto('https://palette.test/');
  await page.waitForFunction(() => localStorage.getItem('paintmix.v1'));
  const { save, ids } = await page.evaluate(async () => {
    const { EXHIBITS } = await import('/src/exhibits.js');
    const all = EXHIBITS.flatMap(x => x.paintings.map(p => ({ id: p.id, room: x.id, ar: (p.w || 200) / (p.h || 150) }))).sort((a, b) => a.ar - b.ar);
    return { save: JSON.parse(localStorage.getItem('paintmix.v1')), ids: [all.find(p => p.id === 'boat'), all[0], all[all.length - 1]] };
  });
  await page.addInitScript(({ save: s, ids: list }) => {
    const p = list[+location.search.slice(1)];
    if (!p) return;
    s.xp = 200; s.screen = 'exhibit'; s.pt.room = p.room; s.pt.seen[p.room] = true; s.econ.open[p.room] = true;
    localStorage.setItem('paintmix.v1', JSON.stringify(s));
  }, { save, ids });
  for (let i = 0; i < ids.length; i++) {
    await page.goto('https://palette.test/?' + i);
    await page.locator(`[data-act="open"][data-v="${ids[i].id}"]`).click();
    await page.waitForSelector('.pal');
    await page.waitForTimeout(500);
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${ids[i].id}-${width}x${height}.png` });
    const m = await page.evaluate(() => {
      const box = s => { const r = document.querySelector(s).getBoundingClientRect(); return { top: r.top, bottom: r.bottom, w: r.width, h: r.height }; };
      return { art: box('.ptview .ptsvg'), name: box('.ptname'), pal: box('.pal') };
    });
    const at = `${ids[i].id} at ${width}×${height}: ${Math.round(m.art.w)}×${Math.round(m.art.h)}`;
    if (process.env.SHOTS) console.log(at);
    assert.ok(m.art.w >= 40 && m.art.h >= 70, 'the painting shows while mixing: ' + at);
    assert.ok(m.art.top >= m.name.bottom - 1 && m.art.bottom <= m.pal.top + 1, 'the painting is clear of its name and the palette: ' + at);
  }
  await page.close();
  console.log(`Paintings show while mixing at ${width}×${height}.`);
}
// Endless's longest result line fits beside the palette's notch, never cut with an ellipsis.
async function checkResultLine(width, height) {
  const page = await browser.newPage({ viewport: { width, height }, serviceWorkers: 'block' });
  await page.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.origin !== 'https://palette.test') return route.abort();
    return route.fulfill({ path: fileURLToPath(new URL('../' + (u.pathname === '/' ? 'index.html' : u.pathname.slice(1)), import.meta.url)) });
  });
  await page.goto('https://palette.test/');
  await page.waitForFunction(() => localStorage.getItem('paintmix.v1'));
  await page.addInitScript(() => {
    const s = JSON.parse(localStorage.getItem('paintmix.v1'));
    s.screen = 'play';
    localStorage.setItem('paintmix.v1', JSON.stringify(s));
  });
  await page.reload();
  await page.locator('.psay .pmline').waitFor({ state: 'attached' });
  const m = await page.evaluate(async () => {
    const { EXACT, NEAR_WORD } = await import('/src/endless.js');
    const el = document.querySelector('.psay .pmline');
    el.className = 'pmline ok';
    await document.fonts.load('24px "Titan One"');
    return [`<b class="cnt">99</b>% match <span class="pmtail">· ${NEAR_WORD} +3</span>`, `<b class="cnt">100</b>% match <span class="pmtail">· ${EXACT.word} +${EXACT.pts}</span>`]
      .map(html => { el.innerHTML = html; return { need: el.scrollWidth, room: el.clientWidth }; });
  });
  for (const { need, room } of m) assert.ok(need <= room, `the result line is cut at ${width}×${height}: ${need} in ${room}`);
  await page.close();
}
try {
  for (const [w, h] of [[320, 568], [360, 640], [375, 667], [390, 701], [402, 714], [430, 932]]) await checkResultLine(w, h);
  for (const [w, h] of [[320, 568], [360, 640], [375, 667], [390, 664], [390, 701], [402, 690], [402, 714], [402, 750], [390, 844], [430, 932]]) await checkPainting(w, h);
  await check(390, 844);
  await check(360, 640);
} finally { await browser.close(); }
