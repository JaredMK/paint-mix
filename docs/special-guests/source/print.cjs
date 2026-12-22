const {fs,browser,load,doc,data}=require('./common.cjs')
process.chdir(require('path').resolve(__dirname,'..'))
const txt=fs.readFileSync('README.md','utf8'),part=txt.split(/^## /m),pages=[]
const pic=f=>'<img src="data:image/'+(f.endsWith('jpg')?'jpeg':'png')+';base64,'+fs.readFileSync('out/'+f).toString('base64')+'">'
function body(str){return str.replaceAll('\n>\n> Sal','<br>Sal').trim().split(/\n+/).filter(t=>t&&!t.startsWith('![')&&!t.startsWith('[Hall')).map(t=>t.replace(/^[->] /,'').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[(.*?)\]\(.*?\)/g,'$1')).map(t=>'<p>'+t+'</p>').join('')}
function page(label,content){pages.push('<section><header>PERFECT PALETTE &nbsp; / &nbsp; '+label+'<span>'+String(pages.length+1).padStart(2,'0')+'</span></header>'+content+'</section>')}
const text=i=>part[i].split('\n').slice(1).join('\n')
const panel=(label,h,n)=>page(label,'<h1>'+h+'</h1><div class="intro">'+body(text(n))+'</div>')
page('MUSEUM DESIGN &nbsp; · &nbsp; pm-v235','<h1>Special guests</h1><h3>12 guest stories &nbsp; / &nbsp; 48 visits &nbsp; / &nbsp; 12 gifts &nbsp; / &nbsp; 5 screens</h3><div class="intro">'+body(text(1))+'<h2>In this edition</h2><p>Vera, Kit and Inez have new silhouettes or colors. Nils has timed the sunset. Tap a visitor to read their page without a bubble across the painting. Guests now pay for their requests, with a separate tip for you.</p><p><b>2–3</b> &nbsp; Returns and requests &nbsp; · &nbsp; <b>4–6</b> &nbsp; Gift studies &nbsp; · &nbsp; <b>7–18</b> &nbsp; The cast</p><p><b>19–23</b> &nbsp; Phone screens &nbsp; · &nbsp; <b>24–25</b> &nbsp; The 13 cuts</p><h2>Scope</h2>'+body(text(8).split('See [')[0])+'</div>')
panel('GUEST BOOK &nbsp; / &nbsp; PACING','When guests return',2)
const table='<table><tr><th>Guest</th><th>Request</th><th>Covered</th><th>Tip</th></tr>'+data.map(q=>'<tr><td>'+q.name+'</td><td>'+q.task+'</td><td>'+q.cost+'</td><td>+'+q.pay+'</td></tr>').join('')+'<tr><th>Total</th><th>Maximum spend in drops</th><th>900</th><th>+505</th></tr></table>'
page('GUEST BOOK &nbsp; / &nbsp; PAINT DROPS','<h1>What each guest pays</h1><div class="intro">'+body(text(3).split('|')[0])+table+body(text(3).split('|').pop())+'</div>')
function gift(q,i,full){
 return '<div class="study"><div style="background:'+q.bg+'">'+pic(i?'gift'+i+'.png':'object0.png')+'</div><h4>'+q.gift+'</h4><b>'+q.name+' &nbsp; · &nbsp; '+q.slot+'</b>'+(full?'<p>'+q.item+'</p>':'')+'</div>'
}
for(let k of [0,4,8]){
 page('FIRST VISIT &nbsp; / &nbsp; GIFTS &nbsp; · &nbsp; '+(k/4+1)+' OF 3','<div class="grid">'+data.slice(k,k+4).map((q,i)=>gift(q,i+k,true)).join('')+'</div>')
}
part[5].split('### ').slice(1).forEach((s,i)=>{const [n,...r]=s.split('\n');page('GUEST BOOK &nbsp; / &nbsp; '+n.toUpperCase(),'<main><div>'+pic('card'+i+'.jpg')+'</div><article><h2>'+n.slice(n.indexOf(' ')+1)+'</h2>'+body(r.join('\n')).replace(/<\/b><\/p><p>/g,'</b> &nbsp; ')+'</article></main>')})
part[6].split('### ').slice(1).forEach((s,i)=>{const [n,...r]=s.split('\n');page('SCREEN STUDY &nbsp; / &nbsp; 390 × 844','<main class="ui"><div>'+pic('ui'+i+'.png')+'</div><article><h1>'+n.slice(3)+'</h1>'+body(r.join('\n'))+'</article></main>')})
const cut=part[7].trim().split('\n').slice(1).filter(Boolean)
for(let i of [0,7])page('DESIGN NOTES &nbsp; / &nbsp; '+(i?'08–13':'01–07'),'<h1>The 13 cuts</h1><div class="intro">'+body(cut.slice(i,i+7).join('\n'))+'</div>')
const css=fs.readFileSync('../../src/fonts.css','utf8').split('/* Room lettering')[0]+`
@page{size:960px 940px;margin:0}*{box-sizing:border-box}body{margin:0;font:500 20px/1.28 Karla;color:#1c2a4a}section{padding:30px 36px;width:960px;height:940px;break-after:page;background:#fffbf3}header{font-weight:800;letter-spacing:2px;border-bottom:5px solid #f6bf1c;padding-bottom:14px;margin-bottom:20px}span{float:right}h1,h2{font:400 42px 'Titan One';margin:0 0 14px}h2{font-size:30px}h3{margin:6px 0 24px}p{margin:0 0 12px}main{display:grid;grid-template-columns:460px auto;gap:24px;align-items:center;height:812px}img{width:100%;display:block;border-radius:16px}article{font-size:19px;line-height:1.23}.ui{grid-template-columns:370px auto;gap:54px}.ui article{font-size:26px}.intro{font-size:22px}.intro p{margin-bottom:15px}b{font-weight:850}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.study{font-size:18px}.study>div{display:grid;place-items:center;border-radius:18px;height:251px}.study img{width:98%;height:245px;object-fit:contain}
h4{font:400 24px 'Titan One';margin:10px 0 1px}.study b{color:#4c5670;font-size:17px}.study p{margin:5px 0 0;line-height:1.16}
table{border-collapse:collapse;width:100%;font-size:17px;margin:12px 0 15px}th,td{text-align:left;padding:4px 9px}th{background:#f6bf1c}tr:nth-child(even){background:#f3e9d2}td:nth-child(n+3),th:nth-child(n+3){text-align:right}
`
browser(async b=>{
 const p=await b.newPage()
 await load(p,'<!doctype html><html><title>Perfect Palette · Special guests</title><style>'+css+'</style><body>'+pages.join('')+'</body></html>')
 const sizes=await p.evaluate(()=>{
  for(const e of document.querySelectorAll('article,.intro')){
   const max=e.tagName==='ARTICLE'?805:e.parentElement.getBoundingClientRect().bottom-e.getBoundingClientRect().top-27
   while(e.offsetHeight>max&&parseFloat(getComputedStyle(e).fontSize)>12)e.style.fontSize=(parseFloat(getComputedStyle(e).fontSize)-.5)+'px'
  }
  return [...document.querySelectorAll('section')].map(e=>[e.scrollHeight,e.lastElementChild.getBoundingClientRect().bottom-e.getBoundingClientRect().top])
 })
 console.log(sizes)
 if(sizes.some(([h,b])=>h>940||b>935))throw new Error('page overflow')
 await p.pdf({path:'Perfect-Palette-Guests.pdf',printBackground:true,preferCSSPageSize:true})
 const gallery=await b.newPage({viewport:{width:1290,height:1200},deviceScaleFactor:1.5})
 await load(gallery,doc(css+`body{background:#fffbf3;padding:36px}
 .grid{grid-template-columns:repeat(3,1fr);gap:29px 20px}.study{font-size:20px}.study>div{height:274px}.study img{height:265px}
 h1{font-size:44px}header{padding-bottom:20px;margin-bottom:30px}header span{font:800 18px Karla;letter-spacing:0}
 `,'<header>PERFECT PALETTE &nbsp; / &nbsp; SPECIAL GUESTS<span>12 exclusive gifts</span></header><h1>First visits</h1><div class="grid">'+data.map((q,i)=>gift(q,i,false)).join('')+'</div>'))
 await gallery.screenshot({path:'Perfect-Palette-Gifts.jpg',fullPage:true,quality:95})
 for(const [name,imgs,n,w,gap] of [['Cast.jpg',data.map((_,i)=>pic('card'+i+'.jpg')),3,640,15],['Screens.png',Array.from({length:5},(_,i)=>pic('ui'+i+'.png')),5,390,10]]){
  const a=await b.newPage({viewport:{width:n*w+(n+1)*gap,height:500}})
  await load(a,doc('body{display:grid;gap:'+gap+'px;padding:'+gap+'px;grid-template-columns:repeat('+n+',1fr)}img{display:block;width:100%}',imgs.join('')))
  await a.screenshot({path:'Perfect-Palette-'+name,fullPage:true,...(name.endsWith('jpg')?{quality:94}:{})})
 }
})
