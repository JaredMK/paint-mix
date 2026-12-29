// Reels type and product lock-up. The board, the paint, the title and the paper
// are isolated from the real home screen, independently of the phone's aspect.
import { open } from '../rig.mjs';
import { at, PREFS, baseSave } from '../common.mjs';
import fs from 'node:fs';
const out = process.argv[2];
fs.mkdirSync(out,{recursive:true});
const now = at('10:50'), s = baseSave(now);
const {browser,page}=await open({width:390,height:845,dpr:4,save:s,time:now,prefs:PREFS,seed:1,args:['--disable-gpu','--disable-webgl']});
await page.waitForTimeout(600); await page.clock.runFor(2200);
await page.evaluate(()=>document.fonts.ready.then(()=>1));
await page.addStyleTag({content:'body *{visibility:hidden!important}'});
await page.screenshot({path:out+'/paper.png'});
await page.addStyleTag({content:'html,body,#app{background:transparent!important}.home .hpal,.home .hpal *{visibility:visible!important}'});
await page.screenshot({path:out+'/board.png',omitBackground:true,clip:{x:12,y:42,width:366,height:382}});
const tab=page;
await tab.setViewportSize({width:1080,height:320});
await tab.setContent(`<!doctype html><meta charset=utf-8><style>${fs.readFileSync(new URL('../../../../src/fonts.css',import.meta.url),'utf8')}</style>
<style>
body{margin:0;background:transparent;display:grid;place-items:center;width:1080px;height:320px}
div{font:94px/.99 "Titan One";text-align:center;letter-spacing:-.02em;color:#fff9ed;-webkit-text-stroke:16px #1c2a4a;paint-order:stroke fill;text-shadow:0 8px 0 #1c2a4a}
b{font-weight:400;color:#ff91b3} .hook{font-size:121px} .ink{color:#1c2a4a;text-shadow:none;-webkit-text-stroke:0}
.cta{font:800 55px "Karla";letter-spacing:-.025em;-webkit-text-stroke:0;text-shadow:0 4px 1px #462511}
</style><div></div>`);
for(const [key,html,cls=''] of [
  ['hook','This blue<br>needs <b>pink.</b>', 'hook'],
  ['build','14 colors to go.','ink'],
  ['wall','That’s going in<br>my museum.'],
  ['cta','Coming soon to the App Store','cta']
]){
  const w=await tab.evaluate(async([html,cls])=>{const el=document.querySelector('div');el.innerHTML=html;el.className=cls; await document.fonts.ready;return [el.offsetWidth,getComputedStyle(el).fontFamily,Array.from(document.fonts).some(f=>f.status==='loaded')];},[html,cls]);
  console.log(key,w);
  await tab.screenshot({path:out+'/'+key+'.png',omitBackground:true,scale:'css'});
}
await browser.close();
