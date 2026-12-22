import * as T from 'three'
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setSize(1000,840)
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
function attach(p,o,x,y,z){
 if(p)p.add(o)
 o.position.set(x,y,z)
 return o
}
function mesh(p,x,y,z,g,c){
 const m=new T.Mesh(g,c?.isMaterial?c:new T.MeshStandardMaterial({color:c,roughness:.77}))
 m.castShadow=m.receiveShadow=true
 return attach(p,m,x,y,z)
}
function label(p,str,x,y,z,w,h,ink,bg=null){
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=Math.max(32,Math.round(1024*h/w))
 const ctx=canvas.getContext('2d')
 if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,1024,canvas.height)}
 ctx.fillStyle=ink;ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.font='900 '+canvas.height*.94+'px Arial, sans-serif'
 ctx.fillText(str,512,canvas.height*.53,984)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 return attach(p,new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),x,y,z)
}
const kit={T,label,
 group:(p,x=0,y=0,z=0)=>attach(p,new T.Group(),x,y,z),
 box:(p,x,y,z,w,h,d,c)=>mesh(p,x,y,z,new T.BoxGeometry(w,h,d),c),
 ball:(p,x,y,z,a,b,d,c)=>{const m=mesh(p,x,y,z,new T.SphereGeometry(1,28,18),c);m.scale.set(a,b,d);return m},
 cyl:(p,x,y,z,a,b,h,c)=>mesh(p,x,y,z,new T.CylinderGeometry(a,b,h,40),c),
 ring:(p,x,y,z,r,t,c)=>mesh(p,x,y,z,new T.TorusGeometry(r,t,12,48),c),
 rod:(p,a,b,r,c)=>{
  const d=new T.Vector3(...b).sub(new T.Vector3(...a)), mid=new T.Vector3(...a).addScaledVector(d,.5)
  const m=kit.cyl(p,...mid.toArray(),r,r,d.length(),c)
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m
 },
 path:(p,points,r,c)=>mesh(p,0,0,0,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(q=>new T.Vector3(...q))),Math.max(24,points.length*5),r,10),c)
}
window.paint=i=>{
 const scene=new T.Scene(),obj=i<6?giftsA(i,kit):giftsB(i,kit)
 scene.add(obj)
 const center=new T.Box3().setFromObject(obj).getCenter(new T.Vector3())
 const cam=new T.OrthographicCamera(-1,1,.84,-.84,.01,40)
 cam.position.set(.53,.40,1).multiplyScalar(7).add(center)
 cam.lookAt(center);cam.updateMatrixWorld()
 const bounds=new T.Box3(),v=new T.Vector3()
 obj.traverse(m=>{
  if(!m.geometry)return
  const pos=m.geometry.attributes.position
  for(let j=0;j<pos.count;j++)bounds.expandByPoint(v.fromBufferAttribute(pos,j).applyMatrix4(m.matrixWorld).applyMatrix4(cam.matrixWorldInverse))
 })
 const {x,y}=bounds.getCenter(new T.Vector3()),s=bounds.getSize(new T.Vector3())
 const r=Math.max(s.x/2,s.y/1.68)*1.12
 Object.assign(cam,{left:x-r,right:x+r,bottom:y-.84*r,top:y+.84*r})
 cam.updateProjectionMatrix()
 const light=new T.DirectionalLight(0xfff3dd,2.18)
 light.position.set(-3,6,4);light.castShadow=true
 light.shadow.mapSize.set(2048,2048)
 Object.assign(light.shadow.camera,{left:-2,right:2,top:2.5,bottom:-1,near:.1,far:15})
 light.shadow.normalBias=.002;light.shadow.bias=-.00018
 const rim=new T.DirectionalLight(0xffe4c4,1.25);rim.position.set(3,4,-4)
 scene.add(light,rim,new T.HemisphereLight(0xfffaff,0xffdfce,1.61))
 renderer.render(scene,cam)
 const data=renderer.domElement.toDataURL()
 scene.traverse(m=>{m.geometry?.dispose();m.material?.map?.dispose();m.material?.dispose()})
 light.shadow.dispose()
 return data
}
