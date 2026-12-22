import * as T from 'three'
import {Geo,lin} from '../../../hall3d/src/geo.js'
import {Zone} from '../../../hall3d/src/kit.js'
import {addPiece} from '../../../hall3d/src/decor3d.js'
let r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
r.setSize(800,690)
window.paint=(n)=>{
const sc=new T.Scene(),g=new Geo(),zone=new Zone('seat')
if(n===1)addPiece(zone,new T.Matrix4(),{m:'bench'},1,false)
else{
const rod=(a,b,r,c)=>g.tube([a,b],r,14,lin(c),true)
for(const s of [-1,1]){
for(const j of [-1,1]){
 const z=s*.168+j*.021
 rod([j*.179,.02,z],[-j*.178,.445,z],.023,j>0?'#99421a':'#b3622b')
 rod([j*.192,.007,z], [j*.17,.039,z],.025,'#38272a')
}
 rod([0,.232,s*.102],[0,.232,s*.218],.017,'#df9a38')
 rod([s*.178,.445,-.207],[s*.178,.445,.207],.023,'#974628')
 rod([s*.14,.068,-.163],[s*.14,.068,.165],.014,'#a15e36')
}
for(let i=0;i<22;i++){
 const x=-.18+.36*i/22,x2=x+.36/22,y=x=>.434+x*x
 g.quad([x,y(x),-.178],[x,y(x),.178],[x2,y(x2),.178],[x2,y(x2),-.178],{c:lin([2,3,18,19].includes(i)?'#913437':'#efb54f')})
 for(const j of [-1,1])rod([x,y(x),.178*j],[x2,y(x2),.178*j],.0055,'#d99339')
}
}
const scale=n===1?.60:.392,cam=new T.OrthographicCamera(-scale,scale,scale*.8625,-scale*.8625,.05,20)
const mesh=new T.Mesh((n===1?zone.g.clay:g).build(),new T.MeshStandardMaterial({color:n===1?0xbbbbbb:0xffffff,vertexColors:true,side:T.DoubleSide,roughness:.89}));if(n===1)mesh.scale.setScalar(.735)
mesh.rotation.y=.52;sc.add(mesh,new T.HemisphereLight(0xfffbf6,0xffdcc3,1.59))
const sun=new T.DirectionalLight(0xfff4dc,2.05);sun.position.set(2,5,-3);sc.add(sun)
cam.position.set(0,2.55,-6);cam.lookAt(0,n===1?.18:.25,0)
r.render(sc,cam);return r.domElement.toDataURL()
}
