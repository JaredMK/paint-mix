var Nu=0,Ic=1,Du=2;var Jr=1,Uu=2,ar=3,hs=0,wn=1,Jn=2,Ts=0,lr=1,Pc=2,Lc=3,Nc=4,Ia=5;var Hi=100,Ou=101,Fu=102,ku=103,Bu=104,$r=200,Es=201,zu=202,Gu=203,Dc=204,Uc=205,Hu=206,Vu=207,Kr=208,Wu=209,Xu=210,qu=211,Yu=212,Zu=213,Ju=214,ta=0,ea=1,na=2,Ks=3,ia=4,sa=5,ra=6,oa=7,Oc=0,$u=1,Ku=2,Si=0,Fc=1,kc=2,Bc=3,zc=4,Gc=5,Hc=6,Vc=7;var Wc=300,As=301,cr=302,Pa=303,La=304,js=1e3,_i=1001,aa=1002,sn=1003,ju=1004;var jr=1005;var cn=1006,Na=1007;var ri=1008;var Hn=1009,Xc=1010,qc=1011,hr=1012,Da=1013,oi=1014,ai=1015,li=1016,Ua=1017,Oa=1018,Rs=1020,Yc=35902,Zc=35899,Jc=1021,$c=1022,ci=1023,zi=1026,Vi=1027,Kc=1028,Fa=1029,us=1030,ka=1031;var Ba=1033,Qr=33776,to=33777,eo=33778,no=33779,za=35840,Ga=35841,Ha=35842,Va=35843,Wa=36196,Xa=37492,qa=37496,Ya=37488,Za=37489,io=37490,Ja=37491,$a=37808,Ka=37809,ja=37810,Qa=37811,tl=37812,el=37813,nl=37814,il=37815,sl=37816,rl=37817,ol=37818,al=37819,ll=37820,cl=37821,hl=36492,ul=36494,fl=36495,dl=36283,pl=36284,so=36285,ml=36286;var Lr=2300,la=2301,jo=2302,Sc=2303,wc=2400,Tc=2401,Ec=2402;var Qu=3200;var gl=0,t0=1,hi="",mn="srgb",Nr="srgb-linear",Dr="linear",Ie="srgb";var Qo=7680;var e0=519,n0=512,i0=513,s0=514,jc=515,r0=516,o0=517,Qc=518,th=519,a0=35044;var eh="300 es",qn=2e3,Ur=2001;function zd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function l0(){let i=Or("canvas");return i.style.display="block",i}var hu={},Qs=null;function nh(...i){let t="THREE."+i.shift();Qs?Qs("log",t,...i):console.log(t,...i)}function c0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ae(...i){i=c0(i);let t="THREE."+i.shift();if(Qs)Qs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function le(...i){i=c0(i);let t="THREE."+i.shift();if(Qs)Qs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Pr(...i){let t=i.join(" ");t in hu||(hu[t]=!0,ae(...i))}function h0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var u0={[ta]:ta,[na]:ra,[ia]:ia,[Ks]:sa,[ea]:ea,[ra]:na,[oa]:oa,[sa]:Ks},Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nc=Math.PI/180,ca=180/Math.PI;function ro(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function Me(i,t,e){return Math.max(t,Math.min(e,i))}function Hd(i,t){return(i%t+t)%t}function ic(i,t,e){return(1-e)*i+e*t}function f0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ih(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vd(i,t){if(t.constructor===Float32Array)return i;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Wd(i,t){if(t.constructor===Float32Array)return i;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ve=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let c=n[s+0],a=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(u!==y||c!==f||a!==d||h!==g){let m=c*f+a*d+h*g+u*y;m<0&&(f=-f,d=-d,g=-g,y=-y,m=-m);let p=1-l;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);p=Math.sin(p*_)/M,l=Math.sin(l*_)/M,c=c*p+f*l,a=a*p+d*l,h=h*p+g*l,u=u*p+y*l}else{c=c*p+f*l,a=a*p+d*l,h=h*p+g*l,u=u*p+y*l;let _=1/Math.sqrt(c*c+a*a+h*h+u*u);c*=_,a*=_,h*=_,u*=_}}t[e]=c,t[e+1]=a,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],c=n[s+1],a=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=l*g+h*u+c*d-a*f,t[e+1]=c*g+h*f+a*u-l*d,t[e+2]=a*g+h*d+l*f-c*u,t[e+3]=h*g-l*u-c*f-a*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,c=Math.sin,a=l(n/2),h=l(s/2),u=l(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+a*d*g,this._y=a*d*u-f*h*g,this._z=a*h*g+f*d*u,this._w=a*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+a*d*g,this._y=a*d*u-f*h*g,this._z=a*h*g-f*d*u,this._w=a*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-a*d*g,this._y=a*d*u+f*h*g,this._z=a*h*g+f*d*u,this._w=a*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-a*d*g,this._y=a*d*u+f*h*g,this._z=a*h*g-f*d*u,this._w=a*h*u+f*d*g;break;case"YZX":this._x=f*h*u+a*d*g,this._y=a*d*u+f*h*g,this._z=a*h*g-f*d*u,this._w=a*h*u-f*d*g;break;case"XZY":this._x=f*h*u-a*d*g,this._y=a*d*u-f*h*g,this._z=a*h*g+f*d*u,this._w=a*h*u+f*d*g;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],c=e[9],a=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-a)*d,this._z=(o-s)*d}else if(n>l&&n>u){let d=2*Math.sqrt(1+n-l-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+a)/d}else if(l>u){let d=2*Math.sqrt(1+l-n-u);this._w=(r-a)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-l);this._w=(o-s)/d,this._x=(r+a)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,c=e._y,a=e._z,h=e._w;return this._x=n*h+o*l+s*a-r*c,this._y=s*h+o*c+r*l-n*a,this._z=r*h+o*a+n*c-s*l,this._w=o*h-n*l-s*c-r*a,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let c=1-e;if(l<.9995){let a=Math.acos(l),h=Math.sin(a);c=Math.sin(c*a)/h,e=Math.sin(e*a)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,c=t.w,a=2*(o*s-l*n),h=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+c*a+o*u-l*h,this.y=n+c*h+l*a-r*u,this.z=s+c*u+r*h-o*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*o-n*c,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sc.copy(this).projectOnVector(t),this.sub(sc)}reflect(t){return this.sub(sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sc=new Z,uu=new Yn,ce=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,c,a){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,c,a)}set(t,e,n,s,r,o,l,c,a){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],c=n[6],a=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],_=s[1],M=s[4],v=s[7],b=s[2],w=s[5],x=s[8];return r[0]=o*y+l*_+c*b,r[3]=o*m+l*M+c*w,r[6]=o*p+l*v+c*x,r[1]=a*y+h*_+u*b,r[4]=a*m+h*M+u*w,r[7]=a*p+h*v+u*x,r[2]=f*y+d*_+g*b,r[5]=f*m+d*M+g*w,r[8]=f*p+d*v+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],h=t[8];return e*o*h-e*l*a-n*r*h+n*l*c+s*r*a-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],h=t[8],u=h*o-l*a,f=l*c-h*r,d=a*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*a-h*n)*y,t[2]=(l*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-l*e)*y,t[6]=d*y,t[7]=(n*c-a*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let c=Math.cos(r),a=Math.sin(r);return this.set(n*c,n*a,-n*(c*o+a*l)+o+t,-s*a,s*c,-s*(-a*o+c*l)+l+e,0,0,1),this}scale(t,e){return Pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rc.makeScale(t,e)),this}rotate(t){return Pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rc.makeRotation(-t)),this}translate(t,e){return Pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rc=new ce,fu=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){let i={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nr]:{primaries:t,whitePoint:n,transfer:Dr,toXYZ:fu,fromXYZ:du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:fu,fromXYZ:du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var _e=Xd();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fs===void 0&&(Fs=Or("canvas")),Fs.width=t.width,Fs.height=t.height;let s=Fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qd=0,tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=ro(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(oc(s[o].image)):r.push(oc(s[o]))}else r=oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var Yd=0,ac=new Z,hn=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_i,s=_i,r=cn,o=ri,l=ci,c=Hn,a=i.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=ro(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=a,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ac).x}get height(){return this.source.getSize(ac).y}get depth(){return this.source.getSize(ac).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Wc;hn.DEFAULT_ANISOTROPY=1;var He=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,a=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(a+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(a+1)/2,v=(d+1)/2,b=(p+1)/2,w=(h+f)/4,x=(u+y)/4,S=(g+m)/4;return M>v&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=x/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((a+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ua=class extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fr=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fa=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var zt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,c,a,h,u,f,d,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,c,a,h,u,f,d,g,y,m)}set(t,e,n,s,r,o,l,c,a,h,u,f,d,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=l,p[13]=c,p[2]=a,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),o=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(s),a=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=l*h,y=l*u;e[0]=c*h,e[4]=-c*u,e[8]=a,e[1]=d+g*a,e[5]=f-y*a,e[9]=-l*c,e[2]=y-f*a,e[6]=g+d*a,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=a*h,y=a*u;e[0]=f+y*l,e[4]=g*l-d,e[8]=o*a,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=d*l-g,e[6]=y+f*l,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=a*h,y=a*u;e[0]=f-y*l,e[4]=-o*u,e[8]=g+d*l,e[1]=d+g*l,e[5]=o*h,e[9]=y-f*l,e[2]=-o*a,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=l*h,y=l*u;e[0]=c*h,e[4]=g*a-d,e[8]=f*a+y,e[1]=c*u,e[5]=y*a+f,e[9]=d*a-g,e[2]=-a,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*a,g=l*c,y=l*a;e[0]=c*h,e[4]=y-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-a*h,e[6]=d*u+g,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*c,d=o*a,g=l*c,y=l*a;e[0]=c*h,e[4]=-u,e[8]=a*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=l*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zd,t,Jd)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Qi.crossVectors(n,Fn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Qi.crossVectors(n,Fn)),Qi.normalize(),Lo.crossVectors(Fn,Qi),s[0]=Qi.x,s[4]=Lo.x,s[8]=Fn.x,s[1]=Qi.y,s[5]=Lo.y,s[9]=Fn.y,s[2]=Qi.z,s[6]=Lo.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],c=n[8],a=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],_=n[3],M=n[7],v=n[11],b=n[15],w=s[0],x=s[4],S=s[8],T=s[12],R=s[1],I=s[5],O=s[9],L=s[13],A=s[2],N=s[6],C=s[10],D=s[14],E=s[3],U=s[7],B=s[11],H=s[15];return r[0]=o*w+l*R+c*A+a*E,r[4]=o*x+l*I+c*N+a*U,r[8]=o*S+l*O+c*C+a*B,r[12]=o*T+l*L+c*D+a*H,r[1]=h*w+u*R+f*A+d*E,r[5]=h*x+u*I+f*N+d*U,r[9]=h*S+u*O+f*C+d*B,r[13]=h*T+u*L+f*D+d*H,r[2]=g*w+y*R+m*A+p*E,r[6]=g*x+y*I+m*N+p*U,r[10]=g*S+y*O+m*C+p*B,r[14]=g*T+y*L+m*D+p*H,r[3]=_*w+M*R+v*A+b*E,r[7]=_*x+M*I+v*N+b*U,r[11]=_*S+M*O+v*C+b*B,r[15]=_*T+M*L+v*D+b*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],c=t[9],a=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15],_=c*d-a*f,M=l*d-a*u,v=l*f-c*u,b=o*d-a*h,w=o*f-c*h,x=o*u-l*h;return e*(y*_-m*M+p*v)-n*(g*_-m*b+p*w)+s*(g*M-y*b+p*x)-r*(g*v-y*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],a=t[6],h=t[10];return e*(o*h-l*a)-n*(r*h-l*c)+s*(r*a-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],_=e*l-n*o,M=e*c-s*o,v=e*a-r*o,b=n*c-s*l,w=n*a-r*l,x=s*a-r*c,S=h*y-u*g,T=h*m-f*g,R=h*p-d*g,I=u*m-f*y,O=u*p-d*y,L=f*p-d*m,A=_*L-M*O+v*I+b*R-w*T+x*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/A;return t[0]=(l*L-c*O+a*I)*N,t[1]=(s*O-n*L-r*I)*N,t[2]=(y*x-m*w+p*b)*N,t[3]=(f*w-u*x-d*b)*N,t[4]=(c*R-o*L-a*T)*N,t[5]=(e*L-s*R+r*T)*N,t[6]=(m*v-g*x-p*M)*N,t[7]=(h*x-f*v+d*M)*N,t[8]=(o*O-l*R+a*S)*N,t[9]=(n*R-e*O-r*S)*N,t[10]=(g*w-y*v+p*_)*N,t[11]=(u*v-h*w-d*_)*N,t[12]=(l*T-o*I-c*S)*N,t[13]=(e*I-n*T+s*S)*N,t[14]=(y*M-g*b-m*_)*N,t[15]=(h*b-u*M+f*_)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,c=t.z,a=r*o,h=r*l;return this.set(a*o+n,a*l-s*c,a*c+s*l,0,a*l+s*c,h*l+n,h*c-s*o,0,a*c-s*l,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,c=e._w,a=r+r,h=o+o,u=l+l,f=r*a,d=r*h,g=r*u,y=o*h,m=o*u,p=l*u,_=c*a,M=c*h,v=c*u,b=n.x,w=n.y,x=n.z;return s[0]=(1-(y+p))*b,s[1]=(d+v)*b,s[2]=(g-M)*b,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+p))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+M)*x,s[9]=(m-_)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ks.set(s[0],s[1],s[2]).length(),l=ks.set(s[4],s[5],s[6]).length(),c=ks.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ei.copy(this);let a=1/o,h=1/l,u=1/c;return ei.elements[0]*=a,ei.elements[1]*=a,ei.elements[2]*=a,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,e.setFromRotationMatrix(ei),n.x=o,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,o,l=qn,c=!1){let a=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,y;if(c)g=r/(o-r),y=o*r/(o-r);else if(l===qn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(l===Ur)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=h,a[4]=0,a[8]=f,a[12]=0,a[1]=0,a[5]=u,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=g,a[14]=y,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=qn,c=!1){let a=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,y;if(c)g=1/(o-r),y=o/(o-r);else if(l===qn)g=-2/(o-r),y=-(o+r)/(o-r);else if(l===Ur)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=h,a[4]=0,a[8]=0,a[12]=f,a[1]=0,a[5]=u,a[9]=0,a[13]=d,a[2]=0,a[6]=0,a[10]=g,a[14]=y,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ks=new Z,ei=new zt,Zd=new Z(0,0,0),Jd=new Z(1,1,1),Qi=new Z,Lo=new Z,Fn=new Z,pu=new zt,mu=new Yn,rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],c=s[1],a=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,a),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,a)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(Me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,a),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,a),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$d=0,gu=new Z,Bs=new Yn,Di=new zt,No=new Z,Ar=new Z,Kd=new Z,jd=new Yn,xu=new Z(1,0,0),yu=new Z(0,1,0),_u=new Z(0,0,1),vu={type:"added"},Qd={type:"removed"},zs={type:"childadded",child:null},lc={type:"childremoved",child:null},An=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new rn,n=new Yn,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new ce}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(yu,t)}rotateZ(t){return this.rotateOnAxis(_u,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(yu,t)}translateZ(t){return this.translateOnAxis(_u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?No.copy(t):No.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Ar,No,this.up):Di.lookAt(No,Ar,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Di),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vu),zs.child=t,this.dispatchEvent(zs),zs.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),lc.child=t,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vu),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,Kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let a=0,h=c.length;a<h;a++){let u=c[a];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,a=this.material.length;c<a;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),a=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),a.length>0&&(n.textures=a),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(l){let c=[];for(let a in l){let h=l[a];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};An.DEFAULT_UP=new Z(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},tp={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,c=this._grip,a=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(a&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(a,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=a.joints["index-finger-tip"],u=a.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;a.inputState.pinching&&f>d+g?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!a.inputState.pinching&&f<=d-g&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),a!==null&&(a.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},d0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},Do={h:0,s:0,l:0};function cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=Hd(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=cc(o,r,t+1/3),this.g=cc(o,r,t),this.b=cc(o,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=d0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return _e.workingToColorSpace(pn.copy(this),t),Math.round(Me(pn.r*255,0,255))*65536+Math.round(Me(pn.g*255,0,255))*256+Math.round(Me(pn.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),c,a,h=(l+o)/2;if(l===o)c=0,a=0;else{let u=o-l;switch(a=h<=.5?u/(o+l):u/(2-o-l),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=a,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=mn){_e.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(Do);let n=ic(ts.h,Do.h,e),s=ic(ts.s,Do.s,e),r=ic(ts.l,Do.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Se;Se.NAMES=d0;var kr=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new Z,Ui=new Z,hc=new Z,Oi=new Z,Gs=new Z,Hs=new Z,Mu=new Z,uc=new Z,fc=new Z,dc=new Z,pc=new He,mc=new He,gc=new He,ss=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Ui.subVectors(n,e),hc.subVectors(t,e);let o=ni.dot(ni),l=ni.dot(Ui),c=ni.dot(hc),a=Ui.dot(Ui),h=Ui.dot(hc),u=o*a-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(a*c-l*h)*f,g=(o*h-l*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,n,s,r,o,l,c){return this.getBarycoord(t,e,n,s,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Oi.x),c.addScaledVector(o,Oi.y),c.addScaledVector(l,Oi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(t,e),mc.fromBufferAttribute(t,n),gc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pc,r.x),o.addScaledVector(mc,r.y),o.addScaledVector(gc,r.z),o}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Ui.subVectors(t,e),ni.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ni.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Gs.subVectors(s,n),Hs.subVectors(r,n),uc.subVectors(t,n);let c=Gs.dot(uc),a=Hs.dot(uc);if(c<=0&&a<=0)return e.copy(n);fc.subVectors(t,s);let h=Gs.dot(fc),u=Hs.dot(fc);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*a;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Gs,o);dc.subVectors(t,r);let d=Gs.dot(dc),g=Hs.dot(dc);if(g>=0&&d<=g)return e.copy(r);let y=d*a-c*g;if(y<=0&&a>=0&&g<=0)return l=a/(a-g),e.copy(n).addScaledVector(Hs,l);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Mu.subVectors(r,s),l=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Mu,l);let p=1/(m+y+f);return o=y*p,l=f*p,e.copy(n).addScaledVector(Gs,o).addScaledVector(Hs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rs=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uo.copy(n.boundingBox)),Uo.applyMatrix4(t.matrixWorld),this.union(Uo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),Oo.subVectors(this.max,Rr),Vs.subVectors(t.a,Rr),Ws.subVectors(t.b,Rr),Xs.subVectors(t.c,Rr),es.subVectors(Ws,Vs),ns.subVectors(Xs,Ws),ys.subVectors(Vs,Xs);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-ys.z,ys.y,es.z,0,-es.x,ns.z,0,-ns.x,ys.z,0,-ys.x,-es.y,es.x,0,-ns.y,ns.x,0,-ys.y,ys.x,0];return!xc(e,Vs,Ws,Xs,Oo)||(e=[1,0,0,0,1,0,0,0,1],!xc(e,Vs,Ws,Xs,Oo))?!1:(Fo.crossVectors(es,ns),e=[Fo.x,Fo.y,Fo.z],xc(e,Vs,Ws,Xs,Oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ii=new Z,Uo=new rs,Vs=new Z,Ws=new Z,Xs=new Z,es=new Z,ns=new Z,ys=new Z,Rr=new Z,Oo=new Z,Fo=new Z,_s=new Z;function xc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_s.fromArray(i,r);let l=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),c=t.dot(_s),a=e.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(c,a,h),Math.min(c,a,h))>l)return!1}return!0}var Je=new Z,ko=new ve,ep=0,vi=class extends Mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ep++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=a0,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=t!==void 0?ih(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ko.fromBufferAttribute(this,e),ko.applyMatrix3(t),this.setXY(e,ko.x,ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wd(t,this.array)}};var bs=class extends vi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ss=class extends vi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ze=class extends vi{constructor(t,e,n){super(new Float32Array(t),e,n)}},np=new rs,Cr=new Z,yc=new Z,ir=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):np.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(yc)),this.expandByPoint(Cr.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ip=0,Xn=new zt,_c=new An,qs=new Z,kn=new rs,Ir=new rs,nn=new Z,zn=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zd(t)?Ss:bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return _c.lookAt(t),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Ir.setFromBufferAttribute(l),this.morphTargetsRelative?(nn.addVectors(kn.min,Ir.min),kn.expandByPoint(nn),nn.addVectors(kn.max,Ir.max),kn.expandByPoint(nn)):(kn.expandByPoint(Ir.min),kn.expandByPoint(Ir.max))}kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],c=this.morphTargetsRelative;for(let a=0,h=l.count;a<h;a++)nn.fromBufferAttribute(l,a),c&&(qs.fromBufferAttribute(t,a),nn.add(qs)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new vi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],c=[],a=new Uint8Array(n.count);for(let T=0;T<n.count;T++)l[T]=new Z,c[T]=new Z;let h=new Z,u=new Z,f=new Z,d=new ve,g=new ve,y=new ve,m=new Z,p=new Z;function _(T,R,I){a[T]=a[R]=a[I]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,R),y.fromBufferAttribute(r,I),u.sub(h),f.sub(h),g.sub(d),y.sub(d);let O=1/(g.x*y.y-y.x*g.y);isFinite(O)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(O),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(O),l[T].add(m),l[R].add(m),l[I].add(m),c[T].add(p),c[R].add(p),c[I].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,R=M.length;T<R;++T){let I=M[T],O=I.start,L=I.count;for(let A=O,N=O+L;A<N;A+=3)_(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let v=new Z,b=new Z,w=new Z,x=new Z;function S(T){w.fromBufferAttribute(s,T),x.copy(w);let R=l[T];v.copy(R),v.sub(w.multiplyScalar(w.dot(R))).normalize(),b.crossVectors(x,R);let O=b.dot(c[T])<0?-1:1;o.setXYZW(T,v.x,v.y,v.z,O)}for(let T=0,R=n.count;T<R;++T)a[T]&&S(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new vi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new Z,r=new Z,o=new Z,l=new Z,c=new Z,a=new Z,h=new Z,u=new Z;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),a.fromBufferAttribute(n,m),l.add(h),c.add(h),a.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,a.x,a.y,a.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(l,c){let a=l.array,h=l.itemSize,u=l.normalized,f=new a.constructor(c.length*h),d=0,g=0;for(let y=0,m=c.length;y<m;y++){l.isInterleavedBufferAttribute?d=c[y]*l.data.stride+l.offset:d=c[y]*h;for(let p=0;p<h;p++)f[g++]=a[d++]}return new vi(f,h,u)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],a=t(c,n);e.setAttribute(l,a)}let r=this.morphAttributes;for(let l in r){let c=[],a=r[l];for(let h=0,u=a.length;h<u;h++){let f=a[h],d=t(f,n);c.push(d)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let a=o[l];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let a in c)c[a]!==void 0&&(t[a]=c[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let a=n[c];t.data.attributes[c]=a.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let a=this.morphAttributes[c],h=[];for(let u=0,f=a.length;u<f;u++){let d=a[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let a in s){let h=s[a];this.setAttribute(a,h.clone(e))}let r=t.morphAttributes;for(let a in r){let h=[],u=r[a];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[a]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let a=0,h=o.length;a<h;a++){let u=o[a];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vc=new Z,sp=new Z,rp=new ce,si=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vc.subVectors(n,e).cross(sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rp.getNormalMatrix(t),s=this.coplanarPoint(vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},op=0,os=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ro(),this.name="",this.type="Material",this.blending=lr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Uc,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=e0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qo,this.stencilZFail=Qo,this.stencilZPass=Qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ki=new Z,Mc=new Z,Bo=new Z,zo=new Z,Br=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mc.copy(t).add(e).multiplyScalar(.5),Bo.copy(e).sub(t).normalize(),zo.copy(this.origin).sub(Mc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Bo),l=zo.dot(this.direction),c=-zo.dot(Bo),a=zo.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-l,f=o*l-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*l)+f*(o*u+f+2*c)+a}else f=r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*c)+a;else f=-r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*c)+a;else f<=-g?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+a):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+a):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+a);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*c)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mc).addScaledVector(Bo,f),d}intersectSphere(t,e){if(t.radius<0)return null;ki.subVectors(t.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,c,a=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return a>=0?(n=(t.min.x-f.x)*a,s=(t.max.x-f.x)*a):(n=(t.max.x-f.x)*a,s=(t.min.x-f.x)*a),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,c=l.x,a=l.y,h=l.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,g=e.x-o.x,y=e.y-o.y,m=e.z-o.z,p=n.x-o.x,_=n.y-o.y,M=n.z-o.z,v=Math.abs(c),b=Math.abs(a),w=Math.abs(h),x,S,T,R,I,O,L,A,N,C,D,E;if(v>=b&&v>=w?(T=c,O=u,N=g,E=p,c>=0?(x=a,S=h,R=f,I=d,L=y,A=m,C=_,D=M):(x=h,S=a,R=d,I=f,L=m,A=y,C=M,D=_)):b>=w?(T=a,O=f,N=y,E=_,a>=0?(x=h,S=c,R=d,I=u,L=m,A=g,C=M,D=p):(x=c,S=h,R=u,I=d,L=g,A=m,C=p,D=M)):(T=h,O=d,N=m,E=M,h>=0?(x=c,S=a,R=u,I=f,L=g,A=y,C=p,D=_):(x=a,S=c,R=f,I=u,L=y,A=g,C=_,D=p)),T===0)return null;let U=x/T,B=S/T,H=1/T,Y=R-U*O,Q=I-B*O,W=L-U*N,et=A-B*N,ft=C-U*E,ct=D-B*E,K=ft*et-ct*W,yt=Y*ct-Q*ft,Et=W*Q-et*Y;if(s){if(K<0||yt<0||Et<0)return null}else if((K<0||yt<0||Et<0)&&(K>0||yt>0||Et>0))return null;let _t=K+yt+Et;if(_t===0)return null;let ie=H*(K*O+yt*N+Et*E);return(_t>0?ie<0:ie>0)?null:this.at(ie/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zn=class extends os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bu=new zt,vs=new Br,Go=new ir,Su=new Z,Ho=new Z,Vo=new Z,Wo=new Z,bc=new Z,Xo=new Z,wu=new Z,qo=new Z,Be=class extends An{constructor(t=new zn,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){Xo.set(0,0,0);for(let c=0,a=r.length;c<a;c++){let h=l[c],u=r[c];h!==0&&(bc.fromBufferAttribute(u,t),o?Xo.addScaledVector(bc,h):Xo.addScaledVector(bc.sub(e),h))}e.add(Xo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(Go.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Go,Su)===null||vs.origin.distanceToSquared(Su)>(t.far-t.near)**2))&&(bu.copy(r).invert(),vs.copy(t.ray).applyMatrix4(bu),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,a=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,b=M;v<b;v+=3){let w=l.getX(v),x=l.getX(v+1),S=l.getX(v+2);s=Yo(this,p,t,n,a,h,u,w,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let _=l.getX(m),M=l.getX(m+1),v=l.getX(m+2);s=Yo(this,o,t,n,a,h,u,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,b=M;v<b;v+=3){let w=v,x=v+1,S=v+2;s=Yo(this,p,t,n,a,h,u,w,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let _=m,M=m+1,v=m+2;s=Yo(this,o,t,n,a,h,u,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ap(i,t,e,n,s,r,o,l){let c;if(t.side===wn?c=n.intersectTriangle(o,r,s,!0,l):c=n.intersectTriangle(s,r,o,t.side===hs,l),c===null)return null;qo.copy(l),qo.applyMatrix4(i.matrixWorld);let a=e.ray.origin.distanceTo(qo);return a<e.near||a>e.far?null:{distance:a,point:qo.clone(),object:i}}function Yo(i,t,e,n,s,r,o,l,c,a){i.getVertexPosition(l,Ho),i.getVertexPosition(c,Vo),i.getVertexPosition(a,Wo);let h=ap(i,t,e,n,Ho,Vo,Wo,wu);if(h){let u=new Z;ss.getBarycoord(wu,Ho,Vo,Wo,u),s&&(h.uv=ss.getInterpolatedAttribute(s,l,c,a,u,new ve)),r&&(h.uv1=ss.getInterpolatedAttribute(r,l,c,a,u,new ve)),o&&(h.normal=ss.getInterpolatedAttribute(o,l,c,a,u,new Z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:c,c:a,normal:new Z,materialIndex:0};ss.getNormal(Ho,Vo,Wo,f.normal),h.face=f,h.barycoord=u}return h}var da=class extends hn{constructor(t=null,e=1,n=1,s,r,o,l,c,a=sn,h=sn,u,f){super(null,o,l,c,a,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ms=new ir,lp=new ve(.5,.5),Zo=new Z,ws=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],c=r[2],a=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],y=r[9],m=r[10],p=r[11],_=r[12],M=r[13],v=r[14],b=r[15];if(s[0].setComponents(a-o,d-h,p-g,b-_).normalize(),s[1].setComponents(a+o,d+h,p+g,b+_).normalize(),s[2].setComponents(a+l,d+u,p+y,b+M).normalize(),s[3].setComponents(a-l,d-u,p-y,b-M).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(a-c,d-f,p-m,b-v).normalize();else if(s[4].setComponents(a-c,d-f,p-m,b-v).normalize(),e===qn)s[5].setComponents(a+c,d+f,p+m,b+v).normalize();else if(e===Ur)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);let e=lp.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tu=new zt,pa=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ws),n[s].setFromProjectionMatrix(Tu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ws),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var zr=class extends hn{constructor(t=[],e=As,n,s,r,o,l,c,a,h){super(t,e,n,s,r,o,l,c,a,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gr=class extends hn{constructor(t,e,n,s,r,o,l,c,a){super(t,e,n,s,r,o,l,c,a),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends hn{constructor(t,e,n=oi,s,r,o,l=sn,c=sn,a,h=zi,u=1){if(h!==zi&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,l,c,h,n,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Hr=class extends Gi{constructor(t,e=oi,n=As,s,r,o=sn,l=sn,c,a=zi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,c,a),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vr=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},sr=class i extends zn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],a=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(u,2));function g(y,m,p,_,M,v,b,w,x,S,T){let R=v/x,I=b/S,O=v/2,L=b/2,A=w/2,N=x+1,C=S+1,D=0,E=0,U=new Z;for(let B=0;B<C;B++){let H=B*I-L;for(let Y=0;Y<N;Y++){let Q=Y*R-O;U[y]=Q*_,U[m]=H*M,U[p]=A,a.push(U.x,U.y,U.z),U[y]=0,U[m]=0,U[p]=w>0?1:-1,h.push(U.x,U.y,U.z),u.push(Y/x),u.push(1-B/S),D+=1}}for(let B=0;B<S;B++)for(let H=0;H<x;H++){let Y=f+H+N*B,Q=f+H+N*(B+1),W=f+(H+1)+N*(B+1),et=f+(H+1)+N*B;c.push(Y,Q,et),c.push(Q,W,et),E+=6}l.addGroup(d,E,T),d+=E,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Wr=class i extends zn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),c=Math.floor(s),a=l+1,h=c+1,u=t/l,f=e/c,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let _=p*f-o;for(let M=0;M<a;M++){let v=M*u-r;g.push(v,-_,0),y.push(0,0,1),m.push(M/l),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<l;_++){let M=_+a*p,v=_+a*(p+1),b=_+1+a*(p+1),w=_+1+a*p;d.push(M,v,w),d.push(v,b,w)}this.setIndex(d),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(y,3)),this.setAttribute("uv",new ze(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Xr=class i extends zn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let l=[],c=[],a=[],h=[],u=t,f=(e-t)/s,d=new Z,g=new ve;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),a.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let _=p+m,M=_,v=_+n+1,b=_+n+2,w=_+1;l.push(M,v,w),l.push(v,b,w)}}this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function Cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Eu(s))s.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Eu(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=Cs(i[e]);for(let s in n)t[s]=n[s]}return t}function Eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var p0={clone:Cs,merge:gn},hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new He().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[n].value=new zt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ma=class extends bi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ga=class extends os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xa=class extends os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},rr=class extends os{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Se(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Jo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var as=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ya=class extends as{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],c=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Tc:r=t,l=2*e-n;break;case Ec:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tc:o=t,c=2*n-e;break;case Ec:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let a=(n-e)*.5,h=this.valueSize;this._weightPrev=a/(e-l),this._weightNext=a/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,_=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*y+.5*g,v=d*m-d*y;for(let b=0;b!==l;++b)r[b]=p*o[h+b]+_*o[a+b]+M*o[c+b]+v*o[u+b];return r}},_a=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=o[a+f]*u+o[c+f]*h;return r}},va=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ma=class extends as{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),y=1-g;for(let m=0;m!==l;++m)r[m]=o[a+m]*y+o[c+m]*g;return r}let f=l*2,d=t-1;for(let g=0;g!==l;++g){let y=o[a+g],m=o[c+g],p=d*f+g*2,_=u[p],M=u[p+1],v=t*f+g*2,b=h[v],w=h[v+1],x=dp(n,e,_,b,s);r[g]=m0(x,y,M,w,m)}return r}};function m0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function fp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function dp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=m0(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=fp(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ys(e,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ys(t.times,Array),values:Ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Jo(t.settings)&&(n.settings={inTangents:Ys(t.settings.inTangents,Array),outTangents:Ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ma(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Lr:e=this.InterpolantFactoryMethodDiscrete;break;case la:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break;case Sc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return jo;case this.InterpolantFactoryMethodBezier:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Jo(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Jo(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){le("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){le("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(s!==void 0&&Gd(s))for(let l=0,c=s.length;l!==c;++l){let a=s[l];if(isNaN(a)){le("KeyframeTrack: Value is not a valid number.",this,l,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jo,r=t.length-1,o=1;for(let l=1;l<r;++l){let c=!1,a=t[l],h=t[l+1];if(a!==h&&(l!==1||a!==t[0]))if(s)c=!0;else{let u=l*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[f+g]||y!==e[d+g]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let u=l*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,c=o*n,a=0;a!==n;++a)e[c+a]=e[l+a];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Jo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Au(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ru(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=la;var ls=class extends Gn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Lr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};ba.prototype.ValueTypeName="color";var Sa=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="number";var wa=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),a=t*l;for(let h=a+l;a!==h;a+=4)Yn.slerpFlat(r,0,o,a-l,o,a,c);return r}},qr=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new wa(this.times,this.values,this.getValueSize(),t)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Gn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Lr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Ta.prototype.ValueTypeName="vector";var Ea=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,c,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return a.push(h,u),this},this.removeHandler=function(h){let u=a.indexOf(h);return u!==-1&&a.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=a.length;u<f;u+=2){let d=a[u],g=a[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},g0=new Ea,Aa=class{constructor(t){this.manager=t!==void 0?t:g0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Aa.DEFAULT_MATERIAL_NAME="__DEFAULT";var $o=new Z,Ko=new Yn,yi=new Z,Yr=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($o,Ko,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Ko,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose($o,Ko,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Ko,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},is=new Z,Cu=new ve,Iu=new ve,Sn=class extends Yr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Cu,Iu),e.subVectors(Iu,Cu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,a=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/a,s*=o.width/c,n*=o.height/a}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ra=class extends Yr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,o=r+a*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Zs=-90,Js=1,or=class extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Zs,Js,t,e);s.layers=this.layers,this.add(s);let r=new Sn(Zs,Js,t,e);r.layers=this.layers,this.add(r);let o=new Sn(Zs,Js,t,e);o.layers=this.layers,this.add(o);let l=new Sn(Zs,Js,t,e);l.layers=this.layers,this.add(l);let c=new Sn(Zs,Js,t,e);c.layers=this.layers,this.add(c);let a=new Sn(Zs,Js,t,e);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,c]=e;for(let a of e)this.remove(a);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let a of e)this.add(a),a.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,c,a,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ca=class extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var rh="\\[\\]\\.:\\/",pp=new RegExp("["+rh+"]","g"),oh="[^"+rh+"]",mp="[^"+rh.replace("\\.","")+"]",gp=/((?:WC+[\/:])*)/.source.replace("WC",oh),xp=/(WCOD+)?/.source.replace("WCOD",mp),yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),_p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),vp=new RegExp("^"+gp+xp+yp+_p+"$"),Mp=["material","materials","bones","map"],Ac=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pp,"")}static parseTrackName(t){let e=vp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let a=e.objectIndex;switch(n){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===a){a=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(a!==void 0){if(t[a]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let o=t[s];if(o===void 0){let a=e.nodeName;le("PropertyBinding: Trying to update property for track: "+a+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Ac;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a_=new Float32Array(1);var Pu=new zt,Zr=class{constructor(t,e,n=0,s=1/0){this.ray=new Br(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):le("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pu),this}intersectObject(t,e=!0,n=[]){return Rc(t,this,n,e),n.sort(Lu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Rc(t[s],this,n,e);return n.sort(Lu),n}};function Lu(i,t){return i.distance-t.distance}function Rc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)Rc(r[o],t,e,!0)}}var Cc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ah(i,t,e,n){let s=bp(n);switch(e){case Jc:return i*t;case Kc:return i*t/s.components*s.byteLength;case Fa:return i*t/s.components*s.byteLength;case us:return i*t*2/s.components*s.byteLength;case ka:return i*t*2/s.components*s.byteLength;case $c:return i*t*3/s.components*s.byteLength;case ci:return i*t*4/s.components*s.byteLength;case Ba:return i*t*4/s.components*s.byteLength;case Qr:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Va:return Math.max(i,16)*Math.max(t,8)/4;case za:case Ha:return Math.max(i,8)*Math.max(t,8)/2;case Wa:case Xa:case Ya:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qa:case io:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hl:case ul:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case so:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bp(i){switch(i){case Hn:case Xc:return{byteLength:1,components:1};case hr:case qc:case li:return{byteLength:2,components:1};case Ua:case Oa:return{byteLength:2,components:4};case oi:case Da:case ai:return{byteLength:4,components:1};case Yc:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function k0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wp(i){let t=new WeakMap;function e(l,c){let a=l.array,h=l.usage,u=a.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,a,h),l.onUploadCallback();let d;if(a instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)d=i.HALF_FLOAT;else if(a instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(a instanceof Int16Array)d=i.SHORT;else if(a instanceof Uint32Array)d=i.UNSIGNED_INT;else if(a instanceof Int32Array)d=i.INT;else if(a instanceof Int8Array)d=i.BYTE;else if(a instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:f,type:d,bytesPerElement:a.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,a){let h=c.array,u=c.updateRanges;if(i.bindBuffer(a,l),u.length===0)i.bufferSubData(a,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],y=u[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let y=u[d];i.bufferSubData(a,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let a=t.get(l);if(a===void 0)t.set(l,e(l,c));else if(a.version<l.version){if(a.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(a.buffer,l,c),a.version=l.version}}return{get:s,remove:r,update:o}}var Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ep=`#ifdef USE_ALPHAHASH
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
#endif`,Ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pp=`#ifdef USE_AOMAP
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
#endif`,Lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Np=`#ifdef USE_BATCHING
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
#endif`,Dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Bp=`#ifdef USE_BUMPMAP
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zp=`#define PI 3.141592653589793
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
} // validated`,Jp=`vec3 transformedNormal = objectNormal;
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
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,um=`#ifdef USE_GRADIENTMAP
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
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mm=`PhysicalMaterial material;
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
#endif`,bm=`uniform sampler2D dfgLUT;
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
}`,Sm=`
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dm=`#if defined( USE_POINTS_UV )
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
#endif`,Um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,km=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c1=`float getShadowMask() {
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
}`,h1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u1=`#ifdef USE_SKINNING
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
#endif`,f1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d1=`#ifdef USE_SKINNING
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
#endif`,p1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y1=`#ifdef USE_TRANSMISSION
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
#endif`,_1=`#ifdef USE_TRANSMISSION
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T1=`uniform sampler2D t2D;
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A1=`uniform float backgroundBlurriness;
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`#include <common>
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
}`,P1=`#if DEPTH_PACKING == 3200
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
}`,L1=`#define DISTANCE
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
}`,N1=`#define DISTANCE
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`uniform float scale;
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
}`,F1=`uniform vec3 diffuse;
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
}`,k1=`#include <common>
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
}`,B1=`uniform vec3 diffuse;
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
}`,z1=`#define LAMBERT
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
}`,G1=`#define LAMBERT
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
}`,H1=`#define MATCAP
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
}`,V1=`#define MATCAP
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
}`,W1=`#define NORMAL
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
}`,X1=`#define NORMAL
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
}`,q1=`#define PHONG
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
}`,Y1=`#define PHONG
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
}`,Z1=`#define STANDARD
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
}`,J1=`#define STANDARD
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
}`,$1=`#define TOON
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
}`,K1=`#define TOON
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
}`,j1=`uniform float size;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,ng=`uniform float rotation;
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
}`,ig=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Tp,alphahash_pars_fragment:Ep,alphamap_fragment:Ap,alphamap_pars_fragment:Rp,alphatest_fragment:Cp,alphatest_pars_fragment:Ip,aomap_fragment:Pp,aomap_pars_fragment:Lp,batching_pars_vertex:Np,batching_vertex:Dp,begin_vertex:Up,beginnormal_vertex:Op,bsdfs:Fp,iridescence_fragment:kp,bumpmap_pars_fragment:Bp,clipping_planes_fragment:zp,clipping_planes_pars_fragment:Gp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Vp,color_fragment:Wp,color_pars_fragment:Xp,color_pars_vertex:qp,color_vertex:Yp,common:Zp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:$p,displacementmap_vertex:Kp,emissivemap_fragment:jp,emissivemap_pars_fragment:Qp,colorspace_fragment:tm,colorspace_pars_fragment:em,envmap_fragment:nm,envmap_common_pars_fragment:im,envmap_pars_fragment:sm,envmap_pars_vertex:rm,envmap_physical_pars_fragment:gm,envmap_vertex:om,fog_vertex:am,fog_pars_vertex:lm,fog_fragment:cm,fog_pars_fragment:hm,gradientmap_pars_fragment:um,lightmap_pars_fragment:fm,lights_lambert_fragment:dm,lights_lambert_pars_fragment:pm,lights_pars_begin:mm,lights_toon_fragment:xm,lights_toon_pars_fragment:ym,lights_phong_fragment:_m,lights_phong_pars_fragment:vm,lights_physical_fragment:Mm,lights_physical_pars_fragment:bm,lights_fragment_begin:Sm,lights_fragment_maps:wm,lights_fragment_end:Tm,lightprobes_pars_fragment:Em,logdepthbuf_fragment:Am,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Cm,logdepthbuf_vertex:Im,map_fragment:Pm,map_pars_fragment:Lm,map_particle_fragment:Nm,map_particle_pars_fragment:Dm,metalnessmap_fragment:Um,metalnessmap_pars_fragment:Om,morphinstance_vertex:Fm,morphcolor_vertex:km,morphnormal_vertex:Bm,morphtarget_pars_vertex:zm,morphtarget_vertex:Gm,normal_fragment_begin:Hm,normal_fragment_maps:Vm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:qm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Km,opaque_fragment:jm,packing:Qm,premultiplied_alpha_fragment:t1,project_vertex:e1,dithering_fragment:n1,dithering_pars_fragment:i1,roughnessmap_fragment:s1,roughnessmap_pars_fragment:r1,shadowmap_pars_fragment:o1,shadowmap_pars_vertex:a1,shadowmap_vertex:l1,shadowmask_pars_fragment:c1,skinbase_vertex:h1,skinning_pars_vertex:u1,skinning_vertex:f1,skinnormal_vertex:d1,specularmap_fragment:p1,specularmap_pars_fragment:m1,tonemapping_fragment:g1,tonemapping_pars_fragment:x1,transmission_fragment:y1,transmission_pars_fragment:_1,uv_pars_fragment:v1,uv_pars_vertex:M1,uv_vertex:b1,worldpos_vertex:S1,background_vert:w1,background_frag:T1,backgroundCube_vert:E1,backgroundCube_frag:A1,cube_vert:R1,cube_frag:C1,depth_vert:I1,depth_frag:P1,distance_vert:L1,distance_frag:N1,equirect_vert:D1,equirect_frag:U1,linedashed_vert:O1,linedashed_frag:F1,meshbasic_vert:k1,meshbasic_frag:B1,meshlambert_vert:z1,meshlambert_frag:G1,meshmatcap_vert:H1,meshmatcap_frag:V1,meshnormal_vert:W1,meshnormal_frag:X1,meshphong_vert:q1,meshphong_frag:Y1,meshphysical_vert:Z1,meshphysical_frag:J1,meshtoon_vert:$1,meshtoon_frag:K1,points_vert:j1,points_frag:Q1,shadow_vert:tg,shadow_frag:eg,sprite_vert:ng,sprite_frag:ig},Lt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Ti={basic:{uniforms:gn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:gn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:gn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:gn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:gn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Se(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:gn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:gn([Lt.points,Lt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:gn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:gn([Lt.common,Lt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:gn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:gn([Lt.sprite,Lt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:gn([Lt.common,Lt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:gn([Lt.lights,Lt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Ti.physical={uniforms:gn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var xl={r:0,b:0,g:0},sg=new zt,B0=new ce;B0.set(-1,0,0,0,1,0,0,0,1);function rg(i,t,e,n,s,r){let o=new Se(0),l=s===!0?0:1,c,a,h=null,u=0,f=null;function d(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let v=_.backgroundBlurriness>0;M=t.get(M,v)}return M}function g(_){let M=!1,v=d(_);v===null?m(o,l):v&&v.isColor&&(m(v,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,M){let v=d(M);v&&v.isCubeTexture?(a===void 0&&(a=new Be(new sr(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Cs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(b,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(a)),a.material.uniforms.envMap.value=v,a.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(sg.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(B0),a.material.toneMapped=_e.getTransfer(v.colorSpace)!==Ie,(h!==v||u!==v.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),a.layers.enableAll(),_.unshift(a,a.geometry,a.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Be(new Wr(2,2),new bi({name:"BackgroundMaterial",uniforms:Cs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=_e.getTransfer(v.colorSpace)!==Ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,M){_.getRGB(xl,sh(i)),e.buffers.color.setClear(xl.r,xl.g,xl.b,M,r)}function p(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),l=M,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(o,l)},render:g,addToRenderList:y,dispose:p}}function og(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(I,O,L,A,N){let C=!1,D=u(I,A,L,O);r!==D&&(r=D,a(r.object)),C=d(I,A,L,N),C&&g(I,A,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(C||o)&&(o=!1,v(I,O,L,A),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function a(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,O,L,A){let N=A.wireframe===!0,C=n[O.id];C===void 0&&(C={},n[O.id]=C);let D=I.isInstancedMesh===!0?I.id:0,E=C[D];E===void 0&&(E={},C[D]=E);let U=E[L.id];U===void 0&&(U={},E[L.id]=U);let B=U[N];return B===void 0&&(B=f(c()),U[N]=B),B}function f(I){let O=[],L=[],A=[];for(let N=0;N<e;N++)O[N]=0,L[N]=0,A[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:A,object:I,attributes:{},index:null}}function d(I,O,L,A){let N=r.attributes,C=O.attributes,D=0,E=L.getAttributes();for(let U in E)if(E[U].location>=0){let H=N[U],Y=C[U];if(Y===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),H===void 0||H.attribute!==Y||Y&&H.data!==Y.data)return!0;D++}return r.attributesNum!==D||r.index!==A}function g(I,O,L,A){let N={},C=O.attributes,D=0,E=L.getAttributes();for(let U in E)if(E[U].location>=0){let H=C[U];H===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(H=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(H=I.instanceColor));let Y={};Y.attribute=H,H&&H.data&&(Y.data=H.data),N[U]=Y,D++}r.attributes=N,r.attributesNum=D,r.index=A}function y(){let I=r.newAttributes;for(let O=0,L=I.length;O<L;O++)I[O]=0}function m(I){p(I,0)}function p(I,O){let L=r.newAttributes,A=r.enabledAttributes,N=r.attributeDivisors;L[I]=1,A[I]===0&&(i.enableVertexAttribArray(I),A[I]=1),N[I]!==O&&(i.vertexAttribDivisor(I,O),N[I]=O)}function _(){let I=r.newAttributes,O=r.enabledAttributes;for(let L=0,A=O.length;L<A;L++)O[L]!==I[L]&&(i.disableVertexAttribArray(L),O[L]=0)}function M(I,O,L,A,N,C,D){D===!0?i.vertexAttribIPointer(I,O,L,N,C):i.vertexAttribPointer(I,O,L,A,N,C)}function v(I,O,L,A){y();let N=A.attributes,C=L.getAttributes(),D=O.defaultAttributeValues;for(let E in C){let U=C[E];if(U.location>=0){let B=N[E];if(B===void 0&&(E==="instanceMatrix"&&I.instanceMatrix&&(B=I.instanceMatrix),E==="instanceColor"&&I.instanceColor&&(B=I.instanceColor)),B!==void 0){let H=B.normalized,Y=B.itemSize,Q=t.get(B);if(Q===void 0)continue;let W=Q.buffer,et=Q.type,ft=Q.bytesPerElement,ct=et===i.INT||et===i.UNSIGNED_INT||B.gpuType===Da;if(B.isInterleavedBufferAttribute){let K=B.data,yt=K.isInterleavedBuffer===!0?K.stride:K.itemSize,Et=B.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let _t=0;_t<U.locationSize;_t++)p(U.location+_t,K.meshPerAttribute);I.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _t=0;_t<U.locationSize;_t++)m(U.location+_t);i.bindBuffer(i.ARRAY_BUFFER,W);for(let _t=0;_t<U.locationSize;_t++)M(U.location+_t,Y/U.locationSize,et,H,yt*ft,(Et+Y/U.locationSize*_t)*ft,ct)}else{if(B.isInstancedBufferAttribute){for(let K=0;K<U.locationSize;K++)p(U.location+K,B.meshPerAttribute);I.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let K=0;K<U.locationSize;K++)m(U.location+K);i.bindBuffer(i.ARRAY_BUFFER,W);for(let K=0;K<U.locationSize;K++)M(U.location+K,Y/U.locationSize,et,H,Y*ft,Y/U.locationSize*K*ft,ct)}}else if(D!==void 0){let H=D[E];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(U.location,H);break;case 3:i.vertexAttrib3fv(U.location,H);break;case 4:i.vertexAttrib4fv(U.location,H);break;default:i.vertexAttrib1fv(U.location,H)}}}}_()}function b(){T();for(let I in n){let O=n[I];for(let L in O){let A=O[L];for(let N in A){let C=A[N];for(let D in C)h(C[D].object),delete C[D];delete A[N]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;let O=n[I.id];for(let L in O){let A=O[L];for(let N in A){let C=A[N];for(let D in C)h(C[D].object),delete C[D];delete A[N]}}delete n[I.id]}function x(I){for(let O in n){let L=n[O];for(let A in L){let N=L[A];if(N[I.id]===void 0)continue;let C=N[I.id];for(let D in C)h(C[D].object),delete C[D];delete N[I.id]}}}function S(I){for(let O in n){let L=n[O],A=I.isInstancedMesh===!0?I.id:0,N=L[A];if(N!==void 0){for(let C in N){let D=N[C];for(let E in D)h(D[E].object),delete D[E];delete N[C]}delete L[A],Object.keys(L).length===0&&delete n[O]}}}function T(){R(),o=!0,r!==s&&(r=s,a(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:T,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function ag(i,t,e){let n;function s(c){n=c}function r(c,a){i.drawArrays(n,c,a),e.update(a,n,1)}function o(c,a,h){h!==0&&(i.drawArraysInstanced(n,c,a,h),e.update(a,n,h))}function l(c,a,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,a,0,h);let f=0;for(let d=0;d<h;d++)f+=a[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function lg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ci&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let S=x===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Hn&&x!==ai&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",h=c(a);h!==a&&(ae("WebGLRenderer:",a,"not supported, using",h,"instead."),a=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:a,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:b,samples:w}}function cg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new si,l=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):a();else{let _=r?0:n,M=_*4,v=p.clippingState||null;c.value=v,v=h(g,f,M,d);for(let b=0;b!==M;++b)v[b]=e[b];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function a(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=d+y*4,_=f.matrixWorldInverse;l.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==y;++M,v+=4)o.copy(u[M]).applyMatrix4(_,l),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var lo=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sr(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Ts});r.uniforms.tEquirect.value=e;let o=new Be(s,r),l=e.minFilter;return e.minFilter===ri&&(e.minFilter=cn),new or(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},x0=256,hg=3,ug=20,z0=256,G0=16,fg=3,dg=new Z,pg=new Se,_l=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new or(1,10,null),this._boxMesh=new Be(new sr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=dg}=r,c=this._renderer;this._setSize(o);let a=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(pg));let m=new or(n,s,h);return m.position.copy(l),m.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(a,e)),this._applyPMREM(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=v0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(x0,f0(t))}_fromTexture(t,e){t.mapping===As||t.mapping===cr?this._setSize(t.image.length===0?x0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=y0(t,!1,!1),n=Math.log2(t)-hg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=y0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===As||t.mapping===cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=v0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mg(),this._integrationMaterial=gg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/G0);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-fg)r.roughness.value=l,this._renderCube(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(z0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function y0(i,t,e){return new lo(i,{minFilter:ri,generateMipmaps:t,type:li,colorSpace:Nr,depthBuffer:e})}function co(i,t,e){return new bi({name:i,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:wn,blending:Ts,depthTest:!1,depthWrite:!1})}function mg(){return co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${z0}u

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
	`)}function gg(){return co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:G0}},`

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
	`)}function xg(){return co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ug}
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
	`)}function _0(){return co("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function v0(){return co("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Pa||d===La)if(t.has(f)){let g=t.get(f).texture;return l(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let y=new lo(g.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",a),l(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Pa||d===La,y=d===As||d===cr;if(g||y){let m=e.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new _l(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return g&&_&&_.height>0||y&&_&&c(_)?(n===null&&(n=new _l(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,d){return d===Pa?f.mapping=As:d===La&&(f.mapping=cr),f}function c(f){let d=0,g=6;for(let y=0;y<g;y++)f[y]!==void 0&&d++;return d===g}function a(f){let d=f.target;d.removeEventListener("dispose",a);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function _g(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Pr("WebGLRenderer: "+n+" extension not supported."),s}}}function vg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function l(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",l),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function a(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function u(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=y!==null?y.array.length:m.array.length/3-1,M=m.count>=65535?Ss:bs,v=new M(Math.ceil(_/3)*6,1),b=v.array;if(y!==null){let x=y.array;p=y.version;for(let S=0,T=0;S<_;S+=3){let R=x[S+0],I=x[S+1],O=x[S+2];b[T++]=R,b[T++]=I,b[T++]=I,b[T++]=O,b[T++]=O,b[T++]=R}}else{p=m.version;for(let x=0,S=0;x<_;x+=3){let T=x+0,R=x+1,I=x+2;b[S++]=T,b[S++]=R,b[S++]=R,b[S++]=I,b[S++]=I,b[S++]=T}}v.version=p;let w=r.get(g);w&&t.remove(w),r.set(g,v)}function f(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let y=s[g].deref();y!==void 0&&c(y)}}return{get:a,update:h,getWireframeAttribute:f,dispose:d}}function Mg(i,t,e){let n;function s(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function a(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];e.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=a,this.renderMultiDraw=h}function bg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:le("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sg(i,t,e){let n=new WeakMap,s=new He;function r(o,l,c){let a=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let T=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let v=l.attributes.position.count*M,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*b*4*u),x=new Fr(w,v,b,u);x.type=ai,x.needsUpdate=!0;let S=M*4;for(let R=0;R<u;R++){let I=m[R],O=p[R],L=_[R],A=v*b*4*R;for(let N=0;N<I.count;N++){let C=N*S;d===!0&&(s.fromBufferAttribute(I,N),w[A+C+0]=s.x,w[A+C+1]=s.y,w[A+C+2]=s.z,w[A+C+3]=0),g===!0&&(s.fromBufferAttribute(O,N),w[A+C+4]=s.x,w[A+C+5]=s.y,w[A+C+6]=s.z,w[A+C+7]=0),y===!0&&(s.fromBufferAttribute(L,N),w[A+C+8]=s.x,w[A+C+9]=s.y,w[A+C+10]=s.z,w[A+C+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new ve(v,b)},n.set(l,f),l.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<a.length;y++)d+=a[y];let g=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",a)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function wg(i,t,e,n,s){let r=new WeakMap;function o(a){let h=s.render.frame,u=a.geometry,f=t.get(a,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),a.isInstancedMesh&&(a.hasEventListener("dispose",c)===!1&&a.addEventListener("dispose",c),r.get(a)!==h&&(e.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,h))),a.isSkinnedMesh){let d=a.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function l(){r=new WeakMap}function c(a){let h=a.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var Tg={[Fc]:"LINEAR_TONE_MAPPING",[kc]:"REINHARD_TONE_MAPPING",[Bc]:"CINEON_TONE_MAPPING",[zc]:"ACES_FILMIC_TONE_MAPPING",[Hc]:"AGX_TONE_MAPPING",[Vc]:"NEUTRAL_TONE_MAPPING",[Gc]:"CUSTOM_TONE_MAPPING"};function Eg(i,t,e,n,s,r){let o=new Bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,a=null,h=new zn;h.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ze([0,2,0,0,2,0],2));let u=new ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Be(h,u),d=new Ra(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,_=null,M=[],v=!1;this.setSize=function(b,w){o.setSize(b,w),l!==null&&l.setSize(b,w),c!==null&&c.setSize(b,w);for(let x=0;x<M.length;x++){let S=M[x];S.setSize&&S.setSize(b,w)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let w=o.width,x=o.height;M.length>0&&l===null&&(l=new Bn(w,x,{type:li,depthBuffer:!1,stencilBuffer:!1}),c=new Bn(w,x,{type:li,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(T=>T.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&a===null&&(a=new Gi(w,x),r===!0&&(a.format=Vi,a.type=Rs)),o.dispose(),o.depthTexture=S?a:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let T=0;T<M.length;T++){let R=M[T];R.setSize&&R.setSize(w,x),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(a)}},this.begin=function(b,w){if(m||b.toneMapping===Si&&M.length===0)return!1;if(_=w,w!==null){let x=w.width,S=w.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return v===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=Si,!0},this.hasRenderPass=function(){return v},this.end=function(b,w){b.toneMapping=p,m=!0;let x=o,S=l;for(let T=0;T<M.length;T++){let R=M[T];R.enabled!==!1&&(R.render(b,S,x,w),R.needsSwap!==!1&&(x=S,S=S===l?c:l))}if(g!==b.outputColorSpace||y!==b.toneMapping){g=b.outputColorSpace,y=b.toneMapping,u.defines={},_e.getTransfer(g)===Ie&&(u.defines.SRGB_TRANSFER="");let T=Tg[y];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(_),b.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var H0=new hn,V0=new Gi(1,1),W0=new Hr(1),X0=new Fr,q0=new fa,Y0=new zr,M0=[],b0=[],S0=new Float32Array(16),w0=new Float32Array(9),T0=new Float32Array(4);function fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=M0[s];if(r===void 0&&(r=new Float32Array(s),M0[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ml(i,t){let e=b0[t];e===void 0&&(e=new Int32Array(t),b0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ag(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function Pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;T0.set(n),i.uniformMatrix2fv(this.addr,!1,T0),je(e,n)}}function Lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;w0.set(n),i.uniformMatrix3fv(this.addr,!1,w0),je(e,n)}}function Ng(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;S0.set(n),i.uniformMatrix4fv(this.addr,!1,S0),je(e,n)}}function Dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function bl(i){return i.version===0&&(i.compareFunction=th,i.needsUpdate=!0),i}function Hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bl(V0):r=H0,e.setTexture2D(t||r,s)}function Vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||q0,s)}function Wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bl(W0):r=Y0,e.setTextureCube(t||r,s)}function Xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||X0,s)}function qg(i){switch(i){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Ig;case 35674:return Pg;case 35675:return Lg;case 35676:return Ng;case 5124:case 35670:return Dg;case 35667:case 35671:return Ug;case 35668:case 35672:return Og;case 35669:case 35673:return Fg;case 5125:return kg;case 36294:return Bg;case 36295:return zg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}function Yg(i,t){i.uniform1fv(this.addr,t)}function Zg(i,t){let e=fr(t,this.size,2);i.uniform2fv(this.addr,e)}function Jg(i,t){let e=fr(t,this.size,3);i.uniform3fv(this.addr,e)}function $g(i,t){let e=fr(t,this.size,4);i.uniform4fv(this.addr,e)}function Kg(i,t){let e=fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jg(i,t){let e=fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qg(i,t){let e=fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function tx(i,t){i.uniform1iv(this.addr,t)}function ex(i,t){i.uniform2iv(this.addr,t)}function nx(i,t){i.uniform3iv(this.addr,t)}function ix(i,t){i.uniform4iv(this.addr,t)}function sx(i,t){i.uniform1uiv(this.addr,t)}function rx(i,t){i.uniform2uiv(this.addr,t)}function ox(i,t){i.uniform3uiv(this.addr,t)}function ax(i,t){i.uniform4uiv(this.addr,t)}function lx(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=bl(V0):o=H0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function cx(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||q0,r[o])}function hx(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=bl(W0):o=Y0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function ux(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||X0,r[o])}function fx(i){switch(i){case 5126:return Yg;case 35664:return Zg;case 35665:return Jg;case 35666:return $g;case 35674:return Kg;case 35675:return jg;case 35676:return Qg;case 5124:case 35670:return tx;case 35667:case 35671:return ex;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ox;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}var hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qg(e.type)}},uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fx(e.type)}},fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},lh=/(\w+)(\])?(\[|\.)?/g;function E0(i,t){i.seq.push(t),i.map[t.id]=t}function dx(i,t,e){let n=i.name,s=n.length;for(lh.lastIndex=0;;){let r=lh.exec(n),o=lh.lastIndex,l=r[1],c=r[2]==="]",a=r[3];if(c&&(l=l|0),a===void 0||a==="["&&o+2===s){E0(e,a===void 0?new hh(l,i,t):new uh(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new fh(l),E0(e,u)),e=u}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);dx(l,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function A0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var px=37297,mx=0;function gx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var R0=new ce;function xx(i){_e._getMatrix(R0,_e.workingColorSpace,i);let t=`mat3( ${R0.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case Dr:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function C0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+gx(i.getShaderSource(t),l)}else return r}function yx(i,t){let e=xx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _x={[Fc]:"Linear",[kc]:"Reinhard",[Bc]:"Cineon",[zc]:"ACESFilmic",[Hc]:"AgX",[Vc]:"Neutral",[Gc]:"Custom"};function vx(i,t){let e=_x[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yl=new Z;function Mx(){_e.getLuminanceCoefficients(yl);let i=yl.x.toFixed(4),t=yl.y.toFixed(4),e=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function Sx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function ao(i){return i!==""}function I0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function P0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(i){return i.replace(Tx,Ex)}function Ex(i,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dh(e)}var Ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L0(i){return i.replace(Ax,Rx)}function Rx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function N0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Cx={[Jr]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function Ix(i){return Cx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Px={[cr]:"ENVMAP_MODE_REFRACTION"};function Lx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Px[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nx={[Oc]:"ENVMAP_BLENDING_MULTIPLY",[$u]:"ENVMAP_BLENDING_MIX",[Ku]:"ENVMAP_BLENDING_ADD"};function Dx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Nx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ux(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,c=Ix(e),a=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Lx(e),u=Dx(e),f=bx(e),d=Sx(r),g=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ao).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ao).join(`
`),m.length>0&&(m+=`
`)):(y=[N0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),m=[N0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?de.tonemapping_pars_fragment:"",e.toneMapping!==Si?vx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,yx("linearToOutputTexel",e.outputColorSpace),Mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ao).join(`
`)),o=dh(o),o=I0(o,e),o=P0(o,e),l=dh(l),l=I0(l,e),l=P0(l,e),o=L0(o),l=L0(l),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+y+o,M=p+m+l,v=A0(s,s.VERTEX_SHADER,_),b=A0(s,s.FRAGMENT_SHADER,M);s.attachShader(g,v),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(v)||"",L=s.getShaderInfoLog(b)||"",A=I.trim(),N=O.trim(),C=L.trim(),D=!0,E=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,b);else{let U=C0(s,v,"vertex"),B=C0(s,b,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+A+`
`+U+`
`+B)}else A!==""?ae("WebGLProgram: Program Info Log:",A):(N===""||C==="")&&(E=!1);E&&(R.diagnostics={runnable:D,programLog:A,vertexShader:{log:N,prefix:y},fragmentShader:{log:C,prefix:m}})}s.deleteShader(v),s.deleteShader(b),x=new ur(s,g),S=wx(s,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,px)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=b,this}var Ox=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mh(t),e.set(t,n)),n}},mh=class{constructor(t){this.id=Ox++,this.code=t,this.usedTimes=0}};function Fx(i){return i===us||i===io||i===so}function kx(i,t,e,n,s,r){let o=new er,l=new ph,c=new Set,a=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,S,T,R,I,O){let L=R.fog,A=I.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,C=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,D=t.get(x.envMap||N,C),E=f[x.type],U=n.precision;x.precision!==null&&(U=n.getMaxPrecision(x.precision),U!==x.precision&&ae("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));let B=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,H=B!==void 0?B.length:0,Y=0;A.morphAttributes.position!==void 0&&(Y=1),A.morphAttributes.normal!==void 0&&(Y=2),A.morphAttributes.color!==void 0&&(Y=3);let Q,W,et,ft;if(E){let It=Ti[E];Q=It.vertexShader,W=It.fragmentShader}else{Q=x.vertexShader,W=x.fragmentShader;let It=l.getVertexShaderStage(x),Le=l.getFragmentShaderStage(x);l.update(x,It,Le),et=It.id,ft=Le.id}let ct=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),yt=I.isInstancedMesh===!0,Et=I.isBatchedMesh===!0,_t=!!x.map,ie=!!x.matcap,Yt=!!D,te=Yt&&D.isPMREMTexture===!0,Ae=!!x.aoMap,rt=!!x.lightMap,$t=!!x.bumpMap&&x.wireframe===!1,jt=!!x.normalMap,ue=!!x.displacementMap,Ct=!!x.emissiveMap,re=!!x.metalnessMap,he=!!x.roughnessMap,it=x.anisotropy>0,G=x.clearcoat>0,kt=x.diffuseRoughness>0,Bt=x.dispersion>0,ee=x.retroreflectivity>0,dt=x.iridescence>0,Kt=x.sheen>0,wt=x.transmission>0,Pt=it&&!!x.anisotropyMap,z=G&&!!x.clearcoatMap,P=G&&!!x.clearcoatNormalMap,q=G&&!!x.clearcoatRoughnessMap,gt=kt&&!!x.diffuseRoughnessMap,ht=dt&&!!x.iridescenceMap,Mt=dt&&!!x.iridescenceThicknessMap,bt=Kt&&!!x.sheenColorMap,st=Kt&&!!x.sheenRoughnessMap,at=!!x.specularMap,vt=!!x.specularColorMap,V=!!x.specularIntensityMap,ut=wt&&!!x.transmissionMap,nt=wt&&!!x.thicknessMap,Tt=!!x.gradientMap,St=!!x.alphaMap,j=x.alphaTest>0,Dt=!!x.alphaHash,Zt=!!x.extensions,pt=Si;x.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(pt=i.toneMapping);let Ot=te?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,oe={shaderID:E,shaderType:x.type,shaderName:x.name,vertexShader:Q,fragmentShader:W,defines:x.defines,customVertexShaderID:et,customFragmentShaderID:ft,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:Et,batchingColor:Et&&I._colorsTexture!==null,instancing:yt,instancingColor:yt&&I.instanceColor!==null,instancingMorph:yt&&I.morphTexture!==null,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:_t,matcap:ie,envMap:Yt,envMapMode:Yt&&D.mapping,envMapPMREM:te,envMapMaxLod:te?Ot.length-1:null,envMapSize:te?Ot[0].width:null,aoMap:Ae,lightMap:rt,bumpMap:$t,normalMap:jt,displacementMap:ue,emissiveMap:Ct,normalMapObjectSpace:jt&&x.normalMapType===t0,normalMapTangentSpace:jt&&x.normalMapType===gl,packedNormalMap:jt&&x.normalMapType===gl&&Fx(x.normalMap.format),metalnessMap:re,roughnessMap:he,anisotropy:it,anisotropyMap:Pt,clearcoat:G,clearcoatMap:z,clearcoatNormalMap:P,clearcoatRoughnessMap:q,diffuseRoughness:kt,diffuseRoughnessMap:gt,dispersion:Bt,retroreflection:ee,iridescence:dt,iridescenceMap:ht,iridescenceThicknessMap:Mt,sheen:Kt,sheenColorMap:bt,sheenRoughnessMap:st,specularMap:at,specularColorMap:vt,specularIntensityMap:V,transmission:wt,transmissionMap:ut,thicknessMap:nt,gradientMap:Tt,opaque:x.transparent===!1&&x.blending===lr&&x.alphaToCoverage===!1,alphaMap:St,alphaTest:j,alphaHash:Dt,combine:x.combine,mapUv:_t&&d(x.map.channel),aoMapUv:Ae&&d(x.aoMap.channel),lightMapUv:rt&&d(x.lightMap.channel),bumpMapUv:$t&&d(x.bumpMap.channel),normalMapUv:jt&&d(x.normalMap.channel),displacementMapUv:ue&&d(x.displacementMap.channel),emissiveMapUv:Ct&&d(x.emissiveMap.channel),metalnessMapUv:re&&d(x.metalnessMap.channel),roughnessMapUv:he&&d(x.roughnessMap.channel),anisotropyMapUv:Pt&&d(x.anisotropyMap.channel),clearcoatMapUv:z&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:P&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:st&&d(x.sheenRoughnessMap.channel),specularMapUv:at&&d(x.specularMap.channel),specularColorMapUv:vt&&d(x.specularColorMap.channel),specularIntensityMapUv:V&&d(x.specularIntensityMap.channel),transmissionMapUv:ut&&d(x.transmissionMap.channel),thicknessMapUv:nt&&d(x.thicknessMap.channel),alphaMapUv:St&&d(x.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(jt||it),vertexNormals:!!A.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!A.attributes.uv&&(_t||St),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||A.attributes.normal===void 0&&jt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:K,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:Y,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:_t&&x.map.isVideoTexture===!0&&_e.getTransfer(x.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ct&&x.emissiveMap.isVideoTexture===!0&&_e.getTransfer(x.emissiveMap.colorSpace)===Ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jn,flipSided:x.side===wn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||Et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return oe.vertexUv1s=c.has(1),oe.vertexUv2s=c.has(2),oe.vertexUv3s=c.has(3),c.clear(),oe}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let T in x.defines)S.push(T),S.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(m(S,x),p(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let S=f[x.type],T;if(S){let R=Ti[S];T=p0.clone(R.uniforms)}else T=x.uniforms;return T}function M(x,S){let T=h.get(S);return T!==void 0?++T.usedTimes:(T=new Ux(i,S,x,s),a.push(T),h.set(S,T)),T}function v(x){if(--x.usedTimes===0){let S=a.indexOf(x);a[S]=a[a.length-1],a.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){l.remove(x)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:a,dispose:w}}function Bx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,c){i.get(o)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function zx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function D0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function U0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,g,y,m,p){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:p},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=g,_.materialVariant=o(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=m,_.group=p),t++,_}function c(f,d,g,y,m,p,_){_.reversedDepth===!0&&(m=-m);let M=l(f,d,g,y,m,p);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):e.push(M)}function a(f,d,g,y,m,p){let _=l(f,d,g,y,m,p);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||zx),n.length>1&&n.sort(d||D0),s.length>1&&s.sort(d||D0)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:a,finish:u,sort:h}}function Gx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new U0,i.set(n,[o])):s>=r.length?(o=new U0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Hx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new Se};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":e={color:new Se,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function Vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Wx=0;function Xx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function qx(i){let t=new Hx,e=Vx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new Z);let s=new Z,r=new zt,o=new zt;function l(a){let h=0,u=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,_=0,M=0,v=0,b=0,w=0,x=0,S=0,T=0,R=0;a.sort(Xx);for(let O=0,L=a.length;O<L;O++){let A=a[O],N=A.color,C=A.intensity,D=A.distance,E=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===us?E=A.shadow.map.texture:E=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=N.r*C,u+=N.g*C,f+=N.b*C;else if(A.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(A.sh.coefficients[U],C);R++}else if(A.isSunLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let B=A.shadow,H=e.get(A);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[g]=H,n.sunShadowMap[g]=E;let Y=B.getViewportCount();for(let Q=0;Q<Y;Q++)n.sunShadowMatrix[y+Q]=B.getMatrix(Q),n.sunShadowCascade[y+Q]=B._cascadeData[Q];y+=Y,g++}n.sun[d]=U,d++}else if(A.isDirectionalLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let B=A.shadow,H=e.get(A);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=E,n.directionalShadowMatrix[m]=A.shadow.matrix,b++}n.directional[m]=U,m++}else if(A.isSpotLight){let U=t.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(N).multiplyScalar(C),U.distance=D,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,n.spot[_]=U;let B=A.shadow;if(A.map&&(n.spotLightMap[S]=A.map,S++,B.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[_]=B.matrix,A.castShadow){let H=e.get(A);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=E,x++}_++}else if(A.isRectAreaLight){let U=t.get(A);U.color.copy(N).multiplyScalar(C),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),n.rectArea[M]=U,M++}else if(A.isPointLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let B=A.shadow,H=e.get(A);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,H.shadowCameraNear=B.camera.near,H.shadowCameraFar=B.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=E,n.pointShadowMatrix[p]=A.shadow.matrix,w++}n.point[p]=U,p++}else if(A.isHemisphereLight){let U=t.get(A);U.skyColor.copy(A.color).multiplyScalar(C),U.groundColor.copy(A.groundColor).multiplyScalar(C),n.hemi[v]=U,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==_||I.rectAreaLength!==M||I.hemiLength!==v||I.numSunShadows!==g||I.numDirectionalShadows!==b||I.numPointShadows!==w||I.numSpotShadows!==x||I.numSpotMaps!==S||I.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,I.sunLength=d,I.directionalLength=m,I.pointLength=p,I.spotLength=_,I.rectAreaLength=M,I.hemiLength=v,I.numSunShadows=g,I.numDirectionalShadows=b,I.numPointShadows=w,I.numSpotShadows=x,I.numSpotMaps=S,I.numLightProbes=R,n.version=Wx++)}function c(a,h){let u=0,f=0,d=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let _=0,M=a.length;_<M;_++){let v=a[_];if(v.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(v.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:n}}function O0(i){let t=new qx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function a(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:a,pushLight:o,pushShadow:l}}function Yx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new O0(i),t.set(s,[l])):r>=o.length?(l=new O0(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jx=`uniform sampler2D shadow_pass;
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
}`,$x=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],Kx=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],F0=new zt,oo=new Z,ch=new Z;function jx(i,t,e){let n=new ws,s=new ve,r=new ve,o=new He,l=new ga,c=new xa,a={},h=e.maxTextureSize,u={[hs]:wn,[wn]:hs,[Jn]:Jn},f=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Zx,fragmentShader:Jx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new zn;g.setAttribute("position",new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Be(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let p=this.type;this.render=function(w,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Uu&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);let T=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ts),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=p!==this.type;L&&x.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(N=>N.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,N=w.length;A<N;A++){let C=w[A],D=C.shadow;if(D===void 0){ae("WebGLShadowMap:",C,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let E=D.getFrameExtents();s.multiply(E),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/E.x),s.x=r.x*E.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/E.y),s.y=r.y*E.y,D.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=U,D.map===null||L===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===ar){if(C.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Bn(s.x,s.y,{format:us,type:li,minFilter:cn,magFilter:cn,generateMipmaps:!1}),D.map.texture.name=C.name+".shadowMap",D.map.depthTexture=new Gi(s.x,s.y,ai),D.map.depthTexture.name=C.name+".shadowMapDepth",D.map.depthTexture.format=zi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=sn,D.map.depthTexture.magFilter=sn}else C.isPointLight?(D.map=new lo(s.x),D.map.depthTexture=new Hr(s.x,oi)):(D.map=new Bn(s.x,s.y),D.map.depthTexture=new Gi(s.x,s.y,oi)),D.map.depthTexture.name=C.name+".shadowMap",D.map.depthTexture.format=zi,this.type===Jr?(D.map.depthTexture.compareFunction=U?Qc:jc,D.map.depthTexture.minFilter=cn,D.map.depthTexture.magFilter=cn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=sn,D.map.depthTexture.magFilter=sn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let B=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();C.isPointLight!==!0&&D.updateMatrices(C,S);let H=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:S.layers;for(let Y=0;Y<B;Y++){let Q=D.getCamera(Y);if(C.isPointLight){let W=D.camera,et=D.matrix,ft=C.distance||W.far;ft!==W.far&&(W.far=ft,W.updateProjectionMatrix()),oo.setFromMatrixPosition(C.matrixWorld),W.position.copy(oo),ch.copy(W.position),ch.add($x[Y]),W.up.copy(Kx[Y]),W.lookAt(ch),W.updateMatrixWorld(),et.makeTranslation(-oo.x,-oo.y,-oo.z),F0.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),D._frustum.setFromProjectionMatrix(F0,W.coordinateSystem,W.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(D.map),i.clear());let W=D.getViewport(Y);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),O.viewport(o)}n=D.getFrustum(Y),v(x,S,Q,C,H,this.type)}D.isPointLightShadow!==!0&&this.type===ar&&_(D,S),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,R,I)};function _(w,x){let S=t.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Bn(s.x,s.y,{format:us,type:li}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,d,y,null)}function M(w,x,S,T){let R=null,I=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?c:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,L=x.uuid,A=a[O];A===void 0&&(A={},a[O]=A);let N=A[L];N===void 0&&(N=R.clone(),A[L]=N,x.addEventListener("dispose",b)),R=N}if(R.visible=x.visible,R.wireframe=x.wireframe,T===ar?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=S}return R}function v(w,x,S,T,R,I){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===ar)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let A=t.update(w),N=w.material;if(Array.isArray(N)){let C=A.groups;for(let D=0,E=C.length;D<E;D++){let U=C[D],B=N[U.materialIndex];if(B&&B.visible){let H=M(w,B,T,I);w.onBeforeShadow(i,w,x,S,A,H,U),i.renderBufferDirect(S,null,A,H,w,U),w.onAfterShadow(i,w,x,S,A,H,U)}}}else if(N.visible){let C=M(w,N,T,I);w.onBeforeShadow(i,w,x,S,A,C,null),i.renderBufferDirect(S,null,A,C,w,null),w.onAfterShadow(i,w,x,S,A,C,null)}}let L=w.children;for(let A=0,N=L.length;A<N;A++)v(L[A],x,S,T,R,I)}function b(w){w.target.removeEventListener("dispose",b);for(let S in a){let T=a[S],R=w.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}function Qx(i,t){function e(){let V=!1,ut=new He,nt=null,Tt=new He(0,0,0,0);return{setMask:function(St){nt!==St&&!V&&(i.colorMask(St,St,St,St),nt=St)},setLocked:function(St){V=St},setClear:function(St,j,Dt,Zt,pt){pt===!0&&(St*=Zt,j*=Zt,Dt*=Zt),ut.set(St,j,Dt,Zt),Tt.equals(ut)===!1&&(i.clearColor(St,j,Dt,Zt),Tt.copy(ut))},reset:function(){V=!1,nt=null,Tt.set(-1,0,0,0)}}}function n(){let V=!1,ut=!1,nt=null,Tt=null,St=null;return{setReversed:function(j){if(ut!==j){let Dt=t.get("EXT_clip_control");j?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ut=j;let Zt=St;St=null,this.setClear(Zt)}},getReversed:function(){return ut},setTest:function(j){j?K(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(j){nt!==j&&!V&&(i.depthMask(j),nt=j)},setFunc:function(j){if(ut&&(j=u0[j]),Tt!==j){switch(j){case ta:i.depthFunc(i.NEVER);break;case ea:i.depthFunc(i.ALWAYS);break;case na:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case ia:i.depthFunc(i.EQUAL);break;case sa:i.depthFunc(i.GEQUAL);break;case ra:i.depthFunc(i.GREATER);break;case oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=j}},setLocked:function(j){V=j},setClear:function(j){St!==j&&(St=j,ut&&(j=1-j),i.clearDepth(j))},reset:function(){V=!1,nt=null,Tt=null,St=null,ut=!1}}}function s(){let V=!1,ut=null,nt=null,Tt=null,St=null,j=null,Dt=null,Zt=null,pt=null;return{setTest:function(Ot){V||(Ot?K(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(Ot){ut!==Ot&&!V&&(i.stencilMask(Ot),ut=Ot)},setFunc:function(Ot,oe,It){(nt!==Ot||Tt!==oe||St!==It)&&(i.stencilFunc(Ot,oe,It),nt=Ot,Tt=oe,St=It)},setOp:function(Ot,oe,It){(j!==Ot||Dt!==oe||Zt!==It)&&(i.stencilOp(Ot,oe,It),j=Ot,Dt=oe,Zt=It)},setLocked:function(Ot){V=Ot},setClear:function(Ot){pt!==Ot&&(i.clearStencil(Ot),pt=Ot)},reset:function(){V=!1,ut=null,nt=null,Tt=null,St=null,j=null,Dt=null,Zt=null,pt=null}}}let r=new e,o=new n,l=new s,c={},a=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],y=null,m=!1,p=null,_=null,M=null,v=null,b=null,w=null,x=null,S=new Se(0,0,0),T=0,R=!1,I=null,O=null,L=null,A=null,N=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,E=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(E=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=E>=1):U.indexOf("OpenGL ES")!==-1&&(E=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=E>=2);let B=null,H={},Y=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),W=new He().fromArray(Y),et=new He().fromArray(Q);function ft(V,ut,nt,Tt){let St=new Uint8Array(4),j=i.createTexture();i.bindTexture(V,j),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<nt;Dt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(ut+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return j}let ct={};ct[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),K(i.DEPTH_TEST),o.setFunc(Ks),$t(!1),jt(Ic),K(i.CULL_FACE),Ae(Ts);function K(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function yt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Et(V,ut){return f[V]!==ut?(i.bindFramebuffer(V,ut),f[V]=ut,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ut),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function _t(V,ut){let nt=g,Tt=!1;if(V){nt=d.get(ut),nt===void 0&&(nt=[],d.set(ut,nt));let St=V.textures;if(nt.length!==St.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Dt=St.length;j<Dt;j++)nt[j]=i.COLOR_ATTACHMENT0+j;nt.length=St.length,Tt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(nt)}function ie(V){return y!==V?(i.useProgram(V),y=V,!0):!1}let Yt={[Hi]:i.FUNC_ADD,[Ou]:i.FUNC_SUBTRACT,[Fu]:i.FUNC_REVERSE_SUBTRACT};Yt[ku]=i.MIN,Yt[Bu]=i.MAX;let te={[$r]:i.ZERO,[Es]:i.ONE,[zu]:i.SRC_COLOR,[Dc]:i.SRC_ALPHA,[Xu]:i.SRC_ALPHA_SATURATE,[Kr]:i.DST_COLOR,[Hu]:i.DST_ALPHA,[Gu]:i.ONE_MINUS_SRC_COLOR,[Uc]:i.ONE_MINUS_SRC_ALPHA,[Wu]:i.ONE_MINUS_DST_COLOR,[Vu]:i.ONE_MINUS_DST_ALPHA,[qu]:i.CONSTANT_COLOR,[Yu]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Ju]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(V,ut,nt,Tt,St,j,Dt,Zt,pt,Ot){if(V===Ts){m===!0&&(yt(i.BLEND),m=!1);return}if(m===!1&&(K(i.BLEND),m=!0),V!==Ia){if(V!==p||Ot!==R){if((_!==Hi||b!==Hi)&&(i.blendEquation(i.FUNC_ADD),_=Hi,b=Hi),Ot)switch(V){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFunc(i.ONE,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:le("WebGLState: Invalid blending: ",V);break}else switch(V){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lc:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",V);break}M=null,v=null,w=null,x=null,S.set(0,0,0),T=0,p=V,R=Ot}return}St=St||ut,j=j||nt,Dt=Dt||Tt,(ut!==_||St!==b)&&(i.blendEquationSeparate(Yt[ut],Yt[St]),_=ut,b=St),(nt!==M||Tt!==v||j!==w||Dt!==x)&&(i.blendFuncSeparate(te[nt],te[Tt],te[j],te[Dt]),M=nt,v=Tt,w=j,x=Dt),(Zt.equals(S)===!1||pt!==T)&&(i.blendColor(Zt.r,Zt.g,Zt.b,pt),S.copy(Zt),T=pt),p=V,R=!1}function rt(V,ut){V.side===Jn?yt(i.CULL_FACE):K(i.CULL_FACE);let nt=V.side===wn;ut&&(nt=!nt),$t(nt),V.blending===lr&&V.transparent===!1?Ae(Ts):Ae(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Tt=V.stencilWrite;l.setTest(Tt),Tt&&(l.setMask(V.stencilWriteMask),l.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),l.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ct(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $t(V){I!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),I=V)}function jt(V){V!==Nu?(K(i.CULL_FACE),V!==O&&(V===Ic?i.cullFace(i.BACK):V===Du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),O=V}function ue(V){V!==L&&(D&&i.lineWidth(V),L=V)}function Ct(V,ut,nt){V?(K(i.POLYGON_OFFSET_FILL),(A!==ut||N!==nt)&&(A=ut,N=nt,o.getReversed()&&(ut=-ut,nt=-nt),i.polygonOffset(ut,nt))):yt(i.POLYGON_OFFSET_FILL)}function re(V){V?K(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function he(V){V===void 0&&(V=i.TEXTURE0+C-1),B!==V&&(i.activeTexture(V),B=V)}function it(V,ut,nt){nt===void 0&&(B===null?nt=i.TEXTURE0+C-1:nt=B);let Tt=H[nt];Tt===void 0&&(Tt={type:void 0,texture:void 0},H[nt]=Tt),(Tt.type!==V||Tt.texture!==ut)&&(B!==nt&&(i.activeTexture(nt),B=nt),i.bindTexture(V,ut||ct[V]),Tt.type=V,Tt.texture=ut)}function G(){let V=H[B];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function kt(){try{i.compressedTexImage2D(...arguments)}catch(V){le("WebGLState:",V)}}function Bt(){try{i.compressedTexImage3D(...arguments)}catch(V){le("WebGLState:",V)}}function ee(){try{i.texSubImage2D(...arguments)}catch(V){le("WebGLState:",V)}}function dt(){try{i.texSubImage3D(...arguments)}catch(V){le("WebGLState:",V)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){le("WebGLState:",V)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){le("WebGLState:",V)}}function Pt(){try{i.texStorage2D(...arguments)}catch(V){le("WebGLState:",V)}}function z(){try{i.texStorage3D(...arguments)}catch(V){le("WebGLState:",V)}}function P(){try{i.texImage2D(...arguments)}catch(V){le("WebGLState:",V)}}function q(){try{i.texImage3D(...arguments)}catch(V){le("WebGLState:",V)}}function gt(V){return u[V]!==void 0?u[V]:i.getParameter(V)}function ht(V,ut){u[V]!==ut&&(i.pixelStorei(V,ut),u[V]=ut)}function Mt(V){W.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),W.copy(V))}function bt(V){et.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),et.copy(V))}function st(V,ut){let nt=a.get(ut);nt===void 0&&(nt=new WeakMap,a.set(ut,nt));let Tt=nt.get(V);Tt===void 0&&(Tt=i.getUniformBlockIndex(ut,V.name),i.uniformBlockBinding(ut,Tt,Tt),nt.set(V,Tt))}function at(V,ut,nt){let St=a.get(ut).get(V);c[St]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,nt),c[St]=nt)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,H={},f={},c={},d=new WeakMap,g=[],y=null,m=!1,p=null,_=null,M=null,v=null,b=null,w=null,x=null,S=new Se(0,0,0),T=0,R=!1,I=null,O=null,L=null,A=null,N=null,W.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:K,disable:yt,bindFramebuffer:Et,drawBuffers:_t,useProgram:ie,setBlending:Ae,setMaterial:rt,setFlipSided:$t,setCullFace:jt,setLineWidth:ue,setPolygonOffset:Ct,setScissorTest:re,activeTexture:he,bindTexture:it,unbindTexture:G,compressedTexImage2D:kt,compressedTexImage3D:Bt,texImage2D:P,texImage3D:q,pixelStorei:ht,getParameter:gt,updateUBOMapping:st,uniformBlockBinding:at,texStorage2D:Pt,texStorage3D:z,texSubImage2D:ee,texSubImage3D:dt,compressedTexSubImage2D:Kt,compressedTexSubImage3D:wt,scissor:Mt,viewport:bt,reset:vt}}function t2(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new ve,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,y=new FinalizationRegistry(z=>g.delete(z)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(z,P){return m?new OffscreenCanvas(z,P):Or("canvas")}function _(z,P,q){let gt=1,ht=Pt(z);if((ht.width>q||ht.height>q)&&(gt=q/Math.max(ht.width,ht.height)),gt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Mt=Math.floor(gt*ht.width),bt=Math.floor(gt*ht.height);f===void 0&&(f=p(Mt,bt));let st=P?p(Mt,bt):f;return st.width=Mt,st.height=bt,st.getContext("2d").drawImage(z,0,0,Mt,bt),ae("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Mt+"x"+bt+")."),st}else return"data"in z&&ae("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),z;return z}function M(z){return z.generateMipmaps}function v(z){i.generateMipmap(z)}function b(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(z,P,q,gt,ht,Mt=!1){if(z!==null){if(i[z]!==void 0)return i[z];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let bt;gt&&(bt=t.get("EXT_texture_norm16"),bt||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=P;if(P===i.RED&&(q===i.FLOAT&&(st=i.R32F),q===i.HALF_FLOAT&&(st=i.R16F),q===i.UNSIGNED_BYTE&&(st=i.R8),q===i.UNSIGNED_SHORT&&bt&&(st=bt.R16_EXT),q===i.SHORT&&bt&&(st=bt.R16_SNORM_EXT)),P===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.R8UI),q===i.UNSIGNED_SHORT&&(st=i.R16UI),q===i.UNSIGNED_INT&&(st=i.R32UI),q===i.BYTE&&(st=i.R8I),q===i.SHORT&&(st=i.R16I),q===i.INT&&(st=i.R32I)),P===i.RG&&(q===i.FLOAT&&(st=i.RG32F),q===i.HALF_FLOAT&&(st=i.RG16F),q===i.UNSIGNED_BYTE&&(st=i.RG8),q===i.UNSIGNED_SHORT&&bt&&(st=bt.RG16_EXT),q===i.SHORT&&bt&&(st=bt.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RG8UI),q===i.UNSIGNED_SHORT&&(st=i.RG16UI),q===i.UNSIGNED_INT&&(st=i.RG32UI),q===i.BYTE&&(st=i.RG8I),q===i.SHORT&&(st=i.RG16I),q===i.INT&&(st=i.RG32I)),P===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RGB8UI),q===i.UNSIGNED_SHORT&&(st=i.RGB16UI),q===i.UNSIGNED_INT&&(st=i.RGB32UI),q===i.BYTE&&(st=i.RGB8I),q===i.SHORT&&(st=i.RGB16I),q===i.INT&&(st=i.RGB32I)),P===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),q===i.UNSIGNED_INT&&(st=i.RGBA32UI),q===i.BYTE&&(st=i.RGBA8I),q===i.SHORT&&(st=i.RGBA16I),q===i.INT&&(st=i.RGBA32I)),P===i.RGB&&(q===i.UNSIGNED_SHORT&&bt&&(st=bt.RGB16_EXT),q===i.SHORT&&bt&&(st=bt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),P===i.RGBA){let at=Mt?Dr:_e.getTransfer(ht);q===i.FLOAT&&(st=i.RGBA32F),q===i.HALF_FLOAT&&(st=i.RGBA16F),q===i.UNSIGNED_BYTE&&(st=at===Ie?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&bt&&(st=bt.RGBA16_EXT),q===i.SHORT&&bt&&(st=bt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function x(z,P){let q;return z?P===null||P===oi||P===Rs?q=i.DEPTH24_STENCIL8:P===ai?q=i.DEPTH32F_STENCIL8:P===hr&&(q=i.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===oi||P===Rs?q=i.DEPTH_COMPONENT24:P===ai?q=i.DEPTH_COMPONENT32F:P===hr&&(q=i.DEPTH_COMPONENT16),q}function S(z,P){return M(z)===!0||z.isFramebufferTexture&&z.minFilter!==sn&&z.minFilter!==cn?Math.log2(Math.max(P.width,P.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?P.mipmaps.length:1}function T(z){let P=new WeakRef(z);n.get(z).__ref=P,g.add(P),y.register(z,P,P)}function R(z){let P=n.get(z).__ref;P!==void 0&&(g.delete(P),y.unregister(P))}function I(z){L(z.target)}function O(z){A(z.target)}function L(z){z.removeEventListener("dispose",I),R(z),C(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&u.delete(z)}function A(z){z.removeEventListener("dispose",O),R(z),E(z)}function N(){for(let z of g){let P=z.deref();P!==void 0&&(P.isRenderTarget===!0?A(P):L(P))}g.clear(),u.clear()}function C(z){let P=n.get(z);if(P.__webglInit===void 0)return;let q=z.source,gt=d.get(q);if(gt){let ht=gt[P.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&D(z),Object.keys(gt).length===0&&d.delete(q)}n.remove(z)}function D(z){let P=n.get(z);i.deleteTexture(P.__webglTexture);let q=z.source,gt=d.get(q);delete gt[P.__cacheKey],o.memory.textures--}function E(z){let P=n.get(z);P.__depthDisposeCallback&&P.__depthDisposeCallback();let q=z.depthTexture;if(q&&q.renderTarget===z&&L(q),z.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(P.__webglFramebuffer[ht]))for(let Mt=0;Mt<P.__webglFramebuffer[ht].length;Mt++)i.deleteFramebuffer(P.__webglFramebuffer[ht][Mt]);else i.deleteFramebuffer(P.__webglFramebuffer[ht]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[ht])}else{if(Array.isArray(P.__webglFramebuffer))for(let ht=0;ht<P.__webglFramebuffer.length;ht++)i.deleteFramebuffer(P.__webglFramebuffer[ht]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ht=0;ht<P.__webglColorRenderbuffer.length;ht++)P.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[ht]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let gt=z.textures;for(let ht=0,Mt=gt.length;ht<Mt;ht++){let bt=n.get(gt[ht]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(gt[ht])}n.remove(z)}let U=0;function B(){U=0}function H(){return U}function Y(z){U=z}function Q(){let z=U;return z>=s.maxTextures&&ae("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,z}function W(z){let P=[];return P.push(z.wrapS),P.push(z.wrapT),P.push(z.wrapR||0),P.push(z.magFilter),P.push(z.minFilter),P.push(z.anisotropy),P.push(z.internalFormat),P.push(z.format),P.push(z.type),P.push(z.generateMipmaps),P.push(z.mipmapsAutoUpdate),P.push(z.premultiplyAlpha),P.push(z.flipY),P.push(z.unpackAlignment),P.push(z.colorSpace),P.join()}function et(z,P){let q=n.get(z);if(z.isVideoTexture&&Kt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&q.__version!==z.version){let gt=z.image;if(gt===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(q,z,P);return}}else z.isExternalTexture&&(q.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+P)}function ft(z,P){let q=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&q.__version!==z.version){rt(q,z,P);return}else z.isExternalTexture&&(q.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+P)}function ct(z,P){let q=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&q.__version!==z.version){rt(q,z,P);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+P)}function K(z,P){let q=n.get(z);if(z.version>0&&q.__version!==z.version){$t(q,z,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+P)}let yt={[js]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[aa]:i.MIRRORED_REPEAT},Et={[sn]:i.NEAREST,[ju]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Na]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},_t={[n0]:i.NEVER,[th]:i.ALWAYS,[i0]:i.LESS,[jc]:i.LEQUAL,[s0]:i.EQUAL,[Qc]:i.GEQUAL,[r0]:i.GREATER,[o0]:i.NOTEQUAL};function ie(z,P){if(P.type===ai&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===cn||P.magFilter===Na||P.magFilter===jr||P.magFilter===ri||P.minFilter===cn||P.minFilter===Na||P.minFilter===jr||P.minFilter===ri)&&ae("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,yt[P.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,yt[P.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,yt[P.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,Et[P.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,Et[P.minFilter]),P.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,_t[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===sn||P.minFilter!==jr&&P.minFilter!==ri||P.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Yt(z,P){let q=!1;z.__webglInit===void 0&&(z.__webglInit=!0,P.addEventListener("dispose",I),T(P));let gt=P.source,ht=d.get(gt);ht===void 0&&(ht={},d.set(gt,ht));let Mt=W(P);if(Mt!==z.__cacheKey){ht[Mt]===void 0&&(ht[Mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ht[Mt].usedTimes++;let bt=ht[z.__cacheKey];bt!==void 0&&(ht[z.__cacheKey].usedTimes--,bt.usedTimes===0&&D(P)),z.__cacheKey=Mt,z.__webglTexture=ht[Mt].texture}return q}function te(z,P,q){return Math.floor(Math.floor(z/q)/P)}function Ae(z,P,q,gt){let Mt=z.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,q,gt,P.data);else{Mt.sort((V,ut)=>V.start-ut.start);let bt=0;for(let V=1;V<Mt.length;V++){let ut=Mt[bt],nt=Mt[V],Tt=ut.start+ut.count,St=te(nt.start,P.width,4),j=te(ut.start,P.width,4);nt.start<=Tt+1&&St===j&&te(nt.start+nt.count-1,P.width,4)===St?ut.count=Math.max(ut.count,nt.start+nt.count-ut.start):(++bt,Mt[bt]=nt)}Mt.length=bt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let V=0,ut=Mt.length;V<ut;V++){let nt=Mt[V],Tt=Math.floor(nt.start/4),St=Math.ceil(nt.count/4),j=Tt%P.width,Dt=Math.floor(Tt/P.width),Zt=St,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,j,Dt,Zt,pt,q,gt,P.data)}z.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function rt(z,P,q){let gt=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(gt=i.TEXTURE_3D);let ht=Yt(z,P),Mt=P.source;e.bindTexture(gt,z.__webglTexture,i.TEXTURE0+q);let bt=n.get(Mt);if(Mt.version!==bt.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let pt=_e.getPrimaries(_e.workingColorSpace),Ot=P.colorSpace===hi?null:_e.getPrimaries(P.colorSpace),oe=P.colorSpace===hi||pt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let at=_(P.image,!1,s.maxTextureSize);at=wt(P,at);let vt=r.convert(P.format,P.colorSpace),V=r.convert(P.type),ut=w(P.internalFormat,vt,V,P.normalized,P.colorSpace,P.isVideoTexture);ie(gt,P);let nt,Tt=P.mipmaps,St=P.isVideoTexture!==!0,j=bt.__version===void 0||ht===!0,Dt=Mt.dataReady,Zt=S(P,at);if(P.isDepthTexture)ut=x(P.format===Vi,P.type),j&&(St?e.texStorage2D(i.TEXTURE_2D,1,ut,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,ut,at.width,at.height,0,vt,V,null));else if(P.isDataTexture)if(Tt.length>0){St&&j&&e.texStorage2D(i.TEXTURE_2D,Zt,ut,Tt[0].width,Tt[0].height);for(let pt=0,Ot=Tt.length;pt<Ot;pt++)nt=Tt[pt],St?Dt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,nt.width,nt.height,vt,V,nt.data):e.texImage2D(i.TEXTURE_2D,pt,ut,nt.width,nt.height,0,vt,V,nt.data);P.generateMipmaps=!1}else St?(j&&e.texStorage2D(i.TEXTURE_2D,Zt,ut,at.width,at.height),Dt&&Ae(P,at,vt,V)):e.texImage2D(i.TEXTURE_2D,0,ut,at.width,at.height,0,vt,V,at.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){St&&j&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,ut,Tt[0].width,Tt[0].height,at.depth);for(let pt=0,Ot=Tt.length;pt<Ot;pt++)if(nt=Tt[pt],P.format!==ci)if(vt!==null)if(St){if(Dt)if(P.layerUpdates.size>0){let oe=ah(nt.width,nt.height,P.format,P.type);for(let It of P.layerUpdates){let Le=nt.data.subarray(It*oe/nt.data.BYTES_PER_ELEMENT,(It+1)*oe/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,It,nt.width,nt.height,1,vt,Le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,nt.width,nt.height,at.depth,vt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,ut,nt.width,nt.height,at.depth,0,nt.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,nt.width,nt.height,at.depth,vt,V,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,ut,nt.width,nt.height,at.depth,0,vt,V,nt.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{St&&j&&e.texStorage2D(i.TEXTURE_2D,Zt,ut,Tt[0].width,Tt[0].height);for(let pt=0,Ot=Tt.length;pt<Ot;pt++)nt=Tt[pt],P.format!==ci?vt!==null?St?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,nt.width,nt.height,vt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,ut,nt.width,nt.height,0,nt.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Dt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,nt.width,nt.height,vt,V,nt.data):e.texImage2D(i.TEXTURE_2D,pt,ut,nt.width,nt.height,0,vt,V,nt.data)}else if(P.isDataArrayTexture)if(St){if(j&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,ut,at.width,at.height,at.depth),Dt)if(P.layerUpdates.size>0){let pt=ah(at.width,at.height,P.format,P.type);for(let Ot of P.layerUpdates){let oe=at.data.subarray(Ot*pt/at.data.BYTES_PER_ELEMENT,(Ot+1)*pt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,at.width,at.height,1,vt,V,oe)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,vt,V,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ut,at.width,at.height,at.depth,0,vt,V,at.data);else if(P.isData3DTexture)St?(j&&e.texStorage3D(i.TEXTURE_3D,Zt,ut,at.width,at.height,at.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,vt,V,at.data)):e.texImage3D(i.TEXTURE_3D,0,ut,at.width,at.height,at.depth,0,vt,V,at.data);else if(P.isFramebufferTexture){if(j)if(St)e.texStorage2D(i.TEXTURE_2D,Zt,ut,at.width,at.height);else{let pt=at.width,Ot=at.height;for(let oe=0;oe<Zt;oe++)e.texImage2D(i.TEXTURE_2D,oe,ut,pt,Ot,0,vt,V,null),pt>>=1,Ot>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in i){let pt=i.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),at.parentNode!==pt){pt.appendChild(at),u.add(P),pt.onpaint=Ot=>{let oe=Ot.changedElements;for(let It of u)oe.includes(It.image)&&(It.needsUpdate=!0)},pt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{let oe=i.RGBA,It=i.RGBA,Le=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,oe,It,Le,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Tt.length>0){if(St&&j){let pt=Pt(Tt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,ut,pt.width,pt.height)}for(let pt=0,Ot=Tt.length;pt<Ot;pt++)nt=Tt[pt],St?Dt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,vt,V,nt):e.texImage2D(i.TEXTURE_2D,pt,ut,vt,V,nt);P.generateMipmaps=!1}else if(St){if(j){let pt=Pt(at);e.texStorage2D(i.TEXTURE_2D,Zt,ut,pt.width,pt.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,V,at)}else e.texImage2D(i.TEXTURE_2D,0,ut,vt,V,at);M(P)&&P.mipmapsAutoUpdate===!0&&v(gt),bt.__version=Mt.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function $t(z,P,q){if(P.image.length!==6)return;let gt=Yt(z,P),ht=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+q);let Mt=n.get(ht);if(ht.version!==Mt.__version||gt===!0){e.activeTexture(i.TEXTURE0+q);let bt=_e.getPrimaries(_e.workingColorSpace),st=P.colorSpace===hi?null:_e.getPrimaries(P.colorSpace),at=P.colorSpace===hi||bt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let vt=P.isCompressedTexture||P.image[0].isCompressedTexture,V=P.image[0]&&P.image[0].isDataTexture,ut=[];for(let It=0;It<6;It++)!vt&&!V?ut[It]=_(P.image[It],!0,s.maxCubemapSize):ut[It]=V?P.image[It].image:P.image[It],ut[It]=wt(P,ut[It]);let nt=ut[0],Tt=r.convert(P.format,P.colorSpace),St=r.convert(P.type),j=w(P.internalFormat,Tt,St,P.normalized,P.colorSpace),Dt=P.isVideoTexture!==!0,Zt=Mt.__version===void 0||gt===!0,pt=ht.dataReady,Ot=S(P,nt);ie(i.TEXTURE_CUBE_MAP,P);let oe;if(P.isDepthTexture){if(j=x(P.format===Vi,P.type),Zt)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,j,nt.width,nt.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,j,nt.width,nt.height,0,Tt,St,null)}else if(vt){Dt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,j,nt.width,nt.height);for(let It=0;It<6;It++){oe=ut[It].mipmaps;for(let Le=0;Le<oe.length;Le++){let tn=oe[Le];P.format!==ci?Tt!==null?Dt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Le,0,0,tn.width,tn.height,Tt,tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Le,j,tn.width,tn.height,0,tn.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Le,0,0,tn.width,tn.height,Tt,St,tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Le,j,tn.width,tn.height,0,Tt,St,tn.data)}}}else{if(oe=P.mipmaps,Dt&&Zt){oe.length>0&&Ot++;let It=Pt(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,j,It.width,It.height)}for(let It=0;It<6;It++)if(V){Dt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,ut[It].width,ut[It].height,Tt,St,ut[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,j,ut[It].width,ut[It].height,0,Tt,St,ut[It].data);for(let Le=0;Le<oe.length;Le++){let Ki=oe[Le].image[It].image;Dt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Le+1,0,0,Ki.width,Ki.height,Tt,St,Ki.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Le+1,j,Ki.width,Ki.height,0,Tt,St,Ki.data)}}else{Dt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,Tt,St,ut[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,j,Tt,St,ut[It]);for(let Le=0;Le<oe.length;Le++){let tn=oe[Le];Dt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Le+1,0,0,Tt,St,tn.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Le+1,j,Tt,St,tn.image[It])}}}M(P)&&P.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Mt.__version=ht.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function jt(z,P,q,gt,ht,Mt){let bt=r.convert(q.format,q.colorSpace),st=r.convert(q.type),at=w(q.internalFormat,bt,st,q.normalized,q.colorSpace),vt=n.get(P),V=n.get(q);if(V.__renderTarget=P,!vt.__hasExternalTextures){let ut=Math.max(1,P.width>>Mt),nt=Math.max(1,P.height>>Mt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,Mt,at,ut,nt,P.depth,0,bt,st,null):e.texImage2D(ht,Mt,at,ut,nt,0,bt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),dt(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,ht,V.__webglTexture,0,ee(P)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,ht,V.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(z,P,q){if(i.bindRenderbuffer(i.RENDERBUFFER,z),P.depthBuffer){let gt=P.depthTexture,ht=gt&&gt.isDepthTexture?gt.type:null,Mt=x(P.stencilBuffer,ht),bt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(P),Mt,P.width,P.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(P),Mt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,z)}else{let gt=P.textures;for(let ht=0;ht<gt.length;ht++){let Mt=gt[ht],bt=r.convert(Mt.format,Mt.colorSpace),st=r.convert(Mt.type),at=w(Mt.internalFormat,bt,st,Mt.normalized,Mt.colorSpace);dt(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(P),at,P.width,P.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(P),at,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,at,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(z,P,q){let gt=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(P.depthTexture);ht.__renderTarget=P;let Mt=gt?P.depthTexture.image[0]:P.depthTexture.image;(!ht.__webglTexture||Mt.width!==P.width||Mt.height!==P.height)&&(Mt.width=P.width,Mt.height=P.height,P.depthTexture.needsUpdate=!0),gt?K(P.depthTexture,0):et(P.depthTexture,0);let bt=ht.__webglTexture,st=ee(P),at=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,vt=P.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===zi)dt(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,at,bt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,vt,at,bt,0);else if(P.depthTexture.format===Vi)dt(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,at,bt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,vt,at,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(z){let P=n.get(z),q=z.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==z.depthTexture){let gt=z.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),gt){let ht=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,gt.removeEventListener("dispose",ht)};gt.addEventListener("dispose",ht),P.__depthDisposeCallback=ht}P.__boundDepthTexture=gt}if(z.depthTexture&&!P.__autoAllocateDepthBuffer)if(q)for(let gt=0;gt<6;gt++)Ct(P.__webglFramebuffer[gt],z,gt);else z.texture.mipmaps.length>0?Ct(P.__webglFramebuffer[0],z,0):Ct(P.__webglFramebuffer,z,0);else if(q){P.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[gt]),P.__webglDepthbuffer[gt]===void 0)P.__webglDepthbuffer[gt]=i.createRenderbuffer(),ue(P.__webglDepthbuffer[gt],z,!1);else{let ht=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=P.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,Mt)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),ue(P.__webglDepthbuffer,z,!1);else{let ht=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(z,P,q){let gt=n.get(z);P!==void 0&&jt(gt.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&re(z)}function it(z){let P=z.texture,q=n.get(z),gt=n.get(P);z.addEventListener("dispose",O),T(z);let ht=z.textures,Mt=z.isWebGLCubeRenderTarget===!0,bt=ht.length>1;if(bt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=P.version,o.memory.textures++),Mt){q.__webglFramebuffer=[];for(let st=0;st<6;st++)if(P.mipmaps.length>0){q.__webglFramebuffer[st]=[];for(let at=0;at<P.mipmaps.length;at++)q.__webglFramebuffer[st][at]=i.createFramebuffer()}else q.__webglFramebuffer[st]=i.createFramebuffer()}else{if(P.mipmaps.length>0){q.__webglFramebuffer=[];for(let st=0;st<P.mipmaps.length;st++)q.__webglFramebuffer[st]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(bt)for(let st=0,at=ht.length;st<at;st++){let vt=n.get(ht[st]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&dt(z)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let st=0;st<ht.length;st++){let at=ht[st];q.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[st]);let vt=r.convert(at.format,at.colorSpace),V=r.convert(at.type),ut=w(at.internalFormat,vt,V,at.normalized,at.colorSpace,z.isXRRenderTarget===!0),nt=ee(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,ut,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,q.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(q.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),ie(i.TEXTURE_CUBE_MAP,P);for(let st=0;st<6;st++)if(P.mipmaps.length>0)for(let at=0;at<P.mipmaps.length;at++)jt(q.__webglFramebuffer[st][at],z,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,at);else jt(q.__webglFramebuffer[st],z,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);M(P)?v(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let st=0,at=ht.length;st<at;st++){let vt=ht[st],V=n.get(vt),ut=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ut=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,V.__webglTexture),ie(ut,vt),jt(q.__webglFramebuffer,z,vt,i.COLOR_ATTACHMENT0+st,ut,0),M(vt)&&v(ut)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(st=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,gt.__webglTexture),ie(st,P),P.mipmaps.length>0)for(let at=0;at<P.mipmaps.length;at++)jt(q.__webglFramebuffer[at],z,P,i.COLOR_ATTACHMENT0,st,at);else jt(q.__webglFramebuffer,z,P,i.COLOR_ATTACHMENT0,st,0);M(P)?v(st):P.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&re(z)}function G(z){let P=z.textures;for(let q=0,gt=P.length;q<gt;q++){let ht=P[q];if(M(ht)&&ht.mipmapsAutoUpdate===!0){let Mt=b(z),bt=n.get(ht).__webglTexture;e.bindTexture(Mt,bt),v(Mt),e.unbindTexture()}}}let kt=[];function Bt(z){if(z.samples>0){if(dt(z)===!1){let P=z.textures,q=z.width,gt=z.height,ht=i.COLOR_BUFFER_BIT,Mt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(z),st=P.length>1;if(st)for(let vt=0;vt<P.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let vt=0;vt<P.length;vt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);let V=n.get(P[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,q,gt,0,0,q,gt,ht,i.NEAREST),c===!0&&(kt.length=0,kt.push(i.COLOR_ATTACHMENT0+vt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&kt.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let vt=0;vt<P.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);let V=n.get(P[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,V,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&c){let P=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ee(z){return Math.min(s.maxSamples,z.samples)}function dt(z){let P=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Kt(z){let P=o.render.frame;h.get(z)!==P&&(h.set(z,P),z.update())}function wt(z,P){let q=z.colorSpace,gt=z.format,ht=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||q!==Nr&&q!==hi&&(_e.getTransfer(q)===Ie?(gt!==ci||ht!==Hn)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",q)),P}function Pt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(a.width=z.naturalWidth||z.width,a.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(a.width=z.displayWidth,a.height=z.displayHeight):(a.width=z.width,a.height=z.height),a}this.allocateTextureUnit=Q,this.resetTextureUnits=B,this.getTextureUnits=H,this.setTextureUnits=Y,this.setTexture2D=et,this.setTexture2DArray=ft,this.setTexture3D=ct,this.setTextureCube=K,this.rebindTextures=he,this.setupRenderTarget=it,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=dt,this.dispose=N}function e2(i,t){function e(n,s=hi){let r,o=_e.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===Ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xc)return i.BYTE;if(n===qc)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===Da)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===Jc)return i.ALPHA;if(n===$c)return i.RGB;if(n===ci)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===Kc)return i.RED;if(n===Fa)return i.RED_INTEGER;if(n===us)return i.RG;if(n===ka)return i.RG_INTEGER;if(n===Ba)return i.RGBA_INTEGER;if(n===Qr||n===to||n===eo||n===no)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===Ga||n===Ha||n===Va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===io||n===Ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ya)return r.COMPRESSED_R11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===io)return r.COMPRESSED_RG11_EAC;if(n===Ja)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$a||n===Ka||n===ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$a)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hl||n===ul||n===fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hl)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===pl||n===so||n===ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===so)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var n2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i2=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bi({vertexShader:n2,fragmentShader:i2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new Wr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",c=1,a=null,h=null,u=null,f=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new gh,p={},_=e.getContextAttributes(),M=null,v=null,b=[],w=[],x=new ve,S=null,T=null,R=new Sn;R.viewport=new He;let I=new Sn;I.viewport=new He;let O=[R,I],L=new Ca,A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let et=b[W];return et===void 0&&(et=new nr,b[W]=et),et.getTargetRaySpace()},this.getControllerGrip=function(W){let et=b[W];return et===void 0&&(et=new nr,b[W]=et),et.getGripSpace()},this.getHand=function(W){let et=b[W];return et===void 0&&(et=new nr,b[W]=et),et.getHandSpace()};function C(W){let et=w.indexOf(W.inputSource);if(et===-1)return;let ft=b[et];ft!==void 0&&(ft.update(W.inputSource,W.frame,a||o),ft.dispatchEvent({type:W.type,data:W.inputSource}))}function D(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",E);for(let W=0;W<b.length;W++){let et=w[W];et!==null&&(w[W]=null,b[W].disconnect(et))}A=null,N=null,m.reset();for(let W in p)delete p[W];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),T!==null){let W=T.camera;W.fov=T.fov,W.zoom=T.zoom,W.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,n.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||o},this.setReferenceSpace=function(W){a=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",D),s.addEventListener("inputsourceschange",E),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,ct=null,K=null;_.depth&&(K=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=_.stencil?Vi:zi,ct=_.stencil?Rs:oi);let yt={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Bn(f.textureWidth,f.textureHeight,{format:ci,type:Hn,depthTexture:new Gi(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ft={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Bn(d.framebufferWidth,d.framebufferHeight,{format:ci,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),a=null,o=await s.requestReferenceSpace(l),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function E(W){for(let et=0;et<W.removed.length;et++){let ft=W.removed[et],ct=w.indexOf(ft);ct>=0&&(w[ct]=null,b[ct].disconnect(ft))}for(let et=0;et<W.added.length;et++){let ft=W.added[et],ct=w.indexOf(ft);if(ct===-1){for(let yt=0;yt<b.length;yt++)if(yt>=w.length){w.push(ft),ct=yt;break}else if(w[yt]===null){w[yt]=ft,ct=yt;break}if(ct===-1)break}let K=b[ct];K&&K.connect(ft)}}function U(W,et){et===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(et.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let et=W.near,ft=W.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),L.near=I.near=R.near=et,L.far=I.far=R.far=ft,(A!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),A=L.near,N=L.far),L.layers.mask=W.layers.mask|6,R.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let ct=W.parent,K=L.cameras;U(L,ct);for(let yt=0;yt<K.length;yt++)U(K[yt],ct);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),T===null&&W.isPerspectiveCamera&&(T={camera:W,fov:W.fov,zoom:W.zoom}),B(W,L,ct)};function B(W,et,ft){ft===null?W.matrix.copy(et.matrixWorld):(W.matrix.copy(ft.matrixWorld),W.matrix.invert(),W.matrix.multiply(et.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ca*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(W){return p[W]};let H=null;function Y(W,et){if(h=et.getViewerPose(a||o),g=et,h!==null){let ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let ct=!1;ft.length!==L.cameras.length&&(L.cameras.length=0,ct=!0);for(let _t=0;_t<ft.length;_t++){let ie=ft[_t],Yt=null;if(d!==null)Yt=d.getViewport(ie);else{let Ae=u.getViewSubImage(f,ie);Yt=Ae.viewport,_t===0&&(t.setRenderTargetTextures(v,Ae.colorTexture,Ae.depthStencilTexture),t.setRenderTarget(v))}let te=O[_t];te===void 0&&(te=new Sn,te.layers.enable(_t),te.viewport=new He,O[_t]=te),te.matrix.fromArray(ie.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ie.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),_t===0&&(L.matrix.copy(te.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ct===!0&&L.cameras.push(te)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let _t=u.getDepthInformation(ft[0]);_t&&_t.isValid&&_t.texture&&m.init(_t,s.renderState)}if(K&&K.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let _t=0;_t<ft.length;_t++){let ie=ft[_t].camera;if(ie){let Yt=p[ie];Yt||(Yt=new Vr,p[ie]=Yt);let te=u.getCameraImage(ie);Yt.sourceTexture=te}}}}for(let ft=0;ft<b.length;ft++){let ct=w[ft],K=b[ft];ct!==null&&K!==void 0&&K.update(ct,et,a||o)}H&&H(W,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let Q=new k0;Q.setAnimationLoop(Y),this.setAnimationLoop=function(W){H=W},this.dispose=function(){}}},s2=new zt,Z0=new ce;Z0.set(-1,0,0,0,1,0,0,0,1);function r2(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,sh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,M,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?c(m,p,_,M):p.isSpriteMaterial?a(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(s2.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Z0),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function o2(i,t,e,n){let s={},r={};function o(_,M){let v=M.program;n.uniformBlockBinding(_,v,s[_.id])}function l(_,M){let v=s[_.id];v===void 0&&(g(_),v=c(_),s[_.id]=v,_.addEventListener("dispose",m));let b=M.program;n.updateUBOMapping(_,b);let w=t.render.frame;r[_.id]!==w&&(a(_),r[_.id]=w)}function c(_){let M=i.createBuffer(),v=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function a(_){let M=s[_.id],v=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,x=v.length;w<x;w++){let S=v[w];if(Array.isArray(S))for(let T=0,R=S.length;T<R;T++)h(S[T],w,T,b);else h(S,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,v,b){if(f(_,M,v,b)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let T=0;T<x.length;T++){let R=x[T],I=y(R,!0);u(R,_.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function u(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function f(_,M,v,b){let w=_.value,x=M+"_"+v;if(Array.isArray(w)){b[x]===void 0&&(b[x]=[]);let S=b[x],T=!1;for(let R=0;R<w.length;R++)d(w[R],S,R)===!0&&(T=!0);return T}return d(w,b,x)}function d(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let b=M[v];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function g(_){let M=_.uniforms,v=0,b=16;for(let x=0,S=M.length;x<S;x++){let T=Array.isArray(M[x])?M[x]:[M[x]];for(let R=0,I=T.length;R<I;R++){let O=T[R],L=Array.isArray(O.value)?O.value:[O.value],A=Array.isArray(M[x])||Array.isArray(O.value),N=v;for(let D=0,E=L.length;D<E;D++){let U=L[D],B=y(U,A),H=v%b,Y=H%B.boundary,Q=H+Y;v+=Y,Q!==0&&b-Q<B.storage&&(v+=b-Q),D===0&&(N=v),v+=B.storage}let C=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new C((v-N)/Float32Array.BYTES_PER_ELEMENT),O.__offset=N}}let w=v%b;return w>0&&(v+=b-w),_.__size=v,_.__cache={},this}function y(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:l,dispose:p}}var a2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function l2(){return wi===null&&(wi=new da(a2,16,16,us,li),wi.name="DFG_LUT",wi.minFilter=cn,wi.magFilter=cn,wi.wrapS=_i,wi.wrapT=_i,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var vl=class{constructor(t={}){let{canvas:e=l0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:a=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Hn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=d,m=new Set([Ba,ka,Fa]),p=new Set([Hn,oi,hr,Rs,Ua,Oa]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,w=null,x=[],S=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,O=null,L=null,A=null,N=null;this._outputColorSpace=mn;let C=0,D=0,E=null,U=-1,B=null,H=new He,Y=new He,Q=null,W=new Se(0),et=0,ft=e.width,ct=e.height,K=1,yt=null,Et=null,_t=new He(0,0,ft,ct),ie=new He(0,0,ft,ct),Yt=!1,te=new ws,Ae=new pa,rt=!1,$t=!1,jt=new zt,ue=new Z,Ct=new He,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function it(){return E===null?K:1}let G=n;function kt(F,X){return e.getContext(F,X)}let Bt,ee,dt,Kt,wt,Pt,z,P,q,gt,ht,Mt,bt,st,at,vt,V,ut,nt,Tt,St,j,Dt;try{let F={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:a,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",It,!1),G===null){let X="webgl2";if(G=kt(X,F),G===null)throw kt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(F){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",It,!1),le("WebGLRenderer: "+F.message),F}function Zt(){Bt=new _g(G),Bt.init(),St=new e2(G,Bt),ee=new lg(G,Bt,t,St),dt=new Qx(G,Bt),ee.reversedDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),L=G.createFramebuffer(),A=G.createFramebuffer(),N=G.createFramebuffer(),Kt=new bg(G),wt=new Bx,Pt=new t2(G,Bt,dt,wt,ee,St,Kt),z=new yg(R),P=new wp(G),j=new og(G,P),q=new vg(G,P,Kt,j),gt=new wg(G,q,P,j,Kt),ut=new Sg(G,ee,Pt),at=new cg(wt),ht=new kx(R,z,Bt,ee,j,at),Mt=new r2(R,wt),bt=new Gx,st=new Yx(Bt),V=new rg(R,z,dt,gt,g,c),vt=new jx(R,gt,ee),Dt=new o2(G,Kt,ee,dt),nt=new ag(G,Bt,Kt),Tt=new Mg(G,Bt,Kt),Kt.programs=ht.programs,R.capabilities=ee,R.extensions=Bt,R.properties=wt,R.renderLists=bt,R.shadowMap=vt,R.state=dt,R.info=Kt}y!==Hn&&(T=new Eg(y,e.width,e.height,l,s,r));let pt=new xh(R,G);this.xr=pt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let F=Bt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Bt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(F){F!==void 0&&(K=F,this.setSize(ft,ct,!1))},this.getSize=function(F){return F.set(ft,ct)},this.setSize=function(F,X,tt=!0){if(pt.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=F,ct=X,e.width=Math.floor(F*K),e.height=Math.floor(X*K),tt===!0&&(e.style.width=F+"px",e.style.height=X+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,F,X)},this.getDrawingBufferSize=function(F){return F.set(ft*K,ct*K).floor()},this.setDrawingBufferSize=function(F,X,tt){ft=F,ct=X,K=tt,e.width=Math.floor(F*tt),e.height=Math.floor(X*tt),this.setViewport(0,0,F,X)},this.setEffects=function(F){if(y===Hn){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let X=0;X<F.length;X++)if(F[X].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(H)},this.getViewport=function(F){return F.copy(_t)},this.setViewport=function(F,X,tt,J){F.isVector4?_t.set(F.x,F.y,F.z,F.w):_t.set(F,X,tt,J),dt.viewport(H.copy(_t).multiplyScalar(it()).round())},this.getScissor=function(F){return F.copy(ie)},this.setScissor=function(F,X,tt,J){F.isVector4?ie.set(F.x,F.y,F.z,F.w):ie.set(F,X,tt,J),dt.scissor(Y.copy(ie).multiplyScalar(it()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(F){dt.setScissorTest(Yt=F)},this.setOpaqueSort=function(F){yt=F},this.setTransparentSort=function(F){Et=F},this.getClearColor=function(F){return F.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(F=!0,X=!0,tt=!0){let J=0;if(F){let $=!1;if(E!==null){let Rt=E.texture.format;$=m.has(Rt)}if($){let Rt=E.texture.type,Gt=p.has(Rt),At=V.getClearColor(),Nt=V.getClearAlpha(),Wt=At.r,fe=At.g,xe=At.b;Gt?(_[0]=Wt,_[1]=fe,_[2]=xe,_[3]=Nt,G.clearBufferuiv(G.COLOR,0,_)):(M[0]=Wt,M[1]=fe,M[2]=xe,M[3]=Nt,G.clearBufferiv(G.COLOR,0,M))}else J|=G.COLOR_BUFFER_BIT}X&&(J|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(J|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&G.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),O=F},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",It,!1),V.dispose(),bt.dispose(),st.dispose(),Pt.dispose(),wt.dispose(),z.dispose(),gt.dispose(),q.dispose(),j.dispose(),Dt.dispose(),ht.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",tu),pt.removeEventListener("sessionend",eu),ms.stop()};function Ot(F){F.preventDefault(),nh("WebGLRenderer: Context Lost."),I=!0}function oe(){nh("WebGLRenderer: Context Restored."),I=!1;let F=Kt.autoReset,X=vt.enabled,tt=vt.autoUpdate,J=vt.needsUpdate,$=vt.type;Zt(),Kt.autoReset=F,vt.enabled=X,vt.autoUpdate=tt,vt.needsUpdate=J,vt.type=$}function It(F){le("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Le(F){let X=F.target;X.removeEventListener("dispose",Le),tn(X)}function tn(F){Ki(F),wt.remove(F)}function Ki(F){let X=wt.get(F).programs;X!==void 0&&(X.forEach(function(tt){ht.releaseProgram(tt)}),F.isShaderMaterial&&ht.releaseShaderCache(F))}this.renderBufferDirect=function(F,X,tt,J,$,Rt){X===null&&(X=re);let Gt=$.isMesh&&$.matrixWorld.determinantAffine()<0,At=Fd(F,X,tt,J,$);dt.setMaterial(J,Gt);let Nt=tt.index,Wt=1;if(J.wireframe===!0){if(Nt=q.getWireframeAttribute(tt),Nt===void 0)return;Wt=2}let fe=tt.drawRange,xe=tt.attributes.position,Ht=fe.start*Wt,ye=(fe.start+fe.count)*Wt;Rt!==null&&(Ht=Math.max(Ht,Rt.start*Wt),ye=Math.min(ye,(Rt.start+Rt.count)*Wt)),Nt!==null?(Ht=Math.max(Ht,0),ye=Math.min(ye,Nt.count)):xe!=null&&(Ht=Math.max(Ht,0),ye=Math.min(ye,xe.count));let Ze=ye-Ht;if(Ze<0||Ze===1/0)return;j.setup($,J,At,tt,Nt);let Fe,Oe=nt;if(Nt!==null&&(Fe=P.get(Nt),Oe=Tt,Oe.setIndex(Fe)),$.isMesh)J.wireframe===!0?(dt.setLineWidth(J.wireframeLinewidth*it()),Oe.setMode(G.LINES)):Oe.setMode(G.TRIANGLES);else if($.isLine){let un=J.linewidth;un===void 0&&(un=1),dt.setLineWidth(un*it()),$.isLineSegments?Oe.setMode(G.LINES):$.isLineLoop?Oe.setMode(G.LINE_LOOP):Oe.setMode(G.LINE_STRIP)}else $.isPoints?Oe.setMode(G.POINTS):$.isSprite&&Oe.setMode(G.TRIANGLES);if($.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))Oe.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let un=$._multiDrawStarts,Vt=$._multiDrawCounts,bn=$._multiDrawCount,Re=Nt?P.get(Nt).bytesPerElement:1,gs=wt.get(J).currentProgram.getUniforms();for(let fn=0;fn<bn;fn++)gs.setValue(G,"_gl_DrawID",fn),Oe.render(un[fn]/Re,Vt[fn])}else if($.isInstancedMesh)Oe.renderInstances(Ht,Ze,$.count);else if(tt.isInstancedBufferGeometry){let un=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Vt=Math.min(tt.instanceCount,un);Oe.renderInstances(Ht,Ze,Vt)}else Oe.render(Ht,Ze)};function Qh(F,X,tt,J){O!==null&&F.isNodeMaterial&&O.setObject(J,F),rt===!0&&at.setState(F,tt,!1),F.transparent===!0&&F.side===Jn&&F.forceSinglePass===!1?(F.side=wn,F.needsUpdate=!0,Er(F,X,J),F.side=hs,F.needsUpdate=!0,Er(F,X,J),F.side=Jn):Er(F,X,J)}this.compile=function(F,X,tt=null){tt===null&&(tt=F),O!==null&&O.renderStart(F,X,tt),w=st.get(tt),w.init(X),S.push(w),tt.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),F!==tt&&F.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),$t=this.localClippingEnabled,rt=at.init(this.clippingPlanes,$t),rt===!0&&at.setGlobalState(this.clippingPlanes,X),O!==null&&vt.render(w.state.shadowsArray,tt,X);let J=new Set;return F.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Rt=$.material;if(Rt)if(Array.isArray(Rt))for(let Gt=0;Gt<Rt.length;Gt++){let At=Rt[Gt];Qh(At,tt,X,$),J.add(At)}else Qh(Rt,tt,X,$),J.add(Rt)}),w=S.pop(),O!==null&&O.renderEnd(),J},this.compileAsync=function(F,X,tt=null){let J=this.compile(F,X,tt);return new Promise($=>{function Rt(){if(J.forEach(function(Gt){let Nt=wt.get(Gt).currentProgram;(Nt===void 0||Nt.isReady())&&J.delete(Gt)}),J.size===0){$(F);return}setTimeout(Rt,10)}Bt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let tc=null;function Ud(F){tc&&tc(F)}function tu(){ms.stop()}function eu(){ms.start()}let ms=new k0;ms.setAnimationLoop(Ud),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(F){tc=F,pt.setAnimationLoop(F),F===null?ms.stop():ms.start()},pt.addEventListener("sessionstart",tu),pt.addEventListener("sessionend",eu),this.render=function(F,X){if(X!==void 0&&X.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(F,X);let tt=pt.enabled===!0&&pt.isPresenting===!0,J=T!==null&&(E===null||tt)&&T.begin(R,E);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(X),X=pt.getCamera()),F.isScene===!0&&F.onBeforeRender(R,F,X,E),w=st.get(F,S.length),w.init(X),w.state.textureUnits=Pt.getTextureUnits(),S.push(w),jt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Ae.setFromArrayCamera(X):te.setFromProjectionMatrix(jt,qn,X.reversedDepth),$t=this.localClippingEnabled,rt=at.init(this.clippingPlanes,$t),b=bt.get(F,x.length),b.init(),x.push(b),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Gt=R.xr.getDepthSensingMesh();Gt!==null&&ec(Gt,X,-1/0,R.sortObjects)}ec(F,X,0,R.sortObjects),b.finish(),O!==null&&O.updateLights(w.state.lightsArray),R.sortObjects===!0&&b.sort(yt,Et),he=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,he&&V.addToRenderList(b,F),this.info.autoReset===!0&&this.info.reset(),rt===!0&&at.beginShadows();let $=w.state.shadowsArray;if(vt.render($,F,X),rt===!0&&at.endShadows(),(J&&T.hasRenderPass())===!1){let Gt=b.opaque,At=b.transmissive;if(w.setupLights(),X.isArrayCamera){let Nt=X.cameras;if(At.length>0)for(let Wt=0,fe=Nt.length;Wt<fe;Wt++){let xe=Nt[Wt];iu(Gt,At,F,xe)}he&&V.render(F);for(let Wt=0,fe=Nt.length;Wt<fe;Wt++){let xe=Nt[Wt];nu(b,F,xe,xe.viewport)}}else At.length>0&&iu(Gt,At,F,X),he&&V.render(F),nu(b,F,X)}E!==null&&D===0&&(Pt.updateMultisampleRenderTarget(E),Pt.updateRenderTargetMipmap(E)),J&&T.end(R),F.isScene===!0&&F.onAfterRender(R,F,X),j.resetDefaultState(),U=-1,B=null,S.pop(),S.length>0?(w=S[S.length-1],Pt.setTextureUnits(w.state.textureUnits),rt===!0&&at.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,O!==null&&O.renderEnd()};function ec(F,X,tt,J){if(F.visible===!1)return;if(F.layers.test(X.layers)){if(F.isGroup)tt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(X);else if(F.isLight)w.pushLight(F),F.castShadow&&w.pushShadow(F);else if(F.isSprite){let Gt=X.isArrayCamera?Ae:te;if(!F.frustumCulled||F.intersectsFrustum(Gt)){J&&Ct.setFromMatrixPosition(F.matrixWorld).applyMatrix4(jt);let At=gt.update(F),Nt=F.material;Nt.visible&&b.push(F,At,Nt,tt,Ct.z,null,X)}}else if(F.isMesh||F.isLine||F.isPoints){let Gt=X.isArrayCamera?Ae:te;if(!F.frustumCulled||F.intersectsFrustum(Gt)){let At=gt.update(F),Nt=F.material;if(J&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Ct.copy(F.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Ct.copy(At.boundingSphere.center)),Ct.applyMatrix4(F.matrixWorld).applyMatrix4(jt)),Array.isArray(Nt)){let Wt=At.groups;for(let fe=0,xe=Wt.length;fe<xe;fe++){let Ht=Wt[fe],ye=Nt[Ht.materialIndex];ye&&ye.visible&&b.push(F,At,ye,tt,Ct.z,Ht,X)}}else Nt.visible&&b.push(F,At,Nt,tt,Ct.z,null,X)}}}let Rt=F.children;for(let Gt=0,At=Rt.length;Gt<At;Gt++)ec(Rt[Gt],X,tt,J)}function nu(F,X,tt,J){let{opaque:$,transmissive:Rt,transparent:Gt}=F;w.setupLightsView(tt),rt===!0&&at.setGlobalState(R.clippingPlanes,tt),J&&dt.viewport(H.copy(J)),$.length>0&&Io($,X,tt),Rt.length>0&&Io(Rt,X,tt),Gt.length>0&&Io(Gt,X,tt),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function iu(F,X,tt,J){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[J.id]===void 0){let Ht=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[J.id]=new Bn(1,1,{generateMipmaps:!0,type:Ht?li:Hn,minFilter:ri,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Rt=w.state.transmissionRenderTarget[J.id],Gt=J.viewport||H;Rt.setSize(Gt.z*R.transmissionResolutionScale,Gt.w*R.transmissionResolutionScale);let At=R.getRenderTarget(),Nt=R.getActiveCubeFace(),Wt=R.getActiveMipmapLevel();R.setRenderTarget(Rt),R.getClearColor(W),et=R.getClearAlpha(),et<1&&R.setClearColor(16777215,.5),R.clear(),he&&V.render(tt);let fe=R.toneMapping;R.toneMapping=Si;let xe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),w.setupLightsView(J),rt===!0&&at.setGlobalState(R.clippingPlanes,J),Io(F,tt,J),Pt.updateMultisampleRenderTarget(Rt),Pt.updateRenderTargetMipmap(Rt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let ye=0,Ze=X.length;ye<Ze;ye++){let Fe=X[ye],{object:Oe,geometry:un,material:Vt,group:bn}=Fe;if(Vt.side===Jn&&Oe.layers.test(J.layers)){let Re=Vt.side;Vt.side=wn,Vt.needsUpdate=!0,su(Oe,tt,J,un,Vt,bn),Vt.side=Re,Vt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Pt.updateMultisampleRenderTarget(Rt),Pt.updateRenderTargetMipmap(Rt))}R.setRenderTarget(At,Nt,Wt),R.setClearColor(W,et),xe!==void 0&&(J.viewport=xe),R.toneMapping=fe}function Io(F,X,tt){let J=X.isScene===!0?X.overrideMaterial:null;for(let $=0,Rt=F.length;$<Rt;$++){let Gt=F[$],{object:At,geometry:Nt,group:Wt}=Gt,fe=Gt.material;fe.allowOverride===!0&&J!==null&&(fe=J),At.layers.test(tt.layers)&&su(At,X,tt,Nt,fe,Wt)}}function su(F,X,tt,J,$,Rt){O!==null&&$.isNodeMaterial&&O.setObject(F,$),F.onBeforeRender(R,X,tt,J,$,Rt),F.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),$.onBeforeRender(R,X,tt,J,F,Rt),$.transparent===!0&&$.side===Jn&&$.forceSinglePass===!1?($.side=wn,$.needsUpdate=!0,R.renderBufferDirect(tt,X,J,$,F,Rt),$.side=hs,$.needsUpdate=!0,R.renderBufferDirect(tt,X,J,$,F,Rt),$.side=Jn):R.renderBufferDirect(tt,X,J,$,F,Rt),F.onAfterRender(R,X,tt,J,$,Rt)}function ru(F){let X=0;for(let tt of F)tt.texture!==null&&X++;return X}function Er(F,X,tt){X.isScene!==!0&&(X=re);let J=wt.get(F),$=w.state.lights,Rt=w.state.shadowsArray,Gt=$.state.version,At=ht.getParameters(F,$.state,Rt,X,tt,w.state.lightProbeGridArray),Nt=ht.getProgramCacheKey(At),Wt=J.programs;J.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?X.environment:null,J.fog=X.fog;let fe=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;J.envMap=z.get(F.envMap||J.environment,fe),J.envMapRotation=J.environment!==null&&F.envMap===null?X.environmentRotation:F.envMapRotation,Wt===void 0&&(F.addEventListener("dispose",Le),Wt=new Map,J.programs=Wt,J.programVariants=new Map);let xe=Wt.get(Nt);if(xe!==void 0){if(J.currentProgram===xe&&J.lightsStateVersion===Gt)return au(F,At),xe}else At.uniforms=ht.getUniforms(F),O!==null&&F.isNodeMaterial&&O.build(F,tt,At),F.onBeforeCompile(At,R),xe=ht.acquireProgram(At,Nt),Wt.set(Nt,xe),J.uniforms=At.uniforms;let Ht=J.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Ht.clippingPlanes=at.uniform),au(F,At),J.needsLights=Bd(F),J.lightsStateVersion=Gt,J.needsLights&&(Ht.ambientLightColor.value=$.state.ambient,Ht.lightProbe.value=$.state.probe,Ht.sunLights.value=$.state.sun,Ht.sunLightShadows.value=$.state.sunShadow,Ht.directionalLights.value=$.state.directional,Ht.directionalLightShadows.value=$.state.directionalShadow,Ht.spotLights.value=$.state.spot,Ht.spotLightShadows.value=$.state.spotShadow,Ht.rectAreaLights.value=$.state.rectArea,Ht.ltc_1.value=$.state.rectAreaLTC1,Ht.ltc_2.value=$.state.rectAreaLTC2,Ht.pointLights.value=$.state.point,Ht.pointLightShadows.value=$.state.pointShadow,Ht.hemisphereLights.value=$.state.hemi,Ht.sunShadowMatrix.value=$.state.sunShadowMatrix,Ht.sunShadowCascade.value=$.state.sunShadowCascade,Ht.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ht.spotLightMatrix.value=$.state.spotLightMatrix,Ht.spotLightMap.value=$.state.spotLightMap,Ht.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=ru(w.state.lightProbeGridArray),J.currentProgram=xe,J.uniformsList=null,xe}function Od(F,X,tt,J,$){let Rt=wt.get(F),Gt=Rt.currentProgram.id+","+J+","+$,At=Rt.programVariants.get(Gt);return At===void 0?(At=Er(F,X,tt),Rt.programVariants.set(Gt,At)):(Rt.currentProgram=At,Rt.uniformsList=null,Rt.outputColorSpace=J,Rt.toneMapping=$),At}function ou(F){if(F.uniformsList===null){let X=F.currentProgram.getUniforms();F.uniformsList=ur.seqWithValue(X.seq,F.uniforms)}return F.uniformsList}function au(F,X){let tt=wt.get(F);tt.outputColorSpace=X.outputColorSpace,tt.batching=X.batching,tt.batchingColor=X.batchingColor,tt.instancing=X.instancing,tt.instancingColor=X.instancingColor,tt.instancingMorph=X.instancingMorph,tt.skinning=X.skinning,tt.morphTargets=X.morphTargets,tt.morphNormals=X.morphNormals,tt.morphColors=X.morphColors,tt.morphTargetsCount=X.morphTargetsCount,tt.numClippingPlanes=X.numClippingPlanes,tt.numIntersection=X.numClipIntersection,tt.vertexAlphas=X.vertexAlphas,tt.vertexTangents=X.vertexTangents,tt.toneMapping=X.toneMapping}function Fd(F,X,tt,J,$){X.isScene!==!0&&(X=re),Pt.resetTextureUnits();let Rt=X.fog,Gt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?X.environment:null,At=E===null?R.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:_e.workingColorSpace,Nt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Wt=z.get(J.envMap||Gt,Nt),fe=J.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,xe=!!tt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ht=!!tt.morphAttributes.position,ye=!!tt.morphAttributes.normal,Ze=!!tt.morphAttributes.color,Fe=Si;J.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Fe=R.toneMapping);let Oe=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,un=Oe!==void 0?Oe.length:0,Vt=wt.get(J),bn=w.state.lights;if(rt===!0&&($t===!0||F!==B)){let Ge=F===B&&J.id===U;at.setState(J,F,Ge)}let Re=!1,gs=!1;J.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==bn.state.version||$.isBatchedMesh&&Vt.batching===!1||!$.isBatchedMesh&&Vt.batching===!0||$.isBatchedMesh&&Vt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Vt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Vt.instancing===!1||!$.isInstancedMesh&&Vt.instancing===!0||$.isSkinnedMesh&&Vt.skinning===!1||!$.isSkinnedMesh&&Vt.skinning===!0||$.isInstancedMesh&&Vt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Vt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Vt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Vt.instancingMorph===!1&&$.morphTexture!==null||Vt.envMap!==Wt||J.fog===!0&&Vt.fog!==Rt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==at.numPlanes||Vt.numIntersection!==at.numIntersection)||Vt.vertexAlphas!==fe||Vt.vertexTangents!==xe||Vt.morphTargets!==Ht||Vt.morphNormals!==ye||Vt.morphColors!==Ze||Vt.morphTargetsCount!==un||Vt.numLightProbeGrids!==ru(w.state.lightProbeGridArray)?Re=!0:(Vt.outputColorSpace!==At||Vt.toneMapping!==Fe)&&(gs=!0):(Re=!0,Vt.__version=J.version);let fn=Vt.currentProgram;(Re===!0||gs===!0)&&(fn=gs===!0?Od(J,X,$,At,Fe):Er(J,X,$),O&&J.isNodeMaterial&&O.onUpdateProgram(J,fn,Vt));let Po=!1,ji=!1,xs=!1,Te=fn.getUniforms(),ln=Vt.uniforms;if(dt.useProgram(fn.program)&&(Po=!0,ji=!0,xs=!0),J.id!==U&&(U=J.id,ji=!0),Po||B!==F){dt.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Te.setValue(G,"projectionMatrix",F.projectionMatrix),Te.setValue(G,"viewMatrix",F.matrixWorldInverse);let en=Te.map.cameraPosition;en!==void 0&&en.setValue(G,ue.setFromMatrixPosition(F.matrixWorld)),ee.logarithmicDepthBuffer&&Te.setValue(G,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Te.setValue(G,"isOrthographic",F.isOrthographicCamera===!0),B!==F&&(B=F,ji=!0,xs=!0)}if(Vt.needsLights&&(bn.state.sunShadowMap.length>0&&Te.setValue(G,"sunShadowMap",bn.state.sunShadowMap,Pt),bn.state.directionalShadowMap.length>0&&Te.setValue(G,"directionalShadowMap",bn.state.directionalShadowMap,Pt),bn.state.spotShadowMap.length>0&&Te.setValue(G,"spotShadowMap",bn.state.spotShadowMap,Pt),bn.state.pointShadowMap.length>0&&Te.setValue(G,"pointShadowMap",bn.state.pointShadowMap,Pt)),$.isSkinnedMesh){Te.setOptional(G,$,"bindMatrix"),Te.setOptional(G,$,"bindMatrixInverse");let Ge=$.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Te.setValue(G,"boneTexture",Ge.boneTexture,Pt))}$.isBatchedMesh&&(Te.setOptional(G,$,"batchingTexture"),Te.setValue(G,"batchingTexture",$._matricesTexture,Pt),Te.setOptional(G,$,"batchingIdTexture"),Te.setValue(G,"batchingIdTexture",$._indirectTexture,Pt),Te.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&Te.setValue(G,"batchingColorTexture",$._colorsTexture,Pt));let ti=tt.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&ut.update($,tt,fn),(ji||Vt.receiveShadow!==$.receiveShadow)&&(Vt.receiveShadow=$.receiveShadow,Te.setValue(G,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&X.environment!==null&&(ln.envMapIntensity.value=X.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=l2()),ji){if(Te.setValue(G,"toneMappingExposure",R.toneMappingExposure),Vt.needsLights&&kd(ln,xs),Rt&&J.fog===!0&&Mt.refreshFogUniforms(ln,Rt),Mt.refreshMaterialUniforms(ln,J,K,ct,w.state.transmissionRenderTarget[F.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Ge=v,en=0;for(let Ni of w.state.lightProbeGridArray)Ni.texture!==null&&(Ge.textures[en]=Ni.texture,Ge.min[en]=Ni.boundingBox.min,Ge.max[en]=Ni.boundingBox.max,Ge.resolution[en]=Ni.resolution,en++);for(let Ni in Ge)Ge[Ni].length=en;ln.probesSH.value=Ge.textures,ln.probesMin.value=Ge.min,ln.probesMax.value=Ge.max,ln.probesResolution.value=Ge.resolution}ur.upload(G,ou(Vt),ln,Pt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ur.upload(G,ou(Vt),ln,Pt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Te.setValue(G,"center",$.center),Te.setValue(G,"modelViewMatrix",$.modelViewMatrix),Te.setValue(G,"normalMatrix",$.normalMatrix),Te.setValue(G,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let Ge=J.uniformsGroups;for(let en=0,Ni=Ge.length;en<Ni;en++){let cu=Ge[en];Dt.update(cu,fn),Dt.bind(cu,fn)}}return fn}function kd(F,X){F.ambientLightColor.needsUpdate=X,F.lightProbe.needsUpdate=X,F.sunLights.needsUpdate=X,F.sunLightShadows.needsUpdate=X,F.directionalLights.needsUpdate=X,F.directionalLightShadows.needsUpdate=X,F.pointLights.needsUpdate=X,F.pointLightShadows.needsUpdate=X,F.spotLights.needsUpdate=X,F.spotLightShadows.needsUpdate=X,F.rectAreaLights.needsUpdate=X,F.hemisphereLights.needsUpdate=X}function Bd(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(F,X,tt){let J=wt.get(F);J.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),wt.get(F.texture).__webglTexture=X,wt.get(F.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:tt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,X){let tt=wt.get(F);tt.__webglFramebuffer=X,tt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(F,X=0,tt=0){E=F,C=X,D=tt;let J=null,$=!1,Rt=!1;if(F){let At=wt.get(F);if(At.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(G.FRAMEBUFFER,At.__webglFramebuffer),H.copy(F.viewport),Y.copy(F.scissor),Q=F.scissorTest,dt.viewport(H),dt.scissor(Y),dt.setScissorTest(Q),U=-1;return}else if(At.__webglFramebuffer===void 0)Pt.setupRenderTarget(F);else if(At.__hasExternalTextures)Pt.rebindTextures(F,wt.get(F.texture).__webglTexture,wt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let fe=F.depthTexture;if(At.__boundDepthTexture!==fe){if(fe!==null&&wt.has(fe)&&(F.width!==fe.image.width||F.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(F)}}let Nt=F.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Rt=!0);let Wt=wt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Wt[X])?J=Wt[X][tt]:J=Wt[X],$=!0):F.samples>0&&Pt.useMultisampledRTT(F)===!1?J=wt.get(F).__webglMultisampledFramebuffer:Array.isArray(Wt)?J=Wt[tt]:J=Wt,H.copy(F.viewport),Y.copy(F.scissor),Q=F.scissorTest}else H.copy(_t).multiplyScalar(K).floor(),Y.copy(ie).multiplyScalar(K).floor(),Q=Yt;if(tt!==0&&(J=L),dt.bindFramebuffer(G.FRAMEBUFFER,J)&&dt.drawBuffers(F,J),dt.viewport(H),dt.scissor(Y),dt.setScissorTest(Q),$){let At=wt.get(F.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+X,At.__webglTexture,tt)}else if(Rt){let At=X;for(let Nt=0;Nt<F.textures.length;Nt++){let Wt=wt.get(F.textures[Nt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Nt,Wt.__webglTexture,tt,At)}}else if(F!==null&&tt!==0){let At=wt.get(F.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,At.__webglTexture,tt)}U=-1};function lu(F){let X=wt.get(F);return(X.__readFormat!==F.format||X.__readType!==F.type)&&(X.__readFormat=F.format,X.__readType=F.type,X.__formatReadable=ee.textureFormatReadable(F.format),X.__typeReadable=ee.textureTypeReadable(F.type)),X}this.readRenderTargetPixels=function(F,X,tt,J,$,Rt,Gt,At=0){if(!(F&&F.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=wt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Gt!==void 0&&(Nt=Nt[Gt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt){dt.bindFramebuffer(G.FRAMEBUFFER,Nt);try{let Wt=F.textures[At],fe=Wt.format,xe=Wt.type;F.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+At);let Ht=lu(Wt);if(Ht.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=F.width-J&&tt>=0&&tt<=F.height-$&&G.readPixels(X,tt,J,$,St.convert(fe),St.convert(xe),Rt)}finally{let Wt=E!==null?wt.get(E).__webglFramebuffer:null;dt.bindFramebuffer(G.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(F,X,tt,J,$,Rt,Gt,At=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=wt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Gt!==void 0&&(Nt=Nt[Gt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt)if(X>=0&&X<=F.width-J&&tt>=0&&tt<=F.height-$){dt.bindFramebuffer(G.FRAMEBUFFER,Nt);let Wt=F.textures[At],fe=Wt.format,xe=Wt.type;F.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+At);let Ht=lu(Wt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ye),G.bufferData(G.PIXEL_PACK_BUFFER,Rt.byteLength,G.STREAM_READ),G.readPixels(X,tt,J,$,St.convert(fe),St.convert(xe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Ze=E!==null?wt.get(E).__webglFramebuffer:null;dt.bindFramebuffer(G.FRAMEBUFFER,Ze);let Fe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await h0(G,Fe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ye),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Rt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ye),G.deleteSync(Fe),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,X=null,tt=0){let J=Math.pow(2,-tt),$=Math.floor(F.image.width*J),Rt=Math.floor(F.image.height*J),Gt=X!==null?X.x:0,At=X!==null?X.y:0;Pt.setTexture2D(F,0),G.copyTexSubImage2D(G.TEXTURE_2D,tt,0,0,Gt,At,$,Rt),dt.unbindTexture()},this.copyTextureToTexture=function(F,X,tt=null,J=null,$=0,Rt=0){let Gt,At,Nt,Wt,fe,xe,Ht,ye,Ze,Fe=F.isCompressedTexture?F.mipmaps[Rt]:F.image;if(tt!==null)Gt=tt.max.x-tt.min.x,At=tt.max.y-tt.min.y,Nt=tt.isBox3?tt.max.z-tt.min.z:1,Wt=tt.min.x,fe=tt.min.y,xe=tt.isBox3?tt.min.z:0;else{let Te=Math.pow(2,-$);Gt=Math.floor(Fe.width*Te),At=Math.floor(Fe.height*Te),F.isDataArrayTexture?Nt=Fe.depth:F.isData3DTexture?Nt=Math.floor(Fe.depth*Te):Nt=1,Wt=0,fe=0,xe=0}J!==null?(Ht=J.x,ye=J.y,Ze=J.z):(Ht=0,ye=0,Ze=0);let Oe=St.convert(X.format),un=St.convert(X.type),Vt;X.isData3DTexture?(Pt.setTexture3D(X,0),Vt=G.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Pt.setTexture2DArray(X,0),Vt=G.TEXTURE_2D_ARRAY):(Pt.setTexture2D(X,0),Vt=G.TEXTURE_2D),dt.activeTexture(G.TEXTURE0),dt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,X.flipY),dt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),dt.pixelStorei(G.UNPACK_ALIGNMENT,X.unpackAlignment);let bn=dt.getParameter(G.UNPACK_ROW_LENGTH),Re=dt.getParameter(G.UNPACK_IMAGE_HEIGHT),gs=dt.getParameter(G.UNPACK_SKIP_PIXELS),fn=dt.getParameter(G.UNPACK_SKIP_ROWS),Po=dt.getParameter(G.UNPACK_SKIP_IMAGES);dt.pixelStorei(G.UNPACK_ROW_LENGTH,Fe.width),dt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Fe.height),dt.pixelStorei(G.UNPACK_SKIP_PIXELS,Wt),dt.pixelStorei(G.UNPACK_SKIP_ROWS,fe),dt.pixelStorei(G.UNPACK_SKIP_IMAGES,xe);let ji=F.isDataArrayTexture||F.isData3DTexture,xs=X.isDataArrayTexture||X.isData3DTexture;if(F.isDepthTexture){let Te=wt.get(F),ln=wt.get(X),ti=wt.get(Te.__renderTarget),Ge=wt.get(ln.__renderTarget);dt.bindFramebuffer(G.READ_FRAMEBUFFER,ti.__webglFramebuffer),dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let en=0;en<Nt;en++)ji&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,wt.get(F).__webglTexture,$,xe+en),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,wt.get(X).__webglTexture,Rt,Ze+en)),G.blitFramebuffer(Wt,fe,Wt+Gt,fe+At,Ht,ye,Ht+Gt,ye+At,G.DEPTH_BUFFER_BIT,G.NEAREST);dt.bindFramebuffer(G.READ_FRAMEBUFFER,null),dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||F.isRenderTargetTexture||wt.has(F)){let Te=wt.get(F),ln=wt.get(X);dt.bindFramebuffer(G.READ_FRAMEBUFFER,A),dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,N);for(let ti=0;ti<Nt;ti++)ji?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Te.__webglTexture,$,xe+ti):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Te.__webglTexture,$),xs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ln.__webglTexture,Rt,Ze+ti):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ln.__webglTexture,Rt),$!==0?G.blitFramebuffer(Wt,fe,Wt+Gt,fe+At,Ht,ye,Ht+Gt,ye+At,G.COLOR_BUFFER_BIT,G.NEAREST):xs?G.copyTexSubImage3D(Vt,Rt,Ht,ye,Ze+ti,Wt,fe,Gt,At):G.copyTexSubImage2D(Vt,Rt,Ht,ye,Wt,fe,Gt,At);dt.bindFramebuffer(G.READ_FRAMEBUFFER,null),dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else xs?F.isDataTexture||F.isData3DTexture?G.texSubImage3D(Vt,Rt,Ht,ye,Ze,Gt,At,Nt,Oe,un,Fe.data):X.isCompressedArrayTexture?G.compressedTexSubImage3D(Vt,Rt,Ht,ye,Ze,Gt,At,Nt,Oe,Fe.data):G.texSubImage3D(Vt,Rt,Ht,ye,Ze,Gt,At,Nt,Oe,un,Fe):F.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Rt,Ht,ye,Gt,At,Oe,un,Fe.data):F.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Rt,Ht,ye,Fe.width,Fe.height,Oe,Fe.data):G.texSubImage2D(G.TEXTURE_2D,Rt,Ht,ye,Gt,At,Oe,un,Fe);dt.pixelStorei(G.UNPACK_ROW_LENGTH,bn),dt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Re),dt.pixelStorei(G.UNPACK_SKIP_PIXELS,gs),dt.pixelStorei(G.UNPACK_SKIP_ROWS,fn),dt.pixelStorei(G.UNPACK_SKIP_IMAGES,Po),Rt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&G.generateMipmap(Vt),dt.unbindTexture()},this.initRenderTarget=function(F){wt.get(F).__webglFramebuffer===void 0&&Pt.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Pt.setTextureCube(F,0):F.isData3DTexture?Pt.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Pt.setTexture2DArray(F,0):Pt.setTexture2D(F,0),dt.unbindTexture()},this.resetState=function(){C=0,D=0,E=null,dt.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var Qt=(i,t,e,n,s,r,o={})=>({id:i,kind:t,name:e,cost:n,charm:s,m:r,...o});var c2=[Qt("bench_oak","side","Oak bench",50,1,"bench",{w:1.4}),Qt("bench_leather","side","Leather bench",70,1,"bench",{w:1.4,t:{wood:"#3a2a22",top:"#8a5a34",plain:1}}),Qt("bench_stone","side","Marble bench",120,2,"slab",{w:1.4}),Qt("settee","side","Velvet settee",210,2,"settee",{w:1.5,out:.36}),Qt("console","side","Console and vase",160,2,"console",{w:1.3,out:.25}),Qt("plinths","side","Three plinths",400,3,"plinths",{w:1.3,out:.27}),Qt("plant_bush","corner","Potted bush",30,1,"bush"),Qt("fern","corner","Fern",40,1,"fern"),Qt("palm","corner","Palm",60,1,"palm"),Qt("flowers","corner","Flowers",60,1,"flowers"),Qt("topiary","corner","Topiary",70,1,"topiary"),Qt("orange","corner","Orange tree",80,2,"tree"),Qt("lamp","corner","Floor lamp",70,1,"lamp"),Qt("urn","corner","Stone urn",150,2,"urn"),Qt("amphora","corner","Amphora",110,2,"amphora"),Qt("stones","corner","Balanced stones",120,2,"stones"),Qt("globe","corner","Globe",195,2,"globe"),Qt("bust","corner","Marble bust",320,3,"bust"),Qt("ring","corner","Bronze ring",190,3,"ring"),Qt("rug_red","rug","Vermilion runner",90,1,"runner",{t:{a:"#b23a24",b:"#e6d8b8",c:"#26386a"}}),Qt("rug_navy","rug","Navy runner",90,1,"runner",{t:{a:"#26386a",b:"#e6d8b8",c:"#c9781c"}}),Qt("rug_kilim","rug","Kilim",150,2,"kilim",{t:{a:"#b5532a",b:"#e6d8b8",c:"#26386a",d:"#c9781c",e:"#3f6b5a"}}),Qt("rug_persian","rug","Persian rug",360,3,"persian",{t:{a:"#8a2a19",b:"#e6d8b8",c:"#1c2a4a",d:"#c9781c"}}),Qt("great_palm","centre","Great palm",250,1,"bigpalm",{r:.62}),Qt("armillary","centre","Armillary sphere",350,1,"armillary",{r:.6}),Qt("fountain","centre","Fountain",400,2,"fountain",{r:1.2}),Qt("g_first","corner","Easel",120,2,"easel",{room:"first"}),Qt("g_ukiyoe","corner","Bonsai",120,2,"bonsai",{room:"ukiyoe"}),Qt("g_masters","corner","Broken column",120,2,"column",{room:"masters"}),Qt("g_impress","corner","Lily bowl",120,2,"lilies",{room:"impress"}),Qt("g_posters","corner","Poster column",120,2,"postercol",{room:"posters"}),Qt("g_vangogh","corner","Sunflowers",120,2,"sunflowers",{room:"vangogh"}),Qt("g_klimt","corner","Gold spheres",120,2,"spheres",{room:"klimt"}),Qt("g_storybook","corner","Stack of books",120,2,"books",{room:"storybook"}),Qt("g_space","corner","Ringed planet",120,2,"planet",{room:"space"}),Qt("g_ink","corner","Winter branch",120,2,"branch",{room:"ink"}),Qt("g_nature","corner","Monstera",120,2,"monstera",{room:"nature"}),Qt("g_oldmasters","corner","Candelabrum",120,2,"candles",{room:"oldmasters"}),Qt("g_modern","corner","Color blocks",120,2,"blocks",{room:"modern"}),Qt("g_abstract","corner","Standing mobile",120,2,"mobile",{room:"abstract"}),Qt("g_silver","corner","Film camera",120,2,"camera",{room:"silver"}),Qt("g_egypt","corner","Obelisk",120,2,"obelisk",{room:"egypt"}),Qt("r_settee","side","Emerald settee",220,3,"settee",{w:1.5,out:.36,t:{top:"#1f6b4f",leg:"#c9a24a"}}),Qt("r_urn","corner","Gilded urn",180,3,"urn",{t:{gold:1}}),Qt("r_amphora","corner","Blue and white vase",170,3,"amphora",{t:{body:"#e9ecf2",band:"#2a52b8",gloss:1}}),Qt("r_bust","corner","Black marble bust",240,3,"bust",{t:{stone:"#2b2d33",base:"#d8d2c4"}}),Qt("r_lemon","corner","Lemon tree",130,3,"tree",{t:{fruit:"#e8c832",pot:"#2a52b8"}}),Qt("r_rug","rug","Rose runner",150,2,"runner",{t:{a:"#a8455f",b:"#e6d8b8",c:"#3f6b5a"}}),Qt("r_bench","side","Gilt bench",190,3,"bench",{w:1.4,t:{wood:"#c9a24a",top:"#7a2a2a",gloss:1}}),Qt("gilded_sun","corner","Golden sun",600,4,"goldensun"),Qt("crystal_diamond","corner","Crystal diamond",750,4,"diamond"),Qt("marble_urn","centre","Marble urn",225,1,"marbleurn",{r:.65}),Qt("gilded_orrery","centre","Gilded orrery",475,2,"orrery",{r:.96}),Qt("crystal_obelisk","centre","Crystal obelisk",725,3,"crystalobelisk",{r:.82})],$n=(i,t,e,n)=>Qt("sg"+i,t,e,null,2,"guest",{guest:i,...n}),h2=[$n(0,"corner","Vera\u2019s folding stool"),$n(1,"side","Box office",{w:.97,out:.35,scale:.94}),$n(2,"corner","Paint box No. 14",{out:.51,scale:.8}),$n(3,"side","Dennis\u2019s windowsill",{w:.96,out:.25}),$n(4,"corner","Nils\u2019s tide clock",{out:.49,scale:.93}),$n(5,"side","Lane six",{w:1.6,out:.34}),$n(6,"side","Reserved",{w:.8,out:.39,scale:.86}),$n(7,"side","Night desk",{w:1.1,out:.36}),$n(8,"corner","Class camera",{out:.44,scale:.73}),$n(9,"corner","Basil\u2019s dress form",{out:.48}),$n(10,"rug","Finish line"),$n(11,"corner","Table nine",{out:.46,scale:.8})],ho=Object.fromEntries([...c2,...h2].map((i,t)=>(i.i=t,[i.id,i]))),dr=i=>ho[i]||null,$0=["c0","c1","c2","c3","wl","wr"],Sl=i=>i==="rug"?"rug":i==="centre"?"centre":i[0]==="c"?"corner":"side",yh={c0:"Far left corner",c1:"Far right corner",c2:"Back left corner",c3:"Back right corner",wl:"Left wall",wr:"Right wall",rug:"Floor",centre:"Great hall"},u2=[["","Plain",0],["panel","Panelled",120],["stripe","Striped",140],["limewash","Limewash",160],["tile","Glazed tile",200],["walnut","Walnut boiserie",400],["venetian","Venetian plaster",450],["damask","Silk damask",550],["marble","Marble",700]],pr=[["","As built",0,"#203354","#182740"],["oak","Carved oak",450,"#60402b","#a77440"],["bronze","Bronze doors",950,"#587168","#bb8d54"],["gilded","Gilded doors",1800,"#432a3b","#dbad4f"],["opal","Opal and gold",2600,"#3f6878","#f2d176"],["roman","Roman triumphal arch",3500,"#dfd0b1","#a68b64"],["gothic","Gothic cathedral portal",4500,"#4a4a4e","#99908b"],["imperial","Imperial gates",6e3,"#282e38","#c7a450"]],f2=[["","As built",0,"#e6d4ae"],["plaster","Warm plaster",90,"#e8d8b8"],["night","Midnight blue",150,"#273653"],["gilt","Gilt coffers",300,"#b8872a"]],d2=[["","Daylight",0],["warm","Warm",100],["dramatic","Dramatic",200],["evening","Evening",300]],p2=[["","As built",0],["sconces","Brass sconces",150],["spots","Picture spotlights",250],["chandelier","Crystal chandelier",600]],m2=[["","Level",0],["raised","Raised",300],["lowered","Lowered",300]],g2=[["","Oak",0,"#a5763f"],["bleach","Pale oak",50,"#d9c39a"],["walnut","Walnut",50,"#5a3a22"],["parquet","Parquet",150,"#8d5e3c"],["stone","Stone",350,"#b9b2a4"],["terrazzo","Terrazzo",450,"#d7c9b4"],["check","Checkered tile",500,"#b9b2a4"]];var K0=[["","Poster",0,""],["abril","Gallery",40,"Abril Fatface"],["marker","Marker",40,"Permanent Marker"],["bungee","Marquee",40,"Bungee"],["lobster","Script",40,"Lobster"],["elite","Typewriter",40,"Special Elite"],["cormorant","Cormorant",60,"Cormorant Garamond"],["bodoni","Bodoni",80,"Bodoni Moda"],["cinzel","Cinzel",80,"Cinzel"]],j0=i=>(K0.find(t=>t[0]===i)||[])[3]||"";function uo(i){let t={wall:"",fin:"",floor:"",ceiling:"",height:"",mood:"",fixture:"",font:"",rug:"",at:{}};if(!i||typeof i!="object")return t;if(typeof i.wall=="string"&&(t.wall=i.wall),u2.some(s=>s[0]===i.fin)&&(t.fin=i.fin),g2.some(s=>s[0]===i.floor)&&(t.floor=i.floor),f2.some(s=>s[0]===i.ceiling)&&(t.ceiling=i.ceiling),m2.some(s=>s[0]===i.height)&&(t.height=i.height),d2.some(s=>s[0]===i.mood)&&(t.mood=i.mood),p2.some(s=>s[0]===i.fixture)&&(t.fixture=i.fixture),K0.some(s=>s[0]===i.font)&&(t.font=i.font),ho[i.rug]&&ho[i.rug].kind==="rug"&&(t.rug=i.rug),i.at&&typeof i.at=="object")for(let s of $0){let r=ho[i.at[s]];r&&r.kind===Sl(s)&&(t.at[s]=r.id)}let e=Math.min(2,i.bench|0),n=Math.min(4,i.plant|0);e>=1&&!t.at.wl&&(t.at.wl="bench_oak"),e>=2&&!t.at.wr&&(t.at.wr="bench_oak");for(let s=0;s<n;s++)t.at["c"+s]||(t.at["c"+s]="plant_bush");return t}var wl=[["north","North wing"],["east","East wing"],["south","South wing"],["west","West wing"]],Q0=i=>i===0?0:(i%2?-1:1)*Math.ceil(i/2);function tf(i,t,e=!1,n={}){if(t){let d=Math.max(6,i+3);return d%2&&d++,{N:d,rooms:Array.from({length:i},(g,y)=>y),rope:-1,wings:{}}}let s=new Map(Object.entries(n).map(([d,g])=>[g,d])),r=i-s.size,o=Math.max(8,4*Math.ceil((r+5+(e?1:0))/4)),l=o/4,c={north:0,east:2*l-1,west:2*l,south:o-2},a=new Set(Object.values(c)),h=[];for(let d=0;d<o-1;d++)a.has(d)||h.push(d);let u=0,f=Array.from({length:i},(d,g)=>s.has(g)?c[s.get(g)]:h[u++]);return{N:o,rooms:f,rope:e?h[r]:-1,wings:c}}function ef(i,t){let e={},n=i&&i.spots||{},s=i&&i.areas||{};for(let[r]of wl){let o=Array.isArray(s[r])?-1:t.indexOf(n[r]);o>=0&&!Object.values(e).includes(o)&&(e[r]=o)}return e}var x2=12;function nf(i,t){i=uo(i);let e=(i.wall?1:0)+(i.fin?1:0)+(i.floor?1:0)+(i.ceiling?1:0)+(i.mood?1:0)+(i.fixture?1:0);for(let n of[...$0.map(s=>i.at[s]),i.rug]){let s=ho[n];s&&(e+=s.charm+(s.room&&s.room===t?1:0))}return Math.min(x2,e)}var sf={first:"#2a52b8",ukiyoe:"#b23a24",masters:"#26386a",impress:"#3f8f5a",posters:"#b03a5b",vangogh:"#c9781c",klimt:"#7a3f8c",storybook:"#5f8a2f",space:"#1a1f4d",ink:"#33363f",nature:"#2f6b3a",oldmasters:"#7a2233",modern:"#d99a12"},J0=["#2f7a86","#b5532a","#4a4f9c","#8a6a1f","#9c3a6a","#3d6b4f"],rf=(i,t=0)=>i.wall||sf[i.id]||J0[t%J0.length];var lt={eye:1.56,S:.0066,hero:1.45,archW:2.8,spring:2.9,pier:.95,hallMin:6.2,wallTop:5.5,corniceH:.8,galW:5,galH:5.4,rail:4.55,wallT:.35,neckMin:1.6,neckMax:3.2,gap:1.15,m0:.7,m1:.8,minL:6.5,hang:1.55,low:.6,dado:.86,overDado:1,FA:.13,titleW:1.9,benchL:1.4,benchD:.46,benchOut:.42,plantOut:.42,vest:5.2,back:3.1,heroBack:5,domeK:.42,oculusK:.2,rise:.9,stairLand:1,stairRun:1.95},of={wing:{a:5,b:5},stairs:{a:5,b:5}},y2=wl.map(([i,t])=>[i,"wing",t]),af="Great hall";var _h=[["wood",70,"Wood"],["silver",80,"Silver"],["gold",90,"Gold"]],_2=i=>_h.filter(([,t])=>i>=t).length,lf=[.06,.092,.105,.128];var v2=rf;var vh=i=>[Math.cos(i),0,-Math.sin(i)],Ut=(i,t,e,n)=>{let s=Math.sin(i),r=Math.cos(i);return[r*t-s*n,e,-s*t-r*n]},Ve=(i,t,e)=>{let n=Math.sin(i),s=Math.cos(i);return[s*t-n*e,-n*t-s*e]},me=i=>(i=(i+Math.PI)%(Math.PI*2),i<0&&(i+=Math.PI*2),i-Math.PI),We=(i,t,e,n)=>Math.atan2(-(e-i),-(n-t)),M2=(i,t)=>Q0(i)*t,b2=(i,t,e)=>Math.max(t,Math.min(e,i)),fo=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0},cf=i=>{let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};function S2(i,t){let e=i.paintings.find(c=>c.id===i.cover)||i.paintings[0],n=i.paintings.filter(c=>c!==e),s=Math.ceil(n.length/2),r=[...n.slice(0,s),e,...n.slice(s)];if(!Array.isArray(t)||!t.length)return r;let o=[],l=new Set;for(let c of t){let a=r.find(h=>h.id===c);a&&!l.has(c)&&(l.add(c),o.push(a))}return r.forEach((c,a)=>{l.has(c.id)||o.splice(Math.min(a,o.length),0,c)}),o}function hf(i,t,e){let n=e.rooms.map(rt=>i.find($t=>$t.id===rt)).filter(Boolean),s=n.length,r=!!e.back,o=e.links||[],l=r?{}:ef(t,n.map(rt=>rt.id)),c=tf(s,r,t.firstPick,l),a=c.N,h=Math.PI*2/a,u=Math.tan(Math.PI/a),f=lt.galW/2,d=f+lt.wallT,g=lt.archW/2,y=Math.max(lt.hallMin,(lt.archW+lt.pier)/(2*u)),m=Math.max(y+lt.neckMin,d/u);y=Math.max(y,m-lt.neckMax);let p=y*u,_=y/Math.cos(Math.PI/a),M=[];for(let rt=0;rt<a;rt++)M.push({i:rt,psi:me(M2(rt,h)),kind:"wall",wing:null});M[a-1].psi=Math.PI;let v=M[c.rope]||null;if(r)M[a-1].kind="link",M[a-1].link=e.back;else{M[a-1].kind="entry",v&&(v.kind="rope");for(let[rt,$t]of wl){let jt=M[c.wings[rt]],ue=o.find(Ct=>Ct.to===rt);ue?(jt.kind="link",jt.link=ue):rt in l||(jt.kind="niche",jt.reserved={to:rt,name:$t})}}let b=M.filter(rt=>rt.kind==="link"),w=[],x=[],S=[];n.forEach((rt,$t)=>{let jt=M[c.rooms[$t]],ue=jt.psi,Ct=S2(rt,t.order&&t.order[rt.id]),re=Math.ceil((Ct.length-1)/2),he=Ct[re],it=Ct.filter(j=>j!==he),G=uo(t.deco&&t.deco[rt.id]),kt=dr(G.at.wl),Bt=dr(G.at.wr),ee=(j,Dt,Zt)=>{let pt=t.done[j.id]||null,Ot=lt.S*(j.scale||1)*(Zt?lt.hero:1);return{id:j.id,src:j.src||j.id,p:j,x:rt,wing:null,wall:Dt,hero:!!Zt,w:(j.w||200)*Ot,h:(j.h||150)*Ot,d:pt,stars:pt?_2(pt.avg):-1}},dt=it.slice(0,re).map(j=>ee(j,"L")),Kt=it.slice(re).map(j=>ee(j,"R")),wt=ee(he,"E",!0),Pt={title:!0,w:lt.titleW},z=j=>j.title||j.side?j.w:j.w+2*lt.FA,P=dt.slice(),q={side:!0,w:kt?kt.w||lt.benchL:0},gt={side:!0,w:Bt?Bt.w||lt.benchL:0};kt&&P.splice(Math.ceil(dt.length/2),0,q);let ht=j=>lt.m0+lt.m1+j.reduce((Dt,Zt)=>Dt+z(Zt),0)+lt.gap*(j.length+1),Mt=[Pt,...Kt.slice().reverse()];Bt&&Mt.splice(1+Math.floor(Kt.length/2),0,gt);let bt=Math.max(lt.minL,ht(P),ht(Mt)),st=m+bt,at=j=>{let Dt=bt-lt.m0-lt.m1-j.reduce((Ot,oe)=>Ot+z(oe),0),Zt=Dt/(j.length+1),pt=lt.m0+Zt;for(let Ot of j)Ot.along=pt+z(Ot)/2,pt+=z(Ot)+Zt};at(P),at(Mt);let vt={id:rt.id,x:rt,k:$t,bay:jt,psi:ue,r0:m,r1:st,L:bt,hw:f,color:G.wall||v2(rt,Math.max(0,t.open.indexOf(rt.id))),area:e.id,fin:G.fin,floor:G.floor,ceiling:G.ceiling,mood:G.mood,fixture:G.fixture,font:j0(G.font),rug:dr(G.rug),beauty:nf(G,rt.id),items:[],title:null,people:[],pieces:[]},V=(j,Dt,Zt,pt,Ot,oe)=>vt.pieces.push({id:j.id,p:j,kind:j.kind,slot:Dt,lx:Zt,d:pt,side:Ot,ry:oe,pos:Ut(ue,Zt,0,pt),seed:fo("pc:"+rt.id+Dt+j.id)});kt&&V(kt,"wl",-(f-(kt.out||lt.benchOut)),m+q.along,-1,Math.PI/2),Bt&&V(Bt,"wr",f-(Bt.out||lt.benchOut),m+gt.along,1,-Math.PI/2),vt.spots={rug:[0,m+bt/2],wl:[-(f-(kt?.out||lt.benchOut)),m+(kt?q.along:bt/2)],wr:[f-(Bt?.out||lt.benchOut),m+(Bt?gt.along:bt/2)]};for(let j=0;j<4;j++){let Dt="c"+j,Zt=dr(G.at[Dt]),pt=Zt?.out||lt.plantOut,Ot=j%2?1:-1,oe=j<2?st-pt:m+pt,It=Ot*(f-pt);vt.spots[Dt]=[It,oe],Zt&&V(Zt,Dt,It,oe,Ot,Math.atan2(-It,oe-(m+bt/2)))}jt.kind="wing",jt.wing=vt;let ut=G.fin==="panel"||G.fin==="tile"?lt.overDado:lt.low,nt=j=>Math.max(lt.hang,ut+lt.FA+j.h/2),Tt=(j,Dt,Zt,pt,Ot)=>{j.wing=vt,j.yaw=me(pt),j.cy=nt(j),j.pos=Ut(ue,Dt,j.cy,Zt),j.nrm=[Math.sin(pt),0,Math.cos(pt)],j.right=vh(pt),j.maxBack=Ot,j.ow=j.w+2*lf[Math.max(0,j.stars)],j.oh=j.h+2*lf[Math.max(0,j.stars)],j.index=w.length,w.push(j),vt.items.push(j)};for(let j of dt)Tt(j,-f,m+j.along,ue+Math.PI/2,lt.back);Tt(wt,0,st,ue,Math.min(lt.heroBack,bt-1.4));for(let j of Kt)Tt(j,f,m+j.along,ue-Math.PI/2,lt.back);vt.title={along:Pt.along,pos:Ut(ue,f,1.86,m+Pt.along),yaw:me(ue-Math.PI/2),w:lt.titleW},vt.hero=wt;let St=Ut(ue,0,0,m+Math.min(1.7,bt*.22));vt.enter={x:St[0],z:St[2],yaw:ue},x.push(vt)});let T=[[-1,.36,1.05],[1,.4,1.45],[-1,.5,1.85]],R=[],I=(rt,$t,jt)=>{let ue=$t-rt.pos[0],Ct=jt-rt.pos[2],re=ue*rt.nrm[0]+Ct*rt.nrm[2],he=ue*rt.right[0]+Ct*rt.right[2],it=rt.maxBack+.3;return re<0||re>it?!1:Math.abs(he)<(rt.ow/2+.1)*(1-re/it)+.3},O=(rt,$t,jt,ue)=>{let[Ct,re]=Ve(rt.psi,$t,jt);if(Math.abs(Ct)>f-.4||Math.abs(Ct)<.62||re<m+.55||re>rt.r1-.4)return!1;for(let he of R)if(he!==ue&&(he.x-$t)*(he.x-$t)+(he.z-jt)*(he.z-jt)<.68*.68)return!1;for(let he of rt.items)if(I(he,$t,jt))return!1;return!0};for(let rt of w)rt.people=[],rt.rnd=cf(fo("v:"+rt.id)),rt.flip=rt.rnd()<.5?-1:1;for(let rt of x)for(let $t of rt.pieces)if($t.kind==="side")for(let jt of[-.5,0,.5]){let ue=Ut(rt.psi,$t.lx-$t.side*.2,0,$t.d+jt*($t.p.w||lt.benchL));R.push({x:ue[0],z:ue[2]})}else R.push({x:$t.pos[0],z:$t.pos[2]});for(let rt of x){rt.visitorSpace=(Ct,re,he)=>O(rt,Ct,re,he)&&(!rt.guest||rt.guest===he||Math.hypot(Ct-rt.guest.x,re-rt.guest.z)>=rt.guest.space+.3);let $t=rt.beauty>=6?2:rt.beauty>=2?1:0,jt=b2(Math.round(rt.L*.6),3,9)+$t*2,ue=[];for(let Ct of rt.items)for(let re=0;re<(Ct.d?Math.min(3,Ct.stars+$t):0);re++)ue.push([re*10-Ct.stars,Ct,re]);ue.sort((Ct,re)=>Ct[0]-re[0]||Ct[1].index-re[1].index);for(let[,Ct,re]of ue){if(rt.people.length>=jt)break;let[he,it,G]=T[re],kt=he*Ct.flip,Bt=Ct.rnd,ee=[[kt,it,G],[-kt,it,G],[kt,it+.2,G+.32],[-kt,it+.2,G+.32],[kt,it+.05,G-.3],[-kt,it+.05,G-.3]];for(let[dt,Kt,wt]of ee){let Pt=dt*(Ct.ow/2+Kt+(Bt()-.5)*.1),z=Math.max(.8,wt+(Bt()-.5)*.12),P=Ct.pos[0]+Ct.right[0]*Pt+Ct.nrm[0]*z,q=Ct.pos[2]+Ct.right[2]*Pt+Ct.nrm[2]*z;if(!O(Ct.wing,P,q))continue;let gt=Ct.pos[0]+Ct.right[0]*dt*Ct.w*.12,ht=Ct.pos[2]+Ct.right[2]*dt*Ct.w*.12,Mt={x:P,z:q,yaw:We(P,q,gt,ht),seed:fo("p:"+Ct.id+":"+re),item:Ct,wing:Ct.wing,r:.3};Ct.people.push(Mt),Ct.wing.people.push(Mt),S.push(Mt),R.push(Mt);break}}}for(let rt of w)delete rt.rnd,delete rt.flip;let L=w.filter(rt=>rt.stars===3).length,A=w.filter(rt=>rt.d).length,N=A?Math.min(2+Math.floor(L/4),Math.max(2,Math.floor(a/2))):0,C=[],D=cf(fo("hall:"+s+":"+A)),E=x.filter(rt=>rt.items.some($t=>$t.d));for(let rt=0;rt<N&&E.length;rt++){let $t=E[(rt*3+1)%E.length],jt=rt%2?1:-1,ue=jt*(lt.archW/2+.55+D()*.5),Ct=y-1.5-D()*1.3,re=Ut($t.psi,ue,0,Ct),he=Ut($t.psi,0,0,m+3),it={x:re[0],z:re[2],yaw:We(re[0],re[2],he[0],he[2])+(D()-.5)*.3,seed:fo("h:"+rt+":"+$t.id),item:null,wing:null,r:.3};C.some(G=>Math.hypot(G.x-it.x,G.z-it.z)<.9)||(C.push(it),S.push(it))}let U=[{kind:"disc",r:y-.8,where:"hall"}],B=dr(e.centre),H=B&&B.kind==="centre"?{id:B.id,p:B,r:B.r||.6}:null,Y=H?Math.min(H.r+.4,y-2.2):0;for(let rt of x)U.push({kind:"rect",psi:rt.psi,x0:-.78,x1:.78,d0:y-1.3,d1:m+.95,where:rt.id,wing:rt}),U.push({kind:"rect",psi:rt.psi,x0:-(f-.72),x1:f-.72,d0:m+.72,d1:rt.r1-.8,where:rt.id,wing:rt});let Q=M[a-1];r||U.push({kind:"rect",psi:Q.psi,x0:-.7,x1:.7,d0:y-1.3,d1:y+lt.vest-1.1,where:"entry"});for(let rt of b)U.push({kind:"rect",psi:rt.psi,x0:-.78,x1:.78,d0:y-1.3,d1:y+rt.link.own+.6,where:"link:"+rt.link.to,link:rt});let W=[{kind:"ngon",R:y}];for(let rt of x)W.push({kind:"rect",psi:rt.psi,x0:-g,x1:g,d0:y-.05,d1:m+.05}),W.push({kind:"rect",psi:rt.psi,x0:-f,x1:f,d0:m,d1:rt.r1});r||(W.push({kind:"rect",psi:Q.psi,x0:-g,x1:g,d0:y-.05,d1:y+lt.vest}),v&&W.push({kind:"rect",psi:v.psi,x0:-g,x1:g,d0:y-.05,d1:y+.5}));for(let rt of b)W.push({kind:"rect",psi:rt.psi,x0:-g,x1:g,d0:y-.05,d1:y+rt.link.own+.7});let et=lt.wallTop+Math.max(0,Math.min(1.6,(y-lt.hallMin)*.25)),ft=Ut(Q.psi,0,0,r?y-1.5:y+lt.vest-1.5),ct={x:ft[0],z:ft[2],yaw:me(Q.psi+Math.PI)},K=w.slice(),yt=b.filter(rt=>rt.link.kind==="stairs"&&!r),Et=(rt,$t)=>{for(let jt of yt){let[ue,Ct]=Ve(jt.psi,rt,$t);if(Math.abs(ue)<g+.3&&Ct>y+lt.stairLand&&Ct<=y+jt.link.own+.7)return jt.link.rise*Math.min(1,(Ct-y-lt.stairLand)/lt.stairRun)}return 0},{ceiling:_t,floor:ie,wall:Yt,fin:te,height:Ae}=uo(t.deco?.[r?"hall:"+e.id:"hall"]);return{id:e.id,name:e.name,sub:r,low:!!e.low,ceiling:_t,N:a,n:s,step:h,R:y,r0:m,fw:p,Rc:_,H:et,bays:M,wings:x,items:w,tour:K,people:S,hallPeople:C,regions:U,air:W,entry:Q,start:ct,floor:r?ie:"",wall:Yt,fin:te,height:r?Ae:"",rope:v,links:b,floorY:Et,exhibits:i,save:t,centre:H,block:Y,frame:{x:0,y:0,z:0,rot:0}}}function Wi(i,t,e,n){if(i===t)return[e,n];let s=i.frame,r=Math.sin(s.rot),o=Math.cos(s.rot),l=o*e+r*n+s.x,c=-r*e+o*n+s.z;s=t.frame,r=Math.sin(s.rot),o=Math.cos(s.rot);let a=l-s.x,h=c-s.z;return[o*a-r*h,r*a+o*h]}var ff=(i,t,e)=>me(e+i.frame.rot-t.frame.rot);function uf(i,t=null,e=0){let n=[],s=(o,l,c,a,h)=>{let u=[[-l,c],[l,c],[l,a],[-l,a]].map(([f,d])=>{let g=Ut(o,f,0,d);return Wi(i,i.root,g[0],g[2])});u.tag=h,n.push(u)},r=[];for(let o=0;o<16;o++){let l=o/16*Math.PI*2;r.push(Wi(i,i.root,Math.sin(l)*(i.Rc+.6),Math.cos(l)*(i.Rc+.6)))}r.tag="hub",n.push(r);for(let o of i.wings)s(o.psi,o.hw+lt.wallT+.5,i.R,o.r1+.9,"room");i.sub||s(i.entry.psi,3.2,i.R,i.R+lt.vest+7,"room");for(let o of i.links){let l=i.R+o.link.own-.05;s(o.psi,lt.archW/2+.7,i.R,o===t||o.link.area?l:Math.max(l,e),"link:"+o.link.to+":"+i.id)}return n}function w2(i,t){for(let e of[i,t])for(let n=0;n<e.length;n++){let s=e[n],r=e[(n+1)%e.length],o=r[1]-s[1],l=s[0]-r[0],c=1/0,a=-1/0,h=1/0,u=-1/0;for(let f of i){let d=f[0]*o+f[1]*l;c=Math.min(c,d),a=Math.max(a,d)}for(let f of t){let d=f[0]*o+f[1]*l;h=Math.min(h,d),u=Math.max(u,d)}if(a<=h||u<=c)return!1}return!0}function df(i,t){let e=Object.assign({},t.areas),n=t.centres||{};Array.isArray(e.down)&&!Array.isArray(e.north)&&(e.north=e.down);let s=y2.filter(([c])=>Array.isArray(e[c])),r=new Set,o={};for(let[c]of s)o[c]=e[c].filter(a=>t.open.includes(a)&&!r.has(a)),o[c].forEach(a=>r.add(a));let l=hf(i,t,{id:"main",name:af,rooms:t.open.filter(c=>!r.has(c)),centre:t.centre,links:s.map(([c,a,h])=>{let u=uo(t.deco?.["hall:"+c]).height,f=u==="raised"?lt.rise:u==="lowered"?-lt.rise:0,d=f?"stairs":"wing";return{to:c,kind:d,name:h,rise:f,own:of[d].a}})});l.door=pr.some(([c])=>c===t.door)?t.door:"",l.root=l,l.areas=[l];for(let c of l.links){let{to:a,kind:h,name:u,rise:f}=c.link,d=null;for(let g=of[h].b,y=0;y<40;g+=2,y++){d=hf(i,t,{id:a,name:u,rooms:o[a],back:{to:"main",kind:h,name:af,own:g,rise:f?-f:0},centre:n[a]}),d.clash=!1,d.root=l;let m=l.R+c.link.own+g+d.R,p=Ut(c.psi,0,0,m);d.frame={x:p[0],y:f,z:p[2],rot:c.psi};let _=uf(d),M="link:"+a+":main",v="link:main:"+a,b=m+d.wings.reduce((x,S)=>Math.max(x,S.r1),d.Rc)+lt.galW;if(!l.areas.some(x=>uf(x,c,b).some(S=>_.some(T=>!(S.tag===M&&(T.tag===v||T.tag==="hub"))&&!(T.tag===v&&S.tag==="hub"&&x===l)&&w2(S,T)))))break;d.clash=!0}c.link.area=d,d.entry.link.area=l,d.via=c,l.areas.push(d)}l.all={wings:[],items:[],people:[]};for(let c of l.areas)c.areas=l.areas,c.all=l.all,l.all.wings.push(...c.wings),l.all.items.push(...c.items),l.all.people.push(...c.people);return l}var ui=(i,t)=>i.areas.find(e=>e.id===t)||null,Mh=(i,t)=>i.areas.find(e=>e.wings.some(n=>n.id===t))||null,pf=(i,t,e,n=0)=>{if(i.kind==="disc")return t*t+e*e<=(i.r+n)*(i.r+n);let[s,r]=Ve(i.psi,t,e);return s>=i.x0-n&&s<=i.x1+n&&r>=i.d0-n&&r<=i.d1+n},T2=(i,t,e)=>i.regions.find(n=>pf(n,t,e,.02))||null,Xi=(i,t,e,n=0)=>!(i.block&&t*t+e*e<(i.block-n)*(i.block-n))&&i.regions.some(s=>pf(s,t,e,.02+n));function fs(i,t,e){let n=null,s=1/0;for(let r of i.regions){let o,l;if(r.kind==="disc"){let a=Math.hypot(t,e)||1,h=Math.min(1,r.r/a);o=t*h,l=e*h}else{let[a,h]=Ve(r.psi,t,e),u=Ut(r.psi,Math.max(r.x0,Math.min(r.x1,a)),0,Math.max(r.d0,Math.min(r.d1,h)));o=u[0],l=u[2]}let c=(o-t)*(o-t)+(l-e)*(l-e);c<s&&(s=c,n=[o,l,r])}if(i.block&&n[0]*n[0]+n[1]*n[1]<i.block*i.block){let r=Math.hypot(n[0],n[1]),o=(i.block+.03)/(r||1);r<1e-4?(n[0]=0,n[1]=i.block+.03):(n[0]*=o,n[1]*=o)}return n}var E2=(i,t,e)=>{for(let n of i.air)if(n.kind==="ngon"){let s=!0;for(let r of i.bays)if(Ve(r.psi,t,e)[1]>n.R){s=!1;break}if(s)return!0}else{let[s,r]=Ve(n.psi,t,e);if(s>=n.x0&&s<=n.x1&&r>=n.d0&&r<=n.d1)return!0}return!1};function gr(i,t,e){let n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.max(1,Math.ceil(n/.12));for(let r=1;r<=s;r++){let o=r/s;if(!E2(i,t[0]+(e[0]-t[0])*o,t[1]+(e[1]-t[1])*o))return(r-1)/s}return 1}var mr=(i,t,e)=>(T2(i,t,e)||fs(i,t,e)[2]).where,A2=(i,t,e)=>{let n=[],s=Math.min(t[0],e[0])-1,r=Math.max(t[0],e[0])+1,o=Math.min(t[1],e[1])-1,l=Math.max(t[1],e[1])+1;for(let c of i.people)c.x>s&&c.x<r&&c.z>o&&c.z<l&&n.push(c);return n};function po(i,t,e,n=0){let s=Math.hypot(e[0]-t[0],e[1]-t[1]),r=Math.max(2,Math.ceil(s/.22)),o=A2(i,t,e);for(let l=0;l<=r;l++){let c=l/r,a=t[0]+(e[0]-t[0])*c,h=t[1]+(e[1]-t[1])*c;if(!Xi(i,a,h))return!1;let u=c*s;if(!(u<n||s-u<n)){for(let f of o)if((f.x-a)*(f.x-a)+(f.z-h)*(f.z-h)<(f.space||.5)**2)return!1}}return!0}function R2(i,t,e){let n=i.block?[]:[[0,0]],s=Math.max(i.R*.5,(i.block||0)+.7);for(let o of i.bays){let l=Ut(o.psi,0,0,s);n.push([l[0],l[2]]);let c=Ut(o.psi+i.step/2,0,0,s);n.push([c[0],c[2]])}let r=(o,l)=>{let c=Ut(o,0,0,l);n.push([c[0],c[2]])};for(let o of i.wings)if(r(o.psi,i.R-1.25),!(o.id!==t&&o.id!==e)){r(o.psi,i.r0+.9);for(let l=i.r0+2.4;l<o.r1-1.2;l+=2.2)r(o.psi,l);r(o.psi,o.r1-1.6)}r(i.entry.psi,i.R-1.25),!i.sub&&(t==="entry"||e==="entry")&&(r(i.entry.psi,i.R+1.2),r(i.entry.psi,i.R+lt.vest-1.4));for(let o of i.links)r(o.psi,i.R-1.25),r(o.psi,i.R+1.2),r(o.psi,i.R+o.link.own+.5);return n}function mf(i,t,e){if(po(i,t,e,.55))return[t,e];let n=[t,e,...R2(i,mr(i,t[0],t[1]),mr(i,e[0],e[1]))],s=n.length,r=new Array(s).fill(1/0),o=new Array(s).fill(-1),l=new Array(s).fill(!1),c=new Map,a=(u,f)=>{let d=u<f?u*s+f:f*s+u;return c.has(d)||c.set(d,po(i,n[u],n[f],u<2||f<2?.55:0)),c.get(d)};for(r[0]=0;;){let u=-1,f=1/0;for(let d=0;d<s;d++)!l[d]&&r[d]<f&&(f=r[d],u=d);if(u<0)return null;if(u===1)break;l[u]=!0;for(let d=0;d<s;d++){if(l[d]||d===u)continue;let g=Math.hypot(n[d][0]-n[u][0],n[d][1]-n[u][1]);r[u]+g>=r[d]||a(u,d)&&(r[d]=r[u]+g,o[d]=u)}}let h=[];for(let u=1;u>=0;u=o[u])h.unshift(n[u]);return h}function bh(i,t=null){let e=i;if(i.length>2){e=[i[0]];for(let r=1;r<i.length-1;r++){let o=i[r-1],l=i[r],c=i[r+1],a=Math.hypot(l[0]-o[0],l[1]-o[1]),h=Math.hypot(c[0]-l[0],c[1]-l[1]);if(a<1e-4||h<1e-4){e.push(l);continue}let u=Math.min(1.1,a*.45,h*.45),f=null;for(let d=0;d<4&&!f;d++,u*=.5){let g=[l[0]+(o[0]-l[0])*(u/a),l[1]+(o[1]-l[1])*(u/a)],y=[l[0]+(c[0]-l[0])*(u/h),l[1]+(c[1]-l[1])*(u/h)],m=[];for(let p=0;p<=8;p++){let _=p/8,M=1-_;m.push([M*M*g[0]+2*M*_*l[0]+_*_*y[0],M*M*g[1]+2*M*_*l[1]+_*_*y[1]])}(!t||m.every(p=>Xi(t,p[0],p[1],.06)))&&(f=m)}f?e.push(...f):e.push(l)}e.push(i[i.length-1])}let n=[e[0]],s=[0];for(let r=1;r<e.length;r++){let o=e[r-1],l=e[r],c=Math.hypot(l[0]-o[0],l[1]-o[1]);if(c<1e-6)continue;let a=Math.max(1,Math.ceil(c/.12));for(let h=1;h<=a;h++)n.push([o[0]+(l[0]-o[0])*(h/a),o[1]+(l[1]-o[1])*(h/a)]),s.push(s[s.length-1]+c/a)}return{pts:n,acc:s,len:s[s.length-1]}}function gf(i,t,e){let s=Math.max((i.ow/2+.22)/t,(i.oh/2+.22)/e),r=Math.max(1.25,Math.min(i.maxBack,s));return{x:i.pos[0]+i.nrm[0]*r,z:i.pos[2]+i.nrm[2]*r,yaw:i.yaw,back:r,fit:s/r}}var Sh=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4),ot=i=>{let t=parseInt(i.replace("#",""),16);return[Sh((t>>16&255)/255),Sh((t>>8&255)/255),Sh((t&255)/255)]},se=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],In=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],Pn=(i,t,e)=>i+(t-i)*e,Tn=(i,t,e)=>Math.max(t,Math.min(e,i)),we=i=>(i=Tn(i,0,1),i*i*(3-2*i)),Yi=(i,t)=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let[n,s]=i[e-1],[r,o]=i[e];return s+(o-s)*((t-n)/(r-n||1))}return i[i.length-1][1]},Ln=i=>{let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};var Ei=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Is=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],mo=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],qi=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]};var Rn=[1,1,1],ds=new Z,Cn=class{constructor(){this.P=[],this.N=[],this.U=[],this.C=[],this.I=[],this.m=null,this.nm=null}get empty(){return this.I.length===0}get verts(){return this.P.length/3}xf(t){return this.m=t||null,this.nm=t?new ce().getNormalMatrix(t):null,this}vert(t,e,n,s){let r=t[0],o=t[1],l=t[2],c=e[0],a=e[1],h=e[2];return this.m&&(ds.set(r,o,l).applyMatrix4(this.m),r=ds.x,o=ds.y,l=ds.z,ds.set(c,a,h).applyMatrix3(this.nm).normalize(),c=ds.x,a=ds.y,h=ds.z),this.P.push(r,o,l),this.N.push(c,a,h),this.U.push(n[0],n[1]),this.C.push(s[0],s[1],s[2]),this.P.length/3-1}quad(t,e,n,s,r={}){let o=qi(Is(Ei(e,t),Ei(s,t))),l=[t,e,n,s],c=r.uv||[[0,0],[1,0],[1,1],[0,1]],a=r.c?typeof r.c[0]=="number"?[r.c,r.c,r.c,r.c]:r.c:[Rn,Rn,Rn,Rn];r.face&&mo(o,r.face)<0&&(l=[t,s,n,e],c=[c[0],c[3],c[2],c[1]],a=[a[0],a[3],a[2],a[1]],o=[-o[0],-o[1],-o[2]]);let h=r.n||[o,o,o,o],u=typeof h[0]=="number"?[h,h,h,h]:r.face&&l[1]===s?[h[0],h[3],h[2],h[1]]:h,f=this.vert(l[0],u[0],c[0],a[0]),d=this.vert(l[1],u[1],c[1],a[1]),g=this.vert(l[2],u[2],c[2],a[2]),y=this.vert(l[3],u[3],c[3],a[3]);return this.I.push(f,d,g,f,g,y),this}tri(t,e,n,s={}){let r=qi(Is(Ei(e,t),Ei(n,t))),o=[t,e,n],l=s.c?typeof s.c[0]=="number"?[s.c,s.c,s.c]:s.c:[Rn,Rn,Rn],c=s.uv||[[0,0],[1,0],[0,1]];s.face&&mo(r,s.face)<0&&(o=[t,n,e],l=[l[0],l[2],l[1]],c=[c[0],c[2],c[1]],r=[-r[0],-r[1],-r[2]]);let a=this.vert(o[0],r,c[0],l[0]),h=this.vert(o[1],r,c[1],l[1]),u=this.vert(o[2],r,c[2],l[2]);return this.I.push(a,h,u),this}grid(t,e,n,s,r,o,l){let c=qi(Is(e,n)),a=!1;l&&mo(c,l)<0&&(a=!0,c=[-c[0],-c[1],-c[2]]);let h=[];for(let u=0;u<r.length;u++){let f=[];for(let d=0;d<s.length;d++){let g=s[d],y=r[u],m=[t[0]+e[0]*g+n[0]*y,t[1]+e[1]*g+n[1]*y,t[2]+e[2]*g+n[2]*y],p=o(g,y,m);f.push(this.vert(m,c,p.uv||[g,y],p.c||Rn))}h.push(f)}for(let u=0;u<r.length-1;u++)for(let f=0;f<s.length-1;f++){let d=h[u][f],g=h[u][f+1],y=h[u+1][f+1],m=h[u+1][f];a?this.I.push(d,y,g,d,m,y):this.I.push(d,g,y,d,y,m)}return this}net(t,e={}){let n=t.length,s=t[0].length,r=[];for(let c=0;c<n;c++){let a=[];for(let h=0;h<s;h++){let u=t[c][Math.max(0,h-1)].p,f=t[c][Math.min(s-1,h+1)].p,d=t[Math.max(0,c-1)][h].p,g=t[Math.min(n-1,c+1)][h].p,y=Is(Ei(f,u),Ei(g,d)),m=Math.hypot(y[0],y[1],y[2]);a.push(m>1e-12?[y[0]/m,y[1]/m,y[2]/m]:[0,1,0])}r.push(a)}let o=!1;if(e.face)t:for(let c=0;c<n-1;c++)for(let a=0;a<s-1;a++){let h=Is(Ei(t[c][a+1].p,t[c][a].p),Ei(t[c+1][a].p,t[c][a].p));if(Math.hypot(h[0],h[1],h[2])>1e-9){o=mo(h,e.face)<0;break t}}let l=t.map((c,a)=>c.map((h,u)=>{let f=r[a][u];return this.vert(h.p,o?[-f[0],-f[1],-f[2]]:f,h.uv||[0,0],h.c||Rn)}));for(let c=0;c<n-1;c++)for(let a=0;a<s-1;a++){let h=l[c][a],u=l[c][a+1],f=l[c+1][a+1],d=l[c+1][a];o?this.I.push(h,f,u,h,d,f):this.I.push(h,u,f,h,f,d)}return this}box(t,e,n=Rn,s=""){let[r,o,l]=t,[c,a,h]=e,u=(f,d,g,y,m,p)=>{s.includes(p)||this.quad(f,d,g,y,{c:typeof n=="function"?n(m):n,face:m})};return u([r,o,h],[c,o,h],[c,a,h],[r,a,h],[0,0,1],"f"),u([c,o,l],[r,o,l],[r,a,l],[c,a,l],[0,0,-1],"b"),u([r,o,l],[r,o,h],[r,a,h],[r,a,l],[-1,0,0],"l"),u([c,o,h],[c,o,l],[c,a,l],[c,a,h],[1,0,0],"r"),u([r,a,h],[c,a,h],[c,a,l],[r,a,l],[0,1,0],"t"),u([r,o,l],[c,o,l],[c,o,h],[r,o,h],[0,-1,0],"u"),this}lathe(t,e,n={}){let s=n.x||0,r=n.y||0,o=n.z||0,l=n.sx||1,c=n.sz||1,a=n.a0||0,h=n.a1===void 0?Math.PI*2:n.a1,u=typeof n.c=="function"?n.c:()=>n.c||Rn,f=n.flip?-1:1;return typeof t[0][0]=="number"&&(t=[t]),t.forEach((d,g)=>{let y=[];for(let m=0;m<d.length;m++){let p=d[Math.max(0,m-1)],_=d[Math.min(d.length-1,m+1)],M=_[0]-p[0],v=_[1]-p[1],b=Math.hypot(M,v)||1;M/=b,v/=b;let w=v*f,x=-M*f,S=[];for(let T=0;T<=e;T++){let R=a+(h-a)*(T/e),I=Math.cos(R),O=Math.sin(R),L=[s+d[m][0]*I*l,r+d[m][1],o+d[m][0]*O*c],A=qi([w*I/l,x,w*O/c]);S.push(this.vert(L,A,n.uv?n.uv(m,T,g):[T/e,m/(d.length-1)],u(m,d[m],R,g)))}y.push(S)}for(let m=0;m<d.length-1;m++)for(let p=0;p<e;p++){let _=y[m][p],M=y[m][p+1],v=y[m+1][p+1],b=y[m+1][p];n.flip?this.I.push(_,M,v,_,v,b):this.I.push(_,v,M,_,b,v)}}),this}ball(t,e,n,s,r,o,l=Rn,c=-1,a=1){let h=[];for(let u=0;u<=o;u++){let f=c+(a-c)*(u/o),d=Math.asin(Tn(f,-1,1));h.push([Math.cos(d),Math.sin(d)*n])}return this.lathe(h,r,{x:t[0],y:t[1],z:t[2],sx:e,sz:s,c:l})}tube(t,e,n,s=Rn,r=!1){let o=[],l=[],c=[0,1,0];for(let a=0;a<t.length;a++){let h=qi(Ei(t[Math.min(t.length-1,a+1)],t[Math.max(0,a-1)]));Math.abs(mo(h,c))>.95&&(c=[1,0,0]);let u=qi(Is(h,c)),f=qi(Is(u,h));c=f;let d=typeof e=="function"?e(a/(t.length-1)):e,g=[],y=[];for(let m=0;m<=n;m++){let p=m/n*Math.PI*2,_=Math.cos(p),M=Math.sin(p),v=[f[0]*_+u[0]*M,f[1]*_+u[1]*M,f[2]*_+u[2]*M],b=[t[a][0]+v[0]*d,t[a][1]+v[1]*d,t[a][2]+v[2]*d];y.push(b),g.push(this.vert(b,v,[m/n,a/(t.length-1)],typeof s=="function"?s(a/(t.length-1)):s))}o.push(g),l.push(y)}for(let a=0;a<t.length-1;a++)for(let h=0;h<n;h++){let u=o[a][h],f=o[a][h+1],d=o[a+1][h+1],g=o[a+1][h];this.I.push(u,f,d,u,d,g)}if(r)for(let[a,h]of[[0,-1],[t.length-1,1]]){let u=qi(Ei(t[Math.min(t.length-1,a+1)],t[Math.max(0,a-1)])),f=[u[0]*h,u[1]*h,u[2]*h],d=this.vert(t[a],f,[.5,.5],typeof s=="function"?s(a?1:0):s);for(let g=0;g<n;g++){let y=this.vert(l[a][g],f,[0,0],typeof s=="function"?s(a?1:0):s),m=this.vert(l[a][g+1],f,[0,0],typeof s=="function"?s(a?1:0):s);h>0?this.I.push(d,y,m):this.I.push(d,m,y)}}return this}frame(t,e,n,s,r,o,l,c=Rn){let a=(u,f,d)=>[t[0]+e[0]*u+n[0]*f+s[0]*d,t[1]+e[1]*u+n[1]*f+s[1]*d,t[2]+e[2]*u+n[2]*f+s[2]*d],h=(u,f,d)=>qi([e[0]*u+n[0]*f+s[0]*d,e[1]*u+n[1]*f+s[1]*d,e[2]*u+n[2]*f+s[2]*d]);for(let u=0;u<l.length-1;u++){let[f,d]=l[u],[g,y]=l[u+1],m=r/2+f,p=o/2+f,_=r/2+g,M=o/2+g,v=g-f,b=y-d,w=Math.hypot(v,b)||1,x=-b/w,S=v/w,T=(S<0||S===0&&x<0&&b>0,1),R=typeof c=="function"?c(u):c;this.quad(a(-m,p,d),a(m,p,d),a(_,M,y),a(-_,M,y),{c:R,n:h(0,x*T,S*T),face:h(0,x,S)}),this.quad(a(m,p,d),a(m,-p,d),a(_,-M,y),a(_,M,y),{c:R,n:h(x*T,0,S*T),face:h(x,0,S)}),this.quad(a(m,-p,d),a(-m,-p,d),a(-_,-M,y),a(_,-M,y),{c:R,n:h(0,-x*T,S*T),face:h(0,-x,S)}),this.quad(a(-m,-p,d),a(-m,p,d),a(-_,M,y),a(-_,-M,y),{c:R,n:h(-x*T,0,S*T),face:h(-x,0,S)})}return this}build(){let t=new zn;return t.setAttribute("position",new ze(this.P,3)),t.setAttribute("normal",new ze(this.N,3)),t.setAttribute("uv",new ze(this.U,2)),t.setAttribute("color",new ze(this.C,3)),t.setIndex(this.verts>65535?new Ss(this.I,1):new bs(this.I,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}};var mt=(i,t)=>se(i,Math.pow(Math.max(0,t),2.2)),wh=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4),Ee=(i,t=i,e=i)=>[wh(Math.max(0,i)),wh(Math.max(0,t)),wh(Math.max(0,e))],Ce=1.7,xr=3,ge=[0,1,0],Nn=2,qe=3,Xt={stone:ot("#eadfc8"),trim:ot("#f4ecd8"),navy:ot("#1c2a4a"),parch:ot("#f2e6cc"),white:[1,1,1],brass:ot("#d0a650"),rope:ot("#8f1d2c"),soon:ot("#6d7486"),warm:ot("#fff0d2"),cool:ot("#eef2f6"),dark:ot("#17130f")},C2={walnut:[.5,.36,.3],bleach:[1.3,1.24,1.12]};function Al(i){let t=!i||i==="walnut"||i==="bleach",e={stone:xr,check:1.8,terrazzo:1.1,parquet:1.4}[i]||1.8,n=C2[i]||Xt.white;return{material:t?"oak":i,uv:t?(s,r)=>[(s+r)*.7071/e,(r-s)*.7071/e]:(s,r)=>[s/e,r/e],tone:n}}var Ft=lt.archW/2,Xe=lt.spring,Tl=16,go=[0,.3,1.1,2,Xe],Rl=i=>new zt().makeRotationY(i),El=class{constructor(t){this.name=t,this.g={}}geo(t,e=null){return(this.g[t]||(this.g[t]=new Cn)).xf(e)}},Kn=(i,t,e)=>{let n=Math.max(1,Math.round(Math.abs(t-i)/e)),s=[];for(let r=0;r<n;r++)s.push(i+(t-i)*r/n);return s.push(t),s},Ai=(i=0)=>{let t=[];for(let e of go)t.push([-(Ft+i),e]);for(let e=1;e<Tl;e++){let n=Math.PI-e/Tl*Math.PI;t.push([Math.cos(n)*(Ft+i),Xe+Math.sin(n)*(Ft+i)])}for(let e=go.length-1;e>=0;e--)t.push([Ft+i,go[e]]);return t};function Ps(i,t){let{d:e,x0:n,x1:s,y1:r,col:o}=t,l=-e,c=[0,0,t.face],a=(m,p)=>({p:[m,p,l],uv:t.uv?t.uv(m,p):[m/Ce,p/Ce],c:o(m,p)}),h=[0,.34,.67,1],u=t.arc||Ai().filter(([,m])=>m>=Xe),[f,d]=u[0],g=[...go.slice(0,-1),...h.map(m=>d+m*(r-d))];for(let[m,p]of[[n,f],[-f,s]]){if(Math.abs(p-m)<1e-6)continue;let _=Kn(m,p,.7);i.net(g.map(M=>_.map(v=>a(v,M))),{face:c})}let y=h.map(m=>u.map(([p,_])=>a(p,_+m*(r-_))));i.net(y,{face:c})}function Th(i,t){let{d:e,col:n}=t,s=go.map(l=>l/Xe),r=t.uv||((l,c)=>[l/Ce,c/Ce]),o=s.map(l=>{let c=[];for(let a=0;a<=Tl;a++){let h=Math.PI-a/Tl*Math.PI,u=Math.cos(h)*Ft,f=Xe+Math.sin(h)*Ft;c.push({p:[u,l*f,-e],uv:r(u,l*f),c:n(u,l*f)})}return c});i.net(o,{face:[0,0,t.face]})}function Ls(i,t){let{d0:e,d1:n,col:s}=t,r=Ai(0),o=[0];for(let a=1;a<r.length;a++)o.push(o[a-1]+Math.hypot(r[a][0]-r[a-1][0],r[a][1]-r[a-1][1]));let l=t.ds||Kn(e,n,t.every||.8),c=t.lift||(()=>0);i.net(l.map(a=>{let h=c(a);return r.map(([u,f],d)=>({p:[u,f+h,-a],uv:t.uv?t.uv(a,o[d],o[o.length-1]):[o[d]/Ce,a/Ce],c:s(a,u,f)}))}),{face:[1,0,0]})}function Ns(i,t){let{d:e,w:n,proud:s,col:r}=t,o=t.face,l=-e+o*s,c=-e,a=Ai(0),h=Ai(n),u=(f,d,g=1)=>f.map(([y,m])=>({p:[y,m,d],uv:[y/Ce,m/Ce],c:g===1?r(y,m):se(r(y,m),g)}));i.net([u(a,l),u(h,l)],{face:[0,0,o]}),i.net([u(h,l,.55),u(h,c,.55)],{face:[-1,0,0]})}function Dn(i,t,e,n,s,r,o,l,c,a){let h=(f,d,g)=>[t[0]+e[0]*f+s[0]*g,d,t[2]+e[2]*f+s[2]*g],u=typeof c=="function"?[c(r),c(r),c(o),c(o)]:c;i.quad(h(0,r,l),h(n,r,l),h(n,o,l),h(0,o,l),{c:u,uv:[[0,r/Ce],[n/Ce,r/Ce],[n/Ce,o/Ce],[0,o/Ce]],face:s}),a&&i.quad(h(0,o,l),h(n,o,l),h(n,o,0),h(0,o,0),{c:a,face:ge})}var I2=i=>{let t=parseInt(i.replace("#",""),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},fi=(i,t=1,e=1)=>{let n=I2(i);return Ee((1+(n[0]-1)*t)*e,(1+(n[1]-1)*t)*e,(1+(n[2]-1)*t)*e)};function yn(i,t,e,n,s,r=14,o=1,l=1,c=0){let a=Math.cos(c),h=Math.sin(c),u=(f,d)=>{let g=Math.cos(d)*f*o,y=Math.sin(d)*f*l;return[t+g*a+y*h,n,e-g*h+y*a]};for(let f=0;f<s.length-1;f++){let[d,g]=s[f],[y,m]=s[f+1];for(let p=0;p<r;p++){let _=p/r*Math.PI*2,M=(p+1)/r*Math.PI*2;d===0?i.tri(u(0,0),u(y,_),u(y,M),{c:[g,m,m],face:ge}):i.quad(u(d,_),u(y,_),u(y,M),u(d,M),{c:[g,m,m,g],face:ge})}}}var xo="#1c2a4a",P2="#f2e6cc",L2='"Titan One", "Arial Black", sans-serif',Eh='Karla, "Helvetica Neue", Arial, sans-serif',di=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},pi=(i,t={})=>{let e=new Gr(i);return e.colorSpace=mn,t.repeat&&(e.wrapS=e.wrapT=js),e.anisotropy=t.aniso||1,e.generateMipmaps=t.mip!==!1,e.minFilter=t.mip===!1?cn:ri,t.data&&(e.colorSpace=hi),e.needsUpdate=!0,e};function N2(i,t,e){let n=Ln(e),s=new Float32Array(t*t);for(let l=0;l<s.length;l++)s[l]=n();let r=new Float32Array(i*i),o=t/i;for(let l=0;l<i;l++)for(let c=0;c<i;c++){let a=c*o,h=l*o,u=Math.floor(a),f=Math.floor(h),d=a-u,g=h-f;d=d*d*(3-2*d),g=g*g*(3-2*g);let y=(u+1)%t,m=(f+1)%t,p=s[f*t+u],_=s[f*t+y],M=s[m*t+u],v=s[m*t+y];r[l*i+c]=p+(_-p)*d+(M-p)*g+(p-_-M+v)*d*g}return r}function yo(i,t,e){let n=new Float32Array(i*i),s=0;for(let[r,o]of e){let l=N2(i,r,t+r*7);for(let c=0;c<n.length;c++)n[c]+=l[c]*o;s+=o}for(let r=0;r<n.length;r++)n[r]/=s;return n}function yf(i){let e=di(256,256),n=e.getContext("2d"),s=n.createImageData(256,256),r=yo(256,11,[[4,.5],[16,.3],[64,.35],[128,.3]]);for(let o=0;o<256*256;o++){let l=232+(r[o]-.5)*46;s.data[o*4]=l,s.data[o*4+1]=l,s.data[o*4+2]=l,s.data[o*4+3]=255}return n.putImageData(s,0,0),pi(e,{repeat:!0,aniso:i})}var _r={walnut:{w:1.7,h:4.55,color:"#80482e"},venetian:{w:3.6,h:3.6},damask:{w:.66,h:.88},marble:{w:4.8,h:4.55,color:"#fffaf4"}},_o={..._r,stripe:{w:.42,h:1.7},limewash:{w:3.2,h:3.2}};function D2(i){i.fillStyle="#cacaca",i.fillRect(0,0,256,256);let t=new Path2D("M0 54 C-4 38 -24 30 0 4 C24 30 4 38 0 54 M4 64 Q12 30 39 34 Q26 38 32 46 Q22 46 4 64 M4 80 C27 41 56 60 46 70 C36 80 35 66 41 65 Q28 61 4 80 M2 97 Q15 70 35 77 Q27 93 2 97"),e=new Path2D("M0 122 C9 87 70 103 74 48 C77 8 37 9 45 26 C52 37 64 22 55 21 M0 108 Q64 95 59 57 Q56 39 70 38 M0 117 L0 42");i.lineCap="round",i.lineWidth=3.4;for(let[n,s]of[[128,0],[128,256],[0,128],[256,128]])for(let r of[-1,1])i.save(),i.translate(n,s-64),i.scale(r,1),i.fillStyle="#f6f6f6",i.strokeStyle="#ededed",i.fill(t),i.stroke(e),i.fill(new Path2D("M61 84 Q91 68 86 33 Q98 49 99 47 Q101 74 61 84 M20 103 Q52 83 75 95 Q54 113 20 103")),i.restore();i.fillStyle="#ffffff21";for(let n=0;n<256;n+=2)i.fillRect(n,0,1,256)}function _f(i,t){let e=i==="marble"?512:256,n=di(e,e),s=n.getContext("2d");if(i==="stripe")s.fillStyle="#ececec",s.fillRect(0,0,e,e),s.fillStyle="#bfbfbf",s.fillRect(e/4,0,e/2,e);else if(i==="damask")D2(s);else{let r=s.createImageData(e,e),o=Ln(429),l=yo(e,37,[[4,1],[8,.45],[16,.18],[64,.09]]),c=yo(e,75,[[6,1],[18,.48],[48,.23],[112,.12]]);for(let a=0;a<e*e;a++){let h=a%e/e,u=(a/e|0)/e,f=l[a]-.5,d=c[a]-.5,g,y,m;if(i==="limewash"){let p=221+93*f+37*d+7*(o()-.5);g=p+4,y=p,m=p-4}else if(i==="walnut"){let p=(h+f*.09+d*.012)*Math.PI*2;g=y=m=211+26*Math.sin(p*4)+17*Math.sin(p*19)+11*Math.sin(p*51)+8*Math.sin(p*103)-o()*10}else if(i==="marble"){let p=h+u+f*.46+d*.18,_=p-Math.round(p),M=p*2+d*.5,v=Math.max(0,1-Math.abs(_)*19)**2*(.82+f+d),b=Math.max(0,1-Math.abs(M-Math.round(M))*61)*(.7-f),w=Math.max(0,1-Math.abs(_+f*.17-d*.28)*96)*(.73-d);m=235+f*46+d*36-66*v-54*b-101*w,y=m+w*39-v*6,g=m+w*72-v*9}else g=y=m=218+66*f+50*d+9*Math.tanh(22*(f+d))+5*(o()-.5);r.data[a*4]=g,r.data[a*4+1]=y,r.data[a*4+2]=m,r.data[a*4+3]=255}if(s.putImageData(r,0,0),i==="marble")for(let a of[0,e/2])s.fillStyle="#3926152b",s.fillRect(a,0,1,e),s.fillStyle="#ffffff65",s.fillRect(a+1,0,1,e);if(i==="venetian")for(let a=0;a<530;a++){let h=o()*e,u=o()*e,f=o()*Math.PI,d=8+o()*18;s.fillStyle=o()<.55?"#fff2":"#0000000a";for(let g of[h,h+(h<e/2?e:-e)])for(let y of[u,u+(u<e/2?e:-e)])s.beginPath(),s.ellipse(g,y,d,d*.36,f,0,Math.PI),s.fill()}}return pi(n,{repeat:!0,aniso:t})}function vf(i){let e=di(512,512),n=e.getContext("2d"),s=n.createImageData(512,512),r=yo(512,5,[[3,.6],[8,.5],[32,.3],[128,.22]]),o=yo(512,23,[[4,.7],[12,.4],[48,.2]]),l=Ln(91),c=[.97+l()*.06,.97+l()*.06,.97+l()*.06,.97+l()*.06];for(let a=0;a<512*512;a++){let h=a%512,u=a/512|0,f=512/2,d=Math.max(0,1-Math.abs(o[a]-.5)*26),g=.86+(r[a]-.5)*.3-d*.09;g*=c[(h<f?0:1)+(u<f?0:2)];let y=Math.min(h%f,f-h%f),m=Math.min(u%f,f-u%f),p=Math.min(y,m);p<1.5?g*=.8:p<2.5&&(g*=.93),s.data[a*4]=Math.min(255,255*g),s.data[a*4+1]=Math.min(255,247*g),s.data[a*4+2]=Math.min(255,232*g),s.data[a*4+3]=255}return n.putImageData(s,0,0),pi(e,{repeat:!0,aniso:i})}function Mf(i){let t=i.image.width/2,e=di(2*t,2*t),n=e.getContext("2d");return n.drawImage(i.image,0,0),n.fillStyle="rgba(0,0,0,.58)",n.fillRect(0,0,t,t),n.fillRect(t,t,t,t),pi(e,{repeat:!0,aniso:i.anisotropy})}function bf(i){let r=di(1024,1024),o=r.getContext("2d"),l=Ln(77);o.fillStyle="#8a5f35",o.fillRect(0,0,1024,1024);let c=(a,h,u,f)=>{let d=l(),g=l(),y=.86+d*.26,m=`rgb(${Math.round((176+g*14)*y)},${Math.round((126+g*6)*y)},${Math.round(74*y)})`;for(let p of[-20,0,20])for(let _ of[-20,0,20]){let M=(a+p)*51.2,v=(h+_)*51.2,b=u*51.2,w=f*51.2;if(M>1024||v>1024||M+b<0||v+w<0)continue;o.fillStyle=m,o.fillRect(M,v,b,w),o.save(),o.beginPath(),o.rect(M,v,b,w),o.clip();let x=Ln(Math.floor(d*1e6)+3);for(let S=0;S<9;S++){if(o.strokeStyle=`rgba(${x()<.5?"60,34,12":"255,226,170"},${.05+x()*.08})`,o.lineWidth=.6+x()*1.6,o.beginPath(),u>f){let T=v+x()*w;o.moveTo(M,T),o.bezierCurveTo(M+b*.3,T+(x()-.5)*6,M+b*.7,T+(x()-.5)*6,M+b,T+(x()-.5)*4)}else{let T=M+x()*b;o.moveTo(T,v),o.bezierCurveTo(T+(x()-.5)*6,v+w*.3,T+(x()-.5)*6,v+w*.7,T+(x()-.5)*4,v+w)}o.stroke()}o.restore(),o.strokeStyle="rgba(46,26,10,0.55)",o.lineWidth=1.4,o.strokeRect(M+.5,v+.5,b-1,w-1),o.strokeStyle="rgba(255,230,180,0.10)",o.lineWidth=1,o.strokeRect(M+2,v+2,b-4,w-4)}};for(let a=-20;a<40;a++)for(let h=-2;h<=2;h++){let u=a+10*h,f=a,d=g=>(g%20+20)%20;if(a>=0&&a<20){u>=0&&u<20&&c(d(u),d(f),5,1);let g=a+5+10*h,y=a-5+1;g>=0&&g<20&&c(d(g),d(y),1,5)}}return pi(r,{repeat:!0,aniso:i})}function Sf(i){let e=di(256,256),n=e.getContext("2d"),s=Ln(51),r=["#f4e9d6","#b3a390","#8e654e","#80635e","#55645e","#604d46"];n.fillStyle="#d7c9b4",n.fillRect(0,0,256,256);for(let o=0;o<170;o++){let l=1+s()**2*6,c=s()*Math.PI*2,a=l+s()*(256-l*2),h=l+s()*(256-l*2);n.fillStyle=r[Math.floor(s()*r.length)],n.beginPath();for(let u=0;u<5;u++){let f=c+u*Math.PI*2/5,d=l*(.55+s()*.45);n.lineTo(a+Math.cos(f)*d,h+Math.sin(f)*d)}n.closePath(),n.fill()}return pi(e,{repeat:!0,aniso:i})}function wf(i){let e=di(256,256),n=e.getContext("2d"),s=Ln(83),r=256/2,o=r/4,l=["#8d5e3c","#a06d47","#875437","#966140","#a77550"];n.fillStyle="#503322",n.fillRect(0,0,256,256);for(let c=0;c<2;c++)for(let a=0;a<2;a++){n.save(),n.translate(r*(a+.5),r*(c+.5)),(c+a)%2&&n.rotate(Math.PI/2),n.translate(-r/2,-r/2);for(let h=0;h<4;h++){let u=h*o;n.fillStyle=l[Math.floor(s()*l.length)],n.fillRect(1,u+1,r-2,o-2);for(let f=0;f<7;f++){let d=u+4+s()*(o-8);n.strokeStyle=s()<.5?"rgba(49,25,13,.17)":"rgba(230,177,120,.20)",n.beginPath(),n.moveTo(2,d),n.bezierCurveTo(r*.35,d+2,r*.72,d-2,r-2,d),n.stroke()}}n.restore()}return pi(e,{repeat:!0,aniso:i})}function Tf(){let t=di(256,256),e=t.getContext("2d");e.fillStyle="#f4f4f4",e.fillRect(0,0,256,256);let n=(s,r,o,l,c)=>{let a=s,h=256-s;e.fillStyle=c,e.fillRect(a,a,h-a,h-a);let u=14;e.fillStyle=r,e.beginPath(),e.moveTo(a,a),e.lineTo(h,a),e.lineTo(h-u,a+u),e.lineTo(a+u,a+u),e.fill(),e.fillStyle=l,e.beginPath(),e.moveTo(a,h),e.lineTo(h,h),e.lineTo(h-u,h-u),e.lineTo(a+u,h-u),e.fill(),e.fillStyle=o,e.beginPath(),e.moveTo(a,a),e.lineTo(a+u,a+u),e.lineTo(a+u,h-u),e.lineTo(a,h),e.fill(),e.beginPath(),e.moveTo(h,a),e.lineTo(h-u,a+u),e.lineTo(h-u,h-u),e.lineTo(h,h),e.fill()};return n(26,"#ffffff","#d2d2d2","#a9a9a9","#dcdcdc"),n(58,"#f6f6f6","#c4c4c4","#9e9e9e","#cfcfcf"),e.fillStyle="#e6e6e6",e.beginPath(),e.arc(256/2,256/2,20,0,7),e.fill(),e.fillStyle="#b5b5b5",e.beginPath(),e.arc(256/2,256/2+2,11,0,7),e.fill(),e.fillStyle="#f2f2f2",e.beginPath(),e.arc(256/2,256/2,9,0,7),e.fill(),pi(t,{repeat:!0,aniso:4})}function Ef(){let t=di(128,128),e=t.getContext("2d");e.fillStyle="#5b5448",e.fillRect(0,0,128,128);let n=e.createRadialGradient(128/2,128/2,128*.1,128/2,128/2,128*.72);return n.addColorStop(0,"#ffffff"),n.addColorStop(.6,"#fff6e2"),n.addColorStop(1,"#efdcb8"),e.fillStyle=n,e.fillRect(4,4,120,120),pi(t,{repeat:!0,aniso:4})}function xf(i,t){let e=di(i,i),n=e.getContext("2d");return n.fillStyle="#000",n.fillRect(0,0,i,i),t(n,i),pi(e,{mip:!0})}function Af(){let i=xf(256,(e,n)=>{let s=e.createRadialGradient(n*.5,n*.5,0,n*.5,n*.5,n*.5);s.addColorStop(0,"#8f8f8f"),s.addColorStop(.6,"#6e6e6e"),s.addColorStop(.86,"#454545"),s.addColorStop(1,"#2a2a2a"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createLinearGradient(0,0,0,n),s.addColorStop(0,"rgba(255,255,255,0.42)"),s.addColorStop(.45,"rgba(255,255,255,0.05)"),s.addColorStop(1,"rgba(0,0,0,0.3)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.36,n*.24,0,n*.36,n*.24,n*.34),s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,255,255,0.75)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.7,n*.84,0,n*.7,n*.84,n*.3),s.addColorStop(0,"rgba(255,240,215,0.35)"),s.addColorStop(1,"rgba(255,240,215,0)"),e.fillStyle=s,e.fillRect(0,0,n,n)}),t=xf(256,(e,n)=>{let s=e.createLinearGradient(0,0,0,n);s.addColorStop(0,"#f2f2f2"),s.addColorStop(.35,"#c9c9c9"),s.addColorStop(.75,"#8a8a8a"),s.addColorStop(1,"#666"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.5,n*.5,n*.2,n*.5,n*.5,n*.5),s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,0.3)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.4,n*.22,0,n*.4,n*.22,n*.4),s.addColorStop(0,"rgba(255,255,255,0.5)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,n,n)});return{gloss:i,clay:t}}var yr=(i,t,e,n,s,r=10)=>{let o=n;for(;;){if(i.font=e.replace("%",o),i.measureText(t).width<=s||o<=r)return o;o-=2}},Cl=class{constructor(t,e,n,s,r={}){this.w=t,this.h=e,this.cw=n,this.ch=s,this.cols=Math.floor(t/n),this.rows=Math.floor(e/s),this.c=di(t,e),this.x=this.c.getContext("2d"),this.n=0,this.o=r,this.tex=pi(this.c,{aniso:r.aniso||4,data:!!r.mask}),this.wipe(0,0,t,e)}wipe(t,e,n,s){let r=this.x;this.o.mask?(r.fillStyle="#000",r.fillRect(t,e,n,s)):r.clearRect(t,e,n,s)}get room(){return this.cols*this.rows-this.n}add(t){let e=Math.min(this.n,this.cols*this.rows-1);this.n++;let n=e%this.cols*this.cw,s=Math.floor(e/this.cols)*this.ch,r=this.x;r.save(),r.beginPath(),r.rect(n,s,this.cw,this.ch),r.clip(),this.wipe(n,s,this.cw,this.ch),r.translate(n,s),t(r,this.cw,this.ch),r.restore(),this.tex.needsUpdate=!0;let o=.75;return[(n+o)/this.w,1-(s+this.ch-o)/this.h,(n+this.cw-o)/this.w,1-(s+o)/this.h]}clear(){this.n=0,this.wipe(0,0,this.w,this.h),this.tex.needsUpdate=!0}},Ah=i=>(i?`"${i}", `:"")+L2,Rf=(i,t,e)=>(n,s,r)=>{let o=Ah(e);n.fillStyle=P2,n.fillRect(0,0,s,r),n.fillStyle=t||xo,n.fillRect(0,r-16,s,16),n.fillStyle=xo,n.textAlign="center",n.textBaseline="middle";let l=(r-16)/2,c=yr(n,i,`400 %px ${o}`,Math.round(r*.56),s-90);n.font=`400 ${c}px ${o}`,n.fillText(i,s/2,l+c*.04)},Cf=(i,t,e)=>(n,s,r)=>{let o=Ah(e);n.fillStyle="#f6eedc",n.fillRect(0,0,s,r),n.strokeStyle="rgba(28,42,74,0.35)",n.lineWidth=3,n.strokeRect(1.5,1.5,s-3,r-3),n.fillStyle=xo,n.textAlign="left",n.textBaseline="alphabetic";let l=yr(n,i,`400 %px ${o}`,44,s-40);n.font=`400 ${l}px ${o}`,n.fillText(i,20,r*.5),n.fillStyle="#4a4a55";let c=yr(n,t,`700 %px ${Eh}`,28,s-40);n.font=`700 ${c}px ${Eh}`,n.fillText(t,20,r*.5+38)},U2=(i,t,e,n,s)=>{for(let r=n;;r-=2){if(i.font=e.replace("%",r),i.measureText(t).width<=s)return{s:r,rows:[t]};let o=t.split(" "),l=null;for(let c=1;c<o.length;c++){let a=o.slice(0,c).join(" "),h=o.slice(c).join(" "),u=i.measureText(a).width,f=i.measureText(h).width;u<=s&&f<=s&&(!l||Math.abs(u-f)<l.d)&&(l={d:Math.abs(u-f),rows:[a,h]})}if(l)return{s:r,rows:l.rows};if(r<=20)return{s:r,rows:[t]}}},If=(i,t,e,n)=>(s,r,o)=>{let l=Ah(n),c=10,a=r-c*2,h=`400 %px ${l}`;s.fillStyle=e,s.textAlign="left",s.textBaseline="alphabetic";let u=t.filter(Boolean),f=y=>{let m=yr(s,i,h,y,a),p=[i],_=m,M=i.split(" ");for(let x=1;x<M.length;x++){let S=[M.slice(0,x).join(" "),M.slice(x).join(" ")],T=Math.min(yr(s,S[0],h,y,a),yr(s,S[1],h,y,a));T>=m*1.25&&T>(p.length===2?_:0)&&(p=S,_=T)}let v=[],b=_*.8;p.forEach((x,S)=>{S&&(b+=_*1.04),v.push({t:x,y:b,font:h.replace("%",_)})}),b+=_*.24;let w=b;return b+=8,u.forEach((x,S)=>{let T=n?h:`${S===0?700:500} %px ${Eh}`,R=U2(s,x,T,S===0?46:40,a);R.rows.forEach((I,O)=>{b+=R.s*(O===0?1.22:1.2),v.push({t:I,y:b,font:T.replace("%",R.s)})}),b+=4}),{out:v,bar:w,total:b+12}},d=f(116);for(let y=104;d.total>o-12&&y>=56;y-=12)d=f(y);let g=Math.max(4,(o-d.total)/2);for(let y of d.out)s.font=y.font,s.fillText(y.t,c,g+y.y);s.fillRect(c,g+d.bar,170,8)};var vo=(i,t)=>{let e=new hn(i);return e.colorSpace=mn,e.anisotropy=t||1,e.needsUpdate=!0,e};var Pf=["stone","check","oak","terrazzo","parquet"];function Mo(i,t,e){let n=new Zn({map:i,vertexColors:!0,transparent:!0,depthWrite:!1});return n.userData.uR={value:new ve(t,e)},n.userData.shine=[t,e],n.onBeforeCompile=s=>{s.uniforms.uR=n.userData.uR,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
uniform vec2 uR;`).replace("#include <opaque_fragment>",`float fr = pow(1.0 - clamp(normalize(cameraPosition - vWp).y, 0.0, 1.0), 3.0);
diffuseColor.a = 1.0 - mix(uR.x, uR.y, fr);
#include <opaque_fragment>`)},n}var Rh=(i,t)=>new Zn({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ia,blendEquation:Hi,blendSrc:i,blendDst:t,blendSrcAlpha:$r,blendDstAlpha:Es,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});function Lf(i,t){let e=Math.min(8,i.capabilities.getMaxAnisotropy()),n=Af(),s={plaster:yf(e),stone:vf(e),oak:bf(e),terrazzo:Sf(e),parquet:wf(e),coffer:Tf(),glass:Ef(),gloss:n.gloss,clay:n.clay};s.check=Mf(s.stone);let r=c=>new Zn({vertexColors:!0,...c}),o={wall:r({map:s.plaster}),flat:r({}),dome:r({map:s.coffer}),glow:r({map:s.glass}),paint:r({map:t}),label:r({}),plaque:r({}),gloss:new rr({vertexColors:!0,matcap:s.gloss}),clay:new rr({vertexColors:!0,matcap:s.clay}),stone:Mo(s.stone,.06,.36),check:Mo(s.check,.06,.36),oak:Mo(s.oak,.04,.27),terrazzo:Mo(s.terrazzo,.06,.34),parquet:Mo(s.parquet,.04,.27),title:new Zn({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),rug:r({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),shade:Rh(Kr,$r),radiance:Rh(Es,Es),light:Rh(Kr,Es)};for(let c of Pf)o["step:"+c]=r({map:s[c]});for(let c of Object.keys(_o)){let a;Object.defineProperty(o,c,{get(){return a||(s[c]=_f(c,e),a=r({map:s[c]}),a.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
            float glance = 1.0 - abs(dot(normalize(normalMatrix * normal), normalize(mvPosition.xyz)));
            vColor.rgb = mix(vColor.rgb, vec3(1.0, 0.97, 0.89), 0.086 * glance * glance);
          `)}),a}})}return{M:o,T:s,aniso:e,setShine:c=>{for(let a of[o.stone,o.check,o.oak,o.terrazzo,o.parquet])a.userData.uR.value.set(a.userData.shine[0]*c,a.userData.shine[1]*c)}}}var Ch={...Object.fromEntries(Pf.map(i=>["step:"+i,{}])),...Object.fromEntries(Object.keys(_o).map(i=>[i,{twin:!0}])),wall:{twin:!0},flat:{twin:!0},dome:{twin:!0},glow:{twin:!0},paint:{twin:!0},plaque:{twin:!0},gloss:{twin:!0},clay:{twin:!0},label:{},stone:{order:0},check:{order:0},oak:{order:0},terrazzo:{order:0},parquet:{order:0},rug:{order:0},shade:{order:1},light:{order:2},radiance:{order:2},title:{order:3}};var bo=ot("#bd8e48"),Ih=ot("#f3d595"),So=ot("#ede1c5"),Ph=[0,0,1],Nf=[1,0,0];function Lh(i,t){let e=_o[i],n=e?i:"wall",s=(f,d)=>e?[f/e.w,d/e.h]:[f/Ce,d/Ce],r=e?.color?ot(e.color):t,o=_r[i]&&i!=="marble"?1.1:1,l=i==="limewash"?In(r,Xt.trim,.065):mt(r,o);function c(f,d,g,y,m,p,_,M=!1){if(!i||p<=0)return;let v=f.geo("flat",d),b=(x,S,T,R,I)=>Dn(v,g,y,p,m,x,S,T,R,I),w=(x,S,T)=>[g[0]+y[0]*x+m[0]*T,S,g[2]+y[2]*x+m[2]*T];if(i==="tile"){let x=mt(In(r,Xt.trim,.54),.84),S=f.geo("gloss",d),T=Math.max(1,Math.round(p/.34)),R=p/T;b(.18,1.18,.012,x);for(let I=0;I<T;I++)for(let O=0;O<4;O++){let L=R*I+.006,A=R*(I+1)-.006,N=.188+.25*O,C=mt(r,.78+.08*Math.sin(I*2.7+O*3.1)),D=In(C,Xt.trim,.24);S.quad(w(L,N,.02),w(A,N,.02),w(A,N+.236,.02),w(L,N+.236,.02),{c:[C,C,D,D].map(E=>se(E,qe)),face:m})}b(1.18,1.235,.032,mt(r,.7),Xt.trim)}else if(i==="panel"||i==="walnut"){let x=i==="walnut",S=Math.max(1,Math.round(p/(x?1.5:.92))),T=p/S;x||b(.18,1.18,.01,mt(So,.81)),b(1.18,1.24,.034,mt(x?r:So,.74),x?bo:Xt.trim);let R=[[0,.011],[.025,.033],[.045,.033],[.064,.011]],I=x?[mt(r,.58),bo,mt(r,.86)]:[mt(So,.68),So,mt(So,.93)],O=(L,A,N)=>v.frame(w((L+.5)*T,(A+N)/2,0),y,ge,m,T-.27,N-A,R,C=>I[C]);if(T>.36)for(let L=0;L<S;L++)O(L,.34,1.03),x&&O(L,1.42,_-.19)}if(_r[i])if(b(.18,.215,.025,bo,Ih),M){let x=(S,T)=>Ai(-S).map(([R,I])=>({p:[R,Math.max(.215,I),g[2]+.016],c:T}));v.net([x(.055,Ih),x(.083,bo)],{face:Ph})}else b(_-.09,_-.055,.025,bo,Ih);b(0,.18,.034,mt(r,.69),mt(r,.96))}function a(f,d,g,y,m,p){c(f,d,[g,0,-y],Nf,Ph,m,p)}function h(f,d,g){c(f,d,[-Ft,0,-g],Nf,Ph,2*Ft,Xe,!0)}function u(f,d,g,y,m,p,_=y){Ls(f.geo(n,d),{d0:g,d1:y,uv:e&&((M,v,b)=>p?s(_-M,b-v):s(M-_,v)),col:(M,v,b)=>mt(l,m(b))});for(let M of[-1,1])c(f,d,[M*Ft,0,-g],[0,0,-1],[-M,0,0],y-g,Xe)}return{ink:l,material:n,uv:s,bay:a,niche:h,passage:u}}function wo(i){let t=i==="gothic",e=i==="imperial";if(!t&&!e&&i!=="roman")return null;let[n,s,r]=t?[1.65,3.74,2.57]:e?[2.15,5.3,0]:[1.82,3.42,1.82],o=s+r;return{style:i,gothic:t,imperial:e,w:n,spring:s,top:o,arc:(c=0)=>{let a=n+c;if(e)return[[-a,o+c],[a,o+c]];let h=(r*r-n*n)/(2*n),u=Math.acos(h/(a+h));return Array.from({length:25},(f,d)=>{let g=u*(1-Math.abs(d-12)/12);return[Math.sign(d-12)*((a+h)*Math.cos(g)-h),s+(a+h)*Math.sin(g)]})},hinge:n-.1,height:o+.74,width:n+.79}}function Df(i,t,e,n,s,r,o,l){let{width:c,height:a,arc:h,gothic:u}=s,f=i.geo("wall",t),d=Ai(),g=ot(u?"#bcb4a9":"#e1d1b9"),y=p=>we((p-e)/3.65),m=Kn(e,n,.57);f.net(m.map(p=>{let _=y(p),M=.75+.16*we((p-e)/(n-e));return d.map(([v,b],w)=>{let x=Pn(v,v*c/Ft,_),S=Pn(b,a*Math.min(b/Xe,1),_),T=b>Xe?a+x+c:v<0?S:2*(a+c)-S;return{p:[x,S,-p],uv:[T/Ce,p/Ce],c:mt(g,M*(.76+.24*we(S/2))*(w===4||w===d.length-5?.86:1))}})}),{face:[1,0,0]}),i.geo(r.material).net(m.map(p=>[-1,0,1].map(_=>{let M=Ut(l,_*Pn(Ft,c,y(p)),0,p);return r.vertex(M,o+y(p)*(.15-.13*Math.abs(_)))})),{face:ge}),Ps(f,{d:n,x0:-c,x1:c,y1:a,arc:h(),face:1,col:(p,_)=>mt(g,.72+.22*we(_/2)-.1*we((Math.abs(p)-c+.45)/.45))})}var O2=i=>.84+.2*Math.cos(i+2.35),Uf=i=>t=>mt(i,t[1]>0?1.08:t[1]<0?.68:t[0]?.78:.97);function Of(i,t,e,n){i.notwin=!0;let s=i.geo("wall",t),r=i.geo("flat",t),o=-e,l=[0,0,-1],c=Xt.trim,a=ot(n?.gothic?"#a79e91":"#d6be98"),h=ot("#6eaddb"),u=ot("#cfe5f1"),f=n?n.height:4.79,d=n?n.width+.31:2.04;r.quad([-22,f,o+1],[22,f,o+1],[22,18,o+1],[-22,18,o+1],{face:l,c:[u,u,h,h]}),Ps(s,{d:e,x0:-12,x1:12,y1:f+.3,arc:n?.arc(),face:-1,col:(y,m)=>mt(a,(.77+.23*we(m))*(1-.2*we((m-f+.8)/.9)))}),n||(Ns(s,{d:e,w:.26,proud:.085,face:-1,col:()=>c}),Ns(s,{d:e+.085,w:.055,proud:.02,face:-1,col:()=>Xt.brass}));let g=(y,m,p,_,M,v)=>r.box([y-m/2,p,o-M],[y+m/2,p+_,o],Uf(v));for(let y of[-1,1]){let m=y*d;g(m,.74,0,.34,.84,c),yn(i.geo("shade",t),m,o-.49,.002,[[0,Ee(.48)],[.92,Ee(1)]],16),r.lathe([[.37,.34],[.32,.41],[.34,.46],[.26,.52],[.23,f-.43],[.29,f-.37],[.26,f-.31],[.34,f-.17]],20,{x:m,z:o-.42,c:(p,_,M)=>mt(c,O2(M)*(1-.16*we((_[1]-f+.79)/.6)))}),g(m,.76,f-.17,.17,.85,c),g(y*(d+2.8),4.85,0,.31,.3,c);for(let p=.36;p<f;p+=.48)g(y*(d+2.8),4.85,p,.012,.012,mt(a,.77))}g(0,24,f,.11,.92,c),g(0,24,f+.11,.32,.72,a),g(0,24,f+.43,.08,.82,Xt.brass),g(0,24,f+.51,.17,1.03,c);for(let[y,m,p,_]of[[.86,1.14,d+.82,c],[.88,.84,d+.25,mt(a,.91)]])r.tri([-p,f+.68,o-y],[p,f+.68,o-y],[0,f+.68+m,o-y],{face:l,c:_});for(let y=-12;y<=12;y++)g(y*.24,.13,f+.29,.14,.8,c)}function Ff(i,t,e){let n=i.geo("flat",t),s=i.geo("wall",t),r=i.geo("shade",t),o=-e,l=Ln(480),c=[0,0,1],a=ot("#e1d7c3"),h=ot("#eee6d4"),u=ot("#918d84"),f=(_,M,v,b,w,x,S)=>n.box([_-b/2,v,o-M-w/2],[_+b/2,v+x,o-M+w/2],Uf(S),"u"),d=ot("#fbf6ea"),g=ot("#7cafd0"),y=[[0,d],[1.7,d],[5,ot("#cce0ed")],[11,g],[28,g]];n.net(y.map(([_,M])=>[[-7,0],[-7,12],[7,12],[7,0]].map(([v,b])=>({p:[v,_,o-b],c:M}))),{face:[1,0,0]});for(let _ of[0,1,2]){let M,v=ot(["#c9d6d1","#aabfb7","#7e9885"][_]);for(let b=0;b<=60;b++){let w=b/4-7.5,x=o-11.9+_*.22,S=2.66-_*.37+Math.sin(w*.81+_*3)*.22+Math.cos(w*1.6+_)*.09+l()*.12;M&&n.quad([w-.25,0,x],[w,0,x],[w,S,x],M,{face:c,c:[d,d,v,v]}),M=[w,S,x]}}n.quad([-7,-.004,o],[7,-.004,o],[7,-.004,o-12],[-7,-.004,o-12],{c:u,face:ge});for(let _=0;_<15;_++){let M=_*.7,v=(w,x,S)=>{let T=R=>[w+.004,x-.004].map(I=>({p:[I,0,o-R],uv:[I/Ce,R/Ce],c:mt(S,.73+.27*we(R/3)-.13*we((Math.abs(I)-1.8)/1.1))}));s.net([T(M+.004),T(M+.696)],{face:ge})},b=_%2?[-2.05,-1.54,-.51,.51,1.54,2.05]:[-2.05,-1.025,0,1.025,2.05];for(let w=1;w<b.length;w++)v(b[w-1],b[w],mt(a,.94+.08*l()));for(let w of[-1,1]){let x=[2.05,2.16,2.47,2.52,3.5,4.5,5.5];for(let S=1;S<x.length;S++){let T=x[S-1],R=x[S];v(w<0?-R:T,w<0?-T:R,S===1||S===3?u:S===2?h:a)}}}let m=(_,M,v,b,w)=>{let x=ot("#223a32"),S=ot("#8f995c"),T=[0,.07,.22,.39,.54,.69,.83,.94,1];s.net(T.map((R,I)=>{let O=[];for(let L=0;L<11;L++){let A=Math.PI*2*L/11,N=[.28,.8,1,.96,.84,.69,.44,.23,0][I]*w*(.83+.27*l()),C=mt(In(x,S,R*R*.48+.28*l()),.83+.34*Math.cos(A+.21));O.push({p:[_+Math.cos(A)*N,v+b*R+N*l()*.25,o-M+Math.sin(A)*N],uv:[1.2*L,1.3*I],c:C})}if(I>0&&I<T.length-1)for(let L=0;L<O.length;L++){let{p:A,c:N}=O[L],[C,D,E]=A,U=(C-_)*.16,B=(E-o+M)*.16;n.tri([C-B,D,E+U],[C+B,D,E-U],[C+U*l(),D+.09+l()*.095,E+B*l()],{face:[U,0,B],c:[mt(N,.9),N,mt(N,1.17)]})}return O.concat(O[0])}),{face:[1,0,0]})};for(let _ of[-1,1]){let M=_*3.42;f(_*4.28,5.5,0,.25,11,1.01,a),f(_*4.28,5.5,1.01,.32,11,.1,h),f(M,5.48,0,1.47,7.7,.39,mt(a,.85)),f(M,5.48,.39,1.58,7.84,.085,h),f(M,5.48,.46,1.26,7.53,.25,ot("#485a37"));for(let v=0;v<3;v++)m(M,2.32+v*2.83,.67,3.6+l(),.57);for(let v=0;v<22;v++)n.ball([M-_*.39,.72,o-2-v*.33],.27,.12+l()*.065,.25,7,4,(b,w,x)=>mt(ot("#74814e"),.54+.12*b+l()*.15));for(let v=0;v<4;v++)m(_*(1.7+1.15*v),10.25+l(),.45,2.7+l()*1.5,.38+l()*.2);for(let v=0;v<3;v++){let b=2.32+v*2.83;yn(r,M-.93,o-b-.44,.002,[[0,Ee(.71)],[.78,Ee(.8)],[1,Ee(1)]],12,1.65,.47,-.45)}yn(r,_*2.74,o-5.4,.002,[[0,Ee(.57)],[1,Ee(1)]],16,.64,4.7)}f(0,9.75,0,12,.43,.27,a),f(0,9.75,.88,12,.44,.12,h);let p=(_,M,v,b,w)=>n.lathe(v,w,{x:_,z:o-M,c:(x,S,T)=>mt(b,.8+Math.cos(T-.46)*.2)});for(let _=-15;_<=15;_++)_%5===0?f(_*.36,9.75,.27,.35,.4,.61,a):p(_*.36,9.75,[[.1,.27],[.075,.38],[.115,.5],[.05,.76],[.115,.88]],a,7);yn(r,0,o-8.92,.002,[[0,Ee(.5)],[1.3,Ee(1)]],16,1,.65);for(let[_,M,v]of[[1.38,0,.16],[1.14,.16,.12],[.92,.28,.77],[1.11,1.05,.13]])f(0,8.92,M,_,_,v,a);p(0,8.92,[[.38,1.18],[.35,1.25],[.15,1.35],[.22,1.45],[.47,1.52],[.66,1.66],[.71,1.85],[.81,1.9],[.81,1.95],[.71,1.98]],ot("#526759"),24)}var ps=.78,kf={stone:mt(ot("#dcc8a2"),.8),trim:mt(ot("#e6d4ae"),.82)};function Bf(i,t,e){let{N:n,R:s,r0:r,fw:o,Rc:l,H:c,step:a}=i,h=t("hall"),u=Lh(i.fin,i.wall?ot(i.wall):i.low?kf.stone:Xt.stone),f=u.ink,d=i.low?kf.trim:Xt.trim,g=it=>Yi([[0,.72],[.3,.8],[1.2,.92],[2.6,1],[c-.6,.97],[c,.86]],it),y=it=>1-.14*we((Math.abs(it)-(o-.7))/.7),m=(it,G)=>mt(f,g(G)*y(it)),p=Tn(1.9*Math.pow(s/6.2,.8),1.9,2*o-1),_=p*150/682,M=(4.52+c)/2,v=s-.035,b=it=>{let{material:G,uv:kt,tone:Bt}=Al(it.floor||"stone"),ee=it.floor==="stone",dt=ee?[.7,.75,.82]:Bt;return{material:G,vertex:(wt,Pt,z=wt)=>{let[P,q]=it!==i?Wi(i,it,z[0],z[2]):[z[0],z[2]];return{p:wt,uv:ee?kt(1.5*P,1.5*q):kt(P,q),c:mt(dt,Pt)}}}},w=b(i),x=(it,G,kt,Bt,ee,dt=i)=>{let{material:Kt,vertex:wt}=dt===i?w:b(dt),Pt=Kn(kt,Bt,.9).map(z=>[-Ft,0,Ft].map(P=>wt(Ut(G.psi,P,0,z),ee(z))));it.geo(Kt).net(Pt,{face:ge})};for(let it of i.bays){let G=Rl(it.psi),kt=it.wing,Bt=kt?t(kt.id):h;if(it.kind==="wall"){let dt=h.geo(u.material,G);dt.grid([-o,0,-s],[1,0,0],ge,Kn(0,2*o,.7),[0,.3,1.2,2.6,c-.6,c],(Kt,wt)=>({uv:u.uv(Kt-o,wt),c:m(Kt-o,wt)}),[0,0,1]),i.fin?u.bay(h,G,-o,s,o*2,c):Dn(dt,[-o,0,-s],[1,0,0],o*2,[0,0,1],0,.3,.04,mt(f,.74),mt(f,.92));continue}Ps(h.geo(u.material,G),{d:s,x0:-o,x1:o,y1:c,face:1,col:m,uv:u.uv}),Ns(h.geo("wall",G),{d:s,w:.2,proud:.035,face:1,col:(dt,Kt)=>mt(d,.9+.1*we(Kt/4.4))});for(let dt of[-o,Ft+.2])i.fin?u.bay(h,G,dt,s,o-Ft-.2,c):Dn(h.geo("wall",G),[dt,0,-s],[1,0,0],o-Ft-.2,[0,0,1],0,.3,.04,mt(f,.74),mt(f,.92));if(it.kind==="wing"){let dt=ot(kt.color),Kt=r-s;Ls(Bt.geo("wall",G),{d0:v,d1:r+.035,col:(wt,Pt,z)=>mt(dt,(.7+.2*Math.abs(2*(wt-s)/Kt-1))*(.82+.18*we(z/2.2)))}),x(Bt,it,s,r,wt=>ps-.07*Math.sin(Math.PI*(wt-s)/Kt))}else if(it.kind==="niche")Ls(h.geo("wall",G),{d0:v,d1:s+.4,col:(dt,Kt,wt)=>mt(f,.74*g(wt)),every:.4}),Th(h.geo(u.material,G),{d:s+.4,face:1,uv:u.uv,col:(dt,Kt)=>mt(f,.8*g(Kt)*(1-.1*we((Math.abs(dt)-.8)/.6)))}),u.niche(h,G,s+.4),x(h,it,s,s+.4,()=>ps-.1);else if(it.kind==="link")F2(i,it,h,t,G,x,b);else if(it.kind==="rope"){let Kt=P=>we((P-s)/3.4);Ls(h.geo("wall",G),{d0:v,d1:s+3.4,col:(P,q,gt)=>In(mt(Xt.stone,.72*g(gt)),se(Xt.dark,.6),Kt(P))}),Th(h.geo("flat",G),{d:s+3.4,face:1,col:()=>se(Xt.dark,.5)}),x(h,it,s,s+3.4,P=>ps*(1-.82*Kt(P)));let wt=i.revealRope?t("rope:barrier"):h,Pt=-(s-.5);for(let P of[-1.15,1.15])wt.geo("gloss",G).lathe([[.15,0],[.15,.022],[.12,.04],[.036,.062],[.022,.1],[.022,.9],[.04,.915],[.047,.95],[.03,.985],[.001,.995]],12,{x:P,z:Pt,c:se(Xt.brass,qe)}),k2(wt,Ut(it.psi,P,0,s-.5),.3,.7);let z=[];for(let P=0;P<=14;P++){let q=P/14;z.push([-1.15+2.3*q,.93-.22*(1-(2*q-1)*(2*q-1)),Pt])}wt.geo("clay",G).tube(z,.021,7,se(Xt.rope,Nn))}else{let dt=s+lt.vest,Kt=Pt=>(Pt-s)/lt.vest,wt=wo(i.door);wt?(Df(h,G,s,dt,wt,w,ps,it.psi),z2(h,t,G,dt,wt)):(Ls(h.geo("wall",G),{d0:v,d1:dt,col:(Pt,z,P)=>mt(Xt.trim,(.74+.22*Kt(Pt)*Kt(Pt))*(.84+.16*we(P/2.2)))}),x(h,it,s,dt,Pt=>ps-.08*Math.sin(Math.PI*Kt(Pt))+.1*Kt(Pt)*Kt(Pt)),B2(h,t,G,dt,i.door)),Ff(t("door:garden"),G,dt),Of(t("exterior"),G,dt,wt)}let ee=kt?kt.x.name:it.kind==="rope"?"Coming soon":it.link?.name;if(ee){let dt=kt?kt.color:it.kind==="link"?xo:"#6d7486",[Kt,wt,Pt,z]=e.plaque.add(Rf(ee,dt,kt?.font)),P=-(s-.05),q=.045,gt=-(s-.014),ht=it.kind==="rope"&&i.revealRope?t("rope:sign"):h;ht.geo("plaque",G).quad([-p/2,M-_/2,P],[p/2,M-_/2,P],[p/2,M+_/2,P],[-p/2,M+_/2,P],{uv:[[Kt,wt],[Pt,wt],[Pt,z],[Kt,z]],c:mt(Xt.white,.97),face:[0,0,1]}),ht.geo("flat",G).quad([-p/2+q,M-_/2-q,gt],[p/2+q,M-_/2-q,gt],[p/2+q,M+_/2-q,gt],[-p/2+q,M+_/2-q,gt],{c:Xt.navy,face:[0,0,1]})}}let S=c-.34;for(let it=0;it<n;it++){let G=(it+.5)*a,kt=-Math.sin(G)*(l-.1),Bt=-Math.cos(G)*(l-.1),ee=Math.PI/2-G;h.geo("flat").lathe([[[.37,0],[.37,.3],[.33,.32]],[[.33,.32],[.348,.37],[.33,.42],[.29,.46],[.27,.5]],[[.265,.5],[.262,S*.4],[.24,S]],[[.24,S],[.266,S+.03],[.25,S+.07],[.3,S+.2],[.35,S+.26]],[[.36,S+.26],[.36,c]]],14,{x:kt,z:Bt,a0:ee-2.05,a1:ee+2.05,c:(dt,Kt,wt)=>mt(d,(.76+.24*Math.cos(wt-ee))*g(Kt[1]))})}let T=1/Math.cos(Math.PI/n),R=-Math.PI/2-a/2,I={a0:R,a1:R+Math.PI*2,sx:T,sz:T,flip:!0},O=[.76,.95,.82,.92,.74,1],L=i.ceiling==="plaster",A=i.ceiling==="night",N=i.ceiling==="gilt",C=ot("#e6b24f"),D=N?C:A?ot("#7287aa"):d;h.geo("flat").lathe([[[s,c],[s-.05,c]],[[s-.05,c],[s-.05,c+.2]],[[s-.05,c+.2],[s-.02,c+.2]],[[s-.02,c+.2],[s-.02,c+.48]],[[s-.02,c+.48],[s-.36,c+.5]],[[s-.36,c+.5],[s-.36,c+.58],[s-.44,c+.7],[s-.46,c+.8]]],n,{...I,c:(it,G,kt,Bt)=>mt(Bt===3||Bt===5?D:d,O[Bt]*(Bt===5?.92+.08*it/3:1))});let E=s-.14,U=s*lt.oculusK,B=s*lt.domeK*(i.low?.5:1),H=c+lt.corniceH,Y=it=>[U+(E-U)*Math.cos(it),H+B*Math.sin(it)],Q=it=>2*it*Math.tan(Math.PI/n),W=it=>Math.hypot((E-U)*Math.sin(it),B*Math.cos(it)),et=Math.max(3,Math.round(Q(E)/1.05)),ft=[.09];for(let it=0;it<5;it++){let G=ft[ft.length-1],kt=G+Q(Y(G)[0])/et/W(G);if(kt>1.34)break;ft.push(kt)}let ct=ft[ft.length-1],K=[],yt=[];ft.forEach((it,G)=>{K.push(Y(it)),yt.push(G),G<ft.length-1&&(K.push(Y((it+ft[G+1])/2)),yt.push(G+.5))});let Et=[0,.3,.6,.85,1].map(it=>Y(ct+(Math.PI/2-ct)*it)),_t=L?ot("#f7d098"):A?ot("#192a4b"):N?ot("#b77a26"):Xt.warm,ie=L?ot("#ffead0"):A?ot("#465e87"):N?ot("#ffe5a4"):Xt.cool;h.geo(L?"wall":"dome").lathe([[Y(0),Y(.045),Y(.09)],K,Et],n,{...I,uv:(it,G,kt)=>L?[G*et,it*.5]:kt===1?[G*et,yt[it]]:[.04,.04],c:(it,G,kt,Bt)=>{let ee=Tn((G[1]-H)/B,0,1);return i.low?mt(_t,Yi([[0,.7],[.5,.78],[1,.9]],ee)):N&&Bt===1?mt(C,it%2?.91:1.17):mt(In(_t,ie,we(ee)),Yi([[0,1],[.12,.9],[.55,.92],[1,1]],ee))}});let Yt=H+B;h.geo("flat").lathe([[U,Yt],[U,Yt+.12],[U-.06,Yt+.12],[U-.06,Yt+.4]],n,{...I,c:it=>mt(D,[.78,.86,.7,.98][it])});let te=h.geo("glow"),Ae=(U-.06)*T,rt=(U-.06)/1.5;for(let it=0;it<n;it++){let G=R+it*a,kt=G+a,Bt=[Math.cos(G)*Ae,Yt+.4,Math.sin(G)*Ae],ee=[Math.cos(kt)*Ae,Yt+.4,Math.sin(kt)*Ae];te.tri([0,Yt+.4,0],Bt,ee,{c:i.low?mt(ot("#ffd9a0"),.95):Xt.white,uv:[[.5,.5],[Bt[0]/rt+.5,Bt[2]/rt+.5],[ee[0]/rt+.5,ee[2]/rt+.5]],face:[0,-1,0]})}let $t=[];for(let it=0;it<n;it++)for(let G of[o,Ft,0,-Ft])$t.push(Ut(it*a,G,0,s));$t.push($t[0]);let jt=[0,.18,.4,.62,.8,.92,1],ue=it=>i.low?Yi([[0,.94],[.4,.9],[.8,.84],[1,ps]],it):Yi([[0,1.05],[.4,1],[.8,.9],[1,ps]],it);h.geo(w.material).net(jt.map(it=>$t.map(G=>w.vertex([G[0]*it,0,G[2]*it],ue(it)))),{face:ge});let Ct=h.geo("shade"),re=.002,he=(it,G)=>[-Math.sin(G)*it,re,-Math.cos(G)*it];for(let it=0;it<n;it++){let G=(it-.5)*a,kt=(it+.5)*a,Bt=fi("#5b4a3a",.55);Ct.quad(he(.8*s*T,G),he(.835*s*T,G),he(.835*s*T,kt),he(.8*s*T,kt),{c:Bt,face:ge})}for(let it=0;it<40;it++){let G=it/40*Math.PI*2,kt=(it+1)/40*Math.PI*2,Bt=fi("#1c2a4a",.6);Ct.quad(he(.128*s,G),he(.158*s,G),he(.158*s,kt),he(.128*s,kt),{c:Bt,face:ge})}for(let it of i.bays){let G=it.wing?it.wing.color:it.kind==="rope"?"#6d7486":it.kind==="entry"||it.kind==="link"?"#1c2a4a":"#a89878",kt=it.wing?.72:.5,Bt=.36*s,ee=Bt*Math.tan(Math.PI/n)*.5,dt=he(.19*s,it.psi),Kt=he(.765*s,it.psi),wt=Ut(it.psi,0,re,Bt),Pt=Ut(it.psi,-ee,re,Bt),z=Ut(it.psi,ee,re,Bt);Ct.tri(dt,Pt,wt,{c:fi(G,kt),face:ge}),Ct.tri(Pt,Kt,wt,{c:fi(G,kt),face:ge}),Ct.tri(dt,wt,z,{c:fi(G,kt,.86),face:ge}),Ct.tri(wt,Kt,z,{c:fi(G,kt,.86),face:ge})}}function F2(i,t,e,n,s,r,o){let{R:l}=i,{own:c,rise:a,to:h}=t.link,u=l-.035,f=l+c,d=i.sub?i:t.link.area,g=d.wall?ot(d.wall):Xt.trim,y=Lh(d.fin,g),m=E=>.8*(.84+.16*we(E/2.2)),p=E=>ps-.08*we((E-l)/c),_=n(`pass:${i.sub?i.id+":in":h}`);if(_.link=d,!a||i.sub){y.passage(_,s,u,f,m,i.sub),r(_,t,l,f,p,d);return}let M=_;M.notwin=!0;let v=6,b=a/v,w=lt.stairRun,x=w/v,S=l+lt.stairLand,T=S+w,R=E=>a*Tn((E-S)/w,0,1);for(let[E,U]of[[u,S],[S,T],[T,f]]){let B=(R(U)-R(E))/(U-E),H=new zt().makeShear(0,0,0,0,0,-B).setPosition(0,R(E)-B*E,0);y.passage(M,s.clone().multiply(H),E,U,m,!1,f)}let{material:I,vertex:O}=o(d),L=M.geo("step:"+I),A=M.geo("flat",s),N=(E,U,B,H=0)=>[-Ft,-Ft+.14,0,Ft-.14,Ft].map(Y=>O(Ut(t.psi,Y,U,E),B*(Math.abs(Y)===Ft?.85:1),H?Ut(t.psi,Y,0,E+H):void 0)),C=Math.sign(a),D=Ut(t.psi,0,0,-C);for(let E=0;E<=v;E++){let U=E?S+x*(E-.5):l,B=E*b,H=E===v?f:S+x*(E+.5),Y=E?C>0?.92:.63:p(U),Q=E===v?p(H):C>0?.63:.92;if(L.net([N(U,B,Y),N((U+H)/2,B,p((U+H)/2)+.055),N(H,B,Q)],{face:ge}),E===v)break;let W=Math.min(B,B+b),et=W+Math.abs(b),ft=[0,0,C];L.net([N(H,W,.57,-b),N(H,et-.028,.43)],{face:D});let ct=-H+C*.012;A.quad([-Ft,et-.028,-H],[Ft,et-.028,-H],[Ft,et,ct],[-Ft,et,ct],{c:mt(Xt.brass,.8),face:ft}),A.quad([-Ft,et,ct],[Ft,et,ct],[Ft,et+.002,-H-C*.032],[-Ft,et+.002,-H-C*.032],{c:mt(Xt.brass,1.13),face:ge})}for(let E of[-1,1]){let U=[-E,0,0],B=E*(Ft-.037),H=(ct,K)=>[B,R(ct)+K,-ct];for(let[ct,K]of[[l,S],[S,T],[T,f]]){let yt=mt(y.ink,.68),Et=mt(y.ink,.9);A.quad(H(ct,-.09),H(K,-.09),H(K,.15),H(ct,.15),{face:U,c:[yt,yt,Et,Et]}),A.quad(H(ct,.15),H(K,.15),[E*Ft,R(K)+.15,-K],[E*Ft,R(ct)+.15,-ct],{face:ge,c:Et})}let Y=M.geo("gloss",s),Q=se(Xt.brass,qe),W=(ct,K=.13,yt=.92)=>[E*(Ft-K),R(ct)+yt,-ct],et=S-.43,ft=T+.43;Y.tube([W(et,0),W(et),W(S),W(T),W(ft),W(ft,0)],.034,9,Q);for(let ct of[S-.12,(S+T)/2,T+.12])Y.tube([W(ct,0,.77),W(ct,.13,.8),W(ct)],.018,7,Q),Y.ball(W(ct,.033,.77),.028,.062,.062,8,5,Q)}}function k2(i,t,e,n){let s=i.geo("shade");for(let r=0;r<12;r++){let o=r/12*Math.PI*2,l=(r+1)/12*Math.PI*2;s.tri([t[0],.003,t[2]],[t[0]+Math.cos(o)*e,.003,t[2]+Math.sin(o)*e],[t[0]+Math.cos(l)*e,.003,t[2]+Math.sin(l)*e],{c:[Ee(n),Ee(1),Ee(1)],face:ge})}}function Il(i,t,e){let n=[0,0,e],s=(a,h,u=0)=>[a,h,t+u*e],r=(a,h,u,f,d,g=0)=>i.quad(s(a,h,g),s(u,h,g),s(u,f,g),s(a,f,g),{c:d,face:n});function o(a,h,u,f,d,g,y=0){let m=Math.hypot(u-a,f-h),p=(h-f)*d/m,_=(u-a)*d/m,M=y+d*.62;for(let v of[-1,1]){let b=mt(g,v>0?1.18:.73);i.quad(s(a+p*v,h+_*v,y),s(u+p*v,f+_*v,y),s(u,f,M),s(a,h,M),{c:b,face:n})}}function l(a,h,u,f,d,g,y,m){let p=_=>{let M=_*Math.PI/d,v=_%2?g:1;return s(a+u*v*Math.sin(M),h+f*v*Math.cos(M),m)};for(let _=0;_<2*d;_++)i.tri(p(_),p(_+1),s(a,h,m+Math.min(.04,u*.4)),{c:y[_%y.length],face:n})}function c(a,h,u,f,d){i.frame(s(a,h),[1,0,0],ge,n,u,f,[[0,.001],[.014,.026],[.035,.026],[.052,.001]],g=>mt(d,[.62,1.26,.88][g]))}return{p:s,face:n,rect:r,bar:o,jewel:l,rim:c}}function B2(i,t,e,n,s){let r=s==="oak",o=s==="bronze",l=s==="gilded",c=s==="opal",a=l||c,h=!r&&!o&&!a,[,,,u,f]=pr.find(([w])=>w===s)||pr[0],d=h?Xt.navy:ot(u),g=h?d:ot(f),y=c?ot("#bbe5df"):l?ot("#b66b29"):mt(d,1.25),m=[1.25,.75,1.04,.87].map(w=>mt(g,w)),p=["#f7f6ff","#75d7d2","#79aad8","#ddc7f5","#9becda","#fff6e8"].map(ot),_=i.geo("flat",e),M=Ft-.1,v=.035,b=Ai(0).filter(w=>w[1]>=Xe);for(let w of[1,-1]){let x=-n+v*w,S=Il(_,x,w);S.rect(-Ft,0,-M,Xe,d),S.rect(M,0,Ft,Xe,d),S.rect(-M,2.56,M,2.73,d);let T=(I,O,L)=>b.map(([A,N])=>({p:S.p(A*I/Ft,Xe+(N-Xe)*I/Ft,O),c:L}));if(_.net([T(Ft,0,d),T(Ft-.09,0,d)],{face:S.face}),!h){_.net([T(Ft-.016,.006,mt(g,.65)),T(Ft-.045,.03,mt(g,1.3)),T(Ft-.074,.006,g)],{face:S.face});for(let I of[-1,1])S.bar(I*(Ft-.045),0,I*(Ft-.045),Xe,.029,g,.005);S.rect(-M,2.607,M,2.68,g,.01)}let R=h?4:r?6:o?8:12;for(let I=1;I<R;I++){let O=I*Math.PI/R,L=Math.cos(O),A=Math.sin(O),N=(C,D=0)=>[C*L-D*A,Xe+C*A+D*L];if(S.bar(...N(h?.04:.17),...N(Ft-.06),h?.016:.022,g,.004),a&&I%2){let C=S.p(...N(1.27),.034),D=S.p(...N(.48),.034);for(let E of[-1,1]){let U=S.p(...N(.99,E*.155),.034);_.tri(D,C,U,{face:S.face,c:c?[p[1],p[0],p[E+3]]:m[E+1]})}}}S.bar(0,2.72,0,Xe,.02,g,.01),h||(S.jewel(0,Xe,.32,.32,12,.72,m,.035),S.jewel(0,Xe,.14,.14,6,.98,c?p:[d,y],.08));for(let I of[-1,1]){let O=t(I<0?"door:L":"door:R"),L=O.geo("flat",e),{rect:A,bar:N,jewel:C,rim:D,p:E}=Il(L,x,w),U=I<0?-M:.07,B=I<0?-.07:M,H=(U+B)/2,Y=(Et,_t,ie,Yt)=>A(Et,_t,ie,Yt,d);Y(I<0?-.07:0,0,I<0?0:.07,2.56);let Q=U+.1,W=B-.1,et=.14,ft=.84;Y(U,0,B,et),Y(U,ft,B,.98),Y(U,et,Q,ft),Y(W,et,B,ft),A(Q,et,W,ft,y);let ct=U+.09,K=B-.09;if(Y(U,.98,ct,2.44),Y(K,.98,B,2.44),Y(U,2.44,B,2.56),h)Y(H-.016,.98,H+.016,2.44),Y(ct,1.7,H-.016,1.732),Y(H+.016,1.7,K,1.732);else if(D(H,.49,W-Q,.7,g),D(H,1.71,K-ct,1.46,g),N(I*.034,.03,I*.034,2.53,.021,g,.004),r){for(let Et of[-1,1]){let _t=H+Et*.25;D(_t,.49,.31,.51,d),C(_t,.49,.115,.214,4,.63,m,.01),N(H+Et*.175,.98,H+Et*.175,2.44,.025,d)}N(ct,2.12,K,2.12,.024,d,.018)}else if(o){for(let Et of[-1,1]){for(let _t of[.98,2.44])N(H,_t,H+Et*.525,1.71,.034,g,.004);for(let _t of[.226,.754])C(H+Et*.42,_t,.048,.048,4,.92,m,.005)}C(H,.49,.36,.29,8,.53,m,.01),N(H,.98,H,2.44,.017,d,.03)}else{let Et=c?8:12;for(let _t=0;_t<Et;_t++){let ie=2*Math.PI*_t/Et,Yt=Math.cos(ie),te=Math.sin(ie),Ae=Math.min((K-H)/Math.abs(Yt),.73/Math.abs(te));N(H+Yt*.12,1.71+te*.12,H+Yt*Ae,1.71+te*Ae,.022,g,.005)}C(H,1.71,.4,.58,Et,.43,m,.026),C(H,1.71,.162,c?.276:.18,c?4:8,.86,c?p:[d,y],.07),C(H,.49,.445,.332,8,.51,m,.01),C(H,.49,.17,.14,4,.76,c?p:[d,y],.055);for(let _t of[.046,2.508])A(U,_t-.019,B,_t+.019,g,.01)}let yt=I*.109;if(O.geo("gloss",e).tube([E(yt,1.02),E(yt,1.05,.075),E(yt,1.33,.075),E(yt,1.36)],h?.014:.023,8,se(o?g:Xt.brass,qe)),w===1){let Et=(_t,ie,Yt,te,Ae)=>L.quad(E(_t,ie),E(Yt,te),E(Yt,te,-2*v),E(_t,ie,-2*v),{c:mt(d,.75),face:Ae});Et(0,0,0,2.56,[-I,0,0]),Et(ct,.98,ct,2.44,[1,0,0]),Et(K,.98,K,2.44,[-1,0,0]),Et(ct,.98,K,.98,ge),Et(ct,2.44,K,2.44,[0,-1,0])}}}}function z2(i,t,e,n,s){let{style:r,w:o,hinge:l,arc:c,spring:a,top:h,gothic:u,imperial:f}=s,[,,,d,g]=pr.find(([w])=>w===r),y=i.geo("flat",e),m=ot(d),p=ot(g),_=ot("#d7aa52"),M=ot(u?"#3c3436":f?d:"#405854"),v=f?4.25:a-.14,b=[.72,1.19,.95,1.33].map(w=>mt(_,w));for(let w of[1,-1]){let x=-n+.035*w,S=Il(y,x,w),T=(L,A,N,C,D,E)=>y.box([L-N/2,A,-n-(w<0?D:0)],[L+N/2,A+C,-n+(w>0?D:0)],U=>mt(E,U[1]?.74+U[1]*.32:U[0]?.77:1)),R=(L,A,N)=>c(L).map(([C,D])=>({p:S.p(C,D,A),c:N})),I=(L,A,N,C)=>y.net([R(L,A,mt(C,.67)),R(L+N*.33,A+.05,mt(C,1.12)),R(L+N*.77,A+.05,C),R(L+N,A,mt(C,.68))],{face:S.face}),O=(L,A,N,C,D,E,U)=>{let B=H=>[L+N*Math.sin(H*Math.PI/12),A+C*Math.cos(H*Math.PI/12)];for(let H=0;H<24;H++)S.bar(...B(H),...B(H+1),E,D,U)};S.rect(-l,v,l,v+.14,M),S.rect(-l,v+.04,l,v+.09,_,.008);for(let L of[-1,1]){S.rect(L*l,0,L*o,a,M);let A=L*(o+.36);if(f){T(A,0,.61,h,.23,m);for(let N=-2;N<=2;N++)T(A+N*.1,.48,.025,h-.86,.25,N%2?mt(p,.76):p);for(let N of[0,h-.34])T(A,N,.74,.34,.31,m);for(let N of[.32,h-.39,h-.12])T(A,N,.71,.06,.33,p)}else{let N=u?3:1;for(let C=0;C<N;C++){let D=u?.084:.22,E=u?L*(o+.1+C*.18):A,U=u?mt(p,.92+.07*C):m;y.lathe([[D*1.3,.24],[D*1.32,.31],[D,.39],[D*.9,a-.33],[D*1.1,a-.29],[D,a-.24],[D*1.3,a-.13]],14,{x:E,z:S.p(0,0,.12)[2],c:(B,H,Y)=>mt(U,(.84+.23*Math.sin(Y*w+.54))*(B===4?.84:1))})}for(let C of[0,a-.14])T(A,C,.72,C?.14:.25,.44,u?p:m);T(A,a-.16,.74,.038,.45,u?m:p)}}if(f){T(0,h,o*2+1.48,.43,.27,m);for(let L of[h,h+.33])T(0,L,o*2+1.5,.07,.35,p);for(let L=-8;L<=8;L++)S.jewel(L*.32,h+.2,.078,.078,4,.57,b,.25);for(let L=-7;L<=7;L++){let A=L*.27,N=v+.28+.4*(1-(A/l)**2);S.bar(A,v+.13,A,N,.024,M),S.jewel(A,N,.07,.15,4,.48,b,.02)}O(0,v+.49,.45,.45,_,.035,.04),S.jewel(0,v+.49,.42,.42,12,.58,b,.06),S.jewel(0,v+.49,.19,.19,8,.93,[m,mt(m,1.35)],.11)}else if(u){for(let A=0;A<3;A++)I(A*.18,.08,.18,A===1?mt(p,.76):p);I(-.1,0,.1,M);let L=a+1.02;O(0,L,.87,.87,M,.06,.012),O(0,L,.79,.79,_,.017,.04);for(let A=0;A<8;A++){let N=2*Math.PI*A/8,C=.55*Math.cos(N),D=L+.55*Math.sin(N);O(C,D,.21,.21,M,.024,.01),S.jewel(C,D,.19,.19,6,.82,(A%2?["#437eac","#71b8c5"]:["#843348","#c9615c"]).map(ot),.015)}S.jewel(0,L,.36,.36,8,.6,b,.03);for(let A of[-1,1])S.bar(A*.47,a,A*1.16,a+.78,.055,M),S.bar(A*1.16,a+.78,A*1.52,a,.055,M)}else{I(-.1,0,.1,M);let L=c(0),A=c(.43);for(let N=0;N<L.length-1;N++){let C=E=>S.p(...L[E],.12),D=E=>S.p(...A[E],.12);y.quad(C(N),C(N+1),D(N+1),D(N),{face:S.face,c:mt(m,N%2?1:.94)}),S.bar(...L[N],...A[N],.009,p,.125),N%2===0&&S.bar(0,a,...L[N],.035,M)}I(.41,.1,.12,m),I(.02,.12,.09,m),I(-.68,.01,.075,_),T(0,h-.02,.39,.61,.27,m),S.jewel(0,h+.25,.17,.17,8,.7,b,.25),S.jewel(0,a,.46,.46,16,.8,b,.044)}for(let L of[-1,1]){let A=t(L<0?"door:L":"door:R"),N=A.geo("flat",e),{p:C,bar:D,rect:E,rim:U,jewel:B}=Il(N,x,w),H=L*l/2,Y=H-l/2+.14,Q=H+l/2-.14,W=f?.68:u?1.05:1.24;E(H-l/2,0,H+l/2,W,M),E(H-l/2,W,Y,v,M),E(Q,W,H+l/2,v,M),E(Y,v-.14,Q,v,M),U(H,(v+W-.14)/2,Q-Y,v-W-.14,_);let et=f?3:2,ft=(Q-Y)/et;for(let K=0;K<et;K++){let yt=Y+ft*(K+.5);U(yt,W/2,ft-.14,W-.32,_),B(yt,W/2,.17,f?.14:.28,u?4:8,.63,b,.01)}if(u)for(let K=0;K<3;K++){let yt=Y+(K+.5)*(Q-Y)/3,Et=(Q-Y)/6;for(let _t of[-Et,Et])D(yt+_t,v-.64,yt,v-.12,.03,p,.01),_t>0&&K<2&&D(yt+_t,W,yt+_t,v-.64,.034,p,.01);B(yt,v-.67,.135,.26,4,.66,[ot("#297489"),ot("#63b1ba")],.015),D(yt,W,yt,v-.43,.012,_)}else if(f){for(let K=1;K<8;K++){let yt=Pn(Y,Q,K/8),Et=v-.52+K%2*.12;D(yt,W,yt,Et,.033,M),D(yt,W,yt,Et,.012,_,.021),B(yt,Et,.096,.21,4,.44,b,.03);for(let _t of[W+.29,v-.93])B(yt,_t,.064,.072,6,.89,b,.034)}for(let K of[W+.29,v-.93])D(Y,K,Q,K,.036,_,.008);for(let K of[-1,1]){let yt=Et=>[H+K*(.4+(.4-Et*.33)*Math.cos(Et*8+Math.PI)),2.14+(.85-Et*.68)*Math.sin(Et*8+Math.PI)];for(let Et=0;Et<24;Et++)D(...yt(Et/24),...yt((Et+1)/24),.026,_,.047)}B(H,2.14,.24,.39,8,.5,b,.08)}else for(let K=1;K<4;K++){let yt=Pn(Y,Q,K/4),Et=Pn(W,v-.14,K/4);D(yt,W,yt,v-.14,.03,M),D(Y,Et,Q,Et,.031,M);for(let _t=1;_t<4;_t++)B(yt,Pn(W,v-.14,_t/4),.06,.06,4,.72,b,.025)}let ct=L*.085;if(A.geo("gloss",e).tube([C(ct,1.08),C(ct,1.14,.1),C(ct,1.64,.1),C(ct,1.7)],.027,8,se(_,qe)),w===1)for(let[K,yt,Et,_t]of[[0,0,v,-L],[Y,W,v-.14,1],[Q,W,v-.14,-1]])N.quad(C(K,yt),C(K,Et),C(K,Et,-.07),C(K,yt,-.07),{c:mt(M,.73),face:[_t,0,0]})}}}var G2={warm:{sky:"#ffda98",room:[1.15,.76,.46],bounce:[.052,.018,.004]},dramatic:{sky:"#837676",room:[.26,.22,.22],bounce:[.008,.005,.006]},evening:{sky:"#7595e9",room:[.31,.43,.8],bounce:[.01,.015,.065]}},Zi=se(Xt.brass,qe),Gf=se(ot("#945627"),qe),Nh=ot("#fffcdb"),Hf=ot("#ffc566"),Pl=(i,t,e,n)=>i.clone().multiply(new zt().makeTranslation(t,e,n));function Vf(i,t,e,n,s){let r=G2[t.mood];if(r){let o=ot(r.sky),l=Math.cos(t.psi),c=Math.sin(t.psi);for(let[a,{P:h,C:u}]of Object.entries(i.g))if(!(a==="shade"||a==="light"))for(let f=0;f<u.length;f+=3){let d=-h[f]*c-h[f+2]*l,g=we(1+(d-t.r0)/lt.neckMin);for(let y=0;y<3;y++){let m=u[f+y],p=a==="glow"?m*o[y]:m*r.room[y]+r.bounce[y];u[f+y]+=(p-m)*g}}}if(t.fixture==="sconces"){for(let o of["L","R"]){let l=o==="L"?-1:1,c=t.items.filter(a=>a.wall===o);o==="R"&&c.push({along:t.title.along,ow:t.title.w}),c.sort((a,h)=>a.along-h.along);for(let a=1;a<c.length;a++){let h=c[a-1],u=c[a],f=(h.along+h.ow/2+u.along-u.ow/2)/2;zf(i,Pl(e,l*t.hw,2.7,-t.r0-f).multiply(new zt().makeRotationY(-l*Math.PI/2)))}}for(let o of[-1,1])zf(i,Pl(e,o*(t.hw-.7),2.7,-t.r1))}else if(t.fixture==="chandelier"){let o=Math.max(1,Math.round(t.L/7));for(let l=0;l<o;l++)H2(i,Pl(e,0,0,-t.r0-(l+.5)*t.L/o),n)}return r?s.map((o,l)=>o*r.room[l]+r.bounce[l]):s}function Wf(i,t,e,n,s,r,o){let l=Pl(t,e,n,.002).multiply(new zt().makeRotationX(Math.PI/2)),c=a=>Ee(a*o,a*o*.66,a*o*.29);yn(i.geo("radiance",l),0,0,0,[[0,c(1)],[.26,c(.67)],[.59,c(.23)],[1,c(0)]],16,s,r)}function zf(i,t){let e=i.geo("gloss",t);e.ball([0,-.09,.025],.12,.24,.055,10,5,Gf),e.ball([0,-.09,.052],.094,.2,.05,10,5,Zi),e.tube([[0,-.16,.08],[0,-.22,.2],[0,-.18,.32],[0,-.065,.32]],.026,6,Zi),e.lathe([[0,-.15],[.065,-.12],[.045,-.06],[.14,0],[.14,.028],[0,.028]],12,{z:.32,c:Zi}),i.geo("flat",t).lathe([[.13,.02],[.115,.16],[.098,.32],[0,.32]],12,{z:.32,c:n=>n===0?Hf:Nh}),e.lathe([[.103,.31],[.103,.334],[.083,.334]],12,{z:.32,c:Zi}),Wf(i,t,0,.29,.65,1.14,.52)}function Xf(i,t,e){Wf(i,t,0,.14,e.ow*.57+.67,e.oh*.57+.75,.25)}function qf(i,t,e){let n=Math.min(e.oh/2+.54,lt.rail-.14-e.cy),s=Math.max(.13,e.w*.26),r=i.geo("gloss",t),o=se(ot("#372b26"),qe);r.box([-s-.11,n-.052,0],[s+.11,n+.052,.07],o);for(let l of[-s,s]){r.tube([[l,n,.05],[l,n,.44]],.024,6,Zi),r.tube([[l,n+.075,.48],[l,n-.16,.36]],.103,12,o,!0),r.tube([[l,n-.14,.37],[l,n-.18,.35]],.113,12,Zi),i.geo("flat",t).tube([[l,n-.16,.36],[l,n-.205,.338]],.101,12,Nh,!0);let c=[[0,0],[.12,.12],[.36,.31],[.6,.24],[1.2,0]];i.geo("radiance",t).net(c.map(([a,h])=>[-1,-.6,0,.6,1].map(u=>{let f=h*(1-u*u);return{p:[l+u*(.075+a*.76),n-.12-a,.002],c:Ee(f,f*.78,f*.44)}})),{face:[0,0,1]})}}function H2(i,t,e){let n=i.geo("gloss",t),s=i.geo("flat",t),r=lt.galH;n.box([-e.hw,r+.015,-.048],[e.hw,r+.085,.048],Gf),n.lathe([[0,3.89],[.23,4.01],[.32,4.1],[.33,4.15],[.14,4.19],[.07,4.32],[.115,4.46],[.06,4.57],[.18,4.78],[.18,4.82],[.04,4.87],[.022,r-.12],[.19,r-.04],[.19,r+.025],[0,r+.025]],16,{c:Zi});let o=[ot("#bad9ff"),Xt.white,Xt.warm,ot("#80a1c1"),Xt.white,ot("#c4efff")];function l(c,a,h,u){let f=[c,a,h],d=[c,a-u,h],g=y=>[c+u*.23*Math.cos(y*Math.PI/3),a-u*.31,h+u*.23*Math.sin(y*Math.PI/3)];for(let y=0;y<6;y++){let m=g(y),p=g(y+1);s.tri(f,p,m,{c:o[y]}),s.tri(d,m,p,{c:[Xt.white,o[(y+2)%6],o[(y+2)%6]]})}}l(0,3.95,0,.35);for(let c=0;c<8;c++){let a=(c+.5)*Math.PI/4,h=Math.cos(a),u=Math.sin(a),f=h*.77,d=u*.77,g=y=>y.map(([m,p])=>[m*h,p,m*u]);n.tube(g([[.27,4.12],[.46,4.05],[.63,4.06],[.75,4.15],[.77,4.28]]),.022,6,Zi),s.tube(g([[.15,4.8],[.25,4.55],[.38,4.37],[.57,4.28],[.77,4.28]]),.014,4,o[0]),n.lathe([[.03,4.22],[.116,4.28],[.116,4.31],[0,4.31]],10,{x:f,z:d,c:Zi}),s.lathe([[.049,4.31],[.049,4.46],[.032,4.49],[.052,4.55],[0,4.67]],8,{x:f,z:d,c:y=>y<2?Xt.parch:y===4?Hf:Nh}),l(h*.62,4.06,u*.62,.23),l(h*.27,4.08,u*.27,.31),l(h*.38,4.38,u*.38,.15)}yn(i.geo("light",t),0,0,.007,[[0,Ee(.35,.27,.16)],[.9,Ee(.24,.17,.09)],[2.38,Ee(0)]],20)}var Yf=["TICKETS","ADMIT 1","HIGH","LOW","V.I.S.","M. Vale",...Array.from({length:18},(i,t)=>String(t+1))],Uh=i=>i.all.wings.some(t=>t.pieces.some(e=>e.p.m==="guest"));function Zf(i){let[n,s,r,o]=i.add((l,c,a)=>{l.fillStyle="#fff",l.textAlign="center",l.textBaseline="middle",l.font="900 71px Arial, sans-serif",Yf.forEach((h,u)=>l.fillText(h,(u%4+.5)*c/4,(Math.floor(u/4)+.54)*a/6,c/4-10))});return l=>{let c=Yf.indexOf(l),a=(r-n)/4,h=(o-s)/6,u=n+(c%4+.5)*a,f=o-(Math.floor(c/4)+.5)*h,d=a*Math.min(.5,l.length*.17),g=h*.48;return[[u-d,f-g],[u+d,f-g],[u+d,f+g],[u-d,f+g]]}}function pe(i,t=0,e=0,n=0,s){let r=new An;return i?.add(r),r.position.set(t,e,n),r.draw=s,r}var V2=new Set(["#e6a342","#ffce68","#985727","#efb443","#ffda7b","#ad6527","#9da6b3","#8197a9"]),mi=(i,t,e,n,s,r)=>pe(i,t,e,n,(o,l)=>{let c=V2.has(s)&&!l;r(o(l?"rug":c?"gloss":"clay"),se(ot(s),l?.86:c?qe:Nn))}),xt=(i,t,e,n,s,r,o,l)=>mi(i,t,e,n,l,(c,a)=>c.box([-s/2,-r/2,-o/2],[s/2,r/2,o/2],h=>se(a,h[1]>0?1.04:h[1]<0?.46:.83))),De=(i,t,e,n,s,r,o,l)=>mi(i,t,e,n,l,(c,a)=>c.ball([0,0,0],s,r,o,12,7,a)),Ue=(i,t,e,n,s,r,o,l,c)=>mi(i,t,e,n,l,(a,h)=>{let u=[s,o/2],f=[r,-o/2];a.lathe([[[0,-o/2],f],[f,u],[u,[0,o/2]]],c||(Math.max(s,r)>.12?24:12),{c:h})}),_n=(i,t,e,n,s)=>mi(i,0,0,0,s,(r,o)=>r.tube([t,e],n,n>.05?20:8,o,!0)),jn=(i,t,e,n)=>mi(i,0,0,0,n,(s,r)=>s.tube(t,e,7,r,!0));function Ri(i,t,e,n,s,r,o){let l=s>.18?36:20,c=Array.from({length:l+1},(a,h)=>[s*Math.cos(h*2*Math.PI/l),s*Math.sin(h*2*Math.PI/l),0]);return mi(i,t,e,n,o,(a,h)=>a.tube(c,r,6,h))}function Ci(i,t,e,n,s,r,o,l){return pe(i,e,n,s,(c,a,h)=>{h&&c("title").quad([-r/2,-o/2,0],[r/2,-o/2,0],[r/2,o/2,0],[-r/2,o/2,0],{c:ot(l),uv:h(t)})})}var Dh=new Map;function Oh(i,t,e,n){if(!Dh.has(e)){let r=e===0?W2():e<=5?X2(e):q2(e);e===10&&(r.scale.y=.3),r.updateMatrixWorld(),Dh.set(e,r)}let s=new zt;Dh.get(e).traverse(r=>{r.draw&&(s.multiplyMatrices(t,r.matrixWorld),r.draw(o=>i.geo(o,s),e===10,n))})}function W2(){let i=pe(null);for(let e of[-1,1]){for(let n of[-1,1]){let s=e*.168+n*.021;_n(i,[n*.179,.02,s],[-n*.178,.445,s],.023,n>0?"#99421a":"#b3622b"),_n(i,[n*.192,.007,s],[n*.17,.039,s],.025,"#38272a")}_n(i,[0,.232,e*.102],[0,.232,e*.218],.017,"#df9a38"),_n(i,[e*.178,.445,-.207],[e*.178,.445,.207],.023,"#974628"),_n(i,[e*.14,.068,-.163],[e*.14,.068,.165],.014,"#a15e36")}let t=e=>.434+e*e;for(let e=0;e<22;e++){let n=-.18+.36*e/22,s=n+.36/22;mi(i,0,0,0,[2,3,18,19].includes(e)?"#913437":"#efb54f",(r,o)=>{let l=[n,t(n),-.178],c=[n,t(n),.178],a=[s,t(s),-.178],h=[s,t(s),.178];r.quad(l,c,h,a,{c:o}).quad(a,h,c,l,{c:se(o,.68)})});for(let r of[-1,1])_n(i,[n,t(n),.178*r],[s,t(s),.178*r],.0055,"#d99339")}return Ci(i,"V.I.S.",0,.432,0,.125,.04,"#301d21").rotation.x=Math.PI/2,i}function X2(i){let t=pe(null),e=[-1,1],n=Math.PI,s="#e6a342",r="#ffce68",o="#985727",l="#412329",c="#183349",a="#fff0cf",h="#c37a40",u="#80422a",f="#c03833";function d(p,_,M,v,b,w,x){Ri(p,_,M,v,b,w,x).rotation.x=n/2}function g(p,_,M,v,b,w,x){Ue(p,_,M,v,b,b,w,x).rotation.x=n/2}function y(p,_,M,v,b,w,x,S){Ci(p,_,M,v,b,w,x,S).rotation.x=-n/2}function m(p,_,M,v,b,w){let x=Array.from({length:10},(S,T)=>{let R=T*n/5,I=(T%2?.45:1)*b;return[Math.sin(R)*I,Math.cos(R)*I,0]});mi(p,_,M,v,w,(S,T)=>{for(let R=0;R<10;R++)S.tri([0,0,0],x[(R+1)%10],x[R],{c:T})})}if(i===1){let p="#841f2b",_="#b03231",M="#ef9c9a",v="#8a3641";xt(t,0,.42,0,.86,.76,.412,p);for(let[x,S,T,R,I]of[[.043,.935,.086,.48,l],[.09,.918,.015,.47,s],[.118,.88,.045,.44,_],[.765,.91,.06,.465,l],[.805,.97,.025,.51,s],[.844,1.02,.062,.55,"#63302a"]])xt(t,0,x,0,S,T,R,I);for(let x=-5;x<=5;x++)xt(t,x*.074,.296,.213,.064,.314,.026,_);for(let x of e){xt(t,x*.42,.44,.202,.053,.595,.05,o),xt(t,x*.42,.44,.229,.025,.595,.01,r);for(let S=-2;S<=2;S++)xt(t,x*.43,.433,S*.076,.028,.587,.066,_)}xt(t,0,.44,.23,.68,.17,.025,s),xt(t,0,.44,.246,.654,.145,.014,c),Ci(t,"TICKETS",0,.44,.255,.456,.108,a);for(let x of e)m(t,.276*x,.44,.256,.037,r);xt(t,0,.637,.22,.73,.188,.04,l),xt(t,0,.637,.255,.696,.161,.075,o),xt(t,0,.637,.294,.662,.127,.01,s);for(let x of e)g(t,.135*x,.64,.317,.036,.041,o),g(t,.278*x,.64,.305,.014,.014,r);_n(t,[-.151,.64,.341],[.151,.64,.341],.022,r);let b=pe(t,-.23,.875,.013);b.rotation.y=-.28,xt(b,0,.021,0,.192,.042,.286,c),xt(b,0,.052,0,.175,.02,.26,o);for(let x of e)xt(b,x*.064,.11,-.081,.034,.105,.08,c);_n(b,[-.1,.153,-.081],[.1,.153,-.081],.026,s),xt(b,0,.177,.024,.11,.043,.264,c).rotation.x=-.27,Ue(b,0,.147,.082,.031,.031,.102,s),_n(b,[-.106,.226,.16],[.106,.226,.16],.038,f);let w=pe(t,.255,1.024,.017);_n(w,[-.091,0,0],[.091,0,0],.149,M);for(let x of e){let S=pe(w,x*.092,0,0);S.rotation.y=x*n/2;for(let T of[.097,.121,.142])Ri(S,0,0,0,T,.002,"#ce777a");g(S,0,0,0,.061,.012,h),g(S,0,0,.008,.043,.006,l)}xt(t,.255,.88,.169,.18,.01,.305,M),y(t,"ADMIT 1",.255,.886,.25,.135,.056,v);for(let x of[.208,.295])xt(t,.255,.886,x,.135,.002,.005,v);for(let x=0;x<2;x++){let S=pe(t,.255,.817-.126*x,.322);xt(S,0,0,0,.18,.128,.009,M),Ci(S,"ADMIT 1",0,.002,.006,.135,.052,v);for(let T of e)xt(S,0,T*.043,.005,.135,.005,.002,v);for(let T=-4;T<=4;T++)xt(S,.019*T,-.06,.005,.008,.004,.002,v)}}if(i===2){let p="#a8442a",_="#e6a350",M=["#623439","#862942","#c73e35","#ed743d","#508158","#1c7368","#193862","#3069ba","#669eb9","#855691","#d16a7c","#e89783","#39343a",null,"#97572e","#cf8a49","#cec1a7","#f7e7cc"];for(let w of e){for(let x of e){let S=pe(t,w*(.326+.025*x),.362,0);S.rotation.x=.53*x,xt(S,0,0,0,.049,.81,.058,x<0?u:h),xt(S,0,-.395,0,.051,.02,.061,l)}_n(t,[w*.28,.362,0],[w*.397,.362,0],.024,s),xt(t,0,.157,w*.12,.65,.04,.04,u)}let v=pe(t,0,.724,0);v.rotation.x=.34,xt(v,0,-.017,0,.836,.063,.452,p),xt(v,0,.016,0,.79,.008,.41,"#633429");for(let w of e)xt(v,w*.407,.03,0,.027,.065,.45,_),xt(v,0,.03,w*.212,.788,.066,.025,h),xt(v,w*.297,.011,.226,.064,.071,.016,s),xt(v,w*.297,.011,.236,.037,.03,.01,o);jn(v,[[-.118,.008,.227],[-.098,.008,.28],[0,.008,.291],[.098,.008,.28],[.118,.008,.227]],.014,l),M.forEach((w,x)=>{let S=pe(v,(x%6-2.5)*.127,0,(Math.floor(x/6)-1)*.125);w?(Ue(S,0,.059,0,.053,.045,.078,w),Ue(S,0,.103,0,.056,.056,.026,a),Ue(S,0,.118,0,.05,.05,.008,w),y(S,String(x+1),0,.123,0,.061,.056,x>14?l:a)):(d(S,0,.025,0,.049,.007,"#ffc129"),y(S,"14",0,.025,0,.06,.052,"#ffcc45"))});let b=pe(v,0,.055,-.216);b.rotation.x=-.68,xt(b,0,.215,0,.835,.43,.04,p),xt(b,0,.215,.023,.772,.374,.01,"#f4d399");for(let w of e)xt(b,w*.402,.215,.036,.032,.43,.043,h),xt(b,0,.215+w*.202,.036,.79,.026,.043,_),_n(b,[w*.27-.045,0,.032],[w*.27+.045,0,.032],.019,s);[0,1,2,3,4,7,9].forEach((w,x)=>{let S=(x-3)*.098;De(b,S,.339,.03,.035,.022,.004,M[w]),De(b,S+.021,.318,.03,.018,.023,.004,M[w])});for(let w of e){let x=pe(b,0,.165+.054*w,.058);x.rotation.z=-n/2+.091,Ue(x,0,-.08,0,.018,.011,.49,w>0?f:c),Ue(x,0,.212,0,.023,.018,.096,s),Ue(x,0,.297,0,.013,.022,.075,w>0?u:"#315f72")}for(let w of[-.175,.092])xt(b,w,.168+w*.09,.084,.031,.193,.014,p)}if(i===3){let p="#2e767c",_="#e3a85e",M="#8197a9";for(let x of e){let S=.33*x;xt(t,S,.175,-.138,.062,.35,.041,p),xt(t,S,.312,0,.066,.044,.31,p),xt(t,S,.176,-.008,.044,.326,.049,p).rotation.x=.719;for(let T of[.044,.256])g(t,S,T,-.115,.011,.012,r)}xt(t,0,.36,0,.926,.069,.36,h),xt(t,0,.399,0,.957,.037,.384,_),xt(t,0,.439,-.162,.928,.056,.036,h);for(let x of e)for(let S of[-.1,.115])Ue(t,x*.33,.418,S,.008,.008,.002,o);for(let[x,S,T]of[[-.307,.063,1.17],[-.126,-.025,1.77]]){let R=pe(t,x,.418,S);R.rotation.y=T,De(R,0,0,-.02,.039,.0012,.028,u);for(let I of[-1.5,-.5,.5,1.5])De(R,.029*I,0,.049-.014*I*I,.012,.001,.018,u)}let v=pe(t,.237,.418,.086),b="#e44235",w=[[0,0],[.081,0],[.081,.02],[.107,.155],[.11,.214],[.101,.214],[.098,.156],[.072,.021],[0,.021]];mi(v,0,0,0,b,(x,S)=>x.lathe(w,24,{c:S})),d(v,0,.215,0,.108,.009,a);for(let x=0;x<3;x++)d(v,0,.144-x*.015,0,.105-x*.003,.004,x===0?a:"#c6362f");d(v,0,.012,0,.081,.004,"#bd2929"),Ue(v,0,.025,0,.028,.028,.008,M);for(let x of[0,n/2])xt(v,0,.03,0,.032,.003,.006,c).rotation.y=x;Ue(v,0,-.15,0,.015,.015,.128,M);for(let x=0;x<6;x++)d(v,0,-.158-.009*x,0,.015,.003,c);Ue(v,0,-.104,0,.047,.047,.031,M),Ue(v,0,-.115,0,.034,.034,.033,c,6)}if(i===4){for(let[_,M,v,b,w]of[[.034,.295,.304,.068,c],[.078,.26,.292,.024,s],[.125,.158,.248,.078,c],[.181,.105,.158,.045,s],[.262,.086,.114,.121,c],[.322,.099,.098,.042,r],[.725,.061,.083,.79,c],[1.093,.09,.085,.062,s],[1.155,.152,.082,.094,c]])Ue(t,0,_,0,M,v,b,w);for(let _=0;_<3;_++)d(t,0,.401+.044*_,0,.08,.012,s);let p=pe(t,0,1.55,0);g(p,0,0,0,.408,.205,o),g(p,0,0,.076,.418,.104,s),g(p,0,0,.135,.377,.023,c),g(p,0,0,.15,.34,.014,a),Ri(p,0,0,.14,.394,.022,r),Ri(p,0,0,.159,.334,.008,o),Ri(p,0,0,.159,.273,.003,s);for(let _=0;_<48;_++){let M=pe(p);M.rotation.z=_*n/24,xt(M,0,.304,.161,_%4?.006:.013,_%4?.024:.042,.007,c),_%6===3&&g(M,0,.359,.15,.01,.009,r)}Ci(p,"HIGH",0,.212,.166,.241,.088,c),Ci(p,"LOW",0,-.211,.166,.188,.062,c);for(let _ of e)m(p,_*.205,0,.166,.031,o);for(let _ of[-.092,-.133])jn(p,Array.from({length:17},(M,v)=>[(v-8)*.018,_+.012*Math.cos(v*n/3),.167]),.008,"#2b8196");for(let[_,M,v,b]of[[.16,.167,c,.187],[-.18,.142,f,.205]]){let w=pe(p,0,0,b);w.rotation.z=_,xt(w,0,(M-.072)/2,0,.019,M+.024,.012,v),Ue(w,0,M-.026,0,0,.029,.052,v)}g(p,0,0,.217,.034,.023,o),g(p,0,0,.231,.023,.015,r),Ue(p,0,.419,0,.064,.064,.048,s),Ri(p,0,.495,0,.067,.015,s)}if(i===5){let p="#e9ac60",_="#da9248",M="#215176";for(let v of e){for(let b of e){let w=pe(t,v*.665,.226,b*.145);w.rotation.x=-b*.17,xt(w,0,0,0,.076,.433,.066,c),xt(w,0,-.212,0,.083,.036,.078,o)}xt(t,v*.665,.415,0,.086,.046,.455,c),xt(t,v*.665,.555,-.189,.064,.548,.05,c).rotation.x=-.127,xt(t,v*.665,.14,0,.061,.047,.314,c)}for(let v=-1;v<=1;v++)xt(t,0,.466,v*.15,1.595,.067,.144,v===0?_:p);xt(t,0,.748,-.175,1.59,.2,.058,p).rotation.x=-.127;for(let v of e){for(let b of[.695,.799])g(t,v*.665,b,-.137,.013,.018,o);xt(t,0,.748+.062*v,-.143-.008*v,1.575,.013,.01,f)}g(t,0,.748,-.121,.128,.044,f),Ri(t,0,.748,-.095,.109,.006,a),Ci(t,"6",0,.748,-.09,.137,.179,a);for(let v of e)m(t,v*.201,.748,-.128,.032,f);for(let[v,b,w,x,S]of[[-.454,.132,-.12,f,.91],[-.229,.127,.15,M,.91],[.118,.142,-.16,M,1.07],[.406,.162,.5,f,1.07]]){let T=pe(t,v,0,b);T.scale.setScalar(S),T.rotation.y=w;let R=x===f?M:f;De(T,0,.026,0,.095,.028,.198,l),De(T,0,.047,0,.096,.023,.195,a),De(T,0,.079,.059,.093,.059,.137,x),De(T,0,.106,-.061,.089,.093,.121,R),De(T,0,.164,-.09,.082,.052,.084,R);let I=Ri(T,0,.198,-.094,.057,.011,a);I.rotation.x=n/2,I.scale.y=1.13,De(T,0,.201,-.094,.051,.008,.058,l);for(let O of e)jn(T,[[O*.088,.056,.071],[O*.084,.113,.039],[O*.053,.169,-.019]],.012,a);for(let O=0;O<4;O++){let L=.183-O*.015,A=-.011+O*.028;jn(T,[[-.043,L-.007,A],[0,L+.007,A+.003],[.043,L-.007,A]],.007,a)}}jn(t,[[-.45,.147,.149],[-.387,.185,.189],[-.34,.155,.227],[-.294,.174,.186],[-.228,.152,.148]],.009,a);for(let v of e)jn(t,[[-.34,.155,.227],[-.34+v*.074,.208,.232],[-.34+v*.08,.158,.244],[-.34,.155,.227],[-.34+v*.024,.073,.258]],.008,a)}return t}function q2(i){let t=pe(null),e=Math.PI,n=[-1,1],s="#efb443",r="#ffda7b",o="#ad6527",l="#84233e",c="#a95629",a="#67322a",h="#3d2024",u="#23222d",f="#9da6b3",d="#fff9e9",g="#fffdfa",y=(M,v,b,w,x,S,T)=>{Ri(M,v,b,w,x,S,T).rotation.x=e/2};function m(M,v,b,w,x){for(let[S,T,R,I]of x)Ue(M,v,b+S/2,w,R,T,S,I),b+=S}function p(M,v){for(let b of n){let w=b*v;if(De(M,w,.008,.084,.014,.007,.078,s),_n(M,[w,.01,.086],[w,.01,-.08],.006,o),b>0)xt(M,w-.006,.011,-.086,.026,.009,.132,s);else{xt(M,w,.01,-.078,.039,.01,.045,s);for(let x of[-3,-1,1,3])xt(M,w+x*.0055,.01,-.119,.006,.008,.052,s)}}}function _(M,v,b){m(M,v,0,b,[[.01,.048,.027,o],[.095,.009,.007,s],[.031,.018,.052,l],[.081,.052,.066,"#b53756"]]),y(M,v,.217,b,.063,.005,r),Ue(M,v,.217,b,.059,.059,.001,"#671938"),De(M,v-.02,.171,b+.051,.008,.029,.006,"#fc9193").rotation.x=.19}if(i===6){for(let x of[-.336,.336])for(let S of[-.223,.223])m(t,x,0,S,[[.032,.033,.039,h],[.016,.038,.032,s],[.34,.024,.045,a],[.067,.054,.053,c],[.017,.055,.055,o],[.24,.043,.043,a]]);xt(t,0,.692,0,.83,.112,.6,a);let M=pe(t,0,.765,0);xt(M,0,-.018,0,.872,.036,.652,g);for(let x of n){xt(M,0,-.125,x*.321,.872,.238,.013,g),xt(M,x*.429,-.125,0,.014,.238,.631,d);for(let S of[-.201,-.221])xt(M,0,S,x*.328,.872,.009,.003,l),xt(M,x*.437,S,0,.002,.009,.642,l);for(let S of n)xt(M,x*.413,-.143,S*.327,.061,.27,.018,d).rotation.set(-S*.072,S*x*.45,x*.15)}let v=pe(M,0,0,.058);p(v,.239),m(v,0,0,0,[[.031,.141,.195,l],[.009,.195,.195,s],[.016,.151,.176,g],[.007,.176,.176,l],[.006,.17,.17,g]]),y(v,0,.07,0,.117,.004,s);let b=pe(v,0,.084,0);b.rotation.y=-.37,xt(b,0,0,0,.086,.029,.205,l),xt(b,-.008,.017,0,.055,.009,.204,"#af3551"),xt(b,0,.021,0,.09,.014,.032,s),_(M,.287,-.186);let w=pe(M,-.09,0,-.216);for(let x of n){let S=pe(w,0,.055,x*.025);S.rotation.x=-x*.427,xt(S,0,0,0,.225,.121,.005,"#ffdda0");for(let T of[-.047,.047])xt(S,0,T,x*.003,.205,.005,.001,o);x===-1&&(Ci(S,"M. Vale",0,0,-.004,.188,.061,l).rotation.y=e)}}else if(i===7){for(let v of[-.44,.44])for(let b of[-.155,.155])De(t,v,.045,b,.061,.045,.06,a),Ue(t,v,.078,b,.057,.053,.022,o);xt(t,0,.117,0,1.072,.075,.488,a),xt(t,0,.161,0,1.025,.015,.452,s),xt(t,0,.513,-.196,1,.72,.036,h);for(let v of[-.478,.478])xt(t,v,.513,0,.052,.709,.427,a),xt(t,v,.513,.216,.028,.654,.009,c),xt(t,v,.513,.222,.005,.638,.006,s),xt(t,v,.513,0,.069,.63,.358,"#84412a");for(let v of[-.25,.25]){xt(t,v,.265,.011,.482,.185,.416,c),xt(t,v,.266,.222,.43,.128,.018,a);for(let b of[-.09,.09])De(t,v+b,.266,.245,.023,.022,.023,s);_n(t,[v-.09,.266,.251],[v+.09,.266,.251],.013,o)}for(let v=0;v<2;v++){let b=.39+v*.224;xt(t,0,b,0,.934,.072,.45,c);for(let w of[-.233,.233])xt(t,w,b+.118,0,.022,.17,.411,a);if(v)for(let w of[-.017,.017])xt(t,w,b+.118,0,.018,.17,.411,a);else xt(t,0,b+.118,0,.024,.17,.411,a);for(let w=0;w<4;w++){let x=(w-1.5)*.226;if(xt(t,x,b,.228,.135,.057,.008,s),Ci(t,String(10+v*4+w+(v&&w>=2?1:0)),x,b,.234,.085,.053,h),(v+w)%3===1)continue;let S=pe(t,x,b+.043,.088);S.rotation.y=(w-1.6)*.11;for(let T=0;T<1+w%3;T++)xt(S,0,T*.018,0,.168,.015,.183,[d,"#eab772","#afc9cd"][T])}}xt(t,0,.723,.142,.009,.126,.216,"#ffe8b4"),xt(t,0,.851,0,1.031,.049,.464,a),xt(t,0,.882,0,1.055,.015,.48,s),xt(t,0,.915,0,1.097,.055,.513,"#8a4427");let M=pe(t,0,.942,0);m(M,0,0,0,[[.034,.177,.167,u],[.011,.165,.166,o],[.027,.159,.137,h]]),De(M,0,.076,0,.147,.119,.147,s),y(M,0,.081,0,.146,.009,r),Ue(M,0,.204,0,.014,.014,.058,o),Ue(M,0,.232,0,.053,.041,.024,s)}else if(i===8){for(let b=0;b<3;b++){let w=pe(t);w.rotation.y=1.534+b*e*2/3;let x=pe(w,0,.024,.454);x.rotation.x=-.32,xt(x,0,.562,0,.061,1.169,.063,"#ac5a2d");for(let S of[-.041,.041])xt(x,S,.797,0,.026,.713,.069,"#dc8a41");for(let S of[.041,.481,1.087])xt(x,0,S,0,.121,.055,.078,S===.481?s:u);if(De(x,0,.478,.046,.013,.013,.008,u),b===0){let S=[[.012,1.327,.154],[.178,1.29,.131],[.136,1.03,.094],[0,.935,.084]];for(let T=1;T<=76;T++)S.push([.09*Math.sin(T*.331),.935-T*.007,.084*Math.cos(T*.331)]);S.push([-.037,.289,.085],[-.047,.211,.083]),jn(x,S,.012,"#25232b"),De(x,-.047,.174,.083,.034,.072,.034,u)}}m(t,0,1.07,0,[[.045,.146,.146,u],[.021,.137,.137,s],[.061,.072,.072,f]]);let M=pe(t,0,1.323,0);xt(M,0,0,0,.833,.278,.219,u),xt(M,0,0,.112,.798,.218,.013,"#14141e");for(let b of n)xt(M,b*.37,0,.109,.088,.258,.067,"#353542"),xt(M,0,b*.136,0,.838,.025,.226,"#555562"),Ue(M,.323*b,.17,0,.046,.046,.044,f),Ue(M,.323*b,.196,0,.04,.04,.013,u);xt(M,-.102,.182,0,.152,.067,.143,u),xt(M,-.102,.182,.074,.113,.044,.012,"#7bbcc8"),De(M,.27,.054,.12,.021,.021,.012,"#f0392a");let v=pe(M,0,0,.113);v.rotation.x=e/2,m(v,0,0,0,[[.045,.148,.148,"#424252"],[.057,.139,.122,u],[.019,.131,.131,s],[.053,.135,.135,"#383540"],[.023,.127,.127,u],[.007,.107,.107,f],[.009,.097,.097,"#13283d"]]),De(v,0,.207,0,.078,.018,.078,"#28647c"),De(v,-.031,.222,.028,.026,.007,.02,"#b5e2ee")}if(i===9){let S=function(T,R){mi(w,0,0,0,R,(I,O)=>{for(let L=2;L<T.length;L++)I.tri(T[0],T[L-1],T[L],{c:O,face:[0,0,1]})})},M="#1c5c69",v="#143445",b="#eed6a5";m(t,0,0,0,[[.03,.235,.235,h],[.044,.231,.149,a],[.018,.145,.134,s],[.042,.121,.06,a],[.065,.057,.054,c],[.023,.062,.062,o],[.397,.028,.028,a],[.014,.043,.043,s],[.084,.041,.085,a]]),De(t,0,.692,0,.103,.08,.103,a);let w=pe(t,0,.72,0),x=[[0,.227,.147],[.072,.222,.142],[.291,.181,.122],[.495,.238,.162],[.622,.244,.132],[.683,.116,.099],[.704,.084,.087]];mi(w,0,0,0,M,(T,R)=>{let I=x.map(([O,L,A],N)=>Array.from({length:21},(C,D)=>{let E=D*e/10;return{p:[L*Math.cos(E),O,A*Math.sin(E)],c:N===6?se(ot(b),Nn):R}}));T.net(I,{face:[1,0,0]})}),m(w,0,.66,0,[[.163,.079,.064,b],[.018,.075,.075,a],[.012,.069,.069,s]]),De(w,0,.873,0,.041,.039,.041,a);for(let T of n){let R=pe(w,.232*T,.574,0);R.rotation.z=T*.142,R.rotation.x=-.07,De(R,0,0,0,.087,.088,.095,M),Ue(R,0,-.266,0,.089,.066,.536,M),Ue(R,0,-.542,0,.068,.068,.034,v),Ue(R,0,-.565,0,.058,.058,.018,b);for(let O=0;O<3;O++)De(R,.029*T,-.504+.028*O,.061,.01,.01,.009,s);if(T===-1)for(let O=0;O<6;O++){let L=[.03,-.032-.062*O,.09-.003*O];_n(R,L,[-.035,L[1]-.024,L[2]-.004],.003,r),De(R,...L,.016,.016,.016,[l,s,d][O%3])}S([[0,.319,.159],[.047*T,.496,.183],[0,.496,.185]],b),S([[0,.496,.185],[.047*T,.496,.183],[.076*T,.685,.116],[0,.685,.138]],b),S([[.042*T,.486,.186],[.073*T,.697,.113],[.162*T,.644,.121],[.119*T,.599,.152],[.186*T,.601,.122],[.012*T,.292,.159],[0,.324,.16]],v),jn(w,[[.076*T,.693,.115],[.061*T,.606,.148],[.045*T,.493,.188],[0,.312,.162]],.004,"#498994"),T>0&&De(w,.122,.159,.104,.079,.076,.065,"#246678");let I=xt(w,T*.124,.217,T>0?.184:.101,.145,.036,.018,v);I.rotation.y=T*.421,I.rotation.z=T*.056}for(let T of[.276,.196])De(w,0,T,.13,.017,.017,.009,s);jn(w,[[0,.178,.134],[0,.115,.143],[-.013,0,.148]],.004,v)}if(i===10){let M="#c44835",v="#81333b",b="#fff6db",w="#40844c",x="#1a5c39";xt(t,0,.015,0,.87,.03,2.18,M);for(let T=0;T<86;T++)xt(t,0,.031,-1.073+T*.025,.86,.003,.007,T%2?"#ce5637":"#b43e32");for(let T of n){for(let R=0;R<32;R++){let I=(R-15.5)*.026;_n(t,[I,.013,T*1.067],[I+.006*Math.sin(R),.012,T*(1.182+.01*Math.cos(R))],.01,b)}xt(t,0,.033,T*1.054,.87,.009,.07,v),xt(t,T*.405,.034,0,.061,.009,2.18,v);for(let R=0;R<31;R++){let I=xt(t,T*.405,.04,(R-15)*.07,.012,.005,.041,r);I.rotation.y=T*.55}xt(t,T*.361,.036,0,.011,.007,2.04,r),xt(t,0,.039,-.385+T*.083,.745,.01,.092,b)}for(let T=0;T<12;T++)xt(t,0,.034,T*.17-.947,.015,.006,.102,r);let S=pe(t,.184,.046,-.718);xt(S,0,0,0,.236,.016,.234,x),xt(S,0,.012,0,.21,.01,.204,w);for(let T of n){xt(S,.068*T,.02,0,.015,.009,.2,"#7fb154");for(let R=0;R<7;R++)xt(S,.107*T,.019,.032*R-.096,.009,.008,.017,b)}jn(S,[[-.068,.014,-.106],[-.052,.014,-.185],[0,.014,-.204],[.052,.014,-.185],[.068,.014,-.106]],.017,x)}if(i===11){let M="#b63837",v="#25202d";m(t,0,0,0,[[.035,.264,.264,v],[.04,.259,.154,"#44303a"],[.013,.155,.15,s],[.061,.12,.05,v],[.418,.044,.044,v],[.021,.063,.063,s],[.071,.064,.19,v],[.021,.199,.199,v],[.039,.408,.408,l],[.011,.414,.414,s],[.024,.416,.416,M]]);let b=pe(t,0,.753,0);y(b,0,.002,0,.379,.005,r),p(b,.242),_(b,.225,-.219);let w=pe(b,-.294,0,-.121);Ue(w,0,.009,0,.035,.05,.018,o),Ue(w,0,.138,0,.008,.008,.265,s),xt(w,0,.275,0,.138,.15,.018,g),Ci(w,"9",0,.275,.011,.108,.136,v);let x=pe(b,0,.103,.066),S=[];for(let T=0;T<=18;T++){let R=T*e/18;S.push([.168*Math.cos(R),.047+.186*Math.sin(R),0])}jn(x,S,.025,s),jn(x,S.slice(4,15).map(([T,R])=>[T,R-.02,0]),.026,v);for(let T of n){let R=pe(x,.134*T,0,0);R.rotation.z=-T*.166,R.rotation.y=-T*.26,De(R,-T*.044,0,0,.047,.095,.094,v),Ri(R,-T*.062,0,0,.061,.029,"#393443").rotation.y=e/2;let I=pe(R);I.rotation.z=-T*e/2,m(I,0,-.025,0,[[.025,.088,.096,o],[.044,.096,.086,s],[.014,.086,.066,r],[.005,.056,.056,o],[.01,.044,.044,s]])}}return t}var ne=(i,t=1)=>se(ot(i),Nn*t),qt=(i,t=1)=>se(ot(i),qe*t),Pe=(i,t=1,e=ne)=>n=>e(i,t*(n[1]>0?1.12:n[1]<0?.4:.78)),gi=(i,t,e=1,n=ne)=>(s,r)=>n(i,e*(.62+.5*Tn(r[1]/t,0,1))),Ne=(i,t,e,n,s=0,r=0,o=0,l=1)=>i.clone().multiply(new zt().compose(new Z(t,e,n),new Yn().setFromEuler(new rn(r,s,o,"YXZ")),new Z(l,l,l))),Ii=i=>{let t=i>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)},Qe="#c9a24a",Ye="#e9e4d8",Ll="#b9b2a4",$f="#b5532a",kh="#3b2a1c",Jf="#26262a",To="#4a2f1e",vr="#6b4426",on=["#2f6b3a","#3f8f5a","#5f8a2f"],Mr=(i,t,e,n=$f,s=ne)=>{i.lathe([[0,0],[t*.7,0],[t*.78,e*.08],[t,e*.88],[t*1.12,e*.9],[t*1.12,e],[t*.9,e]],14,{c:(r,o)=>s(n,o[1]>e*.86?1.15:.55+.6*o[1]/e)}),i.lathe([[t*.9,e*.95],[0,e*.95]],14,{c:ne(kh)})},Vn=(i,t,e,n=Ye,s=0,r=0)=>{let o=t/2;i.box([s-o-.025,0,r-o-.025],[s+o+.025,.07,r+o+.025],Pe(n,.92)),i.box([s-o,.07,r-o],[s+o,e-.04,r+o],Pe(n)),i.box([s-o-.02,e-.04,r-o-.02],[s+o+.02,e,r+o+.02],Pe(n,1.05))},Ds=(i,t,e,n,s,r,o,l=1,c=0,a=0,h=0)=>i.clay(Ne(i.m,a,t,h,e,0,n)).ball([c+s/2,0,0],s/2,.012,r/2,8,4,ne(o,l)),vn=(i,t,e,n,s=1,r=ne)=>i.tube(t,e,6,r(n,s),!0),Fh=(i,t,e,n,s,r)=>{for(let o of[-1,1])for(let l of[-1,1])i.box([o*t-s,0,l*e-s],[o*t+s,n,l*e+s],r)},Y2={bench(i){let t=i.t,e=.7,n=.23,s=t.gloss?i.gloss():i.clay(),r=t.gloss?qt:ne,o=Pe(t.wood||vr,1,r),l=t.top||"#1c2a4a";Fh(s,e-.07,n-.06,.36,.035,o),s.box([-e,.33,-n],[e,.39,n],o);let c=i.clay();if(c.box([-e+.02,.39,-n+.02],[e-.02,t.plain?.49:.47,n-.02],a=>ne(l,a[1]>0?1.25:.7)),t.plain)for(let a of[-1,1])c.box([a*.235-.004,.39,-n+.02],[a*.235+.004,.492,n-.02],ne(l,.5));else for(let a=-2;a<=2;a++)c.ball([a*(e-.1)/2,.472,0],.018,.006,.018,6,2,ne(l,.55))},slab(i){let t=i.clay();for(let e of[-1,1])t.box([e*.46-.11,0,-.19],[e*.46+.11,.36,.19],Pe(Ye,.9)),t.box([e*.46-.13,0,-.21],[e*.46+.13,.05,.21],Pe(Ye,.85));t.box([-.7,.36,-.23],[.7,.46,.23],Pe(Ye,1.05)),t.box([-.68,.33,-.21],[.68,.36,.21],Pe(Ye,.7))},settee(i){let t=i.t,e=t.top||"#7a2a3a",n=i.clay(),s=.75,r=.27,o=l=>c=>ne(e,l*(c[1]>0?1.2:c[2]>0?.95:.7));Fh(i.gloss(),s-.07,r-.06,.16,.022,qt(t.leg||To,.9)),n.box([-s,.16,-r],[s,.3,r],o(.8)),n.box([-s+.1,.3,-r+.12],[s-.1,.42,r],o(1)),n.box([-s,.3,-r],[s,.86,-r+.12],o(.95));for(let l of[-1,1])n.box([l*s-(l>0?.1:0),.3,-r+.12],[l*s+(l<0?.1:0),.58,r],o(.9));for(let l of[-1,1])n.ball([l*(s-.05),.58,.06],.055,.04,r-.07,8,4,ne(e,1.1));for(let l=-2;l<=2;l++)for(let c of[.56,.72])n.ball([l*.26,c,-r+.122],.016,.016,.006,6,2,ne(e,.5))},console(i){let t=i.clay(),e=Pe(To);Fh(t,.58,.14,.78,.022,e),t.box([-.64,.78,-.19],[.64,.83,.19],e),t.box([-.6,.68,-.16],[.6,.78,.16],Pe(To,.8));for(let s of[-1,1])i.gloss().ball([s*.3,.73,.165],.016,.016,.01,6,3,qt(Qe));i.gloss().lathe([[0,.83],[.06,.83],[.11,.93],[.12,1.02],[.07,1.14],[.045,1.2],[.06,1.24],[.045,1.24]],14,{x:-.3,c:(s,r)=>qt("#2a52b8",.7+.5*(r[1]-.83))});let n=i.clay(Ne(i.m,.32,.83,.01,.25));n.box([-.13,0,-.09],[.13,.035,.09],Pe("#8a2a19")),n.box([-.11,.035,-.08],[.12,.065,.08],Pe("#e6d8b8")),i.gloss().ball([.32,.935,.01],.04,.04,.04,10,6,qt(Qe))},plinths(i){let t=i.clay();Vn(t,.26,.86,Ye,-.45,0),Vn(t,.26,1.06,Ye,0,-.02),Vn(t,.26,.7,Ye,.45,0),i.gloss().ball([-.45,.86+.11,0],.11,.11,.11,14,8,qt("#26386a",1.1)),i.clay().lathe([[.1,1.06],[.001,1.36]],14,{c:(e,n)=>ne("#b23a24",.8+.5*(n[1]-1.06))}),i.gloss(Ne(i.m,.45,.7,0,.6)).box([-.08,0,-.08],[.08,.16,.08],Pe(Qe,1,qt))},bush(i){let t=i.clay(),e=Ii(i.seed);Mr(t,.24,.58),[[0,1,0,.36],[.14,.82,.1,.28],[-.13,.86,-.08,.27],[.05,1.24,-.06,.24],[-.08,.7,.14,.22],[.1,.72,-.15,.22]].forEach(([s,r,o,l],c)=>t.ball([s+(e()-.5)*.05,r,o+(e()-.5)*.05],l,l*.92,l,10,6,ne(on[(c+(i.seed&3))%3],.55+.25*(r-.6)+.15*e())))},fern(i){let t=Ii(i.seed);Mr(i.clay(),.2,.36,"#e6d8b8");for(let e=0;e<16;e++){let n=e*2.4+t()*.4,s=.15+e%4*.28;Ds(i,.36,n,s,.46+t()*.16,.13,on[e%3],.6+.4*t(),.02)}},palm(i){let t=Ii(i.seed);Mr(i.clay(),.22,.42,"#26386a"),vn(i.clay(),[[0,.4,0],[.02,.8,.01],[-.01,1.2,0],[.01,1.5,0]],e=>.04-.012*e,"#6b5a3a",.8);for(let e=0;e<9;e++){let n=e*.7+t()*.3,s=.75-e%3*.38;Ds(i,1.5,n,s,.5,.15,on[e%2],.75+.3*t(),0);let r=Math.cos(n)*Math.cos(s)*.48,o=-Math.sin(n)*Math.cos(s)*.48,l=1.5+Math.sin(s)*.48;Ds(i,l,n,s-.85,.42,.13,on[e%2],.6+.3*t(),-.02,r,o)}},flowers(i){let t=Ii(i.seed),e=i.clay();Vn(e,.3,.72,Ye),i.gloss().lathe([[0,.72],[.07,.72],[.1,.8],[.09,.92],[.055,1],[.07,1.04],[.05,1.04]],12,{c:(s,r)=>qt("#e9ecf2",.8+.5*(r[1]-.72))});let n=["#a8455f","#e6d8b8","#c9781c","#a8455f","#7a3f8c"];for(let s=0;s<6;s++)e.ball([(t()-.5)*.2,1.1+t()*.08,(t()-.5)*.2],.1,.07,.1,8,4,ne(on[s%3],.6+.2*t()));for(let s=0;s<11;s++){let r=s*2.4,o=.05+s%4*.045;e.ball([Math.cos(r)*o,1.2+s%3*.055+t()*.03,Math.sin(r)*o],.055,.045,.055,8,4,ne(n[s%n.length],.9+.3*t()))}},topiary(i){let t=i.clay();Mr(t,.22,.4,"#e6d8b8"),vn(t,[[0,.38,0],[0,1.3,0]],.022,"#5a4630",.8),t.ball([0,.78,0],.24,.23,.24,14,8,ne(on[0],.8)),t.ball([0,1.3,0],.17,.165,.17,12,7,ne(on[0],.95))},tree(i){let t=i.t,e=Ii(i.seed),n=i.clay();Mr(n,.26,.46,t.pot||$f),vn(n,[[0,.44,0],[.015,.8,0],[0,1.12,.01]],.028,"#5a4630",.8),[[0,1.42,0,.33],[.13,1.3,.08,.24],[-.12,1.32,-.1,.24],[.02,1.62,-.04,.22]].forEach(([o,l,c,a],h)=>n.ball([o,l,c],a,a*.95,a,12,7,ne(on[h%2],.65+.3*(l-1.2))));let r=i.gloss();for(let o=0;o<9;o++){let l=o*2.4+e(),c=1.22+o%5*.1,a=Math.sqrt(Math.max(.01,.33*.33-(c-1.42)*(c-1.42)))*.98+.01;r.ball([Math.cos(l)*a,c,Math.sin(l)*a],.04,.04,.04,8,5,qt(t.fruit||"#e07a1c",1.1))}},lamp(i){i.gloss().lathe([[0,0],[.15,0],[.15,.025],[.03,.05],[.016,.1],[.016,1.34]],12,{c:qt(Qe,.9)}),i.flat().lathe([[.2,1.3],[.12,1.62]],16,{c:(e,n)=>se(ot("#ffe2b0"),n[1]>1.5?1:1.25)}),i.flat().lathe([[.12,1.62],[0,1.62]],16,{c:se(ot("#ffe2b0"),.9)}),yn(i.light(),0,0,.004,[[0,[.3,.24,.13]],[.5,[.14,.11,.06]],[1.25,[0,0,0]]],18)},urn(i){let t=i.t,e=t.gold?qt:ne,n=t.gold?"#d4a93c":Ll,s=t.gold?i.gloss():i.clay();i.clay().box([-.2,0,-.2],[.2,.34,.2],Pe(t.gold?"#2b2d33":Ll,.9)),s.lathe([[0,.34],[.13,.34],[.13,.38],[.06,.44],[.05,.52],[.17,.62],[.25,.82],[.26,.96],[.2,1.04],[.17,1.1],[.24,1.16],[.24,1.19],[.16,1.19]],16,{c:(r,o)=>e(n,.6+.5*o[1])});for(let r of[-1,1])s.tube([[r*.24,.9,0],[r*.33,.96,0],[r*.33,1.06,0],[r*.2,1.08,0]],.018,6,e(n,.95))},amphora(i){let t=i.t,e=t.gloss?qt:ne,n=t.body||"#b5532a",s=t.band||"#23252b",r=t.gloss?i.gloss():i.clay();for(let l=0;l<3;l++){let c=l*2.094+.5;vn(i.gloss(),[[Math.cos(c)*.2,0,Math.sin(c)*.2],[Math.cos(c)*.12,.34,Math.sin(c)*.12]],.012,Jf,.8,qt)}i.gloss().tube(Array.from({length:13},(l,c)=>[Math.cos(c*Math.PI/6)*.125,.34,Math.sin(c*Math.PI/6)*.125]),.012,6,qt(Jf,.8));let o=[[.01,.2],[.06,.26],[.17,.5],[.22,.72],[.21,.88],[.13,1],[.07,1.06],[.065,1.2],[.1,1.25],[.08,1.25]];r.lathe(o,16,{c:(l,c)=>e(c[1]>.6&&c[1]<.75||c[1]>1.02&&c[1]<1.1?s:n,.65+.45*c[1])});for(let l of[-1,1])r.tube([[l*.075,1.18,0],[l*.19,1.14,0],[l*.21,1,0],[l*.19,.9,0]],.016,6,e(n,1))},stones(i){let t=i.clay();t.box([-.24,0,-.24],[.24,.1,.24],Pe("#2b2d33")),[[0,.3,0,.21,.2,.18,"#8d8a84"],[.02,.62,.01,.16,.13,.15,"#b9b2a4"],[-.01,.84,0,.11,.1,.1,"#6f6c68"],[.01,1,0,.07,.065,.07,"#d8d2c4"]].forEach(([e,n,s,r,o,l,c])=>t.ball([e,n,s],r,o,l,12,8,ne(c,.9)))},globe(i){let t=i.clay();for(let e=0;e<3;e++){let n=e*2.094;vn(t,[[Math.cos(n)*.25,0,Math.sin(n)*.25],[Math.cos(n)*.05,.6,Math.sin(n)*.05]],.02,To)}t.lathe([[.07,.58],[.07,.64],[.02,.66],[.02,.74]],10,{c:ne(To)}),i.gloss(Ne(i.m,0,1,0,0,0,.4)).lathe(Array.from({length:13},(e,n)=>{let s=-Math.PI/2+n*Math.PI/12;return[Math.cos(s)*.25+1e-4,Math.sin(s)*.25]}),20,{c:(e,n,s)=>qt(Math.sin(s*3+n[1]*9)+Math.sin(s*5-n[1]*14+1)>.55?"#7a8a4a":"#2f5a86",.9)}),i.gloss(Ne(i.m,0,1,0,0,0,.4)).tube(Array.from({length:13},(e,n)=>{let s=-Math.PI/2+n*Math.PI/12;return[Math.cos(s)*.285,Math.sin(s)*.285,0]}),.012,6,qt(Qe))},bust(i){let t=i.t,e=t.stone||Ye,n=i.clay();Vn(n,.32,1,t.base||"#d8d2c4");let s=t.stone?qt:ne,r=t.stone?i.gloss():n;r.lathe([[.1,1],[.1,1.04],[.07,1.07]],12,{c:s(e,.85)}),r.ball([0,1.16,0],.19,.11,.11,14,7,s(e,.95)),r.lathe([[.055,1.2],[.05,1.32]],10,{c:s(e,.9)}),r.ball([0,1.41,.01],.085,.11,.095,14,9,s(e,1.05)),r.ball([0,1.44,-.015],.09,.095,.095,12,6,s(e,.9),.1,1),r.ball([0,1.4,.098],.014,.03,.02,6,4,s(e,1.05))},ring(i){Vn(i.clay(),.3,.66,"#2b2d33");let t=Array.from({length:25},(e,n)=>{let s=n*Math.PI/12;return[Math.cos(s)*.27,1+Math.sin(s)*.27,0]});i.gloss(Ne(i.m,0,0,0,.6)).tube(t,e=>.05+.018*Math.sin(e*Math.PI*2),10,e=>qt("#8a5a2a",.9+.3*Math.sin(e*Math.PI)))},bigpalm(i){let t=i.clay();t.lathe([[0,0],[.5,0],[.52,.06],[.58,.56],[.62,.58],[.62,.66],[.54,.66]],20,{c:gi(Ll,.66)}),t.lathe([[.54,.62],[0,.62]],20,{c:ne(kh)});let e=Ii(i.seed);vn(t,[[0,.6,0],[.04,1.3,.02],[-.02,2,0],[.02,2.6,0]],n=>.075-.025*n,"#6b5a3a",.8);for(let n=0;n<14;n++){let s=n*.9+e()*.3,r=.8-n%4*.33;Ds(i,2.6,s,r,.85,.24,on[n%2],.75+.3*e(),0);let o=Math.cos(s)*Math.cos(r)*.82,l=-Math.sin(s)*Math.cos(r)*.82,c=2.6+Math.sin(r)*.82;Ds(i,c,s,r-.8,.7,.2,on[n%2],.6+.3*e(),-.03,o,l)}for(let n=0;n<9;n++)Ds(i,.64,n*.7,.25+n%3*.2,.42,.14,on[(n+1)%3],.6+.3*e(),.1)},armillary(i){i.clay().lathe([[0,0],[.5,0],[.5,.08],[.4,.12],[.36,.7],[.44,.76],[.44,.84],[0,.84]],20,{c:gi(Ye,.84)}),i.gloss().lathe([[.1,.84],[.04,.9],[.025,1.05]],10,{c:qt(Qe,.9)});let e=(n,s=24)=>Array.from({length:s+1},(r,o)=>{let l=o*Math.PI*2/s;return[Math.cos(l)*n,Math.sin(l)*n,0]});[[0,0,0,.5],[Math.PI/2,0,0,.5],[0,Math.PI/2,0,.5],[.5,.4,.41,.43],[1.3,.4,.41,.36]].forEach(([n,s,r,o])=>i.gloss(Ne(i.m,0,1.6,0,n,s,r)).tube(e(o),.016,6,qt(Qe))),i.gloss(Ne(i.m,0,1.6,0,0,0,.41)).tube([[0,-.6,0],[0,.6,0]],.01,6,qt(Qe,.9),!0),i.gloss().ball([0,1.6,0],.11,.11,.11,14,8,qt("#2a52b8"))},fountain(i){let t=i.clay();t.lathe([[0,0],[1.12,0],[1.15,.05],[1.15,.36],[1.19,.4],[1.19,.47],[1.02,.47],[1,.3]],32,{c:gi(Ye,.47)}),i.gloss().lathe([[1,.38],[0,.38]],32,{c:(e,n)=>qt("#2f6f8f",n[0]>.5?.75:1)}),t.lathe([[.2,.3],[.2,.44],[.13,.5],[.1,.9],[.14,.98],[.34,1.08],[.56,1.2],[.58,1.25],[.5,1.25],[.46,1.19]],24,{c:gi(Ye,1.25)}),i.gloss().lathe([[.46,1.21],[0,1.21]],24,{c:qt("#2f6f8f",1.05)}),t.lathe([[.07,1.19],[.05,1.5],[.09,1.54],[.09,1.58],[.001,1.72]],12,{c:gi(Ye,1.7,1.05)});for(let e=0;e<4;e++){let n=e*Math.PI/2+.4;i.gloss().tube([[Math.cos(n)*.5,1.2,Math.sin(n)*.5],[Math.cos(n)*.62,.95,Math.sin(n)*.62],[Math.cos(n)*.68,.4,Math.sin(n)*.68]],s=>.012+.01*s,5,qt("#9fc4d8",1.1))}},marbleurn(i){let t=i.clay(),e=gi(Ye,2);Vn(t,.85,.24),t.lathe([[.35,.24],[.36,.29],[.31,.36],[.27,.4],[.25,.99],[.28,1.05],[.35,1.1],[.35,1.17]],24,{c:e});for(let n=0;n<16;n++){let s=n*Math.PI/8,r=Math.cos(s),o=Math.sin(s);t.tube([[r*.271,.42,o*.271],[r*.252,.99,o*.252]],.014,5,ne("#bdb8ac",.88))}t.lathe([[0,1.17],[.18,1.17],[.19,1.25],[.13,1.31],[.25,1.4],[.34,1.56],[.31,1.69],[.21,1.79],[.19,1.88],[.24,1.94],[.19,1.94],[.17,1.89],[0,1.87]],24,{c:e});for(let n of[-1,1])t.tube([[n*.2,1.83,0],[n*.38,1.85,0],[n*.44,1.75,0],[n*.39,1.58,0],[n*.3,1.54,0]],.037,8,ne(Ye,1.02))},orrery(i){let t=i.clay(),e=i.gloss(),n=1.36;t.lathe([[0,0],[.57,0],[.57,.09],[.47,.14],[.37,.21],[.32,.95],[.4,1.02],[.47,1.06],[.47,1.12],[0,1.12]],24,{c:gi("#30323a",1.12,1.3)}),e.lathe([[0,1.12],[.41,1.12],[.41,1.16],[.12,1.16],[.05,1.19],[.05,n]],20,{c:qt(Qe)}),e.ball([0,n+.12,0],.16,.16,.16,20,12,qt("#e8b745"));let s=[[.34,.1,-.9,.047,"#be6a42"],[.53,-.08,1.2,.062,"#3d8194"],[.71,.15,2.9,.074,"#df9673"],[.85,-.22,.36,.092,"#e5bd6f"]];for(let[r,o,l,c,a]of s){let h=i.gloss(Ne(i.m,0,n,0,0,o)),u=f=>[r*Math.cos(f),0,r*Math.sin(f)];h.tube(Array.from({length:33},(f,d)=>u(d*Math.PI/16)),.012,5,qt(Qe)),h.tube([[0,0,0],u(l)],.015,6,qt("#b58736"),!0),h.ball(u(l),c,c,c,12,6,qt(a,1.1))}},crystalobelisk(i){Vn(i.clay(),1.05,.5,"#262c39"),i.gloss().lathe([[.4,.5],[.4,.548],[.34,.57],[0,.57]],24,{c:qt("#9f8b71")});let t=[[0,0,.29,2.38],[-.29,.14,.13,1.49],[.28,-.13,.14,1.7]],e=["#8c9cd9","#a4dce8","#c7edeb","#74a5c5","#aec4f1","#7ca492"];for(let[n,s,r,o]of t){let l=i.gloss(),c=.57,a=o-.34,h=(u,f)=>[n+r*Math.cos(u*Math.PI/3),f,s+r*Math.sin(u*Math.PI/3)];for(let u=0;u<6;u++){let f=(u+.5)*Math.PI/3,d=[Math.cos(f),0,Math.sin(f)],g=qt(e[u],1.12),y=qt(e[(u+3)%e.length],.72);l.quad(h(u,c),h(u+1,c),h(u+1,a),h(u,a),{c:[y,y,g,g],face:d}),l.tri(h(u,a),h(u+1,a),[n+r*.12,o,s],{c:qt(e[(u+1)%e.length],1.18),face:d})}}},easel(i){let t=i.clay(),e=ne(vr,.9);vn(t,[[-.26,0,.14],[-.03,1.72,-.04]],.02,vr,.9),vn(t,[[.26,0,.14],[.03,1.72,-.04]],.02,vr,.9),vn(t,[[0,0,-.26],[0,1.72,-.04]],.02,vr,.8);let n=i.clay(Ne(i.m,0,.72,.1,0,-.13));n.box([-.3,-.03,-.01],[.3,0,.07],()=>e),n.box([-.27,0,0],[.27,.7,.03],r=>ne("#efe7d2",r[2]>0?1.1:.6));let s=i.flat(Ne(i.m,0,.72,.1,0,-.13));[[-.12,.45,.1,"#2a52b8"],[.07,.38,.13,"#b23a24"],[-.02,.2,.09,"#e8b832"],[.13,.55,.06,"#3f8f5a"]].forEach(([r,o,l,c])=>s.ball([r,o,.031],l,l*.8,.002,12,3,se(ot(c),.9)))},bonsai(i){let t=i.clay();Vn(t,.3,.7,"#3a2a22"),t.box([-.2,.7,-.13],[.2,.74,.13],Pe("#1c2a4a",.8)),t.box([-.18,.74,-.11],[.18,.83,.11],Pe("#26386a")),t.box([-.16,.825,-.09],[.16,.835,.09],()=>ne(kh)),vn(t,[[-.04,.83,0],[-.08,.98,.02],[.03,1.1,-.02],[.1,1.22,.02],[.04,1.34,0]],e=>.035-.02*e,"#4a3626",.8),vn(t,[[0,1.06,0],[-.16,1.14,.04]],.014,"#4a3626",.8),[[.05,1.38,0,.19,.07],[-.2,1.17,.05,.14,.055],[.2,1.22,.02,.13,.05],[0,1.47,-.02,.11,.05]].forEach(([e,n,s,r,o],l)=>t.ball([e,n,s],r,o,r*.85,12,6,ne(on[l%2],.85)))},column(i){let t=i.clay();t.box([-.24,0,-.24],[.24,.09,.24],Pe(Ye,.9)),t.lathe([[.22,.09],[.24,.13],[.2,.18],[.21,.21],[.17,.25]],16,{c:gi(Ye,.3,1.1)}),t.lathe([[.165,.25],[.15,1.05],[.15,1.24]],16,{c:(e,n,s)=>ne(Ye,(.7+.35*n[1])*(Math.cos(s*16)>.2?1:.8))}),t.lathe([[.15,1.24],[.08,1.3],[0,1.26]],16,{c:ne(Ye,.8)}),i.clay(Ne(i.m,.16,.13,.2,.5,0,1.4)).lathe([[0,0],[.13,0],[.13,.22],[0,.22]],12,{c:(e,n,s)=>ne(Ye,Math.cos(s*16)>.2?.9:.72)})},lilies(i){let t=i.clay();t.lathe([[0,0],[.16,0],[.16,.05],[.08,.1],[.07,.4],[.2,.5],[.36,.6],[.37,.64],[.32,.64],[.3,.6]],20,{c:gi(Ll,.64)}),i.gloss().lathe([[.3,.61],[0,.61]],20,{c:qt("#3f7a7a")}),[[.12,.08,.1],[-.13,.02,.09],[0,-.15,.1],[-.02,.14,.07],[.17,-.1,.06]].forEach(([e,n,s])=>t.lathe([[s,.618],[0,.622]],10,{x:e,z:n,a0:.5,a1:Math.PI*2-.1,c:ne(on[1],.9)})),[[.12,.08],[-.13,.02],[0,-.15]].forEach(([e,n],s)=>{t.ball([e,.645,n],.045,.03,.045,8,4,ne(s===1?"#f2e6cc":"#d98aa0",1.1)),t.ball([e,.665,n],.018,.018,.018,6,3,ne("#e8b832",1.1))})},postercol(i){let t=i.clay(),e=["#b23a24","#e6d8b8","#26386a","#e8b832","#3f6b5a","#e6d8b8","#7a3f8c","#c9781c"];t.lathe([[0,0],[.3,0],[.3,.2],[.27,.24]],18,{c:gi("#1f3d33",.24,1.2)}),t.lathe([[.265,.24],[.265,1.5]],24,{c:(n,s,r)=>{let o=Math.floor(r/(Math.PI*2)*8+.001)%8,l=r/(Math.PI*2)*8%1;return ne(l<.08||l>.92?"#1f3d33":e[o],.9)}});for(let n=0;n<4;n++)t.lathe([[.267,.86-.012],[.267,.86+.012]],24,{c:ne("#1f3d33",.9)});t.lathe([[.265,1.5],[.31,1.53],[.31,1.58],[.24,1.64],[.12,1.8],[.03,1.86],[.03,1.94],[.001,1.98]],18,{c:gi("#1f3d33",1.98,.9)})},sunflowers(i){let t=Ii(i.seed),e=i.clay();Vn(e,.3,.7,"#e6d8b8"),e.lathe([[0,.7],[.08,.7],[.13,.8],[.13,.92],[.09,1],[.1,1.03],[.08,1.03]],14,{c:(n,s)=>ne(s[1]<.86?"#c9781c":"#e8c060",.95)});for(let n=0;n<7;n++){let s=n*.9+t()*.3,r=.1+n%3*.06,o=1.22+n%4*.1,l=Math.cos(s)*r,c=Math.sin(s)*r;vn(e,[[l*.3,1,c*.3],[l,o,c]],.008,on[0],.7);let a=Ne(i.m,l,o,c,-s+Math.PI/2,-.5-t()*.4);i.clay(a).ball([0,0,0],.095,.095,.012,12,4,ne(n%3?"#e8b832":"#d99a1c",1.1)),i.clay(a).ball([0,0,.012],.045,.045,.02,8,4,ne("#4a2f1e"))}for(let n=0;n<4;n++)Ds(i,1.08,n*1.6+.4,.2,.2,.1,on[0],.8,.04)},spheres(i){i.clay().box([-.3,0,-.3],[.3,.08,.3],Pe("#23252b"));let t=i.gloss();[[-.06,.3,-.04,.22],[.16,.2,.14,.12],[-.16,.16,.17,.08],[.06,.62,-.02,.11],[.2,.13,-.16,.05]].forEach(([e,n,s,r],o)=>t.ball([e,n,s],r,r,r,16,10,qt(o===3?"#e8c060":"#d4a93c",1.05)))},books(i){let t=Ii(i.seed),e=["#8a2a19","#26386a","#3f6b5a","#c9781c","#7a3f8c","#1c2a4a","#b23a24","#e6d8b8"],n=0;for(let s=0;s<9;s++){let r=.07+t()*.05,o=.2-s*.008+t()*.03,l=.15-s*.004+t()*.02,c=i.clay(Ne(i.m,(t()-.5)*.04,n,(t()-.5)*.04,(t()-.5)*.9));c.box([-o,0,-l],[o,r,l],Pe(e[s%e.length])),c.box([-o+.012,.012,-l+.01],[o+.004,r-.012,l+.004],Pe("#efe7d2",.9)),n+=r}i.gloss().lathe([[0,n],[.05,n],[.03,n+.02],[.012,n+.05],[.012,n+.13],[.03,n+.15],[.03,n+.17]],10,{c:qt(Qe)}),i.flat().ball([0,n+.21,0],.014,.035,.014,6,4,se(ot("#ffd98a"),1.3))},planet(i){i.gloss().lathe([[0,0],[.2,0],[.2,.03],[.04,.07],[.02,.14],[.02,.92],[.05,.96]],12,{c:qt(Qe,.9)});let t=["#c9a36a","#e0c08a","#b5834a","#e6d0a0","#c9a36a","#a87a48","#e0c08a"],e=Ne(i.m,0,1.2,0,.4,.42);i.clay(e).lathe(Array.from({length:15},(s,r)=>{let o=-Math.PI/2+r*Math.PI/14;return[Math.cos(o)*.23+1e-4,Math.sin(o)*.23]}),20,{c:s=>ne(t[Math.floor(s/2)%t.length],.95)});let n=i.clay(e);n.lathe([[.3,.004],[.44,.004]],28,{c:s=>ne(s?"#d8c8a0":"#a89878",.9)}),n.lathe([[.3,-.004],[.44,-.004]],28,{flip:!0,c:ne("#a89878",.7)})},branch(i){let t=Ii(i.seed);Vn(i.clay(),.3,.6,"#efe7d2"),i.gloss().lathe([[0,.6],[.09,.6],[.14,.72],[.12,.9],[.05,1.04],[.04,1.14],[.055,1.16],[.04,1.16]],14,{c:qt("#17181c",1.4)});let e=i.clay(),n=i.gloss();for(let s=0;s<4;s++){let r=s*1.7+t(),o=Math.cos(r),l=Math.sin(r),c=[o*.06,1.42,l*.06],a=[o*.2,1.68+t()*.1,l*.2],h=[o*.3+(t()-.5)*.1,1.95+t()*.12,l*.3];vn(e,[[0,1.12,0],c,a,h],f=>.012-.007*f,"#2a211b",.8);let u=[a[0]-l*.14,a[1]+.16,a[2]+o*.14];vn(e,[a,u],.005,"#2a211b",.8);for(let f of[h,u,[(a[0]+h[0])/2,(a[1]+h[1])/2,(a[2]+h[2])/2]])for(let d=0;d<2;d++)n.ball([f[0]+(t()-.5)*.04,f[1]+(t()-.5)*.04,f[2]+(t()-.5)*.04],.017,.017,.017,6,4,qt("#b2241c",1.1))}},monstera(i){let t=Ii(i.seed),e=i.clay();Mr(e,.25,.44,"#efe7d2");for(let n=0;n<8;n++){let s=n*.85+t()*.3,r=.16+n%3*.1,o=.85+n%4*.2+t()*.08,l=Math.cos(s)*r,c=-Math.sin(s)*r;vn(e,[[l*.2,.42,c*.2],[l*.7,o*.7+.1,c*.7],[l,o,c]],.011,on[0],.7);let a=Ne(i.m,l,o,c,s,.3*(t()-.5),.1+t()*.3);i.clay(a).ball([.19,0,0],.23,.012,.19,10,4,ne(on[n%2],.7+.35*t())),i.clay(a).tube([[0,.012,0],[.4,.012,0]],.006,4,ne(on[2],.9))}},candles(i){let t=i.gloss();t.lathe([[0,0],[.2,0],[.2,.03],[.09,.07],[.03,.12],[.022,.5],[.05,.55],[.022,.6],[.022,1.15],[.045,1.2],[.02,1.25],[.02,1.36],[.05,1.38],[.05,1.4]],12,{c:(n,s)=>qt(Qe,.7+.3*s[1])});let e=(n,s,r)=>{t.lathe([[.016,r-.04],[.045,r],[.045,r+.015]],10,{x:n,z:s,c:qt(Qe)}),i.clay().lathe([[.02,r],[.02,r+.2],[0,r+.2]],8,{x:n,z:s,c:ne("#efe7d2",1.05)}),i.flat().ball([n,r+.245,s],.013,.036,.013,6,4,se(ot("#ffd98a"),1.35))};e(0,0,1.4);for(let n=0;n<4;n++){let s=n*Math.PI/2+.3,r=Math.cos(s),o=Math.sin(s);t.tube([[0,1.1,0],[r*.12,1.04,o*.12],[r*.22,1.1,o*.22],[r*.24,1.24,o*.24]],.012,6,qt(Qe)),e(r*.24,o*.24,1.27)}yn(i.light(),0,0,.004,[[0,[.2,.15,.07]],[.5,[.1,.07,.03]],[1,[0,0,0]]],18)},blocks(i){i.clay(Ne(i.m,0,0,0,.3)).box([-.22,0,-.22],[.22,.44,.22],Pe("#b23a24",1.05)),i.clay(Ne(i.m,.03,.44,-.02,-.25)).box([-.16,0,-.16],[.16,.32,.16],Pe("#e8b832",1.05)),i.clay(Ne(i.m,-.03,.76,.02,.7)).box([-.11,0,-.11],[.11,.22,.11],Pe("#2a52b8",1.05)),i.clay(Ne(i.m,.02,.98,0,.1)).box([-.2,0,-.03],[.2,.025,.03],Pe("#17181c")),i.clay(Ne(i.m,0,1.005,0,.5)).box([-.06,0,-.06],[.06,.12,.06],Pe("#efe7d2",1.05))},mobile(i){let t=i.gloss(),e=qt("#17181c",1.3);for(let s=0;s<3;s++){let r=s*2.094+.3;t.tube([[Math.cos(r)*.26,0,Math.sin(r)*.26],[Math.cos(r)*.05,.6,Math.sin(r)*.05],[0,1.1,0]],.014,6,e,!0)}t.tube([[0,1.1,0],[.02,1.5,0],[-.1,1.86,.02]],.01,6,e);let n=(s,r)=>{t.tube(s,.006,5,e);for(let[o,l,c,a,h,u]of r){let f=i.clay(Ne(i.m,o,l,c,u,0,.25));f.lathe([[0,.004],[a,.004]],12,{flip:!0,c:ne(h,1.05)}),f.lathe([[0,-.004],[a,-.004]],12,{c:ne(h,.6)})}};n([[-.1,1.86,.02],[.12,1.92,-.1],[.3,1.8,-.22]],[[.3,1.79,-.22,.1,"#b23a24",.3]]),n([[-.1,1.86,.02],[-.24,1.8,.14],[-.32,1.62,.2]],[[-.32,1.61,.2,.075,"#e8b832",1.2]]),n([[-.24,1.8,.14],[-.1,1.66,.26],[.06,1.5,.3]],[[.06,1.49,.3,.06,"#2a52b8",2],[-.1,1.65,.26,.04,"#17181c",.8]])},camera(i){let t=i.clay();for(let s=0;s<3;s++){let r=s*2.094+Math.PI/2;vn(t,[[Math.cos(r)*.3,0,Math.sin(r)*.3],[Math.cos(r)*.03,1.18,Math.sin(r)*.03]],.018,vr,.9)}i.gloss().lathe([[.06,1.16],[.06,1.22]],10,{c:qt(Qe,.9)});let e=i.clay(Ne(i.m,0,1.22,0,.5));e.box([-.09,0,-.16],[.09,.26,.16],Pe("#23252b",1.3)),e.box([-.095,.02,-.165],[.095,.035,.165],Pe("#4a2f1e")),e.box([-.095,.225,-.165],[.095,.24,.165],Pe("#4a2f1e"));let n=i.gloss(Ne(i.m,0,1.22,0,.5,Math.PI/2));n.lathe([[.05,.16],[.05,.25],[.062,.25],[.062,.27],[.04,.27]],12,{y:0,z:-.13,c:qt(Qe)}),n.lathe([[.04,.262],[0,.262]],12,{z:-.13,c:qt("#1c2a4a",1.2)});for(let[s,r]of[[-.09,.36],[.1,.36]])i.clay(Ne(i.m,0,1.22,0,.5,0,Math.PI/2)).lathe([[0,-.02],[.105,-.02],[.105,.02],[0,.02]],14,{x:r,y:0,z:s,c:ne("#23252b",1.4)});i.gloss(Ne(i.m,0,1.22,0,.5)).tube([[.09,.12,.05],[.14,.12,.05],[.14,.06,.05]],.008,5,qt(Qe))},obelisk(i){let t=i.clay(),e=Math.PI/4;t.box([-.24,0,-.24],[.24,.14,.24],Pe("#c9a36a",.85)),t.lathe([[.235,.14],[.13,1.62]],4,{a0:e,a1:e+Math.PI*2,c:(n,s,r)=>ne("#d8b47a",(.7+.25*s[1])*(Math.cos(r-1.2)>0?1.1:.8))}),i.gloss().lathe([[.13,1.62],[.001,1.84]],4,{a0:e,a1:e+Math.PI*2,c:qt("#d4a93c",1.1)});for(let n=0;n<4;n++)i.flat(Ne(i.m,0,0,0,n*Math.PI/2)).box([-.02,.5+n*.07,.164-(.5+n*.07)*.05],[.02,.9+n*.05,.166-(.5+n*.07)*.05],()=>se(ot("#8a6a3a"),.9))},goldensun(i){Vn(i.clay(),.46,.58,"#282831");let t=i.gloss(),e=1.04;t.lathe([[.1,.58],[.1,.62],[.032,.67],[.032,e]],12,{c:qt(Qe)});let n=(s,r,o)=>[Math.cos(s)*r,e+Math.sin(s)*r,o];for(let s=0;s<14;s++){let r=s*Math.PI/7,o=n(r-.15,.17,0),l=n(r+.15,.17,0),c=n(r,s%2?.3:.37,0),a=n(r,.22,.038),h=[0,0,1],u=[0,0,-1];t.tri(o,c,a,{c:qt("#ffe48b"),face:h}),t.tri(a,c,l,{c:qt("#b67c22"),face:h}),t.tri(o,l,c,{c:qt("#d5a542"),face:u})}t.ball([0,e,0],.192,.192,.058,28,12,qt("#d6a33c")),t.tube(Array.from({length:33},(s,r)=>n(r*Math.PI/16,.15,.041)),.007,6,qt("#ffe48b"))},diamond(i){Vn(i.clay(),.49,.65,"#3b4252");let t=i.gloss();t.lathe([[.13,.65],[.145,.68],[.13,.71],[.058,.78]],16,{c:qt("#abb5c9")});let e=["#b4e3fb","#6d9bc7","#e2f7fe","#91bade","#d3e9fe","#80c8e2","#f2fbff","#9ab8de"],n=(s,r,o)=>[Math.cos(s*Math.PI/4)*r,o,Math.sin(s*Math.PI/4)*r];for(let s=0;s<e.length;s++){let r=(s+.5)*Math.PI/4,o=[Math.cos(r),0,Math.sin(r)],l=n(s,.36,1.22),c=n(s+1,.36,1.22),a=n(s+.5,.22,1.49),h=n(s-.5,.22,1.49),u=e[s],f=e[(s+3)%e.length];t.tri([0,.78,0],l,c,{c:qt(u,.88),face:o}),t.tri(l,c,a,{c:qt(f),face:o}),t.tri(h,l,a,{c:qt(u),face:o}),t.tri(h,a,[0,1.49,0],{c:qt("#daedff",.87),face:ge})}}},Z2={bench:[.84,.39],slab:[.84,.39],settee:[.9,.42],console:[.76,.3],plinths:[.75,.28],bigpalm:[.9,.9],armillary:[.78,.78],fountain:[1.45,1.45],marbleurn:[.76,.76],orrery:[.79,.79],crystalobelisk:[.85,.85]};function Nl(i,t,e,n=1,s=!0,r){let o=Y2[e.m];if(!o&&e.m!=="guest")return;if(s){let[a,h]=Z2[e.m]||(e.m==="guest"&&e.w?[e.w/2+.12,e.out]:[.42,.42]);yn(i.geo("shade",t),0,0,.003,[[0,fi("#3b2a1c",.55)],[1,[1,1,1]]],14,a,h)}if(e.m==="guest")return Oh(i,e.scale?Ne(t,0,0,0,0,0,0,e.scale):t,e.guest,r);let l=a=>h=>{let u=h||t,f=new Proxy({},{get:(d,g)=>g==="m"?u:(...y)=>{let m=i.geo(a,u),p=m[g](...y);return p===m?f:p}});return f},c={m:t,t:e.t||{},seed:n,clay:l("clay"),gloss:l("gloss"),flat:l("flat"),light:l("light")};o(c)}var Kf=(i,t,e,n=0)=>(i?i.clone():new zt).multiply(new zt().makeRotationY(n).setPosition(t,0,e)),J2={runner(i,t,e,n){let s=Math.min(e-Math.abs(i),n-Math.abs(t));if(s<.05)return"c";if(s<.17)return"b";if(s<.21)return"c";let r=Math.abs(((i/.36+.5)%1+1)%1-.5),o=Math.abs(((t/.36+.5)%1+1)%1-.5);return r+o<.17?"b":"a"},kilim(i,t,e,n){if(Math.min(e-Math.abs(i),n-Math.abs(t))<.06)return"c";let r=Math.abs((i/.5%1+1)%1-.5)*2,o=Math.floor((t+n+.2*r)/.26);return["a","b","c","b","d","b","e","b"][(o%8+8)%8]},persian(i,t,e,n){let s=Math.abs(i),r=Math.abs(t),o=Math.min(e-s,n-r);if(o<.05)return"d";if(o<.3){let u=Math.abs(((i+t)/.24%1+1)%1-.5),f=Math.abs(((i-t)/.24%1+1)%1-.5);return u<.13&&f<.13?"b":"c"}if(o<.35)return"d";let l=s/(e*.62)+r/(n*.52);if(l<.3)return"b";if(l<.5)return"c";if(l<.68)return"d";if(l<.76)return"b";let c=(e-.35-s)/(e*.5)+(n-.35-r)/(n*.34);if(c<.45)return"c";if(c<.54)return"d";let a=Math.abs(((i/.3+.5)%1+1)%1-.5),h=Math.abs(((t/.3+.5)%1+1)%1-.5);return a+h<.12?"d":"a"}},jf=(i,t)=>i.m==="guest"?[.435,1.2]:i.m==="runner"?[.62,Tn((t-3.4)/2,1.2,2.7)]:[1.05,Tn((t-3.6)/2,1.2,1.95)];function Qf(i,t,e,n,s,r,o,l=.004,c=.82){if(e.m==="guest")return Oh(i,Ne(t||new zt,n,l,s),e.guest);let a=J2[e.m];if(!a)return;let h=i.geo("rug",t),u=.04,f={};for(let y of Object.keys(e.t||{}))f[y]=se(ot(e.t[y]),c);let d=Math.round(2*r/u),g=Math.round(2*o/u);for(let y=0;y<g;y++){let m=-o+y*u,p=m+u/2,_=0,M=a(-r+u/2,p,r,o);for(let v=1;v<=d;v++){let b=v<d?a(-r+(v+.5)*u,p,r,o):null;if(b===M)continue;let w=-r+_*u,x=-r+v*u;h.quad([n+w,l,s+m+u],[n+x,l,s+m+u],[n+x,l,s+m],[n+w,l,s+m],{c:f[M]||[1,1,1],face:ge}),_=v,M=b}}for(let y of[-1,1])h.quad([n-r,l-.001,s+y*o+(y>0?.07:0)],[n+r,l-.001,s+y*o+(y>0?.07:0)],[n+r,l-.001,s+y*o-(y<0?.07:0)],[n-r,l-.001,s+y*o-(y<0?.07:0)],{c:se(ot("#e6d8b8"),.7),face:ge})}var td=.8,Eo=.05,Us={hw:1.1,end:1.5,up:.2},ed=ot("#3b2a1c"),xi={w:.4,h:.4*128/384,y:1.22,gap:.14},$2=lt.titleW*480/640,Dl=(i,t,e)=>i.map((n,s)=>se(ot(n),t[s]*e)),K2=[{bucket:"clay",profile:[[0,.012],[0,.03],[.012,.034],[.048,.034],[.06,.028],[.06,0]],cols:Dl(["#2b241f","#2b241f","#2b241f","#2b241f","#2b241f"],[.7,1.2,1,.9,.6],Nn)},{bucket:"clay",profile:[[0,.012],[0,.026],[.014,.04],[.036,.046],[.07,.04],[.084,.03],[.092,.022],[.092,0]],cols:Dl(["#5a3a20","#7d5230","#6b4426","#7d5230","#6b4426","#5a3a20","#5a3a20"],[.6,1.12,1,1.05,.92,.8,.6],Nn)},{bucket:"gloss",profile:[[0,.012],[0,.024],[.012,.034],[.03,.03],[.045,.05],[.075,.058],[.095,.046],[.105,.03],[.105,0]],cols:Dl(["#aeb3bb","#e3e5e8","#aeb3bb","#c9ccd2","#e3e5e8","#c9ccd2","#aeb3bb","#aeb3bb"],[.6,1.1,.8,1,1.08,.95,.85,.6],qe)},{bucket:"gloss",profile:[[0,.012],[0,.03],[.016,.044],[.034,.038],[.05,.066],[.082,.078],[.104,.066],[.118,.046],[.128,.03],[.128,0]],cols:Dl(["#b8872a","#f0c95a","#b8872a","#d9a938","#f0c95a","#d9a938","#d9a938","#b8872a","#b8872a"],[.6,1.1,.78,1,1.1,1,.9,.8,.6],qe)}];function Bh(i,t,e,n,s,r,o=5){let[l,c,a,h]=e,[u,f,d,g]=n,y=[[a,h,d,g],[l,h,u,g],[l,c,u,f],[a,c,d,f]],m=s.map(([p,_])=>{let M=[];return y.forEach(([v,b,w,x],S)=>{for(let T=0;T<=o;T++){let R=(S+T/o)*Math.PI/2,I=v+Math.cos(R)*p*w,O=b+Math.sin(R)*p*x;M.push({p:[I,O,t],c:r(_,Tn((O-c)/(h-c),0,1))})}}),M.push(M[0]),M});i.net(m,{face:[0,0,1]})}function nd(i,t,e,n,s,r){let o=(h,u)=>[h,t,-u],l=[0,-1,0],c=[s,s,r,r],a=(...h)=>i.quad(...h,{c,face:l,uv:h.map(([u,,f])=>[u/Ce,-f/Ce])});a(o(e[0],e[1]),o(e[2],e[1]),o(n[2],n[1]),o(n[0],n[1])),a(o(e[2],e[1]),o(e[2],e[3]),o(n[2],n[3]),o(n[2],n[1])),a(o(e[2],e[3]),o(e[0],e[3]),o(n[0],n[3]),o(n[2],n[3])),a(o(e[0],e[3]),o(e[0],e[1]),o(n[0],n[1]),o(n[0],n[3]))}function j2(i,t,e,n,s){let r=(y,m)=>[y,t,-m],o=[0,-1,0],[l,c,a,h]=e,[u,f,d,g]=n;for(let[y,m,p,_]of[[l,c,u,h],[d,c,a,h],[u,c,d,f],[u,g,d,h]]){let M=Math.max(1,Math.round((p-y)/.72)),v=Math.max(1,Math.round((_-m)/.72));i.quad(r(y,m),r(p,m),r(p,_),r(y,_),{c:s,face:o,uv:[[0,0],[M,0],[M,v],[0,v]]})}}function Q2(i,[t,e,n,s],r,o){let l=[0];if(o!=="E"){let h=r.items.filter(u=>u.wall===o).map(u=>{let f=u.d?xi.gap+xi.w:0;return[u.along-u.ow/2-(o==="R"?f:0),u.along+u.ow/2+(o==="L"?f:0)]});o==="R"&&h.push([r.title.along-r.title.w/2,r.title.along+r.title.w/2]),h.sort((u,f)=>u[0]-f[0]);for(let u=1;u<h.length;u++)l.push((h[u-1][1]+h[u][0])/2)}l.push(n);let c=[[0,0],[.016,.016],[.026,.018],[.035,.011],[.052,.028],[.08,.028],[.096,0]],a=["#391d13","#b97443","#4b2415","#96512c","#63321e","#361d14"].map(ot);for(let h=1;h<l.length;h++){let u=(l[h-1]+l[h])/2,f=l[h]-l[h-1]-.32,d=(g,y)=>i.frame([t[0]+u*e[0],(g+y)/2,t[2]+u*e[2]],e,ge,s,f,y-g,c,m=>a[m]);d(.29,.38),d(.59,lt.rail-.22)}}function id(i,t,e,n){let{r0:s}=i,{r1:r,L:o,hw:l,psi:c}=t,a=Rl(c),h=_r[t.fin],u=h?t.fin:"wall",f=ot(h?.color||t.color),d=(E,U)=>h?[E/h.w,U/h.h]:[E/Ce,U/Ce],g=h&&u!=="marble"?1.1:1,y=E=>Yi([[0,.52],[.5,.7],[1.4,.93],[2.2,1],[3.6,.96],[lt.rail,.84]],E),m=(E,U)=>1-.16*we(1-Math.min(E,U-E)/.9),p=t.fin==="limewash",_=p?Kn(0,lt.rail,.24):[0,.5,1.4,2.2,3.6,lt.rail],M={L:[[-l,0,-s],[0,0,-1],o,[1,0,0]],R:[[l,0,-s],[0,0,-1],o,[-1,0,0]],E:[[-l,0,-r],[1,0,0],2*l,[0,0,1]],D:[[-l,0,-s],[1,0,0],2*l,[0,0,-1]]};for(let E of["L","R","E"]){let[U,B,H,Y]=M[E],Q=(W,et)=>{let ft=y(et)*m(W,H);if(!p)return mt(f,ft*g);let ct=.5+.22*Math.sin(W*2.8+Math.sin(et*3.7))+.18*Math.sin(et*5.1-W*1.2)+.09*Math.sin(W*7.7+et*8.3);return mt(In(f,Xt.trim,ct*.16),ft*(.87+ct*.19))};e.geo(u,a).grid(U,B,ge,Kn(0,H,p?.24:1),_,(W,et)=>({c:Q(W,et),uv:d(W,et)}),Y)}Ps(e.geo(u,a),{d:s,uv:d,x0:-l,x1:l,y1:lt.rail,face:-1,col:(E,U)=>mt(f,y(U)*m(E+l,2*l)*.94*g)}),Ns(e.geo("wall",a),{d:s,w:.2,proud:.035,face:-1,col:(E,U)=>mt(Xt.trim,.8+.1*we(U/4.4))});let v=(E,U,B,H)=>Dn(e.geo("flat",a),E,U,B,H,0,.14,.02,mt(ed,.9),mt(ed,1.25));for(let E of["L","R","E"])v(M[E][0],M[E][1],M[E][2],M[E][3]);if(v([-l,0,-s],[1,0,0],l-Ft-.2,[0,0,-1]),v([Ft+.2,0,-s],[1,0,0],l-Ft-.2,[0,0,-1]),h){let E=e.geo("flat",a),U=ot("#c59b58"),B=ot("#f3d595");for(let H of["L","R","E"]){let[Y,Q,W,et]=M[H];u==="walnut"&&Q2(E,M[H],t,H),Dn(E,Y,Q,W,et,lt.rail-.065,lt.rail-.035,.025,U,B),Dn(E,Y,Q,W,et,.14,.16,.02,mt(U,.8),U)}}else if(t.fin==="panel"){let E=ot("#e6d8b8"),U=lt.dado;for(let B of["L","R","E"]){let[H,Y,Q,W]=M[B],et=e.geo("flat",a);Dn(et,H,Y,Q,W,.14,U,.012,mt(E,.72),mt(E,.86)),Dn(et,H,Y,Q,W,U,U+.05,.03,mt(E,.8),mt(E,.98));let ft=Math.max(1,Math.round(Q/.95)),ct=Q/ft;for(let K=0;K<ft;K++)Dn(et,[H[0]+Y[0]*(K*ct+.09),0,H[2]+Y[2]*(K*ct+.09)],Y,ct-.18,W,.25,U-.1,.024,mt(E,.8),mt(E,.95))}}else if(t.fin==="stripe"){let E=[.74,.74,.74],U=.16;for(let B of["L","R","E"]){let[H,Y,Q,W]=M[B],et=e.geo("shade",a),ft=Math.max(1,Math.round(Q/(U*2))),ct=Q/ft;for(let K=0;K<ft;K++){let yt=K*ct+ct*.25,Et=yt+ct*.5,_t=(ie,Yt)=>[H[0]+Y[0]*ie+W[0]*.003,Yt,H[2]+Y[2]*ie+W[2]*.003];et.quad(_t(yt,.14),_t(Et,.14),_t(Et,lt.rail),_t(yt,lt.rail),{c:E,face:W})}}}else if(t.fin==="tile"){let U=lt.dado,B=4,H=(U-.14)/B,Y=.011,Q=mt(In(f,Xt.trim,.38),.78);for(let W of["L","R","E"]){let[et,ft,ct,K]=M[W],yt=e.geo("gloss",a);Dn(e.geo("flat",a),et,ft,ct,K,.14,U,.005,Q,Q);let Et=Math.max(1,Math.round(ct/.32)),_t=ct/Et,ie=(Yt,te)=>[et[0]+ft[0]*Yt+K[0]*.012,te,et[2]+ft[2]*Yt+K[2]*.012];for(let Yt=0;Yt<B;Yt++){let te=.14+Yt*H+Y,Ae=te+H-2*Y;for(let rt=0;rt<Et;rt++){let $t=rt*_t+Y,jt=$t+_t-2*Y,ue=.85+.08*Math.sin(rt*2.7+Yt*3.1),Ct=mt(f,ue),re=In(Ct,Xt.trim,.2);yt.quad(ie($t,te),ie(jt,te),ie(jt,Ae),ie($t,Ae),{c:[Ct,Ct,re,re].map(he=>se(he,qe)),face:K})}}Dn(yt,et,ft,ct,K,U,U+.04,.022,se(mt(f,.74),qe),se(In(f,Xt.trim,.28),qe))}}let b=t.ceiling==="plaster"?ot("#ffe6b7"):t.ceiling==="night"?ot("#293d63"):Xt.trim,w=[[0,lt.rail,.55],[Eo,lt.rail,.55],[Eo,lt.rail,.93],[Eo,lt.rail+.1,.96]];for(let E=0;E<=7;E++){let U=E/7*Math.PI/2;w.push([Eo+td*(1-Math.cos(U)),lt.rail+.1+(lt.galH-lt.rail-.1)*Math.sin(U),.9+.06*Math.sin(U*2)-.06*we(E/7)])}for(let E of["L","R","E","D"]){let[U,B,H,Y]=M[E],Q=w.map(([W,et,ft])=>[W,H-W].map(ct=>({p:[U[0]+B[0]*ct+Y[0]*W,et,U[2]+B[2]*ct+Y[2]*W],c:mt(et>lt.rail?b:Xt.trim,ft)})));e.geo("flat",a).net(Q,{face:[0,-1,0]})}let x=Eo+td,S=[-(l-x),s+x,l-x,r-x],T=[-Us.hw,s+Us.end,Us.hw,r-Us.end],R=lt.galH,I=lt.galH+Us.up;if(nd(e.geo(t.ceiling==="plaster"?"wall":"flat",a),R,S,T,mt(b,.84),mt(b,.97)),t.ceiling==="gilt"){j2(e.geo("dome",a),R-.008,S,T,ot("#e7d8af"));let E=T.map((B,H)=>B+(H<2?-.045:.045)),U=ot("#c6a05a");nd(e.geo("flat",a),R-.016,E,T,mt(U,.82),mt(U,1.03))}{let E=e.geo("flat",a),U=[mt(Xt.warm,.9),mt(Xt.warm,.9),mt(Xt.warm,1),mt(Xt.warm,1)],B=(Y,Q,W)=>[Y,W,-Q];E.quad(B(T[0],T[1],R),B(T[0],T[3],R),B(T[0],T[3],I),B(T[0],T[1],I),{c:U,face:[1,0,0]}),E.quad(B(T[2],T[1],R),B(T[2],T[3],R),B(T[2],T[3],I),B(T[2],T[1],I),{c:U,face:[-1,0,0]}),E.quad(B(T[0],T[1],R),B(T[2],T[1],R),B(T[2],T[1],I),B(T[0],T[1],I),{c:U,face:[0,0,-1]}),E.quad(B(T[0],T[3],R),B(T[2],T[3],R),B(T[2],T[3],I),B(T[0],T[3],I),{c:U,face:[0,0,1]});let H=Math.max(2,Math.round((T[3]-T[1])/Us.hw));e.geo("glow",a).quad(B(T[0],T[1],I),B(T[2],T[1],I),B(T[2],T[3],I),B(T[0],T[3],I),{uv:[[0,0],[2,0],[2,H],[0,H]],c:Xt.white,face:[0,-1,0]})}let O=E=>Yi([[0,1],[1.4,.97],[1.9,.9],[l,.74]],Math.abs(E)),L=E=>1-.2*we(1-Math.min(E-s,r-E)/1),A=[-l,-1.9,-Ft,0,Ft,1.9,l];if(t.floor==="stone")e.geo("stone",a).net(Kn(s,r,1.2).map(E=>A.map(U=>({p:[U,0,-E],uv:[U/xr,E/xr],c:mt(Xt.white,O(U)*L(E)*.98)}))),{face:ge});else if(t.floor==="check"){let U=2*l/6,B=e.geo("stone",a),H=Math.max(1,Math.round(o/U)),Y=o/H;for(let Q=0;Q<H;Q++)for(let W=0;W<6;W++){let et=-l+W*U,ft=s+Q*Y,ct=(W+Q)%2?.42:1.04,K=(yt,Et)=>({p:[yt,0,-Et],uv:[yt/xr*.5,Et/xr*.5],c:mt(Xt.white,O(yt)*L(Et)*ct)});B.net([[K(et,ft),K(et+U,ft)],[K(et,ft+Y),K(et+U,ft+Y)]],{face:ge})}}else{let{material:E,uv:U,tone:B}=Al(t.floor),H=Kn(s,r,1.2).map(Y=>A.map(Q=>({p:[Q,0,-Y],uv:U(Q,E==="oak"?Y:Y-s),c:mt(B,O(Q)*L(Y))})));e.geo(E,a).net(H,{face:ge})}{let E=e.geo("shade",a),U=fi("#3b2a1c",.7),B=.002;E.quad([-Ft,B,-(s-.05)],[Ft,B,-(s-.05)],[Ft,B,-(s+.05)],[-Ft,B,-(s+.05)],{c:U,face:ge})}let N=Vf(e,t,a,Us,f);for(let E of t.items)ny(e,E,N,n);let C=i.fx&&i.fx.room===t.id&&n.fx?i.fx.slot:null,D=E=>n.fx&&(i.deco===t.id||C===E)?n.fx(E):e;for(let E of t.pieces||[])Nl(D(E.slot),Kf(a,E.lx,-E.d,E.ry),E.p,E.seed,!0,n.giftLabels);if(t.rug){let[E,U]=jf(t.rug,o);Qf(D("rug"),a,t.rug,0,-(s+o/2),E,U)}{let E=t.x,U=t.title,B=vh(U.yaw),H=[Math.sin(U.yaw),0,Math.cos(U.yaw)],Y=.2126*N[0]+.7152*N[1]+.0722*N[2],Q=E.first?["Every great artist started somewhere"]:[E.who&&E.who!==(E.long||E.name)?E.who:null,E.when],[W,et,ft,ct]=n.sheets.title.add(If(E.long||E.name,Q,"#ffffff",t.font)),K=Y>.24?Xt.navy:Xt.parch,yt=U.w,Et=$2,_t=(ie,Yt)=>[U.pos[0]+B[0]*ie+H[0]*.004,U.pos[1]+Yt,U.pos[2]+B[2]*ie+H[2]*.004];e.geo("title").quad(_t(-yt/2,-Et/2),_t(yt/2,-Et/2),_t(yt/2,Et/2),_t(-yt/2,Et/2),{uv:[[W,et],[ft,et],[ft,ct],[W,ct]],c:K,face:H})}}var zh=i=>new zt().makeBasis(new Z(...i.right),new Z(0,1,0),new Z(...i.nrm)).setPosition(i.pos[0],i.pos[1],i.pos[2]),ty=[1,0,0],Ul=[0,0,1],ey=[0,0,0];function ny(i,t,e,n){let s=zh(t),r=Math.max(0,t.stars),o=K2[r],l=!!t.d,c=t.w/2,a=t.h/2,h=t.ow/2,u=t.oh/2,f=o.profile[0][1];if(i.geo(o.bucket,s).frame(ey,ty,ge,Ul,t.w,t.h,o.profile,T=>o.cols[T]),l){let[T,R,I,O]=n.atlas.rects[t.src],L=mt(Xt.white,.93),A=Xt.white;i.geo("paint",s).quad([-c,-a,f],[c,-a,f],[c,a,f],[-c,a,f],{uv:[[T,1-O],[I,1-O],[I,1-R],[T,1-R]],c:[L,L,A,A],face:Ul})}else{let T=mt(e,.6),R=mt(e,.46);i.geo("wall",s).quad([-c,-a,f],[c,-a,f],[c,a,f],[-c,a,f],{uv:[[0,0],[t.w/Ce,0],[t.w/Ce,t.h/Ce],[0,t.h/Ce]],c:[T,T,R,R],face:Ul})}if(t.wing.mood==="dramatic"&&Xf(i,s,t),t.wing.fixture==="spots")qf(i,s,t);else{let T=u,R=Tn(t.w*.5,.3,.9),I=T+.13,O=.2,L=se(Xt.brass,qe*(l?1:.4)),A=i.geo("gloss",s);if(A.ball([0,T+.2,.004],.032,.032,.01,10,4,L),A.tube([[0,T+.2,.006],[0,T+.238,.09],[0,T+.215,.165],[0,I+.012,O]],.009,6,L),A.tube([[-R/2,I,O],[R/2,I,O]],.021,8,L,!0),l){let N=se(Xt.warm,1);i.geo("flat",s).quad([-R/2+.02,I-.0215,O-.014],[R/2-.02,I-.0215,O-.014],[R/2-.02,I-.0215,O+.014],[-R/2+.02,I-.0215,O+.014],{c:N,face:[0,-1,0]})}}if(l){let T=t.wing.fixture==="spots"?.24:1;Bh(i.geo("light",s),.004,[-h,-u,h,u],[.6,.85,.6,.34],[[0,1],[.3,.6],[.62,.24],[1,0]],(R,I)=>{let O=T*R*(.2+.3*I);return Ee(O,O*.92,O*.72)})}if(Bh(i.geo("shade",s),.003,[-h,-u,h,u],[.035,.12,.035,0],[[0,1],[.45,.5],[1,0]],T=>Ee(1-.42*T)),!l){t.label=null;return}let d=t.p,g=d.by?"Inspired by "+d.by:"Painted by you",[y,m,p,_]=n.sheets.label.add(Cf(d.name,g,t.wing&&t.wing.font)),M=t.wall==="E"?lt.galW/2-.3:1/0,v=Math.min(h+xi.gap+xi.w/2,M-xi.w/2),b=xi.y-t.cy,w=xi.w/2,x=xi.h/2;t.label={x:v,y:b};let S=mt(Xt.white,l?.98:.8);i.geo("label",s).quad([v-w,b-x,.006],[v+w,b-x,.006],[v+w,b+x,.006],[v-w,b+x,.006],{uv:[[y,m],[p,m],[p,_],[y,_]],c:S,face:Ul}),Bh(i.geo("shade",s),.003,[v-w,b-x,v+w,b+x],[.012,.03,.012,0],[[0,1],[1,0]],T=>Ee(1-.38*T),3)}var Ol=new Z,Gh=new zt,Fl=new zt,iy=new zt,sy=new rn,br=(i,t,e)=>i+me(t-i)*we(e);function Pi(i,t,e=0,n=0,s=0,r=0){let{who:o,sc:l,bounds:c,clay:a,shade:h}=i,u=(f,d,g,y,m,p,_=!1)=>{for(let M=g;M<y;M++)Ol.fromArray(d,(M-m)*3),_?Ol.transformDirection(p):Ol.applyMatrix4(p),Ol.toArray(f.array,M*3)};i.facing=t,Gh.makeRotationY(t).setPosition(o.x,0,o.z),u(h.position,i.shadow,i.shadowAt,i.shadowEnd,i.shadowAt,Gh);for(let f=0;f<6;f++){let d=f%2?-1:1,g=f<=2,y=f===5,m=(y?1.49:g?.86:1.338)*l,p=g?d*e:["snob","grump","gush"].includes(i.kind)?0:-d*e*.73+r;Fl.makeRotationFromEuler(sy.set(y?n:f?p:0,y?s:0,0)),Fl.setPosition(0,m,0).multiply(iy.makeTranslation(0,-m,0)).premultiply(Gh);let _=c[f],M=c[f+1];u(a.position,i.pos,_,M,c[0],Fl),u(a.normal,i.norm,_,M,c[0],Fl,!0)}for(let f of[a.position,a.normal,h.position]){let d=f===h.position,g=d?i.shadowAt:c[0],y=d?i.shadowEnd:c[6];f.addUpdateRange(g*3,(y-g)*3),f.needsUpdate=!0}}function sd(i,t){if(!i.actors)return[];let e=r=>t.find(o=>o.userData.bucket===r).geometry,n=e("clay").attributes,s=e("shade").attributes;for(let r of i.actors){let{x:o,z:l,yaw:c,seed:a}=r.who,h=r.bounds[0]*3,u=r.bounds[6]*3;Object.assign(r,{clay:n,shade:s,zone:i.name,area:i.area,x:o,z:l,yaw:c,rand:Ln(a),pos:r.pos||n.position.array.slice(h,u),norm:r.norm||n.normal.array.slice(h,u),shadow:s.position.array.slice(r.shadowAt*3,r.shadowEnd*3)}),Pi(r,c)}for(let r of[n.position,n.normal,s.position])r.clearUpdateRanges();for(let r of[e("clay"),e("shade")])r.computeBoundingBox(),r.boundingBox.expandByScalar(1.7),r.boundingBox.getBoundingSphere(r.boundingSphere);return i.actors}function ry(i,t){let{who:e,area:n}=i,s=Math.hypot(e.x-i.x,e.z-i.z)>.35,r=e.item?e.item.yaw:Math.atan2(-e.x,-e.z);for(let o of[0,.6,-.6,1,-1]){let l=e.item?.72:1.6,c=s?i.x:i.x+l*Math.sin(r+o),a=s?i.z:i.z+l*Math.cos(r+o),h=(f,d)=>{if(Math.hypot(t.x-f,t.z-d)<.95)return!1;if(e.wing)return e.wing.visitorSpace(f,d,e);let g=Math.hypot(f,d);return g>Math.max(n.block+.25,n.R*.5)&&g<n.R-.7&&n.hallPeople.every(y=>y===e||Math.hypot(y.x-f,y.z-d)>.77)},u=!0;for(let f=1;f<=16;f++)if(!h(Pn(e.x,c,f/16),Pn(e.z,a,f/16))){u=!1;break}if(u)return{a:i,x:c,z:a,x0:e.x,z0:e.z,yaw:We(e.x,e.z,c,a),time:0,duration:l/.72};if(s)break}}var Ji=i=>{let t=i.who;return t.item?We(t.x,t.z,t.item.pos[0],t.item.pos[2]):i.yaw},kl=class{actors=[];wait=1.2;elapsed=0;next=0;speaker=null;update(t,e,n=null){if(this.elapsed+=Math.min(e,.1),this.elapsed<1/20)return;e=this.elapsed,this.elapsed=0;let{eye:s,plan:r}=t;if(!s||!r||r.deco)return;let o=this.move;if(n!==this.speaker)if(this.speaker=n,o?.talking&&!n)o.returning=!0,o.time=0,o.from=o.a.facing,o.other=o.friend?.facing,this.wait=2;else{o&&o.a.who!==n&&Pi(o.a,Ji(o.a)),o?.friend&&Pi(o.friend,Ji(o.friend));let u=n&&this.actors.find(d=>d.who===n),f=u?.who.item&&this.actors.find(d=>d!==u&&d.who.item===u.who.item);this.move=o=u&&{a:u,friend:f,time:0,talking:!0,from:u.facing},this.wait=2,t.dirty=!0}if(!o){if(this.wait-=e,this.wait>0)return;this.wait=1.6;let u=Math.atan(Math.tan(t.camera.fov*Math.PI/360)*t.camera.aspect),f=this.actors.filter(g=>{if(g.area!==r||!t.zoneOn.get(g.zone))return!1;let{x:y,z:m}=g.who;return Math.hypot(y-s.x,m-s.z)<12&&Math.abs(me(We(s.x,s.z,y,m)-s.yaw))<u&&gr(r,[s.x,s.z],[y,m])===1});if(!f.length)return;let d=f[this.next++%f.length];o=this.move=ry(d,s)||{a:d,time:0,looking:!0}}o.time+=e;let{a:l,friend:c,time:a}=o,h=l.who;if(o.returning)Pi(l,br(o.from,Ji(l),a/.7)),c&&Pi(c,br(o.other,Ji(c),a/.7)),a>=.7&&(this.move=null);else if(o.talking){if(a>1.6)return;let u=We(h.x,h.z,s.x,s.z),f=we(a/.65),d=Math.sin(a*9)*Math.sin(Math.PI*Math.min(1,a/1.4));if(Pi(l,br(o.from,u,f),0,-.11*d,0,.31*Math.abs(d)),c){let g=c.who,y=We(g.x,g.z,h.x,h.z);Pi(c,br(Ji(c),y,f*.7),0,-.08*d)}}else if(o.looking){let u=Math.sin(Math.PI*Math.min(1,a/2));Pi(l,Ji(l),0,.18*u,-.38*u),a>=2&&(this.move=null)}else{let u=Math.max(0,Math.min(1,(a-.64)/o.duration)),f=Pn(o.x0,o.x,u),d=Pn(o.z0,o.z,u);if(l.area!==r||Math.hypot(s.x-f,s.z-d)<.88)this.move=null,Pi(l,Ji(l));else{h.x=f,h.z=d;let g=a-o.duration-.64,y=u<1?br(Ji(l),o.yaw,a/.64):br(o.yaw,Ji(l),g/.64);Pi(l,y,.22*Math.sin(u*Math.PI*(h.item?2:4))),g>=.64&&(this.move=null,this.wait=3+l.rand()*3)}}t.dirty=!0}};var rd={snob:{bad:["Derivative. Of what, I couldn't tell you.","I see what they were going for. I just wish they'd gone.","Ah. A brave place to stop.","The brushwork is... present.","One senses the painter was rushed. Or hungry.","It's giving community centre.","I've seen more tension in a bath towel.","A first draft, hung with enormous confidence.","{by} would be... interested. Let's say interested.","They called it {name}. Ambitious.","I see the influence of a deadline."],ok:["Competent. Which is, of course, the enemy of great.","There's something here. I'd like to speak to it alone.","Nearly. The colors almost know what they want.","Fine. I'll allow it on the wall.","A quiet confidence. I respect that, quietly.","Silver. Yes. That feels about right.","{by} would nod at this. Not smile. Nod.","One more drop and I might have applauded."],great:["Ah. Now this is a conversation.","The color. The restraint. I may need to sit down.","This is the one people will lie about having seen first.","I came for the room. I'm staying for this.","Luminous. I don't use that word lightly. I use it often, but not lightly.","Whoever mixed this understands grief. Or at least green.","I'd write about this, but words would cheapen it. I'll write about it anyway.","They call it {name}. I call it a turning point.","Frankly, {by} should be nervous.","I took my glasses off. Still exquisite."],low:["A room full of earnest attempts. How brave of everyone.","I've seen better curation in a dentist's waiting room.","The whole room is a cry for help. In beige.","I need a palate cleanser. And possibly a palette cleanser."],high:["Every frame gold. It's almost vulgar. I adore it.","Finally, a room that understands me.","I could live in here. I'd change the lighting, but still."],busy:["So many people. Half of them looking at it wrong.","Crowds. The natural enemy of contemplation.","Must everyone breathe so loudly near the art?","Someone else just called it luminous. Now I'll have to wait."],empty:["Quiet. As it should be. Art is not a theme park.","At last, some silence to judge things in."],gaps:["The empty frames are the most honest thing in here.","I rather like the blank ones. Very conceptual."],hall:["The dome is fine. I'd have gone bigger.",'You can tell a lot about a museum from its floor. This floor says "trying".',"I don't do the hall. I go straight to the rooms nobody likes.","Do you suppose the echo has a second opinion?"],any:["I studied this period. Well, I read a book about it. Well, the back of one.","I prefer to look at the wall next to the painting. It's where the real work happens.","Do they sell a catalog? I'd like to correct it.","I used to paint. Criticism dries faster."],sconces:["I prefer a single candle. The fire marshal disagrees."],spots:["At last, a spotlight on the right person. Almost."],chandelier:["The chandelier is making an opening statement."],warm:["Warm light. Very forgiving. Stand here."],dramatic:["Even my shadow looks important."],evening:["That blue at dusk. I'd forgive a great deal for that blue."],company:["I said 'hmm' and they wrote it down."]},wit:{bad:["Looks like the painter sneezed halfway through.","I think it's upside down. I hope it's upside down.","Bold of them to frame this.","My fridge has better art, and it's mostly magnets.","It's like the colors had an argument and nobody won.","Somebody's mum is very proud of this.",`They called it {name}. I'd have called it "oops".`,"The frame's doing a lot of heavy lifting here.","Squint a little. More. Perfect. Keep them shut."],ok:["Not bad. I'd steal it, but only if it was easy.","Solid. Like a good sandwich.","Nice one. Don't tell it I said so.","I'd hang this in my hallway. Not the living room. The hallway.","It's good. Annoyingly good. I had a joke ready.","Silver suits it. Goes with my fillings."],great:["Okay, that's ridiculous. In a good way.","Pretty sure this one's showing off.","If this were a song, it'd be stuck in my head for a week.","This is the one the gift shop puts on a mug.","I'd frame it, but somebody already did. In gold, no less.","{by} called. They want their reputation back.","I was going to buy a postcard. Now I need a wall."],low:["This room's a buffet where everything is beige.","Five minutes in here and I already miss the corridor.","Every painting in here looks a bit embarrassed."],high:["Everything's gold in here. I feel underdressed.","This room is all killer, no filler."],busy:["It's like a concert in here, but nobody's singing.","One more elbow and I'm becoming part of the exhibit.","I can see a third of the painting and most of a man's ear.","We've both stepped left three times. We're a dance act now."],empty:["Hardly anyone in here. Should I start giving tours?","Is it closing time? Did nobody tell me?","I could do cartwheels in here and nobody would know."],gaps:["Love the empty frames. Very minimalist. Very cheap.","That blank one's my favourite. No notes."],hall:["Big room. Big echo. Big feelings.","I came in looking for the toilets and stayed for the dome.","I tried to whistle. The dome did a much better job."],any:["I'm only here because it was raining.","I've been standing like this for ten minutes so people think I get it.","Is there a map of where I put the map?","My favorite medium? A medium coffee."],sconces:["Brass sconces. Try saying that with a cookie in your mouth."],spots:["I stood under one. Nobody bid."],chandelier:["Think they'll notice if I borrow one crystal?"],warm:["Is it warm in here or am I standing in a sunset?"],dramatic:["The lighting knows who did it."],evening:["I came in at noon. Did we miss lunch?"],company:["That one nodded. I nodded back. We're both bluffing."]},naive:{bad:["I like it! Is it supposed to be a boat? I like boats.","Is this one finished? Oh, it's in a frame. So it's finished!","I think I could paint this. Is that a compliment?","The colors are a bit muddy. Maybe it was a muddy day.","My nephew does ones like this! He's six.","Do the colors change as it dries? Let's wait."],ok:["Ooh, pretty! Can you buy these?","How do they get the colors so nice? Do they buy them like that?","This one makes me happy. I don't know why. It just does.","I'd put this one on my phone background.","{name}! Is that a real place?","Do you get to pick the frame? I'd have picked that one!"],great:["Wow. Is it real? Like, real paint?","I didn't know paint could look like that.","Do you think they'd let me touch it? Just a tiny bit?","This is the best one. I've decided. I haven't seen the others.","Whoever did this must be really, really good at colors.","Who's {by}? Are they here today?","I want a tiny one for my pocket."],low:["They're all a bit wobbly. Maybe that's the style?","Maybe the good ones are in the next room."],high:["Every single one has a gold frame! Is it real gold?","Is this the famous room? It feels like the famous room."],busy:["So many people! Is somebody famous here?","Everyone's so quiet. Are we allowed to talk?","Am I in the way? I keep saying that to a statue."],empty:["Oh! Am I allowed in here? Hardly anyone else is.","It's so quiet. I'm whispering and I don't know why."],gaps:["Why are some frames empty? Did somebody steal them?","I think the empty ones are still drying."],hall:["Which way is the gift shop? Is there a gift shop?","It's so big! Like a church, but for paintings.","Can you hear that? My shoes sound so official."],any:["I've never been to a museum before. I keep wanting to clap.","Is it rude to take a photo? I took four.","Are we doing the rooms in order? Is there an order?","Do painters try the colors on their hands? I do."],sconces:["Do they polish the little lamps every morning?"],spots:["How do they get the light to stop right there?"],chandelier:["Does anyone know how many crystals? I lost count."],warm:["How did they get the whole room to look like honey?"],dramatic:["Is something about to start?"],evening:["Is it that late already?"],company:["Did you hear? Someone else picked this one too!"]},grump:{bad:["I paid to get in for this?","My cat could do better. My cat is dead.","No. Just no.",'Somebody looked at this and said "hang it".',"I've had sandwiches with more going on.","I put my glasses on for this."],ok:["It's alright. Don't tell anyone I said that.","Fine. It's fine. Happy now?","Could be worse. Most of them are.","The frame's nice.","I came back to check. Still decent."],great:["Hmph. Alright. That's actually good.","I hate that I like this.","Fine. This one can stay.","Somebody finally got the colors right. Took them long enough.","Now I'll have to take back what I said."],low:["I want to leave. I'd like to leave now.","Whole room's rubbish. Where's the exit?","If I wanted to look at mud, I'd have stayed in my garden."],high:["Gold, gold, gold. Show-offs.","Fine. This room's good. I'm still not smiling."],busy:["Too many people. Too many elbows.","Why is everyone standing exactly where I want to stand?","Can't see a thing. Story of my life.","I was here first. I think."],empty:["Nearly empty. Good. People ruin everything.","No queue. First nice thing all day."],gaps:["Half the frames are empty. Do I get half my money back?"],hall:["Why's it round? Rooms should have corners.","My feet hurt and I haven't even started.","Every squeak I make comes back twice."],any:["In my day paintings were brown and we were grateful.","Don't talk to me. I'm looking.","There's always one more room. Always.","My shoes have opinions too. Loud ones."],sconces:["Nice lamps. I suppose I'm paying for those."],spots:["The painting gets a spotlight. I get a glare on my glasses."],chandelier:["That's a lot of dusting."],warm:["Nice light. Makes my coat look expensive."],dramatic:["Now where did my shadow go?"],evening:["Is it closing time or did someone lean on a switch?"],company:["That one keeps nodding. Once is plenty."]},gush:{bad:["Aw, it's trying its best! I love it for that.","It's a bit wonky, but so am I!","There's love in this. Not much skill. But so much love!","Look at that little patch of color, trying so hard!"],ok:["Oh, that's lovely. That's really lovely.","I want to give it a hug. Is that weird?","Look at the colors! Just look at them!","{name}! Even the name is beautiful.","Oh! I kept a ribbon that exact shade for years."],great:["I'm going to cry. I'm actually going to cry.","I could stand here forever. Somebody bring me a chair.","Most beautiful thing I've ever seen. Again.","My heart just did a little flip.","I want to live inside this painting.","I walked away twice. Here I am again!"],low:["Every one of them is special in its own way! So special.","It's like a nursery fridge. I mean that nicely!"],high:["I want to stay here forever. Can I stay here forever?","This whole room! I don't know where to look first!"],busy:["Everyone loves it too! We're all in love together!","It's so nice to see so many people here!","I love hearing everyone pick a different favorite."],empty:["All this beauty and nobody to share it with!","I've nearly got it all to myself! Is that allowed?"],gaps:["The empty frames are so hopeful. Something's coming!"],hall:["Isn't it gorgeous? The light! The ceiling!","I've walked round the hall three times. I just love it.","I wish I could send my sister this whole ceiling."],any:["Art just makes everything better, doesn't it?","I want to take someone by the hand and show them this room.","Do you ever miss a color? I do."],sconces:["Those little lights look like pairs of earrings!"],spots:["It's like the painting just took a bow!"],chandelier:["Little rainbows! Look up!"],warm:["I feel like I'm inside a peach."],dramatic:["That light! I just got goose bumps."],evening:["It feels like we stayed after closing."],company:["We both smiled at the very same bit!"]},tired:{bad:["Is this the last room? Please say it's the last room.","I'll look at this one longer if it means I can sit down.","Lovely. Very nice. Can we go now?","I think I liked it better from the doorway."],ok:["Nice. Is there a caf\xE9?","I like it. I'd like it more from a bench.","Good one. My feet say hello.","Very nice. I admire it a little more with each shoe I take off."],great:["Okay, this one's worth standing up for.","Right. I'm awake now.","So good I forgot my feet hurt. Oh. They're back.","My feet voted to leave. I overruled them."],low:["I want to leave. I'm going to tell them I want to leave.","I've seen everything in here twice. By accident."],high:["I'd stay all day if there were a bench. There should be a bench."],busy:["All these people and not one free bench.","I'll wait till it gets quieter. Could be days.","I keep following people who look like they know a shortcut."],empty:["Hardly anyone here. I could have a little nap."],gaps:["The empty frames are the restful ones."],hall:["How many rooms are there? Don't tell me. No, tell me.","I came for the gift shop. I'm told this is not the gift shop.","A round hall. So that's why I keep passing myself."],any:["My friend said this would take an hour. It's been three.","I folded the map into a little fan.","I've done six thousand steps. Four of them on purpose."],sconces:["Those lights look like the ones by my bed. Big mistake."],spots:["Could they point one of those at the exit?"],chandelier:["Someone had to climb a ladder for every one of those."],warm:["Warm, quiet, and I'm blinking very slowly."],dramatic:["At least nobody can see me yawn."],evening:["This is exactly when I take a nap."],company:["Let me know when they move. I'm leaning on them in spirit."]},nan:{bad:["It's lovely, dear. Did you do it at school?","My grandson does ones like this. They go on the fridge.","Very nice. Bit dark. Could do with a lamp.","Keep it, dear. You'll want to see how far you've come."],ok:["Oh, that's nice. That would look lovely over a fireplace.","Reminds me of a holiday we had. It rained the whole time.","Your granddad would have liked this. He liked anything with a frame.","I'd knit you a sweater in those colors."],great:["Oh my. That's proper art, that is.","I'd have that in my front room. I'd have to move the clock.","Now that's a painting. Somebody's very clever.","Maureen said it was lovely. She never says that."],low:["They all look like they were done in a hurry, love.","Well. Everybody starts somewhere."],high:["Ooh, all gold. Somebody's been busy."],busy:["Mind your bags, dear. Lot of people about.","Busy, isn't it? Like the shops before Christmas.","Hold on to my sleeve, dear."],empty:["Nice and quiet. Just how I like it."],gaps:["Shame about the empty ones. Maybe they're being cleaned."],hall:["Ooh, lovely floor. You could eat your dinner off that floor.","I've lost my friend Maureen. Have you seen a Maureen?","Listen, dear. Even my knees echo."],any:["I brought sandwiches. Don't tell the guard.","I'd take the whole room, but the car's full.","I told Maureen to meet me by the painting. Oh dear."],sconces:["Brass! A little lemon will bring that right up."],spots:["One of those lights would be handy for threading a needle."],chandelier:["Maureen had one like that. Over a very small table."],warm:["This light takes ten years off. Let's stay."],dramatic:["That's how I light the house when I haven't dusted."],evening:["Such a lovely evening. I hope I brought my keys."],company:["We've agreed to disagree. Nicely."]}},Hh=Object.keys(rd),oy=["Margot","Gerald","Priya","Dev","Ines","Walter","June","Tom\xE1s","Bea","Oskar","Ruth","Kofi","Lena","Hugo","Mei","Frank","Ada","Rafael","Nell","Sami","Agnes","Theo","Rosa","Ken"],ay=["Nan","Granny Pat","Nana Jo","Auntie Vi","Grandma Lou"],ly={bad:3,ok:3,great:3,low:3,high:3,busy:1.6,empty:1.6,gaps:1,hall:3,any:1,company:2,sconces:2,spots:2,chandelier:2,warm:2,dramatic:2,evening:2},cy=["bad","bad","ok","great"],hy=8,uy=2;function Ao(i){let t=i.seed>>>0,e=Hh[t%Hh.length],n=e==="nan"?ay:oy;return{kind:e,name:n[Math.floor(t/Hh.length)%n.length]}}function fy(i,t){let e=["any"],n=t.item,s=t.wing;if(!s)return e.push("hall"),i.hallPeople.length>=4&&e.push("busy"),e;n&&n.d&&e.push(cy[Math.max(0,n.stars)]),n?.people?.length>1&&e.push("company"),s.mood&&e.push(s.mood),s.fixture&&e.push(s.fixture);let r=s.items.filter(o=>o.d);return r.length>=2&&r.every(o=>o.stars<=1)&&e.push("low"),r.length>=2&&r.every(o=>o.stars===3)&&e.push("high"),s.people.length>=hy&&e.push("busy"),s.people.length<=uy&&e.push("empty"),s.items.length-r.length>=s.items.length/2&&e.push("gaps"),e}var dy=(i,t,e)=>i.replace(/\{name\}/g,t?t.p.name:"").replace(/\{room\}/g,e?e.x.name:"").replace(/\{by\}/g,t&&t.p.by||"");function py(i,t){let e=rd[Ao(t).kind],n=t.item,s=t.wing,r=[];for(let o of fy(i,t))for(let l of e[o]||[])l.includes("{by}")&&!(n&&n.p.by)||l.includes("{name}")&&!(n&&n.p.name)||r.push({key:o,text:dy(l,n,s),wt:ly[o]});return r}function od(i,t,e=Math.random){let n=py(i,t);if(!n.length)return"";let s=t.heard||(t.heard=[]),r=n.filter(a=>!s.includes(a.text));r.length||(s.length=0,r=n);let o=0;for(let a of r)o+=a.wt;let l=e()*o,c=r[r.length-1];for(let a of r)if(l-=a.wt,l<=0){c=a;break}return s.push(c.text),c.text}var wr=i=>i.map(t=>se(ot(t),Nn)),my=wr(["#414763","#9b4042","#3c6b56","#b08454","#315883","#7e5176","#a34e2b","#36777a"]),ad=wr(["#2a211b","#3a2a1c","#6b6258","#15110e","#7a5a34","#b9b2a6"]),gy=wr(["#e8c4a2","#d2a17c","#a8754f","#7a5236","#f0d2b6"]),xy=wr(["#2a2d36","#3a3f4a","#4a4238","#1f2430","#5a5f6a"]),yy=wr(["#d63745","#50a8ab","#e9ac33","#d1748e","#f7dbad"]),[Sr,ld,Vh]=wr(["#211c23","#fff1d5","#efb144"]),_y=se(ot("#1d1a18"),Nn),Ro=se(ot("#6a4a2c"),Nn),cd=(i,t,e,n=5)=>{let s=[];for(let r=0;r<n;r++){let o=r/(n-1),l=1-o;s.push([l*l*i[0]+2*l*o*t[0]+o*o*e[0],l*l*i[1]+2*l*o*t[1]+o*o*e[1],l*l*i[2]+2*l*o*t[2]+o*o*e[2]])}return s},Bl=new Map,vy=400,hd=(i,t)=>{let e=i.geo("shade"),n=e.verts;return yn(e,0,0,.003,[[0,Ee(.52)],[.2*t,Ee(.64)],[.42*t,Ee(1)]],12,1,.8,0),i.geo("clay"),{shadowAt:n,shadowEnd:e.verts}};function Wh(i,t){let e=Bl.get(t.seed);if(e){let C=i.geo("clay"),D=C.verts,{P:E,N:U,U:B,C:H,I:Y}=e;for(let Q=0;Q<E.length;Q++)C.P.push(E[Q]),C.N.push(U[Q]),C.C.push(H[Q]);for(let Q=0;Q<B.length;Q++)C.U.push(B[Q]);for(let Q=0;Q<Y.length;Q++)C.I.push(Y[Q]+D);t.height=e.height,(i.actors||=[]).push({who:t,sc:e.sc,kind:e.kind,bounds:e.bounds.map(Q=>Q+D),pos:E,norm:U,...hd(i,e.sc)});return}let n=Ln(t.seed),s=C=>C[Math.floor(n()*C.length)],{kind:r}=Ao(t),o=(r==="nan"?.86:.89)+n()*.16,l=.91+n()*.24,c=new zt().makeScale(o*l,o,o*l),a=i.geo("clay",c),h=a.verts,u=a.I.length,f=s(my),d=r==="nan"?ad[5]:s(ad),g=s(gy),y=s(xy),m=s(yy),p=r==="grump",_=r==="snob",M=r==="nan"||r==="gush",v=M?.58:_?.68:.82,b=M?.235:.2;a.lathe([[b-.012,v-.004],[b,v],[b+.004,v+.03],[.178,1.05],[.193,1.22],[.215,1.33],[.19,1.39],[.07,1.435]],12,{sz:.66,c:(C,D)=>se(f,.84+.16*Math.min(1,(D[1]-v)/.5))}),a.tube([[0,1.39,0],[0,1.55,0]],.056,8,g),_||M||r==="tired"?(a.ball([0,1.43,0],.16,.067,.129,10,4,m),a.tube([[.09,1.43,.074],[.097,1.32,.119],[.058,1.15,.135],[.092,1.03,.15]],.036,6,m),a.ball([.092,1.04,.15],.038,.018,.038,6,3,ld)):a.lathe([[.14,1.418],[.107,1.455],[.067,1.46]],10,{sz:.76,c:m});for(let C=0;C<4;C++)a.ball([0,.94+C*.118,C<2?-.126:-.138],.016,.016,.012,5,2,Vh);if(r==="naive"||r==="tired"){for(let C of[-1,1])a.tube([[C*.14,1.12,-.07],[C*.134,1.396,-.075],[C*.134,1.42,.01],[C*.12,1.26,.16]],.019,5,Ro);a.ball([0,1.145,.154],.16,.212,.105,9,6,m),a.ball([0,1.085,.233],.111,.074,.043,8,4,Ro),a.ball([0,1.105,.276],.016,.016,.009,5,2,Vh)}let w=[],x=[];for(let C of[-1,1])w.push(a.verts),a.ball([C*.09,.048,-.04],.065,.049,.134,8,4,r==="wit"?m:_y),a.tube([[C*.09,.062,0],[C*.09,.48,.006],[C*.094,.9,0]],D=>.061+.028*D,7,y);for(let C of[-1,1]){x.push(a.verts);let D=[C*.2,1.338,0],E=[C*.254,1.08,.015],U=[C*.244,.86,-.045];_&&(E=[C*.278,1.03,.124],U=[C*.044,.985,.166]),p&&(E=[C*.31,.98,-.17],U=[-C*.085,1.17+.038*C,-.184]),r==="gush"&&(E=[C*.29,1,-.16],U=[C*.042,1.32,-.196]),a.ball(D,.058,.058,.058,7,4,f),a.tube(cd(D,E,U,7),B=>.058-.014*B,7,B=>B>.79?se(f,.62):f),a.ball(U,.046,.056,.046,7,4,g),r==="nan"&&C===1&&(a.tube(cd([.24,.78,-.122],[.24,.97,-.05],[.24,.78,.042]),.012,4,Ro),a.ball([.242,.715,-.046],.062,.116,.14,8,5,Ro),a.ball([.303,.756,-.046],.012,.02,.02,6,3,Vh))}let S=a.verts,T=[0,1.61,-.012],R=_||r==="nan";a.ball(T,.127,.149,.133,12,8,g),a.ball([0,1.586,-.141],.022,.019,.024,7,4,se(g,.89));for(let C of[-1,1]){a.ball([C*.122,1.592,-.003],.02,.034,.024,6,4,g),a.ball([C*.049,1.612,-.134],.0115,.018,.01,6,4,Sr);let D=p?-.014:r==="wit"&&C>0?.014:0;if(a.tube([[C*.027,1.653+D,-.141],[C*.051,1.658,-.133],[C*.075,1.647,-.119]],.005,4,d),R){let E=Array.from({length:13},(U,B)=>[C*.051+.04*Math.cos(B*Math.PI/6),1.612+.036*Math.sin(B*Math.PI/6),-.153]);a.tube(E,.005,4,Sr),a.tube([[C*.09,1.612,-.153],[C*.13,1.62,-.02]],.005,4,Sr)}}R&&a.tube([[-.013,1.613,-.153],[.013,1.613,-.153]],.005,4,Sr);let I=p?-.009:_||r==="tired"?.004:.015;a.tube([[-.032,1.548+I,-.133],[0,1.548,-.135],[.032,1.548+I,-.133]],.005,5,Sr);let O=new zt().makeTranslation(...T).multiply(new zt().makeRotationX(.66));if(a.xf(c.clone().multiply(O)).ball([0,0,0],.14,.164,.148,12,6,d,-.17,1),a.xf(c),r==="nan"&&a.ball([0,1.73,.087],.085,.079,.082,9,5,d),r==="gush")for(let C of[-1,1])a.ball([C*.079,1.71,.089],.084,.086,.079,8,5,d);if(r==="wit")a.ball([0,1.678,-.009],.145,.14,.15,12,5,m,0),a.lathe([[.149,1.668],[.149,1.701],[.141,1.71]],12,{z:-.009,c:se(m,.75)}),a.ball([0,1.832,0],.046,.046,.046,8,4,ld);else if(_||p||r==="naive"){let C=_?Sr:p?Ro:m;a.ball([0,1.701,-.02],_?.19:.139,_?.018:.034,.2,12,4,C),a.lathe([[.147,1.691],[.151,1.733],[.122,_?1.82:1.775],[0,_?1.811:1.794]],12,{z:-.009,c:C}),_&&a.lathe([[.153,1.716],[.155,1.742]],12,{z:-.009,c:m})}else r==="tired"&&a.ball([0,1.524,.084],.121,.151,.075,10,6,d);t.height=o*(r==="wit"?1.88:1.81);let L=[h,...w,...x,S,a.verts];Bl.size>=vy&&Bl.clear();let A=Float32Array.from(a.P.slice(h*3)),N=Float32Array.from(a.N.slice(h*3));Bl.set(t.seed,{sc:o,kind:r,height:t.height,bounds:L.map(C=>C-h),P:A,N,U:Float32Array.from(a.U.slice(h*2)),C:Float32Array.from(a.C.slice(h*3)),I:Uint16Array.from(a.I.slice(u),C=>C-h)}),(i.actors||=[]).push({who:t,sc:o,kind:r,bounds:L,pos:A,norm:N,...hd(i,o)})}var zl=Math.PI/180,Xh=i=>Tn(2*Math.atan(Math.tan(39*zl)/i)/zl,46,80),ud={label:i=>[i.all.items.length>160?4096:2048,384,128,i.all.items.length,{}],plaque:i=>[2048,682,150,i.areas.reduce((t,e)=>t+e.bays.filter(n=>n.wing||n.link||n===e.rope).length,0),{}],title:i=>[2560,640,480,i.all.wings.length+Number(Uh(i)),{mask:!0}]},fd=22,Gl=class{constructor(t,e){this.canvas=t,this.pics=e,this.atlasInfo={rects:{}};let n=this.renderer=new vl({canvas:t,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"});n.setClearColor(1775380,1),this.scene=new kr,this.scene.matrixWorldAutoUpdate=!1,this.root=new En,this.root.matrixAutoUpdate=!1,this.marks=new En,this.groups=new Map,this.scene.add(this.root,this.marks),this.camera=new Sn(60,1,.1,170),this.camera.rotation.order="YXZ";let s=document.createElement("canvas");s.width=s.height=4;let{M:r,T:o,aniso:l,setShine:c}=Lf(n,vo(s,1));this.M=r,this.T=o,this.aniso=l,this.setShine=c,this.sheets={},this.byZone=new Map,this.zoneOn=new Map,this.zoneOf=new Map,this.overlays=new Map,this.hiTex=new Map,this.gen=0,this.stamp=0,this.size={w:1,h:1,dpr:1},this.quality={ratio:1,mirror:!0},this.fov0=60,this.dirty=!0,this.cullOn=!0,this.quad=this.unitQuad();let a=new Be(new Xr(.17,.235,48).rotateX(-Math.PI/2),new Zn({color:15918796,transparent:!0,opacity:0,depthWrite:!1}));a.renderOrder=5,a.visible=!1,a.matrixAutoUpdate=!1,this.ring=a,this.marks.add(a)}setAtlas(t,e){let n=this.M.paint.map;t.anisotropy=this.aniso,this.M.paint.map=t,this.M.paint.needsUpdate=!0,this.atlasInfo=e,n&&n!==t&&n.dispose(),this.dirty=!0}forget(){for(let t of this.hiTex.keys())this.dropHi(t)}dropHi(t){let{tex:e}=this.hiTex.get(t);this.hiTex.delete(t),e&&(e.dispose(),e.image.width=0)}get maxTex(){return this.renderer.capabilities.maxTextureSize||4096}unitQuad(){let t=new zn,e=mt([1,1,1],.93);return t.setAttribute("position",new ze([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setAttribute("uv",new ze([0,0,1,0,1,1,0,1],2)),t.setAttribute("color",new ze([...e,...e,1,1,1,1,1,1],3)),t.setIndex([0,1,2,0,2,3]),t}sizeSheets(t){for(let s of Object.keys(ud)){let[r,o,l,c,a]=ud[s](t),h=Math.floor(r/o),u=Math.max(1,Math.ceil(c/h))*l,f=this.sheets[s];if(f&&f.w===r&&f.h===u){f.clear();continue}f&&f.tex.dispose(),this.sheets[s]=new Cl(r,u,o,l,{aniso:this.aniso,...a})}let e=this.M,n=this.sheets;e.label.map!==n.label.tex&&(e.label.map=n.label.tex,e.label.needsUpdate=!0),e.plaque.map!==n.plaque.tex&&(e.plaque.map=n.plaque.tex,e.plaque.needsUpdate=!0),e.title.alphaMap!==n.title.tex&&(e.title.alphaMap=n.title.tex,e.title.needsUpdate=!0)}clear(){for(let t of this.byZone.values())for(let e of t)e.parent.remove(e),e.userData.twin||e.geometry.dispose();this.byZone.clear(),this.zoneOn.clear(),this.zoneOf.clear();for(let t of this.overlays.values())t.mesh&&(t.mesh.parent.remove(t.mesh),t.mesh.material.dispose());this.overlays.clear();for(let t of this.groups.values())this.root.remove(t.g);this.groups.clear(),this.gen++}build(t,e=t){let n=performance.now();this.clear(),this.visitors=new kl,this.sizeSheets(t);let s=Uh(t)?Zf(this.sheets.title):null,r=new Map;for(let c of t.areas){let a=c.frame,h={g:new En,real:new En,mirror:new En,over:new En};h.g.matrixAutoUpdate=!1,h.g.matrix.makeRotationY(a.rot).setPosition(a.x,a.y,a.z),h.mirror.scale.y=-1,h.mirror.visible=this.quality.mirror,h.g.add(h.real,h.mirror,h.over),this.root.add(h.g),this.groups.set(c.id,h);let u=(d,g=null)=>{let y=d==="hall"&&c.sub?"hall@"+c.id:d,m=r.get(y);return m||(r.set(y,m=new El(y)),m.area=c,m.wing=g||c.wings.find(p=>p.id===d)||null,m.fx=d.startsWith("fx:")),m};Bf(c,u,this.sheets);for(let d of c.wings)if(id(c,d,u(d.id,d),{sheets:this.sheets,giftLabels:s,atlas:this.atlasInfo,fx:g=>u("fx:"+g)}),c.deco!==d.id)for(let g of d.people)Wh(u(d.id,d),g);for(let d of c.hallPeople)Wh(u("hall"),d);let f=c.sub?"hall:"+c.id:"hall";c.centre&&Nl(u(c.deco===f||c.fx&&c.fx.slot==="centre"&&c.fx.room===f?"fx:centre":"hall"),new zt,c.centre.p,7)}let o=0,l=0;for(let[c,a]of r){let h=[],u=this.groups.get(a.area.id);for(let f of Object.keys(a.g)){let d=a.g[f];if(d.empty)continue;if(!this.M[f])throw new Error("no material for "+f);let g=d.build();o+=g.index.count/3;let y=new Be(g,this.M[f]);if(y.matrixAutoUpdate=!1,y.renderOrder=Ch[f].order||0,y.userData={zone:c,bucket:f},u.real.add(y),h.push(y),Ch[f].twin&&!a.notwin){let m=new Be(g,this.M[f]);m.matrixAutoUpdate=!1,m.userData={zone:c,bucket:f,twin:!0},u.mirror.add(m),h.push(m)}}this.visitors.actors.push(...sd(a,h)),l+=h.length,this.byZone.set(c,h),this.zoneOn.set(c,!0),this.zoneOf.set(c,{area:a.area,wing:a.wing,fx:a.fx,link:a.link})}return this.root0=t,this.setArea(e),this.built={ms:Math.round(performance.now()-n),tris:o,zones:r.size,meshes:l},this.dirty=!0,this.built}setArea(t){this.plan=t,this.root.matrix.copy(this.groups.get(t.id).g.matrix).invert(),this.scene.updateMatrixWorld(!0),this.dirty=!0}resize(t,e,n){this.size={w:t,h:e,dpr:n};let s=this.renderer;s.setPixelRatio(Math.min(n||1,2)*this.quality.ratio),s.setSize(t,e,!1),this.camera.aspect=t/e,this.fov0=Xh(t/e),this.camera.updateProjectionMatrix(),this.dirty=!0}setQuality(t){Object.assign(this.quality,t);for(let e of this.groups.values())e.mirror.visible=this.quality.mirror;this.setShine(this.quality.mirror?1:0),this.renderer.setPixelRatio(Math.min(this.size.dpr||1,2)*this.quality.ratio),this.renderer.setSize(this.size.w,this.size.h,!1),this.dirty=!0}place(t,e,n,s,r){let o=this.camera;o.position.set(t,lt.eye+(this.plan?this.plan.floorY(t,e):0),e),o.rotation.set(s,n,0),r&&Math.abs(o.fov-r)>1e-4&&(o.fov=r,o.updateProjectionMatrix()),this.eye={x:t,z:e,yaw:n,pitch:s},this.dirty=!0}setRing(t,e,n){let s=this.ring;s.visible=n>.01,s.visible&&(s.matrix.makeTranslation(t,.006+(this.plan?this.plan.floorY(t,e):0),e),s.updateMatrixWorld(!0),s.material.opacity=n),this.dirty=!0}cull(){let t=this.plan,e=this.eye;if(!t||!e)return;let n=new Map,s=new Map,r=new Map,[o,l]=Ve(t.entry.psi,e.x,e.z),c=Math.abs(o)<=Ft+.3,a=l>=t.R-.4,h=!t.sub&&c&&l>t.R+lt.vest-.5,u=t.sub||c||!a,f=!1,d=!0,g=this.camera,y=Math.tan(g.fov*zl/2),m=y*g.aspect,p=Math.cos(e.pitch)-y*Math.abs(Math.sin(e.pitch));if(!this.cullOn||p<=.05)f=!0;else{let _=Math.atan(m/p)+5*zl,M=[-_,_],v=(C,D)=>{let E=me(We(e.x,e.z,C[0],C[2])-e.yaw),U=me(We(e.x,e.z,D[0],D[2])-e.yaw-E),B=Math.min(E,E+U),H=Math.max(E,E+U),Y=(B+H)/2,Q=Math.round(Y/(Math.PI*2))*Math.PI*2;return[B-Q,H-Q]},b=(C,D)=>C[0]<=D[1]&&C[1]>=D[0],w=(C,D)=>[Math.max(C[0],D[0]),Math.min(C[1],D[1])],x=C=>C[0]>C[1],S=(C,D,E=t)=>{let U=Ut(C.psi,-Ft,0,D),B=Ut(C.psi,Ft,0,D);if(E===t)return v(U,B);let H=Wi(E,t,U[0],U[2]),Y=Wi(E,t,B[0],B[2]);return v([H[0],0,H[1]],[Y[0],0,Y[1]])},T=null,R=!1;for(let C of t.wings){let[D,E]=Ve(C.psi,e.x,e.z);if(Math.abs(D)<=C.hw+.1&&E>t.R-.4&&E<C.r1+.1){T=C,R=E>t.r0+.3;break}}s.set(t.id,!0);let I=M;if(T&&R){I=w(M,S(T,t.r0)),x(I)?s.set(t.id,!1):I=w(I,S(T,t.R));for(let C of t.wings)n.set(C.id,C===T||!x(I)&&b(I,S(C,t.R)))}else for(let C of t.wings)n.set(C.id,C===T||b(M,S(C,t.R)));!t.sub&&!a&&(d=!x(I)&&b(I,S(t.entry,t.R)));let O=(C,D,E,U,B)=>{if(!D||x(D))return[null,null];let[H,Y]=Ve(E.psi,e.x,e.z),Q=C===t&&Math.abs(H)<Ft+.3&&Y>t.R-.4?D:w(D,S(E,C.R,C));if(x(Q))return[null,null];let W=w(Q,S(B,U.R,U));return[Q,x(W)?null:W]},L=(C,D)=>{s.set(C.id,!!D);for(let E of C.wings)n.set(E.id,!!D&&b(D,S(E,C.R,C)))},A=t.sub?t.root:t,N=I;if(t.sub){let[C,D]=O(t,I,t.entry,A,t.via);r.set(t.id,!!C),L(A,D),N=D}for(let C of t.areas){if(C===t||C===A)continue;let[D,E]=O(A,N,C.via,C,C.entry);r.set(C.id,!!D),L(C,E)}}for(let[_,M]of this.byZone){let v=this.zoneOf.get(_),b=_==="exterior"?h:_==="door:garden"?h||u&&d&&s.get(v.area.id)!==!1:f||(v.link?r.get(v.link.id)!==!1:v.wing?n.get(v.wing.id)!==!1:v.fx&&v.area===t||s.get(v.area.id)!==!1);if(this.zoneOn.get(_)!==b){this.zoneOn.set(_,b);for(let w of M)w.visible=b}}}hi(t){let e=t.src,n=this.hiTex.get(e);return n||(n={tex:null,at:0},n.ready=this.pics.hi(t).then(s=>this.hiTex.get(e)!==n?(s.width=0,null):(n.tex=vo(s,this.aniso),n.tex)),n.ready.catch(()=>{this.hiTex.get(e)===n&&this.hiTex.delete(e)}),this.hiTex.set(e,n)),n.at=++this.stamp,n.ready}sharpen(t){let e=this.gen,n=new Map;for(let o of t)o.d&&n.size<fd&&n.set(o.id,o);for(let[o,l]of this.overlays)n.has(o)||(l.mesh&&(l.mesh.parent.remove(l.mesh),l.mesh.material.dispose(),this.dirty=!0),this.overlays.delete(o));let s=new Set([...n.values()].map(o=>o.src)),r=[...this.hiTex].filter(([o])=>!s.has(o)).sort((o,l)=>l[1].at-o[1].at);for(let[o]of r.slice(fd-s.size))this.dropHi(o);for(let[o,l]of n){if(this.overlays.has(o)){let a=this.hiTex.get(l.src);a&&(a.at=++this.stamp);continue}let c={mesh:null};this.overlays.set(o,c),this.hi(l).then(a=>{if(!a||this.gen!==e||this.overlays.get(o)!==c)return;let h=new Be(this.quad,new Zn({map:a,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));h.matrixAutoUpdate=!1,h.matrix.copy(zh(l)).multiply(new zt().makeTranslation(0,0,.0128)).multiply(new zt().makeScale(l.w,l.h,1)),this.groups.get(l.wing.area).over.add(h),h.updateMatrixWorld(!0),c.mesh=h,this.dirty=!0},()=>{this.overlays.get(o)===c&&this.overlays.delete(o)})}}render(){this.cull(),this.renderer.render(this.scene,this.camera),this.dirty=!1}stats(){let t=this.renderer.info;return{calls:t.render.calls,triangles:t.render.triangles,geometries:t.memory.geometries,textures:t.memory.textures,built:this.built,zones:[...this.zoneOn].filter(([,e])=>e).map(([e])=>e)}}};var Wn=Math.PI/180,$e=(i,t,e)=>Math.max(t,Math.min(e,i)),Hl=lt.archW/2,My=lt.spring,Mn={lo:-52*Wn,hi:72*Wn,zoom:3.4,turn:2.7},by=4.2,dd=3.6,Sy=.64,wy=3.4;function pd(i,t){let e=Math.max($e(2.6+.26*i,3,6),i/by),n=$e(i/2.5,.55,1)*$e(e/6,1,2),s=.42*n,r=.62*n;t=$e(t,0,Math.min(e,1.25*i/(s+r)));let o=s*(t+e)/2,l=r*e/2;o+l>i&&(e=(2*i-s*t)/(s+r),o=s*(t+e)/2,l=r*e/2);let c=Math.max(0,(i-o-l)/e);return{len:i,v0:t,vc:e,ta:s,td:r,tc:c,da:o,T:s+c+r}}function Ty(i,t){if(t<=0)return 0;if(t>=i.T)return i.len;if(t<i.ta){let n=t/i.ta;return i.v0*t+(i.vc-i.v0)*i.ta*(n*n*n-n*n*n*n/2)}if(t<i.ta+i.tc)return i.da+i.vc*(t-i.ta);let e=(i.T-t)/i.td;return i.len-i.vc*i.td*(e*e*e-e*e*e*e/2)}function qh(i,t){if(t<=0)return i.v0;if(t>=i.T)return 0;if(t<i.ta){let n=t/i.ta;return i.v0+(i.vc-i.v0)*n*n*(3-2*n)}if(t<i.ta+i.tc)return i.vc;let e=(i.T-t)/i.td;return i.vc*e*e*(3-2*e)}function Tr(i,t){let{pts:e,acc:n}=i;if(t<=0)return e[0];if(t>=i.len)return e[e.length-1];let s=0,r=n.length-1;for(;r-s>1;){let a=s+r>>1;n[a]<=t?s=a:r=a}let o=(t-n[s])/(n[r]-n[s]||1),l=e[s],c=e[r];return[l[0]+(c[0]-l[0])*o,l[1]+(c[1]-l[1])*o]}function md(i,t,e,n,s,r,o){let l=Math.max(1,Math.ceil(r/.008)),c=r/l,a=1/(n*n),h=2/n;for(let u=0;u<l;u++){let f=o?me(e-i):e-i;t+=(a*f-h*t)*c,t>s?t=s:t<-s&&(t=-s),i+=t*c}return[o?me(i):i,t]}var Vl=class{constructor(t,e={}){this.world=t,this.hooks=e,this.plan=null,this.el=null,this.x=0,this.z=0,this.yaw=0,this.pitch=0,this.zoom=1,this.zoomT=1,this.vy=0,this.vp=0,this.fling=!1,this.walk=null,this.hold=null,this.tele=null,this.ring={x:0,z:0,a:0,to:0,sx:NaN,sz:NaN,sa:-1},this.w=1,this.h=1,this.inset={top:0,bottom:0},this.ctx={where:"",wing:null,item:null,bay:null,canBack:!1,walking:!1},this.ptr=new Map,this.drag=null,this.pinch=null,this.hov=null,this.locked=!1,this.since=0,this.tick=0,this.last={x:NaN,z:NaN,yaw:NaN,pitch:NaN,fov:NaN},this._a={},this._aim={yaw:null,pitch:null,tau:.25,cap:Mn.turn}}say(t,...e){let n=this.hooks[t];return n?n(...e):void 0}setPlan(t,e=t){this.root=t,this.useArea(e),this.last.x=NaN,this.walk=null,this.hold=null,this.tele=null,this.fling=!1,this.ctx={where:"",wing:null,item:null,bay:null,canBack:!1,walking:!1}}useArea(t){this.plan=t,this.bayAt=new Map;for(let e of t.bays)this.bayAt.set(this.slot(e.psi),e)}switchTo(t){let e=this.plan,n=(a,h)=>Wi(e,t,a,h),s=a=>ff(e,t,a),r=e.frame.y-t.frame.y;[this.x,this.z]=n(this.x,this.z),this.yaw=s(this.yaw);let o=this.walk,l=this.hold,c=this.ring;if(o){if(o.path.pts=o.path.pts.map(a=>n(a[0],a[1])),o.end.yaw!=null&&(o.end.yaw=s(o.end.yaw)),o.point){let a=n(o.point[0],o.point[2]);o.point=[a[0],o.point[1]+r,a[1]]}o.lastYaw=s(o.lastYaw),o.item=null}if(l&&l.yaw!=null&&(l.yaw=s(l.yaw),l.bay=null),[c.x,c.z]=n(c.x,c.z),this.useArea(t),this.world.setArea(t),this.last.x=NaN,this.say("area",t),o&&o.next){let a=o.next;o.next=null,a()}}linkTo(t){let e=this.plan;return e===t?null:e.sub?e.entry:t.via}cross(t,e){let n=this.plan;if(!t||n===t){e();return}if(n.sub&&t.sub){this.cross(this.root,()=>this.cross(t,e));return}let s=this.linkTo(t),r=Ut(s.psi,0,0,n.R+s.link.own+.5);this.goTo(r[0],r[2],{yaw:s.psi,next:e})}toLink(t){let e=t.link.area,n=this.plan;this.cross(e,()=>{if(e.sub){let o=this.midSpot();this.goTo(o.x,o.z,{yaw:o.yaw});return}let s=n.via||e.entry,r=Ut(s.psi,0,0,e.R-2.6);this.goTo(r[0],r[2],{yaw:me(s.psi+Math.PI)})})}slot(t){let e=this.plan.N;return(Math.round(t/this.plan.step)%e+e)%e}resize(t,e){this.w=t,this.h=e,this.last.fov=NaN}tans(){let t=Math.tan(this.world.fov0*Wn/2)/this.zoom;return[t*this.w/this.h,t]}fovNow(){return 2*Math.atan(Math.tan(this.world.fov0*Wn/2)/this.zoom)/Wn}ray(t,e){let n=Math.sin(this.yaw),s=Math.cos(this.yaw),r=Math.sin(this.pitch),o=Math.cos(this.pitch),[l,c]=this.tans(),a=(2*t/this.w-1)*l,h=(1-2*e/this.h)*c,u=[-n*o+s*a+n*r*h,r+o*h,-s*o-n*a+s*r*h],f=Math.hypot(u[0],u[1],u[2]);return[u[0]/f,u[1]/f,u[2]/f]}stance(t){let e=Math.tan(this.world.fov0*Wn/2),n=e*this.w/this.h,s=$e((this.h-this.inset.top-this.inset.bottom)/this.h,.5,1);return gf(t,n*.94,e*s*.94)}pitchFor(t,e){let n=Math.tan(this.world.fov0*Wn/2);return Math.atan2(t.cy-lt.eye,e)-Math.atan((this.inset.bottom-this.inset.top)*n/this.h)}spaceAt(t,e,n={}){let s=this.plan,r=this.bayAt.get(this.slot(Math.atan2(-t,-e))),[o,l]=Ve(r.psi,t,e);if(n.bay=r,n.lx=o,n.d=l,n.floor=0,l<=s.R)return n.kind="hall",n.top=s.H+lt.corniceH,n;if(r.kind==="wall")return null;let c=Math.abs(o),a=r.wing;if(a&&l>s.r0)return c>a.hw||l>a.r1?null:(n.kind="room",n.top=lt.galH,n);let h=a?s.r0:r.kind==="entry"?s.R+lt.vest:r.kind==="rope"?s.R+wy:r.kind==="link"?s.R+r.link.own+.6:s.R+.4;return c>Hl||l>h?null:(n.kind="tunnel",n.floor=s.floorY(t,e),n.top=n.floor+My+Math.sqrt(Hl*Hl-o*o),n)}cast(t,e){let n=this._a,s=80;if(!this.spaceAt(t[0],t[2],n))return null;let r=0,o=n.kind,l=n.bay;for(let c=.1;;c+=.1){let a=Math.min(c,s),h=t[1]+e[1]*a,u=this.spaceAt(t[0]+e[0]*a,t[2]+e[2]*a,n);if(!u||h>u.top||h<=u.floor){let f=r,d=a;for(let _=0;_<9;_++){let M=(f+d)/2,v=this.spaceAt(t[0]+e[0]*M,t[2]+e[2]*M,n),b=t[1]+e[1]*M;v&&b<=v.top&&b>v.floor?(f=M,o=v.kind,l=v.bay):d=M}let g=t[0]+e[0]*d,y=t[1]+e[1]*d,m=t[2]+e[2]*d,p=this.spaceAt(g,m,n);return p&&y<=p.floor?{kind:"floor",t:d,x:g,y:p.floor,z:m,from:p.kind,bay:p.bay}:{kind:"wall",t:d,x:g,y,z:m,from:o,bay:l,roof:!!p&&y>p.top}}if(o=u.kind,l=u.bay,r=a,a>=s)break}return null}sees(t){let e=[this.x,this.z];return gr(this.plan,e,[t.pos[0]+t.nrm[0]*.15,t.pos[2]+t.nrm[2]*.15])>.999}pickItem(t,e,n){let s=this.plan,r=2*this.tans()[1]/this.h,o=null;for(let l of s.wings)for(let c of l.items){let a=c.nrm,h=(t[0]-c.pos[0])*a[0]+(t[2]-c.pos[2])*a[2];if(h<.25)continue;let u=e[0]*a[0]+e[2]*a[2];if(u>-.02)continue;let f=-h/u;if(f>70)continue;let d=t[0]+e[0]*f,g=t[1]+e[1]*f,y=t[2]+e[2]*f,m=(d-c.pos[0])*c.right[0]+(y-c.pos[2])*c.right[2],p=g-c.cy,_=Math.max(1e-4,n*r*f),M=_/Math.max(.25,-u),v=Math.max((Math.abs(m)-c.ow/2)/M,(Math.abs(p)-c.oh/2)/_,0);if(c.label&&(v=Math.min(v,Math.max((Math.abs(m-c.label.x)-xi.w/2)/M,(Math.abs(p-c.label.y)-xi.h/2)/_,0))),v>1||o&&(v>o.miss+1e-6||v>o.miss-1e-6&&f>o.t))continue;let b=$e(m,-c.ow/2,c.ow/2);gr(s,[t[0],t[2]],[c.pos[0]+c.right[0]*b+a[0]*.15,c.pos[2]+c.right[2]*b+a[2]*.15])<.999||(o={it:c,miss:v,t:f})}return o&&o.it}pickPerson(t,e,n){let s=this.plan,r=2*this.tans()[1]/this.h,o=e[0]*e[0]+e[2]*e[2];if(o<1e-4)return null;let l=null;for(let c of s.people){let a=((c.x-t[0])*e[0]+(c.z-t[2])*e[2])/o;if(a<.4||a>14||l&&a>l.t)continue;let h=t[1]+e[1]*a,u=t[0]+e[0]*a-c.x,f=t[2]+e[2]*a-c.z,d=Math.hypot(u,f);(h<.1||h>(c.height||1.85)||d>(c.hit||.24)+n*r*a)&&(!c.hitProp||d>1.1||!c.hitProp(t,e))||gr(s,[t[0],t[2]],[c.x,c.z])<.999||(l={who:c,t:a})}return l}deepIn(t){return Ve(t.psi,this.x,this.z)[1]>this.plan.r0+.2}pick(t,e,n=6){let s=[this.x,lt.eye+this.plan.floorY(this.x,this.z),this.z],r=this.ray(t,e),o=this.pickPerson(s,r,n);if(o)return{kind:"person",who:o.who};let l=this.pickItem(s,r,n);if(l)return{kind:"item",item:l};let c=this.cast(s,r);if(!c)return null;if(c.kind!=="floor"&&!c.roof&&c.t<5){let d=this.pickItem(s,r,46);if(d)return{kind:"item",item:d}}let a=this.plan,h=c.bay,u=h.wing,f=mr(a,this.x,this.z);if(h.kind==="link"&&(c.from==="tunnel"||c.from==="hall"&&c.kind!=="floor"&&!c.roof&&c.y<=a.H+.1)){let d=h.link.kind==="stairs"&&!a.sub;if(c.kind!=="floor"||d&&Ve(h.psi,c.x,c.z)[1]>a.R+lt.stairLand-.2||!Xi(a,c.x,c.z))return{kind:"link",bay:h}}if(c.kind==="floor"){if(h.kind==="rope"&&c.from==="tunnel")return{kind:"soon"};let d=c.x,g=c.z;if(!Xi(a,d,g)){let y=fs(a,d,g);if(Math.hypot(y[0]-d,y[1]-g)>1.7)return null;d=y[0],g=y[1]}for(let y of a.people){let m=d-y.x,p=g-y.z,_=Math.hypot(m,p),M=(y.space||.5)+.12;if(_>=M)continue;let v=Math.hypot(r[0],r[2])||1,b=_>.001?m/_:-r[0]/v,w=_>.001?p/_:-r[2]/v;d=y.x+b*(M+.04),g=y.z+w*(M+.04)}if(!Xi(a,d,g)){let y=fs(a,d,g);d=y[0],g=y[1]}return Math.hypot(d-this.x,g-this.z)<.25?null:{kind:"floor",x:d,z:g}}return c.from==="hall"?c.roof||c.y>a.H+.1?null:h.kind==="wing"?{kind:"room",wing:u}:h.kind==="rope"?{kind:"soon"}:h.kind==="entry"?{kind:"door"}:this.towards(c,r):c.from==="tunnel"?h.kind==="wing"?f===u.id&&this.deepIn(u)?{kind:"out",wing:u}:{kind:"room",wing:u}:h.kind==="rope"?{kind:"soon"}:h.kind==="entry"?{kind:"door"}:this.towards(c,r):f!==u.id||!this.deepIn(u)?{kind:"room",wing:u}:c.roof||c.y>lt.rail+.15?null:Ve(u.psi,c.x,c.z)[1]<a.r0+.3?{kind:"out",wing:u}:this.towards(c,r)}towards(t,e){let n=Math.hypot(e[0],e[2]);if(n<.2||t.t*n<2.1)return null;let s=this.plan,r=t.x-e[0]/n*1.5,o=t.z-e[2]/n*1.5;if(!Xi(s,r,o)){let l=fs(s,r,o);r=l[0],o=l[1]}return Math.hypot(r-this.x,o-this.z)<.5?null:{kind:"wall",x:r,z:o,look:[t.x,lt.eye+$e(t.y-lt.eye,-.25,.25),t.z]}}isAt(t){let e=this.x-t.pos[0],n=this.z-t.pos[2],s=e*t.nrm[0]+n*t.nrm[2],r=e*t.right[0]+n*t.right[2];return s>.3&&s<=this.stance(t).back+.5&&Math.abs(r)<Math.max(.5,t.ow*.3)&&Math.abs(me(We(this.x,this.z,t.pos[0],t.pos[2])-this.yaw))<.5}act(t){if(t)switch(t.kind){case"item":if(this.walk&&this.walk.item===t.item)return;if(!t.item.d){this.isAt(t.item)?this.say("empty",t.item):this.toItem(t.item);break}this.isAt(t.item)?this.say("quick",t.item):this.toItem(t.item);break;case"floor":this.goTo(t.x,t.z,{keep:!0,level:!0,ring:!0});break;case"wall":this.goTo(t.x,t.z,{point:t.look,ring:!0});break;case"room":this.toRoom(t.wing.id);break;case"out":this.toHall(t.wing);break;case"spot":this.goTo(t.x,t.z,{yaw:t.yaw});break;case"person":this.say("chat",t.who);break;case"soon":this.say("soon");break;case"door":this.toDoor();break;case"link":this.toLink(t.bay);break}}toItem(t){if(!t)return;if(t.wing&&t.wing.area!==this.plan.id){this.cross(ui(this.root,t.wing.area),()=>this.toItem(t));return}let e=this.stance(t);this.goTo(e.x,e.z,{item:t})}toRoom(t){let e=this.plan.wings.find(n=>n.id===t);if(e)this.goTo(e.enter.x,e.enter.z,{yaw:e.psi});else{let n=Mh(this.root,t);n&&this.cross(n,()=>this.toRoom(t))}}toHall(t){let e=this.plan,n=t||e.wings.find(r=>r.id===this.ctx.where);if(n){let r=Ut(n.psi,0,0,e.R-2.2);this.goTo(r[0],r[2],{yaw:me(n.psi+Math.PI)});return}let s=Ut(e.entry.psi,0,0,e.R*.45);this.goTo(s[0],s[2],{yaw:me(e.entry.psi+Math.PI)})}toRope(t){if(this.plan.sub){this.cross(this.root,()=>this.toRope(t));return}let e=this.plan;if(!e.rope)return;let n=Ut(e.rope.psi,0,0,Math.max(e.R-8.5,Math.min(e.R-3,(e.block||0)+1.1)));this.goTo(n[0],n[2],{yaw:e.rope.psi,pitch:.09,done:t})}viewSpot(){let t=this.plan,e=Ut(t.entry.psi,0,0,t.R*.6);return{x:e[0],z:e[2],yaw:me(t.entry.psi+Math.PI)}}midSpot(){let t=this.plan,e=Ut(t.entry.psi,0,0,Math.max(t.R*.22,(t.block||0)+1.1));return{x:e[0],z:e[2],yaw:me(t.entry.psi+Math.PI)}}walkIn(t,e){let n=this.plan,s=this.midSpot(),r=n.start;this.jump(r.x,r.z,r.yaw,t?.12:0),this.goTo(s.x,s.z,{yaw:s.yaw,done:e});let o=this.walk;if(!t||!o)return;let[l,,c]=Ut(n.entry.psi,0,0,n.R+lt.vest+t);this.x=l,this.z=c,o.path=bh([[l,c],...o.path.pts]),o.prof=pd(o.path.len,0),o.approach=t}skipApproach(){if(!this.walk?.approach)return;let t=this.plan.start;this.jump(t.x,t.z,t.yaw)}toDoor(t={}){if(this.plan.sub){this.cross(this.root,()=>this.toDoor(t));return}let e=this.plan,n=Ut(e.entry.psi,0,0,e.R+lt.vest-3.5);this.goTo(n[0],n[2],{yaw:e.entry.psi,brisk:!!t.brisk,done:()=>this.say("door")})}toView(){let t=this.viewSpot();this.goTo(t.x,t.z,{yaw:t.yaw})}tourStep(t){let e=this.plan.tour;if(!e.length)return;let n=this.walk&&this.walk.item||this.ctx.item,s=this.ctx.wing,r;n?r=e[(n.index+t+e.length)%e.length]:s?r=t>0?s.items[0]:s.items[s.items.length-1]:r=t>0?e[0]:e[e.length-1],this.toItem(r)}goTo(t,e,n={}){this.skipApproach();let s=this.plan;if(!Xi(s,t,e)){let g=fs(s,t,e);t=g[0],e=g[1]}let r=Math.hypot(t-this.x,e-this.z);this.zoomT=1,this.fling=!1,this.tele=null;let o={yaw:null,pitch:null};if(n.item){let g=n.item;o.yaw=g.yaw,o.pitch=this.pitchFor(g,Math.max(.5,(t-g.pos[0])*g.nrm[0]+(e-g.pos[2])*g.nrm[2]))}else n.point?(o.yaw=We(t,e,n.point[0],n.point[2]),o.pitch=$e(Math.atan2(n.point[1]-lt.eye-s.floorY(t,e),Math.hypot(n.point[0]-t,n.point[2]-e)),-.5,.6)):n.yaw!=null?(o.yaw=me(n.yaw),o.pitch=n.pitch||0):n.keep?o.pitch=n.level?0:null:o.pitch=0;let l=mr(s,t,e),c=s.wings.find(g=>g.id===l);if(c&&this.sharpenFor(c,t,e),r<.2){this.walk=null,this.ringTo(0,0,0),this.hold={yaw:o.yaw,pitch:o.pitch,tau:.22,cap:Mn.turn},n.done&&n.done();return}let a=mf(s,[this.x,this.z],[t,e]);if(!a){this.fadeTo(t,e,o.yaw==null?this.yaw:o.yaw,o.pitch==null?0:o.pitch,n.done);return}let h=bh(a,s),u=0,f=this.walk;if(f&&f.t>0){let g=qh(f.prof,f.t),y=Tr(f.path,f.s),m=Tr(f.path,Math.min(f.path.len,f.s+.3)),p=Tr(h,Math.min(h.len,.3)),_=Math.hypot(m[0]-y[0],m[1]-y[1])||1,M=Math.hypot(p[0]-this.x,p[1]-this.z)||1;u=Math.max(0,g*((m[0]-y[0])*(p[0]-this.x)+(m[1]-y[1])*(p[1]-this.z))/(_*M))}let d=this.walk={path:h,prof:pd(h.len,u),t:0,s:0,n:0,foot:0,item:n.item||null,point:n.point||null,keep:!!n.keep&&a.length===2,end:o,user:!1,done:n.done||null,seen:!1,lastYaw:this.yaw,straight:a.length===2,rate:n.brisk?2.2:1,next:n.next||null};if(n.keep&&!d.keep&&(o.yaw=null),this.hold=null,!d.keep){let g=this.aimNow();g&&g.yaw!=null&&(d.t=-$e((Math.abs(me(g.yaw-this.yaw))-.6)*.2,0,.5))}n.ring?this.ringTo(t,e,.9):this.ringTo(0,0,0),this.say("used","walk")}fadeTo(t,e,n,s,r){this.walk=null,this.hold=null,this.ringTo(0,0,0),this.tele={t:.17,x:t,z:e,yaw:n,pitch:s,done:r},this.say("fade",!0)}jump(t,e,n,s=0){let r=this.plan;if(!Xi(r,t,e)){let o=fs(r,t,e);t=o[0],e=o[1]}this.x=t,this.z=e,this.yaw=me(n),this.pitch=$e(s,Mn.lo,Mn.hi),this.walk=null,this.hold=null,this.tele=null,this.fling=!1,this.vy=this.vp=0,this.zoom=this.zoomT=1,this.ringTo(0,0,0),this.refresh(!0)}paceSpot(t){let e=this.plan,n=-Math.sin(this.yaw)*t,s=-Math.cos(this.yaw)*t,r=[this.x,this.z],o=h=>{let u=[this.x+n*h,this.z+s*h];if(!po(e,r,u,.3))return!1;for(let f of e.people)if((f.x-u[0])*(f.x-u[0])+(f.z-u[1])*(f.z-u[1])<((f.space||.5)+.05)**2)return!1;return!0},l=2.2,c=l;if(!o(c)){let h=0,u=l;for(let f=0;f<6;f++){let d=(h+u)/2;o(d)?h=d:u=d}c=h}if(c>=.35)return[this.x+n*c,this.z+s*c];let a=fs(e,this.x+n*1.6,this.z+s*1.6);return Math.hypot(a[0]-this.x,a[1]-this.z)>.5&&po(e,r,[a[0],a[1]],.3)?[a[0],a[1]]:null}stepBack(){let t=this.paceSpot(-1);return t&&this.goTo(t[0],t[1],{keep:!0}),!!t}stepOn(){let t=this.paceSpot(1);return t&&this.goTo(t[0],t[1],{keep:!0,level:!0}),!!t}turn(t,e=!1){let n=this.hold&&this.hold.yaw!=null?this.hold.yaw:this.yaw;this.walk&&(this.walk.user=!0),this.fling=!1,this.hold={yaw:me(n+t),pitch:Math.abs(t)>2?0:null,tau:e?.12:.2,cap:e?5:4},this.say("used","look")}faceBay(t){let e=this.plan,n=h=>Ut(h.psi,0,0,e.R),s=h=>{let u=n(h);return We(this.x,this.z,u[0],u[2])},r=h=>{let u=n(h);return Math.hypot(u[0]-this.x,u[2]-this.z)<1.2},o=this.hold&&this.hold.bay||!this.walk&&this.ctx.bay||null,l=o&&!r(o)?s(o):this.hold&&this.hold.yaw!=null?this.hold.yaw:this.yaw,c=null,a=1/0;for(let h of e.bays){if(h.kind==="niche"||h.kind==="wall"||h===o||r(h))continue;let u=me(s(h)-l)*t;u<.03&&(u+=Math.PI*2),u<a&&(a=u,c=h)}c&&(this.walk&&(this.walk.user=!0),this.fling=!1,this.zoomT=1,this.hold={yaw:s(c),pitch:0,tau:.2,cap:4,bay:c},this.say("used","look"))}aimNow(){if(this.hold)return this.hold;let t=this.walk;if(!t||t.user)return null;let e=this._aim,n=t.path.len-t.s;if(e.cap=Mn.turn,t.item){let s=t.item,r=s.pos[0]-this.x,o=s.pos[2]-this.z;return((this.tick&3)===0||n<2.4)&&(t.seen=-(r*s.nrm[0]+o*s.nrm[2])>.3&&(n<2.4||this.sees(s))),t.seen?(e.yaw=We(this.x,this.z,s.pos[0],s.pos[2]),e.pitch=this.pitchFor(s,Math.hypot(r,o)),e.tau=.24):(e.yaw=this.ahead(t),e.pitch=0,e.tau=.26),e}if(t.keep)return e.yaw=null,e.pitch=t.end.pitch,e.tau=.35,e;if(t.point&&n>6)return e.yaw=this.ahead(t),e.pitch=0,e.tau=.28,e;if(t.point)return e.yaw=We(this.x,this.z,t.point[0],t.point[2]),e.pitch=$e(Math.atan2(t.point[1]-lt.eye-this.plan.floorY(this.x,this.z),Math.hypot(t.point[0]-this.x,t.point[2]-this.z)),-.5,.6),e.tau=.3,e;if(e.yaw=t.end.yaw!=null&&n<Math.min(1.8,.45*t.path.len)?t.end.yaw:this.ahead(t),e.pitch=t.end.pitch==null?0:t.end.pitch,e.tau=.28,n>1){let s=this.plan,r=Tr(t.path,Math.min(t.path.len,t.s+2.2)),o=s.floorY(r[0],r[1])-s.floorY(this.x,this.z);o&&(e.pitch=$e(Math.atan2(o,2.2)*.75,-.4,.4))}return e}ahead(t){if(t.path.len-t.s>.35){let e=Tr(t.path,Math.min(t.path.len,t.s+1.4+.22*Math.max(0,qh(t.prof,t.t)-6)));t.lastYaw=We(this.x,this.z,e[0],e[1])}return t.lastYaw}arrive(){let t=this.walk;if(this.walk=null,this.ring.to=0,!t.user){let e=t.end.yaw!=null?t.end.yaw:t.keep?null:t.lastYaw;this.hold={yaw:e,pitch:t.end.pitch,tau:.22,cap:Mn.turn}}this.refresh(!0),t.done&&t.done()}update(t){if(!this.plan)return!1;t=Math.min(Math.max(t,0),.1),this.tick++;let e=!1;if(this.tele){e=!0;let a=this.tele;a.t-=t,a.t<=0&&(this.jump(a.x,a.z,a.yaw,a.pitch),this.say("fade",!1),a.done&&a.done())}let n=this.walk;if(n&&(e=!0,n.t+=t*(n.rate||1),n.t>0)){let a=Math.min(n.path.len,Ty(n.prof,n.t)),h=Tr(n.path,a),u=qh(n.prof,n.t);this.x=h[0],this.z=h[1],n.s=a,n.foot+=Math.min(u,dd)*t*(n.rate||1);let f=Math.floor(n.foot/Sy);f!==n.n&&(n.n=f,this.say("step",Math.min(u,dd),this.floorAt(h[0],h[1])));for(let d of this.plan.links){let[g,y]=Ve(d.psi,this.x,this.z);if(Math.abs(g)<Hl+.4&&y>this.plan.R+d.link.own+.3){this.switchTo(d.link.area);break}}this.walk===n&&n.t>=n.prof.T&&this.arrive()}let s=this.drag&&this.drag.moved?null:this.aimNow();if(s){e=!0;let a=!this.walk;s.yaw!=null?([this.yaw,this.vy]=md(this.yaw,this.vy,s.yaw,s.tau,s.cap,t,!0),(Math.abs(me(s.yaw-this.yaw))>.002||Math.abs(this.vy)>.01)&&(a=!1)):this.vy=0,s.pitch!=null?([this.pitch,this.vp]=md(this.pitch,this.vp,s.pitch,s.tau,s.cap,t,!1),(Math.abs(s.pitch-this.pitch)>.002||Math.abs(this.vp)>.01)&&(a=!1)):this.vp=0,a&&this.hold===s&&(s.yaw!=null&&(this.yaw=me(s.yaw)),s.pitch!=null&&(this.pitch=s.pitch),this.hold=null,this.vy=this.vp=0,this.refresh(!0))}else if(this.fling){e=!0,this.yaw=me(this.yaw+this.vy*t),this.pitch+=this.vp*t;let a=Math.exp(-t/.28);this.vy*=a,this.vp*=a,Math.hypot(this.vy,this.vp)<.03&&(this.fling=!1,this.vy=this.vp=0)}this.pitch=$e(this.pitch,Mn.lo,Mn.hi),Math.abs(this.zoomT-this.zoom)>.001?(e=!0,this.zoom+=(this.zoomT-this.zoom)*(1-Math.exp(-t/.1))):this.zoom=this.zoomT;let r=this.hov;if(r&&!this.drag&&!this.locked&&(r.dirty||e)){r.dirty=!1;let a=this.pick(r.x,r.y,4);this.walk||(a&&(a.kind==="floor"||a.kind==="wall"||a.kind==="spot")?this.ringTo(a.x,a.z,.5):this.ring.to=0),this.el&&(this.el.style.cursor=a?"pointer":"grab")}let o=this.ring;Math.abs(o.to-o.a)>.004?(o.a+=(o.to-o.a)*(1-Math.exp(-t/.1)),e=!0):o.a=o.to,(o.sx!==o.x||o.sz!==o.z||o.sa!==o.a)&&(this.world.setRing(o.x,o.z,o.a),o.sx=o.x,o.sz=o.z,o.sa=o.a);let l=this.last,c=this.fovNow();return(l.x!==this.x||l.z!==this.z||l.yaw!==this.yaw||l.pitch!==this.pitch||l.fov!==c)&&(this.world.place(this.x,this.z,this.yaw,this.pitch,c),l.x=this.x,l.z=this.z,l.yaw=this.yaw,l.pitch=this.pitch,l.fov=c,this.stale=!0),this.since+=t,this.stale&&this.since>.15&&this.refresh(!1),e||!!this.drag}floorAt(t,e){let n=this.spaceAt(t,e,this._a);return n&&n.kind==="room"?"oak":"stone"}ringTo(t,e,n){let s=this.ring;n>0&&(s.x=t,s.z=e),s.to=n}faced(t){let e=null,n=1/0;for(let s of t.items){let r=this.x-s.pos[0],o=this.z-s.pos[2],l=r*s.nrm[0]+o*s.nrm[2],c=r*s.right[0]+o*s.right[2];if(l<.6||l>s.maxBack+2.4||Math.abs(c)>s.ow/2+1.1)continue;let a=Math.abs(me(We(this.x,this.z,s.pos[0],s.pos[2])-this.yaw));if(a>30*Wn)continue;let h=a+.08*Math.abs(c)+.03*l-(s===this.ctx.item?.12:0);h<n&&(n=h,e=s)}return e}facedBay(t){let e=this.plan;if(t==="entry"&&Math.abs(me(this.yaw-e.entry.psi))<60*Wn)return e.entry;if(t.startsWith("link:")){let r=e.links.find(o=>"link:"+o.link.to===t);return r&&Math.abs(me(this.yaw-r.psi))<75*Wn?r:null}let n=null,s=Math.max(24*Wn,.55*e.step);for(let r of e.bays){if(r.kind==="niche"||r.kind==="wall"||Ve(r.psi,this.x,this.z)[1]>e.R-.3)continue;let o=Ut(r.psi,0,0,e.R),l=Math.abs(me(We(this.x,this.z,o[0],o[2])-this.yaw));l<s&&(s=l,n=r)}return n}refresh(t){let e=this.plan,n=this.ctx,s=this.walk;this.since=0,this.stale=!1;let r=mr(e,this.x,this.z),o=e.wings.find(u=>u.id===r)||null,l=null,c=null,a=n.canBack;s?s.item&&s.item.wing===o&&Math.hypot(s.item.pos[0]-this.x,s.item.pos[2]-this.z)<3.6&&(l=s.item):(o?l=this.faced(o):c=this.facedBay(r),a=!!this.paceSpot(-1));let h=!!s;n.where!==r&&(o&&this.sharpenFor(o,this.x,this.z),this.say("enter",r,o,n.where)),(t||n.where!==r||n.item!==l||n.bay!==c||n.canBack!==a||n.walking!==h)&&(this.ctx={where:r,wing:o,item:l,bay:c,canBack:a,walking:h,area:e},this.say("ctx",this.ctx))}sharpenFor(t,e,n){let s=r=>(r.pos[0]-e)*(r.pos[0]-e)+(r.pos[2]-n)*(r.pos[2]-n);this.world.sharpen(t.items.filter(r=>r.d).sort((r,o)=>s(r)-s(o)))}bookmark(){let t=this.plan,e=this.ctx,n={yaw:this.yaw,pitch:this.pitch,area:t.id},s=t.wings.find(r=>r.id===e.where);if(e.item&&this.isAt(e.item)&&(n.item=e.item.id),s){let[r,o]=Ve(s.psi,this.x,this.z);n.room=s.id,n.lx=r,n.d=o-t.r0,n.rel=me(this.yaw-s.psi)}else{let r=this.bayAt.get(this.slot(Math.atan2(-this.x,-this.z))),[o,l]=Ve(r.psi,this.x,this.z);n.bay=r.kind==="entry"?"entry":r.kind==="rope"?"rope":r.kind==="link"?"link:"+r.link.to:r.i,n.lx=o/t.R,n.d=l/t.R,n.rel=me(this.yaw-r.psi),(e.where==="entry"||l>t.R)&&(n.vest=l-t.R,n.lx=o)}return n}restore(t){let e=this.root,n=t&&t.item&&e.all.items.find(h=>h.id===t.item),s=n&&ui(e,n.wing.area)||t&&t.room&&Mh(e,t.room)||t&&t.area&&!t.room&&ui(e,t.area)||e;s!==this.plan&&(this.useArea(s),this.world.setArea(s),this.say("area",s));let r=s.start.x,o=s.start.z,l=s.start.yaw,c=t?t.pitch:0,a=t&&t.room&&s.wings.find(h=>h.id===t.room);if(n){let h=this.stance(n);r=h.x,o=h.z,l=n.yaw,c=this.pitchFor(n,h.back)}else if(a){let h=Ut(a.psi,t.lx,0,s.r0+Math.min(t.d,a.L-.8));r=h[0],o=h[2],l=a.psi+t.rel}else if(t&&t.bay!=null){let h=(t.bay==="entry"?s.entry:t.bay==="rope"?s.rope:typeof t.bay=="string"?s.links.find(f=>"link:"+f.link.to===t.bay):s.bays[Math.min(t.bay,s.bays.length-1)])||s.entry,u=t.vest!=null?Ut(h.psi,t.lx,0,s.R+t.vest):Ut(h.psi,t.lx*s.R,0,t.d*s.R);r=u[0],o=u[2],l=h.psi+t.rel}this.jump(r,o,l,c)}attach(t){this.el=t,t.addEventListener("pointerdown",e=>this.down(e)),t.addEventListener("pointermove",e=>this.move(e)),t.addEventListener("pointerup",e=>this.up(e,!1)),t.addEventListener("pointercancel",e=>this.up(e,!0)),t.addEventListener("pointerleave",e=>{e.pointerType==="mouse"&&!this.drag&&(this.hov=null,this.walk||(this.ring.to=0))}),t.addEventListener("wheel",e=>this.wheel(e),{passive:!1}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.style.cursor="grab"}grab(){this.walk&&(this.walk.user=!0),this.hold=null,this.fling=!1,this.vy=this.vp=0,this.say("used","look")}down(t){if(!(this.locked||t.pointerType==="mouse"&&t.button!==0)){try{this.el.setPointerCapture(t.pointerId)}catch{}if(this.ptr.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.fling&&(this.fling=!1,this.vy=this.vp=0),this.ptr.size===1)this.drag={id:t.pointerId,x0:t.clientX,y0:t.clientY,t0:t.timeStamp,moved:!1,touch:t.pointerType!=="mouse",trail:[]},this.drag.touch||(this.el.style.cursor="grabbing");else if(this.ptr.size===2){let[e,n]=[...this.ptr.values()];this.pinch={d0:Math.hypot(e.x-n.x,e.y-n.y)||1,z0:this.zoom,mx:(e.x+n.x)/2,my:(e.y+n.y)/2},this.drag&&(this.drag.moved=!0),this.grab()}}}move(t){let e=this.ptr.get(t.pointerId);if(!e){t.pointerType==="mouse"&&(this.hov={x:t.clientX,y:t.clientY,dirty:!0});return}let n=t.clientX-e.x,s=t.clientY-e.y;e.x=t.clientX,e.y=t.clientY;let r=2*this.tans()[1]/this.h;if(this.pinch&&this.ptr.size>=2){let[c,a]=[...this.ptr.values()],h=this.pinch,u=(c.x+a.x)/2,f=(c.y+a.y)/2;this.yaw=me(this.yaw+(u-h.mx)*r),this.pitch=$e(this.pitch+(f-h.my)*r,Mn.lo,Mn.hi),h.mx=u,h.my=f,this.zoomAbout(u,f,$e(h.z0*Math.hypot(c.x-a.x,c.y-a.y)/h.d0,1,Mn.zoom));return}let o=this.drag;if(!o||o.id!==t.pointerId)return;if(!o.moved){if(Math.hypot(t.clientX-o.x0,t.clientY-o.y0)<(o.touch?9:5))return;o.moved=!0,this.grab()}let l=o.touch&&this.w<this.h?1.35:1;for(this.yaw=me(this.yaw+n*r*l),this.pitch=$e(this.pitch+s*r,Mn.lo,Mn.hi),o.trail.push([t.timeStamp,n*r*l,s*r]);o.trail.length>12;)o.trail.shift()}up(t,e){if(!this.ptr.has(t.pointerId))return;this.ptr.delete(t.pointerId);try{this.el.releasePointerCapture(t.pointerId)}catch{}if(this.pinch){if(this.ptr.size<2){this.pinch=null;let h=[...this.ptr.entries()][0];this.drag=h?{id:h[0],x0:h[1].x,y0:h[1].y,t0:t.timeStamp,moved:!0,touch:!0,trail:[]}:null}return}let n=this.drag;if(!n||n.id!==t.pointerId||(this.drag=null,n.touch||(this.el.style.cursor="grab"),e))return;if(!n.moved){t.timeStamp-n.t0<700&&this.tap(t.clientX,t.clientY,n.touch);return}let s=0,r=0,o=t.timeStamp;for(let[h,u,f]of n.trail)t.timeStamp-h<90&&(s+=u,r+=f,o=Math.min(o,h));let l=Math.max(.03,(t.timeStamp-o)/1e3+.016),c=s/l,a=r/l;Math.hypot(c,a)>.25&&(this.vy=$e(c,-5,5),this.vp=$e(a,-5,5),this.fling=!0)}zoomAbout(t,e,n){let[s,r]=this.tans(),o=2*t/this.w-1,l=1-2*e/this.h;this.zoom=this.zoomT=n;let[c,a]=this.tans();this.yaw=me(this.yaw-(Math.atan(o*s)-Math.atan(o*c))),this.pitch=$e(this.pitch+(Math.atan(l*r)-Math.atan(l*a)),Mn.lo,Mn.hi)}wheel(t){if(t.preventDefault(),this.locked)return;let e=$e(this.zoomT*Math.exp(-t.deltaY*(t.ctrlKey?.01:.0016)),1,Mn.zoom);e!==this.zoom&&(this.grab(),this.zoomAbout(t.clientX,t.clientY,e))}tap(t,e,n){this.locked||this.say("tap")===!0||this.act(this.pick(t,e,n?16:5))}key(t){if(this.locked||t.metaKey||t.ctrlKey||t.altKey)return!1;switch(t.key){case"ArrowUp":case"w":case"W":return this.stepOn(),!0;case"ArrowDown":case"s":case"S":return this.stepBack(),!0;case"ArrowLeft":case"a":case"A":return this.turn(30*Wn,!0),!0;case"ArrowRight":case"d":case"D":return this.turn(-30*Wn,!0),!0}return!1}};var Ey="http://www.w3.org/2000/svg",Wl="#e6dcc4",gd=["#2b2623","#8a5a2c","#c3c7cd","#d9a520"],Qn=lt.archW/2,be=i=>String(i).split(/\s+/).filter(Boolean).map(t=>"h3-"+t).join(" ");function Jt(i,t,...e){let n=document.createElement(i);t&&(n.className=be(t));for(let s of e)s!=null&&n.append(s);return n}function an(i,t,...e){let n=Jt("button",i,...e);return n.type="button",t&&n.setAttribute("aria-label",t),n}function On(i,t){let e=document.createElementNS(Ey,i);for(let n in t)e.setAttribute(n,n==="class"?be(t[n]):t[n]);return e}var Ay={back:["M15 5l-7 7 7 7"],next:["M9 5l7 7-7 7"],close:["M6 6l12 12M18 6L6 18"],more:["M7 14.5l5-5 5 5"],map:["M9 4.5L3.5 6.5v13L9 17.5l6 2 5.5-2v-13L15 6.5l-6-2z","M9 4.5v13M15 6.5v13"],sndOn:["M4 9.5v5h3.2l4.8 4v-13l-4.8 4H4z","M15.6 9.2a4 4 0 010 5.6M18.2 6.6a7.6 7.6 0 010 10.8"],sndOff:["M4 9.5v5h3.2l4.8 4v-13l-4.8 4H4z","M16.2 9.6l4.8 4.8M21 9.6l-4.8 4.8"],arch:["M6.5 20V11a5.5 5.5 0 0111 0v9"],person:["M12 4.5a3.2 3.2 0 110 6.4 3.2 3.2 0 010-6.4z","M5.5 20v-1.5a6.5 6.5 0 0113 0V20"],book:["M12 6Q6 3 2.5 5v14Q7 17 12 20Q17 17 21.5 19V5Q16 3 12 6v14"],zoom:["M10.5 4a6.5 6.5 0 110 13 6.5 6.5 0 010-13z","M15.5 15.5L21 21M8 10.5h5M10.5 8v5"]};function Un(i,t){let e=On("svg",{viewBox:"0 0 24 24",class:"ic"+(t?" "+t:""),"aria-hidden":"true"});for(let n of Ay[i])e.append(On("path",{d:n}));return e}var Ry=i=>(i.first?i.when:i.who||i.when)||"",Cy=i=>new Date(i).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),xd=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},Iy=()=>{try{return window.matchMedia("(pointer: coarse)").matches}catch{return!0}},Xl=class{constructor(t,e){this.root=t,this.app=e,this.plan=null,this.ctx=null,this.open="",this.quick=null,this.hintOn=!1,this.tt=0,this.ht=0,this.capKey="",this.make()}make(){let{nav:t}=this.app,e=()=>this.app.sound.tick(),n=(o,l,c)=>(o.addEventListener("click",a=>{a.stopPropagation(),c||e(),l(a)}),o);this.veil=Jt("div","veil"),this.backTxt=Jt("b","","Leave hall"),this.backBtn=n(an("leave","Leave hall",Un("back"),this.backTxt),()=>this.goBack()),this.top=Jt("div","top",this.backBtn),this.visN=Jt("b","","0"),this.visT=Jt("span","","visitors"),this.vis=n(an("vis","",Un("person"),this.visN,this.visT),()=>this.visInfo()),this.vis.setAttribute("aria-expanded","false"),this.visCard=Jt("div","visinfo"),this.visCard.setAttribute("role","status"),this.top.append(this.vis,this.visCard),this.toastEl=Jt("div","toast"),this.toastEl.setAttribute("role","status"),this.hint=Jt("div","hint","Drag to look around. "+(Iy()?"Tap":"Click")+" where you want to go."),this.capTitle=Jt("b"),this.capMore=Un("more","more"),this.capMid=n(an("mid","",Jt("span","txt",this.capTitle),this.capMore),()=>this.capTap()),this.capGo=n(an("go","","Go in"),()=>{let o=this.ctx&&this.ctx.bay;o&&o.wing?t.toRoom(o.wing.id):o&&o.kind==="link"&&t.toLink(o)}),this.capPrev=n(an("arrow","Previous",Un("back")),()=>this.capStep(-1)),this.capNext=n(an("arrow","Next",Un("next")),()=>this.capStep(1)),this.cap=Jt("div","cap",this.capPrev,this.capMid,this.capGo,this.capNext),this.place=n(an("place","Exhibits",Un("map"),Jt("b","","Exhibits")),()=>this.show("rooms")),this.unread=Jt("span","unread"),this.book=n(an("book","Guest book",Un("book"),Jt("b","","Guest book"),this.unread),()=>this.readBook()),this.foot=Jt("div","foot",this.cap,Jt("div","low",this.place,this.book)),this.guestName=Jt("b");let s=n(an("read","",Jt("span","stamp",Un("book")),Jt("span","",this.guestName,Jt("small","","Read guest book")),Un("next")),()=>this.readBook(this.focused.guest.index));this.link=Jt("div","guest",s,n(an("ib","Close guest link",Un("close")),()=>this.closeGuest())),this.link.hidden=!0,this.qBody=Jt("div","qbody"),this.qv=Jt("div","quick",n(an("x","Close",Un("close")),()=>this.closeQuick()),this.qBody),this.scrim=Jt("div","scrim"),this.scrim.addEventListener("click",()=>{this.open&&this.hide()});let r=(o,l)=>{let c=Jt("div","body"),a=n(an("x","Close",Un("close")),()=>this.hide()),h=Jt("div","sheet "+o,Jt("header","",Jt("h2","",l),a),c);return h.setAttribute("role","dialog"),h.setAttribute("aria-label",l),{s:h,body:c,x:a}};this.rooms=r("rooms","Exhibits"),this.rooms.body.classList.add("scroll"),this.bubName=Jt("b"),this.bubText=Jt("span"),this.bub=Jt("div","bub",this.bubName,this.bubText),this.bub.setAttribute("role","status"),this.talker=null,this.root.append(this.veil,this.top,this.toastEl,this.hint,this.bub,this.foot,this.link,this.qv,this.scrim,this.rooms.s)}guest(){return this.app.visit||null}hallName(){let t=this.guest();return t?t.hall:"Your hall"}setPlan(t){this.plan=t,this.capKey="",this.hush(),this.quick&&this.closeQuick(!1)}syncBook(t,e){this.focused&&this.focused!==t&&this.closeGuest(),this.book.hidden=!this.app.guestBook,this.unread.hidden=!e,this.unread.textContent=e||"",this.book.setAttribute("aria-label","Guest book"+(e?", "+e+" unread":""));let n=this.plan,s=n.all.people.filter(r=>!n.deco||!r.wing||r.wing.id!==n.deco).length;this.visN.textContent=s.toLocaleString("en-US"),this.visT.textContent=s===1?"visitor":"visitors",this.vis.setAttribute("aria-label",s+(s===1?" visitor":" visitors")+(this.guest()?" in this museum":" in your museum"))}area(){this.capKey="",this.hush(),this.closeGuest(),this.quick&&this.closeQuick(!1)}toast(t){let e=this.toastEl;e.textContent=t,e.classList.add(be("on")),clearTimeout(this.tt),this.tt=setTimeout(()=>e.classList.remove(be("on")),2e3)}visInfo(t=!this.visCard.classList.contains(be("on"))){let e=this.visCard;if(t){let n=this.app.visits||{},s=n.perDrop||10,r=n.capH||24;e.replaceChildren(Jt("b","","Visitors")),this.guest()||e.append(Jt("p","","Every "+s+" visitors leave you a paint drop."),Jt("p","","They keep coming while you're away, up to "+r+" hours' worth.")),e.append(Jt("p","","More paintings, better frames and nicer decorated rooms bring more people.")),this.hush(),this.quick&&this.closeQuick(!1),this.hintStop(),clearTimeout(this.vt),this.vt=setTimeout(()=>this.visInfo(!1),9e3)}else clearTimeout(this.vt);e.classList.toggle(be("on"),t),this.vis.setAttribute("aria-expanded",t?"true":"false")}readBook(t){this.visInfo(!1),this.hush(),this.hintStop(),this.closeGuest(),t==null?this.app.guestBook():this.app.guestBook(t)}focusGuest(t){this.app.sound.tick(),this.hintStop(),this.hush(),this.visInfo(!1);let{nav:e}=this.app,{x:n,z:s,yaw:r,cx:o,cz:l,height:c,guest:a}=t;xd()?e.jump(o,l,r,Math.atan2(c/2-lt.eye,Math.hypot(n-o,s-l))):e.goTo(o,l,{point:[n,c/2,s],brisk:!0}),this.focused=t,this.guestName.textContent=a.name,this.link.hidden=!1,this.foot.classList.add(be("away")),document.body.classList.add("h3guest"),this.busy()}closeGuest(){this.focused&&(this.focused=null,this.link.hidden=!0,this.foot.classList.remove(be("away")),document.body.classList.remove("h3guest"),this.busy())}chat(t){let e=this.plan;if(!e||!t)return;if(t.guest){this.focusGuest(t);return}let n=od(this.app.nav.plan||e,t);if(!n)return;this.app.sound.tick(),this.quick&&this.closeQuick(!1),this.hintStop(),this.bubName.textContent=Ao(t).name,this.bubText.textContent=n,this.talker=t;let s=this.bub;s.classList.remove(be("on")),s.offsetWidth,s.classList.add(be("on")),this.placeBub(),clearTimeout(this.bt),this.bt=setTimeout(()=>this.hush(),3200+n.length*45)}soon(){this.guest()?this.toast("More rooms coming"):this.app.soon()}hush(){clearTimeout(this.bt),this.talker=null,this.bub.classList.remove(be("on"))}placeBub(){let t=this.talker;if(!t)return;let e=this.app.project(t.x,(t.height||1.8)+.15,t.z);if(!e){this.hush();return}let n=this.bub,s=this.root.clientWidth||window.innerWidth,r=Math.min(n.offsetWidth/2,s/2-10),o=Math.max(10+r,Math.min(s-10-r,e.x));n.style.left=o+"px",n.style.top=Math.max(n.offsetHeight+70,e.y)+"px",n.style.setProperty("--tail",e.x-o+"px")}fade(t){this.veil.classList.toggle(be("on"),!!t)}day(t){this.veil.classList.toggle(be("day"),!!t),this.veil.classList.toggle(be("on"),!!t),this.busy()}busy(){document.body.classList.toggle("h3card",!!(this.focused||this.quick||this.open||this.veil.classList.contains(be("day"))))}used(t){this.closeGuest(),t==="walk"&&this.hintOn&&this.hintStop()}hintStart(){this.hintOn=!0,this.hint.classList.add(be("on")),clearTimeout(this.ht),this.ht=setTimeout(()=>this.hintStop(),12e3)}hintStop(){this.hintOn=!1,this.hint.classList.remove(be("on")),clearTimeout(this.ht)}reset(){this.closeGuest(),this.quick&&this.closeQuick(!1),this.open&&(this[this.open].s.classList.remove(be("on")),this.scrim.classList.remove(be("on")),this.top.inert=this.foot.inert=!1,this.open=""),this.hintStop(),this.day(!1),this.hush(),this.visInfo(!1),this.toastEl.classList.remove(be("on")),this.app.nav.locked=!1,this.leaving=!1}goBack(){if(this.visCard.classList.contains(be("on"))){this.visInfo(!1);return}if(this.quick){this.closeQuick();return}let t=this.app.nav;if(this.leaving||t.locked||xd()){this.leaving=!1,this.app.leave();return}this.leaving=!0,this.hintStop(),t.toDoor({brisk:!0})}layout(){let t=this.quick?this.qv:this.foot,e=getComputedStyle(t),n=this.top.offsetTop+this.top.offsetHeight+8,s=t.offsetHeight+(parseFloat(e.bottom)||0)+8;this.app.nav.inset={top:n,bottom:s}}setCtx(t){this.ctx=t;{let e=this.guest()?"Leave museum":"Leave hall";this.backBtn.setAttribute("aria-label",e),this.backTxt.textContent=e}this.caption(t),this.quick&&!t.walking&&t.item!==this.quick&&this.closeQuick(!1)}caption(t){let e="hall",n=(this.app.nav.plan||{}).sub?this.app.nav.plan.name:this.hallName();if(t.item)e="pic",n=t.item.d?t.item.p.name:"Empty frame";else if(t.wing)e="room",n=t.wing.x.name;else if(t.walking){this.cap.classList.add(be("moving"));return}else t.bay&&t.bay.kind==="wing"?(e="arch",n=t.bay.wing.x.name):t.bay&&t.bay.kind==="rope"?(e="note",n="Coming soon"):t.bay&&t.bay.kind==="link"?(e="arch",n=t.bay.link.name):t.bay&&t.bay.kind==="entry"&&(e="note",n="Way out");this.cap.classList.remove(be("moving"));let s=e+"|"+n;if(s===this.capKey)return;this.capKey=s,this.cap.dataset.mode=e,this.capTitle.textContent=n;let r=e==="pic"||e==="room";this.capPrev.setAttribute("aria-label",r?"The picture before":"Turn to the arch on the left"),this.capNext.setAttribute("aria-label",r?"The next picture":"Turn to the arch on the right"),this.capMid.setAttribute("aria-label",e==="pic"?"About "+n:e==="arch"?"Go in to "+n:n)}capTap(){let t=this.ctx;if(t)if(t.item)this.openQuick(t.item);else{if(t.wing||!t.bay)return;t.bay.wing?this.app.nav.toRoom(t.bay.wing.id):t.bay.kind==="link"?this.app.nav.toLink(t.bay):t.bay.kind==="rope"?this.soon():t.bay.kind==="entry"&&this.app.nav.toDoor()}}capStep(t){let e=this.ctx,n=this.app.nav;e&&(e.wing||e.item||n.walk&&n.walk.item)?n.tourStep(t):n.faceBay(-t)}openQuick(t){if(!t)return;if(this.visInfo(!1),!t.d){this.guest()?this.toast("Not painted yet"):this.app.pick&&this.app.pick(t.x.id);return}let e=t.p,n=this.qBody,s=Jt("div","tiers");if(n.replaceChildren(Jt("h2","",e.name)),t.d){e.by&&n.append(Jt("p","","Inspired by "+e.by+(e.year?", "+String(e.year).replace(/^c\.\s*/,""):"")));let r=this.guest();n.append(Jt("p","you","Painted by "+(r?r.by:"you")+" \xB7 "+Cy(t.d.at))),_h.forEach(([,a,h],u)=>{let f=Jt("i");f.style.background=gd[u+1],s.append(Jt("span","tier"+(t.stars===u+1?" on":""),f,h+" "+a+"%"))});let o=an("btn","","Repaint"),l=an("btn gold","","Share"),c=an("btn look","See it full screen",Un("zoom"),Jt("span","","Look closer"));c.addEventListener("click",a=>{a.stopPropagation(),this.app.view&&this.app.view(t.src)}),o.addEventListener("click",a=>{a.stopPropagation(),this.app.repaint(t.src)}),l.addEventListener("click",a=>{a.stopPropagation(),this.app.share(t.src)}),r?n.append(s,...this.app.canView?[c]:[]):n.append(s,c,Jt("div","row",o,l))}else{let r=an("btn gold","","Paint it");r.addEventListener("click",o=>{o.stopPropagation(),this.app.paint(t.src)}),n.append(Jt("p","","Not painted yet"),Jt("div","row",r))}this.quick=t,this.app.quick(t.src),this.qv.classList.add(be("on")),this.foot.classList.add(be("away")),this.busy(),this.hintStop(),this.layout(),this.app.nav.toItem(t)}closeQuick(t=!0){let e=this.quick;if(!e)return;this.quick=null,this.app.quick(null),this.qv.classList.remove(be("on")),this.foot.classList.remove(be("away")),this.busy(),this.layout();let n=this.app.nav;t&&!n.walk&&n.ctx.item===e&&n.toItem(e)}tapped(){return this.leaving=!1,this.closeGuest(),this.visCard.classList.contains(be("on"))?(this.visInfo(!1),!0):(this.talker&&this.hush(),this.quick?(this.closeQuick(),!0):!1)}show(t){this.closeGuest(),this.visInfo(!1),this.quick&&this.closeQuick(!1),this.open&&this[this.open].s.classList.remove(be("on")),this.fillRooms(),this.open=t,this.scrim.classList.add(be("on")),this[t].s.classList.add(be("on")),this[t].body.scrollTop=0,this.top.inert=this.foot.inert=!0,this.busy(),this.app.nav.locked=!0,this.hintStop();try{this[t].x.focus({preventScroll:!0})}catch{}}hide(){if(!this.open)return;this[this.open].s.classList.remove(be("on")),this.scrim.classList.remove(be("on")),this.top.inert=this.foot.inert=!1,this.open="",this.busy(),this.app.nav.locked=!1,this.leaving=!1}key(t){return t.metaKey||t.ctrlKey||t.altKey?!1:t.key==="Escape"&&this.focused?(this.closeGuest(),!0):t.key==="Escape"?this.open?(this.hide(),!0):this.quick?(this.closeQuick(),!0):(this.goBack(),!0):t.key==="m"||t.key==="M"?(this.open==="rooms"?this.hide():this.open||this.show("rooms"),!0):!1}fillRooms(){let t=this.plan,e=this.app.nav,n=e.plan||t,s=this.ctx||{},r=s.wing?s.wing.id:"hall",o=O=>()=>{this.app.sound.tick(),this.hide(),O()},l=1/0,c=-1/0,a=1/0,h=-1/0,u=(O,L)=>L.map(([A,N])=>{let C=Ut(O,A,0,N);return l=Math.min(l,C[0]),c=Math.max(c,C[0]),a=Math.min(a,C[2]),h=Math.max(h,C[2]),C[0].toFixed(2)+","+C[2].toFixed(2)}).join(" "),f=On("svg",{class:"map",role:"img","aria-label":this.guest()?"A plan of the hall":"A plan of your hall"}),d=(O,L,A,N,C)=>{let D=On("polygon",{points:O,class:L});return A&&(D.style.fill=A),N&&(D.addEventListener("click",N),D.setAttribute("role","button"),D.setAttribute("aria-label",C)),f.append(D),D},g=O=>[[-Qn,n.R-.3],[-Qn,O],[Qn,O],[Qn,n.R-.3]];n.rope&&d(u(n.rope.psi,g(n.R+3.4)),"soon","",o(()=>this.soon()),"Coming soon"),n.sub||d(u(n.entry.psi,g(n.R+lt.vest)),"stone",Wl);let y=[],m=n.wings.length>8,p=(O,L,A,N,C)=>{let[D,,E]=Ut(O,0,0,(L+A)/2),U=90-O*180/Math.PI,B=U>90?U-180:U,H=On("text",{class:"map-name"+C,x:D,y:E,"font-size":Math.min(2.15,(A-L-1)/(N.length*.65)),transform:`rotate(${B} ${D} ${E})`,"aria-hidden":"true"});H.textContent=N,f.append(H)};for(let O of n.bays)if(O.kind==="link"){let L=lt.galW/2,A=n.r0+11,N=o(()=>e.toLink(O)),C=O.link.area.sub?O.link.name:this.hallName();if(d(u(O.psi,[[-Qn,n.R-.3],[-Qn,n.r0],[-L,n.r0],[-L,A],[L,A],[L,n.r0],[Qn,n.r0],[Qn,n.R-.3]]),"stone",Wl,N,C),m){let[D,,E]=Ut(O.psi,0,0,A);y.push({name:C,x:D,z:E,open:N})}else p(O.psi,n.r0,A,C," map-hall")}for(let O of n.wings){let L=[[-Qn,n.R-.3],[-Qn,O.r0],[-O.hw,O.r0],[-O.hw,O.r1],[O.hw,O.r1],[O.hw,O.r0],[Qn,O.r0],[Qn,n.R-.3]];if(d(u(O.psi,L),"room"+(r===O.id?" here":""),O.color,o(()=>e.toRoom(O.id)),O.x.name),m){let[A,,N]=Ut(O.psi,0,0,O.r1);y.push({name:O.x.name,x:A,z:N,open:o(()=>e.toRoom(O.id))})}else p(O.psi,O.r0,O.r1,O.x.name,"")}let _=[];for(let O=0;O<n.N;O++){let L=(O+.5)*n.step;_.push([-Math.sin(L)*n.Rc,Math.cos(L)*n.Rc])}d(u(0,_),"stone"+(r==="hall"?" here":""),Wl,o(()=>e.toView()),n.sub?n.name:this.hallName());let M=Math.max(c-l,h-a),v=Math.max(.5,M*.019),b=Math.max(2.2,M*.085),w=e.yaw,x=O=>(e.x-Math.sin(w+O)*b).toFixed(2)+","+(e.z-Math.cos(w+O)*b).toFixed(2);f.append(On("polygon",{points:e.x.toFixed(2)+","+e.z.toFixed(2)+" "+x(.42)+" "+x(-.42),class:"cone"})),f.append(On("circle",{cx:e.x.toFixed(2),cy:e.z.toFixed(2),r:v.toFixed(2),class:"me"}));let S=M*.045+.6;m?this.mapCallouts(f,y,[l-S,a-S,c-l+2*S,h-a+2*S]):f.setAttribute("viewBox",[l-S,a-S,c-l+2*S,h-a+2*S].map(O=>O.toFixed(2)).join(" "));let T=(O,L,A,N,C,D)=>{let E=an("rrow "+O,"",L,Jt("span","t",Jt("b","",A),N?Jt("small","",N):null),D?Jt("span","pill","You are here"):null);return C?E.addEventListener("click",C):E.setAttribute("aria-disabled","true"),E},R=Jt("div","rlist");for(let O of t.areas){let L=O===n,A=L&&r==="hall",N=Jt("span","tile",Un("arch"));N.style.background=Wl,R.append(T(A?"here":"",N,O.sub?O.name:this.hallName(),"",o(()=>{L?e.toView():e.cross(O,()=>{let C=e.midSpot();e.goTo(C.x,C.z,{yaw:C.yaw})})}),A))}for(let O of t.areas){let L=O===n;t.areas.length>1&&O.wings.length&&R.append(Jt("h3","rgroup",O.sub?O.name:this.hallName()));for(let A of O.wings){let N=Jt("span","tile"),C=A.hero,D=L&&r===A.id;N.style.background=A.color;let E=C&&C.d?this.app.thumb(C):null;E?(E.className=be("cover"),E.style.outlineColor=gd[Math.max(0,C.stars)],N.append(E)):N.append(Jt("i","cover")),R.append(T(D?"here":"",N,A.x.name,Ry(A.x),o(()=>e.toRoom(A.id)),D))}}R.append(T("soon",Jt("span","tile blank"),"Coming soon","",o(()=>this.soon()),!1));let I=this.rooms.body;if(I.replaceChildren(f,R),!this.guest()&&this.app.arrange){let O=Jt("div","manage"),L=(A,N,C)=>{let D=an("btn "+A,"",N);D.addEventListener("click",o(C)),O.append(D)};this.app.canAdd&&L("gold add","Add exhibit",()=>this.soon()),L("arrange","Arrange exhibits",this.app.arrange),I.prepend(O)}}mapCallouts(t,e,[n,s,r,o]){let l=[e.filter(d=>d.x<0),e.filter(d=>d.x>=0)],c=Math.max(216,25*Math.max(...l.map(d=>d.length))),a=Math.min(138/r,(c-16)/o),h=160-(n+r/2)*a,u=c/2-(s+o/2)*a,f=On("g",{transform:`translate(${h} ${u}) scale(${a})`});f.append(...t.children),t.append(f),t.classList.add(be("map-crowded")),t.setAttribute("viewBox",`0 0 320 ${c}`),l.forEach((d,g)=>{let y=_=>Math.atan2(_.z,Math.abs(_.x));d.sort((_,M)=>y(_)-y(M));let m=g?274:46,p=g?230:90;d.forEach((_,M)=>{let v=c*(M+.5)/d.length,b=On("line",{class:"map-leader",x1:h+_.x*a,y1:u+_.z*a,x2:p,y2:v}),w=On("g",{class:"map-callout",role:"button","aria-label":_.name});w.addEventListener("click",_.open);let x=On("rect",{x:m-44,y:v-12,width:88,height:24,fill:"transparent"}),S=On("text",{class:"map-name",x:m,y:v,"aria-hidden":"true"}),T=_.name.indexOf(" ");if(_.name.length>14&&T>0){let R=On("tspan",{x:m,y:v-5.5}),I=On("tspan",{x:m,y:v+5.5});R.textContent=_.name.slice(0,T+1),I.textContent=_.name.slice(T+1),S.append(R,I)}else S.textContent=_.name;w.append(x,S),t.append(b,w)})})}};var Py=(i,t,e)=>Math.max(t,Math.min(e,i));function Ly(i,t,e,n){let s=i.sampleRate,r=Math.floor(s*t),o=Math.floor(s*e),l=i.createBuffer(2,r,s);for(let c=0;c<2;c++){let a=l.getChannelData(c),h=0;for(let u=o;u<r;u++){let f=(u-o)/(r-o),d=1-n*f;h+=(Math.random()*2-1-h)*Math.max(.03,.55*d*d),a[u]=h*Math.exp(-6.9*f)}}return l}function Ny(i,t){let e=Math.floor(i.sampleRate*t),n=i.createBuffer(1,e,i.sampleRate),s=n.getChannelData(0);for(let r=0;r<e;r++)s[r]=Math.random()*2-1;return n}function Dy(i,t){let e=i.sampleRate,n=Math.floor(e*t),s=Math.floor(e*.4),r=new Float32Array(n+s),o=0;for(let a=0;a<n+s;a++)o=(o+.02*(Math.random()*2-1))/1.02,r[a]=o*3.5;let l=i.createBuffer(1,n,e),c=l.getChannelData(0);for(let a=0;a<n;a++)c[a]=a<s?r[a]*(a/s)+r[n+a]*(1-a/s):r[a];return l}var ql=class{constructor(t=!0){this.on=!!t,this.ctx=null,this.side=1,this.space="hall",this.last=0}start(t){if(this.ctx)return this.wake(),!0;try{let e=window.AudioContext||window.webkitAudioContext;if(!t&&!e)return!1;this.ctx=t||new e,this.test=!!t,this.wire()}catch{return this.ctx=null,!1}return this.wake(),!0}wake(){let t=this.ctx;if(t&&t.state==="suspended"&&t.resume)try{let e=t.resume();e&&e.catch&&e.catch(()=>{})}catch{}}rest(){let t=this.ctx;if(t&&t.state==="running"&&t.suspend)try{let e=t.suspend();e&&e.catch&&e.catch(()=>{})}catch{}}wire(){let t=this.ctx,e=this.out=t.createGain();e.gain.value=this.on?.9:0;let n=t.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=12,n.ratio.value=3,n.attack.value=.004,n.release.value=.22,e.connect(n),n.connect(t.destination);let s=this.bus=t.createGain();s.connect(e);let r=(a,h,u,f)=>{let d=t.createGain(),g=t.createConvolver(),y=t.createGain();return g.buffer=Ly(t,a,h,u),d.gain.value=0,y.gain.value=f,s.connect(d),d.connect(g),g.connect(y),y.connect(e),d};this.sendHall=r(2.8,.014,.72,.9),this.sendRoom=r(1.15,.006,.8,.8),this.noise=Ny(t,1.5);let o=t.createBufferSource(),l=t.createBiquadFilter(),c=this.tone=t.createGain();o.buffer=Dy(t,4),o.loop=!0,l.type="lowpass",l.frequency.value=240,c.gain.value=.028,o.connect(l),l.connect(c),c.connect(e),o.start(),this.setSpace(this.space,!0)}get live(){return!!this.ctx&&this.on&&(this.test||this.ctx.state==="running")}setOn(t){if(this.on=!!t,this.on&&!this.ctx){this.start();return}if(!this.ctx)return;let e=this.ctx.currentTime;this.out.gain.cancelScheduledValues(e),this.out.gain.setTargetAtTime(this.on?.9:0,e,.04),this.on&&this.wake()}setSpace(t,e){if(this.space=t,!this.ctx)return;let n=this.ctx.currentTime,s=e?.001:.3,r=t==="hall";this.sendHall.gain.setTargetAtTime(r?.5:.07,n,s),this.sendRoom.gain.setTargetAtTime(r?0:.42,n,s)}step(t=3,e="stone",n){if(!this.live)return;let s=this.ctx,r=n??s.currentTime+.004,o=e==="oak",l=Py(.45+t*.12,.5,1)*(.84+Math.random()*.32),c=.94+Math.random()*.12;this.side=-this.side;let a=this.bus;if(s.createStereoPanner){let y=s.createStereoPanner();y.pan.value=this.side*.14,y.connect(this.bus),a=y}let h=(y,m,p,_,M,v)=>{let b=s.createOscillator(),w=s.createGain();b.type=y,b.frequency.setValueAtTime(m*c,r),b.frequency.exponentialRampToValueAtTime(p*c,r+v*.8),w.gain.setValueAtTime(1e-4,r),w.gain.linearRampToValueAtTime(_*l,r+M),w.gain.exponentialRampToValueAtTime(1e-4,r+v),b.connect(w),w.connect(a),b.start(r),b.stop(r+v+.02)};o?(h("sine",150,84,.2,.005,.12),h("triangle",310,250,.075,.003,.05)):(h("sine",190,112,.17,.004,.09),h("triangle",450,380,.07,.002,.035));let u=s.createBufferSource(),f=s.createBiquadFilter(),d=s.createGain(),g=o?.08:.055;u.buffer=this.noise,u.loop=!0,f.type="bandpass",f.frequency.value=(o?720:1900)*c,f.Q.value=o?1.2:.8,d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime((o?.085:.06)*l,r+.003),d.gain.exponentialRampToValueAtTime(1e-4,r+g),u.connect(f),f.connect(d),d.connect(a),u.start(r,Math.random()*1.2),u.stop(r+g+.02)}chime(t){if(!this.live)return;let e=this.ctx,n=t??e.currentTime+.02;if(t==null&&n-this.last<1.2)return;this.last=n;let s=(r,o,l)=>{for(let[c,a]of[[1,1],[2,.22],[3,.05]]){let h=e.createOscillator(),u=e.createGain();h.type="sine",h.frequency.value=r*c,u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(l*a,o+.009),u.gain.exponentialRampToValueAtTime(1e-4,o+1.5/c),h.connect(u),u.connect(this.bus),h.start(o),h.stop(o+1.6/c)}};s(659.25,n,.05),s(987.77,n+.1,.04)}tick(t){if(!this.live)return;let e=this.ctx,n=t??e.currentTime+.002,s=e.createOscillator(),r=e.createGain();s.type="sine",s.frequency.setValueAtTime(1150,n),s.frequency.exponentialRampToValueAtTime(860,n+.04),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.035,n+.004),r.gain.exponentialRampToValueAtTime(1e-4,n+.05),s.connect(r),r.connect(this.out),s.start(n),s.stop(n+.07)}};function yd(i,t){let e=i===0,n=i===1,s=i===2,r=new Cn,o=zt,l=(L,A,N,C,D)=>r.ball(L,A,N,C,18,11,ot(D)),c=(L,A,N)=>r.tube(L,A,12,ot(N),!0),a=(L,A,N)=>r.box(L,A,ot(N)),h=(L,A,N)=>new o().makeTranslation(L,A,N),u=L=>new o().makeRotationX(L),f=L=>new o().makeRotationY(L),d=L=>new o().makeRotationZ(L),g=["#8b285f","#37507b","#c94821"][i],y=["#91543a","#bb7650","#e4aa79"][i],m=["#eee7d8","#2c1b17","#2a211d"][i],p=["#252139","#51463c","#214564"][i],_="#281e22",M="#1c1820",v="#f7b738",b="#fff0cf",w=[.2,.265,.175][i],x=h(0,.88,0).multiply(u(n?-.36:s?.035:0)).multiply(d(s?-.058:0)).multiply(h(0,-.88,0)),S=L=>r.xf(x.clone().multiply(L));for(let L of[-1,1]){let A=L*(n?.168:.101),N=L*(n?.098:.032),C=.053,D=0,E=[A,.49,N-.03];n&&(E=[L*.15,.463,N-.08]),s&&(A=L>0?.112:-.104,N=L>0?.005:.127,E=[L>0?.097:-.111,.51,N-.112],L<0&&(D=-.51,C=.127)),c([[A,C,N],E,[L*(n?.108:.096),n?.963:.901,n?.009:0]],U=>(s?.061:n?.083:.063)+U*(n?.025:.029),p),r.xf(h(A,C,N).multiply(f(s?L*.18:-L*.13)).multiply(u(D))),l([0,0,-.046],s?.072:.081,.053,.146,s?"#61372b":_),s&&(c([[0,0,0],[0,.135,0]],U=>.074-.004*U,"#673a2b"),c([[0,.124,0],[0,.158,0]],.075,"#835239"),l([0,-.021,-.046],.072,.035,.149,"#3b261e")),r.xf(null)}r.xf(x);let T=e?[[.2,.31],[.393,.31],[.406,.329],[.363,.503],[.201,.98],[.176,1.055],[.215,1.315],[.206,1.36],[.075,1.42]]:n?[[.264,.835],[.276,.832],[.285,.868],[.282,1.03],[.276,1.23],[.265,1.327],[.23,1.373],[.09,1.42]]:[[.114,.876],[.201,.876],[.209,.916],[.183,1.065],[.198,1.23],[.192,1.33],[.151,1.37],[.067,1.42]];r.lathe(T,26,{sz:e?.69:.74,c:(L,A)=>se(ot(g),.7+.3*A[1]/1.4)}),c([[0,1.36,0],[0,1.58,-.02]],.071,y);for(let L=0;L<(e?3:4);L++)l([0,1.31-L*.116,-(e?[.149,.136,.127]:n?[.195,.204,.208,.21]:[.145,.145,.136,.151])[L]],.014,.014,.013,n?b:v);if(e){let L=(N,C)=>r.lathe(N,26,{sz:.695,c:ot(C)});L([[.402,.355],[.391,.403]],"#53143f"),L([[.389,.407],[.386,.419]],v),L([[.208,.974],[.183,1.044]],"#53143f"),a([-.045,.983,-.147],[.045,1.038,-.13],v),a([-.028,.995,-.148],[.028,1.026,-.147],g),l([0,1.391,0],.262,.086,.17,"#f3a323"),l([.137,1.366,-.156],.065,.059,.048,"#ffce54");let A=(N,C,D,E,U)=>{let B=(H,Y)=>[-1,-.5,0,.5,1].map(Q=>({p:[.137+N*H+(.036+.032*H)*Q,1.365-C*H+E*H*Q,D+.024*H+.012*Q*Q-.021*Math.sin(Math.PI*H)],c:ot(Y)}));r.net([B(0,U),B(.46,U),B(.82,U),B(.83,b),B(.89,b),B(.9,U),B(1,U)])};A(.129,.222,-.137,.028,"#e99218"),A(.021,.318,-.18,-.021,v)}if(n){for(let L of[-1,1])c([[L*.14,1.4,0],[L*.085,1.385,-.128],[L*.044,1.314,-.18]],.039,b);a([-.212,1.117,-.193],[-.068,1.248,-.128],"#253c61"),c([[-.185,1.225,-.195],[-.173,1.302,-.197]],.011,v)}s&&(c([[.145,1.355,-.071],[0,1.18,-.145],[-.145,1.355,-.071]],.047,b),l([0,1.421,0],.117,.069,.11,"#f5d8a6"),r.lathe([[.14,.828],[.202,.828],[.212,.838],[.213,.889],[.203,.902]],26,{sz:.74,c:ot(b)}));let R=h(.459,.624,-.316).multiply(f(.151)).multiply(d(.288)),I=L=>new Z(...L).applyMatrix4(R).toArray();for(let L of[-1,1]){let A=[w*L,1.313,0],N=[(w+.054)*L,1.07,.01],C=[(w+.068)*L,.84,-.05];e&&L===-1&&(N=[-.405,1.119,.039],C=[-.208,1.03,-.055]),e&&L===1&&(N=[.322,1.079,-.062],C=[.432,.857,-.217]),n&&L===-1&&(N=[-.343,1.255,-.25],C=[-.172,1.46,-.341]),n&&L===1&&(N=[.39,1.08,.012],C=[.215,1.112,-.214]),s&&L===1&&(N=[.339,1.104,-.042],C=I([-.059,.423,.035])),s&&L===-1&&(N=[-.29,1.064,-.061],C=[-.13,1.18,-.211]);let D=n?.095:s?.063:.067;l(A,D,D,D,g),c([A,N],D,g),l(N,D*.964,D*.964,D*.964,n?y:g),c([N,C],E=>D*(.956-E*.314),n?y:g),n||c([.64,.91].map(E=>C.map((U,B)=>U*E+N[B]*(1-E))),s?.058:.056,s?b:"#53143f"),e&&(l(C,.054,.065,.05,y),l([C[0]-.017,C[1]-.011,C[2]-.035],.024,.038,.023,y)),s&&L<0&&(l(C,.046,.049,.043,y),l([C[0]-.023,C[1]+.036,C[2]],.017,.035,.022,y)),n&&(c([A.map((E,U)=>.38*E+.62*N[U]),N.map((E,U)=>E*.9+A[U]*.1)],D+.009,"#627797"),L<0?(l(C,.061,.058,.053,y),c([C,[-.146,1.495,-.341]],.027,y)):(l(C,.063,.067,.059,y),c([C,[.24,1.17,-.222]],.026,y)))}if(e){S(h(.438,.82,-.209).multiply(d(.13)));for(let L of[-1,1])c([[L*.145,-.467,.03],[-L*.133,0,.03]],.023,"#915429"),c([[L*.145,-.467,.03],[L*.145,-.5,.03]],.024,M);l([0,-.235,-.006],.024,.024,.016,v),a([-.163,-.023,-.02],[.163,.019,.067],"#dc953c"),a([-.133,-.095,.006],[.133,-.021,.055],"#ad6130")}if(n){c([[-.207,1.39,-.363],[-.107,1.598,-.266]],.019,"#4c2520"),c([[-.143,1.522,-.3],[-.107,1.598,-.266]],.017,"#e7ab42"),S(h(-.065,1.678,-.235).multiply(u(.29)));let L=Array.from({length:25},(A,N)=>[.089*Math.cos(N*Math.PI*2/24),.089*Math.sin(N*Math.PI*2/24),0]);c(L,.012,M),c(L.map(A=>[A[0],A[1],A[2]-.009]),.004,"#e7ab42");for(let A=0;A<3;A++){S(h(.294+A*.05,1.148,-.193+A*.074).multiply(d(-.36-A*.084)).multiply(u(.39)));let N=[.771,.46,.586][A];c([[0,-.43,0],[0,N,0]],.057,[b,"#d35132","#ffd774"][A]),c([[0,N,0],[0,N+.002,0]],.04,"#643722"),c([[0,.003,0],[0,.052,0]],.06,M),c([[0,-.33,0],[0,-.314,0]],.06,M)}}s&&(S(R),r.frame([0,0,0],[1,0,0],[0,1,0],[0,0,-1],.514,.692,[[0,-.018],[0,.015],[.013,.021],[.021,.016],[.033,.015],[.055,.024],[.067,.024],[.074,.017],[.074,-.025],[0,-.025]],L=>ot(["#633018","#ffe698","#b67829","#763515","#e59829","#ffd564","#aa5418","#622919","#804623"][L])),l([-.054,.424,.016],.052,.032,.043,y),c([[-.05,.423,-.01],[-.05,.406,-.038],[-.05,.382,-.038]],.024,y),l([-.05,.4,-.03],.046,.035,.023,y),c([[-.031,.429,.023],[-.002,.426,.027],[.005,.396,.036]],.018,y)),S(h(0,1.593,n?-.056:-.018).multiply(f([.25,.074,-.145][i])).multiply(u([.1,.268,.092][i])).multiply(d([0,-.127,-.152][i]))),l([0,0,0],n?.147:.126,.164,.14,y),l([0,-.02,-.134],.021,.026,.025,y);for(let L of[-1,1]){l([L*(n?.14:.12),-.017,0],.023,.037,.019,y),n&&L>0?c([[.035,.006,-.136],[.053,.003,-.134],[.07,.006,-.126]],.0056,M):l([L*.05,s?.013:.006,-.13],.009,e?.01:s?.015:.013,.008,M);let A=e&&L<0?[.06,.068,.06]:n&&L>0?[.037,.043,.048]:s?[.062,.061,.049]:[.045,.05,.046];c([[L*.025,A[0],-.137],[L*.06,A[1],-.127],[L*.08,A[2],-.11]],n?.009:.0055,e?"#392833":m),e&&(l([L*.133,-.059,-.014],.018,.026,.018,v),c([[.01,.006],[.017,.019],[.048,.026],[.116,.034],[.101,-.007],[.079,-.032],[.05,-.038],[.027,-.03],[.012,-.01],[.01,.006]].map(([C,D])=>[L*C,D,-.153]),.008,"#431037"),c([[L*.11,.028,-.153],[L*.129,.017,-.01]],.007,"#431037"),l([L*.107,.027,-.159],.007,.007,.005,v))}if(e&&c([[-.012,.003,-.154],[.012,.003,-.154]],.005,M),n?l([-.009,-.074,-.125],.013,.009,.008,M):c([[-.035,s?-.056:-.065,-.126],[-.019,s?-.062:-.065,-.128],[0,-.065,-.129],[.021,s?-.061:-.065,-.128],[.033,s?-.053:-.064,-.126]],.005,M),l([0,.085,.048],n?.156:.148,.117,.134,m),e){let L=r.m;l([0,.089,.09],.171,.183,.122,m),l([-.081,.134,-.044],.1,.09,.09,m),r.xf(L.clone().multiply(h(.035,.176,-.037)).multiply(d(.284))),l([0,0,0],.164,.113,.127,m),r.xf(L);for(let A of[-1,1])l([A*.121,.059,.008],.029,.063,.086,m)}if(n){l([0,.156,-.017],.16,.077,.145,m),l([0,.098,-.076],.146,.037,.077,m);for(let L of[-1,1])l([L*.135,.049,.001],.022,.064,.075,m),l([L*.027,-.048,-.126],.034,.015,.019,m)}if(s){l([0,.004,.115],.152,.189,.098,m),l([0,.158,.025],.143,.071,.139,m),l([-.054,.117,-.044],.088,.043,.083,m);for(let N of[-1,1])l([N*.117,-.038,.05],.048,.144,.103,m);let L=r.m.clone().multiply(h(-.007,.122,.002)).multiply(u(.016));r.xf(L),r.lathe([[.143,-.028],[.166,-.018],[.171,.013],[.165,.058],[.147,.071],[0,.071]],28,{sz:1.02,c:ot(v)});for(let N=-3;N<=3;N++)l([.169*Math.sin(.408*N),.018,-.172*Math.cos(.408*N)],.012,.012,.012,b);for(let N of[-1,1]){r.xf(L.clone().multiply(h(-.108,.059,-.076)).multiply(d(N>0?1.24:.095))),r.lathe([[0,-.015],[.046,.042],[.052,.089],[.032,.135],[0,.177]],20,{sz:.64,c:ot(v)});for(let C of[-1,1])l([.012*C,.086+C*.029,-.027],.013,.013,.009,b)}r.xf(L),l([-.108,.059,-.086],.052,.049,.056,"#ffaf1b"),r.xf(x);let A=[[-.156,1.456,-.015],[-.164,1.39,-.094],[-.17,1.323,-.143],[-.163,1.258,-.18],[-.147,1.196,-.186],[-.127,1.131,-.196],[-.105,1.063,-.205]];c(A,N=>.041-N*.011,m);for(let N=0;N<7;N++)l(A[N],.049-.002*N,.055,.048-.002*N,m);l([-.11,1.098,-.201],.04,.016,.038,v)}let O=new Be(r.build(),t);return O.rotation.y=[.318,.397,.16][i],O.scale.setScalar([1.013,.946,1.033][i]),O}function _d(i,t){let e=new Cn,n=zt,s=[-1,1],r=(b,w,x,S=0,T=0,R=0)=>new n().makeTranslation(b,w,x).multiply(new n().makeRotationFromEuler(new rn(S,T,R,"YZX"))),o=(b,w,x,S,T)=>e.ball(b,w,x,S,20,12,ot(T)),l=(b,w,x)=>o(b,w,w,w,x),c=(b,w,x)=>e.tube(b,w,12,ot(x),!0),a=(b,w,x=.75,S={})=>e.lathe(b,32,{sz:x,c:ot(w),...S}),h=(b,w,x,S,T,R,I,O=0,L=0)=>Array.from({length:27},(A,N)=>{let C=R+(I-R)*N/26;return[b+S*Math.cos(C),w+T*Math.sin(C),x+O*Math.cos(C)**2+L*Math.cos(C)]}),u=(b,w,x)=>b.map((S,T)=>S*(1-x)+w[T]*x),f=(b,w,x,S,T,R,I=S*.77)=>{o(b,S,S,S,T),c([b,w],S,T),l(w,S,T),c([w,x],O=>S*(1-O)+I*O,T),c([u(w,x,.75),u(w,x,.96)],I+.005,R)},d="#211b24",g="#1f3144",y="#fff1cf",m="#c83b26",p="#33232a",_="#efb140",M=Math.PI;if(i===3){let b="#ae6943",w="#ffc82a",x="#e29a17",S="#375271",T="#bd3322",R="#302020";for(let I of s){let O=.14*I,L=[O,.073,I*.04],A=[.177*I,.296,-.145+I*.038];c([[I*.07,.453,.052],A],.069,S),l(A,.069,S),c([A,L],.056,S),e.xf(r(...L,0,-I*.25)),o([0,-.032,-.04],.075,.041,.13,"#5a2f27"),o([0,-.019,-.04],.074,.048,.127,T),c([[0,-.019,0],[0,.133,-.082]],C=>.071-C*.004,T),c([[0,.095,-.062],[0,.113,-.072]],.0705,y),e.xf(null);let N=[A[0]+I*.007,A[1]+.054,A[2]-.031];f([I*.143,.675,-.109],[I*.226,.524,-.087],N,.057,w,x,.045),o(N,.045,.05,.044,b),o([N[0]-I*.036,N[1]+.012,N[2]-.005],.017,.028,.021,b)}e.xf(r(0,.462,.05,-.515)),a([[0,-.018],[.216,-.018],[.226,.001],[.181,.152],[.18,.239],[.142,.281],[.075,.303]],w,.82),a([[.218,.03],[.212,.054]],y,.837),c([[0,.001,-.171],[0,.184,-.151],[0,.254,-.135]],.007,x);for(let I=0;I<3;I++)l([0,.079+.063*I,-.165+.007*I],.012,g);e.xf(r(0,.829,-.213,-.08,.064,.121)),e.xf(e.m.clone().multiply(r(0,.004,.022,M/2))),a([[.111,-.114],[.164,-.102],[.188,-.032],[.179,.065],[.143,.142],[.092,.189],[0,.2]],w,1.103),a([[0,-.118],[.155,-.118],[.171,-.111],[.176,-.1],[.169,-.095]],x,1.13),c([[0,-.118,0],[0,-.121,0]],.15,R),e.xf(r(0,.829,-.213,-.08,.064,.121)),o([0,-.014,-.072],.137,.145,.115,b);for(let I=-2;I<3;I++)o([I*.055,.087-I*I*.007,-.127+I*I*.009],.04,.035,.035,R);o([0,.158,-.101],.173,.043,.131,w);for(let I of s){let O=.052*I;c([[O-I*.018,-.011,-.183],[O,-.008,-.18],[O+I*.019,-.003,-.172]],.006,d),o([O,-.013,-.18],.009,.009,.007,d),c([[I*.029,.025,-.183],[I*.07,.041,-.158],[I*.085,.037,-.15]],.007,R),c([[I*.08,-.154,-.091],[I*.068,-.2,-.083]],.006,y),l([I*.068,-.2,-.083],.012,g)}o([0,-.033,-.184],.018,.014,.013,b),o([.023,-.066,-.176],.02,.008,.009,d),e.xf(null)}if(i===4){let b="#edb890",w="#ae4d25",x="#207c7c",S="#1c5b64",T="#3a3541",R="#223854",I="#5db0c6";for(let C of s){let D=[C*.095,.55,C*-.022],E=[C*.14,.079,C*-.06];c([E,D,[C*.088,1.04,0]],U=>.055+U*.029,T),o([E[0],.054,E[2]-.061],.074,.054,.15,"#653525"),c([u(E,D,.04),u(E,D,.12)],.063,"#534858")}e.xf(r(0,1.002,0,.14)),a([[0,-.043],[.149,-.04],[.173,-.026],[.175,.03],[.19,.065],[.171,.25],[.192,.414],[.181,.471],[.082,.527]],x),a([[.175,-.025],[.179,.03]],S),a([[.101,.482],[.115,.55],[.102,.57]],S,1),a([[.186,.34],[.19,.38]],y,.76),c([[0,.52,0],[0,.666,-.015]],.058,b),e.xf(null);let O=r(0,1.758,.064,.27,.135,-.041),L=C=>new Z(...C).applyMatrix4(O).toArray();e.xf(O),o([0,0,0],.128,.167,.133,b),o([0,-.021,-.136],.019,.026,.024,b);for(let C of s)o([C*.123,-.019,0],.021,.031,.016,b),o([C*.051,.011,-.123],.009,.015,.011,d),c([[C*.035,.052,-.122],[C*.054,.063,-.112],[C*.079,.059,-.093]],.007,w),o([C*.11,.03,.018],.03,.08,.078,w),o([C*.11,-.002,.045],.044,.046,.068,w),o([C*.076,-.032,.096],.049,.057,.061,w);c([[-.045,-.055,-.119],[-.027,-.073,-.121],[.007,-.082,-.119],[.031,-.071,-.12],[.051,-.05,-.117]],.007,d),o([0,.092,.022],.144,.087,.14,w);for(let C=-2;C<3;C++)o([C*.04,.105-C*C*.002,-.084+.007*C*C],.044,.038,.053,w);e.xf(O.clone().multiply(r(.017,.098,.022,-.12,.023,-.17))),a([[.129,0],[.149,.024],[.135,.079],[.124,.117],[.068,.142],[0,.147]],R,.98),a([[.152,.02],[.148,.044]],y,.98),a([[.144,.057],[.14,.071]],y,.98),l([0,.15,0],.032,"#b43824"),e.xf(O);for(let C=0;C<2;C++){let D=.052+C*.12;c([[D,.012,-.162],[D,.012,-.25],[D,.012,-.35]],E=>.058-E*.022,g),c([[D,.012,-.157],[D,.012,-.186]],.06,d),c([[D,.012,-.35],[D,.012,-.389]],.031,"#805c3c"),c([[D,.012,-.377],[D,.012,-.393]],.034,g),c([[D,.012,-.393],[D,.012,-.394]],.022,I),c([[D,.012,-.327],[D,.012,-.344]],.041,_)}c([[.05,.01,-.256],[.18,.01,-.256]],.029,"#414348"),e.xf(null);let A=L([.198,.002,-.255]);f([.167,1.444,.051],[.461,1.563,-.043],A,.063,x,S,.044),o(A,.06,.072,.048,b);let N=[-.164,1.032,-.11];f([-.176,1.439,.058],[-.346,1.159,.115],N,.063,x,S,.044),o(N,.052,.067,.044,b)}if(i===5)for(let b of s){let L=function(A,N,C){let D=[A*.173,.324,.001],E=w?.069:.057,U=u(D,N,.63);l(D,E,m),c([D,U],E,m),c([u(D,N,.54),U],E+.001,y),c([U,N],E*.83,x),l(N,E*.83,x),c([N,C],B=>E*(.83-B*.23),x),o(C,.046,.059,.044,x)},w=b===1,x=w?"#804730":"#dfa580",S=w?"#281d22":"#acaba4",T=w?.69:.868,R=w?.225:.155,I=r(b*.284,0,0,0,b*.19);e.xf(I);for(let A of s){let N=(w?.103:.092)*A;c([[N,.14,.029*A],[N,T*.46,.029*A],[N,T+.03,0]],C=>(w?.066:.058)+C*(w?.046:.024),d),c([[N,.07,.029*A],[N,.163,.029*A]],.057,y),o([N,.036,.029*A-.049],.075,.036,.14,p),o([N,.064,.029*A-.049],.073,.049,.14,y),o([N,.078,.029*A-.107],.045,.038,.084,m)}let O=I.clone().multiply(r(0,T,0,-.074,.013,b*(w?.1:.173)));e.xf(O),a([[0,-.04],[R,-.04],[R+.026,-.006],[R+.012,.078],[R-.014,.225],[.185,.318],[.17,.366],[.083,.433]],m,.8),a([[R+.026,.006],[R+.023,.025]],"#aa2720",.807),c([[0,.425,0],[0,.558,0]],.062,x);for(let A of s)c([[A*.103,.401,.048],[A*.092,.401,-.073],[A*.038,.339,-.143]],.03,y),c([[A*.082,.352,-.128],[A*.082,.24,-(R-.037)*.715],[A*.082,.093,-(R+.005)*.75],[A*.082,-.033,-(R+.015)*.751]],.024,y);e.xf(O.clone().multiply(r(0,.583,-.017,w?.174:-.057,b*.207,w?-.154:-.21))),o([0,0,0],w?.143:.121,.154,.131,x),o([0,-.017,-.133],.022,.02,.022,x);for(let A of s)o([A*(w?.137:.118),-.008,0],.021,.029,.02,x),w?(o([A*.146,-.047,-.025],.017,.02,.017,_),o([A*.052,.008,-.125],.011,.017,.01,d),c([[A*.034,.046,-.122],[A*.056,.063,-.111],[A*.078,.055,-.101]],.006,S),o([.002,-.064,-.122],.019,.017,.012,d)):(c([[A*.031,.005,-.13],[A*.052,.015,-.126],[A*.067,.006,-.112]],.005,d),c([[A*.032,.057,-.122],[A*.071,.057,-.102]],.007,S),c(h(A*.049,.01,-.146,.043,.032,0,2*M),.006,"#413331"),c([[A*.089,.01,-.146],[A*.121,.012,-.021]],.006,"#413331"),c([[-.01,.01,-.146],[.01,.01,-.146]],.005,d),c([[-.047,-.037,-.12],[-.025,-.063,-.122],[.004,-.073,-.119],[.031,-.061,-.118],[.047,-.036,-.115]],.007,d));if(w){o([0,.123,.047],.175,.153,.16,S);for(let A=0;A<13;A++){let N=A*2*M/13;o([.132*Math.sin(N),.107+.042*Math.cos(N),.041+.109*Math.cos(N)],.055,.063,.06,S)}c(h(0,.083,-.061,.148,.125,.031,M-.031,.061),.017,y)}else{o([0,.071,.078],.132,.113,.102,S);for(let A of s)o([A*.105,.062,.01],.028,.065,.069,S);o([-.031,.142,-.02],.096,.038,.083,S)}if(e.xf(O),w){L(-1,[-.234,.268,-.25],[-.09,.521,-.174]),o([-.094,.55,-.169],.062,.054,.033,x),L(1,[.257,.089,0],[.243,-.116,-.123]),c([[.243,-.054,-.098],[.244,-.072,-.107]],.051,_),e.xf(O.clone().multiply(r(.249,-.11,-.135,0,-.752,.011))),c(h(0,-.14,0,.078,.142,0,M),.017,"#27232c"),a([[0,-.439],[.176,-.439],[.195,-.418],[.186,-.232],[.166,-.18],[.103,-.122],[0,-.11]],"#23212c",.641);for(let N of s)c([[-.124,-.415,.125*N],[.124,-.415,.125*N],[.14,-.39,.094*N],[.128,-.248,.092*N],[.093,-.205,.098*N],[0,-.176,.11*N],[-.093,-.205,.098*N],[-.128,-.248,.092*N],[-.14,-.39,.094*N],[-.124,-.415,.125*N]],.006,y),o([0,-.317,N*.119],.039,.022,.009,y)}else L(-1,[-.271,.124,-.034],[-.064,.191,-.178]),L(1,[.182,.169,-.17],[.063,.469,-.157]),o([.061,.49,-.156],.045,.051,.043,x);e.xf(null)}let v=new Be(e.build(),t);return v.rotation.y=[-.53,-.56,-.06][i-3],v}function vd(i,t){let e=new Cn,n=zt,s=[-1,1],r=(T,R,I,O=0,L=0,A=0)=>new n().makeTranslation(T,R,I).multiply(new n().makeRotationFromEuler(new rn(O,L,A,"YZX"))),o=(T,R,I,O,L)=>e.ball(T,R,I,O,20,12,ot(L)),l=(T,R,I)=>o(T,R,R,R,I),c=(T,R,I)=>e.tube(T,R,12,ot(I),!0),a=(T,R,I=.75,O={})=>e.lathe(T,32,{sz:I,c:ot(R),...O}),h=(T,R,I,O,L,A,N,C=0,D=0)=>Array.from({length:27},(E,U)=>{let B=A+(N-A)*U/26;return[T+O*Math.cos(B),R+L*Math.sin(B),I+C*Math.cos(B)**2+D*Math.cos(B)]}),u=(T,R,I)=>T.map((O,L)=>O*(1-I)+R[L]*I),f=(T,R,I,O,L,A,N=O*.77)=>{o(T,O,O,O,L),c([T,R],O,L),l(R,O,L),c([R,I],C=>O*(1-C)+N*C,L),c([u(R,I,.75),u(R,I,.96)],N+.005,A)},d="#211b24",g="#1f3144",y="#fff1cf",m="#c83b26",p="#33232a",_="#efb140",M=Math.PI,v=(T,R,I)=>e.box(T,R,ot(I)),b=(T,R,I,O,L,A,N)=>v([T-O*.5,R-L*.5,I-A*.5],[T+O*.5,R+L*.5,I+A*.5],N),w=(T,R=.123)=>{o([0,0,0],R,.158,.134,T),o([0,-.021,-.135],.02,.023,.022,T);for(let I of s)o([I*R,-.015,-.003],.018,.032,.019,T)},x=(T,R)=>c([[0,0,0],[0,0,-.05]],T,R);if(i===6){let T="#632859",R="#893d70",I="#201c29",O="#fff4da",L="#e5ad8d",A="#645049";for(let D of s){let E=[D*.09,.085,D*.042];c([E,[D*.093,.43,0]],.054,L),o([E[0],.061,E[2]-.057],.067,.047,.15,I),c([[E[0],0,E[2]+.045],[E[0],.055,E[2]+.045]],.024,I),o([E[0],.097,E[2]-.122],.032,.014,.012,_)}a([[0,.227],[.298,.227],[.295,.269],[.211,.884],[.17,1.051],[.148,1.15],[.198,1.325],[.217,1.403],[.197,1.44],[.08,1.504]],T,.75),a([[.296,.253],[.296,.268]],R),a([[.16,1.118],[.157,1.164]],I),b(0,1.138,-.119,.079,.05,.018,_),b(0,1.138,-.131,.041,.025,.007,I),c([[0,1.426,0],[0,1.623,0]],.061,L),f([-.185,1.397,.003],[-.379,1.19,.035],[-.166,1.11,-.059],.063,T,R,.044),o([-.164,1.103,-.06],.045,.063,.039,L),f([.185,1.397,.003],[.337,1.164,-.117],[.161,1.391,-.236],.064,T,R,.044);for(let D=0;D<15;D++){let E=M*D/14;o([.148*Math.cos(E),1.455-.092*Math.sin(E),-.08-.077*Math.sin(E)],.016,.016,.016,O)}let N=r(0,1.693,-.025,.125,-.115,-.047);e.xf(N),w(L);for(let D of s){let E=D*.049;o([E,.006,-.127],.009,.01,.009,d),c([[E-D*.017,.013,-.133],[E,.013,-.13],[E+D*.028,.017,-.114]],.005,d),c([[D*.027,.046-D*.009,-.128],[.057*D,.056-D*.012,-.11],[D*.081,.048-D*.008,-.097]],.006,p),c([[D*.134,-.034,-.019],[D*.134,-.072,-.019]],.003,_),o([D*.134,-.074,-.019],.014,.02,.014,O),o([D*.113,.057,.005],.033,.055,.078,A)}c([[-.024,-.062,-.122],[.015,-.062,-.124],[.033,-.059,-.12]],.008,"#8b2932"),o([0,.027,.074],.127,.135,.088,A),o([0,-.026,.154],.083,.082,.083,A),e.xf(N.clone().multiply(r(0,.075,0,-.036,0,.125))),a([[0,-.012],[.189,-.012],[.327,-.03],[.344,-.022],[.34,-.015],[.16,.013],[.134,.127],[.123,.135],[0,.135]],I,1.02),a([[.164,.008],[.156,.05]],R,1.02),o([.157,.03,-.061],.029,.031,.029,_),e.xf(r(.159,1.395,-.244,-.035,-.16,.235));let C=(D,E,U=0)=>[E*Math.sin((D-9)*.131),E*Math.cos((D-9)*.131),(D%2?-.012:0)-U];for(let D=0;D<=18;D++)if(D%2===0&&c([[0,0,0],C(D,.29,.001)],D===0||D===18?.008:.003,"#ad764b"),D<18)for(let[E,U,B]of[[.08,.257,D%2?O:"#efdbb7"],[.257,.268,_],[.268,.29,O]])e.quad(C(D,E),C(D+1,E),C(D+1,U),C(D,U),{c:ot(B),face:[0,0,-1]});o([.009,.001,0],.049,.059,.037,L),l([0,.018,-.036],.009,_),e.xf(null)}if(i===7){let T="#852438",R="#551c29",I="#bd7d5c",O="#31272a",L="#b9a495",A="#dc9a20",N="#966021";for(let B of s){let H=[.112*B,.084,B*.075];o([H[0],.054,H[2]-.05],.077,.054,.15,d),c([H,[.103*B,.42,B*.046-.06],[.092*B,.878,.038]],Y=>.069+Y*.026,g)}let C=r(0,.81,.041,-.244,-.052,-.042);e.xf(C),a([[0,-.068],[.221,-.068],[.226,.046],[.208,.181],[.242,.366],[.211,.432],[.106,.478]],T,.771),a([[.228,-.057],[.228,-.045]],_,.78),c([[0,.401,0],[0,.593,-.068]],.065,I),a([[.11,.431],[.114,.506]],R,.92),a([[.114,.493],[.115,.503]],_,.94);for(let B of s){for(let H=0;H<4;H++)l([B*.08,.036+.092*H,-[.161,.154,.159,.173][H]],.015,_);c([[.106*B,.467,0],[.23*B,.41,0]],.033,R),c([[.207*B,.426,0],[.227*B,.418,0]],.037,_)}f([-.217,.361,0],[-.302,.111,-.023],[-.431,.017,-.162],.073,T,R,.056),f([.217,.361,0],[.327,.128,-.123],[.281,.283,-.31],.073,T,R,.056),o([.28,.29,-.311],.05,.065,.052,I),o([-.431,.017,-.161],.059,.055,.05,I);let D=new Z(-.431,.017,-.161).applyMatrix4(C),E=new Z(.28,.29,-.311).applyMatrix4(C);e.xf(r(E.x,E.y-.063,E.z,0,-.16)),c(h(0,0,0,.074,.074,0,2*M),.009,"#bb8745");for(let B=-1;B<=1;B++){let H=r(E.x+.049*B,E.y-.13+.015*Math.abs(B),E.z+.025*B,0,-.1,.352*B);e.xf(H),c(h(0,-.026,0,.021,.021,0,2*M),.008,_),c([[0,-.048,0],[0,-.154,0]],.01,_),b(.013,-.138,0,.033,.026,.015,_)}e.xf(r(D.x,.045,D.z,0,.36));let U=D.y-.043;for(let B of s)o([B*.148,0,0],.036,.045,.045,d),c([[B*.076,.459,0],[B*.076,U,0]],.012,L);c([[-.092,U,0],[.092,U,0]],.024,p),a([[0,.022],[.193,.022],[.212,.043],[.212,.465],[.196,.486],[0,.486]],A,.565);for(let B of[0,.021,.038,.425,.451])a([[.214,.029+B],[.214,.036+B]],B===0?N:"#bd771c",.57);for(let B of s)b(B*.113,.256,0,.039,.46,.205,N),b(B*.113,.385,-.104,.045,.056,.012,_),b(B*.113,.386,-.112,.024,.03,.007,R);b(-.003,.329,-.12,.093,.067,.008,y),c([[-.035,.33,-.125],[.03,.33,-.125]],.009,"#2b5c77"),e.xf(C.clone().multiply(r(0,.636,-.094,.201,-.147,-.135))),w(I,.134),o([0,.093,.026],.146,.095,.131,O);for(let B of s)o([B*.121,.048,.012],.026,.064,.069,O),o([B*.051,.003,-.126],.011,.016,.011,d),c([[B*.025,.07,-.12],[B*.053,.061,-.113],[B*.082,.036,-.104]],.006,O);o([-.008,-.074,-.119],.02,.013,.012,d),e.xf(e.m.clone().multiply(r(0,.112,.018,-.085,.016,.082))),a([[0,0],[.155,0],[.15,.109],[.139,.119],[0,.119]],T,.978),a([[.157,.003],[.157,.02]],R,.978),a([[.155,.092],[.155,.103]],_,.978),o([0,.054,-.149],.025,.025,.009,_),e.xf(null)}if(i===8){let T="#714032",R="#211b29",I="#ff7428",O="#222541",L="#ffdb93",A="#1d1e26",N="#919199";for(let D of s){let E=[D*.142,.08,D*.098];o([E[0],.042,E[2]-.049],.08,.042,.153,"#cebca8"),o([E[0],.062,E[2]-.049],.077,.053,.15,O),c([E,[D*.108,.505,D*.062-.049],[D*.085,.97,.016]],U=>.074+.018*U,I),c([E,[E[0],.161,E[2]-.01]],.08,L)}let C=r(0,.933,.021,-.07,-.117,-.024);e.xf(C),a([[0,-.039],[.166,-.039],[.181,-.009],[.157,.181],[.195,.357],[.183,.469],[.09,.536]],I,.766),a([[.165,.14],[.164,.183]],O,.816),b(0,.163,-.132,.084,.033,.019,N),c([[0,.51,0],[0,.689,0]],.06,T);for(let D of s){c([[D*.116,.492,.069],[D*.105,.497,-.079],[D*.052,.44,-.133]],.036,L),c([[D*.104,.515,.089],[D*.107,.523,-.095],[D*.169,.316,-.2]],.012,d);let E=[D*.167,.427,0],U=[D*.279,.161,-.136],B=D===1?[.166,.318,-.327]:[-.042,.224,-.397];l(E,.063,I),c([E,U],.06,I),c([u(E,U,.688),U],.065,L),l(U,.055,T),c([U,B],H=>.054-.014*H,T),o(B,.057,.052,.057,T)}e.xf(C.clone().multiply(r(0,.318,-.246,0,.134,.101))),b(0,0,0,.323,.192,.134,A),b(0,.099,0,.302,.017,.129,N),b(0,.11,0,.121,.075,.104,A),b(.123,-.003,-.067,.079,.189,.056,d),b(-.104,.116,.012,.042,.021,.065,d),b(.021,.119,-.052,.071,.034,.008,y);for(let[D,E,U,B]of[[.06,.11,.098,N],[.099,.266,.089,y],[.144,.193,.093,d],[.221,.256,.094,A],[.252,.306,.106,d],[.286,.304,.107,I],[.305,.307,.083,"#22495d"],[.307,.31,.055,"#182637"]])c([[0,0,-D],[0,0,-E]],U,B);o([.048,.037,-.31],.013,.01,.006,"#94c3cb"),e.xf(C.clone().multiply(r(0,.717,-.022,-.086,.119,.284))),e.ball([0,.087,.102],.248,.25,.221,36,28,ot(R)),w(T,.124);for(let D of s)o([D*.11,.064,.014],.033,.049,.068,R),c(h(D*.122,-.054,-.019,.024,.034,0,2*M),.005,_),o([D*.051,.002,-.128],.01,.014,.01,d),c([[D*.024,.046,-.126],[D*.05,.053,-.122],[D*.075,.046,-.104]],.006,d);o([0,.113,.001],.129,.069,.115,R),c([[-.025,-.063,-.122],[.023,-.062,-.122]],.006,d)}let S=new Be(e.build(),t);return S.rotation.y=[.413,-.101,.582][i-6],S}function Md(i,t){let e=new Cn,n=zt,s=(b,w,x,S,T)=>e.ball(b,w,x,S,18,11,ot(T)),r=(b,w,x)=>s(b,w,w,w,x),o=(b,w,x)=>e.tube(b,w,12,ot(x),!0),l=(b,w,x=.76,S={})=>e.lathe(b,30,{sz:x,c:ot(w),...S}),c=(b,w,x,S=0,T=0,R=0)=>new n().makeTranslation(b,w,x).multiply(new n().makeRotationFromEuler(new rn(S,T,R,"YXZ"))),a=(b,w)=>new Z(...w).applyMatrix4(b).toArray(),h=(b,w,x,S,T,R=0)=>Array.from({length:22},(I,O)=>{let L=S+(T-S)*O/21;return[b[0]+w*Math.cos(L),b[1]+x*Math.sin(L),b[2]+R*Math.cos(L)**2]}),u=(b,w,x)=>b.map((S,T)=>S*(1-x)+w[T]*x),f=[-1,1],d="#1b1b27",g="#f9b11c",y="#fff2cf",m="#1c1a22",p=Math.PI;function _(b,w,x,S=0,T=0,R=1){e.xf(c(...b,T,S).scale(new Z(R,R,R))),s([0,-.023,-.04],.079,.031,.152,x),s([0,0,-.04],.078,.051,.15,w),s([0,.015,-.015],.071,.052,.094,w);for(let I=0;I<3;I++)o([[-.034,.041+I*.005,-.118+I*.022],[0,.049+I*.005,-.118+I*.022],[.034,.041+I*.005,-.118+I*.022]],.004,x);e.xf(null)}function M(b,w,x,S,T,R=.67){r(b,S,T),o([b,w],S,T),r(w,S,T),o([w,x],I=>S*(.99-I*(.99-R)),T)}if(i===9){let b="#d79b66",w="#827b73",x="#fff1d7",S="#16735e",T="#bd302d",R="#f8d79b";for(let E of f){let U=[E*.139,.055,E*.024],B=[E*.139,.376,-.04];o([U,B,[E*.118,.763,0]],H=>.08+.046*H,"#45424a"),o([u(U,B,.11),u(U,B,.23)],.089,"#3b3843"),_(U,"#5c3524","#271820",-E*.278)}s([0,.684,.008],.277,.165,.2,"#45424a");let I=c(0,.706,.01,-.068);e.xf(I),l([[.204,-.092],[.289,-.08],[.321,.02],[.339,.138],[.319,.267],[.279,.39],[.28,.449],[.228,.489],[.071,.52]],S,.806);for(let E=0;E<4;E++)r([0,-.016+E*.097,[-.242,-.263,-.271,-.252][E]],.015,g);o([[0,.417,0],[0,.62,0]],.076,b),e.tri([-.109,.492,-.139],[.109,.492,-.139],[0,.327,-.248],{c:ot(x)});for(let E of f)o([[E*.14,.498,.008],[E*.096,.498,-.121],[E*.084,.458,-.177],[0,.328,-.234]],.039,x),o([[0,.41,-.214],[E*.077,.417,-.208]],U=>.021+U*.027,"#74232d");r([0,.41,-.227],.025,"#a52f36");let O=[.416,.221,-.023],L=[.306,.251,-.31];M([.27,.414,0],O,L,.087,x),o([u(O,L,.739),L],.068,R),s([.289,.257,-.334],.066,.048,.048,b),s([.25,.265,-.318],.03,.024,.033,b);let A=I.clone().multiply(c(.364,.253,-.181,0,-.337,.042));e.xf(A),((E,U,B,H=0)=>{let Y=[[-.158,-.474+H],[-.118,-.126],[-.093,.007],[-.073,.083],[-.035,.112],[.041,.113],[.105,.088],[.123,.022],[.156,-.385+H]];for(let Q=0;Q<Y.length-1;Q++){let W=Y[Q],et=Y[Q+1],ft=B===T?1:.998;e.quad([W[0],W[1],E-U],[W[0],W[1],E+U],[et[0],et[1],E+U],[et[0],et[1],E-U],{c:se(ot(B),ft)})}})(0,.097,T);for(let E of[-.345,-.311,-.267]){let U=.123+.033*(.022-E)/.407;o([[U,E,-.096],[U,E,.096]],.008,y);let B=-.118-.04*(-.126-E)/.348;o([[B,E,-.096],[B,E,.096]],.008,y)}for(let E of f){let U=[[-.158,-.474,E*.097],[-.118,-.126,E*.097],[-.093,.007,E*.097],[-.073,.083,E*.097],[-.035,.112,E*.097],[.041,.113,E*.097],[.105,.088,E*.097],[.123,.022,E*.097],[.156,-.385,E*.097]];o(U,.009,"#922129")}e.xf(I);let C=[-.404,.239,-.086],D=[-.426,.406,-.269];M([-.271,.419,0],C,D,.085,x),o([u(C,D,.695),D],.065,R),s([-.428,.434,-.279],.051,.051,.049,b),o([[-.393,.433,-.287],[-.357,.469,-.316],[-.371,.492,-.326]],.019,b),o([[-.451,.455,-.273],[-.448,.497,-.29],[-.417,.514,-.311],[-.385,.503,-.329]],.02,b);for(let E=0;E<2;E++)o([[-.457,.438,-.274],[-.487-E*.019,.463-E*.018,-.284]],.015,b);for(let E of f){let U=[[E*.126,.498,.092],[E*.129,.535,.016],[E*.149,.514,-.115],[E*.155,.453,-.197],[E*.156,.305,-.245],[E*.162,.17,-.264],[E*.161,-.034,-.263],[E*.19,E>0?-.21:-.134,-.254]];for(let H=0;H<U.length-1;H++){let Y=U[H],Q=U[H+1],W=(ft,ct)=>[ft[0]+ct*.024,ft[1],ft[2]];if(e.quad(W(Y,-1),W(Y,1),W(Q,1),W(Q,-1),{c:ot("#f9ba13")}),H<3)continue;let et=Math.round((Y[1]-Q[1])/.022);for(let ft=0;ft<et;ft++){let ct=u(Y,Q,ft/et);o([[ct[0]-.022,ct[1],ct[2]-.001],[ct[0]+(ft%3===0?.007:-.01),ct[1],ct[2]-.001]],.0027,d)}}let B=U[U.length-1];o([[B[0]-.022,B[1],B[2]],[B[0]+.022,B[1],B[2]]],.009,"#ab6626")}e.xf(I.clone().multiply(c(0,.674,-.048,.083,.176,.124))),s([0,0,0],.156,.167,.148,b),s([0,.092,.045],.165,.102,.135,w),s([.067,.119,-.053],.115,.056,.085,"#96928a");for(let E of f)s([E*.142,-.015,0],.027,.039,.029,b),s([E*.144,.063,0],.026,.067,.071,w),s([E*.031,-.06,-.134],.039,.019,.022,"#918681"),o([[E*.024,.008,-.148],[E*.046,.022,-.142],[E*.066,.02,-.136],[E*.084,.008,-.126]],.005,d),o([[E*.032,.061,-.14],[E*.058,.07,-.13],[E*.093,.061,-.112]],.009,w);s([0,-.021,-.147],.029,.023,.026,b),s([0,-.111,-.101],.054,.052,.043,"#7a736d"),s([0,-.137,-.101],.032,.042,.036,"#918981"),o([[-.043,-.068,-.13],[-.02,-.083,-.142],[0,-.086,-.147],[.024,-.082,-.141],[.043,-.068,-.13]],.006,d)}if(i===10){let b="#774030",w="#251b20",x="#ed5a26",S="#ffc562",T="#232840",R="#2855bf",I="#213c80";for(let U of f){let B=U===1?[.103,.053,.025]:[-.302,.055,-.042],H=U===1?[.111,.532,-.032]:[-.194,.507,-.129],Y=U===1?[.129,.92,0]:[-.041,.926,0];_(B,"#fff0cc","#92625a",U>0?-.08:.5),o([B,H,Y],Q=>.047+.038*Q,T),o([u(B,H,.07),u(B,H,.144)],.053,x),o([u(B,H,.147),u(B,H,.176)],.055,S)}s([.045,.913,.002],.192,.105,.126,T);let O=c(.047,.941,0,.016,0,.087);e.xf(O),l([[.147,-.081],[.224,-.066],[.221,.01],[.171,.13],[.205,.326],[.205,.407],[.18,.451],[.09,.492]],x),l([[.167,-.094],[.225,-.094],[.228,-.074],[.226,-.04]],"#b43626"),l([[.104,.473],[.116,.532],[.103,.554]],"#d34820"),o([[0,-.074,-.175],[0,.126,-.132],[0,.32,-.158],[0,.429,-.15],[0,.492,-.084],[0,.547,-.087]],.008,S),o([[0,.456,0],[0,.639,0]],.064,b);for(let U of f)o([[U*.142,.007,-.126],[U*.096,.095,-.116]],.009,"#ae3627"),o([[U*.088,.46,-.074],[U*.17,.423,-.078],[U*.202,.4,-.04]],.015,S);let L=[-.369,.197,-.037],A=[-.169,.078,-.095];M([-.187,.385,0],L,A,.065,x),s(A,.049,.062,.047,b);let N=[.285,.146,-.035],C=[.302,.017,-.217];M([.19,.389,0],N,C,.07,x),o([u(N,C,.7),u(N,C,.888)],.053,"#bd3723"),s(C,.051,.052,.051,b);let D=a(O,C);e.xf(c(...D,.07,-.273,.46)),o([[0,.127,0],[0,-.846,0]],.014,d),o(h([.055,.121,0],.055,.055,0,p),.018,d),l([[.01,-.818],[.052,-.48],[.076,-.109],[.021,-.07]],R,1,{c:(U,B,H)=>ot(Math.cos(H*6)>0?R:I)}),l([[.051,-.48],[.056,-.438]],y,1),o([[0,-.812,0],[0,-.867,0]],.015,"#9a6548"),e.xf(O.clone().multiply(c(0,.678,-.021,.035,-.176,-.169))),s([0,0,0],.127,.159,.139,b),s([0,.079,.047],.147,.123,.155,w),s([0,.16,.142],.062,.059,.06,g);let E=[[0,.163,.143],[-.014,.236,.188],[-.052,.252,.258],[-.087,.171,.323],[-.116,.057,.356],[-.148,-.045,.42]];o(E,U=>.081-.044*U,w);for(let U=1;U<E.length;U++)r(E[U],.094-.01*U,w);l([[.145,.055],[.151,.072],[.146,.108]],y,1.05),s([0,.075,-.153],.159,.018,.135,y),s([0,.063,-.158],.159,.01,.131,"#f28032");for(let U of f)s([U*.124,-.012,0],.021,.032,.022,b),r([U*.135,-.046,-.017],.013,g),s([U*.051,.002,-.132],.01,.014,.01,d),o([[U*.03,.042,-.136],[U*.056,.054,-.123],[U*.076,.042,-.111]],.006,w);s([0,-.021,-.134],.022,.021,.024,b),s([0,-.07,-.122],.046,.022,.013,"#3b181c"),o([[-.042,-.057,-.123],[-.018,-.065,-.133],[.018,-.065,-.133],[.042,-.057,-.123]],.008,y)}if(i===11){let b="#d7966b",w="#a94821",x="#7f311b",S="#232330",T="#181727",R="#f36921",I=[.02,.054,.014],O=[.018,.519,.005],L=[.084,1.037,.023];_(I,R,"#a83c1f",-.26),o([I,u(I,O,.64),O,u(O,L,.64),L],E=>[.048,.081,.068,.112,.113][Math.round(E*4)],T);let A=[-.114,1.041,.025],N=[-.469,.77,-.138],C=[-.094,.562,-.049];o([A,u(A,N,.55),N],E=>[.111,.102,.073][Math.round(E*2)],T),r(N,.073,T),o([N,u(N,C,.4),C],E=>[.073,.08,.049][Math.round(E*2)],T),e.xf(c(...C,-1.22,.039,-.134)),s([0,-.022,-.048],.064,.031,.134,"#ad341c"),s([0,.004,-.048],.065,.052,.137,R),e.xf(null),s([-.011,1.019,0],.221,.139,.145,T);let D=c(-.008,1.03,0,-.052,0,-.083);e.xf(D),l([[.149,-.091],[.228,-.054],[.203,.125],[.269,.323],[.264,.431],[.239,.463],[.104,.531]],S,.733),l([[.231,-.055],[.228,-.016]],"#111322"),o([[0,.479,0],[0,.654,0]],.091,b),l([[.106,.525],[.111,.531]],"#161423");for(let E of f){let U=[E*.25,.399,0],B=E>0?[.454,.471,-.026]:[-.562,.317,-.017],H=E>0?[.211,.719,-.023]:[-.858,.377,-.061];r(U,.101,b),o([U,u(U,B,.382),B],Y=>[.093,.097,.069][Math.round(Y*2)],b),r(B,.069,b),o([B,u(B,H,.236),H],Y=>[.069,.073,.043][Math.round(Y*2)],b),E>0?(s(H,.05,.075,.055,b),o([[.223,.73,-.022],[.209,.777,.005],[.178,.785,.034]],.02,b)):(s([-.9,.387,-.064],.088,.032,.041,b),o([[-.903,.389,-.061],[-.981,.39,-.07],[-1.011,.382,-.084]],.018,b),o([[-.89,.39,-.086],[-.928,.377,-.112]],.018,b))}e.xf(D.clone().multiply(c(0,.696,-.019,.102,-.206,.102))),s([0,.005,-.013],.145,.182,.155,b),s([0,-.087,-.015],.143,.108,.146,w),s([0,-.032,-.171],.023,.021,.021,b);for(let E of f)o([[E*.032,-.007,-.166],[E*.05,-.012,-.162],[E*.073,-.005,-.15]],.005,d),o([[E*.027,.045,-.164],[E*.063,.044,-.151],[E*.087,.036,-.138]],.008,x),s([E*.04,-.069,-.145],.049,.02,.018,x),s([E*.151,0,0],.045,.084,.081,"#403335"),s([E*.173,0,0],.037,.073,.068,g),s([E*.202,0,0],.012,.046,.044,"#ffcc57");o([[-.025,-.091,-.156],[0,-.096,-.159],[.025,-.091,-.156]],.004,d),o(h([0,.014,0],.167,.188,0,p),.019,g)}let v=new Be(e.build(),t);return v.rotation.y=[-.344,-.63,.259][i-9],v}function bd(i,t){return[yd,_d,vd,Md][Math.floor(i/3)](i,t)}function Uy(i,t,e,n){let s=t===5,o=s||t===11?.81:.59,l=s?4.65:4.12,c=[1,-1,1,-1,1,1,-1,1,-1,1,-1,-1][t],a=n&&i.items.find(m=>m.id===n),[h,u]=a?Ve(i.psi,a.pos[0],a.pos[2]):[0,0],f=a&&h?u-a.ow/2-.7:i.r1-2.42,d=a&&h?Math.sign(h):c,g=null,y=1/0;for(let m=i.r1-1.3;m>i.r0+1;m-=.25){let p=Math.min(l,m-i.r0+.45),[_,,M]=Ut(i.psi,0,0,m-p);for(let v of[d,-d])for(let b of[.89,1.12,1.35,.71]){if(b<o)continue;let[w,,x]=Ut(i.psi,v*b,0,m);if(e&&Math.hypot(e.x-w,e.z-x)<o+.35)continue;let T=(i.visitorSpace(w,x)?0:100)+Math.abs(m-f)+(l-p)*3+Math.abs(b-.89)+(v===d?0:.24);if(!(T>=y)){for(let R of i.people){let I=Math.max(0,Math.min(1,((R.x-_)*(w-_)+(R.z-M)*(x-M))/(p**2+b**2))),O=Math.hypot(R.x-_-(w-_)*I,R.z-M-(x-M)*I);T+=50*Math.max(0,o+.3-O)}T>=y||(y=T,g={x:w,z:x,wing:i,space:o,cx:_,cz:M,yaw:We(_,M,w,x),hit:s?.6:.34})}}}return g}function Oy(i){let t=i.guest;if(!t)return;let{wing:e,meshes:n}=t,s=(r,o)=>r.splice(r.indexOf(o),1);for(let r of n)r.removeFromParent(),s(i.byZone.get(e.id),r),r.userData.twin||r.geometry.dispose();s(ui(i.root0,e.area).people,t),s(i.root0.all.people,t),e.guest=i.guest=null,i.dirty=!0}function Yh(i,t){if(i.guest?.guest.index===t?.index&&i.guest?.wing.id===t?.room&&i.guest?.guest.near===t?.near||(Oy(i),!t))return;let e=i.root0.all.wings.find(y=>y.id===t.room);if(!e)return;let{index:n}=t,s=ui(i.root0,e.area),r=Uy(e,n,s===i.plan&&i.eye,t.near),{x:o,z:l,yaw:c}=r;if(!i.M.guest){let y=i.M.guest=i.M.clay.clone();y.color.multiplyScalar(2.12),y.side=Jn}let a=bd(n,i.M.guest);a.rotation.y+=c+Math.PI,a.position.set(o,0,l),r.height=a.geometry.boundingBox.max.y*a.scale.y;let h=new Zr;r.hitProp=(y,m)=>(h.ray.origin.fromArray(y),h.ray.direction.fromArray(m),h.intersectObject(a,!1).length>0);let u=new Cn;for(let y of n===5?[-.29,.29]:[0])yn(u,o+y*Math.cos(c),l-y*Math.sin(c),.003,[[0,Ee(.52)],[.2,Ee(.64)],[.46,Ee(1)]],18,1,.86,c);let f=new Be(u.build(),i.M.shade);f.renderOrder=1;let d=a.clone();d.userData.twin=!0;let g=i.groups.get(s.id);g.real.add(a,f),g.mirror.add(d),r.meshes=[a,f,d];for(let y of r.meshes)y.visible=i.zoneOn.get(e.id),y.updateMatrixWorld(!0);i.byZone.get(e.id).push(...r.meshes),r.guest=t,e.guest=i.guest=r,s.people.push(r),s.all.people.push(r),i.dirty=!0}var Sd=[{ratio:1,mirror:!0},{ratio:.85,mirror:!0},{ratio:.72,mirror:!0},{ratio:.72,mirror:!1},{ratio:.6,mirror:!1}],Fy=30*6e4,Ad=256,ky=900,k=null;function W3(){try{let i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}}var $l=(i,t)=>i.src+"|"+i.d.at+"|"+i.d.avg+"|"+t,$i=new Map;function By(i,t){let e=$l(i,t),n=$i.get(e);return n||(n=Promise.resolve().then(()=>k.o.draw(i.p,i.d,t)).then(s=>($i.get(e)===n&&$i.set(e,s),s)),n.catch(()=>{$i.get(e)===n&&$i.delete(e)}),$i.set(e,n)),Promise.resolve(n)}var Rd=(i,t)=>{let e=$i.get($l(i,t));return e&&!(e instanceof Promise)?e:null},zy=i=>{let t=new Set,e=[];for(let n of[...i.all.items.filter(s=>s.hero),...i.all.items])n.d&&!t.has(n.src)&&(t.add(n.src),e.push(n));return e},Gy=(i,t)=>t+"#"+i.map(e=>$l(e,e.w+"x"+e.h)).join(",");function Hy(i,t){let e=Math.max(1,i.length),n=Math.ceil(Math.sqrt(e)),s=6,r=Math.max(64,Math.min(Ad,Math.floor(Math.min(2048,t)/n)-2*s)),o=r+2*s,l=Math.ceil(e/n),c=n*o,a=l*o,h=document.createElement("canvas");h.width=c,h.height=a;let u=h.getContext("2d");u.fillStyle="#3a332c",u.fillRect(0,0,c,a);let f={},d=[];return i.forEach((g,y)=>{let m=g.w/g.h,p=m>=1?r:Math.round(r*m),_=m>=1?Math.round(r/m):r,M=y%n*o+s,v=Math.floor(y/n)*o+s;f[g.src]=[(M+.5)/c,(v+.5)/a,(M+p-.5)/c,(v+_-.5)/a],d.push({it:g,cx:M,cy:v,w:p,h:_})}),{cv:h,x:u,rects:f,cells:d,long:r}}function Vy(i,t){let e=k.gen,n=new Set(i.cells.map(u=>$l(u.it,i.long)));for(let u of $i.keys())n.has(u)||$i.delete(u);let s=0,r=0,o=(u,f)=>{i.x.drawImage(f,u.cx-3,u.cy-3,u.w+6,u.h+6),i.x.drawImage(f,u.cx,u.cy,u.w,u.h)},l=u=>{let f=performance.now();!u&&f-s<400||(s=f,t.needsUpdate=!0,k.world.dirty=!0)},c=[];for(let u of i.cells){let f=Rd(u.it,i.long);f?o(u,f):c.push(u)}if(l(!0),!c.length)return;r=c.length;let a=0,h=()=>{if(a>=c.length||k.gen!==e)return;let u=c[a++];By(u.it,i.long).then(f=>{k.gen===e&&o(u,f)},()=>{}).then(()=>{k.gen===e&&(r--,l(r===0),h())})};for(let u=0;u<3;u++)h()}function Wy(i){if(!i||!i.d)return null;let t=Rd(i,k.atlasLong);if(!t)return null;let e=document.createElement("canvas");return e.width=t.width,e.height=t.height,e.getContext("2d").drawImage(t,0,0),e}var Xy=i=>i.open.join(",")+"#"+Object.keys(i.done).sort().map(t=>t+":"+i.done[t].avg+":"+i.done[t].at).join(",")+"#"+JSON.stringify(i.order||{})+JSON.stringify(i.deco||{})+"#"+(i.centre||"")+JSON.stringify(i.centres||{})+"#"+(i.door||"")+"#"+(i.decoRoom||"")+"#"+JSON.stringify(i.areas||{})+JSON.stringify(i.spots||{})+"#"+!!i.tour;function qy(i){k.relabelPending=!1,k.door&&jl();let t=!!(k.shown&&k.deco&&k.dv&&(k.nav.walk||k.nav.tele||k.nav.hold)),e=k.shown&&k.plan?(()=>{try{let a=k.nav.bookmark();return delete a.item,a}catch{return null}})():null,n=df(i.exhibits,{open:i.open,done:i.done,order:i.order,deco:i.deco,centre:i.centre,centres:i.centres,areas:i.areas,spots:i.spots,door:i.door,firstPick:i.tour&&!i.reveal}),s=k.deco&&k.dv?.look==="door"&&k.plan?.door!==n.door,r=k.plan&&k.plan.rope;e&&e.bay==="rope"&&r&&i.reveal&&n.bays[r.i]?.wing?.id===i.reveal&&(e.bay=r.i);for(let a of n.areas)a.fx=i.fx||null,a.deco=i.decoRoom||null;n.revealRope=!!i.tour;let o=zy(n),l=Gy(o,k.world.maxTex),c=null;if(l!==k.atlasKey){k.atlasKey=l,k.gen++;let a=Hy(o,k.world.maxTex),h=vo(a.cv,1);k.atlasLong=a.long,k.world.forget(),k.world.setAtlas(h,{rects:a.rects}),c=[a,h]}if(Yh(k.world,null),k.world.build(n),k.plan=n,k.nav.setPlan(n),k.ui.setPlan(n),c&&Vy(...c),e&&(k.nav.restore(e),k.nav.update(0)),Zy(n),k.deco&&Ql(),t||s){let a=k.dv;k.dv=null,Ld(a)}Yy(n)}var wd=document.createElement("canvas").getContext("2d"),jh="Hamburgefonstiv 1913 QWR \u014C",Yl=i=>(wd.font="400 40px "+i,wd.measureText(jh).width),Kh=i=>{try{return document.fonts.check(`400 40px "${i}"`,jh)&&(Yl(`"${i}", monospace`)!==Yl("monospace")||Yl(`"${i}", serif`)!==Yl("serif"))}catch{return!0}},Zh=new Set,Jh=new Set;function Cd(){if(!(!k||!k.plan)){if(k.shown&&k.nav.walk?.approach){k.relabelPending=!0;return}if(k.sig="",k.shown){let i=Object.assign({},k.o,{fx:null,enter:!1,focus:null});r_(i),k.dv&&Ql()}}}function Yy(i){for(let t of i.all.wings){let e=t.font;if(!e||Zh.has(e)||Jh.has(e))continue;if(Kh(e)){Zh.add(e);continue}Jh.add(e);let n=0,s=o=>{Jh.delete(e),o&&(Zh.add(e),Cd())},r=()=>{Kh(e)?s(!0):++n>40?s(!1):setTimeout(r,150)};try{document.fonts.load('400 40px "'+e+'"',jh).then(r,r)}catch{r()}}}var Kl=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},Zl=new zt,Jl=new zt;function Zy(i){k.fx=null;let t=i.fx,e=t&&k.world.byZone.get("fx:"+t.slot);if(!e||!e.length||Kl())return;let n=i.all.wings.find(o=>o.id===t.room),s=t.slot==="centre"?null:n&&n.spots[t.slot];if(t.slot!=="centre"&&!s)return;let r=s?Ut(n.psi,s[0],0,s[1]):[0,0,0];k.fx={list:e,x:r[0],z:r[2],rug:t.slot==="rug",t0:0,T:t.slot==="rug"?420:460},Id(performance.now())}function Id(i){let t=k.fx;if(!t)return;t.t0||(t.t0=i);let e=Math.min(1,(i-t.t0)/t.T),n=1-Math.pow(1-e,3),s=e>.7?Math.sin((e-.7)/.3*Math.PI)*.035:0,r=t.rug?.55+.45*n:.9+.1*n,o=t.rug?1:r-s,l=t.rug?0:.42*(1-n)*(1-n);Zl.makeTranslation(t.x,l,t.z).multiply(Jl.makeScale(r+(t.rug?0:s),o,r+(t.rug?0:s))).multiply(Jl.makeTranslation(-t.x,0,-t.z));for(let c of t.list)c.userData.bucket!=="shade"&&(c.matrix.copy(Zl),c.updateMatrixWorld(!0));if(k.world.dirty=!0,e>=1){for(let c of t.list)c.matrix.identity(),c.updateMatrixWorld(!0);k.fx=null}}function Pd(i=null){let t=k.plan,e=t.R+lt.vest-.035,n=wo(t.door)?.hinge??lt.archW/2-.1;k.door={t0:0,walk:i,leaves:[["door:L",Ut(t.entry.psi,-n,0,e),-1],["door:R",Ut(t.entry.psi,n,0,e),1]]}}function Jy(){if(!(!k||k.door||k.deco)){if(k.nav.locked=!0,Kl()){k.o.leave();return}Pd(),k.sound.tick()}}function $y(i){let t=k.door;if(!t)return;t.t0||(t.t0=i);let e=i-t.t0,n=we(e/760);if(t.walk){let s=t.walk.approach-t.walk.s;if(k.nav.walk!==t.walk||s<-1.5){jl();return}n=we((4.8-s)/4.3),n&&!t.opening&&(t.opening=!0,k.sound.tick())}for(let[s,r,o]of t.leaves){Zl.makeTranslation(r[0],0,r[2]).multiply(Jl.makeRotationY(o*n*1.36)).multiply(Jl.makeTranslation(-r[0],0,-r[2]));for(let l of k.world.byZone.get(s)||[])l.matrix.copy(Zl),l.updateMatrixWorld(!0)}k.world.dirty=!0,!t.walk&&(e>520&&k.ui.day(!0),e>980&&!t.gone&&(t.gone=!0,k.o.leave()))}function jl(){if(!(!k||!k.door)){for(let[i]of k.door.leaves)for(let t of k.world.byZone.get(i)||[])t.matrix.identity(),t.updateMatrixWorld(!0);k.door.walk&&delete k.door.walk.approach,k.door=null,k.world.dirty=!0}}function Ld(i){if(!k||!k.plan)return;let t=!!i,e=k.dv;if(t!==!!k.deco&&(k.deco=t,k.root.classList.toggle("deco",t),k.ui.reset(),t||k.ui.layout()),k.dv=i||null,Ql(),!t||!k.shown)return;let n=k.nav,s=(p,_,M)=>n.goTo(p,_,Object.assign({brisk:!0},M)),r=i.look==="height"?k.plan:i.area?ui(k.plan,i.area)||k.plan:i.slot==="centre"||i.room==="hall"?k.plan:ui(k.plan,(k.plan.all.wings.find(p=>p.id===i.room)||{}).area);if(r&&r!==n.plan){n.cross(r,()=>{k.dv===i&&(k.dv=null,Ld(i))});return}let o=n.plan,l=!e||e.room!==i.room||e.slot==="centre"!=(i.slot==="centre")||(e.look||"")!==(i.look||"")||(e.area||"")!==(i.area||""),c=i.room==="hall"||i.room.startsWith("hall:");if(c&&i.look==="height"){let p=o.links.find(_=>_.link.to===i.area||"hall:"+_.link.to===i.room);if(l&&p){let _=Ut(p.psi,0,0,o.R-.1);s(_[0],_[2],{yaw:p.psi,pitch:-.46})}return}if(c&&i.look==="ceiling"){if(l){let p=o.R*.7,_=Ut(o.entry.psi,0,0,p),M=o.H+lt.corniceH+o.R*lt.domeK-lt.eye;s(_[0],_[2],{yaw:o.entry.psi+Math.PI,pitch:Math.atan2(M,p)-.13})}return}if(c&&i.look==="wall"){if(l){let p=o.bays.find(v=>v.kind==="wall")||o.bays.find(v=>v.kind==="niche")||o.bays.find(v=>v.kind==="wing")||o.entry,_=Ut(p.psi,0,0,-o.R*.45),M=Ut(p.psi,0,o.H*.42,o.R);s(_[0],_[2],{point:M})}return}if(i.look==="door"&&!o.sub){if(l){let p=k.canvas.clientHeight||n.h,_=(k.canvas.clientWidth||n.w)/p,M=wo(o.door),v=M?M.w+1.09:lt.archW/2+.18,b=Math.tan(Xh(_)*Math.PI/360),w=M?M.top+.4:lt.spring+lt.archW/2,x=Math.min(lt.vest+1.5,Math.max(w/Math.max(1,2-340/p),v/_)/b),S=Ut(o.entry.psi,0,0,o.R+lt.vest-x);s(S[0],S[2],{yaw:o.entry.psi,pitch:Math.atan2(w/2-lt.eye,x)-(M?58/p:.07)})}return}if(i.slot==="centre"||c){if(!l)return;if(i.look==="floor"){let p=Ut(o.entry.psi,0,0,o.R*.71);s(p[0],p[2],{yaw:o.entry.psi+Math.PI,pitch:-.37})}else if(o.sub&&i.slot!=="centre"){let p=n.midSpot();s(p.x,p.z,{yaw:p.yaw})}else{let p=Ut(o.entry.psi,0,0,o.R*.62);s(p[0],p[2],{point:[0,1.1,0]})}return}let a=o.wings.find(p=>p.id===i.room);if(!a)return;let h=a.r0+.45,u=a.r1-.9,f=p=>Math.max(h,Math.min(u,p)),d=(p,_,M)=>{let v=Ut(a.psi,p,0,_),b=M.length===3&&M.world?M:Ut(a.psi,M[0],M[1],M[2]);s(v[0],v[2],{point:b})};if(i.look==="ceiling"){if(l){let p=Ut(a.psi,0,0,f(a.r0+Math.min(2.6,a.L*.25)));s(p[0],p[2],{yaw:a.psi,pitch:.63})}return}if(i.look==="lighting"||i.look==="chandelier"){if(l)if(i.look==="chandelier"){let p=h,_=a.r0+a.L/(2*Math.max(1,Math.round(a.L/7))),M=Ut(a.psi,0,0,p);s(M[0],M[2],{yaw:a.psi,pitch:Math.atan2(4.25-lt.eye,_-p)-.3})}else{let p=a.r0+a.L/2,_=f(p-4.6);d(0,_,[0,.5,p])}return}if(i.look==="title"){if(l){let p=Ut(a.psi,-a.hw*.45,0,f(a.r0+a.title.along+.3));s(p[0],p[2],{point:a.title.pos})}return}let g=i.slot&&a.spots[i.slot];if(g&&i.close){if(!l&&e.slot===i.slot)return;let p=g[1]-h>a.r1-g[1]?-1:1,_=f(g[1]+p*(i.slot[0]==="c"?1.7:3));d(g[0]*.25,_,[g[0],.1,g[1]]);return}if(!l&&(!g||Ky(Ut(a.psi,g[0],0,g[1]))))return;let y=a.r0+a.L/2,m=f(y-4.6);g&&(i.slot==="c2"||i.slot==="c3")?d(0,m,[g[0],.35,g[1]]):d(0,m,[0,-.3,y])}var Li=new Z;function Co(i,t,e){let n=k.world.camera,s=k.canvas;n.updateMatrixWorld(),Li.set(i,t,e).applyMatrix4(n.matrixWorldInverse);let r=Li.x,o=-Li.z;if(o<.15)return{off:r<0?-1:1,dist:o};Li.applyMatrix4(n.projectionMatrix);let l=s.clientWidth||window.innerWidth,c=s.clientHeight||window.innerHeight,a={x:(Li.x+1)/2*l,y:(1-Li.y)/2*c,dist:o,off:0,w:l,h:c};return(Math.abs(Li.x)>.97||Li.y<-.97||Li.y>.9)&&(a.off=Li.x<0?-1:1),a}function Ky(i){let t=Co(i[0],i[1],i[2]);return!t.off&&t.dist<6.2&&t.x>t.w*.1&&t.x<t.w*.9&&t.y>t.h*.14&&t.y<t.h*.93}function Nd(i){let t=k.plan;if(!t||!i)return null;for(let e of[t].concat(t.areas||[])){let n=e.wings&&e.wings.find(s=>s.id===i);if(n)return{w:n,a:e}}return null}function jy(){let i=k.nav&&k.nav.plan;if(!i||!i.rope||i.sub)return null;let t=Ut(i.rope.psi,0,0,i.R+.9);return{x:t[0],z:t[2]}}function Qy(){let i=k.o&&k.o.guide;if(!i||k.deco)return null;if(i==="soon"){let e=jy();return e?{e,name:"the empty room",rope:!0}:null}if(k.here===i)return null;let t=Nd(i);return!t||t.a!==k.nav.plan?null:{e:t.w.enter,name:t.w.x&&t.w.x.name||"the room"}}function t_(){let i=k.guideEl;if(!i)return;let t=Qy();if(!t){i.hidden||(i.hidden=!0,i.dataset.key="");return}i.hidden=!1;let e=t.e,n=Co(e.x,1.7,e.z),s=k.canvas.clientWidth||window.innerWidth,r=k.canvas.clientHeight||window.innerHeight,o;if(n.off||n.x<30||n.x>s-30||n.y<120||n.y>r-60){let a=n.off?n.off:n.x<s/2?-1:1;o=`edge ${a<0?"l":"r"}|translate(${a<0?34:s-34}px,${Math.round(r*.46)}px)`}else o=`on|translate(${n.x.toFixed(1)}px,${n.y.toFixed(1)}px) scale(${Math.max(.7,Math.min(1.2,5/n.dist)).toFixed(3)})`;if(o===i.dataset.key)return;i.dataset.key=o;let[l,c]=o.split("|");i.className="h3guide "+l,i.style.transform=c,i.setAttribute("aria-label","Walk to "+t.name)}function Ql(){let i=k.spotBox,t=k.dv,e=k.plan,n=k.nav.plan;if(k.spots=[],!i)return;let s=[],r=t&&t.kinds||[];if(t&&e&&r.includes("centre")){let c=t.area&&ui(e,t.area)||e;n===c&&s.push({slot:"centre",pos:[0,0,0],full:!!c.centre})}else if(t&&e&&r.length){let c=n.wings.find(a=>a.id===t.room);if(c)for(let a of["c0","c1","wl","wr","c2","c3","rug"]){if(!r.includes(Sl(a)))continue;let h=c.spots[a];s.push({slot:a,wing:c,sp:h,pos:Ut(c.psi,h[0],0,h[1]),full:a==="rug"?!!c.rug:c.pieces.some(u=>u.slot===a)})}}let o=k.o&&k.o.trySlot,l=new Map([...i.children].map(c=>[c.dataset.slot,c]));for(let c of s){let a=l.get(c.slot);if(a)l.delete(c.slot);else{a=document.createElement("button"),a.type="button",a.dataset.slot=c.slot;let h=document.createElement("b");h.textContent=yh[c.slot],a.append(document.createElement("i"),h),a.addEventListener("click",u=>{u.detail===0&&k.o.spot&&k.o.spot(a.dataset.slot)}),i.append(a)}c.kind=Sl(c.slot),c.el=a,c.key="",a.className="h3spot k-"+c.kind+(c.slot===t.slot?" on":"")+(c.full?" full":"")+(o===c.slot?" try":""),a.setAttribute("aria-label",yh[c.slot]+(c.full?"":": empty")),k.spots.push(c)}for(let c of l.values())c.remove();Dd()}function Dd(){let i=k.spots;if(!i||!i.length)return;let t=k.canvas.clientWidth||window.innerWidth,e=k.canvas.clientHeight||window.innerHeight,n=Math.min(Math.max(66,(k.nav.inset.top||0)+13),e*.4),s=e-(k.o.trySlot?105:23),r=Math.max(0,s-n),o=i.map(a=>({m:a,s:Co(a.pos[0],.02,a.pos[2])})),l={"-1":0,1:0},c={"-1":0,1:0};for(let{s:a}of o)a.off&&l[a.off]++;for(let{m:a,s:h}of o){let u,f="";if(h.off){let g=l[h.off]-1,y=Math.min(46,r/Math.max(1,g)),m=n+(r-y*g)/2+y*c[h.off]++;f=`${Math.min(36,Math.max(22,Math.floor(y-3)))}px`,u=`translate(${h.off<0?26:t-26}px,${m.toFixed(1)}px)`}else{let g=Math.max(.5,Math.min(1.3,4.2/h.dist));u=`translate(${h.x.toFixed(1)}px,${h.y.toFixed(1)}px) scale(${g.toFixed(3)})`}a.off=h.off;let d=`${h.off}|${u}|${f}`;d!==a.key&&(a.key=d,a.el.classList.toggle("off",!!h.off),a.el.classList.toggle("offl",h.off<0),a.el.classList.toggle("offr",h.off>0),a.el.style.transform=u,a.el.style.setProperty("--spot-size",f))}}function e_(i,t){let e=null,n=46;for(let s of k.spots||[]){if(!s.full||s.off||s.kind==="rug")continue;let r=Co(s.pos[0],.05,s.pos[2]),o=Co(s.pos[0],s.kind==="centre"?1.6:.9,s.pos[2]);if(r.off&&o.off)continue;let l=r.x,c=r.y,a=o.x,h=o.y,u=(a-l)**2+(h-c)**2||1,f=Math.max(0,Math.min(1,((i-l)*(a-l)+(t-c)*(h-c))/u)),d=Math.hypot(i-l-f*(a-l),t-c-f*(h-c));d<n&&(n=d,e=s)}return e}var $h=new zt,Td=new zt;function n_(i){let t=k.grab;if(!t||i.pointerId!==t.id)return;let e=t.m,n=k.canvas.getBoundingClientRect(),s=i.clientX-n.left,r=i.clientY-n.top;if(!t.on){if(Math.hypot(i.clientX-t.x0,i.clientY-t.y0)<8)return;if(t.list=e.full&&(e.kind==="side"||e.kind==="corner")?k.world.byZone.get("fx:"+e.slot):null,!t.list||!t.list.length){t.dead=!0;return}t.on=!0,k.fx=null,k.root.classList.add("grabbing"),e.el.classList.add("lift")}if(t.dead)return;i.preventDefault();let o=k.world.camera.position,l=k.nav.ray(s,r);if(l[1]>-.03)return;let c=-o.y/l[1],a=e.wing,[h,u]=Ve(a.psi,o.x+l[0]*c,o.z+l[2]*c);h=Math.max(-(a.hw-.35),Math.min(a.hw-.35,h)),u=Math.max(a.r0+.35,Math.min(a.r1-.35,u));let f=e,d=1/0;for(let p of k.spots){if(p.kind!==e.kind)continue;let _=Math.hypot(p.sp[0]-h,p.sp[1]-u);_<d&&(d=_,f=p)}f!==t.over&&(t.over&&t.over.el.classList.remove("over"),t.over=f,f!==e&&f.el.classList.add("over"));let g=Ut(a.psi,h,0,u),y=e.kind==="side"&&f!==e,m=p=>($h.makeTranslation(g[0],p,g[2]),y&&$h.multiply(Td.makeRotationY(Math.PI)),$h.multiply(Td.makeTranslation(-e.pos[0],0,-e.pos[2])));for(let p of t.list)p.matrix.copy(m(p.userData.bucket==="shade"?0:.14)),p.updateMatrixWorld(!0);k.world.dirty=!0}function Ed(i,t){let e=k.grab;if(!e||i&&i.pointerId!==e.id)return;if(k.grab=null,k.root.classList.remove("grabbing"),!e.on){t&&!e.dead&&k.o.spot&&k.o.spot(e.m.slot);return}e.m.el.classList.remove("lift"),e.over&&e.over.el.classList.remove("over");let n=()=>{for(let s of e.list)s.matrix.identity(),s.updateMatrixWorld(!0);k.world.dirty=!0};if(t&&e.over&&e.over!==e.m&&k.o.move){let s=k.sig;k.o.move(e.m.slot,e.over.slot),k.sig===s&&n()}else n()}var Os=new Z;function i_(i,t,e){let n=k.world.camera,s=k.canvas;if(n.updateMatrixWorld(),Os.set(i,t,e).project(n),Os.z>1||Os.z<-1||Math.abs(Os.x)>1.05||Math.abs(Os.y)>1.05)return null;let r=s.clientWidth||window.innerWidth,o=s.clientHeight||window.innerHeight;return{x:(Os.x+1)/2*r,y:(1-Os.y)/2*o}}function s_(i){let t=document.createElement("div");t.id="hall3d";let e=document.createElement("canvas");e.className="h3view";let n=document.createElement("div");n.className="h3ui";let s=document.createElement("div");s.className="h3spots";let r=document.createElement("button");r.type="button",r.className="h3guide",r.hidden=!0,r.innerHTML='<i aria-hidden="true"></i>',t.append(e,n,s,r);let o=document.getElementById("app");document.body.insertBefore(t,o||null),k={root:t,canvas:e,spotBox:s,guideEl:r,here:null,spots:[],dv:null,grab:null,o:i,gen:0,sig:"",mark:null,raf:0,shown:!1,plan:null,atlasLong:Ad};let l=k.world=new Gl(e,{hi:async _=>k.o.draw(_.p,_.d,ky)}),c=k.sound=new ql(!!i.sound),a=!0;k.quiet=_=>{a=_};let h=k.nav=new Vl(l,{ctx:_=>k.ui&&k.ui.setCtx(_),toast:_=>k.ui&&k.ui.toast(_),quick:_=>k.ui&&k.ui.openQuick(_),empty:_=>{k.o.pick?k.o.pick(_.x.id):k.ui&&k.ui.toast("Not painted yet")},chat:_=>k.ui&&k.ui.chat(_),fade:_=>k.ui&&k.ui.fade(_),step:(_,M)=>c.step(_,M),enter:(_,M,v)=>{k.here=M?M.id:null,c.setSpace(M?"room":"hall"),M&&v!==""&&!a&&c.chime(),k.o.room&&k.o.room(M?M.id:null)},used:_=>k.ui&&k.ui.used(_),tap:()=>!!k.deco||!!k.ui&&k.ui.tapped(),soon:()=>{k.o.soon?k.o.soon():k.ui&&k.ui.toast("Coming soon")},door:()=>Jy(),area:_=>{k.ui&&k.ui.area(_),k.deco&&Ql(),k.o.area&&k.o.area(_.id)}});k.ui=new Xl(n,{nav:h,sound:c,get plan(){return k.plan},project:i_,thumb:Wy,leave:()=>k.o.leave(),paint:_=>k.o.paint(_),repaint:_=>k.o.repaint(_),share:_=>k.o.share(_),view:_=>k.o.view&&k.o.view(_),pick:_=>k.o.pick&&k.o.pick(_),soon:()=>{k.o.soon?k.o.soon():k.ui.toast("Coming soon")},quick:_=>k.o.quick&&k.o.quick(_),get arrange(){return k.o.arrange},get canAdd(){return k.o.canAdd},get visit(){return k.o.visit||null},get guestBook(){return!k.o.visit&&!k.o.tour&&!k.o.decoRoom&&k.o.guestBook},get visits(){return k.o.visits||null},get canView(){return!!k.o.view}}),h.attach(e);let u=_=>{k.shown&&k.door?.walk&&!r.contains(_.target)&&(h.skipApproach(),jl())};document.addEventListener("pointerdown",u,!0),document.addEventListener("keydown",u,!0),r.addEventListener("click",()=>{let _=k.o&&k.o.guide;if(!_)return;if(_==="soon"){h.toRope(()=>setTimeout(()=>{k.shown&&k.o.guide==="soon"&&k.o.soon&&k.o.soon()},1100));return}let M=Nd(_);if(!M)return;let v=M.w.items&&(M.w.items.find(b=>b.d)||M.w.items[0]);v&&M.a===h.plan?h.toItem(v):h.toRoom(_)}),t.addEventListener("pointerdown",_=>{if(!k.deco||k.grab||!k.spots.length||_.pointerType==="mouse"&&_.button!==0)return;let M=_.target.closest&&_.target.closest(".h3spot"),v=e.getBoundingClientRect(),b=M?k.spots.find(w=>w.el===M):_.target===e?e_(_.clientX-v.left,_.clientY-v.top):null;b&&(_.stopPropagation(),k.grab={m:b,id:_.pointerId,x0:_.clientX,y0:_.clientY,on:!1})},!0),window.addEventListener("pointermove",n_,{passive:!1}),window.addEventListener("pointerup",_=>Ed(_,!0)),window.addEventListener("pointercancel",_=>Ed(_,!1));let f="";k.fit=()=>{if(!k.shown)return;let _=e.clientWidth||window.innerWidth,M=e.clientHeight||window.innerHeight,v=window.devicePixelRatio||1,b=_+"x"+M+"@"+v;b!==f&&(f=b,l.resize(_,M,v),h.resize(_,M),k.ui.layout(),h.update(0),l.render())},window.addEventListener("resize",k.fit),window.ResizeObserver&&new ResizeObserver(k.fit).observe(e),window.addEventListener("keydown",_=>{if(!k.shown)return;let M=_.target;M&&(M.tagName==="INPUT"||M.tagName==="TEXTAREA")||k.deco||k.reveal||(k.ui.key(_)||h.key(_))&&_.preventDefault()}),t.addEventListener("pointerup",()=>{c.on&&c.start()},!0),document.addEventListener("visibilitychange",()=>{k.shown&&(document.hidden?c.rest():(c.wake(),k.lastT=0,l.dirty=!0))}),e.addEventListener("webglcontextrestored",()=>{l.dirty=!0});let d=window.matchMedia?.("(prefers-reduced-motion: reduce)"),g=0,y=0,m=[];k.lastT=0;let p=_=>{if(k.raf=0,!k.shown)return;let M=k.lastT?(_-k.lastT)/1e3:.016;k.lastT=_;let v=h.update(Math.min(M,.1));if(k.fx&&Id(_),k.door&&$y(_),k.relabelPending&&!h.walk&&Cd(),!(k.reveal&&(o_(_),!k.shown))){if(!d?.matches&&!k.deco&&!k.reveal&&!k.door&&!h.locked&&!h.walk&&!h.drag&&!h.tele&&l.visitors.update(l,M,k.ui.talker),l.dirty&&l.render(),k.deco&&Dd(),t_(),k.ui.talker&&k.ui.placeBub(),v&&g<Sd.length-1){if(M<.4&&m.push(M),m.length>=30){let b=m.sort((w,x)=>w-x)[15];m=[],y=b>.024?y+1:0,y>=2&&(y=0,g++,l.setQuality(Sd[g]),l.render())}}else v||(m=[]);k.raf=requestAnimationFrame(p)}};k.loop=()=>{k.raf||(k.lastT=0,k.raf=requestAnimationFrame(p))},window.__hall={get spots(){return k.spots},get world(){return k.world},get nav(){return k.nav},get ui(){return k.ui},get plan(){return k.plan},fontReady:Kh,stats:()=>k.world.stats()}}function r_(i){k||s_(i),k.o=i,k.sound.on=!!i.sound,k.sound.out&&k.sound.setOn(!!i.sound);let t=Xy(i),e=!k.plan,n=!k.shown;t!==k.sig&&(k.sig=t,qy(i)),Yh(k.world,k.ui.app.guestBook?i.guest:null),k.ui.syncBook(k.world.guest,i.guestUnread||0);let s=i.focus&&k.plan.all.items.find(l=>l.id===i.focus),r=()=>{k.nav.plan!==k.plan&&(k.nav.useArea(k.plan),k.world.setArea(k.plan),k.ui.area(k.plan),i.area&&i.area("main"))};if(!n){s&&k.nav.toItem(s);return}k.shown=!0,k.root.hidden=!1,document.body.classList.add("h3on"),k.quiet(!0),k.fit();let o=!i.enter&&k.mark&&Date.now()-k.mark.at<Fy?k.mark.b:null;if(o)k.nav.restore(o),k.ui.reset(),i.area&&i.area(k.nav.plan===k.plan?"main":k.nav.plan.id),s&&k.nav.toItem(s);else if(s){let l=k.plan;k.ui.reset(),r(),k.nav.jump(l.start.x,l.start.z,l.start.yaw,0),k.nav.toItem(s)}else{k.ui.reset(),r();let l=()=>{k.o.hint&&k.ui.hintStart()};if(Kl()){let c=k.nav.midSpot();k.nav.jump(c.x,c.z,c.yaw),l()}else k.nav.walkIn(i.enter&&!i.decoRoom?7.2:0,l),k.nav.walk?.approach&&Pd(k.nav.walk)}k.nav.update(0),k.world.render(),k.quiet(!1),k.loop(),e&&(document.documentElement.dataset.hall3d="1")}function X3(i,t){if(!k||!k.shown||!k.plan.rope||Kl()){t();return}let e=k.nav;e.jump(e.x,e.z,e.yaw,e.pitch),e.locked=!0,k.root.inert=!0,k.reveal={open:i,done:t,start:performance.now()}}function o_(i){let t=k.reveal,e=i-t.start,n=Math.min(1,e/650),s=n*n*(3-2*n);if(n<1){for(let[r,o]of[["rope:barrier",-1.1],["rope:sign",1.5]])for(let l of k.world.byZone.get(r)||[])l.matrix.makeTranslation(0,o*s,0),l.updateMatrixWorld(!0);k.world.dirty=!0}else if(t.open){let r=t.open;t.open=null,t.openedAt=i,r()}else i-t.openedAt>=900&&(k.reveal=null,t.done())}function q3(){if(!(!k||!k.shown)){try{k.mark={b:k.nav.bookmark(),at:Date.now()}}catch{k.mark=null}k.shown=!1,k.relabelPending&&(k.sig=""),k.reveal=null,k.root.inert=!1,jl(),k.ui.reset(),k.root.hidden=!0,document.body.classList.remove("h3on"),k.raf&&cancelAnimationFrame(k.raf),k.raf=0,k.sound.rest()}}export{q3 as closeHall,Ld as decoView,Kh as fontReady,W3 as hallOk,r_ as openHall,X3 as revealRope};
