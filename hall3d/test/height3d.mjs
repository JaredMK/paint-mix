// Wing height — the actual six-riser mesh, view, purchase, smooth walking and saved museum.
// node hall3d/test/height3d.mjs [--size 360x640]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { makePlan, K, at, xf, walkable } from '../src/plan.js';
import { packMuseum, unpackMuseum } from '../../src/museum.js';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = await import('/opt/node22/lib/node_modules/playwright/index.mjs')); }
const args = process.argv.slice(2);
const [W, H] = (args[args.indexOf('--size') + 1] || '390x844').split('x').map(Number);
const root = new URL('../../', import.meta.url).pathname, out = new URL('../shots/height/', import.meta.url).pathname;
fs.mkdirSync(out, { recursive: true });
const ex = JSON.parse(fs.readFileSync(new URL('./exhibits.json', import.meta.url)));
const hall = { areas: { east: ['ukiyoe'], north: ['masters'], west: [], south: [] }, deco: { 'hall:east': { height: 'raised' }, 'hall:north': { height: 'lowered' }, 'hall:south': { height: 'invalid' } } };
const snapshot = unpackMuseum(JSON.parse(JSON.stringify(packMuseum(hall, {}, ['first', 'ukiyoe', 'masters'], 'test'))));
const p = makePlan(ex, snapshot);
const eps = 1e-7;
for (const [id, rise] of [['east', 0.9], ['north', -0.9], ['west', 0], ['south', 0]]) {
  const b = p.links.find(b => b.link.to === id), a = b.link.area;
  assert.equal(a.frame.y, rise);
  assert.equal(b.link.kind, rise ? 'stairs' : 'wing');
  assert.equal(b.link.rise, rise);
  assert.equal(a.entry.link.rise || 0, -rise || 0);
  assert(!a.clash, id + ' laid out without collision');
  // The walkable centreline stays clear and its elevation matches across the two frames.
  for (let d = p.R - 1; d <= p.R + b.link.own + 0.49; d += 0.1) {
    const [x,,z] = at(b.psi, 0, 0, d);
    assert(walkable(p, x, z), id + ' has an unbroken walkable connector');
    const y = rise * Math.max(0, Math.min(1, (d - p.R - K.stairLand) / K.stairRun));
    assert(Math.abs(p.floorY(x, z) - y) < eps, id + ': signed smooth elevation');
  }
  const [x,,z] = at(b.psi, 0, 0, p.R + b.link.own);
  const [u,v] = xf(p, a, x, z);
  assert(Math.abs(p.floorY(x,z) - (a.floorY(u,v) + a.frame.y)) < eps, 'no vertical jump on hall switch');
}
console.log('ok   shared plan: signed heights, old/default level, all connector centerlines and frame joins');
const TYPES = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.jpg':'image/jpeg', '.png':'image/png', '.svg':'image/svg+xml', '.json':'application/json', '.woff2':'font/woff2', '.webp':'image/webp' };
const server = http.createServer((q,r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, {'content-type': TYPES[path.extname(f)] || 'application/octet-stream'}); fs.createReadStream(f).pipe(r);
});
await new Promise(ok => server.listen(0, ok));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport:{ width:W,height:H }, serviceWorkers:'block' });
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if(m.type() === 'error') errors.push(m.text()); });
await page.route('https://firestore.googleapis.com/**', route => route.fulfill({ json: { fields: {} } }));
let fails=0;
const check = (ok, msg) => { console.log((ok ? 'ok   ' : 'FAIL ') + msg); if (!ok) fails++; };
const save = () => page.evaluate(() => JSON.parse(localStorage.getItem('paintmix.v1')));
const choice = id => page.locator(`[data-act="curstyle"][data-k="height"][data-v="${id}"]`);
const tab = page.locator('.cutab[data-v="height"]');
const area = (id,k) => page.waitForFunction(([id,k]) => window.__hall?.plan.areas.find(a=>a.id===id)?.height === k,[id,k]);
const idle = () => page.waitForFunction(() => !window.__hall.nav.walk, null, { timeout: 30000 });
const room = id => page.locator(`.cuchip[data-v="${id}"]`);
const entered = async () => {
  await page.click('[data-act="hall"]');
  await page.waitForFunction(() => document.documentElement.dataset.hall3d === '1');
  await page.waitForFunction(() => !window.__hall.nav.walk?.approach, null,{timeout:30000});
  await idle();
};
const openTab = async id => {
  await room('hall:' + id).click(); await tab.click(); await idle();
};
const geometry = id => page.evaluate(id => {
  const h = window.__hall, meshes = h.world.byZone.get('stairs:' + id) || [], ys = new Set();
  let treadMeshes = 0, mirrored = 0;
  for (const m of meshes) {
    if (m.userData.twin) mirrored++;
    if (!m.userData.bucket.startsWith('step:')) continue;
    treadMeshes++;
    const a = m.geometry.attributes.position, n = m.geometry.attributes.normal;
    for (let i=0; i<a.count; i++) if (n.getY(i) > .99) ys.add(Math.round(a.getY(i)*1000));
  }
  const a = h.plan.areas.find(a => a.id === id);
  const b = a.via;
  return { ys:[...ys].sort((a,b)=>a-b), treadMeshes, mirrored, y:a.frame.y, kind:b.link.kind };
},id);
const previewPose = async id => {
  await page.waitForFunction(id => {
    const {plan,nav}=window.__hall, b=plan.links.find(b=>b.link.to===id);
    const along=-Math.sin(b.psi)*nav.x-Math.cos(b.psi)*nav.z;
    return !nav.walk && !nav.hold && !nav.tele && nav.plan.id==='main' && Math.abs(along-(plan.R-.1))<.2 && Math.abs(Math.atan2(Math.sin(nav.yaw-b.psi),Math.cos(nav.yaw-b.psi))) < .16;
  }, id, {timeout:15000});
  await page.waitForTimeout(450);
  return page.evaluate(id => {
  const { plan, nav } = window.__hall, b = plan.links.find(b=>b.link.to === id), forward = -Math.sin(b.psi)*nav.x-Math.cos(b.psi)*nav.z;
  const angle = Math.atan2(Math.sin(nav.yaw-b.psi), Math.cos(nav.yaw-b.psi));
  return { area:nav.plan.id, angle, forward, R:plan.R };
},id);
};
// Sample the *real rendered eye* traversing the flight; add the active hall frame offset to the local camera Y.
const walk = (id, reverse) => page.evaluate(({id,reverse}) => new Promise(resolve => {
  const h=window.__hall, n=h.nav, p=h.plan, target=reverse?'main':id, source=n.plan.id;
  const sample = () => {
    const c=h.world.camera.position;
    return { area:n.plan.id, y:c.y+n.plan.frame.y, floor:n.plan.floorY(n.x,n.z)+n.plan.frame.y, eye:c.y, x:n.x, z:n.z,
      valid:Math.hypot(c.x-n.x,c.z-n.z)<0.1, space:n.spaceAt(n.x,n.z,{})?.kind };
  };
  let points=[sample()], t0=performance.now();
  n.toLink(reverse ? n.plan.entry : p.links.find(b=>b.link.to===id));
  const tick = () => {
    const q=sample(); if(q.valid) points.push(q);
    if((!n.walk && n.plan.id===target) || performance.now()-t0 > 30000) return resolve({source,target,finished:!n.walk&&n.plan.id===target,points});
    requestAnimationFrame(tick);
  };
  tick();
}),{id,reverse});
const reportWalk = (r, delta, name) => {
  const a=r.points.filter(q=>q.valid), first=a[0], last=a.at(-1), dy=last.y-first.y;
  const cross=a.findIndex(q=>q.area!==first.area);
  const join=cross>0 ? Math.abs(a[cross].y-a[cross-1].y) : Infinity;
  const maxStep=Math.max(...a.slice(1).map((q,i)=>Math.abs(q.y-a[i].y)));
  const eyeError=Math.max(...a.map(q=>Math.abs(q.y-q.floor-1.56)));
  check(r.finished && a.length>5 && Math.abs(dy-delta)<.06 && eyeError<.08 && join<.16 && maxStep<.45,
    name + ` (eye moved ${dy.toFixed(2)}m, join ${join.toFixed(3)}m, max frame ${maxStep.toFixed(3)}m)`);
  check(a.every(q=>q.space), name + ' stays in walkable air');
};
try {
  await page.goto('http://localhost:'+server.address().port+'/');
  await page.waitForFunction(()=>localStorage.getItem('paintmix.v1'));
  await page.evaluate(async () => {
    const { EXHIBITS } = await import('/src/exhibits.js');
    const s=JSON.parse(localStorage.getItem('paintmix.v1'));
    s.xp=2000; s.screen='gallery'; s.econ.coins=2000; s.econ.open={ukiyoe:true, masters:true}; s.pt.mig.buy=true; s.pt.tour='done';
    for(const ex of EXHIBITS.filter(x=>['first','ukiyoe','masters'].includes(x.id))) for(const p of ex.paintings.slice(0,3)) {
      s.pt.done[p.id]={cols:p.colors.map(c=>c.c),pcts:p.colors.map(()=>90),avg:90,pts:10,at:Date.now(),n:1};
      s.hall.hung[p.id]=true;
    }
    s.hall.areas={east:['ukiyoe'],north:['masters']}; s.hall.deco={}; s.hall.own={};
    localStorage.setItem('paintmix.v1',JSON.stringify(s));
  });
  await page.reload(); await entered(); await page.click('.decobtn');
  await room('hall').click(); check(!(await tab.count()),'Great Hall has no Height category');
  await room('first').click(); check(!(await tab.count()),'exhibits have no Height category');
  await openTab('east');
  check(await choice('').isDisabled() && /Free/.test(await choice('').textContent()),'East wing defaults to free Level');
  for(const [id,label] of [['raised','Raised'],['lowered','Lowered']]) check(await choice(id).locator('span').first().textContent()===label && await choice(id).locator('.pds b').textContent()==='300',label+' costs 300 drops');
  const order=()=>choice('').evaluate(e=>[...e.parentElement.children].map(b=>b.dataset.v).join(','));
  const before=await save(), catalog=await order();
  await choice('raised').click(); await area('east','raised'); await idle();
  const preview=await save(), pose=await previewPose('east');
  check(preview.econ.coins===before.econ.coins && !preview.hall.deco['hall:east']?.height && await order()===catalog,'raised preview does not spend/save/reorder');
  check(pose.area==='main' && Math.abs(pose.angle)<.20 && pose.forward>pose.R-3 && pose.forward<pose.R,'Height preview faces the actual Great Hall connector '+JSON.stringify(pose));
  const raised=await geometry('east');
  check(raised.y===.9 && raised.kind==='stairs' && raised.treadMeshes>0 && !raised.mirrored && raised.ys.join() === '0,150,300,450,600,750,900','Raised renders all six risers, matching 0.9m elevation');
  await page.screenshot({path:out+`raised-${W}.png`});
  await page.click('[data-act="curtryno"]'); await area('east',''); await idle();
  check((await geometry('east')).treadMeshes===0 && (await save()).econ.coins===before.econ.coins,'cancel restores level geometry and wallet');
  await choice('raised').click(); await area('east','raised'); await page.click('[data-act="curbuy"]');
  const buy=await save(); check(buy.hall.deco['hall:east'].height==='raised' && buy.hall.own['height:raised@hall:east'] && buy.econ.coins===before.econ.coins-300,'buying Raised charges 300 and equips it for East');
  await openTab('north');
  check(await choice('raised').locator('.pds b').textContent()==='300' && await choice('').isDisabled(),'other wing remains Level and Raised is not owned there');
  await choice('lowered').click(); await area('north','lowered'); await idle();
  const lowered=await geometry('north'); const pose2=await previewPose('north');
  check(pose2.area==='main' && Math.abs(pose2.angle)<.20,'Lowered preview faces the north connector '+JSON.stringify(pose2));
  check(lowered.y===-.9 && lowered.kind==='stairs' && lowered.treadMeshes>0 && !lowered.mirrored && lowered.ys.join() === '-900,-750,-600,-450,-300,-150,0','Lowered renders all six downward risers, matching -0.9m elevation');
  await page.screenshot({path:out+`lowered-${W}.png`});
  await page.click('[data-act="curbuy"]');
  const both=await save();
  check(both.hall.deco['hall:north'].height==='lowered' && both.hall.deco['hall:east'].height==='raised' && both.hall.own['height:lowered@hall:north'] && both.econ.coins===buy.econ.coins-300,'two wings own independent signed heights');
  await page.click('[data-act="curclose"]'); await idle();
  // North: down from main, then up. East: up from main, then down.
  for(const [id,dy] of [['north',-.9],['east',.9]]) {
    reportWalk(await walk(id,false),dy,'walking into '+id);
    await page.screenshot({path:out+`inside-${id}-${W}.png`});
    reportWalk(await walk(id,true),-dy,'walking back from '+id);
  }
  await page.evaluate(() => { const s=JSON.parse(localStorage.getItem('paintmix.v1')); s.screen='gallery'; localStorage.setItem('paintmix.v1',JSON.stringify(s)); });
  await page.reload(); await entered();
  const reload=await save();
  check(reload.hall.deco['hall:east'].height==='raised' && reload.hall.deco['hall:north'].height==='lowered' && (await geometry('east')).y===.9 && (await geometry('north')).y===-.9,'reload preserves both wing heights and rebuilt geometry');
  await page.click('.decobtn'); await openTab('east'); await choice('').click(); await area('east','');
  const reset=await save();
  check(!reset.hall.deco['hall:east'].height && reset.hall.own['height:raised@hall:east'] && reset.econ.coins===both.econ.coins,'free Level reset keeps purchased Raised');
  await choice('raised').click(); await area('east','raised');
  check((await save()).econ.coins===reset.econ.coins && (await save()).hall.deco['hall:east'].height==='raised','re-equipping owned Raised costs nothing');
  check(!errors.length,'no browser errors' + (errors.length ? ': '+errors.join(' | ') : ''));
} finally { await browser.close(); server.close(); }
process.exit(fails?1:0);
