const fs=require('fs'),{chromium}=require('playwright'),data=require('./data.cjs'),cuts=require('./cut.cjs')
let fonts=fs.readFileSync('../../../src/fonts.css','utf8').split('/* Room lettering')[0]
const blob=(path,type='image/png')=>'data:'+type+';base64,'+fs.readFileSync(path).toString('base64')
const numbers=i=>('0'+(i+1)).slice(-2)
;[...data.map(q=>q.font),'comic-neue'].forEach((s,i)=>fonts+='@font-face{font-family:f'+i+';src:url('+blob('node_modules/@fontsource/'+s+'/files/'+s+'-latin-400-normal.woff2','font/woff2')+')} ')
const css=fonts+`
*{box-sizing:border-box}body{margin:0;color:#1c2a4a;background:#f0ede6;font:500 18px/1.33 Karla;--ink:#1c2a4a;--gold:#f6bf1c;--tan:#f2e6cc;--title:'Titan One';--paper:#fffbf3}
h1,h2,h3,p,blockquote{margin:0}h1,h2,h3{font:400 26px/1.14 var(--title)}small{font-weight:800;font-size:14px;letter-spacing:.55px}
.dark{filter:brightness(0) saturate(100%) invert(14%) sepia(19%) saturate(1952%) hue-rotate(183deg) brightness(95%)}
.notes{white-space:pre-line}.sal{display:block;font:600 1em/1.1 f12;color:#274682}
`
const hand=(n,msg)=>msg.replace(/\nSal · (.*)/,'<span class="sal">Sal · $1</span>')
const doc=(sty,body)=>'<!doctype html><html lang=en><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><title>Perfect Palette · Special guests</title><style>'+css+sty+'</style><body>'+body+'</body></html>'
async function browser(cb){const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined,args:['--no-sandbox']});try{await cb(b)}finally{await b.close()}}
async function load(p,html){await p.setContent(html);await p.evaluate(async()=>{await document.fonts.ready; await Promise.all([...document.images].map(i=>i.decode()))})}
module.exports={fs,blob,data,cuts,hand,doc,browser,load,numbers}
