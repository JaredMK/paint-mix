import * as T from 'three'
import {World} from '../../../hall3d/src/build.js'
import {at, makePlan, yawTo} from '../../../hall3d/src/plan.js'
import {Zone, gain, patch} from '../../../hall3d/src/kit.js'
import {addPerson} from '../../../hall3d/src/people.js'
import {bindVisitors} from '../../../hall3d/src/visitors.js'
import {imageTexture} from '../../../hall3d/src/tex.js'
import {cast} from 'guestcast'

const rooms=['masters','posters','first','first','first','first','oldmasters','impress','space','renaissance','ukiyoe','abstract']
const hallviews=[4,5,11]
const pick={masters:'ms-whistler',posters:'ps-glace',first:'flowers',oldmasters:'om-milkmaid',impress:'im-bedroom',space:'sp-earth',renaissance:'rn-ermine',ukiyoe:'uk-rain',abstract:'ab-square'}
const deco={
 masters:{fin:'panel',floor:'parquet',at:{c0:'fern',c1:'g_masters'},fixture:'sconces'},
 posters:{floor:'walnut',at:{c0:'g_posters',c1:'plant_bush'}},
 first:{floor:'parquet',at:{c0:'g_first',c1:'palm',c2:'orange',c3:'fern'}},
 impress:{floor:'bleach',at:{c1:'g_impress'}},
 space:{wall:'#2f7a86',floor:'terrazzo',fixture:'spots',at:{c0:'g_space'}},
 oldmasters:{floor:'walnut',fin:'damask',at:{c0:'g_oldmasters',c1:'fern'}},
 renaissance:{floor:'parquet',wall:'#2f7a86',fin:'tile',at:{c1:'r_amphora'}},
 ukiyoe:{wall:'#26386a',floor:'walnut',at:{c0:'g_ukiyoe'}},
 hall:{floor:'check'}
}
let world,plan,group,shown=[],rebuild
window.initHall=async ns=>{
 const [{EXHIBITS_ALL:exhibits},{hallPicture}]=await Promise.all(['/src/exhibits.js','/src/hallpics.js'].map(x=>import(x)))
 await Promise.all(['400 20px "Titan One"','700 20px Karla','800 20px Karla'].map(font=>document.fonts.load(font)))
 const open=[...new Set(['masters','posters','first',...rooms])].filter(room=>exhibits.find(x=>x.id===room))
 const done={},order={}
 for(const room of open){
  const ps=exhibits.find(x=>x.id===room).paintings
  ps.forEach((p,i)=>{done[p.id]={cols:p.colors.map(c=>c.c),avg:[94,95,87,99][i%4],at:i+1}})
  if(pick[room]){order[room]=ps.map(p=>p.id).filter(id=>id!==pick[room]);order[room].splice(Math.ceil((ps.length-1)/2),0,pick[room]);}
 }
 plan=makePlan(exhibits,{open,done,order,deco,door:'oak'})
 world=new World(document.getElementById('spot'),{});world.resize(390,844,2)
 const items=plan.all.items,cols=Math.ceil(Math.sqrt(items.length)),size=320
 const cv=document.createElement('canvas');cv.width=cols*size;cv.height=Math.ceil(items.length/cols)*size
 const ctx=cv.getContext('2d'),rects={};ctx.fillStyle='#493928';ctx.fillRect(0,0,cv.width,cv.height)
 for(let i=0;i<items.length;i+=8)await Promise.all(items.slice(i,i+8).map(async(it,j)=>{
  const pic=await hallPicture(it.p,it.d,size-10),x=(i+j)%cols*size+5,y=Math.floor((i+j)/cols)*size+5,w=pic.width,h=pic.height
  ctx.drawImage(pic,x-3,y-3,w+6,h+6);ctx.drawImage(pic,x,y)
  rects[it.src]=[(x+.5)/cv.width,(y+.5)/cv.height,(x+w-.5)/cv.width,(y+h-.5)/cv.height]
 }))
 world.setAtlas(imageTexture(cv,1),{rects})
 rebuild=key=>{
 const first=order.first.filter(id=>id!==key);first.splice(4,0,key)
 plan=makePlan(exhibits,{open,done,order:{...order,first},deco,door:'oak'})
 for(const w of plan.wings)w.people=[]
 plan.hallPeople=[]
 world.build(plan);group=world.groups.get(plan.id)
 }
 rebuild("flowers")
}
function show(obj,reflect=true){
 group.real.add(obj);shown.push(obj);
 if(reflect){const second=obj.clone();group.mirror.add(second);shown.push(second)}
}
window.getShot=n=>{
 shown.forEach(obj=>obj.removeFromParent());shown=[]
 if(n>=2&&n<=5)rebuild(["flowers","cat","light","fruit"][n-2])
 const w=plan.wings.find(w=>w.id===rooms[n])||plan.wings[0]
 const hall=hallviews.includes(n),back=false
 const x0=[-.82,.75,-.95,.06,-.33,-.9,1.24,-.98,1.55,-.75,.76,.55][n]
 const x1=[.32,-.24,.29,-.03,.42,.2,-.2,.28,-.29,.12,-.12,-.13][n]
 const depth=n===5?4.65:4.12, target=hall?plan.R-2:back?w.r0+2.51:w.r1-2.42
 const camera=at(w.psi,x0,0,target+(back?depth:-depth)),focus=at(w.psi,x1,0,target)
 const angle=yawTo(camera[0],camera[2],focus[0],focus[2])
 const pos=(x,d)=>{const [a,,b]=at(angle,x,0,d);return [focus[0]+a,0,focus[2]+b]}
 const zone=new Zone('models');zone.area=plan
 for(const i of [-1,1]){
  const d=(n%2?i:-i)>0?.61:-.25
  const [x,,z]=pos(i*((n===5?1.29:n===11?1.098:n===8?1.115:1.033)+.21*d+.03*Math.sin(n)),d)
  const yaw=angle+(n%4===0?i*1.19:i<0?-.5:2.1)+(n%2?.22:-.12)
  addPerson(zone,{x,z,yaw,seed:56+n*18+(i>0?3:1)})
 }
 const fig=cast(n),pad=new T.Group();pad.rotation.y=angle+Math.PI;pad.position.set(...pos(n===11?-.2:0,0));pad.add(fig)
 fig.traverse(o=>{
  if(!o.isMesh)return;
  const m=world.M.clay.clone();m.vertexColors=!!o.geometry.attributes.color;m.color.copy(o.material.color).multiplyScalar(2.12);m.side=o.material.side;o.material=m
 })
 show(pad)
 for(const i of n===5?[-.29,.29]:[n===11?-.2:0]){const [xx,,zz]=pos(i,0);patch(zone.geo('shade'),xx,zz,.003,[[0,gain(.52)],[.20,gain(.64)],[.46,gain(1)]],18,1,.86,angle)}
 const list=Object.keys(zone.g).map(key=>{const mesh=new T.Mesh(zone.g[key].build(),world.M[key]);mesh.userData.bucket=key;mesh.renderOrder=key==='shade'?1:0;return mesh})
 bindVisitors(zone,list);list.forEach(m=>show(m,m.userData.bucket==='clay'))
 world.scene.updateMatrixWorld(true);world.place(camera[0],camera[2],angle,-.159,world.fov0);world.render()
 return world.canvas.toDataURL()
}
