// node tools/daily-site-bg.mjs — draws the daily site’s paint splotches (daily/bg.webp, bg-wide.webp) as PNGs in /tmp/bg; save them as WebP, quality 62.
import { chromium } from 'playwright'; import fs from 'node:fs';
let s=11; const r=()=>{s=(s*1664525+1013904223)>>>0;return s/2**32};
// a splotch: a lumpy pool, a few thrown drops
function splot(cx,cy,R,c,i){const n=11,p=[];for(let k=0;k<n;k++){const a=k/n*6.283,q=R*(.8+r()*.42);p.push([cx+q*Math.cos(a)*1.08,cy+q*Math.sin(a)*.94])}
 let d='';for(let k=0;k<n;k++){const a=p[k],b=p[(k+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];d+=(k?'':`M${(p[n-1][0]+a[0])/2} ${(p[n-1][1]+a[1])/2}`)+`Q${a[0]} ${a[1]} ${m[0]} ${m[1]}`}
 let dr='';for(let k=0;k<7;k++){const a=r()*6.283,q=R*(1.18+r()*.45),z=R*(.025+r()*.07);dr+=`<circle cx="${cx+q*Math.cos(a)}" cy="${cy+q*Math.sin(a)}" r="${z}"/>`}
 return `<g fill="${c}" filter="url(#e)"><path d="${d}z"/>${dr}</g>`}
const Y='#fbdf92',P='#f8c6b9',B='#c3d4f4',G='#c8e5d2';
const F=`<filter id="e" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="11" result="s"/><feTurbulence type="fractalNoise" baseFrequency=".006 .11" numOctaves="3" seed="9" result="b"/><feColorMatrix in="b" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.6 0 0 0 -1.12" result="w"/><feComposite in="w" in2="s" operator="in" result="wi"/><feComponentTransfer in="wi" result="wf"><feFuncA type="linear" slope=".5"/></feComponentTransfer><feMerge><feMergeNode in="s"/><feMergeNode in="wf"/></feMerge></filter>`;
const sets={bg:[390,844,[[300,8,62,B],[8,30,70,Y],[392,330,70,P],[2,420,64,B],[372,668,86,Y],[60,800,74,G],[196,838,30,P]]],
 'bg-wide':[1440,900,[[120,110,130,Y],[330,20,54,B],[70,520,110,B],[260,850,120,G],[1330,90,120,P],[1130,20,48,Y],[1400,480,96,G],[1240,800,140,Y],[960,890,50,B]]]};
const b=await chromium.launch();
for(const [n,[W,H,L]] of Object.entries(sets)){const p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:n==='bg'?2:1.5});
 await p.setContent(`<style>*{margin:0}svg{display:block}</style><svg width="${W}" height="${H}">${F}<rect width="100%" height="100%" fill="#fff"/>${L.map((x,i)=>splot(...x,i)).join('')}</svg>`);await p.screenshot({path:`/tmp/bg/${n}.png`});}
await b.close();
