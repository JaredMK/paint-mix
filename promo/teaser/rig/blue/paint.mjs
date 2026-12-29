// Follow the same canvas from blue No. 3 to its gold frame. No edits to the game.
import { open } from '../rig.mjs';
import { arm, idle, dumpAudio, centerOf } from '../vt.mjs';
import { at, PREFS, LAYOUT, dprOf, baseSave, painting, patchSound } from '../common.mjs';
import fs from 'node:fs';
const [name, out, intro] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const L = LAYOUT[name], now = at('10:44'), id = 'uk-wave', p = painting(id);
const s = baseSave(now);
// Resume after two colors. The first three drops of Prussian blue are on the palette.
s.pt.cur[id] = { cols: p.colors.slice(0,2).map(c=>c.c), pcts:[100,100], pts:10, xp:10, seq:intro?['p','p']:['p','p','p'], res:null };
s.xp += 10;
const { browser, page, errors } = await open({ width:L.w, height:L.h, dpr:dprOf(name,name==='reels'?1.38:1), save:s, time:now, prefs:PREFS, args:['--disable-gpu','--disable-webgl','--disable-dev-shm-usage'], seed:11, audio:true, maxSec:160, patch:patchSound });
await page.clock.runFor(1500);
await page.evaluate(()=>document.fonts.ready.then(()=>1));
await arm(page,{hotspot:false});
await page.click('[data-act=gallery]'); await page.waitForTimeout(850); await idle(page,900);
await page.click('[data-act=exhibit][data-v=ukiyoe]'); await idle(page,900);
if (await page.locator('[data-act=exgo]').count()) {await page.click('[data-act=exgo]'); await idle(page,600);}
await page.click('[data-act=open][data-v=uk-wave]'); await idle(page,2500);
await page.waitForTimeout(400);
// One callback per exposure rather than the test clock's separate 16 ms rAF grid.
// Keep timers on the cumulative clock, not rounded up by a millisecond at each step.
const base = await page.evaluate(() => {
  let n=0, frames=new Map();
  window.requestAnimationFrame = fn=>{ frames.set(++n,fn); return n; };
  window.cancelAnimationFrame = id=>frames.delete(id);
  // During the long unfilmed intervals Chrome may defer a Web Animation's
  // finish event until after the next screenshot. Flush the game's own handler
  // at its due time so no drops from an earlier color remain in the next shot.
  const pending = new Map(), animate = Element.prototype.animate;
  Element.prototype.animate = function (...args) {
    const a = animate.apply(this,args);
    if (this.classList.contains('pmfly')) pending.set(a, performance.now()+a.effect.getComputedTiming().endTime);
    return a;
  };
  window.expose = time=>{
    for(const [id,fn] of [...frames]) if(frames.delete(id)) fn(performance.now());
    __sync(time);
    for(const [a,end] of pending) if(performance.now()>=end){
      pending.delete(a);
      if(a.effect.target.isConnected) { a.finish(); a.onfinish?.(); }
    }
  };
  return performance.now();
});
const meta={a0:await page.evaluate(()=>__audioNow()),events:[],fps:60,layout:name,art:[]};
let down=0,i=2,k=0,mixed=false,inArt=false,done=-1,wait=intro?0:5;
const add=key=>'[data-act=add][data-v='+key+']';
const sequence=i=>i===2?(intro?['p','n','n']:['n','n']):p.keys.flatMap(key=>Array(p.colors[i].m[key]||0).fill(key));
const action = async(f,sel)=>{
  const [x,y]=await centerOf(page,sel);
  await page.mouse.move(x,y); await page.mouse.down(); down=f+5;
  meta.events.push({f,i,sel,x,y});
};
for(let f=0;f<5400;f++){
  if (down===f) await page.mouse.up();
  const q=await page.evaluate(()=>({
    art:!!document.querySelector('.pmbox.art'), done:!!document.querySelector('[data-act=hang]'),
    paint:!!document.querySelector('.pmbox.split'), line:document.querySelector('.pmline')?.textContent
  }));
  if (q.done && done<0) {meta.done=done=f; console.log('done',f);}
  if (q.art && !inArt) {
    meta.art.push(f);inArt=true; console.log('paint',i,f,q.line);
  }
  const age=f-meta.art.at(-1);
  if(inArt && age===65 && i<16){
    await action(f,'[data-act=next]');wait=f+18;
  }
  if(inArt && q.paint){ i++; inArt=false; mixed=false;k=0; }
  if(!mixed && q.paint && f>=wait){
    const seq=sequence(i);
    if (intro && k===3) {mixed=true;} else if(k<seq.length){
      await action(f,add(seq[k++]));wait=f+(i===2?(intro?(k===1?37:20):(k===1?20:27)):10);
    }else{await action(f,'[data-act=mix]');mixed=true;}
  }
  await page.evaluate(t=>expose(t),base+f*1000/60);
  const keep=(i===2 && (!q.art || age<=62)) || (q.art && (age===54 || (i===16 && age<64))) || done>=0;
  if(keep && (name==='reels' || !(f%2) || q.art)){
    if((q.art || done>=0) && await page.locator('.pmfly').count()) throw Error('Unfinished paint at '+f);
    const data=await page.screenshot({type:'jpeg',quality:96});
    fs.writeFileSync(out+'/f'+String(f).padStart(5,'0')+'.jpg',data);
  }
  if(intro ? f===93 : done>=0 && f>=done+165){meta.frames=f+1;break;}
  await page.clock.runFor(Math.round((f+1)*1000/60)-Math.round(f*1000/60));
  await page.evaluate(()=>__audioAdvance(1000/60));
  if(f%100===0)console.log('at',f,i,q,errors.slice(-2));
}
meta.ms=meta.frames*1000/60;
meta.a1=await page.evaluate(()=>__audioNow());
fs.writeFileSync(out+'/meta.json',JSON.stringify(meta));
if((!intro && (meta.art.length!==15||done<0))||errors.length)throw Error(JSON.stringify({meta,errors}));
await dumpAudio(page,out,meta);
await browser.close();
