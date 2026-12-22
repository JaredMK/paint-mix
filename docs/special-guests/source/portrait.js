import * as T from 'three'
import {cast} from './cast.js'
const r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
r.setSize(576,800)
window.paint=(n)=>{
const scene=new T.Scene(), mesh=cast(n), bounds=new T.Box3().setFromObject(mesh), span=Math.max(2.18,(bounds.max.x-bounds.min.x)*1.48),w=span*.36
mesh.position.x-=(bounds.max.x+bounds.min.x)/2
const cam=new T.OrthographicCamera(-w,w,span/2,-span/2,.1,20)
const y=bounds.max.y*.5
cam.position.set(0,y+.79,-7);cam.lookAt(0,y,0)
scene.add(mesh,new T.HemisphereLight(0xfff5e9,0xffdac1,1.62))
const sun=new T.DirectionalLight(0xffeddc,2.1);sun.position.set(3,5,-4);scene.add(sun)
const edge=new T.DirectionalLight(0xfffcfe,2.1);edge.position.set(-4,4,3);scene.add(edge)
r.render(scene,cam);return r.domElement.toDataURL()
}
