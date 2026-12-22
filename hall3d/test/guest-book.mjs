// Exercise the bundled hall, book and sponsored preview against a save from before guests.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  const errors = [];
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
  page.on('pageerror', e => { errors.push(e.message); console.error(e.message); });
  await page.route('**/*', r => {
    const u = new URL(r.request().url());
    if (u.origin !== 'https://guest.test') return r.abort();
    return r.fulfill({ path: fileURLToPath(new URL('../../' + (u.pathname.slice(1) || 'index.html'), import.meta.url)) });
  });
  await page.addInitScript(() => {
    if (!sessionStorage.seed) return;
    localStorage.setItem('paintmix.v1', sessionStorage.seed);
    sessionStorage.removeItem('seed');
  });
  const tap = name => page.locator(`[data-act="${name}"]`).first().click();
  const shot = name => process.env.GUEST_SHOTS ? page.screenshot({path: process.env.GUEST_SHOTS + '/' + name + '.png'}) : null;
  await page.goto('https://guest.test/');
  await page.waitForSelector('.scr.home');
  await page.evaluate(async () => {
    const { findPainting } = await import('/src/exhibits.js');
    const s = JSON.parse(localStorage.getItem('paintmix.v1'));
    delete s.guests;
    s.xp = 2000; s.screen = 'hall'; s.econ.coins = 0; s.econ.open.masters = true;
    s.pt.tour = 'done'; s.pt.freeRoom = 'masters'; s.hall.v3 = 5;
    for (const id of ['cat','boat','ms-whistler']) {
      const cols = findPainting(id).colors.map(c => c.c);
      s.pt.done[id] = { cols, pcts: cols.map(() => 88), avg: 88, pts: 20, at: 1, n: 1 };
    }
    sessionStorage.seed = JSON.stringify(s);
  });
  await page.reload();
  await page.waitForFunction(() => window.__hall?.world.guest?.guest.index === 0);
  await page.waitForFunction(() => !window.__hall.nav.walk);
  // The book on its stand: seen from the way in, nobody walks through it, a tap walks up and opens the guest list.
  const stand = (from) => page.evaluate(from => {
    const { nav, world, ui, plan } = window.__hall, b = plan.book;
    if (from === 'door') nav.jump(plan.start.x, plan.start.z, plan.start.yaw, 0);
    else nav.jump(b.read[0], b.read[1], b.ry, -.5);
    nav.update(0); world.render();
    return ui.app.project(b.x, .95, b.z);
  }, from);
  // however the visitor stood, the page opens only with the book right in front of them
  const facing = async () => {
    const at = await page.evaluate(() => {
      const { nav, plan } = window.__hall, b = plan.book, d = Math.hypot(nav.x - b.x, nav.z - b.z);
      const off = Math.atan2(nav.x - b.x, nav.z - b.z) - nav.yaw;
      return { d, off: Math.abs(Math.atan2(Math.sin(off), Math.cos(off))), pitch: nav.pitch };
    });
    assert(at.d < 1.3 && at.d > .6, `stands ${at.d} m from the book`);
    assert(at.off < .03 && at.pitch < -.4, `not looking at the book: ${JSON.stringify(at)}`);
  };
  const openBook = async () => {
    await page.waitForFunction(() => window.__hall?.plan?.book && !window.__hall.nav.walk);
    await page.evaluate(() => {
      const { nav, plan } = window.__hall, b = plan.book;
      nav.jump(b.read[0], b.read[1], b.ry + 2.6, 0);      // right by it, back turned
      nav.toBook();
    });
    await page.waitForSelector('.gblist');
    await facing();
  };
  await stand('read'); await shot('book-close');
  const book = await stand('door');
  await shot('book-door');
  assert(book.x > 20 && book.x < 370, `the book is out of view from the door: ${book.x}`);
  await page.mouse.click(book.x, book.y);
  await page.waitForSelector('.gbunmet');
  await facing();
  await tap('gbback');
  await page.waitForFunction(() => window.__hall?.world.guest && !window.__hall.nav.walk);
  const guest = await page.evaluate(() => {
    const { nav, world, ui } = window.__hall;
    const { x, z, cx, cz, yaw, height } = world.guest;
    nav.jump(cx, cz, yaw, -.159); nav.update(0); world.render();
    return ui.app.project(x, height * .55, z);
  });
  await shot('normal');
  await page.mouse.click(guest.x, guest.y);
  await page.waitForSelector('.h3-guest .h3-read');
  assert.equal(await page.isVisible('.h3-bub.h3-on'), false);
  await shot('focus');
  await page.click('.h3-guest .h3-read');
  await page.waitForSelector('.gbpresent');
  await shot('gift');
  await tap('gbplace');
  await page.waitForSelector('#hall3d.deco');
  await page.waitForFunction(() => !window.__hall.nav.walk);
  await shot('preview');
  await tap('gbconfirm');
  await page.waitForFunction(() => window.__hall?.world.guest?.guest.index === 3);
  await openBook();
  await tap('gbguest');
  await tap('gbrequest');
  await tap('gbaccept');
  await page.waitForSelector('#hall3d.deco');
  await page.waitForFunction(() => !window.__hall.nav.walk);
  if (process.env.GUEST_SHOTS) await page.waitForTimeout(2500);
  await shot('bench');
  await tap('gbconfirm');
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')));
  assert.equal(saved.econ.coins, 30);
  assert.equal(saved.hall.deco.masters.at.c0, 'sg0');
  assert.equal(saved.hall.deco.masters.at.wl, 'bench_oak');
  // A related painting goes up and its guest drops in beside it: Nils at a ship on a side wall, then Vera at the far wall.
  for (const [guest, id, reach] of [[4, 'ms-temeraire', 3.2], [0, 'ms-mona', 3.6]]) {
    await page.evaluate(async ([guest, id]) => {
      const { findPainting } = await import('/src/exhibits.js');
      const s = JSON.parse(localStorage.getItem('paintmix.v1'));
      const cols = findPainting(id).colors.map(c => c.c);
      if (!s.guests.visits.some(v => v.i === guest)) s.guests.visits.push({ i: guest, at: 1, read: true });
      s.guests.visits.forEach(v => { v.read = true; });
      s.pt.done[id] = { cols, pcts: cols.map(() => 88), avg: 88, pts: 20, at: 1, n: 1 };
      if (guest === 0) delete s.hall.deco.masters.at.c0;
      s.screen = 'hall';
      sessionStorage.seed = JSON.stringify(s);
    }, [guest, id]);
    await page.reload();
    await page.waitForFunction(id => window.__hall?.world.guest?.guest.near === id, id);
    await page.waitForFunction(() => !window.__hall.nav.walk);
    const away = await page.evaluate(() => {
      const { nav, world } = window.__hall, { x, z, cx, cz, yaw, wing, guest } = world.guest;
      const it = wing.items.find(q => q.id === guest.near);
      nav.jump(cx, cz, yaw, -.159); nav.update(0); world.render();
      return Math.hypot(it.pos[0] - x, it.pos[2] - z);
    });
    await shot('near-' + id);
    assert(away < reach, `guest ${away} m from ${id}`);
  }
  await openBook();
  await page.locator('[data-act="gbguest"][data-v="0"]').click();
  await shot('near-note');
  await tap('gbgift');
  await tap('gbplace');
  await page.waitForSelector('#hall3d.deco');
  for (const slot of ['c0', 'c1', 'c2', 'c3']) {
    await page.locator(`[data-act="gbslot"][data-v="${slot}"]`).click();
    await page.waitForFunction(() => !window.__hall.nav.walk);
    await page.waitForTimeout(500);
    await shot('corner-' + slot);
  }
  assert.deepEqual(errors, []);
  console.log('Guest in the bundled hall, tap, placement, next guest and sponsored request passed.');
} finally { await browser.close(); }
