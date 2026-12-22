const {fs,blob,data,cuts,hand,doc,browser,load,numbers}=require('./common.cjs')
const source=fs.readFileSync('../../../src/app.js','utf8').split('\n')
const parts=(a,b=a)=>source.slice(a-1,b).join('\n')+'\n'
const take=n=>source.find(s=>s.startsWith('const '+n+' = '))+'\n'
const {topBar,walletChip,lvBadge,GEAR_TOP,DECO_IC,SHARE_IC,DROP,backBtn}=Function(`
const S={econ:{b:7,coins:186},xp:200},levelAt=()=>({lv:12}),hasGrace=()=>false,lvPips=()=>'<div class="lvrow"><div class="lvbar"><i style="width:68%"></i></div></div>'
${parts(379,390)}
${take('GEAR_BTN')+take('GEAR_TOP')+take('DECO_IC')+take('SHARE_IC')+take('backBtn')+parts(712,726)}
return {topBar,walletChip,lvBadge,GEAR_TOP,DECO_IC,SHARE_IC,DROP,backBtn}`)()
const ic=(d,s=20)=>'<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"><path d="'+d+'"/></svg>'
const chevron=ic('M9 5l7 7-7 7'),back=ic('M15 5l-7 7 7 7'),person=ic('M12 4a3.5 3.5 0 1 0 .01 7A3.5 3.5 0 0 0 12 4M5 20a7 7 0 1 1 14 0',17),book=ic('M12 6Q6 3 2.5 5v14Q7 17 12 20Q17 17 21.5 19V5Q16 3 12 6v14'),map=ic('M9 4.5L3.5 6.5v13L9 17.5l6 2 5.5-2v-13L15 6.5l-6-2zM9 4.5v13M15 6.5v13'),close=ic('M6 6l12 12M18 6L6 18'),gift=ic('M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8c-8 1-9-6-4-5q2 0 4 5c8 1 9-6 4-5q-2 0-4 5')
const pose=n=>blob('../out/pose'+n+'.png'),obj=n=>blob('../out/object'+n+'.png'),v=data[0]
const css=fs.readFileSync('../../../src/style.css','utf8')+`
body{font-size:17px}.phone{position:relative;height:844px;overflow:hidden;width:390px;padding:48px 14px 30px}
.phone .top .lvl b{font-size:16px;line-height:1.08;margin-left:4px}.phone .top{position:relative;z-index:1}.phone .tright{gap:7px}.phone .top .lvb{width:78px}.pop{position:relative;z-index:1}.pad{background:var(--panel);border-radius:13px;box-shadow:3px 3px 0 var(--ink)}
.phone .nav,.row2,.hallhead,.spread,.twobtn,.titlebar,.link,.labelled,.visit{display:flex;align-items:center;justify-content:space-between}
.phone .btn,.tag,.labelled,.link,.smooth,.visit{display:flex;gap:7px;align-items:center;justify-content:center;font:400 16px var(--title)}
.phone .btn{border-radius:13px;box-shadow:3px 3px 0 var(--ink);padding:0 12px;background:#f2e6cc;height:44px;white-space:nowrap}
.btn svg{width:20px;height:20px}.phone .golden{background:var(--gold)}.phone h2{font-size:25px}.phone h3{font-size:18px}.phone .lil{font:800 14px/1.15 Karla;color:#58637b}
.paper{background:#fffbf2;box-shadow:3px 4px 0 var(--ink);border-radius:16px;position:relative}
.glow{position:absolute;width:470px;height:455px;top:-162px;right:-137px;background:radial-gradient(circle at 78% 31%,#f8ccbf 0 29%,transparent 29.3%),radial-gradient(circle at 56% 45%,#f8ccbf 0 18%,transparent 18.2%),radial-gradient(circle at 37% 52%,#f8ccbf 0 2%,transparent 2.2%)}
.glow.end{transform:rotate(180deg);top:611px;right:110px;filter:hue-rotate(213deg)}
.titlebar{margin:22px 0 14px;position:relative}.titlebar span{font:800 15px Karla}.titlebar .lil{display:flex;align-items:center;gap:4px}
.record{padding:0 15px 0 12px;overflow:hidden}
.line{height:97px;display:flex;gap:12px;align-items:center;position:relative}
.line+.line{border-top:1.5px solid #e4dcc8}.line>div:nth-child(2){flex:1}.line .lil{margin-top:6px;font-size:15px}.line svg{width:17px;flex:none}
.line .figure{width:70px;height:83px;border-radius:14px;display:flex;align-items:center;justify-content:center}.figure img{width:64px}
.clue{font:700 17px/1.22 Karla}.row2{margin:19px auto;width:100%;position:relative}
.row2 .btn{width:51px;height:44px}.pag{font:700 16px Karla}.dimmed{opacity:.43;box-shadow:none!important}
.who{display:flex;align-items:center;gap:13px;margin:16px 0 14px;position:relative}
.who .portrait{height:122px;width:99px;background:#f4d7c7;border-radius:16px;display:grid;place-items:center}
.portrait img{width:89px}.who .lil{margin-top:5px;font-size:16px}.who .tag{margin-top:10px;background:#f6df9d;border-radius:8px;width:fit-content;padding:5px 8px;font:800 14px Karla}
.log{padding:4px 18px 5px 25px;background:linear-gradient(to right,transparent 13px,#e4ac926e 13px 14.5px,transparent 15px),#fffbf3}
.note{padding:20px 0 19px}.note+.note{border-top:1px solid #e1d7bf}.note .spread{font:800 13px Karla;color:#636880;margin-bottom:6px}.note .spread span:first-child{color:#35466a}
.pen{font:400 18px/1.48 f0;color:#243763}.twobtn{gap:12px;margin-top:18px}.twobtn .btn{flex:1;height:51px}
.hallbg{background:center center/cover no-repeat url(${blob('../out/hall0.png')})}.hallhead{gap:5px}.hallhead .tright{display:flex;gap:6px}.hallhead .btn{gap:2px;font-size:15px;padding:0 10px 0 6px}
.hallhead .lvb{width:80px}.hallhead .gear{width:42px}
.counts{display:flex;flex-direction:column;align-items:flex-start;gap:12px;position:relative;margin-top:12px}.phone .visit{background:var(--panel);height:32px;padding:0 12px;border-radius:18px;box-shadow:2px 2px 0 var(--ink);font:800 15px Karla;gap:5px}.phone .read{height:40px;font-size:15px}.phone .send{position:absolute;right:0;top:0}
.bottoms{position:absolute;bottom:43px;left:14px;right:16px}.bottoms .nav{height:55px;margin-bottom:10px;justify-content:space-between}.bottoms .btn{font-size:17px}
.said{width:266px;position:absolute;top:211px;left:62px;padding:15px 17px;text-align:center;border-radius:15px;background:#fff9ec}.said:after{content:'';width:18px;height:18px;background:#fff9ec;position:absolute;left:calc(50% - 9px);bottom:-9px;transform:rotate(45deg);box-shadow:4px 1px var(--ink)}.said .pen{margin-top:7px;font-size:17px}
.shade{position:absolute;inset:0;background:#11193379;display:grid;place-items:center;z-index:3}.pop{width:345px;box-shadow:4px 5px 0 var(--ink);background:#fffbf1;border-radius:22px;padding:22px 19px;text-align:center}.pop .btn{height:52px;font:400 18px var(--title);display:flex;align-items:center;justify-content:center;gap:9px;background:#f6bf1c;box-shadow:3px 3px var(--ink);border-radius:13px}.pop .btn svg{width:22px;height:22px}.pop .popx{position:absolute;top:10px;right:11px;width:38px;height:38px;display:grid;place-items:center}
.pop .who{text-align:left;gap:14px;margin:1px 0 18px}.pop .portrait{height:96px;width:82px}.pop .portrait img{width:69px}
.pop .who h2{font-size:21px}.pop .who .lil{font-size:15px}
.pop .pen{text-align:left;margin:12px 5px 18px;font-size:19px}
.order{padding:8px 12px;display:flex;gap:11px;text-align:left;align-items:center;background:var(--panel);border-radius:13px}.order img{width:92px}.order h3{font-size:17px}.order .lil{font-size:15px;margin-top:4px}.payment{padding:13px 3px;font:700 16px Karla}.payment b{font:400 18px var(--title);display:flex;gap:3px;align-items:center}.payment+.payment{border-top:1px solid #e2d7c6;margin-bottom:7px}.payment:last-child b{color:#286743}
.later{font:800 17px Karla;margin-top:19px}.present .lil{margin:8px 0 0;font-size:16px}
.present .seat{background:radial-gradient(ellipse at 50% 89%,#a2602c42,transparent 21%),#f9e7c1;border-radius:18px;margin:20px auto 17px;display:grid;place-items:center;height:207px}.seat img{width:214px}.present h3{font-size:21px}.present .pen{margin:12px auto 20px;text-align:center;font-size:18px}
`
const btn=(s,c='')=>'<div class="btn '+c+'">'+s+'</div>'
const bg='<div class=glow></div><div class="glow end"></div>'
const top=topBar({title:'Guest book',back:backBtn('hall')})
const bookpage='<div class=phone>'+bg+top+'<div class=titlebar><h2>Special guests</h2><div class=lil>3 of 12 met</div></div><div class="paper record">'+[0,3,5,2,6,4].map((n,i)=>{
 const q=data[n],met=i<3
 return `<div class=line><div class=figure style="background:${met?q.bg:'#e9e3d7'}"><img class="${met?'':'dark'}" src="${pose(n)}"></div><div>${met?'<h3>'+q.name+'</h3><div class=lil>'+['4 visits · Request','2 visits','1 visit'][i]+'</div>':'<div class=clue>'+q.hint+'</div>'}</div>${met?chevron:''}</div>`
}).join('')+'</div><div class=row2>'+btn(back,'dimmed')+'<div class=pag>1 of 2</div>'+btn(chevron,'golden')+'</div></div>'
const hero='<div class=portrait><img src="'+pose(0)+'"></div>'
const guest='<div class=phone>'+bg+top+'<div class=who>'+hero+'<div><h2>Vera I. Saye</h2><div class=lil>Masterpieces</div><div class=tag>4 visits</div></div></div><div class="paper log">'+v.entries.map((s,i)=>'<div class=note><div class=spread><span>'+['First visit','Second visit','Third visit','Fourth visit'][i]+'</span><span>'+['May 4','May 19','May 23','June 7'][i]+'</span></div><div class=pen>'+s+'</div></div>').join('')+'</div><div class=twobtn>'+btn(gift+'Gift')+btn('Request '+chevron,'golden')+'</div></div>'
const hall='<div class="phone hallbg"><div class=hallhead>'+btn(back+'Leave hall')+'<div class=tright>'+lvBadge()+walletChip()+GEAR_TOP+'</div></div><div class=counts><div class=visit>'+person+'9 visitors</div>'+btn(book+'Guest book','read')+btn(SHARE_IC+'Share','send')+'</div><div class="paper said"><h3>Vera I. Saye</h3><div class=pen>'+v.entries[0]+'</div></div><div class=bottoms>'+btn(back+'Masterpieces'+chevron,'nav golden')+'<div class=spread>'+btn(map+'Exhibits','golden')+btn(DECO_IC+'Decorate','golden')+'</div></div></div>'
const card=(x,t='')=>'<div class=shade><div class="pop '+t+'"><div class=popx>'+close+'</div>'+x+'</div></div>'
const req=card('<div class=who>'+hero+'<div><h2>Vera’s request</h2><div class=lil>Masterpieces</div></div></div><div class=pen>'+v.ask+'</div><div class=order><img src="'+obj(1)+'"><div><h3>Oak bench</h3><div class=lil>Either side wall</div></div></div><div class="payment spread">Bench price<b>'+DROP+'50</b></div><div class="payment spread">Vera pays you<b>'+DROP+'+30</b></div>'+btn(DECO_IC+'Decorate room','golden')+'<div class=later>Maybe later</div>')
const present=card('<h2>A gift from Vera</h2><div class=lil>First visit · Masterpieces</div><div class=seat><img src="'+obj(0)+'"></div><h3>Vera’s folding stool</h3><div class=pen>I’ve put my initials underneath.\u0020<br>In case it goes to the college.</div>'+btn('Place in a corner','golden')+'<div class=later>Keep for later</div>','present')
const screens=[bookpage,guest,hall,hall+req,hall+present]
browser(async b=>{
const p=await b.newPage({viewport:{width:390,height:844}})
for(let i=0;i<5;i++){
 await load(p,doc(css,screens[i]))
 console.log(i,await p.evaluate(()=>[...document.querySelectorAll('.row2,.twobtn,.said,.pop,.hallhead,.line h3,.lvl b')].map(a=>[a.className,a.offsetTop,a.offsetHeight,a.scrollWidth-a.clientWidth])))
 await p.screenshot({path:'../out/ui'+i+'.png'})
}
})
