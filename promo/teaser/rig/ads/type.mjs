// Render copy with the fonts from the game, on the same origin as the game.
import {open, ORIGIN} from '../rig.mjs';
import {PREFS, baseSave, at} from '../common.mjs';
import fs from 'node:fs';

const out = process.argv[2], now = at('10:48');
fs.mkdirSync(out, {recursive:true});
const {browser,page} = await open({width:1080,height:360,dpr:2,save:baseSave(now),time:now,prefs:PREFS,extra:{'type.html':{body:'<html><body></body></html>'}}});
await page.goto(ORIGIN+'/type.html');
await page.setContent(`<!doctype html><meta charset="utf-8">
<style>${fs.readFileSync(new URL('../../../../src/fonts.css',import.meta.url),'utf8')}</style>
<style>
body{margin:0;background:transparent;display:grid;place-items:center;width:1080px;height:360px}
div{font:94px/1.02 "Titan One";text-align:center;letter-spacing:-.024em;color:#fff9ed;-webkit-text-stroke:16px #1c2a4a;paint-order:stroke fill;text-shadow:0 9px 0 #1c2a4a}
em{font-style:normal;color:#ffcf48}
</style><div></div>`);
for(const [key,html,size] of [
  ['one','I started with<br><em>one painting.</em>',103],
  ['more','Then I needed<br><em>more walls.</em>',100],
  ['mix','Just one<br><em>more mix.</em>',114],
]){
  const width=await page.evaluate(async([html,size])=>{
    const el=document.querySelector('div');
    el.style.fontSize=size+'px';
    el.innerHTML=html;
    await document.fonts.ready;
    if (!Array.from(document.fonts).some(f=>f.family.includes('Titan') && f.status==='loaded')) throw Error('Font missing');
    return el.offsetWidth;
  },[html,size]);
  console.log(key,width);
  if(width>900)throw Error('Copy outside safe area');
  await page.screenshot({path:out+'/'+key+'.png',omitBackground:true,scale:'css'});
}
await browser.close();
