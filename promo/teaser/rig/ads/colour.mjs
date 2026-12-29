// Capture three real Endless rounds on the game's 60 Hz clock.
import fs from 'node:fs';
import { open } from '../rig.mjs';
import { arm, idle, centerOf, audioNow, dumpAudio } from '../vt.mjs';
import { at, baseSave, PREFS, LAYOUT, dprOf } from '../common.mjs';
import { paintMix } from '../../../../src/mix.js';
import { levelOf, paintsAt } from '../../../../src/endless.js';

const [root, mode] = process.argv.slice(2);
const scout = mode === 'scout', now = at('10:48'), L = LAYOUT.reels;
const rounds = [
  { recipe: 'yyb', taps: [0, 19, 44], mix: 83 },
  { recipe: 'ryy', taps: [0, 26, 43], mix: 82 },
  { recipe: 'rbww', taps: [0, 20, 37, 61], mix: 101 }
];
for (const [j, {recipe, taps, mix}] of rounds.entries()) {
  if (mode === 'last' && j !== 2) continue;
  const out = root + '/' + j;
  fs.mkdirSync(out, {recursive:true});
  const s = baseSave(now), m = {};
  for (const key of recipe) m[key] = (m[key]||0)+1;
  s.xp = 305+5*j;
  s.streak = 2+j;
  s.rounds = 16+j;
  s.econ.b = 9-j;
  const lv = levelOf(s.xp);
  s.round = { target: { m, c:paintMix(m) }, seq:[], res:null, cap:8, lv, keys:paintsAt(lv) };
  const {page,browser,errors} = await open({width:L.w,height:L.h,dpr:scout?1:dprOf('reels',1.64),
    args:['--disable-gpu','--disable-webgl','--disable-dev-shm-usage'],
    seed:40+j, save:s,time:now,prefs:PREFS,audio:true,maxSec:15});
  await page.clock.runFor(1500);
  await page.evaluate(()=>document.fonts.ready.then(()=>1));
  await arm(page,{hotspot:false});
  await page.click('[data-act=play]');
  await page.waitForTimeout(600);
  await idle(page,1250);
  const base = await page.evaluate(() => {
    const queue = new Map();
    let id = 0;
    window.requestAnimationFrame = fn => {queue.set(++id,fn);return id;};
    window.cancelAnimationFrame = k => queue.delete(k);
    window.expose = t => {
      for (const [k,fn] of [...queue]) if (queue.delete(k)) fn(t);
      __sync(t);
    };
    return performance.now();
  });
  const meta = {a0:await audioNow(page), recipe, taps, mix, stir:mix+(160+recipe.length*95)*.06, fps:60, frames:mix+190};
  console.log(j,meta);
  for(let f=0;f<meta.frames;f++) {
    const i = taps.indexOf(f);
    if(i>=0 || f===mix) {
      const sel = i<0?'[data-act=mix]':'[data-act=add][data-v='+recipe[i]+']';
      const [x,y] = await centerOf(page,sel);
      await page.mouse.move(x,y);
      await page.mouse.down();
    }
    if (taps.includes(f-5) || f===mix+5) await page.mouse.up();
    await page.evaluate(t=>expose(t),base+f*1000/60);
    if(!scout || f%10===0) {
      const data=await page.screenshot({type:'jpeg',quality:97});
      fs.writeFileSync(out+'/f'+String(f).padStart(3,'0')+'.jpg',data);
    }
    await page.clock.runFor(Math.round((f+1)*1000/60)-Math.round(f*1000/60));
    await page.evaluate(()=>__audioAdvance(1000/60));
  }
  const result = await page.locator('body').innerText();
  console.log(result,errors);
  if (!result.includes('100%') || errors.length) throw Error('Check capture');
  meta.ms=meta.frames*1000/60;
  meta.a1=await audioNow(page);
  await dumpAudio(page,out,meta);
  fs.writeFileSync(out+'/meta.json',JSON.stringify(meta));
  await browser.close();
}
