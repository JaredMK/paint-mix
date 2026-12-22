import data from './data.cjs'
import cuts from './cut.cjs'
import assert from 'node:assert/strict'
globalThis.self=globalThis
const {EXHIBITS:X}=await import('../../../src/exhibits.js'), {DECOR:D,FLOORS:F}=await import('../../../src/decor.js'),{WALL_PAINTS:W}=await import('../../../src/curate.js')
assert(data.length===12 && cuts.length===13 && data.filter(q=>q.room==='First paintings').length>=4)
for(const q of data){
const room=X.find(x=>x.name===q.room)
assert(room?.paintings.find(p=>p.name.replaceAll("'","’")===q.art),q.name)
assert(!D.find(p=>p.name===q.gift))
assert(q.entries.length===4 && q.entries.join('').indexOf('!')===-1)
let req=q.task
assert(req.startsWith('Hang ')?room.paintings.some(p=>req==='Hang '+p.name+' in '+q.room):req.startsWith('Use ')?F.some(f=>req==='Use '+f[1]+' flooring in '+q.room):req.startsWith('Paint ')?W.some(f=>req==='Paint the walls of '+q.room+' '+f[1]):req.startsWith('Place ')?D.some(p=>req==='Place an '+p.name+' in '+q.room):X.some(x=>req==='Open the '+x.name+' exhibit'),req)
console.log(q.name,'OK')
}
const {ECON}=await import('../../../src/econ.js')
const {stylePrice,priceOf}=await import('../../../src/decor.js')
let covered=0,tips=0
for(const q of data){
 const req=q.task
 const fullPrice=req.startsWith('Hang ')?0:
  req.startsWith('Open ')?ECON.exhibit:
  req.startsWith('Place ')?priceOf(D.find(p=>req==='Place an '+p.name+' in '+q.room).id):
  req.startsWith('Use ')?stylePrice('floor',F.find(f=>req==='Use '+f[1]+' flooring in '+q.room)[2],false):
  stylePrice('wall',W.find(f=>req==='Paint the walls of '+q.room+' '+f[1])[2],false)
 assert.equal(q.cost,fullPrice,q.name)
 assert(q.pay>0 && Number.isInteger(q.pay))
 covered+=q.cost;tips+=q.pay
}
console.log('Max purchase coverage',covered,'Total tips',tips)
