var Qc=0,ml=1,jc=2;var $s=1,th=2,xs=3,yi=0,je=1,kn=2,Fi=0,_s=1,gl=2,xl=3,_l=4,Ca=5;var ei=100,eh=101,nh=102,ih=103,sh=104,Qs=200,js=201,rh=202,ah=203,yl=204,vl=205,oh=206,lh=207,tr=208,ch=209,hh=210,uh=211,dh=212,fh=213,ph=214,Qr=0,jr=1,ta=2,ls=3,ea=4,na=5,ia=6,sa=7,Ml=0,mh=1,gh=2,zn=0,Sl=1,bl=2,wl=3,Tl=4,El=5,Al=6,Rl=7;var Cl=300,Oi=301,ys=302,Ia=303,Pa=304,cs=1e3,Dn=1001,ra=1002,Ue=1003,xh=1004;var er=1005;var ke=1006,La=1007;var En=1008;var un=1009,Il=1010,Pl=1011,vs=1012,Na=1013,An=1014,Rn=1015,Cn=1016,Da=1017,Ua=1018,Bi=1020,Ll=35902,Nl=35899,Dl=1021,Ul=1022,In=1023,jn=1026,ni=1027,Fl=1028,Fa=1029,vi=1030,Oa=1031;var Ba=1033,nr=33776,ir=33777,sr=33778,rr=33779,ka=35840,za=35841,Ga=35842,Ha=35843,Va=36196,Wa=37492,Xa=37496,qa=37488,Ya=37489,ar=37490,Za=37491,Ja=37808,Ka=37809,$a=37810,Qa=37811,ja=37812,to=37813,eo=37814,no=37815,io=37816,so=37817,ro=37818,ao=37819,oo=37820,lo=37821,co=36492,ho=36494,uo=36495,fo=36283,po=36284,or=36285,mo=36286;var Us=2300,aa=2301,Kr=2302,cl=2303,hl=2400,ul=2401,dl=2402;var _h=3200;var go=0,yh=1,Pn="",Xe="srgb",Fs="srgb-linear",Os="linear",ue="srgb";var $r=7680;var vh=519,Mh=512,Sh=513,bh=514,Ol=515,wh=516,Th=517,Bl=518,kl=519,Eh=35044;var zl="300 es",gn=2e3,Bs=2001;function rd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ad(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ah(){let i=ks("canvas");return i.style.display="block",i}var Pc={},hs=null;function Gl(...i){let t="THREE."+i.shift();hs?hs("log",t,...i):console.log(t,...i)}function Rh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Rh(i);let t="THREE."+i.shift();if(hs)hs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=Rh(i);let t="THREE."+i.shift();if(hs)hs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ds(...i){let t=i.join(" ");t in Pc||(Pc[t]=!0,zt(...i))}function Ch(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ih={[Qr]:Qr,[ta]:ia,[ea]:ea,[ls]:na,[jr]:jr,[ia]:ta,[sa]:sa,[na]:ls},Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ho=Math.PI/180,oa=180/Math.PI;function lr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function od(i,t){return(i%t+t)%t}function Vo(i,t,e){return(1-e)*i+e*t}function Ph(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ld(i,t){if(t.constructor===Float32Array)return i;let e=Hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function cd(i,t){if(t.constructor===Float32Array)return i;let e=Hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ne=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||c!==d||l!==f||h!==g){let p=c*d+l*f+h*g+u*x;p<0&&(d=-d,f=-f,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),M=Math.sin(v);m=Math.sin(m*v)/M,o=Math.sin(o*v)/M,c=c*m+d*o,l=l*m+f*o,h=h*m+g*o,u=u*m+x*o}else{c=c*m+d*o,l=l*m+f*o,h=h*m+g*o,u=u*m+x*o;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-o*f,t[e+2]=l*g+h*f+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wo.copy(this).projectOnVector(t),this.sub(Wo)}reflect(t){return this.sub(Wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wo=new W,Lc=new On,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],p=s[3],m=s[6],v=s[1],M=s[4],w=s[7],T=s[2],E=s[5],_=s[8];return r[0]=a*x+o*v+c*T,r[3]=a*p+o*M+c*E,r[6]=a*m+o*w+c*_,r[1]=l*x+h*v+u*T,r[4]=l*p+h*M+u*E,r[7]=l*m+h*w+u*_,r[2]=d*x+f*v+g*T,r[5]=d*p+f*M+g*E,r[8]=d*m+f*w+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xo.makeScale(t,e)),this}rotate(t){return Ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xo.makeRotation(-t)),this}translate(t,e){return Ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xo=new Gt,Nc=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hd(){let i={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?Os:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fs]:{primaries:t,whitePoint:n,transfer:Os,toXYZ:Nc,fromXYZ:Dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Nc,fromXYZ:Dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var ee=hd();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zi,la=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zi===void 0&&(Zi=ks("canvas")),Zi.width=t.width,Zi.height=t.height;let s=Zi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ud=0,us=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qo(s[a].image)):r.push(qo(s[a]))}else r=qo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?la.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var dd=0,Yo=new W,ze=class i extends Fn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Dn,s=Dn,r=ke,a=En,o=In,c=un,l=i.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=lr(),this.name="",this.source=new us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yo).x}get height(){return this.source.getSize(Yo).y}get depth(){return this.source.getSize(Yo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cs:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cs:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Cl;ze.DEFAULT_ANISOTROPY=1;var Te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,w=(f+1)/2,T=(m+1)/2,E=(h+d)/4,_=(u+x)/4,S=(g+p)/4;return M>w&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=_/n):w>T?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=E/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ca=class extends Fn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new us(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends ca{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zs=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ha=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,p)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ji.setFromMatrixColumn(t,0).length(),r=1/Ji.setFromMatrixColumn(t,1).length(),a=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*c,f=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fd,t,pd)}lookAt(t,e,n){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),oi.crossVectors(n,an),oi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),oi.crossVectors(n,an)),oi.normalize(),Ir.crossVectors(an,oi),s[0]=oi.x,s[4]=Ir.x,s[8]=an.x,s[1]=oi.y,s[5]=Ir.y,s[9]=an.y,s[2]=oi.z,s[6]=Ir.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],M=n[7],w=n[11],T=n[15],E=s[0],_=s[4],S=s[8],R=s[12],C=s[1],I=s[5],F=s[9],z=s[13],P=s[2],B=s[6],q=s[10],V=s[14],it=s[3],N=s[7],X=s[11],K=s[15];return r[0]=a*E+o*C+c*P+l*it,r[4]=a*_+o*I+c*B+l*N,r[8]=a*S+o*F+c*q+l*X,r[12]=a*R+o*z+c*V+l*K,r[1]=h*E+u*C+d*P+f*it,r[5]=h*_+u*I+d*B+f*N,r[9]=h*S+u*F+d*q+f*X,r[13]=h*R+u*z+d*V+f*K,r[2]=g*E+x*C+p*P+m*it,r[6]=g*_+x*I+p*B+m*N,r[10]=g*S+x*F+p*q+m*X,r[14]=g*R+x*z+p*V+m*K,r[3]=v*E+M*C+w*P+T*it,r[7]=v*_+M*I+w*B+T*N,r[11]=v*S+M*F+w*q+T*X,r[15]=v*R+M*z+w*V+T*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15],v=c*f-l*d,M=o*f-l*u,w=o*d-c*u,T=a*f-l*h,E=a*d-c*h,_=a*u-o*h;return e*(x*v-p*M+m*w)-n*(g*v-p*T+m*E)+s*(g*M-x*T+m*_)-r*(g*w-x*E+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=e*o-n*a,M=e*c-s*a,w=e*l-r*a,T=n*c-s*o,E=n*l-r*o,_=s*l-r*c,S=h*x-u*g,R=h*p-d*g,C=h*m-f*g,I=u*p-d*x,F=u*m-f*x,z=d*m-f*p,P=v*z-M*F+w*I+T*C-E*R+_*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return t[0]=(o*z-c*F+l*I)*B,t[1]=(s*F-n*z-r*I)*B,t[2]=(x*_-p*E+m*T)*B,t[3]=(d*E-u*_-f*T)*B,t[4]=(c*C-a*z-l*R)*B,t[5]=(e*z-s*C+r*R)*B,t[6]=(p*w-g*_-m*M)*B,t[7]=(h*_-d*w+f*M)*B,t[8]=(a*F-o*C+l*S)*B,t[9]=(n*C-e*F-r*S)*B,t[10]=(g*E-x*w+m*v)*B,t[11]=(u*w-h*E-f*v)*B,t[12]=(o*R-a*I-c*S)*B,t[13]=(e*I-n*R+s*S)*B,t[14]=(x*M-g*T-p*v)*B,t[15]=(h*T-u*M+d*v)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,x=a*h,p=a*u,m=o*u,v=c*l,M=c*h,w=c*u,T=n.x,E=n.y,_=n.z;return s[0]=(1-(x+m))*T,s[1]=(f+w)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(f-w)*E,s[5]=(1-(d+m))*E,s[6]=(p+v)*E,s[7]=0,s[8]=(g+M)*_,s[9]=(p-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ji.set(s[0],s[1],s[2]).length(),o=Ji.set(s[4],s[5],s[6]).length(),c=Ji.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);let l=1/a,h=1/o,u=1/c;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,e.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=gn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===gn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Bs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=gn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===gn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Bs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ji=new W,Sn=new se,fd=new W(0,0,0),pd=new W(1,1,1),oi=new W,Ir=new W,an=new W,Uc=new se,Fc=new On,fi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},md=0,Oc=new W,Ki=new On,Yn=new se,Pr=new W,Is=new W,gd=new W,xd=new On,Bc=new W(1,0,0),kc=new W(0,1,0),zc=new W(0,0,1),Gc={type:"added"},_d={type:"removed"},$i={type:"childadded",child:null},Zo={type:"childremoved",child:null},_n=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new fi,n=new On,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Gt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(Bc,t)}rotateY(t){return this.rotateOnAxis(kc,t)}rotateZ(t){return this.rotateOnAxis(zc,t)}translateOnAxis(t,e){return Oc.copy(t).applyQuaternion(this.quaternion),this.position.add(Oc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bc,t)}translateY(t){return this.translateOnAxis(kc,t)}translateZ(t){return this.translateOnAxis(zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pr.copy(t):Pr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Is,Pr,this.up):Yn.lookAt(Pr,Is,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Yn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gc),$i.child=t,this.dispatchEvent($i),$i.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_d),Zo.child=t,this.dispatchEvent(Zo),Zo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gc),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,xd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_n.DEFAULT_UP=new W(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},yd={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function Jo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=od(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Jo(a,r,t+1/3),this.g=Jo(a,r,t),this.b=Jo(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=Lh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ee.workingToColorSpace(We.copy(this),t),Math.round(ie(We.r*255,0,255))*65536+Math.round(ie(We.g*255,0,255))*256+Math.round(ie(We.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(We.copy(this),e);let n=We.r,s=We.g,r=We.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Xe){ee.workingToColorSpace(We.copy(this),t);let e=We.r,n=We.g,s=We.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Lr);let n=Vo(li.h,Lr.h,e),s=Vo(li.s,Lr.s,e),r=Vo(li.l,Lr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new ae;ae.NAMES=Lh;var Hs=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bn=new W,Zn=new W,Ko=new W,Jn=new W,Qi=new W,ji=new W,Hc=new W,$o=new W,Qo=new W,jo=new W,tl=new Te,el=new Te,nl=new Te,di=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Zn.subVectors(n,e),Ko.subVectors(t,e);let a=bn.dot(bn),o=bn.dot(Zn),c=bn.dot(Ko),l=Zn.dot(Zn),h=Zn.dot(Ko),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(a,Jn.y),c.addScaledVector(o,Jn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return tl.setScalar(0),el.setScalar(0),nl.setScalar(0),tl.fromBufferAttribute(t,e),el.fromBufferAttribute(t,n),nl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tl,r.x),a.addScaledVector(el,r.y),a.addScaledVector(nl,r.z),a}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Zn.subVectors(t,e),bn.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),bn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Qi.subVectors(s,n),ji.subVectors(r,n),$o.subVectors(t,n);let c=Qi.dot($o),l=ji.dot($o);if(c<=0&&l<=0)return e.copy(n);Qo.subVectors(t,s);let h=Qi.dot(Qo),u=ji.dot(Qo);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Qi,a);jo.subVectors(t,r);let f=Qi.dot(jo),g=ji.dot(jo);if(g>=0&&f<=g)return e.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(ji,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Hc.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Hc,o);let m=1/(p+x+d);return a=x*m,o=d*m,e.copy(n).addScaledVector(Qi,a).addScaledVector(ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),Dr.subVectors(this.max,Ps),ts.subVectors(t.a,Ps),es.subVectors(t.b,Ps),ns.subVectors(t.c,Ps),ci.subVectors(es,ts),hi.subVectors(ns,es),Ci.subVectors(ts,ns);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ci.z,Ci.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ci.z,0,-Ci.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ci.y,Ci.x,0];return!il(e,ts,es,ns,Dr)||(e=[1,0,0,0,1,0,0,0,1],!il(e,ts,es,ns,Dr))?!1:(Ur.crossVectors(ci,hi),e=[Ur.x,Ur.y,Ur.z],il(e,ts,es,ns,Dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Kn=[new W,new W,new W,new W,new W,new W,new W,new W],wn=new W,Nr=new pi,ts=new W,es=new W,ns=new W,ci=new W,hi=new W,Ci=new W,Ps=new W,Dr=new W,Ur=new W,Ii=new W;function il(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ii.fromArray(i,r);let o=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),c=t.dot(Ii),l=e.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ce=new W,Fr=new ne,vd=0,Un=class extends Fn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?Hl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fr.fromBufferAttribute(this,e),Fr.applyMatrix3(t),this.setXY(e,Fr.x,Fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ld(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cd(t,this.array)}};var Ni=class extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Di=class extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}},Md=new pi,Ls=new W,sl=new W,fs=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Md.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);let e=Ls.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(sl)),this.expandByPoint(Ls.copy(t.center).sub(sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sd=0,mn=new se,rl=new _n,is=new W,on=new pi,Ns=new pi,De=new W,cn=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rd(t)?Di:Ni)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return rl.lookAt(t),rl.updateMatrix(),this.applyMatrix4(rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ns.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(on.min,Ns.min),on.expandByPoint(De),De.addVectors(on.max,Ns.max),on.expandByPoint(De)):(on.expandByPoint(Ns.min),on.expandByPoint(Ns.max))}on.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)De.fromBufferAttribute(o,l),c&&(is.fromBufferAttribute(t,l),De.add(is)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Un(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new W,c[R]=new W;let h=new W,u=new W,d=new W,f=new ne,g=new ne,x=new ne,p=new W,m=new W;function v(R,C,I){l[R]=l[C]=l[I]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,R),g.fromBufferAttribute(r,C),x.fromBufferAttribute(r,I),u.sub(h),d.sub(h),g.sub(f),x.sub(f);let F=1/(g.x*x.y-x.x*g.y);isFinite(F)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(F),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(F),o[R].add(p),o[C].add(p),o[I].add(p),c[R].add(m),c[C].add(m),c[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,C=M.length;R<C;++R){let I=M[R],F=I.start,z=I.count;for(let P=F,B=F+z;P<B;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let w=new W,T=new W,E=new W,_=new W;function S(R){E.fromBufferAttribute(s,R),_.copy(E);let C=o[R];w.copy(C),w.sub(E.multiplyScalar(E.dot(C))).normalize(),T.crossVectors(_,C);let F=T.dot(c[R])<0?-1:1;a.setXYZW(R,w.x,w.y,w.z,F)}for(let R=0,C=n.count;R<C;++R)l[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new W,r=new W,a=new W,o=new W,c=new W,l=new W,h=new W,u=new W;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new Un(d,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var al=new W,bd=new W,wd=new Gt,Tn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=al.subVectors(n,e).cross(bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(al),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wd.getNormalMatrix(t),s=this.coplanarPoint(al).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Td=0,mi=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=lr(),this.name="",this.type="Material",this.blending=_s,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=vl,this.blendEquation=ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $n=new W,ol=new W,Or=new W,Br=new W,ua=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ol.copy(t).add(e).multiplyScalar(.5),Or.copy(e).sub(t).normalize(),Br.copy(this.origin).sub(ol);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Or),o=Br.dot(this.direction),c=-Br.dot(Or),l=Br.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ol).addScaledVector(Or,d),f}intersectSphere(t,e){if(t.radius<0)return null;$n.subVectors(t.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=n.x-a.x,v=n.y-a.y,M=n.z-a.z,w=Math.abs(c),T=Math.abs(l),E=Math.abs(h),_,S,R,C,I,F,z,P,B,q,V,it;if(w>=T&&w>=E?(R=c,F=u,B=g,it=m,c>=0?(_=l,S=h,C=d,I=f,z=x,P=p,q=v,V=M):(_=h,S=l,C=f,I=d,z=p,P=x,q=M,V=v)):T>=E?(R=l,F=d,B=x,it=v,l>=0?(_=h,S=c,C=f,I=u,z=p,P=g,q=M,V=m):(_=c,S=h,C=u,I=f,z=g,P=p,q=m,V=M)):(R=h,F=f,B=p,it=M,h>=0?(_=c,S=l,C=u,I=d,z=g,P=x,q=m,V=v):(_=l,S=c,C=d,I=u,z=x,P=g,q=v,V=m)),R===0)return null;let N=_/R,X=S/R,K=1/R,at=C-N*F,ot=I-X*F,G=z-N*B,ht=P-X*B,mt=q-N*it,Tt=V-X*it,lt=mt*ht-Tt*G,Ft=at*Tt-ot*mt,Qt=G*ot-ht*at;if(s){if(lt<0||Ft<0||Qt<0)return null}else if((lt<0||Ft<0||Qt<0)&&(lt>0||Ft>0||Qt>0))return null;let Y=lt+Ft+Qt;if(Y===0)return null;let st=K*(lt*F+Ft*B+Qt*it);return(Y>0?st<0:st>0)?null:this.at(st/Y,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yn=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vc=new se,Pi=new ua,kr=new fs,Wc=new W,zr=new W,Gr=new W,Hr=new W,ll=new W,Vr=new W,Xc=new W,Wr=new W,Qe=class extends _n{constructor(t=new cn,e=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Vr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(ll.fromBufferAttribute(u,t),a?Vr.addScaledVector(ll,h):Vr.addScaledVector(ll.sub(e),h))}e.add(Vr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!(kr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(kr,Wc)===null||Pi.origin.distanceToSquared(Wc)>(t.far-t.near)**2))&&(Vc.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(Vc),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let w=v,T=M;w<T;w+=3){let E=o.getX(w),_=o.getX(w+1),S=o.getX(w+2);s=Xr(this,m,t,n,l,h,u,E,_,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=o.getX(p),M=o.getX(p+1),w=o.getX(p+2);s=Xr(this,a,t,n,l,h,u,v,M,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let w=v,T=M;w<T;w+=3){let E=w,_=w+1,S=w+2;s=Xr(this,m,t,n,l,h,u,E,_,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=p,M=p+1,w=p+2;s=Xr(this,a,t,n,l,h,u,v,M,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ed(i,t,e,n,s,r,a,o){let c;if(t.side===je?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===yi,o),c===null)return null;Wr.copy(o),Wr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Wr);return l<e.near||l>e.far?null:{distance:l,point:Wr.clone(),object:i}}function Xr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,zr),i.getVertexPosition(c,Gr),i.getVertexPosition(l,Hr);let h=Ed(i,t,e,n,zr,Gr,Hr,Xc);if(h){let u=new W;di.getBarycoord(Xc,zr,Gr,Hr,u),s&&(h.uv=di.getInterpolatedAttribute(s,o,c,l,u,new ne)),r&&(h.uv1=di.getInterpolatedAttribute(r,o,c,l,u,new ne)),a&&(h.normal=di.getInterpolatedAttribute(a,o,c,l,u,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new W,materialIndex:0};di.getNormal(zr,Gr,Hr,d.normal),h.face=d,h.barycoord=u}return h}var da=class extends ze{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ue,h=Ue,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Li=new fs,Ad=new ne(.5,.5),qr=new W,Ui=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],M=r[13],w=r[14],T=r[15];if(s[0].setComponents(l-a,f-h,m-g,T-v).normalize(),s[1].setComponents(l+a,f+h,m+g,T+v).normalize(),s[2].setComponents(l+o,f+u,m+x,T+M).normalize(),s[3].setComponents(l-o,f-u,m-x,T-M).normalize(),n)s[4].setComponents(c,d,p,w).normalize(),s[5].setComponents(l-c,f-d,m-p,T-w).normalize();else if(s[4].setComponents(l-c,f-d,m-p,T-w).normalize(),e===gn)s[5].setComponents(l+c,f+d,m+p,T+w).normalize();else if(e===Bs)s[5].setComponents(c,d,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){Li.center.set(0,0,0);let e=Ad.distanceTo(t.center);return Li.radius=.7071067811865476+e,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qr.x=s.normal.x>0?t.max.x:t.min.x,qr.y=s.normal.y>0?t.max.y:t.min.y,qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qc=new se,fa=class i{constructor(){this.coordinateSystem=gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(qc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ui),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Vs=class extends ze{constructor(t=[],e=Oi,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ws=class extends ze{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ti=class extends ze{constructor(t,e,n=An,s,r,a,o=Ue,c=Ue,l,h=jn,u=1){if(h!==jn&&h!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xs=class extends ti{constructor(t,e=An,n=Oi,s,r,a=Ue,o=Ue,c,l=jn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qs=class extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ps=class i extends cn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2));function g(x,p,m,v,M,w,T,E,_,S,R){let C=w/_,I=T/S,F=w/2,z=T/2,P=E/2,B=_+1,q=S+1,V=0,it=0,N=new W;for(let X=0;X<q;X++){let K=X*I-z;for(let at=0;at<B;at++){let ot=at*C-F;N[x]=ot*v,N[p]=K*M,N[m]=P,l.push(N.x,N.y,N.z),N[x]=0,N[p]=0,N[m]=E>0?1:-1,h.push(N.x,N.y,N.z),u.push(at/_),u.push(1-X/S),V+=1}}for(let X=0;X<S;X++)for(let K=0;K<_;K++){let at=d+K+B*X,ot=d+K+B*(X+1),G=d+(K+1)+B*(X+1),ht=d+(K+1)+B*X;c.push(at,ot,ht),c.push(ot,G,ht),it+=6}o.addGroup(f,it,R),f+=it,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ys=class i extends cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*d-a;for(let M=0;M<l;M++){let w=M*u-r;g.push(w,-v,0),x.push(0,0,1),p.push(M/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let M=v+l*m,w=v+l*(m+1),T=v+1+l*(m+1),E=v+1+l*m;f.push(M,w,E),f.push(w,T,E)}this.setIndex(f),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Zs=class i extends cn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new W,g=new ne;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let p=x*(n+1);for(let m=0;m<n;m++){let v=m+p,M=v,w=v+n+1,T=v+n+2,E=v+1;o.push(M,w,E),o.push(w,T,E)}}this.setIndex(o),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Yc(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Yc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=ki(i[e]);for(let s in n)t[s]=n[s]}return t}function Yc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Nh={clone:ki,merge:qe},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=Id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ki(t.uniforms),this.uniformsGroups=Rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pa=class extends Bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ma=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_h,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ga=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ms=class extends mi{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ae(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ss(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Yr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xa=class extends gi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hl,endingEnd:hl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ul:r=t,o=2*e-n;break;case dl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ul:a=t,c=2*n-e;break;case dl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-f)*p+(1.5+f)*x+.5*g,w=f*p-f*x;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+v*a[l+T]+M*a[c+T]+w*a[u+T];return r}},_a=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},ya=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},va=class extends gi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),x=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*x+a[c+p]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let x=a[l+g],p=a[c+g],m=f*d+g*2,v=u[m],M=u[m+1],w=t*d+g*2,T=h[w],E=h[w+1],_=Ld(n,e,v,T,s);r[g]=Dh(_,x,M,E,p)}return r}};function Dh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Pd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ld(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Dh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Pd(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ss(e,this.TimeBufferType),this.values=ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ss(t.times,Array),values:ss(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Yr(t.settings)&&(n.settings={inTangents:ss(t.settings.inTangents,Array),outTangents:ss(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new va(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Us:e=this.InterpolantFactoryMethodDiscrete;break;case aa:e=this.InterpolantFactoryMethodLinear;break;case Kr:e=this.InterpolantFactoryMethodSmooth;break;case cl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return aa;case this.InterpolantFactoryMethodSmooth:return Kr;case this.InterpolantFactoryMethodBezier:return cl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Yr(this.settings)&&(Zc(this.settings.inTangents,t),Zc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Yr(this.settings)&&(Jc(this.settings.inTangents,t),Jc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ht("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ht("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&ad(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ht("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Yr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Jc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=aa;var xi=class extends hn{constructor(t,e,n){super(t,e,n)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Us;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};Ma.prototype.ValueTypeName="color";var Sa=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="number";var ba=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)On.slerpFlat(r,0,a,l-o,a,l,c);return r}},Js=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ba(this.times,this.values,this.getValueSize(),t)}};Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends hn{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Us;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};wa.prototype.ValueTypeName="vector";var Ta=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uh=new Ta,Ea=class{constructor(t){this.manager=t!==void 0?t:Uh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=new W,Jr=new On,Nn=new W,Ks=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zr,Jr,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,Jr,Nn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Zr,Jr,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,Jr,Nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ui=new W,Kc=new ne,$c=new ne,$e=class extends Ks{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oa*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,Kc,$c),e.subVectors($c,Kc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ho*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Aa=class extends Ks{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var rs=-90,as=1,gs=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(rs,as,t,e);s.layers=this.layers,this.add(s);let r=new $e(rs,as,t,e);r.layers=this.layers,this.add(r);let a=new $e(rs,as,t,e);a.layers=this.layers,this.add(a);let o=new $e(rs,as,t,e);o.layers=this.layers,this.add(o);let c=new $e(rs,as,t,e);c.layers=this.layers,this.add(c);let l=new $e(rs,as,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ra=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wl="\\[\\]\\.:\\/",Nd=new RegExp("["+Wl+"]","g"),Xl="[^"+Wl+"]",Dd="[^"+Wl.replace("\\.","")+"]",Ud=/((?:WC+[\/:])*)/.source.replace("WC",Xl),Fd=/(WCOD+)?/.source.replace("WCOD",Dd),Od=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xl),Bd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xl),kd=new RegExp("^"+Ud+Fd+Od+Bd+"$"),zd=["material","materials","bones","map"],fl=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nd,"")}static parseTrackName(t){let e=kd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=fl;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wx=new Float32Array(1);var pl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ql(i,t,e,n){let s=Gd(n);switch(e){case Dl:return i*t;case Fl:return i*t/s.components*s.byteLength;case Fa:return i*t/s.components*s.byteLength;case vi:return i*t*2/s.components*s.byteLength;case Oa:return i*t*2/s.components*s.byteLength;case Ul:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case Ba:return i*t*4/s.components*s.byteLength;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case za:case Ha:return Math.max(i,16)*Math.max(t,8)/4;case ka:case Ga:return Math.max(i,8)*Math.max(t,8)/2;case Va:case Wa:case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:case ar:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case co:case ho:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fo:case po:return Math.ceil(i/4)*Math.ceil(t/4)*8;case or:case mo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gd(i){switch(i){case un:case Il:return{byteLength:1,components:1};case vs:case Pl:case Cn:return{byteLength:2,components:1};case Da:case Ua:return{byteLength:2,components:4};case An:case Na:case Rn:return{byteLength:4,components:1};case Ll:case Nl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function iu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vd(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xd=`#ifdef USE_ALPHAHASH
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
#endif`,qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kd=`#ifdef USE_AOMAP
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
#endif`,$d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sf=`#ifdef USE_IRIDESCENCE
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
#endif`,rf=`#ifdef USE_BUMPMAP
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pf=`#define PI 3.141592653589793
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
} // validated`,mf=`vec3 transformedNormal = objectNormal;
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
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,If=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pf=`#ifdef USE_GRADIENTMAP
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
}`,Lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gf=`PhysicalMaterial material;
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
#endif`,Hf=`uniform sampler2D dfgLUT;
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
}`,Vf=`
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
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$f=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tp=`#if defined( USE_POINTS_UV )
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
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sp=`#if defined( USE_MORPHCOLORS )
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
#endif`,rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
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
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fp=`#ifdef USE_NORMALMAP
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
#endif`,pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cp=`float getShadowMask() {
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
}`,Ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Op=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xp=`uniform sampler2D t2D;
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`uniform float backgroundBlurriness;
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`#include <common>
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
}`,$p=`#if DEPTH_PACKING == 3200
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
}`,Qp=`#define DISTANCE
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
}`,jp=`#define DISTANCE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`uniform float scale;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 diffuse;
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
}`,am=`#define LAMBERT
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
}`,om=`#define LAMBERT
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
}`,lm=`#define MATCAP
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
}`,cm=`#define MATCAP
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
}`,hm=`#define NORMAL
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
}`,um=`#define NORMAL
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
}`,dm=`#define PHONG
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
}`,fm=`#define PHONG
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
}`,pm=`#define STANDARD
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
}`,mm=`#define STANDARD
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
}`,gm=`#define TOON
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
}`,xm=`#define TOON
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
}`,_m=`uniform float size;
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
}`,ym=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,Mm=`uniform vec3 color;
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
}`,Sm=`uniform float rotation;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Wd,alphahash_pars_fragment:Xd,alphamap_fragment:qd,alphamap_pars_fragment:Yd,alphatest_fragment:Zd,alphatest_pars_fragment:Jd,aomap_fragment:Kd,aomap_pars_fragment:$d,batching_pars_vertex:Qd,batching_vertex:jd,begin_vertex:tf,beginnormal_vertex:ef,bsdfs:nf,iridescence_fragment:sf,bumpmap_pars_fragment:rf,clipping_planes_fragment:af,clipping_planes_pars_fragment:of,clipping_planes_pars_vertex:lf,clipping_planes_vertex:cf,color_fragment:hf,color_pars_fragment:uf,color_pars_vertex:df,color_vertex:ff,common:pf,defaultnormal_vertex:mf,displacementmap_pars_vertex:gf,displacementmap_vertex:xf,emissivemap_fragment:_f,emissivemap_pars_fragment:yf,colorspace_fragment:vf,colorspace_pars_fragment:Mf,envmap_fragment:Sf,envmap_common_pars_fragment:bf,envmap_pars_fragment:wf,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Ff,envmap_vertex:Ef,fog_vertex:Af,fog_pars_vertex:Rf,fog_fragment:Cf,fog_pars_fragment:If,gradientmap_pars_fragment:Pf,lightmap_pars_fragment:Lf,lights_lambert_fragment:Nf,lights_lambert_pars_fragment:Df,lights_pars_begin:Uf,lights_toon_fragment:Of,lights_toon_pars_fragment:Bf,lights_phong_fragment:kf,lights_phong_pars_fragment:zf,lights_physical_fragment:Gf,lights_physical_pars_fragment:Hf,lights_fragment_begin:Vf,lights_fragment_maps:Wf,lights_fragment_end:Xf,lightprobes_pars_fragment:qf,logdepthbuf_fragment:Yf,logdepthbuf_pars_fragment:Zf,logdepthbuf_pars_vertex:Jf,logdepthbuf_vertex:Kf,map_fragment:$f,map_pars_fragment:Qf,map_particle_fragment:jf,map_particle_pars_fragment:tp,metalnessmap_fragment:ep,metalnessmap_pars_fragment:np,morphinstance_vertex:ip,morphcolor_vertex:sp,morphnormal_vertex:rp,morphtarget_pars_vertex:ap,morphtarget_vertex:op,normal_fragment_begin:lp,normal_fragment_maps:cp,normal_pars_fragment:hp,normal_pars_vertex:up,normal_vertex:dp,normalmap_pars_fragment:fp,clearcoat_normal_fragment_begin:pp,clearcoat_normal_fragment_maps:mp,clearcoat_pars_fragment:gp,iridescence_pars_fragment:xp,opaque_fragment:_p,packing:yp,premultiplied_alpha_fragment:vp,project_vertex:Mp,dithering_fragment:Sp,dithering_pars_fragment:bp,roughnessmap_fragment:wp,roughnessmap_pars_fragment:Tp,shadowmap_pars_fragment:Ep,shadowmap_pars_vertex:Ap,shadowmap_vertex:Rp,shadowmask_pars_fragment:Cp,skinbase_vertex:Ip,skinning_pars_vertex:Pp,skinning_vertex:Lp,skinnormal_vertex:Np,specularmap_fragment:Dp,specularmap_pars_fragment:Up,tonemapping_fragment:Fp,tonemapping_pars_fragment:Op,transmission_fragment:Bp,transmission_pars_fragment:kp,uv_pars_fragment:zp,uv_pars_vertex:Gp,uv_vertex:Hp,worldpos_vertex:Vp,background_vert:Wp,background_frag:Xp,backgroundCube_vert:qp,backgroundCube_frag:Yp,cube_vert:Zp,cube_frag:Jp,depth_vert:Kp,depth_frag:$p,distance_vert:Qp,distance_frag:jp,equirect_vert:tm,equirect_frag:em,linedashed_vert:nm,linedashed_frag:im,meshbasic_vert:sm,meshbasic_frag:rm,meshlambert_vert:am,meshlambert_frag:om,meshmatcap_vert:lm,meshmatcap_frag:cm,meshnormal_vert:hm,meshnormal_frag:um,meshphong_vert:dm,meshphong_frag:fm,meshphysical_vert:pm,meshphysical_frag:mm,meshtoon_vert:gm,meshtoon_frag:xm,points_vert:_m,points_frag:ym,shadow_vert:vm,shadow_frag:Mm,sprite_vert:Sm,sprite_frag:bm},bt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Hn={basic:{uniforms:qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:qe([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:qe([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new ae(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:qe([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:qe([bt.points,bt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:qe([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:qe([bt.common,bt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:qe([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:qe([bt.sprite,bt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:qe([bt.common,bt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:qe([bt.lights,bt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Hn.physical={uniforms:qe([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var xo={r:0,b:0,g:0},wm=new se,su=new Gt;su.set(-1,0,0,0,1,0,0,0,1);function Tm(i,t,e,n,s,r){let a=new ae(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let w=v.backgroundBlurriness>0;M=t.get(M,w)}return M}function g(v){let M=!1,w=f(v);w===null?p(a,o):w&&w.isColor&&(p(w,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,M){let w=f(M);w&&w.isCubeTexture?(l===void 0&&(l=new Qe(new ps(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:ki(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=w,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wm.makeRotationFromEuler(M.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(su),l.material.toneMapped=ee.getTransfer(w.colorSpace)!==ue,(h!==w||u!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,u=w.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Qe(new Ys(2,2),new Bn({name:"BackgroundMaterial",uniforms:ki(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ee.getTransfer(w.colorSpace)!==ue,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||u!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,u=w.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,M){v.getRGB(xo,Vl(i)),e.buffers.color.setClear(xo.r,xo.g,xo.b,M,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:g,addToRenderList:x,dispose:m}}function Em(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,F,z,P,B){let q=!1,V=u(I,P,z,F);r!==V&&(r=V,l(r.object)),q=f(I,P,z,B),q&&g(I,P,z,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,w(I,F,z,P),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,F,z,P){let B=P.wireframe===!0,q=n[F.id];q===void 0&&(q={},n[F.id]=q);let V=I.isInstancedMesh===!0?I.id:0,it=q[V];it===void 0&&(it={},q[V]=it);let N=it[z.id];N===void 0&&(N={},it[z.id]=N);let X=N[B];return X===void 0&&(X=d(c()),N[B]=X),X}function d(I){let F=[],z=[],P=[];for(let B=0;B<e;B++)F[B]=0,z[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:z,attributeDivisors:P,object:I,attributes:{},index:null}}function f(I,F,z,P){let B=r.attributes,q=F.attributes,V=0,it=z.getAttributes();for(let N in it)if(it[N].location>=0){let K=B[N],at=q[N];if(at===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(at=I.instanceColor)),K===void 0||K.attribute!==at||at&&K.data!==at.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function g(I,F,z,P){let B={},q=F.attributes,V=0,it=z.getAttributes();for(let N in it)if(it[N].location>=0){let K=q[N];K===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(K=I.instanceColor));let at={};at.attribute=K,K&&K.data&&(at.data=K.data),B[N]=at,V++}r.attributes=B,r.attributesNum=V,r.index=P}function x(){let I=r.newAttributes;for(let F=0,z=I.length;F<z;F++)I[F]=0}function p(I){m(I,0)}function m(I,F){let z=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;z[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),B[I]!==F&&(i.vertexAttribDivisor(I,F),B[I]=F)}function v(){let I=r.newAttributes,F=r.enabledAttributes;for(let z=0,P=F.length;z<P;z++)F[z]!==I[z]&&(i.disableVertexAttribArray(z),F[z]=0)}function M(I,F,z,P,B,q,V){V===!0?i.vertexAttribIPointer(I,F,z,B,q):i.vertexAttribPointer(I,F,z,P,B,q)}function w(I,F,z,P){x();let B=P.attributes,q=z.getAttributes(),V=F.defaultAttributeValues;for(let it in q){let N=q[it];if(N.location>=0){let X=B[it];if(X===void 0&&(it==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),it==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let K=X.normalized,at=X.itemSize,ot=t.get(X);if(ot===void 0)continue;let G=ot.buffer,ht=ot.type,mt=ot.bytesPerElement,Tt=ht===i.INT||ht===i.UNSIGNED_INT||X.gpuType===Na;if(X.isInterleavedBufferAttribute){let lt=X.data,Ft=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,Qt=X.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Y=0;Y<N.locationSize;Y++)m(N.location+Y,lt.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Y=0;Y<N.locationSize;Y++)p(N.location+Y);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Y=0;Y<N.locationSize;Y++)M(N.location+Y,at/N.locationSize,ht,K,Ft*mt,(Qt+at/N.locationSize*Y)*mt,Tt)}else{if(X.isInstancedBufferAttribute){for(let lt=0;lt<N.locationSize;lt++)m(N.location+lt,X.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let lt=0;lt<N.locationSize;lt++)p(N.location+lt);i.bindBuffer(i.ARRAY_BUFFER,G);for(let lt=0;lt<N.locationSize;lt++)M(N.location+lt,at/N.locationSize,ht,K,at*mt,at/N.locationSize*lt*mt,Tt)}}else if(V!==void 0){let K=V[it];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(N.location,K);break;case 3:i.vertexAttrib3fv(N.location,K);break;case 4:i.vertexAttrib4fv(N.location,K);break;default:i.vertexAttrib1fv(N.location,K)}}}}v()}function T(){R();for(let I in n){let F=n[I];for(let z in F){let P=F[z];for(let B in P){let q=P[B];for(let V in q)h(q[V].object),delete q[V];delete P[B]}}delete n[I]}}function E(I){if(n[I.id]===void 0)return;let F=n[I.id];for(let z in F){let P=F[z];for(let B in P){let q=P[B];for(let V in q)h(q[V].object),delete q[V];delete P[B]}}delete n[I.id]}function _(I){for(let F in n){let z=n[F];for(let P in z){let B=z[P];if(B[I.id]===void 0)continue;let q=B[I.id];for(let V in q)h(q[V].object),delete q[V];delete B[I.id]}}}function S(I){for(let F in n){let z=n[F],P=I.isInstancedMesh===!0?I.id:0,B=z[P];if(B!==void 0){for(let q in B){let V=B[q];for(let it in V)h(V[it].object),delete V[it];delete B[q]}delete z[P],Object.keys(z).length===0&&delete n[F]}}}function R(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Am(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Rm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==In&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==un&&_!==Rn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(zt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:w,maxSamples:T,samples:E}}function Cm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Tn,o=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,M=v*4,w=m.clippingState||null;c.value=w,w=h(g,d,M,f);for(let T=0;T!==M;++T)w[T]=e[T];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,w=f;M!==x;++M,w+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(p,w),p[w+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var ur=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ps(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Fi});r.uniforms.tEquirect.value=e;let a=new Qe(s,r),o=e.minFilter;return e.minFilter===En&&(e.minFilter=ke),new gs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fh=256,Im=3,Pm=20,ru=256,au=16,Lm=3,Nm=new W,Dm=new ae,yo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gs(1,10,null),this._boxMesh=new Qe(new ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Nm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Dm));let p=new gs(n,s,h);return p.position.copy(o),p.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fh,Ph(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===ys?this._setSize(t.image.length===0?Fh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Oh(t,!1,!1),n=Math.log2(t)-Im;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Oi||t.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=kh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Um(),this._integrationMaterial=Fm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/au);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Lm)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(ru*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Om());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Oh(i,t,e){return new ur(i,{minFilter:En,generateMipmaps:t,type:Cn,colorSpace:Fs,depthBuffer:e})}function dr(i,t,e){return new Bn({name:i,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:je,blending:Fi,depthTest:!1,depthWrite:!1})}function Um(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ru}u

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
	`)}function Fm(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:au}},`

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
	`)}function Om(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pm}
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
	`)}function Bh(){return dr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kh(){return dr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Bm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ia||f===Pa)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new ur(g.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Ia||f===Pa,x=f===Oi||f===ys;if(g||x){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new yo(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return g&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new yo(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Ia?d.mapping=Oi:f===Pa&&(d.mapping=ys),d}function c(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function km(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ds("WebGLRenderer: "+n+" extension not supported."),s}}}function zm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=x!==null?x.array.length:p.array.length/3-1,M=p.count>=65535?Di:Ni,w=new M(Math.ceil(v/3)*6,1),T=w.array;if(x!==null){let _=x.array;m=x.version;for(let S=0,R=0;S<v;S+=3){let C=_[S+0],I=_[S+1],F=_[S+2];T[R++]=C,T[R++]=I,T[R++]=I,T[R++]=F,T[R++]=F,T[R++]=C}}else{m=p.version;for(let _=0,S=0;_<v;_+=3){let R=_+0,C=_+1,I=_+2;T[S++]=R,T[S++]=C,T[S++]=C,T[S++]=I,T[S++]=I,T[S++]=R}}w.version=m;let E=r.get(g);E&&t.remove(E),r.set(g,w)}function d(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Gm(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Hm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vm(i,t,e){let n=new WeakMap,s=new Te;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let w=o.attributes.position.count*M,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let E=new Float32Array(w*T*4*u),_=new zs(E,w,T,u);_.type=Rn,_.needsUpdate=!0;let S=M*4;for(let C=0;C<u;C++){let I=p[C],F=m[C],z=v[C],P=w*T*4*C;for(let B=0;B<I.count;B++){let q=B*S;f===!0&&(s.fromBufferAttribute(I,B),E[P+q+0]=s.x,E[P+q+1]=s.y,E[P+q+2]=s.z,E[P+q+3]=0),g===!0&&(s.fromBufferAttribute(F,B),E[P+q+4]=s.x,E[P+q+5]=s.y,E[P+q+6]=s.z,E[P+q+7]=0),x===!0&&(s.fromBufferAttribute(z,B),E[P+q+8]=s.x,E[P+q+9]=s.y,E[P+q+10]=s.z,E[P+q+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new ne(w,T)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Wm(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Xm={[Sl]:"LINEAR_TONE_MAPPING",[bl]:"REINHARD_TONE_MAPPING",[wl]:"CINEON_TONE_MAPPING",[Tl]:"ACES_FILMIC_TONE_MAPPING",[Al]:"AGX_TONE_MAPPING",[Rl]:"NEUTRAL_TONE_MAPPING",[El]:"CUSTOM_TONE_MAPPING"};function qm(i,t,e,n,s,r){let a=new ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new cn;h.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new be([0,2,0,0,2,0],2));let u=new pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Qe(h,u),f=new Aa(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,v=null,M=[],w=!1;this.setSize=function(T,E){a.setSize(T,E),o!==null&&o.setSize(T,E),c!==null&&c.setSize(T,E);for(let _=0;_<M.length;_++){let S=M[_];S.setSize&&S.setSize(T,E)}},this.setEffects=function(T){M=T,w=M.length>0&&M[0].isRenderPass===!0;let E=a.width,_=a.height;M.length>0&&o===null&&(o=new ln(E,_,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),c=new ln(E,_,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(R=>R.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new ti(E,_),r===!0&&(l.format=ni,l.type=Bi)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let R=0;R<M.length;R++){let C=M[R];C.setSize&&C.setSize(E,_),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(T,E){if(p||T.toneMapping===zn&&M.length===0)return!1;if(v=E,E!==null){let _=E.width,S=E.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return w===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=zn,!0},this.hasRenderPass=function(){return w},this.end=function(T,E){T.toneMapping=m,p=!0;let _=a,S=o;for(let R=0;R<M.length;R++){let C=M[R];C.enabled!==!1&&(C.render(T,S,_,E),C.needsSwap!==!1&&(_=S,S=S===o?c:o))}if(g!==T.outputColorSpace||x!==T.toneMapping){g=T.outputColorSpace,x=T.toneMapping,u.defines={},ee.getTransfer(g)===ue&&(u.defines.SRGB_TRANSFER="");let R=Xm[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(v),T.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ou=new ze,lu=new ti(1,1),cu=new Xs(1),hu=new zs,uu=new ha,du=new Vs,zh=[],Gh=[],Hh=new Float32Array(16),Vh=new Float32Array(9),Wh=new Float32Array(4);function Ss(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zh[s];if(r===void 0&&(r=new Float32Array(s),zh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mo(i,t){let e=Gh[t];e===void 0&&(e=new Int32Array(t),Gh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function $m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Wh.set(n),i.uniformMatrix2fv(this.addr,!1,Wh),Pe(e,n)}}function Qm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Vh.set(n),i.uniformMatrix3fv(this.addr,!1,Vh),Pe(e,n)}}function jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Hh.set(n),i.uniformMatrix4fv(this.addr,!1,Hh),Pe(e,n)}}function t0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function e0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function n0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function i0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function s0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function r0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function a0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function o0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function So(i){return i.version===0&&(i.compareFunction=kl,i.needsUpdate=!0),i}function l0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=So(lu):r=ou,e.setTexture2D(t||r,s)}function c0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uu,s)}function h0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=So(cu):r=du,e.setTextureCube(t||r,s)}function u0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hu,s)}function d0(i){switch(i){case 5126:return Ym;case 35664:return Zm;case 35665:return Jm;case 35666:return Km;case 35674:return $m;case 35675:return Qm;case 35676:return jm;case 5124:case 35670:return t0;case 35667:case 35671:return e0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}function f0(i,t){i.uniform1fv(this.addr,t)}function p0(i,t){let e=Ss(t,this.size,2);i.uniform2fv(this.addr,e)}function m0(i,t){let e=Ss(t,this.size,3);i.uniform3fv(this.addr,e)}function g0(i,t){let e=Ss(t,this.size,4);i.uniform4fv(this.addr,e)}function x0(i,t){let e=Ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _0(i,t){let e=Ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function y0(i,t){let e=Ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function v0(i,t){i.uniform1iv(this.addr,t)}function M0(i,t){i.uniform2iv(this.addr,t)}function S0(i,t){i.uniform3iv(this.addr,t)}function b0(i,t){i.uniform4iv(this.addr,t)}function w0(i,t){i.uniform1uiv(this.addr,t)}function T0(i,t){i.uniform2uiv(this.addr,t)}function E0(i,t){i.uniform3uiv(this.addr,t)}function A0(i,t){i.uniform4uiv(this.addr,t)}function R0(i,t,e){let n=this.cache,s=t.length,r=Mo(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=So(lu):a=ou;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function C0(i,t,e){let n=this.cache,s=t.length,r=Mo(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||uu,r[a])}function I0(i,t,e){let n=this.cache,s=t.length,r=Mo(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=So(cu):a=du;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function P0(i,t,e){let n=this.cache,s=t.length,r=Mo(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hu,r[a])}function L0(i){switch(i){case 5126:return f0;case 35664:return p0;case 35665:return m0;case 35666:return g0;case 35674:return x0;case 35675:return _0;case 35676:return y0;case 5124:case 35670:return v0;case 35667:case 35671:return M0;case 35668:case 35672:return S0;case 35669:case 35673:return b0;case 5125:return w0;case 36294:return T0;case 36295:return E0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return I0;case 36289:case 36303:case 36311:case 36292:return P0}}var Jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=d0(e.type)}},Kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L0(e.type)}},$l=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Yl=/(\w+)(\])?(\[|\.)?/g;function Xh(i,t){i.seq.push(t),i.map[t.id]=t}function N0(i,t,e){let n=i.name,s=n.length;for(Yl.lastIndex=0;;){let r=Yl.exec(n),a=Yl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Xh(e,l===void 0?new Jl(o,i,t):new Kl(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new $l(o),Xh(e,u)),e=u}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);N0(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function qh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var D0=37297,U0=0;function F0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Yh=new Gt;function O0(i){ee._getMatrix(Yh,ee.workingColorSpace,i);let t=`mat3( ${Yh.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Os:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+F0(i.getShaderSource(t),o)}else return r}function B0(i,t){let e=O0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var k0={[Sl]:"Linear",[bl]:"Reinhard",[wl]:"Cineon",[Tl]:"ACESFilmic",[Al]:"AgX",[Rl]:"Neutral",[El]:"Custom"};function z0(i,t){let e=k0[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _o=new W;function G0(){ee.getLuminanceCoefficients(_o);let i=_o.x.toFixed(4),t=_o.y.toFixed(4),e=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function V0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function W0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function hr(i){return i!==""}function Jh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(i){return i.replace(X0,q0)}function q0(i,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ql(e)}var Y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $h(i){return i.replace(Y0,Z0)}function Z0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var J0={[$s]:"SHADOWMAP_TYPE_PCF",[xs]:"SHADOWMAP_TYPE_VSM"};function K0(i){return J0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $0={[ys]:"ENVMAP_MODE_REFRACTION"};function Q0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var j0={[Ml]:"ENVMAP_BLENDING_MULTIPLY",[mh]:"ENVMAP_BLENDING_MIX",[gh]:"ENVMAP_BLENDING_ADD"};function tg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":j0[i.combine]||"ENVMAP_BLENDING_NONE"}function eg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=K0(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Q0(e),u=tg(e),d=H0(e),f=V0(r),g=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(hr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(hr).join(`
`),p.length>0&&(p+=`
`)):(x=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),p=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==zn?z0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,B0("linearToOutputTexel",e.outputColorSpace),G0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),a=Ql(a),a=Jh(a,e),a=Kh(a,e),o=Ql(o),o=Jh(o,e),o=Kh(o,e),a=$h(a),o=$h(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+x+a,M=m+p+o,w=qh(s,s.VERTEX_SHADER,v),T=qh(s,s.FRAGMENT_SHADER,M);s.attachShader(g,w),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(w)||"",z=s.getShaderInfoLog(T)||"",P=I.trim(),B=F.trim(),q=z.trim(),V=!0,it=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,T);else{let N=Zh(s,w,"vertex"),X=Zh(s,T,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+N+`
`+X)}else P!==""?zt("WebGLProgram: Program Info Log:",P):(B===""||q==="")&&(it=!1);it&&(C.diagnostics={runnable:V,programLog:P,vertexShader:{log:B,prefix:x},fragmentShader:{log:q,prefix:p}})}s.deleteShader(w),s.deleteShader(T),_=new Ms(s,g),S=W0(s,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,D0)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=T,this}var ng=0,jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tc(t),e.set(t,n)),n}},tc=class{constructor(t){this.id=ng++,this.code=t,this.usedTimes=0}};function ig(i){return i===vi||i===ar||i===or}function sg(i,t,e,n,s,r){let a=new Gs,o=new jl,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,S,R,C,I,F){let z=C.fog,P=I.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=t.get(_.envMap||B,q),it=d[_.type],N=n.precision;_.precision!==null&&(N=n.getMaxPrecision(_.precision),N!==_.precision&&zt("WebGLProgram.getParameters:",_.precision,"not supported, using",N,"instead."));let X=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,K=X!==void 0?X.length:0,at=0;P.morphAttributes.position!==void 0&&(at=1),P.morphAttributes.normal!==void 0&&(at=2),P.morphAttributes.color!==void 0&&(at=3);let ot,G,ht,mt;if(it){let St=Hn[it];ot=St.vertexShader,G=St.fragmentShader}else{ot=_.vertexShader,G=_.fragmentShader;let St=o.getVertexShaderStage(_),fe=o.getFragmentShaderStage(_);o.update(_,St,fe),ht=St.id,mt=fe.id}let Tt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Ft=I.isInstancedMesh===!0,Qt=I.isBatchedMesh===!0,Y=!!_.map,st=!!_.matcap,Et=!!V,At=Et&&V.isPMREMTexture===!0,qt=!!_.aoMap,Bt=!!_.lightMap,kt=!!_.bumpMap&&_.wireframe===!1,Lt=!!_.normalMap,he=!!_.displacementMap,Ot=!!_.emissiveMap,le=!!_.metalnessMap,Se=!!_.roughnessMap,Ze=_.anisotropy>0,U=_.clearcoat>0,Je=_.diffuseRoughness>0,ge=_.dispersion>0,xe=_.retroreflectivity>0,_t=_.iridescence>0,Ee=_.sheen>0,nt=_.transmission>0,Nt=Ze&&!!_.anisotropyMap,A=U&&!!_.clearcoatMap,y=U&&!!_.clearcoatNormalMap,O=U&&!!_.clearcoatRoughnessMap,rt=Je&&!!_.diffuseRoughnessMap,et=_t&&!!_.iridescenceMap,ft=_t&&!!_.iridescenceThicknessMap,vt=Ee&&!!_.sheenColorMap,Q=Ee&&!!_.sheenRoughnessMap,j=!!_.specularMap,gt=!!_.specularColorMap,L=!!_.specularIntensityMap,tt=nt&&!!_.transmissionMap,J=nt&&!!_.thicknessMap,xt=!!_.gradientMap,ut=!!_.alphaMap,pt=_.alphaTest>0,Dt=!!_.alphaHash,Jt=!!_.extensions,ct=zn;_.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Ut=At?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Yt={shaderID:it,shaderType:_.type,shaderName:_.name,vertexShader:ot,fragmentShader:G,defines:_.defines,customVertexShaderID:ht,customFragmentShaderID:mt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:N,batching:Qt,batchingColor:Qt&&I._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&I.instanceColor!==null,instancingMorph:Ft&&I.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Y,matcap:st,envMap:Et,envMapMode:Et&&V.mapping,envMapPMREM:At,envMapMaxLod:At?Ut.length-1:null,envMapSize:At?Ut[0].width:null,aoMap:qt,lightMap:Bt,bumpMap:kt,normalMap:Lt,displacementMap:he,emissiveMap:Ot,normalMapObjectSpace:Lt&&_.normalMapType===yh,normalMapTangentSpace:Lt&&_.normalMapType===go,packedNormalMap:Lt&&_.normalMapType===go&&ig(_.normalMap.format),metalnessMap:le,roughnessMap:Se,anisotropy:Ze,anisotropyMap:Nt,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:O,diffuseRoughness:Je,diffuseRoughnessMap:rt,dispersion:ge,retroreflection:xe,iridescence:_t,iridescenceMap:et,iridescenceThicknessMap:ft,sheen:Ee,sheenColorMap:vt,sheenRoughnessMap:Q,specularMap:j,specularColorMap:gt,specularIntensityMap:L,transmission:nt,transmissionMap:tt,thicknessMap:J,gradientMap:xt,opaque:_.transparent===!1&&_.blending===_s&&_.alphaToCoverage===!1,alphaMap:ut,alphaTest:pt,alphaHash:Dt,combine:_.combine,mapUv:Y&&f(_.map.channel),aoMapUv:qt&&f(_.aoMap.channel),lightMapUv:Bt&&f(_.lightMap.channel),bumpMapUv:kt&&f(_.bumpMap.channel),normalMapUv:Lt&&f(_.normalMap.channel),displacementMapUv:he&&f(_.displacementMap.channel),emissiveMapUv:Ot&&f(_.emissiveMap.channel),metalnessMapUv:le&&f(_.metalnessMap.channel),roughnessMapUv:Se&&f(_.roughnessMap.channel),anisotropyMapUv:Nt&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(_.sheenRoughnessMap.channel),specularMapUv:j&&f(_.specularMap.channel),specularColorMapUv:gt&&f(_.specularColorMap.channel),specularIntensityMapUv:L&&f(_.specularIntensityMap.channel),transmissionMapUv:tt&&f(_.transmissionMap.channel),thicknessMapUv:J&&f(_.thicknessMap.channel),alphaMapUv:ut&&f(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Lt||Ze),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Y||ut),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&Lt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:at,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Y&&_.map.isVideoTexture===!0&&ee.getTransfer(_.map.colorSpace)===ue,decodeVideoTextureEmissive:Ot&&_.emissiveMap.isVideoTexture===!0&&ee.getTransfer(_.emissiveMap.colorSpace)===ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===kn,flipSided:_.side===je,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&_.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(p(S,_),m(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let S=d[_.type],R;if(S){let C=Hn[S];R=Nh.clone(C.uniforms)}else R=_.uniforms;return R}function M(_,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new eg(i,S,_,s),l.push(R),h.set(S,R)),R}function w(_){if(--_.usedTimes===0){let S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:w,releaseShaderCache:T,programs:l,dispose:E}}function rg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ag(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,x,p,m){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=p,v.group=m),t++,v}function c(d,f,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);let M=o(d,f,g,x,p,m);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):e.push(M)}function l(d,f,g,x,p,m){let v=o(d,f,g,x,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||ag),n.length>1&&n.sort(f||jh),s.length>1&&s.sort(f||jh)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function og(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new tu,i.set(n,[a])):s>=r.length?(a=new tu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function lg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new ae};break;case"SpotLight":e={position:new W,direction:new W,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function cg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hg=0;function ug(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dg(i){let t=new lg,e=cg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let s=new W,r=new se,a=new se;function o(l){let h=0,u=0,d=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,v=0,M=0,w=0,T=0,E=0,_=0,S=0,R=0,C=0;l.sort(ug);for(let F=0,z=l.length;F<z;F++){let P=l[F],B=P.color,q=P.intensity,V=P.distance,it=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===vi?it=P.shadow.map.texture:it=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*q,u+=B.g*q,d+=B.b*q;else if(P.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(P.sh.coefficients[N],q);C++}else if(P.isSunLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,K=e.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=K,n.sunShadowMap[g]=it;let at=X.getViewportCount();for(let ot=0;ot<at;ot++)n.sunShadowMatrix[x+ot]=X.getMatrix(ot),n.sunShadowCascade[x+ot]=X._cascadeData[ot];x+=at,g++}n.sun[f]=N,f++}else if(P.isDirectionalLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,K=e.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=it,n.directionalShadowMatrix[p]=P.shadow.matrix,T++}n.directional[p]=N,p++}else if(P.isSpotLight){let N=t.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(B).multiplyScalar(q),N.distance=V,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,n.spot[v]=N;let X=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,X.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[v]=X.matrix,P.castShadow){let K=e.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=it,_++}v++}else if(P.isRectAreaLight){let N=t.get(P);N.color.copy(B).multiplyScalar(q),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=N,M++}else if(P.isPointLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){let X=P.shadow,K=e.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,K.shadowCameraNear=X.camera.near,K.shadowCameraFar=X.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=it,n.pointShadowMatrix[m]=P.shadow.matrix,E++}n.point[m]=N,m++}else if(P.isHemisphereLight){let N=t.get(P);N.skyColor.copy(P.color).multiplyScalar(q),N.groundColor.copy(P.groundColor).multiplyScalar(q),n.hemi[w]=N,w++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==M||I.hemiLength!==w||I.numSunShadows!==g||I.numDirectionalShadows!==T||I.numPointShadows!==E||I.numSpotShadows!==_||I.numSpotMaps!==S||I.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=M,n.point.length=m,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,I.sunLength=f,I.directionalLength=p,I.pointLength=m,I.spotLength=v,I.rectAreaLength=M,I.hemiLength=w,I.numSunShadows=g,I.numDirectionalShadows=T,I.numPointShadows=E,I.numSpotShadows=_,I.numSpotMaps=S,I.numLightProbes=C,n.version=hg++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){let w=l[v];if(w.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(m),u++}else if(w.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(w.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(w.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function eu(i){let t=new dg(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function fg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new eu(i),t.set(s,[o])):r>=a.length?(o=new eu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mg=`uniform sampler2D shadow_pass;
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
}`,gg=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],xg=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],nu=new se,cr=new W,Zl=new W;function _g(i,t,e){let n=new Ui,s=new ne,r=new ne,a=new Te,o=new ma,c=new ga,l={},h=e.maxTextureSize,u={[yi]:je,[je]:yi,[kn]:kn},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:pg,fragmentShader:mg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new cn;g.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qe(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let m=this.type;this.render=function(E,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===th&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Fi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=m!==this.type;z&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=E.length;P<B;P++){let q=E[P],V=q.shadow;if(V===void 0){zt("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let it=V.getFrameExtents();s.multiply(it),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,V.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=N,V.map===null||z===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===xs){if(q.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ln(s.x,s.y,{format:vi,type:Cn,minFilter:ke,magFilter:ke,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new ti(s.x,s.y,Rn),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=jn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ue,V.map.depthTexture.magFilter=Ue}else q.isPointLight?(V.map=new ur(s.x),V.map.depthTexture=new Xs(s.x,An)):(V.map=new ln(s.x,s.y),V.map.depthTexture=new ti(s.x,s.y,An)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=jn,this.type===$s?(V.map.depthTexture.compareFunction=N?Bl:Ol,V.map.depthTexture.minFilter=ke,V.map.depthTexture.magFilter=ke):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ue,V.map.depthTexture.magFilter=Ue);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let X=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,S);let K=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let at=0;at<X;at++){let ot=V.getCamera(at);if(q.isPointLight){let G=V.camera,ht=V.matrix,mt=q.distance||G.far;mt!==G.far&&(G.far=mt,G.updateProjectionMatrix()),cr.setFromMatrixPosition(q.matrixWorld),G.position.copy(cr),Zl.copy(G.position),Zl.add(gg[at]),G.up.copy(xg[at]),G.lookAt(Zl),G.updateMatrixWorld(),ht.makeTranslation(-cr.x,-cr.y,-cr.z),nu.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),V._frustum.setFromProjectionMatrix(nu,G.coordinateSystem,G.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,at),i.clear();else{at===0&&(i.setRenderTarget(V.map),i.clear());let G=V.getViewport(at);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),F.viewport(a)}n=V.getFrustum(at),w(_,S,ot,q,K,this.type)}V.isPointLightShadow!==!0&&this.type===xs&&v(V,S),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(R,C,I)};function v(E,_){let S=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new ln(s.x,s.y,{format:vi,type:Cn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,S,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,S,f,x,null)}function M(E,_,S,R){let C=null,I=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)C=I;else if(C=S.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=C.uuid,z=_.uuid,P=l[F];P===void 0&&(P={},l[F]=P);let B=P[z];B===void 0&&(B=C.clone(),P[z]=B,_.addEventListener("dispose",T)),C=B}if(C.visible=_.visible,C.wireframe=_.wireframe,R===xs?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=S}return C}function w(E,_,S,R,C,I){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===xs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let P=t.update(E),B=E.material;if(Array.isArray(B)){let q=P.groups;for(let V=0,it=q.length;V<it;V++){let N=q[V],X=B[N.materialIndex];if(X&&X.visible){let K=M(E,X,R,I);E.onBeforeShadow(i,E,_,S,P,K,N),i.renderBufferDirect(S,null,P,K,E,N),E.onAfterShadow(i,E,_,S,P,K,N)}}}else if(B.visible){let q=M(E,B,R,I);E.onBeforeShadow(i,E,_,S,P,q,null),i.renderBufferDirect(S,null,P,q,E,null),E.onAfterShadow(i,E,_,S,P,q,null)}}let z=E.children;for(let P=0,B=z.length;P<B;P++)w(z[P],_,S,R,C,I)}function T(E){E.target.removeEventListener("dispose",T);for(let S in l){let R=l[S],C=E.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function yg(i,t){function e(){let L=!1,tt=new Te,J=null,xt=new Te(0,0,0,0);return{setMask:function(ut){J!==ut&&!L&&(i.colorMask(ut,ut,ut,ut),J=ut)},setLocked:function(ut){L=ut},setClear:function(ut,pt,Dt,Jt,ct){ct===!0&&(ut*=Jt,pt*=Jt,Dt*=Jt),tt.set(ut,pt,Dt,Jt),xt.equals(tt)===!1&&(i.clearColor(ut,pt,Dt,Jt),xt.copy(tt))},reset:function(){L=!1,J=null,xt.set(-1,0,0,0)}}}function n(){let L=!1,tt=!1,J=null,xt=null,ut=null;return{setReversed:function(pt){if(tt!==pt){let Dt=t.get("EXT_clip_control");pt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),tt=pt;let Jt=ut;ut=null,this.setClear(Jt)}},getReversed:function(){return tt},setTest:function(pt){pt?lt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(pt){J!==pt&&!L&&(i.depthMask(pt),J=pt)},setFunc:function(pt){if(tt&&(pt=Ih[pt]),xt!==pt){switch(pt){case Qr:i.depthFunc(i.NEVER);break;case jr:i.depthFunc(i.ALWAYS);break;case ta:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case ea:i.depthFunc(i.EQUAL);break;case na:i.depthFunc(i.GEQUAL);break;case ia:i.depthFunc(i.GREATER);break;case sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=pt}},setLocked:function(pt){L=pt},setClear:function(pt){ut!==pt&&(ut=pt,tt&&(pt=1-pt),i.clearDepth(pt))},reset:function(){L=!1,J=null,xt=null,ut=null,tt=!1}}}function s(){let L=!1,tt=null,J=null,xt=null,ut=null,pt=null,Dt=null,Jt=null,ct=null;return{setTest:function(Ut){L||(Ut?lt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Ut){tt!==Ut&&!L&&(i.stencilMask(Ut),tt=Ut)},setFunc:function(Ut,Yt,St){(J!==Ut||xt!==Yt||ut!==St)&&(i.stencilFunc(Ut,Yt,St),J=Ut,xt=Yt,ut=St)},setOp:function(Ut,Yt,St){(pt!==Ut||Dt!==Yt||Jt!==St)&&(i.stencilOp(Ut,Yt,St),pt=Ut,Dt=Yt,Jt=St)},setLocked:function(Ut){L=Ut},setClear:function(Ut){ct!==Ut&&(i.clearStencil(Ut),ct=Ut)},reset:function(){L=!1,tt=null,J=null,xt=null,ut=null,pt=null,Dt=null,Jt=null,ct=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,M=null,w=null,T=null,E=null,_=null,S=new ae(0,0,0),R=0,C=!1,I=null,F=null,z=null,P=null,B=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,it=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(N)[1]),V=it>=1):N.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),V=it>=2);let X=null,K={},at=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),G=new Te().fromArray(at),ht=new Te().fromArray(ot);function mt(L,tt,J,xt){let ut=new Uint8Array(4),pt=i.createTexture();i.bindTexture(L,pt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<J;Dt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(tt+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return pt}let Tt={};Tt[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(ls),kt(!1),Lt(ml),lt(i.CULL_FACE),qt(Fi);function lt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Ft(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Qt(L,tt){return d[L]!==tt?(i.bindFramebuffer(L,tt),d[L]=tt,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=tt),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function Y(L,tt){let J=g,xt=!1;if(L){J=f.get(tt),J===void 0&&(J=[],f.set(tt,J));let ut=L.textures;if(J.length!==ut.length||J[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Dt=ut.length;pt<Dt;pt++)J[pt]=i.COLOR_ATTACHMENT0+pt;J.length=ut.length,xt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,xt=!0);xt&&i.drawBuffers(J)}function st(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let Et={[ei]:i.FUNC_ADD,[eh]:i.FUNC_SUBTRACT,[nh]:i.FUNC_REVERSE_SUBTRACT};Et[ih]=i.MIN,Et[sh]=i.MAX;let At={[Qs]:i.ZERO,[js]:i.ONE,[rh]:i.SRC_COLOR,[yl]:i.SRC_ALPHA,[hh]:i.SRC_ALPHA_SATURATE,[tr]:i.DST_COLOR,[oh]:i.DST_ALPHA,[ah]:i.ONE_MINUS_SRC_COLOR,[vl]:i.ONE_MINUS_SRC_ALPHA,[ch]:i.ONE_MINUS_DST_COLOR,[lh]:i.ONE_MINUS_DST_ALPHA,[uh]:i.CONSTANT_COLOR,[dh]:i.ONE_MINUS_CONSTANT_COLOR,[fh]:i.CONSTANT_ALPHA,[ph]:i.ONE_MINUS_CONSTANT_ALPHA};function qt(L,tt,J,xt,ut,pt,Dt,Jt,ct,Ut){if(L===Fi){p===!0&&(Ft(i.BLEND),p=!1);return}if(p===!1&&(lt(i.BLEND),p=!0),L!==Ca){if(L!==m||Ut!==C){if((v!==ei||T!==ei)&&(i.blendEquation(i.FUNC_ADD),v=ei,T=ei),Ut)switch(L){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gl:i.blendFunc(i.ONE,i.ONE);break;case xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",L);break}else switch(L){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xl:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _l:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",L);break}M=null,w=null,E=null,_=null,S.set(0,0,0),R=0,m=L,C=Ut}return}ut=ut||tt,pt=pt||J,Dt=Dt||xt,(tt!==v||ut!==T)&&(i.blendEquationSeparate(Et[tt],Et[ut]),v=tt,T=ut),(J!==M||xt!==w||pt!==E||Dt!==_)&&(i.blendFuncSeparate(At[J],At[xt],At[pt],At[Dt]),M=J,w=xt,E=pt,_=Dt),(Jt.equals(S)===!1||ct!==R)&&(i.blendColor(Jt.r,Jt.g,Jt.b,ct),S.copy(Jt),R=ct),m=L,C=!1}function Bt(L,tt){L.side===kn?Ft(i.CULL_FACE):lt(i.CULL_FACE);let J=L.side===je;tt&&(J=!J),kt(J),L.blending===_s&&L.transparent===!1?qt(Fi):qt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let xt=L.stencilWrite;o.setTest(xt),xt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ot(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function kt(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function Lt(L){L!==Qc?(lt(i.CULL_FACE),L!==F&&(L===ml?i.cullFace(i.BACK):L===jc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),F=L}function he(L){L!==z&&(V&&i.lineWidth(L),z=L)}function Ot(L,tt,J){L?(lt(i.POLYGON_OFFSET_FILL),(P!==tt||B!==J)&&(P=tt,B=J,a.getReversed()&&(tt=-tt,J=-J),i.polygonOffset(tt,J))):Ft(i.POLYGON_OFFSET_FILL)}function le(L){L?lt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function Se(L){L===void 0&&(L=i.TEXTURE0+q-1),X!==L&&(i.activeTexture(L),X=L)}function Ze(L,tt,J){J===void 0&&(X===null?J=i.TEXTURE0+q-1:J=X);let xt=K[J];xt===void 0&&(xt={type:void 0,texture:void 0},K[J]=xt),(xt.type!==L||xt.texture!==tt)&&(X!==J&&(i.activeTexture(J),X=J),i.bindTexture(L,tt||Tt[L]),xt.type=L,xt.texture=tt)}function U(){let L=K[X];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Je(){try{i.compressedTexImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function xe(){try{i.texSubImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function _t(){try{i.texSubImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function Ee(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function nt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function Nt(){try{i.texStorage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function A(){try{i.texStorage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function y(){try{i.texImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function O(){try{i.texImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function rt(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function et(L,tt){u[L]!==tt&&(i.pixelStorei(L,tt),u[L]=tt)}function ft(L){G.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),G.copy(L))}function vt(L){ht.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ht.copy(L))}function Q(L,tt){let J=l.get(tt);J===void 0&&(J=new WeakMap,l.set(tt,J));let xt=J.get(L);xt===void 0&&(xt=i.getUniformBlockIndex(tt,L.name),i.uniformBlockBinding(tt,xt,xt),J.set(L,xt))}function j(L,tt,J){let ut=l.get(tt).get(L);c[ut]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,J),c[ut]=J)}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,K={},d={},c={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,M=null,w=null,T=null,E=null,_=null,S=new ae(0,0,0),R=0,C=!1,I=null,F=null,z=null,P=null,B=null,G.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Ft,bindFramebuffer:Qt,drawBuffers:Y,useProgram:st,setBlending:qt,setMaterial:Bt,setFlipSided:kt,setCullFace:Lt,setLineWidth:he,setPolygonOffset:Ot,setScissorTest:le,activeTexture:Se,bindTexture:Ze,unbindTexture:U,compressedTexImage2D:Je,compressedTexImage3D:ge,texImage2D:y,texImage3D:O,pixelStorei:et,getParameter:rt,updateUBOMapping:Q,uniformBlockBinding:j,texStorage2D:Nt,texStorage3D:A,texSubImage2D:xe,texSubImage3D:_t,compressedTexSubImage2D:Ee,compressedTexSubImage3D:nt,scissor:ft,viewport:vt,reset:gt}}function vg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ne,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return p?new OffscreenCanvas(A,y):ks("canvas")}function v(A,y,O){let rt=1,et=Nt(A);if((et.width>O||et.height>O)&&(rt=O/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ft=Math.floor(rt*et.width),vt=Math.floor(rt*et.height);d===void 0&&(d=m(ft,vt));let Q=y?m(ft,vt):d;return Q.width=ft,Q.height=vt,Q.getContext("2d").drawImage(A,0,0,ft,vt),zt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ft+"x"+vt+")."),Q}else return"data"in A&&zt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),A;return A}function M(A){return A.generateMipmaps}function w(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,y,O,rt,et,ft=!1){if(A!==null){if(i[A]!==void 0)return i[A];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let vt;rt&&(vt=t.get("EXT_texture_norm16"),vt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=y;if(y===i.RED&&(O===i.FLOAT&&(Q=i.R32F),O===i.HALF_FLOAT&&(Q=i.R16F),O===i.UNSIGNED_BYTE&&(Q=i.R8),O===i.UNSIGNED_SHORT&&vt&&(Q=vt.R16_EXT),O===i.SHORT&&vt&&(Q=vt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Q=i.R8UI),O===i.UNSIGNED_SHORT&&(Q=i.R16UI),O===i.UNSIGNED_INT&&(Q=i.R32UI),O===i.BYTE&&(Q=i.R8I),O===i.SHORT&&(Q=i.R16I),O===i.INT&&(Q=i.R32I)),y===i.RG&&(O===i.FLOAT&&(Q=i.RG32F),O===i.HALF_FLOAT&&(Q=i.RG16F),O===i.UNSIGNED_BYTE&&(Q=i.RG8),O===i.UNSIGNED_SHORT&&vt&&(Q=vt.RG16_EXT),O===i.SHORT&&vt&&(Q=vt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Q=i.RG8UI),O===i.UNSIGNED_SHORT&&(Q=i.RG16UI),O===i.UNSIGNED_INT&&(Q=i.RG32UI),O===i.BYTE&&(Q=i.RG8I),O===i.SHORT&&(Q=i.RG16I),O===i.INT&&(Q=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),O===i.UNSIGNED_INT&&(Q=i.RGB32UI),O===i.BYTE&&(Q=i.RGB8I),O===i.SHORT&&(Q=i.RGB16I),O===i.INT&&(Q=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),O===i.UNSIGNED_INT&&(Q=i.RGBA32UI),O===i.BYTE&&(Q=i.RGBA8I),O===i.SHORT&&(Q=i.RGBA16I),O===i.INT&&(Q=i.RGBA32I)),y===i.RGB&&(O===i.UNSIGNED_SHORT&&vt&&(Q=vt.RGB16_EXT),O===i.SHORT&&vt&&(Q=vt.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),y===i.RGBA){let j=ft?Os:ee.getTransfer(et);O===i.FLOAT&&(Q=i.RGBA32F),O===i.HALF_FLOAT&&(Q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Q=j===ue?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&vt&&(Q=vt.RGBA16_EXT),O===i.SHORT&&vt&&(Q=vt.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(A,y){let O;return A?y===null||y===An||y===Bi?O=i.DEPTH24_STENCIL8:y===Rn?O=i.DEPTH32F_STENCIL8:y===vs&&(O=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===An||y===Bi?O=i.DEPTH_COMPONENT24:y===Rn?O=i.DEPTH_COMPONENT32F:y===vs&&(O=i.DEPTH_COMPONENT16),O}function S(A,y){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ue&&A.minFilter!==ke?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function R(A){let y=new WeakRef(A);n.get(A).__ref=y,g.add(y),x.register(A,y,y)}function C(A){let y=n.get(A).__ref;y!==void 0&&(g.delete(y),x.unregister(y))}function I(A){z(A.target)}function F(A){P(A.target)}function z(A){A.removeEventListener("dispose",I),C(A),q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function P(A){A.removeEventListener("dispose",F),C(A),it(A)}function B(){for(let A of g){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?P(y):z(y))}g.clear(),u.clear()}function q(A){let y=n.get(A);if(y.__webglInit===void 0)return;let O=A.source,rt=f.get(O);if(rt){let et=rt[y.__cacheKey];et.usedTimes--,et.usedTimes===0&&V(A),Object.keys(rt).length===0&&f.delete(O)}n.remove(A)}function V(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let O=A.source,rt=f.get(O);delete rt[y.__cacheKey],a.memory.textures--}function it(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let O=A.depthTexture;if(O&&O.renderTarget===A&&z(O),A.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(y.__webglFramebuffer[et]))for(let ft=0;ft<y.__webglFramebuffer[et].length;ft++)i.deleteFramebuffer(y.__webglFramebuffer[et][ft]);else i.deleteFramebuffer(y.__webglFramebuffer[et]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[et])}else{if(Array.isArray(y.__webglFramebuffer))for(let et=0;et<y.__webglFramebuffer.length;et++)i.deleteFramebuffer(y.__webglFramebuffer[et]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let et=0;et<y.__webglColorRenderbuffer.length;et++)y.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[et]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let rt=A.textures;for(let et=0,ft=rt.length;et<ft;et++){let vt=n.get(rt[et]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(rt[et])}n.remove(A)}let N=0;function X(){N=0}function K(){return N}function at(A){N=A}function ot(){let A=N;return A>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,A}function G(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function ht(A,y){let O=n.get(A);if(A.isVideoTexture&&Ee(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let rt=A.image;if(rt===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(O,A,y);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function mt(A,y){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Bt(O,A,y);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function Tt(A,y){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Bt(O,A,y);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function lt(A,y){let O=n.get(A);if(A.version>0&&O.__version!==A.version){kt(O,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}let Ft={[cs]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},Qt={[Ue]:i.NEAREST,[xh]:i.NEAREST_MIPMAP_NEAREST,[er]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[La]:i.LINEAR_MIPMAP_NEAREST,[En]:i.LINEAR_MIPMAP_LINEAR},Y={[Mh]:i.NEVER,[kl]:i.ALWAYS,[Sh]:i.LESS,[Ol]:i.LEQUAL,[bh]:i.EQUAL,[Bl]:i.GEQUAL,[wh]:i.GREATER,[Th]:i.NOTEQUAL};function st(A,y){if(y.type===Rn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===ke||y.magFilter===La||y.magFilter===er||y.magFilter===En||y.minFilter===ke||y.minFilter===La||y.minFilter===er||y.minFilter===En)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Ft[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ft[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ft[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Qt[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Qt[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Y[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ue||y.minFilter!==er&&y.minFilter!==En||y.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Et(A,y){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",I),R(y));let rt=y.source,et=f.get(rt);et===void 0&&(et={},f.set(rt,et));let ft=G(y);if(ft!==A.__cacheKey){et[ft]===void 0&&(et[ft]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),et[ft].usedTimes++;let vt=et[A.__cacheKey];vt!==void 0&&(et[A.__cacheKey].usedTimes--,vt.usedTimes===0&&V(y)),A.__cacheKey=ft,A.__webglTexture=et[ft].texture}return O}function At(A,y,O){return Math.floor(Math.floor(A/O)/y)}function qt(A,y,O,rt){let ft=A.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,O,rt,y.data);else{ft.sort((L,tt)=>L.start-tt.start);let vt=0;for(let L=1;L<ft.length;L++){let tt=ft[vt],J=ft[L],xt=tt.start+tt.count,ut=At(J.start,y.width,4),pt=At(tt.start,y.width,4);J.start<=xt+1&&ut===pt&&At(J.start+J.count-1,y.width,4)===ut?tt.count=Math.max(tt.count,J.start+J.count-tt.start):(++vt,ft[vt]=J)}ft.length=vt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let L=0,tt=ft.length;L<tt;L++){let J=ft[L],xt=Math.floor(J.start/4),ut=Math.ceil(J.count/4),pt=xt%y.width,Dt=Math.floor(xt/y.width),Jt=ut,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,pt,Dt,Jt,ct,O,rt,y.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function Bt(A,y,O){let rt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(rt=i.TEXTURE_3D);let et=Et(A,y),ft=y.source;e.bindTexture(rt,A.__webglTexture,i.TEXTURE0+O);let vt=n.get(ft);if(ft.version!==vt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ct=ee.getPrimaries(ee.workingColorSpace),Ut=y.colorSpace===Pn?null:ee.getPrimaries(y.colorSpace),Yt=y.colorSpace===Pn||ct===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let j=v(y.image,!1,s.maxTextureSize);j=nt(y,j);let gt=r.convert(y.format,y.colorSpace),L=r.convert(y.type),tt=E(y.internalFormat,gt,L,y.normalized,y.colorSpace,y.isVideoTexture);st(rt,y);let J,xt=y.mipmaps,ut=y.isVideoTexture!==!0,pt=vt.__version===void 0||et===!0,Dt=ft.dataReady,Jt=S(y,j);if(y.isDepthTexture)tt=_(y.format===ni,y.type),pt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,tt,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,tt,j.width,j.height,0,gt,L,null));else if(y.isDataTexture)if(xt.length>0){ut&&pt&&e.texStorage2D(i.TEXTURE_2D,Jt,tt,xt[0].width,xt[0].height);for(let ct=0,Ut=xt.length;ct<Ut;ct++)J=xt[ct],ut?Dt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,J.width,J.height,gt,L,J.data):e.texImage2D(i.TEXTURE_2D,ct,tt,J.width,J.height,0,gt,L,J.data);y.generateMipmaps=!1}else ut?(pt&&e.texStorage2D(i.TEXTURE_2D,Jt,tt,j.width,j.height),Dt&&qt(y,j,gt,L)):e.texImage2D(i.TEXTURE_2D,0,tt,j.width,j.height,0,gt,L,j.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ut&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,tt,xt[0].width,xt[0].height,j.depth);for(let ct=0,Ut=xt.length;ct<Ut;ct++)if(J=xt[ct],y.format!==In)if(gt!==null)if(ut){if(Dt)if(y.layerUpdates.size>0){let Yt=ql(J.width,J.height,y.format,y.type);for(let St of y.layerUpdates){let fe=J.data.subarray(St*Yt/J.data.BYTES_PER_ELEMENT,(St+1)*Yt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,St,J.width,J.height,1,gt,fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,J.width,J.height,j.depth,gt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,tt,J.width,J.height,j.depth,0,J.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,J.width,J.height,j.depth,gt,L,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,tt,J.width,J.height,j.depth,0,gt,L,J.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ut&&pt&&e.texStorage2D(i.TEXTURE_2D,Jt,tt,xt[0].width,xt[0].height);for(let ct=0,Ut=xt.length;ct<Ut;ct++)J=xt[ct],y.format!==In?gt!==null?ut?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,J.width,J.height,gt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,tt,J.width,J.height,0,J.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Dt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,J.width,J.height,gt,L,J.data):e.texImage2D(i.TEXTURE_2D,ct,tt,J.width,J.height,0,gt,L,J.data)}else if(y.isDataArrayTexture)if(ut){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,tt,j.width,j.height,j.depth),Dt)if(y.layerUpdates.size>0){let ct=ql(j.width,j.height,y.format,y.type);for(let Ut of y.layerUpdates){let Yt=j.data.subarray(Ut*ct/j.data.BYTES_PER_ELEMENT,(Ut+1)*ct/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,j.width,j.height,1,gt,L,Yt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,gt,L,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,j.width,j.height,j.depth,0,gt,L,j.data);else if(y.isData3DTexture)ut?(pt&&e.texStorage3D(i.TEXTURE_3D,Jt,tt,j.width,j.height,j.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,gt,L,j.data)):e.texImage3D(i.TEXTURE_3D,0,tt,j.width,j.height,j.depth,0,gt,L,j.data);else if(y.isFramebufferTexture){if(pt)if(ut)e.texStorage2D(i.TEXTURE_2D,Jt,tt,j.width,j.height);else{let ct=j.width,Ut=j.height;for(let Yt=0;Yt<Jt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,tt,ct,Ut,0,gt,L,null),ct>>=1,Ut>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),j.parentNode!==ct){ct.appendChild(j),u.add(y),ct.onpaint=Ut=>{let Yt=Ut.changedElements;for(let St of u)Yt.includes(St.image)&&(St.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let Yt=i.RGBA,St=i.RGBA,fe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Yt,St,fe,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(ut&&pt){let ct=Nt(xt[0]);e.texStorage2D(i.TEXTURE_2D,Jt,tt,ct.width,ct.height)}for(let ct=0,Ut=xt.length;ct<Ut;ct++)J=xt[ct],ut?Dt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,gt,L,J):e.texImage2D(i.TEXTURE_2D,ct,tt,gt,L,J);y.generateMipmaps=!1}else if(ut){if(pt){let ct=Nt(j);e.texStorage2D(i.TEXTURE_2D,Jt,tt,ct.width,ct.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,L,j)}else e.texImage2D(i.TEXTURE_2D,0,tt,gt,L,j);M(y)&&y.mipmapsAutoUpdate===!0&&w(rt),vt.__version=ft.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function kt(A,y,O){if(y.image.length!==6)return;let rt=Et(A,y),et=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);let ft=n.get(et);if(et.version!==ft.__version||rt===!0){e.activeTexture(i.TEXTURE0+O);let vt=ee.getPrimaries(ee.workingColorSpace),Q=y.colorSpace===Pn?null:ee.getPrimaries(y.colorSpace),j=y.colorSpace===Pn||vt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let gt=y.isCompressedTexture||y.image[0].isCompressedTexture,L=y.image[0]&&y.image[0].isDataTexture,tt=[];for(let St=0;St<6;St++)!gt&&!L?tt[St]=v(y.image[St],!0,s.maxCubemapSize):tt[St]=L?y.image[St].image:y.image[St],tt[St]=nt(y,tt[St]);let J=tt[0],xt=r.convert(y.format,y.colorSpace),ut=r.convert(y.type),pt=E(y.internalFormat,xt,ut,y.normalized,y.colorSpace),Dt=y.isVideoTexture!==!0,Jt=ft.__version===void 0||rt===!0,ct=et.dataReady,Ut=S(y,J);st(i.TEXTURE_CUBE_MAP,y);let Yt;if(y.isDepthTexture){if(pt=_(y.format===ni,y.type),Jt)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,J.width,J.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,pt,J.width,J.height,0,xt,ut,null)}else if(gt){Dt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,pt,J.width,J.height);for(let St=0;St<6;St++){Yt=tt[St].mipmaps;for(let fe=0;fe<Yt.length;fe++){let Le=Yt[fe];y.format!==In?xt!==null?Dt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,fe,0,0,Le.width,Le.height,xt,Le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,fe,pt,Le.width,Le.height,0,Le.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,fe,0,0,Le.width,Le.height,xt,ut,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,fe,pt,Le.width,Le.height,0,xt,ut,Le.data)}}}else{if(Yt=y.mipmaps,Dt&&Jt){Yt.length>0&&Ut++;let St=Nt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,pt,St.width,St.height)}for(let St=0;St<6;St++)if(L){Dt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,tt[St].width,tt[St].height,xt,ut,tt[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,pt,tt[St].width,tt[St].height,0,xt,ut,tt[St].data);for(let fe=0;fe<Yt.length;fe++){let ri=Yt[fe].image[St].image;Dt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,fe+1,0,0,ri.width,ri.height,xt,ut,ri.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,fe+1,pt,ri.width,ri.height,0,xt,ut,ri.data)}}else{Dt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,xt,ut,tt[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,pt,xt,ut,tt[St]);for(let fe=0;fe<Yt.length;fe++){let Le=Yt[fe];Dt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,fe+1,0,0,xt,ut,Le.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,fe+1,pt,xt,ut,Le.image[St])}}}M(y)&&y.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ft.__version=et.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Lt(A,y,O,rt,et,ft){let vt=r.convert(O.format,O.colorSpace),Q=r.convert(O.type),j=E(O.internalFormat,vt,Q,O.normalized,O.colorSpace),gt=n.get(y),L=n.get(O);if(L.__renderTarget=y,!gt.__hasExternalTextures){let tt=Math.max(1,y.width>>ft),J=Math.max(1,y.height>>ft);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ft,j,tt,J,y.depth,0,vt,Q,null):e.texImage2D(et,ft,j,tt,J,0,vt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),_t(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,et,L.__webglTexture,0,xe(y)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,et,L.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(A,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let rt=y.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,ft=_(y.stencilBuffer,et),vt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(y),ft,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(y),ft,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ft,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,A)}else{let rt=y.textures;for(let et=0;et<rt.length;et++){let ft=rt[et],vt=r.convert(ft.format,ft.colorSpace),Q=r.convert(ft.type),j=E(ft.internalFormat,vt,Q,ft.normalized,ft.colorSpace);_t(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(y),j,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(y),j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(A,y,O){let rt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(y.depthTexture);et.__renderTarget=y;let ft=rt?y.depthTexture.image[0]:y.depthTexture.image;(!et.__webglTexture||ft.width!==y.width||ft.height!==y.height)&&(ft.width=y.width,ft.height=y.height,y.depthTexture.needsUpdate=!0),rt?lt(y.depthTexture,0):ht(y.depthTexture,0);let vt=et.__webglTexture,Q=xe(y),j=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,gt=y.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===jn)_t(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,j,vt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,gt,j,vt,0);else if(y.depthTexture.format===ni)_t(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,j,vt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,gt,j,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(A){let y=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let rt=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),rt){let et=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),y.__depthDisposeCallback=et}y.__boundDepthTexture=rt}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(O)for(let rt=0;rt<6;rt++)Ot(y.__webglFramebuffer[rt],A,rt);else A.texture.mipmaps.length>0?Ot(y.__webglFramebuffer[0],A,0):Ot(y.__webglFramebuffer,A,0);else if(O){y.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[rt]),y.__webglDepthbuffer[rt]===void 0)y.__webglDepthbuffer[rt]=i.createRenderbuffer(),he(y.__webglDepthbuffer[rt],A,!1);else{let et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=y.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ft)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),he(y.__webglDepthbuffer,A,!1);else{let et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(A,y,O){let rt=n.get(A);y!==void 0&&Lt(rt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&le(A)}function Ze(A){let y=A.texture,O=n.get(A),rt=n.get(y);A.addEventListener("dispose",F),R(A);let et=A.textures,ft=A.isWebGLCubeRenderTarget===!0,vt=et.length>1;if(vt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=y.version,a.memory.textures++),ft){O.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0){O.__webglFramebuffer[Q]=[];for(let j=0;j<y.mipmaps.length;j++)O.__webglFramebuffer[Q][j]=i.createFramebuffer()}else O.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(y.mipmaps.length>0){O.__webglFramebuffer=[];for(let Q=0;Q<y.mipmaps.length;Q++)O.__webglFramebuffer[Q]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(vt)for(let Q=0,j=et.length;Q<j;Q++){let gt=n.get(et[Q]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&_t(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){let j=et[Q];O.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Q]);let gt=r.convert(j.format,j.colorSpace),L=r.convert(j.type),tt=E(j.internalFormat,gt,L,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),J=xe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,tt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,O.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),he(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),st(i.TEXTURE_CUBE_MAP,y);for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)Lt(O.__webglFramebuffer[Q][j],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else Lt(O.__webglFramebuffer[Q],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(y)?w(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let Q=0,j=et.length;Q<j;Q++){let gt=et[Q],L=n.get(gt),tt=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(tt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,L.__webglTexture),st(tt,gt),Lt(O.__webglFramebuffer,A,gt,i.COLOR_ATTACHMENT0+Q,tt,0),M(gt)&&w(tt)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,rt.__webglTexture),st(Q,y),y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)Lt(O.__webglFramebuffer[j],A,y,i.COLOR_ATTACHMENT0,Q,j);else Lt(O.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,Q,0);M(y)?w(Q):y.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&le(A)}function U(A){let y=A.textures;for(let O=0,rt=y.length;O<rt;O++){let et=y[O];if(M(et)&&et.mipmapsAutoUpdate===!0){let ft=T(A),vt=n.get(et).__webglTexture;e.bindTexture(ft,vt),w(ft),e.unbindTexture()}}}let Je=[];function ge(A){if(A.samples>0){if(_t(A)===!1){let y=A.textures,O=A.width,rt=A.height,et=i.COLOR_BUFFER_BIT,ft=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(A),Q=y.length>1;if(Q)for(let gt=0;gt<y.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let gt=0;gt<y.length;gt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);let L=n.get(y[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,O,rt,0,0,O,rt,et,i.NEAREST),c===!0&&(Je.length=0,Je.push(i.COLOR_ATTACHMENT0+gt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Je.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Je))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let gt=0;gt<y.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);let L=n.get(y[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function xe(A){return Math.min(s.maxSamples,A.samples)}function _t(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ee(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function nt(A,y){let O=A.colorSpace,rt=A.format,et=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Fs&&O!==Pn&&(ee.getTransfer(O)===ue?(rt!==In||et!==un)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",O)),y}function Nt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=ot,this.resetTextureUnits=X,this.getTextureUnits=K,this.setTextureUnits=at,this.setTexture2D=ht,this.setTexture2DArray=mt,this.setTexture3D=Tt,this.setTextureCube=lt,this.rebindTextures=Se,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=_t,this.dispose=B}function Mg(i,t){function e(n,s=Pn){let r,a=ee.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===Da)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ll)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Il)return i.BYTE;if(n===Pl)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===Na)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===Dl)return i.ALPHA;if(n===Ul)return i.RGB;if(n===In)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===Fl)return i.RED;if(n===Fa)return i.RED_INTEGER;if(n===vi)return i.RG;if(n===Oa)return i.RG_INTEGER;if(n===Ba)return i.RGBA_INTEGER;if(n===nr||n===ir||n===sr||n===rr)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===za||n===Ga||n===Ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===ar||n===Za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Va||n===Wa)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qa)return r.COMPRESSED_R11_EAC;if(n===Ya)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ar)return r.COMPRESSED_RG11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ja||n===Ka||n===$a||n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===to)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===no)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===io)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===so)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ro)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ao)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===co||n===ho||n===uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===co)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fo||n===po||n===or||n===mo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bg=`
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

}`,ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Bn({vertexShader:Sg,fragmentShader:bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qe(new Ys(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nc=class extends Fn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new ec,m={},v=e.getContextAttributes(),M=null,w=null,T=[],E=[],_=new ne,S=null,R=null,C=new $e;C.viewport=new Te;let I=new $e;I.viewport=new Te;let F=[C,I],z=new Ra,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ht=T[G];return ht===void 0&&(ht=new ds,T[G]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(G){let ht=T[G];return ht===void 0&&(ht=new ds,T[G]=ht),ht.getGripSpace()},this.getHand=function(G){let ht=T[G];return ht===void 0&&(ht=new ds,T[G]=ht),ht.getHandSpace()};function q(G){let ht=E.indexOf(G.inputSource);if(ht===-1)return;let mt=T[ht];mt!==void 0&&(mt.update(G.inputSource,G.frame,l||a),mt.dispatchEvent({type:G.type,data:G.inputSource}))}function V(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",it);for(let G=0;G<T.length;G++){let ht=E[G];ht!==null&&(E[G]=null,T[G].disconnect(ht))}P=null,B=null,p.reset();for(let G in m)delete m[G];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,w=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),R!==null){let G=R.camera;G.fov=R.fov,G.zoom=R.zoom,G.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",it),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Tt=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=v.stencil?ni:jn,Tt=v.stencil?Bi:An);let Ft={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new ln(d.textureWidth,d.textureHeight,{format:In,type:un,depthTexture:new ti(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new ln(f.framebufferWidth,f.framebufferHeight,{format:In,type:un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function it(G){for(let ht=0;ht<G.removed.length;ht++){let mt=G.removed[ht],Tt=E.indexOf(mt);Tt>=0&&(E[Tt]=null,T[Tt].disconnect(mt))}for(let ht=0;ht<G.added.length;ht++){let mt=G.added[ht],Tt=E.indexOf(mt);if(Tt===-1){for(let Ft=0;Ft<T.length;Ft++)if(Ft>=E.length){E.push(mt),Tt=Ft;break}else if(E[Ft]===null){E[Ft]=mt,Tt=Ft;break}if(Tt===-1)break}let lt=T[Tt];lt&&lt.connect(mt)}}function N(G,ht){ht===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ht.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ht=G.near,mt=G.far;p.texture!==null&&(p.depthNear>0&&(ht=p.depthNear),p.depthFar>0&&(mt=p.depthFar)),z.near=I.near=C.near=ht,z.far=I.far=C.far=mt,(P!==z.near||B!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),P=z.near,B=z.far),z.layers.mask=G.layers.mask|6,C.layers.mask=z.layers.mask&-5,I.layers.mask=z.layers.mask&-3;let Tt=G.parent,lt=z.cameras;N(z,Tt);for(let Ft=0;Ft<lt.length;Ft++)N(lt[Ft],Tt);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&G.isPerspectiveCamera&&(R={camera:G,fov:G.fov,zoom:G.zoom}),X(G,z,Tt)};function X(G,ht,mt){mt===null?G.matrix.copy(ht.matrixWorld):(G.matrix.copy(mt.matrixWorld),G.matrix.invert(),G.matrix.multiply(ht.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ht.projectionMatrix),G.projectionMatrixInverse.copy(ht.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=oa*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(z)},this.getCameraTexture=function(G){return m[G]};let K=null;function at(G,ht){if(h=ht.getViewerPose(l||a),g=ht,h!==null){let mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let Tt=!1;mt.length!==z.cameras.length&&(z.cameras.length=0,Tt=!0);for(let Y=0;Y<mt.length;Y++){let st=mt[Y],Et=null;if(f!==null)Et=f.getViewport(st);else{let qt=u.getViewSubImage(d,st);Et=qt.viewport,Y===0&&(t.setRenderTargetTextures(w,qt.colorTexture,qt.depthStencilTexture),t.setRenderTarget(w))}let At=F[Y];At===void 0&&(At=new $e,At.layers.enable(Y),At.viewport=new Te,F[Y]=At),At.matrix.fromArray(st.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(st.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Et.x,Et.y,Et.width,Et.height),Y===0&&(z.matrix.copy(At.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Tt===!0&&z.cameras.push(At)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Y=u.getDepthInformation(mt[0]);Y&&Y.isValid&&Y.texture&&p.init(Y,s.renderState)}if(lt&&lt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Y=0;Y<mt.length;Y++){let st=mt[Y].camera;if(st){let Et=m[st];Et||(Et=new qs,m[st]=Et);let At=u.getCameraImage(st);Et.sourceTexture=At}}}}for(let mt=0;mt<T.length;mt++){let Tt=E[mt],lt=T[mt];Tt!==null&&lt!==void 0&&lt.update(Tt,ht,l||a)}K&&K(G,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}let ot=new iu;ot.setAnimationLoop(at),this.setAnimationLoop=function(G){K=G},this.dispose=function(){}}},wg=new se,fu=new Gt;fu.set(-1,0,0,0,1,0,0,0,1);function Tg(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Vl(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,M,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,v,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===je&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===je&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),M=v.envMap,w=v.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(wg.makeRotationFromEuler(w)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(fu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Eg(i,t,e,n){let s={},r={};function a(v,M){let w=M.program;n.uniformBlockBinding(v,w,s[v.id])}function o(v,M){let w=s[v.id];w===void 0&&(g(v),w=c(v),s[v.id]=w,v.addEventListener("dispose",p));let T=M.program;n.updateUBOMapping(v,T);let E=t.render.frame;r[v.id]!==E&&(l(v),r[v.id]=E)}function c(v){let M=i.createBuffer(),w=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(v){let M=s[v.id],w=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,_=w.length;E<_;E++){let S=w[E];if(Array.isArray(S))for(let R=0,C=S.length;R<C;R++)h(S[R],E,R,T);else h(S,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,w,T){if(d(v,M,w,T)===!0){let E=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let R=0;R<_.length;R++){let C=_[R],I=x(C,!0);u(C,v.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function u(v,M,w){typeof v=="number"||typeof v=="boolean"?M[w]=v:v.isMatrix3?(M[w]=v.elements[0],M[w+1]=v.elements[1],M[w+2]=v.elements[2],M[w+3]=0,M[w+4]=v.elements[3],M[w+5]=v.elements[4],M[w+6]=v.elements[5],M[w+7]=0,M[w+8]=v.elements[6],M[w+9]=v.elements[7],M[w+10]=v.elements[8],M[w+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-w),w):v.toArray(M,w)}function d(v,M,w,T){let E=v.value,_=M+"_"+w;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);let S=T[_],R=!1;for(let C=0;C<E.length;C++)f(E[C],S,C)===!0&&(R=!0);return R}return f(E,T,_)}function f(v,M,w){if(M[w]===void 0)return typeof v=="number"||typeof v=="boolean"?M[w]=v:ArrayBuffer.isView(v)?M[w]=v.slice():M[w]=v.clone(),!0;{let T=M[w];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return M[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){let M=v.uniforms,w=0,T=16;for(let _=0,S=M.length;_<S;_++){let R=Array.isArray(M[_])?M[_]:[M[_]];for(let C=0,I=R.length;C<I;C++){let F=R[C],z=Array.isArray(F.value)?F.value:[F.value],P=Array.isArray(M[_])||Array.isArray(F.value),B=w;for(let V=0,it=z.length;V<it;V++){let N=z[V],X=x(N,P),K=w%T,at=K%X.boundary,ot=K+at;w+=at,ot!==0&&T-ot<X.storage&&(w+=T-ot),V===0&&(B=w),w+=X.storage}let q=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new q((w-B)/Float32Array.BYTES_PER_ELEMENT),F.__offset=B}}let E=w%T;return E>0&&(w+=T-E),v.__size=w,v.__cache={},this}function x(v,M){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(v){let M=v.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Ag=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function Rg(){return Gn===null&&(Gn=new da(Ag,16,16,vi,Cn),Gn.name="DFG_LUT",Gn.minFilter=ke,Gn.magFilter=ke,Gn.wrapS=Dn,Gn.wrapT=Dn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var vo=class{constructor(t={}){let{canvas:e=Ah(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=un}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=f,p=new Set([Ba,Oa,Fa]),m=new Set([un,An,vs,Bi,Da,Ua]),v=new Uint32Array(4),M=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},T=null,E=null,_=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,F=null,z=null,P=null,B=null;this._outputColorSpace=Xe;let q=0,V=0,it=null,N=-1,X=null,K=new Te,at=new Te,ot=null,G=new ae(0),ht=0,mt=e.width,Tt=e.height,lt=1,Ft=null,Qt=null,Y=new Te(0,0,mt,Tt),st=new Te(0,0,mt,Tt),Et=!1,At=new Ui,qt=new fa,Bt=!1,kt=!1,Lt=new se,he=new W,Ot=new Te,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ze(){return it===null?lt:1}let U=n;function Je(b,D){return e.getContext(b,D)}let ge,xe,_t,Ee,nt,Nt,A,y,O,rt,et,ft,vt,Q,j,gt,L,tt,J,xt,ut,pt,Dt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",St,!1),U===null){let D="webgl2";if(U=Je(D,b),U===null)throw Je(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(b){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Ht("WebGLRenderer: "+b.message),b}function Jt(){ge=new km(U),ge.init(),ut=new Mg(U,ge),xe=new Rm(U,ge,t,ut),_t=new yg(U,ge),xe.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),z=U.createFramebuffer(),P=U.createFramebuffer(),B=U.createFramebuffer(),Ee=new Hm(U),nt=new rg,Nt=new vg(U,ge,_t,nt,xe,ut,Ee),A=new Bm(C),y=new Vd(U),pt=new Em(U,y),O=new zm(U,y,Ee,pt),rt=new Wm(U,O,y,pt,Ee),tt=new Vm(U,xe,Nt),j=new Cm(nt),et=new sg(C,A,ge,xe,pt,j),ft=new Tg(C,nt),vt=new og,Q=new fg(ge),L=new Tm(C,A,_t,rt,g,c),gt=new _g(C,rt,xe),Dt=new Eg(U,Ee,xe,_t),J=new Am(U,ge,Ee),xt=new Gm(U,ge,Ee),Ee.programs=et.programs,C.capabilities=xe,C.extensions=ge,C.properties=nt,C.renderLists=vt,C.shadowMap=gt,C.state=_t,C.info=Ee}x!==un&&(R=new qm(x,e.width,e.height,o,s,r));let ct=new nc(C,U);this.xr=ct,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=ge.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ge.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(b){b!==void 0&&(lt=b,this.setSize(mt,Tt,!1))},this.getSize=function(b){return b.set(mt,Tt)},this.setSize=function(b,D,Z=!0){if(ct.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=b,Tt=D,e.width=Math.floor(b*lt),e.height=Math.floor(D*lt),Z===!0&&(e.style.width=b+"px",e.style.height=D+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(mt*lt,Tt*lt).floor()},this.setDrawingBufferSize=function(b,D,Z){mt=b,Tt=D,lt=Z,e.width=Math.floor(b*Z),e.height=Math.floor(D*Z),this.setViewport(0,0,b,D)},this.setEffects=function(b){if(x===un){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let D=0;D<b.length;D++)if(b[D].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(K)},this.getViewport=function(b){return b.copy(Y)},this.setViewport=function(b,D,Z,k){b.isVector4?Y.set(b.x,b.y,b.z,b.w):Y.set(b,D,Z,k),_t.viewport(K.copy(Y).multiplyScalar(Ze()).round())},this.getScissor=function(b){return b.copy(st)},this.setScissor=function(b,D,Z,k){b.isVector4?st.set(b.x,b.y,b.z,b.w):st.set(b,D,Z,k),_t.scissor(at.copy(st).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(b){_t.setScissorTest(Et=b)},this.setOpaqueSort=function(b){Ft=b},this.setTransparentSort=function(b){Qt=b},this.getClearColor=function(b){return b.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,Z=!0){let k=0;if(b){let H=!1;if(it!==null){let Mt=it.texture.format;H=p.has(Mt)}if(H){let Mt=it.texture.type,Rt=m.has(Mt),yt=L.getClearColor(),wt=L.getClearAlpha(),Pt=yt.r,Xt=yt.g,jt=yt.b;Rt?(v[0]=Pt,v[1]=Xt,v[2]=jt,v[3]=wt,U.clearBufferuiv(U.COLOR,0,v)):(M[0]=Pt,M[1]=Xt,M[2]=jt,M[3]=wt,U.clearBufferiv(U.COLOR,0,M))}else k|=U.COLOR_BUFFER_BIT}D&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),L.dispose(),vt.dispose(),Q.dispose(),Nt.dispose(),nt.dispose(),A.dispose(),rt.dispose(),O.dispose(),pt.dispose(),Dt.dispose(),et.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Mc),ct.removeEventListener("sessionend",Sc),Ei.stop()};function Ut(b){b.preventDefault(),Gl("WebGLRenderer: Context Lost."),I=!0}function Yt(){Gl("WebGLRenderer: Context Restored."),I=!1;let b=Ee.autoReset,D=gt.enabled,Z=gt.autoUpdate,k=gt.needsUpdate,H=gt.type;Jt(),Ee.autoReset=b,gt.enabled=D,gt.autoUpdate=Z,gt.needsUpdate=k,gt.type=H}function St(b){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function fe(b){let D=b.target;D.removeEventListener("dispose",fe),Le(D)}function Le(b){ri(b),nt.remove(b)}function ri(b){let D=nt.get(b).programs;D!==void 0&&(D.forEach(function(Z){et.releaseProgram(Z)}),b.isShaderMaterial&&et.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,Z,k,H,Mt){D===null&&(D=le);let Rt=H.isMesh&&H.matrixWorld.determinantAffine()<0,yt=nd(b,D,Z,k,H);_t.setMaterial(k,Rt);let wt=Z.index,Pt=1;if(k.wireframe===!0){if(wt=O.getWireframeAttribute(Z),wt===void 0)return;Pt=2}let Xt=Z.drawRange,jt=Z.attributes.position,Ct=Xt.start*Pt,te=(Xt.start+Xt.count)*Pt;Mt!==null&&(Ct=Math.max(Ct,Mt.start*Pt),te=Math.min(te,(Mt.start+Mt.count)*Pt)),wt!==null?(Ct=Math.max(Ct,0),te=Math.min(te,wt.count)):jt!=null&&(Ct=Math.max(Ct,0),te=Math.min(te,jt.count));let Re=te-Ct;if(Re<0||Re===1/0)return;pt.setup(H,k,yt,Z,wt);let _e,me=J;if(wt!==null&&(_e=y.get(wt),me=xt,me.setIndex(_e)),H.isMesh)k.wireframe===!0?(_t.setLineWidth(k.wireframeLinewidth*Ze()),me.setMode(U.LINES)):me.setMode(U.TRIANGLES);else if(H.isLine){let Ge=k.linewidth;Ge===void 0&&(Ge=1),_t.setLineWidth(Ge*Ze()),H.isLineSegments?me.setMode(U.LINES):H.isLineLoop?me.setMode(U.LINE_LOOP):me.setMode(U.LINE_STRIP)}else H.isPoints?me.setMode(U.POINTS):H.isSprite&&me.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))me.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ge=H._multiDrawStarts,It=H._multiDrawCounts,Ke=H._multiDrawCount,ce=wt?y.get(wt).bytesPerElement:1,Ai=nt.get(k).currentProgram.getUniforms();for(let He=0;He<Ke;He++)Ai.setValue(U,"_gl_DrawID",He),me.render(Ge[He]/ce,It[He])}else if(H.isInstancedMesh)me.renderInstances(Ct,Re,H.count);else if(Z.isInstancedBufferGeometry){let Ge=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,It=Math.min(Z.instanceCount,Ge);me.renderInstances(Ct,Re,It)}else me.render(Ct,Re)};function vc(b,D,Z,k){F!==null&&b.isNodeMaterial&&F.setObject(k,b),Bt===!0&&j.setState(b,Z,!1),b.transparent===!0&&b.side===kn&&b.forceSinglePass===!1?(b.side=je,b.needsUpdate=!0,Cs(b,D,k),b.side=yi,b.needsUpdate=!0,Cs(b,D,k),b.side=kn):Cs(b,D,k)}this.compile=function(b,D,Z=null){Z===null&&(Z=b),F!==null&&F.renderStart(b,D,Z),E=Q.get(Z),E.init(D),S.push(E),Z.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),b!==Z&&b.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),kt=this.localClippingEnabled,Bt=j.init(this.clippingPlanes,kt),Bt===!0&&j.setGlobalState(this.clippingPlanes,D),F!==null&&gt.render(E.state.shadowsArray,Z,D);let k=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Mt=H.material;if(Mt)if(Array.isArray(Mt))for(let Rt=0;Rt<Mt.length;Rt++){let yt=Mt[Rt];vc(yt,Z,D,H),k.add(yt)}else vc(Mt,Z,D,H),k.add(Mt)}),E=S.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(b,D,Z=null){let k=this.compile(b,D,Z);return new Promise(H=>{function Mt(){if(k.forEach(function(Rt){let wt=nt.get(Rt).currentProgram;(wt===void 0||wt.isReady())&&k.delete(Rt)}),k.size===0){H(b);return}setTimeout(Mt,10)}ge.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let zo=null;function td(b){zo&&zo(b)}function Mc(){Ei.stop()}function Sc(){Ei.start()}let Ei=new iu;Ei.setAnimationLoop(td),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(b){zo=b,ct.setAnimationLoop(b),b===null?Ei.stop():Ei.start()},ct.addEventListener("sessionstart",Mc),ct.addEventListener("sessionend",Sc),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(b,D);let Z=ct.enabled===!0&&ct.isPresenting===!0,k=R!==null&&(it===null||Z)&&R.begin(C,it);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(D),D=ct.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,D,it),E=Q.get(b,S.length),E.init(D),E.state.textureUnits=Nt.getTextureUnits(),S.push(E),Lt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?qt.setFromArrayCamera(D):At.setFromProjectionMatrix(Lt,gn,D.reversedDepth),kt=this.localClippingEnabled,Bt=j.init(this.clippingPlanes,kt),T=vt.get(b,_.length),T.init(),_.push(T),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Rt=C.xr.getDepthSensingMesh();Rt!==null&&Go(Rt,D,-1/0,C.sortObjects)}Go(b,D,0,C.sortObjects),T.finish(),F!==null&&F.updateLights(E.state.lightsArray),C.sortObjects===!0&&T.sort(Ft,Qt),Se=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Se&&L.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),Bt===!0&&j.beginShadows();let H=E.state.shadowsArray;if(gt.render(H,b,D),Bt===!0&&j.endShadows(),(k&&R.hasRenderPass())===!1){let Rt=T.opaque,yt=T.transmissive;if(E.setupLights(),D.isArrayCamera){let wt=D.cameras;if(yt.length>0)for(let Pt=0,Xt=wt.length;Pt<Xt;Pt++){let jt=wt[Pt];wc(Rt,yt,b,jt)}Se&&L.render(b);for(let Pt=0,Xt=wt.length;Pt<Xt;Pt++){let jt=wt[Pt];bc(T,b,jt,jt.viewport)}}else yt.length>0&&wc(Rt,yt,b,D),Se&&L.render(b),bc(T,b,D)}it!==null&&V===0&&(Nt.updateMultisampleRenderTarget(it),Nt.updateRenderTargetMipmap(it)),k&&R.end(C),b.isScene===!0&&b.onAfterRender(C,b,D),pt.resetDefaultState(),N=-1,X=null,S.pop(),S.length>0?(E=S[S.length-1],Nt.setTextureUnits(E.state.textureUnits),Bt===!0&&j.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,F!==null&&F.renderEnd()};function Go(b,D,Z,k){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){let Rt=D.isArrayCamera?qt:At;if(!b.frustumCulled||b.intersectsFrustum(Rt)){k&&Ot.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Lt);let yt=rt.update(b),wt=b.material;wt.visible&&T.push(b,yt,wt,Z,Ot.z,null,D)}}else if(b.isMesh||b.isLine||b.isPoints){let Rt=D.isArrayCamera?qt:At;if(!b.frustumCulled||b.intersectsFrustum(Rt)){let yt=rt.update(b),wt=b.material;if(k&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ot.copy(b.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ot.copy(yt.boundingSphere.center)),Ot.applyMatrix4(b.matrixWorld).applyMatrix4(Lt)),Array.isArray(wt)){let Pt=yt.groups;for(let Xt=0,jt=Pt.length;Xt<jt;Xt++){let Ct=Pt[Xt],te=wt[Ct.materialIndex];te&&te.visible&&T.push(b,yt,te,Z,Ot.z,Ct,D)}}else wt.visible&&T.push(b,yt,wt,Z,Ot.z,null,D)}}}let Mt=b.children;for(let Rt=0,yt=Mt.length;Rt<yt;Rt++)Go(Mt[Rt],D,Z,k)}function bc(b,D,Z,k){let{opaque:H,transmissive:Mt,transparent:Rt}=b;E.setupLightsView(Z),Bt===!0&&j.setGlobalState(C.clippingPlanes,Z),k&&_t.viewport(K.copy(k)),H.length>0&&Rr(H,D,Z),Mt.length>0&&Rr(Mt,D,Z),Rt.length>0&&Rr(Rt,D,Z),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function wc(b,D,Z,k){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[k.id]===void 0){let Ct=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[k.id]=new ln(1,1,{generateMipmaps:!0,type:Ct?Cn:un,minFilter:En,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let Mt=E.state.transmissionRenderTarget[k.id],Rt=k.viewport||K;Mt.setSize(Rt.z*C.transmissionResolutionScale,Rt.w*C.transmissionResolutionScale);let yt=C.getRenderTarget(),wt=C.getActiveCubeFace(),Pt=C.getActiveMipmapLevel();C.setRenderTarget(Mt),C.getClearColor(G),ht=C.getClearAlpha(),ht<1&&C.setClearColor(16777215,.5),C.clear(),Se&&L.render(Z);let Xt=C.toneMapping;C.toneMapping=zn;let jt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),E.setupLightsView(k),Bt===!0&&j.setGlobalState(C.clippingPlanes,k),Rr(b,Z,k),Nt.updateMultisampleRenderTarget(Mt),Nt.updateRenderTargetMipmap(Mt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let te=0,Re=D.length;te<Re;te++){let _e=D[te],{object:me,geometry:Ge,material:It,group:Ke}=_e;if(It.side===kn&&me.layers.test(k.layers)){let ce=It.side;It.side=je,It.needsUpdate=!0,Tc(me,Z,k,Ge,It,Ke),It.side=ce,It.needsUpdate=!0,Ct=!0}}Ct===!0&&(Nt.updateMultisampleRenderTarget(Mt),Nt.updateRenderTargetMipmap(Mt))}C.setRenderTarget(yt,wt,Pt),C.setClearColor(G,ht),jt!==void 0&&(k.viewport=jt),C.toneMapping=Xt}function Rr(b,D,Z){let k=D.isScene===!0?D.overrideMaterial:null;for(let H=0,Mt=b.length;H<Mt;H++){let Rt=b[H],{object:yt,geometry:wt,group:Pt}=Rt,Xt=Rt.material;Xt.allowOverride===!0&&k!==null&&(Xt=k),yt.layers.test(Z.layers)&&Tc(yt,D,Z,wt,Xt,Pt)}}function Tc(b,D,Z,k,H,Mt){F!==null&&H.isNodeMaterial&&F.setObject(b,H),b.onBeforeRender(C,D,Z,k,H,Mt),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(C,D,Z,k,b,Mt),H.transparent===!0&&H.side===kn&&H.forceSinglePass===!1?(H.side=je,H.needsUpdate=!0,C.renderBufferDirect(Z,D,k,H,b,Mt),H.side=yi,H.needsUpdate=!0,C.renderBufferDirect(Z,D,k,H,b,Mt),H.side=kn):C.renderBufferDirect(Z,D,k,H,b,Mt),b.onAfterRender(C,D,Z,k,H,Mt)}function Ec(b){let D=0;for(let Z of b)Z.texture!==null&&D++;return D}function Cs(b,D,Z){D.isScene!==!0&&(D=le);let k=nt.get(b),H=E.state.lights,Mt=E.state.shadowsArray,Rt=H.state.version,yt=et.getParameters(b,H.state,Mt,D,Z,E.state.lightProbeGridArray),wt=et.getProgramCacheKey(yt),Pt=k.programs;k.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,k.fog=D.fog;let Xt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;k.envMap=A.get(b.envMap||k.environment,Xt),k.envMapRotation=k.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Pt===void 0&&(b.addEventListener("dispose",fe),Pt=new Map,k.programs=Pt,k.programVariants=new Map);let jt=Pt.get(wt);if(jt!==void 0){if(k.currentProgram===jt&&k.lightsStateVersion===Rt)return Rc(b,yt),jt}else yt.uniforms=et.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,Z,yt),b.onBeforeCompile(yt,C),jt=et.acquireProgram(yt,wt),Pt.set(wt,jt),k.uniforms=yt.uniforms;let Ct=k.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ct.clippingPlanes=j.uniform),Rc(b,yt),k.needsLights=sd(b),k.lightsStateVersion=Rt,k.needsLights&&(Ct.ambientLightColor.value=H.state.ambient,Ct.lightProbe.value=H.state.probe,Ct.sunLights.value=H.state.sun,Ct.sunLightShadows.value=H.state.sunShadow,Ct.directionalLights.value=H.state.directional,Ct.directionalLightShadows.value=H.state.directionalShadow,Ct.spotLights.value=H.state.spot,Ct.spotLightShadows.value=H.state.spotShadow,Ct.rectAreaLights.value=H.state.rectArea,Ct.ltc_1.value=H.state.rectAreaLTC1,Ct.ltc_2.value=H.state.rectAreaLTC2,Ct.pointLights.value=H.state.point,Ct.pointLightShadows.value=H.state.pointShadow,Ct.hemisphereLights.value=H.state.hemi,Ct.sunShadowMatrix.value=H.state.sunShadowMatrix,Ct.sunShadowCascade.value=H.state.sunShadowCascade,Ct.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ct.spotLightMatrix.value=H.state.spotLightMatrix,Ct.spotLightMap.value=H.state.spotLightMap,Ct.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=Ec(E.state.lightProbeGridArray),k.currentProgram=jt,k.uniformsList=null,jt}function ed(b,D,Z,k,H){let Mt=nt.get(b),Rt=Mt.currentProgram.id+","+k+","+H,yt=Mt.programVariants.get(Rt);return yt===void 0?(yt=Cs(b,D,Z),Mt.programVariants.set(Rt,yt)):(Mt.currentProgram=yt,Mt.uniformsList=null,Mt.outputColorSpace=k,Mt.toneMapping=H),yt}function Ac(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=Ms.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function Rc(b,D){let Z=nt.get(b);Z.outputColorSpace=D.outputColorSpace,Z.batching=D.batching,Z.batchingColor=D.batchingColor,Z.instancing=D.instancing,Z.instancingColor=D.instancingColor,Z.instancingMorph=D.instancingMorph,Z.skinning=D.skinning,Z.morphTargets=D.morphTargets,Z.morphNormals=D.morphNormals,Z.morphColors=D.morphColors,Z.morphTargetsCount=D.morphTargetsCount,Z.numClippingPlanes=D.numClippingPlanes,Z.numIntersection=D.numClipIntersection,Z.vertexAlphas=D.vertexAlphas,Z.vertexTangents=D.vertexTangents,Z.toneMapping=D.toneMapping}function nd(b,D,Z,k,H){D.isScene!==!0&&(D=le),Nt.resetTextureUnits();let Mt=D.fog,Rt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?D.environment:null,yt=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ee.workingColorSpace,wt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Pt=A.get(k.envMap||Rt,wt),Xt=k.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,jt=!!Z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ct=!!Z.morphAttributes.position,te=!!Z.morphAttributes.normal,Re=!!Z.morphAttributes.color,_e=zn;k.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(_e=C.toneMapping);let me=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ge=me!==void 0?me.length:0,It=nt.get(k),Ke=E.state.lights;if(Bt===!0&&(kt===!0||b!==X)){let we=b===X&&k.id===N;j.setState(k,b,we)}let ce=!1,Ai=!1;k.version===It.__version?It.needsLights&&It.lightsStateVersion!==Ke.state.version||H.isBatchedMesh&&It.batching===!1||!H.isBatchedMesh&&It.batching===!0||H.isBatchedMesh&&It.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&It.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&It.instancing===!1||!H.isInstancedMesh&&It.instancing===!0||H.isSkinnedMesh&&It.skinning===!1||!H.isSkinnedMesh&&It.skinning===!0||H.isInstancedMesh&&It.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&It.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&It.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&It.instancingMorph===!1&&H.morphTexture!==null||It.envMap!==Pt||k.fog===!0&&It.fog!==Mt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==j.numPlanes||It.numIntersection!==j.numIntersection)||It.vertexAlphas!==Xt||It.vertexTangents!==jt||It.morphTargets!==Ct||It.morphNormals!==te||It.morphColors!==Re||It.morphTargetsCount!==Ge||It.numLightProbeGrids!==Ec(E.state.lightProbeGridArray)?ce=!0:(It.outputColorSpace!==yt||It.toneMapping!==_e)&&(Ai=!0):(ce=!0,It.__version=k.version);let He=It.currentProgram;(ce===!0||Ai===!0)&&(He=Ai===!0?ed(k,D,H,yt,_e):Cs(k,D,H),F&&k.isNodeMaterial&&F.onUpdateProgram(k,He,It));let Cr=!1,ai=!1,Ri=!1,oe=He.getUniforms(),Be=It.uniforms;if(_t.useProgram(He.program)&&(Cr=!0,ai=!0,Ri=!0),k.id!==N&&(N=k.id,ai=!0),Cr||X!==b){_t.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),oe.setValue(U,"projectionMatrix",b.projectionMatrix),oe.setValue(U,"viewMatrix",b.matrixWorldInverse);let Ne=oe.map.cameraPosition;Ne!==void 0&&Ne.setValue(U,he.setFromMatrixPosition(b.matrixWorld)),xe.logarithmicDepthBuffer&&oe.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&oe.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),X!==b&&(X=b,ai=!0,Ri=!0)}if(It.needsLights&&(Ke.state.sunShadowMap.length>0&&oe.setValue(U,"sunShadowMap",Ke.state.sunShadowMap,Nt),Ke.state.directionalShadowMap.length>0&&oe.setValue(U,"directionalShadowMap",Ke.state.directionalShadowMap,Nt),Ke.state.spotShadowMap.length>0&&oe.setValue(U,"spotShadowMap",Ke.state.spotShadowMap,Nt),Ke.state.pointShadowMap.length>0&&oe.setValue(U,"pointShadowMap",Ke.state.pointShadowMap,Nt)),H.isSkinnedMesh){oe.setOptional(U,H,"bindMatrix"),oe.setOptional(U,H,"bindMatrixInverse");let we=H.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),oe.setValue(U,"boneTexture",we.boneTexture,Nt))}H.isBatchedMesh&&(oe.setOptional(U,H,"batchingTexture"),oe.setValue(U,"batchingTexture",H._matricesTexture,Nt),oe.setOptional(U,H,"batchingIdTexture"),oe.setValue(U,"batchingIdTexture",H._indirectTexture,Nt),oe.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&oe.setValue(U,"batchingColorTexture",H._colorsTexture,Nt));let Mn=Z.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&tt.update(H,Z,He),(ai||It.receiveShadow!==H.receiveShadow)&&(It.receiveShadow=H.receiveShadow,oe.setValue(U,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&D.environment!==null&&(Be.envMapIntensity.value=D.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=Rg()),ai){if(oe.setValue(U,"toneMappingExposure",C.toneMappingExposure),It.needsLights&&id(Be,Ri),Mt&&k.fog===!0&&ft.refreshFogUniforms(Be,Mt),ft.refreshMaterialUniforms(Be,k,lt,Tt,E.state.transmissionRenderTarget[b.id]),It.needsLights&&It.numLightProbeGrids>0){let we=w,Ne=0;for(let qn of E.state.lightProbeGridArray)qn.texture!==null&&(we.textures[Ne]=qn.texture,we.min[Ne]=qn.boundingBox.min,we.max[Ne]=qn.boundingBox.max,we.resolution[Ne]=qn.resolution,Ne++);for(let qn in we)we[qn].length=Ne;Be.probesSH.value=we.textures,Be.probesMin.value=we.min,Be.probesMax.value=we.max,Be.probesResolution.value=we.resolution}Ms.upload(U,Ac(It),Be,Nt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ms.upload(U,Ac(It),Be,Nt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&oe.setValue(U,"center",H.center),oe.setValue(U,"modelViewMatrix",H.modelViewMatrix),oe.setValue(U,"normalMatrix",H.normalMatrix),oe.setValue(U,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){let we=k.uniformsGroups;for(let Ne=0,qn=we.length;Ne<qn;Ne++){let Ic=we[Ne];Dt.update(Ic,He),Dt.bind(Ic,He)}}return He}function id(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.sunLights.needsUpdate=D,b.sunLightShadows.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function sd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(b,D,Z){let k=nt.get(b);k.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),nt.get(b.texture).__webglTexture=D,nt.get(b.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:Z,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){let Z=nt.get(b);Z.__webglFramebuffer=D,Z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,Z=0){it=b,q=D,V=Z;let k=null,H=!1,Mt=!1;if(b){let yt=nt.get(b);if(yt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(U.FRAMEBUFFER,yt.__webglFramebuffer),K.copy(b.viewport),at.copy(b.scissor),ot=b.scissorTest,_t.viewport(K),_t.scissor(at),_t.setScissorTest(ot),N=-1;return}else if(yt.__webglFramebuffer===void 0)Nt.setupRenderTarget(b);else if(yt.__hasExternalTextures)Nt.rebindTextures(b,nt.get(b.texture).__webglTexture,nt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Xt=b.depthTexture;if(yt.__boundDepthTexture!==Xt){if(Xt!==null&&nt.has(Xt)&&(b.width!==Xt.image.width||b.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(b)}}let wt=b.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(Mt=!0);let Pt=nt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Pt[D])?k=Pt[D][Z]:k=Pt[D],H=!0):b.samples>0&&Nt.useMultisampledRTT(b)===!1?k=nt.get(b).__webglMultisampledFramebuffer:Array.isArray(Pt)?k=Pt[Z]:k=Pt,K.copy(b.viewport),at.copy(b.scissor),ot=b.scissorTest}else K.copy(Y).multiplyScalar(lt).floor(),at.copy(st).multiplyScalar(lt).floor(),ot=Et;if(Z!==0&&(k=z),_t.bindFramebuffer(U.FRAMEBUFFER,k)&&_t.drawBuffers(b,k),_t.viewport(K),_t.scissor(at),_t.setScissorTest(ot),H){let yt=nt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,yt.__webglTexture,Z)}else if(Mt){let yt=D;for(let wt=0;wt<b.textures.length;wt++){let Pt=nt.get(b.textures[wt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+wt,Pt.__webglTexture,Z,yt)}}else if(b!==null&&Z!==0){let yt=nt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yt.__webglTexture,Z)}N=-1};function Cc(b){let D=nt.get(b);return(D.__readFormat!==b.format||D.__readType!==b.type)&&(D.__readFormat=b.format,D.__readType=b.type,D.__formatReadable=xe.textureFormatReadable(b.format),D.__typeReadable=xe.textureTypeReadable(b.type)),D}this.readRenderTargetPixels=function(b,D,Z,k,H,Mt,Rt,yt=0){if(!(b&&b.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=nt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt){_t.bindFramebuffer(U.FRAMEBUFFER,wt);try{let Pt=b.textures[yt],Xt=Pt.format,jt=Pt.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+yt);let Ct=Cc(Pt);if(Ct.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-k&&Z>=0&&Z<=b.height-H&&U.readPixels(D,Z,k,H,ut.convert(Xt),ut.convert(jt),Mt)}finally{let Pt=it!==null?nt.get(it).__webglFramebuffer:null;_t.bindFramebuffer(U.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(b,D,Z,k,H,Mt,Rt,yt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=nt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt)if(D>=0&&D<=b.width-k&&Z>=0&&Z<=b.height-H){_t.bindFramebuffer(U.FRAMEBUFFER,wt);let Pt=b.textures[yt],Xt=Pt.format,jt=Pt.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+yt);let Ct=Cc(Pt);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,te),U.bufferData(U.PIXEL_PACK_BUFFER,Mt.byteLength,U.STREAM_READ),U.readPixels(D,Z,k,H,ut.convert(Xt),ut.convert(jt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Re=it!==null?nt.get(it).__webglFramebuffer:null;_t.bindFramebuffer(U.FRAMEBUFFER,Re);let _e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ch(U,_e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,te),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Mt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(te),U.deleteSync(_e),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,Z=0){let k=Math.pow(2,-Z),H=Math.floor(b.image.width*k),Mt=Math.floor(b.image.height*k),Rt=D!==null?D.x:0,yt=D!==null?D.y:0;Nt.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,Rt,yt,H,Mt),_t.unbindTexture()},this.copyTextureToTexture=function(b,D,Z=null,k=null,H=0,Mt=0){let Rt,yt,wt,Pt,Xt,jt,Ct,te,Re,_e=b.isCompressedTexture?b.mipmaps[Mt]:b.image;if(Z!==null)Rt=Z.max.x-Z.min.x,yt=Z.max.y-Z.min.y,wt=Z.isBox3?Z.max.z-Z.min.z:1,Pt=Z.min.x,Xt=Z.min.y,jt=Z.isBox3?Z.min.z:0;else{let oe=Math.pow(2,-H);Rt=Math.floor(_e.width*oe),yt=Math.floor(_e.height*oe),b.isDataArrayTexture?wt=_e.depth:b.isData3DTexture?wt=Math.floor(_e.depth*oe):wt=1,Pt=0,Xt=0,jt=0}k!==null?(Ct=k.x,te=k.y,Re=k.z):(Ct=0,te=0,Re=0);let me=ut.convert(D.format),Ge=ut.convert(D.type),It;D.isData3DTexture?(Nt.setTexture3D(D,0),It=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Nt.setTexture2DArray(D,0),It=U.TEXTURE_2D_ARRAY):(Nt.setTexture2D(D,0),It=U.TEXTURE_2D),_t.activeTexture(U.TEXTURE0),_t.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),_t.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),_t.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let Ke=_t.getParameter(U.UNPACK_ROW_LENGTH),ce=_t.getParameter(U.UNPACK_IMAGE_HEIGHT),Ai=_t.getParameter(U.UNPACK_SKIP_PIXELS),He=_t.getParameter(U.UNPACK_SKIP_ROWS),Cr=_t.getParameter(U.UNPACK_SKIP_IMAGES);_t.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),_t.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),_t.pixelStorei(U.UNPACK_SKIP_PIXELS,Pt),_t.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),_t.pixelStorei(U.UNPACK_SKIP_IMAGES,jt);let ai=b.isDataArrayTexture||b.isData3DTexture,Ri=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){let oe=nt.get(b),Be=nt.get(D),Mn=nt.get(oe.__renderTarget),we=nt.get(Be.__renderTarget);_t.bindFramebuffer(U.READ_FRAMEBUFFER,Mn.__webglFramebuffer),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ne=0;Ne<wt;Ne++)ai&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nt.get(b).__webglTexture,H,jt+Ne),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nt.get(D).__webglTexture,Mt,Re+Ne)),U.blitFramebuffer(Pt,Xt,Pt+Rt,Xt+yt,Ct,te,Ct+Rt,te+yt,U.DEPTH_BUFFER_BIT,U.NEAREST);_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||nt.has(b)){let oe=nt.get(b),Be=nt.get(D);_t.bindFramebuffer(U.READ_FRAMEBUFFER,P),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,B);for(let Mn=0;Mn<wt;Mn++)ai?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,oe.__webglTexture,H,jt+Mn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,oe.__webglTexture,H),Ri?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.__webglTexture,Mt,Re+Mn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Be.__webglTexture,Mt),H!==0?U.blitFramebuffer(Pt,Xt,Pt+Rt,Xt+yt,Ct,te,Ct+Rt,te+yt,U.COLOR_BUFFER_BIT,U.NEAREST):Ri?U.copyTexSubImage3D(It,Mt,Ct,te,Re+Mn,Pt,Xt,Rt,yt):U.copyTexSubImage2D(It,Mt,Ct,te,Pt,Xt,Rt,yt);_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ri?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(It,Mt,Ct,te,Re,Rt,yt,wt,me,Ge,_e.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(It,Mt,Ct,te,Re,Rt,yt,wt,me,_e.data):U.texSubImage3D(It,Mt,Ct,te,Re,Rt,yt,wt,me,Ge,_e):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Mt,Ct,te,Rt,yt,me,Ge,_e.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Mt,Ct,te,_e.width,_e.height,me,_e.data):U.texSubImage2D(U.TEXTURE_2D,Mt,Ct,te,Rt,yt,me,Ge,_e);_t.pixelStorei(U.UNPACK_ROW_LENGTH,Ke),_t.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ce),_t.pixelStorei(U.UNPACK_SKIP_PIXELS,Ai),_t.pixelStorei(U.UNPACK_SKIP_ROWS,He),_t.pixelStorei(U.UNPACK_SKIP_IMAGES,Cr),Mt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(It),_t.unbindTexture()},this.initRenderTarget=function(b){nt.get(b).__webglFramebuffer===void 0&&Nt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Nt.setTextureCube(b,0):b.isData3DTexture?Nt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Nt.setTexture2DArray(b,0):Nt.setTexture2D(b,0),_t.unbindTexture()},this.resetState=function(){q=0,V=0,it=null,_t.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var dt={eye:1.56,S:.0066,hero:1.45,archW:2.8,spring:2.9,pier:.95,hallMin:6.2,wallTop:5.5,corniceH:.8,galW:5,galH:5.4,rail:4.55,wallT:.35,neckMin:1.6,neckMax:3.2,gap:1.15,m0:.7,m1:.8,minL:6.5,hang:1.55,low:.6,FA:.13,titleW:1.9,benchL:1.4,benchD:.46,benchOut:.42,plantOut:.42,vest:5.2,back:3.1,heroBack:5,domeK:.42,oculusK:.2};var ic=[["wood",70,"Wood"],["silver",85,"Silver"],["gold",92,"Gold"]],Cg=i=>ic.filter(([,t])=>i>=t).length,pu=[.06,.092,.105,.128],Ig={first:"#2a52b8",ukiyoe:"#b23a24",masters:"#26386a",impress:"#3f8f5a",posters:"#b03a5b",vangogh:"#c9781c",klimt:"#7a3f8c",storybook:"#5f8a2f",space:"#1a1f4d",ink:"#33363f",nature:"#2f6b3a",oldmasters:"#7a2233",modern:"#d99a12"},mu=["#2f7a86","#b5532a","#4a4f9c","#8a6a1f","#9c3a6a","#3d6b4f"],Pg=(i,t=0)=>i.wall||Ig[i.id]||mu[t%mu.length];var sc=i=>[Math.cos(i),0,-Math.sin(i)],re=(i,t,e,n)=>{let s=Math.sin(i),r=Math.cos(i);return[r*t-s*n,e,-s*t-r*n]},tn=(i,t,e)=>{let n=Math.sin(i),s=Math.cos(i);return[s*t-n*e,-n*t-s*e]},de=i=>(i=(i+Math.PI)%(Math.PI*2),i<0&&(i+=Math.PI*2),i-Math.PI),sn=(i,t,e,n)=>Math.atan2(-(e-i),-(n-t)),Lg=(i,t)=>i===0?0:(i%2?-1:1)*t*Math.ceil(i/2),Ng=(i,t,e)=>Math.max(t,Math.min(e,i)),fr=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0},gu=i=>{let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Dg=i=>i?(i.wall?1:0)+Math.min(2,i.bench|0)+Math.min(4,i.plant|0):0;function Ug(i,t){let e=i.paintings.find(c=>c.id===i.cover)||i.paintings[0],n=i.paintings.filter(c=>c!==e),s=Math.ceil(n.length/2),r=[...n.slice(0,s),e,...n.slice(s)];if(!Array.isArray(t)||!t.length)return r;let a=[],o=new Set;for(let c of t){let l=r.find(h=>h.id===c);l&&!o.has(c)&&(o.add(c),a.push(l))}return r.forEach((c,l)=>{o.has(c.id)||a.splice(Math.min(l,a.length),0,c)}),a}function xu(i,t){let e=t.open.map(N=>i.find(X=>X.id===N)).filter(Boolean),n=e.length,s=Math.max(8,n+2);s%2&&s++;let r=Math.PI*2/s,a=Math.tan(Math.PI/s),o=dt.galW/2,c=o+dt.wallT,l=dt.archW/2,h=Math.max(dt.hallMin,(dt.archW+dt.pier)/(2*a)),u=Math.max(h+dt.neckMin,c/a);h=Math.max(h,u-dt.neckMax);let d=h*a,f=h/Math.cos(Math.PI/s),g=[];for(let N=0;N<s;N++)g.push({i:N,psi:de(Lg(N,r)),kind:"niche",wing:null});g[s-1].kind="entry",g[s-1].psi=Math.PI,g[n].kind="rope";let x=[],p=[],m=[];e.forEach((N,X)=>{let K=g[X],at=K.psi,ot=Ug(N,t.order&&t.order[N.id]),G=Math.ceil((ot.length-1)/2),ht=ot[G],mt=ot.filter(nt=>nt!==ht),Tt=t.deco&&t.deco[N.id]||{},lt=Math.min(2,Tt.bench|0),Ft=Math.min(4,Tt.plant|0),Qt=(nt,Nt,A)=>{let y=t.done[nt.id]||null,O=dt.S*(nt.scale||1)*(A?dt.hero:1);return{id:nt.id,src:nt.src||nt.id,p:nt,x:N,wing:null,wall:Nt,hero:!!A,w:(nt.w||200)*O,h:(nt.h||150)*O,d:y,stars:y?Cg(y.avg):-1}},Y=mt.slice(0,G).map(nt=>Qt(nt,"L")),st=mt.slice(G).map(nt=>Qt(nt,"R")),Et=Qt(ht,"E",!0),At={title:!0,w:dt.titleW},qt=nt=>nt.title||nt.bench?nt.w:nt.w+2*dt.FA,Bt=Y.slice(),kt={bench:!0,w:dt.benchL},Lt={bench:!0,w:dt.benchL};lt>=1&&Bt.splice(Math.ceil(Y.length/2),0,kt);let he=nt=>dt.m0+dt.m1+nt.reduce((Nt,A)=>Nt+qt(A),0)+dt.gap*(nt.length+1),Ot=[At,...st.slice().reverse()];lt>=2&&Ot.splice(1+Math.floor(st.length/2),0,Lt);let le=Math.max(dt.minL,he(Bt),he(Ot)),Se=u+le,Ze=nt=>{let Nt=le-dt.m0-dt.m1-nt.reduce((O,rt)=>O+qt(rt),0),A=Nt/(nt.length+1),y=dt.m0+A;for(let O of nt)O.along=y+qt(O)/2,y+=qt(O)+A};Ze(Bt),Ze(Ot);let U={id:N.id,x:N,k:X,bay:K,psi:at,r0:u,r1:Se,L:le,hw:o,color:Tt.wall||Pg(N,X),beauty:Dg(Tt),items:[],title:null,people:[],benches:[],plants:[]},Je=(nt,Nt)=>{let A=Nt*(o-dt.benchOut);U.benches.push({lx:A,d:u+nt.along,pos:re(at,A,0,u+nt.along),side:Nt})};lt>=1&&Je(kt,-1),lt>=2&&Je(Lt,1);let ge=[[-1,Se-dt.plantOut],[1,Se-dt.plantOut],[-1,u+dt.plantOut],[1,u+dt.plantOut]];for(let nt=0;nt<Ft;nt++){let[Nt,A]=ge[nt],y=Nt*(o-dt.plantOut);U.plants.push({lx:y,d:A,pos:re(at,y,0,A),seed:fr("pl:"+N.id+nt)})}K.kind="wing",K.wing=U;let xe=nt=>Math.max(dt.hang,dt.low+dt.FA+nt.h/2),_t=(nt,Nt,A,y,O)=>{nt.wing=U,nt.yaw=de(y),nt.cy=xe(nt),nt.pos=re(at,Nt,nt.cy,A),nt.nrm=[Math.sin(y),0,Math.cos(y)],nt.right=sc(y),nt.maxBack=O,nt.ow=nt.w+2*pu[Math.max(0,nt.stars)],nt.oh=nt.h+2*pu[Math.max(0,nt.stars)],nt.index=x.length,x.push(nt),U.items.push(nt)};for(let nt of Y)_t(nt,-o,u+nt.along,at+Math.PI/2,dt.back);_t(Et,0,Se,at,Math.min(dt.heroBack,le-1.4));for(let nt of st)_t(nt,o,u+nt.along,at-Math.PI/2,dt.back);U.title={along:At.along,pos:re(at,o,1.86,u+At.along),yaw:de(at-Math.PI/2),w:dt.titleW},U.hero=Et;let Ee=re(at,0,0,u+Math.min(1.7,le*.22));U.enter={x:Ee[0],z:Ee[2],yaw:at},p.push(U)});let v=[[-1,.36,1.05],[1,.4,1.45],[-1,.5,1.85]],M=[],w=(N,X,K)=>{let at=X-N.pos[0],ot=K-N.pos[2],G=at*N.nrm[0]+ot*N.nrm[2],ht=at*N.right[0]+ot*N.right[2],mt=N.maxBack+.3;return G<0||G>mt?!1:Math.abs(ht)<(N.ow/2+.1)*(1-G/mt)+.3},T=(N,X,K)=>{let[at,ot]=tn(N.psi,X,K);if(Math.abs(at)>o-.4||Math.abs(at)<.62||ot<u+.55||ot>N.r1-.4)return!1;for(let G of M)if((G.x-X)*(G.x-X)+(G.z-K)*(G.z-K)<.68*.68)return!1;for(let G of N.items)if(w(G,X,K))return!1;return!0};for(let N of x)N.people=[],N.rnd=gu(fr("v:"+N.id)),N.flip=N.rnd()<.5?-1:1;for(let N of p){for(let X of N.benches)for(let K of[-.5,0,.5]){let at=re(N.psi,X.lx-X.side*.2,0,X.d+K*dt.benchL);M.push({x:at[0],z:at[2]})}for(let X of N.plants)M.push({x:X.pos[0],z:X.pos[2]})}for(let N of p){let X=N.beauty>=5?2:N.beauty>=2?1:0,K=Ng(Math.round(N.L*.6),3,9)+X*2,at=[];for(let ot of N.items)for(let G=0;G<(ot.d?Math.min(3,ot.stars+X):0);G++)at.push([G*10-ot.stars,ot,G]);at.sort((ot,G)=>ot[0]-G[0]||ot[1].index-G[1].index);for(let[,ot,G]of at){if(N.people.length>=K)break;let[ht,mt,Tt]=v[G],lt=ht*ot.flip,Ft=ot.rnd,Qt=[[lt,mt,Tt],[-lt,mt,Tt],[lt,mt+.2,Tt+.32],[-lt,mt+.2,Tt+.32],[lt,mt+.05,Tt-.3],[-lt,mt+.05,Tt-.3]];for(let[Y,st,Et]of Qt){let At=Y*(ot.ow/2+st+(Ft()-.5)*.1),qt=Math.max(.8,Et+(Ft()-.5)*.12),Bt=ot.pos[0]+ot.right[0]*At+ot.nrm[0]*qt,kt=ot.pos[2]+ot.right[2]*At+ot.nrm[2]*qt;if(!T(ot.wing,Bt,kt))continue;let Lt=ot.pos[0]+ot.right[0]*Y*ot.w*.12,he=ot.pos[2]+ot.right[2]*Y*ot.w*.12,Ot={x:Bt,z:kt,yaw:sn(Bt,kt,Lt,he),seed:fr("p:"+ot.id+":"+G),item:ot,wing:ot.wing,r:.3};ot.people.push(Ot),ot.wing.people.push(Ot),m.push(Ot),M.push(Ot);break}}}for(let N of x)delete N.rnd,delete N.flip;let E=x.filter(N=>N.stars===3).length,_=x.filter(N=>N.d).length,S=_?Math.min(2+Math.floor(E/4),Math.max(2,Math.floor(s/2))):0,R=[],C=gu(fr("hall:"+n+":"+_)),I=p.filter(N=>N.items.some(X=>X.d));for(let N=0;N<S&&I.length;N++){let X=I[(N*3+1)%I.length],K=N%2?1:-1,at=K*(dt.archW/2+.55+C()*.5),ot=h-1.5-C()*1.3,G=re(X.psi,at,0,ot),ht=re(X.psi,0,0,u+3),mt={x:G[0],z:G[2],yaw:sn(G[0],G[2],ht[0],ht[2])+(C()-.5)*.3,seed:fr("h:"+N+":"+X.id),item:null,wing:null,r:.3};R.some(Tt=>Math.hypot(Tt.x-mt.x,Tt.z-mt.z)<.9)||(R.push(mt),m.push(mt))}let F=[{kind:"disc",r:h-.8,where:"hall"}];for(let N of p)F.push({kind:"rect",psi:N.psi,x0:-.78,x1:.78,d0:h-1.3,d1:u+.95,where:N.id,wing:N}),F.push({kind:"rect",psi:N.psi,x0:-(o-.72),x1:o-.72,d0:u+.72,d1:N.r1-.8,where:N.id,wing:N});let z=g[s-1];F.push({kind:"rect",psi:z.psi,x0:-.7,x1:.7,d0:h-1.3,d1:h+dt.vest-1.1,where:"entry"});let P=[{kind:"ngon",R:h}];for(let N of p)P.push({kind:"rect",psi:N.psi,x0:-l,x1:l,d0:h-.05,d1:u+.05}),P.push({kind:"rect",psi:N.psi,x0:-o,x1:o,d0:u,d1:N.r1});P.push({kind:"rect",psi:z.psi,x0:-l,x1:l,d0:h-.05,d1:h+dt.vest}),P.push({kind:"rect",psi:g[n].psi,x0:-l,x1:l,d0:h-.05,d1:h+.5});let B=dt.wallTop+Math.max(0,Math.min(1.6,(h-dt.hallMin)*.25)),q=re(z.psi,0,0,h+dt.vest-1.5),V={x:q[0],z:q[2],yaw:de(z.psi+Math.PI)},it=x.slice();return{N:s,n,step:r,R:h,r0:u,fw:d,Rc:f,H:B,bays:g,wings:p,items:x,tour:it,people:m,hallPeople:R,regions:F,air:P,entry:z,start:V,rope:g[n],exhibits:i,save:t}}var _u=(i,t,e,n=0)=>{if(i.kind==="disc")return t*t+e*e<=(i.r+n)*(i.r+n);let[s,r]=tn(i.psi,t,e);return s>=i.x0-n&&s<=i.x1+n&&r>=i.d0-n&&r<=i.d1+n},Fg=(i,t,e)=>i.regions.find(n=>_u(n,t,e,.02))||null,Si=(i,t,e,n=0)=>i.regions.some(s=>_u(s,t,e,.02+n));function bi(i,t,e){let n=null,s=1/0;for(let r of i.regions){let a,o;if(r.kind==="disc"){let l=Math.hypot(t,e)||1,h=Math.min(1,r.r/l);a=t*h,o=e*h}else{let[l,h]=tn(r.psi,t,e),u=re(r.psi,Math.max(r.x0,Math.min(r.x1,l)),0,Math.max(r.d0,Math.min(r.d1,h)));a=u[0],o=u[2]}let c=(a-t)*(a-t)+(o-e)*(o-e);c<s&&(s=c,n=[a,o,r])}return n}var Og=(i,t,e)=>{for(let n of i.air)if(n.kind==="ngon"){let s=!0;for(let r of i.bays)if(tn(r.psi,t,e)[1]>n.R){s=!1;break}if(s)return!0}else{let[s,r]=tn(n.psi,t,e);if(s>=n.x0&&s<=n.x1&&r>=n.d0&&r<=n.d1)return!0}return!1};function bo(i,t,e){let n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.max(1,Math.ceil(n/.12));for(let r=1;r<=s;r++){let a=r/s;if(!Og(i,t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a))return(r-1)/s}return 1}var bs=(i,t,e)=>(Fg(i,t,e)||bi(i,t,e)[2]).where,Bg=(i,t,e)=>{let n=[],s=Math.min(t[0],e[0])-1,r=Math.max(t[0],e[0])+1,a=Math.min(t[1],e[1])-1,o=Math.max(t[1],e[1])+1;for(let c of i.people)c.x>s&&c.x<r&&c.z>a&&c.z<o&&n.push(c);return n};function pr(i,t,e,n=0){let s=Math.hypot(e[0]-t[0],e[1]-t[1]),r=Math.max(2,Math.ceil(s/.22)),a=Bg(i,t,e);for(let o=0;o<=r;o++){let c=o/r,l=t[0]+(e[0]-t[0])*c,h=t[1]+(e[1]-t[1])*c;if(!Si(i,l,h))return!1;let u=c*s;if(!(u<n||s-u<n)){for(let d of a)if((d.x-l)*(d.x-l)+(d.z-h)*(d.z-h)<.5*.5)return!1}}return!0}function kg(i,t,e){let n=[[0,0]],s=i.R*.5;for(let a of i.bays){let o=re(a.psi,0,0,s);n.push([o[0],o[2]]);let c=re(a.psi+i.step/2,0,0,s);n.push([c[0],c[2]])}let r=(a,o)=>{let c=re(a,0,0,o);n.push([c[0],c[2]])};for(let a of i.wings)if(r(a.psi,i.R-1.25),!(a.id!==t&&a.id!==e)){r(a.psi,i.r0+.9);for(let o=i.r0+2.4;o<a.r1-1.2;o+=2.2)r(a.psi,o);r(a.psi,a.r1-1.6)}return r(i.entry.psi,i.R-1.25),(t==="entry"||e==="entry")&&(r(i.entry.psi,i.R+1.2),r(i.entry.psi,i.R+dt.vest-1.4)),n}function yu(i,t,e){if(pr(i,t,e,.55))return[t,e];let n=[t,e,...kg(i,bs(i,t[0],t[1]),bs(i,e[0],e[1]))],s=n.length,r=new Array(s).fill(1/0),a=new Array(s).fill(-1),o=new Array(s).fill(!1),c=new Map,l=(u,d)=>{let f=u<d?u*s+d:d*s+u;return c.has(f)||c.set(f,pr(i,n[u],n[d],u<2||d<2?.55:0)),c.get(f)};for(r[0]=0;;){let u=-1,d=1/0;for(let f=0;f<s;f++)!o[f]&&r[f]<d&&(d=r[f],u=f);if(u<0)return null;if(u===1)break;o[u]=!0;for(let f=0;f<s;f++){if(o[f]||f===u)continue;let g=Math.hypot(n[f][0]-n[u][0],n[f][1]-n[u][1]);r[u]+g>=r[f]||l(u,f)&&(r[f]=r[u]+g,a[f]=u)}}let h=[];for(let u=1;u>=0;u=a[u])h.unshift(n[u]);return h}function vu(i,t=null){let e=i;if(i.length>2){e=[i[0]];for(let r=1;r<i.length-1;r++){let a=i[r-1],o=i[r],c=i[r+1],l=Math.hypot(o[0]-a[0],o[1]-a[1]),h=Math.hypot(c[0]-o[0],c[1]-o[1]);if(l<1e-4||h<1e-4){e.push(o);continue}let u=Math.min(1.1,l*.45,h*.45),d=null;for(let f=0;f<4&&!d;f++,u*=.5){let g=[o[0]+(a[0]-o[0])*(u/l),o[1]+(a[1]-o[1])*(u/l)],x=[o[0]+(c[0]-o[0])*(u/h),o[1]+(c[1]-o[1])*(u/h)],p=[];for(let m=0;m<=8;m++){let v=m/8,M=1-v;p.push([M*M*g[0]+2*M*v*o[0]+v*v*x[0],M*M*g[1]+2*M*v*o[1]+v*v*x[1]])}(!t||p.every(m=>Si(t,m[0],m[1],.06)))&&(d=p)}d?e.push(...d):e.push(o)}e.push(i[i.length-1])}let n=[e[0]],s=[0];for(let r=1;r<e.length;r++){let a=e[r-1],o=e[r],c=Math.hypot(o[0]-a[0],o[1]-a[1]);if(c<1e-6)continue;let l=Math.max(1,Math.ceil(c/.12));for(let h=1;h<=l;h++)n.push([a[0]+(o[0]-a[0])*(h/l),a[1]+(o[1]-a[1])*(h/l)]),s.push(s[s.length-1]+c/l)}return{pts:n,acc:s,len:s[s.length-1]}}function Mu(i,t,e){let s=Math.max((i.ow/2+.22)/t,(i.oh/2+.22)/e),r=Math.max(1.25,Math.min(i.maxBack,s));return{x:i.pos[0]+i.nrm[0]*r,z:i.pos[2]+i.nrm[2]*r,yaw:i.yaw,back:r,fit:s/r}}var rc=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4),pe=i=>{let t=parseInt(i.replace("#",""),16);return[rc((t>>16&255)/255),rc((t>>8&255)/255),rc((t&255)/255)]},Me=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],ac=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];var Wn=(i,t,e)=>Math.max(t,Math.min(e,i)),dn=i=>(i=Wn(i,0,1),i*i*(3-2*i)),Gi=(i,t)=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let[n,s]=i[e-1],[r,a]=i[e];return s+(a-s)*((t-n)/(r-n||1))}return i[i.length-1][1]},Hi=i=>{let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};var Vn=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],zi=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],mr=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],ii=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]};var rn=[1,1,1],wi=new W,wo=class{constructor(){this.P=[],this.N=[],this.U=[],this.C=[],this.I=[],this.m=null,this.nm=null}get empty(){return this.I.length===0}get verts(){return this.P.length/3}xf(t){return this.m=t||null,this.nm=t?new Gt().getNormalMatrix(t):null,this}vert(t,e,n,s){let r=t[0],a=t[1],o=t[2],c=e[0],l=e[1],h=e[2];return this.m&&(wi.set(r,a,o).applyMatrix4(this.m),r=wi.x,a=wi.y,o=wi.z,wi.set(c,l,h).applyMatrix3(this.nm).normalize(),c=wi.x,l=wi.y,h=wi.z),this.P.push(r,a,o),this.N.push(c,l,h),this.U.push(n[0],n[1]),this.C.push(s[0],s[1],s[2]),this.P.length/3-1}quad(t,e,n,s,r={}){let a=ii(zi(Vn(e,t),Vn(s,t))),o=[t,e,n,s],c=r.uv||[[0,0],[1,0],[1,1],[0,1]],l=r.c?typeof r.c[0]=="number"?[r.c,r.c,r.c,r.c]:r.c:[rn,rn,rn,rn];r.face&&mr(a,r.face)<0&&(o=[t,s,n,e],c=[c[0],c[3],c[2],c[1]],l=[l[0],l[3],l[2],l[1]],a=[-a[0],-a[1],-a[2]]);let h=r.n||[a,a,a,a],u=typeof h[0]=="number"?[h,h,h,h]:r.face&&o[1]===s?[h[0],h[3],h[2],h[1]]:h,d=this.vert(o[0],u[0],c[0],l[0]),f=this.vert(o[1],u[1],c[1],l[1]),g=this.vert(o[2],u[2],c[2],l[2]),x=this.vert(o[3],u[3],c[3],l[3]);return this.I.push(d,f,g,d,g,x),this}tri(t,e,n,s={}){let r=ii(zi(Vn(e,t),Vn(n,t))),a=[t,e,n],o=s.c?typeof s.c[0]=="number"?[s.c,s.c,s.c]:s.c:[rn,rn,rn],c=s.uv||[[0,0],[1,0],[0,1]];s.face&&mr(r,s.face)<0&&(a=[t,n,e],o=[o[0],o[2],o[1]],c=[c[0],c[2],c[1]],r=[-r[0],-r[1],-r[2]]);let l=this.vert(a[0],r,c[0],o[0]),h=this.vert(a[1],r,c[1],o[1]),u=this.vert(a[2],r,c[2],o[2]);return this.I.push(l,h,u),this}grid(t,e,n,s,r,a,o){let c=ii(zi(e,n)),l=!1;o&&mr(c,o)<0&&(l=!0,c=[-c[0],-c[1],-c[2]]);let h=[];for(let u=0;u<r.length;u++){let d=[];for(let f=0;f<s.length;f++){let g=s[f],x=r[u],p=[t[0]+e[0]*g+n[0]*x,t[1]+e[1]*g+n[1]*x,t[2]+e[2]*g+n[2]*x],m=a(g,x,p);d.push(this.vert(p,c,m.uv||[g,x],m.c||rn))}h.push(d)}for(let u=0;u<r.length-1;u++)for(let d=0;d<s.length-1;d++){let f=h[u][d],g=h[u][d+1],x=h[u+1][d+1],p=h[u+1][d];l?this.I.push(f,x,g,f,p,x):this.I.push(f,g,x,f,x,p)}return this}net(t,e={}){let n=t.length,s=t[0].length,r=[];for(let c=0;c<n;c++){let l=[];for(let h=0;h<s;h++){let u=t[c][Math.max(0,h-1)].p,d=t[c][Math.min(s-1,h+1)].p,f=t[Math.max(0,c-1)][h].p,g=t[Math.min(n-1,c+1)][h].p,x=zi(Vn(d,u),Vn(g,f)),p=Math.hypot(x[0],x[1],x[2]);l.push(p>1e-12?[x[0]/p,x[1]/p,x[2]/p]:[0,1,0])}r.push(l)}let a=!1;if(e.face)t:for(let c=0;c<n-1;c++)for(let l=0;l<s-1;l++){let h=zi(Vn(t[c][l+1].p,t[c][l].p),Vn(t[c+1][l].p,t[c][l].p));if(Math.hypot(h[0],h[1],h[2])>1e-9){a=mr(h,e.face)<0;break t}}let o=t.map((c,l)=>c.map((h,u)=>{let d=r[l][u];return this.vert(h.p,a?[-d[0],-d[1],-d[2]]:d,h.uv||[0,0],h.c||rn)}));for(let c=0;c<n-1;c++)for(let l=0;l<s-1;l++){let h=o[c][l],u=o[c][l+1],d=o[c+1][l+1],f=o[c+1][l];a?this.I.push(h,d,u,h,f,d):this.I.push(h,u,d,h,d,f)}return this}box(t,e,n=rn,s=""){let[r,a,o]=t,[c,l,h]=e,u=(d,f,g,x,p,m)=>{s.includes(m)||this.quad(d,f,g,x,{c:typeof n=="function"?n(p):n,face:p})};return u([r,a,h],[c,a,h],[c,l,h],[r,l,h],[0,0,1],"f"),u([c,a,o],[r,a,o],[r,l,o],[c,l,o],[0,0,-1],"b"),u([r,a,o],[r,a,h],[r,l,h],[r,l,o],[-1,0,0],"l"),u([c,a,h],[c,a,o],[c,l,o],[c,l,h],[1,0,0],"r"),u([r,l,h],[c,l,h],[c,l,o],[r,l,o],[0,1,0],"t"),u([r,a,o],[c,a,o],[c,a,h],[r,a,h],[0,-1,0],"u"),this}lathe(t,e,n={}){let s=n.x||0,r=n.y||0,a=n.z||0,o=n.sx||1,c=n.sz||1,l=n.a0||0,h=n.a1===void 0?Math.PI*2:n.a1,u=typeof n.c=="function"?n.c:()=>n.c||rn,d=n.flip?-1:1;return typeof t[0][0]=="number"&&(t=[t]),t.forEach((f,g)=>{let x=[];for(let p=0;p<f.length;p++){let m=f[Math.max(0,p-1)],v=f[Math.min(f.length-1,p+1)],M=v[0]-m[0],w=v[1]-m[1],T=Math.hypot(M,w)||1;M/=T,w/=T;let E=w*d,_=-M*d,S=[];for(let R=0;R<=e;R++){let C=l+(h-l)*(R/e),I=Math.cos(C),F=Math.sin(C),z=[s+f[p][0]*I*o,r+f[p][1],a+f[p][0]*F*c],P=ii([E*I/o,_,E*F/c]);S.push(this.vert(z,P,n.uv?n.uv(p,R,g):[R/e,p/(f.length-1)],u(p,f[p],C,g)))}x.push(S)}for(let p=0;p<f.length-1;p++)for(let m=0;m<e;m++){let v=x[p][m],M=x[p][m+1],w=x[p+1][m+1],T=x[p+1][m];n.flip?this.I.push(v,M,w,v,w,T):this.I.push(v,w,M,v,T,w)}}),this}ball(t,e,n,s,r,a,o=rn,c=-1,l=1){let h=[];for(let u=0;u<=a;u++){let d=c+(l-c)*(u/a),f=Math.asin(Wn(d,-1,1));h.push([Math.cos(f),Math.sin(f)*n])}return this.lathe(h,r,{x:t[0],y:t[1],z:t[2],sx:e,sz:s,c:o})}tube(t,e,n,s=rn,r=!1){let a=[],o=[],c=[0,1,0];for(let l=0;l<t.length;l++){let h=ii(Vn(t[Math.min(t.length-1,l+1)],t[Math.max(0,l-1)]));Math.abs(mr(h,c))>.95&&(c=[1,0,0]);let u=ii(zi(h,c)),d=ii(zi(u,h));c=d;let f=typeof e=="function"?e(l/(t.length-1)):e,g=[],x=[];for(let p=0;p<=n;p++){let m=p/n*Math.PI*2,v=Math.cos(m),M=Math.sin(m),w=[d[0]*v+u[0]*M,d[1]*v+u[1]*M,d[2]*v+u[2]*M],T=[t[l][0]+w[0]*f,t[l][1]+w[1]*f,t[l][2]+w[2]*f];x.push(T),g.push(this.vert(T,w,[p/n,l/(t.length-1)],typeof s=="function"?s(l/(t.length-1)):s))}a.push(g),o.push(x)}for(let l=0;l<t.length-1;l++)for(let h=0;h<n;h++){let u=a[l][h],d=a[l][h+1],f=a[l+1][h+1],g=a[l+1][h];this.I.push(u,d,f,u,f,g)}if(r)for(let[l,h]of[[0,-1],[t.length-1,1]]){let u=ii(Vn(t[Math.min(t.length-1,l+1)],t[Math.max(0,l-1)])),d=[u[0]*h,u[1]*h,u[2]*h],f=this.vert(t[l],d,[.5,.5],typeof s=="function"?s(l?1:0):s);for(let g=0;g<n;g++){let x=this.vert(o[l][g],d,[0,0],typeof s=="function"?s(l?1:0):s),p=this.vert(o[l][g+1],d,[0,0],typeof s=="function"?s(l?1:0):s);h>0?this.I.push(f,x,p):this.I.push(f,p,x)}}return this}frame(t,e,n,s,r,a,o,c=rn){let l=(u,d,f)=>[t[0]+e[0]*u+n[0]*d+s[0]*f,t[1]+e[1]*u+n[1]*d+s[1]*f,t[2]+e[2]*u+n[2]*d+s[2]*f],h=(u,d,f)=>ii([e[0]*u+n[0]*d+s[0]*f,e[1]*u+n[1]*d+s[1]*f,e[2]*u+n[2]*d+s[2]*f]);for(let u=0;u<o.length-1;u++){let[d,f]=o[u],[g,x]=o[u+1],p=r/2+d,m=a/2+d,v=r/2+g,M=a/2+g,w=g-d,T=x-f,E=Math.hypot(w,T)||1,_=-T/E,S=w/E,R=(S<0||S===0&&_<0&&T>0,1),C=typeof c=="function"?c(u):c;this.quad(l(-p,m,f),l(p,m,f),l(v,M,x),l(-v,M,x),{c:C,n:h(0,_*R,S*R),face:h(0,_,S)}),this.quad(l(p,m,f),l(p,-m,f),l(v,-M,x),l(v,M,x),{c:C,n:h(_*R,0,S*R),face:h(_,0,S)}),this.quad(l(p,-m,f),l(-p,-m,f),l(-v,-M,x),l(v,-M,x),{c:C,n:h(0,-_*R,S*R),face:h(0,-_,S)}),this.quad(l(-p,-m,f),l(-p,m,f),l(-v,M,x),l(-v,-M,x),{c:C,n:h(-_*R,0,S*R),face:h(-_,0,S)})}return this}build(){let t=new cn;return t.setAttribute("position",new be(this.P,3)),t.setAttribute("normal",new be(this.N,3)),t.setAttribute("uv",new be(this.U,2)),t.setAttribute("color",new be(this.C,3)),t.setIndex(this.verts>65535?new Di(this.I,1):new Ni(this.I,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}};var $t=(i,t)=>Me(i,Math.pow(Math.max(0,t),2.2)),oc=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4),pn=(i,t=i,e=i)=>[oc(Math.max(0,i)),oc(Math.max(0,t)),oc(Math.max(0,e))],Ae=1.7,_r=3,Fe=[0,1,0],en=2,Vi=3,Vt={stone:pe("#eadfc8"),trim:pe("#f4ecd8"),navy:pe("#1c2a4a"),parch:pe("#f2e6cc"),white:[1,1,1],brass:pe("#d0a650"),rope:pe("#8f1d2c"),soon:pe("#6d7486"),warm:pe("#fff0d2"),cool:pe("#eef2f6"),dark:pe("#17130f")},Zt=dt.archW/2,fn=dt.spring,ws=16,gr=[0,.3,1.1,2,fn],Eo=i=>new se().makeRotationY(i),To=class{constructor(t){this.name=t,this.g={}}geo(t,e=null){return(this.g[t]||(this.g[t]=new wo)).xf(e)}},Wi=(i,t,e)=>{let n=Math.max(1,Math.round(Math.abs(t-i)/e)),s=[];for(let r=0;r<n;r++)s.push(i+(t-i)*r/n);return s.push(t),s},xr=(i=0)=>{let t=[];for(let e of gr)t.push([-(Zt+i),e]);for(let e=1;e<ws;e++){let n=Math.PI-e/ws*Math.PI;t.push([Math.cos(n)*(Zt+i),fn+Math.sin(n)*(Zt+i)])}for(let e=gr.length-1;e>=0;e--)t.push([Zt+i,gr[e]]);return t};function Ao(i,t){let{d:e,x0:n,x1:s,y1:r,col:a}=t,o=-e,c=[0,0,t.face],l=(f,g)=>({p:[f,g,o],uv:[f/Ae,g/Ae],c:a(f,g)}),h=[0,.34,.67,1],u=[...gr,...h.slice(1).map(f=>fn+f*(r-fn))];for(let[f,g]of[[n,-Zt],[Zt,s]]){if(Math.abs(g-f)<1e-6)continue;let x=Wi(f,g,.7);i.net(u.map(p=>x.map(m=>l(m,p))),{face:c})}let d=h.map(f=>{let g=[];for(let x=0;x<=ws;x++){let p=Math.PI-x/ws*Math.PI,m=Math.cos(p)*Zt,v=fn+Math.sin(p)*Zt;g.push(l(m,v+f*(r-v)))}return g});i.net(d,{face:c})}function Ro(i,t){let{d:e,col:n}=t,s=gr.map(o=>o/fn),r=t.uv||((o,c)=>[o/Ae,c/Ae]),a=s.map(o=>{let c=[];for(let l=0;l<=ws;l++){let h=Math.PI-l/ws*Math.PI,u=Math.cos(h)*Zt,d=fn+Math.sin(h)*Zt;c.push({p:[u,o*d,-e],uv:r(u,o*d),c:n(u,o*d)})}return c});i.net(a,{face:[0,0,t.face]})}function yr(i,t){let{d0:e,d1:n,col:s}=t,r=xr(0),a=[0];for(let c=1;c<r.length;c++)a.push(a[c-1]+Math.hypot(r[c][0]-r[c-1][0],r[c][1]-r[c-1][1]));let o=Wi(e,n,t.every||.8);i.net(o.map(c=>r.map(([l,h],u)=>({p:[l,h,-c],uv:[a[u]/Ae,c/Ae],c:s(c,l,h)}))),{face:[1,0,0]})}function Co(i,t){let{d:e,w:n,proud:s,col:r}=t,a=t.face,o=-e+a*s,c=-e,l=xr(0),h=xr(n),u=(d,f,g=1)=>d.map(([x,p])=>({p:[x,p,f],uv:[x/Ae,p/Ae],c:g===1?r(x,p):Me(r(x,p),g)}));i.net([u(l,o),u(h,o)],{face:[0,0,a]}),i.net([u(h,o,.55),u(h,c,.55)],{face:[-1,0,0]})}function Io(i,t,e,n,s,r,a,o,c,l){let h=(d,f,g)=>[t[0]+e[0]*d+s[0]*g,f,t[2]+e[2]*d+s[2]*g],u=typeof c=="function"?[c(r),c(r),c(a),c(a)]:c;i.quad(h(0,r,o),h(n,r,o),h(n,a,o),h(0,a,o),{c:u,uv:[[0,r/Ae],[n/Ae,r/Ae],[n/Ae,a/Ae],[0,a/Ae]],face:s}),l&&i.quad(h(0,a,o),h(n,a,o),h(n,a,0),h(0,a,0),{c:l,face:Fe})}var zg=i=>{let t=parseInt(i.replace("#",""),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},Ln=(i,t=1,e=1)=>{let n=zg(i);return pn((1+(n[0]-1)*t)*e,(1+(n[1]-1)*t)*e,(1+(n[2]-1)*t)*e)};function vr(i,t,e,n,s,r=14,a=1,o=1,c=0){let l=Math.cos(c),h=Math.sin(c),u=(d,f)=>{let g=Math.cos(f)*d*a,x=Math.sin(f)*d*o;return[t+g*l+x*h,n,e-g*h+x*l]};for(let d=0;d<s.length-1;d++){let[f,g]=s[d],[x,p]=s[d+1];for(let m=0;m<r;m++){let v=m/r*Math.PI*2,M=(m+1)/r*Math.PI*2;f===0?i.tri(u(0,0),u(x,v),u(x,M),{c:[g,p,p],face:Fe}):i.quad(u(f,v),u(x,v),u(x,M),u(f,M),{c:[g,p,p,g],face:Fe})}}}var Mr="#1c2a4a",Gg="#f2e6cc",Sr='"Titan One", "Arial Black", sans-serif',lc='Karla, "Helvetica Neue", Arial, sans-serif',Xi=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},qi=(i,t={})=>{let e=new Ws(i);return e.colorSpace=Xe,t.repeat&&(e.wrapS=e.wrapT=cs),e.anisotropy=t.aniso||1,e.generateMipmaps=t.mip!==!1,e.minFilter=t.mip===!1?ke:En,t.data&&(e.colorSpace=Pn),e.needsUpdate=!0,e};function Hg(i,t,e){let n=Hi(e),s=new Float32Array(t*t);for(let o=0;o<s.length;o++)s[o]=n();let r=new Float32Array(i*i),a=t/i;for(let o=0;o<i;o++)for(let c=0;c<i;c++){let l=c*a,h=o*a,u=Math.floor(l),d=Math.floor(h),f=l-u,g=h-d;f=f*f*(3-2*f),g=g*g*(3-2*g);let x=(u+1)%t,p=(d+1)%t,m=s[d*t+u],v=s[d*t+x],M=s[p*t+u],w=s[p*t+x];r[o*i+c]=m+(v-m)*f+(M-m)*g+(m-v-M+w)*f*g}return r}function cc(i,t,e){let n=new Float32Array(i*i),s=0;for(let[r,a]of e){let o=Hg(i,r,t+r*7);for(let c=0;c<n.length;c++)n[c]+=o[c]*a;s+=a}for(let r=0;r<n.length;r++)n[r]/=s;return n}function bu(i){let e=Xi(256,256),n=e.getContext("2d"),s=n.createImageData(256,256),r=cc(256,11,[[4,.5],[16,.3],[64,.35],[128,.3]]);for(let a=0;a<256*256;a++){let o=232+(r[a]-.5)*46;s.data[a*4]=o,s.data[a*4+1]=o,s.data[a*4+2]=o,s.data[a*4+3]=255}return n.putImageData(s,0,0),qi(e,{repeat:!0,aniso:i})}function wu(i){let e=Xi(512,512),n=e.getContext("2d"),s=n.createImageData(512,512),r=cc(512,5,[[3,.6],[8,.5],[32,.3],[128,.22]]),a=cc(512,23,[[4,.7],[12,.4],[48,.2]]),o=Hi(91),c=[.97+o()*.06,.97+o()*.06,.97+o()*.06,.97+o()*.06];for(let l=0;l<512*512;l++){let h=l%512,u=l/512|0,d=512/2,f=Math.max(0,1-Math.abs(a[l]-.5)*26),g=.86+(r[l]-.5)*.3-f*.09;g*=c[(h<d?0:1)+(u<d?0:2)];let x=Math.min(h%d,d-h%d),p=Math.min(u%d,d-u%d),m=Math.min(x,p);m<1.5?g*=.8:m<2.5&&(g*=.93),s.data[l*4]=Math.min(255,255*g),s.data[l*4+1]=Math.min(255,247*g),s.data[l*4+2]=Math.min(255,232*g),s.data[l*4+3]=255}return n.putImageData(s,0,0),qi(e,{repeat:!0,aniso:i})}function Tu(i){let r=Xi(1024,1024),a=r.getContext("2d"),o=Hi(77);a.fillStyle="#8a5f35",a.fillRect(0,0,1024,1024);let c=(l,h,u,d)=>{let f=o(),g=o(),x=.86+f*.26,p=`rgb(${Math.round((176+g*14)*x)},${Math.round((126+g*6)*x)},${Math.round(74*x)})`;for(let m of[-20,0,20])for(let v of[-20,0,20]){let M=(l+m)*51.2,w=(h+v)*51.2,T=u*51.2,E=d*51.2;if(M>1024||w>1024||M+T<0||w+E<0)continue;a.fillStyle=p,a.fillRect(M,w,T,E),a.save(),a.beginPath(),a.rect(M,w,T,E),a.clip();let _=Hi(Math.floor(f*1e6)+3);for(let S=0;S<9;S++){if(a.strokeStyle=`rgba(${_()<.5?"60,34,12":"255,226,170"},${.05+_()*.08})`,a.lineWidth=.6+_()*1.6,a.beginPath(),u>d){let R=w+_()*E;a.moveTo(M,R),a.bezierCurveTo(M+T*.3,R+(_()-.5)*6,M+T*.7,R+(_()-.5)*6,M+T,R+(_()-.5)*4)}else{let R=M+_()*T;a.moveTo(R,w),a.bezierCurveTo(R+(_()-.5)*6,w+E*.3,R+(_()-.5)*6,w+E*.7,R+(_()-.5)*4,w+E)}a.stroke()}a.restore(),a.strokeStyle="rgba(46,26,10,0.55)",a.lineWidth=1.4,a.strokeRect(M+.5,w+.5,T-1,E-1),a.strokeStyle="rgba(255,230,180,0.10)",a.lineWidth=1,a.strokeRect(M+2,w+2,T-4,E-4)}};for(let l=-20;l<40;l++)for(let h=-2;h<=2;h++){let u=l+10*h,d=l,f=g=>(g%20+20)%20;if(l>=0&&l<20){u>=0&&u<20&&c(f(u),f(d),5,1);let g=l+5+10*h,x=l-5+1;g>=0&&g<20&&c(f(g),f(x),1,5)}}return qi(r,{repeat:!0,aniso:i})}function Eu(){let t=Xi(256,256),e=t.getContext("2d");e.fillStyle="#f4f4f4",e.fillRect(0,0,256,256);let n=(s,r,a,o,c)=>{let l=s,h=256-s;e.fillStyle=c,e.fillRect(l,l,h-l,h-l);let u=14;e.fillStyle=r,e.beginPath(),e.moveTo(l,l),e.lineTo(h,l),e.lineTo(h-u,l+u),e.lineTo(l+u,l+u),e.fill(),e.fillStyle=o,e.beginPath(),e.moveTo(l,h),e.lineTo(h,h),e.lineTo(h-u,h-u),e.lineTo(l+u,h-u),e.fill(),e.fillStyle=a,e.beginPath(),e.moveTo(l,l),e.lineTo(l+u,l+u),e.lineTo(l+u,h-u),e.lineTo(l,h),e.fill(),e.beginPath(),e.moveTo(h,l),e.lineTo(h-u,l+u),e.lineTo(h-u,h-u),e.lineTo(h,h),e.fill()};return n(26,"#ffffff","#d2d2d2","#a9a9a9","#dcdcdc"),n(58,"#f6f6f6","#c4c4c4","#9e9e9e","#cfcfcf"),e.fillStyle="#e6e6e6",e.beginPath(),e.arc(256/2,256/2,20,0,7),e.fill(),e.fillStyle="#b5b5b5",e.beginPath(),e.arc(256/2,256/2+2,11,0,7),e.fill(),e.fillStyle="#f2f2f2",e.beginPath(),e.arc(256/2,256/2,9,0,7),e.fill(),qi(t,{repeat:!0,aniso:4})}function Au(){let t=Xi(128,128),e=t.getContext("2d");e.fillStyle="#5b5448",e.fillRect(0,0,128,128);let n=e.createRadialGradient(128/2,128/2,128*.1,128/2,128/2,128*.72);return n.addColorStop(0,"#ffffff"),n.addColorStop(.6,"#fff6e2"),n.addColorStop(1,"#efdcb8"),e.fillStyle=n,e.fillRect(4,4,120,120),qi(t,{repeat:!0,aniso:4})}function Su(i,t){let e=Xi(i,i),n=e.getContext("2d");return n.fillStyle="#000",n.fillRect(0,0,i,i),t(n,i),qi(e,{mip:!0})}function Ru(){let i=Su(256,(e,n)=>{let s=e.createRadialGradient(n*.5,n*.5,0,n*.5,n*.5,n*.5);s.addColorStop(0,"#8f8f8f"),s.addColorStop(.6,"#6e6e6e"),s.addColorStop(.86,"#454545"),s.addColorStop(1,"#2a2a2a"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createLinearGradient(0,0,0,n),s.addColorStop(0,"rgba(255,255,255,0.42)"),s.addColorStop(.45,"rgba(255,255,255,0.05)"),s.addColorStop(1,"rgba(0,0,0,0.3)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.36,n*.24,0,n*.36,n*.24,n*.34),s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,255,255,0.75)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.7,n*.84,0,n*.7,n*.84,n*.3),s.addColorStop(0,"rgba(255,240,215,0.35)"),s.addColorStop(1,"rgba(255,240,215,0)"),e.fillStyle=s,e.fillRect(0,0,n,n)}),t=Su(256,(e,n)=>{let s=e.createLinearGradient(0,0,0,n);s.addColorStop(0,"#f2f2f2"),s.addColorStop(.35,"#c9c9c9"),s.addColorStop(.75,"#8a8a8a"),s.addColorStop(1,"#666"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.5,n*.5,n*.2,n*.5,n*.5,n*.5),s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,0.3)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.4,n*.22,0,n*.4,n*.22,n*.4),s.addColorStop(0,"rgba(255,255,255,0.5)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,n,n)});return{gloss:i,clay:t}}var Ts=(i,t,e,n,s,r=10)=>{let a=n;for(;;){if(i.font=e.replace("%",a),i.measureText(t).width<=s||a<=r)return a;a-=2}},Po=class{constructor(t,e,n,s,r={}){this.w=t,this.h=e,this.cw=n,this.ch=s,this.cols=Math.floor(t/n),this.rows=Math.floor(e/s),this.c=Xi(t,e),this.x=this.c.getContext("2d"),this.n=0,this.o=r,this.tex=qi(this.c,{aniso:r.aniso||4,data:!!r.mask}),this.wipe(0,0,t,e)}wipe(t,e,n,s){let r=this.x;this.o.mask?(r.fillStyle="#000",r.fillRect(t,e,n,s)):r.clearRect(t,e,n,s)}get room(){return this.cols*this.rows-this.n}add(t){let e=Math.min(this.n,this.cols*this.rows-1);this.n++;let n=e%this.cols*this.cw,s=Math.floor(e/this.cols)*this.ch,r=this.x;r.save(),r.beginPath(),r.rect(n,s,this.cw,this.ch),r.clip(),this.wipe(n,s,this.cw,this.ch),r.translate(n,s),t(r,this.cw,this.ch),r.restore(),this.tex.needsUpdate=!0;let a=.75;return[(n+a)/this.w,1-(s+this.ch-a)/this.h,(n+this.cw-a)/this.w,1-(s+a)/this.h]}clear(){this.n=0,this.wipe(0,0,this.w,this.h),this.tex.needsUpdate=!0}},Cu=(i,t)=>(e,n,s)=>{e.fillStyle=Gg,e.fillRect(0,0,n,s),e.fillStyle=t||Mr,e.fillRect(0,s-16,n,16),e.fillStyle=Mr,e.textAlign="center",e.textBaseline="middle";let r=Ts(e,i,`400 %px ${Sr}`,Math.round(s*.56),n-90);e.font=`400 ${r}px ${Sr}`,e.fillText(i,n/2,(s-16)/2+r*.04)},Iu=(i,t)=>(e,n,s)=>{e.fillStyle="#f6eedc",e.fillRect(0,0,n,s),e.strokeStyle="rgba(28,42,74,0.35)",e.lineWidth=3,e.strokeRect(1.5,1.5,n-3,s-3),e.fillStyle=Mr,e.textAlign="left",e.textBaseline="alphabetic";let r=Ts(e,i,`400 %px ${Sr}`,44,n-40);e.font=`400 ${r}px ${Sr}`,e.fillText(i,20,s*.5),e.fillStyle="#4a4a55";let a=Ts(e,t,`700 %px ${lc}`,28,n-40);e.font=`700 ${a}px ${lc}`,e.fillText(t,20,s*.5+38)},Vg=(i,t,e,n,s)=>{for(let r=n;;r-=2){if(i.font=e.replace("%",r),i.measureText(t).width<=s)return{s:r,rows:[t]};let a=t.split(" "),o=null;for(let c=1;c<a.length;c++){let l=a.slice(0,c).join(" "),h=a.slice(c).join(" "),u=i.measureText(l).width,d=i.measureText(h).width;u<=s&&d<=s&&(!o||Math.abs(u-d)<o.d)&&(o={d:Math.abs(u-d),rows:[l,h]})}if(o)return{s:r,rows:o.rows};if(r<=20)return{s:r,rows:[t]}}},Pu=(i,t,e)=>(n,s,r)=>{let o=s-20,c=`400 %px ${Sr}`;n.fillStyle=e,n.textAlign="left",n.textBaseline="alphabetic";let l=t.filter(Boolean),h=f=>{let g=Ts(n,i,c,f,o),x=[i],p=g,m=i.split(" ");for(let T=1;T<m.length;T++){let E=[m.slice(0,T).join(" "),m.slice(T).join(" ")],_=Math.min(Ts(n,E[0],c,f,o),Ts(n,E[1],c,f,o));_>=g*1.25&&_>(x.length===2?p:0)&&(x=E,p=_)}let v=[],M=p*.8;x.forEach((T,E)=>{E&&(M+=p*1.04),v.push({t:T,y:M,font:c.replace("%",p)})}),M+=p*.24;let w=M;return M+=8,l.forEach((T,E)=>{let _=`${E===0?700:500} %px ${lc}`,S=Vg(n,T,_,E===0?46:40,o);S.rows.forEach((R,C)=>{M+=S.s*(C===0?1.22:1.2),v.push({t:R,y:M,font:_.replace("%",S.s)})}),M+=4}),{out:v,bar:w,total:M+12}},u=h(116);for(let f=104;u.total>r-12&&f>=56;f-=12)u=h(f);let d=Math.max(4,(r-u.total)/2);for(let f of u.out)n.font=f.font,n.fillText(f.t,10,d+f.y);n.fillRect(10,d+u.bar,170,8)};var br=(i,t)=>{let e=new ze(i);return e.colorSpace=Xe,e.anisotropy=t||1,e.needsUpdate=!0,e};function Lu(i,t,e){let n=new yn({map:i,vertexColors:!0,transparent:!0,depthWrite:!1});return n.userData.uR={value:new ne(t,e)},n.userData.shine=[t,e],n.onBeforeCompile=s=>{s.uniforms.uR=n.userData.uR,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
uniform vec2 uR;`).replace("#include <opaque_fragment>",`float fr = pow(1.0 - clamp(normalize(cameraPosition - vWp).y, 0.0, 1.0), 3.0);
diffuseColor.a = 1.0 - mix(uR.x, uR.y, fr);
#include <opaque_fragment>`)},n}var Nu=(i,t)=>new yn({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ca,blendEquation:ei,blendSrc:i,blendDst:t,blendSrcAlpha:Qs,blendDstAlpha:js,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});function Du(i,t){let e=Math.min(8,i.capabilities.getMaxAnisotropy()),n=Ru(),s={plaster:bu(e),stone:wu(e),oak:Tu(e),coffer:Eu(),glass:Au(),gloss:n.gloss,clay:n.clay},r=c=>new yn({vertexColors:!0,...c}),a={wall:r({map:s.plaster}),flat:r({}),dome:r({map:s.coffer}),glow:r({map:s.glass}),paint:r({map:t}),label:r({}),plaque:r({}),gloss:new ms({vertexColors:!0,matcap:s.gloss}),clay:new ms({vertexColors:!0,matcap:s.clay}),stone:Lu(s.stone,.06,.36),oak:Lu(s.oak,.04,.27),title:new yn({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),shade:Nu(tr,Qs),light:Nu(tr,js)};return{M:a,T:s,aniso:e,setShine:c=>{for(let l of[a.stone,a.oak])l.userData.uR.value.set(l.userData.shine[0]*c,l.userData.shine[1]*c)}}}var hc={wall:{twin:!0},flat:{twin:!0},dome:{twin:!0},glow:{twin:!0},paint:{twin:!0},plaque:{twin:!0},gloss:{twin:!0},clay:{twin:!0},label:{},stone:{order:0},oak:{order:0},shade:{order:1},light:{order:2},title:{order:3}};var wr=.78;function Uu(i,t,e){let{N:n,R:s,r0:r,fw:a,Rc:o,H:c,step:l}=i,h=t("hall"),u=Y=>Gi([[0,.72],[.3,.8],[1.2,.92],[2.6,1],[c-.6,.97],[c,.86]],Y),d=Y=>1-.14*dn((Math.abs(Y)-(a-.7))/.7),f=(Y,st)=>$t(Vt.stone,u(st)*d(Y)),g=Wn(1.9*Math.pow(s/6.2,.8),1.9,2*a-1),x=g*150/682,p=(4.52+c)/2,m=s-.035,v=(Y,st,Et,At,qt)=>{let Bt=Wi(Et,At,.9).map(kt=>[-Zt,0,Zt].map(Lt=>{let he=re(st.psi,Lt,0,kt);return{p:he,uv:[he[0]/_r,he[2]/_r],c:$t(Vt.white,qt(kt))}}));Y.geo("stone").net(Bt,{face:Fe})};for(let Y of i.bays){let st=Eo(Y.psi),Et=Y.wing,At=Et?t(Et.id):h;Ao(h.geo("wall",st),{d:s,x0:-a,x1:a,y1:c,face:1,col:f}),Co(h.geo("wall",st),{d:s,w:.2,proud:.035,face:1,col:(Bt,kt)=>$t(Vt.trim,.9+.1*dn(kt/4.4))});for(let Bt of[-a,Zt+.2])Io(h.geo("wall",st),[Bt,0,-s],[1,0,0],a-Zt-.2,[0,0,1],0,.3,.04,$t(Vt.stone,.74),$t(Vt.stone,.92));if(Y.kind==="wing"){let Bt=pe(Et.color),kt=r-s;yr(At.geo("wall",st),{d0:m,d1:r+.035,col:(Lt,he,Ot)=>$t(Bt,(.7+.2*Math.abs(2*(Lt-s)/kt-1))*(.82+.18*dn(Ot/2.2)))}),v(At,Y,s,r,Lt=>wr-.07*Math.sin(Math.PI*(Lt-s)/kt))}else if(Y.kind==="niche")yr(h.geo("wall",st),{d0:m,d1:s+.4,col:(Bt,kt,Lt)=>$t(Vt.stone,.74*u(Lt)),every:.4}),Ro(h.geo("wall",st),{d:s+.4,face:1,col:(Bt,kt)=>$t(Vt.stone,.8*u(kt)*(1-.1*dn((Math.abs(Bt)-.8)/.6)))}),v(h,Y,s,s+.4,()=>wr-.1);else if(Y.kind==="rope"){let kt=Ot=>dn((Ot-s)/3.4);yr(h.geo("wall",st),{d0:m,d1:s+3.4,col:(Ot,le,Se)=>ac($t(Vt.stone,.72*u(Se)),Me(Vt.dark,.6),kt(Ot))}),Ro(h.geo("flat",st),{d:s+3.4,face:1,col:()=>Me(Vt.dark,.5)}),v(h,Y,s,s+3.4,Ot=>wr*(1-.82*kt(Ot)));let Lt=-(s-.5);for(let Ot of[-1.15,1.15])h.geo("gloss",st).lathe([[.15,0],[.15,.022],[.12,.04],[.036,.062],[.022,.1],[.022,.9],[.04,.915],[.047,.95],[.03,.985],[.001,.995]],12,{x:Ot,z:Lt,c:Me(Vt.brass,Vi)}),Wg(h,re(Y.psi,Ot,0,s-.5),.3,.7);let he=[];for(let Ot=0;Ot<=14;Ot++){let le=Ot/14;he.push([-1.15+2.3*le,.93-.22*(1-(2*le-1)*(2*le-1)),Lt])}h.geo("clay",st).tube(he,.021,7,Me(Vt.rope,en))}else{let Bt=s+dt.vest,kt=Lt=>(Lt-s)/dt.vest;yr(h.geo("wall",st),{d0:m,d1:Bt,col:(Lt,he,Ot)=>$t(Vt.trim,(.74+.22*kt(Lt)*kt(Lt))*(.84+.16*dn(Ot/2.2)))}),v(h,Y,s,Bt,Lt=>wr-.08*Math.sin(Math.PI*kt(Lt))+.1*kt(Lt)*kt(Lt)),Xg(h,st,Bt)}let qt=Et?Et.x.name:Y.kind==="rope"?"Coming soon":Y.kind==="entry"?"Way out":null;if(qt){let[Bt,kt,Lt,he]=e.plaque.add(Cu(qt,Et?Et.color:Y.kind==="rope"?"#6d7486":Mr)),Ot=-(s-.05),le=.045,Se=-(s-.014);h.geo("plaque",st).quad([-g/2,p-x/2,Ot],[g/2,p-x/2,Ot],[g/2,p+x/2,Ot],[-g/2,p+x/2,Ot],{uv:[[Bt,kt],[Lt,kt],[Lt,he],[Bt,he]],c:$t(Vt.white,.97),face:[0,0,1]}),h.geo("flat",st).quad([-g/2+le,p-x/2-le,Se],[g/2+le,p-x/2-le,Se],[g/2+le,p+x/2-le,Se],[-g/2+le,p+x/2-le,Se],{c:Vt.navy,face:[0,0,1]})}}let M=c-.34;for(let Y=0;Y<n;Y++){let st=(Y+.5)*l,Et=-Math.sin(st)*(o-.1),At=-Math.cos(st)*(o-.1),qt=Math.PI/2-st;h.geo("flat").lathe([[[.37,0],[.37,.3],[.33,.32]],[[.33,.32],[.348,.37],[.33,.42],[.29,.46],[.27,.5]],[[.265,.5],[.262,M*.4],[.24,M]],[[.24,M],[.266,M+.03],[.25,M+.07],[.3,M+.2],[.35,M+.26]],[[.36,M+.26],[.36,c]]],14,{x:Et,z:At,a0:qt-2.05,a1:qt+2.05,c:(Bt,kt,Lt)=>$t(Vt.trim,(.76+.24*Math.cos(Lt-qt))*u(kt[1]))})}let w=1/Math.cos(Math.PI/n),T=-Math.PI/2-l/2,E={a0:T,a1:T+Math.PI*2,sx:w,sz:w,flip:!0},_=[.76,.95,.82,.92,.74,1];h.geo("flat").lathe([[[s,c],[s-.05,c]],[[s-.05,c],[s-.05,c+.2]],[[s-.05,c+.2],[s-.02,c+.2]],[[s-.02,c+.2],[s-.02,c+.48]],[[s-.02,c+.48],[s-.36,c+.5]],[[s-.36,c+.5],[s-.36,c+.58],[s-.44,c+.7],[s-.46,c+.8]]],n,{...E,c:(Y,st,Et,At)=>$t(Vt.trim,_[At]*(At===5?.92+.08*Y/3:1))});let S=s-.14,R=s*dt.oculusK,C=s*dt.domeK,I=c+dt.corniceH,F=Y=>[R+(S-R)*Math.cos(Y),I+C*Math.sin(Y)],z=Y=>2*Y*Math.tan(Math.PI/n),P=Y=>Math.hypot((S-R)*Math.sin(Y),C*Math.cos(Y)),B=Math.max(3,Math.round(z(S)/1.05)),q=[.09];for(let Y=0;Y<5;Y++){let st=q[q.length-1],Et=st+z(F(st)[0])/B/P(st);if(Et>1.34)break;q.push(Et)}let V=q[q.length-1],it=[],N=[];q.forEach((Y,st)=>{it.push(F(Y)),N.push(st),st<q.length-1&&(it.push(F((Y+q[st+1])/2)),N.push(st+.5))});let X=[0,.3,.6,.85,1].map(Y=>F(V+(Math.PI/2-V)*Y));h.geo("dome").lathe([[F(0),F(.045),F(.09)],it,X],n,{...E,uv:(Y,st,Et)=>Et===1?[st*B,N[Y]]:[.04,.04],c:(Y,st)=>{let Et=Wn((st[1]-I)/C,0,1);return Me(ac(Vt.warm,Vt.cool,dn(Et)),Math.pow(Gi([[0,1],[.12,.9],[.55,.92],[1,1]],Et),2.2))}});let K=I+C;h.geo("flat").lathe([[R,K],[R,K+.12],[R-.06,K+.12],[R-.06,K+.4]],n,{...E,c:Y=>$t(Vt.trim,[.78,.86,.7,.98][Y])});let at=h.geo("glow"),ot=(R-.06)*w,G=(R-.06)/1.5;for(let Y=0;Y<n;Y++){let st=T+Y*l,Et=st+l,At=[Math.cos(st)*ot,K+.4,Math.sin(st)*ot],qt=[Math.cos(Et)*ot,K+.4,Math.sin(Et)*ot];at.tri([0,K+.4,0],At,qt,{c:Vt.white,uv:[[.5,.5],[At[0]/G+.5,At[2]/G+.5],[qt[0]/G+.5,qt[2]/G+.5]],face:[0,-1,0]})}let ht=[];for(let Y=0;Y<n;Y++)for(let st of[a,Zt,0,-Zt])ht.push(re(Y*l,st,0,s));ht.push(ht[0]);let mt=[0,.18,.4,.62,.8,.92,1],Tt=Y=>Gi([[0,1.05],[.4,1],[.8,.9],[1,wr]],Y);h.geo("stone").net(mt.map(Y=>ht.map(st=>({p:[st[0]*Y,0,st[2]*Y],uv:[st[0]*Y/_r,st[2]*Y/_r],c:$t(Vt.white,Tt(Y))}))),{face:Fe});let lt=h.geo("shade"),Ft=.002,Qt=(Y,st)=>[-Math.sin(st)*Y,Ft,-Math.cos(st)*Y];for(let Y=0;Y<n;Y++){let st=(Y-.5)*l,Et=(Y+.5)*l,At=Ln("#5b4a3a",.55);lt.quad(Qt(.8*s*w,st),Qt(.835*s*w,st),Qt(.835*s*w,Et),Qt(.8*s*w,Et),{c:At,face:Fe})}for(let Y=0;Y<40;Y++){let st=Y/40*Math.PI*2,Et=(Y+1)/40*Math.PI*2,At=Ln("#1c2a4a",.6);lt.quad(Qt(.128*s,st),Qt(.158*s,st),Qt(.158*s,Et),Qt(.128*s,Et),{c:At,face:Fe})}for(let Y of i.bays){let st=Y.wing?Y.wing.color:Y.kind==="rope"?"#6d7486":Y.kind==="entry"?"#1c2a4a":"#a89878",Et=Y.wing?.72:.5,At=.36*s,qt=At*Math.tan(Math.PI/n)*.5,Bt=Qt(.19*s,Y.psi),kt=Qt(.765*s,Y.psi),Lt=re(Y.psi,0,Ft,At),he=re(Y.psi,-qt,Ft,At),Ot=re(Y.psi,qt,Ft,At);lt.tri(Bt,he,Lt,{c:Ln(st,Et),face:Fe}),lt.tri(he,kt,Lt,{c:Ln(st,Et),face:Fe}),lt.tri(Bt,Lt,Ot,{c:Ln(st,Et,.86),face:Fe}),lt.tri(Lt,kt,Ot,{c:Ln(st,Et,.86),face:Fe})}}function Wg(i,t,e,n){let s=i.geo("shade");for(let r=0;r<12;r++){let a=r/12*Math.PI*2,o=(r+1)/12*Math.PI*2;s.tri([t[0],.003,t[2]],[t[0]+Math.cos(a)*e,.003,t[2]+Math.sin(a)*e],[t[0]+Math.cos(o)*e,.003,t[2]+Math.sin(o)*e],{c:[pn(n),pn(1),pn(1)],face:Fe})}}function Xg(i,t,e){Ro(i.geo("glow",t),{d:e,face:1,col:()=>Vt.white,uv:(h,u)=>[h/.66+.5,u/.66]});let n=i.geo("flat",t),s=-(e-.035),r=$t(Vt.navy,1),a=$t(Vt.navy,1.25),o=(h,u,d,f,g=r)=>n.quad([h,u,s],[d,u,s],[d,f,s],[h,f,s],{c:g,face:[0,0,1]});o(-Zt,0,-Zt+.1,fn),o(Zt-.1,0,Zt,fn),o(-Zt+.1,2.56,Zt-.1,2.7),o(-.07,0,.07,2.56);for(let h of[-1,1]){let u=h<0?-Zt+.1:.07,d=h<0?-.07:Zt-.1;o(u,0,d,.98),o(u+.1,.14,d-.1,.84,a),o(u,.98,u+.09,2.56),o(d-.09,.98,d,2.56),o(u,2.44,d,2.56),o((u+d)/2-.016,.98,(u+d)/2+.016,2.44),o(u,1.7,d,1.732)}let c=xr(0).filter(h=>h[1]>=fn),l=c.map(([h,u])=>{let d=Math.hypot(h,u-fn)||1;return[h-h/d*.09,u-(u-fn)/d*.09]});n.net([c.map(([h,u])=>({p:[h,u,s],c:r})),l.map(([h,u])=>({p:[h,u,s],c:r}))],{face:[0,0,1]});for(let h of[Math.PI/4,Math.PI/2,Math.PI*3/4]){let u=Math.cos(h),d=Math.sin(h),f=-d*.016,g=u*.016,x=Zt-.05;n.quad([f,2.7+g,s],[u*x+f,2.7+d*x+g*0+g,s],[u*x-f,2.7+d*x-g,s],[-f,2.7-g,s],{c:r,face:[0,0,1]})}o(-Zt+.1,2.7,Zt-.1,2.73);for(let h of[-1,1])i.geo("gloss",t).tube([[h*.13,1.02,s+.02],[h*.13,1.04,s+.06],[h*.13,1.3,s+.06],[h*.13,1.32,s+.02]],.014,6,Me(Vt.brass,Vi))}var Fu=1.8,Ou=.8,Tr=.05,Es={hw:1.1,end:1.5,up:.2},Bu=pe("#3b2a1c"),si={w:.4,h:.4*128/384,y:1.22,gap:.14},qg=dt.titleW*480/640,Lo=(i,t,e)=>i.map((n,s)=>Me(pe(n),t[s]*e)),Yg=[{bucket:"clay",profile:[[0,.012],[0,.03],[.012,.034],[.048,.034],[.06,.028],[.06,0]],cols:Lo(["#2b241f","#2b241f","#2b241f","#2b241f","#2b241f"],[.7,1.2,1,.9,.6],en)},{bucket:"clay",profile:[[0,.012],[0,.026],[.014,.04],[.036,.046],[.07,.04],[.084,.03],[.092,.022],[.092,0]],cols:Lo(["#5a3a20","#7d5230","#6b4426","#7d5230","#6b4426","#5a3a20","#5a3a20"],[.6,1.12,1,1.05,.92,.8,.6],en)},{bucket:"gloss",profile:[[0,.012],[0,.024],[.012,.034],[.03,.03],[.045,.05],[.075,.058],[.095,.046],[.105,.03],[.105,0]],cols:Lo(["#aeb3bb","#e3e5e8","#aeb3bb","#c9ccd2","#e3e5e8","#c9ccd2","#aeb3bb","#aeb3bb"],[.6,1.1,.8,1,1.08,.95,.85,.6],Vi)},{bucket:"gloss",profile:[[0,.012],[0,.03],[.016,.044],[.034,.038],[.05,.066],[.082,.078],[.104,.066],[.118,.046],[.128,.03],[.128,0]],cols:Lo(["#b8872a","#f0c95a","#b8872a","#d9a938","#f0c95a","#d9a938","#d9a938","#b8872a","#b8872a"],[.6,1.1,.78,1,1.1,1,.9,.8,.6],Vi)}];function uc(i,t,e,n,s,r,a=5){let[o,c,l,h]=e,[u,d,f,g]=n,x=[[l,h,f,g],[o,h,u,g],[o,c,u,d],[l,c,f,d]],p=s.map(([m,v])=>{let M=[];return x.forEach(([w,T,E,_],S)=>{for(let R=0;R<=a;R++){let C=(S+R/a)*Math.PI/2,I=w+Math.cos(C)*m*E,F=T+Math.sin(C)*m*_;M.push({p:[I,F,t],c:r(v,Wn((F-c)/(h-c),0,1))})}}),M.push(M[0]),M});i.net(p,{face:[0,0,1]})}function Zg(i,t,e,n,s,r){let a=(l,h)=>[l,t,-h],o=[0,-1,0],c=[s,s,r,r];i.quad(a(e[0],e[1]),a(e[2],e[1]),a(n[2],n[1]),a(n[0],n[1]),{c,face:o}),i.quad(a(e[2],e[1]),a(e[2],e[3]),a(n[2],n[3]),a(n[2],n[1]),{c,face:o}),i.quad(a(e[2],e[3]),a(e[0],e[3]),a(n[0],n[3]),a(n[2],n[3]),{c,face:o}),i.quad(a(e[0],e[3]),a(e[0],e[1]),a(n[0],n[1]),a(n[0],n[3]),{c,face:o})}function zu(i,t,e,n){let{r0:s}=i,{r1:r,L:a,hw:o,psi:c}=t,l=Eo(c),h=pe(t.color),u=R=>Gi([[0,.52],[.5,.7],[1.4,.93],[2.2,1],[3.6,.96],[dt.rail,.84]],R),d=(R,C)=>1-.16*dn(1-Math.min(R,C-R)/.9),f=[0,.5,1.4,2.2,3.6,dt.rail],g={L:[[-o,0,-s],[0,0,-1],a,[1,0,0]],R:[[o,0,-s],[0,0,-1],a,[-1,0,0]],E:[[-o,0,-r],[1,0,0],2*o,[0,0,1]],D:[[-o,0,-s],[1,0,0],2*o,[0,0,-1]]};for(let R of["L","R","E"]){let[C,I,F,z]=g[R];e.geo("wall",l).grid(C,I,Fe,Wi(0,F,1),f,(P,B)=>({c:$t(h,u(B)*d(P,F)),uv:[P/Ae,B/Ae]}),z)}Ao(e.geo("wall",l),{d:s,x0:-o,x1:o,y1:dt.rail,face:-1,col:(R,C)=>$t(h,u(C)*d(R+o,2*o)*.94)}),Co(e.geo("wall",l),{d:s,w:.2,proud:.035,face:-1,col:(R,C)=>$t(Vt.trim,.8+.1*dn(C/4.4))});let x=(R,C,I,F)=>Io(e.geo("flat",l),R,C,I,F,0,.14,.02,$t(Bu,.9),$t(Bu,1.25));for(let R of["L","R","E"])x(g[R][0],g[R][1],g[R][2],g[R][3]);x([-o,0,-s],[1,0,0],o-Zt-.2,[0,0,-1]),x([Zt+.2,0,-s],[1,0,0],o-Zt-.2,[0,0,-1]);let p=[[0,dt.rail,.55],[Tr,dt.rail,.55],[Tr,dt.rail,.93],[Tr,dt.rail+.1,.96]];for(let R=0;R<=7;R++){let C=R/7*Math.PI/2;p.push([Tr+Ou*(1-Math.cos(C)),dt.rail+.1+(dt.galH-dt.rail-.1)*Math.sin(C),.9+.06*Math.sin(C*2)-.06*dn(R/7)])}for(let R of["L","R","E","D"]){let[C,I,F,z]=g[R],P=p.map(([B,q,V])=>[B,F-B].map(it=>({p:[C[0]+I[0]*it+z[0]*B,q,C[2]+I[2]*it+z[2]*B],c:$t(Vt.trim,V)})));e.geo("flat",l).net(P,{face:[0,-1,0]})}let m=Tr+Ou,v=[-(o-m),s+m,o-m,r-m],M=[-Es.hw,s+Es.end,Es.hw,r-Es.end],w=dt.galH,T=dt.galH+Es.up;Zg(e.geo("flat",l),w,v,M,$t(Vt.trim,.84),$t(Vt.trim,.97));{let R=e.geo("flat",l),C=[$t(Vt.warm,.9),$t(Vt.warm,.9),$t(Vt.warm,1),$t(Vt.warm,1)],I=(z,P,B)=>[z,B,-P];R.quad(I(M[0],M[1],w),I(M[0],M[3],w),I(M[0],M[3],T),I(M[0],M[1],T),{c:C,face:[1,0,0]}),R.quad(I(M[2],M[1],w),I(M[2],M[3],w),I(M[2],M[3],T),I(M[2],M[1],T),{c:C,face:[-1,0,0]}),R.quad(I(M[0],M[1],w),I(M[2],M[1],w),I(M[2],M[1],T),I(M[0],M[1],T),{c:C,face:[0,0,-1]}),R.quad(I(M[0],M[3],w),I(M[2],M[3],w),I(M[2],M[3],T),I(M[0],M[3],T),{c:C,face:[0,0,1]});let F=Math.max(2,Math.round((M[3]-M[1])/Es.hw));e.geo("glow",l).quad(I(M[0],M[1],T),I(M[2],M[1],T),I(M[2],M[3],T),I(M[0],M[3],T),{uv:[[0,0],[2,0],[2,F],[0,F]],c:Vt.white,face:[0,-1,0]})}let E=R=>Gi([[0,1],[1.4,.97],[1.9,.9],[o,.74]],Math.abs(R)),_=R=>1-.2*dn(1-Math.min(R-s,r-R)/1),S=[-o,-1.9,-Zt,0,Zt,1.9,o];e.geo("oak",l).net(Wi(s,r,1.2).map(R=>S.map(C=>({p:[C,0,-R],uv:[(C+R)*.7071/Fu,(R-C)*.7071/Fu],c:$t(Vt.white,E(C)*_(R))}))),{face:Fe});{let R=e.geo("shade",l),C=Ln("#3b2a1c",.7),I=.002;R.quad([-Zt,I,-(s-.05)],[Zt,I,-(s-.05)],[Zt,I,-(s+.05)],[-Zt,I,-(s+.05)],{c:C,face:Fe})}for(let R of t.items)nx(e,R,h,n);for(let R of t.benches||[])Kg(e,l,R);for(let R of t.plants||[])jg(e,l,R);{let R=t.x,C=t.title,I=sc(C.yaw),F=[Math.sin(C.yaw),0,Math.cos(C.yaw)],z=.2126*h[0]+.7152*h[1]+.0722*h[2],P=R.first?["Every great artist started somewhere"]:[R.who&&R.who!==(R.long||R.name)?R.who:null,R.when],[B,q,V,it]=n.sheets.title.add(Pu(R.long||R.name,P,"#ffffff")),N=z>.24?Vt.navy:Vt.parch,X=C.w,K=qg,at=(ot,G)=>[C.pos[0]+I[0]*ot+F[0]*.004,C.pos[1]+G,C.pos[2]+I[2]*ot+F[2]*.004];e.geo("title").quad(at(-X/2,-K/2),at(X/2,-K/2),at(X/2,K/2),at(-X/2,K/2),{uv:[[B,q],[V,q],[V,it],[B,it]],c:N,face:F})}}var Jg=pe("#6b4426"),ku=pe("#1c2a4a");function Kg(i,t,e){let n=dt.benchL/2,s=dt.benchD/2,r=e.lx,a=e.d,o=-a,c=i.geo("clay",t),l=u=>Me(Jg,en*(u[1]>0?1.05:u[1]<0?.4:.75));vr(i.geo("shade",t),r,o,.003,[[0,Ln("#3b2a1c",.55)],[1,[1,1,1]]],14,s+.16,n+.14);for(let u of[-1,1])for(let d of[-1,1]){let f=r+u*(s-.06),g=o+d*(n-.07);c.box([f-.035,0,g-.035],[f+.035,.36,g+.035],l)}c.box([r-s,.33,o-n],[r+s,.39,o+n],l),c.box([r-s+.02,.39,o-n+.02],[r+s-.02,.47,o+n-.02],u=>Me(ku,en*(u[1]>0?1.25:.7)));let h=Me(ku,en*.55);for(let u=-2;u<=2;u++)c.ball([r,.472,o+u*(n-.1)/2],.018,.006,.018,6,2,h)}var $g=pe("#b5532a"),Qg=[pe("#2f6b3a"),pe("#3f8f5a"),pe("#5f8a2f")];function jg(i,t,e){let n=e.lx,s=-e.d,r=i.geo("clay",t);vr(i.geo("shade",t),n,s,.003,[[0,Ln("#3b2a1c",.5)],[1,[1,1,1]]],14,.42,.42),r.lathe([[0,0],[.17,0],[.2,.05],[.24,.5],[.27,.52],[.27,.58],[.22,.58]],14,{x:n,z:s,c:(l,h)=>Me($g,en*(h[1]>.5?1.15:.55+.6*h[1]))}),r.lathe([[.22,.56],[0,.56]],14,{x:n,z:s,c:Me(pe("#3b2a1c"),en)});let a=e.seed>>>0,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296);[[0,1,0,.36],[.14,.82,.1,.28],[-.13,.86,-.08,.27],[.05,1.24,-.06,.24],[-.08,.7,.14,.22],[.1,.72,-.15,.22]].forEach(([l,h,u,d],f)=>{let g=Me(Qg[(f+(e.seed&3))%3],en*(.55+.25*(h-.6)+.15*o()));r.ball([n+l+(o()-.5)*.05,h,s+u+(o()-.5)*.05],d,d*.92,d,10,6,g)})}var dc=i=>new se().makeBasis(new W(...i.right),new W(0,1,0),new W(...i.nrm)).setPosition(i.pos[0],i.pos[1],i.pos[2]),tx=[1,0,0],No=[0,0,1],ex=[0,0,0];function nx(i,t,e,n){let s=dc(t),r=Math.max(0,t.stars),a=Yg[r],o=!!t.d,c=t.w/2,l=t.h/2,h=t.ow/2,u=t.oh/2,d=a.profile[0][1];if(i.geo(a.bucket,s).frame(ex,tx,Fe,No,t.w,t.h,a.profile,B=>a.cols[B]),o){let[B,q,V,it]=n.atlas.rects[t.src],N=$t(Vt.white,.93),X=Vt.white;i.geo("paint",s).quad([-c,-l,d],[c,-l,d],[c,l,d],[-c,l,d],{uv:[[B,1-it],[V,1-it],[V,1-q],[B,1-q]],c:[N,N,X,X],face:No})}else{let B=$t(e,.6),q=$t(e,.46);i.geo("wall",s).quad([-c,-l,d],[c,-l,d],[c,l,d],[-c,l,d],{uv:[[0,0],[t.w/Ae,0],[t.w/Ae,t.h/Ae],[0,t.h/Ae]],c:[B,B,q,q],face:No})}let f=u,g=Wn(t.w*.5,.3,.9),x=f+.13,p=.2,m=Me(Vt.brass,Vi*(o?1:.4)),v=i.geo("gloss",s);if(v.ball([0,f+.2,.004],.032,.032,.01,10,4,m),v.tube([[0,f+.2,.006],[0,f+.238,.09],[0,f+.215,.165],[0,x+.012,p]],.009,6,m),v.tube([[-g/2,x,p],[g/2,x,p]],.021,8,m,!0),o){let B=Me(Vt.warm,1);i.geo("flat",s).quad([-g/2+.02,x-.0215,p-.014],[g/2-.02,x-.0215,p-.014],[g/2-.02,x-.0215,p+.014],[-g/2+.02,x-.0215,p+.014],{c:B,face:[0,-1,0]}),uc(i.geo("light",s),.004,[-h,-u,h,u],[.6,.85,.6,.34],[[0,1],[.3,.6],[.62,.24],[1,0]],(q,V)=>{let it=q*(.2+.3*V);return pn(it,it*.92,it*.72)})}uc(i.geo("shade",s),.003,[-h,-u,h,u],[.035,.12,.035,0],[[0,1],[.45,.5],[1,0]],B=>pn(1-.42*B));let M=t.p,w=o?M.by?"Inspired by "+M.by:"Painted by you":"Not painted yet",[T,E,_,S]=n.sheets.label.add(Iu(M.name,w)),R=t.wall==="E"?dt.galW/2-.3:1/0,C=Math.min(h+si.gap+si.w/2,R-si.w/2),I=si.y-t.cy,F=si.w/2,z=si.h/2;t.label={x:C,y:I};let P=$t(Vt.white,o?.98:.8);i.geo("label",s).quad([C-F,I-z,.006],[C+F,I-z,.006],[C+F,I+z,.006],[C-F,I+z,.006],{uv:[[T,E],[_,E],[_,S],[T,S]],c:P,face:No}),uc(i.geo("shade",s),.003,[C-F,I-z,C+F,I+z],[.012,.03,.012,0],[[0,1],[1,0]],B=>pn(1-.38*B),3)}var Er=i=>i.map(t=>Me(pe(t),en)),ix=Er(["#3b3f48","#5a3a34","#4a5340","#8a7a62","#2f3f55","#6b5a6e","#7a4a2e","#39505a"]),sx=Er(["#2a211b","#3a2a1c","#6b6258","#15110e","#7a5a34","#b9b2a6"]),rx=Er(["#e8c4a2","#d2a17c","#a8754f","#7a5236","#f0d2b6"]),ax=Er(["#2a2d36","#3a3f4a","#4a4238","#1f2430","#5a5f6a"]),ox=Er(["#8f1d2c","#2a52b8","#c9781c","#3f8f5a","#33363f"]),lx=Me(pe("#1d1a18"),en),Gu=Me(pe("#6a4a2c"),en),Hu=(i,t,e,n=5)=>{let s=[];for(let r=0;r<n;r++){let a=r/(n-1),o=1-a;s.push([o*o*i[0]+2*o*a*t[0]+a*a*e[0],o*o*i[1]+2*o*a*t[1]+a*a*e[1],o*o*i[2]+2*o*a*t[2]+a*a*e[2]])}return s};function fc(i,t){let e=Hi(t.seed),n=T=>T[Math.floor(e()*T.length)],s=.92+e()*.14,r=.92+e()*.18,a=new se().makeRotationY(t.yaw).setPosition(t.x,0,t.z).multiply(new se().makeScale(s*r,s,s*r)),o=i.geo("clay",a),c=n(ix),l=n(sx),h=n(rx),u=n(ax),d=e(),f=e(),g=(e()-.5)*.05;for(let T of[-1,1])o.ball([T*.088,.036,-.04],.05,.036,.125,6,3,lx),o.tube([[T*.088,.06,0],[T*.09,.48,.006],[T*.094,.9,0]],E=>.06+.03*E,6,u);let x=d<.5?.8+e()*.04:d<.8?.6+e()*.06:.48+e()*.08,p=d<.5?.185:d<.8?.2:.235;o.lathe([[p-.012,x-.004],[p,x],[p+.004,x+.03],[.172,1.05],[.184,1.22],[.205,1.36],[.19,1.42],[.12,1.455],[.062,1.475]],12,{sx:1,sz:.62,c:(T,E)=>Me(c,.86+.14*Math.min(1,(E[1]-x)/.5))});for(let T of[-1,1]){let E=[T*.212,1.385,0],_,S;f<.6?(_=[T*.25,1.1,.012+g],S=[T*.238,.86,-.02+g]):f<.85?(_=[T*.275,1.08,.07],S=[T*.045,.985,.142]):(_=[T*.26,1.1,-.07],S=[-T*.05,1.17,-.185]),o.tube(Hu(E,_,S,6),R=>.054-.014*R,6,c),o.ball(S,.04,.046,.04,6,3,h)}let m=[0,1.615,-.012];o.tube([[0,1.44,.004],[0,1.54,-.004]],.05,8,h),o.ball(m,.082,.106,.095,10,6,h);let v=e(),M=e();if(v<.12)o.ball([m[0],m[1]+.012,m[2]],.09,.104,.103,10,4,n(ox),.02,1),o.ball([m[0],m[1]-.012,m[2]+.012],.086,.09,.094,10,3,l,-.2,.3);else{let T=new se().makeTranslation(m[0],m[1],m[2]).multiply(new se().makeRotationX(.5)).multiply(new se().makeTranslation(-m[0],-m[1],-m[2]));i.geo("clay",a.clone().multiply(T)).ball(m,.0885,.113,.102,10,5,l,-.28,1),i.geo("clay",a),M<.3&&o.ball([0,1.515,.052],.08,.125+e()*.035,.044,8,5,l)}if(e()<.18){let T=e()<.5?-1:1;o.ball([T*.25,.84,.03],.05,.13,.11,8,4,Gu),o.tube(Hu([T*.245,.95,.04],[T*.1,1.24,.2],[-T*.17,1.43,.03],7),.012,4,Gu)}i.geo("clay"),vr(i.geo("shade"),t.x,t.z,.003,[[0,pn(.52)],[.2*s,pn(.64)],[.42*s,pn(1)]],12,1,.8,t.yaw)}var Do=Math.PI/180,cx=i=>Wn(2*Math.atan(Math.tan(39*Do)/i)/Do,46,80),Vu={label:i=>[i.items.length>160?4096:2048,384,128,i.items.length,{}],plaque:i=>[2048,682,150,i.wings.length+2,{}],title:i=>[2560,640,480,i.wings.length,{mask:!0}]},pc=22,Uo=class{constructor(t,e){this.canvas=t,this.pics=e,this.atlasInfo={rects:{}};let n=this.renderer=new vo({canvas:t,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"});n.setClearColor(1775380,1),this.scene=new Hs,this.scene.matrixWorldAutoUpdate=!1,this.real=new xn,this.mirror=new xn,this.over=new xn,this.marks=new xn,this.mirror.scale.y=-1,this.scene.add(this.real,this.mirror,this.over,this.marks),this.camera=new $e(60,1,.1,170),this.camera.rotation.order="YXZ";let s=document.createElement("canvas");s.width=s.height=4;let{M:r,T:a,aniso:o,setShine:c}=Du(n,br(s,1));this.M=r,this.T=a,this.aniso=o,this.setShine=c,this.sheets={},this.byZone=new Map,this.zoneOn=new Map,this.overlays=new Map,this.hiTex=new Map,this.gen=0,this.stamp=0,this.size={w:1,h:1,dpr:1},this.quality={ratio:1,mirror:!0},this.fov0=60,this.dirty=!0,this.cullOn=!0,this.quad=this.unitQuad();let l=new Qe(new Zs(.17,.235,48).rotateX(-Math.PI/2),new yn({color:15918796,transparent:!0,opacity:0,depthWrite:!1}));l.renderOrder=5,l.visible=!1,l.matrixAutoUpdate=!1,this.ring=l,this.marks.add(l)}setAtlas(t,e){let n=this.M.paint.map;t.anisotropy=this.aniso,this.M.paint.map=t,this.M.paint.needsUpdate=!0,this.atlasInfo=e,n&&n!==t&&n.dispose(),this.dirty=!0}forget(){for(let t of this.hiTex.values())t.tex&&t.tex.dispose();this.hiTex.clear()}get maxTex(){return this.renderer.capabilities.maxTextureSize||4096}unitQuad(){let t=new cn,e=$t([1,1,1],.93);return t.setAttribute("position",new be([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setAttribute("uv",new be([0,0,1,0,1,1,0,1],2)),t.setAttribute("color",new be([...e,...e,1,1,1,1,1,1],3)),t.setIndex([0,1,2,0,2,3]),t}sizeSheets(t){for(let s of Object.keys(Vu)){let[r,a,o,c,l]=Vu[s](t),h=Math.floor(r/a),u=Math.max(1,Math.ceil(c/h))*o,d=this.sheets[s];if(d&&d.w===r&&d.h===u){d.clear();continue}d&&d.tex.dispose(),this.sheets[s]=new Po(r,u,a,o,{aniso:this.aniso,...l})}let e=this.M,n=this.sheets;e.label.map!==n.label.tex&&(e.label.map=n.label.tex,e.label.needsUpdate=!0),e.plaque.map!==n.plaque.tex&&(e.plaque.map=n.plaque.tex,e.plaque.needsUpdate=!0),e.title.alphaMap!==n.title.tex&&(e.title.alphaMap=n.title.tex,e.title.needsUpdate=!0)}clear(){for(let t of this.byZone.values())for(let e of t)e.parent.remove(e),e.userData.twin||e.geometry.dispose();this.byZone.clear(),this.zoneOn.clear();for(let t of this.overlays.values())t.mesh&&(this.over.remove(t.mesh),t.mesh.material.dispose());this.overlays.clear(),this.gen++}build(t){let e=performance.now();this.clear(),this.plan=t,this.sizeSheets(t);let n=new Map,s=a=>{let o=n.get(a);return o||n.set(a,o=new To(a)),o};Uu(t,s,this.sheets);for(let a of t.wings){zu(t,a,s(a.id),{sheets:this.sheets,atlas:this.atlasInfo});for(let o of a.people)fc(s(a.id),o)}for(let a of t.hallPeople)fc(s("hall"),a);let r=0;for(let[a,o]of n){let c=[];for(let l of Object.keys(o.g)){let h=o.g[l];if(h.empty)continue;if(!this.M[l])throw new Error("no material for "+l);let u=h.build();r+=u.index.count/3;let d=new Qe(u,this.M[l]);if(d.matrixAutoUpdate=!1,d.renderOrder=hc[l].order||0,d.userData={zone:a,bucket:l},this.real.add(d),c.push(d),hc[l].twin){let f=new Qe(u,this.M[l]);f.matrixAutoUpdate=!1,f.userData={zone:a,bucket:l,twin:!0},this.mirror.add(f),c.push(f)}}this.byZone.set(a,c),this.zoneOn.set(a,!0)}return this.scene.updateMatrixWorld(!0),this.mirror.visible=this.quality.mirror,this.built={ms:Math.round(performance.now()-e),tris:r,zones:n.size,meshes:this.real.children.length+this.mirror.children.length},this.dirty=!0,this.built}resize(t,e,n){this.size={w:t,h:e,dpr:n};let s=this.renderer;s.setPixelRatio(Math.min(n||1,2)*this.quality.ratio),s.setSize(t,e,!1),this.camera.aspect=t/e,this.fov0=cx(t/e),this.camera.updateProjectionMatrix(),this.dirty=!0}setQuality(t){Object.assign(this.quality,t),this.mirror.visible=this.quality.mirror,this.setShine(this.quality.mirror?1:0),this.renderer.setPixelRatio(Math.min(this.size.dpr||1,2)*this.quality.ratio),this.renderer.setSize(this.size.w,this.size.h,!1),this.dirty=!0}place(t,e,n,s,r){let a=this.camera;a.position.set(t,dt.eye,e),a.rotation.set(s,n,0),r&&Math.abs(a.fov-r)>1e-4&&(a.fov=r,a.updateProjectionMatrix()),this.eye={x:t,z:e,yaw:n,pitch:s},this.dirty=!0}setRing(t,e,n){let s=this.ring;s.visible=n>.01,s.visible&&(s.matrix.makeTranslation(t,.006,e),s.updateMatrixWorld(!0),s.material.opacity=n),this.dirty=!0}cull(){let t=this.plan,e=this.eye;if(!t||!e)return;let n=new Map,s=()=>{for(let l of this.byZone.keys())n.set(l,!0)},r=this.camera,a=Math.tan(r.fov*Do/2),o=a*r.aspect,c=Math.cos(e.pitch)-a*Math.abs(Math.sin(e.pitch));if(!this.cullOn||c<=.05)s();else{let l=Math.atan(o/c)+5*Do,h=[-l,l],u=(m,v)=>{let M=de(sn(e.x,e.z,m[0],m[2])-e.yaw),w=de(sn(e.x,e.z,v[0],v[2])-e.yaw-M),T=Math.min(M,M+w),E=Math.max(M,M+w),_=(T+E)/2,S=Math.round(_/(Math.PI*2))*Math.PI*2;return[T-S,E-S]},d=(m,v)=>m[0]<=v[1]&&m[1]>=v[0],f=(m,v)=>[Math.max(m[0],v[0]),Math.min(m[1],v[1])],g=(m,v)=>u(re(m.psi,-Zt,0,v),re(m.psi,Zt,0,v)),x=null,p=!1;for(let m of t.wings){let[v,M]=tn(m.psi,e.x,e.z);if(Math.abs(v)<=m.hw+.1&&M>t.R-.4&&M<m.r1+.1){x=m,p=M>t.r0+.3;break}}if(n.set("hall",!0),x&&p){let m=f(h,g(x,t.r0));m[0]>m[1]?n.set("hall",!1):m=f(m,g(x,t.R));for(let v of t.wings)n.set(v.id,v===x||m[0]<=m[1]&&d(m,g(v,t.R)))}else for(let m of t.wings)n.set(m.id,m===x||d(h,g(m,t.R)))}for(let[l,h]of this.byZone){let u=n.get(l)!==!1;if(this.zoneOn.get(l)!==u){this.zoneOn.set(l,u);for(let d of h)d.visible=u}}}hi(t){let e=t.src,n=this.hiTex.get(e);return n||(n={tex:null,at:0},n.ready=this.pics.hi(t).then(s=>(n.tex=br(s,this.aniso),n.tex)),n.ready.catch(()=>{this.hiTex.delete(e)}),this.hiTex.set(e,n)),n.at=++this.stamp,n.ready}sharpen(t){let e=this.gen,n=new Map;for(let s of t)s.d&&n.size<pc&&n.set(s.id,s);for(let[s,r]of this.overlays)n.has(s)||(r.mesh&&(this.over.remove(r.mesh),r.mesh.material.dispose(),this.dirty=!0),this.overlays.delete(s));for(let[s,r]of n){if(this.overlays.has(s)){let o=this.hiTex.get(r.src);o&&(o.at=++this.stamp);continue}let a={mesh:null};this.overlays.set(s,a),this.hi(r).then(o=>{if(this.gen!==e||this.overlays.get(s)!==a)return;let c=new Qe(this.quad,new yn({map:o,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));c.matrixAutoUpdate=!1,c.matrix.copy(dc(r)).multiply(new se().makeTranslation(0,0,.0128)).multiply(new se().makeScale(r.w,r.h,1)),this.over.add(c),c.updateMatrixWorld(!0),a.mesh=c,this.dirty=!0},()=>{})}if(this.hiTex.size>pc+8){let s=new Set([...n.values()].map(a=>a.src)),r=[...this.hiTex].filter(([a,o])=>!s.has(a)&&o.tex).sort((a,o)=>a[1].at-o[1].at);for(let[a,o]of r.slice(0,this.hiTex.size-pc))o.tex.dispose(),this.hiTex.delete(a)}}render(){this.cull(),this.renderer.render(this.scene,this.camera),this.dirty=!1}stats(){let t=this.renderer.info;return{calls:t.render.calls,triangles:t.render.triangles,geometries:t.memory.geometries,textures:t.memory.textures,built:this.built,zones:[...this.zoneOn].filter(([,e])=>e).map(([e])=>e)}}};var vn=Math.PI/180,Oe=(i,t,e)=>Math.max(t,Math.min(e,i)),mc=dt.archW/2,hx=dt.spring,Ye={lo:-52*vn,hi:72*vn,zoom:3.4,turn:2.7},ux=14,dx=6,fx=.2,px=.64,mx=3.4;function gx(i,t){let e=Oe(i/2.5,.55,1),n=.42*e,s=.62*e,r=Oe(2.6+.26*i,3,6);t=Oe(t,0,Math.min(r,1.25*i/(n+s)));let a=n*(t+r)/2,o=s*r/2;a+o>i&&(r=(2*i-n*t)/(n+s),a=n*(t+r)/2,o=s*r/2);let c=Math.max(0,(i-a-o)/r);return{len:i,v0:t,vc:r,ta:n,td:s,tc:c,da:a,T:n+c+s}}function gc(i,t){if(t<=0)return 0;if(t>=i.T)return i.len;if(t<i.ta){let n=t/i.ta;return i.v0*t+(i.vc-i.v0)*i.ta*(n*n*n-n*n*n*n/2)}if(t<i.ta+i.tc)return i.da+i.vc*(t-i.ta);let e=(i.T-t)/i.td;return i.len-i.vc*i.td*(e*e*e-e*e*e*e/2)}function Wu(i,t){if(t<=0)return i.v0;if(t>=i.T)return 0;if(t<i.ta){let n=t/i.ta;return i.v0+(i.vc-i.v0)*n*n*(3-2*n)}if(t<i.ta+i.tc)return i.vc;let e=(i.T-t)/i.td;return i.vc*e*e*(3-2*e)}function As(i,t){let{pts:e,acc:n}=i;if(t<=0)return e[0];if(t>=i.len)return e[e.length-1];let s=0,r=n.length-1;for(;r-s>1;){let l=s+r>>1;n[l]<=t?s=l:r=l}let a=(t-n[s])/(n[r]-n[s]||1),o=e[s],c=e[r];return[o[0]+(c[0]-o[0])*a,o[1]+(c[1]-o[1])*a]}function Xu(i,t,e,n,s,r,a){let o=Math.max(1,Math.ceil(r/.008)),c=r/o,l=1/(n*n),h=2/n;for(let u=0;u<o;u++){let d=a?de(e-i):e-i;t+=(l*d-h*t)*c,t>s?t=s:t<-s&&(t=-s),i+=t*c}return[a?de(i):i,t]}var Fo=class{constructor(t,e={}){this.world=t,this.hooks=e,this.plan=null,this.el=null,this.x=0,this.z=0,this.yaw=0,this.pitch=0,this.zoom=1,this.zoomT=1,this.vy=0,this.vp=0,this.fling=!1,this.walk=null,this.hold=null,this.tele=null,this.ring={x:0,z:0,a:0,to:0,sx:NaN,sz:NaN,sa:-1},this.w=1,this.h=1,this.inset={top:0,bottom:0},this.ctx={where:"",wing:null,item:null,bay:null,canBack:!1,walking:!1},this.ptr=new Map,this.drag=null,this.pinch=null,this.hov=null,this.locked=!1,this.since=0,this.tick=0,this.last={x:NaN,z:NaN,yaw:NaN,pitch:NaN,fov:NaN},this._a={},this._aim={yaw:null,pitch:null,tau:.25,cap:Ye.turn}}say(t,...e){let n=this.hooks[t];return n?n(...e):void 0}setPlan(t){this.plan=t,this.bayAt=new Map;for(let e of t.bays)this.bayAt.set(this.slot(e.psi),e);this.walk=null,this.hold=null,this.tele=null,this.fling=!1,this.ctx={where:"",wing:null,item:null,bay:null,canBack:!1,walking:!1}}slot(t){let e=this.plan.N;return(Math.round(t/this.plan.step)%e+e)%e}resize(t,e){this.w=t,this.h=e,this.last.fov=NaN}tans(){let t=Math.tan(this.world.fov0*vn/2)/this.zoom;return[t*this.w/this.h,t]}fovNow(){return 2*Math.atan(Math.tan(this.world.fov0*vn/2)/this.zoom)/vn}ray(t,e){let n=Math.sin(this.yaw),s=Math.cos(this.yaw),r=Math.sin(this.pitch),a=Math.cos(this.pitch),[o,c]=this.tans(),l=(2*t/this.w-1)*o,h=(1-2*e/this.h)*c,u=[-n*a+s*l+n*r*h,r+a*h,-s*a-n*l+s*r*h],d=Math.hypot(u[0],u[1],u[2]);return[u[0]/d,u[1]/d,u[2]/d]}stance(t){let e=Math.tan(this.world.fov0*vn/2),n=e*this.w/this.h,s=Oe((this.h-this.inset.top-this.inset.bottom)/this.h,.5,1);return Mu(t,n*.94,e*s*.94)}pitchFor(t,e){let n=Math.tan(this.world.fov0*vn/2);return Math.atan2(t.cy-dt.eye,e)-Math.atan((this.inset.bottom-this.inset.top)*n/this.h)}spaceAt(t,e,n={}){let s=this.plan,r=this.bayAt.get(this.slot(Math.atan2(-t,-e))),[a,o]=tn(r.psi,t,e);if(n.bay=r,n.lx=a,n.d=o,o<=s.R)return n.kind="hall",n.top=s.H+dt.corniceH,n;let c=Math.abs(a),l=r.wing;if(l&&o>s.r0)return c>l.hw||o>l.r1?null:(n.kind="room",n.top=dt.galH,n);let h=l?s.r0:r.kind==="entry"?s.R+dt.vest:r.kind==="rope"?s.R+mx:s.R+.4;return c>mc||o>h?null:(n.kind="tunnel",n.top=hx+Math.sqrt(mc*mc-a*a),n)}cast(t,e){let n=this._a,s=e[1]<-1e-4?-t[1]/e[1]:1/0,r=Math.min(s,80);if(!this.spaceAt(t[0],t[2],n))return null;let a=0,o=n.kind,c=n.bay;for(let l=.1;;l+=.1){let h=Math.min(l,r),u=this.spaceAt(t[0]+e[0]*h,t[2]+e[2]*h,n);if(!u||t[1]+e[1]*h>u.top){let d=a,f=h;for(let v=0;v<7;v++){let M=(d+f)/2,w=this.spaceAt(t[0]+e[0]*M,t[2]+e[2]*M,n);w&&t[1]+e[1]*M<=w.top?(d=M,o=w.kind,c=w.bay):f=M}let g=t[0]+e[0]*f,x=t[1]+e[1]*f,p=t[2]+e[2]*f,m=this.spaceAt(g,p,n);return{kind:"wall",t:f,x:g,y:x,z:p,from:o,bay:c,roof:!!m&&x>m.top}}if(o=u.kind,c=u.bay,a=h,h>=r)break}return s>80?null:{kind:"floor",t:s,x:t[0]+e[0]*s,y:0,z:t[2]+e[2]*s,from:o,bay:c}}sees(t){let e=[this.x,this.z];return bo(this.plan,e,[t.pos[0]+t.nrm[0]*.15,t.pos[2]+t.nrm[2]*.15])>.999}pickItem(t,e,n){let s=this.plan,r=2*this.tans()[1]/this.h,a=null;for(let o of s.wings)for(let c of o.items){let l=c.nrm,h=(t[0]-c.pos[0])*l[0]+(t[2]-c.pos[2])*l[2];if(h<.25)continue;let u=e[0]*l[0]+e[2]*l[2];if(u>-.02)continue;let d=-h/u;if(d>70)continue;let f=t[0]+e[0]*d,g=t[1]+e[1]*d,x=t[2]+e[2]*d,p=(f-c.pos[0])*c.right[0]+(x-c.pos[2])*c.right[2],m=g-c.cy,v=Math.max(1e-4,n*r*d),M=v/Math.max(.25,-u),w=Math.max((Math.abs(p)-c.ow/2)/M,(Math.abs(m)-c.oh/2)/v,0);if(c.label&&(w=Math.min(w,Math.max((Math.abs(p-c.label.x)-si.w/2)/M,(Math.abs(m-c.label.y)-si.h/2)/v,0))),w>1||a&&(w>a.miss+1e-6||w>a.miss-1e-6&&d>a.t))continue;let T=Oe(p,-c.ow/2,c.ow/2);bo(s,[t[0],t[2]],[c.pos[0]+c.right[0]*T+l[0]*.15,c.pos[2]+c.right[2]*T+l[2]*.15])<.999||(a={it:c,miss:w,t:d})}return a&&a.it}pickPerson(t,e,n){let s=this.plan,r=2*this.tans()[1]/this.h,a=e[0]*e[0]+e[2]*e[2];if(a<1e-4)return null;let o=null;for(let c of s.people){let l=((c.x-t[0])*e[0]+(c.z-t[2])*e[2])/a;if(l<.4||l>14||o&&l>o.t)continue;let h=t[1]+e[1]*l;if(h<.1||h>1.85)continue;let u=t[0]+e[0]*l-c.x,d=t[2]+e[2]*l-c.z;Math.hypot(u,d)>.24+n*r*l||bo(s,[t[0],t[2]],[c.x,c.z])<.999||(o={who:c,t:l})}return o}deepIn(t){return tn(t.psi,this.x,this.z)[1]>this.plan.r0+.2}pick(t,e,n=6){let s=[this.x,dt.eye,this.z],r=this.ray(t,e),a=this.pickPerson(s,r,n);if(a)return{kind:"person",who:a.who};let o=this.pickItem(s,r,n);if(o)return{kind:"item",item:o};let c=this.cast(s,r);if(!c)return null;if(c.kind!=="floor"&&!c.roof&&c.t<5){let f=this.pickItem(s,r,46);if(f)return{kind:"item",item:f}}let l=this.plan,h=c.bay,u=h.wing,d=bs(l,this.x,this.z);if(c.kind==="floor"){if(h.kind==="rope"&&c.from==="tunnel")return{kind:"soon"};let f=c.x,g=c.z;if(!Si(l,f,g)){let x=bi(l,f,g);if(Math.hypot(x[0]-f,x[1]-g)>1.7)return null;f=x[0],g=x[1]}for(let x of l.people){let p=f-x.x,m=g-x.z,v=Math.hypot(p,m);if(v>=.62)continue;let M=Math.hypot(r[0],r[2])||1,w=v>.001?p/v:-r[0]/M,T=v>.001?m/v:-r[2]/M;f=x.x+w*.66,g=x.z+T*.66}if(!Si(l,f,g)){let x=bi(l,f,g);f=x[0],g=x[1]}return Math.hypot(f-this.x,g-this.z)<.25?null:{kind:"floor",x:f,z:g}}if(c.from==="hall"){if(c.roof||c.y>l.H+.1)return null;if(h.kind==="wing")return{kind:"room",wing:u};if(h.kind==="rope")return{kind:"soon"};if(h.kind==="entry"){let f=re(h.psi,0,0,l.R-1.6);return{kind:"spot",x:f[0],z:f[2],yaw:h.psi}}return this.towards(c,r)}return c.from==="tunnel"?h.kind==="wing"?d===u.id&&this.deepIn(u)?{kind:"out",wing:u}:{kind:"room",wing:u}:h.kind==="rope"?{kind:"soon"}:h.kind==="entry"&&tn(h.psi,c.x,c.z)[1]>l.R+dt.vest-.3?{kind:"door"}:this.towards(c,r):d!==u.id||!this.deepIn(u)?{kind:"room",wing:u}:c.roof||c.y>dt.rail+.15?null:tn(u.psi,c.x,c.z)[1]<l.r0+.3?{kind:"out",wing:u}:this.towards(c,r)}towards(t,e){let n=Math.hypot(e[0],e[2]);if(n<.2||t.t*n<2.1)return null;let s=this.plan,r=t.x-e[0]/n*1.5,a=t.z-e[2]/n*1.5;if(!Si(s,r,a)){let o=bi(s,r,a);r=o[0],a=o[1]}return Math.hypot(r-this.x,a-this.z)<.5?null:{kind:"wall",x:r,z:a,look:[t.x,dt.eye+Oe(t.y-dt.eye,-.25,.25),t.z]}}isAt(t){let e=this.x-t.pos[0],n=this.z-t.pos[2],s=e*t.nrm[0]+n*t.nrm[2],r=e*t.right[0]+n*t.right[2];return s>.3&&s<=this.stance(t).back+.5&&Math.abs(r)<Math.max(.5,t.ow*.3)&&Math.abs(de(sn(this.x,this.z,t.pos[0],t.pos[2])-this.yaw))<.5}act(t){if(t)switch(t.kind){case"item":if(this.walk&&this.walk.item===t.item)return;this.isAt(t.item)?this.say("quick",t.item):this.toItem(t.item);break;case"floor":this.goTo(t.x,t.z,{keep:!0,level:!0,ring:!0});break;case"wall":this.goTo(t.x,t.z,{point:t.look,ring:!0});break;case"room":this.toRoom(t.wing.id);break;case"out":this.toHall(t.wing);break;case"spot":this.goTo(t.x,t.z,{yaw:t.yaw});break;case"person":this.say("chat",t.who);break;case"soon":this.say("toast","Coming soon");break;case"door":this.say("leave");break}}toItem(t){if(!t)return;let e=this.stance(t);this.goTo(e.x,e.z,{item:t})}toRoom(t){let e=this.plan.wings.find(n=>n.id===t);e&&this.goTo(e.enter.x,e.enter.z,{yaw:e.psi})}toHall(t){let e=this.plan,n=t||e.wings.find(r=>r.id===this.ctx.where);if(n){let r=re(n.psi,0,0,e.R-2.2);this.goTo(r[0],r[2],{yaw:de(n.psi+Math.PI)});return}let s=re(e.entry.psi,0,0,e.R*.45);this.goTo(s[0],s[2],{yaw:de(e.entry.psi+Math.PI)})}viewSpot(){let t=this.plan,e=re(t.entry.psi,0,0,t.R*.6);return{x:e[0],z:e[2],yaw:de(t.entry.psi+Math.PI)}}toView(){let t=this.viewSpot();this.goTo(t.x,t.z,{yaw:t.yaw})}tourStep(t){let e=this.plan.tour;if(!e.length)return;let n=this.walk&&this.walk.item||this.ctx.item,s=this.ctx.wing,r;n?r=e[(n.index+t+e.length)%e.length]:s?r=t>0?s.items[0]:s.items[s.items.length-1]:r=t>0?e[0]:e[e.length-1],this.toItem(r)}goTo(t,e,n={}){let s=this.plan;if(!Si(s,t,e)){let p=bi(s,t,e);t=p[0],e=p[1]}let r=Math.hypot(t-this.x,e-this.z);this.zoomT=1,this.fling=!1,this.tele=null;let a={yaw:null,pitch:null};if(n.item){let p=n.item;a.yaw=p.yaw,a.pitch=this.pitchFor(p,Math.max(.5,(t-p.pos[0])*p.nrm[0]+(e-p.pos[2])*p.nrm[2]))}else n.point?(a.yaw=sn(t,e,n.point[0],n.point[2]),a.pitch=Oe(Math.atan2(n.point[1]-dt.eye,Math.hypot(n.point[0]-t,n.point[2]-e)),-.5,.6)):n.yaw!=null?(a.yaw=de(n.yaw),a.pitch=n.pitch||0):n.keep?a.pitch=n.level?0:null:a.pitch=0;let o=bs(s,t,e),c=s.wings.find(p=>p.id===o);if(c&&this.sharpenFor(c,t,e),r<.2){this.walk=null,this.ringTo(0,0,0),this.hold={yaw:a.yaw,pitch:a.pitch,tau:.22,cap:Ye.turn},n.done&&n.done();return}let l=yu(s,[this.x,this.z],[t,e]);if(!l){this.fadeTo(t,e,a.yaw==null?this.yaw:a.yaw,a.pitch==null?0:a.pitch,n.done);return}let h=vu(l,s),u=0,d=this.walk;if(d&&d.t>0&&!d.far){let p=Wu(d.prof,d.t),m=As(d.path,d.s),v=As(d.path,Math.min(d.path.len,d.s+.3)),M=As(h,Math.min(h.len,.3)),w=Math.hypot(v[0]-m[0],v[1]-m[1])||1,T=Math.hypot(M[0]-this.x,M[1]-this.z)||1;u=Math.max(0,p*((v[0]-m[0])*(M[0]-this.x)+(v[1]-m[1])*(M[1]-this.z))/(w*T))}let f=h.len>ux,g=f?dx+.35:h.len,x=this.walk={path:h,prof:gx(g,f?0:u),t:0,s:0,n:0,far:f,hopped:!f,jump:f?h.len-g:0,item:n.item||null,point:n.point||null,keep:!!n.keep&&l.length===2,end:a,user:!1,done:n.done||null,seen:!1,lastYaw:this.yaw,straight:l.length===2};if(n.keep&&!x.keep&&(a.yaw=null),this.hold=null,f)this.say("fade",!0);else if(!x.keep){let p=this.aimNow();p&&p.yaw!=null&&(x.t=-Oe((Math.abs(de(p.yaw-this.yaw))-.6)*.2,0,.5))}n.ring?this.ringTo(t,e,.9):this.ringTo(0,0,0),this.say("used","walk")}fadeTo(t,e,n,s,r){this.walk=null,this.hold=null,this.ringTo(0,0,0),this.tele={t:.17,x:t,z:e,yaw:n,pitch:s,done:r},this.say("fade",!0)}jump(t,e,n,s=0){let r=this.plan;if(!Si(r,t,e)){let a=bi(r,t,e);t=a[0],e=a[1]}this.x=t,this.z=e,this.yaw=de(n),this.pitch=Oe(s,Ye.lo,Ye.hi),this.walk=null,this.hold=null,this.tele=null,this.fling=!1,this.vy=this.vp=0,this.zoom=this.zoomT=1,this.ringTo(0,0,0),this.refresh(!0)}paceSpot(t){let e=this.plan,n=-Math.sin(this.yaw)*t,s=-Math.cos(this.yaw)*t,r=[this.x,this.z],a=h=>{let u=[this.x+n*h,this.z+s*h];if(!pr(e,r,u,.3))return!1;for(let d of e.people)if((d.x-u[0])*(d.x-u[0])+(d.z-u[1])*(d.z-u[1])<.55*.55)return!1;return!0},o=2.2,c=o;if(!a(c)){let h=0,u=o;for(let d=0;d<6;d++){let f=(h+u)/2;a(f)?h=f:u=f}c=h}if(c>=.35)return[this.x+n*c,this.z+s*c];let l=bi(e,this.x+n*1.6,this.z+s*1.6);return Math.hypot(l[0]-this.x,l[1]-this.z)>.5&&pr(e,r,[l[0],l[1]],.3)?[l[0],l[1]]:null}stepBack(){let t=this.paceSpot(-1);return t&&this.goTo(t[0],t[1],{keep:!0}),!!t}stepOn(){let t=this.paceSpot(1);return t&&this.goTo(t[0],t[1],{keep:!0,level:!0}),!!t}turn(t,e=!1){let n=this.hold&&this.hold.yaw!=null?this.hold.yaw:this.yaw;this.walk&&(this.walk.user=!0),this.fling=!1,this.hold={yaw:de(n+t),pitch:Math.abs(t)>2?0:null,tau:e?.12:.2,cap:e?5:4},this.say("used","look")}faceBay(t){let e=this.plan,n=h=>re(h.psi,0,0,e.R),s=h=>{let u=n(h);return sn(this.x,this.z,u[0],u[2])},r=h=>{let u=n(h);return Math.hypot(u[0]-this.x,u[2]-this.z)<1.2},a=this.hold&&this.hold.bay||!this.walk&&this.ctx.bay||null,o=a&&!r(a)?s(a):this.hold&&this.hold.yaw!=null?this.hold.yaw:this.yaw,c=null,l=1/0;for(let h of e.bays){if(h.kind==="niche"||h===a||r(h))continue;let u=de(s(h)-o)*t;u<.03&&(u+=Math.PI*2),u<l&&(l=u,c=h)}c&&(this.walk&&(this.walk.user=!0),this.fling=!1,this.zoomT=1,this.hold={yaw:s(c),pitch:0,tau:.2,cap:4,bay:c},this.say("used","look"))}aimNow(){if(this.hold)return this.hold;let t=this.walk;if(!t||t.user||!t.hopped)return null;let e=this._aim,n=t.path.len-t.s;if(e.cap=Ye.turn,t.item){let s=t.item,r=s.pos[0]-this.x,a=s.pos[2]-this.z;return((this.tick&3)===0||n<2.4)&&(t.seen=-(r*s.nrm[0]+a*s.nrm[2])>.3&&(n<2.4||this.sees(s))),t.seen?(e.yaw=sn(this.x,this.z,s.pos[0],s.pos[2]),e.pitch=this.pitchFor(s,Math.hypot(r,a)),e.tau=.24):(e.yaw=this.ahead(t),e.pitch=0,e.tau=.26),e}return t.keep?(e.yaw=null,e.pitch=t.end.pitch,e.tau=.35,e):t.point?(e.yaw=sn(this.x,this.z,t.point[0],t.point[2]),e.pitch=Oe(Math.atan2(t.point[1]-dt.eye,Math.hypot(t.point[0]-this.x,t.point[2]-this.z)),-.5,.6),e.tau=.3,e):(e.yaw=t.end.yaw!=null&&n<Math.min(1.8,.45*t.path.len)?t.end.yaw:this.ahead(t),e.pitch=t.end.pitch==null?0:t.end.pitch,e.tau=.28,e)}ahead(t){if(t.path.len-t.s>.35){let e=As(t.path,Math.min(t.path.len,t.s+1.4));t.lastYaw=sn(this.x,this.z,e[0],e[1])}return t.lastYaw}arrive(){let t=this.walk;if(this.walk=null,this.ring.to=0,!t.user){let e=t.end.yaw!=null?t.end.yaw:t.keep?null:t.lastYaw;this.hold={yaw:e,pitch:t.end.pitch,tau:.22,cap:Ye.turn}}this.refresh(!0),t.done&&t.done()}update(t){if(!this.plan)return!1;t=Math.min(Math.max(t,0),.1),this.tick++;let e=!1;if(this.tele){e=!0;let l=this.tele;l.t-=t,l.t<=0&&(this.jump(l.x,l.z,l.yaw,l.pitch),this.say("fade",!1),l.done&&l.done())}let n=this.walk;if(n&&(e=!0,n.t+=t,n.t>0)){if(!n.hopped&&n.t>=fx){n.hopped=!0;let d=As(n.path,gc(n.prof,n.t)+n.jump);this.x=d[0],this.z=d[1],n.s=gc(n.prof,n.t)+n.jump;let f=this.aimNow();f&&!n.user&&(f.yaw!=null&&(this.yaw=f.yaw),f.pitch!=null&&(this.pitch=f.pitch),this.vy=this.vp=0),this.say("fade",!1)}let l=Math.min(n.path.len,gc(n.prof,n.t)+(n.far&&n.hopped?n.jump:0)),h=As(n.path,l);this.x=h[0],this.z=h[1],n.s=l;let u=Math.floor(l/px);u!==n.n&&(n.n=u,n.hopped&&this.say("step",Wu(n.prof,n.t),this.floorAt(h[0],h[1]))),n.t>=n.prof.T&&this.arrive()}let s=this.drag&&this.drag.moved?null:this.aimNow();if(s){e=!0;let l=!this.walk;s.yaw!=null?([this.yaw,this.vy]=Xu(this.yaw,this.vy,s.yaw,s.tau,s.cap,t,!0),(Math.abs(de(s.yaw-this.yaw))>.002||Math.abs(this.vy)>.01)&&(l=!1)):this.vy=0,s.pitch!=null?([this.pitch,this.vp]=Xu(this.pitch,this.vp,s.pitch,s.tau,s.cap,t,!1),(Math.abs(s.pitch-this.pitch)>.002||Math.abs(this.vp)>.01)&&(l=!1)):this.vp=0,l&&this.hold===s&&(s.yaw!=null&&(this.yaw=de(s.yaw)),s.pitch!=null&&(this.pitch=s.pitch),this.hold=null,this.vy=this.vp=0,this.refresh(!0))}else if(this.fling){e=!0,this.yaw=de(this.yaw+this.vy*t),this.pitch+=this.vp*t;let l=Math.exp(-t/.28);this.vy*=l,this.vp*=l,Math.hypot(this.vy,this.vp)<.03&&(this.fling=!1,this.vy=this.vp=0)}this.pitch=Oe(this.pitch,Ye.lo,Ye.hi),Math.abs(this.zoomT-this.zoom)>.001?(e=!0,this.zoom+=(this.zoomT-this.zoom)*(1-Math.exp(-t/.1))):this.zoom=this.zoomT;let r=this.hov;if(r&&!this.drag&&!this.locked&&(r.dirty||e)){r.dirty=!1;let l=this.pick(r.x,r.y,4);this.walk||(l&&(l.kind==="floor"||l.kind==="wall"||l.kind==="spot")?this.ringTo(l.x,l.z,.5):this.ring.to=0),this.el&&(this.el.style.cursor=l?"pointer":"grab")}let a=this.ring;Math.abs(a.to-a.a)>.004?(a.a+=(a.to-a.a)*(1-Math.exp(-t/.1)),e=!0):a.a=a.to,(a.sx!==a.x||a.sz!==a.z||a.sa!==a.a)&&(this.world.setRing(a.x,a.z,a.a),a.sx=a.x,a.sz=a.z,a.sa=a.a);let o=this.last,c=this.fovNow();return(o.x!==this.x||o.z!==this.z||o.yaw!==this.yaw||o.pitch!==this.pitch||o.fov!==c)&&(this.world.place(this.x,this.z,this.yaw,this.pitch,c),o.x=this.x,o.z=this.z,o.yaw=this.yaw,o.pitch=this.pitch,o.fov=c,this.stale=!0),this.since+=t,this.stale&&this.since>.15&&this.refresh(!1),e||!!this.drag}floorAt(t,e){let n=this.spaceAt(t,e,this._a);return n&&n.kind==="room"?"oak":"stone"}ringTo(t,e,n){let s=this.ring;n>0&&(s.x=t,s.z=e),s.to=n}faced(t){let e=null,n=1/0;for(let s of t.items){let r=this.x-s.pos[0],a=this.z-s.pos[2],o=r*s.nrm[0]+a*s.nrm[2],c=r*s.right[0]+a*s.right[2];if(o<.6||o>s.maxBack+2.4||Math.abs(c)>s.ow/2+1.1)continue;let l=Math.abs(de(sn(this.x,this.z,s.pos[0],s.pos[2])-this.yaw));if(l>30*vn)continue;let h=l+.08*Math.abs(c)+.03*o-(s===this.ctx.item?.12:0);h<n&&(n=h,e=s)}return e}facedBay(t){let e=this.plan;if(t==="entry"&&Math.abs(de(this.yaw-e.entry.psi))<60*vn)return e.entry;let n=null,s=Math.max(24*vn,.55*e.step);for(let r of e.bays){if(r.kind==="niche"||tn(r.psi,this.x,this.z)[1]>e.R-.3)continue;let a=re(r.psi,0,0,e.R),o=Math.abs(de(sn(this.x,this.z,a[0],a[2])-this.yaw));o<s&&(s=o,n=r)}return n}refresh(t){let e=this.plan,n=this.ctx,s=this.walk;this.since=0,this.stale=!1;let r=bs(e,this.x,this.z),a=e.wings.find(u=>u.id===r)||null,o=null,c=null,l=n.canBack;s?s.item&&s.item.wing===a&&Math.hypot(s.item.pos[0]-this.x,s.item.pos[2]-this.z)<3.6&&(o=s.item):(a?o=this.faced(a):c=this.facedBay(r),l=!!this.paceSpot(-1));let h=!!s;n.where!==r&&(a&&this.sharpenFor(a,this.x,this.z),this.say("enter",r,a,n.where)),(t||n.where!==r||n.item!==o||n.bay!==c||n.canBack!==l||n.walking!==h)&&(this.ctx={where:r,wing:a,item:o,bay:c,canBack:l,walking:h},this.say("ctx",this.ctx))}sharpenFor(t,e,n){let s=r=>(r.pos[0]-e)*(r.pos[0]-e)+(r.pos[2]-n)*(r.pos[2]-n);this.world.sharpen(t.items.filter(r=>r.d).sort((r,a)=>s(r)-s(a)))}bookmark(){let t=this.plan,e=this.ctx,n={yaw:this.yaw,pitch:this.pitch},s=t.wings.find(r=>r.id===e.where);if(e.item&&this.isAt(e.item)&&(n.item=e.item.id),s){let[r,a]=tn(s.psi,this.x,this.z);n.room=s.id,n.lx=r,n.d=a-t.r0,n.rel=de(this.yaw-s.psi)}else{let r=this.bayAt.get(this.slot(Math.atan2(-this.x,-this.z))),[a,o]=tn(r.psi,this.x,this.z);n.bay=r.kind==="entry"?"entry":r.kind==="rope"?"rope":r.i,n.lx=a/t.R,n.d=o/t.R,n.rel=de(this.yaw-r.psi),e.where==="entry"&&(n.vest=o-t.R,n.lx=a)}return n}restore(t){let e=this.plan,n=e.start.x,s=e.start.z,r=e.start.yaw,a=t?t.pitch:0,o=t&&t.item&&e.items.find(l=>l.id===t.item),c=t&&t.room&&e.wings.find(l=>l.id===t.room);if(o){let l=this.stance(o);n=l.x,s=l.z,r=o.yaw,a=this.pitchFor(o,l.back)}else if(c){let l=re(c.psi,t.lx,0,e.r0+Math.min(t.d,c.L-.8));n=l[0],s=l[2],r=c.psi+t.rel}else if(t&&t.bay!=null){let l=t.bay==="entry"?e.entry:t.bay==="rope"?e.rope:e.bays[Math.min(t.bay,e.bays.length-1)],h=t.vest!=null?re(l.psi,t.lx,0,e.R+t.vest):re(l.psi,t.lx*e.R,0,t.d*e.R);n=h[0],s=h[2],r=l.psi+t.rel}this.jump(n,s,r,a)}attach(t){this.el=t,t.addEventListener("pointerdown",e=>this.down(e)),t.addEventListener("pointermove",e=>this.move(e)),t.addEventListener("pointerup",e=>this.up(e,!1)),t.addEventListener("pointercancel",e=>this.up(e,!0)),t.addEventListener("pointerleave",e=>{e.pointerType==="mouse"&&!this.drag&&(this.hov=null,this.walk||(this.ring.to=0))}),t.addEventListener("wheel",e=>this.wheel(e),{passive:!1}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.style.cursor="grab"}grab(){this.walk&&(this.walk.user=!0),this.hold=null,this.fling=!1,this.vy=this.vp=0,this.say("used","look")}down(t){if(!(this.locked||t.pointerType==="mouse"&&t.button!==0)){try{this.el.setPointerCapture(t.pointerId)}catch{}if(this.ptr.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.fling&&(this.fling=!1,this.vy=this.vp=0),this.ptr.size===1)this.drag={id:t.pointerId,x0:t.clientX,y0:t.clientY,t0:t.timeStamp,moved:!1,touch:t.pointerType!=="mouse",trail:[]},this.drag.touch||(this.el.style.cursor="grabbing");else if(this.ptr.size===2){let[e,n]=[...this.ptr.values()];this.pinch={d0:Math.hypot(e.x-n.x,e.y-n.y)||1,z0:this.zoom,mx:(e.x+n.x)/2,my:(e.y+n.y)/2},this.drag&&(this.drag.moved=!0),this.grab()}}}move(t){let e=this.ptr.get(t.pointerId);if(!e){t.pointerType==="mouse"&&(this.hov={x:t.clientX,y:t.clientY,dirty:!0});return}let n=t.clientX-e.x,s=t.clientY-e.y;e.x=t.clientX,e.y=t.clientY;let r=2*this.tans()[1]/this.h;if(this.pinch&&this.ptr.size>=2){let[c,l]=[...this.ptr.values()],h=this.pinch,u=(c.x+l.x)/2,d=(c.y+l.y)/2;this.yaw=de(this.yaw+(u-h.mx)*r),this.pitch=Oe(this.pitch+(d-h.my)*r,Ye.lo,Ye.hi),h.mx=u,h.my=d,this.zoomAbout(u,d,Oe(h.z0*Math.hypot(c.x-l.x,c.y-l.y)/h.d0,1,Ye.zoom));return}let a=this.drag;if(!a||a.id!==t.pointerId)return;if(!a.moved){if(Math.hypot(t.clientX-a.x0,t.clientY-a.y0)<(a.touch?9:5))return;a.moved=!0,this.grab()}let o=a.touch&&this.w<this.h?1.35:1;for(this.yaw=de(this.yaw+n*r*o),this.pitch=Oe(this.pitch+s*r,Ye.lo,Ye.hi),a.trail.push([t.timeStamp,n*r*o,s*r]);a.trail.length>12;)a.trail.shift()}up(t,e){if(!this.ptr.has(t.pointerId))return;this.ptr.delete(t.pointerId);try{this.el.releasePointerCapture(t.pointerId)}catch{}if(this.pinch){if(this.ptr.size<2){this.pinch=null;let h=[...this.ptr.entries()][0];this.drag=h?{id:h[0],x0:h[1].x,y0:h[1].y,t0:t.timeStamp,moved:!0,touch:!0,trail:[]}:null}return}let n=this.drag;if(!n||n.id!==t.pointerId||(this.drag=null,n.touch||(this.el.style.cursor="grab"),e))return;if(!n.moved){t.timeStamp-n.t0<700&&this.tap(t.clientX,t.clientY,n.touch);return}let s=0,r=0,a=t.timeStamp;for(let[h,u,d]of n.trail)t.timeStamp-h<90&&(s+=u,r+=d,a=Math.min(a,h));let o=Math.max(.03,(t.timeStamp-a)/1e3+.016),c=s/o,l=r/o;Math.hypot(c,l)>.25&&(this.vy=Oe(c,-5,5),this.vp=Oe(l,-5,5),this.fling=!0)}zoomAbout(t,e,n){let[s,r]=this.tans(),a=2*t/this.w-1,o=1-2*e/this.h;this.zoom=this.zoomT=n;let[c,l]=this.tans();this.yaw=de(this.yaw-(Math.atan(a*s)-Math.atan(a*c))),this.pitch=Oe(this.pitch+(Math.atan(o*r)-Math.atan(o*l)),Ye.lo,Ye.hi)}wheel(t){if(t.preventDefault(),this.locked)return;let e=Oe(this.zoomT*Math.exp(-t.deltaY*(t.ctrlKey?.01:.0016)),1,Ye.zoom);e!==this.zoom&&(this.grab(),this.zoomAbout(t.clientX,t.clientY,e))}tap(t,e,n){this.locked||this.say("tap")===!0||this.act(this.pick(t,e,n?16:5))}key(t){if(this.locked||t.metaKey||t.ctrlKey||t.altKey)return!1;switch(t.key){case"ArrowUp":case"w":case"W":return this.stepOn(),!0;case"ArrowDown":case"s":case"S":return this.stepBack(),!0;case"ArrowLeft":case"a":case"A":return this.turn(30*vn,!0),!0;case"ArrowRight":case"d":case"D":return this.turn(-30*vn,!0),!0}return!1}};var qu={snob:{bad:["Derivative. Of what, I couldn't tell you.","I see what they were going for. I just wish they'd gone.","Ah. A brave place to stop.","The brushwork is... present.","One senses the painter was rushed. Or hungry.","It's giving community centre.","I've seen more tension in a bath towel.","A first draft, hung with enormous confidence.","{by} would be... interested. Let's say interested.","They called it {name}. Ambitious."],ok:["Competent. Which is, of course, the enemy of great.","There's something here. I'd like to speak to it alone.","Nearly. The colours almost know what they want.","Fine. I'll allow it on the wall.","A quiet confidence. I respect that, quietly.","Silver. Yes. That feels about right.","{by} would nod at this. Not smile. Nod."],great:["Ah. Now this is a conversation.","The colour. The restraint. I may need to sit down.","This is the one people will lie about having seen first.","I came for the room. I'm staying for this.","Luminous. I don't use that word lightly. I use it often, but not lightly.","Whoever mixed this understands grief. Or at least green.","I'd write about this, but words would cheapen it. I'll write about it anyway.","They call it {name}. I call it a turning point.","Frankly, {by} should be nervous."],low:["A room full of earnest attempts. How brave of everyone.","I've seen better curation in a dentist's waiting room.","The whole room is a cry for help. In beige.","I need a palate cleanser. And possibly a palette cleanser."],high:["Every frame gold. It's almost vulgar. I adore it.","Finally, a room that understands me.","I could live in here. I'd change the lighting, but still."],busy:["So many people. Half of them looking at it wrong.","Crowds. The natural enemy of contemplation.","Must everyone breathe so loudly near the art?"],empty:["Quiet. As it should be. Art is not a theme park.","At last, some silence to judge things in."],gaps:["The empty frames are the most honest thing in here.","I rather like the blank ones. Very conceptual."],hall:["The dome is fine. I'd have gone bigger.",'You can tell a lot about a museum from its floor. This floor says "trying".',"I don't do the hall. I go straight to the rooms nobody likes."],any:["I studied this period. Well, I read a book about it. Well, the back of one.","I prefer to look at the wall next to the painting. It's where the real work happens."]},wit:{bad:["Looks like the painter sneezed halfway through.","I think it's upside down. I hope it's upside down.","Bold of them to frame this.","My fridge has better art, and it's mostly magnets.","It's like the colours had an argument and nobody won.","Somebody's mum is very proud of this.",`They called it {name}. I'd have called it "oops".`,"The frame's doing a lot of heavy lifting here."],ok:["Not bad. I'd steal it, but only if it was easy.","Solid. Like a good sandwich.","Nice one. Don't tell it I said so.","I'd hang this in my hallway. Not the living room. The hallway.","It's good. Annoyingly good. I had a joke ready."],great:["Okay, that's ridiculous. In a good way.","Pretty sure this one's showing off.","If this were a song, it'd be stuck in my head for a week.","This is the one the gift shop puts on a mug.","I'd frame it, but somebody already did. In gold, no less.","{by} called. They want their reputation back."],low:["This room's a buffet where everything is beige.","Five minutes in here and I already miss the corridor.","Every painting in here looks a bit embarrassed."],high:["Everything's gold in here. I feel underdressed.","This room is all killer, no filler."],busy:["It's like a concert in here, but nobody's singing.","One more elbow and I'm becoming part of the exhibit.","I can see a third of the painting and most of a man's ear."],empty:["Hardly anyone in here. Should I start giving tours?","Is it closing time? Did nobody tell me?","I could do cartwheels in here and nobody would know."],gaps:["Love the empty frames. Very minimalist. Very cheap.","That blank one's my favourite. No notes."],hall:["Big room. Big echo. Big feelings.","I came in looking for the toilets and stayed for the dome."],any:["I'm only here because it was raining.","I've been standing like this for ten minutes so people think I get it."]},naive:{bad:["I like it! Is it supposed to be a boat? I like boats.","Is this one finished? Oh, it's in a frame. So it's finished!","I think I could paint this. Is that a compliment?","The colours are a bit muddy. Maybe it was a muddy day.","My nephew does ones like this! He's six."],ok:["Ooh, pretty! Can you buy these?","How do they get the colours so nice? Do they buy them like that?","This one makes me happy. I don't know why. It just does.","I'd put this one on my phone background.","{name}! Is that a real place?"],great:["Wow. Is it real? Like, real paint?","I didn't know paint could look like that.","Do you think they'd let me touch it? Just a tiny bit?","This is the best one. I've decided. I haven't seen the others.","Whoever did this must be really, really good at colours.","Who's {by}? Are they here today?"],low:["They're all a bit wobbly. Maybe that's the style?","Maybe the good ones are in the next room."],high:["Every single one has a gold frame! Is it real gold?","Is this the famous room? It feels like the famous room."],busy:["So many people! Is somebody famous here?","Everyone's so quiet. Are we allowed to talk?"],empty:["Oh! Am I allowed in here? Hardly anyone else is.","It's so quiet. I'm whispering and I don't know why."],gaps:["Why are some frames empty? Did somebody steal them?","I think the empty ones are still drying."],hall:["Which way is the gift shop? Is there a gift shop?","It's so big! Like a church, but for paintings."],any:["I've never been to a museum before. I keep wanting to clap.","Is it rude to take a photo? I took four."]},grump:{bad:["I paid to get in for this?","My cat could do better. My cat is dead.","No. Just no.",'Somebody looked at this and said "hang it".',"I've had sandwiches with more going on."],ok:["It's alright. Don't tell anyone I said that.","Fine. It's fine. Happy now?","Could be worse. Most of them are.","The frame's nice."],great:["Hmph. Alright. That's actually good.","I hate that I like this.","Fine. This one can stay.","Somebody finally got the colours right. Took them long enough."],low:["I want to leave. I'd like to leave now.","Whole room's rubbish. Where's the exit?","If I wanted to look at mud, I'd have stayed in my garden."],high:["Gold, gold, gold. Show-offs.","Fine. This room's good. I'm still not smiling."],busy:["Too many people. Too many elbows.","Why is everyone standing exactly where I want to stand?","Can't see a thing. Story of my life."],empty:["Nearly empty. Good. People ruin everything.","No queue. First nice thing all day."],gaps:["Half the frames are empty. Do I get half my money back?"],hall:["Why's it round? Rooms should have corners.","My feet hurt and I haven't even started."],any:["In my day paintings were brown and we were grateful.","Don't talk to me. I'm looking."]},gush:{bad:["Aw, it's trying its best! I love it for that.","It's a bit wonky, but so am I!","There's love in this. Not much skill. But so much love!"],ok:["Oh, that's lovely. That's really lovely.","I want to give it a hug. Is that weird?","Look at the colours! Just look at them!","{name}! Even the name is beautiful."],great:["I'm going to cry. I'm actually going to cry.","I could stand here forever. Somebody bring me a chair.","Most beautiful thing I've ever seen. Again.","My heart just did a little flip.","I want to live inside this painting."],low:["Every one of them is special in its own way! So special.","It's like a nursery fridge. I mean that nicely!"],high:["I want to stay here forever. Can I stay here forever?","This whole room! I don't know where to look first!"],busy:["Everyone loves it too! We're all in love together!","It's so nice to see so many people here!"],empty:["All this beauty and nobody to share it with!","I've nearly got it all to myself! Is that allowed?"],gaps:["The empty frames are so hopeful. Something's coming!"],hall:["Isn't it gorgeous? The light! The ceiling!","I've walked round the hall three times. I just love it."],any:["Art just makes everything better, doesn't it?"]},tired:{bad:["Is this the last room? Please say it's the last room.","I'll look at this one longer if it means I can sit down.","Lovely. Very nice. Can we go now?"],ok:["Nice. Is there a caf\xE9?","I like it. I'd like it more from a bench.","Good one. My feet say hello."],great:["Okay, this one's worth standing up for.","Right. I'm awake now.","So good I forgot my feet hurt. Oh. They're back."],low:["I want to leave. I'm going to tell them I want to leave.","I've seen everything in here twice. By accident."],high:["I'd stay all day if there were a bench. There should be a bench."],busy:["All these people and not one free bench.","I'll wait till it gets quieter. Could be days."],empty:["Hardly anyone here. I could have a little nap."],gaps:["The empty frames are the restful ones."],hall:["How many rooms are there? Don't tell me. No, tell me.","I came for the gift shop. I'm told this is not the gift shop."],any:["My friend said this would take an hour. It's been three."]},nan:{bad:["It's lovely, dear. Did you do it at school?","My grandson does ones like this. They go on the fridge.","Very nice. Bit dark. Could do with a lamp."],ok:["Oh, that's nice. That would look lovely over a fireplace.","Reminds me of a holiday we had. It rained the whole time.","Your granddad would have liked this. He liked anything with a frame."],great:["Oh my. That's proper art, that is.","I'd have that in my front room. I'd have to move the clock.","Now that's a painting. Somebody's very clever."],low:["They all look like they were done in a hurry, love.","Well. Everybody starts somewhere."],high:["Ooh, all gold. Somebody's been busy."],busy:["Mind your bags, dear. Lot of people about.","Busy, isn't it? Like the shops before Christmas."],empty:["Nice and quiet. Just how I like it."],gaps:["Shame about the empty ones. Maybe they're being cleaned."],hall:["Ooh, lovely floor. You could eat your dinner off that floor.","I've lost my friend Maureen. Have you seen a Maureen?"],any:["I brought sandwiches. Don't tell the guard."]}},xc=Object.keys(qu),xx=["Margot","Gerald","Priya","Dev","Ines","Walter","June","Tom\xE1s","Bea","Oskar","Ruth","Kofi","Lena","Hugo","Mei","Frank","Ada","Rafael","Nell","Sami","Agnes","Theo","Rosa","Ken"],_x=["Nan","Granny Pat","Nana Jo","Auntie Vi","Grandma Lou"],yx={bad:3,ok:3,great:3,low:3,high:3,busy:1.6,empty:1.6,gaps:1,hall:3,any:1},vx=["bad","bad","ok","great"],Mx=8,Sx=2;function _c(i){let t=i.seed>>>0,e=xc[t%xc.length],n=e==="nan"?_x:xx;return{kind:e,name:n[Math.floor(t/xc.length)%n.length]}}function bx(i,t){let e=["any"],n=t.item,s=t.wing;if(!s)return e.push("hall"),i.hallPeople.length>=4&&e.push("busy"),e;n&&n.d&&e.push(vx[Math.max(0,n.stars)]);let r=s.items.filter(a=>a.d);return r.length>=2&&r.every(a=>a.stars<=1)&&e.push("low"),r.length>=2&&r.every(a=>a.stars===3)&&e.push("high"),s.people.length>=Mx&&e.push("busy"),s.people.length<=Sx&&e.push("empty"),s.items.length-r.length>=s.items.length/2&&e.push("gaps"),e}var wx=(i,t,e)=>i.replace(/\{name\}/g,t?t.p.name:"").replace(/\{room\}/g,e?e.x.name:"").replace(/\{by\}/g,t&&t.p.by||"");function Tx(i,t){let e=qu[_c(t).kind],n=t.item,s=t.wing,r=[];for(let a of bx(i,t))for(let o of e[a]||[])o.includes("{by}")&&!(n&&n.p.by)||o.includes("{name}")&&!(n&&n.p.name)||r.push({key:a,text:wx(o,n,s),wt:yx[a]});return r}function Yu(i,t,e=Math.random){let n=Tx(i,t);if(!n.length)return"";let s=t.heard||(t.heard=[]),r=n.filter(l=>!s.includes(l.text));r.length||(s.length=0,r=n);let a=0;for(let l of r)a+=l.wt;let o=e()*a,c=r[r.length-1];for(let l of r)if(o-=l.wt,o<=0){c=l;break}return s.push(c.text),c.text}var Ex="http://www.w3.org/2000/svg",Oo="#e6dcc4",Zu=["#2b2623","#8a5a2c","#c3c7cd","#d9a520"],Ti=dt.archW/2,ye=i=>String(i).split(/\s+/).filter(Boolean).map(t=>"h3-"+t).join(" ");function Wt(i,t,...e){let n=document.createElement(i);t&&(n.className=ye(t));for(let s of e)s!=null&&n.append(s);return n}function nn(i,t,...e){let n=Wt("button",i,...e);return n.type="button",t&&n.setAttribute("aria-label",t),n}function Rs(i,t){let e=document.createElementNS(Ex,i);for(let n in t)e.setAttribute(n,n==="class"?ye(t[n]):t[n]);return e}var Ax={back:["M15 5l-7 7 7 7"],next:["M9 5l7 7-7 7"],close:["M6 6l12 12M18 6L6 18"],more:["M7 14.5l5-5 5 5"],map:["M9 4.5L3.5 6.5v13L9 17.5l6 2 5.5-2v-13L15 6.5l-6-2z","M9 4.5v13M15 6.5v13"],sndOn:["M4 9.5v5h3.2l4.8 4v-13l-4.8 4H4z","M15.6 9.2a4 4 0 010 5.6M18.2 6.6a7.6 7.6 0 010 10.8"],sndOff:["M4 9.5v5h3.2l4.8 4v-13l-4.8 4H4z","M16.2 9.6l4.8 4.8M21 9.6l-4.8 4.8"],stepBack:["M12 5v14M6 13l6 6 6-6"],turn:["M7 19.5v-9a5 5 0 0110 0V17","M13.2 13.4L17 17.2l3.8-3.8"],arch:["M6.5 20V11a5.5 5.5 0 0111 0v9"]};function Xn(i,t){let e=Rs("svg",{viewBox:"0 0 24 24",class:"ic"+(t?" "+t:""),"aria-hidden":"true"});for(let n of Ax[i])e.append(Rs("path",{d:n}));return e}var yc=i=>(i.first?i.when:i.who||i.when)||"",Rx=i=>i.d?i.p.by?"Inspired by "+i.p.by:"Painted by you":"Not painted yet",Cx=i=>new Date(i).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),Ix=()=>{try{return window.matchMedia("(pointer: coarse)").matches}catch{return!0}},Bo=class{constructor(t,e){this.root=t,this.app=e,this.plan=null,this.ctx=null,this.open="",this.quick=null,this.hintOn=!1,this.tt=0,this.ht=0,this.capKey="",this.make()}make(){let{nav:t}=this.app,e=()=>this.app.sound.tick(),n=(r,a,o)=>(r.addEventListener("click",c=>{c.stopPropagation(),o||e(),a(c)}),r);this.veil=Wt("div","veil"),this.backBtn=n(nn("ib","Back",Xn("back")),()=>this.goBack()),this.placeDot=Wt("i","dot"),this.placeName=Wt("b","","Your hall"),this.place=n(nn("place","Rooms",this.placeDot,this.placeName),()=>this.show("rooms")),this.top=Wt("div","top",this.backBtn,this.place,Wt("span","grow")),this.toastEl=Wt("div","toast"),this.toastEl.setAttribute("role","status"),this.hint=Wt("div","hint","Drag to look around. "+(Ix()?"Tap":"Click")+" where you want to go."),this.capTitle=Wt("b"),this.capSub=Wt("small"),this.capMore=Xn("more","more"),this.capMid=n(nn("mid","",Wt("span","txt",this.capTitle,this.capSub),this.capMore),()=>this.capTap()),this.capGo=n(nn("go","","Go in"),()=>{let r=this.ctx&&this.ctx.bay;r&&r.wing&&t.toRoom(r.wing.id)}),this.capPrev=n(nn("arrow","Previous",Xn("back")),()=>this.capStep(-1)),this.capNext=n(nn("arrow","Next",Xn("next")),()=>this.capStep(1)),this.cap=Wt("div","cap",this.capPrev,this.capMid,this.capGo,this.capNext),this.padBack=n(nn("pad","",Xn("stepBack"),Wt("span","","Step back")),()=>t.stepBack(),!0),this.padMap=n(nn("pad","",Xn("map"),Wt("span","","Rooms")),()=>this.show("rooms")),this.padTurn=n(nn("pad","",Xn("turn"),Wt("span","","Turn around")),()=>t.turn(Math.PI),!0),this.foot=Wt("div","foot",this.cap,Wt("div","pads",this.padBack,this.padMap,this.padTurn)),this.qBody=Wt("div","qbody"),this.qv=Wt("div","quick",n(nn("x","Close",Xn("close")),()=>this.closeQuick()),this.qBody),this.scrim=Wt("div","scrim"),this.scrim.addEventListener("click",()=>{this.open&&this.hide()});let s=(r,a)=>{let o=Wt("div","body"),c=n(nn("x","Close",Xn("close")),()=>this.hide()),l=Wt("div","sheet "+r,Wt("header","",Wt("h2","",a),c),o);return l.setAttribute("role","dialog"),l.setAttribute("aria-label",a),{s:l,body:o,x:c}};this.rooms=s("rooms","Rooms"),this.bubName=Wt("b"),this.bubText=Wt("span"),this.bub=Wt("div","bub",this.bubName,this.bubText),this.bub.setAttribute("role","status"),this.talker=null,this.root.append(this.veil,this.top,this.toastEl,this.hint,this.bub,this.foot,this.qv,this.scrim,this.rooms.s)}setPlan(t){this.plan=t,this.capKey="",this.hush(),this.quick&&this.closeQuick(!1)}toast(t){let e=this.toastEl;e.textContent=t,e.classList.add(ye("on")),clearTimeout(this.tt),this.tt=setTimeout(()=>e.classList.remove(ye("on")),2e3)}chat(t){let e=this.plan;if(!e||!t)return;let n=Yu(e,t);if(!n)return;this.app.sound.tick(),this.quick&&this.closeQuick(!1),this.hintStop(),this.bubName.textContent=_c(t).name,this.bubText.textContent=n,this.talker=t;let s=this.bub;s.classList.remove(ye("on")),s.offsetWidth,s.classList.add(ye("on")),this.placeBub(),clearTimeout(this.bt),this.bt=setTimeout(()=>this.hush(),3200+n.length*45)}hush(){clearTimeout(this.bt),this.talker=null,this.bub.classList.remove(ye("on"))}placeBub(){let t=this.talker;if(!t)return;let e=this.app.project(t.x,1.95,t.z);if(!e){this.hush();return}let n=this.bub,s=this.root.clientWidth||window.innerWidth,r=Math.min(n.offsetWidth/2,s/2-10),a=Math.max(10+r,Math.min(s-10-r,e.x));n.style.left=a+"px",n.style.top=Math.max(n.offsetHeight+70,e.y)+"px",n.style.setProperty("--tail",e.x-a+"px")}fade(t){this.veil.classList.toggle(ye("on"),!!t)}used(t){t==="walk"&&this.hintOn&&this.hintStop()}hintStart(){this.hintOn=!0,this.hint.classList.add(ye("on")),clearTimeout(this.ht),this.ht=setTimeout(()=>this.hintStop(),12e3)}hintStop(){this.hintOn=!1,this.hint.classList.remove(ye("on")),clearTimeout(this.ht)}reset(){this.quick&&this.closeQuick(!1),this.open&&(this[this.open].s.classList.remove(ye("on")),this.scrim.classList.remove(ye("on")),this.top.inert=this.foot.inert=!1,this.open=""),this.hintStop(),this.fade(!1),this.hush(),this.toastEl.classList.remove(ye("on")),this.app.nav.locked=!1}goBack(){let t=this.ctx;if(this.quick){this.closeQuick();return}t&&t.wing?this.app.nav.toHall():this.app.leave()}layout(){let t=this.quick?this.qv:this.foot,e=getComputedStyle(t),n=this.top.offsetTop+this.top.offsetHeight+8,s=t.offsetHeight+(parseFloat(e.bottom)||0)+8;this.app.nav.inset={top:n,bottom:s}}setCtx(t){this.ctx=t;let e=t.wing;this.placeName.textContent=e?e.x.name:"Your hall",this.placeDot.style.background=e?e.color:Oo,this.backBtn.setAttribute("aria-label",e?"Back to the hall":"Back to the Gallery"),this.padBack.classList.toggle(ye("off"),!t.canBack),this.padBack.setAttribute("aria-disabled",t.canBack?"false":"true"),this.caption(t),this.quick&&!t.walking&&t.item!==this.quick&&this.closeQuick(!1)}caption(t){let e="hall",n="Your hall",s="";if(t.item)e="pic",n=t.item.p.name,s=Rx(t.item);else if(t.wing)e="room",n=t.wing.x.name,s=yc(t.wing.x);else if(t.walking){this.cap.classList.add(ye("moving"));return}else t.bay&&t.bay.kind==="wing"?(e="arch",n=t.bay.wing.x.name,s=yc(t.bay.wing.x)):t.bay&&t.bay.kind==="rope"?(e="note",n="Coming soon"):t.bay&&t.bay.kind==="entry"&&(e="note",n="Way out",s="Back to the Gallery");this.cap.classList.remove(ye("moving"));let r=e+"|"+n+"|"+s;if(r===this.capKey)return;this.capKey=r,this.cap.dataset.mode=e,this.capTitle.textContent=n,this.capSub.textContent=s,this.capSub.hidden=!s;let a=e==="pic"||e==="room";this.capPrev.setAttribute("aria-label",a?"The picture before":"Turn to the arch on the left"),this.capNext.setAttribute("aria-label",a?"The next picture":"Turn to the arch on the right"),this.capMid.setAttribute("aria-label",e==="pic"?"About "+n:e==="arch"?"Go in to "+n:n)}capTap(){let t=this.ctx;t&&(t.item?this.openQuick(t.item):!t.wing&&t.bay&&t.bay.wing&&this.app.nav.toRoom(t.bay.wing.id))}capStep(t){let e=this.ctx,n=this.app.nav;e&&(e.wing||e.item||n.walk&&n.walk.item)?n.tourStep(t):n.faceBay(-t)}openQuick(t){if(!t)return;let e=t.p,n=this.qBody,s=Wt("div","tiers");if(n.replaceChildren(Wt("h2","",e.name)),t.d){e.by&&n.append(Wt("p","","Inspired by "+e.by+(e.year?", "+String(e.year).replace(/^c\.\s*/,""):""))),n.append(Wt("p","you","Painted by you \xB7 "+Cx(t.d.at))),ic.forEach(([,o,c],l)=>{let h=Wt("i");h.style.background=Zu[l+1],s.append(Wt("span","tier"+(t.stars===l+1?" on":""),h,c+" "+o+"%"))});let r=nn("btn","","Repaint"),a=nn("btn gold","","Share");r.addEventListener("click",o=>{o.stopPropagation(),this.app.repaint(t.src)}),a.addEventListener("click",o=>{o.stopPropagation(),this.app.share(t.src)}),n.append(s,Wt("div","row",r,a))}else{let r=nn("btn gold","","Paint it");r.addEventListener("click",a=>{a.stopPropagation(),this.app.paint(t.src)}),n.append(Wt("p","","Not painted yet"),Wt("div","row",r))}this.quick=t,this.app.quick(t.src),this.qv.classList.add(ye("on")),this.foot.classList.add(ye("away")),this.hintStop(),this.layout(),this.app.nav.toItem(t)}closeQuick(t=!0){let e=this.quick;if(!e)return;this.quick=null,this.app.quick(null),this.qv.classList.remove(ye("on")),this.foot.classList.remove(ye("away")),this.layout();let n=this.app.nav;t&&!n.walk&&n.ctx.item===e&&n.toItem(e)}tapped(){return this.talker&&this.hush(),this.quick?(this.closeQuick(),!0):!1}show(t){this.quick&&this.closeQuick(!1),this.open&&this[this.open].s.classList.remove(ye("on")),this.fillRooms(),this.open=t,this.scrim.classList.add(ye("on")),this[t].s.classList.add(ye("on")),this[t].body.scrollTop=0,this.top.inert=this.foot.inert=!0,this.app.nav.locked=!0,this.hintStop();try{this[t].x.focus({preventScroll:!0})}catch{}}hide(){if(!this.open)return;this[this.open].s.classList.remove(ye("on")),this.scrim.classList.remove(ye("on")),this.top.inert=this.foot.inert=!1,this.open="",this.app.nav.locked=!1}key(t){return t.metaKey||t.ctrlKey||t.altKey?!1:t.key==="Escape"?this.open?(this.hide(),!0):this.quick?(this.closeQuick(),!0):(this.goBack(),!0):t.key==="m"||t.key==="M"?(this.open==="rooms"?this.hide():this.open||this.show("rooms"),!0):!1}fillRooms(){let t=this.plan,e=this.ctx||{},n=this.app.nav,s=e.wing?e.wing.id:"hall",r=S=>()=>{this.app.sound.tick(),this.hide(),S()},a=1/0,o=-1/0,c=1/0,l=-1/0,h=(S,R)=>R.map(([C,I])=>{let F=re(S,C,0,I);return a=Math.min(a,F[0]),o=Math.max(o,F[0]),c=Math.min(c,F[2]),l=Math.max(l,F[2]),F[0].toFixed(2)+","+F[2].toFixed(2)}).join(" "),u=Rs("svg",{class:"map",role:"img","aria-label":"A plan of your hall"}),d=(S,R,C,I,F)=>{let z=Rs("polygon",{points:S,class:R});return C&&(z.style.fill=C),I&&(z.addEventListener("click",I),z.setAttribute("role","button"),z.setAttribute("aria-label",F)),u.append(z),z},f=S=>[[-Ti,t.R-.3],[-Ti,S],[Ti,S],[Ti,t.R-.3]];d(h(t.rope.psi,f(t.R+3.4)),"soon","",()=>this.toast("Coming soon"),"Coming soon"),d(h(t.entry.psi,f(t.R+dt.vest)),"stone",Oo);for(let S of t.wings){let R=[[-Ti,t.R-.3],[-Ti,S.r0],[-S.hw,S.r0],[-S.hw,S.r1],[S.hw,S.r1],[S.hw,S.r0],[Ti,S.r0],[Ti,t.R-.3]];d(h(S.psi,R),"room"+(s===S.id?" here":""),S.color,r(()=>n.toRoom(S.id)),S.x.name)}let g=[];for(let S=0;S<t.N;S++){let R=(S+.5)*t.step;g.push((-Math.sin(R)*t.Rc).toFixed(2)+","+(-Math.cos(R)*t.Rc).toFixed(2))}d(g.join(" "),"stone"+(s==="hall"?" here":""),Oo,r(()=>n.toView()),"Your hall");let x=Math.max(o-a,l-c),p=Math.max(.5,x*.019),m=Math.max(2.2,x*.085),v=n.yaw,M=S=>(n.x-Math.sin(v+S)*m).toFixed(2)+","+(n.z-Math.cos(v+S)*m).toFixed(2);u.append(Rs("polygon",{points:n.x.toFixed(2)+","+n.z.toFixed(2)+" "+M(.42)+" "+M(-.42),class:"cone"})),u.append(Rs("circle",{cx:n.x.toFixed(2),cy:n.z.toFixed(2),r:p.toFixed(2),class:"me"}));let w=x*.045+.6;u.setAttribute("viewBox",[a-w,c-w,o-a+2*w,l-c+2*w].map(S=>S.toFixed(2)).join(" "));let T=(S,R,C,I,F,z)=>{let P=nn("rrow "+S,"",R,Wt("span","t",Wt("b","",C),I?Wt("small","",I):null),z?Wt("span","pill","You are here"):null);return F?P.addEventListener("click",F):P.setAttribute("aria-disabled","true"),P},E=Wt("div","rlist"),_=Wt("span","tile",Xn("arch"));_.style.background=Oo,E.append(T(s==="hall"?"here":"",_,"Your hall","",r(()=>n.toView()),s==="hall"));for(let S of t.wings){let R=Wt("span","tile"),C=S.hero;R.style.background=S.color;let I=C&&C.d?this.app.thumb(C):null;I?(I.className=ye("cover"),I.style.outlineColor=Zu[Math.max(0,C.stars)],R.append(I)):R.append(Wt("i","cover")),E.append(T(s===S.id?"here":"",R,S.x.name,yc(S.x),r(()=>n.toRoom(S.id)),s===S.id))}E.append(T("soon",Wt("span","tile blank"),"Coming soon","",null,!1)),this.rooms.body.replaceChildren(u,E)}};var Px=(i,t,e)=>Math.max(t,Math.min(e,i));function Lx(i,t,e,n){let s=i.sampleRate,r=Math.floor(s*t),a=Math.floor(s*e),o=i.createBuffer(2,r,s);for(let c=0;c<2;c++){let l=o.getChannelData(c),h=0;for(let u=a;u<r;u++){let d=(u-a)/(r-a),f=1-n*d;h+=(Math.random()*2-1-h)*Math.max(.03,.55*f*f),l[u]=h*Math.exp(-6.9*d)}}return o}function Nx(i,t){let e=Math.floor(i.sampleRate*t),n=i.createBuffer(1,e,i.sampleRate),s=n.getChannelData(0);for(let r=0;r<e;r++)s[r]=Math.random()*2-1;return n}function Dx(i,t){let e=i.sampleRate,n=Math.floor(e*t),s=Math.floor(e*.4),r=new Float32Array(n+s),a=0;for(let l=0;l<n+s;l++)a=(a+.02*(Math.random()*2-1))/1.02,r[l]=a*3.5;let o=i.createBuffer(1,n,e),c=o.getChannelData(0);for(let l=0;l<n;l++)c[l]=l<s?r[l]*(l/s)+r[n+l]*(1-l/s):r[l];return o}var ko=class{constructor(t=!0){this.on=!!t,this.ctx=null,this.side=1,this.space="hall",this.last=0}start(t){if(this.ctx)return this.wake(),!0;try{let e=window.AudioContext||window.webkitAudioContext;if(!t&&!e)return!1;this.ctx=t||new e,this.test=!!t,this.wire()}catch{return this.ctx=null,!1}return this.wake(),!0}wake(){let t=this.ctx;if(t&&t.state==="suspended"&&t.resume)try{let e=t.resume();e&&e.catch&&e.catch(()=>{})}catch{}}rest(){let t=this.ctx;if(t&&t.state==="running"&&t.suspend)try{let e=t.suspend();e&&e.catch&&e.catch(()=>{})}catch{}}wire(){let t=this.ctx,e=this.out=t.createGain();e.gain.value=this.on?.9:0;let n=t.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=12,n.ratio.value=3,n.attack.value=.004,n.release.value=.22,e.connect(n),n.connect(t.destination);let s=this.bus=t.createGain();s.connect(e);let r=(l,h,u,d)=>{let f=t.createGain(),g=t.createConvolver(),x=t.createGain();return g.buffer=Lx(t,l,h,u),f.gain.value=0,x.gain.value=d,s.connect(f),f.connect(g),g.connect(x),x.connect(e),f};this.sendHall=r(2.8,.014,.72,.9),this.sendRoom=r(1.15,.006,.8,.8),this.noise=Nx(t,1.5);let a=t.createBufferSource(),o=t.createBiquadFilter(),c=this.tone=t.createGain();a.buffer=Dx(t,4),a.loop=!0,o.type="lowpass",o.frequency.value=240,c.gain.value=.028,a.connect(o),o.connect(c),c.connect(e),a.start(),this.setSpace(this.space,!0)}get live(){return!!this.ctx&&this.on&&(this.test||this.ctx.state==="running")}setOn(t){if(this.on=!!t,this.on&&!this.ctx){this.start();return}if(!this.ctx)return;let e=this.ctx.currentTime;this.out.gain.cancelScheduledValues(e),this.out.gain.setTargetAtTime(this.on?.9:0,e,.04),this.on&&this.wake()}setSpace(t,e){if(this.space=t,!this.ctx)return;let n=this.ctx.currentTime,s=e?.001:.3,r=t==="hall";this.sendHall.gain.setTargetAtTime(r?.5:.07,n,s),this.sendRoom.gain.setTargetAtTime(r?0:.42,n,s)}step(t=3,e="stone",n){if(!this.live)return;let s=this.ctx,r=n??s.currentTime+.004,a=e==="oak",o=Px(.45+t*.12,.5,1)*(.84+Math.random()*.32),c=.94+Math.random()*.12;this.side=-this.side;let l=this.bus;if(s.createStereoPanner){let x=s.createStereoPanner();x.pan.value=this.side*.14,x.connect(this.bus),l=x}let h=(x,p,m,v,M,w)=>{let T=s.createOscillator(),E=s.createGain();T.type=x,T.frequency.setValueAtTime(p*c,r),T.frequency.exponentialRampToValueAtTime(m*c,r+w*.8),E.gain.setValueAtTime(1e-4,r),E.gain.linearRampToValueAtTime(v*o,r+M),E.gain.exponentialRampToValueAtTime(1e-4,r+w),T.connect(E),E.connect(l),T.start(r),T.stop(r+w+.02)};a?(h("sine",150,84,.2,.005,.12),h("triangle",310,250,.075,.003,.05)):(h("sine",190,112,.17,.004,.09),h("triangle",450,380,.07,.002,.035));let u=s.createBufferSource(),d=s.createBiquadFilter(),f=s.createGain(),g=a?.08:.055;u.buffer=this.noise,u.loop=!0,d.type="bandpass",d.frequency.value=(a?720:1900)*c,d.Q.value=a?1.2:.8,f.gain.setValueAtTime(1e-4,r),f.gain.linearRampToValueAtTime((a?.085:.06)*o,r+.003),f.gain.exponentialRampToValueAtTime(1e-4,r+g),u.connect(d),d.connect(f),f.connect(l),u.start(r,Math.random()*1.2),u.stop(r+g+.02)}chime(t){if(!this.live)return;let e=this.ctx,n=t??e.currentTime+.02;if(t==null&&n-this.last<1.2)return;this.last=n;let s=(r,a,o)=>{for(let[c,l]of[[1,1],[2,.22],[3,.05]]){let h=e.createOscillator(),u=e.createGain();h.type="sine",h.frequency.value=r*c,u.gain.setValueAtTime(1e-4,a),u.gain.linearRampToValueAtTime(o*l,a+.009),u.gain.exponentialRampToValueAtTime(1e-4,a+1.5/c),h.connect(u),u.connect(this.bus),h.start(a),h.stop(a+1.6/c)}};s(659.25,n,.05),s(987.77,n+.1,.04)}tick(t){if(!this.live)return;let e=this.ctx,n=t??e.currentTime+.002,s=e.createOscillator(),r=e.createGain();s.type="sine",s.frequency.setValueAtTime(1150,n),s.frequency.exponentialRampToValueAtTime(860,n+.04),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.035,n+.004),r.gain.exponentialRampToValueAtTime(1e-4,n+.05),s.connect(r),r.connect(this.out),s.start(n),s.stop(n+.07)}};var Ju=[{ratio:1,mirror:!0},{ratio:.85,mirror:!0},{ratio:.72,mirror:!0},{ratio:.72,mirror:!1},{ratio:.6,mirror:!1}],Ux=30*6e4,Ku=256,Fx=900,$=null;function TS(){try{let i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}}var $u=(i,t)=>i.src+"|"+i.d.at+"|"+i.d.avg+"|"+t,Ar=new Map;function Qu(i,t){let e=$u(i,t),n=Ar.get(e);return n||(n=Promise.resolve().then(()=>$.o.draw(i.p,i.d,t)).then(s=>(Ar.set(e,s),s)),n.catch(()=>Ar.delete(e)),Ar.set(e,n)),Promise.resolve(n)}var ju=(i,t)=>{let e=Ar.get($u(i,t));return e&&!(e instanceof Promise)?e:null};function Ox(i,t){let e=new Set,n=[];for(let p of[...i.items.filter(m=>m.hero),...i.items])p.d&&!e.has(p.src)&&(e.add(p.src),n.push(p));let s=Math.max(1,n.length),r=Math.ceil(Math.sqrt(s)),a=6,o=Math.max(64,Math.min(Ku,Math.floor(Math.min(2048,t)/r)-2*a)),c=o+2*a,l=Math.ceil(s/r),h=r*c,u=l*c,d=document.createElement("canvas");d.width=h,d.height=u;let f=d.getContext("2d");f.fillStyle="#3a332c",f.fillRect(0,0,h,u);let g={},x=[];return n.forEach((p,m)=>{let v=p.w/p.h,M=v>=1?o:Math.round(o*v),w=v>=1?Math.round(o/v):o,T=m%r*c+a,E=Math.floor(m/r)*c+a;g[p.src]=[(T+.5)/h,(E+.5)/u,(T+M-.5)/h,(E+w-.5)/u],x.push({it:p,cx:T,cy:E,w:M,h:w})}),{cv:d,x:f,rects:g,cells:x,long:o}}function Bx(i,t){let e=$.gen,n=0,s=0,r=(h,u)=>{i.x.drawImage(u,h.cx-3,h.cy-3,h.w+6,h.h+6),i.x.drawImage(u,h.cx,h.cy,h.w,h.h)},a=h=>{let u=performance.now();!h&&u-n<400||(n=u,t.needsUpdate=!0,$.world.dirty=!0)},o=[];for(let h of i.cells){let u=ju(h.it,i.long);u?r(h,u):o.push(h)}if(a(!0),!o.length)return;s=o.length;let c=0,l=()=>{if(c>=o.length||$.gen!==e)return;let h=o[c++];Qu(h.it,i.long).then(u=>{$.gen===e&&r(h,u)},()=>{}).then(()=>{$.gen===e&&(s--,a(s===0),l())})};for(let h=0;h<3;h++)l()}function kx(i){if(!i||!i.d)return null;let t=ju(i,$.atlasLong);if(!t)return null;let e=document.createElement("canvas");return e.width=t.width,e.height=t.height,e.getContext("2d").drawImage(t,0,0),e}var zx=i=>i.open.join(",")+"#"+Object.keys(i.done).sort().map(t=>t+":"+i.done[t].avg+":"+i.done[t].at).join(",")+"#"+JSON.stringify(i.order||{})+JSON.stringify(i.deco||{});function Gx(i){let t=$.shown&&$.plan?(()=>{try{let r=$.nav.bookmark();return delete r.item,r}catch{return null}})():null,e=xu(i.exhibits,{open:i.open,done:i.done,order:i.order,deco:i.deco});$.gen++;let n=Ox(e,$.world.maxTex),s=br(n.cv,1);$.atlasLong=n.long,$.world.forget(),$.world.setAtlas(s,{rects:n.rects}),$.world.build(e),$.plan=e,$.nav.setPlan(e),$.ui.setPlan(e),Bx(n,s),t&&($.nav.restore(t),$.nav.update(0))}var Yi=new W;function Hx(i,t,e){let n=$.world.camera,s=$.canvas;if(n.updateMatrixWorld(),Yi.set(i,t,e).project(n),Yi.z>1||Yi.z<-1||Math.abs(Yi.x)>1.05||Math.abs(Yi.y)>1.05)return null;let r=s.clientWidth||window.innerWidth,a=s.clientHeight||window.innerHeight;return{x:(Yi.x+1)/2*r,y:(1-Yi.y)/2*a}}function Vx(i){let t=document.createElement("div");t.id="hall3d";let e=document.createElement("canvas");e.className="h3view";let n=document.createElement("div");n.className="h3ui",t.append(e,n);let s=document.getElementById("app");document.body.insertBefore(t,s||null),$={root:t,canvas:e,o:i,gen:0,sig:"",mark:null,raf:0,shown:!1,plan:null,atlasLong:Ku};let r=$.world=new Uo(e,{hi:g=>Qu(g,Fx)}),a=$.sound=new ko(!!i.sound),o=!0;$.quiet=g=>{o=g};let c=$.nav=new Fo(r,{ctx:g=>$.ui&&$.ui.setCtx(g),toast:g=>$.ui&&$.ui.toast(g),quick:g=>$.ui&&$.ui.openQuick(g),chat:g=>$.ui&&$.ui.chat(g),fade:g=>$.ui&&$.ui.fade(g),step:(g,x)=>a.step(g,x),enter:(g,x,p)=>{a.setSpace(x?"room":"hall"),x&&p!==""&&!o&&a.chime(),$.o.room&&$.o.room(x?x.id:null)},used:g=>$.ui&&$.ui.used(g),tap:()=>!!$.ui&&$.ui.tapped(),leave:()=>$.o.leave()});$.ui=new Bo(n,{nav:c,sound:a,get plan(){return $.plan},project:Hx,thumb:kx,leave:()=>$.o.leave(),paint:g=>$.o.paint(g),repaint:g=>$.o.repaint(g),share:g=>$.o.share(g),quick:g=>$.o.quick&&$.o.quick(g)}),c.attach(e);let l="";$.fit=()=>{if(!$.shown)return;let g=e.clientWidth||window.innerWidth,x=e.clientHeight||window.innerHeight,p=window.devicePixelRatio||1,m=g+"x"+x+"@"+p;m!==l&&(l=m,r.resize(g,x,p),c.resize(g,x),$.ui.layout(),c.update(0),r.render())},window.addEventListener("resize",$.fit),window.ResizeObserver&&new ResizeObserver($.fit).observe(e),window.addEventListener("keydown",g=>{if(!$.shown)return;let x=g.target;x&&(x.tagName==="INPUT"||x.tagName==="TEXTAREA")||($.ui.key(g)||c.key(g))&&g.preventDefault()}),t.addEventListener("pointerup",()=>{a.on&&a.start()},!0),document.addEventListener("visibilitychange",()=>{$.shown&&(document.hidden?a.rest():(a.wake(),$.lastT=0,r.dirty=!0))}),e.addEventListener("webglcontextrestored",()=>{r.dirty=!0});let h=0,u=0,d=[];$.lastT=0;let f=g=>{if($.raf=0,!$.shown)return;let x=$.lastT?(g-$.lastT)/1e3:.016;$.lastT=g;let p=c.update(Math.min(x,.1));if(r.dirty&&r.render(),$.ui.talker&&$.ui.placeBub(),p&&h<Ju.length-1){if(x<.4&&d.push(x),d.length>=30){let m=d.sort((v,M)=>v-M)[15];d=[],u=m>.024?u+1:0,u>=2&&(u=0,h++,r.setQuality(Ju[h]),r.dirty=!0)}}else p||(d=[]);$.raf=requestAnimationFrame(f)};$.loop=()=>{$.raf||($.lastT=0,$.raf=requestAnimationFrame(f))},window.__hall={get world(){return $.world},get nav(){return $.nav},get ui(){return $.ui},get plan(){return $.plan},stats:()=>$.world.stats()}}function ES(i){$||Vx(i),$.o=i,$.sound.on=!!i.sound,$.sound.out&&$.sound.setOn(!!i.sound);let t=zx(i),e=!$.plan,n=!$.shown;t!==$.sig&&($.sig=t,Gx(i));let s=i.focus&&$.plan.items.find(a=>a.id===i.focus);if(!n){s&&$.nav.toItem(s);return}$.shown=!0,$.root.hidden=!1,document.body.classList.add("h3on"),$.quiet(!0),$.fit();let r=$.mark&&Date.now()-$.mark.at<Ux?$.mark.b:null;if(r)$.nav.restore(r),$.ui.reset(),s&&$.nav.toItem(s);else if(s){let a=$.plan;$.ui.reset(),$.nav.jump(a.start.x,a.start.z,a.start.yaw,0),$.nav.toItem(s)}else{let a=$.plan;$.ui.reset(),$.nav.jump(a.start.x,a.start.z,a.start.yaw,0);let o=$.nav.viewSpot();$.nav.goTo(o.x,o.z,{yaw:o.yaw,done:()=>{$.o.hint&&$.ui.hintStart()}})}$.nav.update(0),$.world.render(),$.quiet(!1),$.loop(),e&&(document.documentElement.dataset.hall3d="1")}function AS(){if(!(!$||!$.shown)){try{$.mark={b:$.nav.bookmark(),at:Date.now()}}catch{$.mark=null}$.shown=!1,$.ui.reset(),$.root.hidden=!0,document.body.classList.remove("h3on"),$.raf&&cancelAnimationFrame($.raf),$.raf=0,$.sound.rest()}}export{AS as closeHall,TS as hallOk,ES as openHall};
