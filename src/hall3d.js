var Ih=0,Bl=1,Ph=2;var _r=1,Lh=2,Ns=3,Ui=0,un=1,Kn=2,Qi=0,Ds=1,kl=2,zl=3,Gl=4,Za=5;var pi=100,Nh=101,Dh=102,Uh=103,Fh=104,yr=200,vr=201,Oh=202,Bh=203,Hl=204,Vl=205,kh=206,zh=207,Mr=208,Gh=209,Hh=210,Vh=211,Wh=212,Xh=213,qh=214,xa=0,_a=1,ya=2,ws=3,va=4,Ma=5,ba=6,Sa=7,Wl=0,Yh=1,Zh=2,Qn=0,Xl=1,ql=2,Yl=3,Zl=4,Jl=5,$l=6,Kl=7;var Ql=300,ji=301,Us=302,Ja=303,$a=304,Ts=1e3,qn=1001,wa=1002,Ve=1003,Jh=1004;var br=1005;var Ze=1006,Ka=1007;var Fn=1008;var vn=1009,jl=1010,tc=1011,Fs=1012,Qa=1013,On=1014,Bn=1015,kn=1016,ja=1017,to=1018,ts=1020,ec=35902,nc=35899,ic=1021,sc=1022,zn=1023,fi=1026,mi=1027,rc=1028,eo=1029,Fi=1030,no=1031;var io=1033,Sr=33776,wr=33777,Tr=33778,Er=33779,so=35840,ro=35841,ao=35842,oo=35843,lo=36196,co=37492,ho=37496,uo=37488,fo=37489,Ar=37490,po=37491,mo=37808,go=37809,xo=37810,_o=37811,yo=37812,vo=37813,Mo=37814,bo=37815,So=37816,wo=37817,To=37818,Eo=37819,Ao=37820,Ro=37821,Co=36492,Io=36494,Po=36495,Lo=36283,No=36284,Rr=36285,Do=36286;var nr=2300,Ta=2301,ma=2302,Ll=2303,Nl=2400,Dl=2401,Ul=2402;var $h=3200;var Uo=0,Kh=1,Gn="",en="srgb",ir="srgb-linear",sr="linear",xe="srgb";var ga=7680;var Qh=519,jh=512,tu=513,eu=514,ac=515,nu=516,iu=517,oc=518,lc=519,su=35044;var cc="300 es",Tn=2e3,rr=2001;function id(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ru(){let i=ar("canvas");return i.style.display="block",i}var ch={},Es=null;function hc(...i){let t="THREE."+i.shift();Es?Es("log",t,...i):console.log(t,...i)}function au(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Gt(...i){i=au(i);let t="THREE."+i.shift();if(Es)Es("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=au(i);let t="THREE."+i.shift();if(Es)Es("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function er(...i){let t=i.join(" ");t in ch||(ch[t]=!0,Gt(...i))}function ou(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var lu={[xa]:xa,[ya]:ba,[va]:va,[ws]:Ma,[_a]:_a,[ba]:ya,[Sa]:Sa,[Ma]:ws},Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ul=Math.PI/180,Ea=180/Math.PI;function Cr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function rd(i,t){return(i%t+t)%t}function fl(i,t,e){return(1-e)*i+e*t}function cu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ad(i,t){if(t.constructor===Float32Array)return i;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function od(i,t){if(t.constructor===Float32Array)return i;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var oe=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},An=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],x=r[a+2],g=r[a+3];if(u!==g||c!==f||l!==d||h!==x){let p=c*f+l*d+h*x+u*g;p<0&&(f=-f,d=-d,x=-x,g=-g,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),M=Math.sin(v);m=Math.sin(m*v)/M,o=Math.sin(o*v)/M,c=c*m+f*o,l=l*m+d*o,h=h*m+x*o,u=u*m+g*o}else{c=c*m+f*o,l=l*m+d*o,h=h*m+x*o,u=u*m+g*o;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],x=r[a+3];return t[e]=o*x+h*u+c*d-l*f,t[e+1]=c*x+h*f+l*u-o*d,t[e+2]=l*x+h*d+o*f-c*u,t[e+3]=h*x-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u+f*d*x;break;case"YZX":this._x=f*h*u+l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u-f*d*x;break;case"XZY":this._x=f*h*u-l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u+f*d*x;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dl.copy(this).projectOnVector(t),this.sub(dl)}reflect(t){return this.sub(dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new q,hh=new An,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],x=n[8],g=s[0],p=s[3],m=s[6],v=s[1],M=s[4],S=s[7],T=s[2],E=s[5],_=s[8];return r[0]=a*g+o*v+c*T,r[3]=a*p+o*M+c*E,r[6]=a*m+o*S+c*_,r[1]=l*g+h*v+u*T,r[4]=l*p+h*M+u*E,r[7]=l*m+h*S+u*_,r[2]=f*g+d*v+x*T,r[5]=f*p+d*M+x*E,r[8]=f*m+d*S+x*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,x=e*u+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(s*l-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=f*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(n*c-l*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pl.makeScale(t,e)),this}rotate(t){return er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pl.makeRotation(-t)),this}translate(t,e){return er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pl=new Vt,uh=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ld(){let i={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ir]:{primaries:t,whitePoint:n,transfer:sr,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var ae=ld();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hs,Aa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hs===void 0&&(hs=ar("canvas")),hs.width=t.width,hs.height=t.height;let s=hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cd=0,As=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ml(s[a].image)):r.push(ml(s[a]))}else r=ml(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var hd=0,gl=new q,Je=class i extends Zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=Ze,a=Fn,o=zn,c=vn,l=i.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Cr(),this.name="",this.source=new As(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ql)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Ql;Je.DEFAULT_ANISOTROPY=1;var Ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],x=c[9],g=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(x+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,S=(d+1)/2,T=(m+1)/2,E=(h+f)/4,_=(u+g)/4,b=(x+p)/4;return M>S&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=_/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-x)*(p-x)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-x)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ra=class extends Zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new As(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Ra{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},or=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ca=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,x,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,x,g,p)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,x,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=x,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),a=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,x=o*h,g=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+x*l,e[5]=f-g*l,e[9]=-o*c,e[2]=g-f*l,e[6]=x+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,x=l*h,g=l*u;e[0]=f+g*o,e[4]=x*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-x,e[6]=g+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,x=l*h,g=l*u;e[0]=f-g*o,e[4]=-a*u,e[8]=x+d*o,e[1]=d+x*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,x=o*h,g=o*u;e[0]=c*h,e[4]=x*l-d,e[8]=f*l+g,e[1]=c*u,e[5]=g*l+f,e[9]=d*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,x=o*c,g=o*l;e[0]=c*h,e[4]=g-f*u,e[8]=x*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+x,e[10]=f-g*u}else if(t.order==="XZY"){let f=a*c,d=a*l,x=o*c,g=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+g,e[5]=a*h,e[9]=d*u-x,e[2]=x*u-d,e[6]=o*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ud,t,fd)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),wi.crossVectors(n,mn),wi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),wi.crossVectors(n,mn)),wi.normalize(),Jr.crossVectors(mn,wi),s[0]=wi.x,s[4]=Jr.x,s[8]=mn.x,s[1]=wi.y,s[5]=Jr.y,s[9]=mn.y,s[2]=wi.z,s[6]=Jr.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],x=n[2],g=n[6],p=n[10],m=n[14],v=n[3],M=n[7],S=n[11],T=n[15],E=s[0],_=s[4],b=s[8],L=s[12],I=s[1],D=s[5],R=s[9],U=s[13],C=s[2],k=s[6],G=s[10],z=s[14],j=s[3],W=s[7],K=s[11],et=s[15];return r[0]=a*E+o*I+c*C+l*j,r[4]=a*_+o*D+c*k+l*W,r[8]=a*b+o*R+c*G+l*K,r[12]=a*L+o*U+c*z+l*et,r[1]=h*E+u*I+f*C+d*j,r[5]=h*_+u*D+f*k+d*W,r[9]=h*b+u*R+f*G+d*K,r[13]=h*L+u*U+f*z+d*et,r[2]=x*E+g*I+p*C+m*j,r[6]=x*_+g*D+p*k+m*W,r[10]=x*b+g*R+p*G+m*K,r[14]=x*L+g*U+p*z+m*et,r[3]=v*E+M*I+S*C+T*j,r[7]=v*_+M*D+S*k+T*W,r[11]=v*b+M*R+S*G+T*K,r[15]=v*L+M*U+S*z+T*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],x=t[3],g=t[7],p=t[11],m=t[15],v=c*d-l*f,M=o*d-l*u,S=o*f-c*u,T=a*d-l*h,E=a*f-c*h,_=a*u-o*h;return e*(g*v-p*M+m*S)-n*(x*v-p*T+m*E)+s*(x*M-g*T+m*_)-r*(x*S-g*E+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],x=t[12],g=t[13],p=t[14],m=t[15],v=e*o-n*a,M=e*c-s*a,S=e*l-r*a,T=n*c-s*o,E=n*l-r*o,_=s*l-r*c,b=h*g-u*x,L=h*p-f*x,I=h*m-d*x,D=u*p-f*g,R=u*m-d*g,U=f*m-d*p,C=v*U-M*R+S*D+T*I-E*L+_*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/C;return t[0]=(o*U-c*R+l*D)*k,t[1]=(s*R-n*U-r*D)*k,t[2]=(g*_-p*E+m*T)*k,t[3]=(f*E-u*_-d*T)*k,t[4]=(c*I-a*U-l*L)*k,t[5]=(e*U-s*I+r*L)*k,t[6]=(p*S-x*_-m*M)*k,t[7]=(h*_-f*S+d*M)*k,t[8]=(a*R-o*I+l*b)*k,t[9]=(n*I-e*R-r*b)*k,t[10]=(x*E-g*S+m*v)*k,t[11]=(u*S-h*E-d*v)*k,t[12]=(o*L-a*D-c*b)*k,t[13]=(e*D-n*L+s*b)*k,t[14]=(g*M-x*T-p*v)*k,t[15]=(h*T-u*M+f*v)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,x=r*u,g=a*h,p=a*u,m=o*u,v=c*l,M=c*h,S=c*u,T=n.x,E=n.y,_=n.z;return s[0]=(1-(g+m))*T,s[1]=(d+S)*T,s[2]=(x-M)*T,s[3]=0,s[4]=(d-S)*E,s[5]=(1-(f+m))*E,s[6]=(p+v)*E,s[7]=0,s[8]=(x+M)*_,s[9]=(p-v)*_,s[10]=(1-(f+g))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=us.set(s[0],s[1],s[2]).length(),o=us.set(s[4],s[5],s[6]).length(),c=us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let l=1/a,h=1/o,u=1/c;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Tn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),x,g;if(c)x=r/(a-r),g=a*r/(a-r);else if(o===Tn)x=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===rr)x=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Tn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),x,g;if(c)x=1/(a-r),g=a/(a-r);else if(o===Tn)x=-2/(a-r),g=-(a+r)/(a-r);else if(o===rr)x=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},us=new q,Ln=new Jt,ud=new q(0,0,0),fd=new q(1,1,1),wi=new q,Jr=new q,mn=new q,dh=new Jt,ph=new An,Jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ph.setFromEuler(this),this.setFromQuaternion(ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dd=0,mh=new q,fs=new An,ai=new Jt,$r=new q,Ks=new q,pd=new q,md=new An,gh=new q(1,0,0),xh=new q(0,1,0),_h=new q(0,0,1),yh={type:"added"},gd={type:"removed"},ds={type:"childadded",child:null},xl={type:"childremoved",child:null},Rn=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new Jn,n=new An,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Vt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(gh,t)}rotateY(t){return this.rotateOnAxis(xh,t)}rotateZ(t){return this.rotateOnAxis(_h,t)}translateOnAxis(t,e){return mh.copy(t).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gh,t)}translateY(t){return this.translateOnAxis(xh,t)}translateZ(t){return this.translateOnAxis(_h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$r.copy(t):$r.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Ks,$r,this.up):ai.lookAt($r,Ks,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(ai),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yh),ds.child=t,this.dispatchEvent(ds),ds.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gd),xl.child=t,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yh),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rn.DEFAULT_UP=new q(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xd={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),m=this._getHandJoint(l,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;l.inputState.pinching&&f>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function _l(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=rd(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_l(a,r,t+1/3),this.g=_l(a,r,t),this.b=_l(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return ae.workingToColorSpace(tn.copy(this),t),Math.round(ce(tn.r*255,0,255))*65536+Math.round(ce(tn.g*255,0,255))*256+Math.round(ce(tn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=en){ae.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(Kr);let n=fl(Ti.h,Kr.h,e),s=fl(Ti.s,Kr.s,e),r=fl(Ti.l,Kr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new he;he.NAMES=hu;var cr=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nn=new q,oi=new q,yl=new q,li=new q,ps=new q,ms=new q,vh=new q,vl=new q,Ml=new q,bl=new q,Sl=new Ie,wl=new Ie,Tl=new Ie,Ci=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),oi.subVectors(n,e),yl.subVectors(t,e);let a=Nn.dot(Nn),o=Nn.dot(oi),c=Nn.dot(yl),l=oi.dot(oi),h=oi.dot(yl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,x=(a*h-o*c)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,li.x),c.addScaledVector(a,li.y),c.addScaledVector(o,li.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Sl.setScalar(0),wl.setScalar(0),Tl.setScalar(0),Sl.fromBufferAttribute(t,e),wl.fromBufferAttribute(t,n),Tl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sl,r.x),a.addScaledVector(wl,r.y),a.addScaledVector(Tl,r.z),a}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),oi.subVectors(t,e),Nn.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Nn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ps.subVectors(s,n),ms.subVectors(r,n),vl.subVectors(t,n);let c=ps.dot(vl),l=ms.dot(vl);if(c<=0&&l<=0)return e.copy(n);Ml.subVectors(t,s);let h=ps.dot(Ml),u=ms.dot(Ml);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(ps,a);bl.subVectors(t,r);let d=ps.dot(bl),x=ms.dot(bl);if(x>=0&&d<=x)return e.copy(r);let g=d*l-c*x;if(g<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(n).addScaledVector(ms,o);let p=h*x-d*u;if(p<=0&&u-h>=0&&d-x>=0)return vh.subVectors(r,s),o=(u-h)/(u-h+(d-x)),e.copy(s).addScaledVector(vh,o);let m=1/(p+g+f);return a=g*m,o=f*m,e.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qs),jr.subVectors(this.max,Qs),gs.subVectors(t.a,Qs),xs.subVectors(t.b,Qs),_s.subVectors(t.c,Qs),Ei.subVectors(xs,gs),Ai.subVectors(_s,xs),Xi.subVectors(gs,_s);let e=[0,-Ei.z,Ei.y,0,-Ai.z,Ai.y,0,-Xi.z,Xi.y,Ei.z,0,-Ei.x,Ai.z,0,-Ai.x,Xi.z,0,-Xi.x,-Ei.y,Ei.x,0,-Ai.y,Ai.x,0,-Xi.y,Xi.x,0];return!El(e,gs,xs,_s,jr)||(e=[1,0,0,0,1,0,0,0,1],!El(e,gs,xs,_s,jr))?!1:(ta.crossVectors(Ei,Ai),e=[ta.x,ta.y,ta.z],El(e,gs,xs,_s,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ci=[new q,new q,new q,new q,new q,new q,new q,new q],Dn=new q,Qr=new Ii,gs=new q,xs=new q,_s=new q,Ei=new q,Ai=new q,Xi=new q,Qs=new q,jr=new q,ta=new q,qi=new q;function El(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=t.dot(qi),l=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Fe=new q,ea=new oe,_d=0,Yn=class extends Zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_d++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=su,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ea.fromBufferAttribute(this,e),ea.applyMatrix3(t),this.setXY(e,ea.x,ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ad(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):od(t,this.array)}};var Ji=class extends Yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $i=class extends Yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Re=class extends Yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},yd=new Ii,js=new q,Al=new q,Cs=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(Al)),this.expandByPoint(js.copy(t.center).sub(Al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vd=0,wn=new Jt,Rl=new Rn,ys=new q,gn=new Ii,tr=new Ii,He=new q,_n=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(id(t)?$i:Ji)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Rl.lookAt(t),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(gn.min,tr.min),gn.expandByPoint(He),He.addVectors(gn.max,tr.max),gn.expandByPoint(He)):(gn.expandByPoint(tr.min),gn.expandByPoint(tr.max))}gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)He.fromBufferAttribute(o,l),c&&(ys.fromBufferAttribute(t,l),He.add(ys)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new q,c[L]=new q;let h=new q,u=new q,f=new q,d=new oe,x=new oe,g=new oe,p=new q,m=new q;function v(L,I,D){l[L]=l[I]=l[D]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,D),d.fromBufferAttribute(r,L),x.fromBufferAttribute(r,I),g.fromBufferAttribute(r,D),u.sub(h),f.sub(h),x.sub(d),g.sub(d);let R=1/(x.x*g.y-g.x*x.y);isFinite(R)&&(p.copy(u).multiplyScalar(g.y).addScaledVector(f,-x.y).multiplyScalar(R),m.copy(f).multiplyScalar(x.x).addScaledVector(u,-g.x).multiplyScalar(R),o[L].add(p),o[I].add(p),o[D].add(p),c[L].add(m),c[I].add(m),c[D].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,I=M.length;L<I;++L){let D=M[L],R=D.start,U=D.count;for(let C=R,k=R+U;C<k;C+=3)v(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let S=new q,T=new q,E=new q,_=new q;function b(L){E.fromBufferAttribute(s,L),_.copy(E);let I=o[L];S.copy(I),S.sub(E.multiplyScalar(E.dot(I))).normalize(),T.crossVectors(_,I);let R=T.dot(c[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,R)}for(let L=0,I=n.count;L<I;++L)l[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new q,r=new q,a=new q,o=new q,c=new q,l=new q,h=new q,u=new q;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,x=0;for(let g=0,p=c.length;g<p;g++){o.isInterleavedBufferAttribute?d=c[g]*o.data.stride+o.offset:d=c[g]*h;for(let m=0;m<h;m++)f[x++]=l[d++]}return new Yn(f,h,u)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Cl=new q,Md=new q,bd=new Vt,Un=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cl.subVectors(n,e).cross(Md.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Cl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bd.getNormalMatrix(t),s=this.coplanarPoint(Cl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sd=0,Pi=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=Ds,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Vl,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hi=new q,Il=new q,na=new q,ia=new q,Ia=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Il.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),ia.copy(this.origin).sub(Il);let r=t.distanceTo(e)*.5,a=-this.direction.dot(na),o=ia.dot(this.direction),c=-ia.dot(na),l=ia.lengthSq(),h=Math.abs(1-a*a),u,f,d,x;if(h>0)if(u=a*c-o,f=a*o-c,x=r*h,u>=0)if(f>=-x)if(f<=x){let g=1/h;u*=g,f*=g,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-x?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=x?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Il).addScaledVector(na,f),d}intersectSphere(t,e){if(t.radius<0)return null;hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,x=e.x-a.x,g=e.y-a.y,p=e.z-a.z,m=n.x-a.x,v=n.y-a.y,M=n.z-a.z,S=Math.abs(c),T=Math.abs(l),E=Math.abs(h),_,b,L,I,D,R,U,C,k,G,z,j;if(S>=T&&S>=E?(L=c,R=u,k=x,j=m,c>=0?(_=l,b=h,I=f,D=d,U=g,C=p,G=v,z=M):(_=h,b=l,I=d,D=f,U=p,C=g,G=M,z=v)):T>=E?(L=l,R=f,k=g,j=v,l>=0?(_=h,b=c,I=d,D=u,U=p,C=x,G=M,z=m):(_=c,b=h,I=u,D=d,U=x,C=p,G=m,z=M)):(L=h,R=d,k=p,j=M,h>=0?(_=c,b=l,I=u,D=f,U=x,C=g,G=m,z=v):(_=l,b=c,I=f,D=u,U=g,C=x,G=v,z=m)),L===0)return null;let W=_/L,K=b/L,et=1/L,Z=I-W*R,ct=D-K*R,X=U-W*k,st=C-K*k,rt=G-W*j,dt=z-K*j,ft=rt*st-dt*X,At=Z*dt-ct*rt,Ft=X*ct-st*Z;if(s){if(ft<0||At<0||Ft<0)return null}else if((ft<0||At<0||Ft<0)&&(ft>0||At>0||Ft>0))return null;let Y=ft+At+Ft;if(Y===0)return null;let ot=et*(ft*R+At*k+Ft*j);return(Y>0?ot<0:ot>0)?null:this.at(ot/Y,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Mh=new Jt,Yi=new Ia,sa=new Cs,bh=new q,ra=new q,aa=new q,oa=new q,Pl=new q,la=new q,Sh=new q,ca=new q,hn=class extends Rn{constructor(t=new _n,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){la.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Pl.fromBufferAttribute(u,t),a?la.addScaledVector(Pl,h):la.addScaledVector(Pl.sub(e),h))}e.add(la)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(sa.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(sa,bh)===null||Yi.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(Mh.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(Mh),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){let p=f[x],m=a[p.materialIndex],v=Math.max(p.start,d.start),M=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,T=M;S<T;S+=3){let E=o.getX(S),_=o.getX(S+1),b=o.getX(S+2);s=ha(this,m,t,n,l,h,u,E,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let p=x,m=g;p<m;p+=3){let v=o.getX(p),M=o.getX(p+1),S=o.getX(p+2);s=ha(this,a,t,n,l,h,u,v,M,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){let p=f[x],m=a[p.materialIndex],v=Math.max(p.start,d.start),M=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,T=M;S<T;S+=3){let E=S,_=S+1,b=S+2;s=ha(this,m,t,n,l,h,u,E,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let p=x,m=g;p<m;p+=3){let v=p,M=p+1,S=p+2;s=ha(this,a,t,n,l,h,u,v,M,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function wd(i,t,e,n,s,r,a,o){let c;if(t.side===un?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ui,o),c===null)return null;ca.copy(o),ca.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ca);return l<e.near||l>e.far?null:{distance:l,point:ca.clone(),object:i}}function ha(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ra),i.getVertexPosition(c,aa),i.getVertexPosition(l,oa);let h=wd(i,t,e,n,ra,aa,oa,Sh);if(h){let u=new q;Ci.getBarycoord(Sh,ra,aa,oa,u),s&&(h.uv=Ci.getInterpolatedAttribute(s,o,c,l,u,new oe)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,o,c,l,u,new oe)),a&&(h.normal=Ci.getInterpolatedAttribute(a,o,c,l,u,new q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new q,materialIndex:0};Ci.getNormal(ra,aa,oa,f.normal),h.face=f,h.barycoord=u}return h}var Pa=class extends Je{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ve,h=Ve,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zi=new Cs,Td=new oe(.5,.5),ua=new q,Ki=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,a=new Un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],x=r[8],g=r[9],p=r[10],m=r[11],v=r[12],M=r[13],S=r[14],T=r[15];if(s[0].setComponents(l-a,d-h,m-x,T-v).normalize(),s[1].setComponents(l+a,d+h,m+x,T+v).normalize(),s[2].setComponents(l+o,d+u,m+g,T+M).normalize(),s[3].setComponents(l-o,d-u,m-g,T-M).normalize(),n)s[4].setComponents(c,f,p,S).normalize(),s[5].setComponents(l-c,d-f,m-p,T-S).normalize();else if(s[4].setComponents(l-c,d-f,m-p,T-S).normalize(),e===Tn)s[5].setComponents(l+c,d+f,m+p,T+S).normalize();else if(e===rr)s[5].setComponents(c,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=Td.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wh=new Jt,La=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ki),n[s].setFromProjectionMatrix(wh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var hr=class extends Je{constructor(t=[],e=ji,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ur=class extends Je{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends Je{constructor(t,e,n=On,s,r,a,o=Ve,c=Ve,l,h=fi,u=1){if(h!==fi&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new As(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fr=class extends di{constructor(t,e=On,n=ji,s,r,a=Ve,o=Ve,c,l=fi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},dr=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Is=class i extends _n{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(u,2));function x(g,p,m,v,M,S,T,E,_,b,L){let I=S/_,D=T/b,R=S/2,U=T/2,C=E/2,k=_+1,G=b+1,z=0,j=0,W=new q;for(let K=0;K<G;K++){let et=K*D-U;for(let Z=0;Z<k;Z++){let ct=Z*I-R;W[g]=ct*v,W[p]=et*M,W[m]=C,l.push(W.x,W.y,W.z),W[g]=0,W[p]=0,W[m]=E>0?1:-1,h.push(W.x,W.y,W.z),u.push(Z/_),u.push(1-K/b),z+=1}}for(let K=0;K<b;K++)for(let et=0;et<_;et++){let Z=f+et+k*K,ct=f+et+k*(K+1),X=f+(et+1)+k*(K+1),st=f+(et+1)+k*K;c.push(Z,ct,st),c.push(ct,X,st),j+=6}o.addGroup(d,j,L),d+=j,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var pr=class i extends _n{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],x=[],g=[],p=[];for(let m=0;m<h;m++){let v=m*f-a;for(let M=0;M<l;M++){let S=M*u-r;x.push(S,-v,0),g.push(0,0,1),p.push(M/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let M=v+l*m,S=v+l*(m+1),T=v+1+l*(m+1),E=v+1+l*m;d.push(M,S,E),d.push(S,T,E)}this.setIndex(d),this.setAttribute("position",new Re(x,3)),this.setAttribute("normal",new Re(g,3)),this.setAttribute("uv",new Re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},mr=class i extends _n{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new q,x=new oe;for(let g=0;g<=s;g++){for(let p=0;p<=n;p++){let m=r+p/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,h.push(x.x,x.y)}u+=f}for(let g=0;g<s;g++){let p=g*(n+1);for(let m=0;m<n;m++){let v=m+p,M=v,S=v+n+1,T=v+n+2,E=v+1;o.push(M,S,E),o.push(S,T,E)}}this.setIndex(o),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Th(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Th(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=es(i[e]);for(let s in n)t[s]=n[s]}return t}function Th(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ed(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var uu={clone:es,merge:nn},Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=Rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=Ed(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(s.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Na=class extends $n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Da=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$h,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ua=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ps=class extends Pi{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new he(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fa=class extends Li{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dl:r=t,o=2*e-n;break;case Ul:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dl:a=t,c=2*n-e;break;case Ul:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),g=x*x,p=g*x,m=-f*p+2*f*g-f*x,v=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*x+1,M=(-1-d)*p+(1.5+d)*g+.5*x,S=d*p-d*g;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+v*a[l+T]+M*a[c+T]+S*a[u+T];return r}},Oa=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Ba=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ka=class extends Li{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(s-e),g=1-x;for(let p=0;p!==o;++p)r[p]=a[l+p]*g+a[c+p]*x;return r}let f=o*2,d=t-1;for(let x=0;x!==o;++x){let g=a[l+x],p=a[c+x],m=d*f+x*2,v=u[m],M=u[m+1],S=t*f+x*2,T=h[S],E=h[S+1],_=Id(n,e,v,T,s);r[x]=fu(_,g,M,E,p)}return r}};function fu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Cd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Id(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=fu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Cd(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),fa(t.settings)&&(n.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ka(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case nr:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case ma:e=this.InterpolantFactoryMethodSmooth;break;case Ll:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return ma;case this.InterpolantFactoryMethodBezier:return Ll}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;fa(this.settings)&&(Eh(this.settings.inTangents,t),Eh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;fa(this.settings)&&(Ah(this.settings.inTangents,t),Ah(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Wt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Wt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&sd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Wt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ma,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let x=0;x!==n;++x){let g=e[u+x];if(g!==e[f+x]||g!==e[d+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Eh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ah(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Ta;var Ni=class extends yn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=nr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="color";var Ga=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="number";var Ha=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)An.slerpFlat(r,0,a,l-o,a,l,c);return r}},gr=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}};gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends yn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=nr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Va.prototype.ValueTypeName="vector";var Wa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],x=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},du=new Wa,Xa=class{constructor(t){this.manager=t!==void 0?t:du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=new q,pa=new An,Xn=new q,xr=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(da,pa,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,pa,Xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(da,pa,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,pa,Xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ri=new q,Rh=new oe,Ch=new oe,cn=class extends xr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,Rh,Ch),e.subVectors(Ch,Rh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ul*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var qa=class extends xr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ms=-90,bs=1,Ls=class extends Rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Ms,bs,t,e);s.layers=this.layers,this.add(s);let r=new cn(Ms,bs,t,e);r.layers=this.layers,this.add(r);let a=new cn(Ms,bs,t,e);a.layers=this.layers,this.add(a);let o=new cn(Ms,bs,t,e);o.layers=this.layers,this.add(o);let c=new cn(Ms,bs,t,e);c.layers=this.layers,this.add(c);let l=new cn(Ms,bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ya=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var dc="\\[\\]\\.:\\/",Pd=new RegExp("["+dc+"]","g"),pc="[^"+dc+"]",Ld="[^"+dc.replace("\\.","")+"]",Nd=/((?:WC+[\/:])*)/.source.replace("WC",pc),Dd=/(WCOD+)?/.source.replace("WCOD",Ld),Ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pc),Fd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pc),Od=new RegExp("^"+Nd+Dd+Ud+Fd+"$"),Bd=["material","materials","bones","map"],Fl=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pd,"")}static parseTrackName(t){let e=Od.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Fl;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K_=new Float32Array(1);var Ol=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function mc(i,t,e,n){let s=kd(n);switch(e){case ic:return i*t;case rc:return i*t/s.components*s.byteLength;case eo:return i*t/s.components*s.byteLength;case Fi:return i*t*2/s.components*s.byteLength;case no:return i*t*2/s.components*s.byteLength;case sc:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case io:return i*t*4/s.components*s.byteLength;case Sr:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ro:case oo:return Math.max(i,16)*Math.max(t,8)/4;case so:case ao:return Math.max(i,8)*Math.max(t,8)/2;case lo:case co:case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case Ar:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Co:case Io:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lo:case No:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rr:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kd(i){switch(i){case vn:case jl:return{byteLength:1,components:1};case Fs:case tc:case kn:return{byteLength:2,components:1};case ja:case to:return{byteLength:2,components:4};case On:case Qa:case Bn:return{byteLength:4,components:1};case ec:case nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Uu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gd(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){let x=u[f],g=u[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){let g=u[d];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vd=`#ifdef USE_ALPHAHASH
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
#endif`,Wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zd=`#ifdef USE_AOMAP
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
#endif`,Jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$d=`#ifdef USE_BATCHING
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
#endif`,Kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ep=`#ifdef USE_IRIDESCENCE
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
#endif`,np=`#ifdef USE_BUMPMAP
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,up=`#define PI 3.141592653589793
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
} // validated`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Np=`#ifdef USE_ENVMAP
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
#endif`,Dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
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
#endif`,kp=`uniform sampler2D dfgLUT;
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
}`,zp=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kp=`#if defined( USE_POINTS_UV )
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
#endif`,Qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e0=`#if defined( USE_MORPHCOLORS )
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
#endif`,n0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`#ifdef USE_MORPHTARGETS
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
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h0=`#ifdef USE_NORMALMAP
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
#endif`,u0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E0=`float getShadowMask() {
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
}`,A0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,P0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H0=`uniform sampler2D t2D;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform float backgroundBlurriness;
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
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
}`,Z0=`#if DEPTH_PACKING == 3200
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
}`,J0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#define LAMBERT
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define MATCAP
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
}`,am=`#define MATCAP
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
}`,om=`#define NORMAL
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
}`,lm=`#define NORMAL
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
}`,cm=`#define PHONG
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
}`,hm=`#define PHONG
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
}`,um=`#define STANDARD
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
}`,fm=`#define STANDARD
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
}`,dm=`#define TOON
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
}`,pm=`#define TOON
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
}`,mm=`uniform float size;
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,_m=`uniform vec3 color;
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
}`,ym=`uniform float rotation;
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
}`,vm=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Hd,alphahash_pars_fragment:Vd,alphamap_fragment:Wd,alphamap_pars_fragment:Xd,alphatest_fragment:qd,alphatest_pars_fragment:Yd,aomap_fragment:Zd,aomap_pars_fragment:Jd,batching_pars_vertex:$d,batching_vertex:Kd,begin_vertex:Qd,beginnormal_vertex:jd,bsdfs:tp,iridescence_fragment:ep,bumpmap_pars_fragment:np,clipping_planes_fragment:ip,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:rp,clipping_planes_vertex:ap,color_fragment:op,color_pars_fragment:lp,color_pars_vertex:cp,color_vertex:hp,common:up,defaultnormal_vertex:fp,displacementmap_pars_vertex:dp,displacementmap_vertex:pp,emissivemap_fragment:mp,emissivemap_pars_fragment:gp,colorspace_fragment:xp,colorspace_pars_fragment:_p,envmap_fragment:yp,envmap_common_pars_fragment:vp,envmap_pars_fragment:Mp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Np,envmap_vertex:Sp,fog_vertex:wp,fog_pars_vertex:Tp,fog_fragment:Ep,fog_pars_fragment:Ap,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Cp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Pp,lights_pars_begin:Lp,lights_toon_fragment:Dp,lights_toon_pars_fragment:Up,lights_phong_fragment:Fp,lights_phong_pars_fragment:Op,lights_physical_fragment:Bp,lights_physical_pars_fragment:kp,lights_fragment_begin:zp,lights_fragment_maps:Gp,lights_fragment_end:Hp,lightprobes_pars_fragment:Vp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Yp,map_fragment:Zp,map_pars_fragment:Jp,map_particle_fragment:$p,map_particle_pars_fragment:Kp,metalnessmap_fragment:Qp,metalnessmap_pars_fragment:jp,morphinstance_vertex:t0,morphcolor_vertex:e0,morphnormal_vertex:n0,morphtarget_pars_vertex:i0,morphtarget_vertex:s0,normal_fragment_begin:r0,normal_fragment_maps:a0,normal_pars_fragment:o0,normal_pars_vertex:l0,normal_vertex:c0,normalmap_pars_fragment:h0,clearcoat_normal_fragment_begin:u0,clearcoat_normal_fragment_maps:f0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:p0,opaque_fragment:m0,packing:g0,premultiplied_alpha_fragment:x0,project_vertex:_0,dithering_fragment:y0,dithering_pars_fragment:v0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:b0,shadowmap_pars_fragment:S0,shadowmap_pars_vertex:w0,shadowmap_vertex:T0,shadowmask_pars_fragment:E0,skinbase_vertex:A0,skinning_pars_vertex:R0,skinning_vertex:C0,skinnormal_vertex:I0,specularmap_fragment:P0,specularmap_pars_fragment:L0,tonemapping_fragment:N0,tonemapping_pars_fragment:D0,transmission_fragment:U0,transmission_pars_fragment:F0,uv_pars_fragment:O0,uv_pars_vertex:B0,uv_vertex:k0,worldpos_vertex:z0,background_vert:G0,background_frag:H0,backgroundCube_vert:V0,backgroundCube_frag:W0,cube_vert:X0,cube_frag:q0,depth_vert:Y0,depth_frag:Z0,distance_vert:J0,distance_frag:$0,equirect_vert:K0,equirect_frag:Q0,linedashed_vert:j0,linedashed_frag:tm,meshbasic_vert:em,meshbasic_frag:nm,meshlambert_vert:im,meshlambert_frag:sm,meshmatcap_vert:rm,meshmatcap_frag:am,meshnormal_vert:om,meshnormal_frag:lm,meshphong_vert:cm,meshphong_frag:hm,meshphysical_vert:um,meshphysical_frag:fm,meshtoon_vert:dm,meshtoon_frag:pm,points_vert:mm,points_frag:gm,shadow_vert:xm,shadow_frag:_m,sprite_vert:ym,sprite_frag:vm},St={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},ti={basic:{uniforms:nn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:nn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:nn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:nn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:nn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new he(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:nn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:nn([St.points,St.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:nn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:nn([St.common,St.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:nn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:nn([St.sprite,St.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:nn([St.common,St.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:nn([St.lights,St.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};ti.physical={uniforms:nn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Fo={r:0,b:0,g:0},Mm=new Jt,Fu=new Vt;Fu.set(-1,0,0,0,1,0,0,0,1);function bm(i,t,e,n,s,r){let a=new he(0),o=s===!0?0:1,c,l,h=null,u=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let S=v.backgroundBlurriness>0;M=t.get(M,S)}return M}function x(v){let M=!1,S=d(v);S===null?p(a,o):S&&S.isColor&&(p(S,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,M){let S=d(M);S&&S.isCubeTexture?(l===void 0&&(l=new hn(new Is(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:es(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Fu),l.material.toneMapped=ae.getTransfer(S.colorSpace)!==xe,(h!==S||u!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new hn(new pr(2,2),new $n({name:"BackgroundMaterial",uniforms:es(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ae.getTransfer(S.colorSpace)!==xe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,M){v.getRGB(Fo,fc(i)),e.buffers.color.setClear(Fo.r,Fo.g,Fo.b,M,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:x,addToRenderList:g,dispose:m}}function Sm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(D,R,U,C,k){let G=!1,z=u(D,C,U,R);r!==z&&(r=z,l(r.object)),G=d(D,C,U,k),G&&x(D,C,U,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,S(D,R,U,C),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,R,U,C){let k=C.wireframe===!0,G=n[R.id];G===void 0&&(G={},n[R.id]=G);let z=D.isInstancedMesh===!0?D.id:0,j=G[z];j===void 0&&(j={},G[z]=j);let W=j[U.id];W===void 0&&(W={},j[U.id]=W);let K=W[k];return K===void 0&&(K=f(c()),W[k]=K),K}function f(D){let R=[],U=[],C=[];for(let k=0;k<e;k++)R[k]=0,U[k]=0,C[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:C,object:D,attributes:{},index:null}}function d(D,R,U,C){let k=r.attributes,G=R.attributes,z=0,j=U.getAttributes();for(let W in j)if(j[W].location>=0){let et=k[W],Z=G[W];if(Z===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),et===void 0||et.attribute!==Z||Z&&et.data!==Z.data)return!0;z++}return r.attributesNum!==z||r.index!==C}function x(D,R,U,C){let k={},G=R.attributes,z=0,j=U.getAttributes();for(let W in j)if(j[W].location>=0){let et=G[W];et===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(et=D.instanceColor));let Z={};Z.attribute=et,et&&et.data&&(Z.data=et.data),k[W]=Z,z++}r.attributes=k,r.attributesNum=z,r.index=C}function g(){let D=r.newAttributes;for(let R=0,U=D.length;R<U;R++)D[R]=0}function p(D){m(D,0)}function m(D,R){let U=r.newAttributes,C=r.enabledAttributes,k=r.attributeDivisors;U[D]=1,C[D]===0&&(i.enableVertexAttribArray(D),C[D]=1),k[D]!==R&&(i.vertexAttribDivisor(D,R),k[D]=R)}function v(){let D=r.newAttributes,R=r.enabledAttributes;for(let U=0,C=R.length;U<C;U++)R[U]!==D[U]&&(i.disableVertexAttribArray(U),R[U]=0)}function M(D,R,U,C,k,G,z){z===!0?i.vertexAttribIPointer(D,R,U,k,G):i.vertexAttribPointer(D,R,U,C,k,G)}function S(D,R,U,C){g();let k=C.attributes,G=U.getAttributes(),z=R.defaultAttributeValues;for(let j in G){let W=G[j];if(W.location>=0){let K=k[j];if(K===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let et=K.normalized,Z=K.itemSize,ct=t.get(K);if(ct===void 0)continue;let X=ct.buffer,st=ct.type,rt=ct.bytesPerElement,dt=st===i.INT||st===i.UNSIGNED_INT||K.gpuType===Qa;if(K.isInterleavedBufferAttribute){let ft=K.data,At=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,Ft=K.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Y=0;Y<W.locationSize;Y++)m(W.location+Y,ft.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Y=0;Y<W.locationSize;Y++)p(W.location+Y);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Y=0;Y<W.locationSize;Y++)M(W.location+Y,Z/W.locationSize,st,et,At*rt,(Ft+Z/W.locationSize*Y)*rt,dt)}else{if(K.isInstancedBufferAttribute){for(let ft=0;ft<W.locationSize;ft++)m(W.location+ft,K.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ft=0;ft<W.locationSize;ft++)p(W.location+ft);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ft=0;ft<W.locationSize;ft++)M(W.location+ft,Z/W.locationSize,st,et,Z*rt,Z/W.locationSize*ft*rt,dt)}}else if(z!==void 0){let et=z[j];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(W.location,et);break;case 3:i.vertexAttrib3fv(W.location,et);break;case 4:i.vertexAttrib4fv(W.location,et);break;default:i.vertexAttrib1fv(W.location,et)}}}}v()}function T(){L();for(let D in n){let R=n[D];for(let U in R){let C=R[U];for(let k in C){let G=C[k];for(let z in G)h(G[z].object),delete G[z];delete C[k]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let R=n[D.id];for(let U in R){let C=R[U];for(let k in C){let G=C[k];for(let z in G)h(G[z].object),delete G[z];delete C[k]}}delete n[D.id]}function _(D){for(let R in n){let U=n[R];for(let C in U){let k=U[C];if(k[D.id]===void 0)continue;let G=k[D.id];for(let z in G)h(G[z].object),delete G[z];delete k[D.id]}}}function b(D){for(let R in n){let U=n[R],C=D.isInstancedMesh===!0?D.id:0,k=U[C];if(k!==void 0){for(let G in k){let z=k[G];for(let j in z)h(z[j].object),delete z[j];delete k[G]}delete U[C],Object.keys(U).length===0&&delete n[R]}}}function L(){I(),a=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:p,disableUnusedAttributes:v}}function wm(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Tm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==zn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==vn&&_!==Bn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Gt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:S,maxSamples:T,samples:E}}function Em(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Un,o=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let x=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,M=v*4,S=m.clippingState||null;c.value=S,S=h(x,f,M,d);for(let T=0;T!==M;++T)S[T]=e[T];m.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,x){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=c.value,x!==!0||p===null){let m=d+g*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,S=d;M!==g;++M,S+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(p,S),p[S+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}var Lr=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Is(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Qi});r.uniforms.tEquirect.value=e;let a=new hn(s,r),o=e.minFilter;return e.minFilter===Fn&&(e.minFilter=Ze),new Ls(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},pu=256,Am=3,Rm=20,Ou=256,Bu=16,Cm=3,Im=new q,Pm=new he,Bo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new hn(new Is(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Im}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,x=c.autoClearStencil,g=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(t.background=c.getClearColor(Pm));let p=new Ls(n,s,h);return p.position.copy(o),p.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=x,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pu,cu(t))}_fromTexture(t,e){t.mapping===ji||t.mapping===Us?this._setSize(t.image.length===0?pu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=mu(t,!1,!1),n=Math.log2(t)-Am;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ji||t.mapping===Us?(this._cubemapMaterial===null&&(this._cubemapMaterial=xu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Lm(),this._integrationMaterial=Nm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Cm)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Ou*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Dm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function mu(i,t,e){return new Lr(i,{minFilter:Fn,generateMipmaps:t,type:kn,colorSpace:ir,depthBuffer:e})}function Nr(i,t,e){return new $n({name:i,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:un,blending:Qi,depthTest:!1,depthWrite:!1})}function Lm(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ou}u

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
	`)}function Nm(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bu}},`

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
	`)}function Dm(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rm}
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
	`)}function gu(){return Nr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xu(){return Nr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Um(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ja||d===$a)if(t.has(f)){let x=t.get(f).texture;return o(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let g=new Lr(x.height);return g.fromEquirectangularTexture(i,f),t.set(f,g),f.addEventListener("dispose",l),o(g.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,x=d===Ja||d===$a,g=d===ji||d===Us;if(x||g){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Bo(i)),p=x?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return x&&v&&v.height>0||g&&v&&c(v)?(n===null&&(n=new Bo(i)),p=x?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===Ja?f.mapping=ji:d===$a&&(f.mapping=Us),f}function c(f){let d=0,x=6;for(let g=0;g<x;g++)f[g]!==void 0&&d++;return d===x}function l(f){let d=f.target;d.removeEventListener("dispose",l);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Fm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&er("WebGLRenderer: "+n+" extension not supported."),s}}}function Om(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let g=r.get(x);g&&(t.remove(g),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function h(x){let g=x.attributes;for(let p in g)t.update(g[p],i.ARRAY_BUFFER)}function u(x){let g=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let v=g!==null?g.array.length:p.array.length/3-1,M=p.count>=65535?$i:Ji,S=new M(Math.ceil(v/3)*6,1),T=S.array;if(g!==null){let _=g.array;m=g.version;for(let b=0,L=0;b<v;b+=3){let I=_[b+0],D=_[b+1],R=_[b+2];T[L++]=I,T[L++]=D,T[L++]=D,T[L++]=R,T[L++]=R,T[L++]=I}}else{m=p.version;for(let _=0,b=0;_<v;_+=3){let L=_+0,I=_+1,D=_+2;T[b++]=L,T[b++]=I,T[b++]=I,T[b++]=D,T[b++]=D,T[b++]=L}}S.version=m;let E=r.get(x);E&&t.remove(E),r.set(x,S)}function f(x){let g=r.get(x);if(g){let p=x.index;p!==null&&g.version<p.version&&u(x)}else u(x);return r.get(x)}function d(){for(let x in s){let g=s[x].deref();g!==void 0&&c(g)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function Bm(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let g=0;for(let p=0;p<d;p++)g+=f[p];e.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function km(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zm(i,t,e){let n=new WeakMap,s=new Ie;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let L=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;d===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let S=o.attributes.position.count*M,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*T*4*u),_=new or(E,S,T,u);_.type=Bn,_.needsUpdate=!0;let b=M*4;for(let I=0;I<u;I++){let D=p[I],R=m[I],U=v[I],C=S*T*4*I;for(let k=0;k<D.count;k++){let G=k*b;d===!0&&(s.fromBufferAttribute(D,k),E[C+G+0]=s.x,E[C+G+1]=s.y,E[C+G+2]=s.z,E[C+G+3]=0),x===!0&&(s.fromBufferAttribute(R,k),E[C+G+4]=s.x,E[C+G+5]=s.y,E[C+G+6]=s.z,E[C+G+7]=0),g===!0&&(s.fromBufferAttribute(U,k),E[C+G+8]=s.x,E[C+G+9]=s.y,E[C+G+10]=s.z,E[C+G+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new oe(S,T)},n.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let x=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Gm(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Hm={[Xl]:"LINEAR_TONE_MAPPING",[ql]:"REINHARD_TONE_MAPPING",[Yl]:"CINEON_TONE_MAPPING",[Zl]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[Kl]:"NEUTRAL_TONE_MAPPING",[Jl]:"CUSTOM_TONE_MAPPING"};function Vm(i,t,e,n,s,r){let a=new xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new _n;h.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Re([0,2,0,0,2,0],2));let u=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new hn(h,u),d=new qa(-1,1,1,-1,0,1),x=null,g=null,p=!1,m,v=null,M=[],S=!1;this.setSize=function(T,E){a.setSize(T,E),o!==null&&o.setSize(T,E),c!==null&&c.setSize(T,E);for(let _=0;_<M.length;_++){let b=M[_];b.setSize&&b.setSize(T,E)}},this.setEffects=function(T){M=T,S=M.length>0&&M[0].isRenderPass===!0;let E=a.width,_=a.height;M.length>0&&o===null&&(o=new xn(E,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}),c=new xn(E,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(L=>L.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new di(E,_),r===!0&&(l.format=mi,l.type=ts)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let L=0;L<M.length;L++){let I=M[L];I.setSize&&I.setSize(E,_),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(T,E){if(p||T.toneMapping===Qn&&M.length===0)return!1;if(v=E,E!==null){let _=E.width,b=E.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return S===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Qn,!0},this.hasRenderPass=function(){return S},this.end=function(T,E){T.toneMapping=m,p=!0;let _=a,b=o;for(let L=0;L<M.length;L++){let I=M[L];I.enabled!==!1&&(I.render(T,b,_,E),I.needsSwap!==!1&&(_=b,b=b===o?c:o))}if(x!==T.outputColorSpace||g!==T.toneMapping){x=T.outputColorSpace,g=T.toneMapping,u.defines={},ae.getTransfer(x)===xe&&(u.defines.SRGB_TRANSFER="");let L=Hm[g];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(v),T.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ku=new Je,zu=new di(1,1),Gu=new fr(1),Hu=new or,Vu=new Ca,Wu=new hr,_u=[],yu=[],vu=new Float32Array(16),Mu=new Float32Array(9),bu=new Float32Array(4);function Bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_u[s];if(r===void 0&&(r=new Float32Array(s),_u[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zo(i,t){let e=yu[t];e===void 0&&(e=new Int32Array(t),yu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function Zm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;bu.set(n),i.uniformMatrix2fv(this.addr,!1,bu),Be(e,n)}}function Jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Mu.set(n),i.uniformMatrix3fv(this.addr,!1,Mu),Be(e,n)}}function $m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;vu.set(n),i.uniformMatrix4fv(this.addr,!1,vu),Be(e,n)}}function Km(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function eg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Go(i){return i.version===0&&(i.compareFunction=lc,i.needsUpdate=!0),i}function rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Go(zu):r=ku,e.setTexture2D(t||r,s)}function ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vu,s)}function og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Go(Gu):r=Wu,e.setTextureCube(t||r,s)}function lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hu,s)}function cg(i){switch(i){case 5126:return Wm;case 35664:return Xm;case 35665:return qm;case 35666:return Ym;case 35674:return Zm;case 35675:return Jm;case 35676:return $m;case 5124:case 35670:return Km;case 35667:case 35671:return Qm;case 35668:case 35672:return jm;case 35669:case 35673:return tg;case 5125:return eg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return lg}}function hg(i,t){i.uniform1fv(this.addr,t)}function ug(i,t){let e=Bs(t,this.size,2);i.uniform2fv(this.addr,e)}function fg(i,t){let e=Bs(t,this.size,3);i.uniform3fv(this.addr,e)}function dg(i,t){let e=Bs(t,this.size,4);i.uniform4fv(this.addr,e)}function pg(i,t){let e=Bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mg(i,t){let e=Bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gg(i,t){let e=Bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xg(i,t){i.uniform1iv(this.addr,t)}function _g(i,t){i.uniform2iv(this.addr,t)}function yg(i,t){i.uniform3iv(this.addr,t)}function vg(i,t){i.uniform4iv(this.addr,t)}function Mg(i,t){i.uniform1uiv(this.addr,t)}function bg(i,t){i.uniform2uiv(this.addr,t)}function Sg(i,t){i.uniform3uiv(this.addr,t)}function wg(i,t){i.uniform4uiv(this.addr,t)}function Tg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Go(zu):a=ku;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Eg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vu,r[a])}function Ag(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Go(Gu):a=Wu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Rg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hu,r[a])}function Cg(i){switch(i){case 5126:return hg;case 35664:return ug;case 35665:return fg;case 35666:return dg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return xg;case 35667:case 35671:return _g;case 35668:case 35672:return yg;case 35669:case 35673:return vg;case 5125:return Mg;case 36294:return bg;case 36295:return Sg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Rg}}var _c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cg(e.type)}},yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cg(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},gc=/(\w+)(\])?(\[|\.)?/g;function Su(i,t){i.seq.push(t),i.map[t.id]=t}function Ig(i,t,e){let n=i.name,s=n.length;for(gc.lastIndex=0;;){let r=gc.exec(n),a=gc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Su(e,l===void 0?new _c(o,i,t):new yc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new vc(o),Su(e,u)),e=u}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Ig(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function wu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Pg=37297,Lg=0;function Ng(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Tu=new Vt;function Dg(i){ae._getMatrix(Tu,ae.workingColorSpace,i);let t=`mat3( ${Tu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case sr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Eu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ng(i.getShaderSource(t),o)}else return r}function Ug(i,t){let e=Dg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fg={[Xl]:"Linear",[ql]:"Reinhard",[Yl]:"Cineon",[Zl]:"ACESFilmic",[$l]:"AgX",[Kl]:"Neutral",[Jl]:"Custom"};function Og(i,t){let e=Fg[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oo=new q;function Bg(){ae.getLuminanceCoefficients(Oo);let i=Oo.x.toFixed(4),t=Oo.y.toFixed(4),e=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function zg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Pr(i){return i!==""}function Au(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(Hg,Vg)}function Vg(i,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mc(e)}var Wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(i){return i.replace(Wg,Xg)}function Xg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Iu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var qg={[_r]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function Yg(i){return qg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zg={[Us]:"ENVMAP_MODE_REFRACTION"};function Jg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $g={[Wl]:"ENVMAP_BLENDING_MULTIPLY",[Yh]:"ENVMAP_BLENDING_MIX",[Zh]:"ENVMAP_BLENDING_ADD"};function Kg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$g[i.combine]||"ENVMAP_BLENDING_NONE"}function Qg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Yg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Jg(e),u=Kg(e),f=kg(e),d=zg(r),x=s.createProgram(),g,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Pr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(g=[Iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[Iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?ee.tonemapping_pars_fragment:"",e.toneMapping!==Qn?Og("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Ug("linearToOutputTexel",e.outputColorSpace),Bg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pr).join(`
`)),a=Mc(a),a=Au(a,e),a=Ru(a,e),o=Mc(o),o=Au(o,e),o=Ru(o,e),a=Cu(a),o=Cu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+g+a,M=m+p+o,S=wu(s,s.VERTEX_SHADER,v),T=wu(s,s.FRAGMENT_SHADER,M);s.attachShader(x,S),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",R=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(T)||"",C=D.trim(),k=R.trim(),G=U.trim(),z=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,T);else{let W=Eu(s,S,"vertex"),K=Eu(s,T,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+W+`
`+K)}else C!==""?Gt("WebGLProgram: Program Info Log:",C):(k===""||G==="")&&(j=!1);j&&(I.diagnostics={runnable:z,programLog:C,vertexShader:{log:k,prefix:g},fragmentShader:{log:G,prefix:p}})}s.deleteShader(S),s.deleteShader(T),_=new Os(s,x),b=Gg(s,x)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,Pg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}var jg=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sc(t),e.set(t,n)),n}},Sc=class{constructor(t){this.id=jg++,this.code=t,this.usedTimes=0}};function tx(i){return i===Fi||i===Ar||i===Rr}function ex(i,t,e,n,s,r){let a=new lr,o=new bc,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function x(_,b,L,I,D,R){let U=I.fog,C=D.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||k,G),j=f[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Gt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let K=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,et=K!==void 0?K.length:0,Z=0;C.morphAttributes.position!==void 0&&(Z=1),C.morphAttributes.normal!==void 0&&(Z=2),C.morphAttributes.color!==void 0&&(Z=3);let ct,X,st,rt;if(j){let bt=ti[j];ct=bt.vertexShader,X=bt.fragmentShader}else{ct=_.vertexShader,X=_.fragmentShader;let bt=o.getVertexShaderStage(_),ve=o.getFragmentShaderStage(_);o.update(_,bt,ve),st=bt.id,rt=ve.id}let dt=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),At=D.isInstancedMesh===!0,Ft=D.isBatchedMesh===!0,Y=!!_.map,ot=!!_.matcap,Tt=!!z,Et=Tt&&z.isPMREMTexture===!0,ie=!!_.aoMap,qt=!!_.lightMap,kt=!!_.bumpMap&&_.wireframe===!1,Pt=!!_.normalMap,ue=!!_.displacementMap,Ot=!!_.emissiveMap,pe=!!_.metalnessMap,Ae=!!_.roughnessMap,Ne=_.anisotropy>0,O=_.clearcoat>0,qe=_.diffuseRoughness>0,Me=_.dispersion>0,le=_.retroreflectivity>0,yt=_.iridescence>0,Le=_.sheen>0,Ut=_.transmission>0,zt=Ne&&!!_.anisotropyMap,A=O&&!!_.clearcoatMap,y=O&&!!_.clearcoatNormalMap,B=O&&!!_.clearcoatRoughnessMap,at=qe&&!!_.diffuseRoughnessMap,$=yt&&!!_.iridescenceMap,lt=yt&&!!_.iridescenceThicknessMap,mt=Le&&!!_.sheenColorMap,tt=Le&&!!_.sheenRoughnessMap,nt=!!_.specularMap,xt=!!_.specularColorMap,P=!!_.specularIntensityMap,it=Ut&&!!_.transmissionMap,Q=Ut&&!!_.thicknessMap,_t=!!_.gradientMap,pt=!!_.alphaMap,gt=_.alphaTest>0,Nt=!!_.alphaHash,te=!!_.extensions,ht=Qn;_.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(ht=i.toneMapping);let Dt=Et?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Qt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:ct,fragmentShader:X,defines:_.defines,customVertexShaderID:st,customFragmentShaderID:rt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Ft,batchingColor:Ft&&D._colorsTexture!==null,instancing:At,instancingColor:At&&D.instanceColor!==null,instancingMorph:At&&D.morphTexture!==null,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Y,matcap:ot,envMap:Tt,envMapMode:Tt&&z.mapping,envMapPMREM:Et,envMapMaxLod:Et?Dt.length-1:null,envMapSize:Et?Dt[0].width:null,aoMap:ie,lightMap:qt,bumpMap:kt,normalMap:Pt,displacementMap:ue,emissiveMap:Ot,normalMapObjectSpace:Pt&&_.normalMapType===Kh,normalMapTangentSpace:Pt&&_.normalMapType===Uo,packedNormalMap:Pt&&_.normalMapType===Uo&&tx(_.normalMap.format),metalnessMap:pe,roughnessMap:Ae,anisotropy:Ne,anisotropyMap:zt,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:B,diffuseRoughness:qe,diffuseRoughnessMap:at,dispersion:Me,retroreflection:le,iridescence:yt,iridescenceMap:$,iridescenceThicknessMap:lt,sheen:Le,sheenColorMap:mt,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:xt,specularIntensityMap:P,transmission:Ut,transmissionMap:it,thicknessMap:Q,gradientMap:_t,opaque:_.transparent===!1&&_.blending===Ds&&_.alphaToCoverage===!1,alphaMap:pt,alphaTest:gt,alphaHash:Nt,combine:_.combine,mapUv:Y&&d(_.map.channel),aoMapUv:ie&&d(_.aoMap.channel),lightMapUv:qt&&d(_.lightMap.channel),bumpMapUv:kt&&d(_.bumpMap.channel),normalMapUv:Pt&&d(_.normalMap.channel),displacementMapUv:ue&&d(_.displacementMap.channel),emissiveMapUv:Ot&&d(_.emissiveMap.channel),metalnessMapUv:pe&&d(_.metalnessMap.channel),roughnessMapUv:Ae&&d(_.roughnessMap.channel),anisotropyMapUv:zt&&d(_.anisotropyMap.channel),clearcoatMapUv:A&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:$&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(_.sheenRoughnessMap.channel),specularMapUv:nt&&d(_.specularMap.channel),specularColorMapUv:xt&&d(_.specularColorMap.channel),specularIntensityMapUv:P&&d(_.specularIntensityMap.channel),transmissionMapUv:it&&d(_.transmissionMap.channel),thicknessMapUv:Q&&d(_.thicknessMap.channel),alphaMapUv:pt&&d(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Pt||Ne),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Y||pt),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&Pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:Z,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:R.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Y&&_.map.isVideoTexture===!0&&ae.getTransfer(_.map.colorSpace)===xe,decodeVideoTextureEmissive:Ot&&_.emissiveMap.isVideoTexture===!0&&ae.getTransfer(_.emissiveMap.colorSpace)===xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Kn,flipSided:_.side===un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:te&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&_.extensions.multiDraw===!0||Ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qt.vertexUv1s=c.has(1),Qt.vertexUv2s=c.has(2),Qt.vertexUv3s=c.has(3),c.clear(),Qt}function g(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)b.push(L),b.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(p(b,_),m(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let b=f[_.type],L;if(b){let I=ti[b];L=uu.clone(I.uniforms)}else L=_.uniforms;return L}function M(_,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new Qg(i,b,_,s),l.push(L),h.set(b,L)),L}function S(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:l,dispose:E}}function nx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ix(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,x,g,p,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:x,materialVariant:a(f),groupOrder:g,renderOrder:f.renderOrder,z:p,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=x,v.materialVariant=a(f),v.groupOrder=g,v.renderOrder=f.renderOrder,v.z=p,v.group=m),t++,v}function c(f,d,x,g,p,m,v){v.reversedDepth===!0&&(p=-p);let M=o(f,d,x,g,p,m);x.transmission>0?n.push(M):x.transparent===!0?s.push(M):e.push(M)}function l(f,d,x,g,p,m){let v=o(f,d,x,g,p,m);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||ix),n.length>1&&n.sort(d||Pu),s.length>1&&s.sort(d||Pu)}function u(){for(let f=t,d=i.length;f<d;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function sx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Lu,i.set(n,[a])):s>=r.length?(a=new Lu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function rx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new he};break;case"SpotLight":e={position:new q,direction:new q,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function ax(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ox=0;function lx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cx(i){let t=new rx,e=ax(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new q);let s=new q,r=new Jt,a=new Jt;function o(l){let h=0,u=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,x=0,g=0,p=0,m=0,v=0,M=0,S=0,T=0,E=0,_=0,b=0,L=0,I=0;l.sort(lx);for(let R=0,U=l.length;R<U;R++){let C=l[R],k=C.color,G=C.intensity,z=C.distance,j=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Fi?j=C.shadow.map.texture:j=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=k.r*G,u+=k.g*G,f+=k.b*G;else if(C.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(C.sh.coefficients[W],G);I++}else if(C.isSunLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,et=e.get(C);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[x]=et,n.sunShadowMap[x]=j;let Z=K.getViewportCount();for(let ct=0;ct<Z;ct++)n.sunShadowMatrix[g+ct]=K.getMatrix(ct),n.sunShadowCascade[g+ct]=K._cascadeData[ct];g+=Z,x++}n.sun[d]=W,d++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,et=e.get(C);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,n.directionalShadow[p]=et,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=C.shadow.matrix,T++}n.directional[p]=W,p++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(k).multiplyScalar(G),W.distance=z,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,n.spot[v]=W;let K=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,K.updateMatrices(C),C.castShadow&&L++),n.spotLightMatrix[v]=K.matrix,C.castShadow){let et=e.get(C);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,n.spotShadow[v]=et,n.spotShadowMap[v]=j,_++}v++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(k).multiplyScalar(G),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=W,M++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let K=C.shadow,et=e.get(C);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,et.shadowCameraNear=K.camera.near,et.shadowCameraFar=K.camera.far,n.pointShadow[m]=et,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=C.shadow.matrix,E++}n.point[m]=W,m++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(G),W.groundColor.copy(C.groundColor).multiplyScalar(G),n.hemi[S]=W,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==M||D.hemiLength!==S||D.numSunShadows!==x||D.numDirectionalShadows!==T||D.numPointShadows!==E||D.numSpotShadows!==_||D.numSpotMaps!==b||D.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=M,n.point.length=m,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=I,D.sunLength=d,D.directionalLength=p,D.pointLength=m,D.spotLength=v,D.rectAreaLength=M,D.hemiLength=S,D.numSunShadows=x,D.numDirectionalShadows=T,D.numPointShadows=E,D.numSpotShadows=_,D.numSpotMaps=b,D.numLightProbes=I,n.version=ox++)}function c(l,h){let u=0,f=0,d=0,x=0,g=0,p=0,m=h.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){let S=l[v];if(S.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(S.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),x++}else if(S.isRectAreaLight){let T=n.rectArea[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function Nu(i){let t=new cx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function hx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Nu(i),t.set(s,[o])):r>=a.length?(o=new Nu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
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
}`,dx=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],px=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Du=new Jt,Ir=new q,xc=new q;function mx(i,t,e){let n=new Ki,s=new oe,r=new oe,a=new Ie,o=new Da,c=new Ua,l={},h=e.maxTextureSize,u={[Ui]:un,[un]:Ui,[Kn]:Kn},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:ux,fragmentShader:fx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new _n;x.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new hn(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let m=this.type;this.render=function(E,_,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Lh&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);let L=i.getRenderTarget(),I=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Qi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let U=m!==this.type;U&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(k=>k.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,k=E.length;C<k;C++){let G=E[C],z=G.shadow;if(z===void 0){Gt("WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let j=z.getFrameExtents();s.multiply(j),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,z.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ns){if(G.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new xn(s.x,s.y,{format:Fi,type:kn,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),z.map.texture.name=G.name+".shadowMap",z.map.depthTexture=new di(s.x,s.y,Bn),z.map.depthTexture.name=G.name+".shadowMapDepth",z.map.depthTexture.format=fi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ve,z.map.depthTexture.magFilter=Ve}else G.isPointLight?(z.map=new Lr(s.x),z.map.depthTexture=new fr(s.x,On)):(z.map=new xn(s.x,s.y),z.map.depthTexture=new di(s.x,s.y,On)),z.map.depthTexture.name=G.name+".shadowMap",z.map.depthTexture.format=fi,this.type===_r?(z.map.depthTexture.compareFunction=W?oc:ac,z.map.depthTexture.minFilter=Ze,z.map.depthTexture.magFilter=Ze):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ve,z.map.depthTexture.magFilter=Ve);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();G.isPointLight!==!0&&z.updateMatrices(G,b);let et=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let Z=0;Z<K;Z++){let ct=z.getCamera(Z);if(G.isPointLight){let X=z.camera,st=z.matrix,rt=G.distance||X.far;rt!==X.far&&(X.far=rt,X.updateProjectionMatrix()),Ir.setFromMatrixPosition(G.matrixWorld),X.position.copy(Ir),xc.copy(X.position),xc.add(dx[Z]),X.up.copy(px[Z]),X.lookAt(xc),X.updateMatrixWorld(),st.makeTranslation(-Ir.x,-Ir.y,-Ir.z),Du.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Du,X.coordinateSystem,X.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(z.map),i.clear());let X=z.getViewport(Z);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),R.viewport(a)}n=z.getFrustum(Z),S(_,b,ct,G,et,this.type)}z.isPointLightShadow!==!0&&this.type===Ns&&v(z,b),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(L,I,D)};function v(E,_){let b=t.update(g);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new xn(s.x,s.y,{format:Fi,type:kn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,b,f,g,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,b,d,g,null)}function M(E,_,b,L){let I=null,D=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)I=D;else if(I=b.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let R=I.uuid,U=_.uuid,C=l[R];C===void 0&&(C={},l[R]=C);let k=C[U];k===void 0&&(k=I.clone(),C[U]=k,_.addEventListener("dispose",T)),I=k}if(I.visible=_.visible,I.wireframe=_.wireframe,L===Ns?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:u[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let R=i.properties.get(I);R.light=b}return I}function S(E,_,b,L,I,D){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Ns)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let C=t.update(E),k=E.material;if(Array.isArray(k)){let G=C.groups;for(let z=0,j=G.length;z<j;z++){let W=G[z],K=k[W.materialIndex];if(K&&K.visible){let et=M(E,K,L,D);E.onBeforeShadow(i,E,_,b,C,et,W),i.renderBufferDirect(b,null,C,et,E,W),E.onAfterShadow(i,E,_,b,C,et,W)}}}else if(k.visible){let G=M(E,k,L,D);E.onBeforeShadow(i,E,_,b,C,G,null),i.renderBufferDirect(b,null,C,G,E,null),E.onAfterShadow(i,E,_,b,C,G,null)}}let U=E.children;for(let C=0,k=U.length;C<k;C++)S(U[C],_,b,L,I,D)}function T(E){E.target.removeEventListener("dispose",T);for(let b in l){let L=l[b],I=E.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function gx(i,t){function e(){let P=!1,it=new Ie,Q=null,_t=new Ie(0,0,0,0);return{setMask:function(pt){Q!==pt&&!P&&(i.colorMask(pt,pt,pt,pt),Q=pt)},setLocked:function(pt){P=pt},setClear:function(pt,gt,Nt,te,ht){ht===!0&&(pt*=te,gt*=te,Nt*=te),it.set(pt,gt,Nt,te),_t.equals(it)===!1&&(i.clearColor(pt,gt,Nt,te),_t.copy(it))},reset:function(){P=!1,Q=null,_t.set(-1,0,0,0)}}}function n(){let P=!1,it=!1,Q=null,_t=null,pt=null;return{setReversed:function(gt){if(it!==gt){let Nt=t.get("EXT_clip_control");gt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),it=gt;let te=pt;pt=null,this.setClear(te)}},getReversed:function(){return it},setTest:function(gt){gt?ft(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(gt){Q!==gt&&!P&&(i.depthMask(gt),Q=gt)},setFunc:function(gt){if(it&&(gt=lu[gt]),_t!==gt){switch(gt){case xa:i.depthFunc(i.NEVER);break;case _a:i.depthFunc(i.ALWAYS);break;case ya:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case va:i.depthFunc(i.EQUAL);break;case Ma:i.depthFunc(i.GEQUAL);break;case ba:i.depthFunc(i.GREATER);break;case Sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=gt}},setLocked:function(gt){P=gt},setClear:function(gt){pt!==gt&&(pt=gt,it&&(gt=1-gt),i.clearDepth(gt))},reset:function(){P=!1,Q=null,_t=null,pt=null,it=!1}}}function s(){let P=!1,it=null,Q=null,_t=null,pt=null,gt=null,Nt=null,te=null,ht=null;return{setTest:function(Dt){P||(Dt?ft(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Dt){it!==Dt&&!P&&(i.stencilMask(Dt),it=Dt)},setFunc:function(Dt,Qt,bt){(Q!==Dt||_t!==Qt||pt!==bt)&&(i.stencilFunc(Dt,Qt,bt),Q=Dt,_t=Qt,pt=bt)},setOp:function(Dt,Qt,bt){(gt!==Dt||Nt!==Qt||te!==bt)&&(i.stencilOp(Dt,Qt,bt),gt=Dt,Nt=Qt,te=bt)},setLocked:function(Dt){P=Dt},setClear:function(Dt){ht!==Dt&&(i.clearStencil(Dt),ht=Dt)},reset:function(){P=!1,it=null,Q=null,_t=null,pt=null,gt=null,Nt=null,te=null,ht=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,x=[],g=null,p=!1,m=null,v=null,M=null,S=null,T=null,E=null,_=null,b=new he(0,0,0),L=0,I=!1,D=null,R=null,U=null,C=null,k=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=j>=2);let K=null,et={},Z=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),X=new Ie().fromArray(Z),st=new Ie().fromArray(ct);function rt(P,it,Q,_t){let pt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(P,gt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<Q;Nt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(it+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return gt}let dt={};dt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(ws),kt(!1),Pt(Bl),ft(i.CULL_FACE),ie(Qi);function ft(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function At(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ft(P,it){return f[P]!==it?(i.bindFramebuffer(P,it),f[P]=it,P===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=it),P===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=it),!0):!1}function Y(P,it){let Q=x,_t=!1;if(P){Q=d.get(it),Q===void 0&&(Q=[],d.set(it,Q));let pt=P.textures;if(Q.length!==pt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Nt=pt.length;gt<Nt;gt++)Q[gt]=i.COLOR_ATTACHMENT0+gt;Q.length=pt.length,_t=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,_t=!0);_t&&i.drawBuffers(Q)}function ot(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let Tt={[pi]:i.FUNC_ADD,[Nh]:i.FUNC_SUBTRACT,[Dh]:i.FUNC_REVERSE_SUBTRACT};Tt[Uh]=i.MIN,Tt[Fh]=i.MAX;let Et={[yr]:i.ZERO,[vr]:i.ONE,[Oh]:i.SRC_COLOR,[Hl]:i.SRC_ALPHA,[Hh]:i.SRC_ALPHA_SATURATE,[Mr]:i.DST_COLOR,[kh]:i.DST_ALPHA,[Bh]:i.ONE_MINUS_SRC_COLOR,[Vl]:i.ONE_MINUS_SRC_ALPHA,[Gh]:i.ONE_MINUS_DST_COLOR,[zh]:i.ONE_MINUS_DST_ALPHA,[Vh]:i.CONSTANT_COLOR,[Wh]:i.ONE_MINUS_CONSTANT_COLOR,[Xh]:i.CONSTANT_ALPHA,[qh]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(P,it,Q,_t,pt,gt,Nt,te,ht,Dt){if(P===Qi){p===!0&&(At(i.BLEND),p=!1);return}if(p===!1&&(ft(i.BLEND),p=!0),P!==Za){if(P!==m||Dt!==I){if((v!==pi||T!==pi)&&(i.blendEquation(i.FUNC_ADD),v=pi,T=pi),Dt)switch(P){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",P);break}else switch(P){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",P);break}M=null,S=null,E=null,_=null,b.set(0,0,0),L=0,m=P,I=Dt}return}pt=pt||it,gt=gt||Q,Nt=Nt||_t,(it!==v||pt!==T)&&(i.blendEquationSeparate(Tt[it],Tt[pt]),v=it,T=pt),(Q!==M||_t!==S||gt!==E||Nt!==_)&&(i.blendFuncSeparate(Et[Q],Et[_t],Et[gt],Et[Nt]),M=Q,S=_t,E=gt,_=Nt),(te.equals(b)===!1||ht!==L)&&(i.blendColor(te.r,te.g,te.b,ht),b.copy(te),L=ht),m=P,I=!1}function qt(P,it){P.side===Kn?At(i.CULL_FACE):ft(i.CULL_FACE);let Q=P.side===un;it&&(Q=!Q),kt(Q),P.blending===Ds&&P.transparent===!1?ie(Qi):ie(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let _t=P.stencilWrite;o.setTest(_t),_t&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ot(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function kt(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function Pt(P){P!==Ih?(ft(i.CULL_FACE),P!==R&&(P===Bl?i.cullFace(i.BACK):P===Ph?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),R=P}function ue(P){P!==U&&(z&&i.lineWidth(P),U=P)}function Ot(P,it,Q){P?(ft(i.POLYGON_OFFSET_FILL),(C!==it||k!==Q)&&(C=it,k=Q,a.getReversed()&&(it=-it,Q=-Q),i.polygonOffset(it,Q))):At(i.POLYGON_OFFSET_FILL)}function pe(P){P?ft(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function Ae(P){P===void 0&&(P=i.TEXTURE0+G-1),K!==P&&(i.activeTexture(P),K=P)}function Ne(P,it,Q){Q===void 0&&(K===null?Q=i.TEXTURE0+G-1:Q=K);let _t=et[Q];_t===void 0&&(_t={type:void 0,texture:void 0},et[Q]=_t),(_t.type!==P||_t.texture!==it)&&(K!==Q&&(i.activeTexture(Q),K=Q),i.bindTexture(P,it||dt[P]),_t.type=P,_t.texture=it)}function O(){let P=et[K];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function qe(){try{i.compressedTexImage2D(...arguments)}catch(P){Wt("WebGLState:",P)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(P){Wt("WebGLState:",P)}}function le(){try{i.texSubImage2D(...arguments)}catch(P){Wt("WebGLState:",P)}}function yt(){try{i.texSubImage3D(...arguments)}catch(P){Wt("WebGLState:",P)}}function Le(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Wt("WebGLState:",P)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Wt("WebGLState:",P)}}function zt(){try{i.texStorage2D(...arguments)}catch(P){Wt("WebGLState:",P)}}function A(){try{i.texStorage3D(...arguments)}catch(P){Wt("WebGLState:",P)}}function y(){try{i.texImage2D(...arguments)}catch(P){Wt("WebGLState:",P)}}function B(){try{i.texImage3D(...arguments)}catch(P){Wt("WebGLState:",P)}}function at(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function $(P,it){u[P]!==it&&(i.pixelStorei(P,it),u[P]=it)}function lt(P){X.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),X.copy(P))}function mt(P){st.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),st.copy(P))}function tt(P,it){let Q=l.get(it);Q===void 0&&(Q=new WeakMap,l.set(it,Q));let _t=Q.get(P);_t===void 0&&(_t=i.getUniformBlockIndex(it,P.name),i.uniformBlockBinding(it,_t,_t),Q.set(P,_t))}function nt(P,it,Q){let pt=l.get(it).get(P);c[pt]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,Q),c[pt]=Q)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,et={},f={},c={},d=new WeakMap,x=[],g=null,p=!1,m=null,v=null,M=null,S=null,T=null,E=null,_=null,b=new he(0,0,0),L=0,I=!1,D=null,R=null,U=null,C=null,k=null,X.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:At,bindFramebuffer:Ft,drawBuffers:Y,useProgram:ot,setBlending:ie,setMaterial:qt,setFlipSided:kt,setCullFace:Pt,setLineWidth:ue,setPolygonOffset:Ot,setScissorTest:pe,activeTexture:Ae,bindTexture:Ne,unbindTexture:O,compressedTexImage2D:qe,compressedTexImage3D:Me,texImage2D:y,texImage3D:B,pixelStorei:$,getParameter:at,updateUBOMapping:tt,uniformBlockBinding:nt,texStorage2D:zt,texStorage3D:A,texSubImage2D:le,texSubImage3D:yt,compressedTexSubImage2D:Le,compressedTexSubImage3D:Ut,scissor:lt,viewport:mt,reset:xt}}function xx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new oe,h=new WeakMap,u=new Set,f,d=new WeakMap,x=new Set,g=new FinalizationRegistry(A=>x.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return p?new OffscreenCanvas(A,y):ar("canvas")}function v(A,y,B){let at=1,$=zt(A);if(($.width>B||$.height>B)&&(at=B/Math.max($.width,$.height)),at<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let lt=Math.floor(at*$.width),mt=Math.floor(at*$.height);f===void 0&&(f=m(lt,mt));let tt=y?m(lt,mt):f;return tt.width=lt,tt.height=mt,tt.getContext("2d").drawImage(A,0,0,lt,mt),Gt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+lt+"x"+mt+")."),tt}else return"data"in A&&Gt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function M(A){return A.generateMipmaps}function S(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,y,B,at,$,lt=!1){if(A!==null){if(i[A]!==void 0)return i[A];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let mt;at&&(mt=t.get("EXT_texture_norm16"),mt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=y;if(y===i.RED&&(B===i.FLOAT&&(tt=i.R32F),B===i.HALF_FLOAT&&(tt=i.R16F),B===i.UNSIGNED_BYTE&&(tt=i.R8),B===i.UNSIGNED_SHORT&&mt&&(tt=mt.R16_EXT),B===i.SHORT&&mt&&(tt=mt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(tt=i.R8UI),B===i.UNSIGNED_SHORT&&(tt=i.R16UI),B===i.UNSIGNED_INT&&(tt=i.R32UI),B===i.BYTE&&(tt=i.R8I),B===i.SHORT&&(tt=i.R16I),B===i.INT&&(tt=i.R32I)),y===i.RG&&(B===i.FLOAT&&(tt=i.RG32F),B===i.HALF_FLOAT&&(tt=i.RG16F),B===i.UNSIGNED_BYTE&&(tt=i.RG8),B===i.UNSIGNED_SHORT&&mt&&(tt=mt.RG16_EXT),B===i.SHORT&&mt&&(tt=mt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(tt=i.RG8UI),B===i.UNSIGNED_SHORT&&(tt=i.RG16UI),B===i.UNSIGNED_INT&&(tt=i.RG32UI),B===i.BYTE&&(tt=i.RG8I),B===i.SHORT&&(tt=i.RG16I),B===i.INT&&(tt=i.RG32I)),y===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),B===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),B===i.UNSIGNED_INT&&(tt=i.RGB32UI),B===i.BYTE&&(tt=i.RGB8I),B===i.SHORT&&(tt=i.RGB16I),B===i.INT&&(tt=i.RGB32I)),y===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),B===i.UNSIGNED_INT&&(tt=i.RGBA32UI),B===i.BYTE&&(tt=i.RGBA8I),B===i.SHORT&&(tt=i.RGBA16I),B===i.INT&&(tt=i.RGBA32I)),y===i.RGB&&(B===i.UNSIGNED_SHORT&&mt&&(tt=mt.RGB16_EXT),B===i.SHORT&&mt&&(tt=mt.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),y===i.RGBA){let nt=lt?sr:ae.getTransfer($);B===i.FLOAT&&(tt=i.RGBA32F),B===i.HALF_FLOAT&&(tt=i.RGBA16F),B===i.UNSIGNED_BYTE&&(tt=nt===xe?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&mt&&(tt=mt.RGBA16_EXT),B===i.SHORT&&mt&&(tt=mt.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(A,y){let B;return A?y===null||y===On||y===ts?B=i.DEPTH24_STENCIL8:y===Bn?B=i.DEPTH32F_STENCIL8:y===Fs&&(B=i.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===On||y===ts?B=i.DEPTH_COMPONENT24:y===Bn?B=i.DEPTH_COMPONENT32F:y===Fs&&(B=i.DEPTH_COMPONENT16),B}function b(A,y){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ve&&A.minFilter!==Ze?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function L(A){let y=new WeakRef(A);n.get(A).__ref=y,x.add(y),g.register(A,y,y)}function I(A){let y=n.get(A).__ref;y!==void 0&&(x.delete(y),g.unregister(y))}function D(A){U(A.target)}function R(A){C(A.target)}function U(A){A.removeEventListener("dispose",D),I(A),G(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function C(A){A.removeEventListener("dispose",R),I(A),j(A)}function k(){for(let A of x){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?C(y):U(y))}x.clear(),u.clear()}function G(A){let y=n.get(A);if(y.__webglInit===void 0)return;let B=A.source,at=d.get(B);if(at){let $=at[y.__cacheKey];$.usedTimes--,$.usedTimes===0&&z(A),Object.keys(at).length===0&&d.delete(B)}n.remove(A)}function z(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let B=A.source,at=d.get(B);delete at[y.__cacheKey],a.memory.textures--}function j(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&U(B),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let lt=0;lt<y.__webglFramebuffer[$].length;lt++)i.deleteFramebuffer(y.__webglFramebuffer[$][lt]);else i.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)i.deleteFramebuffer(y.__webglFramebuffer[$]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let at=A.textures;for(let $=0,lt=at.length;$<lt;$++){let mt=n.get(at[$]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(at[$])}n.remove(A)}let W=0;function K(){W=0}function et(){return W}function Z(A){W=A}function ct(){let A=W;return A>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function X(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function st(A,y){let B=n.get(A);if(A.isVideoTexture&&Le(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let at=A.image;if(at===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{qt(B,A,y);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function rt(A,y){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){qt(B,A,y);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function dt(A,y){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){qt(B,A,y);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function ft(A,y){let B=n.get(A);if(A.version>0&&B.__version!==A.version){kt(B,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}let At={[Ts]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[wa]:i.MIRRORED_REPEAT},Ft={[Ve]:i.NEAREST,[Jh]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},Y={[jh]:i.NEVER,[lc]:i.ALWAYS,[tu]:i.LESS,[ac]:i.LEQUAL,[eu]:i.EQUAL,[oc]:i.GEQUAL,[nu]:i.GREATER,[iu]:i.NOTEQUAL};function ot(A,y){if(y.type===Bn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Ze||y.magFilter===Ka||y.magFilter===br||y.magFilter===Fn||y.minFilter===Ze||y.minFilter===Ka||y.minFilter===br||y.minFilter===Fn)&&Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,At[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,At[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,At[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ft[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ft[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Y[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ve||y.minFilter!==br&&y.minFilter!==Fn||y.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Tt(A,y){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",D),L(y));let at=y.source,$=d.get(at);$===void 0&&($={},d.set(at,$));let lt=X(y);if(lt!==A.__cacheKey){$[lt]===void 0&&($[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),$[lt].usedTimes++;let mt=$[A.__cacheKey];mt!==void 0&&($[A.__cacheKey].usedTimes--,mt.usedTimes===0&&z(y)),A.__cacheKey=lt,A.__webglTexture=$[lt].texture}return B}function Et(A,y,B){return Math.floor(Math.floor(A/B)/y)}function ie(A,y,B,at){let lt=A.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,B,at,y.data);else{lt.sort((P,it)=>P.start-it.start);let mt=0;for(let P=1;P<lt.length;P++){let it=lt[mt],Q=lt[P],_t=it.start+it.count,pt=Et(Q.start,y.width,4),gt=Et(it.start,y.width,4);Q.start<=_t+1&&pt===gt&&Et(Q.start+Q.count-1,y.width,4)===pt?it.count=Math.max(it.count,Q.start+Q.count-it.start):(++mt,lt[mt]=Q)}lt.length=mt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let P=0,it=lt.length;P<it;P++){let Q=lt[P],_t=Math.floor(Q.start/4),pt=Math.ceil(Q.count/4),gt=_t%y.width,Nt=Math.floor(_t/y.width),te=pt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,gt,Nt,te,ht,B,at,y.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function qt(A,y,B){let at=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(at=i.TEXTURE_3D);let $=Tt(A,y),lt=y.source;e.bindTexture(at,A.__webglTexture,i.TEXTURE0+B);let mt=n.get(lt);if(lt.version!==mt.__version||$===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ht=ae.getPrimaries(ae.workingColorSpace),Dt=y.colorSpace===Gn?null:ae.getPrimaries(y.colorSpace),Qt=y.colorSpace===Gn||ht===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let nt=v(y.image,!1,s.maxTextureSize);nt=Ut(y,nt);let xt=r.convert(y.format,y.colorSpace),P=r.convert(y.type),it=E(y.internalFormat,xt,P,y.normalized,y.colorSpace,y.isVideoTexture);ot(at,y);let Q,_t=y.mipmaps,pt=y.isVideoTexture!==!0,gt=mt.__version===void 0||$===!0,Nt=lt.dataReady,te=b(y,nt);if(y.isDepthTexture)it=_(y.format===mi,y.type),gt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,it,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,xt,P,null));else if(y.isDataTexture)if(_t.length>0){pt&&gt&&e.texStorage2D(i.TEXTURE_2D,te,it,_t[0].width,_t[0].height);for(let ht=0,Dt=_t.length;ht<Dt;ht++)Q=_t[ht],pt?Nt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Q.width,Q.height,xt,P,Q.data):e.texImage2D(i.TEXTURE_2D,ht,it,Q.width,Q.height,0,xt,P,Q.data);y.generateMipmaps=!1}else pt?(gt&&e.texStorage2D(i.TEXTURE_2D,te,it,nt.width,nt.height),Nt&&ie(y,nt,xt,P)):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,xt,P,nt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){pt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,it,_t[0].width,_t[0].height,nt.depth);for(let ht=0,Dt=_t.length;ht<Dt;ht++)if(Q=_t[ht],y.format!==zn)if(xt!==null)if(pt){if(Nt)if(y.layerUpdates.size>0){let Qt=mc(Q.width,Q.height,y.format,y.type);for(let bt of y.layerUpdates){let ve=Q.data.subarray(bt*Qt/Q.data.BYTES_PER_ELEMENT,(bt+1)*Qt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,bt,Q.width,Q.height,1,xt,ve)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Q.width,Q.height,nt.depth,xt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,it,Q.width,Q.height,nt.depth,0,Q.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Q.width,Q.height,nt.depth,xt,P,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,it,Q.width,Q.height,nt.depth,0,xt,P,Q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{pt&&gt&&e.texStorage2D(i.TEXTURE_2D,te,it,_t[0].width,_t[0].height);for(let ht=0,Dt=_t.length;ht<Dt;ht++)Q=_t[ht],y.format!==zn?xt!==null?pt?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,Q.width,Q.height,xt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,it,Q.width,Q.height,0,Q.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Nt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Q.width,Q.height,xt,P,Q.data):e.texImage2D(i.TEXTURE_2D,ht,it,Q.width,Q.height,0,xt,P,Q.data)}else if(y.isDataArrayTexture)if(pt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,it,nt.width,nt.height,nt.depth),Nt)if(y.layerUpdates.size>0){let ht=mc(nt.width,nt.height,y.format,y.type);for(let Dt of y.layerUpdates){let Qt=nt.data.subarray(Dt*ht/nt.data.BYTES_PER_ELEMENT,(Dt+1)*ht/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Dt,nt.width,nt.height,1,xt,P,Qt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,P,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,nt.width,nt.height,nt.depth,0,xt,P,nt.data);else if(y.isData3DTexture)pt?(gt&&e.texStorage3D(i.TEXTURE_3D,te,it,nt.width,nt.height,nt.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,P,nt.data)):e.texImage3D(i.TEXTURE_3D,0,it,nt.width,nt.height,nt.depth,0,xt,P,nt.data);else if(y.isFramebufferTexture){if(gt)if(pt)e.texStorage2D(i.TEXTURE_2D,te,it,nt.width,nt.height);else{let ht=nt.width,Dt=nt.height;for(let Qt=0;Qt<te;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,it,ht,Dt,0,xt,P,null),ht>>=1,Dt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let ht=i.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),nt.parentNode!==ht){ht.appendChild(nt),u.add(y),ht.onpaint=Dt=>{let Qt=Dt.changedElements;for(let bt of u)Qt.includes(bt.image)&&(bt.needsUpdate=!0)},ht.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,nt);else{let Qt=i.RGBA,bt=i.RGBA,ve=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qt,bt,ve,nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(pt&&gt){let ht=zt(_t[0]);e.texStorage2D(i.TEXTURE_2D,te,it,ht.width,ht.height)}for(let ht=0,Dt=_t.length;ht<Dt;ht++)Q=_t[ht],pt?Nt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,xt,P,Q):e.texImage2D(i.TEXTURE_2D,ht,it,xt,P,Q);y.generateMipmaps=!1}else if(pt){if(gt){let ht=zt(nt);e.texStorage2D(i.TEXTURE_2D,te,it,ht.width,ht.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,P,nt)}else e.texImage2D(i.TEXTURE_2D,0,it,xt,P,nt);M(y)&&y.mipmapsAutoUpdate===!0&&S(at),mt.__version=lt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function kt(A,y,B){if(y.image.length!==6)return;let at=Tt(A,y),$=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);let lt=n.get($);if($.version!==lt.__version||at===!0){e.activeTexture(i.TEXTURE0+B);let mt=ae.getPrimaries(ae.workingColorSpace),tt=y.colorSpace===Gn?null:ae.getPrimaries(y.colorSpace),nt=y.colorSpace===Gn||mt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let xt=y.isCompressedTexture||y.image[0].isCompressedTexture,P=y.image[0]&&y.image[0].isDataTexture,it=[];for(let bt=0;bt<6;bt++)!xt&&!P?it[bt]=v(y.image[bt],!0,s.maxCubemapSize):it[bt]=P?y.image[bt].image:y.image[bt],it[bt]=Ut(y,it[bt]);let Q=it[0],_t=r.convert(y.format,y.colorSpace),pt=r.convert(y.type),gt=E(y.internalFormat,_t,pt,y.normalized,y.colorSpace),Nt=y.isVideoTexture!==!0,te=lt.__version===void 0||at===!0,ht=$.dataReady,Dt=b(y,Q);ot(i.TEXTURE_CUBE_MAP,y);let Qt;if(y.isDepthTexture){if(gt=_(y.format===mi,y.type),te)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,Q.width,Q.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,gt,Q.width,Q.height,0,_t,pt,null)}else if(xt){Nt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,gt,Q.width,Q.height);for(let bt=0;bt<6;bt++){Qt=it[bt].mipmaps;for(let ve=0;ve<Qt.length;ve++){let ze=Qt[ve];y.format!==zn?_t!==null?Nt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve,0,0,ze.width,ze.height,_t,ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve,gt,ze.width,ze.height,0,ze.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve,0,0,ze.width,ze.height,_t,pt,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve,gt,ze.width,ze.height,0,_t,pt,ze.data)}}}else{if(Qt=y.mipmaps,Nt&&te){Qt.length>0&&Dt++;let bt=zt(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,gt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(P){Nt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,it[bt].width,it[bt].height,_t,pt,it[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,gt,it[bt].width,it[bt].height,0,_t,pt,it[bt].data);for(let ve=0;ve<Qt.length;ve++){let bi=Qt[ve].image[bt].image;Nt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve+1,0,0,bi.width,bi.height,_t,pt,bi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve+1,gt,bi.width,bi.height,0,_t,pt,bi.data)}}else{Nt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,_t,pt,it[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,gt,_t,pt,it[bt]);for(let ve=0;ve<Qt.length;ve++){let ze=Qt[ve];Nt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve+1,0,0,_t,pt,ze.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve+1,gt,_t,pt,ze.image[bt])}}}M(y)&&y.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),lt.__version=$.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Pt(A,y,B,at,$,lt){let mt=r.convert(B.format,B.colorSpace),tt=r.convert(B.type),nt=E(B.internalFormat,mt,tt,B.normalized,B.colorSpace),xt=n.get(y),P=n.get(B);if(P.__renderTarget=y,!xt.__hasExternalTextures){let it=Math.max(1,y.width>>lt),Q=Math.max(1,y.height>>lt);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,lt,nt,it,Q,y.depth,0,mt,tt,null):e.texImage2D($,lt,nt,it,Q,0,mt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),yt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,$,P.__webglTexture,0,le(y)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,$,P.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(A,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let at=y.depthTexture,$=at&&at.isDepthTexture?at.type:null,lt=_(y.stencilBuffer,$),mt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(y),lt,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(y),lt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,lt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,A)}else{let at=y.textures;for(let $=0;$<at.length;$++){let lt=at[$],mt=r.convert(lt.format,lt.colorSpace),tt=r.convert(lt.type),nt=E(lt.internalFormat,mt,tt,lt.normalized,lt.colorSpace);yt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(y),nt,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(y),nt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,nt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(A,y,B){let at=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(y.depthTexture);$.__renderTarget=y;let lt=at?y.depthTexture.image[0]:y.depthTexture.image;(!$.__webglTexture||lt.width!==y.width||lt.height!==y.height)&&(lt.width=y.width,lt.height=y.height,y.depthTexture.needsUpdate=!0),at?ft(y.depthTexture,0):st(y.depthTexture,0);let mt=$.__webglTexture,tt=le(y),nt=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,xt=y.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===fi)yt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,nt,mt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,nt,mt,0);else if(y.depthTexture.format===mi)yt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,nt,mt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,nt,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(A){let y=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let at=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),at){let $=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,at.removeEventListener("dispose",$)};at.addEventListener("dispose",$),y.__depthDisposeCallback=$}y.__boundDepthTexture=at}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(B)for(let at=0;at<6;at++)Ot(y.__webglFramebuffer[at],A,at);else A.texture.mipmaps.length>0?Ot(y.__webglFramebuffer[0],A,0):Ot(y.__webglFramebuffer,A,0);else if(B){y.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[at]),y.__webglDepthbuffer[at]===void 0)y.__webglDepthbuffer[at]=i.createRenderbuffer(),ue(y.__webglDepthbuffer[at],A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,lt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ue(y.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(A,y,B){let at=n.get(A);y!==void 0&&Pt(at.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&pe(A)}function Ne(A){let y=A.texture,B=n.get(A),at=n.get(y);A.addEventListener("dispose",R),L(A);let $=A.textures,lt=A.isWebGLCubeRenderTarget===!0,mt=$.length>1;if(mt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=y.version,a.memory.textures++),lt){B.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(y.mipmaps.length>0){B.__webglFramebuffer[tt]=[];for(let nt=0;nt<y.mipmaps.length;nt++)B.__webglFramebuffer[tt][nt]=i.createFramebuffer()}else B.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(y.mipmaps.length>0){B.__webglFramebuffer=[];for(let tt=0;tt<y.mipmaps.length;tt++)B.__webglFramebuffer[tt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(mt)for(let tt=0,nt=$.length;tt<nt;tt++){let xt=n.get($[tt]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&yt(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let tt=0;tt<$.length;tt++){let nt=$[tt];B.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[tt]);let xt=r.convert(nt.format,nt.colorSpace),P=r.convert(nt.type),it=E(nt.internalFormat,xt,P,nt.normalized,nt.colorSpace,A.isXRRenderTarget===!0),Q=le(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,it,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,B.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),ot(i.TEXTURE_CUBE_MAP,y);for(let tt=0;tt<6;tt++)if(y.mipmaps.length>0)for(let nt=0;nt<y.mipmaps.length;nt++)Pt(B.__webglFramebuffer[tt][nt],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,nt);else Pt(B.__webglFramebuffer[tt],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);M(y)?S(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let tt=0,nt=$.length;tt<nt;tt++){let xt=$[tt],P=n.get(xt),it=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(it=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,P.__webglTexture),ot(it,xt),Pt(B.__webglFramebuffer,A,xt,i.COLOR_ATTACHMENT0+tt,it,0),M(xt)&&S(it)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(tt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,at.__webglTexture),ot(tt,y),y.mipmaps.length>0)for(let nt=0;nt<y.mipmaps.length;nt++)Pt(B.__webglFramebuffer[nt],A,y,i.COLOR_ATTACHMENT0,tt,nt);else Pt(B.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,tt,0);M(y)?S(tt):y.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&pe(A)}function O(A){let y=A.textures;for(let B=0,at=y.length;B<at;B++){let $=y[B];if(M($)&&$.mipmapsAutoUpdate===!0){let lt=T(A),mt=n.get($).__webglTexture;e.bindTexture(lt,mt),S(lt),e.unbindTexture()}}}let qe=[];function Me(A){if(A.samples>0){if(yt(A)===!1){let y=A.textures,B=A.width,at=A.height,$=i.COLOR_BUFFER_BIT,lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(A),tt=y.length>1;if(tt)for(let xt=0;xt<y.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let xt=0;xt<y.length;xt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[xt]);let P=n.get(y[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,B,at,0,0,B,at,$,i.NEAREST),c===!0&&(qe.length=0,qe.push(i.COLOR_ATTACHMENT0+xt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&qe.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let xt=0;xt<y.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[xt]);let P=n.get(y[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,P,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function le(A){return Math.min(s.maxSamples,A.samples)}function yt(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Le(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Ut(A,y){let B=A.colorSpace,at=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==ir&&B!==Gn&&(ae.getTransfer(B)===xe?(at!==zn||$!==vn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",B)),y}function zt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=ct,this.resetTextureUnits=K,this.getTextureUnits=et,this.setTextureUnits=Z,this.setTexture2D=st,this.setTexture2DArray=rt,this.setTexture3D=dt,this.setTextureCube=ft,this.rebindTextures=Ae,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=yt,this.dispose=k}function _x(i,t){function e(n,s=Gn){let r,a=ae.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===to)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jl)return i.BYTE;if(n===tc)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===Qa)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===ic)return i.ALPHA;if(n===sc)return i.RGB;if(n===zn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===rc)return i.RED;if(n===eo)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===no)return i.RG_INTEGER;if(n===io)return i.RGBA_INTEGER;if(n===Sr||n===wr||n===Tr||n===Er)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===ro||n===ao||n===oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lo||n===co||n===ho||n===uo||n===fo||n===Ar||n===po)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lo||n===co)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ho)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uo)return r.COMPRESSED_R11_EAC;if(n===fo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ar)return r.COMPRESSED_RG11_EAC;if(n===po)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mo||n===go||n===xo||n===_o||n===yo||n===vo||n===Mo||n===bo||n===So||n===wo||n===To||n===Eo||n===Ao||n===Ro)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===go)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===So)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===To)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ao)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ro)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Co||n===Io||n===Po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Co)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lo||n===No||n===Rr||n===Do)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vx=`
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

}`,wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $n({vertexShader:yx,fragmentShader:vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new hn(new pr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tc=class extends Zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,x=null,g=typeof XRWebGLBinding<"u",p=new wc,m={},v=e.getContextAttributes(),M=null,S=null,T=[],E=[],_=new oe,b=null,L=null,I=new cn;I.viewport=new Ie;let D=new cn;D.viewport=new Ie;let R=[I,D],U=new Ya,C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let st=T[X];return st===void 0&&(st=new Rs,T[X]=st),st.getTargetRaySpace()},this.getControllerGrip=function(X){let st=T[X];return st===void 0&&(st=new Rs,T[X]=st),st.getGripSpace()},this.getHand=function(X){let st=T[X];return st===void 0&&(st=new Rs,T[X]=st),st.getHandSpace()};function G(X){let st=E.indexOf(X.inputSource);if(st===-1)return;let rt=T[st];rt!==void 0&&(rt.update(X.inputSource,X.frame,l||a),rt.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let X=0;X<T.length;X++){let st=E[X];st!==null&&(E[X]=null,T[X].disconnect(st))}C=null,k=null,p.reset();for(let X in m)delete m[X];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,S=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),L!==null){let X=L.camera;X.fov=L.fov,X.zoom=L.zoom,X.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,dt=null,ft=null;v.depth&&(ft=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=v.stencil?mi:fi,dt=v.stencil?ts:On);let At={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(At),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new xn(f.textureWidth,f.textureHeight,{format:zn,type:vn,depthTexture:new di(f.textureWidth,f.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let rt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new xn(d.framebufferWidth,d.framebufferHeight,{format:zn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(X){for(let st=0;st<X.removed.length;st++){let rt=X.removed[st],dt=E.indexOf(rt);dt>=0&&(E[dt]=null,T[dt].disconnect(rt))}for(let st=0;st<X.added.length;st++){let rt=X.added[st],dt=E.indexOf(rt);if(dt===-1){for(let At=0;At<T.length;At++)if(At>=E.length){E.push(rt),dt=At;break}else if(E[At]===null){E[At]=rt,dt=At;break}if(dt===-1)break}let ft=T[dt];ft&&ft.connect(rt)}}function W(X,st){st===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(st.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let st=X.near,rt=X.far;p.texture!==null&&(p.depthNear>0&&(st=p.depthNear),p.depthFar>0&&(rt=p.depthFar)),U.near=D.near=I.near=st,U.far=D.far=I.far=rt,(C!==U.near||k!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),C=U.near,k=U.far),U.layers.mask=X.layers.mask|6,I.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let dt=X.parent,ft=U.cameras;W(U,dt);for(let At=0;At<ft.length;At++)W(ft[At],dt);U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&X.isPerspectiveCamera&&(L={camera:X,fov:X.fov,zoom:X.zoom}),K(X,U,dt)};function K(X,st,rt){rt===null?X.matrix.copy(st.matrixWorld):(X.matrix.copy(rt.matrixWorld),X.matrix.invert(),X.matrix.multiply(st.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(st.projectionMatrix),X.projectionMatrixInverse.copy(st.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ea*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(X){return m[X]};let et=null;function Z(X,st){if(h=st.getViewerPose(l||a),x=st,h!==null){let rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let dt=!1;rt.length!==U.cameras.length&&(U.cameras.length=0,dt=!0);for(let Y=0;Y<rt.length;Y++){let ot=rt[Y],Tt=null;if(d!==null)Tt=d.getViewport(ot);else{let ie=u.getViewSubImage(f,ot);Tt=ie.viewport,Y===0&&(t.setRenderTargetTextures(S,ie.colorTexture,ie.depthStencilTexture),t.setRenderTarget(S))}let Et=R[Y];Et===void 0&&(Et=new cn,Et.layers.enable(Y),Et.viewport=new Ie,R[Y]=Et),Et.matrix.fromArray(ot.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(ot.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),Y===0&&(U.matrix.copy(Et.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),dt===!0&&U.cameras.push(Et)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let Y=u.getDepthInformation(rt[0]);Y&&Y.isValid&&Y.texture&&p.init(Y,s.renderState)}if(ft&&ft.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let Y=0;Y<rt.length;Y++){let ot=rt[Y].camera;if(ot){let Tt=m[ot];Tt||(Tt=new dr,m[ot]=Tt);let Et=u.getCameraImage(ot);Tt.sourceTexture=Et}}}}for(let rt=0;rt<T.length;rt++){let dt=E[rt],ft=T[rt];dt!==null&&ft!==void 0&&ft.update(dt,st,l||a)}et&&et(X,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),x=null}let ct=new Uu;ct.setAnimationLoop(Z),this.setAnimationLoop=function(X){et=X},this.dispose=function(){}}},Mx=new Jt,Xu=new Vt;Xu.set(-1,0,0,0,1,0,0,0,1);function bx(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,fc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,M,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,v,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===un&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===un&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),M=v.envMap,S=v.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Xu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sx(i,t,e,n){let s={},r={};function a(v,M){let S=M.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,M){let S=s[v.id];S===void 0&&(x(v),S=c(v),s[v.id]=S,v.addEventListener("dispose",p));let T=M.program;n.updateUBOMapping(v,T);let E=t.render.frame;r[v.id]!==E&&(l(v),r[v.id]=E)}function c(v){let M=i.createBuffer(),S=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(v){let M=s[v.id],S=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,_=S.length;E<_;E++){let b=S[E];if(Array.isArray(b))for(let L=0,I=b.length;L<I;L++)h(b[L],E,L,T);else h(b,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,S,T){if(f(v,M,S,T)===!0){let E=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let L=0;L<_.length;L++){let I=_[L],D=g(I,!0);u(I,v.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function u(v,M,S){typeof v=="number"||typeof v=="boolean"?M[S]=v:v.isMatrix3?(M[S]=v.elements[0],M[S+1]=v.elements[1],M[S+2]=v.elements[2],M[S+3]=0,M[S+4]=v.elements[3],M[S+5]=v.elements[4],M[S+6]=v.elements[5],M[S+7]=0,M[S+8]=v.elements[6],M[S+9]=v.elements[7],M[S+10]=v.elements[8],M[S+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-S),S):v.toArray(M,S)}function f(v,M,S,T){let E=v.value,_=M+"_"+S;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);let b=T[_],L=!1;for(let I=0;I<E.length;I++)d(E[I],b,I)===!0&&(L=!0);return L}return d(E,T,_)}function d(v,M,S){if(M[S]===void 0)return typeof v=="number"||typeof v=="boolean"?M[S]=v:ArrayBuffer.isView(v)?M[S]=v.slice():M[S]=v.clone(),!0;{let T=M[S];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return M[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function x(v){let M=v.uniforms,S=0,T=16;for(let _=0,b=M.length;_<b;_++){let L=Array.isArray(M[_])?M[_]:[M[_]];for(let I=0,D=L.length;I<D;I++){let R=L[I],U=Array.isArray(R.value)?R.value:[R.value],C=Array.isArray(M[_])||Array.isArray(R.value),k=S;for(let z=0,j=U.length;z<j;z++){let W=U[z],K=g(W,C),et=S%T,Z=et%K.boundary,ct=et+Z;S+=Z,ct!==0&&T-ct<K.storage&&(S+=T-ct),z===0&&(k=S),S+=K.storage}let G=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new G((S-k)/Float32Array.BYTES_PER_ELEMENT),R.__offset=k}}let E=S%T;return E>0&&(S+=T-E),v.__size=S,v.__cache={},this}function g(v,M){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){let M=v.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var wx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function Tx(){return jn===null&&(jn=new Pa(wx,16,16,Fi,kn),jn.name="DFG_LUT",jn.minFilter=Ze,jn.magFilter=Ze,jn.wrapS=qn,jn.wrapT=qn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var ko=class{constructor(t={}){let{canvas:e=ru(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=vn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let g=d,p=new Set([io,no,eo]),m=new Set([vn,On,Fs,ts,ja,to]),v=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,E=null,_=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,D=!1,R=null,U=null,C=null,k=null;this._outputColorSpace=en;let G=0,z=0,j=null,W=-1,K=null,et=new Ie,Z=new Ie,ct=null,X=new he(0),st=0,rt=e.width,dt=e.height,ft=1,At=null,Ft=null,Y=new Ie(0,0,rt,dt),ot=new Ie(0,0,rt,dt),Tt=!1,Et=new Ki,ie=new La,qt=!1,kt=!1,Pt=new Jt,ue=new q,Ot=new Ie,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function Ne(){return j===null?ft:1}let O=n;function qe(w,F){return e.getContext(w,F)}let Me,le,yt,Le,Ut,zt,A,y,B,at,$,lt,mt,tt,nt,xt,P,it,Q,_t,pt,gt,Nt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),O===null){let F="webgl2";if(O=qe(F,w),O===null)throw qe(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(w){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Wt("WebGLRenderer: "+w.message),w}function te(){Me=new Fm(O),Me.init(),pt=new _x(O,Me),le=new Tm(O,Me,t,pt),yt=new gx(O,Me),le.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),U=O.createFramebuffer(),C=O.createFramebuffer(),k=O.createFramebuffer(),Le=new km(O),Ut=new nx,zt=new xx(O,Me,yt,Ut,le,pt,Le),A=new Um(I),y=new Gd(O),gt=new Sm(O,y),B=new Om(O,y,Le,gt),at=new Gm(O,B,y,gt,Le),it=new zm(O,le,zt),nt=new Em(Ut),$=new ex(I,A,Me,le,gt,nt),lt=new bx(I,Ut),mt=new sx,tt=new hx(Me),P=new bm(I,A,yt,at,x,c),xt=new mx(I,at,le),Nt=new Sx(O,Le,le,yt),Q=new wm(O,Me,Le),_t=new Bm(O,Me,Le),Le.programs=$.programs,I.capabilities=le,I.extensions=Me,I.properties=Ut,I.renderLists=mt,I.shadowMap=xt,I.state=yt,I.info=Le}g!==vn&&(L=new Vm(g,e.width,e.height,o,s,r));let ht=new Tc(I,O);this.xr=ht,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=Me.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Me.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(w){w!==void 0&&(ft=w,this.setSize(rt,dt,!1))},this.getSize=function(w){return w.set(rt,dt)},this.setSize=function(w,F,J=!0){if(ht.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=w,dt=F,e.width=Math.floor(w*ft),e.height=Math.floor(F*ft),J===!0&&(e.style.width=w+"px",e.style.height=F+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(rt*ft,dt*ft).floor()},this.setDrawingBufferSize=function(w,F,J){rt=w,dt=F,ft=J,e.width=Math.floor(w*J),e.height=Math.floor(F*J),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(g===vn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(et)},this.getViewport=function(w){return w.copy(Y)},this.setViewport=function(w,F,J,H){w.isVector4?Y.set(w.x,w.y,w.z,w.w):Y.set(w,F,J,H),yt.viewport(et.copy(Y).multiplyScalar(Ne()).round())},this.getScissor=function(w){return w.copy(ot)},this.setScissor=function(w,F,J,H){w.isVector4?ot.set(w.x,w.y,w.z,w.w):ot.set(w,F,J,H),yt.scissor(Z.copy(ot).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(w){yt.setScissorTest(Tt=w)},this.setOpaqueSort=function(w){At=w},this.setTransparentSort=function(w){Ft=w},this.getClearColor=function(w){return w.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,J=!0){let H=0;if(w){let V=!1;if(j!==null){let Mt=j.texture.format;V=p.has(Mt)}if(V){let Mt=j.texture.type,Rt=m.has(Mt),vt=P.getClearColor(),wt=P.getClearAlpha(),Lt=vt.r,$t=vt.g,se=vt.b;Rt?(v[0]=Lt,v[1]=$t,v[2]=se,v[3]=wt,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=Lt,M[1]=$t,M[2]=se,M[3]=wt,O.clearBufferiv(O.COLOR,0,M))}else H|=O.COLOR_BUFFER_BIT}F&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),R=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),P.dispose(),mt.dispose(),tt.dispose(),zt.dispose(),Ut.dispose(),A.dispose(),at.dispose(),B.dispose(),gt.dispose(),Nt.dispose(),$.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",jc),ht.removeEventListener("sessionend",th),Hi.stop()};function Dt(w){w.preventDefault(),hc("WebGLRenderer: Context Lost."),D=!0}function Qt(){hc("WebGLRenderer: Context Restored."),D=!1;let w=Le.autoReset,F=xt.enabled,J=xt.autoUpdate,H=xt.needsUpdate,V=xt.type;te(),Le.autoReset=w,xt.enabled=F,xt.autoUpdate=J,xt.needsUpdate=H,xt.type=V}function bt(w){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ve(w){let F=w.target;F.removeEventListener("dispose",ve),ze(F)}function ze(w){bi(w),Ut.remove(w)}function bi(w){let F=Ut.get(w).programs;F!==void 0&&(F.forEach(function(J){$.releaseProgram(J)}),w.isShaderMaterial&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,J,H,V,Mt){F===null&&(F=pe);let Rt=V.isMesh&&V.matrixWorld.determinantAffine()<0,vt=td(w,F,J,H,V);yt.setMaterial(H,Rt);let wt=J.index,Lt=1;if(H.wireframe===!0){if(wt=B.getWireframeAttribute(J),wt===void 0)return;Lt=2}let $t=J.drawRange,se=J.attributes.position,Ct=$t.start*Lt,re=($t.start+$t.count)*Lt;Mt!==null&&(Ct=Math.max(Ct,Mt.start*Lt),re=Math.min(re,(Mt.start+Mt.count)*Lt)),wt!==null?(Ct=Math.max(Ct,0),re=Math.min(re,wt.count)):se!=null&&(Ct=Math.max(Ct,0),re=Math.min(re,se.count));let Ue=re-Ct;if(Ue<0||Ue===1/0)return;gt.setup(V,H,vt,J,wt);let Se,be=Q;if(wt!==null&&(Se=y.get(wt),be=_t,be.setIndex(Se)),V.isMesh)H.wireframe===!0?(yt.setLineWidth(H.wireframeLinewidth*Ne()),be.setMode(O.LINES)):be.setMode(O.TRIANGLES);else if(V.isLine){let Ke=H.linewidth;Ke===void 0&&(Ke=1),yt.setLineWidth(Ke*Ne()),V.isLineSegments?be.setMode(O.LINES):V.isLineLoop?be.setMode(O.LINE_LOOP):be.setMode(O.LINE_STRIP)}else V.isPoints?be.setMode(O.POINTS):V.isSprite&&be.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))be.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ke=V._multiDrawStarts,It=V._multiDrawCounts,ln=V._multiDrawCount,me=wt?y.get(wt).bytesPerElement:1,Vi=Ut.get(H).currentProgram.getUniforms();for(let Qe=0;Qe<ln;Qe++)Vi.setValue(O,"_gl_DrawID",Qe),be.render(Ke[Qe]/me,It[Qe])}else if(V.isInstancedMesh)be.renderInstances(Ct,Ue,V.count);else if(J.isInstancedBufferGeometry){let Ke=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,It=Math.min(J.instanceCount,Ke);be.renderInstances(Ct,Ue,It)}else be.render(Ct,Ue)};function Qc(w,F,J,H){R!==null&&w.isNodeMaterial&&R.setObject(H,w),qt===!0&&nt.setState(w,J,!1),w.transparent===!0&&w.side===Kn&&w.forceSinglePass===!1?(w.side=un,w.needsUpdate=!0,$s(w,F,H),w.side=Ui,w.needsUpdate=!0,$s(w,F,H),w.side=Kn):$s(w,F,H)}this.compile=function(w,F,J=null){J===null&&(J=w),R!==null&&R.renderStart(w,F,J),E=tt.get(J),E.init(F),b.push(E),J.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),w!==J&&w.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),R!==null&&R.updateLights(E.state.lightsArray),kt=this.localClippingEnabled,qt=nt.init(this.clippingPlanes,kt),qt===!0&&nt.setGlobalState(this.clippingPlanes,F),R!==null&&xt.render(E.state.shadowsArray,J,F);let H=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Mt=V.material;if(Mt)if(Array.isArray(Mt))for(let Rt=0;Rt<Mt.length;Rt++){let vt=Mt[Rt];Qc(vt,J,F,V),H.add(vt)}else Qc(Mt,J,F,V),H.add(Mt)}),E=b.pop(),R!==null&&R.renderEnd(),H},this.compileAsync=function(w,F,J=null){let H=this.compile(w,F,J);return new Promise(V=>{function Mt(){if(H.forEach(function(Rt){let wt=Ut.get(Rt).currentProgram;(wt===void 0||wt.isReady())&&H.delete(Rt)}),H.size===0){V(w);return}setTimeout(Mt,10)}Me.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let cl=null;function Qf(w){cl&&cl(w)}function jc(){Hi.stop()}function th(){Hi.start()}let Hi=new Uu;Hi.setAnimationLoop(Qf),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(w){cl=w,ht.setAnimationLoop(w),w===null?Hi.stop():Hi.start()},ht.addEventListener("sessionstart",jc),ht.addEventListener("sessionend",th),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;R!==null&&R.renderStart(w,F);let J=ht.enabled===!0&&ht.isPresenting===!0,H=L!==null&&(j===null||J)&&L.begin(I,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(F),F=ht.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,F,j),E=tt.get(w,b.length),E.init(F),E.state.textureUnits=zt.getTextureUnits(),b.push(E),Pt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ie.setFromArrayCamera(F):Et.setFromProjectionMatrix(Pt,Tn,F.reversedDepth),kt=this.localClippingEnabled,qt=nt.init(this.clippingPlanes,kt),T=mt.get(w,_.length),T.init(),_.push(T),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Rt=I.xr.getDepthSensingMesh();Rt!==null&&hl(Rt,F,-1/0,I.sortObjects)}hl(w,F,0,I.sortObjects),T.finish(),R!==null&&R.updateLights(E.state.lightsArray),I.sortObjects===!0&&T.sort(At,Ft),Ae=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Ae&&P.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),qt===!0&&nt.beginShadows();let V=E.state.shadowsArray;if(xt.render(V,w,F),qt===!0&&nt.endShadows(),(H&&L.hasRenderPass())===!1){let Rt=T.opaque,vt=T.transmissive;if(E.setupLights(),F.isArrayCamera){let wt=F.cameras;if(vt.length>0)for(let Lt=0,$t=wt.length;Lt<$t;Lt++){let se=wt[Lt];nh(Rt,vt,w,se)}Ae&&P.render(w);for(let Lt=0,$t=wt.length;Lt<$t;Lt++){let se=wt[Lt];eh(T,w,se,se.viewport)}}else vt.length>0&&nh(Rt,vt,w,F),Ae&&P.render(w),eh(T,w,F)}j!==null&&z===0&&(zt.updateMultisampleRenderTarget(j),zt.updateRenderTargetMipmap(j)),H&&L.end(I),w.isScene===!0&&w.onAfterRender(I,w,F),gt.resetDefaultState(),W=-1,K=null,b.pop(),b.length>0?(E=b[b.length-1],zt.setTextureUnits(E.state.textureUnits),qt===!0&&nt.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,R!==null&&R.renderEnd()};function hl(w,F,J,H){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Rt=F.isArrayCamera?ie:Et;if(!w.frustumCulled||w.intersectsFrustum(Rt)){H&&Ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Pt);let vt=at.update(w),wt=w.material;wt.visible&&T.push(w,vt,wt,J,Ot.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Rt=F.isArrayCamera?ie:Et;if(!w.frustumCulled||w.intersectsFrustum(Rt)){let vt=at.update(w),wt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ot.copy(w.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ot.copy(vt.boundingSphere.center)),Ot.applyMatrix4(w.matrixWorld).applyMatrix4(Pt)),Array.isArray(wt)){let Lt=vt.groups;for(let $t=0,se=Lt.length;$t<se;$t++){let Ct=Lt[$t],re=wt[Ct.materialIndex];re&&re.visible&&T.push(w,vt,re,J,Ot.z,Ct,F)}}else wt.visible&&T.push(w,vt,wt,J,Ot.z,null,F)}}}let Mt=w.children;for(let Rt=0,vt=Mt.length;Rt<vt;Rt++)hl(Mt[Rt],F,J,H)}function eh(w,F,J,H){let{opaque:V,transmissive:Mt,transparent:Rt}=w;E.setupLightsView(J),qt===!0&&nt.setGlobalState(I.clippingPlanes,J),H&&yt.viewport(et.copy(H)),V.length>0&&Yr(V,F,J),Mt.length>0&&Yr(Mt,F,J),Rt.length>0&&Yr(Rt,F,J),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function nh(w,F,J,H){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let Ct=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new xn(1,1,{generateMipmaps:!0,type:Ct?kn:vn,minFilter:Fn,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let Mt=E.state.transmissionRenderTarget[H.id],Rt=H.viewport||et;Mt.setSize(Rt.z*I.transmissionResolutionScale,Rt.w*I.transmissionResolutionScale);let vt=I.getRenderTarget(),wt=I.getActiveCubeFace(),Lt=I.getActiveMipmapLevel();I.setRenderTarget(Mt),I.getClearColor(X),st=I.getClearAlpha(),st<1&&I.setClearColor(16777215,.5),I.clear(),Ae&&P.render(J);let $t=I.toneMapping;I.toneMapping=Qn;let se=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),qt===!0&&nt.setGlobalState(I.clippingPlanes,H),Yr(w,J,H),zt.updateMultisampleRenderTarget(Mt),zt.updateRenderTargetMipmap(Mt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let re=0,Ue=F.length;re<Ue;re++){let Se=F[re],{object:be,geometry:Ke,material:It,group:ln}=Se;if(It.side===Kn&&be.layers.test(H.layers)){let me=It.side;It.side=un,It.needsUpdate=!0,ih(be,J,H,Ke,It,ln),It.side=me,It.needsUpdate=!0,Ct=!0}}Ct===!0&&(zt.updateMultisampleRenderTarget(Mt),zt.updateRenderTargetMipmap(Mt))}I.setRenderTarget(vt,wt,Lt),I.setClearColor(X,st),se!==void 0&&(H.viewport=se),I.toneMapping=$t}function Yr(w,F,J){let H=F.isScene===!0?F.overrideMaterial:null;for(let V=0,Mt=w.length;V<Mt;V++){let Rt=w[V],{object:vt,geometry:wt,group:Lt}=Rt,$t=Rt.material;$t.allowOverride===!0&&H!==null&&($t=H),vt.layers.test(J.layers)&&ih(vt,F,J,wt,$t,Lt)}}function ih(w,F,J,H,V,Mt){R!==null&&V.isNodeMaterial&&R.setObject(w,V),w.onBeforeRender(I,F,J,H,V,Mt),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(I,F,J,H,w,Mt),V.transparent===!0&&V.side===Kn&&V.forceSinglePass===!1?(V.side=un,V.needsUpdate=!0,I.renderBufferDirect(J,F,H,V,w,Mt),V.side=Ui,V.needsUpdate=!0,I.renderBufferDirect(J,F,H,V,w,Mt),V.side=Kn):I.renderBufferDirect(J,F,H,V,w,Mt),w.onAfterRender(I,F,J,H,V,Mt)}function sh(w){let F=0;for(let J of w)J.texture!==null&&F++;return F}function $s(w,F,J){F.isScene!==!0&&(F=pe);let H=Ut.get(w),V=E.state.lights,Mt=E.state.shadowsArray,Rt=V.state.version,vt=$.getParameters(w,V.state,Mt,F,J,E.state.lightProbeGridArray),wt=$.getProgramCacheKey(vt),Lt=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let $t=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=A.get(w.envMap||H.environment,$t),H.envMapRotation=H.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Lt===void 0&&(w.addEventListener("dispose",ve),Lt=new Map,H.programs=Lt,H.programVariants=new Map);let se=Lt.get(wt);if(se!==void 0){if(H.currentProgram===se&&H.lightsStateVersion===Rt)return ah(w,vt),se}else vt.uniforms=$.getUniforms(w),R!==null&&w.isNodeMaterial&&R.build(w,J,vt),w.onBeforeCompile(vt,I),se=$.acquireProgram(vt,wt),Lt.set(wt,se),H.uniforms=vt.uniforms;let Ct=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ct.clippingPlanes=nt.uniform),ah(w,vt),H.needsLights=nd(w),H.lightsStateVersion=Rt,H.needsLights&&(Ct.ambientLightColor.value=V.state.ambient,Ct.lightProbe.value=V.state.probe,Ct.sunLights.value=V.state.sun,Ct.sunLightShadows.value=V.state.sunShadow,Ct.directionalLights.value=V.state.directional,Ct.directionalLightShadows.value=V.state.directionalShadow,Ct.spotLights.value=V.state.spot,Ct.spotLightShadows.value=V.state.spotShadow,Ct.rectAreaLights.value=V.state.rectArea,Ct.ltc_1.value=V.state.rectAreaLTC1,Ct.ltc_2.value=V.state.rectAreaLTC2,Ct.pointLights.value=V.state.point,Ct.pointLightShadows.value=V.state.pointShadow,Ct.hemisphereLights.value=V.state.hemi,Ct.sunShadowMatrix.value=V.state.sunShadowMatrix,Ct.sunShadowCascade.value=V.state.sunShadowCascade,Ct.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ct.spotLightMatrix.value=V.state.spotLightMatrix,Ct.spotLightMap.value=V.state.spotLightMap,Ct.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=sh(E.state.lightProbeGridArray),H.currentProgram=se,H.uniformsList=null,se}function jf(w,F,J,H,V){let Mt=Ut.get(w),Rt=Mt.currentProgram.id+","+H+","+V,vt=Mt.programVariants.get(Rt);return vt===void 0?(vt=$s(w,F,J),Mt.programVariants.set(Rt,vt)):(Mt.currentProgram=vt,Mt.uniformsList=null,Mt.outputColorSpace=H,Mt.toneMapping=V),vt}function rh(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Os.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function ah(w,F){let J=Ut.get(w);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function td(w,F,J,H,V){F.isScene!==!0&&(F=pe),zt.resetTextureUnits();let Mt=F.fog,Rt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,vt=j===null?I.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ae.workingColorSpace,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Lt=A.get(H.envMap||Rt,wt),$t=H.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,se=!!J.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ct=!!J.morphAttributes.position,re=!!J.morphAttributes.normal,Ue=!!J.morphAttributes.color,Se=Qn;H.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Se=I.toneMapping);let be=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ke=be!==void 0?be.length:0,It=Ut.get(H),ln=E.state.lights;if(qt===!0&&(kt===!0||w!==K)){let Ce=w===K&&H.id===W;nt.setState(H,w,Ce)}let me=!1,Vi=!1;H.version===It.__version?It.needsLights&&It.lightsStateVersion!==ln.state.version||V.isBatchedMesh&&It.batching===!1||!V.isBatchedMesh&&It.batching===!0||V.isBatchedMesh&&It.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&It.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&It.instancing===!1||!V.isInstancedMesh&&It.instancing===!0||V.isSkinnedMesh&&It.skinning===!1||!V.isSkinnedMesh&&It.skinning===!0||V.isInstancedMesh&&It.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&It.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&It.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&It.instancingMorph===!1&&V.morphTexture!==null||It.envMap!==Lt||H.fog===!0&&It.fog!==Mt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==nt.numPlanes||It.numIntersection!==nt.numIntersection)||It.vertexAlphas!==$t||It.vertexTangents!==se||It.morphTargets!==Ct||It.morphNormals!==re||It.morphColors!==Ue||It.morphTargetsCount!==Ke||It.numLightProbeGrids!==sh(E.state.lightProbeGridArray)?me=!0:(It.outputColorSpace!==vt||It.toneMapping!==Se)&&(Vi=!0):(me=!0,It.__version=H.version);let Qe=It.currentProgram;(me===!0||Vi===!0)&&(Qe=Vi===!0?jf(H,F,V,vt,Se):$s(H,F,V),R&&H.isNodeMaterial&&R.onUpdateProgram(H,Qe,It));let Zr=!1,Si=!1,Wi=!1,fe=Qe.getUniforms(),Ye=It.uniforms;if(yt.useProgram(Qe.program)&&(Zr=!0,Si=!0,Wi=!0),H.id!==W&&(W=H.id,Si=!0),Zr||K!==w){yt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),fe.setValue(O,"projectionMatrix",w.projectionMatrix),fe.setValue(O,"viewMatrix",w.matrixWorldInverse);let Ge=fe.map.cameraPosition;Ge!==void 0&&Ge.setValue(O,ue.setFromMatrixPosition(w.matrixWorld)),le.logarithmicDepthBuffer&&fe.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&fe.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,Si=!0,Wi=!0)}if(It.needsLights&&(ln.state.sunShadowMap.length>0&&fe.setValue(O,"sunShadowMap",ln.state.sunShadowMap,zt),ln.state.directionalShadowMap.length>0&&fe.setValue(O,"directionalShadowMap",ln.state.directionalShadowMap,zt),ln.state.spotShadowMap.length>0&&fe.setValue(O,"spotShadowMap",ln.state.spotShadowMap,zt),ln.state.pointShadowMap.length>0&&fe.setValue(O,"pointShadowMap",ln.state.pointShadowMap,zt)),V.isSkinnedMesh){fe.setOptional(O,V,"bindMatrix"),fe.setOptional(O,V,"bindMatrixInverse");let Ce=V.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),fe.setValue(O,"boneTexture",Ce.boneTexture,zt))}V.isBatchedMesh&&(fe.setOptional(O,V,"batchingTexture"),fe.setValue(O,"batchingTexture",V._matricesTexture,zt),fe.setOptional(O,V,"batchingIdTexture"),fe.setValue(O,"batchingIdTexture",V._indirectTexture,zt),fe.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&fe.setValue(O,"batchingColorTexture",V._colorsTexture,zt));let Pn=J.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&it.update(V,J,Qe),(Si||It.receiveShadow!==V.receiveShadow)&&(It.receiveShadow=V.receiveShadow,fe.setValue(O,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Ye.envMapIntensity.value=F.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=Tx()),Si){if(fe.setValue(O,"toneMappingExposure",I.toneMappingExposure),It.needsLights&&ed(Ye,Wi),Mt&&H.fog===!0&&lt.refreshFogUniforms(Ye,Mt),lt.refreshMaterialUniforms(Ye,H,ft,dt,E.state.transmissionRenderTarget[w.id]),It.needsLights&&It.numLightProbeGrids>0){let Ce=S,Ge=0;for(let ri of E.state.lightProbeGridArray)ri.texture!==null&&(Ce.textures[Ge]=ri.texture,Ce.min[Ge]=ri.boundingBox.min,Ce.max[Ge]=ri.boundingBox.max,Ce.resolution[Ge]=ri.resolution,Ge++);for(let ri in Ce)Ce[ri].length=Ge;Ye.probesSH.value=Ce.textures,Ye.probesMin.value=Ce.min,Ye.probesMax.value=Ce.max,Ye.probesResolution.value=Ce.resolution}Os.upload(O,rh(It),Ye,zt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Os.upload(O,rh(It),Ye,zt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&fe.setValue(O,"center",V.center),fe.setValue(O,"modelViewMatrix",V.modelViewMatrix),fe.setValue(O,"normalMatrix",V.normalMatrix),fe.setValue(O,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Ce=H.uniformsGroups;for(let Ge=0,ri=Ce.length;Ge<ri;Ge++){let lh=Ce[Ge];Nt.update(lh,Qe),Nt.bind(lh,Qe)}}return Qe}function ed(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function nd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,F,J){let H=Ut.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ut.get(w.texture).__webglTexture=F,Ut.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:J,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let J=Ut.get(w);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,J=0){j=w,G=F,z=J;let H=null,V=!1,Mt=!1;if(w){let vt=Ut.get(w);if(vt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(O.FRAMEBUFFER,vt.__webglFramebuffer),et.copy(w.viewport),Z.copy(w.scissor),ct=w.scissorTest,yt.viewport(et),yt.scissor(Z),yt.setScissorTest(ct),W=-1;return}else if(vt.__webglFramebuffer===void 0)zt.setupRenderTarget(w);else if(vt.__hasExternalTextures)zt.rebindTextures(w,Ut.get(w.texture).__webglTexture,Ut.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let $t=w.depthTexture;if(vt.__boundDepthTexture!==$t){if($t!==null&&Ut.has($t)&&(w.width!==$t.image.width||w.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(w)}}let wt=w.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(Mt=!0);let Lt=Ut.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Lt[F])?H=Lt[F][J]:H=Lt[F],V=!0):w.samples>0&&zt.useMultisampledRTT(w)===!1?H=Ut.get(w).__webglMultisampledFramebuffer:Array.isArray(Lt)?H=Lt[J]:H=Lt,et.copy(w.viewport),Z.copy(w.scissor),ct=w.scissorTest}else et.copy(Y).multiplyScalar(ft).floor(),Z.copy(ot).multiplyScalar(ft).floor(),ct=Tt;if(J!==0&&(H=U),yt.bindFramebuffer(O.FRAMEBUFFER,H)&&yt.drawBuffers(w,H),yt.viewport(et),yt.scissor(Z),yt.setScissorTest(ct),V){let vt=Ut.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,vt.__webglTexture,J)}else if(Mt){let vt=F;for(let wt=0;wt<w.textures.length;wt++){let Lt=Ut.get(w.textures[wt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+wt,Lt.__webglTexture,J,vt)}}else if(w!==null&&J!==0){let vt=Ut.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vt.__webglTexture,J)}W=-1};function oh(w){let F=Ut.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=le.textureFormatReadable(w.format),F.__typeReadable=le.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,J,H,V,Mt,Rt,vt=0){if(!(w&&w.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt){yt.bindFramebuffer(O.FRAMEBUFFER,wt);try{let Lt=w.textures[vt],$t=Lt.format,se=Lt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+vt);let Ct=oh(Lt);if(Ct.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-H&&J>=0&&J<=w.height-V&&O.readPixels(F,J,H,V,pt.convert($t),pt.convert(se),Mt)}finally{let Lt=j!==null?Ut.get(j).__webglFramebuffer:null;yt.bindFramebuffer(O.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(w,F,J,H,V,Mt,Rt,vt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt)if(F>=0&&F<=w.width-H&&J>=0&&J<=w.height-V){yt.bindFramebuffer(O.FRAMEBUFFER,wt);let Lt=w.textures[vt],$t=Lt.format,se=Lt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+vt);let Ct=oh(Lt);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,re),O.bufferData(O.PIXEL_PACK_BUFFER,Mt.byteLength,O.STREAM_READ),O.readPixels(F,J,H,V,pt.convert($t),pt.convert(se),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ue=j!==null?Ut.get(j).__webglFramebuffer:null;yt.bindFramebuffer(O.FRAMEBUFFER,Ue);let Se=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ou(O,Se,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,re),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Mt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(re),O.deleteSync(Se),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,J=0){let H=Math.pow(2,-J),V=Math.floor(w.image.width*H),Mt=Math.floor(w.image.height*H),Rt=F!==null?F.x:0,vt=F!==null?F.y:0;zt.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Rt,vt,V,Mt),yt.unbindTexture()},this.copyTextureToTexture=function(w,F,J=null,H=null,V=0,Mt=0){let Rt,vt,wt,Lt,$t,se,Ct,re,Ue,Se=w.isCompressedTexture?w.mipmaps[Mt]:w.image;if(J!==null)Rt=J.max.x-J.min.x,vt=J.max.y-J.min.y,wt=J.isBox3?J.max.z-J.min.z:1,Lt=J.min.x,$t=J.min.y,se=J.isBox3?J.min.z:0;else{let fe=Math.pow(2,-V);Rt=Math.floor(Se.width*fe),vt=Math.floor(Se.height*fe),w.isDataArrayTexture?wt=Se.depth:w.isData3DTexture?wt=Math.floor(Se.depth*fe):wt=1,Lt=0,$t=0,se=0}H!==null?(Ct=H.x,re=H.y,Ue=H.z):(Ct=0,re=0,Ue=0);let be=pt.convert(F.format),Ke=pt.convert(F.type),It;F.isData3DTexture?(zt.setTexture3D(F,0),It=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(zt.setTexture2DArray(F,0),It=O.TEXTURE_2D_ARRAY):(zt.setTexture2D(F,0),It=O.TEXTURE_2D),yt.activeTexture(O.TEXTURE0),yt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),yt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),yt.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let ln=yt.getParameter(O.UNPACK_ROW_LENGTH),me=yt.getParameter(O.UNPACK_IMAGE_HEIGHT),Vi=yt.getParameter(O.UNPACK_SKIP_PIXELS),Qe=yt.getParameter(O.UNPACK_SKIP_ROWS),Zr=yt.getParameter(O.UNPACK_SKIP_IMAGES);yt.pixelStorei(O.UNPACK_ROW_LENGTH,Se.width),yt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Se.height),yt.pixelStorei(O.UNPACK_SKIP_PIXELS,Lt),yt.pixelStorei(O.UNPACK_SKIP_ROWS,$t),yt.pixelStorei(O.UNPACK_SKIP_IMAGES,se);let Si=w.isDataArrayTexture||w.isData3DTexture,Wi=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let fe=Ut.get(w),Ye=Ut.get(F),Pn=Ut.get(fe.__renderTarget),Ce=Ut.get(Ye.__renderTarget);yt.bindFramebuffer(O.READ_FRAMEBUFFER,Pn.__webglFramebuffer),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ge=0;Ge<wt;Ge++)Si&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ut.get(w).__webglTexture,V,se+Ge),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ut.get(F).__webglTexture,Mt,Ue+Ge)),O.blitFramebuffer(Lt,$t,Lt+Rt,$t+vt,Ct,re,Ct+Rt,re+vt,O.DEPTH_BUFFER_BIT,O.NEAREST);yt.bindFramebuffer(O.READ_FRAMEBUFFER,null),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Ut.has(w)){let fe=Ut.get(w),Ye=Ut.get(F);yt.bindFramebuffer(O.READ_FRAMEBUFFER,C),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let Pn=0;Pn<wt;Pn++)Si?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fe.__webglTexture,V,se+Pn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fe.__webglTexture,V),Wi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ye.__webglTexture,Mt,Ue+Pn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ye.__webglTexture,Mt),V!==0?O.blitFramebuffer(Lt,$t,Lt+Rt,$t+vt,Ct,re,Ct+Rt,re+vt,O.COLOR_BUFFER_BIT,O.NEAREST):Wi?O.copyTexSubImage3D(It,Mt,Ct,re,Ue+Pn,Lt,$t,Rt,vt):O.copyTexSubImage2D(It,Mt,Ct,re,Lt,$t,Rt,vt);yt.bindFramebuffer(O.READ_FRAMEBUFFER,null),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Wi?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(It,Mt,Ct,re,Ue,Rt,vt,wt,be,Ke,Se.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(It,Mt,Ct,re,Ue,Rt,vt,wt,be,Se.data):O.texSubImage3D(It,Mt,Ct,re,Ue,Rt,vt,wt,be,Ke,Se):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Mt,Ct,re,Rt,vt,be,Ke,Se.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Mt,Ct,re,Se.width,Se.height,be,Se.data):O.texSubImage2D(O.TEXTURE_2D,Mt,Ct,re,Rt,vt,be,Ke,Se);yt.pixelStorei(O.UNPACK_ROW_LENGTH,ln),yt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,me),yt.pixelStorei(O.UNPACK_SKIP_PIXELS,Vi),yt.pixelStorei(O.UNPACK_SKIP_ROWS,Qe),yt.pixelStorei(O.UNPACK_SKIP_IMAGES,Zr),Mt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(It),yt.unbindTexture()},this.initRenderTarget=function(w){Ut.get(w).__webglFramebuffer===void 0&&zt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?zt.setTextureCube(w,0):w.isData3DTexture?zt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?zt.setTexture2DArray(w,0):zt.setTexture2D(w,0),yt.unbindTexture()},this.resetState=function(){G=0,z=0,j=null,yt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Ht=(i,t,e,n,s,r,a={})=>({id:i,kind:t,name:e,cost:n,charm:s,m:r,...a}),Ex=[Ht("bench_oak","side","Oak bench",50,1,"bench",{w:1.4}),Ht("bench_leather","side","Leather bench",70,1,"bench",{w:1.4,t:{wood:"#3a2a22",top:"#8a5a34",plain:1}}),Ht("bench_stone","side","Marble bench",120,2,"slab",{w:1.4}),Ht("settee","side","Velvet settee",140,2,"settee",{w:1.5,out:.36}),Ht("console","side","Console and vase",160,2,"console",{w:1.3,out:.25}),Ht("plinths","side","Three plinths",200,3,"plinths",{w:1.3,out:.27}),Ht("plant_bush","corner","Potted bush",30,1,"bush"),Ht("fern","corner","Fern",40,1,"fern"),Ht("palm","corner","Palm",60,1,"palm"),Ht("flowers","corner","Flowers",60,1,"flowers"),Ht("topiary","corner","Topiary",70,1,"topiary"),Ht("orange","corner","Orange tree",80,2,"tree"),Ht("lamp","corner","Floor lamp",70,1,"lamp"),Ht("urn","corner","Stone urn",100,2,"urn"),Ht("amphora","corner","Amphora",110,2,"amphora"),Ht("stones","corner","Balanced stones",120,2,"stones"),Ht("globe","corner","Globe",130,2,"globe"),Ht("bust","corner","Marble bust",160,3,"bust"),Ht("ring","corner","Bronze ring",190,3,"ring"),Ht("rug_red","rug","Vermilion runner",90,1,"runner",{t:{a:"#b23a24",b:"#e6d8b8",c:"#26386a"}}),Ht("rug_navy","rug","Navy runner",90,1,"runner",{t:{a:"#26386a",b:"#e6d8b8",c:"#c9781c"}}),Ht("rug_kilim","rug","Kilim",150,2,"kilim",{t:{a:"#b5532a",b:"#e6d8b8",c:"#26386a",d:"#c9781c",e:"#3f6b5a"}}),Ht("rug_persian","rug","Persian rug",180,3,"persian",{t:{a:"#8a2a19",b:"#e6d8b8",c:"#1c2a4a",d:"#c9781c"}}),Ht("great_palm","centre","Great palm",250,1,"bigpalm",{r:.62}),Ht("armillary","centre","Armillary sphere",350,1,"armillary",{r:.6}),Ht("fountain","centre","Fountain",400,2,"fountain",{r:1.2}),Ht("g_first","corner","Easel",0,2,"easel",{room:"first"}),Ht("g_ukiyoe","corner","Bonsai",0,2,"bonsai",{room:"ukiyoe"}),Ht("g_masters","corner","Broken column",0,2,"column",{room:"masters"}),Ht("g_impress","corner","Lily bowl",0,2,"lilies",{room:"impress"}),Ht("g_posters","corner","Poster column",0,2,"postercol",{room:"posters"}),Ht("g_vangogh","corner","Sunflowers",0,2,"sunflowers",{room:"vangogh"}),Ht("g_klimt","corner","Gold spheres",0,2,"spheres",{room:"klimt"}),Ht("g_storybook","corner","Stack of books",0,2,"books",{room:"storybook"}),Ht("g_space","corner","Ringed planet",0,2,"planet",{room:"space"}),Ht("g_ink","corner","Winter branch",0,2,"branch",{room:"ink"}),Ht("g_nature","corner","Monstera",0,2,"monstera",{room:"nature"}),Ht("g_oldmasters","corner","Candelabrum",0,2,"candles",{room:"oldmasters"}),Ht("g_modern","corner","Colour blocks",0,2,"blocks",{room:"modern"}),Ht("g_abstract","corner","Standing mobile",0,2,"mobile",{room:"abstract"}),Ht("g_silver","corner","Film camera",0,2,"camera",{room:"silver"}),Ht("g_egypt","corner","Obelisk",0,2,"obelisk",{room:"egypt"}),Ht("r_settee","side","Emerald settee",220,3,"settee",{w:1.5,out:.36,rare:1,t:{top:"#1f6b4f",leg:"#c9a24a"}}),Ht("r_urn","corner","Gilded urn",180,3,"urn",{rare:1,t:{gold:1}}),Ht("r_amphora","corner","Blue and white vase",170,3,"amphora",{rare:1,t:{body:"#e9ecf2",band:"#2a52b8",gloss:1}}),Ht("r_bust","corner","Black marble bust",240,3,"bust",{rare:1,t:{stone:"#2b2d33",base:"#d8d2c4"}}),Ht("r_lemon","corner","Lemon tree",130,3,"tree",{rare:1,t:{fruit:"#e8c832",pot:"#2a52b8"}}),Ht("r_rug","rug","Rose runner",150,2,"runner",{rare:1,t:{a:"#a8455f",b:"#e6d8b8",c:"#3f6b5a"}}),Ht("r_bench","side","Gilt bench",190,3,"bench",{w:1.4,rare:1,t:{wood:"#c9a24a",top:"#7a2a2a",gloss:1}})],ks=Object.fromEntries(Ex.map((i,t)=>(i.i=t,[i.id,i]))),zs=i=>ks[i]||null,Yu=["c0","c1","c2","c3","wl","wr"],Ho=i=>i==="rug"?"rug":i==="centre"?"centre":i[0]==="c"?"corner":"side",Zu={c0:"Far left corner",c1:"Far right corner",c2:"Left of the door",c3:"Right of the door",wl:"Left wall",wr:"Right wall",rug:"Floor",centre:"Great hall"},Ax=[["","Plain",0],["panel","Panelled",120],["stripe","Striped",140]],Rx=[["","Oak",0,"#a5763f"],["walnut","Walnut",150,"#5a3a22"],["bleach","Pale oak",150,"#d9c39a"],["stone","Stone",180,"#b9b2a4"],["check","Chequered",220,"#b9b2a4"]];var Ju=[["","Poster",0,""],["abril","Gallery",100,"Abril Fatface"],["marker","Marker",100,"Permanent Marker"],["bungee","Marquee",100,"Bungee"],["lobster","Script",100,"Lobster"],["elite","Typewriter",100,"Special Elite"]],$u=i=>(Ju.find(t=>t[0]===i)||[])[3]||"";function Ec(i){let t={wall:"",fin:"",floor:"",font:"",rug:"",at:{}};if(!i||typeof i!="object")return t;if(typeof i.wall=="string"&&(t.wall=i.wall),Ax.some(s=>s[0]===i.fin)&&(t.fin=i.fin),Rx.some(s=>s[0]===i.floor)&&(t.floor=i.floor),Ju.some(s=>s[0]===i.font)&&(t.font=i.font),ks[i.rug]&&ks[i.rug].kind==="rug"&&(t.rug=i.rug),i.at&&typeof i.at=="object")for(let s of Yu){let r=ks[i.at[s]];r&&r.kind===Ho(s)&&(t.at[s]=r.id)}let e=Math.min(2,i.bench|0),n=Math.min(4,i.plant|0);e>=1&&!t.at.wl&&(t.at.wl="bench_oak"),e>=2&&!t.at.wr&&(t.at.wr="bench_oak");for(let s=0;s<n;s++)t.at["c"+s]||(t.at["c"+s]="plant_bush");return t}var Cx=12;function Ku(i,t,e){i=Ec(i);let n=(i.wall?1:0)+(i.fin?1:0)+(i.floor?1:0);for(let r of[...Yu.map(a=>i.at[a]),i.rug]){let a=ks[r];a&&(n+=a.charm+(a.room&&a.room===t?1:0))}let s=ks[e];return s&&s.kind==="centre"&&(n+=s.charm),Math.min(Cx,n)}var Qu={first:"#2a52b8",ukiyoe:"#b23a24",masters:"#26386a",impress:"#3f8f5a",posters:"#b03a5b",vangogh:"#c9781c",klimt:"#7a3f8c",storybook:"#5f8a2f",space:"#1a1f4d",ink:"#33363f",nature:"#2f6b3a",oldmasters:"#7a2233",modern:"#d99a12"},qu=["#2f7a86","#b5532a","#4a4f9c","#8a6a1f","#9c3a6a","#3d6b4f"],ju=(i,t=0)=>i.wall||Qu[i.id]||qu[t%qu.length];var ut={eye:1.56,S:.0066,hero:1.45,archW:2.8,spring:2.9,pier:.95,hallMin:6.2,wallTop:5.5,corniceH:.8,galW:5,galH:5.4,rail:4.55,wallT:.35,neckMin:1.6,neckMax:3.2,gap:1.15,m0:.7,m1:.8,minL:6.5,hang:1.55,low:.6,FA:.13,titleW:1.9,benchL:1.4,benchD:.46,benchOut:.42,plantOut:.42,vest:5.2,back:3.1,heroBack:5,domeK:.42,oculusK:.2};var Ac=[["wood",70,"Wood"],["silver",85,"Silver"],["gold",92,"Gold"]],Ix=i=>Ac.filter(([,t])=>i>=t).length,tf=[.06,.092,.105,.128];var Px=ju;var Rc=i=>[Math.cos(i),0,-Math.sin(i)],Kt=(i,t,e,n)=>{let s=Math.sin(i),r=Math.cos(i);return[r*t-s*n,e,-s*t-r*n]},$e=(i,t,e)=>{let n=Math.sin(i),s=Math.cos(i);return[s*t-n*e,-n*t-s*e]},ge=i=>(i=(i+Math.PI)%(Math.PI*2),i<0&&(i+=Math.PI*2),i-Math.PI),fn=(i,t,e,n)=>Math.atan2(-(e-i),-(n-t)),Lx=(i,t)=>i===0?0:(i%2?-1:1)*t*Math.ceil(i/2),Nx=(i,t,e)=>Math.max(t,Math.min(e,i)),Dr=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0},ef=i=>{let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};function Dx(i,t){let e=i.paintings.find(c=>c.id===i.cover)||i.paintings[0],n=i.paintings.filter(c=>c!==e),s=Math.ceil(n.length/2),r=[...n.slice(0,s),e,...n.slice(s)];if(!Array.isArray(t)||!t.length)return r;let a=[],o=new Set;for(let c of t){let l=r.find(h=>h.id===c);l&&!o.has(c)&&(o.add(c),a.push(l))}return r.forEach((c,l)=>{o.has(c.id)||a.splice(Math.min(l,a.length),0,c)}),a}function nf(i,t){let e=t.open.map(Z=>i.find(ct=>ct.id===Z)).filter(Boolean),n=e.length,s=Math.max(8,n+2);s%2&&s++;let r=Math.PI*2/s,a=Math.tan(Math.PI/s),o=ut.galW/2,c=o+ut.wallT,l=ut.archW/2,h=Math.max(ut.hallMin,(ut.archW+ut.pier)/(2*a)),u=Math.max(h+ut.neckMin,c/a);h=Math.max(h,u-ut.neckMax);let f=h*a,d=h/Math.cos(Math.PI/s),x=[];for(let Z=0;Z<s;Z++)x.push({i:Z,psi:ge(Lx(Z,r)),kind:"niche",wing:null});x[s-1].kind="entry",x[s-1].psi=Math.PI,x[n].kind="rope";let g=[],p=[],m=[];e.forEach((Z,ct)=>{let X=x[ct],st=X.psi,rt=Dx(Z,t.order&&t.order[Z.id]),dt=Math.ceil((rt.length-1)/2),ft=rt[dt],At=rt.filter(y=>y!==ft),Ft=Ec(t.deco&&t.deco[Z.id]),Y=zs(Ft.at.wl),ot=zs(Ft.at.wr),Tt=(y,B,at)=>{let $=t.done[y.id]||null,lt=ut.S*(y.scale||1)*(at?ut.hero:1);return{id:y.id,src:y.src||y.id,p:y,x:Z,wing:null,wall:B,hero:!!at,w:(y.w||200)*lt,h:(y.h||150)*lt,d:$,stars:$?Ix($.avg):-1}},Et=At.slice(0,dt).map(y=>Tt(y,"L")),ie=At.slice(dt).map(y=>Tt(y,"R")),qt=Tt(ft,"E",!0),kt={title:!0,w:ut.titleW},Pt=y=>y.title||y.side?y.w:y.w+2*ut.FA,ue=Et.slice(),Ot={side:!0,w:Y?Y.w||ut.benchL:0},pe={side:!0,w:ot?ot.w||ut.benchL:0};Y&&ue.splice(Math.ceil(Et.length/2),0,Ot);let Ae=y=>ut.m0+ut.m1+y.reduce((B,at)=>B+Pt(at),0)+ut.gap*(y.length+1),Ne=[kt,...ie.slice().reverse()];ot&&Ne.splice(1+Math.floor(ie.length/2),0,pe);let O=Math.max(ut.minL,Ae(ue),Ae(Ne)),qe=u+O,Me=y=>{let B=O-ut.m0-ut.m1-y.reduce((lt,mt)=>lt+Pt(mt),0),at=B/(y.length+1),$=ut.m0+at;for(let lt of y)lt.along=$+Pt(lt)/2,$+=Pt(lt)+at};Me(ue),Me(Ne);let le={id:Z.id,x:Z,k:ct,bay:X,psi:st,r0:u,r1:qe,L:O,hw:o,color:Ft.wall||Px(Z,ct),fin:Ft.fin,floor:Ft.floor,font:$u(Ft.font),rug:zs(Ft.rug),beauty:Ku(Ft,Z.id,t.centre),items:[],title:null,people:[],pieces:[]},yt=(y,B,at,$,lt,mt)=>le.pieces.push({id:y.id,p:y,kind:y.kind,slot:B,lx:at,d:$,side:lt,ry:mt,pos:Kt(st,at,0,$),seed:Dr("pc:"+Z.id+B+y.id)});Y&&yt(Y,"wl",-(o-(Y.out||ut.benchOut)),u+Ot.along,-1,Math.PI/2),ot&&yt(ot,"wr",o-(ot.out||ut.benchOut),u+pe.along,1,-Math.PI/2);let Le=[[-1,qe-ut.plantOut],[1,qe-ut.plantOut],[-1,u+ut.plantOut],[1,u+ut.plantOut]];for(let y=0;y<4;y++){let B=zs(Ft.at["c"+y]);if(!B)continue;let[at,$]=Le[y],lt=at*(o-ut.plantOut);yt(B,"c"+y,lt,$,at,Math.atan2(-lt,$-(u+O/2)))}le.spots={rug:[0,u+O/2],wl:[-(o-ut.benchOut),u+(Y?Ot.along:O/2)],wr:[o-ut.benchOut,u+(ot?pe.along:O/2)]},Le.forEach(([y,B],at)=>{le.spots["c"+at]=[y*(o-ut.plantOut),B]}),X.kind="wing",X.wing=le;let Ut=y=>Math.max(ut.hang,ut.low+ut.FA+y.h/2),zt=(y,B,at,$,lt)=>{y.wing=le,y.yaw=ge($),y.cy=Ut(y),y.pos=Kt(st,B,y.cy,at),y.nrm=[Math.sin($),0,Math.cos($)],y.right=Rc($),y.maxBack=lt,y.ow=y.w+2*tf[Math.max(0,y.stars)],y.oh=y.h+2*tf[Math.max(0,y.stars)],y.index=g.length,g.push(y),le.items.push(y)};for(let y of Et)zt(y,-o,u+y.along,st+Math.PI/2,ut.back);zt(qt,0,qe,st,Math.min(ut.heroBack,O-1.4));for(let y of ie)zt(y,o,u+y.along,st-Math.PI/2,ut.back);le.title={along:kt.along,pos:Kt(st,o,1.86,u+kt.along),yaw:ge(st-Math.PI/2),w:ut.titleW},le.hero=qt;let A=Kt(st,0,0,u+Math.min(1.7,O*.22));le.enter={x:A[0],z:A[2],yaw:st},p.push(le)});let v=[[-1,.36,1.05],[1,.4,1.45],[-1,.5,1.85]],M=[],S=(Z,ct,X)=>{let st=ct-Z.pos[0],rt=X-Z.pos[2],dt=st*Z.nrm[0]+rt*Z.nrm[2],ft=st*Z.right[0]+rt*Z.right[2],At=Z.maxBack+.3;return dt<0||dt>At?!1:Math.abs(ft)<(Z.ow/2+.1)*(1-dt/At)+.3},T=(Z,ct,X)=>{let[st,rt]=$e(Z.psi,ct,X);if(Math.abs(st)>o-.4||Math.abs(st)<.62||rt<u+.55||rt>Z.r1-.4)return!1;for(let dt of M)if((dt.x-ct)*(dt.x-ct)+(dt.z-X)*(dt.z-X)<.68*.68)return!1;for(let dt of Z.items)if(S(dt,ct,X))return!1;return!0};for(let Z of g)Z.people=[],Z.rnd=ef(Dr("v:"+Z.id)),Z.flip=Z.rnd()<.5?-1:1;for(let Z of p)for(let ct of Z.pieces)if(ct.kind==="side")for(let X of[-.5,0,.5]){let st=Kt(Z.psi,ct.lx-ct.side*.2,0,ct.d+X*(ct.p.w||ut.benchL));M.push({x:st[0],z:st[2]})}else M.push({x:ct.pos[0],z:ct.pos[2]});for(let Z of p){let ct=Z.beauty>=6?2:Z.beauty>=2?1:0,X=Nx(Math.round(Z.L*.6),3,9)+ct*2,st=[];for(let rt of Z.items)for(let dt=0;dt<(rt.d?Math.min(3,rt.stars+ct):0);dt++)st.push([dt*10-rt.stars,rt,dt]);st.sort((rt,dt)=>rt[0]-dt[0]||rt[1].index-dt[1].index);for(let[,rt,dt]of st){if(Z.people.length>=X)break;let[ft,At,Ft]=v[dt],Y=ft*rt.flip,ot=rt.rnd,Tt=[[Y,At,Ft],[-Y,At,Ft],[Y,At+.2,Ft+.32],[-Y,At+.2,Ft+.32],[Y,At+.05,Ft-.3],[-Y,At+.05,Ft-.3]];for(let[Et,ie,qt]of Tt){let kt=Et*(rt.ow/2+ie+(ot()-.5)*.1),Pt=Math.max(.8,qt+(ot()-.5)*.12),ue=rt.pos[0]+rt.right[0]*kt+rt.nrm[0]*Pt,Ot=rt.pos[2]+rt.right[2]*kt+rt.nrm[2]*Pt;if(!T(rt.wing,ue,Ot))continue;let pe=rt.pos[0]+rt.right[0]*Et*rt.w*.12,Ae=rt.pos[2]+rt.right[2]*Et*rt.w*.12,Ne={x:ue,z:Ot,yaw:fn(ue,Ot,pe,Ae),seed:Dr("p:"+rt.id+":"+dt),item:rt,wing:rt.wing,r:.3};rt.people.push(Ne),rt.wing.people.push(Ne),m.push(Ne),M.push(Ne);break}}}for(let Z of g)delete Z.rnd,delete Z.flip;let E=g.filter(Z=>Z.stars===3).length,_=g.filter(Z=>Z.d).length,b=_?Math.min(2+Math.floor(E/4),Math.max(2,Math.floor(s/2))):0,L=[],I=ef(Dr("hall:"+n+":"+_)),D=p.filter(Z=>Z.items.some(ct=>ct.d));for(let Z=0;Z<b&&D.length;Z++){let ct=D[(Z*3+1)%D.length],X=Z%2?1:-1,st=X*(ut.archW/2+.55+I()*.5),rt=h-1.5-I()*1.3,dt=Kt(ct.psi,st,0,rt),ft=Kt(ct.psi,0,0,u+3),At={x:dt[0],z:dt[2],yaw:fn(dt[0],dt[2],ft[0],ft[2])+(I()-.5)*.3,seed:Dr("h:"+Z+":"+ct.id),item:null,wing:null,r:.3};L.some(Ft=>Math.hypot(Ft.x-At.x,Ft.z-At.z)<.9)||(L.push(At),m.push(At))}let R=[{kind:"disc",r:h-.8,where:"hall"}],U=zs(t.centre),C=U&&U.kind==="centre"?{id:U.id,p:U,r:U.r||.6}:null,k=C?Math.min(C.r+.4,h-2.2):0;for(let Z of p)R.push({kind:"rect",psi:Z.psi,x0:-.78,x1:.78,d0:h-1.3,d1:u+.95,where:Z.id,wing:Z}),R.push({kind:"rect",psi:Z.psi,x0:-(o-.72),x1:o-.72,d0:u+.72,d1:Z.r1-.8,where:Z.id,wing:Z});let G=x[s-1];R.push({kind:"rect",psi:G.psi,x0:-.7,x1:.7,d0:h-1.3,d1:h+ut.vest-1.1,where:"entry"});let z=[{kind:"ngon",R:h}];for(let Z of p)z.push({kind:"rect",psi:Z.psi,x0:-l,x1:l,d0:h-.05,d1:u+.05}),z.push({kind:"rect",psi:Z.psi,x0:-o,x1:o,d0:u,d1:Z.r1});z.push({kind:"rect",psi:G.psi,x0:-l,x1:l,d0:h-.05,d1:h+ut.vest}),z.push({kind:"rect",psi:x[n].psi,x0:-l,x1:l,d0:h-.05,d1:h+.5});let j=ut.wallTop+Math.max(0,Math.min(1.6,(h-ut.hallMin)*.25)),W=Kt(G.psi,0,0,h+ut.vest-1.5),K={x:W[0],z:W[2],yaw:ge(G.psi+Math.PI)},et=g.slice();return{N:s,n,step:r,R:h,r0:u,fw:f,Rc:d,H:j,bays:x,wings:p,items:g,tour:et,people:m,hallPeople:L,regions:R,air:z,entry:G,start:K,rope:x[n],exhibits:i,save:t,centre:C,block:k}}var sf=(i,t,e,n=0)=>{if(i.kind==="disc")return t*t+e*e<=(i.r+n)*(i.r+n);let[s,r]=$e(i.psi,t,e);return s>=i.x0-n&&s<=i.x1+n&&r>=i.d0-n&&r<=i.d1+n},Ux=(i,t,e)=>i.regions.find(n=>sf(n,t,e,.02))||null,Oi=(i,t,e,n=0)=>!(i.block&&t*t+e*e<(i.block-n)*(i.block-n))&&i.regions.some(s=>sf(s,t,e,.02+n));function Bi(i,t,e){let n=null,s=1/0;for(let r of i.regions){let a,o;if(r.kind==="disc"){let l=Math.hypot(t,e)||1,h=Math.min(1,r.r/l);a=t*h,o=e*h}else{let[l,h]=$e(r.psi,t,e),u=Kt(r.psi,Math.max(r.x0,Math.min(r.x1,l)),0,Math.max(r.d0,Math.min(r.d1,h)));a=u[0],o=u[2]}let c=(a-t)*(a-t)+(o-e)*(o-e);c<s&&(s=c,n=[a,o,r])}if(i.block&&n[0]*n[0]+n[1]*n[1]<i.block*i.block){let r=Math.hypot(n[0],n[1]),a=(i.block+.03)/(r||1);r<1e-4?(n[0]=0,n[1]=i.block+.03):(n[0]*=a,n[1]*=a)}return n}var Fx=(i,t,e)=>{for(let n of i.air)if(n.kind==="ngon"){let s=!0;for(let r of i.bays)if($e(r.psi,t,e)[1]>n.R){s=!1;break}if(s)return!0}else{let[s,r]=$e(n.psi,t,e);if(s>=n.x0&&s<=n.x1&&r>=n.d0&&r<=n.d1)return!0}return!1};function Vo(i,t,e){let n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.max(1,Math.ceil(n/.12));for(let r=1;r<=s;r++){let a=r/s;if(!Fx(i,t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a))return(r-1)/s}return 1}var Gs=(i,t,e)=>(Ux(i,t,e)||Bi(i,t,e)[2]).where,Ox=(i,t,e)=>{let n=[],s=Math.min(t[0],e[0])-1,r=Math.max(t[0],e[0])+1,a=Math.min(t[1],e[1])-1,o=Math.max(t[1],e[1])+1;for(let c of i.people)c.x>s&&c.x<r&&c.z>a&&c.z<o&&n.push(c);return n};function Ur(i,t,e,n=0){let s=Math.hypot(e[0]-t[0],e[1]-t[1]),r=Math.max(2,Math.ceil(s/.22)),a=Ox(i,t,e);for(let o=0;o<=r;o++){let c=o/r,l=t[0]+(e[0]-t[0])*c,h=t[1]+(e[1]-t[1])*c;if(!Oi(i,l,h))return!1;let u=c*s;if(!(u<n||s-u<n)){for(let f of a)if((f.x-l)*(f.x-l)+(f.z-h)*(f.z-h)<.5*.5)return!1}}return!0}function Bx(i,t,e){let n=i.block?[]:[[0,0]],s=Math.max(i.R*.5,(i.block||0)+.7);for(let a of i.bays){let o=Kt(a.psi,0,0,s);n.push([o[0],o[2]]);let c=Kt(a.psi+i.step/2,0,0,s);n.push([c[0],c[2]])}let r=(a,o)=>{let c=Kt(a,0,0,o);n.push([c[0],c[2]])};for(let a of i.wings)if(r(a.psi,i.R-1.25),!(a.id!==t&&a.id!==e)){r(a.psi,i.r0+.9);for(let o=i.r0+2.4;o<a.r1-1.2;o+=2.2)r(a.psi,o);r(a.psi,a.r1-1.6)}return r(i.entry.psi,i.R-1.25),(t==="entry"||e==="entry")&&(r(i.entry.psi,i.R+1.2),r(i.entry.psi,i.R+ut.vest-1.4)),n}function rf(i,t,e){if(Ur(i,t,e,.55))return[t,e];let n=[t,e,...Bx(i,Gs(i,t[0],t[1]),Gs(i,e[0],e[1]))],s=n.length,r=new Array(s).fill(1/0),a=new Array(s).fill(-1),o=new Array(s).fill(!1),c=new Map,l=(u,f)=>{let d=u<f?u*s+f:f*s+u;return c.has(d)||c.set(d,Ur(i,n[u],n[f],u<2||f<2?.55:0)),c.get(d)};for(r[0]=0;;){let u=-1,f=1/0;for(let d=0;d<s;d++)!o[d]&&r[d]<f&&(f=r[d],u=d);if(u<0)return null;if(u===1)break;o[u]=!0;for(let d=0;d<s;d++){if(o[d]||d===u)continue;let x=Math.hypot(n[d][0]-n[u][0],n[d][1]-n[u][1]);r[u]+x>=r[d]||l(u,d)&&(r[d]=r[u]+x,a[d]=u)}}let h=[];for(let u=1;u>=0;u=a[u])h.unshift(n[u]);return h}function af(i,t=null){let e=i;if(i.length>2){e=[i[0]];for(let r=1;r<i.length-1;r++){let a=i[r-1],o=i[r],c=i[r+1],l=Math.hypot(o[0]-a[0],o[1]-a[1]),h=Math.hypot(c[0]-o[0],c[1]-o[1]);if(l<1e-4||h<1e-4){e.push(o);continue}let u=Math.min(1.1,l*.45,h*.45),f=null;for(let d=0;d<4&&!f;d++,u*=.5){let x=[o[0]+(a[0]-o[0])*(u/l),o[1]+(a[1]-o[1])*(u/l)],g=[o[0]+(c[0]-o[0])*(u/h),o[1]+(c[1]-o[1])*(u/h)],p=[];for(let m=0;m<=8;m++){let v=m/8,M=1-v;p.push([M*M*x[0]+2*M*v*o[0]+v*v*g[0],M*M*x[1]+2*M*v*o[1]+v*v*g[1]])}(!t||p.every(m=>Oi(t,m[0],m[1],.06)))&&(f=p)}f?e.push(...f):e.push(o)}e.push(i[i.length-1])}let n=[e[0]],s=[0];for(let r=1;r<e.length;r++){let a=e[r-1],o=e[r],c=Math.hypot(o[0]-a[0],o[1]-a[1]);if(c<1e-6)continue;let l=Math.max(1,Math.ceil(c/.12));for(let h=1;h<=l;h++)n.push([a[0]+(o[0]-a[0])*(h/l),a[1]+(o[1]-a[1])*(h/l)]),s.push(s[s.length-1]+c/l)}return{pts:n,acc:s,len:s[s.length-1]}}function of(i,t,e){let s=Math.max((i.ow/2+.22)/t,(i.oh/2+.22)/e),r=Math.max(1.25,Math.min(i.maxBack,s));return{x:i.pos[0]+i.nrm[0]*r,z:i.pos[2]+i.nrm[2]*r,yaw:i.yaw,back:r,fit:s/r}}var Cc=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4),de=i=>{let t=parseInt(i.replace("#",""),16);return[Cc((t>>16&255)/255),Cc((t>>8&255)/255),Cc((t&255)/255)]},_e=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Ic=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];var pn=(i,t,e)=>Math.max(t,Math.min(e,i)),Mn=i=>(i=pn(i,0,1),i*i*(3-2*i)),is=(i,t)=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let[n,s]=i[e-1],[r,a]=i[e];return s+(a-s)*((t-n)/(r-n||1))}return i[i.length-1][1]},ss=i=>{let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};var ei=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],ns=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Fr=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],xi=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]};var dn=[1,1,1],ki=new q,Wo=class{constructor(){this.P=[],this.N=[],this.U=[],this.C=[],this.I=[],this.m=null,this.nm=null}get empty(){return this.I.length===0}get verts(){return this.P.length/3}xf(t){return this.m=t||null,this.nm=t?new Vt().getNormalMatrix(t):null,this}vert(t,e,n,s){let r=t[0],a=t[1],o=t[2],c=e[0],l=e[1],h=e[2];return this.m&&(ki.set(r,a,o).applyMatrix4(this.m),r=ki.x,a=ki.y,o=ki.z,ki.set(c,l,h).applyMatrix3(this.nm).normalize(),c=ki.x,l=ki.y,h=ki.z),this.P.push(r,a,o),this.N.push(c,l,h),this.U.push(n[0],n[1]),this.C.push(s[0],s[1],s[2]),this.P.length/3-1}quad(t,e,n,s,r={}){let a=xi(ns(ei(e,t),ei(s,t))),o=[t,e,n,s],c=r.uv||[[0,0],[1,0],[1,1],[0,1]],l=r.c?typeof r.c[0]=="number"?[r.c,r.c,r.c,r.c]:r.c:[dn,dn,dn,dn];r.face&&Fr(a,r.face)<0&&(o=[t,s,n,e],c=[c[0],c[3],c[2],c[1]],l=[l[0],l[3],l[2],l[1]],a=[-a[0],-a[1],-a[2]]);let h=r.n||[a,a,a,a],u=typeof h[0]=="number"?[h,h,h,h]:r.face&&o[1]===s?[h[0],h[3],h[2],h[1]]:h,f=this.vert(o[0],u[0],c[0],l[0]),d=this.vert(o[1],u[1],c[1],l[1]),x=this.vert(o[2],u[2],c[2],l[2]),g=this.vert(o[3],u[3],c[3],l[3]);return this.I.push(f,d,x,f,x,g),this}tri(t,e,n,s={}){let r=xi(ns(ei(e,t),ei(n,t))),a=[t,e,n],o=s.c?typeof s.c[0]=="number"?[s.c,s.c,s.c]:s.c:[dn,dn,dn],c=s.uv||[[0,0],[1,0],[0,1]];s.face&&Fr(r,s.face)<0&&(a=[t,n,e],o=[o[0],o[2],o[1]],c=[c[0],c[2],c[1]],r=[-r[0],-r[1],-r[2]]);let l=this.vert(a[0],r,c[0],o[0]),h=this.vert(a[1],r,c[1],o[1]),u=this.vert(a[2],r,c[2],o[2]);return this.I.push(l,h,u),this}grid(t,e,n,s,r,a,o){let c=xi(ns(e,n)),l=!1;o&&Fr(c,o)<0&&(l=!0,c=[-c[0],-c[1],-c[2]]);let h=[];for(let u=0;u<r.length;u++){let f=[];for(let d=0;d<s.length;d++){let x=s[d],g=r[u],p=[t[0]+e[0]*x+n[0]*g,t[1]+e[1]*x+n[1]*g,t[2]+e[2]*x+n[2]*g],m=a(x,g,p);f.push(this.vert(p,c,m.uv||[x,g],m.c||dn))}h.push(f)}for(let u=0;u<r.length-1;u++)for(let f=0;f<s.length-1;f++){let d=h[u][f],x=h[u][f+1],g=h[u+1][f+1],p=h[u+1][f];l?this.I.push(d,g,x,d,p,g):this.I.push(d,x,g,d,g,p)}return this}net(t,e={}){let n=t.length,s=t[0].length,r=[];for(let c=0;c<n;c++){let l=[];for(let h=0;h<s;h++){let u=t[c][Math.max(0,h-1)].p,f=t[c][Math.min(s-1,h+1)].p,d=t[Math.max(0,c-1)][h].p,x=t[Math.min(n-1,c+1)][h].p,g=ns(ei(f,u),ei(x,d)),p=Math.hypot(g[0],g[1],g[2]);l.push(p>1e-12?[g[0]/p,g[1]/p,g[2]/p]:[0,1,0])}r.push(l)}let a=!1;if(e.face)t:for(let c=0;c<n-1;c++)for(let l=0;l<s-1;l++){let h=ns(ei(t[c][l+1].p,t[c][l].p),ei(t[c+1][l].p,t[c][l].p));if(Math.hypot(h[0],h[1],h[2])>1e-9){a=Fr(h,e.face)<0;break t}}let o=t.map((c,l)=>c.map((h,u)=>{let f=r[l][u];return this.vert(h.p,a?[-f[0],-f[1],-f[2]]:f,h.uv||[0,0],h.c||dn)}));for(let c=0;c<n-1;c++)for(let l=0;l<s-1;l++){let h=o[c][l],u=o[c][l+1],f=o[c+1][l+1],d=o[c+1][l];a?this.I.push(h,f,u,h,d,f):this.I.push(h,u,f,h,f,d)}return this}box(t,e,n=dn,s=""){let[r,a,o]=t,[c,l,h]=e,u=(f,d,x,g,p,m)=>{s.includes(m)||this.quad(f,d,x,g,{c:typeof n=="function"?n(p):n,face:p})};return u([r,a,h],[c,a,h],[c,l,h],[r,l,h],[0,0,1],"f"),u([c,a,o],[r,a,o],[r,l,o],[c,l,o],[0,0,-1],"b"),u([r,a,o],[r,a,h],[r,l,h],[r,l,o],[-1,0,0],"l"),u([c,a,h],[c,a,o],[c,l,o],[c,l,h],[1,0,0],"r"),u([r,l,h],[c,l,h],[c,l,o],[r,l,o],[0,1,0],"t"),u([r,a,o],[c,a,o],[c,a,h],[r,a,h],[0,-1,0],"u"),this}lathe(t,e,n={}){let s=n.x||0,r=n.y||0,a=n.z||0,o=n.sx||1,c=n.sz||1,l=n.a0||0,h=n.a1===void 0?Math.PI*2:n.a1,u=typeof n.c=="function"?n.c:()=>n.c||dn,f=n.flip?-1:1;return typeof t[0][0]=="number"&&(t=[t]),t.forEach((d,x)=>{let g=[];for(let p=0;p<d.length;p++){let m=d[Math.max(0,p-1)],v=d[Math.min(d.length-1,p+1)],M=v[0]-m[0],S=v[1]-m[1],T=Math.hypot(M,S)||1;M/=T,S/=T;let E=S*f,_=-M*f,b=[];for(let L=0;L<=e;L++){let I=l+(h-l)*(L/e),D=Math.cos(I),R=Math.sin(I),U=[s+d[p][0]*D*o,r+d[p][1],a+d[p][0]*R*c],C=xi([E*D/o,_,E*R/c]);b.push(this.vert(U,C,n.uv?n.uv(p,L,x):[L/e,p/(d.length-1)],u(p,d[p],I,x)))}g.push(b)}for(let p=0;p<d.length-1;p++)for(let m=0;m<e;m++){let v=g[p][m],M=g[p][m+1],S=g[p+1][m+1],T=g[p+1][m];n.flip?this.I.push(v,M,S,v,S,T):this.I.push(v,S,M,v,T,S)}}),this}ball(t,e,n,s,r,a,o=dn,c=-1,l=1){let h=[];for(let u=0;u<=a;u++){let f=c+(l-c)*(u/a),d=Math.asin(pn(f,-1,1));h.push([Math.cos(d),Math.sin(d)*n])}return this.lathe(h,r,{x:t[0],y:t[1],z:t[2],sx:e,sz:s,c:o})}tube(t,e,n,s=dn,r=!1){let a=[],o=[],c=[0,1,0];for(let l=0;l<t.length;l++){let h=xi(ei(t[Math.min(t.length-1,l+1)],t[Math.max(0,l-1)]));Math.abs(Fr(h,c))>.95&&(c=[1,0,0]);let u=xi(ns(h,c)),f=xi(ns(u,h));c=f;let d=typeof e=="function"?e(l/(t.length-1)):e,x=[],g=[];for(let p=0;p<=n;p++){let m=p/n*Math.PI*2,v=Math.cos(m),M=Math.sin(m),S=[f[0]*v+u[0]*M,f[1]*v+u[1]*M,f[2]*v+u[2]*M],T=[t[l][0]+S[0]*d,t[l][1]+S[1]*d,t[l][2]+S[2]*d];g.push(T),x.push(this.vert(T,S,[p/n,l/(t.length-1)],typeof s=="function"?s(l/(t.length-1)):s))}a.push(x),o.push(g)}for(let l=0;l<t.length-1;l++)for(let h=0;h<n;h++){let u=a[l][h],f=a[l][h+1],d=a[l+1][h+1],x=a[l+1][h];this.I.push(u,f,d,u,d,x)}if(r)for(let[l,h]of[[0,-1],[t.length-1,1]]){let u=xi(ei(t[Math.min(t.length-1,l+1)],t[Math.max(0,l-1)])),f=[u[0]*h,u[1]*h,u[2]*h],d=this.vert(t[l],f,[.5,.5],typeof s=="function"?s(l?1:0):s);for(let x=0;x<n;x++){let g=this.vert(o[l][x],f,[0,0],typeof s=="function"?s(l?1:0):s),p=this.vert(o[l][x+1],f,[0,0],typeof s=="function"?s(l?1:0):s);h>0?this.I.push(d,g,p):this.I.push(d,p,g)}}return this}frame(t,e,n,s,r,a,o,c=dn){let l=(u,f,d)=>[t[0]+e[0]*u+n[0]*f+s[0]*d,t[1]+e[1]*u+n[1]*f+s[1]*d,t[2]+e[2]*u+n[2]*f+s[2]*d],h=(u,f,d)=>xi([e[0]*u+n[0]*f+s[0]*d,e[1]*u+n[1]*f+s[1]*d,e[2]*u+n[2]*f+s[2]*d]);for(let u=0;u<o.length-1;u++){let[f,d]=o[u],[x,g]=o[u+1],p=r/2+f,m=a/2+f,v=r/2+x,M=a/2+x,S=x-f,T=g-d,E=Math.hypot(S,T)||1,_=-T/E,b=S/E,L=(b<0||b===0&&_<0&&T>0,1),I=typeof c=="function"?c(u):c;this.quad(l(-p,m,d),l(p,m,d),l(v,M,g),l(-v,M,g),{c:I,n:h(0,_*L,b*L),face:h(0,_,b)}),this.quad(l(p,m,d),l(p,-m,d),l(v,-M,g),l(v,M,g),{c:I,n:h(_*L,0,b*L),face:h(_,0,b)}),this.quad(l(p,-m,d),l(-p,-m,d),l(-v,-M,g),l(v,-M,g),{c:I,n:h(0,-_*L,b*L),face:h(0,-_,b)}),this.quad(l(-p,-m,d),l(-p,m,d),l(-v,M,g),l(-v,-M,g),{c:I,n:h(-_*L,0,b*L),face:h(-_,0,b)})}return this}build(){let t=new _n;return t.setAttribute("position",new Re(this.P,3)),t.setAttribute("normal",new Re(this.N,3)),t.setAttribute("uv",new Re(this.U,2)),t.setAttribute("color",new Re(this.C,3)),t.setIndex(this.verts>65535?new $i(this.I,1):new Ji(this.I,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}};var Yt=(i,t)=>_e(i,Math.pow(Math.max(0,t),2.2)),Pc=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4),Sn=(i,t=i,e=i)=>[Pc(Math.max(0,i)),Pc(Math.max(0,t)),Pc(Math.max(0,e))],De=1.7,ni=3,Pe=[0,1,0],Hn=2,_i=3,Xt={stone:de("#eadfc8"),trim:de("#f4ecd8"),navy:de("#1c2a4a"),parch:de("#f2e6cc"),white:[1,1,1],brass:de("#d0a650"),rope:de("#8f1d2c"),soon:de("#6d7486"),warm:de("#fff0d2"),cool:de("#eef2f6"),dark:de("#17130f")},jt=ut.archW/2,bn=ut.spring,Hs=16,Or=[0,.3,1.1,2,bn],qo=i=>new Jt().makeRotationY(i),Xo=class{constructor(t){this.name=t,this.g={}}geo(t,e=null){return(this.g[t]||(this.g[t]=new Wo)).xf(e)}},zi=(i,t,e)=>{let n=Math.max(1,Math.round(Math.abs(t-i)/e)),s=[];for(let r=0;r<n;r++)s.push(i+(t-i)*r/n);return s.push(t),s},Br=(i=0)=>{let t=[];for(let e of Or)t.push([-(jt+i),e]);for(let e=1;e<Hs;e++){let n=Math.PI-e/Hs*Math.PI;t.push([Math.cos(n)*(jt+i),bn+Math.sin(n)*(jt+i)])}for(let e=Or.length-1;e>=0;e--)t.push([jt+i,Or[e]]);return t};function Yo(i,t){let{d:e,x0:n,x1:s,y1:r,col:a}=t,o=-e,c=[0,0,t.face],l=(d,x)=>({p:[d,x,o],uv:[d/De,x/De],c:a(d,x)}),h=[0,.34,.67,1],u=[...Or,...h.slice(1).map(d=>bn+d*(r-bn))];for(let[d,x]of[[n,-jt],[jt,s]]){if(Math.abs(x-d)<1e-6)continue;let g=zi(d,x,.7);i.net(u.map(p=>g.map(m=>l(m,p))),{face:c})}let f=h.map(d=>{let x=[];for(let g=0;g<=Hs;g++){let p=Math.PI-g/Hs*Math.PI,m=Math.cos(p)*jt,v=bn+Math.sin(p)*jt;x.push(l(m,v+d*(r-v)))}return x});i.net(f,{face:c})}function Zo(i,t){let{d:e,col:n}=t,s=Or.map(o=>o/bn),r=t.uv||((o,c)=>[o/De,c/De]),a=s.map(o=>{let c=[];for(let l=0;l<=Hs;l++){let h=Math.PI-l/Hs*Math.PI,u=Math.cos(h)*jt,f=bn+Math.sin(h)*jt;c.push({p:[u,o*f,-e],uv:r(u,o*f),c:n(u,o*f)})}return c});i.net(a,{face:[0,0,t.face]})}function kr(i,t){let{d0:e,d1:n,col:s}=t,r=Br(0),a=[0];for(let c=1;c<r.length;c++)a.push(a[c-1]+Math.hypot(r[c][0]-r[c-1][0],r[c][1]-r[c-1][1]));let o=zi(e,n,t.every||.8);i.net(o.map(c=>r.map(([l,h],u)=>({p:[l,h,-c],uv:[a[u]/De,c/De],c:s(c,l,h)}))),{face:[1,0,0]})}function Jo(i,t){let{d:e,w:n,proud:s,col:r}=t,a=t.face,o=-e+a*s,c=-e,l=Br(0),h=Br(n),u=(f,d,x=1)=>f.map(([g,p])=>({p:[g,p,d],uv:[g/De,p/De],c:x===1?r(g,p):_e(r(g,p),x)}));i.net([u(l,o),u(h,o)],{face:[0,0,a]}),i.net([u(h,o,.55),u(h,c,.55)],{face:[-1,0,0]})}function rs(i,t,e,n,s,r,a,o,c,l){let h=(f,d,x)=>[t[0]+e[0]*f+s[0]*x,d,t[2]+e[2]*f+s[2]*x],u=typeof c=="function"?[c(r),c(r),c(a),c(a)]:c;i.quad(h(0,r,o),h(n,r,o),h(n,a,o),h(0,a,o),{c:u,uv:[[0,r/De],[n/De,r/De],[n/De,a/De],[0,a/De]],face:s}),l&&i.quad(h(0,a,o),h(n,a,o),h(n,a,0),h(0,a,0),{c:l,face:Pe})}var kx=i=>{let t=parseInt(i.replace("#",""),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},Vn=(i,t=1,e=1)=>{let n=kx(i);return Sn((1+(n[0]-1)*t)*e,(1+(n[1]-1)*t)*e,(1+(n[2]-1)*t)*e)};function Vs(i,t,e,n,s,r=14,a=1,o=1,c=0){let l=Math.cos(c),h=Math.sin(c),u=(f,d)=>{let x=Math.cos(d)*f*a,g=Math.sin(d)*f*o;return[t+x*l+g*h,n,e-x*h+g*l]};for(let f=0;f<s.length-1;f++){let[d,x]=s[f],[g,p]=s[f+1];for(let m=0;m<r;m++){let v=m/r*Math.PI*2,M=(m+1)/r*Math.PI*2;d===0?i.tri(u(0,0),u(g,v),u(g,M),{c:[x,p,p],face:Pe}):i.quad(u(d,v),u(g,v),u(g,M),u(d,M),{c:[x,p,p,x],face:Pe})}}}var zr="#1c2a4a",zx="#f2e6cc",Gx='"Titan One", "Arial Black", sans-serif',Lc='Karla, "Helvetica Neue", Arial, sans-serif',as=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},os=(i,t={})=>{let e=new ur(i);return e.colorSpace=en,t.repeat&&(e.wrapS=e.wrapT=Ts),e.anisotropy=t.aniso||1,e.generateMipmaps=t.mip!==!1,e.minFilter=t.mip===!1?Ze:Fn,t.data&&(e.colorSpace=Gn),e.needsUpdate=!0,e};function Hx(i,t,e){let n=ss(e),s=new Float32Array(t*t);for(let o=0;o<s.length;o++)s[o]=n();let r=new Float32Array(i*i),a=t/i;for(let o=0;o<i;o++)for(let c=0;c<i;c++){let l=c*a,h=o*a,u=Math.floor(l),f=Math.floor(h),d=l-u,x=h-f;d=d*d*(3-2*d),x=x*x*(3-2*x);let g=(u+1)%t,p=(f+1)%t,m=s[f*t+u],v=s[f*t+g],M=s[p*t+u],S=s[p*t+g];r[o*i+c]=m+(v-m)*d+(M-m)*x+(m-v-M+S)*d*x}return r}function Nc(i,t,e){let n=new Float32Array(i*i),s=0;for(let[r,a]of e){let o=Hx(i,r,t+r*7);for(let c=0;c<n.length;c++)n[c]+=o[c]*a;s+=a}for(let r=0;r<n.length;r++)n[r]/=s;return n}function cf(i){let e=as(256,256),n=e.getContext("2d"),s=n.createImageData(256,256),r=Nc(256,11,[[4,.5],[16,.3],[64,.35],[128,.3]]);for(let a=0;a<256*256;a++){let o=232+(r[a]-.5)*46;s.data[a*4]=o,s.data[a*4+1]=o,s.data[a*4+2]=o,s.data[a*4+3]=255}return n.putImageData(s,0,0),os(e,{repeat:!0,aniso:i})}function hf(i){let e=as(512,512),n=e.getContext("2d"),s=n.createImageData(512,512),r=Nc(512,5,[[3,.6],[8,.5],[32,.3],[128,.22]]),a=Nc(512,23,[[4,.7],[12,.4],[48,.2]]),o=ss(91),c=[.97+o()*.06,.97+o()*.06,.97+o()*.06,.97+o()*.06];for(let l=0;l<512*512;l++){let h=l%512,u=l/512|0,f=512/2,d=Math.max(0,1-Math.abs(a[l]-.5)*26),x=.86+(r[l]-.5)*.3-d*.09;x*=c[(h<f?0:1)+(u<f?0:2)];let g=Math.min(h%f,f-h%f),p=Math.min(u%f,f-u%f),m=Math.min(g,p);m<1.5?x*=.8:m<2.5&&(x*=.93),s.data[l*4]=Math.min(255,255*x),s.data[l*4+1]=Math.min(255,247*x),s.data[l*4+2]=Math.min(255,232*x),s.data[l*4+3]=255}return n.putImageData(s,0,0),os(e,{repeat:!0,aniso:i})}function uf(i){let r=as(1024,1024),a=r.getContext("2d"),o=ss(77);a.fillStyle="#8a5f35",a.fillRect(0,0,1024,1024);let c=(l,h,u,f)=>{let d=o(),x=o(),g=.86+d*.26,p=`rgb(${Math.round((176+x*14)*g)},${Math.round((126+x*6)*g)},${Math.round(74*g)})`;for(let m of[-20,0,20])for(let v of[-20,0,20]){let M=(l+m)*51.2,S=(h+v)*51.2,T=u*51.2,E=f*51.2;if(M>1024||S>1024||M+T<0||S+E<0)continue;a.fillStyle=p,a.fillRect(M,S,T,E),a.save(),a.beginPath(),a.rect(M,S,T,E),a.clip();let _=ss(Math.floor(d*1e6)+3);for(let b=0;b<9;b++){if(a.strokeStyle=`rgba(${_()<.5?"60,34,12":"255,226,170"},${.05+_()*.08})`,a.lineWidth=.6+_()*1.6,a.beginPath(),u>f){let L=S+_()*E;a.moveTo(M,L),a.bezierCurveTo(M+T*.3,L+(_()-.5)*6,M+T*.7,L+(_()-.5)*6,M+T,L+(_()-.5)*4)}else{let L=M+_()*T;a.moveTo(L,S),a.bezierCurveTo(L+(_()-.5)*6,S+E*.3,L+(_()-.5)*6,S+E*.7,L+(_()-.5)*4,S+E)}a.stroke()}a.restore(),a.strokeStyle="rgba(46,26,10,0.55)",a.lineWidth=1.4,a.strokeRect(M+.5,S+.5,T-1,E-1),a.strokeStyle="rgba(255,230,180,0.10)",a.lineWidth=1,a.strokeRect(M+2,S+2,T-4,E-4)}};for(let l=-20;l<40;l++)for(let h=-2;h<=2;h++){let u=l+10*h,f=l,d=x=>(x%20+20)%20;if(l>=0&&l<20){u>=0&&u<20&&c(d(u),d(f),5,1);let x=l+5+10*h,g=l-5+1;x>=0&&x<20&&c(d(x),d(g),1,5)}}return os(r,{repeat:!0,aniso:i})}function ff(){let t=as(256,256),e=t.getContext("2d");e.fillStyle="#f4f4f4",e.fillRect(0,0,256,256);let n=(s,r,a,o,c)=>{let l=s,h=256-s;e.fillStyle=c,e.fillRect(l,l,h-l,h-l);let u=14;e.fillStyle=r,e.beginPath(),e.moveTo(l,l),e.lineTo(h,l),e.lineTo(h-u,l+u),e.lineTo(l+u,l+u),e.fill(),e.fillStyle=o,e.beginPath(),e.moveTo(l,h),e.lineTo(h,h),e.lineTo(h-u,h-u),e.lineTo(l+u,h-u),e.fill(),e.fillStyle=a,e.beginPath(),e.moveTo(l,l),e.lineTo(l+u,l+u),e.lineTo(l+u,h-u),e.lineTo(l,h),e.fill(),e.beginPath(),e.moveTo(h,l),e.lineTo(h-u,l+u),e.lineTo(h-u,h-u),e.lineTo(h,h),e.fill()};return n(26,"#ffffff","#d2d2d2","#a9a9a9","#dcdcdc"),n(58,"#f6f6f6","#c4c4c4","#9e9e9e","#cfcfcf"),e.fillStyle="#e6e6e6",e.beginPath(),e.arc(256/2,256/2,20,0,7),e.fill(),e.fillStyle="#b5b5b5",e.beginPath(),e.arc(256/2,256/2+2,11,0,7),e.fill(),e.fillStyle="#f2f2f2",e.beginPath(),e.arc(256/2,256/2,9,0,7),e.fill(),os(t,{repeat:!0,aniso:4})}function df(){let t=as(128,128),e=t.getContext("2d");e.fillStyle="#5b5448",e.fillRect(0,0,128,128);let n=e.createRadialGradient(128/2,128/2,128*.1,128/2,128/2,128*.72);return n.addColorStop(0,"#ffffff"),n.addColorStop(.6,"#fff6e2"),n.addColorStop(1,"#efdcb8"),e.fillStyle=n,e.fillRect(4,4,120,120),os(t,{repeat:!0,aniso:4})}function lf(i,t){let e=as(i,i),n=e.getContext("2d");return n.fillStyle="#000",n.fillRect(0,0,i,i),t(n,i),os(e,{mip:!0})}function pf(){let i=lf(256,(e,n)=>{let s=e.createRadialGradient(n*.5,n*.5,0,n*.5,n*.5,n*.5);s.addColorStop(0,"#8f8f8f"),s.addColorStop(.6,"#6e6e6e"),s.addColorStop(.86,"#454545"),s.addColorStop(1,"#2a2a2a"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createLinearGradient(0,0,0,n),s.addColorStop(0,"rgba(255,255,255,0.42)"),s.addColorStop(.45,"rgba(255,255,255,0.05)"),s.addColorStop(1,"rgba(0,0,0,0.3)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.36,n*.24,0,n*.36,n*.24,n*.34),s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,255,255,0.75)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.7,n*.84,0,n*.7,n*.84,n*.3),s.addColorStop(0,"rgba(255,240,215,0.35)"),s.addColorStop(1,"rgba(255,240,215,0)"),e.fillStyle=s,e.fillRect(0,0,n,n)}),t=lf(256,(e,n)=>{let s=e.createLinearGradient(0,0,0,n);s.addColorStop(0,"#f2f2f2"),s.addColorStop(.35,"#c9c9c9"),s.addColorStop(.75,"#8a8a8a"),s.addColorStop(1,"#666"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.5,n*.5,n*.2,n*.5,n*.5,n*.5),s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,0.3)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.4,n*.22,0,n*.4,n*.22,n*.4),s.addColorStop(0,"rgba(255,255,255,0.5)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,n,n)});return{gloss:i,clay:t}}var Ws=(i,t,e,n,s,r=10)=>{let a=n;for(;;){if(i.font=e.replace("%",a),i.measureText(t).width<=s||a<=r)return a;a-=2}},$o=class{constructor(t,e,n,s,r={}){this.w=t,this.h=e,this.cw=n,this.ch=s,this.cols=Math.floor(t/n),this.rows=Math.floor(e/s),this.c=as(t,e),this.x=this.c.getContext("2d"),this.n=0,this.o=r,this.tex=os(this.c,{aniso:r.aniso||4,data:!!r.mask}),this.wipe(0,0,t,e)}wipe(t,e,n,s){let r=this.x;this.o.mask?(r.fillStyle="#000",r.fillRect(t,e,n,s)):r.clearRect(t,e,n,s)}get room(){return this.cols*this.rows-this.n}add(t){let e=Math.min(this.n,this.cols*this.rows-1);this.n++;let n=e%this.cols*this.cw,s=Math.floor(e/this.cols)*this.ch,r=this.x;r.save(),r.beginPath(),r.rect(n,s,this.cw,this.ch),r.clip(),this.wipe(n,s,this.cw,this.ch),r.translate(n,s),t(r,this.cw,this.ch),r.restore(),this.tex.needsUpdate=!0;let a=.75;return[(n+a)/this.w,1-(s+this.ch-a)/this.h,(n+this.cw-a)/this.w,1-(s+a)/this.h]}clear(){this.n=0,this.wipe(0,0,this.w,this.h),this.tex.needsUpdate=!0}},Dc=i=>(i?`"${i}", `:"")+Gx,mf=(i,t,e)=>(n,s,r)=>{let a=Dc(e);n.fillStyle=zx,n.fillRect(0,0,s,r),n.fillStyle=t||zr,n.fillRect(0,r-16,s,16),n.fillStyle=zr,n.textAlign="center",n.textBaseline="middle";let o=Ws(n,i,`400 %px ${a}`,Math.round(r*.56),s-90);n.font=`400 ${o}px ${a}`,n.fillText(i,s/2,(r-16)/2+o*.04)},gf=(i,t,e)=>(n,s,r)=>{let a=Dc(e);n.fillStyle="#f6eedc",n.fillRect(0,0,s,r),n.strokeStyle="rgba(28,42,74,0.35)",n.lineWidth=3,n.strokeRect(1.5,1.5,s-3,r-3),n.fillStyle=zr,n.textAlign="left",n.textBaseline="alphabetic";let o=Ws(n,i,`400 %px ${a}`,44,s-40);n.font=`400 ${o}px ${a}`,n.fillText(i,20,r*.5),n.fillStyle="#4a4a55";let c=Ws(n,t,`700 %px ${Lc}`,28,s-40);n.font=`700 ${c}px ${Lc}`,n.fillText(t,20,r*.5+38)},Vx=(i,t,e,n,s)=>{for(let r=n;;r-=2){if(i.font=e.replace("%",r),i.measureText(t).width<=s)return{s:r,rows:[t]};let a=t.split(" "),o=null;for(let c=1;c<a.length;c++){let l=a.slice(0,c).join(" "),h=a.slice(c).join(" "),u=i.measureText(l).width,f=i.measureText(h).width;u<=s&&f<=s&&(!o||Math.abs(u-f)<o.d)&&(o={d:Math.abs(u-f),rows:[l,h]})}if(o)return{s:r,rows:o.rows};if(r<=20)return{s:r,rows:[t]}}},xf=(i,t,e,n)=>(s,r,a)=>{let o=Dc(n),c=10,l=r-c*2,h=`400 %px ${o}`;s.fillStyle=e,s.textAlign="left",s.textBaseline="alphabetic";let u=t.filter(Boolean),f=g=>{let p=Ws(s,i,h,g,l),m=[i],v=p,M=i.split(" ");for(let _=1;_<M.length;_++){let b=[M.slice(0,_).join(" "),M.slice(_).join(" ")],L=Math.min(Ws(s,b[0],h,g,l),Ws(s,b[1],h,g,l));L>=p*1.25&&L>(m.length===2?v:0)&&(m=b,v=L)}let S=[],T=v*.8;m.forEach((_,b)=>{b&&(T+=v*1.04),S.push({t:_,y:T,font:h.replace("%",v)})}),T+=v*.24;let E=T;return T+=8,u.forEach((_,b)=>{let L=`${b===0?700:500} %px ${Lc}`,I=Vx(s,_,L,b===0?46:40,l);I.rows.forEach((D,R)=>{T+=I.s*(R===0?1.22:1.2),S.push({t:D,y:T,font:L.replace("%",I.s)})}),T+=4}),{out:S,bar:E,total:T+12}},d=f(116);for(let g=104;d.total>a-12&&g>=56;g-=12)d=f(g);let x=Math.max(4,(a-d.total)/2);for(let g of d.out)s.font=g.font,s.fillText(g.t,c,x+g.y);s.fillRect(c,x+d.bar,170,8)};var Gr=(i,t)=>{let e=new Je(i);return e.colorSpace=en,e.anisotropy=t||1,e.needsUpdate=!0,e};function _f(i,t,e){let n=new Cn({map:i,vertexColors:!0,transparent:!0,depthWrite:!1});return n.userData.uR={value:new oe(t,e)},n.userData.shine=[t,e],n.onBeforeCompile=s=>{s.uniforms.uR=n.userData.uR,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
uniform vec2 uR;`).replace("#include <opaque_fragment>",`float fr = pow(1.0 - clamp(normalize(cameraPosition - vWp).y, 0.0, 1.0), 3.0);
diffuseColor.a = 1.0 - mix(uR.x, uR.y, fr);
#include <opaque_fragment>`)},n}var yf=(i,t)=>new Cn({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Za,blendEquation:pi,blendSrc:i,blendDst:t,blendSrcAlpha:yr,blendDstAlpha:vr,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});function vf(i,t){let e=Math.min(8,i.capabilities.getMaxAnisotropy()),n=pf(),s={plaster:cf(e),stone:hf(e),oak:uf(e),coffer:ff(),glass:df(),gloss:n.gloss,clay:n.clay},r=c=>new Cn({vertexColors:!0,...c}),a={wall:r({map:s.plaster}),flat:r({}),dome:r({map:s.coffer}),glow:r({map:s.glass}),paint:r({map:t}),label:r({}),plaque:r({}),gloss:new Ps({vertexColors:!0,matcap:s.gloss}),clay:new Ps({vertexColors:!0,matcap:s.clay}),stone:_f(s.stone,.06,.36),oak:_f(s.oak,.04,.27),title:new Cn({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),rug:r({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),shade:yf(Mr,yr),light:yf(Mr,vr)};return{M:a,T:s,aniso:e,setShine:c=>{for(let l of[a.stone,a.oak])l.userData.uR.value.set(l.userData.shine[0]*c,l.userData.shine[1]*c)}}}var Uc={wall:{twin:!0},flat:{twin:!0},dome:{twin:!0},glow:{twin:!0},paint:{twin:!0},plaque:{twin:!0},gloss:{twin:!0},clay:{twin:!0},label:{},stone:{order:0},oak:{order:0},rug:{order:0},shade:{order:1},light:{order:2},title:{order:3}};var Hr=.78;function Mf(i,t,e){let{N:n,R:s,r0:r,fw:a,Rc:o,H:c,step:l}=i,h=t("hall"),u=Y=>is([[0,.72],[.3,.8],[1.2,.92],[2.6,1],[c-.6,.97],[c,.86]],Y),f=Y=>1-.14*Mn((Math.abs(Y)-(a-.7))/.7),d=(Y,ot)=>Yt(Xt.stone,u(ot)*f(Y)),x=pn(1.9*Math.pow(s/6.2,.8),1.9,2*a-1),g=x*150/682,p=(4.52+c)/2,m=s-.035,v=(Y,ot,Tt,Et,ie)=>{let qt=zi(Tt,Et,.9).map(kt=>[-jt,0,jt].map(Pt=>{let ue=Kt(ot.psi,Pt,0,kt);return{p:ue,uv:[ue[0]/ni,ue[2]/ni],c:Yt(Xt.white,ie(kt))}}));Y.geo("stone").net(qt,{face:Pe})};for(let Y of i.bays){let ot=qo(Y.psi),Tt=Y.wing,Et=Tt?t(Tt.id):h;Yo(h.geo("wall",ot),{d:s,x0:-a,x1:a,y1:c,face:1,col:d}),Jo(h.geo("wall",ot),{d:s,w:.2,proud:.035,face:1,col:(qt,kt)=>Yt(Xt.trim,.9+.1*Mn(kt/4.4))});for(let qt of[-a,jt+.2])rs(h.geo("wall",ot),[qt,0,-s],[1,0,0],a-jt-.2,[0,0,1],0,.3,.04,Yt(Xt.stone,.74),Yt(Xt.stone,.92));if(Y.kind==="wing"){let qt=de(Tt.color),kt=r-s;kr(Et.geo("wall",ot),{d0:m,d1:r+.035,col:(Pt,ue,Ot)=>Yt(qt,(.7+.2*Math.abs(2*(Pt-s)/kt-1))*(.82+.18*Mn(Ot/2.2)))}),v(Et,Y,s,r,Pt=>Hr-.07*Math.sin(Math.PI*(Pt-s)/kt))}else if(Y.kind==="niche")kr(h.geo("wall",ot),{d0:m,d1:s+.4,col:(qt,kt,Pt)=>Yt(Xt.stone,.74*u(Pt)),every:.4}),Zo(h.geo("wall",ot),{d:s+.4,face:1,col:(qt,kt)=>Yt(Xt.stone,.8*u(kt)*(1-.1*Mn((Math.abs(qt)-.8)/.6)))}),v(h,Y,s,s+.4,()=>Hr-.1);else if(Y.kind==="rope"){let kt=Ot=>Mn((Ot-s)/3.4);kr(h.geo("wall",ot),{d0:m,d1:s+3.4,col:(Ot,pe,Ae)=>Ic(Yt(Xt.stone,.72*u(Ae)),_e(Xt.dark,.6),kt(Ot))}),Zo(h.geo("flat",ot),{d:s+3.4,face:1,col:()=>_e(Xt.dark,.5)}),v(h,Y,s,s+3.4,Ot=>Hr*(1-.82*kt(Ot)));let Pt=-(s-.5);for(let Ot of[-1.15,1.15])h.geo("gloss",ot).lathe([[.15,0],[.15,.022],[.12,.04],[.036,.062],[.022,.1],[.022,.9],[.04,.915],[.047,.95],[.03,.985],[.001,.995]],12,{x:Ot,z:Pt,c:_e(Xt.brass,_i)}),Wx(h,Kt(Y.psi,Ot,0,s-.5),.3,.7);let ue=[];for(let Ot=0;Ot<=14;Ot++){let pe=Ot/14;ue.push([-1.15+2.3*pe,.93-.22*(1-(2*pe-1)*(2*pe-1)),Pt])}h.geo("clay",ot).tube(ue,.021,7,_e(Xt.rope,Hn))}else{let qt=s+ut.vest,kt=Pt=>(Pt-s)/ut.vest;kr(h.geo("wall",ot),{d0:m,d1:qt,col:(Pt,ue,Ot)=>Yt(Xt.trim,(.74+.22*kt(Pt)*kt(Pt))*(.84+.16*Mn(Ot/2.2)))}),v(h,Y,s,qt,Pt=>Hr-.08*Math.sin(Math.PI*kt(Pt))+.1*kt(Pt)*kt(Pt)),Xx(h,ot,qt)}let ie=Tt?Tt.x.name:Y.kind==="rope"?"Coming soon":Y.kind==="entry"?"Way out":null;if(ie){let[qt,kt,Pt,ue]=e.plaque.add(mf(ie,Tt?Tt.color:Y.kind==="rope"?"#6d7486":zr,Tt&&Tt.font)),Ot=-(s-.05),pe=.045,Ae=-(s-.014);h.geo("plaque",ot).quad([-x/2,p-g/2,Ot],[x/2,p-g/2,Ot],[x/2,p+g/2,Ot],[-x/2,p+g/2,Ot],{uv:[[qt,kt],[Pt,kt],[Pt,ue],[qt,ue]],c:Yt(Xt.white,.97),face:[0,0,1]}),h.geo("flat",ot).quad([-x/2+pe,p-g/2-pe,Ae],[x/2+pe,p-g/2-pe,Ae],[x/2+pe,p+g/2-pe,Ae],[-x/2+pe,p+g/2-pe,Ae],{c:Xt.navy,face:[0,0,1]})}}let M=c-.34;for(let Y=0;Y<n;Y++){let ot=(Y+.5)*l,Tt=-Math.sin(ot)*(o-.1),Et=-Math.cos(ot)*(o-.1),ie=Math.PI/2-ot;h.geo("flat").lathe([[[.37,0],[.37,.3],[.33,.32]],[[.33,.32],[.348,.37],[.33,.42],[.29,.46],[.27,.5]],[[.265,.5],[.262,M*.4],[.24,M]],[[.24,M],[.266,M+.03],[.25,M+.07],[.3,M+.2],[.35,M+.26]],[[.36,M+.26],[.36,c]]],14,{x:Tt,z:Et,a0:ie-2.05,a1:ie+2.05,c:(qt,kt,Pt)=>Yt(Xt.trim,(.76+.24*Math.cos(Pt-ie))*u(kt[1]))})}let S=1/Math.cos(Math.PI/n),T=-Math.PI/2-l/2,E={a0:T,a1:T+Math.PI*2,sx:S,sz:S,flip:!0},_=[.76,.95,.82,.92,.74,1];h.geo("flat").lathe([[[s,c],[s-.05,c]],[[s-.05,c],[s-.05,c+.2]],[[s-.05,c+.2],[s-.02,c+.2]],[[s-.02,c+.2],[s-.02,c+.48]],[[s-.02,c+.48],[s-.36,c+.5]],[[s-.36,c+.5],[s-.36,c+.58],[s-.44,c+.7],[s-.46,c+.8]]],n,{...E,c:(Y,ot,Tt,Et)=>Yt(Xt.trim,_[Et]*(Et===5?.92+.08*Y/3:1))});let b=s-.14,L=s*ut.oculusK,I=s*ut.domeK,D=c+ut.corniceH,R=Y=>[L+(b-L)*Math.cos(Y),D+I*Math.sin(Y)],U=Y=>2*Y*Math.tan(Math.PI/n),C=Y=>Math.hypot((b-L)*Math.sin(Y),I*Math.cos(Y)),k=Math.max(3,Math.round(U(b)/1.05)),G=[.09];for(let Y=0;Y<5;Y++){let ot=G[G.length-1],Tt=ot+U(R(ot)[0])/k/C(ot);if(Tt>1.34)break;G.push(Tt)}let z=G[G.length-1],j=[],W=[];G.forEach((Y,ot)=>{j.push(R(Y)),W.push(ot),ot<G.length-1&&(j.push(R((Y+G[ot+1])/2)),W.push(ot+.5))});let K=[0,.3,.6,.85,1].map(Y=>R(z+(Math.PI/2-z)*Y));h.geo("dome").lathe([[R(0),R(.045),R(.09)],j,K],n,{...E,uv:(Y,ot,Tt)=>Tt===1?[ot*k,W[Y]]:[.04,.04],c:(Y,ot)=>{let Tt=pn((ot[1]-D)/I,0,1);return _e(Ic(Xt.warm,Xt.cool,Mn(Tt)),Math.pow(is([[0,1],[.12,.9],[.55,.92],[1,1]],Tt),2.2))}});let et=D+I;h.geo("flat").lathe([[L,et],[L,et+.12],[L-.06,et+.12],[L-.06,et+.4]],n,{...E,c:Y=>Yt(Xt.trim,[.78,.86,.7,.98][Y])});let Z=h.geo("glow"),ct=(L-.06)*S,X=(L-.06)/1.5;for(let Y=0;Y<n;Y++){let ot=T+Y*l,Tt=ot+l,Et=[Math.cos(ot)*ct,et+.4,Math.sin(ot)*ct],ie=[Math.cos(Tt)*ct,et+.4,Math.sin(Tt)*ct];Z.tri([0,et+.4,0],Et,ie,{c:Xt.white,uv:[[.5,.5],[Et[0]/X+.5,Et[2]/X+.5],[ie[0]/X+.5,ie[2]/X+.5]],face:[0,-1,0]})}let st=[];for(let Y=0;Y<n;Y++)for(let ot of[a,jt,0,-jt])st.push(Kt(Y*l,ot,0,s));st.push(st[0]);let rt=[0,.18,.4,.62,.8,.92,1],dt=Y=>is([[0,1.05],[.4,1],[.8,.9],[1,Hr]],Y);h.geo("stone").net(rt.map(Y=>st.map(ot=>({p:[ot[0]*Y,0,ot[2]*Y],uv:[ot[0]*Y/ni,ot[2]*Y/ni],c:Yt(Xt.white,dt(Y))}))),{face:Pe});let ft=h.geo("shade"),At=.002,Ft=(Y,ot)=>[-Math.sin(ot)*Y,At,-Math.cos(ot)*Y];for(let Y=0;Y<n;Y++){let ot=(Y-.5)*l,Tt=(Y+.5)*l,Et=Vn("#5b4a3a",.55);ft.quad(Ft(.8*s*S,ot),Ft(.835*s*S,ot),Ft(.835*s*S,Tt),Ft(.8*s*S,Tt),{c:Et,face:Pe})}for(let Y=0;Y<40;Y++){let ot=Y/40*Math.PI*2,Tt=(Y+1)/40*Math.PI*2,Et=Vn("#1c2a4a",.6);ft.quad(Ft(.128*s,ot),Ft(.158*s,ot),Ft(.158*s,Tt),Ft(.128*s,Tt),{c:Et,face:Pe})}for(let Y of i.bays){let ot=Y.wing?Y.wing.color:Y.kind==="rope"?"#6d7486":Y.kind==="entry"?"#1c2a4a":"#a89878",Tt=Y.wing?.72:.5,Et=.36*s,ie=Et*Math.tan(Math.PI/n)*.5,qt=Ft(.19*s,Y.psi),kt=Ft(.765*s,Y.psi),Pt=Kt(Y.psi,0,At,Et),ue=Kt(Y.psi,-ie,At,Et),Ot=Kt(Y.psi,ie,At,Et);ft.tri(qt,ue,Pt,{c:Vn(ot,Tt),face:Pe}),ft.tri(ue,kt,Pt,{c:Vn(ot,Tt),face:Pe}),ft.tri(qt,Pt,Ot,{c:Vn(ot,Tt,.86),face:Pe}),ft.tri(Pt,kt,Ot,{c:Vn(ot,Tt,.86),face:Pe})}}function Wx(i,t,e,n){let s=i.geo("shade");for(let r=0;r<12;r++){let a=r/12*Math.PI*2,o=(r+1)/12*Math.PI*2;s.tri([t[0],.003,t[2]],[t[0]+Math.cos(a)*e,.003,t[2]+Math.sin(a)*e],[t[0]+Math.cos(o)*e,.003,t[2]+Math.sin(o)*e],{c:[Sn(n),Sn(1),Sn(1)],face:Pe})}}function Xx(i,t,e){Zo(i.geo("glow",t),{d:e,face:1,col:()=>Xt.white,uv:(h,u)=>[h/.66+.5,u/.66]});let n=i.geo("flat",t),s=-(e-.035),r=Yt(Xt.navy,1),a=Yt(Xt.navy,1.25),o=(h,u,f,d,x=r)=>n.quad([h,u,s],[f,u,s],[f,d,s],[h,d,s],{c:x,face:[0,0,1]});o(-jt,0,-jt+.1,bn),o(jt-.1,0,jt,bn),o(-jt+.1,2.56,jt-.1,2.7),o(-.07,0,.07,2.56);for(let h of[-1,1]){let u=h<0?-jt+.1:.07,f=h<0?-.07:jt-.1;o(u,0,f,.98),o(u+.1,.14,f-.1,.84,a),o(u,.98,u+.09,2.56),o(f-.09,.98,f,2.56),o(u,2.44,f,2.56),o((u+f)/2-.016,.98,(u+f)/2+.016,2.44),o(u,1.7,f,1.732)}let c=Br(0).filter(h=>h[1]>=bn),l=c.map(([h,u])=>{let f=Math.hypot(h,u-bn)||1;return[h-h/f*.09,u-(u-bn)/f*.09]});n.net([c.map(([h,u])=>({p:[h,u,s],c:r})),l.map(([h,u])=>({p:[h,u,s],c:r}))],{face:[0,0,1]});for(let h of[Math.PI/4,Math.PI/2,Math.PI*3/4]){let u=Math.cos(h),f=Math.sin(h),d=-f*.016,x=u*.016,g=jt-.05;n.quad([d,2.7+x,s],[u*g+d,2.7+f*g+x*0+x,s],[u*g-d,2.7+f*g-x,s],[-d,2.7-x,s],{c:r,face:[0,0,1]})}o(-jt+.1,2.7,jt-.1,2.73);for(let h of[-1,1])i.geo("gloss",t).tube([[h*.13,1.02,s+.02],[h*.13,1.04,s+.06],[h*.13,1.3,s+.06],[h*.13,1.32,s+.02]],.014,6,_e(Xt.brass,_i))}var Bt=(i,t=1)=>_e(de(i),Hn*t),ne=(i,t=1)=>_e(de(i),_i*t),ye=(i,t=1,e=Bt)=>n=>e(i,t*(n[1]>0?1.12:n[1]<0?.4:.78)),yi=(i,t,e=1,n=Bt)=>(s,r)=>n(i,e*(.62+.5*pn(r[1]/t,0,1))),we=(i,t,e,n,s=0,r=0,a=0,o=1)=>i.clone().multiply(new Jt().compose(new q(t,e,n),new An().setFromEuler(new Jn(r,s,a,"YXZ")),new q(o,o,o))),ii=i=>{let t=i>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)},sn="#c9a24a",ke="#e9e4d8",Ko="#b9b2a4",Sf="#b5532a",Oc="#3b2a1c",bf="#26262a",Vr="#4a2f1e",Xs="#6b4426",We=["#2f6b3a","#3f8f5a","#5f8a2f"],qs=(i,t,e,n=Sf,s=Bt)=>{i.lathe([[0,0],[t*.7,0],[t*.78,e*.08],[t,e*.88],[t*1.12,e*.9],[t*1.12,e],[t*.9,e]],14,{c:(r,a)=>s(n,a[1]>e*.86?1.15:.55+.6*a[1]/e)}),i.lathe([[t*.9,e*.95],[0,e*.95]],14,{c:Bt(Oc)})},vi=(i,t,e,n=ke,s=0,r=0)=>{let a=t/2;i.box([s-a-.025,0,r-a-.025],[s+a+.025,.07,r+a+.025],ye(n,.92)),i.box([s-a,.07,r-a],[s+a,e-.04,r+a],ye(n)),i.box([s-a-.02,e-.04,r-a-.02],[s+a+.02,e,r+a+.02],ye(n,1.05))},ls=(i,t,e,n,s,r,a,o=1,c=0,l=0,h=0)=>i.clay(we(i.m,l,t,h,e,0,n)).ball([c+s/2,0,0],s/2,.012,r/2,8,4,Bt(a,o)),rn=(i,t,e,n,s=1,r=Bt)=>i.tube(t,e,6,r(n,s),!0),Fc=(i,t,e,n,s,r)=>{for(let a of[-1,1])for(let o of[-1,1])i.box([a*t-s,0,o*e-s],[a*t+s,n,o*e+s],r)},qx={bench(i){let t=i.t,e=.7,n=.23,s=t.gloss?i.gloss():i.clay(),r=t.gloss?ne:Bt,a=ye(t.wood||Xs,1,r),o=t.top||"#1c2a4a";Fc(s,e-.07,n-.06,.36,.035,a),s.box([-e,.33,-n],[e,.39,n],a);let c=i.clay();if(c.box([-e+.02,.39,-n+.02],[e-.02,t.plain?.49:.47,n-.02],l=>Bt(o,l[1]>0?1.25:.7)),t.plain)for(let l of[-1,1])c.box([l*.235-.004,.39,-n+.02],[l*.235+.004,.492,n-.02],Bt(o,.5));else for(let l=-2;l<=2;l++)c.ball([l*(e-.1)/2,.472,0],.018,.006,.018,6,2,Bt(o,.55))},slab(i){let t=i.clay();for(let e of[-1,1])t.box([e*.46-.11,0,-.19],[e*.46+.11,.36,.19],ye(ke,.9)),t.box([e*.46-.13,0,-.21],[e*.46+.13,.05,.21],ye(ke,.85));t.box([-.7,.36,-.23],[.7,.46,.23],ye(ke,1.05)),t.box([-.68,.33,-.21],[.68,.36,.21],ye(ke,.7))},settee(i){let t=i.t,e=t.top||"#7a2a3a",n=i.clay(),s=.75,r=.27,a=o=>c=>Bt(e,o*(c[1]>0?1.2:c[2]>0?.95:.7));Fc(i.gloss(),s-.07,r-.06,.16,.022,ne(t.leg||Vr,.9)),n.box([-s,.16,-r],[s,.3,r],a(.8)),n.box([-s+.1,.3,-r+.12],[s-.1,.42,r],a(1)),n.box([-s,.3,-r],[s,.86,-r+.12],a(.95));for(let o of[-1,1])n.box([o*s-(o>0?.1:0),.3,-r+.12],[o*s+(o<0?.1:0),.58,r],a(.9));for(let o of[-1,1])n.ball([o*(s-.05),.58,.06],.055,.04,r-.07,8,4,Bt(e,1.1));for(let o=-2;o<=2;o++)for(let c of[.56,.72])n.ball([o*.26,c,-r+.122],.016,.016,.006,6,2,Bt(e,.5))},console(i){let t=i.clay(),e=ye(Vr);Fc(t,.58,.14,.78,.022,e),t.box([-.64,.78,-.19],[.64,.83,.19],e),t.box([-.6,.68,-.16],[.6,.78,.16],ye(Vr,.8));for(let s of[-1,1])i.gloss().ball([s*.3,.73,.165],.016,.016,.01,6,3,ne(sn));i.gloss().lathe([[0,.83],[.06,.83],[.11,.93],[.12,1.02],[.07,1.14],[.045,1.2],[.06,1.24],[.045,1.24]],14,{x:-.3,c:(s,r)=>ne("#2a52b8",.7+.5*(r[1]-.83))});let n=i.clay(we(i.m,.32,.83,.01,.25));n.box([-.13,0,-.09],[.13,.035,.09],ye("#8a2a19")),n.box([-.11,.035,-.08],[.12,.065,.08],ye("#e6d8b8")),i.gloss().ball([.32,.935,.01],.04,.04,.04,10,6,ne(sn))},plinths(i){let t=i.clay();vi(t,.26,.86,ke,-.45,0),vi(t,.26,1.06,ke,0,-.02),vi(t,.26,.7,ke,.45,0),i.gloss().ball([-.45,.86+.11,0],.11,.11,.11,14,8,ne("#26386a",1.1)),i.clay().lathe([[.1,1.06],[.001,1.36]],14,{c:(e,n)=>Bt("#b23a24",.8+.5*(n[1]-1.06))}),i.gloss(we(i.m,.45,.7,0,.6)).box([-.08,0,-.08],[.08,.16,.08],ye(sn,1,ne))},bush(i){let t=i.clay(),e=ii(i.seed);qs(t,.24,.58),[[0,1,0,.36],[.14,.82,.1,.28],[-.13,.86,-.08,.27],[.05,1.24,-.06,.24],[-.08,.7,.14,.22],[.1,.72,-.15,.22]].forEach(([s,r,a,o],c)=>t.ball([s+(e()-.5)*.05,r,a+(e()-.5)*.05],o,o*.92,o,10,6,Bt(We[(c+(i.seed&3))%3],.55+.25*(r-.6)+.15*e())))},fern(i){let t=ii(i.seed);qs(i.clay(),.2,.36,"#e6d8b8");for(let e=0;e<16;e++){let n=e*2.4+t()*.4,s=.15+e%4*.28;ls(i,.36,n,s,.46+t()*.16,.13,We[e%3],.6+.4*t(),.02)}},palm(i){let t=ii(i.seed);qs(i.clay(),.22,.42,"#26386a"),rn(i.clay(),[[0,.4,0],[.02,.8,.01],[-.01,1.2,0],[.01,1.5,0]],e=>.04-.012*e,"#6b5a3a",.8);for(let e=0;e<9;e++){let n=e*.7+t()*.3,s=.75-e%3*.38;ls(i,1.5,n,s,.5,.15,We[e%2],.75+.3*t(),0);let r=Math.cos(n)*Math.cos(s)*.48,a=-Math.sin(n)*Math.cos(s)*.48,o=1.5+Math.sin(s)*.48;ls(i,o,n,s-.85,.42,.13,We[e%2],.6+.3*t(),-.02,r,a)}},flowers(i){let t=ii(i.seed),e=i.clay();vi(e,.3,.72,ke),i.gloss().lathe([[0,.72],[.07,.72],[.1,.8],[.09,.92],[.055,1],[.07,1.04],[.05,1.04]],12,{c:(s,r)=>ne("#e9ecf2",.8+.5*(r[1]-.72))});let n=["#a8455f","#e6d8b8","#c9781c","#a8455f","#7a3f8c"];for(let s=0;s<6;s++)e.ball([(t()-.5)*.2,1.1+t()*.08,(t()-.5)*.2],.1,.07,.1,8,4,Bt(We[s%3],.6+.2*t()));for(let s=0;s<11;s++){let r=s*2.4,a=.05+s%4*.045;e.ball([Math.cos(r)*a,1.2+s%3*.055+t()*.03,Math.sin(r)*a],.055,.045,.055,8,4,Bt(n[s%n.length],.9+.3*t()))}},topiary(i){let t=i.clay();qs(t,.22,.4,"#e6d8b8"),rn(t,[[0,.38,0],[0,1.3,0]],.022,"#5a4630",.8),t.ball([0,.78,0],.24,.23,.24,14,8,Bt(We[0],.8)),t.ball([0,1.3,0],.17,.165,.17,12,7,Bt(We[0],.95))},tree(i){let t=i.t,e=ii(i.seed),n=i.clay();qs(n,.26,.46,t.pot||Sf),rn(n,[[0,.44,0],[.015,.8,0],[0,1.12,.01]],.028,"#5a4630",.8),[[0,1.42,0,.33],[.13,1.3,.08,.24],[-.12,1.32,-.1,.24],[.02,1.62,-.04,.22]].forEach(([a,o,c,l],h)=>n.ball([a,o,c],l,l*.95,l,12,7,Bt(We[h%2],.65+.3*(o-1.2))));let r=i.gloss();for(let a=0;a<9;a++){let o=a*2.4+e(),c=1.22+a%5*.1,l=Math.sqrt(Math.max(.01,.33*.33-(c-1.42)*(c-1.42)))*.98+.01;r.ball([Math.cos(o)*l,c,Math.sin(o)*l],.04,.04,.04,8,5,ne(t.fruit||"#e07a1c",1.1))}},lamp(i){i.gloss().lathe([[0,0],[.15,0],[.15,.025],[.03,.05],[.016,.1],[.016,1.34]],12,{c:ne(sn,.9)}),i.flat().lathe([[.2,1.3],[.12,1.62]],16,{c:(e,n)=>_e(de("#ffe2b0"),n[1]>1.5?1:1.25)}),i.flat().lathe([[.12,1.62],[0,1.62]],16,{c:_e(de("#ffe2b0"),.9)}),Vs(i.light(),0,0,.004,[[0,[.3,.24,.13]],[.5,[.14,.11,.06]],[1.25,[0,0,0]]],18)},urn(i){let t=i.t,e=t.gold?ne:Bt,n=t.gold?"#d4a93c":Ko,s=t.gold?i.gloss():i.clay();i.clay().box([-.2,0,-.2],[.2,.34,.2],ye(t.gold?"#2b2d33":Ko,.9)),s.lathe([[0,.34],[.13,.34],[.13,.38],[.06,.44],[.05,.52],[.17,.62],[.25,.82],[.26,.96],[.2,1.04],[.17,1.1],[.24,1.16],[.24,1.19],[.16,1.19]],16,{c:(r,a)=>e(n,.6+.5*a[1])});for(let r of[-1,1])s.tube([[r*.24,.9,0],[r*.33,.96,0],[r*.33,1.06,0],[r*.2,1.08,0]],.018,6,e(n,.95))},amphora(i){let t=i.t,e=t.gloss?ne:Bt,n=t.body||"#b5532a",s=t.band||"#23252b",r=t.gloss?i.gloss():i.clay();for(let o=0;o<3;o++){let c=o*2.094+.5;rn(i.gloss(),[[Math.cos(c)*.2,0,Math.sin(c)*.2],[Math.cos(c)*.12,.34,Math.sin(c)*.12]],.012,bf,.8,ne)}i.gloss().tube(Array.from({length:13},(o,c)=>[Math.cos(c*Math.PI/6)*.125,.34,Math.sin(c*Math.PI/6)*.125]),.012,6,ne(bf,.8));let a=[[.01,.2],[.06,.26],[.17,.5],[.22,.72],[.21,.88],[.13,1],[.07,1.06],[.065,1.2],[.1,1.25],[.08,1.25]];r.lathe(a,16,{c:(o,c)=>e(c[1]>.6&&c[1]<.75||c[1]>1.02&&c[1]<1.1?s:n,.65+.45*c[1])});for(let o of[-1,1])r.tube([[o*.075,1.18,0],[o*.19,1.14,0],[o*.21,1,0],[o*.19,.9,0]],.016,6,e(n,1))},stones(i){let t=i.clay();t.box([-.24,0,-.24],[.24,.1,.24],ye("#2b2d33")),[[0,.3,0,.21,.2,.18,"#8d8a84"],[.02,.62,.01,.16,.13,.15,"#b9b2a4"],[-.01,.84,0,.11,.1,.1,"#6f6c68"],[.01,1,0,.07,.065,.07,"#d8d2c4"]].forEach(([e,n,s,r,a,o,c])=>t.ball([e,n,s],r,a,o,12,8,Bt(c,.9)))},globe(i){let t=i.clay();for(let e=0;e<3;e++){let n=e*2.094;rn(t,[[Math.cos(n)*.25,0,Math.sin(n)*.25],[Math.cos(n)*.05,.6,Math.sin(n)*.05]],.02,Vr)}t.lathe([[.07,.58],[.07,.64],[.02,.66],[.02,.74]],10,{c:Bt(Vr)}),i.gloss(we(i.m,0,1,0,0,0,.4)).lathe(Array.from({length:13},(e,n)=>{let s=-Math.PI/2+n*Math.PI/12;return[Math.cos(s)*.25+1e-4,Math.sin(s)*.25]}),20,{c:(e,n,s)=>ne(Math.sin(s*3+n[1]*9)+Math.sin(s*5-n[1]*14+1)>.55?"#7a8a4a":"#2f5a86",.9)}),i.gloss(we(i.m,0,1,0,0,0,.4)).tube(Array.from({length:13},(e,n)=>{let s=-Math.PI/2+n*Math.PI/12;return[Math.cos(s)*.285,Math.sin(s)*.285,0]}),.012,6,ne(sn))},bust(i){let t=i.t,e=t.stone||ke,n=i.clay();vi(n,.32,1,t.base||"#d8d2c4");let s=t.stone?ne:Bt,r=t.stone?i.gloss():n;r.lathe([[.1,1],[.1,1.04],[.07,1.07]],12,{c:s(e,.85)}),r.ball([0,1.16,0],.19,.11,.11,14,7,s(e,.95)),r.lathe([[.055,1.2],[.05,1.32]],10,{c:s(e,.9)}),r.ball([0,1.41,.01],.085,.11,.095,14,9,s(e,1.05)),r.ball([0,1.44,-.015],.09,.095,.095,12,6,s(e,.9),.1,1),r.ball([0,1.4,.098],.014,.03,.02,6,4,s(e,1.05))},ring(i){vi(i.clay(),.3,.66,"#2b2d33");let t=Array.from({length:25},(e,n)=>{let s=n*Math.PI/12;return[Math.cos(s)*.27,1+Math.sin(s)*.27,0]});i.gloss(we(i.m,0,0,0,.6)).tube(t,e=>.05+.018*Math.sin(e*Math.PI*2),10,e=>ne("#8a5a2a",.9+.3*Math.sin(e*Math.PI)))},bigpalm(i){let t=i.clay();t.lathe([[0,0],[.5,0],[.52,.06],[.58,.56],[.62,.58],[.62,.66],[.54,.66]],20,{c:yi(Ko,.66)}),t.lathe([[.54,.62],[0,.62]],20,{c:Bt(Oc)});let e=ii(i.seed);rn(t,[[0,.6,0],[.04,1.3,.02],[-.02,2,0],[.02,2.6,0]],n=>.075-.025*n,"#6b5a3a",.8);for(let n=0;n<14;n++){let s=n*.9+e()*.3,r=.8-n%4*.33;ls(i,2.6,s,r,.85,.24,We[n%2],.75+.3*e(),0);let a=Math.cos(s)*Math.cos(r)*.82,o=-Math.sin(s)*Math.cos(r)*.82,c=2.6+Math.sin(r)*.82;ls(i,c,s,r-.8,.7,.2,We[n%2],.6+.3*e(),-.03,a,o)}for(let n=0;n<9;n++)ls(i,.64,n*.7,.25+n%3*.2,.42,.14,We[(n+1)%3],.6+.3*e(),.1)},armillary(i){i.clay().lathe([[0,0],[.5,0],[.5,.08],[.4,.12],[.36,.7],[.44,.76],[.44,.84],[0,.84]],20,{c:yi(ke,.84)}),i.gloss().lathe([[.1,.84],[.04,.9],[.025,1.05]],10,{c:ne(sn,.9)});let e=(n,s=24)=>Array.from({length:s+1},(r,a)=>{let o=a*Math.PI*2/s;return[Math.cos(o)*n,Math.sin(o)*n,0]});[[0,0,0,.5],[Math.PI/2,0,0,.5],[0,Math.PI/2,0,.5],[.5,.4,.41,.43],[1.3,.4,.41,.36]].forEach(([n,s,r,a])=>i.gloss(we(i.m,0,1.6,0,n,s,r)).tube(e(a),.016,6,ne(sn))),i.gloss(we(i.m,0,1.6,0,0,0,.41)).tube([[0,-.6,0],[0,.6,0]],.01,6,ne(sn,.9),!0),i.gloss().ball([0,1.6,0],.11,.11,.11,14,8,ne("#2a52b8"))},fountain(i){let t=i.clay();t.lathe([[0,0],[1.12,0],[1.15,.05],[1.15,.36],[1.19,.4],[1.19,.47],[1.02,.47],[1,.3]],32,{c:yi(ke,.47)}),i.gloss().lathe([[1,.38],[0,.38]],32,{c:(e,n)=>ne("#2f6f8f",n[0]>.5?.75:1)}),t.lathe([[.2,.3],[.2,.44],[.13,.5],[.1,.9],[.14,.98],[.34,1.08],[.56,1.2],[.58,1.25],[.5,1.25],[.46,1.19]],24,{c:yi(ke,1.25)}),i.gloss().lathe([[.46,1.21],[0,1.21]],24,{c:ne("#2f6f8f",1.05)}),t.lathe([[.07,1.19],[.05,1.5],[.09,1.54],[.09,1.58],[.001,1.72]],12,{c:yi(ke,1.7,1.05)});for(let e=0;e<4;e++){let n=e*Math.PI/2+.4;i.gloss().tube([[Math.cos(n)*.5,1.2,Math.sin(n)*.5],[Math.cos(n)*.62,.95,Math.sin(n)*.62],[Math.cos(n)*.68,.4,Math.sin(n)*.68]],s=>.012+.01*s,5,ne("#9fc4d8",1.1))}},easel(i){let t=i.clay(),e=Bt(Xs,.9);rn(t,[[-.26,0,.14],[-.03,1.72,-.04]],.02,Xs,.9),rn(t,[[.26,0,.14],[.03,1.72,-.04]],.02,Xs,.9),rn(t,[[0,0,-.26],[0,1.72,-.04]],.02,Xs,.8);let n=i.clay(we(i.m,0,.72,.1,0,-.13));n.box([-.3,-.03,-.01],[.3,0,.07],()=>e),n.box([-.27,0,0],[.27,.7,.03],r=>Bt("#efe7d2",r[2]>0?1.1:.6));let s=i.flat(we(i.m,0,.72,.1,0,-.13));[[-.12,.45,.1,"#2a52b8"],[.07,.38,.13,"#b23a24"],[-.02,.2,.09,"#e8b832"],[.13,.55,.06,"#3f8f5a"]].forEach(([r,a,o,c])=>s.ball([r,a,.031],o,o*.8,.002,12,3,_e(de(c),.9)))},bonsai(i){let t=i.clay();vi(t,.3,.7,"#3a2a22"),t.box([-.2,.7,-.13],[.2,.74,.13],ye("#1c2a4a",.8)),t.box([-.18,.74,-.11],[.18,.83,.11],ye("#26386a")),t.box([-.16,.825,-.09],[.16,.835,.09],()=>Bt(Oc)),rn(t,[[-.04,.83,0],[-.08,.98,.02],[.03,1.1,-.02],[.1,1.22,.02],[.04,1.34,0]],e=>.035-.02*e,"#4a3626",.8),rn(t,[[0,1.06,0],[-.16,1.14,.04]],.014,"#4a3626",.8),[[.05,1.38,0,.19,.07],[-.2,1.17,.05,.14,.055],[.2,1.22,.02,.13,.05],[0,1.47,-.02,.11,.05]].forEach(([e,n,s,r,a],o)=>t.ball([e,n,s],r,a,r*.85,12,6,Bt(We[o%2],.85)))},column(i){let t=i.clay();t.box([-.24,0,-.24],[.24,.09,.24],ye(ke,.9)),t.lathe([[.22,.09],[.24,.13],[.2,.18],[.21,.21],[.17,.25]],16,{c:yi(ke,.3,1.1)}),t.lathe([[.165,.25],[.15,1.05],[.15,1.24]],16,{c:(e,n,s)=>Bt(ke,(.7+.35*n[1])*(Math.cos(s*16)>.2?1:.8))}),t.lathe([[.15,1.24],[.08,1.3],[0,1.26]],16,{c:Bt(ke,.8)}),i.clay(we(i.m,.16,.13,.2,.5,0,1.4)).lathe([[0,0],[.13,0],[.13,.22],[0,.22]],12,{c:(e,n,s)=>Bt(ke,Math.cos(s*16)>.2?.9:.72)})},lilies(i){let t=i.clay();t.lathe([[0,0],[.16,0],[.16,.05],[.08,.1],[.07,.4],[.2,.5],[.36,.6],[.37,.64],[.32,.64],[.3,.6]],20,{c:yi(Ko,.64)}),i.gloss().lathe([[.3,.61],[0,.61]],20,{c:ne("#3f7a7a")}),[[.12,.08,.1],[-.13,.02,.09],[0,-.15,.1],[-.02,.14,.07],[.17,-.1,.06]].forEach(([e,n,s])=>t.lathe([[s,.618],[0,.622]],10,{x:e,z:n,a0:.5,a1:Math.PI*2-.1,c:Bt(We[1],.9)})),[[.12,.08],[-.13,.02],[0,-.15]].forEach(([e,n],s)=>{t.ball([e,.645,n],.045,.03,.045,8,4,Bt(s===1?"#f2e6cc":"#d98aa0",1.1)),t.ball([e,.665,n],.018,.018,.018,6,3,Bt("#e8b832",1.1))})},postercol(i){let t=i.clay(),e=["#b23a24","#e6d8b8","#26386a","#e8b832","#3f6b5a","#e6d8b8","#7a3f8c","#c9781c"];t.lathe([[0,0],[.3,0],[.3,.2],[.27,.24]],18,{c:yi("#1f3d33",.24,1.2)}),t.lathe([[.265,.24],[.265,1.5]],24,{c:(n,s,r)=>{let a=Math.floor(r/(Math.PI*2)*8+.001)%8,o=r/(Math.PI*2)*8%1;return Bt(o<.08||o>.92?"#1f3d33":e[a],.9)}});for(let n=0;n<4;n++)t.lathe([[.267,.86-.012],[.267,.86+.012]],24,{c:Bt("#1f3d33",.9)});t.lathe([[.265,1.5],[.31,1.53],[.31,1.58],[.24,1.64],[.12,1.8],[.03,1.86],[.03,1.94],[.001,1.98]],18,{c:yi("#1f3d33",1.98,.9)})},sunflowers(i){let t=ii(i.seed),e=i.clay();vi(e,.3,.7,"#e6d8b8"),e.lathe([[0,.7],[.08,.7],[.13,.8],[.13,.92],[.09,1],[.1,1.03],[.08,1.03]],14,{c:(n,s)=>Bt(s[1]<.86?"#c9781c":"#e8c060",.95)});for(let n=0;n<7;n++){let s=n*.9+t()*.3,r=.1+n%3*.06,a=1.22+n%4*.1,o=Math.cos(s)*r,c=Math.sin(s)*r;rn(e,[[o*.3,1,c*.3],[o,a,c]],.008,We[0],.7);let l=we(i.m,o,a,c,-s+Math.PI/2,-.5-t()*.4);i.clay(l).ball([0,0,0],.095,.095,.012,12,4,Bt(n%3?"#e8b832":"#d99a1c",1.1)),i.clay(l).ball([0,0,.012],.045,.045,.02,8,4,Bt("#4a2f1e"))}for(let n=0;n<4;n++)ls(i,1.08,n*1.6+.4,.2,.2,.1,We[0],.8,.04)},spheres(i){i.clay().box([-.3,0,-.3],[.3,.08,.3],ye("#23252b"));let t=i.gloss();[[-.06,.3,-.04,.22],[.16,.2,.14,.12],[-.16,.16,.17,.08],[.06,.62,-.02,.11],[.2,.13,-.16,.05]].forEach(([e,n,s,r],a)=>t.ball([e,n,s],r,r,r,16,10,ne(a===3?"#e8c060":"#d4a93c",1.05)))},books(i){let t=ii(i.seed),e=["#8a2a19","#26386a","#3f6b5a","#c9781c","#7a3f8c","#1c2a4a","#b23a24","#e6d8b8"],n=0;for(let s=0;s<9;s++){let r=.07+t()*.05,a=.2-s*.008+t()*.03,o=.15-s*.004+t()*.02,c=i.clay(we(i.m,(t()-.5)*.04,n,(t()-.5)*.04,(t()-.5)*.9));c.box([-a,0,-o],[a,r,o],ye(e[s%e.length])),c.box([-a+.012,.012,-o+.01],[a+.004,r-.012,o+.004],ye("#efe7d2",.9)),n+=r}i.gloss().lathe([[0,n],[.05,n],[.03,n+.02],[.012,n+.05],[.012,n+.13],[.03,n+.15],[.03,n+.17]],10,{c:ne(sn)}),i.flat().ball([0,n+.21,0],.014,.035,.014,6,4,_e(de("#ffd98a"),1.3))},planet(i){i.gloss().lathe([[0,0],[.2,0],[.2,.03],[.04,.07],[.02,.14],[.02,.92],[.05,.96]],12,{c:ne(sn,.9)});let t=["#c9a36a","#e0c08a","#b5834a","#e6d0a0","#c9a36a","#a87a48","#e0c08a"],e=we(i.m,0,1.2,0,.4,.42);i.clay(e).lathe(Array.from({length:15},(s,r)=>{let a=-Math.PI/2+r*Math.PI/14;return[Math.cos(a)*.23+1e-4,Math.sin(a)*.23]}),20,{c:s=>Bt(t[Math.floor(s/2)%t.length],.95)});let n=i.clay(e);n.lathe([[.3,.004],[.44,.004]],28,{c:s=>Bt(s?"#d8c8a0":"#a89878",.9)}),n.lathe([[.3,-.004],[.44,-.004]],28,{flip:!0,c:Bt("#a89878",.7)})},branch(i){let t=ii(i.seed);vi(i.clay(),.3,.6,"#efe7d2"),i.gloss().lathe([[0,.6],[.09,.6],[.14,.72],[.12,.9],[.05,1.04],[.04,1.14],[.055,1.16],[.04,1.16]],14,{c:ne("#17181c",1.4)});let e=i.clay(),n=i.gloss();for(let s=0;s<4;s++){let r=s*1.7+t(),a=Math.cos(r),o=Math.sin(r),c=[a*.06,1.42,o*.06],l=[a*.2,1.68+t()*.1,o*.2],h=[a*.3+(t()-.5)*.1,1.95+t()*.12,o*.3];rn(e,[[0,1.12,0],c,l,h],f=>.012-.007*f,"#2a211b",.8);let u=[l[0]-o*.14,l[1]+.16,l[2]+a*.14];rn(e,[l,u],.005,"#2a211b",.8);for(let f of[h,u,[(l[0]+h[0])/2,(l[1]+h[1])/2,(l[2]+h[2])/2]])for(let d=0;d<2;d++)n.ball([f[0]+(t()-.5)*.04,f[1]+(t()-.5)*.04,f[2]+(t()-.5)*.04],.017,.017,.017,6,4,ne("#b2241c",1.1))}},monstera(i){let t=ii(i.seed),e=i.clay();qs(e,.25,.44,"#efe7d2");for(let n=0;n<8;n++){let s=n*.85+t()*.3,r=.16+n%3*.1,a=.85+n%4*.2+t()*.08,o=Math.cos(s)*r,c=-Math.sin(s)*r;rn(e,[[o*.2,.42,c*.2],[o*.7,a*.7+.1,c*.7],[o,a,c]],.011,We[0],.7);let l=we(i.m,o,a,c,s,.3*(t()-.5),.1+t()*.3);i.clay(l).ball([.19,0,0],.23,.012,.19,10,4,Bt(We[n%2],.7+.35*t())),i.clay(l).tube([[0,.012,0],[.4,.012,0]],.006,4,Bt(We[2],.9))}},candles(i){let t=i.gloss();t.lathe([[0,0],[.2,0],[.2,.03],[.09,.07],[.03,.12],[.022,.5],[.05,.55],[.022,.6],[.022,1.15],[.045,1.2],[.02,1.25],[.02,1.36],[.05,1.38],[.05,1.4]],12,{c:(n,s)=>ne(sn,.7+.3*s[1])});let e=(n,s,r)=>{t.lathe([[.016,r-.04],[.045,r],[.045,r+.015]],10,{x:n,z:s,c:ne(sn)}),i.clay().lathe([[.02,r],[.02,r+.2],[0,r+.2]],8,{x:n,z:s,c:Bt("#efe7d2",1.05)}),i.flat().ball([n,r+.245,s],.013,.036,.013,6,4,_e(de("#ffd98a"),1.35))};e(0,0,1.4);for(let n=0;n<4;n++){let s=n*Math.PI/2+.3,r=Math.cos(s),a=Math.sin(s);t.tube([[0,1.1,0],[r*.12,1.04,a*.12],[r*.22,1.1,a*.22],[r*.24,1.24,a*.24]],.012,6,ne(sn)),e(r*.24,a*.24,1.27)}Vs(i.light(),0,0,.004,[[0,[.2,.15,.07]],[.5,[.1,.07,.03]],[1,[0,0,0]]],18)},blocks(i){i.clay(we(i.m,0,0,0,.3)).box([-.22,0,-.22],[.22,.44,.22],ye("#b23a24",1.05)),i.clay(we(i.m,.03,.44,-.02,-.25)).box([-.16,0,-.16],[.16,.32,.16],ye("#e8b832",1.05)),i.clay(we(i.m,-.03,.76,.02,.7)).box([-.11,0,-.11],[.11,.22,.11],ye("#2a52b8",1.05)),i.clay(we(i.m,.02,.98,0,.1)).box([-.2,0,-.03],[.2,.025,.03],ye("#17181c")),i.clay(we(i.m,0,1.005,0,.5)).box([-.06,0,-.06],[.06,.12,.06],ye("#efe7d2",1.05))},mobile(i){let t=i.gloss(),e=ne("#17181c",1.3);for(let s=0;s<3;s++){let r=s*2.094+.3;t.tube([[Math.cos(r)*.26,0,Math.sin(r)*.26],[Math.cos(r)*.05,.6,Math.sin(r)*.05],[0,1.1,0]],.014,6,e,!0)}t.tube([[0,1.1,0],[.02,1.5,0],[-.1,1.86,.02]],.01,6,e);let n=(s,r)=>{t.tube(s,.006,5,e);for(let[a,o,c,l,h,u]of r){let f=i.clay(we(i.m,a,o,c,u,0,.25));f.lathe([[0,.004],[l,.004]],12,{flip:!0,c:Bt(h,1.05)}),f.lathe([[0,-.004],[l,-.004]],12,{c:Bt(h,.6)})}};n([[-.1,1.86,.02],[.12,1.92,-.1],[.3,1.8,-.22]],[[.3,1.79,-.22,.1,"#b23a24",.3]]),n([[-.1,1.86,.02],[-.24,1.8,.14],[-.32,1.62,.2]],[[-.32,1.61,.2,.075,"#e8b832",1.2]]),n([[-.24,1.8,.14],[-.1,1.66,.26],[.06,1.5,.3]],[[.06,1.49,.3,.06,"#2a52b8",2],[-.1,1.65,.26,.04,"#17181c",.8]])},camera(i){let t=i.clay();for(let s=0;s<3;s++){let r=s*2.094+Math.PI/2;rn(t,[[Math.cos(r)*.3,0,Math.sin(r)*.3],[Math.cos(r)*.03,1.18,Math.sin(r)*.03]],.018,Xs,.9)}i.gloss().lathe([[.06,1.16],[.06,1.22]],10,{c:ne(sn,.9)});let e=i.clay(we(i.m,0,1.22,0,.5));e.box([-.09,0,-.16],[.09,.26,.16],ye("#23252b",1.3)),e.box([-.095,.02,-.165],[.095,.035,.165],ye("#4a2f1e")),e.box([-.095,.225,-.165],[.095,.24,.165],ye("#4a2f1e"));let n=i.gloss(we(i.m,0,1.22,0,.5,Math.PI/2));n.lathe([[.05,.16],[.05,.25],[.062,.25],[.062,.27],[.04,.27]],12,{y:0,z:-.13,c:ne(sn)}),n.lathe([[.04,.262],[0,.262]],12,{z:-.13,c:ne("#1c2a4a",1.2)});for(let[s,r]of[[-.09,.36],[.1,.36]])i.clay(we(i.m,0,1.22,0,.5,0,Math.PI/2)).lathe([[0,-.02],[.105,-.02],[.105,.02],[0,.02]],14,{x:r,y:0,z:s,c:Bt("#23252b",1.4)});i.gloss(we(i.m,0,1.22,0,.5)).tube([[.09,.12,.05],[.14,.12,.05],[.14,.06,.05]],.008,5,ne(sn))},obelisk(i){let t=i.clay(),e=Math.PI/4;t.box([-.24,0,-.24],[.24,.14,.24],ye("#c9a36a",.85)),t.lathe([[.235,.14],[.13,1.62]],4,{a0:e,a1:e+Math.PI*2,c:(n,s,r)=>Bt("#d8b47a",(.7+.25*s[1])*(Math.cos(r-1.2)>0?1.1:.8))}),i.gloss().lathe([[.13,1.62],[.001,1.84]],4,{a0:e,a1:e+Math.PI*2,c:ne("#d4a93c",1.1)});for(let n=0;n<4;n++)i.flat(we(i.m,0,0,0,n*Math.PI/2)).box([-.02,.5+n*.07,.164-(.5+n*.07)*.05],[.02,.9+n*.05,.166-(.5+n*.07)*.05],()=>_e(de("#8a6a3a"),.9))}},Yx={bench:[.84,.39],slab:[.84,.39],settee:[.9,.42],console:[.76,.3],plinths:[.75,.28],bigpalm:[.9,.9],armillary:[.78,.78],fountain:[1.45,1.45]};function Qo(i,t,e,n=1,s=!0){let r=qx[e.m];if(!r)return;let a=c=>l=>{let h=l||t,u=new Proxy({},{get:(f,d)=>d==="m"?h:(...x)=>{let g=i.geo(c,h),p=g[d](...x);return p===g?u:p}});return u},o={m:t,t:e.t||{},seed:n,clay:a("clay"),gloss:a("gloss"),flat:a("flat"),light:a("light")};if(s){let[c,l]=Yx[e.m]||[.42,.42];Vs(i.geo("shade",t),0,0,.003,[[0,Vn("#3b2a1c",.55)],[1,[1,1,1]]],14,c,l)}r(o)}var wf=(i,t,e,n=0)=>(i?i.clone():new Jt).multiply(new Jt().makeRotationY(n).setPosition(t,0,e)),Zx={runner(i,t,e,n){let s=Math.min(e-Math.abs(i),n-Math.abs(t));if(s<.05)return"c";if(s<.17)return"b";if(s<.21)return"c";let r=Math.abs(((i/.36+.5)%1+1)%1-.5),a=Math.abs(((t/.36+.5)%1+1)%1-.5);return r+a<.17?"b":"a"},kilim(i,t,e,n){if(Math.min(e-Math.abs(i),n-Math.abs(t))<.06)return"c";let r=Math.abs((i/.5%1+1)%1-.5)*2,a=Math.floor((t+n+.2*r)/.26);return["a","b","c","b","d","b","e","b"][(a%8+8)%8]},persian(i,t,e,n){let s=Math.abs(i),r=Math.abs(t),a=Math.min(e-s,n-r);if(a<.05)return"d";if(a<.3){let u=Math.abs(((i+t)/.24%1+1)%1-.5),f=Math.abs(((i-t)/.24%1+1)%1-.5);return u<.13&&f<.13?"b":"c"}if(a<.35)return"d";let o=s/(e*.62)+r/(n*.52);if(o<.3)return"b";if(o<.5)return"c";if(o<.68)return"d";if(o<.76)return"b";let c=(e-.35-s)/(e*.5)+(n-.35-r)/(n*.34);if(c<.45)return"c";if(c<.54)return"d";let l=Math.abs(((i/.3+.5)%1+1)%1-.5),h=Math.abs(((t/.3+.5)%1+1)%1-.5);return l+h<.12?"d":"a"}},Tf=(i,t)=>i.m==="runner"?[.62,pn((t-3.4)/2,1.2,2.7)]:[1.05,pn((t-3.6)/2,1.2,1.95)];function Ef(i,t,e,n,s,r,a,o=.004,c=.82){let l=Zx[e.m];if(!l)return;let h=i.geo("rug",t),u=.04,f={};for(let g of Object.keys(e.t||{}))f[g]=_e(de(e.t[g]),c);let d=Math.round(2*r/u),x=Math.round(2*a/u);for(let g=0;g<x;g++){let p=-a+g*u,m=p+u/2,v=0,M=l(-r+u/2,m,r,a);for(let S=1;S<=d;S++){let T=S<d?l(-r+(S+.5)*u,m,r,a):null;if(T===M)continue;let E=-r+v*u,_=-r+S*u;h.quad([n+E,o,s+p+u],[n+_,o,s+p+u],[n+_,o,s+p],[n+E,o,s+p],{c:f[M]||[1,1,1],face:Pe}),v=S,M=T}}for(let g of[-1,1])h.quad([n-r,o-.001,s+g*a+(g>0?.07:0)],[n+r,o-.001,s+g*a+(g>0?.07:0)],[n+r,o-.001,s+g*a-(g<0?.07:0)],[n-r,o-.001,s+g*a-(g<0?.07:0)],{c:_e(de("#e6d8b8"),.7),face:Pe})}var Af=1.8,Rf=.8,Wr=.05,Ys={hw:1.1,end:1.5,up:.2},Cf=de("#3b2a1c"),Mi={w:.4,h:.4*128/384,y:1.22,gap:.14},Jx=ut.titleW*480/640,jo=(i,t,e)=>i.map((n,s)=>_e(de(n),t[s]*e)),$x=[{bucket:"clay",profile:[[0,.012],[0,.03],[.012,.034],[.048,.034],[.06,.028],[.06,0]],cols:jo(["#2b241f","#2b241f","#2b241f","#2b241f","#2b241f"],[.7,1.2,1,.9,.6],Hn)},{bucket:"clay",profile:[[0,.012],[0,.026],[.014,.04],[.036,.046],[.07,.04],[.084,.03],[.092,.022],[.092,0]],cols:jo(["#5a3a20","#7d5230","#6b4426","#7d5230","#6b4426","#5a3a20","#5a3a20"],[.6,1.12,1,1.05,.92,.8,.6],Hn)},{bucket:"gloss",profile:[[0,.012],[0,.024],[.012,.034],[.03,.03],[.045,.05],[.075,.058],[.095,.046],[.105,.03],[.105,0]],cols:jo(["#aeb3bb","#e3e5e8","#aeb3bb","#c9ccd2","#e3e5e8","#c9ccd2","#aeb3bb","#aeb3bb"],[.6,1.1,.8,1,1.08,.95,.85,.6],_i)},{bucket:"gloss",profile:[[0,.012],[0,.03],[.016,.044],[.034,.038],[.05,.066],[.082,.078],[.104,.066],[.118,.046],[.128,.03],[.128,0]],cols:jo(["#b8872a","#f0c95a","#b8872a","#d9a938","#f0c95a","#d9a938","#d9a938","#b8872a","#b8872a"],[.6,1.1,.78,1,1.1,1,.9,.8,.6],_i)}];function Bc(i,t,e,n,s,r,a=5){let[o,c,l,h]=e,[u,f,d,x]=n,g=[[l,h,d,x],[o,h,u,x],[o,c,u,f],[l,c,d,f]],p=s.map(([m,v])=>{let M=[];return g.forEach(([S,T,E,_],b)=>{for(let L=0;L<=a;L++){let I=(b+L/a)*Math.PI/2,D=S+Math.cos(I)*m*E,R=T+Math.sin(I)*m*_;M.push({p:[D,R,t],c:r(v,pn((R-c)/(h-c),0,1))})}}),M.push(M[0]),M});i.net(p,{face:[0,0,1]})}function Kx(i,t,e,n,s,r){let a=(l,h)=>[l,t,-h],o=[0,-1,0],c=[s,s,r,r];i.quad(a(e[0],e[1]),a(e[2],e[1]),a(n[2],n[1]),a(n[0],n[1]),{c,face:o}),i.quad(a(e[2],e[1]),a(e[2],e[3]),a(n[2],n[3]),a(n[2],n[1]),{c,face:o}),i.quad(a(e[2],e[3]),a(e[0],e[3]),a(n[0],n[3]),a(n[2],n[3]),{c,face:o}),i.quad(a(e[0],e[3]),a(e[0],e[1]),a(n[0],n[1]),a(n[0],n[3]),{c,face:o})}function If(i,t,e,n){let{r0:s}=i,{r1:r,L:a,hw:o,psi:c}=t,l=qo(c),h=de(t.color),u=R=>is([[0,.52],[.5,.7],[1.4,.93],[2.2,1],[3.6,.96],[ut.rail,.84]],R),f=(R,U)=>1-.16*Mn(1-Math.min(R,U-R)/.9),d=[0,.5,1.4,2.2,3.6,ut.rail],x={L:[[-o,0,-s],[0,0,-1],a,[1,0,0]],R:[[o,0,-s],[0,0,-1],a,[-1,0,0]],E:[[-o,0,-r],[1,0,0],2*o,[0,0,1]],D:[[-o,0,-s],[1,0,0],2*o,[0,0,-1]]};for(let R of["L","R","E"]){let[U,C,k,G]=x[R];e.geo("wall",l).grid(U,C,Pe,zi(0,k,1),d,(z,j)=>({c:Yt(h,u(j)*f(z,k)),uv:[z/De,j/De]}),G)}Yo(e.geo("wall",l),{d:s,x0:-o,x1:o,y1:ut.rail,face:-1,col:(R,U)=>Yt(h,u(U)*f(R+o,2*o)*.94)}),Jo(e.geo("wall",l),{d:s,w:.2,proud:.035,face:-1,col:(R,U)=>Yt(Xt.trim,.8+.1*Mn(U/4.4))});let g=(R,U,C,k)=>rs(e.geo("flat",l),R,U,C,k,0,.14,.02,Yt(Cf,.9),Yt(Cf,1.25));for(let R of["L","R","E"])g(x[R][0],x[R][1],x[R][2],x[R][3]);if(g([-o,0,-s],[1,0,0],o-jt-.2,[0,0,-1]),g([jt+.2,0,-s],[1,0,0],o-jt-.2,[0,0,-1]),t.fin==="panel"){let R=de("#e6d8b8"),U=.86;for(let C of["L","R","E"]){let[k,G,z,j]=x[C],W=e.geo("flat",l);rs(W,k,G,z,j,.14,U,.012,Yt(R,.72),Yt(R,.86)),rs(W,k,G,z,j,U,U+.05,.03,Yt(R,.8),Yt(R,.98));let K=Math.max(1,Math.round(z/.95)),et=z/K;for(let Z=0;Z<K;Z++)rs(W,[k[0]+G[0]*(Z*et+.09),0,k[2]+G[2]*(Z*et+.09)],G,et-.18,j,.25,U-.1,.024,Yt(R,.8),Yt(R,.95))}}else if(t.fin==="stripe"){let R=[.74,.74,.74],U=.16;for(let C of["L","R","E"]){let[k,G,z,j]=x[C],W=e.geo("shade",l),K=Math.max(1,Math.round(z/(U*2))),et=z/K;for(let Z=0;Z<K;Z++){let ct=Z*et+et*.25,X=ct+et*.5,st=(rt,dt)=>[k[0]+G[0]*rt+j[0]*.003,dt,k[2]+G[2]*rt+j[2]*.003];W.quad(st(ct,.14),st(X,.14),st(X,ut.rail),st(ct,ut.rail),{c:R,face:j})}}}let p=[[0,ut.rail,.55],[Wr,ut.rail,.55],[Wr,ut.rail,.93],[Wr,ut.rail+.1,.96]];for(let R=0;R<=7;R++){let U=R/7*Math.PI/2;p.push([Wr+Rf*(1-Math.cos(U)),ut.rail+.1+(ut.galH-ut.rail-.1)*Math.sin(U),.9+.06*Math.sin(U*2)-.06*Mn(R/7)])}for(let R of["L","R","E","D"]){let[U,C,k,G]=x[R],z=p.map(([j,W,K])=>[j,k-j].map(et=>({p:[U[0]+C[0]*et+G[0]*j,W,U[2]+C[2]*et+G[2]*j],c:Yt(Xt.trim,K)})));e.geo("flat",l).net(z,{face:[0,-1,0]})}let m=Wr+Rf,v=[-(o-m),s+m,o-m,r-m],M=[-Ys.hw,s+Ys.end,Ys.hw,r-Ys.end],S=ut.galH,T=ut.galH+Ys.up;Kx(e.geo("flat",l),S,v,M,Yt(Xt.trim,.84),Yt(Xt.trim,.97));{let R=e.geo("flat",l),U=[Yt(Xt.warm,.9),Yt(Xt.warm,.9),Yt(Xt.warm,1),Yt(Xt.warm,1)],C=(G,z,j)=>[G,j,-z];R.quad(C(M[0],M[1],S),C(M[0],M[3],S),C(M[0],M[3],T),C(M[0],M[1],T),{c:U,face:[1,0,0]}),R.quad(C(M[2],M[1],S),C(M[2],M[3],S),C(M[2],M[3],T),C(M[2],M[1],T),{c:U,face:[-1,0,0]}),R.quad(C(M[0],M[1],S),C(M[2],M[1],S),C(M[2],M[1],T),C(M[0],M[1],T),{c:U,face:[0,0,-1]}),R.quad(C(M[0],M[3],S),C(M[2],M[3],S),C(M[2],M[3],T),C(M[0],M[3],T),{c:U,face:[0,0,1]});let k=Math.max(2,Math.round((M[3]-M[1])/Ys.hw));e.geo("glow",l).quad(C(M[0],M[1],T),C(M[2],M[1],T),C(M[2],M[3],T),C(M[0],M[3],T),{uv:[[0,0],[2,0],[2,k],[0,k]],c:Xt.white,face:[0,-1,0]})}let E=R=>is([[0,1],[1.4,.97],[1.9,.9],[o,.74]],Math.abs(R)),_=R=>1-.2*Mn(1-Math.min(R-s,r-R)/1),b=[-o,-1.9,-jt,0,jt,1.9,o],L={walnut:[.5,.36,.3],bleach:[1.3,1.24,1.12]}[t.floor];if(t.floor==="stone")e.geo("stone",l).net(zi(s,r,1.2).map(R=>b.map(U=>({p:[U,0,-R],uv:[U/ni,R/ni],c:Yt(Xt.white,E(U)*_(R)*.98)}))),{face:Pe});else if(t.floor==="check"){let U=2*o/6,C=e.geo("stone",l),k=Math.max(1,Math.round(a/U)),G=a/k;for(let z=0;z<k;z++)for(let j=0;j<6;j++){let W=-o+j*U,K=s+z*G,et=(j+z)%2?.42:1.04,Z=(ct,X)=>({p:[ct,0,-X],uv:[ct/ni*.5,X/ni*.5],c:Yt(Xt.white,E(ct)*_(X)*et)});C.net([[Z(W,K),Z(W+U,K)],[Z(W,K+G),Z(W+U,K+G)]],{face:Pe})}}else e.geo("oak",l).net(zi(s,r,1.2).map(R=>b.map(U=>({p:[U,0,-R],uv:[(U+R)*.7071/Af,(R-U)*.7071/Af],c:L?L.map(C=>C*Math.pow(E(U)*_(R),2.2)):Yt(Xt.white,E(U)*_(R))}))),{face:Pe});{let R=e.geo("shade",l),U=Vn("#3b2a1c",.7),C=.002;R.quad([-jt,C,-(s-.05)],[jt,C,-(s-.05)],[jt,C,-(s+.05)],[-jt,C,-(s+.05)],{c:U,face:Pe})}for(let R of t.items)t_(e,R,h,n);let I=i.fx&&i.fx.room===t.id&&n.fx?i.fx.slot:null,D=R=>n.fx&&(i.deco===t.id||I===R)?n.fx(R):e;for(let R of t.pieces||[])Qo(D(R.slot),wf(l,R.lx,-R.d,R.ry),R.p,R.seed);if(t.rug){let[R,U]=Tf(t.rug,a);Ef(D("rug"),l,t.rug,0,-(s+a/2),R,U)}{let R=t.x,U=t.title,C=Rc(U.yaw),k=[Math.sin(U.yaw),0,Math.cos(U.yaw)],G=.2126*h[0]+.7152*h[1]+.0722*h[2],z=R.first?["Every great artist started somewhere"]:[R.who&&R.who!==(R.long||R.name)?R.who:null,R.when],[j,W,K,et]=n.sheets.title.add(xf(R.long||R.name,z,"#ffffff",t.font)),Z=G>.24?Xt.navy:Xt.parch,ct=U.w,X=Jx,st=(rt,dt)=>[U.pos[0]+C[0]*rt+k[0]*.004,U.pos[1]+dt,U.pos[2]+C[2]*rt+k[2]*.004];e.geo("title").quad(st(-ct/2,-X/2),st(ct/2,-X/2),st(ct/2,X/2),st(-ct/2,X/2),{uv:[[j,W],[K,W],[K,et],[j,et]],c:Z,face:k})}}var kc=i=>new Jt().makeBasis(new q(...i.right),new q(0,1,0),new q(...i.nrm)).setPosition(i.pos[0],i.pos[1],i.pos[2]),Qx=[1,0,0],tl=[0,0,1],jx=[0,0,0];function t_(i,t,e,n){let s=kc(t),r=Math.max(0,t.stars),a=$x[r],o=!!t.d,c=t.w/2,l=t.h/2,h=t.ow/2,u=t.oh/2,f=a.profile[0][1];if(i.geo(a.bucket,s).frame(jx,Qx,Pe,tl,t.w,t.h,a.profile,k=>a.cols[k]),o){let[k,G,z,j]=n.atlas.rects[t.src],W=Yt(Xt.white,.93),K=Xt.white;i.geo("paint",s).quad([-c,-l,f],[c,-l,f],[c,l,f],[-c,l,f],{uv:[[k,1-j],[z,1-j],[z,1-G],[k,1-G]],c:[W,W,K,K],face:tl})}else{let k=Yt(e,.6),G=Yt(e,.46);i.geo("wall",s).quad([-c,-l,f],[c,-l,f],[c,l,f],[-c,l,f],{uv:[[0,0],[t.w/De,0],[t.w/De,t.h/De],[0,t.h/De]],c:[k,k,G,G],face:tl})}let d=u,x=pn(t.w*.5,.3,.9),g=d+.13,p=.2,m=_e(Xt.brass,_i*(o?1:.4)),v=i.geo("gloss",s);if(v.ball([0,d+.2,.004],.032,.032,.01,10,4,m),v.tube([[0,d+.2,.006],[0,d+.238,.09],[0,d+.215,.165],[0,g+.012,p]],.009,6,m),v.tube([[-x/2,g,p],[x/2,g,p]],.021,8,m,!0),o){let k=_e(Xt.warm,1);i.geo("flat",s).quad([-x/2+.02,g-.0215,p-.014],[x/2-.02,g-.0215,p-.014],[x/2-.02,g-.0215,p+.014],[-x/2+.02,g-.0215,p+.014],{c:k,face:[0,-1,0]}),Bc(i.geo("light",s),.004,[-h,-u,h,u],[.6,.85,.6,.34],[[0,1],[.3,.6],[.62,.24],[1,0]],(G,z)=>{let j=G*(.2+.3*z);return Sn(j,j*.92,j*.72)})}if(Bc(i.geo("shade",s),.003,[-h,-u,h,u],[.035,.12,.035,0],[[0,1],[.45,.5],[1,0]],k=>Sn(1-.42*k)),!o){t.label=null;return}let M=t.p,S=M.by?"Inspired by "+M.by:"Painted by you",[T,E,_,b]=n.sheets.label.add(gf(M.name,S,t.wing&&t.wing.font)),L=t.wall==="E"?ut.galW/2-.3:1/0,I=Math.min(h+Mi.gap+Mi.w/2,L-Mi.w/2),D=Mi.y-t.cy,R=Mi.w/2,U=Mi.h/2;t.label={x:I,y:D};let C=Yt(Xt.white,o?.98:.8);i.geo("label",s).quad([I-R,D-U,.006],[I+R,D-U,.006],[I+R,D+U,.006],[I-R,D+U,.006],{uv:[[T,E],[_,E],[_,b],[T,b]],c:C,face:tl}),Bc(i.geo("shade",s),.003,[I-R,D-U,I+R,D+U],[.012,.03,.012,0],[[0,1],[1,0]],k=>Sn(1-.38*k),3)}var Xr=i=>i.map(t=>_e(de(t),Hn)),e_=Xr(["#3b3f48","#5a3a34","#4a5340","#8a7a62","#2f3f55","#6b5a6e","#7a4a2e","#39505a"]),n_=Xr(["#2a211b","#3a2a1c","#6b6258","#15110e","#7a5a34","#b9b2a6"]),i_=Xr(["#e8c4a2","#d2a17c","#a8754f","#7a5236","#f0d2b6"]),s_=Xr(["#2a2d36","#3a3f4a","#4a4238","#1f2430","#5a5f6a"]),r_=Xr(["#8f1d2c","#2a52b8","#c9781c","#3f8f5a","#33363f"]),a_=_e(de("#1d1a18"),Hn),Pf=_e(de("#6a4a2c"),Hn),Lf=(i,t,e,n=5)=>{let s=[];for(let r=0;r<n;r++){let a=r/(n-1),o=1-a;s.push([o*o*i[0]+2*o*a*t[0]+a*a*e[0],o*o*i[1]+2*o*a*t[1]+a*a*e[1],o*o*i[2]+2*o*a*t[2]+a*a*e[2]])}return s};function zc(i,t){let e=ss(t.seed),n=T=>T[Math.floor(e()*T.length)],s=.92+e()*.14,r=.92+e()*.18,a=new Jt().makeRotationY(t.yaw).setPosition(t.x,0,t.z).multiply(new Jt().makeScale(s*r,s,s*r)),o=i.geo("clay",a),c=n(e_),l=n(n_),h=n(i_),u=n(s_),f=e(),d=e(),x=(e()-.5)*.05;for(let T of[-1,1])o.ball([T*.088,.036,-.04],.05,.036,.125,6,3,a_),o.tube([[T*.088,.06,0],[T*.09,.48,.006],[T*.094,.9,0]],E=>.06+.03*E,6,u);let g=f<.5?.8+e()*.04:f<.8?.6+e()*.06:.48+e()*.08,p=f<.5?.185:f<.8?.2:.235;o.lathe([[p-.012,g-.004],[p,g],[p+.004,g+.03],[.172,1.05],[.184,1.22],[.205,1.36],[.19,1.42],[.12,1.455],[.062,1.475]],12,{sx:1,sz:.62,c:(T,E)=>_e(c,.86+.14*Math.min(1,(E[1]-g)/.5))});for(let T of[-1,1]){let E=[T*.212,1.385,0],_,b;d<.6?(_=[T*.25,1.1,.012+x],b=[T*.238,.86,-.02+x]):d<.85?(_=[T*.275,1.08,.07],b=[T*.045,.985,.142]):(_=[T*.26,1.1,-.07],b=[-T*.05,1.17,-.185]),o.tube(Lf(E,_,b,6),L=>.054-.014*L,6,c),o.ball(b,.04,.046,.04,6,3,h)}let m=[0,1.615,-.012];o.tube([[0,1.44,.004],[0,1.54,-.004]],.05,8,h),o.ball(m,.082,.106,.095,10,6,h);let v=e(),M=e();if(v<.12)o.ball([m[0],m[1]+.012,m[2]],.09,.104,.103,10,4,n(r_),.02,1),o.ball([m[0],m[1]-.012,m[2]+.012],.086,.09,.094,10,3,l,-.2,.3);else{let T=new Jt().makeTranslation(m[0],m[1],m[2]).multiply(new Jt().makeRotationX(.5)).multiply(new Jt().makeTranslation(-m[0],-m[1],-m[2]));i.geo("clay",a.clone().multiply(T)).ball(m,.0885,.113,.102,10,5,l,-.28,1),i.geo("clay",a),M<.3&&o.ball([0,1.515,.052],.08,.125+e()*.035,.044,8,5,l)}if(e()<.18){let T=e()<.5?-1:1;o.ball([T*.25,.84,.03],.05,.13,.11,8,4,Pf),o.tube(Lf([T*.245,.95,.04],[T*.1,1.24,.2],[-T*.17,1.43,.03],7),.012,4,Pf)}i.geo("clay"),Vs(i.geo("shade"),t.x,t.z,.003,[[0,Sn(.52)],[.2*s,Sn(.64)],[.42*s,Sn(1)]],12,1,.8,t.yaw)}var el=Math.PI/180,o_=i=>pn(2*Math.atan(Math.tan(39*el)/i)/el,46,80),Nf={label:i=>[i.items.length>160?4096:2048,384,128,i.items.length,{}],plaque:i=>[2048,682,150,i.wings.length+2,{}],title:i=>[2560,640,480,i.wings.length,{mask:!0}]},Gc=22,nl=class{constructor(t,e){this.canvas=t,this.pics=e,this.atlasInfo={rects:{}};let n=this.renderer=new ko({canvas:t,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"});n.setClearColor(1775380,1),this.scene=new cr,this.scene.matrixWorldAutoUpdate=!1,this.real=new En,this.mirror=new En,this.over=new En,this.marks=new En,this.mirror.scale.y=-1,this.scene.add(this.real,this.mirror,this.over,this.marks),this.camera=new cn(60,1,.1,170),this.camera.rotation.order="YXZ";let s=document.createElement("canvas");s.width=s.height=4;let{M:r,T:a,aniso:o,setShine:c}=vf(n,Gr(s,1));this.M=r,this.T=a,this.aniso=o,this.setShine=c,this.sheets={},this.byZone=new Map,this.zoneOn=new Map,this.overlays=new Map,this.hiTex=new Map,this.gen=0,this.stamp=0,this.size={w:1,h:1,dpr:1},this.quality={ratio:1,mirror:!0},this.fov0=60,this.dirty=!0,this.cullOn=!0,this.quad=this.unitQuad();let l=new hn(new mr(.17,.235,48).rotateX(-Math.PI/2),new Cn({color:15918796,transparent:!0,opacity:0,depthWrite:!1}));l.renderOrder=5,l.visible=!1,l.matrixAutoUpdate=!1,this.ring=l,this.marks.add(l)}setAtlas(t,e){let n=this.M.paint.map;t.anisotropy=this.aniso,this.M.paint.map=t,this.M.paint.needsUpdate=!0,this.atlasInfo=e,n&&n!==t&&n.dispose(),this.dirty=!0}forget(){for(let t of this.hiTex.values())t.tex&&t.tex.dispose();this.hiTex.clear()}get maxTex(){return this.renderer.capabilities.maxTextureSize||4096}unitQuad(){let t=new _n,e=Yt([1,1,1],.93);return t.setAttribute("position",new Re([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setAttribute("uv",new Re([0,0,1,0,1,1,0,1],2)),t.setAttribute("color",new Re([...e,...e,1,1,1,1,1,1],3)),t.setIndex([0,1,2,0,2,3]),t}sizeSheets(t){for(let s of Object.keys(Nf)){let[r,a,o,c,l]=Nf[s](t),h=Math.floor(r/a),u=Math.max(1,Math.ceil(c/h))*o,f=this.sheets[s];if(f&&f.w===r&&f.h===u){f.clear();continue}f&&f.tex.dispose(),this.sheets[s]=new $o(r,u,a,o,{aniso:this.aniso,...l})}let e=this.M,n=this.sheets;e.label.map!==n.label.tex&&(e.label.map=n.label.tex,e.label.needsUpdate=!0),e.plaque.map!==n.plaque.tex&&(e.plaque.map=n.plaque.tex,e.plaque.needsUpdate=!0),e.title.alphaMap!==n.title.tex&&(e.title.alphaMap=n.title.tex,e.title.needsUpdate=!0)}clear(){for(let t of this.byZone.values())for(let e of t)e.parent.remove(e),e.userData.twin||e.geometry.dispose();this.byZone.clear(),this.zoneOn.clear();for(let t of this.overlays.values())t.mesh&&(this.over.remove(t.mesh),t.mesh.material.dispose());this.overlays.clear(),this.gen++}build(t){let e=performance.now();this.clear(),this.plan=t,this.sizeSheets(t);let n=new Map,s=a=>{let o=n.get(a);return o||n.set(a,o=new Xo(a)),o};Mf(t,s,this.sheets);for(let a of t.wings)if(If(t,a,s(a.id),{sheets:this.sheets,atlas:this.atlasInfo,fx:o=>s("fx:"+o)}),t.deco!==a.id)for(let o of a.people)zc(s(a.id),o);for(let a of t.hallPeople)zc(s("hall"),a);t.centre&&Qo(s(t.deco||t.fx&&t.fx.slot==="centre"?"fx:centre":"hall"),new Jt,t.centre.p,7);let r=0;for(let[a,o]of n){let c=[];for(let l of Object.keys(o.g)){let h=o.g[l];if(h.empty)continue;if(!this.M[l])throw new Error("no material for "+l);let u=h.build();r+=u.index.count/3;let f=new hn(u,this.M[l]);if(f.matrixAutoUpdate=!1,f.renderOrder=Uc[l].order||0,f.userData={zone:a,bucket:l},this.real.add(f),c.push(f),Uc[l].twin){let d=new hn(u,this.M[l]);d.matrixAutoUpdate=!1,d.userData={zone:a,bucket:l,twin:!0},this.mirror.add(d),c.push(d)}}this.byZone.set(a,c),this.zoneOn.set(a,!0)}return this.scene.updateMatrixWorld(!0),this.mirror.visible=this.quality.mirror,this.built={ms:Math.round(performance.now()-e),tris:r,zones:n.size,meshes:this.real.children.length+this.mirror.children.length},this.dirty=!0,this.built}resize(t,e,n){this.size={w:t,h:e,dpr:n};let s=this.renderer;s.setPixelRatio(Math.min(n||1,2)*this.quality.ratio),s.setSize(t,e,!1),this.camera.aspect=t/e,this.fov0=o_(t/e),this.camera.updateProjectionMatrix(),this.dirty=!0}setQuality(t){Object.assign(this.quality,t),this.mirror.visible=this.quality.mirror,this.setShine(this.quality.mirror?1:0),this.renderer.setPixelRatio(Math.min(this.size.dpr||1,2)*this.quality.ratio),this.renderer.setSize(this.size.w,this.size.h,!1),this.dirty=!0}place(t,e,n,s,r){let a=this.camera;a.position.set(t,ut.eye,e),a.rotation.set(s,n,0),r&&Math.abs(a.fov-r)>1e-4&&(a.fov=r,a.updateProjectionMatrix()),this.eye={x:t,z:e,yaw:n,pitch:s},this.dirty=!0}setRing(t,e,n){let s=this.ring;s.visible=n>.01,s.visible&&(s.matrix.makeTranslation(t,.006,e),s.updateMatrixWorld(!0),s.material.opacity=n),this.dirty=!0}cull(){let t=this.plan,e=this.eye;if(!t||!e)return;let n=new Map,s=()=>{for(let l of this.byZone.keys())n.set(l,!0)},r=this.camera,a=Math.tan(r.fov*el/2),o=a*r.aspect,c=Math.cos(e.pitch)-a*Math.abs(Math.sin(e.pitch));if(!this.cullOn||c<=.05)s();else{let l=Math.atan(o/c)+5*el,h=[-l,l],u=(m,v)=>{let M=ge(fn(e.x,e.z,m[0],m[2])-e.yaw),S=ge(fn(e.x,e.z,v[0],v[2])-e.yaw-M),T=Math.min(M,M+S),E=Math.max(M,M+S),_=(T+E)/2,b=Math.round(_/(Math.PI*2))*Math.PI*2;return[T-b,E-b]},f=(m,v)=>m[0]<=v[1]&&m[1]>=v[0],d=(m,v)=>[Math.max(m[0],v[0]),Math.min(m[1],v[1])],x=(m,v)=>u(Kt(m.psi,-jt,0,v),Kt(m.psi,jt,0,v)),g=null,p=!1;for(let m of t.wings){let[v,M]=$e(m.psi,e.x,e.z);if(Math.abs(v)<=m.hw+.1&&M>t.R-.4&&M<m.r1+.1){g=m,p=M>t.r0+.3;break}}if(n.set("hall",!0),g&&p){let m=d(h,x(g,t.r0));m[0]>m[1]?n.set("hall",!1):m=d(m,x(g,t.R));for(let v of t.wings)n.set(v.id,v===g||m[0]<=m[1]&&f(m,x(v,t.R)))}else for(let m of t.wings)n.set(m.id,m===g||f(h,x(m,t.R)))}for(let[l,h]of this.byZone){let u=n.get(l)!==!1;if(this.zoneOn.get(l)!==u){this.zoneOn.set(l,u);for(let f of h)f.visible=u}}}hi(t){let e=t.src,n=this.hiTex.get(e);return n||(n={tex:null,at:0},n.ready=this.pics.hi(t).then(s=>(n.tex=Gr(s,this.aniso),n.tex)),n.ready.catch(()=>{this.hiTex.delete(e)}),this.hiTex.set(e,n)),n.at=++this.stamp,n.ready}sharpen(t){let e=this.gen,n=new Map;for(let s of t)s.d&&n.size<Gc&&n.set(s.id,s);for(let[s,r]of this.overlays)n.has(s)||(r.mesh&&(this.over.remove(r.mesh),r.mesh.material.dispose(),this.dirty=!0),this.overlays.delete(s));for(let[s,r]of n){if(this.overlays.has(s)){let o=this.hiTex.get(r.src);o&&(o.at=++this.stamp);continue}let a={mesh:null};this.overlays.set(s,a),this.hi(r).then(o=>{if(this.gen!==e||this.overlays.get(s)!==a)return;let c=new hn(this.quad,new Cn({map:o,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));c.matrixAutoUpdate=!1,c.matrix.copy(kc(r)).multiply(new Jt().makeTranslation(0,0,.0128)).multiply(new Jt().makeScale(r.w,r.h,1)),this.over.add(c),c.updateMatrixWorld(!0),a.mesh=c,this.dirty=!0},()=>{})}if(this.hiTex.size>Gc+8){let s=new Set([...n.values()].map(a=>a.src)),r=[...this.hiTex].filter(([a,o])=>!s.has(a)&&o.tex).sort((a,o)=>a[1].at-o[1].at);for(let[a,o]of r.slice(0,this.hiTex.size-Gc))o.tex.dispose(),this.hiTex.delete(a)}}render(){this.cull(),this.renderer.render(this.scene,this.camera),this.dirty=!1}stats(){let t=this.renderer.info;return{calls:t.render.calls,triangles:t.render.triangles,geometries:t.memory.geometries,textures:t.memory.textures,built:this.built,zones:[...this.zoneOn].filter(([,e])=>e).map(([e])=>e)}}};var In=Math.PI/180,Xe=(i,t,e)=>Math.max(t,Math.min(e,i)),Hc=ut.archW/2,l_=ut.spring,an={lo:-52*In,hi:72*In,zoom:3.4,turn:2.7},c_=14,h_=6,u_=.2,f_=.64,d_=3.4;function p_(i,t){let e=Xe(i/2.5,.55,1),n=.42*e,s=.62*e,r=Xe(2.6+.26*i,3,6);t=Xe(t,0,Math.min(r,1.25*i/(n+s)));let a=n*(t+r)/2,o=s*r/2;a+o>i&&(r=(2*i-n*t)/(n+s),a=n*(t+r)/2,o=s*r/2);let c=Math.max(0,(i-a-o)/r);return{len:i,v0:t,vc:r,ta:n,td:s,tc:c,da:a,T:n+c+s}}function Vc(i,t){if(t<=0)return 0;if(t>=i.T)return i.len;if(t<i.ta){let n=t/i.ta;return i.v0*t+(i.vc-i.v0)*i.ta*(n*n*n-n*n*n*n/2)}if(t<i.ta+i.tc)return i.da+i.vc*(t-i.ta);let e=(i.T-t)/i.td;return i.len-i.vc*i.td*(e*e*e-e*e*e*e/2)}function Df(i,t){if(t<=0)return i.v0;if(t>=i.T)return 0;if(t<i.ta){let n=t/i.ta;return i.v0+(i.vc-i.v0)*n*n*(3-2*n)}if(t<i.ta+i.tc)return i.vc;let e=(i.T-t)/i.td;return i.vc*e*e*(3-2*e)}function Zs(i,t){let{pts:e,acc:n}=i;if(t<=0)return e[0];if(t>=i.len)return e[e.length-1];let s=0,r=n.length-1;for(;r-s>1;){let l=s+r>>1;n[l]<=t?s=l:r=l}let a=(t-n[s])/(n[r]-n[s]||1),o=e[s],c=e[r];return[o[0]+(c[0]-o[0])*a,o[1]+(c[1]-o[1])*a]}function Uf(i,t,e,n,s,r,a){let o=Math.max(1,Math.ceil(r/.008)),c=r/o,l=1/(n*n),h=2/n;for(let u=0;u<o;u++){let f=a?ge(e-i):e-i;t+=(l*f-h*t)*c,t>s?t=s:t<-s&&(t=-s),i+=t*c}return[a?ge(i):i,t]}var il=class{constructor(t,e={}){this.world=t,this.hooks=e,this.plan=null,this.el=null,this.x=0,this.z=0,this.yaw=0,this.pitch=0,this.zoom=1,this.zoomT=1,this.vy=0,this.vp=0,this.fling=!1,this.walk=null,this.hold=null,this.tele=null,this.ring={x:0,z:0,a:0,to:0,sx:NaN,sz:NaN,sa:-1},this.w=1,this.h=1,this.inset={top:0,bottom:0},this.ctx={where:"",wing:null,item:null,bay:null,canBack:!1,walking:!1},this.ptr=new Map,this.drag=null,this.pinch=null,this.hov=null,this.locked=!1,this.since=0,this.tick=0,this.last={x:NaN,z:NaN,yaw:NaN,pitch:NaN,fov:NaN},this._a={},this._aim={yaw:null,pitch:null,tau:.25,cap:an.turn}}say(t,...e){let n=this.hooks[t];return n?n(...e):void 0}setPlan(t){this.plan=t,this.bayAt=new Map;for(let e of t.bays)this.bayAt.set(this.slot(e.psi),e);this.walk=null,this.hold=null,this.tele=null,this.fling=!1,this.ctx={where:"",wing:null,item:null,bay:null,canBack:!1,walking:!1}}slot(t){let e=this.plan.N;return(Math.round(t/this.plan.step)%e+e)%e}resize(t,e){this.w=t,this.h=e,this.last.fov=NaN}tans(){let t=Math.tan(this.world.fov0*In/2)/this.zoom;return[t*this.w/this.h,t]}fovNow(){return 2*Math.atan(Math.tan(this.world.fov0*In/2)/this.zoom)/In}ray(t,e){let n=Math.sin(this.yaw),s=Math.cos(this.yaw),r=Math.sin(this.pitch),a=Math.cos(this.pitch),[o,c]=this.tans(),l=(2*t/this.w-1)*o,h=(1-2*e/this.h)*c,u=[-n*a+s*l+n*r*h,r+a*h,-s*a-n*l+s*r*h],f=Math.hypot(u[0],u[1],u[2]);return[u[0]/f,u[1]/f,u[2]/f]}stance(t){let e=Math.tan(this.world.fov0*In/2),n=e*this.w/this.h,s=Xe((this.h-this.inset.top-this.inset.bottom)/this.h,.5,1);return of(t,n*.94,e*s*.94)}pitchFor(t,e){let n=Math.tan(this.world.fov0*In/2);return Math.atan2(t.cy-ut.eye,e)-Math.atan((this.inset.bottom-this.inset.top)*n/this.h)}spaceAt(t,e,n={}){let s=this.plan,r=this.bayAt.get(this.slot(Math.atan2(-t,-e))),[a,o]=$e(r.psi,t,e);if(n.bay=r,n.lx=a,n.d=o,o<=s.R)return n.kind="hall",n.top=s.H+ut.corniceH,n;let c=Math.abs(a),l=r.wing;if(l&&o>s.r0)return c>l.hw||o>l.r1?null:(n.kind="room",n.top=ut.galH,n);let h=l?s.r0:r.kind==="entry"?s.R+ut.vest:r.kind==="rope"?s.R+d_:s.R+.4;return c>Hc||o>h?null:(n.kind="tunnel",n.top=l_+Math.sqrt(Hc*Hc-a*a),n)}cast(t,e){let n=this._a,s=e[1]<-1e-4?-t[1]/e[1]:1/0,r=Math.min(s,80);if(!this.spaceAt(t[0],t[2],n))return null;let a=0,o=n.kind,c=n.bay;for(let l=.1;;l+=.1){let h=Math.min(l,r),u=this.spaceAt(t[0]+e[0]*h,t[2]+e[2]*h,n);if(!u||t[1]+e[1]*h>u.top){let f=a,d=h;for(let v=0;v<7;v++){let M=(f+d)/2,S=this.spaceAt(t[0]+e[0]*M,t[2]+e[2]*M,n);S&&t[1]+e[1]*M<=S.top?(f=M,o=S.kind,c=S.bay):d=M}let x=t[0]+e[0]*d,g=t[1]+e[1]*d,p=t[2]+e[2]*d,m=this.spaceAt(x,p,n);return{kind:"wall",t:d,x,y:g,z:p,from:o,bay:c,roof:!!m&&g>m.top}}if(o=u.kind,c=u.bay,a=h,h>=r)break}return s>80?null:{kind:"floor",t:s,x:t[0]+e[0]*s,y:0,z:t[2]+e[2]*s,from:o,bay:c}}sees(t){let e=[this.x,this.z];return Vo(this.plan,e,[t.pos[0]+t.nrm[0]*.15,t.pos[2]+t.nrm[2]*.15])>.999}pickItem(t,e,n){let s=this.plan,r=2*this.tans()[1]/this.h,a=null;for(let o of s.wings)for(let c of o.items){let l=c.nrm,h=(t[0]-c.pos[0])*l[0]+(t[2]-c.pos[2])*l[2];if(h<.25)continue;let u=e[0]*l[0]+e[2]*l[2];if(u>-.02)continue;let f=-h/u;if(f>70)continue;let d=t[0]+e[0]*f,x=t[1]+e[1]*f,g=t[2]+e[2]*f,p=(d-c.pos[0])*c.right[0]+(g-c.pos[2])*c.right[2],m=x-c.cy,v=Math.max(1e-4,n*r*f),M=v/Math.max(.25,-u),S=Math.max((Math.abs(p)-c.ow/2)/M,(Math.abs(m)-c.oh/2)/v,0);if(c.label&&(S=Math.min(S,Math.max((Math.abs(p-c.label.x)-Mi.w/2)/M,(Math.abs(m-c.label.y)-Mi.h/2)/v,0))),S>1||a&&(S>a.miss+1e-6||S>a.miss-1e-6&&f>a.t))continue;let T=Xe(p,-c.ow/2,c.ow/2);Vo(s,[t[0],t[2]],[c.pos[0]+c.right[0]*T+l[0]*.15,c.pos[2]+c.right[2]*T+l[2]*.15])<.999||(a={it:c,miss:S,t:f})}return a&&a.it}pickPerson(t,e,n){let s=this.plan,r=2*this.tans()[1]/this.h,a=e[0]*e[0]+e[2]*e[2];if(a<1e-4)return null;let o=null;for(let c of s.people){let l=((c.x-t[0])*e[0]+(c.z-t[2])*e[2])/a;if(l<.4||l>14||o&&l>o.t)continue;let h=t[1]+e[1]*l;if(h<.1||h>1.85)continue;let u=t[0]+e[0]*l-c.x,f=t[2]+e[2]*l-c.z;Math.hypot(u,f)>.24+n*r*l||Vo(s,[t[0],t[2]],[c.x,c.z])<.999||(o={who:c,t:l})}return o}deepIn(t){return $e(t.psi,this.x,this.z)[1]>this.plan.r0+.2}pick(t,e,n=6){let s=[this.x,ut.eye,this.z],r=this.ray(t,e),a=this.pickPerson(s,r,n);if(a)return{kind:"person",who:a.who};let o=this.pickItem(s,r,n);if(o)return{kind:"item",item:o};let c=this.cast(s,r);if(!c)return null;if(c.kind!=="floor"&&!c.roof&&c.t<5){let d=this.pickItem(s,r,46);if(d)return{kind:"item",item:d}}let l=this.plan,h=c.bay,u=h.wing,f=Gs(l,this.x,this.z);if(c.kind==="floor"){if(h.kind==="rope"&&c.from==="tunnel")return{kind:"soon"};let d=c.x,x=c.z;if(!Oi(l,d,x)){let g=Bi(l,d,x);if(Math.hypot(g[0]-d,g[1]-x)>1.7)return null;d=g[0],x=g[1]}for(let g of l.people){let p=d-g.x,m=x-g.z,v=Math.hypot(p,m);if(v>=.62)continue;let M=Math.hypot(r[0],r[2])||1,S=v>.001?p/v:-r[0]/M,T=v>.001?m/v:-r[2]/M;d=g.x+S*.66,x=g.z+T*.66}if(!Oi(l,d,x)){let g=Bi(l,d,x);d=g[0],x=g[1]}return Math.hypot(d-this.x,x-this.z)<.25?null:{kind:"floor",x:d,z:x}}if(c.from==="hall"){if(c.roof||c.y>l.H+.1)return null;if(h.kind==="wing")return{kind:"room",wing:u};if(h.kind==="rope")return{kind:"soon"};if(h.kind==="entry"){let d=Kt(h.psi,0,0,l.R-1.6);return{kind:"spot",x:d[0],z:d[2],yaw:h.psi}}return this.towards(c,r)}return c.from==="tunnel"?h.kind==="wing"?f===u.id&&this.deepIn(u)?{kind:"out",wing:u}:{kind:"room",wing:u}:h.kind==="rope"?{kind:"soon"}:h.kind==="entry"&&$e(h.psi,c.x,c.z)[1]>l.R+ut.vest-.3?{kind:"door"}:this.towards(c,r):f!==u.id||!this.deepIn(u)?{kind:"room",wing:u}:c.roof||c.y>ut.rail+.15?null:$e(u.psi,c.x,c.z)[1]<l.r0+.3?{kind:"out",wing:u}:this.towards(c,r)}towards(t,e){let n=Math.hypot(e[0],e[2]);if(n<.2||t.t*n<2.1)return null;let s=this.plan,r=t.x-e[0]/n*1.5,a=t.z-e[2]/n*1.5;if(!Oi(s,r,a)){let o=Bi(s,r,a);r=o[0],a=o[1]}return Math.hypot(r-this.x,a-this.z)<.5?null:{kind:"wall",x:r,z:a,look:[t.x,ut.eye+Xe(t.y-ut.eye,-.25,.25),t.z]}}isAt(t){let e=this.x-t.pos[0],n=this.z-t.pos[2],s=e*t.nrm[0]+n*t.nrm[2],r=e*t.right[0]+n*t.right[2];return s>.3&&s<=this.stance(t).back+.5&&Math.abs(r)<Math.max(.5,t.ow*.3)&&Math.abs(ge(fn(this.x,this.z,t.pos[0],t.pos[2])-this.yaw))<.5}act(t){if(t)switch(t.kind){case"item":if(this.walk&&this.walk.item===t.item)return;if(!t.item.d){this.isAt(t.item)?this.say("empty",t.item):this.toItem(t.item);break}this.isAt(t.item)?this.say("quick",t.item):this.toItem(t.item);break;case"floor":this.goTo(t.x,t.z,{keep:!0,level:!0,ring:!0});break;case"wall":this.goTo(t.x,t.z,{point:t.look,ring:!0});break;case"room":this.toRoom(t.wing.id);break;case"out":this.toHall(t.wing);break;case"spot":this.goTo(t.x,t.z,{yaw:t.yaw});break;case"person":this.say("chat",t.who);break;case"soon":this.say("toast","Coming soon");break;case"door":this.say("leave");break}}toItem(t){if(!t)return;let e=this.stance(t);this.goTo(e.x,e.z,{item:t})}toRoom(t){let e=this.plan.wings.find(n=>n.id===t);e&&this.goTo(e.enter.x,e.enter.z,{yaw:e.psi})}toHall(t){let e=this.plan,n=t||e.wings.find(r=>r.id===this.ctx.where);if(n){let r=Kt(n.psi,0,0,e.R-2.2);this.goTo(r[0],r[2],{yaw:ge(n.psi+Math.PI)});return}let s=Kt(e.entry.psi,0,0,e.R*.45);this.goTo(s[0],s[2],{yaw:ge(e.entry.psi+Math.PI)})}viewSpot(){let t=this.plan,e=Kt(t.entry.psi,0,0,t.R*.6);return{x:e[0],z:e[2],yaw:ge(t.entry.psi+Math.PI)}}midSpot(){let t=this.plan,e=Kt(t.entry.psi,0,0,Math.max(t.R*.22,(t.block||0)+1.1));return{x:e[0],z:e[2],yaw:ge(t.entry.psi+Math.PI)}}toView(){let t=this.viewSpot();this.goTo(t.x,t.z,{yaw:t.yaw})}tourStep(t){let e=this.plan.tour;if(!e.length)return;let n=this.walk&&this.walk.item||this.ctx.item,s=this.ctx.wing,r;n?r=e[(n.index+t+e.length)%e.length]:s?r=t>0?s.items[0]:s.items[s.items.length-1]:r=t>0?e[0]:e[e.length-1],this.toItem(r)}goTo(t,e,n={}){let s=this.plan;if(!Oi(s,t,e)){let p=Bi(s,t,e);t=p[0],e=p[1]}let r=Math.hypot(t-this.x,e-this.z);this.zoomT=1,this.fling=!1,this.tele=null;let a={yaw:null,pitch:null};if(n.item){let p=n.item;a.yaw=p.yaw,a.pitch=this.pitchFor(p,Math.max(.5,(t-p.pos[0])*p.nrm[0]+(e-p.pos[2])*p.nrm[2]))}else n.point?(a.yaw=fn(t,e,n.point[0],n.point[2]),a.pitch=Xe(Math.atan2(n.point[1]-ut.eye,Math.hypot(n.point[0]-t,n.point[2]-e)),-.5,.6)):n.yaw!=null?(a.yaw=ge(n.yaw),a.pitch=n.pitch||0):n.keep?a.pitch=n.level?0:null:a.pitch=0;let o=Gs(s,t,e),c=s.wings.find(p=>p.id===o);if(c&&this.sharpenFor(c,t,e),r<.2){this.walk=null,this.ringTo(0,0,0),this.hold={yaw:a.yaw,pitch:a.pitch,tau:.22,cap:an.turn},n.done&&n.done();return}let l=rf(s,[this.x,this.z],[t,e]);if(!l){this.fadeTo(t,e,a.yaw==null?this.yaw:a.yaw,a.pitch==null?0:a.pitch,n.done);return}let h=af(l,s),u=0,f=this.walk;if(f&&f.t>0&&!f.far){let p=Df(f.prof,f.t),m=Zs(f.path,f.s),v=Zs(f.path,Math.min(f.path.len,f.s+.3)),M=Zs(h,Math.min(h.len,.3)),S=Math.hypot(v[0]-m[0],v[1]-m[1])||1,T=Math.hypot(M[0]-this.x,M[1]-this.z)||1;u=Math.max(0,p*((v[0]-m[0])*(M[0]-this.x)+(v[1]-m[1])*(M[1]-this.z))/(S*T))}let d=h.len>c_,x=d?h_+.35:h.len,g=this.walk={path:h,prof:p_(x,d?0:u),t:0,s:0,n:0,far:d,hopped:!d,jump:d?h.len-x:0,item:n.item||null,point:n.point||null,keep:!!n.keep&&l.length===2,end:a,user:!1,done:n.done||null,seen:!1,lastYaw:this.yaw,straight:l.length===2,rate:n.brisk?2.2:1};if(n.keep&&!g.keep&&(a.yaw=null),this.hold=null,d)this.say("fade",!0);else if(!g.keep){let p=this.aimNow();p&&p.yaw!=null&&(g.t=-Xe((Math.abs(ge(p.yaw-this.yaw))-.6)*.2,0,.5))}n.ring?this.ringTo(t,e,.9):this.ringTo(0,0,0),this.say("used","walk")}fadeTo(t,e,n,s,r){this.walk=null,this.hold=null,this.ringTo(0,0,0),this.tele={t:.17,x:t,z:e,yaw:n,pitch:s,done:r},this.say("fade",!0)}jump(t,e,n,s=0){let r=this.plan;if(!Oi(r,t,e)){let a=Bi(r,t,e);t=a[0],e=a[1]}this.x=t,this.z=e,this.yaw=ge(n),this.pitch=Xe(s,an.lo,an.hi),this.walk=null,this.hold=null,this.tele=null,this.fling=!1,this.vy=this.vp=0,this.zoom=this.zoomT=1,this.ringTo(0,0,0),this.refresh(!0)}paceSpot(t){let e=this.plan,n=-Math.sin(this.yaw)*t,s=-Math.cos(this.yaw)*t,r=[this.x,this.z],a=h=>{let u=[this.x+n*h,this.z+s*h];if(!Ur(e,r,u,.3))return!1;for(let f of e.people)if((f.x-u[0])*(f.x-u[0])+(f.z-u[1])*(f.z-u[1])<.55*.55)return!1;return!0},o=2.2,c=o;if(!a(c)){let h=0,u=o;for(let f=0;f<6;f++){let d=(h+u)/2;a(d)?h=d:u=d}c=h}if(c>=.35)return[this.x+n*c,this.z+s*c];let l=Bi(e,this.x+n*1.6,this.z+s*1.6);return Math.hypot(l[0]-this.x,l[1]-this.z)>.5&&Ur(e,r,[l[0],l[1]],.3)?[l[0],l[1]]:null}stepBack(){let t=this.paceSpot(-1);return t&&this.goTo(t[0],t[1],{keep:!0}),!!t}stepOn(){let t=this.paceSpot(1);return t&&this.goTo(t[0],t[1],{keep:!0,level:!0}),!!t}turn(t,e=!1){let n=this.hold&&this.hold.yaw!=null?this.hold.yaw:this.yaw;this.walk&&(this.walk.user=!0),this.fling=!1,this.hold={yaw:ge(n+t),pitch:Math.abs(t)>2?0:null,tau:e?.12:.2,cap:e?5:4},this.say("used","look")}faceBay(t){let e=this.plan,n=h=>Kt(h.psi,0,0,e.R),s=h=>{let u=n(h);return fn(this.x,this.z,u[0],u[2])},r=h=>{let u=n(h);return Math.hypot(u[0]-this.x,u[2]-this.z)<1.2},a=this.hold&&this.hold.bay||!this.walk&&this.ctx.bay||null,o=a&&!r(a)?s(a):this.hold&&this.hold.yaw!=null?this.hold.yaw:this.yaw,c=null,l=1/0;for(let h of e.bays){if(h.kind==="niche"||h===a||r(h))continue;let u=ge(s(h)-o)*t;u<.03&&(u+=Math.PI*2),u<l&&(l=u,c=h)}c&&(this.walk&&(this.walk.user=!0),this.fling=!1,this.zoomT=1,this.hold={yaw:s(c),pitch:0,tau:.2,cap:4,bay:c},this.say("used","look"))}aimNow(){if(this.hold)return this.hold;let t=this.walk;if(!t||t.user||!t.hopped)return null;let e=this._aim,n=t.path.len-t.s;if(e.cap=an.turn,t.item){let s=t.item,r=s.pos[0]-this.x,a=s.pos[2]-this.z;return((this.tick&3)===0||n<2.4)&&(t.seen=-(r*s.nrm[0]+a*s.nrm[2])>.3&&(n<2.4||this.sees(s))),t.seen?(e.yaw=fn(this.x,this.z,s.pos[0],s.pos[2]),e.pitch=this.pitchFor(s,Math.hypot(r,a)),e.tau=.24):(e.yaw=this.ahead(t),e.pitch=0,e.tau=.26),e}return t.keep?(e.yaw=null,e.pitch=t.end.pitch,e.tau=.35,e):t.point?(e.yaw=fn(this.x,this.z,t.point[0],t.point[2]),e.pitch=Xe(Math.atan2(t.point[1]-ut.eye,Math.hypot(t.point[0]-this.x,t.point[2]-this.z)),-.5,.6),e.tau=.3,e):(e.yaw=t.end.yaw!=null&&n<Math.min(1.8,.45*t.path.len)?t.end.yaw:this.ahead(t),e.pitch=t.end.pitch==null?0:t.end.pitch,e.tau=.28,e)}ahead(t){if(t.path.len-t.s>.35){let e=Zs(t.path,Math.min(t.path.len,t.s+1.4));t.lastYaw=fn(this.x,this.z,e[0],e[1])}return t.lastYaw}arrive(){let t=this.walk;if(this.walk=null,this.ring.to=0,!t.user){let e=t.end.yaw!=null?t.end.yaw:t.keep?null:t.lastYaw;this.hold={yaw:e,pitch:t.end.pitch,tau:.22,cap:an.turn}}this.refresh(!0),t.done&&t.done()}update(t){if(!this.plan)return!1;t=Math.min(Math.max(t,0),.1),this.tick++;let e=!1;if(this.tele){e=!0;let l=this.tele;l.t-=t,l.t<=0&&(this.jump(l.x,l.z,l.yaw,l.pitch),this.say("fade",!1),l.done&&l.done())}let n=this.walk;if(n&&(e=!0,n.t+=t*(n.rate||1),n.t>0)){if(!n.hopped&&n.t>=u_){n.hopped=!0;let f=Zs(n.path,Vc(n.prof,n.t)+n.jump);this.x=f[0],this.z=f[1],n.s=Vc(n.prof,n.t)+n.jump;let d=this.aimNow();d&&!n.user&&(d.yaw!=null&&(this.yaw=d.yaw),d.pitch!=null&&(this.pitch=d.pitch),this.vy=this.vp=0),this.say("fade",!1)}let l=Math.min(n.path.len,Vc(n.prof,n.t)+(n.far&&n.hopped?n.jump:0)),h=Zs(n.path,l);this.x=h[0],this.z=h[1],n.s=l;let u=Math.floor(l/f_);u!==n.n&&(n.n=u,n.hopped&&this.say("step",Df(n.prof,n.t),this.floorAt(h[0],h[1]))),n.t>=n.prof.T&&this.arrive()}let s=this.drag&&this.drag.moved?null:this.aimNow();if(s){e=!0;let l=!this.walk;s.yaw!=null?([this.yaw,this.vy]=Uf(this.yaw,this.vy,s.yaw,s.tau,s.cap,t,!0),(Math.abs(ge(s.yaw-this.yaw))>.002||Math.abs(this.vy)>.01)&&(l=!1)):this.vy=0,s.pitch!=null?([this.pitch,this.vp]=Uf(this.pitch,this.vp,s.pitch,s.tau,s.cap,t,!1),(Math.abs(s.pitch-this.pitch)>.002||Math.abs(this.vp)>.01)&&(l=!1)):this.vp=0,l&&this.hold===s&&(s.yaw!=null&&(this.yaw=ge(s.yaw)),s.pitch!=null&&(this.pitch=s.pitch),this.hold=null,this.vy=this.vp=0,this.refresh(!0))}else if(this.fling){e=!0,this.yaw=ge(this.yaw+this.vy*t),this.pitch+=this.vp*t;let l=Math.exp(-t/.28);this.vy*=l,this.vp*=l,Math.hypot(this.vy,this.vp)<.03&&(this.fling=!1,this.vy=this.vp=0)}this.pitch=Xe(this.pitch,an.lo,an.hi),Math.abs(this.zoomT-this.zoom)>.001?(e=!0,this.zoom+=(this.zoomT-this.zoom)*(1-Math.exp(-t/.1))):this.zoom=this.zoomT;let r=this.hov;if(r&&!this.drag&&!this.locked&&(r.dirty||e)){r.dirty=!1;let l=this.pick(r.x,r.y,4);this.walk||(l&&(l.kind==="floor"||l.kind==="wall"||l.kind==="spot")?this.ringTo(l.x,l.z,.5):this.ring.to=0),this.el&&(this.el.style.cursor=l?"pointer":"grab")}let a=this.ring;Math.abs(a.to-a.a)>.004?(a.a+=(a.to-a.a)*(1-Math.exp(-t/.1)),e=!0):a.a=a.to,(a.sx!==a.x||a.sz!==a.z||a.sa!==a.a)&&(this.world.setRing(a.x,a.z,a.a),a.sx=a.x,a.sz=a.z,a.sa=a.a);let o=this.last,c=this.fovNow();return(o.x!==this.x||o.z!==this.z||o.yaw!==this.yaw||o.pitch!==this.pitch||o.fov!==c)&&(this.world.place(this.x,this.z,this.yaw,this.pitch,c),o.x=this.x,o.z=this.z,o.yaw=this.yaw,o.pitch=this.pitch,o.fov=c,this.stale=!0),this.since+=t,this.stale&&this.since>.15&&this.refresh(!1),e||!!this.drag}floorAt(t,e){let n=this.spaceAt(t,e,this._a);return n&&n.kind==="room"?"oak":"stone"}ringTo(t,e,n){let s=this.ring;n>0&&(s.x=t,s.z=e),s.to=n}faced(t){let e=null,n=1/0;for(let s of t.items){let r=this.x-s.pos[0],a=this.z-s.pos[2],o=r*s.nrm[0]+a*s.nrm[2],c=r*s.right[0]+a*s.right[2];if(o<.6||o>s.maxBack+2.4||Math.abs(c)>s.ow/2+1.1)continue;let l=Math.abs(ge(fn(this.x,this.z,s.pos[0],s.pos[2])-this.yaw));if(l>30*In)continue;let h=l+.08*Math.abs(c)+.03*o-(s===this.ctx.item?.12:0);h<n&&(n=h,e=s)}return e}facedBay(t){let e=this.plan;if(t==="entry"&&Math.abs(ge(this.yaw-e.entry.psi))<60*In)return e.entry;let n=null,s=Math.max(24*In,.55*e.step);for(let r of e.bays){if(r.kind==="niche"||$e(r.psi,this.x,this.z)[1]>e.R-.3)continue;let a=Kt(r.psi,0,0,e.R),o=Math.abs(ge(fn(this.x,this.z,a[0],a[2])-this.yaw));o<s&&(s=o,n=r)}return n}refresh(t){let e=this.plan,n=this.ctx,s=this.walk;this.since=0,this.stale=!1;let r=Gs(e,this.x,this.z),a=e.wings.find(u=>u.id===r)||null,o=null,c=null,l=n.canBack;s?s.item&&s.item.wing===a&&Math.hypot(s.item.pos[0]-this.x,s.item.pos[2]-this.z)<3.6&&(o=s.item):(a?o=this.faced(a):c=this.facedBay(r),l=!!this.paceSpot(-1));let h=!!s;n.where!==r&&(a&&this.sharpenFor(a,this.x,this.z),this.say("enter",r,a,n.where)),(t||n.where!==r||n.item!==o||n.bay!==c||n.canBack!==l||n.walking!==h)&&(this.ctx={where:r,wing:a,item:o,bay:c,canBack:l,walking:h},this.say("ctx",this.ctx))}sharpenFor(t,e,n){let s=r=>(r.pos[0]-e)*(r.pos[0]-e)+(r.pos[2]-n)*(r.pos[2]-n);this.world.sharpen(t.items.filter(r=>r.d).sort((r,a)=>s(r)-s(a)))}bookmark(){let t=this.plan,e=this.ctx,n={yaw:this.yaw,pitch:this.pitch},s=t.wings.find(r=>r.id===e.where);if(e.item&&this.isAt(e.item)&&(n.item=e.item.id),s){let[r,a]=$e(s.psi,this.x,this.z);n.room=s.id,n.lx=r,n.d=a-t.r0,n.rel=ge(this.yaw-s.psi)}else{let r=this.bayAt.get(this.slot(Math.atan2(-this.x,-this.z))),[a,o]=$e(r.psi,this.x,this.z);n.bay=r.kind==="entry"?"entry":r.kind==="rope"?"rope":r.i,n.lx=a/t.R,n.d=o/t.R,n.rel=ge(this.yaw-r.psi),e.where==="entry"&&(n.vest=o-t.R,n.lx=a)}return n}restore(t){let e=this.plan,n=e.start.x,s=e.start.z,r=e.start.yaw,a=t?t.pitch:0,o=t&&t.item&&e.items.find(l=>l.id===t.item),c=t&&t.room&&e.wings.find(l=>l.id===t.room);if(o){let l=this.stance(o);n=l.x,s=l.z,r=o.yaw,a=this.pitchFor(o,l.back)}else if(c){let l=Kt(c.psi,t.lx,0,e.r0+Math.min(t.d,c.L-.8));n=l[0],s=l[2],r=c.psi+t.rel}else if(t&&t.bay!=null){let l=t.bay==="entry"?e.entry:t.bay==="rope"?e.rope:e.bays[Math.min(t.bay,e.bays.length-1)],h=t.vest!=null?Kt(l.psi,t.lx,0,e.R+t.vest):Kt(l.psi,t.lx*e.R,0,t.d*e.R);n=h[0],s=h[2],r=l.psi+t.rel}this.jump(n,s,r,a)}attach(t){this.el=t,t.addEventListener("pointerdown",e=>this.down(e)),t.addEventListener("pointermove",e=>this.move(e)),t.addEventListener("pointerup",e=>this.up(e,!1)),t.addEventListener("pointercancel",e=>this.up(e,!0)),t.addEventListener("pointerleave",e=>{e.pointerType==="mouse"&&!this.drag&&(this.hov=null,this.walk||(this.ring.to=0))}),t.addEventListener("wheel",e=>this.wheel(e),{passive:!1}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.style.cursor="grab"}grab(){this.walk&&(this.walk.user=!0),this.hold=null,this.fling=!1,this.vy=this.vp=0,this.say("used","look")}down(t){if(!(this.locked||t.pointerType==="mouse"&&t.button!==0)){try{this.el.setPointerCapture(t.pointerId)}catch{}if(this.ptr.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.fling&&(this.fling=!1,this.vy=this.vp=0),this.ptr.size===1)this.drag={id:t.pointerId,x0:t.clientX,y0:t.clientY,t0:t.timeStamp,moved:!1,touch:t.pointerType!=="mouse",trail:[]},this.drag.touch||(this.el.style.cursor="grabbing");else if(this.ptr.size===2){let[e,n]=[...this.ptr.values()];this.pinch={d0:Math.hypot(e.x-n.x,e.y-n.y)||1,z0:this.zoom,mx:(e.x+n.x)/2,my:(e.y+n.y)/2},this.drag&&(this.drag.moved=!0),this.grab()}}}move(t){let e=this.ptr.get(t.pointerId);if(!e){t.pointerType==="mouse"&&(this.hov={x:t.clientX,y:t.clientY,dirty:!0});return}let n=t.clientX-e.x,s=t.clientY-e.y;e.x=t.clientX,e.y=t.clientY;let r=2*this.tans()[1]/this.h;if(this.pinch&&this.ptr.size>=2){let[c,l]=[...this.ptr.values()],h=this.pinch,u=(c.x+l.x)/2,f=(c.y+l.y)/2;this.yaw=ge(this.yaw+(u-h.mx)*r),this.pitch=Xe(this.pitch+(f-h.my)*r,an.lo,an.hi),h.mx=u,h.my=f,this.zoomAbout(u,f,Xe(h.z0*Math.hypot(c.x-l.x,c.y-l.y)/h.d0,1,an.zoom));return}let a=this.drag;if(!a||a.id!==t.pointerId)return;if(!a.moved){if(Math.hypot(t.clientX-a.x0,t.clientY-a.y0)<(a.touch?9:5))return;a.moved=!0,this.grab()}let o=a.touch&&this.w<this.h?1.35:1;for(this.yaw=ge(this.yaw+n*r*o),this.pitch=Xe(this.pitch+s*r,an.lo,an.hi),a.trail.push([t.timeStamp,n*r*o,s*r]);a.trail.length>12;)a.trail.shift()}up(t,e){if(!this.ptr.has(t.pointerId))return;this.ptr.delete(t.pointerId);try{this.el.releasePointerCapture(t.pointerId)}catch{}if(this.pinch){if(this.ptr.size<2){this.pinch=null;let h=[...this.ptr.entries()][0];this.drag=h?{id:h[0],x0:h[1].x,y0:h[1].y,t0:t.timeStamp,moved:!0,touch:!0,trail:[]}:null}return}let n=this.drag;if(!n||n.id!==t.pointerId||(this.drag=null,n.touch||(this.el.style.cursor="grab"),e))return;if(!n.moved){t.timeStamp-n.t0<700&&this.tap(t.clientX,t.clientY,n.touch);return}let s=0,r=0,a=t.timeStamp;for(let[h,u,f]of n.trail)t.timeStamp-h<90&&(s+=u,r+=f,a=Math.min(a,h));let o=Math.max(.03,(t.timeStamp-a)/1e3+.016),c=s/o,l=r/o;Math.hypot(c,l)>.25&&(this.vy=Xe(c,-5,5),this.vp=Xe(l,-5,5),this.fling=!0)}zoomAbout(t,e,n){let[s,r]=this.tans(),a=2*t/this.w-1,o=1-2*e/this.h;this.zoom=this.zoomT=n;let[c,l]=this.tans();this.yaw=ge(this.yaw-(Math.atan(a*s)-Math.atan(a*c))),this.pitch=Xe(this.pitch+(Math.atan(o*r)-Math.atan(o*l)),an.lo,an.hi)}wheel(t){if(t.preventDefault(),this.locked)return;let e=Xe(this.zoomT*Math.exp(-t.deltaY*(t.ctrlKey?.01:.0016)),1,an.zoom);e!==this.zoom&&(this.grab(),this.zoomAbout(t.clientX,t.clientY,e))}tap(t,e,n){this.locked||this.say("tap")===!0||this.act(this.pick(t,e,n?16:5))}key(t){if(this.locked||t.metaKey||t.ctrlKey||t.altKey)return!1;switch(t.key){case"ArrowUp":case"w":case"W":return this.stepOn(),!0;case"ArrowDown":case"s":case"S":return this.stepBack(),!0;case"ArrowLeft":case"a":case"A":return this.turn(30*In,!0),!0;case"ArrowRight":case"d":case"D":return this.turn(-30*In,!0),!0}return!1}};var Ff={snob:{bad:["Derivative. Of what, I couldn't tell you.","I see what they were going for. I just wish they'd gone.","Ah. A brave place to stop.","The brushwork is... present.","One senses the painter was rushed. Or hungry.","It's giving community centre.","I've seen more tension in a bath towel.","A first draft, hung with enormous confidence.","{by} would be... interested. Let's say interested.","They called it {name}. Ambitious."],ok:["Competent. Which is, of course, the enemy of great.","There's something here. I'd like to speak to it alone.","Nearly. The colours almost know what they want.","Fine. I'll allow it on the wall.","A quiet confidence. I respect that, quietly.","Silver. Yes. That feels about right.","{by} would nod at this. Not smile. Nod."],great:["Ah. Now this is a conversation.","The colour. The restraint. I may need to sit down.","This is the one people will lie about having seen first.","I came for the room. I'm staying for this.","Luminous. I don't use that word lightly. I use it often, but not lightly.","Whoever mixed this understands grief. Or at least green.","I'd write about this, but words would cheapen it. I'll write about it anyway.","They call it {name}. I call it a turning point.","Frankly, {by} should be nervous."],low:["A room full of earnest attempts. How brave of everyone.","I've seen better curation in a dentist's waiting room.","The whole room is a cry for help. In beige.","I need a palate cleanser. And possibly a palette cleanser."],high:["Every frame gold. It's almost vulgar. I adore it.","Finally, a room that understands me.","I could live in here. I'd change the lighting, but still."],busy:["So many people. Half of them looking at it wrong.","Crowds. The natural enemy of contemplation.","Must everyone breathe so loudly near the art?"],empty:["Quiet. As it should be. Art is not a theme park.","At last, some silence to judge things in."],gaps:["The empty frames are the most honest thing in here.","I rather like the blank ones. Very conceptual."],hall:["The dome is fine. I'd have gone bigger.",'You can tell a lot about a museum from its floor. This floor says "trying".',"I don't do the hall. I go straight to the rooms nobody likes."],any:["I studied this period. Well, I read a book about it. Well, the back of one.","I prefer to look at the wall next to the painting. It's where the real work happens."]},wit:{bad:["Looks like the painter sneezed halfway through.","I think it's upside down. I hope it's upside down.","Bold of them to frame this.","My fridge has better art, and it's mostly magnets.","It's like the colours had an argument and nobody won.","Somebody's mum is very proud of this.",`They called it {name}. I'd have called it "oops".`,"The frame's doing a lot of heavy lifting here."],ok:["Not bad. I'd steal it, but only if it was easy.","Solid. Like a good sandwich.","Nice one. Don't tell it I said so.","I'd hang this in my hallway. Not the living room. The hallway.","It's good. Annoyingly good. I had a joke ready."],great:["Okay, that's ridiculous. In a good way.","Pretty sure this one's showing off.","If this were a song, it'd be stuck in my head for a week.","This is the one the gift shop puts on a mug.","I'd frame it, but somebody already did. In gold, no less.","{by} called. They want their reputation back."],low:["This room's a buffet where everything is beige.","Five minutes in here and I already miss the corridor.","Every painting in here looks a bit embarrassed."],high:["Everything's gold in here. I feel underdressed.","This room is all killer, no filler."],busy:["It's like a concert in here, but nobody's singing.","One more elbow and I'm becoming part of the exhibit.","I can see a third of the painting and most of a man's ear."],empty:["Hardly anyone in here. Should I start giving tours?","Is it closing time? Did nobody tell me?","I could do cartwheels in here and nobody would know."],gaps:["Love the empty frames. Very minimalist. Very cheap.","That blank one's my favourite. No notes."],hall:["Big room. Big echo. Big feelings.","I came in looking for the toilets and stayed for the dome."],any:["I'm only here because it was raining.","I've been standing like this for ten minutes so people think I get it."]},naive:{bad:["I like it! Is it supposed to be a boat? I like boats.","Is this one finished? Oh, it's in a frame. So it's finished!","I think I could paint this. Is that a compliment?","The colours are a bit muddy. Maybe it was a muddy day.","My nephew does ones like this! He's six."],ok:["Ooh, pretty! Can you buy these?","How do they get the colours so nice? Do they buy them like that?","This one makes me happy. I don't know why. It just does.","I'd put this one on my phone background.","{name}! Is that a real place?"],great:["Wow. Is it real? Like, real paint?","I didn't know paint could look like that.","Do you think they'd let me touch it? Just a tiny bit?","This is the best one. I've decided. I haven't seen the others.","Whoever did this must be really, really good at colours.","Who's {by}? Are they here today?"],low:["They're all a bit wobbly. Maybe that's the style?","Maybe the good ones are in the next room."],high:["Every single one has a gold frame! Is it real gold?","Is this the famous room? It feels like the famous room."],busy:["So many people! Is somebody famous here?","Everyone's so quiet. Are we allowed to talk?"],empty:["Oh! Am I allowed in here? Hardly anyone else is.","It's so quiet. I'm whispering and I don't know why."],gaps:["Why are some frames empty? Did somebody steal them?","I think the empty ones are still drying."],hall:["Which way is the gift shop? Is there a gift shop?","It's so big! Like a church, but for paintings."],any:["I've never been to a museum before. I keep wanting to clap.","Is it rude to take a photo? I took four."]},grump:{bad:["I paid to get in for this?","My cat could do better. My cat is dead.","No. Just no.",'Somebody looked at this and said "hang it".',"I've had sandwiches with more going on."],ok:["It's alright. Don't tell anyone I said that.","Fine. It's fine. Happy now?","Could be worse. Most of them are.","The frame's nice."],great:["Hmph. Alright. That's actually good.","I hate that I like this.","Fine. This one can stay.","Somebody finally got the colours right. Took them long enough."],low:["I want to leave. I'd like to leave now.","Whole room's rubbish. Where's the exit?","If I wanted to look at mud, I'd have stayed in my garden."],high:["Gold, gold, gold. Show-offs.","Fine. This room's good. I'm still not smiling."],busy:["Too many people. Too many elbows.","Why is everyone standing exactly where I want to stand?","Can't see a thing. Story of my life."],empty:["Nearly empty. Good. People ruin everything.","No queue. First nice thing all day."],gaps:["Half the frames are empty. Do I get half my money back?"],hall:["Why's it round? Rooms should have corners.","My feet hurt and I haven't even started."],any:["In my day paintings were brown and we were grateful.","Don't talk to me. I'm looking."]},gush:{bad:["Aw, it's trying its best! I love it for that.","It's a bit wonky, but so am I!","There's love in this. Not much skill. But so much love!"],ok:["Oh, that's lovely. That's really lovely.","I want to give it a hug. Is that weird?","Look at the colours! Just look at them!","{name}! Even the name is beautiful."],great:["I'm going to cry. I'm actually going to cry.","I could stand here forever. Somebody bring me a chair.","Most beautiful thing I've ever seen. Again.","My heart just did a little flip.","I want to live inside this painting."],low:["Every one of them is special in its own way! So special.","It's like a nursery fridge. I mean that nicely!"],high:["I want to stay here forever. Can I stay here forever?","This whole room! I don't know where to look first!"],busy:["Everyone loves it too! We're all in love together!","It's so nice to see so many people here!"],empty:["All this beauty and nobody to share it with!","I've nearly got it all to myself! Is that allowed?"],gaps:["The empty frames are so hopeful. Something's coming!"],hall:["Isn't it gorgeous? The light! The ceiling!","I've walked round the hall three times. I just love it."],any:["Art just makes everything better, doesn't it?"]},tired:{bad:["Is this the last room? Please say it's the last room.","I'll look at this one longer if it means I can sit down.","Lovely. Very nice. Can we go now?"],ok:["Nice. Is there a caf\xE9?","I like it. I'd like it more from a bench.","Good one. My feet say hello."],great:["Okay, this one's worth standing up for.","Right. I'm awake now.","So good I forgot my feet hurt. Oh. They're back."],low:["I want to leave. I'm going to tell them I want to leave.","I've seen everything in here twice. By accident."],high:["I'd stay all day if there were a bench. There should be a bench."],busy:["All these people and not one free bench.","I'll wait till it gets quieter. Could be days."],empty:["Hardly anyone here. I could have a little nap."],gaps:["The empty frames are the restful ones."],hall:["How many rooms are there? Don't tell me. No, tell me.","I came for the gift shop. I'm told this is not the gift shop."],any:["My friend said this would take an hour. It's been three."]},nan:{bad:["It's lovely, dear. Did you do it at school?","My grandson does ones like this. They go on the fridge.","Very nice. Bit dark. Could do with a lamp."],ok:["Oh, that's nice. That would look lovely over a fireplace.","Reminds me of a holiday we had. It rained the whole time.","Your granddad would have liked this. He liked anything with a frame."],great:["Oh my. That's proper art, that is.","I'd have that in my front room. I'd have to move the clock.","Now that's a painting. Somebody's very clever."],low:["They all look like they were done in a hurry, love.","Well. Everybody starts somewhere."],high:["Ooh, all gold. Somebody's been busy."],busy:["Mind your bags, dear. Lot of people about.","Busy, isn't it? Like the shops before Christmas."],empty:["Nice and quiet. Just how I like it."],gaps:["Shame about the empty ones. Maybe they're being cleaned."],hall:["Ooh, lovely floor. You could eat your dinner off that floor.","I've lost my friend Maureen. Have you seen a Maureen?"],any:["I brought sandwiches. Don't tell the guard."]}},Wc=Object.keys(Ff),m_=["Margot","Gerald","Priya","Dev","Ines","Walter","June","Tom\xE1s","Bea","Oskar","Ruth","Kofi","Lena","Hugo","Mei","Frank","Ada","Rafael","Nell","Sami","Agnes","Theo","Rosa","Ken"],g_=["Nan","Granny Pat","Nana Jo","Auntie Vi","Grandma Lou"],x_={bad:3,ok:3,great:3,low:3,high:3,busy:1.6,empty:1.6,gaps:1,hall:3,any:1},__=["bad","bad","ok","great"],y_=8,v_=2;function Xc(i){let t=i.seed>>>0,e=Wc[t%Wc.length],n=e==="nan"?g_:m_;return{kind:e,name:n[Math.floor(t/Wc.length)%n.length]}}function M_(i,t){let e=["any"],n=t.item,s=t.wing;if(!s)return e.push("hall"),i.hallPeople.length>=4&&e.push("busy"),e;n&&n.d&&e.push(__[Math.max(0,n.stars)]);let r=s.items.filter(a=>a.d);return r.length>=2&&r.every(a=>a.stars<=1)&&e.push("low"),r.length>=2&&r.every(a=>a.stars===3)&&e.push("high"),s.people.length>=y_&&e.push("busy"),s.people.length<=v_&&e.push("empty"),s.items.length-r.length>=s.items.length/2&&e.push("gaps"),e}var b_=(i,t,e)=>i.replace(/\{name\}/g,t?t.p.name:"").replace(/\{room\}/g,e?e.x.name:"").replace(/\{by\}/g,t&&t.p.by||"");function S_(i,t){let e=Ff[Xc(t).kind],n=t.item,s=t.wing,r=[];for(let a of M_(i,t))for(let o of e[a]||[])o.includes("{by}")&&!(n&&n.p.by)||o.includes("{name}")&&!(n&&n.p.name)||r.push({key:a,text:b_(o,n,s),wt:x_[a]});return r}function Of(i,t,e=Math.random){let n=S_(i,t);if(!n.length)return"";let s=t.heard||(t.heard=[]),r=n.filter(l=>!s.includes(l.text));r.length||(s.length=0,r=n);let a=0;for(let l of r)a+=l.wt;let o=e()*a,c=r[r.length-1];for(let l of r)if(o-=l.wt,o<=0){c=l;break}return s.push(c.text),c.text}var w_="http://www.w3.org/2000/svg",sl="#e6dcc4",Bf=["#2b2623","#8a5a2c","#c3c7cd","#d9a520"],Gi=ut.archW/2,Te=i=>String(i).split(/\s+/).filter(Boolean).map(t=>"h3-"+t).join(" ");function Zt(i,t,...e){let n=document.createElement(i);t&&(n.className=Te(t));for(let s of e)s!=null&&n.append(s);return n}function on(i,t,...e){let n=Zt("button",i,...e);return n.type="button",t&&n.setAttribute("aria-label",t),n}function Js(i,t){let e=document.createElementNS(w_,i);for(let n in t)e.setAttribute(n,n==="class"?Te(t[n]):t[n]);return e}var T_={back:["M15 5l-7 7 7 7"],next:["M9 5l7 7-7 7"],close:["M6 6l12 12M18 6L6 18"],more:["M7 14.5l5-5 5 5"],map:["M9 4.5L3.5 6.5v13L9 17.5l6 2 5.5-2v-13L15 6.5l-6-2z","M9 4.5v13M15 6.5v13"],sndOn:["M4 9.5v5h3.2l4.8 4v-13l-4.8 4H4z","M15.6 9.2a4 4 0 010 5.6M18.2 6.6a7.6 7.6 0 010 10.8"],sndOff:["M4 9.5v5h3.2l4.8 4v-13l-4.8 4H4z","M16.2 9.6l4.8 4.8M21 9.6l-4.8 4.8"],stepBack:["M12 5v14M6 13l6 6 6-6"],turn:["M7 19.5v-9a5 5 0 0110 0V17","M13.2 13.4L17 17.2l3.8-3.8"],arch:["M6.5 20V11a5.5 5.5 0 0111 0v9"],zoom:["M10.5 4a6.5 6.5 0 110 13 6.5 6.5 0 010-13z","M15.5 15.5L21 21M8 10.5h5M10.5 8v5"]};function Wn(i,t){let e=Js("svg",{viewBox:"0 0 24 24",class:"ic"+(t?" "+t:""),"aria-hidden":"true"});for(let n of T_[i])e.append(Js("path",{d:n}));return e}var qc=i=>(i.first?i.when:i.who||i.when)||"",E_=i=>i.d?i.p.by?"Inspired by "+i.p.by:"Painted by you":"Tap to pick a painting",A_=i=>new Date(i).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),R_=()=>{try{return window.matchMedia("(pointer: coarse)").matches}catch{return!0}},rl=class{constructor(t,e){this.root=t,this.app=e,this.plan=null,this.ctx=null,this.open="",this.quick=null,this.hintOn=!1,this.tt=0,this.ht=0,this.capKey="",this.make()}make(){let{nav:t}=this.app,e=()=>this.app.sound.tick(),n=(r,a,o)=>(r.addEventListener("click",c=>{c.stopPropagation(),o||e(),a(c)}),r);this.veil=Zt("div","veil"),this.backBtn=n(on("ib","Back",Wn("back")),()=>this.goBack()),this.placeDot=Zt("i","dot"),this.placeName=Zt("b","","Your hall"),this.place=n(on("place","Rooms",this.placeDot,this.placeName),()=>this.show("rooms")),this.top=Zt("div","top",this.backBtn,Zt("span","grow"),this.place),this.toastEl=Zt("div","toast"),this.toastEl.setAttribute("role","status"),this.hint=Zt("div","hint","Drag to look around. "+(R_()?"Tap":"Click")+" where you want to go."),this.capTitle=Zt("b"),this.capSub=Zt("small"),this.capMore=Wn("more","more"),this.capMid=n(on("mid","",Zt("span","txt",this.capTitle,this.capSub),this.capMore),()=>this.capTap()),this.capGo=n(on("go","","Go in"),()=>{let r=this.ctx&&this.ctx.bay;r&&r.wing&&t.toRoom(r.wing.id)}),this.capPrev=n(on("arrow","Previous",Wn("back")),()=>this.capStep(-1)),this.capNext=n(on("arrow","Next",Wn("next")),()=>this.capStep(1)),this.cap=Zt("div","cap",this.capPrev,this.capMid,this.capGo,this.capNext),this.padBack=n(on("pad","",Wn("stepBack"),Zt("span","","Step back")),()=>t.stepBack(),!0),this.padMap=n(on("pad","",Wn("map"),Zt("span","","Rooms")),()=>this.show("rooms")),this.padTurn=n(on("pad","",Wn("turn"),Zt("span","","Turn around")),()=>t.turn(Math.PI),!0),this.foot=Zt("div","foot",this.cap,Zt("div","pads",this.padBack,this.padMap,this.padTurn)),this.qBody=Zt("div","qbody"),this.qv=Zt("div","quick",n(on("x","Close",Wn("close")),()=>this.closeQuick()),this.qBody),this.scrim=Zt("div","scrim"),this.scrim.addEventListener("click",()=>{this.open&&this.hide()});let s=(r,a)=>{let o=Zt("div","body"),c=n(on("x","Close",Wn("close")),()=>this.hide()),l=Zt("div","sheet "+r,Zt("header","",Zt("h2","",a),c),o);return l.setAttribute("role","dialog"),l.setAttribute("aria-label",a),{s:l,body:o,x:c}};this.rooms=s("rooms","Rooms"),this.bubName=Zt("b"),this.bubText=Zt("span"),this.bub=Zt("div","bub",this.bubName,this.bubText),this.bub.setAttribute("role","status"),this.talker=null,this.root.append(this.veil,this.top,this.toastEl,this.hint,this.bub,this.foot,this.qv,this.scrim,this.rooms.s)}setPlan(t){this.plan=t,this.capKey="",this.hush(),this.quick&&this.closeQuick(!1)}toast(t){let e=this.toastEl;e.textContent=t,e.classList.add(Te("on")),clearTimeout(this.tt),this.tt=setTimeout(()=>e.classList.remove(Te("on")),2e3)}chat(t){let e=this.plan;if(!e||!t)return;let n=Of(e,t);if(!n)return;this.app.sound.tick(),this.quick&&this.closeQuick(!1),this.hintStop(),this.bubName.textContent=Xc(t).name,this.bubText.textContent=n,this.talker=t;let s=this.bub;s.classList.remove(Te("on")),s.offsetWidth,s.classList.add(Te("on")),this.placeBub(),clearTimeout(this.bt),this.bt=setTimeout(()=>this.hush(),3200+n.length*45)}hush(){clearTimeout(this.bt),this.talker=null,this.bub.classList.remove(Te("on"))}placeBub(){let t=this.talker;if(!t)return;let e=this.app.project(t.x,1.95,t.z);if(!e){this.hush();return}let n=this.bub,s=this.root.clientWidth||window.innerWidth,r=Math.min(n.offsetWidth/2,s/2-10),a=Math.max(10+r,Math.min(s-10-r,e.x));n.style.left=a+"px",n.style.top=Math.max(n.offsetHeight+70,e.y)+"px",n.style.setProperty("--tail",e.x-a+"px")}fade(t){this.veil.classList.toggle(Te("on"),!!t)}used(t){t==="walk"&&this.hintOn&&this.hintStop()}hintStart(){this.hintOn=!0,this.hint.classList.add(Te("on")),clearTimeout(this.ht),this.ht=setTimeout(()=>this.hintStop(),12e3)}hintStop(){this.hintOn=!1,this.hint.classList.remove(Te("on")),clearTimeout(this.ht)}reset(){this.quick&&this.closeQuick(!1),this.open&&(this[this.open].s.classList.remove(Te("on")),this.scrim.classList.remove(Te("on")),this.top.inert=this.foot.inert=!1,this.open=""),this.hintStop(),this.fade(!1),this.hush(),this.toastEl.classList.remove(Te("on")),this.app.nav.locked=!1}goBack(){if(this.quick){this.closeQuick();return}this.app.leave()}layout(){let t=this.quick?this.qv:this.foot,e=getComputedStyle(t),n=this.top.offsetTop+this.top.offsetHeight+8,s=t.offsetHeight+(parseFloat(e.bottom)||0)+8;this.app.nav.inset={top:n,bottom:s}}setCtx(t){this.ctx=t;let e=t.wing;this.placeName.textContent=e?e.x.name:"Your hall",this.placeDot.style.background=e?e.color:sl,this.backBtn.setAttribute("aria-label",e?"Back to the hall":"Back to the Gallery"),this.padBack.classList.toggle(Te("off"),!t.canBack),this.padBack.setAttribute("aria-disabled",t.canBack?"false":"true"),this.caption(t),this.quick&&!t.walking&&t.item!==this.quick&&this.closeQuick(!1)}caption(t){let e="hall",n="Your hall",s="";if(t.item)e="pic",n=t.item.d?t.item.p.name:"Empty frame",s=E_(t.item);else if(t.wing)e="room",n=t.wing.x.name,s=qc(t.wing.x);else if(t.walking){this.cap.classList.add(Te("moving"));return}else t.bay&&t.bay.kind==="wing"?(e="arch",n=t.bay.wing.x.name,s=qc(t.bay.wing.x)):t.bay&&t.bay.kind==="rope"?(e="note",n="Coming soon"):t.bay&&t.bay.kind==="entry"&&(e="note",n="Way out",s="Back to the Gallery");this.cap.classList.remove(Te("moving"));let r=e+"|"+n+"|"+s;if(r===this.capKey)return;this.capKey=r,this.cap.dataset.mode=e,this.capTitle.textContent=n,this.capSub.textContent=s,this.capSub.hidden=!s;let a=e==="pic"||e==="room";this.capPrev.setAttribute("aria-label",a?"The picture before":"Turn to the arch on the left"),this.capNext.setAttribute("aria-label",a?"The next picture":"Turn to the arch on the right"),this.capMid.setAttribute("aria-label",e==="pic"?"About "+n:e==="arch"?"Go in to "+n:n)}capTap(){let t=this.ctx;t&&(t.item?this.openQuick(t.item):!t.wing&&t.bay&&t.bay.wing&&this.app.nav.toRoom(t.bay.wing.id))}capStep(t){let e=this.ctx,n=this.app.nav;e&&(e.wing||e.item||n.walk&&n.walk.item)?n.tourStep(t):n.faceBay(-t)}openQuick(t){if(!t)return;if(!t.d){this.app.pick&&this.app.pick(t.x.id);return}let e=t.p,n=this.qBody,s=Zt("div","tiers");if(n.replaceChildren(Zt("h2","",e.name)),t.d){e.by&&n.append(Zt("p","","Inspired by "+e.by+(e.year?", "+String(e.year).replace(/^c\.\s*/,""):""))),n.append(Zt("p","you","Painted by you \xB7 "+A_(t.d.at))),Ac.forEach(([,c,l],h)=>{let u=Zt("i");u.style.background=Bf[h+1],s.append(Zt("span","tier"+(t.stars===h+1?" on":""),u,l+" "+c+"%"))});let r=on("btn","","Repaint"),a=on("btn gold","","Share"),o=on("btn look","See it full screen",Wn("zoom"),Zt("span","","Look closer"));o.addEventListener("click",c=>{c.stopPropagation(),this.app.view&&this.app.view(t.src)}),r.addEventListener("click",c=>{c.stopPropagation(),this.app.repaint(t.src)}),a.addEventListener("click",c=>{c.stopPropagation(),this.app.share(t.src)}),n.append(s,o,Zt("div","row",r,a))}else{let r=on("btn gold","","Paint it");r.addEventListener("click",a=>{a.stopPropagation(),this.app.paint(t.src)}),n.append(Zt("p","","Not painted yet"),Zt("div","row",r))}this.quick=t,this.app.quick(t.src),this.qv.classList.add(Te("on")),this.foot.classList.add(Te("away")),this.hintStop(),this.layout(),this.app.nav.toItem(t)}closeQuick(t=!0){let e=this.quick;if(!e)return;this.quick=null,this.app.quick(null),this.qv.classList.remove(Te("on")),this.foot.classList.remove(Te("away")),this.layout();let n=this.app.nav;t&&!n.walk&&n.ctx.item===e&&n.toItem(e)}tapped(){return this.talker&&this.hush(),this.quick?(this.closeQuick(),!0):!1}show(t){this.quick&&this.closeQuick(!1),this.open&&this[this.open].s.classList.remove(Te("on")),this.fillRooms(),this.open=t,this.scrim.classList.add(Te("on")),this[t].s.classList.add(Te("on")),this[t].body.scrollTop=0,this.top.inert=this.foot.inert=!0,this.app.nav.locked=!0,this.hintStop();try{this[t].x.focus({preventScroll:!0})}catch{}}hide(){if(!this.open)return;this[this.open].s.classList.remove(Te("on")),this.scrim.classList.remove(Te("on")),this.top.inert=this.foot.inert=!1,this.open="",this.app.nav.locked=!1}key(t){return t.metaKey||t.ctrlKey||t.altKey?!1:t.key==="Escape"?this.open?(this.hide(),!0):this.quick?(this.closeQuick(),!0):(this.goBack(),!0):t.key==="m"||t.key==="M"?(this.open==="rooms"?this.hide():this.open||this.show("rooms"),!0):!1}fillRooms(){let t=this.plan,e=this.ctx||{},n=this.app.nav,s=e.wing?e.wing.id:"hall",r=b=>()=>{this.app.sound.tick(),this.hide(),b()},a=1/0,o=-1/0,c=1/0,l=-1/0,h=(b,L)=>L.map(([I,D])=>{let R=Kt(b,I,0,D);return a=Math.min(a,R[0]),o=Math.max(o,R[0]),c=Math.min(c,R[2]),l=Math.max(l,R[2]),R[0].toFixed(2)+","+R[2].toFixed(2)}).join(" "),u=Js("svg",{class:"map",role:"img","aria-label":"A plan of your hall"}),f=(b,L,I,D,R)=>{let U=Js("polygon",{points:b,class:L});return I&&(U.style.fill=I),D&&(U.addEventListener("click",D),U.setAttribute("role","button"),U.setAttribute("aria-label",R)),u.append(U),U},d=b=>[[-Gi,t.R-.3],[-Gi,b],[Gi,b],[Gi,t.R-.3]];f(h(t.rope.psi,d(t.R+3.4)),"soon","",()=>this.toast("Coming soon"),"Coming soon"),f(h(t.entry.psi,d(t.R+ut.vest)),"stone",sl);for(let b of t.wings){let L=[[-Gi,t.R-.3],[-Gi,b.r0],[-b.hw,b.r0],[-b.hw,b.r1],[b.hw,b.r1],[b.hw,b.r0],[Gi,b.r0],[Gi,t.R-.3]];f(h(b.psi,L),"room"+(s===b.id?" here":""),b.color,r(()=>n.toRoom(b.id)),b.x.name)}let x=[];for(let b=0;b<t.N;b++){let L=(b+.5)*t.step;x.push((-Math.sin(L)*t.Rc).toFixed(2)+","+(-Math.cos(L)*t.Rc).toFixed(2))}f(x.join(" "),"stone"+(s==="hall"?" here":""),sl,r(()=>n.toView()),"Your hall");let g=Math.max(o-a,l-c),p=Math.max(.5,g*.019),m=Math.max(2.2,g*.085),v=n.yaw,M=b=>(n.x-Math.sin(v+b)*m).toFixed(2)+","+(n.z-Math.cos(v+b)*m).toFixed(2);u.append(Js("polygon",{points:n.x.toFixed(2)+","+n.z.toFixed(2)+" "+M(.42)+" "+M(-.42),class:"cone"})),u.append(Js("circle",{cx:n.x.toFixed(2),cy:n.z.toFixed(2),r:p.toFixed(2),class:"me"}));let S=g*.045+.6;u.setAttribute("viewBox",[a-S,c-S,o-a+2*S,l-c+2*S].map(b=>b.toFixed(2)).join(" "));let T=(b,L,I,D,R,U)=>{let C=on("rrow "+b,"",L,Zt("span","t",Zt("b","",I),D?Zt("small","",D):null),U?Zt("span","pill","You are here"):null);return R?C.addEventListener("click",R):C.setAttribute("aria-disabled","true"),C},E=Zt("div","rlist"),_=Zt("span","tile",Wn("arch"));_.style.background=sl,E.append(T(s==="hall"?"here":"",_,"Your hall","",r(()=>n.toView()),s==="hall"));for(let b of t.wings){let L=Zt("span","tile"),I=b.hero;L.style.background=b.color;let D=I&&I.d?this.app.thumb(I):null;D?(D.className=Te("cover"),D.style.outlineColor=Bf[Math.max(0,I.stars)],L.append(D)):L.append(Zt("i","cover")),E.append(T(s===b.id?"here":"",L,b.x.name,qc(b.x),r(()=>n.toRoom(b.id)),s===b.id))}E.append(T("soon",Zt("span","tile blank"),"Coming soon","",null,!1)),this.rooms.body.replaceChildren(u,E)}};var C_=(i,t,e)=>Math.max(t,Math.min(e,i));function I_(i,t,e,n){let s=i.sampleRate,r=Math.floor(s*t),a=Math.floor(s*e),o=i.createBuffer(2,r,s);for(let c=0;c<2;c++){let l=o.getChannelData(c),h=0;for(let u=a;u<r;u++){let f=(u-a)/(r-a),d=1-n*f;h+=(Math.random()*2-1-h)*Math.max(.03,.55*d*d),l[u]=h*Math.exp(-6.9*f)}}return o}function P_(i,t){let e=Math.floor(i.sampleRate*t),n=i.createBuffer(1,e,i.sampleRate),s=n.getChannelData(0);for(let r=0;r<e;r++)s[r]=Math.random()*2-1;return n}function L_(i,t){let e=i.sampleRate,n=Math.floor(e*t),s=Math.floor(e*.4),r=new Float32Array(n+s),a=0;for(let l=0;l<n+s;l++)a=(a+.02*(Math.random()*2-1))/1.02,r[l]=a*3.5;let o=i.createBuffer(1,n,e),c=o.getChannelData(0);for(let l=0;l<n;l++)c[l]=l<s?r[l]*(l/s)+r[n+l]*(1-l/s):r[l];return o}var al=class{constructor(t=!0){this.on=!!t,this.ctx=null,this.side=1,this.space="hall",this.last=0}start(t){if(this.ctx)return this.wake(),!0;try{let e=window.AudioContext||window.webkitAudioContext;if(!t&&!e)return!1;this.ctx=t||new e,this.test=!!t,this.wire()}catch{return this.ctx=null,!1}return this.wake(),!0}wake(){let t=this.ctx;if(t&&t.state==="suspended"&&t.resume)try{let e=t.resume();e&&e.catch&&e.catch(()=>{})}catch{}}rest(){let t=this.ctx;if(t&&t.state==="running"&&t.suspend)try{let e=t.suspend();e&&e.catch&&e.catch(()=>{})}catch{}}wire(){let t=this.ctx,e=this.out=t.createGain();e.gain.value=this.on?.9:0;let n=t.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=12,n.ratio.value=3,n.attack.value=.004,n.release.value=.22,e.connect(n),n.connect(t.destination);let s=this.bus=t.createGain();s.connect(e);let r=(l,h,u,f)=>{let d=t.createGain(),x=t.createConvolver(),g=t.createGain();return x.buffer=I_(t,l,h,u),d.gain.value=0,g.gain.value=f,s.connect(d),d.connect(x),x.connect(g),g.connect(e),d};this.sendHall=r(2.8,.014,.72,.9),this.sendRoom=r(1.15,.006,.8,.8),this.noise=P_(t,1.5);let a=t.createBufferSource(),o=t.createBiquadFilter(),c=this.tone=t.createGain();a.buffer=L_(t,4),a.loop=!0,o.type="lowpass",o.frequency.value=240,c.gain.value=.028,a.connect(o),o.connect(c),c.connect(e),a.start(),this.setSpace(this.space,!0)}get live(){return!!this.ctx&&this.on&&(this.test||this.ctx.state==="running")}setOn(t){if(this.on=!!t,this.on&&!this.ctx){this.start();return}if(!this.ctx)return;let e=this.ctx.currentTime;this.out.gain.cancelScheduledValues(e),this.out.gain.setTargetAtTime(this.on?.9:0,e,.04),this.on&&this.wake()}setSpace(t,e){if(this.space=t,!this.ctx)return;let n=this.ctx.currentTime,s=e?.001:.3,r=t==="hall";this.sendHall.gain.setTargetAtTime(r?.5:.07,n,s),this.sendRoom.gain.setTargetAtTime(r?0:.42,n,s)}step(t=3,e="stone",n){if(!this.live)return;let s=this.ctx,r=n??s.currentTime+.004,a=e==="oak",o=C_(.45+t*.12,.5,1)*(.84+Math.random()*.32),c=.94+Math.random()*.12;this.side=-this.side;let l=this.bus;if(s.createStereoPanner){let g=s.createStereoPanner();g.pan.value=this.side*.14,g.connect(this.bus),l=g}let h=(g,p,m,v,M,S)=>{let T=s.createOscillator(),E=s.createGain();T.type=g,T.frequency.setValueAtTime(p*c,r),T.frequency.exponentialRampToValueAtTime(m*c,r+S*.8),E.gain.setValueAtTime(1e-4,r),E.gain.linearRampToValueAtTime(v*o,r+M),E.gain.exponentialRampToValueAtTime(1e-4,r+S),T.connect(E),E.connect(l),T.start(r),T.stop(r+S+.02)};a?(h("sine",150,84,.2,.005,.12),h("triangle",310,250,.075,.003,.05)):(h("sine",190,112,.17,.004,.09),h("triangle",450,380,.07,.002,.035));let u=s.createBufferSource(),f=s.createBiquadFilter(),d=s.createGain(),x=a?.08:.055;u.buffer=this.noise,u.loop=!0,f.type="bandpass",f.frequency.value=(a?720:1900)*c,f.Q.value=a?1.2:.8,d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime((a?.085:.06)*o,r+.003),d.gain.exponentialRampToValueAtTime(1e-4,r+x),u.connect(f),f.connect(d),d.connect(l),u.start(r,Math.random()*1.2),u.stop(r+x+.02)}chime(t){if(!this.live)return;let e=this.ctx,n=t??e.currentTime+.02;if(t==null&&n-this.last<1.2)return;this.last=n;let s=(r,a,o)=>{for(let[c,l]of[[1,1],[2,.22],[3,.05]]){let h=e.createOscillator(),u=e.createGain();h.type="sine",h.frequency.value=r*c,u.gain.setValueAtTime(1e-4,a),u.gain.linearRampToValueAtTime(o*l,a+.009),u.gain.exponentialRampToValueAtTime(1e-4,a+1.5/c),h.connect(u),u.connect(this.bus),h.start(a),h.stop(a+1.6/c)}};s(659.25,n,.05),s(987.77,n+.1,.04)}tick(t){if(!this.live)return;let e=this.ctx,n=t??e.currentTime+.002,s=e.createOscillator(),r=e.createGain();s.type="sine",s.frequency.setValueAtTime(1150,n),s.frequency.exponentialRampToValueAtTime(860,n+.04),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.035,n+.004),r.gain.exponentialRampToValueAtTime(1e-4,n+.05),s.connect(r),r.connect(this.out),s.start(n),s.stop(n+.07)}};var kf=[{ratio:1,mirror:!0},{ratio:.85,mirror:!0},{ratio:.72,mirror:!0},{ratio:.72,mirror:!1},{ratio:.6,mirror:!1}],N_=30*6e4,Xf=256,D_=900,N=null;function zb(){try{let i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}}var qf=(i,t)=>i.src+"|"+i.d.at+"|"+i.d.avg+"|"+t,qr=new Map;function Yf(i,t){let e=qf(i,t),n=qr.get(e);return n||(n=Promise.resolve().then(()=>N.o.draw(i.p,i.d,t)).then(s=>(qr.set(e,s),s)),n.catch(()=>qr.delete(e)),qr.set(e,n)),Promise.resolve(n)}var Zf=(i,t)=>{let e=qr.get(qf(i,t));return e&&!(e instanceof Promise)?e:null};function U_(i,t){let e=new Set,n=[];for(let p of[...i.items.filter(m=>m.hero),...i.items])p.d&&!e.has(p.src)&&(e.add(p.src),n.push(p));let s=Math.max(1,n.length),r=Math.ceil(Math.sqrt(s)),a=6,o=Math.max(64,Math.min(Xf,Math.floor(Math.min(2048,t)/r)-2*a)),c=o+2*a,l=Math.ceil(s/r),h=r*c,u=l*c,f=document.createElement("canvas");f.width=h,f.height=u;let d=f.getContext("2d");d.fillStyle="#3a332c",d.fillRect(0,0,h,u);let x={},g=[];return n.forEach((p,m)=>{let v=p.w/p.h,M=v>=1?o:Math.round(o*v),S=v>=1?Math.round(o/v):o,T=m%r*c+a,E=Math.floor(m/r)*c+a;x[p.src]=[(T+.5)/h,(E+.5)/u,(T+M-.5)/h,(E+S-.5)/u],g.push({it:p,cx:T,cy:E,w:M,h:S})}),{cv:f,x:d,rects:x,cells:g,long:o}}function F_(i,t){let e=N.gen,n=0,s=0,r=(h,u)=>{i.x.drawImage(u,h.cx-3,h.cy-3,h.w+6,h.h+6),i.x.drawImage(u,h.cx,h.cy,h.w,h.h)},a=h=>{let u=performance.now();!h&&u-n<400||(n=u,t.needsUpdate=!0,N.world.dirty=!0)},o=[];for(let h of i.cells){let u=Zf(h.it,i.long);u?r(h,u):o.push(h)}if(a(!0),!o.length)return;s=o.length;let c=0,l=()=>{if(c>=o.length||N.gen!==e)return;let h=o[c++];Yf(h.it,i.long).then(u=>{N.gen===e&&r(h,u)},()=>{}).then(()=>{N.gen===e&&(s--,a(s===0),l())})};for(let h=0;h<3;h++)l()}function O_(i){if(!i||!i.d)return null;let t=Zf(i,N.atlasLong);if(!t)return null;let e=document.createElement("canvas");return e.width=t.width,e.height=t.height,e.getContext("2d").drawImage(t,0,0),e}var B_=i=>i.open.join(",")+"#"+Object.keys(i.done).sort().map(t=>t+":"+i.done[t].avg+":"+i.done[t].at).join(",")+"#"+JSON.stringify(i.order||{})+JSON.stringify(i.deco||{})+"#"+(i.centre||"")+"#"+(i.decoRoom||"");function k_(i){let t=!!(N.shown&&N.deco&&N.dv&&(N.nav.walk||N.nav.tele)),e=N.shown&&N.plan?(()=>{try{let a=N.nav.bookmark();return delete a.item,a}catch{return null}})():null,n=nf(i.exhibits,{open:i.open,done:i.done,order:i.order,deco:i.deco,centre:i.centre});n.fx=i.fx||null,n.deco=i.decoRoom||null,N.gen++;let s=U_(n,N.world.maxTex),r=Gr(s.cv,1);if(N.atlasLong=s.long,N.world.forget(),N.world.setAtlas(r,{rects:s.rects}),N.world.build(n),N.plan=n,N.nav.setPlan(n),N.ui.setPlan(n),F_(s,r),e&&(N.nav.restore(e),N.nav.update(0)),V_(n),N.deco&&Kc(),t){let a=N.dv;N.dv=null,W_(a)}G_(n)}var zf=document.createElement("canvas").getContext("2d"),Jf="Hamburgefonstiv 1913 QWR",ol=i=>(zf.font="400 40px "+i,zf.measureText(Jf).width),$c=i=>{try{return ol(`"${i}", monospace`)!==ol("monospace")||ol(`"${i}", serif`)!==ol("serif")}catch{return!0}},Yc=new Set,Zc=new Set;function z_(){if(!(!N||!N.plan)&&(N.sig="",N.shown)){let i=Object.assign({},N.o,{fx:null,enter:!1,focus:null});$_(i),N.dv&&Kc()}}function G_(i){for(let t of i.wings){let e=t.font;if(!e||Yc.has(e)||Zc.has(e))continue;if($c(e)){Yc.add(e);continue}Zc.add(e);let n=0,s=a=>{Zc.delete(e),a&&(Yc.add(e),z_())},r=()=>{$c(e)?s(!0):++n>40?s(!1):setTimeout(r,150)};try{document.fonts.load('400 40px "'+e+'"',Jf).then(r,r)}catch{r()}}}var H_=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},Gf=new Jt,Hf=new Jt;function V_(i){N.fx=null;let t=i.fx,e=t&&N.world.byZone.get("fx:"+t.slot);if(!e||!e.length||H_())return;let n=i.wings.find(a=>a.id===t.room),s=t.slot==="centre"?null:n&&n.spots[t.slot];if(t.slot!=="centre"&&!s)return;let r=s?Kt(n.psi,s[0],0,s[1]):[0,0,0];N.fx={list:e,x:r[0],z:r[2],rug:t.slot==="rug",t0:0,T:t.slot==="rug"?420:460},$f(performance.now())}function $f(i){let t=N.fx;if(!t)return;t.t0||(t.t0=i);let e=Math.min(1,(i-t.t0)/t.T),n=1-Math.pow(1-e,3),s=e>.7?Math.sin((e-.7)/.3*Math.PI)*.035:0,r=t.rug?.55+.45*n:.9+.1*n,a=t.rug?1:r-s,o=t.rug?0:.42*(1-n)*(1-n);Gf.makeTranslation(t.x,o,t.z).multiply(Hf.makeScale(r+(t.rug?0:s),a,r+(t.rug?0:s))).multiply(Hf.makeTranslation(-t.x,0,-t.z));for(let c of t.list)c.userData.bucket!=="shade"&&(c.matrix.copy(Gf),c.updateMatrixWorld(!0));if(N.world.dirty=!0,e>=1){for(let c of t.list)c.matrix.identity(),c.updateMatrixWorld(!0);N.fx=null}}function W_(i){if(!N||!N.plan)return;let t=!!i,e=N.dv;if(t!==!!N.deco&&(N.deco=t,N.root.classList.toggle("deco",t),N.ui.reset(),t||N.ui.layout()),N.dv=i||null,Kc(),!t||!N.shown)return;let n=N.plan,s=N.nav,r=(g,p,m)=>s.goTo(g,p,Object.assign({brisk:!0},m)),a=!e||e.room!==i.room||e.slot==="centre"!=(i.slot==="centre")||(e.look||"")!==(i.look||"");if(i.slot==="centre"||i.room==="hall"){if(a){let g=Kt(n.entry.psi,0,0,n.R*.62);r(g[0],g[2],{point:[0,1.1,0]})}return}let o=n.wings.find(g=>g.id===i.room);if(!o)return;let c=o.r0+.45,l=o.r1-.9,h=g=>Math.max(c,Math.min(l,g)),u=(g,p,m)=>{let v=Kt(o.psi,g,0,p),M=m.length===3&&m.world?m:Kt(o.psi,m[0],m[1],m[2]);r(v[0],v[2],{point:M})};if(i.look==="title"){if(a){let g=Kt(o.psi,-o.hw*.45,0,h(o.r0+o.title.along+.3));r(g[0],g[2],{point:o.title.pos})}return}let f=i.slot&&o.spots[i.slot];if(!a&&(!f||X_(Kt(o.psi,f[0],0,f[1]))))return;let d=Math.tan(Math.atan(s.tans()[0])*.6),x;if(!f||i.slot==="rug"){let g=f?f[1]:o.r0+o.L/2;x=[0,h(g-4.6),[0,-.3,g]]}else if(i.slot[0]==="w")x=[-Math.sign(f[0])*o.hw*.5,h(f[1]-3.1),[f[0]*.8,.1,f[1]+.2]];else{let g=i.slot==="c0"||i.slot==="c1",p=Math.max(3,Math.min(5.2,Math.abs(f[0])/d));x=[0,h(f[1]+(g?-p:p)),[0,.35,f[1]]]}u(x[0],x[1],x[2])}var si=new q;function ll(i,t,e){let n=N.world.camera,s=N.canvas;n.updateMatrixWorld(),si.set(i,t,e).applyMatrix4(n.matrixWorldInverse);let r=si.x,a=-si.z;if(a<.15)return{off:r<0?-1:1,dist:a};si.applyMatrix4(n.projectionMatrix);let o=s.clientWidth||window.innerWidth,c=s.clientHeight||window.innerHeight,l={x:(si.x+1)/2*o,y:(1-si.y)/2*c,dist:a,off:0,w:o,h:c};return(Math.abs(si.x)>.97||si.y<-.97||si.y>.9)&&(l.off=si.x<0?-1:1),l}function X_(i){let t=ll(i[0],i[1],i[2]);return!t.off&&t.dist<6.2&&t.x>t.w*.1&&t.x<t.w*.9&&t.y>t.h*.14&&t.y<t.h*.93}function Kc(){let i=N.spotBox,t=N.dv,e=N.plan;if(N.spots=[],!i)return;let n=[],s=t&&t.kinds||[];if(t&&e&&s.includes("centre"))n.push({slot:"centre",pos:[0,0,0],full:!!e.centre});else if(t&&e&&s.length){let o=e.wings.find(c=>c.id===t.room);if(o)for(let c of["c0","c1","wl","wr","c2","c3","rug"]){if(!s.includes(Ho(c)))continue;let l=o.spots[c];n.push({slot:c,wing:o,sp:l,pos:Kt(o.psi,l[0],0,l[1]),full:c==="rug"?!!o.rug:o.pieces.some(h=>h.slot===c)})}}let r=N.o&&N.o.trySlot,a=new Map([...i.children].map(o=>[o.dataset.slot,o]));for(let o of n){let c=a.get(o.slot);c?a.delete(o.slot):(c=document.createElement("button"),c.type="button",c.dataset.slot=o.slot,c.append(document.createElement("i")),c.addEventListener("click",l=>{l.detail===0&&N.o.spot&&N.o.spot(c.dataset.slot)}),i.append(c)),o.kind=Ho(o.slot),o.el=c,o.key="",c.className="h3spot k-"+o.kind+(o.slot===t.slot?" on":"")+(o.full?" full":"")+(r===o.slot?" try":""),c.setAttribute("aria-label",Zu[o.slot]+(o.full?"":": empty")),N.spots.push(o)}for(let o of a.values())o.remove();Kf()}function Kf(){let i=N.spots;if(!i||!i.length)return;let t={"-1":0,1:0};for(let e of i){let n=ll(e.pos[0],.02,e.pos[2]),s;if(n.off){let o=t[n.off]++,c=N.canvas.clientWidth||window.innerWidth,l=N.canvas.clientHeight||window.innerHeight;s=`off${n.off}|translate(${n.off<0?28:c-28}px,${140+o*52}px)`}else{let o=Math.max(.5,Math.min(1.3,4.2/n.dist));s=`on|translate(${n.x.toFixed(1)}px,${n.y.toFixed(1)}px) scale(${o.toFixed(3)})`,e.sx=n.x,e.sy=n.y}if(e.off=n.off,s===e.key)continue;e.key=s;let[r,a]=s.split("|");e.el.classList.toggle("gone",r==="gone"),e.el.classList.toggle("off",r!=="on"),e.el.classList.toggle("offl",r==="off-1"),e.el.classList.toggle("offr",r==="off1"),e.el.style.transform=a}}function q_(i,t){let e=null,n=46;for(let s of N.spots||[]){if(!s.full||s.off||s.kind==="rug")continue;let r=ll(s.pos[0],.05,s.pos[2]),a=ll(s.pos[0],s.kind==="centre"?1.6:.9,s.pos[2]);if(r.off&&a.off)continue;let o=r.x,c=r.y,l=a.x,h=a.y,u=(l-o)**2+(h-c)**2||1,f=Math.max(0,Math.min(1,((i-o)*(l-o)+(t-c)*(h-c))/u)),d=Math.hypot(i-o-f*(l-o),t-c-f*(h-c));d<n&&(n=d,e=s)}return e}var Jc=new Jt,Vf=new Jt;function Y_(i){let t=N.grab;if(!t||i.pointerId!==t.id)return;let e=t.m,n=N.canvas.getBoundingClientRect(),s=i.clientX-n.left,r=i.clientY-n.top;if(!t.on){if(Math.hypot(i.clientX-t.x0,i.clientY-t.y0)<8)return;if(t.list=e.full&&(e.kind==="side"||e.kind==="corner")?N.world.byZone.get("fx:"+e.slot):null,!t.list||!t.list.length){t.dead=!0;return}t.on=!0,N.fx=null,N.root.classList.add("grabbing"),e.el.classList.add("lift")}if(t.dead)return;i.preventDefault();let a=N.world.camera.position,o=N.nav.ray(s,r);if(o[1]>-.03)return;let c=-a.y/o[1],l=e.wing,[h,u]=$e(l.psi,a.x+o[0]*c,a.z+o[2]*c);h=Math.max(-(l.hw-.35),Math.min(l.hw-.35,h)),u=Math.max(l.r0+.35,Math.min(l.r1-.35,u));let f=e,d=1/0;for(let m of N.spots){if(m.kind!==e.kind)continue;let v=Math.hypot(m.sp[0]-h,m.sp[1]-u);v<d&&(d=v,f=m)}f!==t.over&&(t.over&&t.over.el.classList.remove("over"),t.over=f,f!==e&&f.el.classList.add("over"));let x=Kt(l.psi,h,0,u),g=e.kind==="side"&&f!==e,p=m=>(Jc.makeTranslation(x[0],m,x[2]),g&&Jc.multiply(Vf.makeRotationY(Math.PI)),Jc.multiply(Vf.makeTranslation(-e.pos[0],0,-e.pos[2])));for(let m of t.list)m.matrix.copy(p(m.userData.bucket==="shade"?0:.14)),m.updateMatrixWorld(!0);N.world.dirty=!0}function Wf(i,t){let e=N.grab;if(!e||i&&i.pointerId!==e.id)return;if(N.grab=null,N.root.classList.remove("grabbing"),!e.on){t&&!e.dead&&N.o.spot&&N.o.spot(e.m.slot);return}e.m.el.classList.remove("lift"),e.over&&e.over.el.classList.remove("over");let n=()=>{for(let s of e.list)s.matrix.identity(),s.updateMatrixWorld(!0);N.world.dirty=!0};if(t&&e.over&&e.over!==e.m&&N.o.move){let s=N.sig;N.o.move(e.m.slot,e.over.slot),N.sig===s&&n()}else n()}var cs=new q;function Z_(i,t,e){let n=N.world.camera,s=N.canvas;if(n.updateMatrixWorld(),cs.set(i,t,e).project(n),cs.z>1||cs.z<-1||Math.abs(cs.x)>1.05||Math.abs(cs.y)>1.05)return null;let r=s.clientWidth||window.innerWidth,a=s.clientHeight||window.innerHeight;return{x:(cs.x+1)/2*r,y:(1-cs.y)/2*a}}function J_(i){let t=document.createElement("div");t.id="hall3d";let e=document.createElement("canvas");e.className="h3view";let n=document.createElement("div");n.className="h3ui";let s=document.createElement("div");s.className="h3spots",t.append(e,n,s);let r=document.getElementById("app");document.body.insertBefore(t,r||null),N={root:t,canvas:e,spotBox:s,spots:[],dv:null,grab:null,o:i,gen:0,sig:"",mark:null,raf:0,shown:!1,plan:null,atlasLong:Xf};let a=N.world=new nl(e,{hi:g=>Yf(g,D_)}),o=N.sound=new al(!!i.sound),c=!0;N.quiet=g=>{c=g};let l=N.nav=new il(a,{ctx:g=>N.ui&&N.ui.setCtx(g),toast:g=>N.ui&&N.ui.toast(g),quick:g=>N.ui&&N.ui.openQuick(g),empty:g=>{N.o.pick&&N.o.pick(g.x.id)},chat:g=>N.ui&&N.ui.chat(g),fade:g=>N.ui&&N.ui.fade(g),step:(g,p)=>o.step(g,p),enter:(g,p,m)=>{o.setSpace(p?"room":"hall"),p&&m!==""&&!c&&o.chime(),N.o.room&&N.o.room(p?p.id:null)},used:g=>N.ui&&N.ui.used(g),tap:()=>!!N.deco||!!N.ui&&N.ui.tapped(),leave:()=>N.o.leave()});N.ui=new rl(n,{nav:l,sound:o,get plan(){return N.plan},project:Z_,thumb:O_,leave:()=>N.o.leave(),paint:g=>N.o.paint(g),repaint:g=>N.o.repaint(g),share:g=>N.o.share(g),view:g=>N.o.view&&N.o.view(g),pick:g=>N.o.pick&&N.o.pick(g),quick:g=>N.o.quick&&N.o.quick(g)}),l.attach(e),t.addEventListener("pointerdown",g=>{if(!N.deco||N.grab||!N.spots.length||g.pointerType==="mouse"&&g.button!==0)return;let p=g.target.closest&&g.target.closest(".h3spot"),m=e.getBoundingClientRect(),v=p?N.spots.find(M=>M.el===p):g.target===e?q_(g.clientX-m.left,g.clientY-m.top):null;v&&(g.stopPropagation(),N.grab={m:v,id:g.pointerId,x0:g.clientX,y0:g.clientY,on:!1})},!0),window.addEventListener("pointermove",Y_,{passive:!1}),window.addEventListener("pointerup",g=>Wf(g,!0)),window.addEventListener("pointercancel",g=>Wf(g,!1));let h="";N.fit=()=>{if(!N.shown)return;let g=e.clientWidth||window.innerWidth,p=e.clientHeight||window.innerHeight,m=window.devicePixelRatio||1,v=g+"x"+p+"@"+m;v!==h&&(h=v,a.resize(g,p,m),l.resize(g,p),N.ui.layout(),l.update(0),a.render())},window.addEventListener("resize",N.fit),window.ResizeObserver&&new ResizeObserver(N.fit).observe(e),window.addEventListener("keydown",g=>{if(!N.shown)return;let p=g.target;p&&(p.tagName==="INPUT"||p.tagName==="TEXTAREA")||N.deco||(N.ui.key(g)||l.key(g))&&g.preventDefault()}),t.addEventListener("pointerup",()=>{o.on&&o.start()},!0),document.addEventListener("visibilitychange",()=>{N.shown&&(document.hidden?o.rest():(o.wake(),N.lastT=0,a.dirty=!0))}),e.addEventListener("webglcontextrestored",()=>{a.dirty=!0});let u=0,f=0,d=[];N.lastT=0;let x=g=>{if(N.raf=0,!N.shown)return;let p=N.lastT?(g-N.lastT)/1e3:.016;N.lastT=g;let m=l.update(Math.min(p,.1));if(N.fx&&$f(g),a.dirty&&a.render(),N.deco&&Kf(),N.ui.talker&&N.ui.placeBub(),m&&u<kf.length-1){if(p<.4&&d.push(p),d.length>=30){let v=d.sort((M,S)=>M-S)[15];d=[],f=v>.024?f+1:0,f>=2&&(f=0,u++,a.setQuality(kf[u]),a.dirty=!0)}}else m||(d=[]);N.raf=requestAnimationFrame(x)};N.loop=()=>{N.raf||(N.lastT=0,N.raf=requestAnimationFrame(x))},window.__hall={get spots(){return N.spots},get world(){return N.world},get nav(){return N.nav},get ui(){return N.ui},get plan(){return N.plan},fontReady:$c,stats:()=>N.world.stats()}}function $_(i){N||J_(i),N.o=i,N.sound.on=!!i.sound,N.sound.out&&N.sound.setOn(!!i.sound);let t=B_(i),e=!N.plan,n=!N.shown;t!==N.sig&&(N.sig=t,k_(i));let s=i.focus&&N.plan.items.find(a=>a.id===i.focus);if(!n){s&&N.nav.toItem(s);return}N.shown=!0,N.root.hidden=!1,document.body.classList.add("h3on"),N.quiet(!0),N.fit();let r=!i.enter&&N.mark&&Date.now()-N.mark.at<N_?N.mark.b:null;if(r)N.nav.restore(r),N.ui.reset(),s&&N.nav.toItem(s);else if(s){let a=N.plan;N.ui.reset(),N.nav.jump(a.start.x,a.start.z,a.start.yaw,0),N.nav.toItem(s)}else{let a=N.plan;N.ui.reset(),N.nav.jump(a.start.x,a.start.z,a.start.yaw,0);let o=N.nav.midSpot();N.nav.goTo(o.x,o.z,{yaw:o.yaw,done:()=>{N.o.hint&&N.ui.hintStart()}})}N.nav.update(0),N.world.render(),N.quiet(!1),N.loop(),e&&(document.documentElement.dataset.hall3d="1")}function Gb(){if(!(!N||!N.shown)){try{N.mark={b:N.nav.bookmark(),at:Date.now()}}catch{N.mark=null}N.shown=!1,N.ui.reset(),N.root.hidden=!0,document.body.classList.remove("h3on"),N.raf&&cancelAnimationFrame(N.raf),N.raf=0,N.sound.rest()}}export{Gb as closeHall,W_ as decoView,$c as fontReady,zb as hallOk,$_ as openHall};
