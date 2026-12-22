const fs=require('fs'), {chromium}=require('playwright'), es=require('../../../hall3d/node_modules/esbuild')
const indices=process.argv.slice(2).map(Number)
if(!indices.length)for(let i=1;i<12;i++)indices.push(i)
const imports=[...new Set(indices.map(i=>i<6?'A':'B'))].map(k=>'import {gifts'+k+'} from "./gifts-'+k.toLowerCase()+'.js"').join('\n')
const js=es.buildSync({nodePaths:[require('path').resolve('../../../hall3d/node_modules')],stdin:{contents:imports+'\n'+fs.readFileSync('gift-studio.js','utf8'),resolveDir:process.cwd()},write:false,bundle:true}).outputFiles[0].text
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader']})
 try {
 const p=await b.newPage()
 p.on('pageerror',console.log)
 await p.addScriptTag({content:js})
 for(let i of indices){
  const v=await p.evaluate(i=>window.paint(i),i)
  fs.writeFileSync('../out/gift'+i+'.png',Buffer.from(v.split(',')[1],'base64'))
 }
 }finally{await b.close()}
})()
