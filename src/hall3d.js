var mu=0,yc=1,gu=2;var Or=1,xu=2,Js=3,ji=0,mn=1,ui=2,ps=0,$s=1,_c=2,vc=3,Mc=4,ya=5;var Ii=100,yu=101,_u=102,vu=103,Mu=104,Fr=200,ms=201,bu=202,Su=203,bc=204,Sc=205,wu=206,Tu=207,kr=208,Eu=209,Au=210,Ru=211,Cu=212,Iu=213,Pu=214,Ho=0,Go=1,Vo=2,zs=3,Wo=4,Xo=5,qo=6,Yo=7,wc=0,Lu=1,Nu=2,fi=0,Tc=1,Ec=2,Ac=3,Rc=4,Cc=5,Ic=6,Pc=7;var Lc=300,gs=301,Ks=302,_a=303,va=304,Hs=1e3,ai=1001,Zo=1002,je=1003,Du=1004;var Br=1005;var en=1006,Ma=1007;var Yn=1008;var Pn=1009,Nc=1010,Dc=1011,js=1012,ba=1013,Zn=1014,Jn=1015,$n=1016,Sa=1017,wa=1018,xs=1020,Uc=35902,Oc=35899,Fc=1021,kc=1022,Kn=1023,Ri=1026,Pi=1027,Bc=1028,Ta=1029,Qi=1030,Ea=1031;var Aa=1033,zr=33776,Hr=33777,Gr=33778,Vr=33779,Ra=35840,Ca=35841,Ia=35842,Pa=35843,La=36196,Na=37492,Da=37496,Ua=37488,Oa=37489,Wr=37490,Fa=37491,ka=37808,Ba=37809,za=37810,Ha=37811,Ga=37812,Va=37813,Wa=37814,Xa=37815,qa=37816,Ya=37817,Za=37818,Ja=37819,$a=37820,Ka=37821,ja=36492,Qa=36494,tl=36495,el=36283,nl=36284,Xr=36285,il=36286;var vr=2300,Jo=2301,Bo=2302,fc=2303,dc=2400,pc=2401,mc=2402;var Uu=3200;var sl=0,Ou=1,jn="",ln="srgb",Mr="srgb-linear",br="linear",Ae="srgb";var zo=7680;var Fu=519,ku=512,Bu=513,zu=514,zc=515,Hu=516,Gu=517,Hc=518,Gc=519,Vu=35044;var Vc="300 es",Un=2e3,Sr=2001;function pp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function mp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wu(){let i=wr("canvas");return i.style.display="block",i}var Zh={},Gs=null;function Wc(...i){let t="THREE."+i.shift();Gs?Gs("log",t,...i):console.log(t,...i)}function Xu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function re(...i){i=Xu(i);let t="THREE."+i.shift();if(Gs)Gs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ae(...i){i=Xu(i);let t="THREE."+i.shift();if(Gs)Gs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _r(...i){let t=i.join(" ");t in Zh||(Zh[t]=!0,re(...i))}function qu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Yu={[Ho]:Ho,[Vo]:qo,[Wo]:Wo,[zs]:Xo,[Go]:Go,[qo]:Vo,[Yo]:Yo,[Xo]:zs},ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xl=Math.PI/180,$o=180/Math.PI;function qr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function gp(i,t){return(i%t+t)%t}function ql(i,t,e){return(1-e)*i+e*t}function Zu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xp(i,t){if(t.constructor===Float32Array)return i;let e=Xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yp(i,t){if(t.constructor===Float32Array)return i;let e=Xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ye=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let c=n[s+0],a=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(u!==x||c!==f||a!==d||h!==g){let m=c*f+a*d+h*g+u*x;m<0&&(f=-f,d=-d,g=-g,x=-x,m=-m);let p=1-l;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);p=Math.sin(p*y)/M,l=Math.sin(l*y)/M,c=c*p+f*l,a=a*p+d*l,h=h*p+g*l,u=u*p+x*l}else{c=c*p+f*l,a=a*p+d*l,h=h*p+g*l,u=u*p+x*l;let y=1/Math.sqrt(c*c+a*a+h*h+u*u);c*=y,a*=y,h*=y,u*=y}}t[e]=c,t[e+1]=a,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],c=n[s+1],a=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=l*g+h*u+c*d-a*f,t[e+1]=c*g+h*f+a*u-l*d,t[e+2]=a*g+h*d+l*f-c*u,t[e+3]=h*g-l*u-c*f-a*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,c=Math.sin,a=l(n/2),h=l(s/2),u=l(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+a*d*g,this._y=a*d*u-f*h*g,this._z=a*h*g+f*d*u,this._w=a*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+a*d*g,this._y=a*d*u-f*h*g,this._z=a*h*g-f*d*u,this._w=a*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-a*d*g,this._y=a*d*u+f*h*g,this._z=a*h*g+f*d*u,this._w=a*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-a*d*g,this._y=a*d*u+f*h*g,this._z=a*h*g-f*d*u,this._w=a*h*u+f*d*g;break;case"YZX":this._x=f*h*u+a*d*g,this._y=a*d*u+f*h*g,this._z=a*h*g-f*d*u,this._w=a*h*u-f*d*g;break;case"XZY":this._x=f*h*u-a*d*g,this._y=a*d*u-f*h*g,this._z=a*h*g+f*d*u,this._w=a*h*u+f*d*g;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],c=e[9],a=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-a)*d,this._z=(o-s)*d}else if(n>l&&n>u){let d=2*Math.sqrt(1+n-l-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+a)/d}else if(l>u){let d=2*Math.sqrt(1+l-n-u);this._w=(r-a)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-l);this._w=(o-s)/d,this._x=(r+a)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,c=e._y,a=e._z,h=e._w;return this._x=n*h+o*l+s*a-r*c,this._y=s*h+o*c+r*l-n*a,this._z=r*h+o*a+n*c-s*l,this._w=o*h-n*l-s*c-r*a,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let c=1-e;if(l<.9995){let a=Math.acos(l),h=Math.sin(a);c=Math.sin(c*a)/h,e=Math.sin(e*a)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,c=t.w,a=2*(o*s-l*n),h=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+c*a+o*u-l*h,this.y=n+c*h+l*a-r*u,this.z=s+c*u+r*h-o*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*o-n*c,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yl.copy(this).projectOnVector(t),this.sub(Yl)}reflect(t){return this.sub(Yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yl=new J,Jh=new On,oe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,c,a){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,c,a)}set(t,e,n,s,r,o,l,c,a){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],c=n[6],a=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],M=s[4],v=s[7],w=s[2],T=s[5],_=s[8];return r[0]=o*x+l*y+c*w,r[3]=o*m+l*M+c*T,r[6]=o*p+l*v+c*_,r[1]=a*x+h*y+u*w,r[4]=a*m+h*M+u*T,r[7]=a*p+h*v+u*_,r[2]=f*x+d*y+g*w,r[5]=f*m+d*M+g*T,r[8]=f*p+d*v+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],h=t[8];return e*o*h-e*l*a-n*r*h+n*l*c+s*r*a-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],h=t[8],u=h*o-l*a,f=l*c-h*r,d=a*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*a-h*n)*x,t[2]=(l*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-l*e)*x,t[6]=d*x,t[7]=(n*c-a*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let c=Math.cos(r),a=Math.sin(r);return this.set(n*c,n*a,-n*(c*o+a*l)+o+t,-s*a,s*c,-s*(-a*o+c*l)+l+e,0,0,1),this}scale(t,e){return _r("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(t,e)),this}rotate(t){return _r("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-t)),this}translate(t,e){return _r("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zl=new oe,$h=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _p(){let i={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ae&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mr]:{primaries:t,whitePoint:n,transfer:br,toXYZ:$h,fromXYZ:Kh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:$h,fromXYZ:Kh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var xe=_p();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,Ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Es===void 0&&(Es=wr("canvas")),Es.width=t.width,Es.height=t.height;let s=Es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vp=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Jl(s[o].image)):r.push(Jl(s[o]))}else r=Jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var Mp=0,$l=new J,nn=class i extends ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ai,s=ai,r=en,o=Yn,l=Kn,c=Pn,a=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=qr(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=a,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($l).x}get height(){return this.source.getSize($l).y}get depth(){return this.source.getSize($l).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case Zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case Zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Lc;nn.DEFAULT_ANISOTROPY=1;var Fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,a=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(a+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(a+1)/2,v=(d+1)/2,w=(p+1)/2,T=(h+f)/4,_=(u+x)/4,b=(g+m)/4;return M>v&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=_/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((a+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends jo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Tr=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var te=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,c,a,h,u,f,d,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,c,a,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,l,c,a,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=l,p[13]=c,p[2]=a,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(s),a=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=l*h,x=l*u;e[0]=c*h,e[4]=-c*u,e[8]=a,e[1]=d+g*a,e[5]=f-x*a,e[9]=-l*c,e[2]=x-f*a,e[6]=g+d*a,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=a*h,x=a*u;e[0]=f+x*l,e[4]=g*l-d,e[8]=o*a,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=d*l-g,e[6]=x+f*l,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=a*h,x=a*u;e[0]=f-x*l,e[4]=-o*u,e[8]=g+d*l,e[1]=d+g*l,e[5]=o*h,e[9]=x-f*l,e[2]=-o*a,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=l*h,x=l*u;e[0]=c*h,e[4]=g*a-d,e[8]=f*a+x,e[1]=c*u,e[5]=x*a+f,e[9]=d*a-g,e[2]=-a,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*a,g=l*c,x=l*a;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-a*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*a,g=l*c,x=l*a;e[0]=c*h,e[4]=-u,e[8]=a*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=l*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bp,t,Sp)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Hi.crossVectors(n,En),Hi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Hi.crossVectors(n,En)),Hi.normalize(),_o.crossVectors(En,Hi),s[0]=Hi.x,s[4]=_o.x,s[8]=En.x,s[1]=Hi.y,s[5]=_o.y,s[9]=En.y,s[2]=Hi.z,s[6]=_o.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],c=n[8],a=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],M=n[7],v=n[11],w=n[15],T=s[0],_=s[4],b=s[8],A=s[12],N=s[1],U=s[5],F=s[9],z=s[13],I=s[2],B=s[6],C=s[10],k=s[14],L=s[3],O=s[7],H=s[11],V=s[15];return r[0]=o*T+l*N+c*I+a*L,r[4]=o*_+l*U+c*B+a*O,r[8]=o*b+l*F+c*C+a*H,r[12]=o*A+l*z+c*k+a*V,r[1]=h*T+u*N+f*I+d*L,r[5]=h*_+u*U+f*B+d*O,r[9]=h*b+u*F+f*C+d*H,r[13]=h*A+u*z+f*k+d*V,r[2]=g*T+x*N+m*I+p*L,r[6]=g*_+x*U+m*B+p*O,r[10]=g*b+x*F+m*C+p*H,r[14]=g*A+x*z+m*k+p*V,r[3]=y*T+M*N+v*I+w*L,r[7]=y*_+M*U+v*B+w*O,r[11]=y*b+M*F+v*C+w*H,r[15]=y*A+M*z+v*k+w*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],c=t[9],a=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15],y=c*d-a*f,M=l*d-a*u,v=l*f-c*u,w=o*d-a*h,T=o*f-c*h,_=o*u-l*h;return e*(x*y-m*M+p*v)-n*(g*y-m*w+p*T)+s*(g*M-x*w+p*_)-r*(g*v-x*T+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],a=t[6],h=t[10];return e*(o*h-l*a)-n*(r*h-l*c)+s*(r*a-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=e*l-n*o,M=e*c-s*o,v=e*a-r*o,w=n*c-s*l,T=n*a-r*l,_=s*a-r*c,b=h*x-u*g,A=h*m-f*g,N=h*p-d*g,U=u*m-f*x,F=u*p-d*x,z=f*p-d*m,I=y*z-M*F+v*U+w*N-T*A+_*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/I;return t[0]=(l*z-c*F+a*U)*B,t[1]=(s*F-n*z-r*U)*B,t[2]=(x*_-m*T+p*w)*B,t[3]=(f*T-u*_-d*w)*B,t[4]=(c*N-o*z-a*A)*B,t[5]=(e*z-s*N+r*A)*B,t[6]=(m*v-g*_-p*M)*B,t[7]=(h*_-f*v+d*M)*B,t[8]=(o*F-l*N+a*b)*B,t[9]=(n*N-e*F-r*b)*B,t[10]=(g*T-x*v+p*y)*B,t[11]=(u*v-h*T-d*y)*B,t[12]=(l*A-o*U-c*b)*B,t[13]=(e*U-n*A+s*b)*B,t[14]=(x*M-g*w-m*y)*B,t[15]=(h*w-u*M+f*y)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,c=t.z,a=r*o,h=r*l;return this.set(a*o+n,a*l-s*c,a*c+s*l,0,a*l+s*c,h*l+n,h*c-s*o,0,a*c-s*l,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,c=e._w,a=r+r,h=o+o,u=l+l,f=r*a,d=r*h,g=r*u,x=o*h,m=o*u,p=l*u,y=c*a,M=c*h,v=c*u,w=n.x,T=n.y,_=n.z;return s[0]=(1-(x+p))*w,s[1]=(d+v)*w,s[2]=(g-M)*w,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+M)*_,s[9]=(m-y)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=As.set(s[0],s[1],s[2]).length(),l=As.set(s[4],s[5],s[6]).length(),c=As.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Vn.copy(this);let a=1/o,h=1/l,u=1/c;return Vn.elements[0]*=a,Vn.elements[1]*=a,Vn.elements[2]*=a,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,e.setFromRotationMatrix(Vn),n.x=o,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,o,l=Un,c=!1){let a=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(l===Un)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===Sr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=h,a[4]=0,a[8]=f,a[12]=0,a[1]=0,a[5]=u,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=g,a[14]=x,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Un,c=!1){let a=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(l===Un)g=-2/(o-r),x=-(o+r)/(o-r);else if(l===Sr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=h,a[4]=0,a[8]=0,a[12]=f,a[1]=0,a[5]=u,a[9]=0,a[13]=d,a[2]=0,a[6]=0,a[10]=g,a[14]=x,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},As=new J,Vn=new te,bp=new J(0,0,0),Sp=new J(1,1,1),Hi=new J,_o=new J,En=new J,jh=new te,Qh=new On,Fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],c=s[1],a=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,a),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,a)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,a),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,a),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wp=0,tu=new J,Rs=new On,bi=new te,vo=new J,mr=new J,Tp=new J,Ep=new On,eu=new J(1,0,0),nu=new J(0,1,0),iu=new J(0,0,1),su={type:"added"},Ap={type:"removed"},Cs={type:"childadded",child:null},Kl={type:"childremoved",child:null},kn=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new Fn,n=new On,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new oe}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(eu,t)}rotateY(t){return this.rotateOnAxis(nu,t)}rotateZ(t){return this.rotateOnAxis(iu,t)}translateOnAxis(t,e){return tu.copy(t).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eu,t)}translateY(t){return this.translateOnAxis(nu,t)}translateZ(t){return this.translateOnAxis(iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vo.copy(t):vo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(mr,vo,this.up):bi.lookAt(vo,mr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(bi),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(su),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ap),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(su),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,Tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let a=0,h=c.length;a<h;a++){let u=c[a];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,a=this.material.length;c<a;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),a=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),a.length>0&&(n.textures=a),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(l){let c=[];for(let a in l){let h=l[a];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};kn.DEFAULT_UP=new J(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rp={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,c=this._grip,a=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(a&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(a,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=a.joints["index-finger-tip"],u=a.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;a.inputState.pinching&&f>d+g?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!a.inputState.pinching&&f<=d-g&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),a!==null&&(a.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function jl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ve=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=gp(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=jl(o,r,t+1/3),this.g=jl(o,r,t),this.b=jl(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=Ju[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return xe.workingToColorSpace(an.copy(this),t),Math.round(_e(an.r*255,0,255))*65536+Math.round(_e(an.g*255,0,255))*256+Math.round(_e(an.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),l=Math.min(n,s,r),c,a,h=(l+o)/2;if(l===o)c=0,a=0;else{let u=o-l;switch(a=h<=.5?u/(o+l):u/(2-o-l),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=a,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=ln){xe.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Mo);let n=ql(Gi.h,Mo.h,e),s=ql(Gi.s,Mo.s,e),r=ql(Gi.l,Mo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new ve;ve.NAMES=Ju;var Ar=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new J,Si=new J,Ql=new J,wi=new J,Is=new J,Ps=new J,ru=new J,tc=new J,ec=new J,nc=new J,ic=new Fe,sc=new Fe,rc=new Fe,qi=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),Si.subVectors(n,e),Ql.subVectors(t,e);let o=Wn.dot(Wn),l=Wn.dot(Si),c=Wn.dot(Ql),a=Si.dot(Si),h=Si.dot(Ql),u=o*a-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(a*c-l*h)*f,g=(o*h-l*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,o,l,c){return this.getBarycoord(t,e,n,s,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(o,wi.y),c.addScaledVector(l,wi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(t,e),sc.fromBufferAttribute(t,n),rc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ic,r.x),o.addScaledVector(sc,r.y),o.addScaledVector(rc,r.z),o}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),Si.subVectors(t,e),Wn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Wn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Is.subVectors(s,n),Ps.subVectors(r,n),tc.subVectors(t,n);let c=Is.dot(tc),a=Ps.dot(tc);if(c<=0&&a<=0)return e.copy(n);ec.subVectors(t,s);let h=Is.dot(ec),u=Ps.dot(ec);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*a;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Is,o);nc.subVectors(t,r);let d=Is.dot(nc),g=Ps.dot(nc);if(g>=0&&d<=g)return e.copy(r);let x=d*a-c*g;if(x<=0&&a>=0&&g<=0)return l=a/(a-g),e.copy(n).addScaledVector(Ps,l);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return ru.subVectors(r,s),l=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(ru,l);let p=1/(m+x+f);return o=x*p,l=f*p,e.copy(n).addScaledVector(Is,o).addScaledVector(Ps,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yi=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),So.subVectors(this.max,gr),Ls.subVectors(t.a,gr),Ns.subVectors(t.b,gr),Ds.subVectors(t.c,gr),Vi.subVectors(Ns,Ls),Wi.subVectors(Ds,Ns),as.subVectors(Ls,Ds);let e=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-as.z,as.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,as.z,0,-as.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-as.y,as.x,0];return!oc(e,Ls,Ns,Ds,So)||(e=[1,0,0,0,1,0,0,0,1],!oc(e,Ls,Ns,Ds,So))?!1:(wo.crossVectors(Vi,Wi),e=[wo.x,wo.y,wo.z],oc(e,Ls,Ns,Ds,So))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new J,new J,new J,new J,new J,new J,new J,new J],Xn=new J,bo=new Yi,Ls=new J,Ns=new J,Ds=new J,Vi=new J,Wi=new J,as=new J,gr=new J,So=new J,wo=new J,ls=new J;function oc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);let l=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),c=t.dot(ls),a=e.dot(ls),h=n.dot(ls);if(Math.max(-Math.max(c,a,h),Math.min(c,a,h))>l)return!1}return!0}var Ge=new J,To=new ye,Cp=0,li=class extends ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vu,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=t!==void 0?Xc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yp(t,this.array)}};var us=class extends li{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fs=class extends li{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ue=class extends li{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ip=new Yi,xr=new J,ac=new J,Xs=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ip.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(ac)),this.expandByPoint(xr.copy(t.center).sub(ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pp=0,Dn=new te,lc=new kn,Us=new J,An=new Yi,yr=new Yi,Ke=new J,Cn=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pp(t)?fs:us)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return lc.lookAt(t),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];yr.setFromBufferAttribute(l),this.morphTargetsRelative?(Ke.addVectors(An.min,yr.min),An.expandByPoint(Ke),Ke.addVectors(An.max,yr.max),An.expandByPoint(Ke)):(An.expandByPoint(yr.min),An.expandByPoint(yr.max))}An.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],c=this.morphTargetsRelative;for(let a=0,h=l.count;a<h;a++)Ke.fromBufferAttribute(l,a),c&&(Us.fromBufferAttribute(t,a),Ke.add(Us)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new li(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],c=[],a=new Uint8Array(n.count);for(let A=0;A<n.count;A++)l[A]=new J,c[A]=new J;let h=new J,u=new J,f=new J,d=new ye,g=new ye,x=new ye,m=new J,p=new J;function y(A,N,U){a[A]=a[N]=a[U]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,N),f.fromBufferAttribute(n,U),d.fromBufferAttribute(r,A),g.fromBufferAttribute(r,N),x.fromBufferAttribute(r,U),u.sub(h),f.sub(h),g.sub(d),x.sub(d);let F=1/(g.x*x.y-x.x*g.y);isFinite(F)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(F),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(F),l[A].add(m),l[N].add(m),l[U].add(m),c[A].add(p),c[N].add(p),c[U].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,N=M.length;A<N;++A){let U=M[A],F=U.start,z=U.count;for(let I=F,B=F+z;I<B;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new J,w=new J,T=new J,_=new J;function b(A){T.fromBufferAttribute(s,A),_.copy(T);let N=l[A];v.copy(N),v.sub(T.multiplyScalar(T.dot(N))).normalize(),w.crossVectors(_,N);let F=w.dot(c[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,F)}for(let A=0,N=n.count;A<N;++A)a[A]&&b(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new li(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new J,r=new J,o=new J,l=new J,c=new J,a=new J,h=new J,u=new J;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),a.fromBufferAttribute(n,m),l.add(h),c.add(h),a.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,a.x,a.y,a.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(l,c){let a=l.array,h=l.itemSize,u=l.normalized,f=new a.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){l.isInterleavedBufferAttribute?d=c[x]*l.data.stride+l.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=a[d++]}return new li(f,h,u)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],a=t(c,n);e.setAttribute(l,a)}let r=this.morphAttributes;for(let l in r){let c=[],a=r[l];for(let h=0,u=a.length;h<u;h++){let f=a[h],d=t(f,n);c.push(d)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let a=o[l];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let a in c)c[a]!==void 0&&(t[a]=c[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let a=n[c];t.data.attributes[c]=a.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let a=this.morphAttributes[c],h=[];for(let u=0,f=a.length;u<f;u++){let d=a[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let a in s){let h=s[a];this.setAttribute(a,h.clone(e))}let r=t.morphAttributes;for(let a in r){let h=[],u=r[a];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[a]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let a=0,h=o.length;a<h;a++){let u=o[a];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cc=new J,Lp=new J,Np=new oe,qn=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cc.subVectors(n,e).cross(Lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Np.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dp=0,Zi=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=$s,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Sc,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ei=new J,hc=new J,Eo=new J,Ao=new J,ta=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hc.copy(t).add(e).multiplyScalar(.5),Eo.copy(e).sub(t).normalize(),Ao.copy(this.origin).sub(hc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Eo),l=Ao.dot(this.direction),c=-Ao.dot(Eo),a=Ao.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-l,f=o*l-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*l)+f*(o*u+f+2*c)+a}else f=r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*c)+a;else f=-r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*c)+a;else f<=-g?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+a):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+a):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+a);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*c)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hc).addScaledVector(Eo,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,c,a=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return a>=0?(n=(t.min.x-f.x)*a,s=(t.max.x-f.x)*a):(n=(t.max.x-f.x)*a,s=(t.min.x-f.x)*a),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,c=l.x,a=l.y,h=l.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,g=e.x-o.x,x=e.y-o.y,m=e.z-o.z,p=n.x-o.x,y=n.y-o.y,M=n.z-o.z,v=Math.abs(c),w=Math.abs(a),T=Math.abs(h),_,b,A,N,U,F,z,I,B,C,k,L;if(v>=w&&v>=T?(A=c,F=u,B=g,L=p,c>=0?(_=a,b=h,N=f,U=d,z=x,I=m,C=y,k=M):(_=h,b=a,N=d,U=f,z=m,I=x,C=M,k=y)):w>=T?(A=a,F=f,B=x,L=y,a>=0?(_=h,b=c,N=d,U=u,z=m,I=g,C=M,k=p):(_=c,b=h,N=u,U=d,z=g,I=m,C=p,k=M)):(A=h,F=d,B=m,L=M,h>=0?(_=c,b=a,N=u,U=f,z=g,I=x,C=p,k=y):(_=a,b=c,N=f,U=u,z=x,I=g,C=y,k=p)),A===0)return null;let O=_/A,H=b/A,V=1/A,$=N-O*F,st=U-H*F,W=z-O*B,tt=I-H*B,ft=C-O*L,ut=k-H*L,K=ft*tt-ut*W,gt=$*ut-st*ft,Tt=W*st-tt*$;if(s){if(K<0||gt<0||Tt<0)return null}else if((K<0||gt<0||Tt<0)&&(K>0||gt>0||Tt>0))return null;let xt=K+gt+Tt;if(xt===0)return null;let ne=V*(K*F+gt*B+Tt*L);return(xt>0?ne<0:ne>0)?null:this.at(ne/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ou=new te,cs=new ta,Ro=new Xs,au=new J,Co=new J,Io=new J,Po=new J,uc=new J,Lo=new J,lu=new J,No=new J,pn=class extends kn{constructor(t=new Cn,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){Lo.set(0,0,0);for(let c=0,a=r.length;c<a;c++){let h=l[c],u=r[c];h!==0&&(uc.fromBufferAttribute(u,t),o?Lo.addScaledVector(uc,h):Lo.addScaledVector(uc.sub(e),h))}e.add(Lo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(Ro.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Ro,au)===null||cs.origin.distanceToSquared(au)>(t.far-t.near)**2))&&(ou.copy(r).invert(),cs.copy(t.ray).applyMatrix4(ou),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,a=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,w=M;v<w;v+=3){let T=l.getX(v),_=l.getX(v+1),b=l.getX(v+2);s=Do(this,p,t,n,a,h,u,T,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=l.getX(m),M=l.getX(m+1),v=l.getX(m+2);s=Do(this,o,t,n,a,h,u,y,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,w=M;v<w;v+=3){let T=v,_=v+1,b=v+2;s=Do(this,p,t,n,a,h,u,T,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,M=m+1,v=m+2;s=Do(this,o,t,n,a,h,u,y,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Up(i,t,e,n,s,r,o,l){let c;if(t.side===mn?c=n.intersectTriangle(o,r,s,!0,l):c=n.intersectTriangle(s,r,o,t.side===ji,l),c===null)return null;No.copy(l),No.applyMatrix4(i.matrixWorld);let a=e.ray.origin.distanceTo(No);return a<e.near||a>e.far?null:{distance:a,point:No.clone(),object:i}}function Do(i,t,e,n,s,r,o,l,c,a){i.getVertexPosition(l,Co),i.getVertexPosition(c,Io),i.getVertexPosition(a,Po);let h=Up(i,t,e,n,Co,Io,Po,lu);if(h){let u=new J;qi.getBarycoord(lu,Co,Io,Po,u),s&&(h.uv=qi.getInterpolatedAttribute(s,l,c,a,u,new ye)),r&&(h.uv1=qi.getInterpolatedAttribute(r,l,c,a,u,new ye)),o&&(h.normal=qi.getInterpolatedAttribute(o,l,c,a,u,new J),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:c,c:a,normal:new J,materialIndex:0};qi.getNormal(Co,Io,Po,f.normal),h.face=f,h.barycoord=u}return h}var ea=class extends nn{constructor(t=null,e=1,n=1,s,r,o,l,c,a=je,h=je,u,f){super(null,o,l,c,a,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=new Xs,Op=new ye(.5,.5),Uo=new J,ds=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],c=r[2],a=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],M=r[13],v=r[14],w=r[15];if(s[0].setComponents(a-o,d-h,p-g,w-y).normalize(),s[1].setComponents(a+o,d+h,p+g,w+y).normalize(),s[2].setComponents(a+l,d+u,p+x,w+M).normalize(),s[3].setComponents(a-l,d-u,p-x,w-M).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(a-c,d-f,p-m,w-v).normalize();else if(s[4].setComponents(a-c,d-f,p-m,w-v).normalize(),e===Un)s[5].setComponents(a+c,d+f,p+m,w+v).normalize();else if(e===Sr)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=Op.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Uo.x=s.normal.x>0?t.max.x:t.min.x,Uo.y=s.normal.y>0?t.max.y:t.min.y,Uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cu=new te,na=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ds),n[s].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ds),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Rr=class extends nn{constructor(t=[],e=gs,n,s,r,o,l,c,a,h){super(t,e,n,s,r,o,l,c,a,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cr=class extends nn{constructor(t,e,n,s,r,o,l,c,a){super(t,e,n,s,r,o,l,c,a),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends nn{constructor(t,e,n=Zn,s,r,o,l=je,c=je,a,h=Ri,u=1){if(h!==Ri&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,l,c,h,n,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ir=class extends Ci{constructor(t,e=Zn,n=gs,s,r,o=je,l=je,c,a=Ri){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,c,a),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pr=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qs=class i extends Cn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],a=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(u,2));function g(x,m,p,y,M,v,w,T,_,b,A){let N=v/_,U=w/b,F=v/2,z=w/2,I=T/2,B=_+1,C=b+1,k=0,L=0,O=new J;for(let H=0;H<C;H++){let V=H*U-z;for(let $=0;$<B;$++){let st=$*N-F;O[x]=st*y,O[m]=V*M,O[p]=I,a.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[p]=T>0?1:-1,h.push(O.x,O.y,O.z),u.push($/_),u.push(1-H/b),k+=1}}for(let H=0;H<b;H++)for(let V=0;V<_;V++){let $=f+V+B*H,st=f+V+B*(H+1),W=f+(V+1)+B*(H+1),tt=f+(V+1)+B*H;c.push($,st,tt),c.push(st,W,tt),L+=6}l.addGroup(d,L,A),d+=L,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Lr=class i extends Cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),c=Math.floor(s),a=l+1,h=c+1,u=t/l,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let M=0;M<a;M++){let v=M*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(M/l),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<l;y++){let M=y+a*p,v=y+a*(p+1),w=y+1+a*(p+1),T=y+1+a*p;d.push(M,v,T),d.push(v,w,T)}this.setIndex(d),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(x,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Nr=class i extends Cn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let l=[],c=[],a=[],h=[],u=t,f=(e-t)/s,d=new J,g=new ye;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),a.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let y=p+m,M=y,v=y+n+1,w=y+n+2,T=y+1;l.push(M,v,T),l.push(v,w,T)}}this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(a,3)),this.setAttribute("uv",new Ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(hu(s))s.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hu(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=ys(i[e]);for(let s in n)t[s]=n[s]}return t}function hu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var $u={clone:ys,merge:cn},kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kp,this.fragmentShader=Bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=Fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ia=class extends hi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var sa=class extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ra=class extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ys=class extends Zi{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ve(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Os(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oa=class extends Ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dc,endingEnd:dc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],c=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case pc:r=t,l=2*e-n;break;case mc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pc:o=t,c=2*n-e;break;case mc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let a=(n-e)*.5,h=this.valueSize;this._weightPrev=a/(e-l),this._weightNext=a/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let w=0;w!==l;++w)r[w]=p*o[h+w]+y*o[a+w]+M*o[c+w]+v*o[u+w];return r}},aa=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=o[a+f]*u+o[c+f]*h;return r}},la=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ca=class extends Ji{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),x=1-g;for(let m=0;m!==l;++m)r[m]=o[a+m]*x+o[c+m]*g;return r}let f=l*2,d=t-1;for(let g=0;g!==l;++g){let x=o[a+g],m=o[c+g],p=d*f+g*2,y=u[p],M=u[p+1],v=t*f+g*2,w=h[v],T=h[v+1],_=Hp(n,e,y,w,s);r[g]=Ku(_,x,M,T,m)}return r}};function Ku(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function zp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Hp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=Ku(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=zp(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Os(e,this.TimeBufferType),this.values=Os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Os(t.times,Array),values:Os(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Oo(t.settings)&&(n.settings={inTangents:Os(t.settings.inTangents,Array),outTangents:Os(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ca(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case vr:e=this.InterpolantFactoryMethodDiscrete;break;case Jo:e=this.InterpolantFactoryMethodLinear;break;case Bo:e=this.InterpolantFactoryMethodSmooth;break;case fc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return Bo;case this.InterpolantFactoryMethodBezier:return fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Oo(this.settings)&&(uu(this.settings.inTangents,t),uu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Oo(this.settings)&&(fu(this.settings.inTangents,t),fu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){ae("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){ae("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(s!==void 0&&mp(s))for(let l=0,c=s.length;l!==c;++l){let a=s[l];if(isNaN(a)){ae("KeyframeTrack: Value is not a valid number.",this,l,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bo,r=t.length-1,o=1;for(let l=1;l<r;++l){let c=!1,a=t[l],h=t[l+1];if(a!==h&&(l!==1||a!==t[0]))if(s)c=!0;else{let u=l*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let u=l*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,c=o*n,a=0;a!==n;++a)e[c+a]=e[l+a];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function fu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Jo;var $i=class extends In{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=vr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};ha.prototype.ValueTypeName="color";var ua=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};ua.prototype.ValueTypeName="number";var fa=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),a=t*l;for(let h=a+l;a!==h;a+=4)On.slerpFlat(r,0,o,a-l,o,a,c);return r}},Dr=class extends In{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fa(this.times,this.values,this.getValueSize(),t)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends In{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=vr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};da.prototype.ValueTypeName="vector";var pa=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,c,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return a.push(h,u),this},this.removeHandler=function(h){let u=a.indexOf(h);return u!==-1&&a.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=a.length;u<f;u+=2){let d=a[u],g=a[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ju=new pa,ma=class{constructor(t){this.manager=t!==void 0?t:ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fo=new J,ko=new On,oi=new J,Ur=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fo,ko,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,ko,oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Fo,ko,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,ko,oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xi=new J,du=new ye,pu=new ye,dn=class extends Ur{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,du,pu),e.subVectors(pu,du)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,a=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/a,s*=o.width/c,n*=o.height/a}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ga=class extends Ur{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,o=r+a*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Fs=-90,ks=1,Zs=class extends kn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Fs,ks,t,e);s.layers=this.layers,this.add(s);let r=new dn(Fs,ks,t,e);r.layers=this.layers,this.add(r);let o=new dn(Fs,ks,t,e);o.layers=this.layers,this.add(o);let l=new dn(Fs,ks,t,e);l.layers=this.layers,this.add(l);let c=new dn(Fs,ks,t,e);c.layers=this.layers,this.add(c);let a=new dn(Fs,ks,t,e);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,c]=e;for(let a of e)this.remove(a);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let a of e)this.add(a),a.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,c,a,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xa=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yc="\\[\\]\\.:\\/",Gp=new RegExp("["+Yc+"]","g"),Zc="[^"+Yc+"]",Vp="[^"+Yc.replace("\\.","")+"]",Wp=/((?:WC+[\/:])*)/.source.replace("WC",Zc),Xp=/(WCOD+)?/.source.replace("WCOD",Vp),qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),Yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),Zp=new RegExp("^"+Wp+Xp+qp+Yp+"$"),Jp=["material","materials","bones","map"],gc=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gp,"")}static parseTrackName(t){let e=Zp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let a=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===a){a=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(a!==void 0){if(t[a]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let o=t[s];if(o===void 0){let a=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+a+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=gc;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C_=new Float32Array(1);var xc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Jc(i,t,e,n){let s=$p(n);switch(e){case Fc:return i*t;case Bc:return i*t/s.components*s.byteLength;case Ta:return i*t/s.components*s.byteLength;case Qi:return i*t*2/s.components*s.byteLength;case Ea:return i*t*2/s.components*s.byteLength;case kc:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case Aa:return i*t*4/s.components*s.byteLength;case zr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gr:case Vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ca:case Pa:return Math.max(i,16)*Math.max(t,8)/4;case Ra:case Ia:return Math.max(i,8)*Math.max(t,8)/2;case La:case Na:case Ua:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:case Wr:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ja:case Qa:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case el:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xr:case il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $p(i){switch(i){case Pn:case Nc:return{byteLength:1,components:1};case js:case Dc:case $n:return{byteLength:2,components:1};case Sa:case wa:return{byteLength:2,components:4};case Zn:case ba:case Jn:return{byteLength:4,components:1};case Uc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Mf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jp(i){let t=new WeakMap;function e(l,c){let a=l.array,h=l.usage,u=a.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,a,h),l.onUploadCallback();let d;if(a instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)d=i.HALF_FLOAT;else if(a instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(a instanceof Int16Array)d=i.SHORT;else if(a instanceof Uint32Array)d=i.UNSIGNED_INT;else if(a instanceof Int32Array)d=i.INT;else if(a instanceof Int8Array)d=i.BYTE;else if(a instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:f,type:d,bytesPerElement:a.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,a){let h=c.array,u=c.updateRanges;if(i.bindBuffer(a,l),u.length===0)i.bufferSubData(a,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(a,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let a=t.get(l);if(a===void 0)t.set(l,e(l,c));else if(a.version<l.version){if(a.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(a.buffer,l,c),a.version=l.version}}return{get:s,remove:r,update:o}}var Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,o0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,l0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,f0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,d0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,S0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R0="gl_FragColor = linearToOutputTexel( gl_FragColor );",C0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,W0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,X0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,$0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,K0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,j0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,lm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Am=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Fm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,qm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ym=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,rg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,og=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ag=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ug=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,dg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_g=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Sg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ag=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ig=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,fe={alphahash_fragment:Qp,alphahash_pars_fragment:t0,alphamap_fragment:e0,alphamap_pars_fragment:n0,alphatest_fragment:i0,alphatest_pars_fragment:s0,aomap_fragment:r0,aomap_pars_fragment:o0,batching_pars_vertex:a0,batching_vertex:l0,begin_vertex:c0,beginnormal_vertex:h0,bsdfs:u0,iridescence_fragment:f0,bumpmap_pars_fragment:d0,clipping_planes_fragment:p0,clipping_planes_pars_fragment:m0,clipping_planes_pars_vertex:g0,clipping_planes_vertex:x0,color_fragment:y0,color_pars_fragment:_0,color_pars_vertex:v0,color_vertex:M0,common:b0,defaultnormal_vertex:S0,displacementmap_pars_vertex:w0,displacementmap_vertex:T0,emissivemap_fragment:E0,emissivemap_pars_fragment:A0,colorspace_fragment:R0,colorspace_pars_fragment:C0,envmap_fragment:I0,envmap_common_pars_fragment:P0,envmap_pars_fragment:L0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:W0,envmap_vertex:D0,fog_vertex:U0,fog_pars_vertex:O0,fog_fragment:F0,fog_pars_fragment:k0,gradientmap_pars_fragment:B0,lightmap_pars_fragment:z0,lights_lambert_fragment:H0,lights_lambert_pars_fragment:G0,lights_pars_begin:V0,lights_toon_fragment:X0,lights_toon_pars_fragment:q0,lights_phong_fragment:Y0,lights_phong_pars_fragment:Z0,lights_physical_fragment:J0,lights_physical_pars_fragment:$0,lights_fragment_begin:K0,lights_fragment_maps:j0,lights_fragment_end:Q0,lightprobes_pars_fragment:tm,logdepthbuf_fragment:em,logdepthbuf_pars_fragment:nm,logdepthbuf_pars_vertex:im,logdepthbuf_vertex:sm,map_fragment:rm,map_pars_fragment:om,map_particle_fragment:am,map_particle_pars_fragment:lm,metalnessmap_fragment:cm,metalnessmap_pars_fragment:hm,morphinstance_vertex:um,morphcolor_vertex:fm,morphnormal_vertex:dm,morphtarget_pars_vertex:pm,morphtarget_vertex:mm,normal_fragment_begin:gm,normal_fragment_maps:xm,normal_pars_fragment:ym,normal_pars_vertex:_m,normal_vertex:vm,normalmap_pars_fragment:Mm,clearcoat_normal_fragment_begin:bm,clearcoat_normal_fragment_maps:Sm,clearcoat_pars_fragment:wm,iridescence_pars_fragment:Tm,opaque_fragment:Em,packing:Am,premultiplied_alpha_fragment:Rm,project_vertex:Cm,dithering_fragment:Im,dithering_pars_fragment:Pm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Nm,shadowmap_pars_fragment:Dm,shadowmap_pars_vertex:Um,shadowmap_vertex:Om,shadowmask_pars_fragment:Fm,skinbase_vertex:km,skinning_pars_vertex:Bm,skinning_vertex:zm,skinnormal_vertex:Hm,specularmap_fragment:Gm,specularmap_pars_fragment:Vm,tonemapping_fragment:Wm,tonemapping_pars_fragment:Xm,transmission_fragment:qm,transmission_pars_fragment:Ym,uv_pars_fragment:Zm,uv_pars_vertex:Jm,uv_vertex:$m,worldpos_vertex:Km,background_vert:jm,background_frag:Qm,backgroundCube_vert:tg,backgroundCube_frag:eg,cube_vert:ng,cube_frag:ig,depth_vert:sg,depth_frag:rg,distance_vert:og,distance_frag:ag,equirect_vert:lg,equirect_frag:cg,linedashed_vert:hg,linedashed_frag:ug,meshbasic_vert:fg,meshbasic_frag:dg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:gg,meshmatcap_frag:xg,meshnormal_vert:yg,meshnormal_frag:_g,meshphong_vert:vg,meshphong_frag:Mg,meshphysical_vert:bg,meshphysical_frag:Sg,meshtoon_vert:wg,meshtoon_frag:Tg,points_vert:Eg,points_frag:Ag,shadow_vert:Rg,shadow_frag:Cg,sprite_vert:Ig,sprite_frag:Pg},Lt={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},pi={basic:{uniforms:cn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:cn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:cn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:cn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:cn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ve(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:cn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:cn([Lt.points,Lt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:cn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:cn([Lt.common,Lt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:cn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:cn([Lt.sprite,Lt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:cn([Lt.common,Lt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:cn([Lt.lights,Lt.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};pi.physical={uniforms:cn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var rl={r:0,b:0,g:0},Lg=new te,bf=new oe;bf.set(-1,0,0,0,1,0,0,0,1);function Ng(i,t,e,n,s,r){let o=new ve(0),l=s===!0?0:1,c,a,h=null,u=0,f=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let v=y.backgroundBlurriness>0;M=t.get(M,v)}return M}function g(y){let M=!1,v=d(y);v===null?m(o,l):v&&v.isColor&&(m(v,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,M){let v=d(M);v&&v.isCubeTexture?(a===void 0&&(a=new pn(new qs(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:ys(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(w,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(a)),a.material.uniforms.envMap.value=v,a.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(bf),a.material.toneMapped=xe.getTransfer(v.colorSpace)!==Ae,(h!==v||u!==v.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),a.layers.enableAll(),y.unshift(a,a.geometry,a.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new pn(new Lr(2,2),new hi({name:"BackgroundMaterial",uniforms:ys(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=xe.getTransfer(v.colorSpace)!==Ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,M){y.getRGB(rl,qc(i)),e.buffers.color.setClear(rl.r,rl.g,rl.b,M,r)}function p(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),l=M,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:g,addToRenderList:x,dispose:p}}function Dg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(U,F,z,I,B){let C=!1,k=u(U,I,z,F);r!==k&&(r=k,a(r.object)),C=d(U,I,z,B),C&&g(U,I,z,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(C||o)&&(o=!1,v(U,F,z,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function a(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,F,z,I){let B=I.wireframe===!0,C=n[F.id];C===void 0&&(C={},n[F.id]=C);let k=U.isInstancedMesh===!0?U.id:0,L=C[k];L===void 0&&(L={},C[k]=L);let O=L[z.id];O===void 0&&(O={},L[z.id]=O);let H=O[B];return H===void 0&&(H=f(c()),O[B]=H),H}function f(U){let F=[],z=[],I=[];for(let B=0;B<e;B++)F[B]=0,z[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:z,attributeDivisors:I,object:U,attributes:{},index:null}}function d(U,F,z,I){let B=r.attributes,C=F.attributes,k=0,L=z.getAttributes();for(let O in L)if(L[O].location>=0){let V=B[O],$=C[O];if($===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&($=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&($=U.instanceColor)),V===void 0||V.attribute!==$||$&&V.data!==$.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function g(U,F,z,I){let B={},C=F.attributes,k=0,L=z.getAttributes();for(let O in L)if(L[O].location>=0){let V=C[O];V===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(V=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(V=U.instanceColor));let $={};$.attribute=V,V&&V.data&&($.data=V.data),B[O]=$,k++}r.attributes=B,r.attributesNum=k,r.index=I}function x(){let U=r.newAttributes;for(let F=0,z=U.length;F<z;F++)U[F]=0}function m(U){p(U,0)}function p(U,F){let z=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;z[U]=1,I[U]===0&&(i.enableVertexAttribArray(U),I[U]=1),B[U]!==F&&(i.vertexAttribDivisor(U,F),B[U]=F)}function y(){let U=r.newAttributes,F=r.enabledAttributes;for(let z=0,I=F.length;z<I;z++)F[z]!==U[z]&&(i.disableVertexAttribArray(z),F[z]=0)}function M(U,F,z,I,B,C,k){k===!0?i.vertexAttribIPointer(U,F,z,B,C):i.vertexAttribPointer(U,F,z,I,B,C)}function v(U,F,z,I){x();let B=I.attributes,C=z.getAttributes(),k=F.defaultAttributeValues;for(let L in C){let O=C[L];if(O.location>=0){let H=B[L];if(H===void 0&&(L==="instanceMatrix"&&U.instanceMatrix&&(H=U.instanceMatrix),L==="instanceColor"&&U.instanceColor&&(H=U.instanceColor)),H!==void 0){let V=H.normalized,$=H.itemSize,st=t.get(H);if(st===void 0)continue;let W=st.buffer,tt=st.type,ft=st.bytesPerElement,ut=tt===i.INT||tt===i.UNSIGNED_INT||H.gpuType===ba;if(H.isInterleavedBufferAttribute){let K=H.data,gt=K.isInterleavedBuffer===!0?K.stride:K.itemSize,Tt=H.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let xt=0;xt<O.locationSize;xt++)p(O.location+xt,K.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xt=0;xt<O.locationSize;xt++)m(O.location+xt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let xt=0;xt<O.locationSize;xt++)M(O.location+xt,$/O.locationSize,tt,V,gt*ft,(Tt+$/O.locationSize*xt)*ft,ut)}else{if(H.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)p(O.location+K,H.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let K=0;K<O.locationSize;K++)m(O.location+K);i.bindBuffer(i.ARRAY_BUFFER,W);for(let K=0;K<O.locationSize;K++)M(O.location+K,$/O.locationSize,tt,V,$*ft,$/O.locationSize*K*ft,ut)}}else if(k!==void 0){let V=k[L];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(O.location,V);break;case 3:i.vertexAttrib3fv(O.location,V);break;case 4:i.vertexAttrib4fv(O.location,V);break;default:i.vertexAttrib1fv(O.location,V)}}}}y()}function w(){A();for(let U in n){let F=n[U];for(let z in F){let I=F[z];for(let B in I){let C=I[B];for(let k in C)h(C[k].object),delete C[k];delete I[B]}}delete n[U]}}function T(U){if(n[U.id]===void 0)return;let F=n[U.id];for(let z in F){let I=F[z];for(let B in I){let C=I[B];for(let k in C)h(C[k].object),delete C[k];delete I[B]}}delete n[U.id]}function _(U){for(let F in n){let z=n[F];for(let I in z){let B=z[I];if(B[U.id]===void 0)continue;let C=B[U.id];for(let k in C)h(C[k].object),delete C[k];delete B[U.id]}}}function b(U){for(let F in n){let z=n[F],I=U.isInstancedMesh===!0?U.id:0,B=z[I];if(B!==void 0){for(let C in B){let k=B[C];for(let L in k)h(k[L].object),delete k[L];delete B[C]}delete z[I],Object.keys(z).length===0&&delete n[F]}}}function A(){N(),o=!0,r!==s&&(r=s,a(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:A,resetDefaultState:N,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Ug(i,t,e){let n;function s(c){n=c}function r(c,a){i.drawArrays(n,c,a),e.update(a,n,1)}function o(c,a,h){h!==0&&(i.drawArraysInstanced(n,c,a,h),e.update(a,n,h))}function l(c,a,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,a,0,h);let f=0;for(let d=0;d<h;d++)f+=a[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Og(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Kn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let b=_===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Pn&&_!==Jn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",h=c(a);h!==a&&(re("WebGLRenderer:",a,"not supported, using",h,"instead."),a=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:a,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:w,samples:T}}function Fg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new qn,l=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):a();else{let y=r?0:n,M=y*4,v=p.clippingState||null;c.value=v,v=h(g,f,M,d);for(let w=0;w!==M;++w)v[w]=e[w];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function a(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(y,l),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Jr=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new qs(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:ps});r.uniforms.tEquirect.value=e;let o=new pn(s,r),l=e.minFilter;return e.minFilter===Yn&&(e.minFilter=en),new Zs(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Qu=256,kg=3,Bg=20,Sf=256,wf=16,zg=3,Hg=new J,Gg=new ve,al=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zs(1,10,null),this._boxMesh=new pn(new qs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=Hg}=r,c=this._renderer;this._setSize(o);let a=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Gg));let m=new Zs(n,s,h);return m.position.copy(l),m.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(a,e)),this._applyPMREM(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qu,Zu(t))}_fromTexture(t,e){t.mapping===gs||t.mapping===Ks?this._setSize(t.image.length===0?Qu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tf(t,!1,!1),n=Math.log2(t)-kg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===gs||t.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=nf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ef()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Vg(),this._integrationMaterial=Wg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wf);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-zg)r.roughness.value=l,this._renderCube(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(Sf*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function tf(i,t,e){return new Jr(i,{minFilter:Yn,generateMipmaps:t,type:$n,colorSpace:Mr,depthBuffer:e})}function $r(i,t,e){return new hi({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:mn,blending:ps,depthTest:!1,depthWrite:!1})}function Vg(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wg(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Xg(){return $r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ef(){return $r("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function nf(){return $r("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===_a||d===va)if(t.has(f)){let g=t.get(f).texture;return l(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new Jr(g.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",a),l(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===_a||d===va,x=d===gs||d===Ks;if(g||x){let m=e.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new al(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return g&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new al(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,d){return d===_a?f.mapping=gs:d===va&&(f.mapping=Ks),f}function c(f){let d=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&d++;return d===g}function a(f){let d=f.target;d.removeEventListener("dispose",a);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Yg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_r("WebGLRenderer: "+n+" extension not supported."),s}}}function Zg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function l(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",l),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function a(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?fs:us,v=new M(Math.ceil(y/3)*6,1),w=v.array;if(x!==null){let _=x.array;p=x.version;for(let b=0,A=0;b<y;b+=3){let N=_[b+0],U=_[b+1],F=_[b+2];w[A++]=N,w[A++]=U,w[A++]=U,w[A++]=F,w[A++]=F,w[A++]=N}}else{p=m.version;for(let _=0,b=0;_<y;_+=3){let A=_+0,N=_+1,U=_+2;w[b++]=A,w[b++]=N,w[b++]=N,w[b++]=U,w[b++]=U,w[b++]=A}}v.version=p;let T=r.get(g);T&&t.remove(T),r.set(g,v)}function f(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:a,update:h,getWireframeAttribute:f,dispose:d}}function Jg(i,t,e){let n;function s(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function a(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=a,this.renderMultiDraw=h}function $g(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:ae("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kg(i,t,e){let n=new WeakMap,s=new Fe;function r(o,l,c){let a=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let A=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=l.attributes.position.count*M,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*w*4*u),_=new Tr(T,v,w,u);_.type=Jn,_.needsUpdate=!0;let b=M*4;for(let N=0;N<u;N++){let U=m[N],F=p[N],z=y[N],I=v*w*4*N;for(let B=0;B<U.count;B++){let C=B*b;d===!0&&(s.fromBufferAttribute(U,B),T[I+C+0]=s.x,T[I+C+1]=s.y,T[I+C+2]=s.z,T[I+C+3]=0),g===!0&&(s.fromBufferAttribute(F,B),T[I+C+4]=s.x,T[I+C+5]=s.y,T[I+C+6]=s.z,T[I+C+7]=0),x===!0&&(s.fromBufferAttribute(z,B),T[I+C+8]=s.x,T[I+C+9]=s.y,T[I+C+10]=s.z,T[I+C+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new ye(v,w)},n.set(l,f),l.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<a.length;x++)d+=a[x];let g=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",a)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function jg(i,t,e,n,s){let r=new WeakMap;function o(a){let h=s.render.frame,u=a.geometry,f=t.get(a,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),a.isInstancedMesh&&(a.hasEventListener("dispose",c)===!1&&a.addEventListener("dispose",c),r.get(a)!==h&&(e.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,h))),a.isSkinnedMesh){let d=a.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function l(){r=new WeakMap}function c(a){let h=a.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var Qg={[Tc]:"LINEAR_TONE_MAPPING",[Ec]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[Rc]:"ACES_FILMIC_TONE_MAPPING",[Ic]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function tx(i,t,e,n,s,r){let o=new Rn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,a=null,h=new Cn;h.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let u=new ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new pn(h,u),d=new ga(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,y=null,M=[],v=!1;this.setSize=function(w,T){o.setSize(w,T),l!==null&&l.setSize(w,T),c!==null&&c.setSize(w,T);for(let _=0;_<M.length;_++){let b=M[_];b.setSize&&b.setSize(w,T)}},this.setEffects=function(w){M=w,v=M.length>0&&M[0].isRenderPass===!0;let T=o.width,_=o.height;M.length>0&&l===null&&(l=new Rn(T,_,{type:$n,depthBuffer:!1,stencilBuffer:!1}),c=new Rn(T,_,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(A=>A.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&a===null&&(a=new Ci(T,_),r===!0&&(a.format=Pi,a.type=xs)),o.dispose(),o.depthTexture=b?a:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let A=0;A<M.length;A++){let N=M[A];N.setSize&&N.setSize(T,_),b&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(a)}},this.begin=function(w,T){if(m||w.toneMapping===fi&&M.length===0)return!1;if(y=T,T!==null){let _=T.width,b=T.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return v===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=fi,!0},this.hasRenderPass=function(){return v},this.end=function(w,T){w.toneMapping=p,m=!0;let _=o,b=l;for(let A=0;A<M.length;A++){let N=M[A];N.enabled!==!1&&(N.render(w,b,_,T),N.needsSwap!==!1&&(_=b,b=b===l?c:l))}if(g!==w.outputColorSpace||x!==w.toneMapping){g=w.outputColorSpace,x=w.toneMapping,u.defines={},xe.getTransfer(g)===Ae&&(u.defines.SRGB_TRANSFER="");let A=Qg[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(y),w.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Tf=new nn,Ef=new Ci(1,1),Af=new Ir(1),Rf=new Tr,Cf=new Qo,If=new Rr,sf=[],rf=[],of=new Float32Array(16),af=new Float32Array(9),lf=new Float32Array(4);function tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=sf[s];if(r===void 0&&(r=new Float32Array(s),sf[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function cl(i,t){let e=rf[t];e===void 0&&(e=new Int32Array(t),rf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ex(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function rx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;lf.set(n),i.uniformMatrix2fv(this.addr,!1,lf),Ye(e,n)}}function ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;af.set(n),i.uniformMatrix3fv(this.addr,!1,af),Ye(e,n)}}function ax(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;of.set(n),i.uniformMatrix4fv(this.addr,!1,of),Ye(e,n)}}function lx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function hl(i){return i.version===0&&(i.compareFunction=Gc,i.needsUpdate=!0),i}function gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hl(Ef):r=Tf,e.setTexture2D(t||r,s)}function xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cf,s)}function yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hl(Af):r=If,e.setTextureCube(t||r,s)}function _x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rf,s)}function vx(i){switch(i){case 5126:return ex;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ox;case 35676:return ax;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return dx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return _x}}function Mx(i,t){i.uniform1fv(this.addr,t)}function bx(i,t){let e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function Sx(i,t){let e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function wx(i,t){let e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function Tx(i,t){let e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ex(i,t){let e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ax(i,t){let e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Rx(i,t){i.uniform1iv(this.addr,t)}function Cx(i,t){i.uniform2iv(this.addr,t)}function Ix(i,t){i.uniform3iv(this.addr,t)}function Px(i,t){i.uniform4iv(this.addr,t)}function Lx(i,t){i.uniform1uiv(this.addr,t)}function Nx(i,t){i.uniform2uiv(this.addr,t)}function Dx(i,t){i.uniform3uiv(this.addr,t)}function Ux(i,t){i.uniform4uiv(this.addr,t)}function Ox(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=hl(Ef):o=Tf;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function Fx(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cf,r[o])}function kx(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=hl(Af):o=If;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function Bx(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rf,r[o])}function zx(i){switch(i){case 5126:return Mx;case 35664:return bx;case 35665:return Sx;case 35666:return wx;case 35674:return Tx;case 35675:return Ex;case 35676:return Ax;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Ix;case 35669:case 35673:return Px;case 5125:return Lx;case 36294:return Nx;case 36295:return Dx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return kx;case 36289:case 36303:case 36311:case 36292:return Bx}}var jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vx(e.type)}},Qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zx(e.type)}},th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},$c=/(\w+)(\])?(\[|\.)?/g;function cf(i,t){i.seq.push(t),i.map[t.id]=t}function Hx(i,t,e){let n=i.name,s=n.length;for($c.lastIndex=0;;){let r=$c.exec(n),o=$c.lastIndex,l=r[1],c=r[2]==="]",a=r[3];if(c&&(l=l|0),a===void 0||a==="["&&o+2===s){cf(e,a===void 0?new jc(l,i,t):new Qc(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new th(l),cf(e,u)),e=u}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);Hx(l,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function hf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gx=37297,Vx=0;function Wx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var uf=new oe;function Xx(i){xe._getMatrix(uf,xe.workingColorSpace,i);let t=`mat3( ${uf.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case br:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ff(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Wx(i.getShaderSource(t),l)}else return r}function qx(i,t){let e=Xx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yx={[Tc]:"Linear",[Ec]:"Reinhard",[Ac]:"Cineon",[Rc]:"ACESFilmic",[Ic]:"AgX",[Pc]:"Neutral",[Cc]:"Custom"};function Zx(i,t){let e=Yx[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ol=new J;function Jx(){xe.getLuminanceCoefficients(ol);let i=ol.x.toFixed(4),t=ol.y.toFixed(4),e=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $x(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function Kx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Zr(i){return i!==""}function df(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(i){return i.replace(Qx,t1)}function t1(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return eh(e)}var e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mf(i){return i.replace(e1,n1)}function n1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var i1={[Or]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};function s1(i){return i1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var r1={[Ks]:"ENVMAP_MODE_REFRACTION"};function o1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":r1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a1={[wc]:"ENVMAP_BLENDING_MULTIPLY",[Lu]:"ENVMAP_BLENDING_MIX",[Nu]:"ENVMAP_BLENDING_ADD"};function l1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":a1[i.combine]||"ENVMAP_BLENDING_NONE"}function c1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,c=s1(e),a=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=o1(e),u=l1(e),f=$x(e),d=Kx(r),g=s.createProgram(),x,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Zr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Zr).join(`
`),m.length>0&&(m+=`
`)):(x=[gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),m=[gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?fe.tonemapping_pars_fragment:"",e.toneMapping!==fi?Zx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,qx("linearToOutputTexel",e.outputColorSpace),Jx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zr).join(`
`)),o=eh(o),o=df(o,e),o=pf(o,e),l=eh(l),l=df(l,e),l=pf(l,e),o=mf(o),l=mf(l),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+x+o,M=p+m+l,v=hf(s,s.VERTEX_SHADER,y),w=hf(s,s.FRAGMENT_SHADER,M);s.attachShader(g,v),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(N){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(v)||"",z=s.getShaderInfoLog(w)||"",I=U.trim(),B=F.trim(),C=z.trim(),k=!0,L=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,w);else{let O=ff(s,v,"vertex"),H=ff(s,w,"fragment");ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+I+`
`+O+`
`+H)}else I!==""?re("WebGLProgram: Program Info Log:",I):(B===""||C==="")&&(L=!1);L&&(N.diagnostics={runnable:k,programLog:I,vertexShader:{log:B,prefix:x},fragmentShader:{log:C,prefix:m}})}s.deleteShader(v),s.deleteShader(w),_=new Qs(s,g),b=jx(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,Gx)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=w,this}var h1=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ih(t),e.set(t,n)),n}},ih=class{constructor(t){this.id=h1++,this.code=t,this.usedTimes=0}};function u1(i){return i===Qi||i===Wr||i===Xr}function f1(i,t,e,n,s,r){let o=new Er,l=new nh,c=new Set,a=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,b,A,N,U,F){let z=N.fog,I=U.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,C=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||B,C),L=f[_.type],O=n.precision;_.precision!==null&&(O=n.getMaxPrecision(_.precision),O!==_.precision&&re("WebGLProgram.getParameters:",_.precision,"not supported, using",O,"instead."));let H=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,V=H!==void 0?H.length:0,$=0;I.morphAttributes.position!==void 0&&($=1),I.morphAttributes.normal!==void 0&&($=2),I.morphAttributes.color!==void 0&&($=3);let st,W,tt,ft;if(L){let It=pi[L];st=It.vertexShader,W=It.fragmentShader}else{st=_.vertexShader,W=_.fragmentShader;let It=l.getVertexShaderStage(_),Ce=l.getFragmentShaderStage(_);l.update(_,It,Ce),tt=It.id,ft=Ce.id}let ut=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),gt=U.isInstancedMesh===!0,Tt=U.isBatchedMesh===!0,xt=!!_.map,ne=!!_.matcap,Xt=!!k,jt=Xt&&k.isPMREMTexture===!0,we=!!_.aoMap,ot=!!_.lightMap,Yt=!!_.bumpMap&&_.wireframe===!1,$t=!!_.normalMap,ce=!!_.displacementMap,Ct=!!_.emissiveMap,se=!!_.metalnessMap,le=!!_.roughnessMap,nt=_.anisotropy>0,D=_.clearcoat>0,Ft=_.diffuseRoughness>0,kt=_.dispersion>0,Qt=_.retroreflectivity>0,ht=_.iridescence>0,Zt=_.sheen>0,St=_.transmission>0,Pt=nt&&!!_.anisotropyMap,P=D&&!!_.clearcoatMap,S=D&&!!_.clearcoatNormalMap,q=D&&!!_.clearcoatRoughnessMap,mt=Ft&&!!_.diffuseRoughnessMap,at=ht&&!!_.iridescenceMap,vt=ht&&!!_.iridescenceThicknessMap,bt=Zt&&!!_.sheenColorMap,et=Zt&&!!_.sheenRoughnessMap,rt=!!_.specularMap,_t=!!_.specularColorMap,G=!!_.specularIntensityMap,lt=St&&!!_.transmissionMap,Q=St&&!!_.thicknessMap,Et=!!_.gradientMap,Mt=!!_.alphaMap,wt=_.alphaTest>0,ct=!!_.alphaHash,Jt=!!_.extensions,pt=fi;_.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(pt=i.toneMapping);let Dt=jt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,qt={shaderID:L,shaderType:_.type,shaderName:_.name,vertexShader:st,fragmentShader:W,defines:_.defines,customVertexShaderID:tt,customFragmentShaderID:ft,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:O,batching:Tt,batchingColor:Tt&&U._colorsTexture!==null,instancing:gt,instancingColor:gt&&U.instanceColor!==null,instancingMorph:gt&&U.morphTexture!==null,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:xt,matcap:ne,envMap:Xt,envMapMode:Xt&&k.mapping,envMapPMREM:jt,envMapMaxLod:jt?Dt.length-1:null,envMapSize:jt?Dt[0].width:null,aoMap:we,lightMap:ot,bumpMap:Yt,normalMap:$t,displacementMap:ce,emissiveMap:Ct,normalMapObjectSpace:$t&&_.normalMapType===Ou,normalMapTangentSpace:$t&&_.normalMapType===sl,packedNormalMap:$t&&_.normalMapType===sl&&u1(_.normalMap.format),metalnessMap:se,roughnessMap:le,anisotropy:nt,anisotropyMap:Pt,clearcoat:D,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:Ft,diffuseRoughnessMap:mt,dispersion:kt,retroreflection:Qt,iridescence:ht,iridescenceMap:at,iridescenceThicknessMap:vt,sheen:Zt,sheenColorMap:bt,sheenRoughnessMap:et,specularMap:rt,specularColorMap:_t,specularIntensityMap:G,transmission:St,transmissionMap:lt,thicknessMap:Q,gradientMap:Et,opaque:_.transparent===!1&&_.blending===$s&&_.alphaToCoverage===!1,alphaMap:Mt,alphaTest:wt,alphaHash:ct,combine:_.combine,mapUv:xt&&d(_.map.channel),aoMapUv:we&&d(_.aoMap.channel),lightMapUv:ot&&d(_.lightMap.channel),bumpMapUv:Yt&&d(_.bumpMap.channel),normalMapUv:$t&&d(_.normalMap.channel),displacementMapUv:ce&&d(_.displacementMap.channel),emissiveMapUv:Ct&&d(_.emissiveMap.channel),metalnessMapUv:se&&d(_.metalnessMap.channel),roughnessMapUv:le&&d(_.roughnessMap.channel),anisotropyMapUv:Pt&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:at&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:et&&d(_.sheenRoughnessMap.channel),specularMapUv:rt&&d(_.specularMap.channel),specularColorMapUv:_t&&d(_.specularColorMap.channel),specularIntensityMapUv:G&&d(_.specularIntensityMap.channel),transmissionMapUv:lt&&d(_.transmissionMap.channel),thicknessMapUv:Q&&d(_.thicknessMap.channel),alphaMapUv:Mt&&d(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&($t||nt),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(xt||Mt),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&$t===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:K,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:$,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:xt&&_.map.isVideoTexture===!0&&xe.getTransfer(_.map.colorSpace)===Ae,decodeVideoTextureEmissive:Ct&&_.emissiveMap.isVideoTexture===!0&&xe.getTransfer(_.emissiveMap.colorSpace)===Ae,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ui,flipSided:_.side===mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&_.extensions.multiDraw===!0||Tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)b.push(A),b.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(m(b,_),p(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let b=f[_.type],A;if(b){let N=pi[b];A=$u.clone(N.uniforms)}else A=_.uniforms;return A}function M(_,b){let A=h.get(b);return A!==void 0?++A.usedTimes:(A=new c1(i,b,_,s),a.push(A),h.set(b,A)),A}function v(_){if(--_.usedTimes===0){let b=a.indexOf(_);a[b]=a[a.length-1],a.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){l.remove(_)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:w,programs:a,dispose:T}}function d1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,c){i.get(o)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function p1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function xf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,g,x,m,p){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:p},i[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=g,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=p),t++,y}function c(f,d,g,x,m,p,y){y.reversedDepth===!0&&(m=-m);let M=l(f,d,g,x,m,p);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):e.push(M)}function a(f,d,g,x,m,p){let y=l(f,d,g,x,m,p);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||p1),n.length>1&&n.sort(d||xf),s.length>1&&s.sort(d||xf)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:a,finish:u,sort:h}}function m1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new yf,i.set(n,[o])):s>=r.length?(o=new yf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function g1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new ve};break;case"SpotLight":e={position:new J,direction:new J,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new ve,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":e={color:new ve,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function x1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var y1=0;function _1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function v1(i){let t=new g1,e=x1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new J);let s=new J,r=new te,o=new te;function l(a){let h=0,u=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,M=0,v=0,w=0,T=0,_=0,b=0,A=0,N=0;a.sort(_1);for(let F=0,z=a.length;F<z;F++){let I=a[F],B=I.color,C=I.intensity,k=I.distance,L=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Qi?L=I.shadow.map.texture:L=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=B.r*C,u+=B.g*C,f+=B.b*C;else if(I.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(I.sh.coefficients[O],C);N++}else if(I.isSunLight){let O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,V=e.get(I);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=V,n.sunShadowMap[g]=L;let $=H.getViewportCount();for(let st=0;st<$;st++)n.sunShadowMatrix[x+st]=H.getMatrix(st),n.sunShadowCascade[x+st]=H._cascadeData[st];x+=$,g++}n.sun[d]=O,d++}else if(I.isDirectionalLight){let O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,V=e.get(I);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=L,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=O,m++}else if(I.isSpotLight){let O=t.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(B).multiplyScalar(C),O.distance=k,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,n.spot[y]=O;let H=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,H.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[y]=H.matrix,I.castShadow){let V=e.get(I);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=L,_++}y++}else if(I.isRectAreaLight){let O=t.get(I);O.color.copy(B).multiplyScalar(C),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=O,M++}else if(I.isPointLight){let O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){let H=I.shadow,V=e.get(I);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,V.shadowCameraNear=H.camera.near,V.shadowCameraFar=H.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=L,n.pointShadowMatrix[p]=I.shadow.matrix,T++}n.point[p]=O,p++}else if(I.isHemisphereLight){let O=t.get(I);O.skyColor.copy(I.color).multiplyScalar(C),O.groundColor.copy(I.groundColor).multiplyScalar(C),n.hemi[v]=O,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let U=n.hash;(U.sunLength!==d||U.directionalLength!==m||U.pointLength!==p||U.spotLength!==y||U.rectAreaLength!==M||U.hemiLength!==v||U.numSunShadows!==g||U.numDirectionalShadows!==w||U.numPointShadows!==T||U.numSpotShadows!==_||U.numSpotMaps!==b||U.numLightProbes!==N)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-A,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=N,U.sunLength=d,U.directionalLength=m,U.pointLength=p,U.spotLength=y,U.rectAreaLength=M,U.hemiLength=v,U.numSunShadows=g,U.numDirectionalShadows=w,U.numPointShadows=T,U.numSpotShadows=_,U.numSpotMaps=b,U.numLightProbes=N,n.version=y1++)}function c(a,h){let u=0,f=0,d=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let y=0,M=a.length;y<M;y++){let v=a[y];if(v.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),f++}else if(v.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:n}}function _f(i){let t=new v1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function a(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:a,pushLight:o,pushShadow:l}}function M1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new _f(i),t.set(s,[l])):r>=o.length?(l=new _f(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var b1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,w1=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],T1=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],vf=new te,Yr=new J,Kc=new J;function E1(i,t,e){let n=new ds,s=new ye,r=new ye,o=new Fe,l=new sa,c=new ra,a={},h=e.maxTextureSize,u={[ji]:mn,[mn]:ji,[ui]:ui},f=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:b1,fragmentShader:S1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Cn;g.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pn(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let p=this.type;this.render=function(T,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===xu&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);let A=i.getRenderTarget(),N=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ps),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=p!==this.type;z&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=T.length;I<B;I++){let C=T[I],k=C.shadow;if(k===void 0){re("WebGLShadowMap:",C,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let L=k.getFrameExtents();s.multiply(L),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/L.x),s.x=r.x*L.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/L.y),s.y=r.y*L.y,k.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=O,k.map===null||z===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Js){if(C.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Rn(s.x,s.y,{format:Qi,type:$n,minFilter:en,magFilter:en,generateMipmaps:!1}),k.map.texture.name=C.name+".shadowMap",k.map.depthTexture=new Ci(s.x,s.y,Jn),k.map.depthTexture.name=C.name+".shadowMapDepth",k.map.depthTexture.format=Ri,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je}else C.isPointLight?(k.map=new Jr(s.x),k.map.depthTexture=new Ir(s.x,Zn)):(k.map=new Rn(s.x,s.y),k.map.depthTexture=new Ci(s.x,s.y,Zn)),k.map.depthTexture.name=C.name+".shadowMap",k.map.depthTexture.format=Ri,this.type===Or?(k.map.depthTexture.compareFunction=O?Hc:zc,k.map.depthTexture.minFilter=en,k.map.depthTexture.magFilter=en):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let H=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();C.isPointLight!==!0&&k.updateMatrices(C,b);let V=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let $=0;$<H;$++){let st=k.getCamera($);if(C.isPointLight){let W=k.camera,tt=k.matrix,ft=C.distance||W.far;ft!==W.far&&(W.far=ft,W.updateProjectionMatrix()),Yr.setFromMatrixPosition(C.matrixWorld),W.position.copy(Yr),Kc.copy(W.position),Kc.add(w1[$]),W.up.copy(T1[$]),W.lookAt(Kc),W.updateMatrixWorld(),tt.makeTranslation(-Yr.x,-Yr.y,-Yr.z),vf.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),k._frustum.setFromProjectionMatrix(vf,W.coordinateSystem,W.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,$),i.clear();else{$===0&&(i.setRenderTarget(k.map),i.clear());let W=k.getViewport($);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),F.viewport(o)}n=k.getFrustum($),v(_,b,st,C,V,this.type)}k.isPointLightShadow!==!0&&this.type===Js&&y(k,b),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(A,N,U)};function y(T,_){let b=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Rn(s.x,s.y,{format:Qi,type:$n}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,b,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,b,d,x,null)}function M(T,_,b,A){let N=null,U=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)N=U;else if(N=b.isPointLight===!0?c:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=N.uuid,z=_.uuid,I=a[F];I===void 0&&(I={},a[F]=I);let B=I[z];B===void 0&&(B=N.clone(),I[z]=B,_.addEventListener("dispose",w)),N=B}if(N.visible=_.visible,N.wireframe=_.wireframe,A===Js?N.side=_.shadowSide!==null?_.shadowSide:_.side:N.side=_.shadowSide!==null?_.shadowSide:u[_.side],N.alphaMap=_.alphaMap,N.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,N.map=_.map,N.clipShadows=_.clipShadows,N.clippingPlanes=_.clippingPlanes,N.clipIntersection=_.clipIntersection,N.displacementMap=_.displacementMap,N.displacementScale=_.displacementScale,N.displacementBias=_.displacementBias,N.wireframeLinewidth=_.wireframeLinewidth,N.linewidth=_.linewidth,b.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let F=i.properties.get(N);F.light=b}return N}function v(T,_,b,A,N,U){if(T.visible===!1)return;if(T.layers.test(N)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===Js)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let I=t.update(T),B=T.material;if(Array.isArray(B)){let C=I.groups;for(let k=0,L=C.length;k<L;k++){let O=C[k],H=B[O.materialIndex];if(H&&H.visible){let V=M(T,H,A,U);T.onBeforeShadow(i,T,_,b,I,V,O),i.renderBufferDirect(b,null,I,V,T,O),T.onAfterShadow(i,T,_,b,I,V,O)}}}else if(B.visible){let C=M(T,B,A,U);T.onBeforeShadow(i,T,_,b,I,C,null),i.renderBufferDirect(b,null,I,C,T,null),T.onAfterShadow(i,T,_,b,I,C,null)}}let z=T.children;for(let I=0,B=z.length;I<B;I++)v(z[I],_,b,A,N,U)}function w(T){T.target.removeEventListener("dispose",w);for(let b in a){let A=a[b],N=T.target.uuid;N in A&&(A[N].dispose(),delete A[N])}}}function A1(i,t){function e(){let G=!1,lt=new Fe,Q=null,Et=new Fe(0,0,0,0);return{setMask:function(Mt){Q!==Mt&&!G&&(i.colorMask(Mt,Mt,Mt,Mt),Q=Mt)},setLocked:function(Mt){G=Mt},setClear:function(Mt,wt,ct,Jt,pt){pt===!0&&(Mt*=Jt,wt*=Jt,ct*=Jt),lt.set(Mt,wt,ct,Jt),Et.equals(lt)===!1&&(i.clearColor(Mt,wt,ct,Jt),Et.copy(lt))},reset:function(){G=!1,Q=null,Et.set(-1,0,0,0)}}}function n(){let G=!1,lt=!1,Q=null,Et=null,Mt=null;return{setReversed:function(wt){if(lt!==wt){let ct=t.get("EXT_clip_control");wt?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),lt=wt;let Jt=Mt;Mt=null,this.setClear(Jt)}},getReversed:function(){return lt},setTest:function(wt){wt?K(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(wt){Q!==wt&&!G&&(i.depthMask(wt),Q=wt)},setFunc:function(wt){if(lt&&(wt=Yu[wt]),Et!==wt){switch(wt){case Ho:i.depthFunc(i.NEVER);break;case Go:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case Wo:i.depthFunc(i.EQUAL);break;case Xo:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case Yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=wt}},setLocked:function(wt){G=wt},setClear:function(wt){Mt!==wt&&(Mt=wt,lt&&(wt=1-wt),i.clearDepth(wt))},reset:function(){G=!1,Q=null,Et=null,Mt=null,lt=!1}}}function s(){let G=!1,lt=null,Q=null,Et=null,Mt=null,wt=null,ct=null,Jt=null,pt=null;return{setTest:function(Dt){G||(Dt?K(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(Dt){lt!==Dt&&!G&&(i.stencilMask(Dt),lt=Dt)},setFunc:function(Dt,qt,It){(Q!==Dt||Et!==qt||Mt!==It)&&(i.stencilFunc(Dt,qt,It),Q=Dt,Et=qt,Mt=It)},setOp:function(Dt,qt,It){(wt!==Dt||ct!==qt||Jt!==It)&&(i.stencilOp(Dt,qt,It),wt=Dt,ct=qt,Jt=It)},setLocked:function(Dt){G=Dt},setClear:function(Dt){pt!==Dt&&(i.clearStencil(Dt),pt=Dt)},reset:function(){G=!1,lt=null,Q=null,Et=null,Mt=null,wt=null,ct=null,Jt=null,pt=null}}}let r=new e,o=new n,l=new s,c={},a=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],x=null,m=!1,p=null,y=null,M=null,v=null,w=null,T=null,_=null,b=new ve(0,0,0),A=0,N=!1,U=null,F=null,z=null,I=null,B=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,L=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(O)[1]),k=L>=1):O.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),k=L>=2);let H=null,V={},$=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),W=new Fe().fromArray($),tt=new Fe().fromArray(st);function ft(G,lt,Q,Et){let Mt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(G,wt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<Q;ct++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(lt+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return wt}let ut={};ut[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),K(i.DEPTH_TEST),o.setFunc(zs),Yt(!1),$t(yc),K(i.CULL_FACE),we(ps);function K(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function gt(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function Tt(G,lt){return f[G]!==lt?(i.bindFramebuffer(G,lt),f[G]=lt,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=lt),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function xt(G,lt){let Q=g,Et=!1;if(G){Q=d.get(lt),Q===void 0&&(Q=[],d.set(lt,Q));let Mt=G.textures;if(Q.length!==Mt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,ct=Mt.length;wt<ct;wt++)Q[wt]=i.COLOR_ATTACHMENT0+wt;Q.length=Mt.length,Et=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,Et=!0);Et&&i.drawBuffers(Q)}function ne(G){return x!==G?(i.useProgram(G),x=G,!0):!1}let Xt={[Ii]:i.FUNC_ADD,[yu]:i.FUNC_SUBTRACT,[_u]:i.FUNC_REVERSE_SUBTRACT};Xt[vu]=i.MIN,Xt[Mu]=i.MAX;let jt={[Fr]:i.ZERO,[ms]:i.ONE,[bu]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[Au]:i.SRC_ALPHA_SATURATE,[kr]:i.DST_COLOR,[wu]:i.DST_ALPHA,[Su]:i.ONE_MINUS_SRC_COLOR,[Sc]:i.ONE_MINUS_SRC_ALPHA,[Eu]:i.ONE_MINUS_DST_COLOR,[Tu]:i.ONE_MINUS_DST_ALPHA,[Ru]:i.CONSTANT_COLOR,[Cu]:i.ONE_MINUS_CONSTANT_COLOR,[Iu]:i.CONSTANT_ALPHA,[Pu]:i.ONE_MINUS_CONSTANT_ALPHA};function we(G,lt,Q,Et,Mt,wt,ct,Jt,pt,Dt){if(G===ps){m===!0&&(gt(i.BLEND),m=!1);return}if(m===!1&&(K(i.BLEND),m=!0),G!==ya){if(G!==p||Dt!==N){if((y!==Ii||w!==Ii)&&(i.blendEquation(i.FUNC_ADD),y=Ii,w=Ii),Dt)switch(G){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _c:i.blendFunc(i.ONE,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",G);break}else switch(G){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _c:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vc:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",G);break}M=null,v=null,T=null,_=null,b.set(0,0,0),A=0,p=G,N=Dt}return}Mt=Mt||lt,wt=wt||Q,ct=ct||Et,(lt!==y||Mt!==w)&&(i.blendEquationSeparate(Xt[lt],Xt[Mt]),y=lt,w=Mt),(Q!==M||Et!==v||wt!==T||ct!==_)&&(i.blendFuncSeparate(jt[Q],jt[Et],jt[wt],jt[ct]),M=Q,v=Et,T=wt,_=ct),(Jt.equals(b)===!1||pt!==A)&&(i.blendColor(Jt.r,Jt.g,Jt.b,pt),b.copy(Jt),A=pt),p=G,N=!1}function ot(G,lt){G.side===ui?gt(i.CULL_FACE):K(i.CULL_FACE);let Q=G.side===mn;lt&&(Q=!Q),Yt(Q),G.blending===$s&&G.transparent===!1?we(ps):we(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Et=G.stencilWrite;l.setTest(Et),Et&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ct(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(G){U!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),U=G)}function $t(G){G!==mu?(K(i.CULL_FACE),G!==F&&(G===yc?i.cullFace(i.BACK):G===gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),F=G}function ce(G){G!==z&&(k&&i.lineWidth(G),z=G)}function Ct(G,lt,Q){G?(K(i.POLYGON_OFFSET_FILL),(I!==lt||B!==Q)&&(I=lt,B=Q,o.getReversed()&&(lt=-lt,Q=-Q),i.polygonOffset(lt,Q))):gt(i.POLYGON_OFFSET_FILL)}function se(G){G?K(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function le(G){G===void 0&&(G=i.TEXTURE0+C-1),H!==G&&(i.activeTexture(G),H=G)}function nt(G,lt,Q){Q===void 0&&(H===null?Q=i.TEXTURE0+C-1:Q=H);let Et=V[Q];Et===void 0&&(Et={type:void 0,texture:void 0},V[Q]=Et),(Et.type!==G||Et.texture!==lt)&&(H!==Q&&(i.activeTexture(Q),H=Q),i.bindTexture(G,lt||ut[G]),Et.type=G,Et.texture=lt)}function D(){let G=V[H];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Ft(){try{i.compressedTexImage2D(...arguments)}catch(G){ae("WebGLState:",G)}}function kt(){try{i.compressedTexImage3D(...arguments)}catch(G){ae("WebGLState:",G)}}function Qt(){try{i.texSubImage2D(...arguments)}catch(G){ae("WebGLState:",G)}}function ht(){try{i.texSubImage3D(...arguments)}catch(G){ae("WebGLState:",G)}}function Zt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){ae("WebGLState:",G)}}function St(){try{i.compressedTexSubImage3D(...arguments)}catch(G){ae("WebGLState:",G)}}function Pt(){try{i.texStorage2D(...arguments)}catch(G){ae("WebGLState:",G)}}function P(){try{i.texStorage3D(...arguments)}catch(G){ae("WebGLState:",G)}}function S(){try{i.texImage2D(...arguments)}catch(G){ae("WebGLState:",G)}}function q(){try{i.texImage3D(...arguments)}catch(G){ae("WebGLState:",G)}}function mt(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function at(G,lt){u[G]!==lt&&(i.pixelStorei(G,lt),u[G]=lt)}function vt(G){W.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),W.copy(G))}function bt(G){tt.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),tt.copy(G))}function et(G,lt){let Q=a.get(lt);Q===void 0&&(Q=new WeakMap,a.set(lt,Q));let Et=Q.get(G);Et===void 0&&(Et=i.getUniformBlockIndex(lt,G.name),i.uniformBlockBinding(lt,Et,Et),Q.set(G,Et))}function rt(G,lt,Q){let Mt=a.get(lt).get(G);c[Mt]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,Q),c[Mt]=Q)}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},H=null,V={},f={},c={},d=new WeakMap,g=[],x=null,m=!1,p=null,y=null,M=null,v=null,w=null,T=null,_=null,b=new ve(0,0,0),A=0,N=!1,U=null,F=null,z=null,I=null,B=null,W.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:K,disable:gt,bindFramebuffer:Tt,drawBuffers:xt,useProgram:ne,setBlending:we,setMaterial:ot,setFlipSided:Yt,setCullFace:$t,setLineWidth:ce,setPolygonOffset:Ct,setScissorTest:se,activeTexture:le,bindTexture:nt,unbindTexture:D,compressedTexImage2D:Ft,compressedTexImage3D:kt,texImage2D:S,texImage3D:q,pixelStorei:at,getParameter:mt,updateUBOMapping:et,uniformBlockBinding:rt,texStorage2D:Pt,texStorage3D:P,texSubImage2D:Qt,texSubImage3D:ht,compressedTexSubImage2D:Zt,compressedTexSubImage3D:St,scissor:vt,viewport:bt,reset:_t}}function R1(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new ye,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,S){return m?new OffscreenCanvas(P,S):wr("canvas")}function y(P,S,q){let mt=1,at=Pt(P);if((at.width>q||at.height>q)&&(mt=q/Math.max(at.width,at.height)),mt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let vt=Math.floor(mt*at.width),bt=Math.floor(mt*at.height);f===void 0&&(f=p(vt,bt));let et=S?p(vt,bt):f;return et.width=vt,et.height=bt,et.getContext("2d").drawImage(P,0,0,vt,bt),re("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+vt+"x"+bt+")."),et}else return"data"in P&&re("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),P;return P}function M(P){return P.generateMipmaps}function v(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(P,S,q,mt,at,vt=!1){if(P!==null){if(i[P]!==void 0)return i[P];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let bt;mt&&(bt=t.get("EXT_texture_norm16"),bt||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=S;if(S===i.RED&&(q===i.FLOAT&&(et=i.R32F),q===i.HALF_FLOAT&&(et=i.R16F),q===i.UNSIGNED_BYTE&&(et=i.R8),q===i.UNSIGNED_SHORT&&bt&&(et=bt.R16_EXT),q===i.SHORT&&bt&&(et=bt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.R8UI),q===i.UNSIGNED_SHORT&&(et=i.R16UI),q===i.UNSIGNED_INT&&(et=i.R32UI),q===i.BYTE&&(et=i.R8I),q===i.SHORT&&(et=i.R16I),q===i.INT&&(et=i.R32I)),S===i.RG&&(q===i.FLOAT&&(et=i.RG32F),q===i.HALF_FLOAT&&(et=i.RG16F),q===i.UNSIGNED_BYTE&&(et=i.RG8),q===i.UNSIGNED_SHORT&&bt&&(et=bt.RG16_EXT),q===i.SHORT&&bt&&(et=bt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RG8UI),q===i.UNSIGNED_SHORT&&(et=i.RG16UI),q===i.UNSIGNED_INT&&(et=i.RG32UI),q===i.BYTE&&(et=i.RG8I),q===i.SHORT&&(et=i.RG16I),q===i.INT&&(et=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGB8UI),q===i.UNSIGNED_SHORT&&(et=i.RGB16UI),q===i.UNSIGNED_INT&&(et=i.RGB32UI),q===i.BYTE&&(et=i.RGB8I),q===i.SHORT&&(et=i.RGB16I),q===i.INT&&(et=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),q===i.UNSIGNED_INT&&(et=i.RGBA32UI),q===i.BYTE&&(et=i.RGBA8I),q===i.SHORT&&(et=i.RGBA16I),q===i.INT&&(et=i.RGBA32I)),S===i.RGB&&(q===i.UNSIGNED_SHORT&&bt&&(et=bt.RGB16_EXT),q===i.SHORT&&bt&&(et=bt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),S===i.RGBA){let rt=vt?br:xe.getTransfer(at);q===i.FLOAT&&(et=i.RGBA32F),q===i.HALF_FLOAT&&(et=i.RGBA16F),q===i.UNSIGNED_BYTE&&(et=rt===Ae?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&bt&&(et=bt.RGBA16_EXT),q===i.SHORT&&bt&&(et=bt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function _(P,S){let q;return P?S===null||S===Zn||S===xs?q=i.DEPTH24_STENCIL8:S===Jn?q=i.DEPTH32F_STENCIL8:S===js&&(q=i.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Zn||S===xs?q=i.DEPTH_COMPONENT24:S===Jn?q=i.DEPTH_COMPONENT32F:S===js&&(q=i.DEPTH_COMPONENT16),q}function b(P,S){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==je&&P.minFilter!==en?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function A(P){let S=new WeakRef(P);n.get(P).__ref=S,g.add(S),x.register(P,S,S)}function N(P){let S=n.get(P).__ref;S!==void 0&&(g.delete(S),x.unregister(S))}function U(P){z(P.target)}function F(P){I(P.target)}function z(P){P.removeEventListener("dispose",U),N(P),C(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function I(P){P.removeEventListener("dispose",F),N(P),L(P)}function B(){for(let P of g){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):z(S))}g.clear(),u.clear()}function C(P){let S=n.get(P);if(S.__webglInit===void 0)return;let q=P.source,mt=d.get(q);if(mt){let at=mt[S.__cacheKey];at.usedTimes--,at.usedTimes===0&&k(P),Object.keys(mt).length===0&&d.delete(q)}n.remove(P)}function k(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let q=P.source,mt=d.get(q);delete mt[S.__cacheKey],o.memory.textures--}function L(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&z(q),P.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(S.__webglFramebuffer[at]))for(let vt=0;vt<S.__webglFramebuffer[at].length;vt++)i.deleteFramebuffer(S.__webglFramebuffer[at][vt]);else i.deleteFramebuffer(S.__webglFramebuffer[at]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[at])}else{if(Array.isArray(S.__webglFramebuffer))for(let at=0;at<S.__webglFramebuffer.length;at++)i.deleteFramebuffer(S.__webglFramebuffer[at]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let at=0;at<S.__webglColorRenderbuffer.length;at++)S.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[at]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let mt=P.textures;for(let at=0,vt=mt.length;at<vt;at++){let bt=n.get(mt[at]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(mt[at])}n.remove(P)}let O=0;function H(){O=0}function V(){return O}function $(P){O=P}function st(){let P=O;return P>=s.maxTextures&&re("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,P}function W(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function tt(P,S){let q=n.get(P);if(P.isVideoTexture&&Zt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let mt=P.image;if(mt===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(q,P,S);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function ft(P,S){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){ot(q,P,S);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function ut(P,S){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){ot(q,P,S);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function K(P,S){let q=n.get(P);if(P.version>0&&q.__version!==P.version){Yt(q,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}let gt={[Hs]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Zo]:i.MIRRORED_REPEAT},Tt={[je]:i.NEAREST,[Du]:i.NEAREST_MIPMAP_NEAREST,[Br]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Ma]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},xt={[ku]:i.NEVER,[Gc]:i.ALWAYS,[Bu]:i.LESS,[zc]:i.LEQUAL,[zu]:i.EQUAL,[Hc]:i.GEQUAL,[Hu]:i.GREATER,[Gu]:i.NOTEQUAL};function ne(P,S){if(S.type===Jn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===en||S.magFilter===Ma||S.magFilter===Br||S.magFilter===Yn||S.minFilter===en||S.minFilter===Ma||S.minFilter===Br||S.minFilter===Yn)&&re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,gt[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,gt[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,gt[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Tt[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Tt[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,xt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===je||S.minFilter!==Br&&S.minFilter!==Yn||S.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Xt(P,S){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",U),A(S));let mt=S.source,at=d.get(mt);at===void 0&&(at={},d.set(mt,at));let vt=W(S);if(vt!==P.__cacheKey){at[vt]===void 0&&(at[vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),at[vt].usedTimes++;let bt=at[P.__cacheKey];bt!==void 0&&(at[P.__cacheKey].usedTimes--,bt.usedTimes===0&&k(S)),P.__cacheKey=vt,P.__webglTexture=at[vt].texture}return q}function jt(P,S,q){return Math.floor(Math.floor(P/q)/S)}function we(P,S,q,mt){let vt=P.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,q,mt,S.data);else{vt.sort((G,lt)=>G.start-lt.start);let bt=0;for(let G=1;G<vt.length;G++){let lt=vt[bt],Q=vt[G],Et=lt.start+lt.count,Mt=jt(Q.start,S.width,4),wt=jt(lt.start,S.width,4);Q.start<=Et+1&&Mt===wt&&jt(Q.start+Q.count-1,S.width,4)===Mt?lt.count=Math.max(lt.count,Q.start+Q.count-lt.start):(++bt,vt[bt]=Q)}vt.length=bt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let G=0,lt=vt.length;G<lt;G++){let Q=vt[G],Et=Math.floor(Q.start/4),Mt=Math.ceil(Q.count/4),wt=Et%S.width,ct=Math.floor(Et/S.width),Jt=Mt,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct),e.texSubImage2D(i.TEXTURE_2D,0,wt,ct,Jt,pt,q,mt,S.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function ot(P,S,q){let mt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(mt=i.TEXTURE_3D);let at=Xt(P,S),vt=S.source;e.bindTexture(mt,P.__webglTexture,i.TEXTURE0+q);let bt=n.get(vt);if(vt.version!==bt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let pt=xe.getPrimaries(xe.workingColorSpace),Dt=S.colorSpace===jn?null:xe.getPrimaries(S.colorSpace),qt=S.colorSpace===jn||pt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let rt=y(S.image,!1,s.maxTextureSize);rt=St(S,rt);let _t=r.convert(S.format,S.colorSpace),G=r.convert(S.type),lt=T(S.internalFormat,_t,G,S.normalized,S.colorSpace,S.isVideoTexture);ne(mt,S);let Q,Et=S.mipmaps,Mt=S.isVideoTexture!==!0,wt=bt.__version===void 0||at===!0,ct=vt.dataReady,Jt=b(S,rt);if(S.isDepthTexture)lt=_(S.format===Pi,S.type),wt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,lt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,lt,rt.width,rt.height,0,_t,G,null));else if(S.isDataTexture)if(Et.length>0){Mt&&wt&&e.texStorage2D(i.TEXTURE_2D,Jt,lt,Et[0].width,Et[0].height);for(let pt=0,Dt=Et.length;pt<Dt;pt++)Q=Et[pt],Mt?ct&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Q.width,Q.height,_t,G,Q.data):e.texImage2D(i.TEXTURE_2D,pt,lt,Q.width,Q.height,0,_t,G,Q.data);S.generateMipmaps=!1}else Mt?(wt&&e.texStorage2D(i.TEXTURE_2D,Jt,lt,rt.width,rt.height),ct&&we(S,rt,_t,G)):e.texImage2D(i.TEXTURE_2D,0,lt,rt.width,rt.height,0,_t,G,rt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Mt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,lt,Et[0].width,Et[0].height,rt.depth);for(let pt=0,Dt=Et.length;pt<Dt;pt++)if(Q=Et[pt],S.format!==Kn)if(_t!==null)if(Mt){if(ct)if(S.layerUpdates.size>0){let qt=Jc(Q.width,Q.height,S.format,S.type);for(let It of S.layerUpdates){let Ce=Q.data.subarray(It*qt/Q.data.BYTES_PER_ELEMENT,(It+1)*qt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,It,Q.width,Q.height,1,_t,Ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Q.width,Q.height,rt.depth,_t,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,lt,Q.width,Q.height,rt.depth,0,Q.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Q.width,Q.height,rt.depth,_t,G,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,lt,Q.width,Q.height,rt.depth,0,_t,G,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Mt&&wt&&e.texStorage2D(i.TEXTURE_2D,Jt,lt,Et[0].width,Et[0].height);for(let pt=0,Dt=Et.length;pt<Dt;pt++)Q=Et[pt],S.format!==Kn?_t!==null?Mt?ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Q.width,Q.height,_t,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,lt,Q.width,Q.height,0,Q.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?ct&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Q.width,Q.height,_t,G,Q.data):e.texImage2D(i.TEXTURE_2D,pt,lt,Q.width,Q.height,0,_t,G,Q.data)}else if(S.isDataArrayTexture)if(Mt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,lt,rt.width,rt.height,rt.depth),ct)if(S.layerUpdates.size>0){let pt=Jc(rt.width,rt.height,S.format,S.type);for(let Dt of S.layerUpdates){let qt=rt.data.subarray(Dt*pt/rt.data.BYTES_PER_ELEMENT,(Dt+1)*pt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Dt,rt.width,rt.height,1,_t,G,qt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,_t,G,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,rt.width,rt.height,rt.depth,0,_t,G,rt.data);else if(S.isData3DTexture)Mt?(wt&&e.texStorage3D(i.TEXTURE_3D,Jt,lt,rt.width,rt.height,rt.depth),ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,_t,G,rt.data)):e.texImage3D(i.TEXTURE_3D,0,lt,rt.width,rt.height,rt.depth,0,_t,G,rt.data);else if(S.isFramebufferTexture){if(wt)if(Mt)e.texStorage2D(i.TEXTURE_2D,Jt,lt,rt.width,rt.height);else{let pt=rt.width,Dt=rt.height;for(let qt=0;qt<Jt;qt++)e.texImage2D(i.TEXTURE_2D,qt,lt,pt,Dt,0,_t,G,null),pt>>=1,Dt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let pt=i.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),rt.parentNode!==pt){pt.appendChild(rt),u.add(S),pt.onpaint=Dt=>{let qt=Dt.changedElements;for(let It of u)qt.includes(It.image)&&(It.needsUpdate=!0)},pt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,rt);else{let qt=i.RGBA,It=i.RGBA,Ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qt,It,Ce,rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Et.length>0){if(Mt&&wt){let pt=Pt(Et[0]);e.texStorage2D(i.TEXTURE_2D,Jt,lt,pt.width,pt.height)}for(let pt=0,Dt=Et.length;pt<Dt;pt++)Q=Et[pt],Mt?ct&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,_t,G,Q):e.texImage2D(i.TEXTURE_2D,pt,lt,_t,G,Q);S.generateMipmaps=!1}else if(Mt){if(wt){let pt=Pt(rt);e.texStorage2D(i.TEXTURE_2D,Jt,lt,pt.width,pt.height)}ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,G,rt)}else e.texImage2D(i.TEXTURE_2D,0,lt,_t,G,rt);M(S)&&S.mipmapsAutoUpdate===!0&&v(mt),bt.__version=vt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Yt(P,S,q){if(S.image.length!==6)return;let mt=Xt(P,S),at=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let vt=n.get(at);if(at.version!==vt.__version||mt===!0){e.activeTexture(i.TEXTURE0+q);let bt=xe.getPrimaries(xe.workingColorSpace),et=S.colorSpace===jn?null:xe.getPrimaries(S.colorSpace),rt=S.colorSpace===jn||bt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let _t=S.isCompressedTexture||S.image[0].isCompressedTexture,G=S.image[0]&&S.image[0].isDataTexture,lt=[];for(let It=0;It<6;It++)!_t&&!G?lt[It]=y(S.image[It],!0,s.maxCubemapSize):lt[It]=G?S.image[It].image:S.image[It],lt[It]=St(S,lt[It]);let Q=lt[0],Et=r.convert(S.format,S.colorSpace),Mt=r.convert(S.type),wt=T(S.internalFormat,Et,Mt,S.normalized,S.colorSpace),ct=S.isVideoTexture!==!0,Jt=vt.__version===void 0||mt===!0,pt=at.dataReady,Dt=b(S,Q);ne(i.TEXTURE_CUBE_MAP,S);let qt;if(S.isDepthTexture){if(wt=_(S.format===Pi,S.type),Jt)if(ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,Q.width,Q.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,wt,Q.width,Q.height,0,Et,Mt,null)}else if(_t){ct&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,wt,Q.width,Q.height);for(let It=0;It<6;It++){qt=lt[It].mipmaps;for(let Ce=0;Ce<qt.length;Ce++){let Je=qt[Ce];S.format!==Kn?Et!==null?ct?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ce,0,0,Je.width,Je.height,Et,Je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ce,wt,Je.width,Je.height,0,Je.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ce,0,0,Je.width,Je.height,Et,Mt,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ce,wt,Je.width,Je.height,0,Et,Mt,Je.data)}}}else{if(qt=S.mipmaps,ct&&Jt){qt.length>0&&Dt++;let It=Pt(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,wt,It.width,It.height)}for(let It=0;It<6;It++)if(G){ct?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,lt[It].width,lt[It].height,Et,Mt,lt[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,wt,lt[It].width,lt[It].height,0,Et,Mt,lt[It].data);for(let Ce=0;Ce<qt.length;Ce++){let Bi=qt[Ce].image[It].image;ct?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ce+1,0,0,Bi.width,Bi.height,Et,Mt,Bi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ce+1,wt,Bi.width,Bi.height,0,Et,Mt,Bi.data)}}else{ct?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,Et,Mt,lt[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,wt,Et,Mt,lt[It]);for(let Ce=0;Ce<qt.length;Ce++){let Je=qt[Ce];ct?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ce+1,0,0,Et,Mt,Je.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ce+1,wt,Et,Mt,Je.image[It])}}}M(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),vt.__version=at.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function $t(P,S,q,mt,at,vt){let bt=r.convert(q.format,q.colorSpace),et=r.convert(q.type),rt=T(q.internalFormat,bt,et,q.normalized,q.colorSpace),_t=n.get(S),G=n.get(q);if(G.__renderTarget=S,!_t.__hasExternalTextures){let lt=Math.max(1,S.width>>vt),Q=Math.max(1,S.height>>vt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,vt,rt,lt,Q,S.depth,0,bt,et,null):e.texImage2D(at,vt,rt,lt,Q,0,bt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ht(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,at,G.__webglTexture,0,Qt(S)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,at,G.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(P,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let mt=S.depthTexture,at=mt&&mt.isDepthTexture?mt.type:null,vt=_(S.stencilBuffer,at),bt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(S),vt,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(S),vt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,vt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,P)}else{let mt=S.textures;for(let at=0;at<mt.length;at++){let vt=mt[at],bt=r.convert(vt.format,vt.colorSpace),et=r.convert(vt.type),rt=T(vt.internalFormat,bt,et,vt.normalized,vt.colorSpace);ht(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(S),rt,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(S),rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,rt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(P,S,q){let mt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(S.depthTexture);at.__renderTarget=S;let vt=mt?S.depthTexture.image[0]:S.depthTexture.image;(!at.__webglTexture||vt.width!==S.width||vt.height!==S.height)&&(vt.width=S.width,vt.height=S.height,S.depthTexture.needsUpdate=!0),mt?K(S.depthTexture,0):tt(S.depthTexture,0);let bt=at.__webglTexture,et=Qt(S),rt=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,_t=S.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ri)ht(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,rt,bt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,_t,rt,bt,0);else if(S.depthTexture.format===Pi)ht(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,rt,bt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,_t,rt,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(P){let S=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let mt=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),mt){let at=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,mt.removeEventListener("dispose",at)};mt.addEventListener("dispose",at),S.__depthDisposeCallback=at}S.__boundDepthTexture=mt}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let mt=0;mt<6;mt++)Ct(S.__webglFramebuffer[mt],P,mt);else P.texture.mipmaps.length>0?Ct(S.__webglFramebuffer[0],P,0):Ct(S.__webglFramebuffer,P,0);else if(q){S.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[mt]),S.__webglDepthbuffer[mt]===void 0)S.__webglDepthbuffer[mt]=i.createRenderbuffer(),ce(S.__webglDepthbuffer[mt],P,!1);else{let at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=S.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,vt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ce(S.__webglDepthbuffer,P,!1);else{let at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(P,S,q){let mt=n.get(P);S!==void 0&&$t(mt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&se(P)}function nt(P){let S=P.texture,q=n.get(P),mt=n.get(S);P.addEventListener("dispose",F),A(P);let at=P.textures,vt=P.isWebGLCubeRenderTarget===!0,bt=at.length>1;if(bt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=S.version,o.memory.textures++),vt){q.__webglFramebuffer=[];for(let et=0;et<6;et++)if(S.mipmaps.length>0){q.__webglFramebuffer[et]=[];for(let rt=0;rt<S.mipmaps.length;rt++)q.__webglFramebuffer[et][rt]=i.createFramebuffer()}else q.__webglFramebuffer[et]=i.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let et=0;et<S.mipmaps.length;et++)q.__webglFramebuffer[et]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(bt)for(let et=0,rt=at.length;et<rt;et++){let _t=n.get(at[et]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ht(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let et=0;et<at.length;et++){let rt=at[et];q.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[et]);let _t=r.convert(rt.format,rt.colorSpace),G=r.convert(rt.type),lt=T(rt.internalFormat,_t,G,rt.normalized,rt.colorSpace,P.isXRRenderTarget===!0),Q=Qt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,lt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,q.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),ne(i.TEXTURE_CUBE_MAP,S);for(let et=0;et<6;et++)if(S.mipmaps.length>0)for(let rt=0;rt<S.mipmaps.length;rt++)$t(q.__webglFramebuffer[et][rt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,rt);else $t(q.__webglFramebuffer[et],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);M(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let et=0,rt=at.length;et<rt;et++){let _t=at[et],G=n.get(_t),lt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,G.__webglTexture),ne(lt,_t),$t(q.__webglFramebuffer,P,_t,i.COLOR_ATTACHMENT0+et,lt,0),M(_t)&&v(lt)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(et=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,mt.__webglTexture),ne(et,S),S.mipmaps.length>0)for(let rt=0;rt<S.mipmaps.length;rt++)$t(q.__webglFramebuffer[rt],P,S,i.COLOR_ATTACHMENT0,et,rt);else $t(q.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,et,0);M(S)?v(et):S.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&se(P)}function D(P){let S=P.textures;for(let q=0,mt=S.length;q<mt;q++){let at=S[q];if(M(at)&&at.mipmapsAutoUpdate===!0){let vt=w(P),bt=n.get(at).__webglTexture;e.bindTexture(vt,bt),v(vt),e.unbindTexture()}}}let Ft=[];function kt(P){if(P.samples>0){if(ht(P)===!1){let S=P.textures,q=P.width,mt=P.height,at=i.COLOR_BUFFER_BIT,vt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(P),et=S.length>1;if(et)for(let _t=0;_t<S.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let _t=0;_t<S.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let G=n.get(S[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,q,mt,0,0,q,mt,at,i.NEAREST),c===!0&&(Ft.length=0,Ft.push(i.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ft.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let _t=0;_t<S.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let G=n.get(S[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,G,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Qt(P){return Math.min(s.maxSamples,P.samples)}function ht(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Zt(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function St(P,S){let q=P.colorSpace,mt=P.format,at=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Mr&&q!==jn&&(xe.getTransfer(q)===Ae?(mt!==Kn||at!==Pn)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",q)),S}function Pt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(a.width=P.naturalWidth||P.width,a.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(a.width=P.displayWidth,a.height=P.displayHeight):(a.width=P.width,a.height=P.height),a}this.allocateTextureUnit=st,this.resetTextureUnits=H,this.getTextureUnits=V,this.setTextureUnits=$,this.setTexture2D=tt,this.setTexture2DArray=ft,this.setTexture3D=ut,this.setTextureCube=K,this.rebindTextures=le,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=$t,this.useMultisampledRTT=ht,this.dispose=B}function C1(i,t){function e(n,s=jn){let r,o=xe.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nc)return i.BYTE;if(n===Dc)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===ba)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===Fc)return i.ALPHA;if(n===kc)return i.RGB;if(n===Kn)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===Bc)return i.RED;if(n===Ta)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===Ea)return i.RG_INTEGER;if(n===Aa)return i.RGBA_INTEGER;if(n===zr||n===Hr||n===Gr||n===Vr)if(o===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Ca||n===Ia||n===Pa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===La||n===Na||n===Da||n===Ua||n===Oa||n===Wr||n===Fa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===La||n===Na)return o===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Da)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ua)return r.COMPRESSED_R11_EAC;if(n===Oa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wr)return r.COMPRESSED_RG11_EAC;if(n===Fa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ka||n===Ba||n===za||n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ka)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ba)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ha)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ga)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wa)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xa)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qa)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ya)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ka)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ja||n===Qa||n===tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ja)return o===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===el||n===nl||n===Xr||n===il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===el)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var I1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hi({vertexShader:I1,fragmentShader:P1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pn(new Lr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rh=class extends ci{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",c=1,a=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new sh,p={},y=e.getContextAttributes(),M=null,v=null,w=[],T=[],_=new ye,b=null,A=null,N=new dn;N.viewport=new Fe;let U=new dn;U.viewport=new Fe;let F=[N,U],z=new xa,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let tt=w[W];return tt===void 0&&(tt=new Ws,w[W]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(W){let tt=w[W];return tt===void 0&&(tt=new Ws,w[W]=tt),tt.getGripSpace()},this.getHand=function(W){let tt=w[W];return tt===void 0&&(tt=new Ws,w[W]=tt),tt.getHandSpace()};function C(W){let tt=T.indexOf(W.inputSource);if(tt===-1)return;let ft=w[tt];ft!==void 0&&(ft.update(W.inputSource,W.frame,a||o),ft.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",L);for(let W=0;W<w.length;W++){let tt=T[W];tt!==null&&(T[W]=null,w[W].disconnect(tt))}I=null,B=null,m.reset();for(let W in p)delete p[W];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),A!==null){let W=A.camera;W.fov=A.fov,W.zoom=A.zoom,W.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,n.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||o},this.setReferenceSpace=function(W){a=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",k),s.addEventListener("inputsourceschange",L),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,ut=null,K=null;y.depth&&(K=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=y.stencil?Pi:Ri,ut=y.stencil?xs:Zn);let gt={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Rn(f.textureWidth,f.textureHeight,{format:Kn,type:Pn,depthTexture:new Ci(f.textureWidth,f.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ft={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Rn(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),a=null,o=await s.requestReferenceSpace(l),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function L(W){for(let tt=0;tt<W.removed.length;tt++){let ft=W.removed[tt],ut=T.indexOf(ft);ut>=0&&(T[ut]=null,w[ut].disconnect(ft))}for(let tt=0;tt<W.added.length;tt++){let ft=W.added[tt],ut=T.indexOf(ft);if(ut===-1){for(let gt=0;gt<w.length;gt++)if(gt>=T.length){T.push(ft),ut=gt;break}else if(T[gt]===null){T[gt]=ft,ut=gt;break}if(ut===-1)break}let K=w[ut];K&&K.connect(ft)}}function O(W,tt){tt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(tt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let tt=W.near,ft=W.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),z.near=U.near=N.near=tt,z.far=U.far=N.far=ft,(I!==z.near||B!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),I=z.near,B=z.far),z.layers.mask=W.layers.mask|6,N.layers.mask=z.layers.mask&-5,U.layers.mask=z.layers.mask&-3;let ut=W.parent,K=z.cameras;O(z,ut);for(let gt=0;gt<K.length;gt++)O(K[gt],ut);z.projectionMatrix.copy(N.projectionMatrix),z.projectionMatrixInverse.copy(N.projectionMatrixInverse),A===null&&W.isPerspectiveCamera&&(A={camera:W,fov:W.fov,zoom:W.zoom}),H(W,z,ut)};function H(W,tt,ft){ft===null?W.matrix.copy(tt.matrixWorld):(W.matrix.copy(ft.matrixWorld),W.matrix.invert(),W.matrix.multiply(tt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(tt.projectionMatrix),W.projectionMatrixInverse.copy(tt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=$o*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(W){return p[W]};let V=null;function $(W,tt){if(h=tt.getViewerPose(a||o),g=tt,h!==null){let ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let ut=!1;ft.length!==z.cameras.length&&(z.cameras.length=0,ut=!0);for(let xt=0;xt<ft.length;xt++){let ne=ft[xt],Xt=null;if(d!==null)Xt=d.getViewport(ne);else{let we=u.getViewSubImage(f,ne);Xt=we.viewport,xt===0&&(t.setRenderTargetTextures(v,we.colorTexture,we.depthStencilTexture),t.setRenderTarget(v))}let jt=F[xt];jt===void 0&&(jt=new dn,jt.layers.enable(xt),jt.viewport=new Fe,F[xt]=jt),jt.matrix.fromArray(ne.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(ne.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),xt===0&&(z.matrix.copy(jt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ut===!0&&z.cameras.push(jt)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let xt=u.getDepthInformation(ft[0]);xt&&xt.isValid&&xt.texture&&m.init(xt,s.renderState)}if(K&&K.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let xt=0;xt<ft.length;xt++){let ne=ft[xt].camera;if(ne){let Xt=p[ne];Xt||(Xt=new Pr,p[ne]=Xt);let jt=u.getCameraImage(ne);Xt.sourceTexture=jt}}}}for(let ft=0;ft<w.length;ft++){let ut=T[ft],K=w[ft];ut!==null&&K!==void 0&&K.update(ut,tt,a||o)}V&&V(W,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let st=new Mf;st.setAnimationLoop($),this.setAnimationLoop=function(W){V=W},this.dispose=function(){}}},L1=new te,Pf=new oe;Pf.set(-1,0,0,0,1,0,0,0,1);function N1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,qc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?c(m,p,y,M):p.isSpriteMaterial?a(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(L1.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D1(i,t,e,n){let s={},r={};function o(y,M){let v=M.program;n.uniformBlockBinding(y,v,s[y.id])}function l(y,M){let v=s[y.id];v===void 0&&(g(y),v=c(y),s[y.id]=v,y.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(y,w);let T=t.render.frame;r[y.id]!==T&&(a(y),r[y.id]=T)}function c(y){let M=i.createBuffer(),v=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function a(y){let M=s[y.id],v=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,_=v.length;T<_;T++){let b=v[T];if(Array.isArray(b))for(let A=0,N=b.length;A<N;A++)h(b[A],T,A,w);else h(b,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,v,w){if(f(y,M,v,w)===!0){let T=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let A=0;A<_.length;A++){let N=_[A],U=x(N,!0);u(N,y.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function u(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function f(y,M,v,w){let T=y.value,_=M+"_"+v;if(Array.isArray(T)){w[_]===void 0&&(w[_]=[]);let b=w[_],A=!1;for(let N=0;N<T.length;N++)d(T[N],b,N)===!0&&(A=!0);return A}return d(T,w,_)}function d(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let w=M[v];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function g(y){let M=y.uniforms,v=0,w=16;for(let _=0,b=M.length;_<b;_++){let A=Array.isArray(M[_])?M[_]:[M[_]];for(let N=0,U=A.length;N<U;N++){let F=A[N],z=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(M[_])||Array.isArray(F.value),B=v;for(let k=0,L=z.length;k<L;k++){let O=z[k],H=x(O,I),V=v%w,$=V%H.boundary,st=V+$;v+=$,st!==0&&w-st<H.storage&&(v+=w-st),k===0&&(B=v),v+=H.storage}let C=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new C((v-B)/Float32Array.BYTES_PER_ELEMENT),F.__offset=B}}let T=v%w;return T>0&&(v+=w-T),y.__size=v,y.__cache={},this}function x(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):re("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let M=y.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:p}}var U1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function O1(){return di===null&&(di=new ea(U1,16,16,Qi,$n),di.name="DFG_LUT",di.minFilter=en,di.magFilter=en,di.wrapS=ai,di.wrapT=ai,di.generateMipmaps=!1,di.needsUpdate=!0),di}var ll=class{constructor(t={}){let{canvas:e=Wu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:a=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Pn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=d,m=new Set([Aa,Ea,Ta]),p=new Set([Pn,Zn,js,xs,Sa,wa]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,T=null,_=[],b=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,U=!1,F=null,z=null,I=null,B=null;this._outputColorSpace=ln;let C=0,k=0,L=null,O=-1,H=null,V=new Fe,$=new Fe,st=null,W=new ve(0),tt=0,ft=e.width,ut=e.height,K=1,gt=null,Tt=null,xt=new Fe(0,0,ft,ut),ne=new Fe(0,0,ft,ut),Xt=!1,jt=new ds,we=new na,ot=!1,Yt=!1,$t=new te,ce=new J,Ct=new Fe,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function nt(){return L===null?K:1}let D=n;function Ft(E,X){return e.getContext(E,X)}let kt,Qt,ht,Zt,St,Pt,P,S,q,mt,at,vt,bt,et,rt,_t,G,lt,Q,Et,Mt,wt,ct;try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:a,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",It,!1),D===null){let X="webgl2";if(D=Ft(X,E),D===null)throw Ft(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(E){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),ae("WebGLRenderer: "+E.message),E}function Jt(){kt=new Yg(D),kt.init(),Mt=new C1(D,kt),Qt=new Og(D,kt,t,Mt),ht=new A1(D,kt),Qt.reversedDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),z=D.createFramebuffer(),I=D.createFramebuffer(),B=D.createFramebuffer(),Zt=new $g(D),St=new d1,Pt=new R1(D,kt,ht,St,Qt,Mt,Zt),P=new qg(N),S=new jp(D),wt=new Dg(D,S),q=new Zg(D,S,Zt,wt),mt=new jg(D,q,S,wt,Zt),lt=new Kg(D,Qt,Pt),rt=new Fg(St),at=new f1(N,P,kt,Qt,wt,rt),vt=new N1(N,St),bt=new m1,et=new M1(kt),G=new Ng(N,P,ht,mt,g,c),_t=new E1(N,mt,Qt),ct=new D1(D,Zt,Qt,ht),Q=new Ug(D,kt,Zt),Et=new Jg(D,kt,Zt),Zt.programs=at.programs,N.capabilities=Qt,N.extensions=kt,N.properties=St,N.renderLists=bt,N.shadowMap=_t,N.state=ht,N.info=Zt}x!==Pn&&(A=new tx(x,e.width,e.height,l,s,r));let pt=new rh(N,D);this.xr=pt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=kt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=kt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(E){E!==void 0&&(K=E,this.setSize(ft,ut,!1))},this.getSize=function(E){return E.set(ft,ut)},this.setSize=function(E,X,j=!0){if(pt.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=E,ut=X,e.width=Math.floor(E*K),e.height=Math.floor(X*K),j===!0&&(e.style.width=E+"px",e.style.height=X+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set(ft*K,ut*K).floor()},this.setDrawingBufferSize=function(E,X,j){ft=E,ut=X,K=j,e.width=Math.floor(E*j),e.height=Math.floor(X*j),this.setViewport(0,0,E,X)},this.setEffects=function(E){if(x===Pn){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let X=0;X<E.length;X++)if(E[X].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(V)},this.getViewport=function(E){return E.copy(xt)},this.setViewport=function(E,X,j,Y){E.isVector4?xt.set(E.x,E.y,E.z,E.w):xt.set(E,X,j,Y),ht.viewport(V.copy(xt).multiplyScalar(nt()).round())},this.getScissor=function(E){return E.copy(ne)},this.setScissor=function(E,X,j,Y){E.isVector4?ne.set(E.x,E.y,E.z,E.w):ne.set(E,X,j,Y),ht.scissor($.copy(ne).multiplyScalar(nt()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(E){ht.setScissorTest(Xt=E)},this.setOpaqueSort=function(E){gt=E},this.setTransparentSort=function(E){Tt=E},this.getClearColor=function(E){return E.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(E=!0,X=!0,j=!0){let Y=0;if(E){let Z=!1;if(L!==null){let Rt=L.texture.format;Z=m.has(Rt)}if(Z){let Rt=L.texture.type,Bt=p.has(Rt),At=G.getClearColor(),Nt=G.getClearAlpha(),Gt=At.r,he=At.g,me=At.b;Bt?(y[0]=Gt,y[1]=he,y[2]=me,y[3]=Nt,D.clearBufferuiv(D.COLOR,0,y)):(M[0]=Gt,M[1]=he,M[2]=me,M[3]=Nt,D.clearBufferiv(D.COLOR,0,M))}else Y|=D.COLOR_BUFFER_BIT}X&&(Y|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),G.dispose(),bt.dispose(),et.dispose(),Pt.dispose(),St.dispose(),P.dispose(),mt.dispose(),q.dispose(),wt.dispose(),ct.dispose(),at.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",kh),pt.removeEventListener("sessionend",Bh),ss.stop()};function Dt(E){E.preventDefault(),Wc("WebGLRenderer: Context Lost."),U=!0}function qt(){Wc("WebGLRenderer: Context Restored."),U=!1;let E=Zt.autoReset,X=_t.enabled,j=_t.autoUpdate,Y=_t.needsUpdate,Z=_t.type;Jt(),Zt.autoReset=E,_t.enabled=X,_t.autoUpdate=j,_t.needsUpdate=Y,_t.type=Z}function It(E){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ce(E){let X=E.target;X.removeEventListener("dispose",Ce),Je(X)}function Je(E){Bi(E),St.remove(E)}function Bi(E){let X=St.get(E).programs;X!==void 0&&(X.forEach(function(j){at.releaseProgram(j)}),E.isShaderMaterial&&at.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,j,Y,Z,Rt){X===null&&(X=se);let Bt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,At=up(E,X,j,Y,Z);ht.setMaterial(Y,Bt);let Nt=j.index,Gt=1;if(Y.wireframe===!0){if(Nt=q.getWireframeAttribute(j),Nt===void 0)return;Gt=2}let he=j.drawRange,me=j.attributes.position,zt=he.start*Gt,ge=(he.start+he.count)*Gt;Rt!==null&&(zt=Math.max(zt,Rt.start*Gt),ge=Math.min(ge,(Rt.start+Rt.count)*Gt)),Nt!==null?(zt=Math.max(zt,0),ge=Math.min(ge,Nt.count)):me!=null&&(zt=Math.max(zt,0),ge=Math.min(ge,me.count));let He=ge-zt;if(He<0||He===1/0)return;wt.setup(Z,Y,At,j,Nt);let Ne,Pe=Q;if(Nt!==null&&(Ne=S.get(Nt),Pe=Et,Pe.setIndex(Ne)),Z.isMesh)Y.wireframe===!0?(ht.setLineWidth(Y.wireframeLinewidth*nt()),Pe.setMode(D.LINES)):Pe.setMode(D.TRIANGLES);else if(Z.isLine){let sn=Y.linewidth;sn===void 0&&(sn=1),ht.setLineWidth(sn*nt()),Z.isLineSegments?Pe.setMode(D.LINES):Z.isLineLoop?Pe.setMode(D.LINE_LOOP):Pe.setMode(D.LINE_STRIP)}else Z.isPoints?Pe.setMode(D.POINTS):Z.isSprite&&Pe.setMode(D.TRIANGLES);if(Z.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))Pe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let sn=Z._multiDrawStarts,Ht=Z._multiDrawCounts,fn=Z._multiDrawCount,Te=Nt?S.get(Nt).bytesPerElement:1,rs=St.get(Y).currentProgram.getUniforms();for(let rn=0;rn<fn;rn++)rs.setValue(D,"_gl_DrawID",rn),Pe.render(sn[rn]/Te,Ht[rn])}else if(Z.isInstancedMesh)Pe.renderInstances(zt,He,Z.count);else if(j.isInstancedBufferGeometry){let sn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ht=Math.min(j.instanceCount,sn);Pe.renderInstances(zt,He,Ht)}else Pe.render(zt,He)};function Fh(E,X,j,Y){F!==null&&E.isNodeMaterial&&F.setObject(Y,E),ot===!0&&rt.setState(E,j,!1),E.transparent===!0&&E.side===ui&&E.forceSinglePass===!1?(E.side=mn,E.needsUpdate=!0,pr(E,X,Y),E.side=ji,E.needsUpdate=!0,pr(E,X,Y),E.side=ui):pr(E,X,Y)}this.compile=function(E,X,j=null){j===null&&(j=E),F!==null&&F.renderStart(E,X,j),T=et.get(j),T.init(X),b.push(T),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),E!==j&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Yt=this.localClippingEnabled,ot=rt.init(this.clippingPlanes,Yt),ot===!0&&rt.setGlobalState(this.clippingPlanes,X),F!==null&&_t.render(T.state.shadowsArray,j,X);let Y=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Rt=Z.material;if(Rt)if(Array.isArray(Rt))for(let Bt=0;Bt<Rt.length;Bt++){let At=Rt[Bt];Fh(At,j,X,Z),Y.add(At)}else Fh(Rt,j,X,Z),Y.add(Rt)}),T=b.pop(),F!==null&&F.renderEnd(),Y},this.compileAsync=function(E,X,j=null){let Y=this.compile(E,X,j);return new Promise(Z=>{function Rt(){if(Y.forEach(function(Bt){let Nt=St.get(Bt).currentProgram;(Nt===void 0||Nt.isReady())&&Y.delete(Bt)}),Y.size===0){Z(E);return}setTimeout(Rt,10)}kt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Vl=null;function cp(E){Vl&&Vl(E)}function kh(){ss.stop()}function Bh(){ss.start()}let ss=new Mf;ss.setAnimationLoop(cp),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(E){Vl=E,pt.setAnimationLoop(E),E===null?ss.stop():ss.start()},pt.addEventListener("sessionstart",kh),pt.addEventListener("sessionend",Bh),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(E,X);let j=pt.enabled===!0&&pt.isPresenting===!0,Y=A!==null&&(L===null||j)&&A.begin(N,L);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(X),X=pt.getCamera()),E.isScene===!0&&E.onBeforeRender(N,E,X,L),T=et.get(E,b.length),T.init(X),T.state.textureUnits=Pt.getTextureUnits(),b.push(T),$t.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?we.setFromArrayCamera(X):jt.setFromProjectionMatrix($t,Un,X.reversedDepth),Yt=this.localClippingEnabled,ot=rt.init(this.clippingPlanes,Yt),w=bt.get(E,_.length),w.init(),_.push(w),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Bt=N.xr.getDepthSensingMesh();Bt!==null&&Wl(Bt,X,-1/0,N.sortObjects)}Wl(E,X,0,N.sortObjects),w.finish(),F!==null&&F.updateLights(T.state.lightsArray),N.sortObjects===!0&&w.sort(gt,Tt),le=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,le&&G.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),ot===!0&&rt.beginShadows();let Z=T.state.shadowsArray;if(_t.render(Z,E,X),ot===!0&&rt.endShadows(),(Y&&A.hasRenderPass())===!1){let Bt=w.opaque,At=w.transmissive;if(T.setupLights(),X.isArrayCamera){let Nt=X.cameras;if(At.length>0)for(let Gt=0,he=Nt.length;Gt<he;Gt++){let me=Nt[Gt];Hh(Bt,At,E,me)}le&&G.render(E);for(let Gt=0,he=Nt.length;Gt<he;Gt++){let me=Nt[Gt];zh(w,E,me,me.viewport)}}else At.length>0&&Hh(Bt,At,E,X),le&&G.render(E),zh(w,E,X)}L!==null&&k===0&&(Pt.updateMultisampleRenderTarget(L),Pt.updateRenderTargetMipmap(L)),Y&&A.end(N),E.isScene===!0&&E.onAfterRender(N,E,X),wt.resetDefaultState(),O=-1,H=null,b.pop(),b.length>0?(T=b[b.length-1],Pt.setTextureUnits(T.state.textureUnits),ot===!0&&rt.setGlobalState(N.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,F!==null&&F.renderEnd()};function Wl(E,X,j,Y){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let Bt=X.isArrayCamera?we:jt;if(!E.frustumCulled||E.intersectsFrustum(Bt)){Y&&Ct.setFromMatrixPosition(E.matrixWorld).applyMatrix4($t);let At=mt.update(E),Nt=E.material;Nt.visible&&w.push(E,At,Nt,j,Ct.z,null,X)}}else if(E.isMesh||E.isLine||E.isPoints){let Bt=X.isArrayCamera?we:jt;if(!E.frustumCulled||E.intersectsFrustum(Bt)){let At=mt.update(E),Nt=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ct.copy(E.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Ct.copy(At.boundingSphere.center)),Ct.applyMatrix4(E.matrixWorld).applyMatrix4($t)),Array.isArray(Nt)){let Gt=At.groups;for(let he=0,me=Gt.length;he<me;he++){let zt=Gt[he],ge=Nt[zt.materialIndex];ge&&ge.visible&&w.push(E,At,ge,j,Ct.z,zt,X)}}else Nt.visible&&w.push(E,At,Nt,j,Ct.z,null,X)}}}let Rt=E.children;for(let Bt=0,At=Rt.length;Bt<At;Bt++)Wl(Rt[Bt],X,j,Y)}function zh(E,X,j,Y){let{opaque:Z,transmissive:Rt,transparent:Bt}=E;T.setupLightsView(j),ot===!0&&rt.setGlobalState(N.clippingPlanes,j),Y&&ht.viewport(V.copy(Y)),Z.length>0&&xo(Z,X,j),Rt.length>0&&xo(Rt,X,j),Bt.length>0&&xo(Bt,X,j),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Hh(E,X,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Y.id]===void 0){let zt=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Y.id]=new Rn(1,1,{generateMipmaps:!0,type:zt?$n:Pn,minFilter:Yn,samples:Math.max(4,Qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Rt=T.state.transmissionRenderTarget[Y.id],Bt=Y.viewport||V;Rt.setSize(Bt.z*N.transmissionResolutionScale,Bt.w*N.transmissionResolutionScale);let At=N.getRenderTarget(),Nt=N.getActiveCubeFace(),Gt=N.getActiveMipmapLevel();N.setRenderTarget(Rt),N.getClearColor(W),tt=N.getClearAlpha(),tt<1&&N.setClearColor(16777215,.5),N.clear(),le&&G.render(j);let he=N.toneMapping;N.toneMapping=fi;let me=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),T.setupLightsView(Y),ot===!0&&rt.setGlobalState(N.clippingPlanes,Y),xo(E,j,Y),Pt.updateMultisampleRenderTarget(Rt),Pt.updateRenderTargetMipmap(Rt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ge=0,He=X.length;ge<He;ge++){let Ne=X[ge],{object:Pe,geometry:sn,material:Ht,group:fn}=Ne;if(Ht.side===ui&&Pe.layers.test(Y.layers)){let Te=Ht.side;Ht.side=mn,Ht.needsUpdate=!0,Gh(Pe,j,Y,sn,Ht,fn),Ht.side=Te,Ht.needsUpdate=!0,zt=!0}}zt===!0&&(Pt.updateMultisampleRenderTarget(Rt),Pt.updateRenderTargetMipmap(Rt))}N.setRenderTarget(At,Nt,Gt),N.setClearColor(W,tt),me!==void 0&&(Y.viewport=me),N.toneMapping=he}function xo(E,X,j){let Y=X.isScene===!0?X.overrideMaterial:null;for(let Z=0,Rt=E.length;Z<Rt;Z++){let Bt=E[Z],{object:At,geometry:Nt,group:Gt}=Bt,he=Bt.material;he.allowOverride===!0&&Y!==null&&(he=Y),At.layers.test(j.layers)&&Gh(At,X,j,Nt,he,Gt)}}function Gh(E,X,j,Y,Z,Rt){F!==null&&Z.isNodeMaterial&&F.setObject(E,Z),E.onBeforeRender(N,X,j,Y,Z,Rt),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(N,X,j,Y,E,Rt),Z.transparent===!0&&Z.side===ui&&Z.forceSinglePass===!1?(Z.side=mn,Z.needsUpdate=!0,N.renderBufferDirect(j,X,Y,Z,E,Rt),Z.side=ji,Z.needsUpdate=!0,N.renderBufferDirect(j,X,Y,Z,E,Rt),Z.side=ui):N.renderBufferDirect(j,X,Y,Z,E,Rt),E.onAfterRender(N,X,j,Y,Z,Rt)}function Vh(E){let X=0;for(let j of E)j.texture!==null&&X++;return X}function pr(E,X,j){X.isScene!==!0&&(X=se);let Y=St.get(E),Z=T.state.lights,Rt=T.state.shadowsArray,Bt=Z.state.version,At=at.getParameters(E,Z.state,Rt,X,j,T.state.lightProbeGridArray),Nt=at.getProgramCacheKey(At),Gt=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?X.environment:null,Y.fog=X.fog;let he=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=P.get(E.envMap||Y.environment,he),Y.envMapRotation=Y.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,Gt===void 0&&(E.addEventListener("dispose",Ce),Gt=new Map,Y.programs=Gt,Y.programVariants=new Map);let me=Gt.get(Nt);if(me!==void 0){if(Y.currentProgram===me&&Y.lightsStateVersion===Bt)return Xh(E,At),me}else At.uniforms=at.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,j,At),E.onBeforeCompile(At,N),me=at.acquireProgram(At,Nt),Gt.set(Nt,me),Y.uniforms=At.uniforms;let zt=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(zt.clippingPlanes=rt.uniform),Xh(E,At),Y.needsLights=dp(E),Y.lightsStateVersion=Bt,Y.needsLights&&(zt.ambientLightColor.value=Z.state.ambient,zt.lightProbe.value=Z.state.probe,zt.sunLights.value=Z.state.sun,zt.sunLightShadows.value=Z.state.sunShadow,zt.directionalLights.value=Z.state.directional,zt.directionalLightShadows.value=Z.state.directionalShadow,zt.spotLights.value=Z.state.spot,zt.spotLightShadows.value=Z.state.spotShadow,zt.rectAreaLights.value=Z.state.rectArea,zt.ltc_1.value=Z.state.rectAreaLTC1,zt.ltc_2.value=Z.state.rectAreaLTC2,zt.pointLights.value=Z.state.point,zt.pointLightShadows.value=Z.state.pointShadow,zt.hemisphereLights.value=Z.state.hemi,zt.sunShadowMatrix.value=Z.state.sunShadowMatrix,zt.sunShadowCascade.value=Z.state.sunShadowCascade,zt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,zt.spotLightMatrix.value=Z.state.spotLightMatrix,zt.spotLightMap.value=Z.state.spotLightMap,zt.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=Vh(T.state.lightProbeGridArray),Y.currentProgram=me,Y.uniformsList=null,me}function hp(E,X,j,Y,Z){let Rt=St.get(E),Bt=Rt.currentProgram.id+","+Y+","+Z,At=Rt.programVariants.get(Bt);return At===void 0?(At=pr(E,X,j),Rt.programVariants.set(Bt,At)):(Rt.currentProgram=At,Rt.uniformsList=null,Rt.outputColorSpace=Y,Rt.toneMapping=Z),At}function Wh(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=Qs.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function Xh(E,X){let j=St.get(E);j.outputColorSpace=X.outputColorSpace,j.batching=X.batching,j.batchingColor=X.batchingColor,j.instancing=X.instancing,j.instancingColor=X.instancingColor,j.instancingMorph=X.instancingMorph,j.skinning=X.skinning,j.morphTargets=X.morphTargets,j.morphNormals=X.morphNormals,j.morphColors=X.morphColors,j.morphTargetsCount=X.morphTargetsCount,j.numClippingPlanes=X.numClippingPlanes,j.numIntersection=X.numClipIntersection,j.vertexAlphas=X.vertexAlphas,j.vertexTangents=X.vertexTangents,j.toneMapping=X.toneMapping}function up(E,X,j,Y,Z){X.isScene!==!0&&(X=se),Pt.resetTextureUnits();let Rt=X.fog,Bt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?X.environment:null,At=L===null?N.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:xe.workingColorSpace,Nt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Gt=P.get(Y.envMap||Bt,Nt),he=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,me=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),zt=!!j.morphAttributes.position,ge=!!j.morphAttributes.normal,He=!!j.morphAttributes.color,Ne=fi;Y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ne=N.toneMapping);let Pe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,sn=Pe!==void 0?Pe.length:0,Ht=St.get(Y),fn=T.state.lights;if(ot===!0&&(Yt===!0||E!==H)){let Oe=E===H&&Y.id===O;rt.setState(Y,E,Oe)}let Te=!1,rs=!1;Y.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==fn.state.version||Z.isBatchedMesh&&Ht.batching===!1||!Z.isBatchedMesh&&Ht.batching===!0||Z.isBatchedMesh&&Ht.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ht.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ht.instancing===!1||!Z.isInstancedMesh&&Ht.instancing===!0||Z.isSkinnedMesh&&Ht.skinning===!1||!Z.isSkinnedMesh&&Ht.skinning===!0||Z.isInstancedMesh&&Ht.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ht.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ht.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ht.instancingMorph===!1&&Z.morphTexture!==null||Ht.envMap!==Gt||Y.fog===!0&&Ht.fog!==Rt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==rt.numPlanes||Ht.numIntersection!==rt.numIntersection)||Ht.vertexAlphas!==he||Ht.vertexTangents!==me||Ht.morphTargets!==zt||Ht.morphNormals!==ge||Ht.morphColors!==He||Ht.morphTargetsCount!==sn||Ht.numLightProbeGrids!==Vh(T.state.lightProbeGridArray)?Te=!0:(Ht.outputColorSpace!==At||Ht.toneMapping!==Ne)&&(rs=!0):(Te=!0,Ht.__version=Y.version);let rn=Ht.currentProgram;(Te===!0||rs===!0)&&(rn=rs===!0?hp(Y,X,Z,At,Ne):pr(Y,X,Z),F&&Y.isNodeMaterial&&F.onUpdateProgram(Y,rn,Ht));let yo=!1,zi=!1,os=!1,be=rn.getUniforms(),tn=Ht.uniforms;if(ht.useProgram(rn.program)&&(yo=!0,zi=!0,os=!0),Y.id!==O&&(O=Y.id,zi=!0),yo||H!==E){ht.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),be.setValue(D,"projectionMatrix",E.projectionMatrix),be.setValue(D,"viewMatrix",E.matrixWorldInverse);let $e=be.map.cameraPosition;$e!==void 0&&$e.setValue(D,ce.setFromMatrixPosition(E.matrixWorld)),Qt.logarithmicDepthBuffer&&be.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&be.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),H!==E&&(H=E,zi=!0,os=!0)}if(Ht.needsLights&&(fn.state.sunShadowMap.length>0&&be.setValue(D,"sunShadowMap",fn.state.sunShadowMap,Pt),fn.state.directionalShadowMap.length>0&&be.setValue(D,"directionalShadowMap",fn.state.directionalShadowMap,Pt),fn.state.spotShadowMap.length>0&&be.setValue(D,"spotShadowMap",fn.state.spotShadowMap,Pt),fn.state.pointShadowMap.length>0&&be.setValue(D,"pointShadowMap",fn.state.pointShadowMap,Pt)),Z.isSkinnedMesh){be.setOptional(D,Z,"bindMatrix"),be.setOptional(D,Z,"bindMatrixInverse");let Oe=Z.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),be.setValue(D,"boneTexture",Oe.boneTexture,Pt))}Z.isBatchedMesh&&(be.setOptional(D,Z,"batchingTexture"),be.setValue(D,"batchingTexture",Z._matricesTexture,Pt),be.setOptional(D,Z,"batchingIdTexture"),be.setValue(D,"batchingIdTexture",Z._indirectTexture,Pt),be.setOptional(D,Z,"batchingColorTexture"),Z._colorsTexture!==null&&be.setValue(D,"batchingColorTexture",Z._colorsTexture,Pt));let Gn=j.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&lt.update(Z,j,rn),(zi||Ht.receiveShadow!==Z.receiveShadow)&&(Ht.receiveShadow=Z.receiveShadow,be.setValue(D,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&X.environment!==null&&(tn.envMapIntensity.value=X.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=O1()),zi){if(be.setValue(D,"toneMappingExposure",N.toneMappingExposure),Ht.needsLights&&fp(tn,os),Rt&&Y.fog===!0&&vt.refreshFogUniforms(tn,Rt),vt.refreshMaterialUniforms(tn,Y,K,ut,T.state.transmissionRenderTarget[E.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Oe=v,$e=0;for(let Mi of T.state.lightProbeGridArray)Mi.texture!==null&&(Oe.textures[$e]=Mi.texture,Oe.min[$e]=Mi.boundingBox.min,Oe.max[$e]=Mi.boundingBox.max,Oe.resolution[$e]=Mi.resolution,$e++);for(let Mi in Oe)Oe[Mi].length=$e;tn.probesSH.value=Oe.textures,tn.probesMin.value=Oe.min,tn.probesMax.value=Oe.max,tn.probesResolution.value=Oe.resolution}Qs.upload(D,Wh(Ht),tn,Pt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Qs.upload(D,Wh(Ht),tn,Pt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&be.setValue(D,"center",Z.center),be.setValue(D,"modelViewMatrix",Z.modelViewMatrix),be.setValue(D,"normalMatrix",Z.normalMatrix),be.setValue(D,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Oe=Y.uniformsGroups;for(let $e=0,Mi=Oe.length;$e<Mi;$e++){let Yh=Oe[$e];ct.update(Yh,rn),ct.bind(Yh,rn)}}return rn}function fp(E,X){E.ambientLightColor.needsUpdate=X,E.lightProbe.needsUpdate=X,E.sunLights.needsUpdate=X,E.sunLightShadows.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function dp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,X,j){let Y=St.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),St.get(E.texture).__webglTexture=X,St.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,X){let j=St.get(E);j.__webglFramebuffer=X,j.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(E,X=0,j=0){L=E,C=X,k=j;let Y=null,Z=!1,Rt=!1;if(E){let At=St.get(E);if(At.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(D.FRAMEBUFFER,At.__webglFramebuffer),V.copy(E.viewport),$.copy(E.scissor),st=E.scissorTest,ht.viewport(V),ht.scissor($),ht.setScissorTest(st),O=-1;return}else if(At.__webglFramebuffer===void 0)Pt.setupRenderTarget(E);else if(At.__hasExternalTextures)Pt.rebindTextures(E,St.get(E.texture).__webglTexture,St.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let he=E.depthTexture;if(At.__boundDepthTexture!==he){if(he!==null&&St.has(he)&&(E.width!==he.image.width||E.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(E)}}let Nt=E.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Rt=!0);let Gt=St.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Gt[X])?Y=Gt[X][j]:Y=Gt[X],Z=!0):E.samples>0&&Pt.useMultisampledRTT(E)===!1?Y=St.get(E).__webglMultisampledFramebuffer:Array.isArray(Gt)?Y=Gt[j]:Y=Gt,V.copy(E.viewport),$.copy(E.scissor),st=E.scissorTest}else V.copy(xt).multiplyScalar(K).floor(),$.copy(ne).multiplyScalar(K).floor(),st=Xt;if(j!==0&&(Y=z),ht.bindFramebuffer(D.FRAMEBUFFER,Y)&&ht.drawBuffers(E,Y),ht.viewport(V),ht.scissor($),ht.setScissorTest(st),Z){let At=St.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+X,At.__webglTexture,j)}else if(Rt){let At=X;for(let Nt=0;Nt<E.textures.length;Nt++){let Gt=St.get(E.textures[Nt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Nt,Gt.__webglTexture,j,At)}}else if(E!==null&&j!==0){let At=St.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,At.__webglTexture,j)}O=-1};function qh(E){let X=St.get(E);return(X.__readFormat!==E.format||X.__readType!==E.type)&&(X.__readFormat=E.format,X.__readType=E.type,X.__formatReadable=Qt.textureFormatReadable(E.format),X.__typeReadable=Qt.textureTypeReadable(E.type)),X}this.readRenderTargetPixels=function(E,X,j,Y,Z,Rt,Bt,At=0){if(!(E&&E.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=St.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(Nt=Nt[Bt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt){ht.bindFramebuffer(D.FRAMEBUFFER,Nt);try{let Gt=E.textures[At],he=Gt.format,me=Gt.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+At);let zt=qh(Gt);if(zt.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-Y&&j>=0&&j<=E.height-Z&&D.readPixels(X,j,Y,Z,Mt.convert(he),Mt.convert(me),Rt)}finally{let Gt=L!==null?St.get(L).__webglFramebuffer:null;ht.bindFramebuffer(D.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(E,X,j,Y,Z,Rt,Bt,At=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=St.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(Nt=Nt[Bt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt)if(X>=0&&X<=E.width-Y&&j>=0&&j<=E.height-Z){ht.bindFramebuffer(D.FRAMEBUFFER,Nt);let Gt=E.textures[At],he=Gt.format,me=Gt.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+At);let zt=qh(Gt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ge),D.bufferData(D.PIXEL_PACK_BUFFER,Rt.byteLength,D.STREAM_READ),D.readPixels(X,j,Y,Z,Mt.convert(he),Mt.convert(me),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let He=L!==null?St.get(L).__webglFramebuffer:null;ht.bindFramebuffer(D.FRAMEBUFFER,He);let Ne=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await qu(D,Ne,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ge),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Rt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ge),D.deleteSync(Ne),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,X=null,j=0){let Y=Math.pow(2,-j),Z=Math.floor(E.image.width*Y),Rt=Math.floor(E.image.height*Y),Bt=X!==null?X.x:0,At=X!==null?X.y:0;Pt.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,Bt,At,Z,Rt),ht.unbindTexture()},this.copyTextureToTexture=function(E,X,j=null,Y=null,Z=0,Rt=0){let Bt,At,Nt,Gt,he,me,zt,ge,He,Ne=E.isCompressedTexture?E.mipmaps[Rt]:E.image;if(j!==null)Bt=j.max.x-j.min.x,At=j.max.y-j.min.y,Nt=j.isBox3?j.max.z-j.min.z:1,Gt=j.min.x,he=j.min.y,me=j.isBox3?j.min.z:0;else{let be=Math.pow(2,-Z);Bt=Math.floor(Ne.width*be),At=Math.floor(Ne.height*be),E.isDataArrayTexture?Nt=Ne.depth:E.isData3DTexture?Nt=Math.floor(Ne.depth*be):Nt=1,Gt=0,he=0,me=0}Y!==null?(zt=Y.x,ge=Y.y,He=Y.z):(zt=0,ge=0,He=0);let Pe=Mt.convert(X.format),sn=Mt.convert(X.type),Ht;X.isData3DTexture?(Pt.setTexture3D(X,0),Ht=D.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Pt.setTexture2DArray(X,0),Ht=D.TEXTURE_2D_ARRAY):(Pt.setTexture2D(X,0),Ht=D.TEXTURE_2D),ht.activeTexture(D.TEXTURE0),ht.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,X.flipY),ht.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),ht.pixelStorei(D.UNPACK_ALIGNMENT,X.unpackAlignment);let fn=ht.getParameter(D.UNPACK_ROW_LENGTH),Te=ht.getParameter(D.UNPACK_IMAGE_HEIGHT),rs=ht.getParameter(D.UNPACK_SKIP_PIXELS),rn=ht.getParameter(D.UNPACK_SKIP_ROWS),yo=ht.getParameter(D.UNPACK_SKIP_IMAGES);ht.pixelStorei(D.UNPACK_ROW_LENGTH,Ne.width),ht.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ne.height),ht.pixelStorei(D.UNPACK_SKIP_PIXELS,Gt),ht.pixelStorei(D.UNPACK_SKIP_ROWS,he),ht.pixelStorei(D.UNPACK_SKIP_IMAGES,me);let zi=E.isDataArrayTexture||E.isData3DTexture,os=X.isDataArrayTexture||X.isData3DTexture;if(E.isDepthTexture){let be=St.get(E),tn=St.get(X),Gn=St.get(be.__renderTarget),Oe=St.get(tn.__renderTarget);ht.bindFramebuffer(D.READ_FRAMEBUFFER,Gn.__webglFramebuffer),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let $e=0;$e<Nt;$e++)zi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(E).__webglTexture,Z,me+$e),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(X).__webglTexture,Rt,He+$e)),D.blitFramebuffer(Gt,he,Gt+Bt,he+At,zt,ge,zt+Bt,ge+At,D.DEPTH_BUFFER_BIT,D.NEAREST);ht.bindFramebuffer(D.READ_FRAMEBUFFER,null),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||St.has(E)){let be=St.get(E),tn=St.get(X);ht.bindFramebuffer(D.READ_FRAMEBUFFER,I),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,B);for(let Gn=0;Gn<Nt;Gn++)zi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.__webglTexture,Z,me+Gn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,be.__webglTexture,Z),os?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,Rt,He+Gn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,Rt),Z!==0?D.blitFramebuffer(Gt,he,Gt+Bt,he+At,zt,ge,zt+Bt,ge+At,D.COLOR_BUFFER_BIT,D.NEAREST):os?D.copyTexSubImage3D(Ht,Rt,zt,ge,He+Gn,Gt,he,Bt,At):D.copyTexSubImage2D(Ht,Rt,zt,ge,Gt,he,Bt,At);ht.bindFramebuffer(D.READ_FRAMEBUFFER,null),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else os?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(Ht,Rt,zt,ge,He,Bt,At,Nt,Pe,sn,Ne.data):X.isCompressedArrayTexture?D.compressedTexSubImage3D(Ht,Rt,zt,ge,He,Bt,At,Nt,Pe,Ne.data):D.texSubImage3D(Ht,Rt,zt,ge,He,Bt,At,Nt,Pe,sn,Ne):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Rt,zt,ge,Bt,At,Pe,sn,Ne.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Rt,zt,ge,Ne.width,Ne.height,Pe,Ne.data):D.texSubImage2D(D.TEXTURE_2D,Rt,zt,ge,Bt,At,Pe,sn,Ne);ht.pixelStorei(D.UNPACK_ROW_LENGTH,fn),ht.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Te),ht.pixelStorei(D.UNPACK_SKIP_PIXELS,rs),ht.pixelStorei(D.UNPACK_SKIP_ROWS,rn),ht.pixelStorei(D.UNPACK_SKIP_IMAGES,yo),Rt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&D.generateMipmap(Ht),ht.unbindTexture()},this.initRenderTarget=function(E){St.get(E).__webglFramebuffer===void 0&&Pt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Pt.setTextureCube(E,0):E.isData3DTexture?Pt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Pt.setTexture2DArray(E,0):Pt.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){C=0,k=0,L=null,ht.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Kt=(i,t,e,n,s,r,o={})=>({id:i,kind:t,name:e,cost:n,charm:s,m:r,...o});var F1=[Kt("bench_oak","side","Oak bench",50,1,"bench",{w:1.4}),Kt("bench_leather","side","Leather bench",70,1,"bench",{w:1.4,t:{wood:"#3a2a22",top:"#8a5a34",plain:1}}),Kt("bench_stone","side","Marble bench",120,2,"slab",{w:1.4}),Kt("settee","side","Velvet settee",210,2,"settee",{w:1.5,out:.36}),Kt("console","side","Console and vase",160,2,"console",{w:1.3,out:.25}),Kt("plinths","side","Three plinths",400,3,"plinths",{w:1.3,out:.27}),Kt("plant_bush","corner","Potted bush",30,1,"bush"),Kt("fern","corner","Fern",40,1,"fern"),Kt("palm","corner","Palm",60,1,"palm"),Kt("flowers","corner","Flowers",60,1,"flowers"),Kt("topiary","corner","Topiary",70,1,"topiary"),Kt("orange","corner","Orange tree",80,2,"tree"),Kt("lamp","corner","Floor lamp",70,1,"lamp"),Kt("urn","corner","Stone urn",150,2,"urn"),Kt("amphora","corner","Amphora",110,2,"amphora"),Kt("stones","corner","Balanced stones",120,2,"stones"),Kt("globe","corner","Globe",195,2,"globe"),Kt("bust","corner","Marble bust",320,3,"bust"),Kt("ring","corner","Bronze ring",190,3,"ring"),Kt("rug_red","rug","Vermilion runner",90,1,"runner",{t:{a:"#b23a24",b:"#e6d8b8",c:"#26386a"}}),Kt("rug_navy","rug","Navy runner",90,1,"runner",{t:{a:"#26386a",b:"#e6d8b8",c:"#c9781c"}}),Kt("rug_kilim","rug","Kilim",150,2,"kilim",{t:{a:"#b5532a",b:"#e6d8b8",c:"#26386a",d:"#c9781c",e:"#3f6b5a"}}),Kt("rug_persian","rug","Persian rug",360,3,"persian",{t:{a:"#8a2a19",b:"#e6d8b8",c:"#1c2a4a",d:"#c9781c"}}),Kt("great_palm","centre","Great palm",250,1,"bigpalm",{r:.62}),Kt("armillary","centre","Armillary sphere",350,1,"armillary",{r:.6}),Kt("fountain","centre","Fountain",400,2,"fountain",{r:1.2}),Kt("g_first","corner","Easel",120,2,"easel",{room:"first"}),Kt("g_ukiyoe","corner","Bonsai",120,2,"bonsai",{room:"ukiyoe"}),Kt("g_masters","corner","Broken column",120,2,"column",{room:"masters"}),Kt("g_impress","corner","Lily bowl",120,2,"lilies",{room:"impress"}),Kt("g_posters","corner","Poster column",120,2,"postercol",{room:"posters"}),Kt("g_vangogh","corner","Sunflowers",120,2,"sunflowers",{room:"vangogh"}),Kt("g_klimt","corner","Gold spheres",120,2,"spheres",{room:"klimt"}),Kt("g_storybook","corner","Stack of books",120,2,"books",{room:"storybook"}),Kt("g_space","corner","Ringed planet",120,2,"planet",{room:"space"}),Kt("g_ink","corner","Winter branch",120,2,"branch",{room:"ink"}),Kt("g_nature","corner","Monstera",120,2,"monstera",{room:"nature"}),Kt("g_oldmasters","corner","Candelabrum",120,2,"candles",{room:"oldmasters"}),Kt("g_modern","corner","Color blocks",120,2,"blocks",{room:"modern"}),Kt("g_abstract","corner","Standing mobile",120,2,"mobile",{room:"abstract"}),Kt("g_silver","corner","Film camera",120,2,"camera",{room:"silver"}),Kt("g_egypt","corner","Obelisk",120,2,"obelisk",{room:"egypt"}),Kt("r_settee","side","Emerald settee",220,3,"settee",{w:1.5,out:.36,t:{top:"#1f6b4f",leg:"#c9a24a"}}),Kt("r_urn","corner","Gilded urn",180,3,"urn",{t:{gold:1}}),Kt("r_amphora","corner","Blue and white vase",170,3,"amphora",{t:{body:"#e9ecf2",band:"#2a52b8",gloss:1}}),Kt("r_bust","corner","Black marble bust",240,3,"bust",{t:{stone:"#2b2d33",base:"#d8d2c4"}}),Kt("r_lemon","corner","Lemon tree",130,3,"tree",{t:{fruit:"#e8c832",pot:"#2a52b8"}}),Kt("r_rug","rug","Rose runner",150,2,"runner",{t:{a:"#a8455f",b:"#e6d8b8",c:"#3f6b5a"}}),Kt("r_bench","side","Gilt bench",190,3,"bench",{w:1.4,t:{wood:"#c9a24a",top:"#7a2a2a",gloss:1}}),Kt("gilded_sun","corner","Golden sun",600,4,"goldensun"),Kt("crystal_diamond","corner","Crystal diamond",750,4,"diamond"),Kt("marble_urn","centre","Marble urn",225,1,"marbleurn",{r:.65}),Kt("gilded_orrery","centre","Gilded orrery",475,2,"orrery",{r:.96}),Kt("crystal_obelisk","centre","Crystal obelisk",725,3,"crystalobelisk",{r:.82})],Kr=Object.fromEntries(F1.map((i,t)=>(i.i=t,[i.id,i]))),er=i=>Kr[i]||null,Nf=["c0","c1","c2","c3","wl","wr"],ul=i=>i==="rug"?"rug":i==="centre"?"centre":i[0]==="c"?"corner":"side",oh={c0:"Far left corner",c1:"Far right corner",c2:"Back left corner",c3:"Back right corner",wl:"Left wall",wr:"Right wall",rug:"Floor",centre:"Great hall"},k1=[["","Plain",0],["panel","Panelled",120],["stripe","Striped",140],["limewash","Limewash",160],["tile","Glazed tile",200],["walnut","Walnut boiserie",400],["venetian","Venetian plaster",450],["damask","Silk damask",550],["marble","Marble",700]],nr=[["","As built",0,"#203354","#182740"],["oak","Carved oak",450,"#60402b","#a77440"],["bronze","Bronze doors",950,"#587168","#bb8d54"],["gilded","Gilded doors",1800,"#432a3b","#dbad4f"],["opal","Opal and gold",2600,"#3f6878","#f2d176"],["roman","Roman triumphal arch",3500,"#dfd0b1","#a68b64"],["gothic","Gothic cathedral portal",4500,"#4a4a4e","#99908b"],["imperial","Imperial gates",6e3,"#282e38","#c7a450"]],B1=[["","As built",0,"#e6d4ae"],["plaster","Warm plaster",90,"#e8d8b8"],["night","Midnight blue",150,"#273653"],["gilt","Gilt coffers",300,"#b8872a"]],z1=[["","Daylight",0],["warm","Warm",100],["dramatic","Dramatic",200],["evening","Evening",300]],H1=[["","As built",0],["sconces","Brass sconces",150],["spots","Picture spotlights",250],["chandelier","Crystal chandelier",600]],G1=[["","Level",0],["raised","Raised",300],["lowered","Lowered",300]],V1=[["","Oak",0,"#a5763f"],["bleach","Pale oak",50,"#d9c39a"],["walnut","Walnut",50,"#5a3a22"],["parquet","Parquet",150,"#8d5e3c"],["stone","Stone",350,"#b9b2a4"],["terrazzo","Terrazzo",450,"#d7c9b4"],["check","Checkered tile",500,"#b9b2a4"]];var Df=[["","Poster",0,""],["abril","Gallery",40,"Abril Fatface"],["marker","Marker",40,"Permanent Marker"],["bungee","Marquee",40,"Bungee"],["lobster","Script",40,"Lobster"],["elite","Typewriter",40,"Special Elite"],["cormorant","Cormorant",60,"Cormorant Garamond"],["bodoni","Bodoni",80,"Bodoni Moda"],["cinzel","Cinzel",80,"Cinzel"]],Uf=i=>(Df.find(t=>t[0]===i)||[])[3]||"";function jr(i){let t={wall:"",fin:"",floor:"",ceiling:"",height:"",mood:"",fixture:"",font:"",rug:"",at:{}};if(!i||typeof i!="object")return t;if(typeof i.wall=="string"&&(t.wall=i.wall),k1.some(s=>s[0]===i.fin)&&(t.fin=i.fin),V1.some(s=>s[0]===i.floor)&&(t.floor=i.floor),B1.some(s=>s[0]===i.ceiling)&&(t.ceiling=i.ceiling),G1.some(s=>s[0]===i.height)&&(t.height=i.height),z1.some(s=>s[0]===i.mood)&&(t.mood=i.mood),H1.some(s=>s[0]===i.fixture)&&(t.fixture=i.fixture),Df.some(s=>s[0]===i.font)&&(t.font=i.font),Kr[i.rug]&&Kr[i.rug].kind==="rug"&&(t.rug=i.rug),i.at&&typeof i.at=="object")for(let s of Nf){let r=Kr[i.at[s]];r&&r.kind===ul(s)&&(t.at[s]=r.id)}let e=Math.min(2,i.bench|0),n=Math.min(4,i.plant|0);e>=1&&!t.at.wl&&(t.at.wl="bench_oak"),e>=2&&!t.at.wr&&(t.at.wr="bench_oak");for(let s=0;s<n;s++)t.at["c"+s]||(t.at["c"+s]="plant_bush");return t}var fl=[["north","North wing"],["east","East wing"],["south","South wing"],["west","West wing"]],Of=i=>i===0?0:(i%2?-1:1)*Math.ceil(i/2);function Ff(i,t,e=!1,n={}){if(t){let d=Math.max(6,i+3);return d%2&&d++,{N:d,rooms:Array.from({length:i},(g,x)=>x),rope:-1,wings:{}}}let s=new Map(Object.entries(n).map(([d,g])=>[g,d])),r=i-s.size,o=Math.max(8,4*Math.ceil((r+5+(e?1:0))/4)),l=o/4,c={north:0,east:2*l-1,west:2*l,south:o-2},a=new Set(Object.values(c)),h=[];for(let d=0;d<o-1;d++)a.has(d)||h.push(d);let u=0,f=Array.from({length:i},(d,g)=>s.has(g)?c[s.get(g)]:h[u++]);return{N:o,rooms:f,rope:e?h[r]:-1,wings:c}}function kf(i,t){let e={},n=i&&i.spots||{},s=i&&i.areas||{};for(let[r]of fl){let o=Array.isArray(s[r])?-1:t.indexOf(n[r]);o>=0&&!Object.values(e).includes(o)&&(e[r]=o)}return e}var W1=12;function Bf(i,t){i=jr(i);let e=(i.wall?1:0)+(i.fin?1:0)+(i.floor?1:0)+(i.ceiling?1:0)+(i.mood?1:0)+(i.fixture?1:0);for(let n of[...Nf.map(s=>i.at[s]),i.rug]){let s=Kr[n];s&&(e+=s.charm+(s.room&&s.room===t?1:0))}return Math.min(W1,e)}var zf={first:"#2a52b8",ukiyoe:"#b23a24",masters:"#26386a",impress:"#3f8f5a",posters:"#b03a5b",vangogh:"#c9781c",klimt:"#7a3f8c",storybook:"#5f8a2f",space:"#1a1f4d",ink:"#33363f",nature:"#2f6b3a",oldmasters:"#7a2233",modern:"#d99a12"},Lf=["#2f7a86","#b5532a","#4a4f9c","#8a6a1f","#9c3a6a","#3d6b4f"],Hf=(i,t=0)=>i.wall||zf[i.id]||Lf[t%Lf.length];var it={eye:1.56,S:.0066,hero:1.45,archW:2.8,spring:2.9,pier:.95,hallMin:6.2,wallTop:5.5,corniceH:.8,galW:5,galH:5.4,rail:4.55,wallT:.35,neckMin:1.6,neckMax:3.2,gap:1.15,m0:.7,m1:.8,minL:6.5,hang:1.55,low:.6,dado:.86,overDado:1,FA:.13,titleW:1.9,benchL:1.4,benchD:.46,benchOut:.42,plantOut:.42,vest:5.2,back:3.1,heroBack:5,domeK:.42,oculusK:.2,rise:.9,stairLand:1,stairRun:1.95},Gf={wing:{a:5,b:5},stairs:{a:5,b:5}},X1=fl.map(([i,t])=>[i,"wing",t]),Vf="Great hall";var ah=[["wood",70,"Wood"],["silver",80,"Silver"],["gold",90,"Gold"]],q1=i=>ah.filter(([,t])=>i>=t).length,Wf=[.06,.092,.105,.128];var Y1=Hf;var lh=i=>[Math.cos(i),0,-Math.sin(i)],Ut=(i,t,e,n)=>{let s=Math.sin(i),r=Math.cos(i);return[r*t-s*n,e,-s*t-r*n]},Be=(i,t,e)=>{let n=Math.sin(i),s=Math.cos(i);return[s*t-n*e,-n*t-s*e]},de=i=>(i=(i+Math.PI)%(Math.PI*2),i<0&&(i+=Math.PI*2),i-Math.PI),Ve=(i,t,e,n)=>Math.atan2(-(e-i),-(n-t)),Z1=(i,t)=>Of(i)*t,J1=(i,t,e)=>Math.max(t,Math.min(e,i)),Qr=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0},Xf=i=>{let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};function $1(i,t){let e=i.paintings.find(c=>c.id===i.cover)||i.paintings[0],n=i.paintings.filter(c=>c!==e),s=Math.ceil(n.length/2),r=[...n.slice(0,s),e,...n.slice(s)];if(!Array.isArray(t)||!t.length)return r;let o=[],l=new Set;for(let c of t){let a=r.find(h=>h.id===c);a&&!l.has(c)&&(l.add(c),o.push(a))}return r.forEach((c,a)=>{l.has(c.id)||o.splice(Math.min(a,o.length),0,c)}),o}function qf(i,t,e){let n=e.rooms.map(ot=>i.find(Yt=>Yt.id===ot)).filter(Boolean),s=n.length,r=!!e.back,o=e.links||[],l=r?{}:kf(t,n.map(ot=>ot.id)),c=Ff(s,r,t.firstPick,l),a=c.N,h=Math.PI*2/a,u=Math.tan(Math.PI/a),f=it.galW/2,d=f+it.wallT,g=it.archW/2,x=Math.max(it.hallMin,(it.archW+it.pier)/(2*u)),m=Math.max(x+it.neckMin,d/u);x=Math.max(x,m-it.neckMax);let p=x*u,y=x/Math.cos(Math.PI/a),M=[];for(let ot=0;ot<a;ot++)M.push({i:ot,psi:de(Z1(ot,h)),kind:"wall",wing:null});M[a-1].psi=Math.PI;let v=M[c.rope]||null;if(r)M[a-1].kind="link",M[a-1].link=e.back;else{M[a-1].kind="entry",v&&(v.kind="rope");for(let[ot,Yt]of fl){let $t=M[c.wings[ot]],ce=o.find(Ct=>Ct.to===ot);ce?($t.kind="link",$t.link=ce):ot in l||($t.kind="niche",$t.reserved={to:ot,name:Yt})}}let w=M.filter(ot=>ot.kind==="link"),T=[],_=[],b=[];n.forEach((ot,Yt)=>{let $t=M[c.rooms[Yt]],ce=$t.psi,Ct=$1(ot,t.order&&t.order[ot.id]),se=Math.ceil((Ct.length-1)/2),le=Ct[se],nt=Ct.filter(ct=>ct!==le),D=jr(t.deco&&t.deco[ot.id]),Ft=er(D.at.wl),kt=er(D.at.wr),Qt=(ct,Jt,pt)=>{let Dt=t.done[ct.id]||null,qt=it.S*(ct.scale||1)*(pt?it.hero:1);return{id:ct.id,src:ct.src||ct.id,p:ct,x:ot,wing:null,wall:Jt,hero:!!pt,w:(ct.w||200)*qt,h:(ct.h||150)*qt,d:Dt,stars:Dt?q1(Dt.avg):-1}},ht=nt.slice(0,se).map(ct=>Qt(ct,"L")),Zt=nt.slice(se).map(ct=>Qt(ct,"R")),St=Qt(le,"E",!0),Pt={title:!0,w:it.titleW},P=ct=>ct.title||ct.side?ct.w:ct.w+2*it.FA,S=ht.slice(),q={side:!0,w:Ft?Ft.w||it.benchL:0},mt={side:!0,w:kt?kt.w||it.benchL:0};Ft&&S.splice(Math.ceil(ht.length/2),0,q);let at=ct=>it.m0+it.m1+ct.reduce((Jt,pt)=>Jt+P(pt),0)+it.gap*(ct.length+1),vt=[Pt,...Zt.slice().reverse()];kt&&vt.splice(1+Math.floor(Zt.length/2),0,mt);let bt=Math.max(it.minL,at(S),at(vt)),et=m+bt,rt=ct=>{let Jt=bt-it.m0-it.m1-ct.reduce((qt,It)=>qt+P(It),0),pt=Jt/(ct.length+1),Dt=it.m0+pt;for(let qt of ct)qt.along=Dt+P(qt)/2,Dt+=P(qt)+pt};rt(S),rt(vt);let _t={id:ot.id,x:ot,k:Yt,bay:$t,psi:ce,r0:m,r1:et,L:bt,hw:f,color:D.wall||Y1(ot,Math.max(0,t.open.indexOf(ot.id))),area:e.id,fin:D.fin,floor:D.floor,ceiling:D.ceiling,mood:D.mood,fixture:D.fixture,font:Uf(D.font),rug:er(D.rug),beauty:Bf(D,ot.id),items:[],title:null,people:[],pieces:[]},G=(ct,Jt,pt,Dt,qt,It)=>_t.pieces.push({id:ct.id,p:ct,kind:ct.kind,slot:Jt,lx:pt,d:Dt,side:qt,ry:It,pos:Ut(ce,pt,0,Dt),seed:Qr("pc:"+ot.id+Jt+ct.id)});Ft&&G(Ft,"wl",-(f-(Ft.out||it.benchOut)),m+q.along,-1,Math.PI/2),kt&&G(kt,"wr",f-(kt.out||it.benchOut),m+mt.along,1,-Math.PI/2);let lt=[[-1,et-it.plantOut],[1,et-it.plantOut],[-1,m+it.plantOut],[1,m+it.plantOut]];for(let ct=0;ct<4;ct++){let Jt=er(D.at["c"+ct]);if(!Jt)continue;let[pt,Dt]=lt[ct],qt=pt*(f-it.plantOut);G(Jt,"c"+ct,qt,Dt,pt,Math.atan2(-qt,Dt-(m+bt/2)))}_t.spots={rug:[0,m+bt/2],wl:[-(f-it.benchOut),m+(Ft?q.along:bt/2)],wr:[f-it.benchOut,m+(kt?mt.along:bt/2)]},lt.forEach(([ct,Jt],pt)=>{_t.spots["c"+pt]=[ct*(f-it.plantOut),Jt]}),$t.kind="wing",$t.wing=_t;let Q=D.fin==="panel"||D.fin==="tile"?it.overDado:it.low,Et=ct=>Math.max(it.hang,Q+it.FA+ct.h/2),Mt=(ct,Jt,pt,Dt,qt)=>{ct.wing=_t,ct.yaw=de(Dt),ct.cy=Et(ct),ct.pos=Ut(ce,Jt,ct.cy,pt),ct.nrm=[Math.sin(Dt),0,Math.cos(Dt)],ct.right=lh(Dt),ct.maxBack=qt,ct.ow=ct.w+2*Wf[Math.max(0,ct.stars)],ct.oh=ct.h+2*Wf[Math.max(0,ct.stars)],ct.index=T.length,T.push(ct),_t.items.push(ct)};for(let ct of ht)Mt(ct,-f,m+ct.along,ce+Math.PI/2,it.back);Mt(St,0,et,ce,Math.min(it.heroBack,bt-1.4));for(let ct of Zt)Mt(ct,f,m+ct.along,ce-Math.PI/2,it.back);_t.title={along:Pt.along,pos:Ut(ce,f,1.86,m+Pt.along),yaw:de(ce-Math.PI/2),w:it.titleW},_t.hero=St;let wt=Ut(ce,0,0,m+Math.min(1.7,bt*.22));_t.enter={x:wt[0],z:wt[2],yaw:ce},_.push(_t)});let A=[[-1,.36,1.05],[1,.4,1.45],[-1,.5,1.85]],N=[],U=(ot,Yt,$t)=>{let ce=Yt-ot.pos[0],Ct=$t-ot.pos[2],se=ce*ot.nrm[0]+Ct*ot.nrm[2],le=ce*ot.right[0]+Ct*ot.right[2],nt=ot.maxBack+.3;return se<0||se>nt?!1:Math.abs(le)<(ot.ow/2+.1)*(1-se/nt)+.3},F=(ot,Yt,$t,ce)=>{let[Ct,se]=Be(ot.psi,Yt,$t);if(Math.abs(Ct)>f-.4||Math.abs(Ct)<.62||se<m+.55||se>ot.r1-.4)return!1;for(let le of N)if(le!==ce&&(le.x-Yt)*(le.x-Yt)+(le.z-$t)*(le.z-$t)<.68*.68)return!1;for(let le of ot.items)if(U(le,Yt,$t))return!1;return!0};for(let ot of T)ot.people=[],ot.rnd=Xf(Qr("v:"+ot.id)),ot.flip=ot.rnd()<.5?-1:1;for(let ot of _)for(let Yt of ot.pieces)if(Yt.kind==="side")for(let $t of[-.5,0,.5]){let ce=Ut(ot.psi,Yt.lx-Yt.side*.2,0,Yt.d+$t*(Yt.p.w||it.benchL));N.push({x:ce[0],z:ce[2]})}else N.push({x:Yt.pos[0],z:Yt.pos[2]});for(let ot of _){ot.visitorSpace=(Ct,se,le)=>F(ot,Ct,se,le);let Yt=ot.beauty>=6?2:ot.beauty>=2?1:0,$t=J1(Math.round(ot.L*.6),3,9)+Yt*2,ce=[];for(let Ct of ot.items)for(let se=0;se<(Ct.d?Math.min(3,Ct.stars+Yt):0);se++)ce.push([se*10-Ct.stars,Ct,se]);ce.sort((Ct,se)=>Ct[0]-se[0]||Ct[1].index-se[1].index);for(let[,Ct,se]of ce){if(ot.people.length>=$t)break;let[le,nt,D]=A[se],Ft=le*Ct.flip,kt=Ct.rnd,Qt=[[Ft,nt,D],[-Ft,nt,D],[Ft,nt+.2,D+.32],[-Ft,nt+.2,D+.32],[Ft,nt+.05,D-.3],[-Ft,nt+.05,D-.3]];for(let[ht,Zt,St]of Qt){let Pt=ht*(Ct.ow/2+Zt+(kt()-.5)*.1),P=Math.max(.8,St+(kt()-.5)*.12),S=Ct.pos[0]+Ct.right[0]*Pt+Ct.nrm[0]*P,q=Ct.pos[2]+Ct.right[2]*Pt+Ct.nrm[2]*P;if(!F(Ct.wing,S,q))continue;let mt=Ct.pos[0]+Ct.right[0]*ht*Ct.w*.12,at=Ct.pos[2]+Ct.right[2]*ht*Ct.w*.12,vt={x:S,z:q,yaw:Ve(S,q,mt,at),seed:Qr("p:"+Ct.id+":"+se),item:Ct,wing:Ct.wing,r:.3};Ct.people.push(vt),Ct.wing.people.push(vt),b.push(vt),N.push(vt);break}}}for(let ot of T)delete ot.rnd,delete ot.flip;let z=T.filter(ot=>ot.stars===3).length,I=T.filter(ot=>ot.d).length,B=I?Math.min(2+Math.floor(z/4),Math.max(2,Math.floor(a/2))):0,C=[],k=Xf(Qr("hall:"+s+":"+I)),L=_.filter(ot=>ot.items.some(Yt=>Yt.d));for(let ot=0;ot<B&&L.length;ot++){let Yt=L[(ot*3+1)%L.length],$t=ot%2?1:-1,ce=$t*(it.archW/2+.55+k()*.5),Ct=x-1.5-k()*1.3,se=Ut(Yt.psi,ce,0,Ct),le=Ut(Yt.psi,0,0,m+3),nt={x:se[0],z:se[2],yaw:Ve(se[0],se[2],le[0],le[2])+(k()-.5)*.3,seed:Qr("h:"+ot+":"+Yt.id),item:null,wing:null,r:.3};C.some(D=>Math.hypot(D.x-nt.x,D.z-nt.z)<.9)||(C.push(nt),b.push(nt))}let O=[{kind:"disc",r:x-.8,where:"hall"}],H=er(e.centre),V=H&&H.kind==="centre"?{id:H.id,p:H,r:H.r||.6}:null,$=V?Math.min(V.r+.4,x-2.2):0;for(let ot of _)O.push({kind:"rect",psi:ot.psi,x0:-.78,x1:.78,d0:x-1.3,d1:m+.95,where:ot.id,wing:ot}),O.push({kind:"rect",psi:ot.psi,x0:-(f-.72),x1:f-.72,d0:m+.72,d1:ot.r1-.8,where:ot.id,wing:ot});let st=M[a-1];r||O.push({kind:"rect",psi:st.psi,x0:-.7,x1:.7,d0:x-1.3,d1:x+it.vest-1.1,where:"entry"});for(let ot of w)O.push({kind:"rect",psi:ot.psi,x0:-.78,x1:.78,d0:x-1.3,d1:x+ot.link.own+.6,where:"link:"+ot.link.to,link:ot});let W=[{kind:"ngon",R:x}];for(let ot of _)W.push({kind:"rect",psi:ot.psi,x0:-g,x1:g,d0:x-.05,d1:m+.05}),W.push({kind:"rect",psi:ot.psi,x0:-f,x1:f,d0:m,d1:ot.r1});r||(W.push({kind:"rect",psi:st.psi,x0:-g,x1:g,d0:x-.05,d1:x+it.vest}),v&&W.push({kind:"rect",psi:v.psi,x0:-g,x1:g,d0:x-.05,d1:x+.5}));for(let ot of w)W.push({kind:"rect",psi:ot.psi,x0:-g,x1:g,d0:x-.05,d1:x+ot.link.own+.7});let tt=it.wallTop+Math.max(0,Math.min(1.6,(x-it.hallMin)*.25)),ft=Ut(st.psi,0,0,r?x-1.5:x+it.vest-1.5),ut={x:ft[0],z:ft[2],yaw:de(st.psi+Math.PI)},K=T.slice(),gt=w.filter(ot=>ot.link.kind==="stairs"&&!r),Tt=(ot,Yt)=>{for(let $t of gt){let[ce,Ct]=Be($t.psi,ot,Yt);if(Math.abs(ce)<g+.3&&Ct>x+it.stairLand&&Ct<=x+$t.link.own+.7)return $t.link.rise*Math.min(1,(Ct-x-it.stairLand)/it.stairRun)}return 0},{ceiling:xt,floor:ne,wall:Xt,fin:jt,height:we}=jr(t.deco?.[r?"hall:"+e.id:"hall"]);return{id:e.id,name:e.name,sub:r,low:!!e.low,ceiling:xt,N:a,n:s,step:h,R:x,r0:m,fw:p,Rc:y,H:tt,bays:M,wings:_,items:T,tour:K,people:b,hallPeople:C,regions:O,air:W,entry:st,start:ut,floor:r?ne:"",wall:Xt,fin:jt,height:r?we:"",rope:v,links:w,floorY:Tt,exhibits:i,save:t,centre:V,block:$,frame:{x:0,y:0,z:0,rot:0}}}function Li(i,t,e,n){if(i===t)return[e,n];let s=i.frame,r=Math.sin(s.rot),o=Math.cos(s.rot),l=o*e+r*n+s.x,c=-r*e+o*n+s.z;s=t.frame,r=Math.sin(s.rot),o=Math.cos(s.rot);let a=l-s.x,h=c-s.z;return[o*a-r*h,r*a+o*h]}var Zf=(i,t,e)=>de(e+i.frame.rot-t.frame.rot);function Yf(i,t=null,e=0){let n=[],s=(o,l,c,a,h)=>{let u=[[-l,c],[l,c],[l,a],[-l,a]].map(([f,d])=>{let g=Ut(o,f,0,d);return Li(i,i.root,g[0],g[2])});u.tag=h,n.push(u)},r=[];for(let o=0;o<16;o++){let l=o/16*Math.PI*2;r.push(Li(i,i.root,Math.sin(l)*(i.Rc+.6),Math.cos(l)*(i.Rc+.6)))}r.tag="hub",n.push(r);for(let o of i.wings)s(o.psi,o.hw+it.wallT+.5,i.R,o.r1+.9,"room");i.sub||s(i.entry.psi,3.2,i.R,i.R+it.vest+7,"room");for(let o of i.links){let l=i.R+o.link.own-.05;s(o.psi,it.archW/2+.7,i.R,o===t||o.link.area?l:Math.max(l,e),"link:"+o.link.to+":"+i.id)}return n}function K1(i,t){for(let e of[i,t])for(let n=0;n<e.length;n++){let s=e[n],r=e[(n+1)%e.length],o=r[1]-s[1],l=s[0]-r[0],c=1/0,a=-1/0,h=1/0,u=-1/0;for(let f of i){let d=f[0]*o+f[1]*l;c=Math.min(c,d),a=Math.max(a,d)}for(let f of t){let d=f[0]*o+f[1]*l;h=Math.min(h,d),u=Math.max(u,d)}if(a<=h||u<=c)return!1}return!0}function Jf(i,t){let e=Object.assign({},t.areas),n=t.centres||{};Array.isArray(e.down)&&!Array.isArray(e.north)&&(e.north=e.down);let s=X1.filter(([c])=>Array.isArray(e[c])),r=new Set,o={};for(let[c]of s)o[c]=e[c].filter(a=>t.open.includes(a)&&!r.has(a)),o[c].forEach(a=>r.add(a));let l=qf(i,t,{id:"main",name:Vf,rooms:t.open.filter(c=>!r.has(c)),centre:t.centre,links:s.map(([c,a,h])=>{let u=jr(t.deco?.["hall:"+c]).height,f=u==="raised"?it.rise:u==="lowered"?-it.rise:0,d=f?"stairs":"wing";return{to:c,kind:d,name:h,rise:f,own:Gf[d].a}})});l.door=nr.some(([c])=>c===t.door)?t.door:"",l.root=l,l.areas=[l];for(let c of l.links){let{to:a,kind:h,name:u,rise:f}=c.link,d=null;for(let g=Gf[h].b,x=0;x<40;g+=2,x++){d=qf(i,t,{id:a,name:u,rooms:o[a],back:{to:"main",kind:h,name:Vf,own:g,rise:f?-f:0},centre:n[a]}),d.clash=!1,d.root=l;let m=l.R+c.link.own+g+d.R,p=Ut(c.psi,0,0,m);d.frame={x:p[0],y:f,z:p[2],rot:c.psi};let y=Yf(d),M="link:"+a+":main",v="link:main:"+a,w=m+d.wings.reduce((_,b)=>Math.max(_,b.r1),d.Rc)+it.galW;if(!l.areas.some(_=>Yf(_,c,w).some(b=>y.some(A=>!(b.tag===M&&(A.tag===v||A.tag==="hub"))&&!(A.tag===v&&b.tag==="hub"&&_===l)&&K1(b,A)))))break;d.clash=!0}c.link.area=d,d.entry.link.area=l,d.via=c,l.areas.push(d)}l.all={wings:[],items:[],people:[]};for(let c of l.areas)c.areas=l.areas,c.all=l.all,l.all.wings.push(...c.wings),l.all.items.push(...c.items),l.all.people.push(...c.people);return l}var ts=(i,t)=>i.areas.find(e=>e.id===t)||null,ch=(i,t)=>i.areas.find(e=>e.wings.some(n=>n.id===t))||null,$f=(i,t,e,n=0)=>{if(i.kind==="disc")return t*t+e*e<=(i.r+n)*(i.r+n);let[s,r]=Be(i.psi,t,e);return s>=i.x0-n&&s<=i.x1+n&&r>=i.d0-n&&r<=i.d1+n},j1=(i,t,e)=>i.regions.find(n=>$f(n,t,e,.02))||null,Ni=(i,t,e,n=0)=>!(i.block&&t*t+e*e<(i.block-n)*(i.block-n))&&i.regions.some(s=>$f(s,t,e,.02+n));function es(i,t,e){let n=null,s=1/0;for(let r of i.regions){let o,l;if(r.kind==="disc"){let a=Math.hypot(t,e)||1,h=Math.min(1,r.r/a);o=t*h,l=e*h}else{let[a,h]=Be(r.psi,t,e),u=Ut(r.psi,Math.max(r.x0,Math.min(r.x1,a)),0,Math.max(r.d0,Math.min(r.d1,h)));o=u[0],l=u[2]}let c=(o-t)*(o-t)+(l-e)*(l-e);c<s&&(s=c,n=[o,l,r])}if(i.block&&n[0]*n[0]+n[1]*n[1]<i.block*i.block){let r=Math.hypot(n[0],n[1]),o=(i.block+.03)/(r||1);r<1e-4?(n[0]=0,n[1]=i.block+.03):(n[0]*=o,n[1]*=o)}return n}var Q1=(i,t,e)=>{for(let n of i.air)if(n.kind==="ngon"){let s=!0;for(let r of i.bays)if(Be(r.psi,t,e)[1]>n.R){s=!1;break}if(s)return!0}else{let[s,r]=Be(n.psi,t,e);if(s>=n.x0&&s<=n.x1&&r>=n.d0&&r<=n.d1)return!0}return!1};function sr(i,t,e){let n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.max(1,Math.ceil(n/.12));for(let r=1;r<=s;r++){let o=r/s;if(!Q1(i,t[0]+(e[0]-t[0])*o,t[1]+(e[1]-t[1])*o))return(r-1)/s}return 1}var ir=(i,t,e)=>(j1(i,t,e)||es(i,t,e)[2]).where,ty=(i,t,e)=>{let n=[],s=Math.min(t[0],e[0])-1,r=Math.max(t[0],e[0])+1,o=Math.min(t[1],e[1])-1,l=Math.max(t[1],e[1])+1;for(let c of i.people)c.x>s&&c.x<r&&c.z>o&&c.z<l&&n.push(c);return n};function to(i,t,e,n=0){let s=Math.hypot(e[0]-t[0],e[1]-t[1]),r=Math.max(2,Math.ceil(s/.22)),o=ty(i,t,e);for(let l=0;l<=r;l++){let c=l/r,a=t[0]+(e[0]-t[0])*c,h=t[1]+(e[1]-t[1])*c;if(!Ni(i,a,h))return!1;let u=c*s;if(!(u<n||s-u<n)){for(let f of o)if((f.x-a)*(f.x-a)+(f.z-h)*(f.z-h)<.5*.5)return!1}}return!0}function ey(i,t,e){let n=i.block?[]:[[0,0]],s=Math.max(i.R*.5,(i.block||0)+.7);for(let o of i.bays){let l=Ut(o.psi,0,0,s);n.push([l[0],l[2]]);let c=Ut(o.psi+i.step/2,0,0,s);n.push([c[0],c[2]])}let r=(o,l)=>{let c=Ut(o,0,0,l);n.push([c[0],c[2]])};for(let o of i.wings)if(r(o.psi,i.R-1.25),!(o.id!==t&&o.id!==e)){r(o.psi,i.r0+.9);for(let l=i.r0+2.4;l<o.r1-1.2;l+=2.2)r(o.psi,l);r(o.psi,o.r1-1.6)}r(i.entry.psi,i.R-1.25),!i.sub&&(t==="entry"||e==="entry")&&(r(i.entry.psi,i.R+1.2),r(i.entry.psi,i.R+it.vest-1.4));for(let o of i.links)r(o.psi,i.R-1.25),r(o.psi,i.R+1.2),r(o.psi,i.R+o.link.own+.5);return n}function Kf(i,t,e){if(to(i,t,e,.55))return[t,e];let n=[t,e,...ey(i,ir(i,t[0],t[1]),ir(i,e[0],e[1]))],s=n.length,r=new Array(s).fill(1/0),o=new Array(s).fill(-1),l=new Array(s).fill(!1),c=new Map,a=(u,f)=>{let d=u<f?u*s+f:f*s+u;return c.has(d)||c.set(d,to(i,n[u],n[f],u<2||f<2?.55:0)),c.get(d)};for(r[0]=0;;){let u=-1,f=1/0;for(let d=0;d<s;d++)!l[d]&&r[d]<f&&(f=r[d],u=d);if(u<0)return null;if(u===1)break;l[u]=!0;for(let d=0;d<s;d++){if(l[d]||d===u)continue;let g=Math.hypot(n[d][0]-n[u][0],n[d][1]-n[u][1]);r[u]+g>=r[d]||a(u,d)&&(r[d]=r[u]+g,o[d]=u)}}let h=[];for(let u=1;u>=0;u=o[u])h.unshift(n[u]);return h}function hh(i,t=null){let e=i;if(i.length>2){e=[i[0]];for(let r=1;r<i.length-1;r++){let o=i[r-1],l=i[r],c=i[r+1],a=Math.hypot(l[0]-o[0],l[1]-o[1]),h=Math.hypot(c[0]-l[0],c[1]-l[1]);if(a<1e-4||h<1e-4){e.push(l);continue}let u=Math.min(1.1,a*.45,h*.45),f=null;for(let d=0;d<4&&!f;d++,u*=.5){let g=[l[0]+(o[0]-l[0])*(u/a),l[1]+(o[1]-l[1])*(u/a)],x=[l[0]+(c[0]-l[0])*(u/h),l[1]+(c[1]-l[1])*(u/h)],m=[];for(let p=0;p<=8;p++){let y=p/8,M=1-y;m.push([M*M*g[0]+2*M*y*l[0]+y*y*x[0],M*M*g[1]+2*M*y*l[1]+y*y*x[1]])}(!t||m.every(p=>Ni(t,p[0],p[1],.06)))&&(f=m)}f?e.push(...f):e.push(l)}e.push(i[i.length-1])}let n=[e[0]],s=[0];for(let r=1;r<e.length;r++){let o=e[r-1],l=e[r],c=Math.hypot(l[0]-o[0],l[1]-o[1]);if(c<1e-6)continue;let a=Math.max(1,Math.ceil(c/.12));for(let h=1;h<=a;h++)n.push([o[0]+(l[0]-o[0])*(h/a),o[1]+(l[1]-o[1])*(h/a)]),s.push(s[s.length-1]+c/a)}return{pts:n,acc:s,len:s[s.length-1]}}function jf(i,t,e){let s=Math.max((i.ow/2+.22)/t,(i.oh/2+.22)/e),r=Math.max(1.25,Math.min(i.maxBack,s));return{x:i.pos[0]+i.nrm[0]*r,z:i.pos[2]+i.nrm[2]*r,yaw:i.yaw,back:r,fit:s/r}}var uh=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4),yt=i=>{let t=parseInt(i.replace("#",""),16);return[uh((t>>16&255)/255),uh((t>>8&255)/255),uh((t&255)/255)]},ue=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],vn=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],Mn=(i,t,e)=>i+(t-i)*e,gn=(i,t,e)=>Math.max(t,Math.min(e,i)),Me=i=>(i=gn(i,0,1),i*i*(3-2*i)),Ui=(i,t)=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let[n,s]=i[e-1],[r,o]=i[e];return s+(o-s)*((t-n)/(r-n||1))}return i[i.length-1][1]},bn=i=>{let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};var mi=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],_s=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],eo=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Di=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]};var _n=[1,1,1],ns=new J,dl=class{constructor(){this.P=[],this.N=[],this.U=[],this.C=[],this.I=[],this.m=null,this.nm=null}get empty(){return this.I.length===0}get verts(){return this.P.length/3}xf(t){return this.m=t||null,this.nm=t?new oe().getNormalMatrix(t):null,this}vert(t,e,n,s){let r=t[0],o=t[1],l=t[2],c=e[0],a=e[1],h=e[2];return this.m&&(ns.set(r,o,l).applyMatrix4(this.m),r=ns.x,o=ns.y,l=ns.z,ns.set(c,a,h).applyMatrix3(this.nm).normalize(),c=ns.x,a=ns.y,h=ns.z),this.P.push(r,o,l),this.N.push(c,a,h),this.U.push(n[0],n[1]),this.C.push(s[0],s[1],s[2]),this.P.length/3-1}quad(t,e,n,s,r={}){let o=Di(_s(mi(e,t),mi(s,t))),l=[t,e,n,s],c=r.uv||[[0,0],[1,0],[1,1],[0,1]],a=r.c?typeof r.c[0]=="number"?[r.c,r.c,r.c,r.c]:r.c:[_n,_n,_n,_n];r.face&&eo(o,r.face)<0&&(l=[t,s,n,e],c=[c[0],c[3],c[2],c[1]],a=[a[0],a[3],a[2],a[1]],o=[-o[0],-o[1],-o[2]]);let h=r.n||[o,o,o,o],u=typeof h[0]=="number"?[h,h,h,h]:r.face&&l[1]===s?[h[0],h[3],h[2],h[1]]:h,f=this.vert(l[0],u[0],c[0],a[0]),d=this.vert(l[1],u[1],c[1],a[1]),g=this.vert(l[2],u[2],c[2],a[2]),x=this.vert(l[3],u[3],c[3],a[3]);return this.I.push(f,d,g,f,g,x),this}tri(t,e,n,s={}){let r=Di(_s(mi(e,t),mi(n,t))),o=[t,e,n],l=s.c?typeof s.c[0]=="number"?[s.c,s.c,s.c]:s.c:[_n,_n,_n],c=s.uv||[[0,0],[1,0],[0,1]];s.face&&eo(r,s.face)<0&&(o=[t,n,e],l=[l[0],l[2],l[1]],c=[c[0],c[2],c[1]],r=[-r[0],-r[1],-r[2]]);let a=this.vert(o[0],r,c[0],l[0]),h=this.vert(o[1],r,c[1],l[1]),u=this.vert(o[2],r,c[2],l[2]);return this.I.push(a,h,u),this}grid(t,e,n,s,r,o,l){let c=Di(_s(e,n)),a=!1;l&&eo(c,l)<0&&(a=!0,c=[-c[0],-c[1],-c[2]]);let h=[];for(let u=0;u<r.length;u++){let f=[];for(let d=0;d<s.length;d++){let g=s[d],x=r[u],m=[t[0]+e[0]*g+n[0]*x,t[1]+e[1]*g+n[1]*x,t[2]+e[2]*g+n[2]*x],p=o(g,x,m);f.push(this.vert(m,c,p.uv||[g,x],p.c||_n))}h.push(f)}for(let u=0;u<r.length-1;u++)for(let f=0;f<s.length-1;f++){let d=h[u][f],g=h[u][f+1],x=h[u+1][f+1],m=h[u+1][f];a?this.I.push(d,x,g,d,m,x):this.I.push(d,g,x,d,x,m)}return this}net(t,e={}){let n=t.length,s=t[0].length,r=[];for(let c=0;c<n;c++){let a=[];for(let h=0;h<s;h++){let u=t[c][Math.max(0,h-1)].p,f=t[c][Math.min(s-1,h+1)].p,d=t[Math.max(0,c-1)][h].p,g=t[Math.min(n-1,c+1)][h].p,x=_s(mi(f,u),mi(g,d)),m=Math.hypot(x[0],x[1],x[2]);a.push(m>1e-12?[x[0]/m,x[1]/m,x[2]/m]:[0,1,0])}r.push(a)}let o=!1;if(e.face)t:for(let c=0;c<n-1;c++)for(let a=0;a<s-1;a++){let h=_s(mi(t[c][a+1].p,t[c][a].p),mi(t[c+1][a].p,t[c][a].p));if(Math.hypot(h[0],h[1],h[2])>1e-9){o=eo(h,e.face)<0;break t}}let l=t.map((c,a)=>c.map((h,u)=>{let f=r[a][u];return this.vert(h.p,o?[-f[0],-f[1],-f[2]]:f,h.uv||[0,0],h.c||_n)}));for(let c=0;c<n-1;c++)for(let a=0;a<s-1;a++){let h=l[c][a],u=l[c][a+1],f=l[c+1][a+1],d=l[c+1][a];o?this.I.push(h,f,u,h,d,f):this.I.push(h,u,f,h,f,d)}return this}box(t,e,n=_n,s=""){let[r,o,l]=t,[c,a,h]=e,u=(f,d,g,x,m,p)=>{s.includes(p)||this.quad(f,d,g,x,{c:typeof n=="function"?n(m):n,face:m})};return u([r,o,h],[c,o,h],[c,a,h],[r,a,h],[0,0,1],"f"),u([c,o,l],[r,o,l],[r,a,l],[c,a,l],[0,0,-1],"b"),u([r,o,l],[r,o,h],[r,a,h],[r,a,l],[-1,0,0],"l"),u([c,o,h],[c,o,l],[c,a,l],[c,a,h],[1,0,0],"r"),u([r,a,h],[c,a,h],[c,a,l],[r,a,l],[0,1,0],"t"),u([r,o,l],[c,o,l],[c,o,h],[r,o,h],[0,-1,0],"u"),this}lathe(t,e,n={}){let s=n.x||0,r=n.y||0,o=n.z||0,l=n.sx||1,c=n.sz||1,a=n.a0||0,h=n.a1===void 0?Math.PI*2:n.a1,u=typeof n.c=="function"?n.c:()=>n.c||_n,f=n.flip?-1:1;return typeof t[0][0]=="number"&&(t=[t]),t.forEach((d,g)=>{let x=[];for(let m=0;m<d.length;m++){let p=d[Math.max(0,m-1)],y=d[Math.min(d.length-1,m+1)],M=y[0]-p[0],v=y[1]-p[1],w=Math.hypot(M,v)||1;M/=w,v/=w;let T=v*f,_=-M*f,b=[];for(let A=0;A<=e;A++){let N=a+(h-a)*(A/e),U=Math.cos(N),F=Math.sin(N),z=[s+d[m][0]*U*l,r+d[m][1],o+d[m][0]*F*c],I=Di([T*U/l,_,T*F/c]);b.push(this.vert(z,I,n.uv?n.uv(m,A,g):[A/e,m/(d.length-1)],u(m,d[m],N,g)))}x.push(b)}for(let m=0;m<d.length-1;m++)for(let p=0;p<e;p++){let y=x[m][p],M=x[m][p+1],v=x[m+1][p+1],w=x[m+1][p];n.flip?this.I.push(y,M,v,y,v,w):this.I.push(y,v,M,y,w,v)}}),this}ball(t,e,n,s,r,o,l=_n,c=-1,a=1){let h=[];for(let u=0;u<=o;u++){let f=c+(a-c)*(u/o),d=Math.asin(gn(f,-1,1));h.push([Math.cos(d),Math.sin(d)*n])}return this.lathe(h,r,{x:t[0],y:t[1],z:t[2],sx:e,sz:s,c:l})}tube(t,e,n,s=_n,r=!1){let o=[],l=[],c=[0,1,0];for(let a=0;a<t.length;a++){let h=Di(mi(t[Math.min(t.length-1,a+1)],t[Math.max(0,a-1)]));Math.abs(eo(h,c))>.95&&(c=[1,0,0]);let u=Di(_s(h,c)),f=Di(_s(u,h));c=f;let d=typeof e=="function"?e(a/(t.length-1)):e,g=[],x=[];for(let m=0;m<=n;m++){let p=m/n*Math.PI*2,y=Math.cos(p),M=Math.sin(p),v=[f[0]*y+u[0]*M,f[1]*y+u[1]*M,f[2]*y+u[2]*M],w=[t[a][0]+v[0]*d,t[a][1]+v[1]*d,t[a][2]+v[2]*d];x.push(w),g.push(this.vert(w,v,[m/n,a/(t.length-1)],typeof s=="function"?s(a/(t.length-1)):s))}o.push(g),l.push(x)}for(let a=0;a<t.length-1;a++)for(let h=0;h<n;h++){let u=o[a][h],f=o[a][h+1],d=o[a+1][h+1],g=o[a+1][h];this.I.push(u,f,d,u,d,g)}if(r)for(let[a,h]of[[0,-1],[t.length-1,1]]){let u=Di(mi(t[Math.min(t.length-1,a+1)],t[Math.max(0,a-1)])),f=[u[0]*h,u[1]*h,u[2]*h],d=this.vert(t[a],f,[.5,.5],typeof s=="function"?s(a?1:0):s);for(let g=0;g<n;g++){let x=this.vert(l[a][g],f,[0,0],typeof s=="function"?s(a?1:0):s),m=this.vert(l[a][g+1],f,[0,0],typeof s=="function"?s(a?1:0):s);h>0?this.I.push(d,x,m):this.I.push(d,m,x)}}return this}frame(t,e,n,s,r,o,l,c=_n){let a=(u,f,d)=>[t[0]+e[0]*u+n[0]*f+s[0]*d,t[1]+e[1]*u+n[1]*f+s[1]*d,t[2]+e[2]*u+n[2]*f+s[2]*d],h=(u,f,d)=>Di([e[0]*u+n[0]*f+s[0]*d,e[1]*u+n[1]*f+s[1]*d,e[2]*u+n[2]*f+s[2]*d]);for(let u=0;u<l.length-1;u++){let[f,d]=l[u],[g,x]=l[u+1],m=r/2+f,p=o/2+f,y=r/2+g,M=o/2+g,v=g-f,w=x-d,T=Math.hypot(v,w)||1,_=-w/T,b=v/T,A=(b<0||b===0&&_<0&&w>0,1),N=typeof c=="function"?c(u):c;this.quad(a(-m,p,d),a(m,p,d),a(y,M,x),a(-y,M,x),{c:N,n:h(0,_*A,b*A),face:h(0,_,b)}),this.quad(a(m,p,d),a(m,-p,d),a(y,-M,x),a(y,M,x),{c:N,n:h(_*A,0,b*A),face:h(_,0,b)}),this.quad(a(m,-p,d),a(-m,-p,d),a(-y,-M,x),a(y,-M,x),{c:N,n:h(0,-_*A,b*A),face:h(0,-_,b)}),this.quad(a(-m,-p,d),a(-m,p,d),a(-y,M,x),a(-y,-M,x),{c:N,n:h(-_*A,0,b*A),face:h(-_,0,b)})}return this}build(){let t=new Cn;return t.setAttribute("position",new Ue(this.P,3)),t.setAttribute("normal",new Ue(this.N,3)),t.setAttribute("uv",new Ue(this.U,2)),t.setAttribute("color",new Ue(this.C,3)),t.setIndex(this.verts>65535?new fs(this.I,1):new us(this.I,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}};var dt=(i,t)=>ue(i,Math.pow(Math.max(0,t),2.2)),fh=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4),Ie=(i,t=i,e=i)=>[fh(Math.max(0,i)),fh(Math.max(0,t)),fh(Math.max(0,e))],Ee=1.7,rr=3,pe=[0,1,0],ti=2,We=3,Vt={stone:yt("#eadfc8"),trim:yt("#f4ecd8"),navy:yt("#1c2a4a"),parch:yt("#f2e6cc"),white:[1,1,1],brass:yt("#d0a650"),rope:yt("#8f1d2c"),soon:yt("#6d7486"),warm:yt("#fff0d2"),cool:yt("#eef2f6"),dark:yt("#17130f")},ny={walnut:[.5,.36,.3],bleach:[1.3,1.24,1.12]};function gl(i){let t=!i||i==="walnut"||i==="bleach",e={stone:rr,check:1.8,terrazzo:1.1,parquet:1.4}[i]||1.8,n=ny[i]||Vt.white;return{material:t?"oak":i,uv:t?(s,r)=>[(s+r)*.7071/e,(r-s)*.7071/e]:(s,r)=>[s/e,r/e],tone:n}}var Ot=it.archW/2,ke=it.spring,pl=16,no=[0,.3,1.1,2,ke],xl=i=>new te().makeRotationY(i),ml=class{constructor(t){this.name=t,this.g={}}geo(t,e=null){return(this.g[t]||(this.g[t]=new dl)).xf(e)}},zn=(i,t,e)=>{let n=Math.max(1,Math.round(Math.abs(t-i)/e)),s=[];for(let r=0;r<n;r++)s.push(i+(t-i)*r/n);return s.push(t),s},gi=(i=0)=>{let t=[];for(let e of no)t.push([-(Ot+i),e]);for(let e=1;e<pl;e++){let n=Math.PI-e/pl*Math.PI;t.push([Math.cos(n)*(Ot+i),ke+Math.sin(n)*(Ot+i)])}for(let e=no.length-1;e>=0;e--)t.push([Ot+i,no[e]]);return t};function vs(i,t){let{d:e,x0:n,x1:s,y1:r,col:o}=t,l=-e,c=[0,0,t.face],a=(m,p)=>({p:[m,p,l],uv:t.uv?t.uv(m,p):[m/Ee,p/Ee],c:o(m,p)}),h=[0,.34,.67,1],u=t.arc||gi().filter(([,m])=>m>=ke),[f,d]=u[0],g=[...no.slice(0,-1),...h.map(m=>d+m*(r-d))];for(let[m,p]of[[n,f],[-f,s]]){if(Math.abs(p-m)<1e-6)continue;let y=zn(m,p,.7);i.net(g.map(M=>y.map(v=>a(v,M))),{face:c})}let x=h.map(m=>u.map(([p,y])=>a(p,y+m*(r-y))));i.net(x,{face:c})}function dh(i,t){let{d:e,col:n}=t,s=no.map(l=>l/ke),r=t.uv||((l,c)=>[l/Ee,c/Ee]),o=s.map(l=>{let c=[];for(let a=0;a<=pl;a++){let h=Math.PI-a/pl*Math.PI,u=Math.cos(h)*Ot,f=ke+Math.sin(h)*Ot;c.push({p:[u,l*f,-e],uv:r(u,l*f),c:n(u,l*f)})}return c});i.net(o,{face:[0,0,t.face]})}function Ms(i,t){let{d0:e,d1:n,col:s}=t,r=gi(0),o=[0];for(let a=1;a<r.length;a++)o.push(o[a-1]+Math.hypot(r[a][0]-r[a-1][0],r[a][1]-r[a-1][1]));let l=t.ds||zn(e,n,t.every||.8),c=t.lift||(()=>0);i.net(l.map(a=>{let h=c(a);return r.map(([u,f],d)=>({p:[u,f+h,-a],uv:t.uv?t.uv(a,o[d],o[o.length-1]):[o[d]/Ee,a/Ee],c:s(a,u,f)}))}),{face:[1,0,0]})}function bs(i,t){let{d:e,w:n,proud:s,col:r}=t,o=t.face,l=-e+o*s,c=-e,a=gi(0),h=gi(n),u=(f,d,g=1)=>f.map(([x,m])=>({p:[x,m,d],uv:[x/Ee,m/Ee],c:g===1?r(x,m):ue(r(x,m),g)}));i.net([u(a,l),u(h,l)],{face:[0,0,o]}),i.net([u(h,l,.55),u(h,c,.55)],{face:[-1,0,0]})}function Sn(i,t,e,n,s,r,o,l,c,a){let h=(f,d,g)=>[t[0]+e[0]*f+s[0]*g,d,t[2]+e[2]*f+s[2]*g],u=typeof c=="function"?[c(r),c(r),c(o),c(o)]:c;i.quad(h(0,r,l),h(n,r,l),h(n,o,l),h(0,o,l),{c:u,uv:[[0,r/Ee],[n/Ee,r/Ee],[n/Ee,o/Ee],[0,o/Ee]],face:s}),a&&i.quad(h(0,o,l),h(n,o,l),h(n,o,0),h(0,o,0),{c:a,face:pe})}var iy=i=>{let t=parseInt(i.replace("#",""),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},ei=(i,t=1,e=1)=>{let n=iy(i);return Ie((1+(n[0]-1)*t)*e,(1+(n[1]-1)*t)*e,(1+(n[2]-1)*t)*e)};function wn(i,t,e,n,s,r=14,o=1,l=1,c=0){let a=Math.cos(c),h=Math.sin(c),u=(f,d)=>{let g=Math.cos(d)*f*o,x=Math.sin(d)*f*l;return[t+g*a+x*h,n,e-g*h+x*a]};for(let f=0;f<s.length-1;f++){let[d,g]=s[f],[x,m]=s[f+1];for(let p=0;p<r;p++){let y=p/r*Math.PI*2,M=(p+1)/r*Math.PI*2;d===0?i.tri(u(0,0),u(x,y),u(x,M),{c:[g,m,m],face:pe}):i.quad(u(d,y),u(x,y),u(x,M),u(d,M),{c:[g,m,m,g],face:pe})}}}var io="#1c2a4a",sy="#f2e6cc",ry='"Titan One", "Arial Black", sans-serif',ph='Karla, "Helvetica Neue", Arial, sans-serif',ni=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},ii=(i,t={})=>{let e=new Cr(i);return e.colorSpace=ln,t.repeat&&(e.wrapS=e.wrapT=Hs),e.anisotropy=t.aniso||1,e.generateMipmaps=t.mip!==!1,e.minFilter=t.mip===!1?en:Yn,t.data&&(e.colorSpace=jn),e.needsUpdate=!0,e};function oy(i,t,e){let n=bn(e),s=new Float32Array(t*t);for(let l=0;l<s.length;l++)s[l]=n();let r=new Float32Array(i*i),o=t/i;for(let l=0;l<i;l++)for(let c=0;c<i;c++){let a=c*o,h=l*o,u=Math.floor(a),f=Math.floor(h),d=a-u,g=h-f;d=d*d*(3-2*d),g=g*g*(3-2*g);let x=(u+1)%t,m=(f+1)%t,p=s[f*t+u],y=s[f*t+x],M=s[m*t+u],v=s[m*t+x];r[l*i+c]=p+(y-p)*d+(M-p)*g+(p-y-M+v)*d*g}return r}function so(i,t,e){let n=new Float32Array(i*i),s=0;for(let[r,o]of e){let l=oy(i,r,t+r*7);for(let c=0;c<n.length;c++)n[c]+=l[c]*o;s+=o}for(let r=0;r<n.length;r++)n[r]/=s;return n}function td(i){let e=ni(256,256),n=e.getContext("2d"),s=n.createImageData(256,256),r=so(256,11,[[4,.5],[16,.3],[64,.35],[128,.3]]);for(let o=0;o<256*256;o++){let l=232+(r[o]-.5)*46;s.data[o*4]=l,s.data[o*4+1]=l,s.data[o*4+2]=l,s.data[o*4+3]=255}return n.putImageData(s,0,0),ii(e,{repeat:!0,aniso:i})}var ar={walnut:{w:1.7,h:4.55,color:"#80482e"},venetian:{w:3.6,h:3.6},damask:{w:.66,h:.88},marble:{w:4.8,h:4.55,color:"#fffaf4"}},ro={...ar,stripe:{w:.42,h:1.7},limewash:{w:3.2,h:3.2}};function ay(i){i.fillStyle="#cacaca",i.fillRect(0,0,256,256);let t=new Path2D("M0 54 C-4 38 -24 30 0 4 C24 30 4 38 0 54 M4 64 Q12 30 39 34 Q26 38 32 46 Q22 46 4 64 M4 80 C27 41 56 60 46 70 C36 80 35 66 41 65 Q28 61 4 80 M2 97 Q15 70 35 77 Q27 93 2 97"),e=new Path2D("M0 122 C9 87 70 103 74 48 C77 8 37 9 45 26 C52 37 64 22 55 21 M0 108 Q64 95 59 57 Q56 39 70 38 M0 117 L0 42");i.lineCap="round",i.lineWidth=3.4;for(let[n,s]of[[128,0],[128,256],[0,128],[256,128]])for(let r of[-1,1])i.save(),i.translate(n,s-64),i.scale(r,1),i.fillStyle="#f6f6f6",i.strokeStyle="#ededed",i.fill(t),i.stroke(e),i.fill(new Path2D("M61 84 Q91 68 86 33 Q98 49 99 47 Q101 74 61 84 M20 103 Q52 83 75 95 Q54 113 20 103")),i.restore();i.fillStyle="#ffffff21";for(let n=0;n<256;n+=2)i.fillRect(n,0,1,256)}function ed(i,t){let e=i==="marble"?512:256,n=ni(e,e),s=n.getContext("2d");if(i==="stripe")s.fillStyle="#ececec",s.fillRect(0,0,e,e),s.fillStyle="#bfbfbf",s.fillRect(e/4,0,e/2,e);else if(i==="damask")ay(s);else{let r=s.createImageData(e,e),o=bn(429),l=so(e,37,[[4,1],[8,.45],[16,.18],[64,.09]]),c=so(e,75,[[6,1],[18,.48],[48,.23],[112,.12]]);for(let a=0;a<e*e;a++){let h=a%e/e,u=(a/e|0)/e,f=l[a]-.5,d=c[a]-.5,g,x,m;if(i==="limewash"){let p=221+93*f+37*d+7*(o()-.5);g=p+4,x=p,m=p-4}else if(i==="walnut"){let p=(h+f*.09+d*.012)*Math.PI*2;g=x=m=211+26*Math.sin(p*4)+17*Math.sin(p*19)+11*Math.sin(p*51)+8*Math.sin(p*103)-o()*10}else if(i==="marble"){let p=h+u+f*.46+d*.18,y=p-Math.round(p),M=p*2+d*.5,v=Math.max(0,1-Math.abs(y)*19)**2*(.82+f+d),w=Math.max(0,1-Math.abs(M-Math.round(M))*61)*(.7-f),T=Math.max(0,1-Math.abs(y+f*.17-d*.28)*96)*(.73-d);m=235+f*46+d*36-66*v-54*w-101*T,x=m+T*39-v*6,g=m+T*72-v*9}else g=x=m=218+66*f+50*d+9*Math.tanh(22*(f+d))+5*(o()-.5);r.data[a*4]=g,r.data[a*4+1]=x,r.data[a*4+2]=m,r.data[a*4+3]=255}if(s.putImageData(r,0,0),i==="marble")for(let a of[0,e/2])s.fillStyle="#3926152b",s.fillRect(a,0,1,e),s.fillStyle="#ffffff65",s.fillRect(a+1,0,1,e);if(i==="venetian")for(let a=0;a<530;a++){let h=o()*e,u=o()*e,f=o()*Math.PI,d=8+o()*18;s.fillStyle=o()<.55?"#fff2":"#0000000a";for(let g of[h,h+(h<e/2?e:-e)])for(let x of[u,u+(u<e/2?e:-e)])s.beginPath(),s.ellipse(g,x,d,d*.36,f,0,Math.PI),s.fill()}}return ii(n,{repeat:!0,aniso:t})}function nd(i){let e=ni(512,512),n=e.getContext("2d"),s=n.createImageData(512,512),r=so(512,5,[[3,.6],[8,.5],[32,.3],[128,.22]]),o=so(512,23,[[4,.7],[12,.4],[48,.2]]),l=bn(91),c=[.97+l()*.06,.97+l()*.06,.97+l()*.06,.97+l()*.06];for(let a=0;a<512*512;a++){let h=a%512,u=a/512|0,f=512/2,d=Math.max(0,1-Math.abs(o[a]-.5)*26),g=.86+(r[a]-.5)*.3-d*.09;g*=c[(h<f?0:1)+(u<f?0:2)];let x=Math.min(h%f,f-h%f),m=Math.min(u%f,f-u%f),p=Math.min(x,m);p<1.5?g*=.8:p<2.5&&(g*=.93),s.data[a*4]=Math.min(255,255*g),s.data[a*4+1]=Math.min(255,247*g),s.data[a*4+2]=Math.min(255,232*g),s.data[a*4+3]=255}return n.putImageData(s,0,0),ii(e,{repeat:!0,aniso:i})}function id(i){let t=i.image.width/2,e=ni(2*t,2*t),n=e.getContext("2d");return n.drawImage(i.image,0,0),n.fillStyle="rgba(0,0,0,.58)",n.fillRect(0,0,t,t),n.fillRect(t,t,t,t),ii(e,{repeat:!0,aniso:i.anisotropy})}function sd(i){let r=ni(1024,1024),o=r.getContext("2d"),l=bn(77);o.fillStyle="#8a5f35",o.fillRect(0,0,1024,1024);let c=(a,h,u,f)=>{let d=l(),g=l(),x=.86+d*.26,m=`rgb(${Math.round((176+g*14)*x)},${Math.round((126+g*6)*x)},${Math.round(74*x)})`;for(let p of[-20,0,20])for(let y of[-20,0,20]){let M=(a+p)*51.2,v=(h+y)*51.2,w=u*51.2,T=f*51.2;if(M>1024||v>1024||M+w<0||v+T<0)continue;o.fillStyle=m,o.fillRect(M,v,w,T),o.save(),o.beginPath(),o.rect(M,v,w,T),o.clip();let _=bn(Math.floor(d*1e6)+3);for(let b=0;b<9;b++){if(o.strokeStyle=`rgba(${_()<.5?"60,34,12":"255,226,170"},${.05+_()*.08})`,o.lineWidth=.6+_()*1.6,o.beginPath(),u>f){let A=v+_()*T;o.moveTo(M,A),o.bezierCurveTo(M+w*.3,A+(_()-.5)*6,M+w*.7,A+(_()-.5)*6,M+w,A+(_()-.5)*4)}else{let A=M+_()*w;o.moveTo(A,v),o.bezierCurveTo(A+(_()-.5)*6,v+T*.3,A+(_()-.5)*6,v+T*.7,A+(_()-.5)*4,v+T)}o.stroke()}o.restore(),o.strokeStyle="rgba(46,26,10,0.55)",o.lineWidth=1.4,o.strokeRect(M+.5,v+.5,w-1,T-1),o.strokeStyle="rgba(255,230,180,0.10)",o.lineWidth=1,o.strokeRect(M+2,v+2,w-4,T-4)}};for(let a=-20;a<40;a++)for(let h=-2;h<=2;h++){let u=a+10*h,f=a,d=g=>(g%20+20)%20;if(a>=0&&a<20){u>=0&&u<20&&c(d(u),d(f),5,1);let g=a+5+10*h,x=a-5+1;g>=0&&g<20&&c(d(g),d(x),1,5)}}return ii(r,{repeat:!0,aniso:i})}function rd(i){let e=ni(256,256),n=e.getContext("2d"),s=bn(51),r=["#f4e9d6","#b3a390","#8e654e","#80635e","#55645e","#604d46"];n.fillStyle="#d7c9b4",n.fillRect(0,0,256,256);for(let o=0;o<170;o++){let l=1+s()**2*6,c=s()*Math.PI*2,a=l+s()*(256-l*2),h=l+s()*(256-l*2);n.fillStyle=r[Math.floor(s()*r.length)],n.beginPath();for(let u=0;u<5;u++){let f=c+u*Math.PI*2/5,d=l*(.55+s()*.45);n.lineTo(a+Math.cos(f)*d,h+Math.sin(f)*d)}n.closePath(),n.fill()}return ii(e,{repeat:!0,aniso:i})}function od(i){let e=ni(256,256),n=e.getContext("2d"),s=bn(83),r=256/2,o=r/4,l=["#8d5e3c","#a06d47","#875437","#966140","#a77550"];n.fillStyle="#503322",n.fillRect(0,0,256,256);for(let c=0;c<2;c++)for(let a=0;a<2;a++){n.save(),n.translate(r*(a+.5),r*(c+.5)),(c+a)%2&&n.rotate(Math.PI/2),n.translate(-r/2,-r/2);for(let h=0;h<4;h++){let u=h*o;n.fillStyle=l[Math.floor(s()*l.length)],n.fillRect(1,u+1,r-2,o-2);for(let f=0;f<7;f++){let d=u+4+s()*(o-8);n.strokeStyle=s()<.5?"rgba(49,25,13,.17)":"rgba(230,177,120,.20)",n.beginPath(),n.moveTo(2,d),n.bezierCurveTo(r*.35,d+2,r*.72,d-2,r-2,d),n.stroke()}}n.restore()}return ii(e,{repeat:!0,aniso:i})}function ad(){let t=ni(256,256),e=t.getContext("2d");e.fillStyle="#f4f4f4",e.fillRect(0,0,256,256);let n=(s,r,o,l,c)=>{let a=s,h=256-s;e.fillStyle=c,e.fillRect(a,a,h-a,h-a);let u=14;e.fillStyle=r,e.beginPath(),e.moveTo(a,a),e.lineTo(h,a),e.lineTo(h-u,a+u),e.lineTo(a+u,a+u),e.fill(),e.fillStyle=l,e.beginPath(),e.moveTo(a,h),e.lineTo(h,h),e.lineTo(h-u,h-u),e.lineTo(a+u,h-u),e.fill(),e.fillStyle=o,e.beginPath(),e.moveTo(a,a),e.lineTo(a+u,a+u),e.lineTo(a+u,h-u),e.lineTo(a,h),e.fill(),e.beginPath(),e.moveTo(h,a),e.lineTo(h-u,a+u),e.lineTo(h-u,h-u),e.lineTo(h,h),e.fill()};return n(26,"#ffffff","#d2d2d2","#a9a9a9","#dcdcdc"),n(58,"#f6f6f6","#c4c4c4","#9e9e9e","#cfcfcf"),e.fillStyle="#e6e6e6",e.beginPath(),e.arc(256/2,256/2,20,0,7),e.fill(),e.fillStyle="#b5b5b5",e.beginPath(),e.arc(256/2,256/2+2,11,0,7),e.fill(),e.fillStyle="#f2f2f2",e.beginPath(),e.arc(256/2,256/2,9,0,7),e.fill(),ii(t,{repeat:!0,aniso:4})}function ld(){let t=ni(128,128),e=t.getContext("2d");e.fillStyle="#5b5448",e.fillRect(0,0,128,128);let n=e.createRadialGradient(128/2,128/2,128*.1,128/2,128/2,128*.72);return n.addColorStop(0,"#ffffff"),n.addColorStop(.6,"#fff6e2"),n.addColorStop(1,"#efdcb8"),e.fillStyle=n,e.fillRect(4,4,120,120),ii(t,{repeat:!0,aniso:4})}function Qf(i,t){let e=ni(i,i),n=e.getContext("2d");return n.fillStyle="#000",n.fillRect(0,0,i,i),t(n,i),ii(e,{mip:!0})}function cd(){let i=Qf(256,(e,n)=>{let s=e.createRadialGradient(n*.5,n*.5,0,n*.5,n*.5,n*.5);s.addColorStop(0,"#8f8f8f"),s.addColorStop(.6,"#6e6e6e"),s.addColorStop(.86,"#454545"),s.addColorStop(1,"#2a2a2a"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createLinearGradient(0,0,0,n),s.addColorStop(0,"rgba(255,255,255,0.42)"),s.addColorStop(.45,"rgba(255,255,255,0.05)"),s.addColorStop(1,"rgba(0,0,0,0.3)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.36,n*.24,0,n*.36,n*.24,n*.34),s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,255,255,0.75)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.7,n*.84,0,n*.7,n*.84,n*.3),s.addColorStop(0,"rgba(255,240,215,0.35)"),s.addColorStop(1,"rgba(255,240,215,0)"),e.fillStyle=s,e.fillRect(0,0,n,n)}),t=Qf(256,(e,n)=>{let s=e.createLinearGradient(0,0,0,n);s.addColorStop(0,"#f2f2f2"),s.addColorStop(.35,"#c9c9c9"),s.addColorStop(.75,"#8a8a8a"),s.addColorStop(1,"#666"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.5,n*.5,n*.2,n*.5,n*.5,n*.5),s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,0.3)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.4,n*.22,0,n*.4,n*.22,n*.4),s.addColorStop(0,"rgba(255,255,255,0.5)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,n,n)});return{gloss:i,clay:t}}var or=(i,t,e,n,s,r=10)=>{let o=n;for(;;){if(i.font=e.replace("%",o),i.measureText(t).width<=s||o<=r)return o;o-=2}},yl=class{constructor(t,e,n,s,r={}){this.w=t,this.h=e,this.cw=n,this.ch=s,this.cols=Math.floor(t/n),this.rows=Math.floor(e/s),this.c=ni(t,e),this.x=this.c.getContext("2d"),this.n=0,this.o=r,this.tex=ii(this.c,{aniso:r.aniso||4,data:!!r.mask}),this.wipe(0,0,t,e)}wipe(t,e,n,s){let r=this.x;this.o.mask?(r.fillStyle="#000",r.fillRect(t,e,n,s)):r.clearRect(t,e,n,s)}get room(){return this.cols*this.rows-this.n}add(t){let e=Math.min(this.n,this.cols*this.rows-1);this.n++;let n=e%this.cols*this.cw,s=Math.floor(e/this.cols)*this.ch,r=this.x;r.save(),r.beginPath(),r.rect(n,s,this.cw,this.ch),r.clip(),this.wipe(n,s,this.cw,this.ch),r.translate(n,s),t(r,this.cw,this.ch),r.restore(),this.tex.needsUpdate=!0;let o=.75;return[(n+o)/this.w,1-(s+this.ch-o)/this.h,(n+this.cw-o)/this.w,1-(s+o)/this.h]}clear(){this.n=0,this.wipe(0,0,this.w,this.h),this.tex.needsUpdate=!0}},mh=i=>(i?`"${i}", `:"")+ry,hd=(i,t,e)=>(n,s,r)=>{let o=mh(e);n.fillStyle=sy,n.fillRect(0,0,s,r),n.fillStyle=t||io,n.fillRect(0,r-16,s,16),n.fillStyle=io,n.textAlign="center",n.textBaseline="middle";let l=(r-16)/2,c=or(n,i,`400 %px ${o}`,Math.round(r*.56),s-90);n.font=`400 ${c}px ${o}`,n.fillText(i,s/2,l+c*.04)},ud=(i,t,e)=>(n,s,r)=>{let o=mh(e);n.fillStyle="#f6eedc",n.fillRect(0,0,s,r),n.strokeStyle="rgba(28,42,74,0.35)",n.lineWidth=3,n.strokeRect(1.5,1.5,s-3,r-3),n.fillStyle=io,n.textAlign="left",n.textBaseline="alphabetic";let l=or(n,i,`400 %px ${o}`,44,s-40);n.font=`400 ${l}px ${o}`,n.fillText(i,20,r*.5),n.fillStyle="#4a4a55";let c=or(n,t,`700 %px ${ph}`,28,s-40);n.font=`700 ${c}px ${ph}`,n.fillText(t,20,r*.5+38)},ly=(i,t,e,n,s)=>{for(let r=n;;r-=2){if(i.font=e.replace("%",r),i.measureText(t).width<=s)return{s:r,rows:[t]};let o=t.split(" "),l=null;for(let c=1;c<o.length;c++){let a=o.slice(0,c).join(" "),h=o.slice(c).join(" "),u=i.measureText(a).width,f=i.measureText(h).width;u<=s&&f<=s&&(!l||Math.abs(u-f)<l.d)&&(l={d:Math.abs(u-f),rows:[a,h]})}if(l)return{s:r,rows:l.rows};if(r<=20)return{s:r,rows:[t]}}},fd=(i,t,e,n)=>(s,r,o)=>{let l=mh(n),c=10,a=r-c*2,h=`400 %px ${l}`;s.fillStyle=e,s.textAlign="left",s.textBaseline="alphabetic";let u=t.filter(Boolean),f=x=>{let m=or(s,i,h,x,a),p=[i],y=m,M=i.split(" ");for(let _=1;_<M.length;_++){let b=[M.slice(0,_).join(" "),M.slice(_).join(" ")],A=Math.min(or(s,b[0],h,x,a),or(s,b[1],h,x,a));A>=m*1.25&&A>(p.length===2?y:0)&&(p=b,y=A)}let v=[],w=y*.8;p.forEach((_,b)=>{b&&(w+=y*1.04),v.push({t:_,y:w,font:h.replace("%",y)})}),w+=y*.24;let T=w;return w+=8,u.forEach((_,b)=>{let A=n?h:`${b===0?700:500} %px ${ph}`,N=ly(s,_,A,b===0?46:40,a);N.rows.forEach((U,F)=>{w+=N.s*(F===0?1.22:1.2),v.push({t:U,y:w,font:A.replace("%",N.s)})}),w+=4}),{out:v,bar:T,total:w+12}},d=f(116);for(let x=104;d.total>o-12&&x>=56;x-=12)d=f(x);let g=Math.max(4,(o-d.total)/2);for(let x of d.out)s.font=x.font,s.fillText(x.t,c,g+x.y);s.fillRect(c,g+d.bar,170,8)};var oo=(i,t)=>{let e=new nn(i);return e.colorSpace=ln,e.anisotropy=t||1,e.needsUpdate=!0,e};var dd=["stone","check","oak","terrazzo","parquet"];function ao(i,t,e){let n=new Bn({map:i,vertexColors:!0,transparent:!0,depthWrite:!1});return n.userData.uR={value:new ye(t,e)},n.userData.shine=[t,e],n.onBeforeCompile=s=>{s.uniforms.uR=n.userData.uR,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
uniform vec2 uR;`).replace("#include <opaque_fragment>",`float fr = pow(1.0 - clamp(normalize(cameraPosition - vWp).y, 0.0, 1.0), 3.0);
diffuseColor.a = 1.0 - mix(uR.x, uR.y, fr);
#include <opaque_fragment>`)},n}var gh=(i,t)=>new Bn({vertexColors:!0,transparent:!0,depthWrite:!1,blending:ya,blendEquation:Ii,blendSrc:i,blendDst:t,blendSrcAlpha:Fr,blendDstAlpha:ms,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});function pd(i,t){let e=Math.min(8,i.capabilities.getMaxAnisotropy()),n=cd(),s={plaster:td(e),stone:nd(e),oak:sd(e),terrazzo:rd(e),parquet:od(e),coffer:ad(),glass:ld(),gloss:n.gloss,clay:n.clay};s.check=id(s.stone);let r=c=>new Bn({vertexColors:!0,...c}),o={wall:r({map:s.plaster}),flat:r({}),dome:r({map:s.coffer}),glow:r({map:s.glass}),paint:r({map:t}),label:r({}),plaque:r({}),gloss:new Ys({vertexColors:!0,matcap:s.gloss}),clay:new Ys({vertexColors:!0,matcap:s.clay}),stone:ao(s.stone,.06,.36),check:ao(s.check,.06,.36),oak:ao(s.oak,.04,.27),terrazzo:ao(s.terrazzo,.06,.34),parquet:ao(s.parquet,.04,.27),title:new Bn({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),rug:r({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),shade:gh(kr,Fr),radiance:gh(ms,ms),light:gh(kr,ms)};for(let c of dd)o["step:"+c]=r({map:s[c]});for(let c of Object.keys(ro)){let a;Object.defineProperty(o,c,{get(){return a||(s[c]=ed(c,e),a=r({map:s[c]}),a.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
            float glance = 1.0 - abs(dot(normalize(normalMatrix * normal), normalize(mvPosition.xyz)));
            vColor.rgb = mix(vColor.rgb, vec3(1.0, 0.97, 0.89), 0.086 * glance * glance);
          `)}),a}})}return{M:o,T:s,aniso:e,setShine:c=>{for(let a of[o.stone,o.check,o.oak,o.terrazzo,o.parquet])a.userData.uR.value.set(a.userData.shine[0]*c,a.userData.shine[1]*c)}}}var xh={...Object.fromEntries(dd.map(i=>["step:"+i,{}])),...Object.fromEntries(Object.keys(ro).map(i=>[i,{twin:!0}])),wall:{twin:!0},flat:{twin:!0},dome:{twin:!0},glow:{twin:!0},paint:{twin:!0},plaque:{twin:!0},gloss:{twin:!0},clay:{twin:!0},label:{},stone:{order:0},check:{order:0},oak:{order:0},terrazzo:{order:0},parquet:{order:0},rug:{order:0},shade:{order:1},light:{order:2},radiance:{order:2},title:{order:3}};var lo=yt("#bd8e48"),yh=yt("#f3d595"),co=yt("#ede1c5"),_h=[0,0,1],md=[1,0,0];function vh(i,t){let e=ro[i],n=e?i:"wall",s=(f,d)=>e?[f/e.w,d/e.h]:[f/Ee,d/Ee],r=e?.color?yt(e.color):t,o=ar[i]&&i!=="marble"?1.1:1,l=i==="limewash"?vn(r,Vt.trim,.065):dt(r,o);function c(f,d,g,x,m,p,y,M=!1){if(!i||p<=0)return;let v=f.geo("flat",d),w=(_,b,A,N,U)=>Sn(v,g,x,p,m,_,b,A,N,U),T=(_,b,A)=>[g[0]+x[0]*_+m[0]*A,b,g[2]+x[2]*_+m[2]*A];if(i==="tile"){let _=dt(vn(r,Vt.trim,.54),.84),b=f.geo("gloss",d),A=Math.max(1,Math.round(p/.34)),N=p/A;w(.18,1.18,.012,_);for(let U=0;U<A;U++)for(let F=0;F<4;F++){let z=N*U+.006,I=N*(U+1)-.006,B=.188+.25*F,C=dt(r,.78+.08*Math.sin(U*2.7+F*3.1)),k=vn(C,Vt.trim,.24);b.quad(T(z,B,.02),T(I,B,.02),T(I,B+.236,.02),T(z,B+.236,.02),{c:[C,C,k,k].map(L=>ue(L,We)),face:m})}w(1.18,1.235,.032,dt(r,.7),Vt.trim)}else if(i==="panel"||i==="walnut"){let _=i==="walnut",b=Math.max(1,Math.round(p/(_?1.5:.92))),A=p/b;_||w(.18,1.18,.01,dt(co,.81)),w(1.18,1.24,.034,dt(_?r:co,.74),_?lo:Vt.trim);let N=[[0,.011],[.025,.033],[.045,.033],[.064,.011]],U=_?[dt(r,.58),lo,dt(r,.86)]:[dt(co,.68),co,dt(co,.93)],F=(z,I,B)=>v.frame(T((z+.5)*A,(I+B)/2,0),x,pe,m,A-.27,B-I,N,C=>U[C]);if(A>.36)for(let z=0;z<b;z++)F(z,.34,1.03),_&&F(z,1.42,y-.19)}if(ar[i])if(w(.18,.215,.025,lo,yh),M){let _=(b,A)=>gi(-b).map(([N,U])=>({p:[N,Math.max(.215,U),g[2]+.016],c:A}));v.net([_(.055,yh),_(.083,lo)],{face:_h})}else w(y-.09,y-.055,.025,lo,yh);w(0,.18,.034,dt(r,.69),dt(r,.96))}function a(f,d,g,x,m,p){c(f,d,[g,0,-x],md,_h,m,p)}function h(f,d,g){c(f,d,[-Ot,0,-g],md,_h,2*Ot,ke,!0)}function u(f,d,g,x,m,p,y=x){Ms(f.geo(n,d),{d0:g,d1:x,uv:e&&((M,v,w)=>p?s(y-M,w-v):s(M-y,v)),col:(M,v,w)=>dt(l,m(w))});for(let M of[-1,1])c(f,d,[M*Ot,0,-g],[0,0,-1],[-M,0,0],x-g,ke)}return{ink:l,material:n,uv:s,bay:a,niche:h,passage:u}}function ho(i){let t=i==="gothic",e=i==="imperial";if(!t&&!e&&i!=="roman")return null;let[n,s,r]=t?[1.65,3.74,2.57]:e?[2.15,5.3,0]:[1.82,3.42,1.82],o=s+r;return{style:i,gothic:t,imperial:e,w:n,spring:s,top:o,arc:(c=0)=>{let a=n+c;if(e)return[[-a,o+c],[a,o+c]];let h=(r*r-n*n)/(2*n),u=Math.acos(h/(a+h));return Array.from({length:25},(f,d)=>{let g=u*(1-Math.abs(d-12)/12);return[Math.sign(d-12)*((a+h)*Math.cos(g)-h),s+(a+h)*Math.sin(g)]})},hinge:n-.1,height:o+.74,width:n+.79}}function gd(i,t,e,n,s,r,o,l){let{width:c,height:a,arc:h,gothic:u}=s,f=i.geo("wall",t),d=gi(),g=yt(u?"#bcb4a9":"#e1d1b9"),x=p=>Me((p-e)/3.65),m=zn(e,n,.57);f.net(m.map(p=>{let y=x(p),M=.75+.16*Me((p-e)/(n-e));return d.map(([v,w],T)=>{let _=Mn(v,v*c/Ot,y),b=Mn(w,a*Math.min(w/ke,1),y),A=w>ke?a+_+c:v<0?b:2*(a+c)-b;return{p:[_,b,-p],uv:[A/Ee,p/Ee],c:dt(g,M*(.76+.24*Me(b/2))*(T===4||T===d.length-5?.86:1))}})}),{face:[1,0,0]}),i.geo(r.material).net(m.map(p=>[-1,0,1].map(y=>{let M=Ut(l,y*Mn(Ot,c,x(p)),0,p);return r.vertex(M,o+x(p)*(.15-.13*Math.abs(y)))})),{face:pe}),vs(f,{d:n,x0:-c,x1:c,y1:a,arc:h(),face:1,col:(p,y)=>dt(g,.72+.22*Me(y/2)-.1*Me((Math.abs(p)-c+.45)/.45))})}var cy=i=>.84+.2*Math.cos(i+2.35),xd=i=>t=>dt(i,t[1]>0?1.08:t[1]<0?.68:t[0]?.78:.97);function yd(i,t,e,n){i.notwin=!0;let s=i.geo("wall",t),r=i.geo("flat",t),o=-e,l=[0,0,-1],c=Vt.trim,a=yt(n?.gothic?"#a79e91":"#d6be98"),h=yt("#6eaddb"),u=yt("#cfe5f1"),f=n?n.height:4.79,d=n?n.width+.31:2.04;r.quad([-22,f,o+1],[22,f,o+1],[22,18,o+1],[-22,18,o+1],{face:l,c:[u,u,h,h]}),vs(s,{d:e,x0:-12,x1:12,y1:f+.3,arc:n?.arc(),face:-1,col:(x,m)=>dt(a,(.77+.23*Me(m))*(1-.2*Me((m-f+.8)/.9)))}),n||(bs(s,{d:e,w:.26,proud:.085,face:-1,col:()=>c}),bs(s,{d:e+.085,w:.055,proud:.02,face:-1,col:()=>Vt.brass}));let g=(x,m,p,y,M,v)=>r.box([x-m/2,p,o-M],[x+m/2,p+y,o],xd(v));for(let x of[-1,1]){let m=x*d;g(m,.74,0,.34,.84,c),wn(i.geo("shade",t),m,o-.49,.002,[[0,Ie(.48)],[.92,Ie(1)]],16),r.lathe([[.37,.34],[.32,.41],[.34,.46],[.26,.52],[.23,f-.43],[.29,f-.37],[.26,f-.31],[.34,f-.17]],20,{x:m,z:o-.42,c:(p,y,M)=>dt(c,cy(M)*(1-.16*Me((y[1]-f+.79)/.6)))}),g(m,.76,f-.17,.17,.85,c),g(x*(d+2.8),4.85,0,.31,.3,c);for(let p=.36;p<f;p+=.48)g(x*(d+2.8),4.85,p,.012,.012,dt(a,.77))}g(0,24,f,.11,.92,c),g(0,24,f+.11,.32,.72,a),g(0,24,f+.43,.08,.82,Vt.brass),g(0,24,f+.51,.17,1.03,c);for(let[x,m,p,y]of[[.86,1.14,d+.82,c],[.88,.84,d+.25,dt(a,.91)]])r.tri([-p,f+.68,o-x],[p,f+.68,o-x],[0,f+.68+m,o-x],{face:l,c:y});for(let x=-12;x<=12;x++)g(x*.24,.13,f+.29,.14,.8,c)}function _d(i,t,e){let n=i.geo("flat",t),s=i.geo("wall",t),r=i.geo("shade",t),o=-e,l=bn(480),c=[0,0,1],a=yt("#e1d7c3"),h=yt("#eee6d4"),u=yt("#918d84"),f=(y,M,v,w,T,_,b)=>n.box([y-w/2,v,o-M-T/2],[y+w/2,v+_,o-M+T/2],xd(b),"u"),d=yt("#fbf6ea"),g=yt("#7cafd0"),x=[[0,d],[1.7,d],[5,yt("#cce0ed")],[11,g],[28,g]];n.net(x.map(([y,M])=>[[-7,0],[-7,12],[7,12],[7,0]].map(([v,w])=>({p:[v,y,o-w],c:M}))),{face:[1,0,0]});for(let y of[0,1,2]){let M,v=yt(["#c9d6d1","#aabfb7","#7e9885"][y]);for(let w=0;w<=60;w++){let T=w/4-7.5,_=o-11.9+y*.22,b=2.66-y*.37+Math.sin(T*.81+y*3)*.22+Math.cos(T*1.6+y)*.09+l()*.12;M&&n.quad([T-.25,0,_],[T,0,_],[T,b,_],M,{face:c,c:[d,d,v,v]}),M=[T,b,_]}}n.quad([-7,-.004,o],[7,-.004,o],[7,-.004,o-12],[-7,-.004,o-12],{c:u,face:pe});for(let y=0;y<15;y++){let M=y*.7,v=(T,_,b)=>{let A=N=>[T+.004,_-.004].map(U=>({p:[U,0,o-N],uv:[U/Ee,N/Ee],c:dt(b,.73+.27*Me(N/3)-.13*Me((Math.abs(U)-1.8)/1.1))}));s.net([A(M+.004),A(M+.696)],{face:pe})},w=y%2?[-2.05,-1.54,-.51,.51,1.54,2.05]:[-2.05,-1.025,0,1.025,2.05];for(let T=1;T<w.length;T++)v(w[T-1],w[T],dt(a,.94+.08*l()));for(let T of[-1,1]){let _=[2.05,2.16,2.47,2.52,3.5,4.5,5.5];for(let b=1;b<_.length;b++){let A=_[b-1],N=_[b];v(T<0?-N:A,T<0?-A:N,b===1||b===3?u:b===2?h:a)}}}let m=(y,M,v,w,T)=>{let _=yt("#223a32"),b=yt("#8f995c"),A=[0,.07,.22,.39,.54,.69,.83,.94,1];s.net(A.map((N,U)=>{let F=[];for(let z=0;z<11;z++){let I=Math.PI*2*z/11,B=[.28,.8,1,.96,.84,.69,.44,.23,0][U]*T*(.83+.27*l()),C=dt(vn(_,b,N*N*.48+.28*l()),.83+.34*Math.cos(I+.21));F.push({p:[y+Math.cos(I)*B,v+w*N+B*l()*.25,o-M+Math.sin(I)*B],uv:[1.2*z,1.3*U],c:C})}if(U>0&&U<A.length-1)for(let z=0;z<F.length;z++){let{p:I,c:B}=F[z],[C,k,L]=I,O=(C-y)*.16,H=(L-o+M)*.16;n.tri([C-H,k,L+O],[C+H,k,L-O],[C+O*l(),k+.09+l()*.095,L+H*l()],{face:[O,0,H],c:[dt(B,.9),B,dt(B,1.17)]})}return F.concat(F[0])}),{face:[1,0,0]})};for(let y of[-1,1]){let M=y*3.42;f(y*4.28,5.5,0,.25,11,1.01,a),f(y*4.28,5.5,1.01,.32,11,.1,h),f(M,5.48,0,1.47,7.7,.39,dt(a,.85)),f(M,5.48,.39,1.58,7.84,.085,h),f(M,5.48,.46,1.26,7.53,.25,yt("#485a37"));for(let v=0;v<3;v++)m(M,2.32+v*2.83,.67,3.6+l(),.57);for(let v=0;v<22;v++)n.ball([M-y*.39,.72,o-2-v*.33],.27,.12+l()*.065,.25,7,4,(w,T,_)=>dt(yt("#74814e"),.54+.12*w+l()*.15));for(let v=0;v<4;v++)m(y*(1.7+1.15*v),10.25+l(),.45,2.7+l()*1.5,.38+l()*.2);for(let v=0;v<3;v++){let w=2.32+v*2.83;wn(r,M-.93,o-w-.44,.002,[[0,Ie(.71)],[.78,Ie(.8)],[1,Ie(1)]],12,1.65,.47,-.45)}wn(r,y*2.74,o-5.4,.002,[[0,Ie(.57)],[1,Ie(1)]],16,.64,4.7)}f(0,9.75,0,12,.43,.27,a),f(0,9.75,.88,12,.44,.12,h);let p=(y,M,v,w,T)=>n.lathe(v,T,{x:y,z:o-M,c:(_,b,A)=>dt(w,.8+Math.cos(A-.46)*.2)});for(let y=-15;y<=15;y++)y%5===0?f(y*.36,9.75,.27,.35,.4,.61,a):p(y*.36,9.75,[[.1,.27],[.075,.38],[.115,.5],[.05,.76],[.115,.88]],a,7);wn(r,0,o-8.92,.002,[[0,Ie(.5)],[1.3,Ie(1)]],16,1,.65);for(let[y,M,v]of[[1.38,0,.16],[1.14,.16,.12],[.92,.28,.77],[1.11,1.05,.13]])f(0,8.92,M,y,y,v,a);p(0,8.92,[[.38,1.18],[.35,1.25],[.15,1.35],[.22,1.45],[.47,1.52],[.66,1.66],[.71,1.85],[.81,1.9],[.81,1.95],[.71,1.98]],yt("#526759"),24)}var is=.78,vd={stone:dt(yt("#dcc8a2"),.8),trim:dt(yt("#e6d4ae"),.82)};function Md(i,t,e){let{N:n,R:s,r0:r,fw:o,Rc:l,H:c,step:a}=i,h=t("hall"),u=vh(i.fin,i.wall?yt(i.wall):i.low?vd.stone:Vt.stone),f=u.ink,d=i.low?vd.trim:Vt.trim,g=nt=>Ui([[0,.72],[.3,.8],[1.2,.92],[2.6,1],[c-.6,.97],[c,.86]],nt),x=nt=>1-.14*Me((Math.abs(nt)-(o-.7))/.7),m=(nt,D)=>dt(f,g(D)*x(nt)),p=gn(1.9*Math.pow(s/6.2,.8),1.9,2*o-1),y=p*150/682,M=(4.52+c)/2,v=s-.035,w=nt=>{let{material:D,uv:Ft,tone:kt}=gl(nt.floor||"stone"),Qt=nt.floor==="stone",ht=Qt?[.7,.75,.82]:kt;return{material:D,vertex:(St,Pt,P=St)=>{let[S,q]=nt!==i?Li(i,nt,P[0],P[2]):[P[0],P[2]];return{p:St,uv:Qt?Ft(1.5*S,1.5*q):Ft(S,q),c:dt(ht,Pt)}}}},T=w(i),_=(nt,D,Ft,kt,Qt,ht=i)=>{let{material:Zt,vertex:St}=ht===i?T:w(ht),Pt=zn(Ft,kt,.9).map(P=>[-Ot,0,Ot].map(S=>St(Ut(D.psi,S,0,P),Qt(P))));nt.geo(Zt).net(Pt,{face:pe})};for(let nt of i.bays){let D=xl(nt.psi),Ft=nt.wing,kt=Ft?t(Ft.id):h;if(nt.kind==="wall"){let ht=h.geo(u.material,D);ht.grid([-o,0,-s],[1,0,0],pe,zn(0,2*o,.7),[0,.3,1.2,2.6,c-.6,c],(Zt,St)=>({uv:u.uv(Zt-o,St),c:m(Zt-o,St)}),[0,0,1]),i.fin?u.bay(h,D,-o,s,o*2,c):Sn(ht,[-o,0,-s],[1,0,0],o*2,[0,0,1],0,.3,.04,dt(f,.74),dt(f,.92));continue}vs(h.geo(u.material,D),{d:s,x0:-o,x1:o,y1:c,face:1,col:m,uv:u.uv}),bs(h.geo("wall",D),{d:s,w:.2,proud:.035,face:1,col:(ht,Zt)=>dt(d,.9+.1*Me(Zt/4.4))});for(let ht of[-o,Ot+.2])i.fin?u.bay(h,D,ht,s,o-Ot-.2,c):Sn(h.geo("wall",D),[ht,0,-s],[1,0,0],o-Ot-.2,[0,0,1],0,.3,.04,dt(f,.74),dt(f,.92));if(nt.kind==="wing"){let ht=yt(Ft.color),Zt=r-s;Ms(kt.geo("wall",D),{d0:v,d1:r+.035,col:(St,Pt,P)=>dt(ht,(.7+.2*Math.abs(2*(St-s)/Zt-1))*(.82+.18*Me(P/2.2)))}),_(kt,nt,s,r,St=>is-.07*Math.sin(Math.PI*(St-s)/Zt))}else if(nt.kind==="niche")Ms(h.geo("wall",D),{d0:v,d1:s+.4,col:(ht,Zt,St)=>dt(f,.74*g(St)),every:.4}),dh(h.geo(u.material,D),{d:s+.4,face:1,uv:u.uv,col:(ht,Zt)=>dt(f,.8*g(Zt)*(1-.1*Me((Math.abs(ht)-.8)/.6)))}),u.niche(h,D,s+.4),_(h,nt,s,s+.4,()=>is-.1);else if(nt.kind==="link")hy(i,nt,h,t,D,_,w);else if(nt.kind==="rope"){let Zt=S=>Me((S-s)/3.4);Ms(h.geo("wall",D),{d0:v,d1:s+3.4,col:(S,q,mt)=>vn(dt(Vt.stone,.72*g(mt)),ue(Vt.dark,.6),Zt(S))}),dh(h.geo("flat",D),{d:s+3.4,face:1,col:()=>ue(Vt.dark,.5)}),_(h,nt,s,s+3.4,S=>is*(1-.82*Zt(S)));let St=i.revealRope?t("rope:barrier"):h,Pt=-(s-.5);for(let S of[-1.15,1.15])St.geo("gloss",D).lathe([[.15,0],[.15,.022],[.12,.04],[.036,.062],[.022,.1],[.022,.9],[.04,.915],[.047,.95],[.03,.985],[.001,.995]],12,{x:S,z:Pt,c:ue(Vt.brass,We)}),uy(St,Ut(nt.psi,S,0,s-.5),.3,.7);let P=[];for(let S=0;S<=14;S++){let q=S/14;P.push([-1.15+2.3*q,.93-.22*(1-(2*q-1)*(2*q-1)),Pt])}St.geo("clay",D).tube(P,.021,7,ue(Vt.rope,ti))}else{let ht=s+it.vest,Zt=Pt=>(Pt-s)/it.vest,St=ho(i.door);St?(gd(h,D,s,ht,St,T,is,nt.psi),dy(h,t,D,ht,St)):(Ms(h.geo("wall",D),{d0:v,d1:ht,col:(Pt,P,S)=>dt(Vt.trim,(.74+.22*Zt(Pt)*Zt(Pt))*(.84+.16*Me(S/2.2)))}),_(h,nt,s,ht,Pt=>is-.08*Math.sin(Math.PI*Zt(Pt))+.1*Zt(Pt)*Zt(Pt)),fy(h,t,D,ht,i.door)),_d(t("door:garden"),D,ht),yd(t("exterior"),D,ht,St)}let Qt=Ft?Ft.x.name:nt.kind==="rope"?"Coming soon":nt.link?.name;if(Qt){let ht=Ft?Ft.color:nt.kind==="link"?io:"#6d7486",[Zt,St,Pt,P]=e.plaque.add(hd(Qt,ht,Ft?.font)),S=-(s-.05),q=.045,mt=-(s-.014),at=nt.kind==="rope"&&i.revealRope?t("rope:sign"):h;at.geo("plaque",D).quad([-p/2,M-y/2,S],[p/2,M-y/2,S],[p/2,M+y/2,S],[-p/2,M+y/2,S],{uv:[[Zt,St],[Pt,St],[Pt,P],[Zt,P]],c:dt(Vt.white,.97),face:[0,0,1]}),at.geo("flat",D).quad([-p/2+q,M-y/2-q,mt],[p/2+q,M-y/2-q,mt],[p/2+q,M+y/2-q,mt],[-p/2+q,M+y/2-q,mt],{c:Vt.navy,face:[0,0,1]})}}let b=c-.34;for(let nt=0;nt<n;nt++){let D=(nt+.5)*a,Ft=-Math.sin(D)*(l-.1),kt=-Math.cos(D)*(l-.1),Qt=Math.PI/2-D;h.geo("flat").lathe([[[.37,0],[.37,.3],[.33,.32]],[[.33,.32],[.348,.37],[.33,.42],[.29,.46],[.27,.5]],[[.265,.5],[.262,b*.4],[.24,b]],[[.24,b],[.266,b+.03],[.25,b+.07],[.3,b+.2],[.35,b+.26]],[[.36,b+.26],[.36,c]]],14,{x:Ft,z:kt,a0:Qt-2.05,a1:Qt+2.05,c:(ht,Zt,St)=>dt(d,(.76+.24*Math.cos(St-Qt))*g(Zt[1]))})}let A=1/Math.cos(Math.PI/n),N=-Math.PI/2-a/2,U={a0:N,a1:N+Math.PI*2,sx:A,sz:A,flip:!0},F=[.76,.95,.82,.92,.74,1],z=i.ceiling==="plaster",I=i.ceiling==="night",B=i.ceiling==="gilt",C=yt("#e6b24f"),k=B?C:I?yt("#7287aa"):d;h.geo("flat").lathe([[[s,c],[s-.05,c]],[[s-.05,c],[s-.05,c+.2]],[[s-.05,c+.2],[s-.02,c+.2]],[[s-.02,c+.2],[s-.02,c+.48]],[[s-.02,c+.48],[s-.36,c+.5]],[[s-.36,c+.5],[s-.36,c+.58],[s-.44,c+.7],[s-.46,c+.8]]],n,{...U,c:(nt,D,Ft,kt)=>dt(kt===3||kt===5?k:d,F[kt]*(kt===5?.92+.08*nt/3:1))});let L=s-.14,O=s*it.oculusK,H=s*it.domeK*(i.low?.5:1),V=c+it.corniceH,$=nt=>[O+(L-O)*Math.cos(nt),V+H*Math.sin(nt)],st=nt=>2*nt*Math.tan(Math.PI/n),W=nt=>Math.hypot((L-O)*Math.sin(nt),H*Math.cos(nt)),tt=Math.max(3,Math.round(st(L)/1.05)),ft=[.09];for(let nt=0;nt<5;nt++){let D=ft[ft.length-1],Ft=D+st($(D)[0])/tt/W(D);if(Ft>1.34)break;ft.push(Ft)}let ut=ft[ft.length-1],K=[],gt=[];ft.forEach((nt,D)=>{K.push($(nt)),gt.push(D),D<ft.length-1&&(K.push($((nt+ft[D+1])/2)),gt.push(D+.5))});let Tt=[0,.3,.6,.85,1].map(nt=>$(ut+(Math.PI/2-ut)*nt)),xt=z?yt("#f7d098"):I?yt("#192a4b"):B?yt("#b77a26"):Vt.warm,ne=z?yt("#ffead0"):I?yt("#465e87"):B?yt("#ffe5a4"):Vt.cool;h.geo(z?"wall":"dome").lathe([[$(0),$(.045),$(.09)],K,Tt],n,{...U,uv:(nt,D,Ft)=>z?[D*tt,nt*.5]:Ft===1?[D*tt,gt[nt]]:[.04,.04],c:(nt,D,Ft,kt)=>{let Qt=gn((D[1]-V)/H,0,1);return i.low?dt(xt,Ui([[0,.7],[.5,.78],[1,.9]],Qt)):B&&kt===1?dt(C,nt%2?.91:1.17):dt(vn(xt,ne,Me(Qt)),Ui([[0,1],[.12,.9],[.55,.92],[1,1]],Qt))}});let Xt=V+H;h.geo("flat").lathe([[O,Xt],[O,Xt+.12],[O-.06,Xt+.12],[O-.06,Xt+.4]],n,{...U,c:nt=>dt(k,[.78,.86,.7,.98][nt])});let jt=h.geo("glow"),we=(O-.06)*A,ot=(O-.06)/1.5;for(let nt=0;nt<n;nt++){let D=N+nt*a,Ft=D+a,kt=[Math.cos(D)*we,Xt+.4,Math.sin(D)*we],Qt=[Math.cos(Ft)*we,Xt+.4,Math.sin(Ft)*we];jt.tri([0,Xt+.4,0],kt,Qt,{c:i.low?dt(yt("#ffd9a0"),.95):Vt.white,uv:[[.5,.5],[kt[0]/ot+.5,kt[2]/ot+.5],[Qt[0]/ot+.5,Qt[2]/ot+.5]],face:[0,-1,0]})}let Yt=[];for(let nt=0;nt<n;nt++)for(let D of[o,Ot,0,-Ot])Yt.push(Ut(nt*a,D,0,s));Yt.push(Yt[0]);let $t=[0,.18,.4,.62,.8,.92,1],ce=nt=>i.low?Ui([[0,.94],[.4,.9],[.8,.84],[1,is]],nt):Ui([[0,1.05],[.4,1],[.8,.9],[1,is]],nt);h.geo(T.material).net($t.map(nt=>Yt.map(D=>T.vertex([D[0]*nt,0,D[2]*nt],ce(nt)))),{face:pe});let Ct=h.geo("shade"),se=.002,le=(nt,D)=>[-Math.sin(D)*nt,se,-Math.cos(D)*nt];for(let nt=0;nt<n;nt++){let D=(nt-.5)*a,Ft=(nt+.5)*a,kt=ei("#5b4a3a",.55);Ct.quad(le(.8*s*A,D),le(.835*s*A,D),le(.835*s*A,Ft),le(.8*s*A,Ft),{c:kt,face:pe})}for(let nt=0;nt<40;nt++){let D=nt/40*Math.PI*2,Ft=(nt+1)/40*Math.PI*2,kt=ei("#1c2a4a",.6);Ct.quad(le(.128*s,D),le(.158*s,D),le(.158*s,Ft),le(.128*s,Ft),{c:kt,face:pe})}for(let nt of i.bays){let D=nt.wing?nt.wing.color:nt.kind==="rope"?"#6d7486":nt.kind==="entry"||nt.kind==="link"?"#1c2a4a":"#a89878",Ft=nt.wing?.72:.5,kt=.36*s,Qt=kt*Math.tan(Math.PI/n)*.5,ht=le(.19*s,nt.psi),Zt=le(.765*s,nt.psi),St=Ut(nt.psi,0,se,kt),Pt=Ut(nt.psi,-Qt,se,kt),P=Ut(nt.psi,Qt,se,kt);Ct.tri(ht,Pt,St,{c:ei(D,Ft),face:pe}),Ct.tri(Pt,Zt,St,{c:ei(D,Ft),face:pe}),Ct.tri(ht,St,P,{c:ei(D,Ft,.86),face:pe}),Ct.tri(St,Zt,P,{c:ei(D,Ft,.86),face:pe})}}function hy(i,t,e,n,s,r,o){let{R:l}=i,{own:c,rise:a,to:h}=t.link,u=l-.035,f=l+c,d=i.sub?i:t.link.area,g=d.wall?yt(d.wall):Vt.trim,x=vh(d.fin,g),m=L=>.8*(.84+.16*Me(L/2.2)),p=L=>is-.08*Me((L-l)/c),y=n(`pass:${i.sub?i.id+":in":h}`);if(y.link=d,!a||i.sub){x.passage(y,s,u,f,m,i.sub),r(y,t,l,f,p,d);return}let M=y;M.notwin=!0;let v=6,w=a/v,T=it.stairRun,_=T/v,b=l+it.stairLand,A=b+T,N=L=>a*gn((L-b)/T,0,1);for(let[L,O]of[[u,b],[b,A],[A,f]]){let H=(N(O)-N(L))/(O-L),V=new te().makeShear(0,0,0,0,0,-H).setPosition(0,N(L)-H*L,0);x.passage(M,s.clone().multiply(V),L,O,m,!1,f)}let{material:U,vertex:F}=o(d),z=M.geo("step:"+U),I=M.geo("flat",s),B=(L,O,H,V=0)=>[-Ot,-Ot+.14,0,Ot-.14,Ot].map($=>F(Ut(t.psi,$,O,L),H*(Math.abs($)===Ot?.85:1),V?Ut(t.psi,$,0,L+V):void 0)),C=Math.sign(a),k=Ut(t.psi,0,0,-C);for(let L=0;L<=v;L++){let O=L?b+_*(L-.5):l,H=L*w,V=L===v?f:b+_*(L+.5),$=L?C>0?.92:.63:p(O),st=L===v?p(V):C>0?.63:.92;if(z.net([B(O,H,$),B((O+V)/2,H,p((O+V)/2)+.055),B(V,H,st)],{face:pe}),L===v)break;let W=Math.min(H,H+w),tt=W+Math.abs(w),ft=[0,0,C];z.net([B(V,W,.57,-w),B(V,tt-.028,.43)],{face:k});let ut=-V+C*.012;I.quad([-Ot,tt-.028,-V],[Ot,tt-.028,-V],[Ot,tt,ut],[-Ot,tt,ut],{c:dt(Vt.brass,.8),face:ft}),I.quad([-Ot,tt,ut],[Ot,tt,ut],[Ot,tt+.002,-V-C*.032],[-Ot,tt+.002,-V-C*.032],{c:dt(Vt.brass,1.13),face:pe})}for(let L of[-1,1]){let O=[-L,0,0],H=L*(Ot-.037),V=(ut,K)=>[H,N(ut)+K,-ut];for(let[ut,K]of[[l,b],[b,A],[A,f]]){let gt=dt(x.ink,.68),Tt=dt(x.ink,.9);I.quad(V(ut,-.09),V(K,-.09),V(K,.15),V(ut,.15),{face:O,c:[gt,gt,Tt,Tt]}),I.quad(V(ut,.15),V(K,.15),[L*Ot,N(K)+.15,-K],[L*Ot,N(ut)+.15,-ut],{face:pe,c:Tt})}let $=M.geo("gloss",s),st=ue(Vt.brass,We),W=(ut,K=.13,gt=.92)=>[L*(Ot-K),N(ut)+gt,-ut],tt=b-.43,ft=A+.43;$.tube([W(tt,0),W(tt),W(b),W(A),W(ft),W(ft,0)],.034,9,st);for(let ut of[b-.12,(b+A)/2,A+.12])$.tube([W(ut,0,.77),W(ut,.13,.8),W(ut)],.018,7,st),$.ball(W(ut,.033,.77),.028,.062,.062,8,5,st)}}function uy(i,t,e,n){let s=i.geo("shade");for(let r=0;r<12;r++){let o=r/12*Math.PI*2,l=(r+1)/12*Math.PI*2;s.tri([t[0],.003,t[2]],[t[0]+Math.cos(o)*e,.003,t[2]+Math.sin(o)*e],[t[0]+Math.cos(l)*e,.003,t[2]+Math.sin(l)*e],{c:[Ie(n),Ie(1),Ie(1)],face:pe})}}function _l(i,t,e){let n=[0,0,e],s=(a,h,u=0)=>[a,h,t+u*e],r=(a,h,u,f,d,g=0)=>i.quad(s(a,h,g),s(u,h,g),s(u,f,g),s(a,f,g),{c:d,face:n});function o(a,h,u,f,d,g,x=0){let m=Math.hypot(u-a,f-h),p=(h-f)*d/m,y=(u-a)*d/m,M=x+d*.62;for(let v of[-1,1]){let w=dt(g,v>0?1.18:.73);i.quad(s(a+p*v,h+y*v,x),s(u+p*v,f+y*v,x),s(u,f,M),s(a,h,M),{c:w,face:n})}}function l(a,h,u,f,d,g,x,m){let p=y=>{let M=y*Math.PI/d,v=y%2?g:1;return s(a+u*v*Math.sin(M),h+f*v*Math.cos(M),m)};for(let y=0;y<2*d;y++)i.tri(p(y),p(y+1),s(a,h,m+Math.min(.04,u*.4)),{c:x[y%x.length],face:n})}function c(a,h,u,f,d){i.frame(s(a,h),[1,0,0],pe,n,u,f,[[0,.001],[.014,.026],[.035,.026],[.052,.001]],g=>dt(d,[.62,1.26,.88][g]))}return{p:s,face:n,rect:r,bar:o,jewel:l,rim:c}}function fy(i,t,e,n,s){let r=s==="oak",o=s==="bronze",l=s==="gilded",c=s==="opal",a=l||c,h=!r&&!o&&!a,[,,,u,f]=nr.find(([T])=>T===s)||nr[0],d=h?Vt.navy:yt(u),g=h?d:yt(f),x=c?yt("#bbe5df"):l?yt("#b66b29"):dt(d,1.25),m=[1.25,.75,1.04,.87].map(T=>dt(g,T)),p=["#f7f6ff","#75d7d2","#79aad8","#ddc7f5","#9becda","#fff6e8"].map(yt),y=i.geo("flat",e),M=Ot-.1,v=.035,w=gi(0).filter(T=>T[1]>=ke);for(let T of[1,-1]){let _=-n+v*T,b=_l(y,_,T);b.rect(-Ot,0,-M,ke,d),b.rect(M,0,Ot,ke,d),b.rect(-M,2.56,M,2.73,d);let A=(U,F,z)=>w.map(([I,B])=>({p:b.p(I*U/Ot,ke+(B-ke)*U/Ot,F),c:z}));if(y.net([A(Ot,0,d),A(Ot-.09,0,d)],{face:b.face}),!h){y.net([A(Ot-.016,.006,dt(g,.65)),A(Ot-.045,.03,dt(g,1.3)),A(Ot-.074,.006,g)],{face:b.face});for(let U of[-1,1])b.bar(U*(Ot-.045),0,U*(Ot-.045),ke,.029,g,.005);b.rect(-M,2.607,M,2.68,g,.01)}let N=h?4:r?6:o?8:12;for(let U=1;U<N;U++){let F=U*Math.PI/N,z=Math.cos(F),I=Math.sin(F),B=(C,k=0)=>[C*z-k*I,ke+C*I+k*z];if(b.bar(...B(h?.04:.17),...B(Ot-.06),h?.016:.022,g,.004),a&&U%2){let C=b.p(...B(1.27),.034),k=b.p(...B(.48),.034);for(let L of[-1,1]){let O=b.p(...B(.99,L*.155),.034);y.tri(k,C,O,{face:b.face,c:c?[p[1],p[0],p[L+3]]:m[L+1]})}}}b.bar(0,2.72,0,ke,.02,g,.01),h||(b.jewel(0,ke,.32,.32,12,.72,m,.035),b.jewel(0,ke,.14,.14,6,.98,c?p:[d,x],.08));for(let U of[-1,1]){let F=t(U<0?"door:L":"door:R"),z=F.geo("flat",e),{rect:I,bar:B,jewel:C,rim:k,p:L}=_l(z,_,T),O=U<0?-M:.07,H=U<0?-.07:M,V=(O+H)/2,$=(Tt,xt,ne,Xt)=>I(Tt,xt,ne,Xt,d);$(U<0?-.07:0,0,U<0?0:.07,2.56);let st=O+.1,W=H-.1,tt=.14,ft=.84;$(O,0,H,tt),$(O,ft,H,.98),$(O,tt,st,ft),$(W,tt,H,ft),I(st,tt,W,ft,x);let ut=O+.09,K=H-.09;if($(O,.98,ut,2.44),$(K,.98,H,2.44),$(O,2.44,H,2.56),h)$(V-.016,.98,V+.016,2.44),$(ut,1.7,V-.016,1.732),$(V+.016,1.7,K,1.732);else if(k(V,.49,W-st,.7,g),k(V,1.71,K-ut,1.46,g),B(U*.034,.03,U*.034,2.53,.021,g,.004),r){for(let Tt of[-1,1]){let xt=V+Tt*.25;k(xt,.49,.31,.51,d),C(xt,.49,.115,.214,4,.63,m,.01),B(V+Tt*.175,.98,V+Tt*.175,2.44,.025,d)}B(ut,2.12,K,2.12,.024,d,.018)}else if(o){for(let Tt of[-1,1]){for(let xt of[.98,2.44])B(V,xt,V+Tt*.525,1.71,.034,g,.004);for(let xt of[.226,.754])C(V+Tt*.42,xt,.048,.048,4,.92,m,.005)}C(V,.49,.36,.29,8,.53,m,.01),B(V,.98,V,2.44,.017,d,.03)}else{let Tt=c?8:12;for(let xt=0;xt<Tt;xt++){let ne=2*Math.PI*xt/Tt,Xt=Math.cos(ne),jt=Math.sin(ne),we=Math.min((K-V)/Math.abs(Xt),.73/Math.abs(jt));B(V+Xt*.12,1.71+jt*.12,V+Xt*we,1.71+jt*we,.022,g,.005)}C(V,1.71,.4,.58,Tt,.43,m,.026),C(V,1.71,.162,c?.276:.18,c?4:8,.86,c?p:[d,x],.07),C(V,.49,.445,.332,8,.51,m,.01),C(V,.49,.17,.14,4,.76,c?p:[d,x],.055);for(let xt of[.046,2.508])I(O,xt-.019,H,xt+.019,g,.01)}let gt=U*.109;if(F.geo("gloss",e).tube([L(gt,1.02),L(gt,1.05,.075),L(gt,1.33,.075),L(gt,1.36)],h?.014:.023,8,ue(o?g:Vt.brass,We)),T===1){let Tt=(xt,ne,Xt,jt,we)=>z.quad(L(xt,ne),L(Xt,jt),L(Xt,jt,-2*v),L(xt,ne,-2*v),{c:dt(d,.75),face:we});Tt(0,0,0,2.56,[-U,0,0]),Tt(ut,.98,ut,2.44,[1,0,0]),Tt(K,.98,K,2.44,[-1,0,0]),Tt(ut,.98,K,.98,pe),Tt(ut,2.44,K,2.44,[0,-1,0])}}}}function dy(i,t,e,n,s){let{style:r,w:o,hinge:l,arc:c,spring:a,top:h,gothic:u,imperial:f}=s,[,,,d,g]=nr.find(([T])=>T===r),x=i.geo("flat",e),m=yt(d),p=yt(g),y=yt("#d7aa52"),M=yt(u?"#3c3436":f?d:"#405854"),v=f?4.25:a-.14,w=[.72,1.19,.95,1.33].map(T=>dt(y,T));for(let T of[1,-1]){let _=-n+.035*T,b=_l(x,_,T),A=(z,I,B,C,k,L)=>x.box([z-B/2,I,-n-(T<0?k:0)],[z+B/2,I+C,-n+(T>0?k:0)],O=>dt(L,O[1]?.74+O[1]*.32:O[0]?.77:1)),N=(z,I,B)=>c(z).map(([C,k])=>({p:b.p(C,k,I),c:B})),U=(z,I,B,C)=>x.net([N(z,I,dt(C,.67)),N(z+B*.33,I+.05,dt(C,1.12)),N(z+B*.77,I+.05,C),N(z+B,I,dt(C,.68))],{face:b.face}),F=(z,I,B,C,k,L,O)=>{let H=V=>[z+B*Math.sin(V*Math.PI/12),I+C*Math.cos(V*Math.PI/12)];for(let V=0;V<24;V++)b.bar(...H(V),...H(V+1),L,k,O)};b.rect(-l,v,l,v+.14,M),b.rect(-l,v+.04,l,v+.09,y,.008);for(let z of[-1,1]){b.rect(z*l,0,z*o,a,M);let I=z*(o+.36);if(f){A(I,0,.61,h,.23,m);for(let B=-2;B<=2;B++)A(I+B*.1,.48,.025,h-.86,.25,B%2?dt(p,.76):p);for(let B of[0,h-.34])A(I,B,.74,.34,.31,m);for(let B of[.32,h-.39,h-.12])A(I,B,.71,.06,.33,p)}else{let B=u?3:1;for(let C=0;C<B;C++){let k=u?.084:.22,L=u?z*(o+.1+C*.18):I,O=u?dt(p,.92+.07*C):m;x.lathe([[k*1.3,.24],[k*1.32,.31],[k,.39],[k*.9,a-.33],[k*1.1,a-.29],[k,a-.24],[k*1.3,a-.13]],14,{x:L,z:b.p(0,0,.12)[2],c:(H,V,$)=>dt(O,(.84+.23*Math.sin($*T+.54))*(H===4?.84:1))})}for(let C of[0,a-.14])A(I,C,.72,C?.14:.25,.44,u?p:m);A(I,a-.16,.74,.038,.45,u?m:p)}}if(f){A(0,h,o*2+1.48,.43,.27,m);for(let z of[h,h+.33])A(0,z,o*2+1.5,.07,.35,p);for(let z=-8;z<=8;z++)b.jewel(z*.32,h+.2,.078,.078,4,.57,w,.25);for(let z=-7;z<=7;z++){let I=z*.27,B=v+.28+.4*(1-(I/l)**2);b.bar(I,v+.13,I,B,.024,M),b.jewel(I,B,.07,.15,4,.48,w,.02)}F(0,v+.49,.45,.45,y,.035,.04),b.jewel(0,v+.49,.42,.42,12,.58,w,.06),b.jewel(0,v+.49,.19,.19,8,.93,[m,dt(m,1.35)],.11)}else if(u){for(let I=0;I<3;I++)U(I*.18,.08,.18,I===1?dt(p,.76):p);U(-.1,0,.1,M);let z=a+1.02;F(0,z,.87,.87,M,.06,.012),F(0,z,.79,.79,y,.017,.04);for(let I=0;I<8;I++){let B=2*Math.PI*I/8,C=.55*Math.cos(B),k=z+.55*Math.sin(B);F(C,k,.21,.21,M,.024,.01),b.jewel(C,k,.19,.19,6,.82,(I%2?["#437eac","#71b8c5"]:["#843348","#c9615c"]).map(yt),.015)}b.jewel(0,z,.36,.36,8,.6,w,.03);for(let I of[-1,1])b.bar(I*.47,a,I*1.16,a+.78,.055,M),b.bar(I*1.16,a+.78,I*1.52,a,.055,M)}else{U(-.1,0,.1,M);let z=c(0),I=c(.43);for(let B=0;B<z.length-1;B++){let C=L=>b.p(...z[L],.12),k=L=>b.p(...I[L],.12);x.quad(C(B),C(B+1),k(B+1),k(B),{face:b.face,c:dt(m,B%2?1:.94)}),b.bar(...z[B],...I[B],.009,p,.125),B%2===0&&b.bar(0,a,...z[B],.035,M)}U(.41,.1,.12,m),U(.02,.12,.09,m),U(-.68,.01,.075,y),A(0,h-.02,.39,.61,.27,m),b.jewel(0,h+.25,.17,.17,8,.7,w,.25),b.jewel(0,a,.46,.46,16,.8,w,.044)}for(let z of[-1,1]){let I=t(z<0?"door:L":"door:R"),B=I.geo("flat",e),{p:C,bar:k,rect:L,rim:O,jewel:H}=_l(B,_,T),V=z*l/2,$=V-l/2+.14,st=V+l/2-.14,W=f?.68:u?1.05:1.24;L(V-l/2,0,V+l/2,W,M),L(V-l/2,W,$,v,M),L(st,W,V+l/2,v,M),L($,v-.14,st,v,M),O(V,(v+W-.14)/2,st-$,v-W-.14,y);let tt=f?3:2,ft=(st-$)/tt;for(let K=0;K<tt;K++){let gt=$+ft*(K+.5);O(gt,W/2,ft-.14,W-.32,y),H(gt,W/2,.17,f?.14:.28,u?4:8,.63,w,.01)}if(u)for(let K=0;K<3;K++){let gt=$+(K+.5)*(st-$)/3,Tt=(st-$)/6;for(let xt of[-Tt,Tt])k(gt+xt,v-.64,gt,v-.12,.03,p,.01),xt>0&&K<2&&k(gt+xt,W,gt+xt,v-.64,.034,p,.01);H(gt,v-.67,.135,.26,4,.66,[yt("#297489"),yt("#63b1ba")],.015),k(gt,W,gt,v-.43,.012,y)}else if(f){for(let K=1;K<8;K++){let gt=Mn($,st,K/8),Tt=v-.52+K%2*.12;k(gt,W,gt,Tt,.033,M),k(gt,W,gt,Tt,.012,y,.021),H(gt,Tt,.096,.21,4,.44,w,.03);for(let xt of[W+.29,v-.93])H(gt,xt,.064,.072,6,.89,w,.034)}for(let K of[W+.29,v-.93])k($,K,st,K,.036,y,.008);for(let K of[-1,1]){let gt=Tt=>[V+K*(.4+(.4-Tt*.33)*Math.cos(Tt*8+Math.PI)),2.14+(.85-Tt*.68)*Math.sin(Tt*8+Math.PI)];for(let Tt=0;Tt<24;Tt++)k(...gt(Tt/24),...gt((Tt+1)/24),.026,y,.047)}H(V,2.14,.24,.39,8,.5,w,.08)}else for(let K=1;K<4;K++){let gt=Mn($,st,K/4),Tt=Mn(W,v-.14,K/4);k(gt,W,gt,v-.14,.03,M),k($,Tt,st,Tt,.031,M);for(let xt=1;xt<4;xt++)H(gt,Mn(W,v-.14,xt/4),.06,.06,4,.72,w,.025)}let ut=z*.085;if(I.geo("gloss",e).tube([C(ut,1.08),C(ut,1.14,.1),C(ut,1.64,.1),C(ut,1.7)],.027,8,ue(y,We)),T===1)for(let[K,gt,Tt,xt]of[[0,0,v,-z],[$,W,v-.14,1],[st,W,v-.14,-1]])B.quad(C(K,gt),C(K,Tt),C(K,Tt,-.07),C(K,gt,-.07),{c:dt(M,.73),face:[xt,0,0]})}}}var py={warm:{sky:"#ffda98",room:[1.15,.76,.46],bounce:[.052,.018,.004]},dramatic:{sky:"#837676",room:[.26,.22,.22],bounce:[.008,.005,.006]},evening:{sky:"#7595e9",room:[.31,.43,.8],bounce:[.01,.015,.065]}},Oi=ue(Vt.brass,We),Sd=ue(yt("#945627"),We),Mh=yt("#fffcdb"),wd=yt("#ffc566"),vl=(i,t,e,n)=>i.clone().multiply(new te().makeTranslation(t,e,n));function Td(i,t,e,n,s){let r=py[t.mood];if(r){let o=yt(r.sky),l=Math.cos(t.psi),c=Math.sin(t.psi);for(let[a,{P:h,C:u}]of Object.entries(i.g))if(!(a==="shade"||a==="light"))for(let f=0;f<u.length;f+=3){let d=-h[f]*c-h[f+2]*l,g=Me(1+(d-t.r0)/it.neckMin);for(let x=0;x<3;x++){let m=u[f+x],p=a==="glow"?m*o[x]:m*r.room[x]+r.bounce[x];u[f+x]+=(p-m)*g}}}if(t.fixture==="sconces"){for(let o of["L","R"]){let l=o==="L"?-1:1,c=t.items.filter(a=>a.wall===o);o==="R"&&c.push({along:t.title.along,ow:t.title.w}),c.sort((a,h)=>a.along-h.along);for(let a=1;a<c.length;a++){let h=c[a-1],u=c[a],f=(h.along+h.ow/2+u.along-u.ow/2)/2;bd(i,vl(e,l*t.hw,2.7,-t.r0-f).multiply(new te().makeRotationY(-l*Math.PI/2)))}}for(let o of[-1,1])bd(i,vl(e,o*(t.hw-.7),2.7,-t.r1))}else if(t.fixture==="chandelier"){let o=Math.max(1,Math.round(t.L/7));for(let l=0;l<o;l++)my(i,vl(e,0,0,-t.r0-(l+.5)*t.L/o),n)}return r?s.map((o,l)=>o*r.room[l]+r.bounce[l]):s}function Ed(i,t,e,n,s,r,o){let l=vl(t,e,n,.002).multiply(new te().makeRotationX(Math.PI/2)),c=a=>Ie(a*o,a*o*.66,a*o*.29);wn(i.geo("radiance",l),0,0,0,[[0,c(1)],[.26,c(.67)],[.59,c(.23)],[1,c(0)]],16,s,r)}function bd(i,t){let e=i.geo("gloss",t);e.ball([0,-.09,.025],.12,.24,.055,10,5,Sd),e.ball([0,-.09,.052],.094,.2,.05,10,5,Oi),e.tube([[0,-.16,.08],[0,-.22,.2],[0,-.18,.32],[0,-.065,.32]],.026,6,Oi),e.lathe([[0,-.15],[.065,-.12],[.045,-.06],[.14,0],[.14,.028],[0,.028]],12,{z:.32,c:Oi}),i.geo("flat",t).lathe([[.13,.02],[.115,.16],[.098,.32],[0,.32]],12,{z:.32,c:n=>n===0?wd:Mh}),e.lathe([[.103,.31],[.103,.334],[.083,.334]],12,{z:.32,c:Oi}),Ed(i,t,0,.29,.65,1.14,.52)}function Ad(i,t,e){Ed(i,t,0,.14,e.ow*.57+.67,e.oh*.57+.75,.25)}function Rd(i,t,e){let n=Math.min(e.oh/2+.54,it.rail-.14-e.cy),s=Math.max(.13,e.w*.26),r=i.geo("gloss",t),o=ue(yt("#372b26"),We);r.box([-s-.11,n-.052,0],[s+.11,n+.052,.07],o);for(let l of[-s,s]){r.tube([[l,n,.05],[l,n,.44]],.024,6,Oi),r.tube([[l,n+.075,.48],[l,n-.16,.36]],.103,12,o,!0),r.tube([[l,n-.14,.37],[l,n-.18,.35]],.113,12,Oi),i.geo("flat",t).tube([[l,n-.16,.36],[l,n-.205,.338]],.101,12,Mh,!0);let c=[[0,0],[.12,.12],[.36,.31],[.6,.24],[1.2,0]];i.geo("radiance",t).net(c.map(([a,h])=>[-1,-.6,0,.6,1].map(u=>{let f=h*(1-u*u);return{p:[l+u*(.075+a*.76),n-.12-a,.002],c:Ie(f,f*.78,f*.44)}})),{face:[0,0,1]})}}function my(i,t,e){let n=i.geo("gloss",t),s=i.geo("flat",t),r=it.galH;n.box([-e.hw,r+.015,-.048],[e.hw,r+.085,.048],Sd),n.lathe([[0,3.89],[.23,4.01],[.32,4.1],[.33,4.15],[.14,4.19],[.07,4.32],[.115,4.46],[.06,4.57],[.18,4.78],[.18,4.82],[.04,4.87],[.022,r-.12],[.19,r-.04],[.19,r+.025],[0,r+.025]],16,{c:Oi});let o=[yt("#bad9ff"),Vt.white,Vt.warm,yt("#80a1c1"),Vt.white,yt("#c4efff")];function l(c,a,h,u){let f=[c,a,h],d=[c,a-u,h],g=x=>[c+u*.23*Math.cos(x*Math.PI/3),a-u*.31,h+u*.23*Math.sin(x*Math.PI/3)];for(let x=0;x<6;x++){let m=g(x),p=g(x+1);s.tri(f,p,m,{c:o[x]}),s.tri(d,m,p,{c:[Vt.white,o[(x+2)%6],o[(x+2)%6]]})}}l(0,3.95,0,.35);for(let c=0;c<8;c++){let a=(c+.5)*Math.PI/4,h=Math.cos(a),u=Math.sin(a),f=h*.77,d=u*.77,g=x=>x.map(([m,p])=>[m*h,p,m*u]);n.tube(g([[.27,4.12],[.46,4.05],[.63,4.06],[.75,4.15],[.77,4.28]]),.022,6,Oi),s.tube(g([[.15,4.8],[.25,4.55],[.38,4.37],[.57,4.28],[.77,4.28]]),.014,4,o[0]),n.lathe([[.03,4.22],[.116,4.28],[.116,4.31],[0,4.31]],10,{x:f,z:d,c:Oi}),s.lathe([[.049,4.31],[.049,4.46],[.032,4.49],[.052,4.55],[0,4.67]],8,{x:f,z:d,c:x=>x<2?Vt.parch:x===4?wd:Mh}),l(h*.62,4.06,u*.62,.23),l(h*.27,4.08,u*.27,.31),l(h*.38,4.38,u*.38,.15)}wn(i.geo("light",t),0,0,.007,[[0,Ie(.35,.27,.16)],[.9,Ie(.24,.17,.09)],[2.38,Ie(0)]],20)}var ee=(i,t=1)=>ue(yt(i),ti*t),Wt=(i,t=1)=>ue(yt(i),We*t),Re=(i,t=1,e=ee)=>n=>e(i,t*(n[1]>0?1.12:n[1]<0?.4:.78)),si=(i,t,e=1,n=ee)=>(s,r)=>n(i,e*(.62+.5*gn(r[1]/t,0,1))),Le=(i,t,e,n,s=0,r=0,o=0,l=1)=>i.clone().multiply(new te().compose(new J(t,e,n),new On().setFromEuler(new Fn(r,s,o,"YXZ")),new J(l,l,l))),xi=i=>{let t=i>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)},Ze="#c9a24a",ze="#e9e4d8",Ml="#b9b2a4",Id="#b5532a",Sh="#3b2a1c",Cd="#26262a",uo="#4a2f1e",lr="#6b4426",Qe=["#2f6b3a","#3f8f5a","#5f8a2f"],cr=(i,t,e,n=Id,s=ee)=>{i.lathe([[0,0],[t*.7,0],[t*.78,e*.08],[t,e*.88],[t*1.12,e*.9],[t*1.12,e],[t*.9,e]],14,{c:(r,o)=>s(n,o[1]>e*.86?1.15:.55+.6*o[1]/e)}),i.lathe([[t*.9,e*.95],[0,e*.95]],14,{c:ee(Sh)})},Ln=(i,t,e,n=ze,s=0,r=0)=>{let o=t/2;i.box([s-o-.025,0,r-o-.025],[s+o+.025,.07,r+o+.025],Re(n,.92)),i.box([s-o,.07,r-o],[s+o,e-.04,r+o],Re(n)),i.box([s-o-.02,e-.04,r-o-.02],[s+o+.02,e,r+o+.02],Re(n,1.05))},Ss=(i,t,e,n,s,r,o,l=1,c=0,a=0,h=0)=>i.clay(Le(i.m,a,t,h,e,0,n)).ball([c+s/2,0,0],s/2,.012,r/2,8,4,ee(o,l)),hn=(i,t,e,n,s=1,r=ee)=>i.tube(t,e,6,r(n,s),!0),bh=(i,t,e,n,s,r)=>{for(let o of[-1,1])for(let l of[-1,1])i.box([o*t-s,0,l*e-s],[o*t+s,n,l*e+s],r)},gy={bench(i){let t=i.t,e=.7,n=.23,s=t.gloss?i.gloss():i.clay(),r=t.gloss?Wt:ee,o=Re(t.wood||lr,1,r),l=t.top||"#1c2a4a";bh(s,e-.07,n-.06,.36,.035,o),s.box([-e,.33,-n],[e,.39,n],o);let c=i.clay();if(c.box([-e+.02,.39,-n+.02],[e-.02,t.plain?.49:.47,n-.02],a=>ee(l,a[1]>0?1.25:.7)),t.plain)for(let a of[-1,1])c.box([a*.235-.004,.39,-n+.02],[a*.235+.004,.492,n-.02],ee(l,.5));else for(let a=-2;a<=2;a++)c.ball([a*(e-.1)/2,.472,0],.018,.006,.018,6,2,ee(l,.55))},slab(i){let t=i.clay();for(let e of[-1,1])t.box([e*.46-.11,0,-.19],[e*.46+.11,.36,.19],Re(ze,.9)),t.box([e*.46-.13,0,-.21],[e*.46+.13,.05,.21],Re(ze,.85));t.box([-.7,.36,-.23],[.7,.46,.23],Re(ze,1.05)),t.box([-.68,.33,-.21],[.68,.36,.21],Re(ze,.7))},settee(i){let t=i.t,e=t.top||"#7a2a3a",n=i.clay(),s=.75,r=.27,o=l=>c=>ee(e,l*(c[1]>0?1.2:c[2]>0?.95:.7));bh(i.gloss(),s-.07,r-.06,.16,.022,Wt(t.leg||uo,.9)),n.box([-s,.16,-r],[s,.3,r],o(.8)),n.box([-s+.1,.3,-r+.12],[s-.1,.42,r],o(1)),n.box([-s,.3,-r],[s,.86,-r+.12],o(.95));for(let l of[-1,1])n.box([l*s-(l>0?.1:0),.3,-r+.12],[l*s+(l<0?.1:0),.58,r],o(.9));for(let l of[-1,1])n.ball([l*(s-.05),.58,.06],.055,.04,r-.07,8,4,ee(e,1.1));for(let l=-2;l<=2;l++)for(let c of[.56,.72])n.ball([l*.26,c,-r+.122],.016,.016,.006,6,2,ee(e,.5))},console(i){let t=i.clay(),e=Re(uo);bh(t,.58,.14,.78,.022,e),t.box([-.64,.78,-.19],[.64,.83,.19],e),t.box([-.6,.68,-.16],[.6,.78,.16],Re(uo,.8));for(let s of[-1,1])i.gloss().ball([s*.3,.73,.165],.016,.016,.01,6,3,Wt(Ze));i.gloss().lathe([[0,.83],[.06,.83],[.11,.93],[.12,1.02],[.07,1.14],[.045,1.2],[.06,1.24],[.045,1.24]],14,{x:-.3,c:(s,r)=>Wt("#2a52b8",.7+.5*(r[1]-.83))});let n=i.clay(Le(i.m,.32,.83,.01,.25));n.box([-.13,0,-.09],[.13,.035,.09],Re("#8a2a19")),n.box([-.11,.035,-.08],[.12,.065,.08],Re("#e6d8b8")),i.gloss().ball([.32,.935,.01],.04,.04,.04,10,6,Wt(Ze))},plinths(i){let t=i.clay();Ln(t,.26,.86,ze,-.45,0),Ln(t,.26,1.06,ze,0,-.02),Ln(t,.26,.7,ze,.45,0),i.gloss().ball([-.45,.86+.11,0],.11,.11,.11,14,8,Wt("#26386a",1.1)),i.clay().lathe([[.1,1.06],[.001,1.36]],14,{c:(e,n)=>ee("#b23a24",.8+.5*(n[1]-1.06))}),i.gloss(Le(i.m,.45,.7,0,.6)).box([-.08,0,-.08],[.08,.16,.08],Re(Ze,1,Wt))},bush(i){let t=i.clay(),e=xi(i.seed);cr(t,.24,.58),[[0,1,0,.36],[.14,.82,.1,.28],[-.13,.86,-.08,.27],[.05,1.24,-.06,.24],[-.08,.7,.14,.22],[.1,.72,-.15,.22]].forEach(([s,r,o,l],c)=>t.ball([s+(e()-.5)*.05,r,o+(e()-.5)*.05],l,l*.92,l,10,6,ee(Qe[(c+(i.seed&3))%3],.55+.25*(r-.6)+.15*e())))},fern(i){let t=xi(i.seed);cr(i.clay(),.2,.36,"#e6d8b8");for(let e=0;e<16;e++){let n=e*2.4+t()*.4,s=.15+e%4*.28;Ss(i,.36,n,s,.46+t()*.16,.13,Qe[e%3],.6+.4*t(),.02)}},palm(i){let t=xi(i.seed);cr(i.clay(),.22,.42,"#26386a"),hn(i.clay(),[[0,.4,0],[.02,.8,.01],[-.01,1.2,0],[.01,1.5,0]],e=>.04-.012*e,"#6b5a3a",.8);for(let e=0;e<9;e++){let n=e*.7+t()*.3,s=.75-e%3*.38;Ss(i,1.5,n,s,.5,.15,Qe[e%2],.75+.3*t(),0);let r=Math.cos(n)*Math.cos(s)*.48,o=-Math.sin(n)*Math.cos(s)*.48,l=1.5+Math.sin(s)*.48;Ss(i,l,n,s-.85,.42,.13,Qe[e%2],.6+.3*t(),-.02,r,o)}},flowers(i){let t=xi(i.seed),e=i.clay();Ln(e,.3,.72,ze),i.gloss().lathe([[0,.72],[.07,.72],[.1,.8],[.09,.92],[.055,1],[.07,1.04],[.05,1.04]],12,{c:(s,r)=>Wt("#e9ecf2",.8+.5*(r[1]-.72))});let n=["#a8455f","#e6d8b8","#c9781c","#a8455f","#7a3f8c"];for(let s=0;s<6;s++)e.ball([(t()-.5)*.2,1.1+t()*.08,(t()-.5)*.2],.1,.07,.1,8,4,ee(Qe[s%3],.6+.2*t()));for(let s=0;s<11;s++){let r=s*2.4,o=.05+s%4*.045;e.ball([Math.cos(r)*o,1.2+s%3*.055+t()*.03,Math.sin(r)*o],.055,.045,.055,8,4,ee(n[s%n.length],.9+.3*t()))}},topiary(i){let t=i.clay();cr(t,.22,.4,"#e6d8b8"),hn(t,[[0,.38,0],[0,1.3,0]],.022,"#5a4630",.8),t.ball([0,.78,0],.24,.23,.24,14,8,ee(Qe[0],.8)),t.ball([0,1.3,0],.17,.165,.17,12,7,ee(Qe[0],.95))},tree(i){let t=i.t,e=xi(i.seed),n=i.clay();cr(n,.26,.46,t.pot||Id),hn(n,[[0,.44,0],[.015,.8,0],[0,1.12,.01]],.028,"#5a4630",.8),[[0,1.42,0,.33],[.13,1.3,.08,.24],[-.12,1.32,-.1,.24],[.02,1.62,-.04,.22]].forEach(([o,l,c,a],h)=>n.ball([o,l,c],a,a*.95,a,12,7,ee(Qe[h%2],.65+.3*(l-1.2))));let r=i.gloss();for(let o=0;o<9;o++){let l=o*2.4+e(),c=1.22+o%5*.1,a=Math.sqrt(Math.max(.01,.33*.33-(c-1.42)*(c-1.42)))*.98+.01;r.ball([Math.cos(l)*a,c,Math.sin(l)*a],.04,.04,.04,8,5,Wt(t.fruit||"#e07a1c",1.1))}},lamp(i){i.gloss().lathe([[0,0],[.15,0],[.15,.025],[.03,.05],[.016,.1],[.016,1.34]],12,{c:Wt(Ze,.9)}),i.flat().lathe([[.2,1.3],[.12,1.62]],16,{c:(e,n)=>ue(yt("#ffe2b0"),n[1]>1.5?1:1.25)}),i.flat().lathe([[.12,1.62],[0,1.62]],16,{c:ue(yt("#ffe2b0"),.9)}),wn(i.light(),0,0,.004,[[0,[.3,.24,.13]],[.5,[.14,.11,.06]],[1.25,[0,0,0]]],18)},urn(i){let t=i.t,e=t.gold?Wt:ee,n=t.gold?"#d4a93c":Ml,s=t.gold?i.gloss():i.clay();i.clay().box([-.2,0,-.2],[.2,.34,.2],Re(t.gold?"#2b2d33":Ml,.9)),s.lathe([[0,.34],[.13,.34],[.13,.38],[.06,.44],[.05,.52],[.17,.62],[.25,.82],[.26,.96],[.2,1.04],[.17,1.1],[.24,1.16],[.24,1.19],[.16,1.19]],16,{c:(r,o)=>e(n,.6+.5*o[1])});for(let r of[-1,1])s.tube([[r*.24,.9,0],[r*.33,.96,0],[r*.33,1.06,0],[r*.2,1.08,0]],.018,6,e(n,.95))},amphora(i){let t=i.t,e=t.gloss?Wt:ee,n=t.body||"#b5532a",s=t.band||"#23252b",r=t.gloss?i.gloss():i.clay();for(let l=0;l<3;l++){let c=l*2.094+.5;hn(i.gloss(),[[Math.cos(c)*.2,0,Math.sin(c)*.2],[Math.cos(c)*.12,.34,Math.sin(c)*.12]],.012,Cd,.8,Wt)}i.gloss().tube(Array.from({length:13},(l,c)=>[Math.cos(c*Math.PI/6)*.125,.34,Math.sin(c*Math.PI/6)*.125]),.012,6,Wt(Cd,.8));let o=[[.01,.2],[.06,.26],[.17,.5],[.22,.72],[.21,.88],[.13,1],[.07,1.06],[.065,1.2],[.1,1.25],[.08,1.25]];r.lathe(o,16,{c:(l,c)=>e(c[1]>.6&&c[1]<.75||c[1]>1.02&&c[1]<1.1?s:n,.65+.45*c[1])});for(let l of[-1,1])r.tube([[l*.075,1.18,0],[l*.19,1.14,0],[l*.21,1,0],[l*.19,.9,0]],.016,6,e(n,1))},stones(i){let t=i.clay();t.box([-.24,0,-.24],[.24,.1,.24],Re("#2b2d33")),[[0,.3,0,.21,.2,.18,"#8d8a84"],[.02,.62,.01,.16,.13,.15,"#b9b2a4"],[-.01,.84,0,.11,.1,.1,"#6f6c68"],[.01,1,0,.07,.065,.07,"#d8d2c4"]].forEach(([e,n,s,r,o,l,c])=>t.ball([e,n,s],r,o,l,12,8,ee(c,.9)))},globe(i){let t=i.clay();for(let e=0;e<3;e++){let n=e*2.094;hn(t,[[Math.cos(n)*.25,0,Math.sin(n)*.25],[Math.cos(n)*.05,.6,Math.sin(n)*.05]],.02,uo)}t.lathe([[.07,.58],[.07,.64],[.02,.66],[.02,.74]],10,{c:ee(uo)}),i.gloss(Le(i.m,0,1,0,0,0,.4)).lathe(Array.from({length:13},(e,n)=>{let s=-Math.PI/2+n*Math.PI/12;return[Math.cos(s)*.25+1e-4,Math.sin(s)*.25]}),20,{c:(e,n,s)=>Wt(Math.sin(s*3+n[1]*9)+Math.sin(s*5-n[1]*14+1)>.55?"#7a8a4a":"#2f5a86",.9)}),i.gloss(Le(i.m,0,1,0,0,0,.4)).tube(Array.from({length:13},(e,n)=>{let s=-Math.PI/2+n*Math.PI/12;return[Math.cos(s)*.285,Math.sin(s)*.285,0]}),.012,6,Wt(Ze))},bust(i){let t=i.t,e=t.stone||ze,n=i.clay();Ln(n,.32,1,t.base||"#d8d2c4");let s=t.stone?Wt:ee,r=t.stone?i.gloss():n;r.lathe([[.1,1],[.1,1.04],[.07,1.07]],12,{c:s(e,.85)}),r.ball([0,1.16,0],.19,.11,.11,14,7,s(e,.95)),r.lathe([[.055,1.2],[.05,1.32]],10,{c:s(e,.9)}),r.ball([0,1.41,.01],.085,.11,.095,14,9,s(e,1.05)),r.ball([0,1.44,-.015],.09,.095,.095,12,6,s(e,.9),.1,1),r.ball([0,1.4,.098],.014,.03,.02,6,4,s(e,1.05))},ring(i){Ln(i.clay(),.3,.66,"#2b2d33");let t=Array.from({length:25},(e,n)=>{let s=n*Math.PI/12;return[Math.cos(s)*.27,1+Math.sin(s)*.27,0]});i.gloss(Le(i.m,0,0,0,.6)).tube(t,e=>.05+.018*Math.sin(e*Math.PI*2),10,e=>Wt("#8a5a2a",.9+.3*Math.sin(e*Math.PI)))},bigpalm(i){let t=i.clay();t.lathe([[0,0],[.5,0],[.52,.06],[.58,.56],[.62,.58],[.62,.66],[.54,.66]],20,{c:si(Ml,.66)}),t.lathe([[.54,.62],[0,.62]],20,{c:ee(Sh)});let e=xi(i.seed);hn(t,[[0,.6,0],[.04,1.3,.02],[-.02,2,0],[.02,2.6,0]],n=>.075-.025*n,"#6b5a3a",.8);for(let n=0;n<14;n++){let s=n*.9+e()*.3,r=.8-n%4*.33;Ss(i,2.6,s,r,.85,.24,Qe[n%2],.75+.3*e(),0);let o=Math.cos(s)*Math.cos(r)*.82,l=-Math.sin(s)*Math.cos(r)*.82,c=2.6+Math.sin(r)*.82;Ss(i,c,s,r-.8,.7,.2,Qe[n%2],.6+.3*e(),-.03,o,l)}for(let n=0;n<9;n++)Ss(i,.64,n*.7,.25+n%3*.2,.42,.14,Qe[(n+1)%3],.6+.3*e(),.1)},armillary(i){i.clay().lathe([[0,0],[.5,0],[.5,.08],[.4,.12],[.36,.7],[.44,.76],[.44,.84],[0,.84]],20,{c:si(ze,.84)}),i.gloss().lathe([[.1,.84],[.04,.9],[.025,1.05]],10,{c:Wt(Ze,.9)});let e=(n,s=24)=>Array.from({length:s+1},(r,o)=>{let l=o*Math.PI*2/s;return[Math.cos(l)*n,Math.sin(l)*n,0]});[[0,0,0,.5],[Math.PI/2,0,0,.5],[0,Math.PI/2,0,.5],[.5,.4,.41,.43],[1.3,.4,.41,.36]].forEach(([n,s,r,o])=>i.gloss(Le(i.m,0,1.6,0,n,s,r)).tube(e(o),.016,6,Wt(Ze))),i.gloss(Le(i.m,0,1.6,0,0,0,.41)).tube([[0,-.6,0],[0,.6,0]],.01,6,Wt(Ze,.9),!0),i.gloss().ball([0,1.6,0],.11,.11,.11,14,8,Wt("#2a52b8"))},fountain(i){let t=i.clay();t.lathe([[0,0],[1.12,0],[1.15,.05],[1.15,.36],[1.19,.4],[1.19,.47],[1.02,.47],[1,.3]],32,{c:si(ze,.47)}),i.gloss().lathe([[1,.38],[0,.38]],32,{c:(e,n)=>Wt("#2f6f8f",n[0]>.5?.75:1)}),t.lathe([[.2,.3],[.2,.44],[.13,.5],[.1,.9],[.14,.98],[.34,1.08],[.56,1.2],[.58,1.25],[.5,1.25],[.46,1.19]],24,{c:si(ze,1.25)}),i.gloss().lathe([[.46,1.21],[0,1.21]],24,{c:Wt("#2f6f8f",1.05)}),t.lathe([[.07,1.19],[.05,1.5],[.09,1.54],[.09,1.58],[.001,1.72]],12,{c:si(ze,1.7,1.05)});for(let e=0;e<4;e++){let n=e*Math.PI/2+.4;i.gloss().tube([[Math.cos(n)*.5,1.2,Math.sin(n)*.5],[Math.cos(n)*.62,.95,Math.sin(n)*.62],[Math.cos(n)*.68,.4,Math.sin(n)*.68]],s=>.012+.01*s,5,Wt("#9fc4d8",1.1))}},marbleurn(i){let t=i.clay(),e=si(ze,2);Ln(t,.85,.24),t.lathe([[.35,.24],[.36,.29],[.31,.36],[.27,.4],[.25,.99],[.28,1.05],[.35,1.1],[.35,1.17]],24,{c:e});for(let n=0;n<16;n++){let s=n*Math.PI/8,r=Math.cos(s),o=Math.sin(s);t.tube([[r*.271,.42,o*.271],[r*.252,.99,o*.252]],.014,5,ee("#bdb8ac",.88))}t.lathe([[0,1.17],[.18,1.17],[.19,1.25],[.13,1.31],[.25,1.4],[.34,1.56],[.31,1.69],[.21,1.79],[.19,1.88],[.24,1.94],[.19,1.94],[.17,1.89],[0,1.87]],24,{c:e});for(let n of[-1,1])t.tube([[n*.2,1.83,0],[n*.38,1.85,0],[n*.44,1.75,0],[n*.39,1.58,0],[n*.3,1.54,0]],.037,8,ee(ze,1.02))},orrery(i){let t=i.clay(),e=i.gloss(),n=1.36;t.lathe([[0,0],[.57,0],[.57,.09],[.47,.14],[.37,.21],[.32,.95],[.4,1.02],[.47,1.06],[.47,1.12],[0,1.12]],24,{c:si("#30323a",1.12,1.3)}),e.lathe([[0,1.12],[.41,1.12],[.41,1.16],[.12,1.16],[.05,1.19],[.05,n]],20,{c:Wt(Ze)}),e.ball([0,n+.12,0],.16,.16,.16,20,12,Wt("#e8b745"));let s=[[.34,.1,-.9,.047,"#be6a42"],[.53,-.08,1.2,.062,"#3d8194"],[.71,.15,2.9,.074,"#df9673"],[.85,-.22,.36,.092,"#e5bd6f"]];for(let[r,o,l,c,a]of s){let h=i.gloss(Le(i.m,0,n,0,0,o)),u=f=>[r*Math.cos(f),0,r*Math.sin(f)];h.tube(Array.from({length:33},(f,d)=>u(d*Math.PI/16)),.012,5,Wt(Ze)),h.tube([[0,0,0],u(l)],.015,6,Wt("#b58736"),!0),h.ball(u(l),c,c,c,12,6,Wt(a,1.1))}},crystalobelisk(i){Ln(i.clay(),1.05,.5,"#262c39"),i.gloss().lathe([[.4,.5],[.4,.548],[.34,.57],[0,.57]],24,{c:Wt("#9f8b71")});let t=[[0,0,.29,2.38],[-.29,.14,.13,1.49],[.28,-.13,.14,1.7]],e=["#8c9cd9","#a4dce8","#c7edeb","#74a5c5","#aec4f1","#7ca492"];for(let[n,s,r,o]of t){let l=i.gloss(),c=.57,a=o-.34,h=(u,f)=>[n+r*Math.cos(u*Math.PI/3),f,s+r*Math.sin(u*Math.PI/3)];for(let u=0;u<6;u++){let f=(u+.5)*Math.PI/3,d=[Math.cos(f),0,Math.sin(f)],g=Wt(e[u],1.12),x=Wt(e[(u+3)%e.length],.72);l.quad(h(u,c),h(u+1,c),h(u+1,a),h(u,a),{c:[x,x,g,g],face:d}),l.tri(h(u,a),h(u+1,a),[n+r*.12,o,s],{c:Wt(e[(u+1)%e.length],1.18),face:d})}}},easel(i){let t=i.clay(),e=ee(lr,.9);hn(t,[[-.26,0,.14],[-.03,1.72,-.04]],.02,lr,.9),hn(t,[[.26,0,.14],[.03,1.72,-.04]],.02,lr,.9),hn(t,[[0,0,-.26],[0,1.72,-.04]],.02,lr,.8);let n=i.clay(Le(i.m,0,.72,.1,0,-.13));n.box([-.3,-.03,-.01],[.3,0,.07],()=>e),n.box([-.27,0,0],[.27,.7,.03],r=>ee("#efe7d2",r[2]>0?1.1:.6));let s=i.flat(Le(i.m,0,.72,.1,0,-.13));[[-.12,.45,.1,"#2a52b8"],[.07,.38,.13,"#b23a24"],[-.02,.2,.09,"#e8b832"],[.13,.55,.06,"#3f8f5a"]].forEach(([r,o,l,c])=>s.ball([r,o,.031],l,l*.8,.002,12,3,ue(yt(c),.9)))},bonsai(i){let t=i.clay();Ln(t,.3,.7,"#3a2a22"),t.box([-.2,.7,-.13],[.2,.74,.13],Re("#1c2a4a",.8)),t.box([-.18,.74,-.11],[.18,.83,.11],Re("#26386a")),t.box([-.16,.825,-.09],[.16,.835,.09],()=>ee(Sh)),hn(t,[[-.04,.83,0],[-.08,.98,.02],[.03,1.1,-.02],[.1,1.22,.02],[.04,1.34,0]],e=>.035-.02*e,"#4a3626",.8),hn(t,[[0,1.06,0],[-.16,1.14,.04]],.014,"#4a3626",.8),[[.05,1.38,0,.19,.07],[-.2,1.17,.05,.14,.055],[.2,1.22,.02,.13,.05],[0,1.47,-.02,.11,.05]].forEach(([e,n,s,r,o],l)=>t.ball([e,n,s],r,o,r*.85,12,6,ee(Qe[l%2],.85)))},column(i){let t=i.clay();t.box([-.24,0,-.24],[.24,.09,.24],Re(ze,.9)),t.lathe([[.22,.09],[.24,.13],[.2,.18],[.21,.21],[.17,.25]],16,{c:si(ze,.3,1.1)}),t.lathe([[.165,.25],[.15,1.05],[.15,1.24]],16,{c:(e,n,s)=>ee(ze,(.7+.35*n[1])*(Math.cos(s*16)>.2?1:.8))}),t.lathe([[.15,1.24],[.08,1.3],[0,1.26]],16,{c:ee(ze,.8)}),i.clay(Le(i.m,.16,.13,.2,.5,0,1.4)).lathe([[0,0],[.13,0],[.13,.22],[0,.22]],12,{c:(e,n,s)=>ee(ze,Math.cos(s*16)>.2?.9:.72)})},lilies(i){let t=i.clay();t.lathe([[0,0],[.16,0],[.16,.05],[.08,.1],[.07,.4],[.2,.5],[.36,.6],[.37,.64],[.32,.64],[.3,.6]],20,{c:si(Ml,.64)}),i.gloss().lathe([[.3,.61],[0,.61]],20,{c:Wt("#3f7a7a")}),[[.12,.08,.1],[-.13,.02,.09],[0,-.15,.1],[-.02,.14,.07],[.17,-.1,.06]].forEach(([e,n,s])=>t.lathe([[s,.618],[0,.622]],10,{x:e,z:n,a0:.5,a1:Math.PI*2-.1,c:ee(Qe[1],.9)})),[[.12,.08],[-.13,.02],[0,-.15]].forEach(([e,n],s)=>{t.ball([e,.645,n],.045,.03,.045,8,4,ee(s===1?"#f2e6cc":"#d98aa0",1.1)),t.ball([e,.665,n],.018,.018,.018,6,3,ee("#e8b832",1.1))})},postercol(i){let t=i.clay(),e=["#b23a24","#e6d8b8","#26386a","#e8b832","#3f6b5a","#e6d8b8","#7a3f8c","#c9781c"];t.lathe([[0,0],[.3,0],[.3,.2],[.27,.24]],18,{c:si("#1f3d33",.24,1.2)}),t.lathe([[.265,.24],[.265,1.5]],24,{c:(n,s,r)=>{let o=Math.floor(r/(Math.PI*2)*8+.001)%8,l=r/(Math.PI*2)*8%1;return ee(l<.08||l>.92?"#1f3d33":e[o],.9)}});for(let n=0;n<4;n++)t.lathe([[.267,.86-.012],[.267,.86+.012]],24,{c:ee("#1f3d33",.9)});t.lathe([[.265,1.5],[.31,1.53],[.31,1.58],[.24,1.64],[.12,1.8],[.03,1.86],[.03,1.94],[.001,1.98]],18,{c:si("#1f3d33",1.98,.9)})},sunflowers(i){let t=xi(i.seed),e=i.clay();Ln(e,.3,.7,"#e6d8b8"),e.lathe([[0,.7],[.08,.7],[.13,.8],[.13,.92],[.09,1],[.1,1.03],[.08,1.03]],14,{c:(n,s)=>ee(s[1]<.86?"#c9781c":"#e8c060",.95)});for(let n=0;n<7;n++){let s=n*.9+t()*.3,r=.1+n%3*.06,o=1.22+n%4*.1,l=Math.cos(s)*r,c=Math.sin(s)*r;hn(e,[[l*.3,1,c*.3],[l,o,c]],.008,Qe[0],.7);let a=Le(i.m,l,o,c,-s+Math.PI/2,-.5-t()*.4);i.clay(a).ball([0,0,0],.095,.095,.012,12,4,ee(n%3?"#e8b832":"#d99a1c",1.1)),i.clay(a).ball([0,0,.012],.045,.045,.02,8,4,ee("#4a2f1e"))}for(let n=0;n<4;n++)Ss(i,1.08,n*1.6+.4,.2,.2,.1,Qe[0],.8,.04)},spheres(i){i.clay().box([-.3,0,-.3],[.3,.08,.3],Re("#23252b"));let t=i.gloss();[[-.06,.3,-.04,.22],[.16,.2,.14,.12],[-.16,.16,.17,.08],[.06,.62,-.02,.11],[.2,.13,-.16,.05]].forEach(([e,n,s,r],o)=>t.ball([e,n,s],r,r,r,16,10,Wt(o===3?"#e8c060":"#d4a93c",1.05)))},books(i){let t=xi(i.seed),e=["#8a2a19","#26386a","#3f6b5a","#c9781c","#7a3f8c","#1c2a4a","#b23a24","#e6d8b8"],n=0;for(let s=0;s<9;s++){let r=.07+t()*.05,o=.2-s*.008+t()*.03,l=.15-s*.004+t()*.02,c=i.clay(Le(i.m,(t()-.5)*.04,n,(t()-.5)*.04,(t()-.5)*.9));c.box([-o,0,-l],[o,r,l],Re(e[s%e.length])),c.box([-o+.012,.012,-l+.01],[o+.004,r-.012,l+.004],Re("#efe7d2",.9)),n+=r}i.gloss().lathe([[0,n],[.05,n],[.03,n+.02],[.012,n+.05],[.012,n+.13],[.03,n+.15],[.03,n+.17]],10,{c:Wt(Ze)}),i.flat().ball([0,n+.21,0],.014,.035,.014,6,4,ue(yt("#ffd98a"),1.3))},planet(i){i.gloss().lathe([[0,0],[.2,0],[.2,.03],[.04,.07],[.02,.14],[.02,.92],[.05,.96]],12,{c:Wt(Ze,.9)});let t=["#c9a36a","#e0c08a","#b5834a","#e6d0a0","#c9a36a","#a87a48","#e0c08a"],e=Le(i.m,0,1.2,0,.4,.42);i.clay(e).lathe(Array.from({length:15},(s,r)=>{let o=-Math.PI/2+r*Math.PI/14;return[Math.cos(o)*.23+1e-4,Math.sin(o)*.23]}),20,{c:s=>ee(t[Math.floor(s/2)%t.length],.95)});let n=i.clay(e);n.lathe([[.3,.004],[.44,.004]],28,{c:s=>ee(s?"#d8c8a0":"#a89878",.9)}),n.lathe([[.3,-.004],[.44,-.004]],28,{flip:!0,c:ee("#a89878",.7)})},branch(i){let t=xi(i.seed);Ln(i.clay(),.3,.6,"#efe7d2"),i.gloss().lathe([[0,.6],[.09,.6],[.14,.72],[.12,.9],[.05,1.04],[.04,1.14],[.055,1.16],[.04,1.16]],14,{c:Wt("#17181c",1.4)});let e=i.clay(),n=i.gloss();for(let s=0;s<4;s++){let r=s*1.7+t(),o=Math.cos(r),l=Math.sin(r),c=[o*.06,1.42,l*.06],a=[o*.2,1.68+t()*.1,l*.2],h=[o*.3+(t()-.5)*.1,1.95+t()*.12,l*.3];hn(e,[[0,1.12,0],c,a,h],f=>.012-.007*f,"#2a211b",.8);let u=[a[0]-l*.14,a[1]+.16,a[2]+o*.14];hn(e,[a,u],.005,"#2a211b",.8);for(let f of[h,u,[(a[0]+h[0])/2,(a[1]+h[1])/2,(a[2]+h[2])/2]])for(let d=0;d<2;d++)n.ball([f[0]+(t()-.5)*.04,f[1]+(t()-.5)*.04,f[2]+(t()-.5)*.04],.017,.017,.017,6,4,Wt("#b2241c",1.1))}},monstera(i){let t=xi(i.seed),e=i.clay();cr(e,.25,.44,"#efe7d2");for(let n=0;n<8;n++){let s=n*.85+t()*.3,r=.16+n%3*.1,o=.85+n%4*.2+t()*.08,l=Math.cos(s)*r,c=-Math.sin(s)*r;hn(e,[[l*.2,.42,c*.2],[l*.7,o*.7+.1,c*.7],[l,o,c]],.011,Qe[0],.7);let a=Le(i.m,l,o,c,s,.3*(t()-.5),.1+t()*.3);i.clay(a).ball([.19,0,0],.23,.012,.19,10,4,ee(Qe[n%2],.7+.35*t())),i.clay(a).tube([[0,.012,0],[.4,.012,0]],.006,4,ee(Qe[2],.9))}},candles(i){let t=i.gloss();t.lathe([[0,0],[.2,0],[.2,.03],[.09,.07],[.03,.12],[.022,.5],[.05,.55],[.022,.6],[.022,1.15],[.045,1.2],[.02,1.25],[.02,1.36],[.05,1.38],[.05,1.4]],12,{c:(n,s)=>Wt(Ze,.7+.3*s[1])});let e=(n,s,r)=>{t.lathe([[.016,r-.04],[.045,r],[.045,r+.015]],10,{x:n,z:s,c:Wt(Ze)}),i.clay().lathe([[.02,r],[.02,r+.2],[0,r+.2]],8,{x:n,z:s,c:ee("#efe7d2",1.05)}),i.flat().ball([n,r+.245,s],.013,.036,.013,6,4,ue(yt("#ffd98a"),1.35))};e(0,0,1.4);for(let n=0;n<4;n++){let s=n*Math.PI/2+.3,r=Math.cos(s),o=Math.sin(s);t.tube([[0,1.1,0],[r*.12,1.04,o*.12],[r*.22,1.1,o*.22],[r*.24,1.24,o*.24]],.012,6,Wt(Ze)),e(r*.24,o*.24,1.27)}wn(i.light(),0,0,.004,[[0,[.2,.15,.07]],[.5,[.1,.07,.03]],[1,[0,0,0]]],18)},blocks(i){i.clay(Le(i.m,0,0,0,.3)).box([-.22,0,-.22],[.22,.44,.22],Re("#b23a24",1.05)),i.clay(Le(i.m,.03,.44,-.02,-.25)).box([-.16,0,-.16],[.16,.32,.16],Re("#e8b832",1.05)),i.clay(Le(i.m,-.03,.76,.02,.7)).box([-.11,0,-.11],[.11,.22,.11],Re("#2a52b8",1.05)),i.clay(Le(i.m,.02,.98,0,.1)).box([-.2,0,-.03],[.2,.025,.03],Re("#17181c")),i.clay(Le(i.m,0,1.005,0,.5)).box([-.06,0,-.06],[.06,.12,.06],Re("#efe7d2",1.05))},mobile(i){let t=i.gloss(),e=Wt("#17181c",1.3);for(let s=0;s<3;s++){let r=s*2.094+.3;t.tube([[Math.cos(r)*.26,0,Math.sin(r)*.26],[Math.cos(r)*.05,.6,Math.sin(r)*.05],[0,1.1,0]],.014,6,e,!0)}t.tube([[0,1.1,0],[.02,1.5,0],[-.1,1.86,.02]],.01,6,e);let n=(s,r)=>{t.tube(s,.006,5,e);for(let[o,l,c,a,h,u]of r){let f=i.clay(Le(i.m,o,l,c,u,0,.25));f.lathe([[0,.004],[a,.004]],12,{flip:!0,c:ee(h,1.05)}),f.lathe([[0,-.004],[a,-.004]],12,{c:ee(h,.6)})}};n([[-.1,1.86,.02],[.12,1.92,-.1],[.3,1.8,-.22]],[[.3,1.79,-.22,.1,"#b23a24",.3]]),n([[-.1,1.86,.02],[-.24,1.8,.14],[-.32,1.62,.2]],[[-.32,1.61,.2,.075,"#e8b832",1.2]]),n([[-.24,1.8,.14],[-.1,1.66,.26],[.06,1.5,.3]],[[.06,1.49,.3,.06,"#2a52b8",2],[-.1,1.65,.26,.04,"#17181c",.8]])},camera(i){let t=i.clay();for(let s=0;s<3;s++){let r=s*2.094+Math.PI/2;hn(t,[[Math.cos(r)*.3,0,Math.sin(r)*.3],[Math.cos(r)*.03,1.18,Math.sin(r)*.03]],.018,lr,.9)}i.gloss().lathe([[.06,1.16],[.06,1.22]],10,{c:Wt(Ze,.9)});let e=i.clay(Le(i.m,0,1.22,0,.5));e.box([-.09,0,-.16],[.09,.26,.16],Re("#23252b",1.3)),e.box([-.095,.02,-.165],[.095,.035,.165],Re("#4a2f1e")),e.box([-.095,.225,-.165],[.095,.24,.165],Re("#4a2f1e"));let n=i.gloss(Le(i.m,0,1.22,0,.5,Math.PI/2));n.lathe([[.05,.16],[.05,.25],[.062,.25],[.062,.27],[.04,.27]],12,{y:0,z:-.13,c:Wt(Ze)}),n.lathe([[.04,.262],[0,.262]],12,{z:-.13,c:Wt("#1c2a4a",1.2)});for(let[s,r]of[[-.09,.36],[.1,.36]])i.clay(Le(i.m,0,1.22,0,.5,0,Math.PI/2)).lathe([[0,-.02],[.105,-.02],[.105,.02],[0,.02]],14,{x:r,y:0,z:s,c:ee("#23252b",1.4)});i.gloss(Le(i.m,0,1.22,0,.5)).tube([[.09,.12,.05],[.14,.12,.05],[.14,.06,.05]],.008,5,Wt(Ze))},obelisk(i){let t=i.clay(),e=Math.PI/4;t.box([-.24,0,-.24],[.24,.14,.24],Re("#c9a36a",.85)),t.lathe([[.235,.14],[.13,1.62]],4,{a0:e,a1:e+Math.PI*2,c:(n,s,r)=>ee("#d8b47a",(.7+.25*s[1])*(Math.cos(r-1.2)>0?1.1:.8))}),i.gloss().lathe([[.13,1.62],[.001,1.84]],4,{a0:e,a1:e+Math.PI*2,c:Wt("#d4a93c",1.1)});for(let n=0;n<4;n++)i.flat(Le(i.m,0,0,0,n*Math.PI/2)).box([-.02,.5+n*.07,.164-(.5+n*.07)*.05],[.02,.9+n*.05,.166-(.5+n*.07)*.05],()=>ue(yt("#8a6a3a"),.9))},goldensun(i){Ln(i.clay(),.46,.58,"#282831");let t=i.gloss(),e=1.04;t.lathe([[.1,.58],[.1,.62],[.032,.67],[.032,e]],12,{c:Wt(Ze)});let n=(s,r,o)=>[Math.cos(s)*r,e+Math.sin(s)*r,o];for(let s=0;s<14;s++){let r=s*Math.PI/7,o=n(r-.15,.17,0),l=n(r+.15,.17,0),c=n(r,s%2?.3:.37,0),a=n(r,.22,.038),h=[0,0,1],u=[0,0,-1];t.tri(o,c,a,{c:Wt("#ffe48b"),face:h}),t.tri(a,c,l,{c:Wt("#b67c22"),face:h}),t.tri(o,l,c,{c:Wt("#d5a542"),face:u})}t.ball([0,e,0],.192,.192,.058,28,12,Wt("#d6a33c")),t.tube(Array.from({length:33},(s,r)=>n(r*Math.PI/16,.15,.041)),.007,6,Wt("#ffe48b"))},diamond(i){Ln(i.clay(),.49,.65,"#3b4252");let t=i.gloss();t.lathe([[.13,.65],[.145,.68],[.13,.71],[.058,.78]],16,{c:Wt("#abb5c9")});let e=["#b4e3fb","#6d9bc7","#e2f7fe","#91bade","#d3e9fe","#80c8e2","#f2fbff","#9ab8de"],n=(s,r,o)=>[Math.cos(s*Math.PI/4)*r,o,Math.sin(s*Math.PI/4)*r];for(let s=0;s<e.length;s++){let r=(s+.5)*Math.PI/4,o=[Math.cos(r),0,Math.sin(r)],l=n(s,.36,1.22),c=n(s+1,.36,1.22),a=n(s+.5,.22,1.49),h=n(s-.5,.22,1.49),u=e[s],f=e[(s+3)%e.length];t.tri([0,.78,0],l,c,{c:Wt(u,.88),face:o}),t.tri(l,c,a,{c:Wt(f),face:o}),t.tri(h,l,a,{c:Wt(u),face:o}),t.tri(h,a,[0,1.49,0],{c:Wt("#daedff",.87),face:pe})}}},xy={bench:[.84,.39],slab:[.84,.39],settee:[.9,.42],console:[.76,.3],plinths:[.75,.28],bigpalm:[.9,.9],armillary:[.78,.78],fountain:[1.45,1.45],marbleurn:[.76,.76],orrery:[.79,.79],crystalobelisk:[.85,.85]};function bl(i,t,e,n=1,s=!0){let r=gy[e.m];if(!r)return;let o=c=>a=>{let h=a||t,u=new Proxy({},{get:(f,d)=>d==="m"?h:(...g)=>{let x=i.geo(c,h),m=x[d](...g);return m===x?u:m}});return u},l={m:t,t:e.t||{},seed:n,clay:o("clay"),gloss:o("gloss"),flat:o("flat"),light:o("light")};if(s){let[c,a]=xy[e.m]||[.42,.42];wn(i.geo("shade",t),0,0,.003,[[0,ei("#3b2a1c",.55)],[1,[1,1,1]]],14,c,a)}r(l)}var Pd=(i,t,e,n=0)=>(i?i.clone():new te).multiply(new te().makeRotationY(n).setPosition(t,0,e)),yy={runner(i,t,e,n){let s=Math.min(e-Math.abs(i),n-Math.abs(t));if(s<.05)return"c";if(s<.17)return"b";if(s<.21)return"c";let r=Math.abs(((i/.36+.5)%1+1)%1-.5),o=Math.abs(((t/.36+.5)%1+1)%1-.5);return r+o<.17?"b":"a"},kilim(i,t,e,n){if(Math.min(e-Math.abs(i),n-Math.abs(t))<.06)return"c";let r=Math.abs((i/.5%1+1)%1-.5)*2,o=Math.floor((t+n+.2*r)/.26);return["a","b","c","b","d","b","e","b"][(o%8+8)%8]},persian(i,t,e,n){let s=Math.abs(i),r=Math.abs(t),o=Math.min(e-s,n-r);if(o<.05)return"d";if(o<.3){let u=Math.abs(((i+t)/.24%1+1)%1-.5),f=Math.abs(((i-t)/.24%1+1)%1-.5);return u<.13&&f<.13?"b":"c"}if(o<.35)return"d";let l=s/(e*.62)+r/(n*.52);if(l<.3)return"b";if(l<.5)return"c";if(l<.68)return"d";if(l<.76)return"b";let c=(e-.35-s)/(e*.5)+(n-.35-r)/(n*.34);if(c<.45)return"c";if(c<.54)return"d";let a=Math.abs(((i/.3+.5)%1+1)%1-.5),h=Math.abs(((t/.3+.5)%1+1)%1-.5);return a+h<.12?"d":"a"}},Ld=(i,t)=>i.m==="runner"?[.62,gn((t-3.4)/2,1.2,2.7)]:[1.05,gn((t-3.6)/2,1.2,1.95)];function Nd(i,t,e,n,s,r,o,l=.004,c=.82){let a=yy[e.m];if(!a)return;let h=i.geo("rug",t),u=.04,f={};for(let x of Object.keys(e.t||{}))f[x]=ue(yt(e.t[x]),c);let d=Math.round(2*r/u),g=Math.round(2*o/u);for(let x=0;x<g;x++){let m=-o+x*u,p=m+u/2,y=0,M=a(-r+u/2,p,r,o);for(let v=1;v<=d;v++){let w=v<d?a(-r+(v+.5)*u,p,r,o):null;if(w===M)continue;let T=-r+y*u,_=-r+v*u;h.quad([n+T,l,s+m+u],[n+_,l,s+m+u],[n+_,l,s+m],[n+T,l,s+m],{c:f[M]||[1,1,1],face:pe}),y=v,M=w}}for(let x of[-1,1])h.quad([n-r,l-.001,s+x*o+(x>0?.07:0)],[n+r,l-.001,s+x*o+(x>0?.07:0)],[n+r,l-.001,s+x*o-(x<0?.07:0)],[n-r,l-.001,s+x*o-(x<0?.07:0)],{c:ue(yt("#e6d8b8"),.7),face:pe})}var Dd=.8,fo=.05,ws={hw:1.1,end:1.5,up:.2},Ud=yt("#3b2a1c"),ri={w:.4,h:.4*128/384,y:1.22,gap:.14},_y=it.titleW*480/640,Sl=(i,t,e)=>i.map((n,s)=>ue(yt(n),t[s]*e)),vy=[{bucket:"clay",profile:[[0,.012],[0,.03],[.012,.034],[.048,.034],[.06,.028],[.06,0]],cols:Sl(["#2b241f","#2b241f","#2b241f","#2b241f","#2b241f"],[.7,1.2,1,.9,.6],ti)},{bucket:"clay",profile:[[0,.012],[0,.026],[.014,.04],[.036,.046],[.07,.04],[.084,.03],[.092,.022],[.092,0]],cols:Sl(["#5a3a20","#7d5230","#6b4426","#7d5230","#6b4426","#5a3a20","#5a3a20"],[.6,1.12,1,1.05,.92,.8,.6],ti)},{bucket:"gloss",profile:[[0,.012],[0,.024],[.012,.034],[.03,.03],[.045,.05],[.075,.058],[.095,.046],[.105,.03],[.105,0]],cols:Sl(["#aeb3bb","#e3e5e8","#aeb3bb","#c9ccd2","#e3e5e8","#c9ccd2","#aeb3bb","#aeb3bb"],[.6,1.1,.8,1,1.08,.95,.85,.6],We)},{bucket:"gloss",profile:[[0,.012],[0,.03],[.016,.044],[.034,.038],[.05,.066],[.082,.078],[.104,.066],[.118,.046],[.128,.03],[.128,0]],cols:Sl(["#b8872a","#f0c95a","#b8872a","#d9a938","#f0c95a","#d9a938","#d9a938","#b8872a","#b8872a"],[.6,1.1,.78,1,1.1,1,.9,.8,.6],We)}];function wh(i,t,e,n,s,r,o=5){let[l,c,a,h]=e,[u,f,d,g]=n,x=[[a,h,d,g],[l,h,u,g],[l,c,u,f],[a,c,d,f]],m=s.map(([p,y])=>{let M=[];return x.forEach(([v,w,T,_],b)=>{for(let A=0;A<=o;A++){let N=(b+A/o)*Math.PI/2,U=v+Math.cos(N)*p*T,F=w+Math.sin(N)*p*_;M.push({p:[U,F,t],c:r(y,gn((F-c)/(h-c),0,1))})}}),M.push(M[0]),M});i.net(m,{face:[0,0,1]})}function Od(i,t,e,n,s,r){let o=(h,u)=>[h,t,-u],l=[0,-1,0],c=[s,s,r,r],a=(...h)=>i.quad(...h,{c,face:l,uv:h.map(([u,,f])=>[u/Ee,-f/Ee])});a(o(e[0],e[1]),o(e[2],e[1]),o(n[2],n[1]),o(n[0],n[1])),a(o(e[2],e[1]),o(e[2],e[3]),o(n[2],n[3]),o(n[2],n[1])),a(o(e[2],e[3]),o(e[0],e[3]),o(n[0],n[3]),o(n[2],n[3])),a(o(e[0],e[3]),o(e[0],e[1]),o(n[0],n[1]),o(n[0],n[3]))}function My(i,t,e,n,s){let r=(x,m)=>[x,t,-m],o=[0,-1,0],[l,c,a,h]=e,[u,f,d,g]=n;for(let[x,m,p,y]of[[l,c,u,h],[d,c,a,h],[u,c,d,f],[u,g,d,h]]){let M=Math.max(1,Math.round((p-x)/.72)),v=Math.max(1,Math.round((y-m)/.72));i.quad(r(x,m),r(p,m),r(p,y),r(x,y),{c:s,face:o,uv:[[0,0],[M,0],[M,v],[0,v]]})}}function by(i,[t,e,n,s],r,o){let l=[0];if(o!=="E"){let h=r.items.filter(u=>u.wall===o).map(u=>{let f=u.d?ri.gap+ri.w:0;return[u.along-u.ow/2-(o==="R"?f:0),u.along+u.ow/2+(o==="L"?f:0)]});o==="R"&&h.push([r.title.along-r.title.w/2,r.title.along+r.title.w/2]),h.sort((u,f)=>u[0]-f[0]);for(let u=1;u<h.length;u++)l.push((h[u-1][1]+h[u][0])/2)}l.push(n);let c=[[0,0],[.016,.016],[.026,.018],[.035,.011],[.052,.028],[.08,.028],[.096,0]],a=["#391d13","#b97443","#4b2415","#96512c","#63321e","#361d14"].map(yt);for(let h=1;h<l.length;h++){let u=(l[h-1]+l[h])/2,f=l[h]-l[h-1]-.32,d=(g,x)=>i.frame([t[0]+u*e[0],(g+x)/2,t[2]+u*e[2]],e,pe,s,f,x-g,c,m=>a[m]);d(.29,.38),d(.59,it.rail-.22)}}function Fd(i,t,e,n){let{r0:s}=i,{r1:r,L:o,hw:l,psi:c}=t,a=xl(c),h=ar[t.fin],u=h?t.fin:"wall",f=yt(h?.color||t.color),d=(L,O)=>h?[L/h.w,O/h.h]:[L/Ee,O/Ee],g=h&&u!=="marble"?1.1:1,x=L=>Ui([[0,.52],[.5,.7],[1.4,.93],[2.2,1],[3.6,.96],[it.rail,.84]],L),m=(L,O)=>1-.16*Me(1-Math.min(L,O-L)/.9),p=t.fin==="limewash",y=p?zn(0,it.rail,.24):[0,.5,1.4,2.2,3.6,it.rail],M={L:[[-l,0,-s],[0,0,-1],o,[1,0,0]],R:[[l,0,-s],[0,0,-1],o,[-1,0,0]],E:[[-l,0,-r],[1,0,0],2*l,[0,0,1]],D:[[-l,0,-s],[1,0,0],2*l,[0,0,-1]]};for(let L of["L","R","E"]){let[O,H,V,$]=M[L],st=(W,tt)=>{let ft=x(tt)*m(W,V);if(!p)return dt(f,ft*g);let ut=.5+.22*Math.sin(W*2.8+Math.sin(tt*3.7))+.18*Math.sin(tt*5.1-W*1.2)+.09*Math.sin(W*7.7+tt*8.3);return dt(vn(f,Vt.trim,ut*.16),ft*(.87+ut*.19))};e.geo(u,a).grid(O,H,pe,zn(0,V,p?.24:1),y,(W,tt)=>({c:st(W,tt),uv:d(W,tt)}),$)}vs(e.geo(u,a),{d:s,uv:d,x0:-l,x1:l,y1:it.rail,face:-1,col:(L,O)=>dt(f,x(O)*m(L+l,2*l)*.94*g)}),bs(e.geo("wall",a),{d:s,w:.2,proud:.035,face:-1,col:(L,O)=>dt(Vt.trim,.8+.1*Me(O/4.4))});let v=(L,O,H,V)=>Sn(e.geo("flat",a),L,O,H,V,0,.14,.02,dt(Ud,.9),dt(Ud,1.25));for(let L of["L","R","E"])v(M[L][0],M[L][1],M[L][2],M[L][3]);if(v([-l,0,-s],[1,0,0],l-Ot-.2,[0,0,-1]),v([Ot+.2,0,-s],[1,0,0],l-Ot-.2,[0,0,-1]),h){let L=e.geo("flat",a),O=yt("#c59b58"),H=yt("#f3d595");for(let V of["L","R","E"]){let[$,st,W,tt]=M[V];u==="walnut"&&by(L,M[V],t,V),Sn(L,$,st,W,tt,it.rail-.065,it.rail-.035,.025,O,H),Sn(L,$,st,W,tt,.14,.16,.02,dt(O,.8),O)}}else if(t.fin==="panel"){let L=yt("#e6d8b8"),O=it.dado;for(let H of["L","R","E"]){let[V,$,st,W]=M[H],tt=e.geo("flat",a);Sn(tt,V,$,st,W,.14,O,.012,dt(L,.72),dt(L,.86)),Sn(tt,V,$,st,W,O,O+.05,.03,dt(L,.8),dt(L,.98));let ft=Math.max(1,Math.round(st/.95)),ut=st/ft;for(let K=0;K<ft;K++)Sn(tt,[V[0]+$[0]*(K*ut+.09),0,V[2]+$[2]*(K*ut+.09)],$,ut-.18,W,.25,O-.1,.024,dt(L,.8),dt(L,.95))}}else if(t.fin==="stripe"){let L=[.74,.74,.74],O=.16;for(let H of["L","R","E"]){let[V,$,st,W]=M[H],tt=e.geo("shade",a),ft=Math.max(1,Math.round(st/(O*2))),ut=st/ft;for(let K=0;K<ft;K++){let gt=K*ut+ut*.25,Tt=gt+ut*.5,xt=(ne,Xt)=>[V[0]+$[0]*ne+W[0]*.003,Xt,V[2]+$[2]*ne+W[2]*.003];tt.quad(xt(gt,.14),xt(Tt,.14),xt(Tt,it.rail),xt(gt,it.rail),{c:L,face:W})}}}else if(t.fin==="tile"){let O=it.dado,H=4,V=(O-.14)/H,$=.011,st=dt(vn(f,Vt.trim,.38),.78);for(let W of["L","R","E"]){let[tt,ft,ut,K]=M[W],gt=e.geo("gloss",a);Sn(e.geo("flat",a),tt,ft,ut,K,.14,O,.005,st,st);let Tt=Math.max(1,Math.round(ut/.32)),xt=ut/Tt,ne=(Xt,jt)=>[tt[0]+ft[0]*Xt+K[0]*.012,jt,tt[2]+ft[2]*Xt+K[2]*.012];for(let Xt=0;Xt<H;Xt++){let jt=.14+Xt*V+$,we=jt+V-2*$;for(let ot=0;ot<Tt;ot++){let Yt=ot*xt+$,$t=Yt+xt-2*$,ce=.85+.08*Math.sin(ot*2.7+Xt*3.1),Ct=dt(f,ce),se=vn(Ct,Vt.trim,.2);gt.quad(ne(Yt,jt),ne($t,jt),ne($t,we),ne(Yt,we),{c:[Ct,Ct,se,se].map(le=>ue(le,We)),face:K})}}Sn(gt,tt,ft,ut,K,O,O+.04,.022,ue(dt(f,.74),We),ue(vn(f,Vt.trim,.28),We))}}let w=t.ceiling==="plaster"?yt("#ffe6b7"):t.ceiling==="night"?yt("#293d63"):Vt.trim,T=[[0,it.rail,.55],[fo,it.rail,.55],[fo,it.rail,.93],[fo,it.rail+.1,.96]];for(let L=0;L<=7;L++){let O=L/7*Math.PI/2;T.push([fo+Dd*(1-Math.cos(O)),it.rail+.1+(it.galH-it.rail-.1)*Math.sin(O),.9+.06*Math.sin(O*2)-.06*Me(L/7)])}for(let L of["L","R","E","D"]){let[O,H,V,$]=M[L],st=T.map(([W,tt,ft])=>[W,V-W].map(ut=>({p:[O[0]+H[0]*ut+$[0]*W,tt,O[2]+H[2]*ut+$[2]*W],c:dt(tt>it.rail?w:Vt.trim,ft)})));e.geo("flat",a).net(st,{face:[0,-1,0]})}let _=fo+Dd,b=[-(l-_),s+_,l-_,r-_],A=[-ws.hw,s+ws.end,ws.hw,r-ws.end],N=it.galH,U=it.galH+ws.up;if(Od(e.geo(t.ceiling==="plaster"?"wall":"flat",a),N,b,A,dt(w,.84),dt(w,.97)),t.ceiling==="gilt"){My(e.geo("dome",a),N-.008,b,A,yt("#e7d8af"));let L=A.map((H,V)=>H+(V<2?-.045:.045)),O=yt("#c6a05a");Od(e.geo("flat",a),N-.016,L,A,dt(O,.82),dt(O,1.03))}{let L=e.geo("flat",a),O=[dt(Vt.warm,.9),dt(Vt.warm,.9),dt(Vt.warm,1),dt(Vt.warm,1)],H=($,st,W)=>[$,W,-st];L.quad(H(A[0],A[1],N),H(A[0],A[3],N),H(A[0],A[3],U),H(A[0],A[1],U),{c:O,face:[1,0,0]}),L.quad(H(A[2],A[1],N),H(A[2],A[3],N),H(A[2],A[3],U),H(A[2],A[1],U),{c:O,face:[-1,0,0]}),L.quad(H(A[0],A[1],N),H(A[2],A[1],N),H(A[2],A[1],U),H(A[0],A[1],U),{c:O,face:[0,0,-1]}),L.quad(H(A[0],A[3],N),H(A[2],A[3],N),H(A[2],A[3],U),H(A[0],A[3],U),{c:O,face:[0,0,1]});let V=Math.max(2,Math.round((A[3]-A[1])/ws.hw));e.geo("glow",a).quad(H(A[0],A[1],U),H(A[2],A[1],U),H(A[2],A[3],U),H(A[0],A[3],U),{uv:[[0,0],[2,0],[2,V],[0,V]],c:Vt.white,face:[0,-1,0]})}let F=L=>Ui([[0,1],[1.4,.97],[1.9,.9],[l,.74]],Math.abs(L)),z=L=>1-.2*Me(1-Math.min(L-s,r-L)/1),I=[-l,-1.9,-Ot,0,Ot,1.9,l];if(t.floor==="stone")e.geo("stone",a).net(zn(s,r,1.2).map(L=>I.map(O=>({p:[O,0,-L],uv:[O/rr,L/rr],c:dt(Vt.white,F(O)*z(L)*.98)}))),{face:pe});else if(t.floor==="check"){let O=2*l/6,H=e.geo("stone",a),V=Math.max(1,Math.round(o/O)),$=o/V;for(let st=0;st<V;st++)for(let W=0;W<6;W++){let tt=-l+W*O,ft=s+st*$,ut=(W+st)%2?.42:1.04,K=(gt,Tt)=>({p:[gt,0,-Tt],uv:[gt/rr*.5,Tt/rr*.5],c:dt(Vt.white,F(gt)*z(Tt)*ut)});H.net([[K(tt,ft),K(tt+O,ft)],[K(tt,ft+$),K(tt+O,ft+$)]],{face:pe})}}else{let{material:L,uv:O,tone:H}=gl(t.floor),V=zn(s,r,1.2).map($=>I.map(st=>({p:[st,0,-$],uv:O(st,L==="oak"?$:$-s),c:dt(H,F(st)*z($))})));e.geo(L,a).net(V,{face:pe})}{let L=e.geo("shade",a),O=ei("#3b2a1c",.7),H=.002;L.quad([-Ot,H,-(s-.05)],[Ot,H,-(s-.05)],[Ot,H,-(s+.05)],[-Ot,H,-(s+.05)],{c:O,face:pe})}let B=Td(e,t,a,ws,f);for(let L of t.items)Ty(e,L,B,n);let C=i.fx&&i.fx.room===t.id&&n.fx?i.fx.slot:null,k=L=>n.fx&&(i.deco===t.id||C===L)?n.fx(L):e;for(let L of t.pieces||[])bl(k(L.slot),Pd(a,L.lx,-L.d,L.ry),L.p,L.seed);if(t.rug){let[L,O]=Ld(t.rug,o);Nd(k("rug"),a,t.rug,0,-(s+o/2),L,O)}{let L=t.x,O=t.title,H=lh(O.yaw),V=[Math.sin(O.yaw),0,Math.cos(O.yaw)],$=.2126*B[0]+.7152*B[1]+.0722*B[2],st=L.first?["Every great artist started somewhere"]:[L.who&&L.who!==(L.long||L.name)?L.who:null,L.when],[W,tt,ft,ut]=n.sheets.title.add(fd(L.long||L.name,st,"#ffffff",t.font)),K=$>.24?Vt.navy:Vt.parch,gt=O.w,Tt=_y,xt=(ne,Xt)=>[O.pos[0]+H[0]*ne+V[0]*.004,O.pos[1]+Xt,O.pos[2]+H[2]*ne+V[2]*.004];e.geo("title").quad(xt(-gt/2,-Tt/2),xt(gt/2,-Tt/2),xt(gt/2,Tt/2),xt(-gt/2,Tt/2),{uv:[[W,tt],[ft,tt],[ft,ut],[W,ut]],c:K,face:V})}}var Th=i=>new te().makeBasis(new J(...i.right),new J(0,1,0),new J(...i.nrm)).setPosition(i.pos[0],i.pos[1],i.pos[2]),Sy=[1,0,0],wl=[0,0,1],wy=[0,0,0];function Ty(i,t,e,n){let s=Th(t),r=Math.max(0,t.stars),o=vy[r],l=!!t.d,c=t.w/2,a=t.h/2,h=t.ow/2,u=t.oh/2,f=o.profile[0][1];if(i.geo(o.bucket,s).frame(wy,Sy,pe,wl,t.w,t.h,o.profile,A=>o.cols[A]),l){let[A,N,U,F]=n.atlas.rects[t.src],z=dt(Vt.white,.93),I=Vt.white;i.geo("paint",s).quad([-c,-a,f],[c,-a,f],[c,a,f],[-c,a,f],{uv:[[A,1-F],[U,1-F],[U,1-N],[A,1-N]],c:[z,z,I,I],face:wl})}else{let A=dt(e,.6),N=dt(e,.46);i.geo("wall",s).quad([-c,-a,f],[c,-a,f],[c,a,f],[-c,a,f],{uv:[[0,0],[t.w/Ee,0],[t.w/Ee,t.h/Ee],[0,t.h/Ee]],c:[A,A,N,N],face:wl})}if(t.wing.mood==="dramatic"&&Ad(i,s,t),t.wing.fixture==="spots")Rd(i,s,t);else{let A=u,N=gn(t.w*.5,.3,.9),U=A+.13,F=.2,z=ue(Vt.brass,We*(l?1:.4)),I=i.geo("gloss",s);if(I.ball([0,A+.2,.004],.032,.032,.01,10,4,z),I.tube([[0,A+.2,.006],[0,A+.238,.09],[0,A+.215,.165],[0,U+.012,F]],.009,6,z),I.tube([[-N/2,U,F],[N/2,U,F]],.021,8,z,!0),l){let B=ue(Vt.warm,1);i.geo("flat",s).quad([-N/2+.02,U-.0215,F-.014],[N/2-.02,U-.0215,F-.014],[N/2-.02,U-.0215,F+.014],[-N/2+.02,U-.0215,F+.014],{c:B,face:[0,-1,0]})}}if(l){let A=t.wing.fixture==="spots"?.24:1;wh(i.geo("light",s),.004,[-h,-u,h,u],[.6,.85,.6,.34],[[0,1],[.3,.6],[.62,.24],[1,0]],(N,U)=>{let F=A*N*(.2+.3*U);return Ie(F,F*.92,F*.72)})}if(wh(i.geo("shade",s),.003,[-h,-u,h,u],[.035,.12,.035,0],[[0,1],[.45,.5],[1,0]],A=>Ie(1-.42*A)),!l){t.label=null;return}let d=t.p,g=d.by?"Inspired by "+d.by:"Painted by you",[x,m,p,y]=n.sheets.label.add(ud(d.name,g,t.wing&&t.wing.font)),M=t.wall==="E"?it.galW/2-.3:1/0,v=Math.min(h+ri.gap+ri.w/2,M-ri.w/2),w=ri.y-t.cy,T=ri.w/2,_=ri.h/2;t.label={x:v,y:w};let b=dt(Vt.white,l?.98:.8);i.geo("label",s).quad([v-T,w-_,.006],[v+T,w-_,.006],[v+T,w+_,.006],[v-T,w+_,.006],{uv:[[x,m],[p,m],[p,y],[x,y]],c:b,face:wl}),wh(i.geo("shade",s),.003,[v-T,w-_,v+T,w+_],[.012,.03,.012,0],[[0,1],[1,0]],A=>Ie(1-.38*A),3)}var Tl=new J,Eh=new te,El=new te,Ey=new te,Ay=new Fn,hr=(i,t,e)=>i+de(t-i)*Me(e);function yi(i,t,e=0,n=0,s=0,r=0){let{who:o,sc:l,bounds:c,clay:a,shade:h}=i,u=(f,d,g,x,m,p,y=!1)=>{for(let M=g;M<x;M++)Tl.fromArray(d,(M-m)*3),y?Tl.transformDirection(p):Tl.applyMatrix4(p),Tl.toArray(f.array,M*3)};i.facing=t,Eh.makeRotationY(t).setPosition(o.x,0,o.z),u(h.position,i.shadow,i.shadowAt,i.shadowEnd,i.shadowAt,Eh);for(let f=0;f<6;f++){let d=f%2?-1:1,g=f<=2,x=f===5,m=(x?1.49:g?.86:1.338)*l,p=g?d*e:["snob","grump","gush"].includes(i.kind)?0:-d*e*.73+r;El.makeRotationFromEuler(Ay.set(x?n:f?p:0,x?s:0,0)),El.setPosition(0,m,0).multiply(Ey.makeTranslation(0,-m,0)).premultiply(Eh);let y=c[f],M=c[f+1];u(a.position,i.pos,y,M,c[0],El),u(a.normal,i.norm,y,M,c[0],El,!0)}for(let f of[a.position,a.normal,h.position]){let d=f===h.position,g=d?i.shadowAt:c[0],x=d?i.shadowEnd:c[6];f.addUpdateRange(g*3,(x-g)*3),f.needsUpdate=!0}}function kd(i,t){if(!i.actors)return[];let e=r=>t.find(o=>o.userData.bucket===r).geometry,n=e("clay").attributes,s=e("shade").attributes;for(let r of i.actors){let{x:o,z:l,yaw:c,seed:a}=r.who,h=r.bounds[0]*3,u=r.bounds[6]*3;Object.assign(r,{clay:n,shade:s,zone:i.name,area:i.area,x:o,z:l,yaw:c,rand:bn(a),pos:r.pos||n.position.array.slice(h,u),norm:r.norm||n.normal.array.slice(h,u),shadow:s.position.array.slice(r.shadowAt*3,r.shadowEnd*3)}),yi(r,c)}for(let r of[n.position,n.normal,s.position])r.clearUpdateRanges();for(let r of[e("clay"),e("shade")])r.computeBoundingBox(),r.boundingBox.expandByScalar(1.7),r.boundingBox.getBoundingSphere(r.boundingSphere);return i.actors}function Ry(i,t){let{who:e,area:n}=i,s=Math.hypot(e.x-i.x,e.z-i.z)>.35,r=e.item?e.item.yaw:Math.atan2(-e.x,-e.z);for(let o of[0,.6,-.6,1,-1]){let l=e.item?.72:1.6,c=s?i.x:i.x+l*Math.sin(r+o),a=s?i.z:i.z+l*Math.cos(r+o),h=(f,d)=>{if(Math.hypot(t.x-f,t.z-d)<.95)return!1;if(e.wing)return e.wing.visitorSpace(f,d,e);let g=Math.hypot(f,d);return g>Math.max(n.block+.25,n.R*.5)&&g<n.R-.7&&n.hallPeople.every(x=>x===e||Math.hypot(x.x-f,x.z-d)>.77)},u=!0;for(let f=1;f<=16;f++)if(!h(Mn(e.x,c,f/16),Mn(e.z,a,f/16))){u=!1;break}if(u)return{a:i,x:c,z:a,x0:e.x,z0:e.z,yaw:Ve(e.x,e.z,c,a),time:0,duration:l/.72};if(s)break}}var Fi=i=>{let t=i.who;return t.item?Ve(t.x,t.z,t.item.pos[0],t.item.pos[2]):i.yaw},Al=class{actors=[];wait=1.2;elapsed=0;next=0;speaker=null;update(t,e,n=null){if(this.elapsed+=Math.min(e,.1),this.elapsed<1/20)return;e=this.elapsed,this.elapsed=0;let{eye:s,plan:r}=t;if(!s||!r||r.deco)return;let o=this.move;if(n!==this.speaker)if(this.speaker=n,o?.talking&&!n)o.returning=!0,o.time=0,o.from=o.a.facing,o.other=o.friend?.facing,this.wait=2;else{o&&o.a.who!==n&&yi(o.a,Fi(o.a)),o?.friend&&yi(o.friend,Fi(o.friend));let u=n&&this.actors.find(d=>d.who===n),f=u?.who.item&&this.actors.find(d=>d!==u&&d.who.item===u.who.item);this.move=o=u&&{a:u,friend:f,time:0,talking:!0,from:u.facing},this.wait=2,t.dirty=!0}if(!o){if(this.wait-=e,this.wait>0)return;this.wait=1.6;let u=Math.atan(Math.tan(t.camera.fov*Math.PI/360)*t.camera.aspect),f=this.actors.filter(g=>{if(g.area!==r||!t.zoneOn.get(g.zone))return!1;let{x,z:m}=g.who;return Math.hypot(x-s.x,m-s.z)<12&&Math.abs(de(Ve(s.x,s.z,x,m)-s.yaw))<u&&sr(r,[s.x,s.z],[x,m])===1});if(!f.length)return;let d=f[this.next++%f.length];o=this.move=Ry(d,s)||{a:d,time:0,looking:!0}}o.time+=e;let{a:l,friend:c,time:a}=o,h=l.who;if(o.returning)yi(l,hr(o.from,Fi(l),a/.7)),c&&yi(c,hr(o.other,Fi(c),a/.7)),a>=.7&&(this.move=null);else if(o.talking){if(a>1.6)return;let u=Ve(h.x,h.z,s.x,s.z),f=Me(a/.65),d=Math.sin(a*9)*Math.sin(Math.PI*Math.min(1,a/1.4));if(yi(l,hr(o.from,u,f),0,-.11*d,0,.31*Math.abs(d)),c){let g=c.who,x=Ve(g.x,g.z,h.x,h.z);yi(c,hr(Fi(c),x,f*.7),0,-.08*d)}}else if(o.looking){let u=Math.sin(Math.PI*Math.min(1,a/2));yi(l,Fi(l),0,.18*u,-.38*u),a>=2&&(this.move=null)}else{let u=Math.max(0,Math.min(1,(a-.64)/o.duration)),f=Mn(o.x0,o.x,u),d=Mn(o.z0,o.z,u);if(l.area!==r||Math.hypot(s.x-f,s.z-d)<.88)this.move=null,yi(l,Fi(l));else{h.x=f,h.z=d;let g=a-o.duration-.64,x=u<1?hr(Fi(l),o.yaw,a/.64):hr(o.yaw,Fi(l),g/.64);yi(l,x,.22*Math.sin(u*Math.PI*(h.item?2:4))),g>=.64&&(this.move=null,this.wait=3+l.rand()*3)}}t.dirty=!0}};var Bd={snob:{bad:["Derivative. Of what, I couldn't tell you.","I see what they were going for. I just wish they'd gone.","Ah. A brave place to stop.","The brushwork is... present.","One senses the painter was rushed. Or hungry.","It's giving community centre.","I've seen more tension in a bath towel.","A first draft, hung with enormous confidence.","{by} would be... interested. Let's say interested.","They called it {name}. Ambitious.","I see the influence of a deadline."],ok:["Competent. Which is, of course, the enemy of great.","There's something here. I'd like to speak to it alone.","Nearly. The colors almost know what they want.","Fine. I'll allow it on the wall.","A quiet confidence. I respect that, quietly.","Silver. Yes. That feels about right.","{by} would nod at this. Not smile. Nod.","One more drop and I might have applauded."],great:["Ah. Now this is a conversation.","The color. The restraint. I may need to sit down.","This is the one people will lie about having seen first.","I came for the room. I'm staying for this.","Luminous. I don't use that word lightly. I use it often, but not lightly.","Whoever mixed this understands grief. Or at least green.","I'd write about this, but words would cheapen it. I'll write about it anyway.","They call it {name}. I call it a turning point.","Frankly, {by} should be nervous.","I took my glasses off. Still exquisite."],low:["A room full of earnest attempts. How brave of everyone.","I've seen better curation in a dentist's waiting room.","The whole room is a cry for help. In beige.","I need a palate cleanser. And possibly a palette cleanser."],high:["Every frame gold. It's almost vulgar. I adore it.","Finally, a room that understands me.","I could live in here. I'd change the lighting, but still."],busy:["So many people. Half of them looking at it wrong.","Crowds. The natural enemy of contemplation.","Must everyone breathe so loudly near the art?","Someone else just called it luminous. Now I'll have to wait."],empty:["Quiet. As it should be. Art is not a theme park.","At last, some silence to judge things in."],gaps:["The empty frames are the most honest thing in here.","I rather like the blank ones. Very conceptual."],hall:["The dome is fine. I'd have gone bigger.",'You can tell a lot about a museum from its floor. This floor says "trying".',"I don't do the hall. I go straight to the rooms nobody likes.","Do you suppose the echo has a second opinion?"],any:["I studied this period. Well, I read a book about it. Well, the back of one.","I prefer to look at the wall next to the painting. It's where the real work happens.","Do they sell a catalog? I'd like to correct it.","I used to paint. Criticism dries faster."],sconces:["I prefer a single candle. The fire marshal disagrees."],spots:["At last, a spotlight on the right person. Almost."],chandelier:["The chandelier is making an opening statement."],warm:["Warm light. Very forgiving. Stand here."],dramatic:["Even my shadow looks important."],evening:["That blue at dusk. I'd forgive a great deal for that blue."],company:["I said 'hmm' and they wrote it down."]},wit:{bad:["Looks like the painter sneezed halfway through.","I think it's upside down. I hope it's upside down.","Bold of them to frame this.","My fridge has better art, and it's mostly magnets.","It's like the colors had an argument and nobody won.","Somebody's mum is very proud of this.",`They called it {name}. I'd have called it "oops".`,"The frame's doing a lot of heavy lifting here.","Squint a little. More. Perfect. Keep them shut."],ok:["Not bad. I'd steal it, but only if it was easy.","Solid. Like a good sandwich.","Nice one. Don't tell it I said so.","I'd hang this in my hallway. Not the living room. The hallway.","It's good. Annoyingly good. I had a joke ready.","Silver suits it. Goes with my fillings."],great:["Okay, that's ridiculous. In a good way.","Pretty sure this one's showing off.","If this were a song, it'd be stuck in my head for a week.","This is the one the gift shop puts on a mug.","I'd frame it, but somebody already did. In gold, no less.","{by} called. They want their reputation back.","I was going to buy a postcard. Now I need a wall."],low:["This room's a buffet where everything is beige.","Five minutes in here and I already miss the corridor.","Every painting in here looks a bit embarrassed."],high:["Everything's gold in here. I feel underdressed.","This room is all killer, no filler."],busy:["It's like a concert in here, but nobody's singing.","One more elbow and I'm becoming part of the exhibit.","I can see a third of the painting and most of a man's ear.","We've both stepped left three times. We're a dance act now."],empty:["Hardly anyone in here. Should I start giving tours?","Is it closing time? Did nobody tell me?","I could do cartwheels in here and nobody would know."],gaps:["Love the empty frames. Very minimalist. Very cheap.","That blank one's my favourite. No notes."],hall:["Big room. Big echo. Big feelings.","I came in looking for the toilets and stayed for the dome.","I tried to whistle. The dome did a much better job."],any:["I'm only here because it was raining.","I've been standing like this for ten minutes so people think I get it.","Is there a map of where I put the map?","My favorite medium? A medium coffee."],sconces:["Brass sconces. Try saying that with a cookie in your mouth."],spots:["I stood under one. Nobody bid."],chandelier:["Think they'll notice if I borrow one crystal?"],warm:["Is it warm in here or am I standing in a sunset?"],dramatic:["The lighting knows who did it."],evening:["I came in at noon. Did we miss lunch?"],company:["That one nodded. I nodded back. We're both bluffing."]},naive:{bad:["I like it! Is it supposed to be a boat? I like boats.","Is this one finished? Oh, it's in a frame. So it's finished!","I think I could paint this. Is that a compliment?","The colors are a bit muddy. Maybe it was a muddy day.","My nephew does ones like this! He's six.","Do the colors change as it dries? Let's wait."],ok:["Ooh, pretty! Can you buy these?","How do they get the colors so nice? Do they buy them like that?","This one makes me happy. I don't know why. It just does.","I'd put this one on my phone background.","{name}! Is that a real place?","Do you get to pick the frame? I'd have picked that one!"],great:["Wow. Is it real? Like, real paint?","I didn't know paint could look like that.","Do you think they'd let me touch it? Just a tiny bit?","This is the best one. I've decided. I haven't seen the others.","Whoever did this must be really, really good at colors.","Who's {by}? Are they here today?","I want a tiny one for my pocket."],low:["They're all a bit wobbly. Maybe that's the style?","Maybe the good ones are in the next room."],high:["Every single one has a gold frame! Is it real gold?","Is this the famous room? It feels like the famous room."],busy:["So many people! Is somebody famous here?","Everyone's so quiet. Are we allowed to talk?","Am I in the way? I keep saying that to a statue."],empty:["Oh! Am I allowed in here? Hardly anyone else is.","It's so quiet. I'm whispering and I don't know why."],gaps:["Why are some frames empty? Did somebody steal them?","I think the empty ones are still drying."],hall:["Which way is the gift shop? Is there a gift shop?","It's so big! Like a church, but for paintings.","Can you hear that? My shoes sound so official."],any:["I've never been to a museum before. I keep wanting to clap.","Is it rude to take a photo? I took four.","Are we doing the rooms in order? Is there an order?","Do painters try the colors on their hands? I do."],sconces:["Do they polish the little lamps every morning?"],spots:["How do they get the light to stop right there?"],chandelier:["Does anyone know how many crystals? I lost count."],warm:["How did they get the whole room to look like honey?"],dramatic:["Is something about to start?"],evening:["Is it that late already?"],company:["Did you hear? Someone else picked this one too!"]},grump:{bad:["I paid to get in for this?","My cat could do better. My cat is dead.","No. Just no.",'Somebody looked at this and said "hang it".',"I've had sandwiches with more going on.","I put my glasses on for this."],ok:["It's alright. Don't tell anyone I said that.","Fine. It's fine. Happy now?","Could be worse. Most of them are.","The frame's nice.","I came back to check. Still decent."],great:["Hmph. Alright. That's actually good.","I hate that I like this.","Fine. This one can stay.","Somebody finally got the colors right. Took them long enough.","Now I'll have to take back what I said."],low:["I want to leave. I'd like to leave now.","Whole room's rubbish. Where's the exit?","If I wanted to look at mud, I'd have stayed in my garden."],high:["Gold, gold, gold. Show-offs.","Fine. This room's good. I'm still not smiling."],busy:["Too many people. Too many elbows.","Why is everyone standing exactly where I want to stand?","Can't see a thing. Story of my life.","I was here first. I think."],empty:["Nearly empty. Good. People ruin everything.","No queue. First nice thing all day."],gaps:["Half the frames are empty. Do I get half my money back?"],hall:["Why's it round? Rooms should have corners.","My feet hurt and I haven't even started.","Every squeak I make comes back twice."],any:["In my day paintings were brown and we were grateful.","Don't talk to me. I'm looking.","There's always one more room. Always.","My shoes have opinions too. Loud ones."],sconces:["Nice lamps. I suppose I'm paying for those."],spots:["The painting gets a spotlight. I get a glare on my glasses."],chandelier:["That's a lot of dusting."],warm:["Nice light. Makes my coat look expensive."],dramatic:["Now where did my shadow go?"],evening:["Is it closing time or did someone lean on a switch?"],company:["That one keeps nodding. Once is plenty."]},gush:{bad:["Aw, it's trying its best! I love it for that.","It's a bit wonky, but so am I!","There's love in this. Not much skill. But so much love!","Look at that little patch of color, trying so hard!"],ok:["Oh, that's lovely. That's really lovely.","I want to give it a hug. Is that weird?","Look at the colors! Just look at them!","{name}! Even the name is beautiful.","Oh! I kept a ribbon that exact shade for years."],great:["I'm going to cry. I'm actually going to cry.","I could stand here forever. Somebody bring me a chair.","Most beautiful thing I've ever seen. Again.","My heart just did a little flip.","I want to live inside this painting.","I walked away twice. Here I am again!"],low:["Every one of them is special in its own way! So special.","It's like a nursery fridge. I mean that nicely!"],high:["I want to stay here forever. Can I stay here forever?","This whole room! I don't know where to look first!"],busy:["Everyone loves it too! We're all in love together!","It's so nice to see so many people here!","I love hearing everyone pick a different favorite."],empty:["All this beauty and nobody to share it with!","I've nearly got it all to myself! Is that allowed?"],gaps:["The empty frames are so hopeful. Something's coming!"],hall:["Isn't it gorgeous? The light! The ceiling!","I've walked round the hall three times. I just love it.","I wish I could send my sister this whole ceiling."],any:["Art just makes everything better, doesn't it?","I want to take someone by the hand and show them this room.","Do you ever miss a color? I do."],sconces:["Those little lights look like pairs of earrings!"],spots:["It's like the painting just took a bow!"],chandelier:["Little rainbows! Look up!"],warm:["I feel like I'm inside a peach."],dramatic:["That light! I just got goose bumps."],evening:["It feels like we stayed after closing."],company:["We both smiled at the very same bit!"]},tired:{bad:["Is this the last room? Please say it's the last room.","I'll look at this one longer if it means I can sit down.","Lovely. Very nice. Can we go now?","I think I liked it better from the doorway."],ok:["Nice. Is there a caf\xE9?","I like it. I'd like it more from a bench.","Good one. My feet say hello.","Very nice. I admire it a little more with each shoe I take off."],great:["Okay, this one's worth standing up for.","Right. I'm awake now.","So good I forgot my feet hurt. Oh. They're back.","My feet voted to leave. I overruled them."],low:["I want to leave. I'm going to tell them I want to leave.","I've seen everything in here twice. By accident."],high:["I'd stay all day if there were a bench. There should be a bench."],busy:["All these people and not one free bench.","I'll wait till it gets quieter. Could be days.","I keep following people who look like they know a shortcut."],empty:["Hardly anyone here. I could have a little nap."],gaps:["The empty frames are the restful ones."],hall:["How many rooms are there? Don't tell me. No, tell me.","I came for the gift shop. I'm told this is not the gift shop.","A round hall. So that's why I keep passing myself."],any:["My friend said this would take an hour. It's been three.","I folded the map into a little fan.","I've done six thousand steps. Four of them on purpose."],sconces:["Those lights look like the ones by my bed. Big mistake."],spots:["Could they point one of those at the exit?"],chandelier:["Someone had to climb a ladder for every one of those."],warm:["Warm, quiet, and I'm blinking very slowly."],dramatic:["At least nobody can see me yawn."],evening:["This is exactly when I take a nap."],company:["Let me know when they move. I'm leaning on them in spirit."]},nan:{bad:["It's lovely, dear. Did you do it at school?","My grandson does ones like this. They go on the fridge.","Very nice. Bit dark. Could do with a lamp.","Keep it, dear. You'll want to see how far you've come."],ok:["Oh, that's nice. That would look lovely over a fireplace.","Reminds me of a holiday we had. It rained the whole time.","Your granddad would have liked this. He liked anything with a frame.","I'd knit you a sweater in those colors."],great:["Oh my. That's proper art, that is.","I'd have that in my front room. I'd have to move the clock.","Now that's a painting. Somebody's very clever.","Maureen said it was lovely. She never says that."],low:["They all look like they were done in a hurry, love.","Well. Everybody starts somewhere."],high:["Ooh, all gold. Somebody's been busy."],busy:["Mind your bags, dear. Lot of people about.","Busy, isn't it? Like the shops before Christmas.","Hold on to my sleeve, dear."],empty:["Nice and quiet. Just how I like it."],gaps:["Shame about the empty ones. Maybe they're being cleaned."],hall:["Ooh, lovely floor. You could eat your dinner off that floor.","I've lost my friend Maureen. Have you seen a Maureen?","Listen, dear. Even my knees echo."],any:["I brought sandwiches. Don't tell the guard.","I'd take the whole room, but the car's full.","I told Maureen to meet me by the painting. Oh dear."],sconces:["Brass! A little lemon will bring that right up."],spots:["One of those lights would be handy for threading a needle."],chandelier:["Maureen had one like that. Over a very small table."],warm:["This light takes ten years off. Let's stay."],dramatic:["That's how I light the house when I haven't dusted."],evening:["Such a lovely evening. I hope I brought my keys."],company:["We've agreed to disagree. Nicely."]}},Ah=Object.keys(Bd),Cy=["Margot","Gerald","Priya","Dev","Ines","Walter","June","Tom\xE1s","Bea","Oskar","Ruth","Kofi","Lena","Hugo","Mei","Frank","Ada","Rafael","Nell","Sami","Agnes","Theo","Rosa","Ken"],Iy=["Nan","Granny Pat","Nana Jo","Auntie Vi","Grandma Lou"],Py={bad:3,ok:3,great:3,low:3,high:3,busy:1.6,empty:1.6,gaps:1,hall:3,any:1,company:2,sconces:2,spots:2,chandelier:2,warm:2,dramatic:2,evening:2},Ly=["bad","bad","ok","great"],Ny=8,Dy=2;function po(i){let t=i.seed>>>0,e=Ah[t%Ah.length],n=e==="nan"?Iy:Cy;return{kind:e,name:n[Math.floor(t/Ah.length)%n.length]}}function Uy(i,t){let e=["any"],n=t.item,s=t.wing;if(!s)return e.push("hall"),i.hallPeople.length>=4&&e.push("busy"),e;n&&n.d&&e.push(Ly[Math.max(0,n.stars)]),n?.people?.length>1&&e.push("company"),s.mood&&e.push(s.mood),s.fixture&&e.push(s.fixture);let r=s.items.filter(o=>o.d);return r.length>=2&&r.every(o=>o.stars<=1)&&e.push("low"),r.length>=2&&r.every(o=>o.stars===3)&&e.push("high"),s.people.length>=Ny&&e.push("busy"),s.people.length<=Dy&&e.push("empty"),s.items.length-r.length>=s.items.length/2&&e.push("gaps"),e}var Oy=(i,t,e)=>i.replace(/\{name\}/g,t?t.p.name:"").replace(/\{room\}/g,e?e.x.name:"").replace(/\{by\}/g,t&&t.p.by||"");function Fy(i,t){let e=Bd[po(t).kind],n=t.item,s=t.wing,r=[];for(let o of Uy(i,t))for(let l of e[o]||[])l.includes("{by}")&&!(n&&n.p.by)||l.includes("{name}")&&!(n&&n.p.name)||r.push({key:o,text:Oy(l,n,s),wt:Py[o]});return r}function zd(i,t,e=Math.random){let n=Fy(i,t);if(!n.length)return"";let s=t.heard||(t.heard=[]),r=n.filter(a=>!s.includes(a.text));r.length||(s.length=0,r=n);let o=0;for(let a of r)o+=a.wt;let l=e()*o,c=r[r.length-1];for(let a of r)if(l-=a.wt,l<=0){c=a;break}return s.push(c.text),c.text}var fr=i=>i.map(t=>ue(yt(t),ti)),ky=fr(["#414763","#9b4042","#3c6b56","#b08454","#315883","#7e5176","#a34e2b","#36777a"]),Hd=fr(["#2a211b","#3a2a1c","#6b6258","#15110e","#7a5a34","#b9b2a6"]),By=fr(["#e8c4a2","#d2a17c","#a8754f","#7a5236","#f0d2b6"]),zy=fr(["#2a2d36","#3a3f4a","#4a4238","#1f2430","#5a5f6a"]),Hy=fr(["#d63745","#50a8ab","#e9ac33","#d1748e","#f7dbad"]),[ur,Gd,Rh]=fr(["#211c23","#fff1d5","#efb144"]),Gy=ue(yt("#1d1a18"),ti),mo=ue(yt("#6a4a2c"),ti),Vd=(i,t,e,n=5)=>{let s=[];for(let r=0;r<n;r++){let o=r/(n-1),l=1-o;s.push([l*l*i[0]+2*l*o*t[0]+o*o*e[0],l*l*i[1]+2*l*o*t[1]+o*o*e[1],l*l*i[2]+2*l*o*t[2]+o*o*e[2]])}return s},Rl=new Map,Vy=400,Wd=(i,t)=>{let e=i.geo("shade"),n=e.verts;return wn(e,0,0,.003,[[0,Ie(.52)],[.2*t,Ie(.64)],[.42*t,Ie(1)]],12,1,.8,0),i.geo("clay"),{shadowAt:n,shadowEnd:e.verts}};function Ch(i,t){let e=Rl.get(t.seed);if(e){let C=i.geo("clay"),k=C.verts,{P:L,N:O,U:H,C:V,I:$}=e;for(let st=0;st<L.length;st++)C.P.push(L[st]),C.N.push(O[st]),C.C.push(V[st]);for(let st=0;st<H.length;st++)C.U.push(H[st]);for(let st=0;st<$.length;st++)C.I.push($[st]+k);t.height=e.height,(i.actors||=[]).push({who:t,sc:e.sc,kind:e.kind,bounds:e.bounds.map(st=>st+k),pos:L,norm:O,...Wd(i,e.sc)});return}let n=bn(t.seed),s=C=>C[Math.floor(n()*C.length)],{kind:r}=po(t),o=(r==="nan"?.86:.89)+n()*.16,l=.91+n()*.24,c=new te().makeScale(o*l,o,o*l),a=i.geo("clay",c),h=a.verts,u=a.I.length,f=s(ky),d=r==="nan"?Hd[5]:s(Hd),g=s(By),x=s(zy),m=s(Hy),p=r==="grump",y=r==="snob",M=r==="nan"||r==="gush",v=M?.58:y?.68:.82,w=M?.235:.2;a.lathe([[w-.012,v-.004],[w,v],[w+.004,v+.03],[.178,1.05],[.193,1.22],[.215,1.33],[.19,1.39],[.07,1.435]],12,{sz:.66,c:(C,k)=>ue(f,.84+.16*Math.min(1,(k[1]-v)/.5))}),a.tube([[0,1.39,0],[0,1.55,0]],.056,8,g),y||M||r==="tired"?(a.ball([0,1.43,0],.16,.067,.129,10,4,m),a.tube([[.09,1.43,.074],[.097,1.32,.119],[.058,1.15,.135],[.092,1.03,.15]],.036,6,m),a.ball([.092,1.04,.15],.038,.018,.038,6,3,Gd)):a.lathe([[.14,1.418],[.107,1.455],[.067,1.46]],10,{sz:.76,c:m});for(let C=0;C<4;C++)a.ball([0,.94+C*.118,C<2?-.126:-.138],.016,.016,.012,5,2,Rh);if(r==="naive"||r==="tired"){for(let C of[-1,1])a.tube([[C*.14,1.12,-.07],[C*.134,1.396,-.075],[C*.134,1.42,.01],[C*.12,1.26,.16]],.019,5,mo);a.ball([0,1.145,.154],.16,.212,.105,9,6,m),a.ball([0,1.085,.233],.111,.074,.043,8,4,mo),a.ball([0,1.105,.276],.016,.016,.009,5,2,Rh)}let T=[],_=[];for(let C of[-1,1])T.push(a.verts),a.ball([C*.09,.048,-.04],.065,.049,.134,8,4,r==="wit"?m:Gy),a.tube([[C*.09,.062,0],[C*.09,.48,.006],[C*.094,.9,0]],k=>.061+.028*k,7,x);for(let C of[-1,1]){_.push(a.verts);let k=[C*.2,1.338,0],L=[C*.254,1.08,.015],O=[C*.244,.86,-.045];y&&(L=[C*.278,1.03,.124],O=[C*.044,.985,.166]),p&&(L=[C*.31,.98,-.17],O=[-C*.085,1.17+.038*C,-.184]),r==="gush"&&(L=[C*.29,1,-.16],O=[C*.042,1.32,-.196]),a.ball(k,.058,.058,.058,7,4,f),a.tube(Vd(k,L,O,7),H=>.058-.014*H,7,H=>H>.79?ue(f,.62):f),a.ball(O,.046,.056,.046,7,4,g),r==="nan"&&C===1&&(a.tube(Vd([.24,.78,-.122],[.24,.97,-.05],[.24,.78,.042]),.012,4,mo),a.ball([.242,.715,-.046],.062,.116,.14,8,5,mo),a.ball([.303,.756,-.046],.012,.02,.02,6,3,Rh))}let b=a.verts,A=[0,1.61,-.012],N=y||r==="nan";a.ball(A,.127,.149,.133,12,8,g),a.ball([0,1.586,-.141],.022,.019,.024,7,4,ue(g,.89));for(let C of[-1,1]){a.ball([C*.122,1.592,-.003],.02,.034,.024,6,4,g),a.ball([C*.049,1.612,-.134],.0115,.018,.01,6,4,ur);let k=p?-.014:r==="wit"&&C>0?.014:0;if(a.tube([[C*.027,1.653+k,-.141],[C*.051,1.658,-.133],[C*.075,1.647,-.119]],.005,4,d),N){let L=Array.from({length:13},(O,H)=>[C*.051+.04*Math.cos(H*Math.PI/6),1.612+.036*Math.sin(H*Math.PI/6),-.153]);a.tube(L,.005,4,ur),a.tube([[C*.09,1.612,-.153],[C*.13,1.62,-.02]],.005,4,ur)}}N&&a.tube([[-.013,1.613,-.153],[.013,1.613,-.153]],.005,4,ur);let U=p?-.009:y||r==="tired"?.004:.015;a.tube([[-.032,1.548+U,-.133],[0,1.548,-.135],[.032,1.548+U,-.133]],.005,5,ur);let F=new te().makeTranslation(...A).multiply(new te().makeRotationX(.66));if(a.xf(c.clone().multiply(F)).ball([0,0,0],.14,.164,.148,12,6,d,-.17,1),a.xf(c),r==="nan"&&a.ball([0,1.73,.087],.085,.079,.082,9,5,d),r==="gush")for(let C of[-1,1])a.ball([C*.079,1.71,.089],.084,.086,.079,8,5,d);if(r==="wit")a.ball([0,1.678,-.009],.145,.14,.15,12,5,m,0),a.lathe([[.149,1.668],[.149,1.701],[.141,1.71]],12,{z:-.009,c:ue(m,.75)}),a.ball([0,1.832,0],.046,.046,.046,8,4,Gd);else if(y||p||r==="naive"){let C=y?ur:p?mo:m;a.ball([0,1.701,-.02],y?.19:.139,y?.018:.034,.2,12,4,C),a.lathe([[.147,1.691],[.151,1.733],[.122,y?1.82:1.775],[0,y?1.811:1.794]],12,{z:-.009,c:C}),y&&a.lathe([[.153,1.716],[.155,1.742]],12,{z:-.009,c:m})}else r==="tired"&&a.ball([0,1.524,.084],.121,.151,.075,10,6,d);t.height=o*(r==="wit"?1.88:1.81);let z=[h,...T,..._,b,a.verts];Rl.size>=Vy&&Rl.clear();let I=Float32Array.from(a.P.slice(h*3)),B=Float32Array.from(a.N.slice(h*3));Rl.set(t.seed,{sc:o,kind:r,height:t.height,bounds:z.map(C=>C-h),P:I,N:B,U:Float32Array.from(a.U.slice(h*2)),C:Float32Array.from(a.C.slice(h*3)),I:Uint16Array.from(a.I.slice(u),C=>C-h)}),(i.actors||=[]).push({who:t,sc:o,kind:r,bounds:z,pos:I,norm:B,...Wd(i,o)})}var Cl=Math.PI/180,Ih=i=>gn(2*Math.atan(Math.tan(39*Cl)/i)/Cl,46,80),Xd={label:i=>[i.all.items.length>160?4096:2048,384,128,i.all.items.length,{}],plaque:i=>[2048,682,150,i.areas.reduce((t,e)=>t+e.bays.filter(n=>n.wing||n.link||n===e.rope).length,0),{}],title:i=>[2560,640,480,i.all.wings.length,{mask:!0}]},qd=22,Il=class{constructor(t,e){this.canvas=t,this.pics=e,this.atlasInfo={rects:{}};let n=this.renderer=new ll({canvas:t,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"});n.setClearColor(1775380,1),this.scene=new Ar,this.scene.matrixWorldAutoUpdate=!1,this.root=new yn,this.root.matrixAutoUpdate=!1,this.marks=new yn,this.groups=new Map,this.scene.add(this.root,this.marks),this.camera=new dn(60,1,.1,170),this.camera.rotation.order="YXZ";let s=document.createElement("canvas");s.width=s.height=4;let{M:r,T:o,aniso:l,setShine:c}=pd(n,oo(s,1));this.M=r,this.T=o,this.aniso=l,this.setShine=c,this.sheets={},this.byZone=new Map,this.zoneOn=new Map,this.zoneOf=new Map,this.overlays=new Map,this.hiTex=new Map,this.gen=0,this.stamp=0,this.size={w:1,h:1,dpr:1},this.quality={ratio:1,mirror:!0},this.fov0=60,this.dirty=!0,this.cullOn=!0,this.quad=this.unitQuad();let a=new pn(new Nr(.17,.235,48).rotateX(-Math.PI/2),new Bn({color:15918796,transparent:!0,opacity:0,depthWrite:!1}));a.renderOrder=5,a.visible=!1,a.matrixAutoUpdate=!1,this.ring=a,this.marks.add(a)}setAtlas(t,e){let n=this.M.paint.map;t.anisotropy=this.aniso,this.M.paint.map=t,this.M.paint.needsUpdate=!0,this.atlasInfo=e,n&&n!==t&&n.dispose(),this.dirty=!0}forget(){for(let t of this.hiTex.keys())this.dropHi(t)}dropHi(t){let{tex:e}=this.hiTex.get(t);this.hiTex.delete(t),e&&(e.dispose(),e.image.width=0)}get maxTex(){return this.renderer.capabilities.maxTextureSize||4096}unitQuad(){let t=new Cn,e=dt([1,1,1],.93);return t.setAttribute("position",new Ue([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setAttribute("uv",new Ue([0,0,1,0,1,1,0,1],2)),t.setAttribute("color",new Ue([...e,...e,1,1,1,1,1,1],3)),t.setIndex([0,1,2,0,2,3]),t}sizeSheets(t){for(let s of Object.keys(Xd)){let[r,o,l,c,a]=Xd[s](t),h=Math.floor(r/o),u=Math.max(1,Math.ceil(c/h))*l,f=this.sheets[s];if(f&&f.w===r&&f.h===u){f.clear();continue}f&&f.tex.dispose(),this.sheets[s]=new yl(r,u,o,l,{aniso:this.aniso,...a})}let e=this.M,n=this.sheets;e.label.map!==n.label.tex&&(e.label.map=n.label.tex,e.label.needsUpdate=!0),e.plaque.map!==n.plaque.tex&&(e.plaque.map=n.plaque.tex,e.plaque.needsUpdate=!0),e.title.alphaMap!==n.title.tex&&(e.title.alphaMap=n.title.tex,e.title.needsUpdate=!0)}clear(){for(let t of this.byZone.values())for(let e of t)e.parent.remove(e),e.userData.twin||e.geometry.dispose();this.byZone.clear(),this.zoneOn.clear(),this.zoneOf.clear();for(let t of this.overlays.values())t.mesh&&(t.mesh.parent.remove(t.mesh),t.mesh.material.dispose());this.overlays.clear();for(let t of this.groups.values())this.root.remove(t.g);this.groups.clear(),this.gen++}build(t,e=t){let n=performance.now();this.clear(),this.visitors=new Al,this.sizeSheets(t);let s=new Map;for(let l of t.areas){let c=l.frame,a={g:new yn,real:new yn,mirror:new yn,over:new yn};a.g.matrixAutoUpdate=!1,a.g.matrix.makeRotationY(c.rot).setPosition(c.x,c.y,c.z),a.mirror.scale.y=-1,a.mirror.visible=this.quality.mirror,a.g.add(a.real,a.mirror,a.over),this.root.add(a.g),this.groups.set(l.id,a);let h=(f,d=null)=>{let g=f==="hall"&&l.sub?"hall@"+l.id:f,x=s.get(g);return x||(s.set(g,x=new ml(g)),x.area=l,x.wing=d||l.wings.find(m=>m.id===f)||null,x.fx=f.startsWith("fx:")),x};Md(l,h,this.sheets);for(let f of l.wings)if(Fd(l,f,h(f.id,f),{sheets:this.sheets,atlas:this.atlasInfo,fx:d=>h("fx:"+d)}),l.deco!==f.id)for(let d of f.people)Ch(h(f.id,f),d);for(let f of l.hallPeople)Ch(h("hall"),f);let u=l.sub?"hall:"+l.id:"hall";l.centre&&bl(h(l.deco===u||l.fx&&l.fx.slot==="centre"&&l.fx.room===u?"fx:centre":"hall"),new te,l.centre.p,7)}let r=0,o=0;for(let[l,c]of s){let a=[],h=this.groups.get(c.area.id);for(let u of Object.keys(c.g)){let f=c.g[u];if(f.empty)continue;if(!this.M[u])throw new Error("no material for "+u);let d=f.build();r+=d.index.count/3;let g=new pn(d,this.M[u]);if(g.matrixAutoUpdate=!1,g.renderOrder=xh[u].order||0,g.userData={zone:l,bucket:u},h.real.add(g),a.push(g),xh[u].twin&&!c.notwin){let x=new pn(d,this.M[u]);x.matrixAutoUpdate=!1,x.userData={zone:l,bucket:u,twin:!0},h.mirror.add(x),a.push(x)}}this.visitors.actors.push(...kd(c,a)),o+=a.length,this.byZone.set(l,a),this.zoneOn.set(l,!0),this.zoneOf.set(l,{area:c.area,wing:c.wing,fx:c.fx,link:c.link})}return this.root0=t,this.setArea(e),this.built={ms:Math.round(performance.now()-n),tris:r,zones:s.size,meshes:o},this.dirty=!0,this.built}setArea(t){this.plan=t,this.root.matrix.copy(this.groups.get(t.id).g.matrix).invert(),this.scene.updateMatrixWorld(!0),this.dirty=!0}resize(t,e,n){this.size={w:t,h:e,dpr:n};let s=this.renderer;s.setPixelRatio(Math.min(n||1,2)*this.quality.ratio),s.setSize(t,e,!1),this.camera.aspect=t/e,this.fov0=Ih(t/e),this.camera.updateProjectionMatrix(),this.dirty=!0}setQuality(t){Object.assign(this.quality,t);for(let e of this.groups.values())e.mirror.visible=this.quality.mirror;this.setShine(this.quality.mirror?1:0),this.renderer.setPixelRatio(Math.min(this.size.dpr||1,2)*this.quality.ratio),this.renderer.setSize(this.size.w,this.size.h,!1),this.dirty=!0}place(t,e,n,s,r){let o=this.camera;o.position.set(t,it.eye+(this.plan?this.plan.floorY(t,e):0),e),o.rotation.set(s,n,0),r&&Math.abs(o.fov-r)>1e-4&&(o.fov=r,o.updateProjectionMatrix()),this.eye={x:t,z:e,yaw:n,pitch:s},this.dirty=!0}setRing(t,e,n){let s=this.ring;s.visible=n>.01,s.visible&&(s.matrix.makeTranslation(t,.006+(this.plan?this.plan.floorY(t,e):0),e),s.updateMatrixWorld(!0),s.material.opacity=n),this.dirty=!0}cull(){let t=this.plan,e=this.eye;if(!t||!e)return;let n=new Map,s=new Map,r=new Map,[o,l]=Be(t.entry.psi,e.x,e.z),c=Math.abs(o)<=Ot+.3,a=l>=t.R-.4,h=!t.sub&&c&&l>t.R+it.vest-.5,u=t.sub||c||!a,f=!1,d=!0,g=this.camera,x=Math.tan(g.fov*Cl/2),m=x*g.aspect,p=Math.cos(e.pitch)-x*Math.abs(Math.sin(e.pitch));if(!this.cullOn||p<=.05)f=!0;else{let y=Math.atan(m/p)+5*Cl,M=[-y,y],v=(C,k)=>{let L=de(Ve(e.x,e.z,C[0],C[2])-e.yaw),O=de(Ve(e.x,e.z,k[0],k[2])-e.yaw-L),H=Math.min(L,L+O),V=Math.max(L,L+O),$=(H+V)/2,st=Math.round($/(Math.PI*2))*Math.PI*2;return[H-st,V-st]},w=(C,k)=>C[0]<=k[1]&&C[1]>=k[0],T=(C,k)=>[Math.max(C[0],k[0]),Math.min(C[1],k[1])],_=C=>C[0]>C[1],b=(C,k,L=t)=>{let O=Ut(C.psi,-Ot,0,k),H=Ut(C.psi,Ot,0,k);if(L===t)return v(O,H);let V=Li(L,t,O[0],O[2]),$=Li(L,t,H[0],H[2]);return v([V[0],0,V[1]],[$[0],0,$[1]])},A=null,N=!1;for(let C of t.wings){let[k,L]=Be(C.psi,e.x,e.z);if(Math.abs(k)<=C.hw+.1&&L>t.R-.4&&L<C.r1+.1){A=C,N=L>t.r0+.3;break}}s.set(t.id,!0);let U=M;if(A&&N){U=T(M,b(A,t.r0)),_(U)?s.set(t.id,!1):U=T(U,b(A,t.R));for(let C of t.wings)n.set(C.id,C===A||!_(U)&&w(U,b(C,t.R)))}else for(let C of t.wings)n.set(C.id,C===A||w(M,b(C,t.R)));!t.sub&&!a&&(d=!_(U)&&w(U,b(t.entry,t.R)));let F=(C,k,L,O,H)=>{if(!k||_(k))return[null,null];let[V,$]=Be(L.psi,e.x,e.z),st=C===t&&Math.abs(V)<Ot+.3&&$>t.R-.4?k:T(k,b(L,C.R,C));if(_(st))return[null,null];let W=T(st,b(H,O.R,O));return[st,_(W)?null:W]},z=(C,k)=>{s.set(C.id,!!k);for(let L of C.wings)n.set(L.id,!!k&&w(k,b(L,C.R,C)))},I=t.sub?t.root:t,B=U;if(t.sub){let[C,k]=F(t,U,t.entry,I,t.via);r.set(t.id,!!C),z(I,k),B=k}for(let C of t.areas){if(C===t||C===I)continue;let[k,L]=F(I,B,C.via,C,C.entry);r.set(C.id,!!k),z(C,L)}}for(let[y,M]of this.byZone){let v=this.zoneOf.get(y),w=y==="exterior"?h:y==="door:garden"?h||u&&d&&s.get(v.area.id)!==!1:f||(v.link?r.get(v.link.id)!==!1:v.wing?n.get(v.wing.id)!==!1:v.fx&&v.area===t||s.get(v.area.id)!==!1);if(this.zoneOn.get(y)!==w){this.zoneOn.set(y,w);for(let T of M)T.visible=w}}}hi(t){let e=t.src,n=this.hiTex.get(e);return n||(n={tex:null,at:0},n.ready=this.pics.hi(t).then(s=>this.hiTex.get(e)!==n?(s.width=0,null):(n.tex=oo(s,this.aniso),n.tex)),n.ready.catch(()=>{this.hiTex.get(e)===n&&this.hiTex.delete(e)}),this.hiTex.set(e,n)),n.at=++this.stamp,n.ready}sharpen(t){let e=this.gen,n=new Map;for(let o of t)o.d&&n.size<qd&&n.set(o.id,o);for(let[o,l]of this.overlays)n.has(o)||(l.mesh&&(l.mesh.parent.remove(l.mesh),l.mesh.material.dispose(),this.dirty=!0),this.overlays.delete(o));let s=new Set([...n.values()].map(o=>o.src)),r=[...this.hiTex].filter(([o])=>!s.has(o)).sort((o,l)=>l[1].at-o[1].at);for(let[o]of r.slice(qd-s.size))this.dropHi(o);for(let[o,l]of n){if(this.overlays.has(o)){let a=this.hiTex.get(l.src);a&&(a.at=++this.stamp);continue}let c={mesh:null};this.overlays.set(o,c),this.hi(l).then(a=>{if(!a||this.gen!==e||this.overlays.get(o)!==c)return;let h=new pn(this.quad,new Bn({map:a,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));h.matrixAutoUpdate=!1,h.matrix.copy(Th(l)).multiply(new te().makeTranslation(0,0,.0128)).multiply(new te().makeScale(l.w,l.h,1)),this.groups.get(l.wing.area).over.add(h),h.updateMatrixWorld(!0),c.mesh=h,this.dirty=!0},()=>{this.overlays.get(o)===c&&this.overlays.delete(o)})}}render(){this.cull(),this.renderer.render(this.scene,this.camera),this.dirty=!1}stats(){let t=this.renderer.info;return{calls:t.render.calls,triangles:t.render.triangles,geometries:t.memory.geometries,textures:t.memory.textures,built:this.built,zones:[...this.zoneOn].filter(([,e])=>e).map(([e])=>e)}}};var Nn=Math.PI/180,Xe=(i,t,e)=>Math.max(t,Math.min(e,i)),Pl=it.archW/2,Wy=it.spring,un={lo:-52*Nn,hi:72*Nn,zoom:3.4,turn:2.7},Xy=4.2,Yd=3.6,qy=.64,Yy=3.4;function Zd(i,t){let e=Math.max(Xe(2.6+.26*i,3,6),i/Xy),n=Xe(i/2.5,.55,1)*Xe(e/6,1,2),s=.42*n,r=.62*n;t=Xe(t,0,Math.min(e,1.25*i/(s+r)));let o=s*(t+e)/2,l=r*e/2;o+l>i&&(e=(2*i-s*t)/(s+r),o=s*(t+e)/2,l=r*e/2);let c=Math.max(0,(i-o-l)/e);return{len:i,v0:t,vc:e,ta:s,td:r,tc:c,da:o,T:s+c+r}}function Zy(i,t){if(t<=0)return 0;if(t>=i.T)return i.len;if(t<i.ta){let n=t/i.ta;return i.v0*t+(i.vc-i.v0)*i.ta*(n*n*n-n*n*n*n/2)}if(t<i.ta+i.tc)return i.da+i.vc*(t-i.ta);let e=(i.T-t)/i.td;return i.len-i.vc*i.td*(e*e*e-e*e*e*e/2)}function Ph(i,t){if(t<=0)return i.v0;if(t>=i.T)return 0;if(t<i.ta){let n=t/i.ta;return i.v0+(i.vc-i.v0)*n*n*(3-2*n)}if(t<i.ta+i.tc)return i.vc;let e=(i.T-t)/i.td;return i.vc*e*e*(3-2*e)}function dr(i,t){let{pts:e,acc:n}=i;if(t<=0)return e[0];if(t>=i.len)return e[e.length-1];let s=0,r=n.length-1;for(;r-s>1;){let a=s+r>>1;n[a]<=t?s=a:r=a}let o=(t-n[s])/(n[r]-n[s]||1),l=e[s],c=e[r];return[l[0]+(c[0]-l[0])*o,l[1]+(c[1]-l[1])*o]}function Jd(i,t,e,n,s,r,o){let l=Math.max(1,Math.ceil(r/.008)),c=r/l,a=1/(n*n),h=2/n;for(let u=0;u<l;u++){let f=o?de(e-i):e-i;t+=(a*f-h*t)*c,t>s?t=s:t<-s&&(t=-s),i+=t*c}return[o?de(i):i,t]}var Ll=class{constructor(t,e={}){this.world=t,this.hooks=e,this.plan=null,this.el=null,this.x=0,this.z=0,this.yaw=0,this.pitch=0,this.zoom=1,this.zoomT=1,this.vy=0,this.vp=0,this.fling=!1,this.walk=null,this.hold=null,this.tele=null,this.ring={x:0,z:0,a:0,to:0,sx:NaN,sz:NaN,sa:-1},this.w=1,this.h=1,this.inset={top:0,bottom:0},this.ctx={where:"",wing:null,item:null,bay:null,canBack:!1,walking:!1},this.ptr=new Map,this.drag=null,this.pinch=null,this.hov=null,this.locked=!1,this.since=0,this.tick=0,this.last={x:NaN,z:NaN,yaw:NaN,pitch:NaN,fov:NaN},this._a={},this._aim={yaw:null,pitch:null,tau:.25,cap:un.turn}}say(t,...e){let n=this.hooks[t];return n?n(...e):void 0}setPlan(t,e=t){this.root=t,this.useArea(e),this.last.x=NaN,this.walk=null,this.hold=null,this.tele=null,this.fling=!1,this.ctx={where:"",wing:null,item:null,bay:null,canBack:!1,walking:!1}}useArea(t){this.plan=t,this.bayAt=new Map;for(let e of t.bays)this.bayAt.set(this.slot(e.psi),e)}switchTo(t){let e=this.plan,n=(a,h)=>Li(e,t,a,h),s=a=>Zf(e,t,a),r=e.frame.y-t.frame.y;[this.x,this.z]=n(this.x,this.z),this.yaw=s(this.yaw);let o=this.walk,l=this.hold,c=this.ring;if(o){if(o.path.pts=o.path.pts.map(a=>n(a[0],a[1])),o.end.yaw!=null&&(o.end.yaw=s(o.end.yaw)),o.point){let a=n(o.point[0],o.point[2]);o.point=[a[0],o.point[1]+r,a[1]]}o.lastYaw=s(o.lastYaw),o.item=null}if(l&&l.yaw!=null&&(l.yaw=s(l.yaw),l.bay=null),[c.x,c.z]=n(c.x,c.z),this.useArea(t),this.world.setArea(t),this.last.x=NaN,this.say("area",t),o&&o.next){let a=o.next;o.next=null,a()}}linkTo(t){let e=this.plan;return e===t?null:e.sub?e.entry:t.via}cross(t,e){let n=this.plan;if(!t||n===t){e();return}if(n.sub&&t.sub){this.cross(this.root,()=>this.cross(t,e));return}let s=this.linkTo(t),r=Ut(s.psi,0,0,n.R+s.link.own+.5);this.goTo(r[0],r[2],{yaw:s.psi,next:e})}toLink(t){let e=t.link.area,n=this.plan;this.cross(e,()=>{if(e.sub){let o=this.midSpot();this.goTo(o.x,o.z,{yaw:o.yaw});return}let s=n.via||e.entry,r=Ut(s.psi,0,0,e.R-2.6);this.goTo(r[0],r[2],{yaw:de(s.psi+Math.PI)})})}slot(t){let e=this.plan.N;return(Math.round(t/this.plan.step)%e+e)%e}resize(t,e){this.w=t,this.h=e,this.last.fov=NaN}tans(){let t=Math.tan(this.world.fov0*Nn/2)/this.zoom;return[t*this.w/this.h,t]}fovNow(){return 2*Math.atan(Math.tan(this.world.fov0*Nn/2)/this.zoom)/Nn}ray(t,e){let n=Math.sin(this.yaw),s=Math.cos(this.yaw),r=Math.sin(this.pitch),o=Math.cos(this.pitch),[l,c]=this.tans(),a=(2*t/this.w-1)*l,h=(1-2*e/this.h)*c,u=[-n*o+s*a+n*r*h,r+o*h,-s*o-n*a+s*r*h],f=Math.hypot(u[0],u[1],u[2]);return[u[0]/f,u[1]/f,u[2]/f]}stance(t){let e=Math.tan(this.world.fov0*Nn/2),n=e*this.w/this.h,s=Xe((this.h-this.inset.top-this.inset.bottom)/this.h,.5,1);return jf(t,n*.94,e*s*.94)}pitchFor(t,e){let n=Math.tan(this.world.fov0*Nn/2);return Math.atan2(t.cy-it.eye,e)-Math.atan((this.inset.bottom-this.inset.top)*n/this.h)}spaceAt(t,e,n={}){let s=this.plan,r=this.bayAt.get(this.slot(Math.atan2(-t,-e))),[o,l]=Be(r.psi,t,e);if(n.bay=r,n.lx=o,n.d=l,n.floor=0,l<=s.R)return n.kind="hall",n.top=s.H+it.corniceH,n;if(r.kind==="wall")return null;let c=Math.abs(o),a=r.wing;if(a&&l>s.r0)return c>a.hw||l>a.r1?null:(n.kind="room",n.top=it.galH,n);let h=a?s.r0:r.kind==="entry"?s.R+it.vest:r.kind==="rope"?s.R+Yy:r.kind==="link"?s.R+r.link.own+.6:s.R+.4;return c>Pl||l>h?null:(n.kind="tunnel",n.floor=s.floorY(t,e),n.top=n.floor+Wy+Math.sqrt(Pl*Pl-o*o),n)}cast(t,e){let n=this._a,s=80;if(!this.spaceAt(t[0],t[2],n))return null;let r=0,o=n.kind,l=n.bay;for(let c=.1;;c+=.1){let a=Math.min(c,s),h=t[1]+e[1]*a,u=this.spaceAt(t[0]+e[0]*a,t[2]+e[2]*a,n);if(!u||h>u.top||h<=u.floor){let f=r,d=a;for(let y=0;y<9;y++){let M=(f+d)/2,v=this.spaceAt(t[0]+e[0]*M,t[2]+e[2]*M,n),w=t[1]+e[1]*M;v&&w<=v.top&&w>v.floor?(f=M,o=v.kind,l=v.bay):d=M}let g=t[0]+e[0]*d,x=t[1]+e[1]*d,m=t[2]+e[2]*d,p=this.spaceAt(g,m,n);return p&&x<=p.floor?{kind:"floor",t:d,x:g,y:p.floor,z:m,from:p.kind,bay:p.bay}:{kind:"wall",t:d,x:g,y:x,z:m,from:o,bay:l,roof:!!p&&x>p.top}}if(o=u.kind,l=u.bay,r=a,a>=s)break}return null}sees(t){let e=[this.x,this.z];return sr(this.plan,e,[t.pos[0]+t.nrm[0]*.15,t.pos[2]+t.nrm[2]*.15])>.999}pickItem(t,e,n){let s=this.plan,r=2*this.tans()[1]/this.h,o=null;for(let l of s.wings)for(let c of l.items){let a=c.nrm,h=(t[0]-c.pos[0])*a[0]+(t[2]-c.pos[2])*a[2];if(h<.25)continue;let u=e[0]*a[0]+e[2]*a[2];if(u>-.02)continue;let f=-h/u;if(f>70)continue;let d=t[0]+e[0]*f,g=t[1]+e[1]*f,x=t[2]+e[2]*f,m=(d-c.pos[0])*c.right[0]+(x-c.pos[2])*c.right[2],p=g-c.cy,y=Math.max(1e-4,n*r*f),M=y/Math.max(.25,-u),v=Math.max((Math.abs(m)-c.ow/2)/M,(Math.abs(p)-c.oh/2)/y,0);if(c.label&&(v=Math.min(v,Math.max((Math.abs(m-c.label.x)-ri.w/2)/M,(Math.abs(p-c.label.y)-ri.h/2)/y,0))),v>1||o&&(v>o.miss+1e-6||v>o.miss-1e-6&&f>o.t))continue;let w=Xe(m,-c.ow/2,c.ow/2);sr(s,[t[0],t[2]],[c.pos[0]+c.right[0]*w+a[0]*.15,c.pos[2]+c.right[2]*w+a[2]*.15])<.999||(o={it:c,miss:v,t:f})}return o&&o.it}pickPerson(t,e,n){let s=this.plan,r=2*this.tans()[1]/this.h,o=e[0]*e[0]+e[2]*e[2];if(o<1e-4)return null;let l=null;for(let c of s.people){let a=((c.x-t[0])*e[0]+(c.z-t[2])*e[2])/o;if(a<.4||a>14||l&&a>l.t)continue;let h=t[1]+e[1]*a;if(h<.1||h>(c.height||1.85))continue;let u=t[0]+e[0]*a-c.x,f=t[2]+e[2]*a-c.z;Math.hypot(u,f)>.24+n*r*a||sr(s,[t[0],t[2]],[c.x,c.z])<.999||(l={who:c,t:a})}return l}deepIn(t){return Be(t.psi,this.x,this.z)[1]>this.plan.r0+.2}pick(t,e,n=6){let s=[this.x,it.eye+this.plan.floorY(this.x,this.z),this.z],r=this.ray(t,e),o=this.pickPerson(s,r,n);if(o)return{kind:"person",who:o.who};let l=this.pickItem(s,r,n);if(l)return{kind:"item",item:l};let c=this.cast(s,r);if(!c)return null;if(c.kind!=="floor"&&!c.roof&&c.t<5){let d=this.pickItem(s,r,46);if(d)return{kind:"item",item:d}}let a=this.plan,h=c.bay,u=h.wing,f=ir(a,this.x,this.z);if(h.kind==="link"&&(c.from==="tunnel"||c.from==="hall"&&c.kind!=="floor"&&!c.roof&&c.y<=a.H+.1)){let d=h.link.kind==="stairs"&&!a.sub;if(c.kind!=="floor"||d&&Be(h.psi,c.x,c.z)[1]>a.R+it.stairLand-.2||!Ni(a,c.x,c.z))return{kind:"link",bay:h}}if(c.kind==="floor"){if(h.kind==="rope"&&c.from==="tunnel")return{kind:"soon"};let d=c.x,g=c.z;if(!Ni(a,d,g)){let x=es(a,d,g);if(Math.hypot(x[0]-d,x[1]-g)>1.7)return null;d=x[0],g=x[1]}for(let x of a.people){let m=d-x.x,p=g-x.z,y=Math.hypot(m,p);if(y>=.62)continue;let M=Math.hypot(r[0],r[2])||1,v=y>.001?m/y:-r[0]/M,w=y>.001?p/y:-r[2]/M;d=x.x+v*.66,g=x.z+w*.66}if(!Ni(a,d,g)){let x=es(a,d,g);d=x[0],g=x[1]}return Math.hypot(d-this.x,g-this.z)<.25?null:{kind:"floor",x:d,z:g}}return c.from==="hall"?c.roof||c.y>a.H+.1?null:h.kind==="wing"?{kind:"room",wing:u}:h.kind==="rope"?{kind:"soon"}:h.kind==="entry"?{kind:"door"}:this.towards(c,r):c.from==="tunnel"?h.kind==="wing"?f===u.id&&this.deepIn(u)?{kind:"out",wing:u}:{kind:"room",wing:u}:h.kind==="rope"?{kind:"soon"}:h.kind==="entry"?{kind:"door"}:this.towards(c,r):f!==u.id||!this.deepIn(u)?{kind:"room",wing:u}:c.roof||c.y>it.rail+.15?null:Be(u.psi,c.x,c.z)[1]<a.r0+.3?{kind:"out",wing:u}:this.towards(c,r)}towards(t,e){let n=Math.hypot(e[0],e[2]);if(n<.2||t.t*n<2.1)return null;let s=this.plan,r=t.x-e[0]/n*1.5,o=t.z-e[2]/n*1.5;if(!Ni(s,r,o)){let l=es(s,r,o);r=l[0],o=l[1]}return Math.hypot(r-this.x,o-this.z)<.5?null:{kind:"wall",x:r,z:o,look:[t.x,it.eye+Xe(t.y-it.eye,-.25,.25),t.z]}}isAt(t){let e=this.x-t.pos[0],n=this.z-t.pos[2],s=e*t.nrm[0]+n*t.nrm[2],r=e*t.right[0]+n*t.right[2];return s>.3&&s<=this.stance(t).back+.5&&Math.abs(r)<Math.max(.5,t.ow*.3)&&Math.abs(de(Ve(this.x,this.z,t.pos[0],t.pos[2])-this.yaw))<.5}act(t){if(t)switch(t.kind){case"item":if(this.walk&&this.walk.item===t.item)return;if(!t.item.d){this.isAt(t.item)?this.say("empty",t.item):this.toItem(t.item);break}this.isAt(t.item)?this.say("quick",t.item):this.toItem(t.item);break;case"floor":this.goTo(t.x,t.z,{keep:!0,level:!0,ring:!0});break;case"wall":this.goTo(t.x,t.z,{point:t.look,ring:!0});break;case"room":this.toRoom(t.wing.id);break;case"out":this.toHall(t.wing);break;case"spot":this.goTo(t.x,t.z,{yaw:t.yaw});break;case"person":this.say("chat",t.who);break;case"soon":this.say("soon");break;case"door":this.toDoor();break;case"link":this.toLink(t.bay);break}}toItem(t){if(!t)return;if(t.wing&&t.wing.area!==this.plan.id){this.cross(ts(this.root,t.wing.area),()=>this.toItem(t));return}let e=this.stance(t);this.goTo(e.x,e.z,{item:t})}toRoom(t){let e=this.plan.wings.find(n=>n.id===t);if(e)this.goTo(e.enter.x,e.enter.z,{yaw:e.psi});else{let n=ch(this.root,t);n&&this.cross(n,()=>this.toRoom(t))}}toHall(t){let e=this.plan,n=t||e.wings.find(r=>r.id===this.ctx.where);if(n){let r=Ut(n.psi,0,0,e.R-2.2);this.goTo(r[0],r[2],{yaw:de(n.psi+Math.PI)});return}let s=Ut(e.entry.psi,0,0,e.R*.45);this.goTo(s[0],s[2],{yaw:de(e.entry.psi+Math.PI)})}toRope(t){if(this.plan.sub){this.cross(this.root,()=>this.toRope(t));return}let e=this.plan;if(!e.rope)return;let n=Ut(e.rope.psi,0,0,Math.max(e.R-8.5,Math.min(e.R-3,(e.block||0)+1.1)));this.goTo(n[0],n[2],{yaw:e.rope.psi,pitch:.09,done:t})}viewSpot(){let t=this.plan,e=Ut(t.entry.psi,0,0,t.R*.6);return{x:e[0],z:e[2],yaw:de(t.entry.psi+Math.PI)}}midSpot(){let t=this.plan,e=Ut(t.entry.psi,0,0,Math.max(t.R*.22,(t.block||0)+1.1));return{x:e[0],z:e[2],yaw:de(t.entry.psi+Math.PI)}}walkIn(t,e){let n=this.plan,s=this.midSpot(),r=n.start;this.jump(r.x,r.z,r.yaw,t?.12:0),this.goTo(s.x,s.z,{yaw:s.yaw,done:e});let o=this.walk;if(!t||!o)return;let[l,,c]=Ut(n.entry.psi,0,0,n.R+it.vest+t);this.x=l,this.z=c,o.path=hh([[l,c],...o.path.pts]),o.prof=Zd(o.path.len,0),o.approach=t}skipApproach(){if(!this.walk?.approach)return;let t=this.plan.start;this.jump(t.x,t.z,t.yaw)}toDoor(t={}){if(this.plan.sub){this.cross(this.root,()=>this.toDoor(t));return}let e=this.plan,n=Ut(e.entry.psi,0,0,e.R+it.vest-3.5);this.goTo(n[0],n[2],{yaw:e.entry.psi,brisk:!!t.brisk,done:()=>this.say("door")})}toView(){let t=this.viewSpot();this.goTo(t.x,t.z,{yaw:t.yaw})}tourStep(t){let e=this.plan.tour;if(!e.length)return;let n=this.walk&&this.walk.item||this.ctx.item,s=this.ctx.wing,r;n?r=e[(n.index+t+e.length)%e.length]:s?r=t>0?s.items[0]:s.items[s.items.length-1]:r=t>0?e[0]:e[e.length-1],this.toItem(r)}goTo(t,e,n={}){this.skipApproach();let s=this.plan;if(!Ni(s,t,e)){let g=es(s,t,e);t=g[0],e=g[1]}let r=Math.hypot(t-this.x,e-this.z);this.zoomT=1,this.fling=!1,this.tele=null;let o={yaw:null,pitch:null};if(n.item){let g=n.item;o.yaw=g.yaw,o.pitch=this.pitchFor(g,Math.max(.5,(t-g.pos[0])*g.nrm[0]+(e-g.pos[2])*g.nrm[2]))}else n.point?(o.yaw=Ve(t,e,n.point[0],n.point[2]),o.pitch=Xe(Math.atan2(n.point[1]-it.eye-s.floorY(t,e),Math.hypot(n.point[0]-t,n.point[2]-e)),-.5,.6)):n.yaw!=null?(o.yaw=de(n.yaw),o.pitch=n.pitch||0):n.keep?o.pitch=n.level?0:null:o.pitch=0;let l=ir(s,t,e),c=s.wings.find(g=>g.id===l);if(c&&this.sharpenFor(c,t,e),r<.2){this.walk=null,this.ringTo(0,0,0),this.hold={yaw:o.yaw,pitch:o.pitch,tau:.22,cap:un.turn},n.done&&n.done();return}let a=Kf(s,[this.x,this.z],[t,e]);if(!a){this.fadeTo(t,e,o.yaw==null?this.yaw:o.yaw,o.pitch==null?0:o.pitch,n.done);return}let h=hh(a,s),u=0,f=this.walk;if(f&&f.t>0){let g=Ph(f.prof,f.t),x=dr(f.path,f.s),m=dr(f.path,Math.min(f.path.len,f.s+.3)),p=dr(h,Math.min(h.len,.3)),y=Math.hypot(m[0]-x[0],m[1]-x[1])||1,M=Math.hypot(p[0]-this.x,p[1]-this.z)||1;u=Math.max(0,g*((m[0]-x[0])*(p[0]-this.x)+(m[1]-x[1])*(p[1]-this.z))/(y*M))}let d=this.walk={path:h,prof:Zd(h.len,u),t:0,s:0,n:0,foot:0,item:n.item||null,point:n.point||null,keep:!!n.keep&&a.length===2,end:o,user:!1,done:n.done||null,seen:!1,lastYaw:this.yaw,straight:a.length===2,rate:n.brisk?2.2:1,next:n.next||null};if(n.keep&&!d.keep&&(o.yaw=null),this.hold=null,!d.keep){let g=this.aimNow();g&&g.yaw!=null&&(d.t=-Xe((Math.abs(de(g.yaw-this.yaw))-.6)*.2,0,.5))}n.ring?this.ringTo(t,e,.9):this.ringTo(0,0,0),this.say("used","walk")}fadeTo(t,e,n,s,r){this.walk=null,this.hold=null,this.ringTo(0,0,0),this.tele={t:.17,x:t,z:e,yaw:n,pitch:s,done:r},this.say("fade",!0)}jump(t,e,n,s=0){let r=this.plan;if(!Ni(r,t,e)){let o=es(r,t,e);t=o[0],e=o[1]}this.x=t,this.z=e,this.yaw=de(n),this.pitch=Xe(s,un.lo,un.hi),this.walk=null,this.hold=null,this.tele=null,this.fling=!1,this.vy=this.vp=0,this.zoom=this.zoomT=1,this.ringTo(0,0,0),this.refresh(!0)}paceSpot(t){let e=this.plan,n=-Math.sin(this.yaw)*t,s=-Math.cos(this.yaw)*t,r=[this.x,this.z],o=h=>{let u=[this.x+n*h,this.z+s*h];if(!to(e,r,u,.3))return!1;for(let f of e.people)if((f.x-u[0])*(f.x-u[0])+(f.z-u[1])*(f.z-u[1])<.55*.55)return!1;return!0},l=2.2,c=l;if(!o(c)){let h=0,u=l;for(let f=0;f<6;f++){let d=(h+u)/2;o(d)?h=d:u=d}c=h}if(c>=.35)return[this.x+n*c,this.z+s*c];let a=es(e,this.x+n*1.6,this.z+s*1.6);return Math.hypot(a[0]-this.x,a[1]-this.z)>.5&&to(e,r,[a[0],a[1]],.3)?[a[0],a[1]]:null}stepBack(){let t=this.paceSpot(-1);return t&&this.goTo(t[0],t[1],{keep:!0}),!!t}stepOn(){let t=this.paceSpot(1);return t&&this.goTo(t[0],t[1],{keep:!0,level:!0}),!!t}turn(t,e=!1){let n=this.hold&&this.hold.yaw!=null?this.hold.yaw:this.yaw;this.walk&&(this.walk.user=!0),this.fling=!1,this.hold={yaw:de(n+t),pitch:Math.abs(t)>2?0:null,tau:e?.12:.2,cap:e?5:4},this.say("used","look")}faceBay(t){let e=this.plan,n=h=>Ut(h.psi,0,0,e.R),s=h=>{let u=n(h);return Ve(this.x,this.z,u[0],u[2])},r=h=>{let u=n(h);return Math.hypot(u[0]-this.x,u[2]-this.z)<1.2},o=this.hold&&this.hold.bay||!this.walk&&this.ctx.bay||null,l=o&&!r(o)?s(o):this.hold&&this.hold.yaw!=null?this.hold.yaw:this.yaw,c=null,a=1/0;for(let h of e.bays){if(h.kind==="niche"||h.kind==="wall"||h===o||r(h))continue;let u=de(s(h)-l)*t;u<.03&&(u+=Math.PI*2),u<a&&(a=u,c=h)}c&&(this.walk&&(this.walk.user=!0),this.fling=!1,this.zoomT=1,this.hold={yaw:s(c),pitch:0,tau:.2,cap:4,bay:c},this.say("used","look"))}aimNow(){if(this.hold)return this.hold;let t=this.walk;if(!t||t.user)return null;let e=this._aim,n=t.path.len-t.s;if(e.cap=un.turn,t.item){let s=t.item,r=s.pos[0]-this.x,o=s.pos[2]-this.z;return((this.tick&3)===0||n<2.4)&&(t.seen=-(r*s.nrm[0]+o*s.nrm[2])>.3&&(n<2.4||this.sees(s))),t.seen?(e.yaw=Ve(this.x,this.z,s.pos[0],s.pos[2]),e.pitch=this.pitchFor(s,Math.hypot(r,o)),e.tau=.24):(e.yaw=this.ahead(t),e.pitch=0,e.tau=.26),e}if(t.keep)return e.yaw=null,e.pitch=t.end.pitch,e.tau=.35,e;if(t.point&&n>6)return e.yaw=this.ahead(t),e.pitch=0,e.tau=.28,e;if(t.point)return e.yaw=Ve(this.x,this.z,t.point[0],t.point[2]),e.pitch=Xe(Math.atan2(t.point[1]-it.eye-this.plan.floorY(this.x,this.z),Math.hypot(t.point[0]-this.x,t.point[2]-this.z)),-.5,.6),e.tau=.3,e;if(e.yaw=t.end.yaw!=null&&n<Math.min(1.8,.45*t.path.len)?t.end.yaw:this.ahead(t),e.pitch=t.end.pitch==null?0:t.end.pitch,e.tau=.28,n>1){let s=this.plan,r=dr(t.path,Math.min(t.path.len,t.s+2.2)),o=s.floorY(r[0],r[1])-s.floorY(this.x,this.z);o&&(e.pitch=Xe(Math.atan2(o,2.2)*.75,-.4,.4))}return e}ahead(t){if(t.path.len-t.s>.35){let e=dr(t.path,Math.min(t.path.len,t.s+1.4+.22*Math.max(0,Ph(t.prof,t.t)-6)));t.lastYaw=Ve(this.x,this.z,e[0],e[1])}return t.lastYaw}arrive(){let t=this.walk;if(this.walk=null,this.ring.to=0,!t.user){let e=t.end.yaw!=null?t.end.yaw:t.keep?null:t.lastYaw;this.hold={yaw:e,pitch:t.end.pitch,tau:.22,cap:un.turn}}this.refresh(!0),t.done&&t.done()}update(t){if(!this.plan)return!1;t=Math.min(Math.max(t,0),.1),this.tick++;let e=!1;if(this.tele){e=!0;let a=this.tele;a.t-=t,a.t<=0&&(this.jump(a.x,a.z,a.yaw,a.pitch),this.say("fade",!1),a.done&&a.done())}let n=this.walk;if(n&&(e=!0,n.t+=t*(n.rate||1),n.t>0)){let a=Math.min(n.path.len,Zy(n.prof,n.t)),h=dr(n.path,a),u=Ph(n.prof,n.t);this.x=h[0],this.z=h[1],n.s=a,n.foot+=Math.min(u,Yd)*t*(n.rate||1);let f=Math.floor(n.foot/qy);f!==n.n&&(n.n=f,this.say("step",Math.min(u,Yd),this.floorAt(h[0],h[1])));for(let d of this.plan.links){let[g,x]=Be(d.psi,this.x,this.z);if(Math.abs(g)<Pl+.4&&x>this.plan.R+d.link.own+.3){this.switchTo(d.link.area);break}}this.walk===n&&n.t>=n.prof.T&&this.arrive()}let s=this.drag&&this.drag.moved?null:this.aimNow();if(s){e=!0;let a=!this.walk;s.yaw!=null?([this.yaw,this.vy]=Jd(this.yaw,this.vy,s.yaw,s.tau,s.cap,t,!0),(Math.abs(de(s.yaw-this.yaw))>.002||Math.abs(this.vy)>.01)&&(a=!1)):this.vy=0,s.pitch!=null?([this.pitch,this.vp]=Jd(this.pitch,this.vp,s.pitch,s.tau,s.cap,t,!1),(Math.abs(s.pitch-this.pitch)>.002||Math.abs(this.vp)>.01)&&(a=!1)):this.vp=0,a&&this.hold===s&&(s.yaw!=null&&(this.yaw=de(s.yaw)),s.pitch!=null&&(this.pitch=s.pitch),this.hold=null,this.vy=this.vp=0,this.refresh(!0))}else if(this.fling){e=!0,this.yaw=de(this.yaw+this.vy*t),this.pitch+=this.vp*t;let a=Math.exp(-t/.28);this.vy*=a,this.vp*=a,Math.hypot(this.vy,this.vp)<.03&&(this.fling=!1,this.vy=this.vp=0)}this.pitch=Xe(this.pitch,un.lo,un.hi),Math.abs(this.zoomT-this.zoom)>.001?(e=!0,this.zoom+=(this.zoomT-this.zoom)*(1-Math.exp(-t/.1))):this.zoom=this.zoomT;let r=this.hov;if(r&&!this.drag&&!this.locked&&(r.dirty||e)){r.dirty=!1;let a=this.pick(r.x,r.y,4);this.walk||(a&&(a.kind==="floor"||a.kind==="wall"||a.kind==="spot")?this.ringTo(a.x,a.z,.5):this.ring.to=0),this.el&&(this.el.style.cursor=a?"pointer":"grab")}let o=this.ring;Math.abs(o.to-o.a)>.004?(o.a+=(o.to-o.a)*(1-Math.exp(-t/.1)),e=!0):o.a=o.to,(o.sx!==o.x||o.sz!==o.z||o.sa!==o.a)&&(this.world.setRing(o.x,o.z,o.a),o.sx=o.x,o.sz=o.z,o.sa=o.a);let l=this.last,c=this.fovNow();return(l.x!==this.x||l.z!==this.z||l.yaw!==this.yaw||l.pitch!==this.pitch||l.fov!==c)&&(this.world.place(this.x,this.z,this.yaw,this.pitch,c),l.x=this.x,l.z=this.z,l.yaw=this.yaw,l.pitch=this.pitch,l.fov=c,this.stale=!0),this.since+=t,this.stale&&this.since>.15&&this.refresh(!1),e||!!this.drag}floorAt(t,e){let n=this.spaceAt(t,e,this._a);return n&&n.kind==="room"?"oak":"stone"}ringTo(t,e,n){let s=this.ring;n>0&&(s.x=t,s.z=e),s.to=n}faced(t){let e=null,n=1/0;for(let s of t.items){let r=this.x-s.pos[0],o=this.z-s.pos[2],l=r*s.nrm[0]+o*s.nrm[2],c=r*s.right[0]+o*s.right[2];if(l<.6||l>s.maxBack+2.4||Math.abs(c)>s.ow/2+1.1)continue;let a=Math.abs(de(Ve(this.x,this.z,s.pos[0],s.pos[2])-this.yaw));if(a>30*Nn)continue;let h=a+.08*Math.abs(c)+.03*l-(s===this.ctx.item?.12:0);h<n&&(n=h,e=s)}return e}facedBay(t){let e=this.plan;if(t==="entry"&&Math.abs(de(this.yaw-e.entry.psi))<60*Nn)return e.entry;if(t.startsWith("link:")){let r=e.links.find(o=>"link:"+o.link.to===t);return r&&Math.abs(de(this.yaw-r.psi))<75*Nn?r:null}let n=null,s=Math.max(24*Nn,.55*e.step);for(let r of e.bays){if(r.kind==="niche"||r.kind==="wall"||Be(r.psi,this.x,this.z)[1]>e.R-.3)continue;let o=Ut(r.psi,0,0,e.R),l=Math.abs(de(Ve(this.x,this.z,o[0],o[2])-this.yaw));l<s&&(s=l,n=r)}return n}refresh(t){let e=this.plan,n=this.ctx,s=this.walk;this.since=0,this.stale=!1;let r=ir(e,this.x,this.z),o=e.wings.find(u=>u.id===r)||null,l=null,c=null,a=n.canBack;s?s.item&&s.item.wing===o&&Math.hypot(s.item.pos[0]-this.x,s.item.pos[2]-this.z)<3.6&&(l=s.item):(o?l=this.faced(o):c=this.facedBay(r),a=!!this.paceSpot(-1));let h=!!s;n.where!==r&&(o&&this.sharpenFor(o,this.x,this.z),this.say("enter",r,o,n.where)),(t||n.where!==r||n.item!==l||n.bay!==c||n.canBack!==a||n.walking!==h)&&(this.ctx={where:r,wing:o,item:l,bay:c,canBack:a,walking:h,area:e},this.say("ctx",this.ctx))}sharpenFor(t,e,n){let s=r=>(r.pos[0]-e)*(r.pos[0]-e)+(r.pos[2]-n)*(r.pos[2]-n);this.world.sharpen(t.items.filter(r=>r.d).sort((r,o)=>s(r)-s(o)))}bookmark(){let t=this.plan,e=this.ctx,n={yaw:this.yaw,pitch:this.pitch,area:t.id},s=t.wings.find(r=>r.id===e.where);if(e.item&&this.isAt(e.item)&&(n.item=e.item.id),s){let[r,o]=Be(s.psi,this.x,this.z);n.room=s.id,n.lx=r,n.d=o-t.r0,n.rel=de(this.yaw-s.psi)}else{let r=this.bayAt.get(this.slot(Math.atan2(-this.x,-this.z))),[o,l]=Be(r.psi,this.x,this.z);n.bay=r.kind==="entry"?"entry":r.kind==="rope"?"rope":r.kind==="link"?"link:"+r.link.to:r.i,n.lx=o/t.R,n.d=l/t.R,n.rel=de(this.yaw-r.psi),(e.where==="entry"||l>t.R)&&(n.vest=l-t.R,n.lx=o)}return n}restore(t){let e=this.root,n=t&&t.item&&e.all.items.find(h=>h.id===t.item),s=n&&ts(e,n.wing.area)||t&&t.room&&ch(e,t.room)||t&&t.area&&!t.room&&ts(e,t.area)||e;s!==this.plan&&(this.useArea(s),this.world.setArea(s),this.say("area",s));let r=s.start.x,o=s.start.z,l=s.start.yaw,c=t?t.pitch:0,a=t&&t.room&&s.wings.find(h=>h.id===t.room);if(n){let h=this.stance(n);r=h.x,o=h.z,l=n.yaw,c=this.pitchFor(n,h.back)}else if(a){let h=Ut(a.psi,t.lx,0,s.r0+Math.min(t.d,a.L-.8));r=h[0],o=h[2],l=a.psi+t.rel}else if(t&&t.bay!=null){let h=(t.bay==="entry"?s.entry:t.bay==="rope"?s.rope:typeof t.bay=="string"?s.links.find(f=>"link:"+f.link.to===t.bay):s.bays[Math.min(t.bay,s.bays.length-1)])||s.entry,u=t.vest!=null?Ut(h.psi,t.lx,0,s.R+t.vest):Ut(h.psi,t.lx*s.R,0,t.d*s.R);r=u[0],o=u[2],l=h.psi+t.rel}this.jump(r,o,l,c)}attach(t){this.el=t,t.addEventListener("pointerdown",e=>this.down(e)),t.addEventListener("pointermove",e=>this.move(e)),t.addEventListener("pointerup",e=>this.up(e,!1)),t.addEventListener("pointercancel",e=>this.up(e,!0)),t.addEventListener("pointerleave",e=>{e.pointerType==="mouse"&&!this.drag&&(this.hov=null,this.walk||(this.ring.to=0))}),t.addEventListener("wheel",e=>this.wheel(e),{passive:!1}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.style.cursor="grab"}grab(){this.walk&&(this.walk.user=!0),this.hold=null,this.fling=!1,this.vy=this.vp=0,this.say("used","look")}down(t){if(!(this.locked||t.pointerType==="mouse"&&t.button!==0)){try{this.el.setPointerCapture(t.pointerId)}catch{}if(this.ptr.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.fling&&(this.fling=!1,this.vy=this.vp=0),this.ptr.size===1)this.drag={id:t.pointerId,x0:t.clientX,y0:t.clientY,t0:t.timeStamp,moved:!1,touch:t.pointerType!=="mouse",trail:[]},this.drag.touch||(this.el.style.cursor="grabbing");else if(this.ptr.size===2){let[e,n]=[...this.ptr.values()];this.pinch={d0:Math.hypot(e.x-n.x,e.y-n.y)||1,z0:this.zoom,mx:(e.x+n.x)/2,my:(e.y+n.y)/2},this.drag&&(this.drag.moved=!0),this.grab()}}}move(t){let e=this.ptr.get(t.pointerId);if(!e){t.pointerType==="mouse"&&(this.hov={x:t.clientX,y:t.clientY,dirty:!0});return}let n=t.clientX-e.x,s=t.clientY-e.y;e.x=t.clientX,e.y=t.clientY;let r=2*this.tans()[1]/this.h;if(this.pinch&&this.ptr.size>=2){let[c,a]=[...this.ptr.values()],h=this.pinch,u=(c.x+a.x)/2,f=(c.y+a.y)/2;this.yaw=de(this.yaw+(u-h.mx)*r),this.pitch=Xe(this.pitch+(f-h.my)*r,un.lo,un.hi),h.mx=u,h.my=f,this.zoomAbout(u,f,Xe(h.z0*Math.hypot(c.x-a.x,c.y-a.y)/h.d0,1,un.zoom));return}let o=this.drag;if(!o||o.id!==t.pointerId)return;if(!o.moved){if(Math.hypot(t.clientX-o.x0,t.clientY-o.y0)<(o.touch?9:5))return;o.moved=!0,this.grab()}let l=o.touch&&this.w<this.h?1.35:1;for(this.yaw=de(this.yaw+n*r*l),this.pitch=Xe(this.pitch+s*r,un.lo,un.hi),o.trail.push([t.timeStamp,n*r*l,s*r]);o.trail.length>12;)o.trail.shift()}up(t,e){if(!this.ptr.has(t.pointerId))return;this.ptr.delete(t.pointerId);try{this.el.releasePointerCapture(t.pointerId)}catch{}if(this.pinch){if(this.ptr.size<2){this.pinch=null;let h=[...this.ptr.entries()][0];this.drag=h?{id:h[0],x0:h[1].x,y0:h[1].y,t0:t.timeStamp,moved:!0,touch:!0,trail:[]}:null}return}let n=this.drag;if(!n||n.id!==t.pointerId||(this.drag=null,n.touch||(this.el.style.cursor="grab"),e))return;if(!n.moved){t.timeStamp-n.t0<700&&this.tap(t.clientX,t.clientY,n.touch);return}let s=0,r=0,o=t.timeStamp;for(let[h,u,f]of n.trail)t.timeStamp-h<90&&(s+=u,r+=f,o=Math.min(o,h));let l=Math.max(.03,(t.timeStamp-o)/1e3+.016),c=s/l,a=r/l;Math.hypot(c,a)>.25&&(this.vy=Xe(c,-5,5),this.vp=Xe(a,-5,5),this.fling=!0)}zoomAbout(t,e,n){let[s,r]=this.tans(),o=2*t/this.w-1,l=1-2*e/this.h;this.zoom=this.zoomT=n;let[c,a]=this.tans();this.yaw=de(this.yaw-(Math.atan(o*s)-Math.atan(o*c))),this.pitch=Xe(this.pitch+(Math.atan(l*r)-Math.atan(l*a)),un.lo,un.hi)}wheel(t){if(t.preventDefault(),this.locked)return;let e=Xe(this.zoomT*Math.exp(-t.deltaY*(t.ctrlKey?.01:.0016)),1,un.zoom);e!==this.zoom&&(this.grab(),this.zoomAbout(t.clientX,t.clientY,e))}tap(t,e,n){this.locked||this.say("tap")===!0||this.act(this.pick(t,e,n?16:5))}key(t){if(this.locked||t.metaKey||t.ctrlKey||t.altKey)return!1;switch(t.key){case"ArrowUp":case"w":case"W":return this.stepOn(),!0;case"ArrowDown":case"s":case"S":return this.stepBack(),!0;case"ArrowLeft":case"a":case"A":return this.turn(30*Nn,!0),!0;case"ArrowRight":case"d":case"D":return this.turn(-30*Nn,!0),!0}return!1}};var Jy="http://www.w3.org/2000/svg",Nl="#e6dcc4",$d=["#2b2623","#8a5a2c","#c3c7cd","#d9a520"],Hn=it.archW/2,Se=i=>String(i).split(/\s+/).filter(Boolean).map(t=>"h3-"+t).join(" ");function ie(i,t,...e){let n=document.createElement(i);t&&(n.className=Se(t));for(let s of e)s!=null&&n.append(s);return n}function xn(i,t,...e){let n=ie("button",i,...e);return n.type="button",t&&n.setAttribute("aria-label",t),n}function Tn(i,t){let e=document.createElementNS(Jy,i);for(let n in t)e.setAttribute(n,n==="class"?Se(t[n]):t[n]);return e}var $y={back:["M15 5l-7 7 7 7"],next:["M9 5l7 7-7 7"],close:["M6 6l12 12M18 6L6 18"],more:["M7 14.5l5-5 5 5"],map:["M9 4.5L3.5 6.5v13L9 17.5l6 2 5.5-2v-13L15 6.5l-6-2z","M9 4.5v13M15 6.5v13"],sndOn:["M4 9.5v5h3.2l4.8 4v-13l-4.8 4H4z","M15.6 9.2a4 4 0 010 5.6M18.2 6.6a7.6 7.6 0 010 10.8"],sndOff:["M4 9.5v5h3.2l4.8 4v-13l-4.8 4H4z","M16.2 9.6l4.8 4.8M21 9.6l-4.8 4.8"],arch:["M6.5 20V11a5.5 5.5 0 0111 0v9"],person:["M12 4.5a3.2 3.2 0 110 6.4 3.2 3.2 0 010-6.4z","M5.5 20v-1.5a6.5 6.5 0 0113 0V20"],zoom:["M10.5 4a6.5 6.5 0 110 13 6.5 6.5 0 010-13z","M15.5 15.5L21 21M8 10.5h5M10.5 8v5"]};function _i(i,t){let e=Tn("svg",{viewBox:"0 0 24 24",class:"ic"+(t?" "+t:""),"aria-hidden":"true"});for(let n of $y[i])e.append(Tn("path",{d:n}));return e}var Ky=i=>(i.first?i.when:i.who||i.when)||"",jy=i=>new Date(i).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),Qy=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},t_=()=>{try{return window.matchMedia("(pointer: coarse)").matches}catch{return!0}},Dl=class{constructor(t,e){this.root=t,this.app=e,this.plan=null,this.ctx=null,this.open="",this.quick=null,this.hintOn=!1,this.tt=0,this.ht=0,this.capKey="",this.make()}make(){let{nav:t}=this.app,e=()=>this.app.sound.tick(),n=(r,o,l)=>(r.addEventListener("click",c=>{c.stopPropagation(),l||e(),o(c)}),r);this.veil=ie("div","veil"),this.backTxt=ie("b","","Leave hall"),this.backBtn=n(xn("leave","Leave hall",_i("back"),this.backTxt),()=>this.goBack()),this.top=ie("div","top",this.backBtn),this.visN=ie("b","","0"),this.visT=ie("span","","visitors"),this.vis=n(xn("vis","",_i("person"),this.visN,this.visT),()=>this.visInfo()),this.vis.setAttribute("aria-expanded","false"),this.visCard=ie("div","visinfo"),this.visCard.setAttribute("role","status"),this.top.append(this.vis,this.visCard),this.toastEl=ie("div","toast"),this.toastEl.setAttribute("role","status"),this.hint=ie("div","hint","Drag to look around. "+(t_()?"Tap":"Click")+" where you want to go."),this.capTitle=ie("b"),this.capMore=_i("more","more"),this.capMid=n(xn("mid","",ie("span","txt",this.capTitle),this.capMore),()=>this.capTap()),this.capGo=n(xn("go","","Go in"),()=>{let r=this.ctx&&this.ctx.bay;r&&r.wing?t.toRoom(r.wing.id):r&&r.kind==="link"&&t.toLink(r)}),this.capPrev=n(xn("arrow","Previous",_i("back")),()=>this.capStep(-1)),this.capNext=n(xn("arrow","Next",_i("next")),()=>this.capStep(1)),this.cap=ie("div","cap",this.capPrev,this.capMid,this.capGo,this.capNext),this.place=n(xn("place","Exhibits",_i("map"),ie("b","","Exhibits")),()=>this.show("rooms")),this.foot=ie("div","foot",this.cap,ie("div","low",this.place)),this.qBody=ie("div","qbody"),this.qv=ie("div","quick",n(xn("x","Close",_i("close")),()=>this.closeQuick()),this.qBody),this.scrim=ie("div","scrim"),this.scrim.addEventListener("click",()=>{this.open&&this.hide()});let s=(r,o)=>{let l=ie("div","body"),c=n(xn("x","Close",_i("close")),()=>this.hide()),a=ie("div","sheet "+r,ie("header","",ie("h2","",o),c),l);return a.setAttribute("role","dialog"),a.setAttribute("aria-label",o),{s:a,body:l,x:c}};this.rooms=s("rooms","Exhibits"),this.rooms.body.classList.add("scroll"),this.bubName=ie("b"),this.bubText=ie("span"),this.bub=ie("div","bub",this.bubName,this.bubText),this.bub.setAttribute("role","status"),this.talker=null,this.root.append(this.veil,this.top,this.toastEl,this.hint,this.bub,this.foot,this.qv,this.scrim,this.rooms.s)}guest(){return this.app.visit||null}hallName(){let t=this.guest();return t?t.hall:"Your hall"}setPlan(t){this.plan=t,this.capKey="",this.hush(),this.quick&&this.closeQuick(!1);let e=t.all.people.filter(n=>!t.deco||!n.wing||n.wing.id!==t.deco).length;this.visN.textContent=e.toLocaleString("en-US"),this.visT.textContent=e===1?"visitor":"visitors",this.vis.setAttribute("aria-label",e+(e===1?" visitor":" visitors")+(this.guest()?" in this museum":" in your museum"))}area(){this.capKey="",this.hush(),this.quick&&this.closeQuick(!1)}toast(t){let e=this.toastEl;e.textContent=t,e.classList.add(Se("on")),clearTimeout(this.tt),this.tt=setTimeout(()=>e.classList.remove(Se("on")),2e3)}visInfo(t=!this.visCard.classList.contains(Se("on"))){let e=this.visCard;if(t){let n=this.app.visits||{},s=n.perDrop||10,r=n.capH||24;e.replaceChildren(ie("b","","Visitors")),this.guest()||e.append(ie("p","","Every "+s+" visitors leave you a paint drop."),ie("p","","They keep coming while you're away, up to "+r+" hours' worth.")),e.append(ie("p","","More paintings, better frames and nicer decorated rooms bring more people.")),this.hush(),this.quick&&this.closeQuick(!1),this.hintStop(),clearTimeout(this.vt),this.vt=setTimeout(()=>this.visInfo(!1),9e3)}else clearTimeout(this.vt);e.classList.toggle(Se("on"),t),this.vis.setAttribute("aria-expanded",t?"true":"false")}chat(t){let e=this.plan;if(!e||!t)return;let n=zd(this.app.nav.plan||e,t);if(!n)return;this.app.sound.tick(),this.quick&&this.closeQuick(!1),this.hintStop(),this.bubName.textContent=po(t).name,this.bubText.textContent=n,this.talker=t;let s=this.bub;s.classList.remove(Se("on")),s.offsetWidth,s.classList.add(Se("on")),this.placeBub(),clearTimeout(this.bt),this.bt=setTimeout(()=>this.hush(),3200+n.length*45)}soon(){this.guest()?this.toast("More rooms coming"):this.app.soon()}hush(){clearTimeout(this.bt),this.talker=null,this.bub.classList.remove(Se("on"))}placeBub(){let t=this.talker;if(!t)return;let e=this.app.project(t.x,(t.height||1.8)+.15,t.z);if(!e){this.hush();return}let n=this.bub,s=this.root.clientWidth||window.innerWidth,r=Math.min(n.offsetWidth/2,s/2-10),o=Math.max(10+r,Math.min(s-10-r,e.x));n.style.left=o+"px",n.style.top=Math.max(n.offsetHeight+70,e.y)+"px",n.style.setProperty("--tail",e.x-o+"px")}fade(t){this.veil.classList.toggle(Se("on"),!!t)}day(t){this.veil.classList.toggle(Se("day"),!!t),this.veil.classList.toggle(Se("on"),!!t),this.busy()}busy(){document.body.classList.toggle("h3card",!!(this.quick||this.open||this.veil.classList.contains(Se("day"))))}used(t){t==="walk"&&this.hintOn&&this.hintStop()}hintStart(){this.hintOn=!0,this.hint.classList.add(Se("on")),clearTimeout(this.ht),this.ht=setTimeout(()=>this.hintStop(),12e3)}hintStop(){this.hintOn=!1,this.hint.classList.remove(Se("on")),clearTimeout(this.ht)}reset(){this.quick&&this.closeQuick(!1),this.open&&(this[this.open].s.classList.remove(Se("on")),this.scrim.classList.remove(Se("on")),this.top.inert=this.foot.inert=!1,this.open=""),this.hintStop(),this.day(!1),this.hush(),this.visInfo(!1),this.toastEl.classList.remove(Se("on")),this.app.nav.locked=!1,this.leaving=!1}goBack(){if(this.visCard.classList.contains(Se("on"))){this.visInfo(!1);return}if(this.quick){this.closeQuick();return}let t=this.app.nav;if(this.leaving||t.locked||Qy()){this.leaving=!1,this.app.leave();return}this.leaving=!0,this.hintStop(),t.toDoor({brisk:!0})}layout(){let t=this.quick?this.qv:this.foot,e=getComputedStyle(t),n=this.top.offsetTop+this.top.offsetHeight+8,s=t.offsetHeight+(parseFloat(e.bottom)||0)+8;this.app.nav.inset={top:n,bottom:s}}setCtx(t){this.ctx=t;{let e=this.guest()?"Leave museum":"Leave hall";this.backBtn.setAttribute("aria-label",e),this.backTxt.textContent=e}this.caption(t),this.quick&&!t.walking&&t.item!==this.quick&&this.closeQuick(!1)}caption(t){let e="hall",n=(this.app.nav.plan||{}).sub?this.app.nav.plan.name:this.hallName();if(t.item)e="pic",n=t.item.d?t.item.p.name:"Empty frame";else if(t.wing)e="room",n=t.wing.x.name;else if(t.walking){this.cap.classList.add(Se("moving"));return}else t.bay&&t.bay.kind==="wing"?(e="arch",n=t.bay.wing.x.name):t.bay&&t.bay.kind==="rope"?(e="note",n="Coming soon"):t.bay&&t.bay.kind==="link"?(e="arch",n=t.bay.link.name):t.bay&&t.bay.kind==="entry"&&(e="note",n="Way out");this.cap.classList.remove(Se("moving"));let s=e+"|"+n;if(s===this.capKey)return;this.capKey=s,this.cap.dataset.mode=e,this.capTitle.textContent=n;let r=e==="pic"||e==="room";this.capPrev.setAttribute("aria-label",r?"The picture before":"Turn to the arch on the left"),this.capNext.setAttribute("aria-label",r?"The next picture":"Turn to the arch on the right"),this.capMid.setAttribute("aria-label",e==="pic"?"About "+n:e==="arch"?"Go in to "+n:n)}capTap(){let t=this.ctx;if(t)if(t.item)this.openQuick(t.item);else{if(t.wing||!t.bay)return;t.bay.wing?this.app.nav.toRoom(t.bay.wing.id):t.bay.kind==="link"?this.app.nav.toLink(t.bay):t.bay.kind==="rope"?this.soon():t.bay.kind==="entry"&&this.app.nav.toDoor()}}capStep(t){let e=this.ctx,n=this.app.nav;e&&(e.wing||e.item||n.walk&&n.walk.item)?n.tourStep(t):n.faceBay(-t)}openQuick(t){if(!t)return;if(this.visInfo(!1),!t.d){this.guest()?this.toast("Not painted yet"):this.app.pick&&this.app.pick(t.x.id);return}let e=t.p,n=this.qBody,s=ie("div","tiers");if(n.replaceChildren(ie("h2","",e.name)),t.d){e.by&&n.append(ie("p","","Inspired by "+e.by+(e.year?", "+String(e.year).replace(/^c\.\s*/,""):"")));let r=this.guest();n.append(ie("p","you","Painted by "+(r?r.by:"you")+" \xB7 "+jy(t.d.at))),ah.forEach(([,a,h],u)=>{let f=ie("i");f.style.background=$d[u+1],s.append(ie("span","tier"+(t.stars===u+1?" on":""),f,h+" "+a+"%"))});let o=xn("btn","","Repaint"),l=xn("btn gold","","Share"),c=xn("btn look","See it full screen",_i("zoom"),ie("span","","Look closer"));c.addEventListener("click",a=>{a.stopPropagation(),this.app.view&&this.app.view(t.src)}),o.addEventListener("click",a=>{a.stopPropagation(),this.app.repaint(t.src)}),l.addEventListener("click",a=>{a.stopPropagation(),this.app.share(t.src)}),r?n.append(s,...this.app.canView?[c]:[]):n.append(s,c,ie("div","row",o,l))}else{let r=xn("btn gold","","Paint it");r.addEventListener("click",o=>{o.stopPropagation(),this.app.paint(t.src)}),n.append(ie("p","","Not painted yet"),ie("div","row",r))}this.quick=t,this.app.quick(t.src),this.qv.classList.add(Se("on")),this.foot.classList.add(Se("away")),this.busy(),this.hintStop(),this.layout(),this.app.nav.toItem(t)}closeQuick(t=!0){let e=this.quick;if(!e)return;this.quick=null,this.app.quick(null),this.qv.classList.remove(Se("on")),this.foot.classList.remove(Se("away")),this.busy(),this.layout();let n=this.app.nav;t&&!n.walk&&n.ctx.item===e&&n.toItem(e)}tapped(){return this.leaving=!1,this.visCard.classList.contains(Se("on"))?(this.visInfo(!1),!0):(this.talker&&this.hush(),this.quick?(this.closeQuick(),!0):!1)}show(t){this.visInfo(!1),this.quick&&this.closeQuick(!1),this.open&&this[this.open].s.classList.remove(Se("on")),this.fillRooms(),this.open=t,this.scrim.classList.add(Se("on")),this[t].s.classList.add(Se("on")),this[t].body.scrollTop=0,this.top.inert=this.foot.inert=!0,this.busy(),this.app.nav.locked=!0,this.hintStop();try{this[t].x.focus({preventScroll:!0})}catch{}}hide(){if(!this.open)return;this[this.open].s.classList.remove(Se("on")),this.scrim.classList.remove(Se("on")),this.top.inert=this.foot.inert=!1,this.open="",this.busy(),this.app.nav.locked=!1,this.leaving=!1}key(t){return t.metaKey||t.ctrlKey||t.altKey?!1:t.key==="Escape"?this.open?(this.hide(),!0):this.quick?(this.closeQuick(),!0):(this.goBack(),!0):t.key==="m"||t.key==="M"?(this.open==="rooms"?this.hide():this.open||this.show("rooms"),!0):!1}fillRooms(){let t=this.plan,e=this.app.nav,n=e.plan||t,s=this.ctx||{},r=s.wing?s.wing.id:"hall",o=F=>()=>{this.app.sound.tick(),this.hide(),F()},l=1/0,c=-1/0,a=1/0,h=-1/0,u=(F,z)=>z.map(([I,B])=>{let C=Ut(F,I,0,B);return l=Math.min(l,C[0]),c=Math.max(c,C[0]),a=Math.min(a,C[2]),h=Math.max(h,C[2]),C[0].toFixed(2)+","+C[2].toFixed(2)}).join(" "),f=Tn("svg",{class:"map",role:"img","aria-label":this.guest()?"A plan of the hall":"A plan of your hall"}),d=(F,z,I,B,C)=>{let k=Tn("polygon",{points:F,class:z});return I&&(k.style.fill=I),B&&(k.addEventListener("click",B),k.setAttribute("role","button"),k.setAttribute("aria-label",C)),f.append(k),k},g=F=>[[-Hn,n.R-.3],[-Hn,F],[Hn,F],[Hn,n.R-.3]];n.rope&&d(u(n.rope.psi,g(n.R+3.4)),"soon","",o(()=>this.soon()),"Coming soon"),n.sub||d(u(n.entry.psi,g(n.R+it.vest)),"stone",Nl);let x=[],m=n.wings.length>8,p=(F,z,I,B,C)=>{let[k,,L]=Ut(F,0,0,(z+I)/2),O=90-F*180/Math.PI,H=O>90?O-180:O,V=Tn("text",{class:"map-name"+C,x:k,y:L,"font-size":Math.min(2.15,(I-z-1)/(B.length*.65)),transform:`rotate(${H} ${k} ${L})`,"aria-hidden":"true"});V.textContent=B,f.append(V)};for(let F of n.bays)if(F.kind==="link"){let z=it.galW/2,I=n.r0+11,B=o(()=>e.toLink(F)),C=F.link.area.sub?F.link.name:this.hallName();if(d(u(F.psi,[[-Hn,n.R-.3],[-Hn,n.r0],[-z,n.r0],[-z,I],[z,I],[z,n.r0],[Hn,n.r0],[Hn,n.R-.3]]),"stone",Nl,B,C),m){let[k,,L]=Ut(F.psi,0,0,I);x.push({name:C,x:k,z:L,open:B})}else p(F.psi,n.r0,I,C," map-hall")}for(let F of n.wings){let z=[[-Hn,n.R-.3],[-Hn,F.r0],[-F.hw,F.r0],[-F.hw,F.r1],[F.hw,F.r1],[F.hw,F.r0],[Hn,F.r0],[Hn,n.R-.3]];if(d(u(F.psi,z),"room"+(r===F.id?" here":""),F.color,o(()=>e.toRoom(F.id)),F.x.name),m){let[I,,B]=Ut(F.psi,0,0,F.r1);x.push({name:F.x.name,x:I,z:B,open:o(()=>e.toRoom(F.id))})}else p(F.psi,F.r0,F.r1,F.x.name,"")}let y=[];for(let F=0;F<n.N;F++){let z=(F+.5)*n.step;y.push([-Math.sin(z)*n.Rc,Math.cos(z)*n.Rc])}d(u(0,y),"stone"+(r==="hall"?" here":""),Nl,o(()=>e.toView()),n.sub?n.name:this.hallName());let M=Math.max(c-l,h-a),v=Math.max(.5,M*.019),w=Math.max(2.2,M*.085),T=e.yaw,_=F=>(e.x-Math.sin(T+F)*w).toFixed(2)+","+(e.z-Math.cos(T+F)*w).toFixed(2);f.append(Tn("polygon",{points:e.x.toFixed(2)+","+e.z.toFixed(2)+" "+_(.42)+" "+_(-.42),class:"cone"})),f.append(Tn("circle",{cx:e.x.toFixed(2),cy:e.z.toFixed(2),r:v.toFixed(2),class:"me"}));let b=M*.045+.6;m?this.mapCallouts(f,x,[l-b,a-b,c-l+2*b,h-a+2*b]):f.setAttribute("viewBox",[l-b,a-b,c-l+2*b,h-a+2*b].map(F=>F.toFixed(2)).join(" "));let A=(F,z,I,B,C,k)=>{let L=xn("rrow "+F,"",z,ie("span","t",ie("b","",I),B?ie("small","",B):null),k?ie("span","pill","You are here"):null);return C?L.addEventListener("click",C):L.setAttribute("aria-disabled","true"),L},N=ie("div","rlist");for(let F of t.areas){let z=F===n,I=z&&r==="hall",B=ie("span","tile",_i("arch"));B.style.background=Nl,N.append(A(I?"here":"",B,F.sub?F.name:this.hallName(),"",o(()=>{z?e.toView():e.cross(F,()=>{let C=e.midSpot();e.goTo(C.x,C.z,{yaw:C.yaw})})}),I))}for(let F of t.areas){let z=F===n;t.areas.length>1&&F.wings.length&&N.append(ie("h3","rgroup",F.sub?F.name:this.hallName()));for(let I of F.wings){let B=ie("span","tile"),C=I.hero,k=z&&r===I.id;B.style.background=I.color;let L=C&&C.d?this.app.thumb(C):null;L?(L.className=Se("cover"),L.style.outlineColor=$d[Math.max(0,C.stars)],B.append(L)):B.append(ie("i","cover")),N.append(A(k?"here":"",B,I.x.name,Ky(I.x),o(()=>e.toRoom(I.id)),k))}}N.append(A("soon",ie("span","tile blank"),"Coming soon","",o(()=>this.soon()),!1));let U=this.rooms.body;if(U.replaceChildren(f,N),!this.guest()&&this.app.arrange){let F=ie("div","manage"),z=(I,B,C)=>{let k=xn("btn "+I,"",B);k.addEventListener("click",o(C)),F.append(k)};this.app.canAdd&&z("gold add","Add exhibit",()=>this.soon()),z("arrange","Arrange exhibits",this.app.arrange),U.prepend(F)}}mapCallouts(t,e,[n,s,r,o]){let l=[e.filter(d=>d.x<0),e.filter(d=>d.x>=0)],c=Math.max(216,25*Math.max(...l.map(d=>d.length))),a=Math.min(138/r,(c-16)/o),h=160-(n+r/2)*a,u=c/2-(s+o/2)*a,f=Tn("g",{transform:`translate(${h} ${u}) scale(${a})`});f.append(...t.children),t.append(f),t.classList.add(Se("map-crowded")),t.setAttribute("viewBox",`0 0 320 ${c}`),l.forEach((d,g)=>{let x=y=>Math.atan2(y.z,Math.abs(y.x));d.sort((y,M)=>x(y)-x(M));let m=g?274:46,p=g?230:90;d.forEach((y,M)=>{let v=c*(M+.5)/d.length,w=Tn("line",{class:"map-leader",x1:h+y.x*a,y1:u+y.z*a,x2:p,y2:v}),T=Tn("g",{class:"map-callout",role:"button","aria-label":y.name});T.addEventListener("click",y.open);let _=Tn("rect",{x:m-44,y:v-12,width:88,height:24,fill:"transparent"}),b=Tn("text",{class:"map-name",x:m,y:v,"aria-hidden":"true"}),A=y.name.indexOf(" ");if(y.name.length>14&&A>0){let N=Tn("tspan",{x:m,y:v-5.5}),U=Tn("tspan",{x:m,y:v+5.5});N.textContent=y.name.slice(0,A+1),U.textContent=y.name.slice(A+1),b.append(N,U)}else b.textContent=y.name;T.append(_,b),t.append(w,T)})})}};var e_=(i,t,e)=>Math.max(t,Math.min(e,i));function n_(i,t,e,n){let s=i.sampleRate,r=Math.floor(s*t),o=Math.floor(s*e),l=i.createBuffer(2,r,s);for(let c=0;c<2;c++){let a=l.getChannelData(c),h=0;for(let u=o;u<r;u++){let f=(u-o)/(r-o),d=1-n*f;h+=(Math.random()*2-1-h)*Math.max(.03,.55*d*d),a[u]=h*Math.exp(-6.9*f)}}return l}function i_(i,t){let e=Math.floor(i.sampleRate*t),n=i.createBuffer(1,e,i.sampleRate),s=n.getChannelData(0);for(let r=0;r<e;r++)s[r]=Math.random()*2-1;return n}function s_(i,t){let e=i.sampleRate,n=Math.floor(e*t),s=Math.floor(e*.4),r=new Float32Array(n+s),o=0;for(let a=0;a<n+s;a++)o=(o+.02*(Math.random()*2-1))/1.02,r[a]=o*3.5;let l=i.createBuffer(1,n,e),c=l.getChannelData(0);for(let a=0;a<n;a++)c[a]=a<s?r[a]*(a/s)+r[n+a]*(1-a/s):r[a];return l}var Ul=class{constructor(t=!0){this.on=!!t,this.ctx=null,this.side=1,this.space="hall",this.last=0}start(t){if(this.ctx)return this.wake(),!0;try{let e=window.AudioContext||window.webkitAudioContext;if(!t&&!e)return!1;this.ctx=t||new e,this.test=!!t,this.wire()}catch{return this.ctx=null,!1}return this.wake(),!0}wake(){let t=this.ctx;if(t&&t.state==="suspended"&&t.resume)try{let e=t.resume();e&&e.catch&&e.catch(()=>{})}catch{}}rest(){let t=this.ctx;if(t&&t.state==="running"&&t.suspend)try{let e=t.suspend();e&&e.catch&&e.catch(()=>{})}catch{}}wire(){let t=this.ctx,e=this.out=t.createGain();e.gain.value=this.on?.9:0;let n=t.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=12,n.ratio.value=3,n.attack.value=.004,n.release.value=.22,e.connect(n),n.connect(t.destination);let s=this.bus=t.createGain();s.connect(e);let r=(a,h,u,f)=>{let d=t.createGain(),g=t.createConvolver(),x=t.createGain();return g.buffer=n_(t,a,h,u),d.gain.value=0,x.gain.value=f,s.connect(d),d.connect(g),g.connect(x),x.connect(e),d};this.sendHall=r(2.8,.014,.72,.9),this.sendRoom=r(1.15,.006,.8,.8),this.noise=i_(t,1.5);let o=t.createBufferSource(),l=t.createBiquadFilter(),c=this.tone=t.createGain();o.buffer=s_(t,4),o.loop=!0,l.type="lowpass",l.frequency.value=240,c.gain.value=.028,o.connect(l),l.connect(c),c.connect(e),o.start(),this.setSpace(this.space,!0)}get live(){return!!this.ctx&&this.on&&(this.test||this.ctx.state==="running")}setOn(t){if(this.on=!!t,this.on&&!this.ctx){this.start();return}if(!this.ctx)return;let e=this.ctx.currentTime;this.out.gain.cancelScheduledValues(e),this.out.gain.setTargetAtTime(this.on?.9:0,e,.04),this.on&&this.wake()}setSpace(t,e){if(this.space=t,!this.ctx)return;let n=this.ctx.currentTime,s=e?.001:.3,r=t==="hall";this.sendHall.gain.setTargetAtTime(r?.5:.07,n,s),this.sendRoom.gain.setTargetAtTime(r?0:.42,n,s)}step(t=3,e="stone",n){if(!this.live)return;let s=this.ctx,r=n??s.currentTime+.004,o=e==="oak",l=e_(.45+t*.12,.5,1)*(.84+Math.random()*.32),c=.94+Math.random()*.12;this.side=-this.side;let a=this.bus;if(s.createStereoPanner){let x=s.createStereoPanner();x.pan.value=this.side*.14,x.connect(this.bus),a=x}let h=(x,m,p,y,M,v)=>{let w=s.createOscillator(),T=s.createGain();w.type=x,w.frequency.setValueAtTime(m*c,r),w.frequency.exponentialRampToValueAtTime(p*c,r+v*.8),T.gain.setValueAtTime(1e-4,r),T.gain.linearRampToValueAtTime(y*l,r+M),T.gain.exponentialRampToValueAtTime(1e-4,r+v),w.connect(T),T.connect(a),w.start(r),w.stop(r+v+.02)};o?(h("sine",150,84,.2,.005,.12),h("triangle",310,250,.075,.003,.05)):(h("sine",190,112,.17,.004,.09),h("triangle",450,380,.07,.002,.035));let u=s.createBufferSource(),f=s.createBiquadFilter(),d=s.createGain(),g=o?.08:.055;u.buffer=this.noise,u.loop=!0,f.type="bandpass",f.frequency.value=(o?720:1900)*c,f.Q.value=o?1.2:.8,d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime((o?.085:.06)*l,r+.003),d.gain.exponentialRampToValueAtTime(1e-4,r+g),u.connect(f),f.connect(d),d.connect(a),u.start(r,Math.random()*1.2),u.stop(r+g+.02)}chime(t){if(!this.live)return;let e=this.ctx,n=t??e.currentTime+.02;if(t==null&&n-this.last<1.2)return;this.last=n;let s=(r,o,l)=>{for(let[c,a]of[[1,1],[2,.22],[3,.05]]){let h=e.createOscillator(),u=e.createGain();h.type="sine",h.frequency.value=r*c,u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(l*a,o+.009),u.gain.exponentialRampToValueAtTime(1e-4,o+1.5/c),h.connect(u),u.connect(this.bus),h.start(o),h.stop(o+1.6/c)}};s(659.25,n,.05),s(987.77,n+.1,.04)}tick(t){if(!this.live)return;let e=this.ctx,n=t??e.currentTime+.002,s=e.createOscillator(),r=e.createGain();s.type="sine",s.frequency.setValueAtTime(1150,n),s.frequency.exponentialRampToValueAtTime(860,n+.04),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.035,n+.004),r.gain.exponentialRampToValueAtTime(1e-4,n+.05),s.connect(r),r.connect(this.out),s.start(n),s.stop(n+.07)}};var Kd=[{ratio:1,mirror:!0},{ratio:.85,mirror:!0},{ratio:.72,mirror:!0},{ratio:.72,mirror:!1},{ratio:.6,mirror:!1}],r_=30*6e4,ep=256,o_=900,R=null;function G2(){try{let i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}}var Bl=(i,t)=>i.src+"|"+i.d.at+"|"+i.d.avg+"|"+t,ki=new Map;function a_(i,t){let e=Bl(i,t),n=ki.get(e);return n||(n=Promise.resolve().then(()=>R.o.draw(i.p,i.d,t)).then(s=>(ki.get(e)===n&&ki.set(e,s),s)),n.catch(()=>{ki.get(e)===n&&ki.delete(e)}),ki.set(e,n)),Promise.resolve(n)}var np=(i,t)=>{let e=ki.get(Bl(i,t));return e&&!(e instanceof Promise)?e:null},l_=i=>{let t=new Set,e=[];for(let n of[...i.all.items.filter(s=>s.hero),...i.all.items])n.d&&!t.has(n.src)&&(t.add(n.src),e.push(n));return e},c_=(i,t)=>t+"#"+i.map(e=>Bl(e,e.w+"x"+e.h)).join(",");function h_(i,t){let e=Math.max(1,i.length),n=Math.ceil(Math.sqrt(e)),s=6,r=Math.max(64,Math.min(ep,Math.floor(Math.min(2048,t)/n)-2*s)),o=r+2*s,l=Math.ceil(e/n),c=n*o,a=l*o,h=document.createElement("canvas");h.width=c,h.height=a;let u=h.getContext("2d");u.fillStyle="#3a332c",u.fillRect(0,0,c,a);let f={},d=[];return i.forEach((g,x)=>{let m=g.w/g.h,p=m>=1?r:Math.round(r*m),y=m>=1?Math.round(r/m):r,M=x%n*o+s,v=Math.floor(x/n)*o+s;f[g.src]=[(M+.5)/c,(v+.5)/a,(M+p-.5)/c,(v+y-.5)/a],d.push({it:g,cx:M,cy:v,w:p,h:y})}),{cv:h,x:u,rects:f,cells:d,long:r}}function u_(i,t){let e=R.gen,n=new Set(i.cells.map(u=>Bl(u.it,i.long)));for(let u of ki.keys())n.has(u)||ki.delete(u);let s=0,r=0,o=(u,f)=>{i.x.drawImage(f,u.cx-3,u.cy-3,u.w+6,u.h+6),i.x.drawImage(f,u.cx,u.cy,u.w,u.h)},l=u=>{let f=performance.now();!u&&f-s<400||(s=f,t.needsUpdate=!0,R.world.dirty=!0)},c=[];for(let u of i.cells){let f=np(u.it,i.long);f?o(u,f):c.push(u)}if(l(!0),!c.length)return;r=c.length;let a=0,h=()=>{if(a>=c.length||R.gen!==e)return;let u=c[a++];a_(u.it,i.long).then(f=>{R.gen===e&&o(u,f)},()=>{}).then(()=>{R.gen===e&&(r--,l(r===0),h())})};for(let u=0;u<3;u++)h()}function f_(i){if(!i||!i.d)return null;let t=np(i,R.atlasLong);if(!t)return null;let e=document.createElement("canvas");return e.width=t.width,e.height=t.height,e.getContext("2d").drawImage(t,0,0),e}var d_=i=>i.open.join(",")+"#"+Object.keys(i.done).sort().map(t=>t+":"+i.done[t].avg+":"+i.done[t].at).join(",")+"#"+JSON.stringify(i.order||{})+JSON.stringify(i.deco||{})+"#"+(i.centre||"")+JSON.stringify(i.centres||{})+"#"+(i.door||"")+"#"+(i.decoRoom||"")+"#"+JSON.stringify(i.areas||{})+JSON.stringify(i.spots||{})+"#"+!!i.tour;function p_(i){R.relabelPending=!1,R.door&&Hl();let t=!!(R.shown&&R.deco&&R.dv&&(R.nav.walk||R.nav.tele||R.nav.hold)),e=R.shown&&R.plan?(()=>{try{let a=R.nav.bookmark();return delete a.item,a}catch{return null}})():null,n=Jf(i.exhibits,{open:i.open,done:i.done,order:i.order,deco:i.deco,centre:i.centre,centres:i.centres,areas:i.areas,spots:i.spots,door:i.door,firstPick:i.tour&&!i.reveal}),s=R.deco&&R.dv?.look==="door"&&R.plan?.door!==n.door,r=R.plan&&R.plan.rope;e&&e.bay==="rope"&&r&&i.reveal&&n.bays[r.i]?.wing?.id===i.reveal&&(e.bay=r.i);for(let a of n.areas)a.fx=i.fx||null,a.deco=i.decoRoom||null;n.revealRope=!!i.tour;let o=l_(n),l=c_(o,R.world.maxTex),c=null;if(l!==R.atlasKey){R.atlasKey=l,R.gen++;let a=h_(o,R.world.maxTex),h=oo(a.cv,1);R.atlasLong=a.long,R.world.forget(),R.world.setAtlas(h,{rects:a.rects}),c=[a,h]}if(R.world.build(n),R.plan=n,R.nav.setPlan(n),R.ui.setPlan(n),c&&u_(...c),e&&(R.nav.restore(e),R.nav.update(0)),g_(n),R.deco&&Gl(),t||s){let a=R.dv;R.dv=null,op(a)}m_(n)}var jd=document.createElement("canvas").getContext("2d"),Oh="Hamburgefonstiv 1913 QWR \u014C",Ol=i=>(jd.font="400 40px "+i,jd.measureText(Oh).width),Uh=i=>{try{return document.fonts.check(`400 40px "${i}"`,Oh)&&(Ol(`"${i}", monospace`)!==Ol("monospace")||Ol(`"${i}", serif`)!==Ol("serif"))}catch{return!0}},Lh=new Set,Nh=new Set;function ip(){if(!(!R||!R.plan)){if(R.shown&&R.nav.walk?.approach){R.relabelPending=!0;return}if(R.sig="",R.shown){let i=Object.assign({},R.o,{fx:null,enter:!1,focus:null});A_(i),R.dv&&Gl()}}}function m_(i){for(let t of i.all.wings){let e=t.font;if(!e||Lh.has(e)||Nh.has(e))continue;if(Uh(e)){Lh.add(e);continue}Nh.add(e);let n=0,s=o=>{Nh.delete(e),o&&(Lh.add(e),ip())},r=()=>{Uh(e)?s(!0):++n>40?s(!1):setTimeout(r,150)};try{document.fonts.load('400 40px "'+e+'"',Oh).then(r,r)}catch{r()}}}var zl=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},Fl=new te,kl=new te;function g_(i){R.fx=null;let t=i.fx,e=t&&R.world.byZone.get("fx:"+t.slot);if(!e||!e.length||zl())return;let n=i.all.wings.find(o=>o.id===t.room),s=t.slot==="centre"?null:n&&n.spots[t.slot];if(t.slot!=="centre"&&!s)return;let r=s?Ut(n.psi,s[0],0,s[1]):[0,0,0];R.fx={list:e,x:r[0],z:r[2],rug:t.slot==="rug",t0:0,T:t.slot==="rug"?420:460},sp(performance.now())}function sp(i){let t=R.fx;if(!t)return;t.t0||(t.t0=i);let e=Math.min(1,(i-t.t0)/t.T),n=1-Math.pow(1-e,3),s=e>.7?Math.sin((e-.7)/.3*Math.PI)*.035:0,r=t.rug?.55+.45*n:.9+.1*n,o=t.rug?1:r-s,l=t.rug?0:.42*(1-n)*(1-n);Fl.makeTranslation(t.x,l,t.z).multiply(kl.makeScale(r+(t.rug?0:s),o,r+(t.rug?0:s))).multiply(kl.makeTranslation(-t.x,0,-t.z));for(let c of t.list)c.userData.bucket!=="shade"&&(c.matrix.copy(Fl),c.updateMatrixWorld(!0));if(R.world.dirty=!0,e>=1){for(let c of t.list)c.matrix.identity(),c.updateMatrixWorld(!0);R.fx=null}}function rp(i=null){let t=R.plan,e=t.R+it.vest-.035,n=ho(t.door)?.hinge??it.archW/2-.1;R.door={t0:0,walk:i,leaves:[["door:L",Ut(t.entry.psi,-n,0,e),-1],["door:R",Ut(t.entry.psi,n,0,e),1]]}}function x_(){if(!(!R||R.door||R.deco)){if(R.nav.locked=!0,zl()){R.o.leave();return}rp(),R.sound.tick()}}function y_(i){let t=R.door;if(!t)return;t.t0||(t.t0=i);let e=i-t.t0,n=Me(e/760);if(t.walk){let s=t.walk.approach-t.walk.s;if(R.nav.walk!==t.walk||s<-1.5){Hl();return}n=Me((4.8-s)/4.3),n&&!t.opening&&(t.opening=!0,R.sound.tick())}for(let[s,r,o]of t.leaves){Fl.makeTranslation(r[0],0,r[2]).multiply(kl.makeRotationY(o*n*1.36)).multiply(kl.makeTranslation(-r[0],0,-r[2]));for(let l of R.world.byZone.get(s)||[])l.matrix.copy(Fl),l.updateMatrixWorld(!0)}R.world.dirty=!0,!t.walk&&(e>520&&R.ui.day(!0),e>980&&!t.gone&&(t.gone=!0,R.o.leave()))}function Hl(){if(!(!R||!R.door)){for(let[i]of R.door.leaves)for(let t of R.world.byZone.get(i)||[])t.matrix.identity(),t.updateMatrixWorld(!0);R.door.walk&&delete R.door.walk.approach,R.door=null,R.world.dirty=!0}}function op(i){if(!R||!R.plan)return;let t=!!i,e=R.dv;if(t!==!!R.deco&&(R.deco=t,R.root.classList.toggle("deco",t),R.ui.reset(),t||R.ui.layout()),R.dv=i||null,Gl(),!t||!R.shown)return;let n=R.nav,s=(p,y,M)=>n.goTo(p,y,Object.assign({brisk:!0},M)),r=i.look==="height"?R.plan:i.area?ts(R.plan,i.area)||R.plan:i.slot==="centre"||i.room==="hall"?R.plan:ts(R.plan,(R.plan.all.wings.find(p=>p.id===i.room)||{}).area);if(r&&r!==n.plan){n.cross(r,()=>{R.dv===i&&(R.dv=null,op(i))});return}let o=n.plan,l=!e||e.room!==i.room||e.slot==="centre"!=(i.slot==="centre")||(e.look||"")!==(i.look||"")||(e.area||"")!==(i.area||""),c=i.room==="hall"||i.room.startsWith("hall:");if(c&&i.look==="height"){let p=o.links.find(y=>y.link.to===i.area||"hall:"+y.link.to===i.room);if(l&&p){let y=Ut(p.psi,0,0,o.R-.1);s(y[0],y[2],{yaw:p.psi,pitch:-.46})}return}if(c&&i.look==="ceiling"){if(l){let p=o.R*.7,y=Ut(o.entry.psi,0,0,p),M=o.H+it.corniceH+o.R*it.domeK-it.eye;s(y[0],y[2],{yaw:o.entry.psi+Math.PI,pitch:Math.atan2(M,p)-.13})}return}if(c&&i.look==="wall"){if(l){let p=o.bays.find(v=>v.kind==="wall")||o.bays.find(v=>v.kind==="niche")||o.bays.find(v=>v.kind==="wing")||o.entry,y=Ut(p.psi,0,0,-o.R*.45),M=Ut(p.psi,0,o.H*.42,o.R);s(y[0],y[2],{point:M})}return}if(i.look==="door"&&!o.sub){if(l){let p=R.canvas.clientHeight||n.h,y=(R.canvas.clientWidth||n.w)/p,M=ho(o.door),v=M?M.w+1.09:it.archW/2+.18,w=Math.tan(Ih(y)*Math.PI/360),T=M?M.top+.4:it.spring+it.archW/2,_=Math.min(it.vest+1.5,Math.max(T/Math.max(1,2-340/p),v/y)/w),b=Ut(o.entry.psi,0,0,o.R+it.vest-_);s(b[0],b[2],{yaw:o.entry.psi,pitch:Math.atan2(T/2-it.eye,_)-(M?58/p:.07)})}return}if(i.slot==="centre"||c){if(!l)return;if(i.look==="floor"){let p=Ut(o.entry.psi,0,0,o.R*.71);s(p[0],p[2],{yaw:o.entry.psi+Math.PI,pitch:-.37})}else if(o.sub&&i.slot!=="centre"){let p=n.midSpot();s(p.x,p.z,{yaw:p.yaw})}else{let p=Ut(o.entry.psi,0,0,o.R*.62);s(p[0],p[2],{point:[0,1.1,0]})}return}let a=o.wings.find(p=>p.id===i.room);if(!a)return;let h=a.r0+.45,u=a.r1-.9,f=p=>Math.max(h,Math.min(u,p)),d=(p,y,M)=>{let v=Ut(a.psi,p,0,y),w=M.length===3&&M.world?M:Ut(a.psi,M[0],M[1],M[2]);s(v[0],v[2],{point:w})};if(i.look==="ceiling"){if(l){let p=Ut(a.psi,0,0,f(a.r0+Math.min(2.6,a.L*.25)));s(p[0],p[2],{yaw:a.psi,pitch:.63})}return}if(i.look==="lighting"||i.look==="chandelier"){if(l)if(i.look==="chandelier"){let p=h,y=a.r0+a.L/(2*Math.max(1,Math.round(a.L/7))),M=Ut(a.psi,0,0,p);s(M[0],M[2],{yaw:a.psi,pitch:Math.atan2(4.25-it.eye,y-p)-.3})}else{let p=a.r0+a.L/2,y=f(p-4.6);d(0,y,[0,.5,p])}return}if(i.look==="title"){if(l){let p=Ut(a.psi,-a.hw*.45,0,f(a.r0+a.title.along+.3));s(p[0],p[2],{point:a.title.pos})}return}let g=i.slot&&a.spots[i.slot];if(!l&&(!g||__(Ut(a.psi,g[0],0,g[1]))))return;let x=a.r0+a.L/2,m=f(x-4.6);g&&(i.slot==="c2"||i.slot==="c3")?d(0,m,[g[0],.35,g[1]]):d(0,m,[0,-.3,x])}var vi=new J;function go(i,t,e){let n=R.world.camera,s=R.canvas;n.updateMatrixWorld(),vi.set(i,t,e).applyMatrix4(n.matrixWorldInverse);let r=vi.x,o=-vi.z;if(o<.15)return{off:r<0?-1:1,dist:o};vi.applyMatrix4(n.projectionMatrix);let l=s.clientWidth||window.innerWidth,c=s.clientHeight||window.innerHeight,a={x:(vi.x+1)/2*l,y:(1-vi.y)/2*c,dist:o,off:0,w:l,h:c};return(Math.abs(vi.x)>.97||vi.y<-.97||vi.y>.9)&&(a.off=vi.x<0?-1:1),a}function __(i){let t=go(i[0],i[1],i[2]);return!t.off&&t.dist<6.2&&t.x>t.w*.1&&t.x<t.w*.9&&t.y>t.h*.14&&t.y<t.h*.93}function ap(i){let t=R.plan;if(!t||!i)return null;for(let e of[t].concat(t.areas||[])){let n=e.wings&&e.wings.find(s=>s.id===i);if(n)return{w:n,a:e}}return null}function v_(){let i=R.nav&&R.nav.plan;if(!i||!i.rope||i.sub)return null;let t=Ut(i.rope.psi,0,0,i.R+.9);return{x:t[0],z:t[2]}}function M_(){let i=R.o&&R.o.guide;if(!i||R.deco)return null;if(i==="soon"){let e=v_();return e?{e,name:"the empty room",rope:!0}:null}if(R.here===i)return null;let t=ap(i);return!t||t.a!==R.nav.plan?null:{e:t.w.enter,name:t.w.x&&t.w.x.name||"the room"}}function b_(){let i=R.guideEl;if(!i)return;let t=M_();if(!t){i.hidden||(i.hidden=!0,i.dataset.key="");return}i.hidden=!1;let e=t.e,n=go(e.x,1.7,e.z),s=R.canvas.clientWidth||window.innerWidth,r=R.canvas.clientHeight||window.innerHeight,o;if(n.off||n.x<30||n.x>s-30||n.y<120||n.y>r-60){let a=n.off?n.off:n.x<s/2?-1:1;o=`edge ${a<0?"l":"r"}|translate(${a<0?34:s-34}px,${Math.round(r*.46)}px)`}else o=`on|translate(${n.x.toFixed(1)}px,${n.y.toFixed(1)}px) scale(${Math.max(.7,Math.min(1.2,5/n.dist)).toFixed(3)})`;if(o===i.dataset.key)return;i.dataset.key=o;let[l,c]=o.split("|");i.className="h3guide "+l,i.style.transform=c,i.setAttribute("aria-label","Walk to "+t.name)}function Gl(){let i=R.spotBox,t=R.dv,e=R.plan,n=R.nav.plan;if(R.spots=[],!i)return;let s=[],r=t&&t.kinds||[];if(t&&e&&r.includes("centre")){let c=t.area&&ts(e,t.area)||e;n===c&&s.push({slot:"centre",pos:[0,0,0],full:!!c.centre})}else if(t&&e&&r.length){let c=n.wings.find(a=>a.id===t.room);if(c)for(let a of["c0","c1","wl","wr","c2","c3","rug"]){if(!r.includes(ul(a)))continue;let h=c.spots[a];s.push({slot:a,wing:c,sp:h,pos:Ut(c.psi,h[0],0,h[1]),full:a==="rug"?!!c.rug:c.pieces.some(u=>u.slot===a)})}}let o=R.o&&R.o.trySlot,l=new Map([...i.children].map(c=>[c.dataset.slot,c]));for(let c of s){let a=l.get(c.slot);if(a)l.delete(c.slot);else{a=document.createElement("button"),a.type="button",a.dataset.slot=c.slot;let h=document.createElement("b");h.textContent=oh[c.slot],a.append(document.createElement("i"),h),a.addEventListener("click",u=>{u.detail===0&&R.o.spot&&R.o.spot(a.dataset.slot)}),i.append(a)}c.kind=ul(c.slot),c.el=a,c.key="",a.className="h3spot k-"+c.kind+(c.slot===t.slot?" on":"")+(c.full?" full":"")+(o===c.slot?" try":""),a.setAttribute("aria-label",oh[c.slot]+(c.full?"":": empty")),R.spots.push(c)}for(let c of l.values())c.remove();lp()}function lp(){let i=R.spots;if(!i||!i.length)return;let t=R.canvas.clientWidth||window.innerWidth,e=R.canvas.clientHeight||window.innerHeight,n=Math.min(Math.max(66,(R.nav.inset.top||0)+13),e*.4),s=e-(R.o.trySlot?105:23),r=Math.max(0,s-n),o=i.map(a=>({m:a,s:go(a.pos[0],.02,a.pos[2])})),l={"-1":0,1:0},c={"-1":0,1:0};for(let{s:a}of o)a.off&&l[a.off]++;for(let{m:a,s:h}of o){let u,f="";if(h.off){let g=l[h.off]-1,x=Math.min(46,r/Math.max(1,g)),m=n+(r-x*g)/2+x*c[h.off]++;f=`${Math.min(36,Math.max(22,Math.floor(x-3)))}px`,u=`translate(${h.off<0?26:t-26}px,${m.toFixed(1)}px)`}else{let g=Math.max(.5,Math.min(1.3,4.2/h.dist));u=`translate(${h.x.toFixed(1)}px,${h.y.toFixed(1)}px) scale(${g.toFixed(3)})`}a.off=h.off;let d=`${h.off}|${u}|${f}`;d!==a.key&&(a.key=d,a.el.classList.toggle("off",!!h.off),a.el.classList.toggle("offl",h.off<0),a.el.classList.toggle("offr",h.off>0),a.el.style.transform=u,a.el.style.setProperty("--spot-size",f))}}function S_(i,t){let e=null,n=46;for(let s of R.spots||[]){if(!s.full||s.off||s.kind==="rug")continue;let r=go(s.pos[0],.05,s.pos[2]),o=go(s.pos[0],s.kind==="centre"?1.6:.9,s.pos[2]);if(r.off&&o.off)continue;let l=r.x,c=r.y,a=o.x,h=o.y,u=(a-l)**2+(h-c)**2||1,f=Math.max(0,Math.min(1,((i-l)*(a-l)+(t-c)*(h-c))/u)),d=Math.hypot(i-l-f*(a-l),t-c-f*(h-c));d<n&&(n=d,e=s)}return e}var Dh=new te,Qd=new te;function w_(i){let t=R.grab;if(!t||i.pointerId!==t.id)return;let e=t.m,n=R.canvas.getBoundingClientRect(),s=i.clientX-n.left,r=i.clientY-n.top;if(!t.on){if(Math.hypot(i.clientX-t.x0,i.clientY-t.y0)<8)return;if(t.list=e.full&&(e.kind==="side"||e.kind==="corner")?R.world.byZone.get("fx:"+e.slot):null,!t.list||!t.list.length){t.dead=!0;return}t.on=!0,R.fx=null,R.root.classList.add("grabbing"),e.el.classList.add("lift")}if(t.dead)return;i.preventDefault();let o=R.world.camera.position,l=R.nav.ray(s,r);if(l[1]>-.03)return;let c=-o.y/l[1],a=e.wing,[h,u]=Be(a.psi,o.x+l[0]*c,o.z+l[2]*c);h=Math.max(-(a.hw-.35),Math.min(a.hw-.35,h)),u=Math.max(a.r0+.35,Math.min(a.r1-.35,u));let f=e,d=1/0;for(let p of R.spots){if(p.kind!==e.kind)continue;let y=Math.hypot(p.sp[0]-h,p.sp[1]-u);y<d&&(d=y,f=p)}f!==t.over&&(t.over&&t.over.el.classList.remove("over"),t.over=f,f!==e&&f.el.classList.add("over"));let g=Ut(a.psi,h,0,u),x=e.kind==="side"&&f!==e,m=p=>(Dh.makeTranslation(g[0],p,g[2]),x&&Dh.multiply(Qd.makeRotationY(Math.PI)),Dh.multiply(Qd.makeTranslation(-e.pos[0],0,-e.pos[2])));for(let p of t.list)p.matrix.copy(m(p.userData.bucket==="shade"?0:.14)),p.updateMatrixWorld(!0);R.world.dirty=!0}function tp(i,t){let e=R.grab;if(!e||i&&i.pointerId!==e.id)return;if(R.grab=null,R.root.classList.remove("grabbing"),!e.on){t&&!e.dead&&R.o.spot&&R.o.spot(e.m.slot);return}e.m.el.classList.remove("lift"),e.over&&e.over.el.classList.remove("over");let n=()=>{for(let s of e.list)s.matrix.identity(),s.updateMatrixWorld(!0);R.world.dirty=!0};if(t&&e.over&&e.over!==e.m&&R.o.move){let s=R.sig;R.o.move(e.m.slot,e.over.slot),R.sig===s&&n()}else n()}var Ts=new J;function T_(i,t,e){let n=R.world.camera,s=R.canvas;if(n.updateMatrixWorld(),Ts.set(i,t,e).project(n),Ts.z>1||Ts.z<-1||Math.abs(Ts.x)>1.05||Math.abs(Ts.y)>1.05)return null;let r=s.clientWidth||window.innerWidth,o=s.clientHeight||window.innerHeight;return{x:(Ts.x+1)/2*r,y:(1-Ts.y)/2*o}}function E_(i){let t=document.createElement("div");t.id="hall3d";let e=document.createElement("canvas");e.className="h3view";let n=document.createElement("div");n.className="h3ui";let s=document.createElement("div");s.className="h3spots";let r=document.createElement("button");r.type="button",r.className="h3guide",r.hidden=!0,r.innerHTML='<i aria-hidden="true"></i>',t.append(e,n,s,r);let o=document.getElementById("app");document.body.insertBefore(t,o||null),R={root:t,canvas:e,spotBox:s,guideEl:r,here:null,spots:[],dv:null,grab:null,o:i,gen:0,sig:"",mark:null,raf:0,shown:!1,plan:null,atlasLong:ep};let l=R.world=new Il(e,{hi:async y=>R.o.draw(y.p,y.d,o_)}),c=R.sound=new Ul(!!i.sound),a=!0;R.quiet=y=>{a=y};let h=R.nav=new Ll(l,{ctx:y=>R.ui&&R.ui.setCtx(y),toast:y=>R.ui&&R.ui.toast(y),quick:y=>R.ui&&R.ui.openQuick(y),empty:y=>{R.o.pick?R.o.pick(y.x.id):R.ui&&R.ui.toast("Not painted yet")},chat:y=>R.ui&&R.ui.chat(y),fade:y=>R.ui&&R.ui.fade(y),step:(y,M)=>c.step(y,M),enter:(y,M,v)=>{R.here=M?M.id:null,c.setSpace(M?"room":"hall"),M&&v!==""&&!a&&c.chime(),R.o.room&&R.o.room(M?M.id:null)},used:y=>R.ui&&R.ui.used(y),tap:()=>!!R.deco||!!R.ui&&R.ui.tapped(),soon:()=>{R.o.soon?R.o.soon():R.ui&&R.ui.toast("Coming soon")},door:()=>x_(),area:y=>{R.ui&&R.ui.area(y),R.deco&&Gl(),R.o.area&&R.o.area(y.id)}});R.ui=new Dl(n,{nav:h,sound:c,get plan(){return R.plan},project:T_,thumb:f_,leave:()=>R.o.leave(),paint:y=>R.o.paint(y),repaint:y=>R.o.repaint(y),share:y=>R.o.share(y),view:y=>R.o.view&&R.o.view(y),pick:y=>R.o.pick&&R.o.pick(y),soon:()=>{R.o.soon?R.o.soon():R.ui.toast("Coming soon")},quick:y=>R.o.quick&&R.o.quick(y),get arrange(){return R.o.arrange},get canAdd(){return R.o.canAdd},get visit(){return R.o.visit||null},get visits(){return R.o.visits||null},get canView(){return!!R.o.view}}),h.attach(e);let u=y=>{R.shown&&R.door?.walk&&!r.contains(y.target)&&(h.skipApproach(),Hl())};document.addEventListener("pointerdown",u,!0),document.addEventListener("keydown",u,!0),r.addEventListener("click",()=>{let y=R.o&&R.o.guide;if(!y)return;if(y==="soon"){h.toRope(()=>setTimeout(()=>{R.shown&&R.o.guide==="soon"&&R.o.soon&&R.o.soon()},1100));return}let M=ap(y);if(!M)return;let v=M.w.items&&(M.w.items.find(w=>w.d)||M.w.items[0]);v&&M.a===h.plan?h.toItem(v):h.toRoom(y)}),t.addEventListener("pointerdown",y=>{if(!R.deco||R.grab||!R.spots.length||y.pointerType==="mouse"&&y.button!==0)return;let M=y.target.closest&&y.target.closest(".h3spot"),v=e.getBoundingClientRect(),w=M?R.spots.find(T=>T.el===M):y.target===e?S_(y.clientX-v.left,y.clientY-v.top):null;w&&(y.stopPropagation(),R.grab={m:w,id:y.pointerId,x0:y.clientX,y0:y.clientY,on:!1})},!0),window.addEventListener("pointermove",w_,{passive:!1}),window.addEventListener("pointerup",y=>tp(y,!0)),window.addEventListener("pointercancel",y=>tp(y,!1));let f="";R.fit=()=>{if(!R.shown)return;let y=e.clientWidth||window.innerWidth,M=e.clientHeight||window.innerHeight,v=window.devicePixelRatio||1,w=y+"x"+M+"@"+v;w!==f&&(f=w,l.resize(y,M,v),h.resize(y,M),R.ui.layout(),h.update(0),l.render())},window.addEventListener("resize",R.fit),window.ResizeObserver&&new ResizeObserver(R.fit).observe(e),window.addEventListener("keydown",y=>{if(!R.shown)return;let M=y.target;M&&(M.tagName==="INPUT"||M.tagName==="TEXTAREA")||R.deco||R.reveal||(R.ui.key(y)||h.key(y))&&y.preventDefault()}),t.addEventListener("pointerup",()=>{c.on&&c.start()},!0),document.addEventListener("visibilitychange",()=>{R.shown&&(document.hidden?c.rest():(c.wake(),R.lastT=0,l.dirty=!0))}),e.addEventListener("webglcontextrestored",()=>{l.dirty=!0});let d=window.matchMedia?.("(prefers-reduced-motion: reduce)"),g=0,x=0,m=[];R.lastT=0;let p=y=>{if(R.raf=0,!R.shown)return;let M=R.lastT?(y-R.lastT)/1e3:.016;R.lastT=y;let v=h.update(Math.min(M,.1));if(R.fx&&sp(y),R.door&&y_(y),R.relabelPending&&!h.walk&&ip(),!(R.reveal&&(R_(y),!R.shown))){if(!d?.matches&&!R.deco&&!R.reveal&&!R.door&&!h.locked&&!h.walk&&!h.drag&&!h.tele&&l.visitors.update(l,M,R.ui.talker),l.dirty&&l.render(),R.deco&&lp(),b_(),R.ui.talker&&R.ui.placeBub(),v&&g<Kd.length-1){if(M<.4&&m.push(M),m.length>=30){let w=m.sort((T,_)=>T-_)[15];m=[],x=w>.024?x+1:0,x>=2&&(x=0,g++,l.setQuality(Kd[g]),l.render())}}else v||(m=[]);R.raf=requestAnimationFrame(p)}};R.loop=()=>{R.raf||(R.lastT=0,R.raf=requestAnimationFrame(p))},window.__hall={get spots(){return R.spots},get world(){return R.world},get nav(){return R.nav},get ui(){return R.ui},get plan(){return R.plan},fontReady:Uh,stats:()=>R.world.stats()}}function A_(i){R||E_(i),R.o=i,R.sound.on=!!i.sound,R.sound.out&&R.sound.setOn(!!i.sound);let t=d_(i),e=!R.plan,n=!R.shown;t!==R.sig&&(R.sig=t,p_(i));let s=i.focus&&R.plan.all.items.find(l=>l.id===i.focus),r=()=>{R.nav.plan!==R.plan&&(R.nav.useArea(R.plan),R.world.setArea(R.plan),R.ui.area(R.plan),i.area&&i.area("main"))};if(!n){s&&R.nav.toItem(s);return}R.shown=!0,R.root.hidden=!1,document.body.classList.add("h3on"),R.quiet(!0),R.fit();let o=!i.enter&&R.mark&&Date.now()-R.mark.at<r_?R.mark.b:null;if(o)R.nav.restore(o),R.ui.reset(),i.area&&i.area(R.nav.plan===R.plan?"main":R.nav.plan.id),s&&R.nav.toItem(s);else if(s){let l=R.plan;R.ui.reset(),r(),R.nav.jump(l.start.x,l.start.z,l.start.yaw,0),R.nav.toItem(s)}else{R.ui.reset(),r();let l=()=>{R.o.hint&&R.ui.hintStart()};if(zl()){let c=R.nav.midSpot();R.nav.jump(c.x,c.z,c.yaw),l()}else R.nav.walkIn(i.enter&&!i.decoRoom?7.2:0,l),R.nav.walk?.approach&&rp(R.nav.walk)}R.nav.update(0),R.world.render(),R.quiet(!1),R.loop(),e&&(document.documentElement.dataset.hall3d="1")}function V2(i,t){if(!R||!R.shown||!R.plan.rope||zl()){t();return}let e=R.nav;e.jump(e.x,e.z,e.yaw,e.pitch),e.locked=!0,R.root.inert=!0,R.reveal={open:i,done:t,start:performance.now()}}function R_(i){let t=R.reveal,e=i-t.start,n=Math.min(1,e/650),s=n*n*(3-2*n);if(n<1){for(let[r,o]of[["rope:barrier",-1.1],["rope:sign",1.5]])for(let l of R.world.byZone.get(r)||[])l.matrix.makeTranslation(0,o*s,0),l.updateMatrixWorld(!0);R.world.dirty=!0}else if(t.open){let r=t.open;t.open=null,t.openedAt=i,r()}else i-t.openedAt>=900&&(R.reveal=null,t.done())}function W2(){if(!(!R||!R.shown)){try{R.mark={b:R.nav.bookmark(),at:Date.now()}}catch{R.mark=null}R.shown=!1,R.relabelPending&&(R.sig=""),R.reveal=null,R.root.inert=!1,Hl(),R.ui.reset(),R.root.hidden=!0,document.body.classList.remove("h3on"),R.raf&&cancelAnimationFrame(R.raf),R.raf=0,R.sound.rest()}}export{W2 as closeHall,op as decoView,Uh as fontReady,G2 as hallOk,A_ as openHall,V2 as revealRope};
