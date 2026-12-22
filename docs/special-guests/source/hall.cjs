const fs=require('fs'),path=require('path')
const app=path.resolve(__dirname,'../../..')
const {chromium}=require(app+'/node_modules/playwright'),esbuild=require(app+'/hall3d/node_modules/esbuild')
const js=esbuild.buildSync({entryPoints:['hall-study.js'],alias:{'guestcast':path.resolve('cast.js'),'three':app+'/hall3d/node_modules/three/build/three.module.js'},write:false,bundle:true,target:'es2022'}).outputFiles[0].text
let numbers=process.argv.slice(2).map(Number);if(!numbers.length)numbers=Array.from({length:12},(_,i)=>i);
const html='<!doctype html><html><head><link rel="stylesheet" href="src/fonts.css"></head><body><canvas id="spot"></canvas></body></html>'
;(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined,args:['--no-sandbox','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']})
try{
const p=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2})
p.on('pageerror',e=>console.error("page",e));p.on('console',m=>console.log(m.text()))
await p.route('**/*',async route=>{
 const u=new URL(route.request().url());let name=decodeURIComponent(u.pathname).slice(1)
 if(u.hostname!=='guest.test')return route.abort()
 if(!name)return route.fulfill({contentType:'text/html',body:html})
 if(name==='study.js')return route.fulfill({contentType:'text/javascript',body:js})
 if(/^(art|src|assets)\//.test(name))name=app+'/'+name
 if(fs.existsSync(name))return route.fulfill({path:name})
 console.error('missing',name);await route.abort()
})
await p.goto('http://guest.test/')
await p.addScriptTag({url:'http://guest.test/study.js'})
await p.evaluate(ns=>window.initHall(ns),numbers)
for(const n of numbers){
const b64=await p.evaluate(n=>window.getShot(n),n)
const out='../out/'+'hall'+n+'.png'
fs.writeFileSync(out,Buffer.from(b64.split(',')[1],'base64')); console.info('Saved',out)
}
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
