const {fs,blob,data,cuts,hand,doc,browser,load,numbers}=require('./common.cjs')
const {visits,terms}=require('./rules.cjs')
const explain=rows=>rows.map(([n,t])=>'<p><b>'+n+'</b> · '+t+'</p>').join('')
const dir='../';const style=`
article{width:460px;background:var(--paper);overflow:hidden}header{display:flex;gap:15px;align-items:center;padding:16px 18px 14px}header b{font:22px var(--title);background:var(--gold);border-radius:12px;width:46px;height:46px;display:grid;place-items:center;box-shadow:3px 3px 0 var(--ink)}
header h2{font-size:27px}header small{display:block;font-size:15px;letter-spacing:.1px;margin-top:3px;color:#59627b}
.main{display:flex;align-items:center;position:relative;min-height:215px;background:#faf3e3}
.aside{width:157px;flex:none;align-self:stretch;display:grid;place-items:center;position:relative}
.aside img{display:block;width:157px;position:relative}
.aside:before{content:'';position:absolute;border-radius:50%;width:112px;height:16px;bottom:var(--bottom);background:radial-gradient(ellipse,#51321e3d,transparent 71%)}
.ink{padding:14px 18px;flex:1}.ink small{font-size:13px;letter-spacing:1.2px;display:block;padding-bottom:10px;color:#67627b}
.notes{line-height:1.2}footer{display:flex;gap:12px;align-items:center;font-weight:700;padding:7px 12px 7px 14px;line-height:1.12}footer img{width:44px}footer small{display:block;color:#626884;font-size:12px;letter-spacing:1.15px;margin-bottom:4px}
.hall{width:460px;height:389px;object-fit:cover;object-position:50% 48%;display:block}
`
function card(q,i){const fig=blob('../out/pose'+i+'.png')
return `<article><header><b>${numbers(i)}</b><div><h2>${q.name}</h2><small>${q.room}</small></div></header><div class=main><div class=aside style="background:${q.bg};--bottom:${[10,13,7,48,1,19,6,18,3,24,10,16][i]}px"><img src="${fig}"></div><div class=ink><small>FIRST ENTRY</small><div class=notes style="color:${q.ink};font-family:f${i};font-size:${q.size}px;transform:rotate(${q.rot}deg);line-height:${i===6?1.85:1.21}">${hand(i,q.entries[0])}</div></div></div><footer><img class=dark src="${fig}"><div><small>BEFORE YOU MEET</small>${q.hint}</div></footer><img class=hall src="${blob('../out/hall'+i+'.png')}"></article>`}
browser(async b=>{
let p=await b.newPage({viewport:{width:460,height:900},deviceScaleFactor:2})
for(const [i,q] of data.entries()){
 await load(p,doc(style,card(q,i)))
 await p.locator('article').screenshot({path:'../out/card'+i+'.jpg',quality:96})
}
const blocks=data.map((q,i)=>['# '+numbers(i)+' · '+q.name,q.bio,q.look,'**Arrival** — '+q.art+' in '+q.room+'.','**First entry**',...q.entries[0].split('\n').map(x=>'> '+x),'**Three returns**',...q.entries.slice(1).map((v,j)=>'**'+(j+1)+'**   '+v),'**Gift · '+q.gift+'**  ('+q.slot.toLowerCase()+') — '+q.item,'**Request · '+q.pay+' paint drops**','“'+q.ask+'”',q.task+'. '+(q.cost?'Guest covers up to '+q.cost+' drops.':'Hanging is free.')])
fs.writeFileSync('../entries.json',JSON.stringify(blocks))
const content=data.map((q,i)=>`<section><img src="out/card${i}.jpg" alt="${q.name} beside ordinary museum visitors"><main><p>${q.bio}</p><p>${q.look}</p><p><b>Arrival</b> · ${q.art} in ${q.room}</p><h3>Guest book</h3>${q.entries.map((v,j)=>'<blockquote><b>'+(j?'Return '+j:'First entry')+'</b><div class=notes>'+hand(i,v)+'</div></blockquote>').join('')}<h3>${q.gift}</h3><img src="out/${i?"gift"+i:"object0"}.png" alt="${q.gift}"><p>${q.item} <b>${q.slot}</b></p><h3>Tip · +${q.pay} drops</h3><p>${q.cost?'Guest covers up to '+q.cost+' drops.':'Hanging is free.'}</p><p>“${q.ask}”</p><p><b>${q.task}.</b></p></main></section>`).join('')
const other=cuts.map(([n,c,r])=>'<p><b>'+n+'</b> · '+c+' '+r+'</p>').join('')
const book=doc(`details{margin:14px 0}summary{font-weight:800;margin:0 0 10px}body{max-width:550px;margin:auto;padding:12px 12px 36px}h1{margin:20px 0;color:#1c2a4a;text-shadow:2px 3px #f6bf1c;font-size:35px}section{background:var(--paper);margin:20px 0 30px;border-radius:18px;overflow:hidden;box-shadow:4px 4px var(--ink)}section img{display:block;width:100%}main{padding:17px}h3{margin:22px 0 9px;font-size:21px}p{margin:0 0 13px}blockquote{border-left:3px solid #edb022;margin:10px 0;padding:0 8px 0 13px}blockquote b{font-size:14px;color:#55607a} .notes{margin-top:2px}.sal{font-family:Karla}`,`<h1>Special guests</h1><p>Perfect Palette · 12 museum character studies</p><p>Kit, Jo, Nils and the bowling partners can all visit with First paintings alone. Each guest brings one exclusive gift. Their request is optional and pays once. All four entries stay together.</p><details><summary>Return visits</summary>${explain(visits)}</details><details><summary>Requests and tips</summary>${explain(terms)}</details>${content}<h2>Five screens</h2>${['Guest book','Vera’s page','In the hall','Request','Gift'].map((s,i)=>'<section><img alt="'+s+'" src="out/ui'+i+'.png"></section>').join('')}<h2>The 13 cuts</h2><main>${other}</main><h3>Outside the current game</h3><p>Custom ceiling colors, furniture anywhere on the floor and edits to museum labels would each need a new feature. All 12 requests use existing controls.</p>`)
const offline=book.slice(0,book.indexOf('<style>')+7)+book.slice(book.indexOf('*{box-sizing:')).replaceAll('Karla','system-ui').replaceAll("'Titan One'","system-ui").replaceAll('font:400 26px','font:800 26px')
fs.writeFileSync(dir+'Perfect-Palette-Guests.html',offline)
await p.setViewportSize({width:390,height:844})
await p.route('https://study.test/**',r=>r.fulfill({path:require('path').resolve('..')+new URL(r.request().url()).pathname}))
await p.goto('https://study.test/Perfect-Palette-Guests.html')
const counts=await p.evaluate(()=>[document.body.scrollWidth,Array.from(document.images).filter(i=>i.naturalWidth).length,document.querySelectorAll('blockquote').length])
require('assert').deepStrictEqual(counts,[390,29,48])
})
