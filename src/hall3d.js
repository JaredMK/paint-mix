var cu=0,jc=1,hu=2;var ao=1,uu=2,mr=3,ds=0,Rn=1,ei=2,Is=0,gr=1,Qc=2,th=3,eh=4,Va=5;var Xi=100,fu=101,du=102,pu=103,mu=104,lo=200,Ps=201,gu=202,xu=203,nh=204,ih=205,yu=206,_u=207,co=208,vu=209,Mu=210,bu=211,Su=212,wu=213,Tu=214,da=0,pa=1,ma=2,rr=3,ga=4,xa=5,ya=6,_a=7,sh=0,Eu=1,Au=2,Ei=0,rh=1,oh=2,ah=3,lh=4,ch=5,hh=6,uh=7;var fh=300,Ls=301,xr=302,Wa=303,Xa=304,or=1e3,Si=1001,va=1002,an=1003,Ru=1004;var ho=1005;var pn=1006,qa=1007;var ui=1008;var Xn=1009,dh=1010,ph=1011,yr=1012,Ya=1013,fi=1014,di=1015,pi=1016,Za=1017,Ja=1018,Ds=1020,mh=35902,gh=35899,xh=1021,yh=1022,mi=1023,Vi=1026,qi=1027,_h=1028,Ka=1029,ps=1030,$a=1031;var ja=1033,uo=33776,fo=33777,po=33778,mo=33779,Qa=35840,tl=35841,el=35842,nl=35843,il=36196,sl=37492,rl=37496,ol=37488,al=37489,go=37490,ll=37491,cl=37808,hl=37809,ul=37810,fl=37811,dl=37812,pl=37813,ml=37814,gl=37815,xl=37816,yl=37817,_l=37818,vl=37819,Ml=37820,bl=37821,Sl=36492,wl=36494,Tl=36495,El=36283,Al=36284,xo=36285,Rl=36286;var Wr=2300,Ma=2301,ua=2302,Xc=2303,qc=2400,Yc=2401,Zc=2402;var Cu=3200;var Cl=0,Iu=1,gi="",Mn="srgb",Xr="srgb-linear",qr="linear",Le="srgb";var fa=7680;var Pu=519,Lu=512,Du=513,Nu=514,vh=515,ku=516,Uu=517,Mh=518,bh=519,Ou=35044;var Sh="300 es",jn=2e3,Yr=2001;function Rp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fu(){let i=Zr("canvas");return i.style.display="block",i}var z0={},ar=null;function wh(...i){let t="THREE."+i.shift();ar?ar("log",t,...i):console.log(t,...i)}function Bu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function le(...i){i=Bu(i);let t="THREE."+i.shift();if(ar)ar("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=Bu(i);let t="THREE."+i.shift();if(ar)ar("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Vr(...i){let t=i.join(" ");t in z0||(z0[t]=!0,le(...i))}function zu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gu={[da]:da,[ma]:ya,[ga]:ga,[rr]:xa,[pa]:pa,[ya]:ma,[_a]:_a,[xa]:rr},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wc=Math.PI/180,ba=180/Math.PI;function yo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function Ip(i,t){return(i%t+t)%t}function Tc(i,t,e){return(1-e)*i+e*t}function Hu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pp(i,t){if(t.constructor===Float32Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Lp(i,t){if(t.constructor===Float32Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Me=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let c=n[s+0],a=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(f!==y||c!==u||a!==d||h!==p){let g=c*u+a*d+h*p+f*y;g<0&&(u=-u,d=-d,p=-p,y=-y,g=-g);let m=1-l;if(g<.9995){let _=Math.acos(g),M=Math.sin(_);m=Math.sin(m*_)/M,l=Math.sin(l*_)/M,c=c*m+u*l,a=a*m+d*l,h=h*m+p*l,f=f*m+y*l}else{c=c*m+u*l,a=a*m+d*l,h=h*m+p*l,f=f*m+y*l;let _=1/Math.sqrt(c*c+a*a+h*h+f*f);c*=_,a*=_,h*=_,f*=_}}t[e]=c,t[e+1]=a,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],c=n[s+1],a=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=l*p+h*f+c*d-a*u,t[e+1]=c*p+h*u+a*f-l*d,t[e+2]=a*p+h*d+l*u-c*f,t[e+3]=h*p-l*f-c*u-a*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,c=Math.sin,a=l(n/2),h=l(s/2),f=l(r/2),u=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*f+a*d*p,this._y=a*d*f-u*h*p,this._z=a*h*p+u*d*f,this._w=a*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+a*d*p,this._y=a*d*f-u*h*p,this._z=a*h*p-u*d*f,this._w=a*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-a*d*p,this._y=a*d*f+u*h*p,this._z=a*h*p+u*d*f,this._w=a*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-a*d*p,this._y=a*d*f+u*h*p,this._z=a*h*p-u*d*f,this._w=a*h*f+u*d*p;break;case"YZX":this._x=u*h*f+a*d*p,this._y=a*d*f+u*h*p,this._z=a*h*p-u*d*f,this._w=a*h*f-u*d*p;break;case"XZY":this._x=u*h*f-a*d*p,this._y=a*d*f-u*h*p,this._z=a*h*p+u*d*f,this._w=a*h*f+u*d*p;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],c=e[9],a=e[2],h=e[6],f=e[10],u=n+l+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-a)*d,this._z=(o-s)*d}else if(n>l&&n>f){let d=2*Math.sqrt(1+n-l-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+a)/d}else if(l>f){let d=2*Math.sqrt(1+l-n-f);this._w=(r-a)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-l);this._w=(o-s)/d,this._x=(r+a)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,c=e._y,a=e._z,h=e._w;return this._x=n*h+o*l+s*a-r*c,this._y=s*h+o*c+r*l-n*a,this._z=r*h+o*a+n*c-s*l,this._w=o*h-n*l-s*c-r*a,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let c=1-e;if(l<.9995){let a=Math.acos(l),h=Math.sin(a);c=Math.sin(c*a)/h,e=Math.sin(e*a)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(G0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(G0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,c=t.w,a=2*(o*s-l*n),h=2*(l*e-r*s),f=2*(r*n-o*e);return this.x=e+c*a+o*f-l*h,this.y=n+c*h+l*a-r*f,this.z=s+c*f+r*h-o*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*o-n*c,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ec.copy(this).projectOnVector(t),this.sub(Ec)}reflect(t){return this.sub(Ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ec=new K,G0=new Qn,he=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,c,a){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,c,a)}set(t,e,n,s,r,o,l,c,a){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],c=n[6],a=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],y=s[0],g=s[3],m=s[6],_=s[1],M=s[4],v=s[7],T=s[2],S=s[5],x=s[8];return r[0]=o*y+l*_+c*T,r[3]=o*g+l*M+c*S,r[6]=o*m+l*v+c*x,r[1]=a*y+h*_+f*T,r[4]=a*g+h*M+f*S,r[7]=a*m+h*v+f*x,r[2]=u*y+d*_+p*T,r[5]=u*g+d*M+p*S,r[8]=u*m+d*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],h=t[8];return e*o*h-e*l*a-n*r*h+n*l*c+s*r*a-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],h=t[8],f=h*o-l*a,u=l*c-h*r,d=a*r-o*c,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=f*y,t[1]=(s*a-h*n)*y,t[2]=(l*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-l*e)*y,t[6]=d*y,t[7]=(n*c-a*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let c=Math.cos(r),a=Math.sin(r);return this.set(n*c,n*a,-n*(c*o+a*l)+o+t,-s*a,s*c,-s*(-a*o+c*l)+l+e,0,0,1),this}scale(t,e){return Vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ac.makeScale(t,e)),this}rotate(t){return Vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ac.makeRotation(-t)),this}translate(t,e){return Vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ac=new he,H0=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),V0=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dp(){let i={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xr]:{primaries:t,whitePoint:n,transfer:qr,toXYZ:H0,fromXYZ:V0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:H0,fromXYZ:V0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var ve=Dp();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xs,Sa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xs===void 0&&(Xs=Zr("canvas")),Xs.width=t.width,Xs.height=t.height;let s=Xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Np=0,lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=yo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Rc(s[o].image)):r.push(Rc(s[o]))}else r=Rc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var kp=0,Cc=new K,mn=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Si,s=Si,r=pn,o=ui,l=mi,c=Xn,a=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=yo(),this.name="",this.source=new lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=a,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case or:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case or:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=fh;mn.DEFAULT_ANISOTROPY=1;var qe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,a=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],y=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(p+g)<.1&&Math.abs(a+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(a+1)/2,v=(d+1)/2,T=(m+1)/2,S=(h+u)/4,x=(f+y)/4,b=(p+g)/4;return M>v&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(f-y)/_,this.z=(u-h)/_,this.w=Math.acos((a+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wa=class extends wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new lr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends wa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jr=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Bt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,c,a,h,f,u,d,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,c,a,h,f,u,d,p,y,g)}set(t,e,n,s,r,o,l,c,a,h,f,u,d,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=l,m[13]=c,m[2]=a,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),o=1/qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(s),a=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=l*h,y=l*f;e[0]=c*h,e[4]=-c*f,e[8]=a,e[1]=d+p*a,e[5]=u-y*a,e[9]=-l*c,e[2]=y-u*a,e[6]=p+d*a,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,p=a*h,y=a*f;e[0]=u+y*l,e[4]=p*l-d,e[8]=o*a,e[1]=o*f,e[5]=o*h,e[9]=-l,e[2]=d*l-p,e[6]=y+u*l,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,p=a*h,y=a*f;e[0]=u-y*l,e[4]=-o*f,e[8]=p+d*l,e[1]=d+p*l,e[5]=o*h,e[9]=y-u*l,e[2]=-o*a,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=l*h,y=l*f;e[0]=c*h,e[4]=p*a-d,e[8]=u*a+y,e[1]=c*f,e[5]=y*a+u,e[9]=d*a-p,e[2]=-a,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*a,p=l*c,y=l*a;e[0]=c*h,e[4]=y-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-l*h,e[2]=-a*h,e[6]=d*f+p,e[10]=u-y*f}else if(t.order==="XZY"){let u=o*c,d=o*a,p=l*c,y=l*a;e[0]=c*h,e[4]=-f,e[8]=a*h,e[1]=u*f+y,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=l*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Up,t,Op)}lookAt(t,e,n){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ns.crossVectors(n,Bn),ns.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ns.crossVectors(n,Bn)),ns.normalize(),Xo.crossVectors(Bn,ns),s[0]=ns.x,s[4]=Xo.x,s[8]=Bn.x,s[1]=ns.y,s[5]=Xo.y,s[9]=Bn.y,s[2]=ns.z,s[6]=Xo.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],c=n[8],a=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],y=n[6],g=n[10],m=n[14],_=n[3],M=n[7],v=n[11],T=n[15],S=s[0],x=s[4],b=s[8],w=s[12],A=s[1],L=s[5],P=s[9],B=s[13],E=s[2],O=s[6],I=s[10],N=s[14],C=s[3],R=s[7],z=s[11],U=s[15];return r[0]=o*S+l*A+c*E+a*C,r[4]=o*x+l*L+c*O+a*R,r[8]=o*b+l*P+c*I+a*z,r[12]=o*w+l*B+c*N+a*U,r[1]=h*S+f*A+u*E+d*C,r[5]=h*x+f*L+u*O+d*R,r[9]=h*b+f*P+u*I+d*z,r[13]=h*w+f*B+u*N+d*U,r[2]=p*S+y*A+g*E+m*C,r[6]=p*x+y*L+g*O+m*R,r[10]=p*b+y*P+g*I+m*z,r[14]=p*w+y*B+g*N+m*U,r[3]=_*S+M*A+v*E+T*C,r[7]=_*x+M*L+v*O+T*R,r[11]=_*b+M*P+v*I+T*z,r[15]=_*w+M*B+v*N+T*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],c=t[9],a=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],y=t[7],g=t[11],m=t[15],_=c*d-a*u,M=l*d-a*f,v=l*u-c*f,T=o*d-a*h,S=o*u-c*h,x=o*f-l*h;return e*(y*_-g*M+m*v)-n*(p*_-g*T+m*S)+s*(p*M-y*T+m*x)-r*(p*v-y*S+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],a=t[6],h=t[10];return e*(o*h-l*a)-n*(r*h-l*c)+s*(r*a-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],y=t[13],g=t[14],m=t[15],_=e*l-n*o,M=e*c-s*o,v=e*a-r*o,T=n*c-s*l,S=n*a-r*l,x=s*a-r*c,b=h*y-f*p,w=h*g-u*p,A=h*m-d*p,L=f*g-u*y,P=f*m-d*y,B=u*m-d*g,E=_*B-M*P+v*L+T*A-S*w+x*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/E;return t[0]=(l*B-c*P+a*L)*O,t[1]=(s*P-n*B-r*L)*O,t[2]=(y*x-g*S+m*T)*O,t[3]=(u*S-f*x-d*T)*O,t[4]=(c*A-o*B-a*w)*O,t[5]=(e*B-s*A+r*w)*O,t[6]=(g*v-p*x-m*M)*O,t[7]=(h*x-u*v+d*M)*O,t[8]=(o*P-l*A+a*b)*O,t[9]=(n*A-e*P-r*b)*O,t[10]=(p*S-y*v+m*_)*O,t[11]=(f*v-h*S-d*_)*O,t[12]=(l*w-o*L-c*b)*O,t[13]=(e*L-n*w+s*b)*O,t[14]=(y*M-p*T-g*_)*O,t[15]=(h*T-f*M+u*_)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,c=t.z,a=r*o,h=r*l;return this.set(a*o+n,a*l-s*c,a*c+s*l,0,a*l+s*c,h*l+n,h*c-s*o,0,a*c-s*l,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,c=e._w,a=r+r,h=o+o,f=l+l,u=r*a,d=r*h,p=r*f,y=o*h,g=o*f,m=l*f,_=c*a,M=c*h,v=c*f,T=n.x,S=n.y,x=n.z;return s[0]=(1-(y+m))*T,s[1]=(d+v)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(u+m))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(p+M)*x,s[9]=(g-_)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=qs.set(s[0],s[1],s[2]).length(),l=qs.set(s[4],s[5],s[6]).length(),c=qs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ai.copy(this);let a=1/o,h=1/l,f=1/c;return ai.elements[0]*=a,ai.elements[1]*=a,ai.elements[2]*=a,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=f,ai.elements[9]*=f,ai.elements[10]*=f,e.setFromRotationMatrix(ai),n.x=o,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,o,l=jn,c=!1){let a=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,y;if(c)p=r/(o-r),y=o*r/(o-r);else if(l===jn)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(l===Yr)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=h,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=f,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=p,a[14]=y,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=jn,c=!1){let a=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,y;if(c)p=1/(o-r),y=o/(o-r);else if(l===jn)p=-2/(o-r),y=-(o+r)/(o-r);else if(l===Yr)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=h,a[4]=0,a[8]=0,a[12]=u,a[1]=0,a[5]=f,a[9]=0,a[13]=d,a[2]=0,a[6]=0,a[10]=p,a[14]=y,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qs=new K,ai=new Bt,Up=new K(0,0,0),Op=new K(1,1,1),ns=new K,Xo=new K,Bn=new K,W0=new Bt,X0=new Qn,ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],c=s[1],a=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,a),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,a)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(Se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,a),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,a),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return W0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(W0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return X0.setFromEuler(this),this.setFromQuaternion(X0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fp=0,q0=new K,Ys=new Qn,Oi=new Bt,qo=new K,Br=new K,Bp=new K,zp=new Qn,Y0=new K(1,0,0),Z0=new K(0,1,0),J0=new K(0,0,1),K0={type:"added"},Gp={type:"removed"},Zs={type:"childadded",child:null},Ic={type:"childremoved",child:null},Pn=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new ln,n=new Qn,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new he}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(Y0,t)}rotateY(t){return this.rotateOnAxis(Z0,t)}rotateZ(t){return this.rotateOnAxis(J0,t)}translateOnAxis(t,e){return q0.copy(t).applyQuaternion(this.quaternion),this.position.add(q0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Y0,t)}translateY(t){return this.translateOnAxis(Z0,t)}translateZ(t){return this.translateOnAxis(J0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qo.copy(t):qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Br,qo,this.up):Oi.lookAt(qo,Br,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Oi),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(K0),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gp),Ic.child=t,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(K0),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,Bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let a=0,h=c.length;a<h;a++){let f=c[a];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,a=this.material.length;c<a;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),a=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),a.length>0&&(n.textures=a),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(l){let c=[];for(let a in l){let h=l[a];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pn.DEFAULT_UP=new K(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hp={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,c=this._grip,a=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(a&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),m=this._getHandJoint(a,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=a.joints["index-finger-tip"],f=a.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;a.inputState.pinching&&u>d+p?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!a.inputState.pinching&&u<=d-p&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),a!==null&&(a.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Pc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Ip(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Pc(o,r,t+1/3),this.g=Pc(o,r,t),this.b=Pc(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=Vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return ve.workingToColorSpace(vn.copy(this),t),Math.round(Se(vn.r*255,0,255))*65536+Math.round(Se(vn.g*255,0,255))*256+Math.round(Se(vn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),c,a,h=(l+o)/2;if(l===o)c=0,a=0;else{let f=o-l;switch(a=h<=.5?f/(o+l):f/(2-o-l),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=a,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Mn){ve.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(Yo);let n=Tc(is.h,Yo.h,e),s=Tc(is.s,Yo.s,e),r=Tc(is.l,Yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Te;Te.NAMES=Vu;var Kr=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new K,Fi=new K,Lc=new K,Bi=new K,Js=new K,Ks=new K,$0=new K,Dc=new K,Nc=new K,kc=new K,Uc=new qe,Oc=new qe,Fc=new qe,as=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Fi.subVectors(n,e),Lc.subVectors(t,e);let o=li.dot(li),l=li.dot(Fi),c=li.dot(Lc),a=Fi.dot(Fi),h=Fi.dot(Lc),f=o*a-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(a*c-l*h)*u,p=(o*h-l*c)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,o,l,c){return this.getBarycoord(t,e,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(l,Bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Uc.setScalar(0),Oc.setScalar(0),Fc.setScalar(0),Uc.fromBufferAttribute(t,e),Oc.fromBufferAttribute(t,n),Fc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Uc,r.x),o.addScaledVector(Oc,r.y),o.addScaledVector(Fc,r.z),o}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Fi.subVectors(t,e),li.cross(Fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),li.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Js.subVectors(s,n),Ks.subVectors(r,n),Dc.subVectors(t,n);let c=Js.dot(Dc),a=Ks.dot(Dc);if(c<=0&&a<=0)return e.copy(n);Nc.subVectors(t,s);let h=Js.dot(Nc),f=Ks.dot(Nc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*a;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Js,o);kc.subVectors(t,r);let d=Js.dot(kc),p=Ks.dot(kc);if(p>=0&&d<=p)return e.copy(r);let y=d*a-c*p;if(y<=0&&a>=0&&p<=0)return l=a/(a-p),e.copy(n).addScaledVector(Ks,l);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return $0.subVectors(r,s),l=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector($0,l);let m=1/(g+y+u);return o=y*m,l=u*m,e.copy(n).addScaledVector(Js,o).addScaledVector(Ks,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ls=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zo.copy(n.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),Jo.subVectors(this.max,zr),$s.subVectors(t.a,zr),js.subVectors(t.b,zr),Qs.subVectors(t.c,zr),ss.subVectors(js,$s),rs.subVectors(Qs,js),Ss.subVectors($s,Qs);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ss.z,Ss.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ss.z,0,-Ss.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ss.y,Ss.x,0];return!Bc(e,$s,js,Qs,Jo)||(e=[1,0,0,0,1,0,0,0,1],!Bc(e,$s,js,Qs,Jo))?!1:(Ko.crossVectors(ss,rs),e=[Ko.x,Ko.y,Ko.z],Bc(e,$s,js,Qs,Jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new K,new K,new K,new K,new K,new K,new K,new K],ci=new K,Zo=new ls,$s=new K,js=new K,Qs=new K,ss=new K,rs=new K,Ss=new K,zr=new K,Jo=new K,Ko=new K,ws=new K;function Bc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ws.fromArray(i,r);let l=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),c=t.dot(ws),a=e.dot(ws),h=n.dot(ws);if(Math.max(-Math.max(c,a,h),Math.min(c,a,h))>l)return!1}return!0}var je=new K,$o=new Me,Vp=0,Gn=class extends wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ou,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=t!==void 0?Th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$o.fromBufferAttribute(this,e),$o.applyMatrix3(t),this.setXY(e,$o.x,$o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lp(t,this.array)}};var As=class extends Gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rs=class extends Gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var We=class extends Gn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wp=new ls,Gr=new K,zc=new K,ur=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(zc)),this.expandByPoint(Gr.copy(t.center).sub(zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xp=0,$n=new Bt,Gc=new Pn,tr=new K,zn=new ls,Hr=new ls,on=new K,Vn=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rp(t)?Rs:As)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return Gc.lookAt(t),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Hr.setFromBufferAttribute(l),this.morphTargetsRelative?(on.addVectors(zn.min,Hr.min),zn.expandByPoint(on),on.addVectors(zn.max,Hr.max),zn.expandByPoint(on)):(zn.expandByPoint(Hr.min),zn.expandByPoint(Hr.max))}zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],c=this.morphTargetsRelative;for(let a=0,h=l.count;a<h;a++)on.fromBufferAttribute(l,a),c&&(tr.fromBufferAttribute(t,a),on.add(tr)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],c=[],a=new Uint8Array(n.count);for(let w=0;w<n.count;w++)l[w]=new K,c[w]=new K;let h=new K,f=new K,u=new K,d=new Me,p=new Me,y=new Me,g=new K,m=new K;function _(w,A,L){a[w]=a[A]=a[L]=1,h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,L),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,A),y.fromBufferAttribute(r,L),f.sub(h),u.sub(h),p.sub(d),y.sub(d);let P=1/(p.x*y.y-y.x*p.y);isFinite(P)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-y.x).multiplyScalar(P),l[w].add(g),l[A].add(g),l[L].add(g),c[w].add(m),c[A].add(m),c[L].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,A=M.length;w<A;++w){let L=M[w],P=L.start,B=L.count;for(let E=P,O=P+B;E<O;E+=3)_(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let v=new K,T=new K,S=new K,x=new K;function b(w){S.fromBufferAttribute(s,w),x.copy(S);let A=l[w];v.copy(A),v.sub(S.multiplyScalar(S.dot(A))).normalize(),T.crossVectors(x,A);let P=T.dot(c[w])<0?-1:1;o.setXYZW(w,v.x,v.y,v.z,P)}for(let w=0,A=n.count;w<A;++w)a[w]&&b(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new K,r=new K,o=new K,l=new K,c=new K,a=new K,h=new K,f=new K;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),a.fromBufferAttribute(n,g),l.add(h),c.add(h),a.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,a.x,a.y,a.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(l,c){let a=l.array,h=l.itemSize,f=l.normalized,u=new a.constructor(c.length*h),d=0,p=0;for(let y=0,g=c.length;y<g;y++){l.isInterleavedBufferAttribute?d=c[y]*l.data.stride+l.offset:d=c[y]*h;for(let m=0;m<h;m++)u[p++]=a[d++]}return new Gn(u,h,f)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],a=t(c,n);e.setAttribute(l,a)}let r=this.morphAttributes;for(let l in r){let c=[],a=r[l];for(let h=0,f=a.length;h<f;h++){let u=a[h],d=t(u,n);c.push(d)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let a=o[l];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let a in c)c[a]!==void 0&&(t[a]=c[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let a=n[c];t.data.attributes[c]=a.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let a=this.morphAttributes[c],h=[];for(let f=0,u=a.length;f<u;f++){let d=a[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let a in s){let h=s[a];this.setAttribute(a,h.clone(e))}let r=t.morphAttributes;for(let a in r){let h=[],f=r[a];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[a]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let a=0,h=o.length;a<h;a++){let f=o[a];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hc=new K,qp=new K,Yp=new he,hi=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hc.subVectors(n,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yp.getNormalMatrix(t),s=this.coplanarPoint(Hc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zp=0,cs=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=yo(),this.name="",this.type="Material",this.blending=gr,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=ih,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gi=new K,Vc=new K,jo=new K,Qo=new K,$r=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vc.copy(t).add(e).multiplyScalar(.5),jo.copy(e).sub(t).normalize(),Qo.copy(this.origin).sub(Vc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jo),l=Qo.dot(this.direction),c=-Qo.dot(jo),a=Qo.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*c-l,u=o*l-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*l)+u*(o*f+u+2*c)+a}else u=r,f=Math.max(0,-(o*u+l)),d=-f*f+u*(u+2*c)+a;else u=-r,f=Math.max(0,-(o*u+l)),d=-f*f+u*(u+2*c)+a;else u<=-p?(f=Math.max(0,-(-o*r+l)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+a):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+a):(f=Math.max(0,-(o*r+l)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+a);else u=o>0?-r:r,f=Math.max(0,-(o*u+l)),d=-f*f+u*(u+2*c)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Vc).addScaledVector(jo,u),d}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,c,a=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return a>=0?(n=(t.min.x-u.x)*a,s=(t.max.x-u.x)*a):(n=(t.max.x-u.x)*a,s=(t.min.x-u.x)*a),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(l=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,c=l.x,a=l.y,h=l.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,y=e.y-o.y,g=e.z-o.z,m=n.x-o.x,_=n.y-o.y,M=n.z-o.z,v=Math.abs(c),T=Math.abs(a),S=Math.abs(h),x,b,w,A,L,P,B,E,O,I,N,C;if(v>=T&&v>=S?(w=c,P=f,O=p,C=m,c>=0?(x=a,b=h,A=u,L=d,B=y,E=g,I=_,N=M):(x=h,b=a,A=d,L=u,B=g,E=y,I=M,N=_)):T>=S?(w=a,P=u,O=y,C=_,a>=0?(x=h,b=c,A=d,L=f,B=g,E=p,I=M,N=m):(x=c,b=h,A=f,L=d,B=p,E=g,I=m,N=M)):(w=h,P=d,O=g,C=M,h>=0?(x=c,b=a,A=f,L=u,B=p,E=y,I=m,N=_):(x=a,b=c,A=u,L=f,B=y,E=p,I=_,N=m)),w===0)return null;let R=x/w,z=b/w,U=1/w,V=A-R*P,Z=L-z*P,W=B-R*O,tt=E-z*O,ht=I-R*C,ct=N-z*C,j=ht*tt-ct*W,yt=V*ct-Z*ht,At=W*Z-tt*V;if(s){if(j<0||yt<0||At<0)return null}else if((j<0||yt<0||At<0)&&(j>0||yt>0||At>0))return null;let _t=j+yt+At;if(_t===0)return null;let re=U*(j*P+yt*O+At*C);return(_t>0?re<0:re>0)?null:this.at(re/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ti=class extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},j0=new Bt,Ts=new $r,ta=new ur,Q0=new K,ea=new K,na=new K,ia=new K,Wc=new K,sa=new K,tu=new K,ra=new K,He=class extends Pn{constructor(t=new Vn,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){sa.set(0,0,0);for(let c=0,a=r.length;c<a;c++){let h=l[c],f=r[c];h!==0&&(Wc.fromBufferAttribute(f,t),o?sa.addScaledVector(Wc,h):sa.addScaledVector(Wc.sub(e),h))}e.add(sa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(ta.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(ta,Q0)===null||Ts.origin.distanceToSquared(Q0)>(t.far-t.near)**2))&&(j0.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(j0),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,a=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,T=M;v<T;v+=3){let S=l.getX(v),x=l.getX(v+1),b=l.getX(v+2);s=oa(this,m,t,n,a,h,f,S,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let _=l.getX(g),M=l.getX(g+1),v=l.getX(g+2);s=oa(this,o,t,n,a,h,f,_,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,T=M;v<T;v+=3){let S=v,x=v+1,b=v+2;s=oa(this,m,t,n,a,h,f,S,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let _=g,M=g+1,v=g+2;s=oa(this,o,t,n,a,h,f,_,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Jp(i,t,e,n,s,r,o,l){let c;if(t.side===Rn?c=n.intersectTriangle(o,r,s,!0,l):c=n.intersectTriangle(s,r,o,t.side===ds,l),c===null)return null;ra.copy(l),ra.applyMatrix4(i.matrixWorld);let a=e.ray.origin.distanceTo(ra);return a<e.near||a>e.far?null:{distance:a,point:ra.clone(),object:i}}function oa(i,t,e,n,s,r,o,l,c,a){i.getVertexPosition(l,ea),i.getVertexPosition(c,na),i.getVertexPosition(a,ia);let h=Jp(i,t,e,n,ea,na,ia,tu);if(h){let f=new K;as.getBarycoord(tu,ea,na,ia,f),s&&(h.uv=as.getInterpolatedAttribute(s,l,c,a,f,new Me)),r&&(h.uv1=as.getInterpolatedAttribute(r,l,c,a,f,new Me)),o&&(h.normal=as.getInterpolatedAttribute(o,l,c,a,f,new K),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:c,c:a,normal:new K,materialIndex:0};as.getNormal(ea,na,ia,u.normal),h.face=u,h.barycoord=f}return h}var Ea=class extends mn{constructor(t=null,e=1,n=1,s,r,o,l,c,a=an,h=an,f,u){super(null,o,l,c,a,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Es=new ur,Kp=new Me(.5,.5),aa=new K,Cs=class{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,o=new hi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],c=r[2],a=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],y=r[9],g=r[10],m=r[11],_=r[12],M=r[13],v=r[14],T=r[15];if(s[0].setComponents(a-o,d-h,m-p,T-_).normalize(),s[1].setComponents(a+o,d+h,m+p,T+_).normalize(),s[2].setComponents(a+l,d+f,m+y,T+M).normalize(),s[3].setComponents(a-l,d-f,m-y,T-M).normalize(),n)s[4].setComponents(c,u,g,v).normalize(),s[5].setComponents(a-c,d-u,m-g,T-v).normalize();else if(s[4].setComponents(a-c,d-u,m-g,T-v).normalize(),e===jn)s[5].setComponents(a+c,d+u,m+g,T+v).normalize();else if(e===Yr)s[5].setComponents(c,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=Kp.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(aa.x=s.normal.x>0?t.max.x:t.min.x,aa.y=s.normal.y>0?t.max.y:t.min.y,aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eu=new Bt,Aa=class i{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cs),n[s].setFromProjectionMatrix(eu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var jr=class extends mn{constructor(t=[],e=Ls,n,s,r,o,l,c,a,h){super(t,e,n,s,r,o,l,c,a,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qr=class extends mn{constructor(t,e,n,s,r,o,l,c,a){super(t,e,n,s,r,o,l,c,a),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wi=class extends mn{constructor(t,e,n=fi,s,r,o,l=an,c=an,a,h=Vi,f=1){if(h!==Vi&&h!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,l,c,h,n,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},to=class extends Wi{constructor(t,e=fi,n=Ls,s,r,o=an,l=an,c,a=Vi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,c,a),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},eo=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fr=class i extends Vn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],a=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(f,2));function p(y,g,m,_,M,v,T,S,x,b,w){let A=v/x,L=T/b,P=v/2,B=T/2,E=S/2,O=x+1,I=b+1,N=0,C=0,R=new K;for(let z=0;z<I;z++){let U=z*L-B;for(let V=0;V<O;V++){let Z=V*A-P;R[y]=Z*_,R[g]=U*M,R[m]=E,a.push(R.x,R.y,R.z),R[y]=0,R[g]=0,R[m]=S>0?1:-1,h.push(R.x,R.y,R.z),f.push(V/x),f.push(1-z/b),N+=1}}for(let z=0;z<b;z++)for(let U=0;U<x;U++){let V=u+U+O*z,Z=u+U+O*(z+1),W=u+(U+1)+O*(z+1),tt=u+(U+1)+O*z;c.push(V,Z,tt),c.push(Z,W,tt),C+=6}l.addGroup(d,C,w),d+=C,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var no=class i extends Vn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),c=Math.floor(s),a=l+1,h=c+1,f=t/l,u=e/c,d=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let _=m*u-o;for(let M=0;M<a;M++){let v=M*f-r;p.push(v,-_,0),y.push(0,0,1),g.push(M/l),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<l;_++){let M=_+a*m,v=_+a*(m+1),T=_+1+a*(m+1),S=_+1+a*m;d.push(M,v,S),d.push(v,T,S)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},io=class i extends Vn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let l=[],c=[],a=[],h=[],f=t,u=(e-t)/s,d=new K,p=new Me;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),c.push(d.x,d.y,d.z),a.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let y=0;y<s;y++){let g=y*(n+1);for(let m=0;m<n;m++){let _=m+g,M=_,v=_+n+1,T=_+n+2,S=_+1;l.push(M,v,S),l.push(v,T,S)}}this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function Ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(nu(s))s.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(nu(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=Ns(i[e]);for(let s in n)t[s]=n[s]}return t}function nu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $p(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Wu={clone:Ns,merge:bn},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ti=class extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=$p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new he().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ra=class extends Ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ca=class extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ia=class extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},dr=class extends cs{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Te(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function la(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pa=class extends hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],c=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Yc:r=t,l=2*e-n;break;case Zc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yc:o=t,c=2*n-e;break;case Zc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let a=(n-e)*.5,h=this.valueSize;this._weightPrev=a/(e-l),this._weightNext=a/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),y=p*p,g=y*p,m=-u*g+2*u*y-u*p,_=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*p+1,M=(-1-d)*g+(1.5+d)*y+.5*p,v=d*g-d*y;for(let T=0;T!==l;++T)r[T]=m*o[h+T]+_*o[a+T]+M*o[c+T]+v*o[f+T];return r}},La=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==l;++u)r[u]=o[a+u]*f+o[c+u]*h;return r}},Da=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Na=class extends hs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),y=1-p;for(let g=0;g!==l;++g)r[g]=o[a+g]*y+o[c+g]*p;return r}let u=l*2,d=t-1;for(let p=0;p!==l;++p){let y=o[a+p],g=o[c+p],m=d*u+p*2,_=f[m],M=f[m+1],v=t*u+p*2,T=h[v],S=h[v+1],x=em(n,e,_,T,s);r[p]=Xu(x,y,M,S,g)}return r}};function Xu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function tm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function em(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=Xu(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=tm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),la(t.settings)&&(n.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Na(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case Ma:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break;case Xc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return le("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return ua;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;la(this.settings)&&(iu(this.settings.inTangents,t),iu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;la(this.settings)&&(su(this.settings.inTangents,t),su(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){ce("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){ce("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(s!==void 0&&Cp(s))for(let l=0,c=s.length;l!==c;++l){let a=s[l];if(isNaN(a)){ce("KeyframeTrack: Value is not a valid number.",this,l,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=t.length-1,o=1;for(let l=1;l<r;++l){let c=!1,a=t[l],h=t[l+1];if(a!==h&&(l!==1||a!==t[0]))if(s)c=!0;else{let f=l*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let y=e[f+p];if(y!==e[u+p]||y!==e[d+p]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let f=l*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,c=o*n,a=0;a!==n;++a)e[c+a]=e[l+a];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,la(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function iu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function su(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Ma;var us=class extends Wn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Wr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};ka.prototype.ValueTypeName="color";var Ua=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Ua.prototype.ValueTypeName="number";var Oa=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),a=t*l;for(let h=a+l;a!==h;a+=4)Qn.slerpFlat(r,0,o,a-l,o,a,c);return r}},so=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Wn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Wr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Fa.prototype.ValueTypeName="vector";var Ba=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,c,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return a.push(h,f),this},this.removeHandler=function(h){let f=a.indexOf(h);return f!==-1&&a.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=a.length;f<u;f+=2){let d=a[f],p=a[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qu=new Ba,za=class{constructor(t){this.manager=t!==void 0?t:qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=new K,ha=new Qn,bi=new K,ro=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ca,ha,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ca,ha,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},os=new K,ru=new Me,ou=new Me,An=class extends ro{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,ru,ou),e.subVectors(ou,ru)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,a=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/a,s*=o.width/c,n*=o.height/a}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ga=class extends ro{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,o=r+a*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var nr=-90,ir=1,pr=class extends Pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new An(nr,ir,t,e);r.layers=this.layers,this.add(r);let o=new An(nr,ir,t,e);o.layers=this.layers,this.add(o);let l=new An(nr,ir,t,e);l.layers=this.layers,this.add(l);let c=new An(nr,ir,t,e);c.layers=this.layers,this.add(c);let a=new An(nr,ir,t,e);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,c]=e;for(let a of e)this.remove(a);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let a of e)this.add(a),a.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,c,a,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ha=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ah="\\[\\]\\.:\\/",nm=new RegExp("["+Ah+"]","g"),Rh="[^"+Ah+"]",im="[^"+Ah.replace("\\.","")+"]",sm=/((?:WC+[\/:])*)/.source.replace("WC",Rh),rm=/(WCOD+)?/.source.replace("WCOD",im),om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),lm=new RegExp("^"+sm+rm+om+am+"$"),cm=["material","materials","bones","map"],Jc=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nm,"")}static parseTrackName(t){let e=lm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let a=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===a){a=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(a!==void 0){if(t[a]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let o=t[s];if(o===void 0){let a=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+a+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Jc;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var av=new Float32Array(1);var au=new Bt,oo=class{constructor(t,e,n=0,s=1/0){this.ray=new $r(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ce("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return au.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(au),this}intersectObject(t,e=!0,n=[]){return Kc(t,this,n,e),n.sort(lu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Kc(t[s],this,n,e);return n.sort(lu),n}};function lu(i,t){return i.distance-t.distance}function Kc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)Kc(r[o],t,e,!0)}}var $c=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ch(i,t,e,n){let s=hm(n);switch(e){case xh:return i*t;case _h:return i*t/s.components*s.byteLength;case Ka:return i*t/s.components*s.byteLength;case ps:return i*t*2/s.components*s.byteLength;case $a:return i*t*2/s.components*s.byteLength;case yh:return i*t*3/s.components*s.byteLength;case mi:return i*t*4/s.components*s.byteLength;case ja:return i*t*4/s.components*s.byteLength;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:case nl:return Math.max(i,16)*Math.max(t,8)/4;case Qa:case el:return Math.max(i,8)*Math.max(t,8)/2;case il:case sl:case ol:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rl:case go:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sl:case wl:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case El:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xo:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hm(i){switch(i){case Xn:case dh:return{byteLength:1,components:1};case yr:case ph:case pi:return{byteLength:2,components:1};case Za:case Ja:return{byteLength:2,components:4};case fi:case Ya:case di:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function mf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fm(i){let t=new WeakMap;function e(l,c){let a=l.array,h=l.usage,f=a.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,a,h),l.onUploadCallback();let d;if(a instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)d=i.HALF_FLOAT;else if(a instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(a instanceof Int16Array)d=i.SHORT;else if(a instanceof Uint32Array)d=i.UNSIGNED_INT;else if(a instanceof Int32Array)d=i.INT;else if(a instanceof Int8Array)d=i.BYTE;else if(a instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:u,type:d,bytesPerElement:a.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,a){let h=c.array,f=c.updateRanges;if(i.bindBuffer(a,l),f.length===0)i.bufferSubData(a,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],y=f[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let y=f[d];i.bufferSubData(a,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let a=t.get(l);if(a===void 0)t.set(l,e(l,c));else if(a.version<l.version){if(a.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(a.buffer,l,c),a.version=l.version}}return{get:s,remove:r,update:o}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Em=`#ifdef USE_IRIDESCENCE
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
#endif`,Am=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,t1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c1=`PhysicalMaterial material;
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
#endif`,h1=`uniform sampler2D dfgLUT;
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
}`,u1=`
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b1=`#if defined( USE_POINTS_UV )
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
#endif`,S1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E1=`#if defined( USE_MORPHCOLORS )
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
#endif`,A1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`#ifdef USE_MORPHTARGETS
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
#endif`,C1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,k1=`#ifdef USE_NORMALMAP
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
#endif`,U1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$1=`float getShadowMask() {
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
}`,j1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform float backgroundBlurriness;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Pg=`#define MATCAP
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,kg=`#define PHONG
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
}`,Ug=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Bg=`#define TOON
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
}`,zg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:dm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:xm,alphatest_pars_fragment:ym,aomap_fragment:_m,aomap_pars_fragment:vm,batching_pars_vertex:Mm,batching_vertex:bm,begin_vertex:Sm,beginnormal_vertex:wm,bsdfs:Tm,iridescence_fragment:Em,bumpmap_pars_fragment:Am,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Im,clipping_planes_vertex:Pm,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:Nm,color_vertex:km,common:Um,defaultnormal_vertex:Om,displacementmap_pars_vertex:Fm,displacementmap_vertex:Bm,emissivemap_fragment:zm,emissivemap_pars_fragment:Gm,colorspace_fragment:Hm,colorspace_pars_fragment:Vm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:s1,envmap_vertex:Zm,fog_vertex:Jm,fog_pars_vertex:Km,fog_fragment:$m,fog_pars_fragment:jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:t1,lights_lambert_fragment:e1,lights_lambert_pars_fragment:n1,lights_pars_begin:i1,lights_toon_fragment:r1,lights_toon_pars_fragment:o1,lights_phong_fragment:a1,lights_phong_pars_fragment:l1,lights_physical_fragment:c1,lights_physical_pars_fragment:h1,lights_fragment_begin:u1,lights_fragment_maps:f1,lights_fragment_end:d1,lightprobes_pars_fragment:p1,logdepthbuf_fragment:m1,logdepthbuf_pars_fragment:g1,logdepthbuf_pars_vertex:x1,logdepthbuf_vertex:y1,map_fragment:_1,map_pars_fragment:v1,map_particle_fragment:M1,map_particle_pars_fragment:b1,metalnessmap_fragment:S1,metalnessmap_pars_fragment:w1,morphinstance_vertex:T1,morphcolor_vertex:E1,morphnormal_vertex:A1,morphtarget_pars_vertex:R1,morphtarget_vertex:C1,normal_fragment_begin:I1,normal_fragment_maps:P1,normal_pars_fragment:L1,normal_pars_vertex:D1,normal_vertex:N1,normalmap_pars_fragment:k1,clearcoat_normal_fragment_begin:U1,clearcoat_normal_fragment_maps:O1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:B1,opaque_fragment:z1,packing:G1,premultiplied_alpha_fragment:H1,project_vertex:V1,dithering_fragment:W1,dithering_pars_fragment:X1,roughnessmap_fragment:q1,roughnessmap_pars_fragment:Y1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:J1,shadowmap_vertex:K1,shadowmask_pars_fragment:$1,skinbase_vertex:j1,skinning_pars_vertex:Q1,skinning_vertex:tg,skinnormal_vertex:eg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:og,transmission_pars_fragment:ag,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:xg,depth_vert:yg,depth_frag:_g,distance_vert:vg,distance_frag:Mg,equirect_vert:bg,equirect_frag:Sg,linedashed_vert:wg,linedashed_frag:Tg,meshbasic_vert:Eg,meshbasic_frag:Ag,meshlambert_vert:Rg,meshlambert_frag:Cg,meshmatcap_vert:Ig,meshmatcap_frag:Pg,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ng,meshphong_frag:kg,meshphysical_vert:Ug,meshphysical_frag:Og,meshtoon_vert:Fg,meshtoon_frag:Bg,points_vert:zg,points_frag:Gg,shadow_vert:Hg,shadow_frag:Vg,sprite_vert:Wg,sprite_frag:Xg},kt={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Ri={basic:{uniforms:bn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:bn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:bn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:bn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:bn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Te(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:bn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:bn([kt.points,kt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:bn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:bn([kt.common,kt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:bn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:bn([kt.sprite,kt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:bn([kt.common,kt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:bn([kt.lights,kt.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Ri.physical={uniforms:bn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Il={r:0,b:0,g:0},qg=new Bt,gf=new he;gf.set(-1,0,0,0,1,0,0,0,1);function Yg(i,t,e,n,s,r){let o=new Te(0),l=s===!0?0:1,c,a,h=null,f=0,u=null;function d(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let v=_.backgroundBlurriness>0;M=t.get(M,v)}return M}function p(_){let M=!1,v=d(_);v===null?g(o,l):v&&v.isColor&&(g(v,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,M){let v=d(M);v&&v.isCubeTexture?(a===void 0&&(a=new He(new fr(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:Ns(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(T,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(a)),a.material.uniforms.envMap.value=v,a.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(qg.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(gf),a.material.toneMapped=ve.getTransfer(v.colorSpace)!==Le,(h!==v||f!==v.version||u!==i.toneMapping)&&(a.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),a.layers.enableAll(),_.unshift(a,a.geometry,a.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new He(new no(2,2),new Ti({name:"BackgroundMaterial",uniforms:Ns(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ve.getTransfer(v.colorSpace)!==Le,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,M){_.getRGB(Il,Eh(i)),e.buffers.color.setClear(Il.r,Il.g,Il.b,M,r)}function m(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),l=M,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,g(o,l)},render:p,addToRenderList:y,dispose:m}}function Zg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function l(L,P,B,E,O){let I=!1,N=f(L,E,B,P);r!==N&&(r=N,a(r.object)),I=d(L,E,B,O),I&&p(L,E,B,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,v(L,P,B,E),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function a(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,P,B,E){let O=E.wireframe===!0,I=n[P.id];I===void 0&&(I={},n[P.id]=I);let N=L.isInstancedMesh===!0?L.id:0,C=I[N];C===void 0&&(C={},I[N]=C);let R=C[B.id];R===void 0&&(R={},C[B.id]=R);let z=R[O];return z===void 0&&(z=u(c()),R[O]=z),z}function u(L){let P=[],B=[],E=[];for(let O=0;O<e;O++)P[O]=0,B[O]=0,E[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:E,object:L,attributes:{},index:null}}function d(L,P,B,E){let O=r.attributes,I=P.attributes,N=0,C=B.getAttributes();for(let R in C)if(C[R].location>=0){let U=O[R],V=I[R];if(V===void 0&&(R==="instanceMatrix"&&L.instanceMatrix&&(V=L.instanceMatrix),R==="instanceColor"&&L.instanceColor&&(V=L.instanceColor)),U===void 0||U.attribute!==V||V&&U.data!==V.data)return!0;N++}return r.attributesNum!==N||r.index!==E}function p(L,P,B,E){let O={},I=P.attributes,N=0,C=B.getAttributes();for(let R in C)if(C[R].location>=0){let U=I[R];U===void 0&&(R==="instanceMatrix"&&L.instanceMatrix&&(U=L.instanceMatrix),R==="instanceColor"&&L.instanceColor&&(U=L.instanceColor));let V={};V.attribute=U,U&&U.data&&(V.data=U.data),O[R]=V,N++}r.attributes=O,r.attributesNum=N,r.index=E}function y(){let L=r.newAttributes;for(let P=0,B=L.length;P<B;P++)L[P]=0}function g(L){m(L,0)}function m(L,P){let B=r.newAttributes,E=r.enabledAttributes,O=r.attributeDivisors;B[L]=1,E[L]===0&&(i.enableVertexAttribArray(L),E[L]=1),O[L]!==P&&(i.vertexAttribDivisor(L,P),O[L]=P)}function _(){let L=r.newAttributes,P=r.enabledAttributes;for(let B=0,E=P.length;B<E;B++)P[B]!==L[B]&&(i.disableVertexAttribArray(B),P[B]=0)}function M(L,P,B,E,O,I,N){N===!0?i.vertexAttribIPointer(L,P,B,O,I):i.vertexAttribPointer(L,P,B,E,O,I)}function v(L,P,B,E){y();let O=E.attributes,I=B.getAttributes(),N=P.defaultAttributeValues;for(let C in I){let R=I[C];if(R.location>=0){let z=O[C];if(z===void 0&&(C==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),C==="instanceColor"&&L.instanceColor&&(z=L.instanceColor)),z!==void 0){let U=z.normalized,V=z.itemSize,Z=t.get(z);if(Z===void 0)continue;let W=Z.buffer,tt=Z.type,ht=Z.bytesPerElement,ct=tt===i.INT||tt===i.UNSIGNED_INT||z.gpuType===Ya;if(z.isInterleavedBufferAttribute){let j=z.data,yt=j.isInterleavedBuffer===!0?j.stride:j.itemSize,At=z.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let _t=0;_t<R.locationSize;_t++)m(R.location+_t,j.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _t=0;_t<R.locationSize;_t++)g(R.location+_t);i.bindBuffer(i.ARRAY_BUFFER,W);for(let _t=0;_t<R.locationSize;_t++)M(R.location+_t,V/R.locationSize,tt,U,yt*ht,(At+V/R.locationSize*_t)*ht,ct)}else{if(z.isInstancedBufferAttribute){for(let j=0;j<R.locationSize;j++)m(R.location+j,z.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let j=0;j<R.locationSize;j++)g(R.location+j);i.bindBuffer(i.ARRAY_BUFFER,W);for(let j=0;j<R.locationSize;j++)M(R.location+j,V/R.locationSize,tt,U,V*ht,V/R.locationSize*j*ht,ct)}}else if(N!==void 0){let U=N[C];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(R.location,U);break;case 3:i.vertexAttrib3fv(R.location,U);break;case 4:i.vertexAttrib4fv(R.location,U);break;default:i.vertexAttrib1fv(R.location,U)}}}}_()}function T(){w();for(let L in n){let P=n[L];for(let B in P){let E=P[B];for(let O in E){let I=E[O];for(let N in I)h(I[N].object),delete I[N];delete E[O]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let P=n[L.id];for(let B in P){let E=P[B];for(let O in E){let I=E[O];for(let N in I)h(I[N].object),delete I[N];delete E[O]}}delete n[L.id]}function x(L){for(let P in n){let B=n[P];for(let E in B){let O=B[E];if(O[L.id]===void 0)continue;let I=O[L.id];for(let N in I)h(I[N].object),delete I[N];delete O[L.id]}}}function b(L){for(let P in n){let B=n[P],E=L.isInstancedMesh===!0?L.id:0,O=B[E];if(O!==void 0){for(let I in O){let N=O[I];for(let C in N)h(N[C].object),delete N[C];delete O[I]}delete B[E],Object.keys(B).length===0&&delete n[P]}}}function w(){A(),o=!0,r!==s&&(r=s,a(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:w,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function Jg(i,t,e){let n;function s(c){n=c}function r(c,a){i.drawArrays(n,c,a),e.update(a,n,1)}function o(c,a,h){h!==0&&(i.drawArraysInstanced(n,c,a,h),e.update(a,n,h))}function l(c,a,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,a,0,h);let u=0;for(let d=0;d<h;d++)u+=a[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Kg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==mi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let b=x===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Xn&&x!==di&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",h=c(a);h!==a&&(le("WebGLRenderer:",a,"not supported, using",h,"instead."),a=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:a,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:T,samples:S}}function $g(i){let t=this,e=null,n=0,s=!1,r=!1,o=new hi,l=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):a();else{let _=r?0:n,M=_*4,v=m.clippingState||null;c.value=v,v=h(p,u,M,d);for(let T=0;T!==M;++T)v[T]=e[T];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function a(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=c.value,p!==!0||g===null){let m=d+y*4,_=u.matrixWorldInverse;l.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=d;M!==y;++M,v+=4)o.copy(f[M]).applyMatrix4(_,l),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Mo=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fr(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Is});r.uniforms.tEquirect.value=e;let o=new He(s,r),l=e.minFilter;return e.minFilter===ui&&(e.minFilter=pn),new pr(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Yu=256,jg=3,Qg=20,xf=256,yf=16,tx=3,ex=new K,nx=new Te,Ll=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pr(1,10,null),this._boxMesh=new He(new fr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=ex}=r,c=this._renderer;this._setSize(o);let a=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(nx));let g=new pr(n,s,h);return g.position.copy(l),g.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(a,e)),this._applyPMREM(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yu,Hu(t))}_fromTexture(t,e){t.mapping===Ls||t.mapping===xr?this._setSize(t.image.length===0?Yu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zu(t,!1,!1),n=Math.log2(t)-jg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ls||t.mapping===xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ju()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ix(),this._integrationMaterial=sx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yf);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-tx)r.roughness.value=l,this._renderCube(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(xf*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Zu(i,t,e){return new Mo(i,{minFilter:ui,generateMipmaps:t,type:pi,colorSpace:Xr,depthBuffer:e})}function bo(i,t,e){return new Ti({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:Rn,blending:Is,depthTest:!1,depthWrite:!1})}function ix(){return bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xf}u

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
	`)}function sx(){return bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yf}},`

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
	`)}function rx(){return bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qg}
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
	`)}function Ju(){return bo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ku(){return bo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ox(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Wa||d===Xa)if(t.has(u)){let p=t.get(u).texture;return l(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let y=new Mo(p.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",a),l(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Wa||d===Xa,y=d===Ls||d===xr;if(p||y){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ll(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return p&&_&&_.height>0||y&&_&&c(_)?(n===null&&(n=new Ll(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function l(u,d){return d===Wa?u.mapping=Ls:d===Xa&&(u.mapping=xr),u}function c(u){let d=0,p=6;for(let y=0;y<p;y++)u[y]!==void 0&&d++;return d===p}function a(u){let d=u.target;d.removeEventListener("dispose",a);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function ax(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Vr("WebGLRenderer: "+n+" extension not supported."),s}}}function lx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function l(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",l),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function f(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=y!==null?y.array.length:g.array.length/3-1,M=g.count>=65535?Rs:As,v=new M(Math.ceil(_/3)*6,1),T=v.array;if(y!==null){let x=y.array;m=y.version;for(let b=0,w=0;b<_;b+=3){let A=x[b+0],L=x[b+1],P=x[b+2];T[w++]=A,T[w++]=L,T[w++]=L,T[w++]=P,T[w++]=P,T[w++]=A}}else{m=g.version;for(let x=0,b=0;x<_;x+=3){let w=x+0,A=x+1,L=x+2;T[b++]=w,T[b++]=A,T[b++]=A,T[b++]=L,T[b++]=L,T[b++]=w}}v.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,v)}function u(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&c(y)}}return{get:a,update:h,getWireframeAttribute:u,dispose:d}}function cx(i,t,e){let n;function s(f){n=f}let r,o;function l(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function a(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let y=0;for(let g=0;g<d;g++)y+=u[g];e.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=a,this.renderMultiDraw=h}function hx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ux(i,t,e){let n=new WeakMap,s=new qe;function r(o,l,c){let a=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==f){let w=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),y===!0&&(M=3);let v=l.attributes.position.count*M,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*T*4*f),x=new Jr(S,v,T,f);x.type=di,x.needsUpdate=!0;let b=M*4;for(let A=0;A<f;A++){let L=g[A],P=m[A],B=_[A],E=v*T*4*A;for(let O=0;O<L.count;O++){let I=O*b;d===!0&&(s.fromBufferAttribute(L,O),S[E+I+0]=s.x,S[E+I+1]=s.y,S[E+I+2]=s.z,S[E+I+3]=0),p===!0&&(s.fromBufferAttribute(P,O),S[E+I+4]=s.x,S[E+I+5]=s.y,S[E+I+6]=s.z,S[E+I+7]=0),y===!0&&(s.fromBufferAttribute(B,O),S[E+I+8]=s.x,S[E+I+9]=s.y,S[E+I+10]=s.z,S[E+I+11]=B.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Me(v,T)},n.set(l,u),l.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<a.length;y++)d+=a[y];let p=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",a)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function fx(i,t,e,n,s){let r=new WeakMap;function o(a){let h=s.render.frame,f=a.geometry,u=t.get(a,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),a.isInstancedMesh&&(a.hasEventListener("dispose",c)===!1&&a.addEventListener("dispose",c),r.get(a)!==h&&(e.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,h))),a.isSkinnedMesh){let d=a.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function l(){r=new WeakMap}function c(a){let h=a.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var dx={[rh]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[ah]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[uh]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function px(i,t,e,n,s,r){let o=new Hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,a=null,h=new Vn;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));let f=new Ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new He(h,f),d=new Ga(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,_=null,M=[],v=!1;this.setSize=function(T,S){o.setSize(T,S),l!==null&&l.setSize(T,S),c!==null&&c.setSize(T,S);for(let x=0;x<M.length;x++){let b=M[x];b.setSize&&b.setSize(T,S)}},this.setEffects=function(T){M=T,v=M.length>0&&M[0].isRenderPass===!0;let S=o.width,x=o.height;M.length>0&&l===null&&(l=new Hn(S,x,{type:pi,depthBuffer:!1,stencilBuffer:!1}),c=new Hn(S,x,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(w=>w.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&a===null&&(a=new Wi(S,x),r===!0&&(a.format=qi,a.type=Ds)),o.dispose(),o.depthTexture=b?a:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let w=0;w<M.length;w++){let A=M[w];A.setSize&&A.setSize(S,x),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(a)}},this.begin=function(T,S){if(g||T.toneMapping===Ei&&M.length===0)return!1;if(_=S,S!==null){let x=S.width,b=S.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return v===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=Ei,!0},this.hasRenderPass=function(){return v},this.end=function(T,S){T.toneMapping=m,g=!0;let x=o,b=l;for(let w=0;w<M.length;w++){let A=M[w];A.enabled!==!1&&(A.render(T,b,x,S),A.needsSwap!==!1&&(x=b,b=b===l?c:l))}if(p!==T.outputColorSpace||y!==T.toneMapping){p=T.outputColorSpace,y=T.toneMapping,f.defines={},ve.getTransfer(p)===Le&&(f.defines.SRGB_TRANSFER="");let w=dx[y];w&&(f.defines[w]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(_),T.render(u,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var _f=new mn,vf=new Wi(1,1),Mf=new to(1),bf=new Jr,Sf=new Ta,wf=new jr,$u=[],ju=[],Qu=new Float32Array(16),tf=new Float32Array(9),ef=new Float32Array(4);function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$u[s];if(r===void 0&&(r=new Float32Array(s),$u[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nl(i,t){let e=ju[t];e===void 0&&(e=new Int32Array(t),ju[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function _x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;ef.set(n),i.uniformMatrix2fv(this.addr,!1,ef),nn(e,n)}}function vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;tf.set(n),i.uniformMatrix3fv(this.addr,!1,tf),nn(e,n)}}function Mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Qu.set(n),i.uniformMatrix4fv(this.addr,!1,Qu),nn(e,n)}}function bx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function Ex(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function kl(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function Ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kl(vf):r=_f,e.setTexture2D(t||r,s)}function Px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Sf,s)}function Lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kl(Mf):r=wf,e.setTextureCube(t||r,s)}function Dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bf,s)}function Nx(i){switch(i){case 5126:return mx;case 35664:return gx;case 35665:return xx;case 35666:return yx;case 35674:return _x;case 35675:return vx;case 35676:return Mx;case 5124:case 35670:return bx;case 35667:case 35671:return Sx;case 35668:case 35672:return wx;case 35669:case 35673:return Tx;case 5125:return Ex;case 36294:return Ax;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}function kx(i,t){i.uniform1fv(this.addr,t)}function Ux(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ox(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}function Fx(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}function Bx(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zx(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gx(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hx(i,t){i.uniform1iv(this.addr,t)}function Vx(i,t){i.uniform2iv(this.addr,t)}function Wx(i,t){i.uniform3iv(this.addr,t)}function Xx(i,t){i.uniform4iv(this.addr,t)}function qx(i,t){i.uniform1uiv(this.addr,t)}function Yx(i,t){i.uniform2uiv(this.addr,t)}function Zx(i,t){i.uniform3uiv(this.addr,t)}function Jx(i,t){i.uniform4uiv(this.addr,t)}function Kx(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=kl(vf):o=_f;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function $x(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sf,r[o])}function jx(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=kl(Mf):o=wf;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function Qx(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bf,r[o])}function t2(i){switch(i){case 5126:return kx;case 35664:return Ux;case 35665:return Ox;case 35666:return Fx;case 35674:return Bx;case 35675:return zx;case 35676:return Gx;case 5124:case 35670:return Hx;case 35667:case 35671:return Vx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return Qx}}var Lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nx(e.type)}},Dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t2(e.type)}},Nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function nf(i,t){i.seq.push(t),i.map[t.id]=t}function e2(i,t,e){let n=i.name,s=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),o=Ih.lastIndex,l=r[1],c=r[2]==="]",a=r[3];if(c&&(l=l|0),a===void 0||a==="["&&o+2===s){nf(e,a===void 0?new Lh(l,i,t):new Dh(l,i,t));break}else{let f=e.map[l];f===void 0&&(f=new Nh(l),nf(e,f)),e=f}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);e2(l,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function sf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var n2=37297,i2=0;function s2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var rf=new he;function r2(i){ve._getMatrix(rf,ve.workingColorSpace,i);let t=`mat3( ${rf.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case qr:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function of(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+s2(i.getShaderSource(t),l)}else return r}function o2(i,t){let e=r2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var a2={[rh]:"Linear",[oh]:"Reinhard",[ah]:"Cineon",[lh]:"ACESFilmic",[hh]:"AgX",[uh]:"Neutral",[ch]:"Custom"};function l2(i,t){let e=a2[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pl=new K;function c2(){ve.getLuminanceCoefficients(Pl);let i=Pl.x.toFixed(4),t=Pl.y.toFixed(4),e=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function u2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function vo(i){return i!==""}function af(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d2=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(i){return i.replace(d2,p2)}function p2(i,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kh(e)}var m2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(i){return i.replace(m2,g2)}function g2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var x2={[ao]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function y2(i){return x2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _2={[xr]:"ENVMAP_MODE_REFRACTION"};function v2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M2={[sh]:"ENVMAP_BLENDING_MULTIPLY",[Eu]:"ENVMAP_BLENDING_MIX",[Au]:"ENVMAP_BLENDING_ADD"};function b2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":M2[i.combine]||"ENVMAP_BLENDING_NONE"}function S2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,c=y2(e),a=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=v2(e),f=b2(e),u=h2(e),d=u2(r),p=s.createProgram(),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vo).join(`
`),g.length>0&&(g+=`
`)):(y=[hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),g=[hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?me.tonemapping_pars_fragment:"",e.toneMapping!==Ei?l2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,o2("linearToOutputTexel",e.outputColorSpace),c2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vo).join(`
`)),o=kh(o),o=af(o,e),o=lf(o,e),l=kh(l),l=af(l,e),l=lf(l,e),o=cf(o),l=cf(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+y+o,M=m+g+l,v=sf(s,s.VERTEX_SHADER,_),T=sf(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(v)||"",B=s.getShaderInfoLog(T)||"",E=L.trim(),O=P.trim(),I=B.trim(),N=!0,C=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,T);else{let R=of(s,v,"vertex"),z=of(s,T,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+E+`
`+R+`
`+z)}else E!==""?le("WebGLProgram: Program Info Log:",E):(O===""||I==="")&&(C=!1);C&&(A.diagnostics={runnable:N,programLog:E,vertexShader:{log:O,prefix:y},fragmentShader:{log:I,prefix:g}})}s.deleteShader(v),s.deleteShader(T),x=new _r(s,p),b=f2(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(p,n2)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=T,this}var w2=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Oh(t),e.set(t,n)),n}},Oh=class{constructor(t){this.id=w2++,this.code=t,this.usedTimes=0}};function T2(i){return i===ps||i===go||i===xo}function E2(i,t,e,n,s,r){let o=new cr,l=new Uh,c=new Set,a=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,b,w,A,L,P){let B=A.fog,E=L.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=t.get(x.envMap||O,I),C=u[x.type],R=n.precision;x.precision!==null&&(R=n.getMaxPrecision(x.precision),R!==x.precision&&le("WebGLProgram.getParameters:",x.precision,"not supported, using",R,"instead."));let z=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,U=z!==void 0?z.length:0,V=0;E.morphAttributes.position!==void 0&&(V=1),E.morphAttributes.normal!==void 0&&(V=2),E.morphAttributes.color!==void 0&&(V=3);let Z,W,tt,ht;if(C){let Mt=Ri[C];Z=Mt.vertexShader,W=Mt.fragmentShader}else{Z=x.vertexShader,W=x.fragmentShader;let Mt=l.getVertexShaderStage(x),ge=l.getFragmentShaderStage(x);l.update(x,Mt,ge),tt=Mt.id,ht=ge.id}let ct=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),yt=L.isInstancedMesh===!0,At=L.isBatchedMesh===!0,_t=!!x.map,re=!!x.matcap,$t=!!N,ie=$t&&N.isPMREMTexture===!0,Re=!!x.aoMap,Ce=!!x.lightMap,ze=!!x.bumpMap&&x.wireframe===!1,st=!!x.normalMap,oe=!!x.displacementMap,Ht=!!x.emissiveMap,Xt=!!x.metalnessMap,ae=!!x.roughnessMap,J=x.anisotropy>0,H=x.clearcoat>0,Nt=x.diffuseRoughness>0,Ct=x.dispersion>0,Ut=x.retroreflectivity>0,lt=x.iridescence>0,jt=x.sheen>0,bt=x.transmission>0,Dt=J&&!!x.anisotropyMap,G=H&&!!x.clearcoatMap,D=H&&!!x.clearcoatNormalMap,Y=H&&!!x.clearcoatRoughnessMap,mt=Nt&&!!x.diffuseRoughnessMap,ut=lt&&!!x.iridescenceMap,vt=lt&&!!x.iridescenceThicknessMap,Et=jt&&!!x.sheenColorMap,rt=jt&&!!x.sheenRoughnessMap,nt=!!x.specularMap,Tt=!!x.specularColorMap,X=!!x.specularIntensityMap,ot=bt&&!!x.transmissionMap,it=bt&&!!x.thicknessMap,Rt=!!x.gradientMap,St=!!x.alphaMap,wt=x.alphaTest>0,qt=!!x.alphaHash,xt=!!x.extensions,gt=Ei;x.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(gt=i.toneMapping);let Ft=ie?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Yt={shaderID:C,shaderType:x.type,shaderName:x.name,vertexShader:Z,fragmentShader:W,defines:x.defines,customVertexShaderID:tt,customFragmentShaderID:ht,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:R,batching:At,batchingColor:At&&L._colorsTexture!==null,instancing:yt,instancingColor:yt&&L.instanceColor!==null,instancingMorph:yt&&L.morphTexture!==null,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:_t,matcap:re,envMap:$t,envMapMode:$t&&N.mapping,envMapPMREM:ie,envMapMaxLod:ie?Ft.length-1:null,envMapSize:ie?Ft[0].width:null,aoMap:Re,lightMap:Ce,bumpMap:ze,normalMap:st,displacementMap:oe,emissiveMap:Ht,normalMapObjectSpace:st&&x.normalMapType===Iu,normalMapTangentSpace:st&&x.normalMapType===Cl,packedNormalMap:st&&x.normalMapType===Cl&&T2(x.normalMap.format),metalnessMap:Xt,roughnessMap:ae,anisotropy:J,anisotropyMap:Dt,clearcoat:H,clearcoatMap:G,clearcoatNormalMap:D,clearcoatRoughnessMap:Y,diffuseRoughness:Nt,diffuseRoughnessMap:mt,dispersion:Ct,retroreflection:Ut,iridescence:lt,iridescenceMap:ut,iridescenceThicknessMap:vt,sheen:jt,sheenColorMap:Et,sheenRoughnessMap:rt,specularMap:nt,specularColorMap:Tt,specularIntensityMap:X,transmission:bt,transmissionMap:ot,thicknessMap:it,gradientMap:Rt,opaque:x.transparent===!1&&x.blending===gr&&x.alphaToCoverage===!1,alphaMap:St,alphaTest:wt,alphaHash:qt,combine:x.combine,mapUv:_t&&d(x.map.channel),aoMapUv:Re&&d(x.aoMap.channel),lightMapUv:Ce&&d(x.lightMap.channel),bumpMapUv:ze&&d(x.bumpMap.channel),normalMapUv:st&&d(x.normalMap.channel),displacementMapUv:oe&&d(x.displacementMap.channel),emissiveMapUv:Ht&&d(x.emissiveMap.channel),metalnessMapUv:Xt&&d(x.metalnessMap.channel),roughnessMapUv:ae&&d(x.roughnessMap.channel),anisotropyMapUv:Dt&&d(x.anisotropyMap.channel),clearcoatMapUv:G&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:D&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:rt&&d(x.sheenRoughnessMap.channel),specularMapUv:nt&&d(x.specularMap.channel),specularColorMapUv:Tt&&d(x.specularColorMap.channel),specularIntensityMapUv:X&&d(x.specularIntensityMap.channel),transmissionMapUv:ot&&d(x.transmissionMap.channel),thicknessMapUv:it&&d(x.thicknessMap.channel),alphaMapUv:St&&d(x.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(st||J),vertexNormals:!!E.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!E.attributes.uv&&(_t||St),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||E.attributes.normal===void 0&&st===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:j,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:V,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:P.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:_t&&x.map.isVideoTexture===!0&&ve.getTransfer(x.map.colorSpace)===Le,decodeVideoTextureEmissive:Ht&&x.emissiveMap.isVideoTexture===!0&&ve.getTransfer(x.emissiveMap.colorSpace)===Le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ei,flipSided:x.side===Rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&x.extensions.multiDraw===!0||At)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function y(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let w in x.defines)b.push(w),b.push(x.defines[w]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let b=u[x.type],w;if(b){let A=Ri[b];w=Wu.clone(A.uniforms)}else w=x.uniforms;return w}function M(x,b){let w=h.get(b);return w!==void 0?++w.usedTimes:(w=new S2(i,b,x,s),a.push(w),h.set(b,w)),w}function v(x){if(--x.usedTimes===0){let b=a.indexOf(x);a[b]=a[a.length-1],a.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){l.remove(x)}function S(){l.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:T,programs:a,dispose:S}}function A2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,c){i.get(o)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function R2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function uf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ff(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function l(u,d,p,y,g,m){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:m},i[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=o(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=g,_.group=m),t++,_}function c(u,d,p,y,g,m,_){_.reversedDepth===!0&&(g=-g);let M=l(u,d,p,y,g,m);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function a(u,d,p,y,g,m){let _=l(u,d,p,y,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||R2),n.length>1&&n.sort(d||uf),s.length>1&&s.sort(d||uf)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:a,finish:f,sort:h}}function C2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ff,i.set(n,[o])):s>=r.length?(o=new ff,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function I2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new Te};break;case"SpotLight":e={position:new K,direction:new K,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":e={color:new Te,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function P2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var L2=0;function D2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function N2(i){let t=new I2,e=P2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new K);let s=new K,r=new Bt,o=new Bt;function l(a){let h=0,f=0,u=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,p=0,y=0,g=0,m=0,_=0,M=0,v=0,T=0,S=0,x=0,b=0,w=0,A=0;a.sort(D2);for(let P=0,B=a.length;P<B;P++){let E=a[P],O=E.color,I=E.intensity,N=E.distance,C=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===ps?C=E.shadow.map.texture:C=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=O.r*I,f+=O.g*I,u+=O.b*I;else if(E.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(E.sh.coefficients[R],I);A++}else if(E.isSunLight){let R=t.get(E);if(R.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let z=E.shadow,U=e.get(E);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=U,n.sunShadowMap[p]=C;let V=z.getViewportCount();for(let Z=0;Z<V;Z++)n.sunShadowMatrix[y+Z]=z.getMatrix(Z),n.sunShadowCascade[y+Z]=z._cascadeData[Z];y+=V,p++}n.sun[d]=R,d++}else if(E.isDirectionalLight){let R=t.get(E);if(R.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let z=E.shadow,U=e.get(E);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.directionalShadow[g]=U,n.directionalShadowMap[g]=C,n.directionalShadowMatrix[g]=E.shadow.matrix,T++}n.directional[g]=R,g++}else if(E.isSpotLight){let R=t.get(E);R.position.setFromMatrixPosition(E.matrixWorld),R.color.copy(O).multiplyScalar(I),R.distance=N,R.coneCos=Math.cos(E.angle),R.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),R.decay=E.decay,n.spot[_]=R;let z=E.shadow;if(E.map&&(n.spotLightMap[b]=E.map,b++,z.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[_]=z.matrix,E.castShadow){let U=e.get(E);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=C,x++}_++}else if(E.isRectAreaLight){let R=t.get(E);R.color.copy(O).multiplyScalar(I),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),n.rectArea[M]=R,M++}else if(E.isPointLight){let R=t.get(E);if(R.color.copy(E.color).multiplyScalar(E.intensity),R.distance=E.distance,R.decay=E.decay,E.castShadow){let z=E.shadow,U=e.get(E);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,U.shadowCameraNear=z.camera.near,U.shadowCameraFar=z.camera.far,n.pointShadow[m]=U,n.pointShadowMap[m]=C,n.pointShadowMatrix[m]=E.shadow.matrix,S++}n.point[m]=R,m++}else if(E.isHemisphereLight){let R=t.get(E);R.skyColor.copy(E.color).multiplyScalar(I),R.groundColor.copy(E.groundColor).multiplyScalar(I),n.hemi[v]=R,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let L=n.hash;(L.sunLength!==d||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==M||L.hemiLength!==v||L.numSunShadows!==p||L.numDirectionalShadows!==T||L.numPointShadows!==S||L.numSpotShadows!==x||L.numSpotMaps!==b||L.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=M,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,L.sunLength=d,L.directionalLength=g,L.pointLength=m,L.spotLength=_,L.rectAreaLength=M,L.hemiLength=v,L.numSunShadows=p,L.numDirectionalShadows=T,L.numPointShadows=S,L.numSpotShadows=x,L.numSpotMaps=b,L.numLightProbes=A,n.version=L2++)}function c(a,h){let f=0,u=0,d=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let _=0,M=a.length;_<M;_++){let v=a[_];if(v.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),f++}else if(v.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(v.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:n}}function df(i){let t=new N2(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function a(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:a,pushLight:o,pushShadow:l}}function k2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new df(i),t.set(s,[l])):r>=o.length?(l=new df(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var U2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O2=`uniform sampler2D shadow_pass;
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
}`,F2=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],B2=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],pf=new Bt,_o=new K,Ph=new K;function z2(i,t,e){let n=new Cs,s=new Me,r=new Me,o=new qe,l=new Ca,c=new Ia,a={},h=e.maxTextureSize,f={[ds]:Rn,[Rn]:ds,[ei]:ei},u=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:U2,fragmentShader:O2}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Vn;p.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new He(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let m=this.type;this.render=function(S,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===uu&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ao);let w=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Is),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let B=m!==this.type;B&&x.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(O=>O.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,O=S.length;E<O;E++){let I=S[E],N=I.shadow;if(N===void 0){le("WebGLShadowMap:",I,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let C=N.getFrameExtents();s.multiply(C),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/C.x),s.x=r.x*C.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/C.y),s.y=r.y*C.y,N.mapSize.y=r.y));let R=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=R,N.map===null||B===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===mr){if(I.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Hn(s.x,s.y,{format:ps,type:pi,minFilter:pn,magFilter:pn,generateMipmaps:!1}),N.map.texture.name=I.name+".shadowMap",N.map.depthTexture=new Wi(s.x,s.y,di),N.map.depthTexture.name=I.name+".shadowMapDepth",N.map.depthTexture.format=Vi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=an,N.map.depthTexture.magFilter=an}else I.isPointLight?(N.map=new Mo(s.x),N.map.depthTexture=new to(s.x,fi)):(N.map=new Hn(s.x,s.y),N.map.depthTexture=new Wi(s.x,s.y,fi)),N.map.depthTexture.name=I.name+".shadowMap",N.map.depthTexture.format=Vi,this.type===ao?(N.map.depthTexture.compareFunction=R?Mh:vh,N.map.depthTexture.minFilter=pn,N.map.depthTexture.magFilter=pn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=an,N.map.depthTexture.magFilter=an);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let z=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();I.isPointLight!==!0&&N.updateMatrices(I,b);let U=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:b.layers;for(let V=0;V<z;V++){let Z=N.getCamera(V);if(I.isPointLight){let W=N.camera,tt=N.matrix,ht=I.distance||W.far;ht!==W.far&&(W.far=ht,W.updateProjectionMatrix()),_o.setFromMatrixPosition(I.matrixWorld),W.position.copy(_o),Ph.copy(W.position),Ph.add(F2[V]),W.up.copy(B2[V]),W.lookAt(Ph),W.updateMatrixWorld(),tt.makeTranslation(-_o.x,-_o.y,-_o.z),pf.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),N._frustum.setFromProjectionMatrix(pf,W.coordinateSystem,W.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,V),i.clear();else{V===0&&(i.setRenderTarget(N.map),i.clear());let W=N.getViewport(V);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),P.viewport(o)}n=N.getFrustum(V),v(x,b,Z,I,U,this.type)}N.isPointLightShadow!==!0&&this.type===mr&&_(N,b),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,A,L)};function _(S,x){let b=t.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Hn(s.x,s.y,{format:ps,type:pi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,b,d,y,null)}function M(S,x,b,w){let A=null,L=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)A=L;else if(A=b.isPointLight===!0?c:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=A.uuid,B=x.uuid,E=a[P];E===void 0&&(E={},a[P]=E);let O=E[B];O===void 0&&(O=A.clone(),E[B]=O,x.addEventListener("dispose",T)),A=O}if(A.visible=x.visible,A.wireframe=x.wireframe,w===mr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=i.properties.get(A);P.light=b}return A}function v(S,x,b,w,A,L){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===mr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let E=t.update(S),O=S.material;if(Array.isArray(O)){let I=E.groups;for(let N=0,C=I.length;N<C;N++){let R=I[N],z=O[R.materialIndex];if(z&&z.visible){let U=M(S,z,w,L);S.onBeforeShadow(i,S,x,b,E,U,R),i.renderBufferDirect(b,null,E,U,S,R),S.onAfterShadow(i,S,x,b,E,U,R)}}}else if(O.visible){let I=M(S,O,w,L);S.onBeforeShadow(i,S,x,b,E,I,null),i.renderBufferDirect(b,null,E,I,S,null),S.onAfterShadow(i,S,x,b,E,I,null)}}let B=S.children;for(let E=0,O=B.length;E<O;E++)v(B[E],x,b,w,A,L)}function T(S){S.target.removeEventListener("dispose",T);for(let b in a){let w=a[b],A=S.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}function G2(i,t){function e(){let X=!1,ot=new qe,it=null,Rt=new qe(0,0,0,0);return{setMask:function(St){it!==St&&!X&&(i.colorMask(St,St,St,St),it=St)},setLocked:function(St){X=St},setClear:function(St,wt,qt,xt,gt){gt===!0&&(St*=xt,wt*=xt,qt*=xt),ot.set(St,wt,qt,xt),Rt.equals(ot)===!1&&(i.clearColor(St,wt,qt,xt),Rt.copy(ot))},reset:function(){X=!1,it=null,Rt.set(-1,0,0,0)}}}function n(){let X=!1,ot=!1,it=null,Rt=null,St=null;return{setReversed:function(wt){if(ot!==wt){let qt=t.get("EXT_clip_control");wt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),ot=wt;let xt=St;St=null,this.setClear(xt)}},getReversed:function(){return ot},setTest:function(wt){wt?j(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(wt){it!==wt&&!X&&(i.depthMask(wt),it=wt)},setFunc:function(wt){if(ot&&(wt=Gu[wt]),Rt!==wt){switch(wt){case da:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=wt}},setLocked:function(wt){X=wt},setClear:function(wt){St!==wt&&(St=wt,ot&&(wt=1-wt),i.clearDepth(wt))},reset:function(){X=!1,it=null,Rt=null,St=null,ot=!1}}}function s(){let X=!1,ot=null,it=null,Rt=null,St=null,wt=null,qt=null,xt=null,gt=null;return{setTest:function(Ft){X||(Ft?j(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(Ft){ot!==Ft&&!X&&(i.stencilMask(Ft),ot=Ft)},setFunc:function(Ft,Yt,Mt){(it!==Ft||Rt!==Yt||St!==Mt)&&(i.stencilFunc(Ft,Yt,Mt),it=Ft,Rt=Yt,St=Mt)},setOp:function(Ft,Yt,Mt){(wt!==Ft||qt!==Yt||xt!==Mt)&&(i.stencilOp(Ft,Yt,Mt),wt=Ft,qt=Yt,xt=Mt)},setLocked:function(Ft){X=Ft},setClear:function(Ft){gt!==Ft&&(i.clearStencil(Ft),gt=Ft)},reset:function(){X=!1,ot=null,it=null,Rt=null,St=null,wt=null,qt=null,xt=null,gt=null}}}let r=new e,o=new n,l=new s,c={},a=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],y=null,g=!1,m=null,_=null,M=null,v=null,T=null,S=null,x=null,b=new Te(0,0,0),w=0,A=!1,L=null,P=null,B=null,E=null,O=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,C=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(R)[1]),N=C>=1):R.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),N=C>=2);let z=null,U={},V=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),W=new qe().fromArray(V),tt=new qe().fromArray(Z);function ht(X,ot,it,Rt){let St=new Uint8Array(4),wt=i.createTexture();i.bindTexture(X,wt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<it;qt++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(ot+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return wt}let ct={};ct[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),j(i.DEPTH_TEST),o.setFunc(rr),ze(!1),st(jc),j(i.CULL_FACE),Re(Is);function j(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function yt(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function At(X,ot){return u[X]!==ot?(i.bindFramebuffer(X,ot),u[X]=ot,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ot),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function _t(X,ot){let it=p,Rt=!1;if(X){it=d.get(ot),it===void 0&&(it=[],d.set(ot,it));let St=X.textures;if(it.length!==St.length||it[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,qt=St.length;wt<qt;wt++)it[wt]=i.COLOR_ATTACHMENT0+wt;it.length=St.length,Rt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(it)}function re(X){return y!==X?(i.useProgram(X),y=X,!0):!1}let $t={[Xi]:i.FUNC_ADD,[fu]:i.FUNC_SUBTRACT,[du]:i.FUNC_REVERSE_SUBTRACT};$t[pu]=i.MIN,$t[mu]=i.MAX;let ie={[lo]:i.ZERO,[Ps]:i.ONE,[gu]:i.SRC_COLOR,[nh]:i.SRC_ALPHA,[Mu]:i.SRC_ALPHA_SATURATE,[co]:i.DST_COLOR,[yu]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[ih]:i.ONE_MINUS_SRC_ALPHA,[vu]:i.ONE_MINUS_DST_COLOR,[_u]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Su]:i.ONE_MINUS_CONSTANT_COLOR,[wu]:i.CONSTANT_ALPHA,[Tu]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(X,ot,it,Rt,St,wt,qt,xt,gt,Ft){if(X===Is){g===!0&&(yt(i.BLEND),g=!1);return}if(g===!1&&(j(i.BLEND),g=!0),X!==Va){if(X!==m||Ft!==A){if((_!==Xi||T!==Xi)&&(i.blendEquation(i.FUNC_ADD),_=Xi,T=Xi),Ft)switch(X){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qc:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",X);break}else switch(X){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",X);break}M=null,v=null,S=null,x=null,b.set(0,0,0),w=0,m=X,A=Ft}return}St=St||ot,wt=wt||it,qt=qt||Rt,(ot!==_||St!==T)&&(i.blendEquationSeparate($t[ot],$t[St]),_=ot,T=St),(it!==M||Rt!==v||wt!==S||qt!==x)&&(i.blendFuncSeparate(ie[it],ie[Rt],ie[wt],ie[qt]),M=it,v=Rt,S=wt,x=qt),(xt.equals(b)===!1||gt!==w)&&(i.blendColor(xt.r,xt.g,xt.b,gt),b.copy(xt),w=gt),m=X,A=!1}function Ce(X,ot){X.side===ei?yt(i.CULL_FACE):j(i.CULL_FACE);let it=X.side===Rn;ot&&(it=!it),ze(it),X.blending===gr&&X.transparent===!1?Re(Is):Re(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Rt=X.stencilWrite;l.setTest(Rt),Rt&&(l.setMask(X.stencilWriteMask),l.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),l.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ht(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(X){L!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),L=X)}function st(X){X!==cu?(j(i.CULL_FACE),X!==P&&(X===jc?i.cullFace(i.BACK):X===hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),P=X}function oe(X){X!==B&&(N&&i.lineWidth(X),B=X)}function Ht(X,ot,it){X?(j(i.POLYGON_OFFSET_FILL),(E!==ot||O!==it)&&(E=ot,O=it,o.getReversed()&&(ot=-ot,it=-it),i.polygonOffset(ot,it))):yt(i.POLYGON_OFFSET_FILL)}function Xt(X){X?j(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function ae(X){X===void 0&&(X=i.TEXTURE0+I-1),z!==X&&(i.activeTexture(X),z=X)}function J(X,ot,it){it===void 0&&(z===null?it=i.TEXTURE0+I-1:it=z);let Rt=U[it];Rt===void 0&&(Rt={type:void 0,texture:void 0},U[it]=Rt),(Rt.type!==X||Rt.texture!==ot)&&(z!==it&&(i.activeTexture(it),z=it),i.bindTexture(X,ot||ct[X]),Rt.type=X,Rt.texture=ot)}function H(){let X=U[z];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Nt(){try{i.compressedTexImage2D(...arguments)}catch(X){ce("WebGLState:",X)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(X){ce("WebGLState:",X)}}function Ut(){try{i.texSubImage2D(...arguments)}catch(X){ce("WebGLState:",X)}}function lt(){try{i.texSubImage3D(...arguments)}catch(X){ce("WebGLState:",X)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(X){ce("WebGLState:",X)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(X){ce("WebGLState:",X)}}function Dt(){try{i.texStorage2D(...arguments)}catch(X){ce("WebGLState:",X)}}function G(){try{i.texStorage3D(...arguments)}catch(X){ce("WebGLState:",X)}}function D(){try{i.texImage2D(...arguments)}catch(X){ce("WebGLState:",X)}}function Y(){try{i.texImage3D(...arguments)}catch(X){ce("WebGLState:",X)}}function mt(X){return f[X]!==void 0?f[X]:i.getParameter(X)}function ut(X,ot){f[X]!==ot&&(i.pixelStorei(X,ot),f[X]=ot)}function vt(X){W.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),W.copy(X))}function Et(X){tt.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),tt.copy(X))}function rt(X,ot){let it=a.get(ot);it===void 0&&(it=new WeakMap,a.set(ot,it));let Rt=it.get(X);Rt===void 0&&(Rt=i.getUniformBlockIndex(ot,X.name),i.uniformBlockBinding(ot,Rt,Rt),it.set(X,Rt))}function nt(X,ot,it){let St=a.get(ot).get(X);c[St]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,it),c[St]=it)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},z=null,U={},u={},c={},d=new WeakMap,p=[],y=null,g=!1,m=null,_=null,M=null,v=null,T=null,S=null,x=null,b=new Te(0,0,0),w=0,A=!1,L=null,P=null,B=null,E=null,O=null,W.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:j,disable:yt,bindFramebuffer:At,drawBuffers:_t,useProgram:re,setBlending:Re,setMaterial:Ce,setFlipSided:ze,setCullFace:st,setLineWidth:oe,setPolygonOffset:Ht,setScissorTest:Xt,activeTexture:ae,bindTexture:J,unbindTexture:H,compressedTexImage2D:Nt,compressedTexImage3D:Ct,texImage2D:D,texImage3D:Y,pixelStorei:ut,getParameter:mt,updateUBOMapping:rt,uniformBlockBinding:nt,texStorage2D:Dt,texStorage3D:G,texSubImage2D:Ut,texSubImage3D:lt,compressedTexSubImage2D:jt,compressedTexSubImage3D:bt,scissor:vt,viewport:Et,reset:Tt}}function H2(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new Me,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,y=new FinalizationRegistry(G=>p.delete(G)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(G,D){return g?new OffscreenCanvas(G,D):Zr("canvas")}function _(G,D,Y){let mt=1,ut=Dt(G);if((ut.width>Y||ut.height>Y)&&(mt=Y/Math.max(ut.width,ut.height)),mt<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let vt=Math.floor(mt*ut.width),Et=Math.floor(mt*ut.height);u===void 0&&(u=m(vt,Et));let rt=D?m(vt,Et):u;return rt.width=vt,rt.height=Et,rt.getContext("2d").drawImage(G,0,0,vt,Et),le("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+vt+"x"+Et+")."),rt}else return"data"in G&&le("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),G;return G}function M(G){return G.generateMipmaps}function v(G){i.generateMipmap(G)}function T(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(G,D,Y,mt,ut,vt=!1){if(G!==null){if(i[G]!==void 0)return i[G];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Et;mt&&(Et=t.get("EXT_texture_norm16"),Et||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=D;if(D===i.RED&&(Y===i.FLOAT&&(rt=i.R32F),Y===i.HALF_FLOAT&&(rt=i.R16F),Y===i.UNSIGNED_BYTE&&(rt=i.R8),Y===i.UNSIGNED_SHORT&&Et&&(rt=Et.R16_EXT),Y===i.SHORT&&Et&&(rt=Et.R16_SNORM_EXT)),D===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.R8UI),Y===i.UNSIGNED_SHORT&&(rt=i.R16UI),Y===i.UNSIGNED_INT&&(rt=i.R32UI),Y===i.BYTE&&(rt=i.R8I),Y===i.SHORT&&(rt=i.R16I),Y===i.INT&&(rt=i.R32I)),D===i.RG&&(Y===i.FLOAT&&(rt=i.RG32F),Y===i.HALF_FLOAT&&(rt=i.RG16F),Y===i.UNSIGNED_BYTE&&(rt=i.RG8),Y===i.UNSIGNED_SHORT&&Et&&(rt=Et.RG16_EXT),Y===i.SHORT&&Et&&(rt=Et.RG16_SNORM_EXT)),D===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RG16UI),Y===i.UNSIGNED_INT&&(rt=i.RG32UI),Y===i.BYTE&&(rt=i.RG8I),Y===i.SHORT&&(rt=i.RG16I),Y===i.INT&&(rt=i.RG32I)),D===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),Y===i.UNSIGNED_INT&&(rt=i.RGB32UI),Y===i.BYTE&&(rt=i.RGB8I),Y===i.SHORT&&(rt=i.RGB16I),Y===i.INT&&(rt=i.RGB32I)),D===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(rt=i.RGBA32UI),Y===i.BYTE&&(rt=i.RGBA8I),Y===i.SHORT&&(rt=i.RGBA16I),Y===i.INT&&(rt=i.RGBA32I)),D===i.RGB&&(Y===i.UNSIGNED_SHORT&&Et&&(rt=Et.RGB16_EXT),Y===i.SHORT&&Et&&(rt=Et.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),D===i.RGBA){let nt=vt?qr:ve.getTransfer(ut);Y===i.FLOAT&&(rt=i.RGBA32F),Y===i.HALF_FLOAT&&(rt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(rt=nt===Le?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Et&&(rt=Et.RGBA16_EXT),Y===i.SHORT&&Et&&(rt=Et.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function x(G,D){let Y;return G?D===null||D===fi||D===Ds?Y=i.DEPTH24_STENCIL8:D===di?Y=i.DEPTH32F_STENCIL8:D===yr&&(Y=i.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===fi||D===Ds?Y=i.DEPTH_COMPONENT24:D===di?Y=i.DEPTH_COMPONENT32F:D===yr&&(Y=i.DEPTH_COMPONENT16),Y}function b(G,D){return M(G)===!0||G.isFramebufferTexture&&G.minFilter!==an&&G.minFilter!==pn?Math.log2(Math.max(D.width,D.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?D.mipmaps.length:1}function w(G){let D=new WeakRef(G);n.get(G).__ref=D,p.add(D),y.register(G,D,D)}function A(G){let D=n.get(G).__ref;D!==void 0&&(p.delete(D),y.unregister(D))}function L(G){B(G.target)}function P(G){E(G.target)}function B(G){G.removeEventListener("dispose",L),A(G),I(G),G.isVideoTexture&&h.delete(G),G.isHTMLTexture&&f.delete(G)}function E(G){G.removeEventListener("dispose",P),A(G),C(G)}function O(){for(let G of p){let D=G.deref();D!==void 0&&(D.isRenderTarget===!0?E(D):B(D))}p.clear(),f.clear()}function I(G){let D=n.get(G);if(D.__webglInit===void 0)return;let Y=G.source,mt=d.get(Y);if(mt){let ut=mt[D.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&N(G),Object.keys(mt).length===0&&d.delete(Y)}n.remove(G)}function N(G){let D=n.get(G);i.deleteTexture(D.__webglTexture);let Y=G.source,mt=d.get(Y);delete mt[D.__cacheKey],o.memory.textures--}function C(G){let D=n.get(G);D.__depthDisposeCallback&&D.__depthDisposeCallback();let Y=G.depthTexture;if(Y&&Y.renderTarget===G&&B(Y),G.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(D.__webglFramebuffer[ut]))for(let vt=0;vt<D.__webglFramebuffer[ut].length;vt++)i.deleteFramebuffer(D.__webglFramebuffer[ut][vt]);else i.deleteFramebuffer(D.__webglFramebuffer[ut]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[ut])}else{if(Array.isArray(D.__webglFramebuffer))for(let ut=0;ut<D.__webglFramebuffer.length;ut++)i.deleteFramebuffer(D.__webglFramebuffer[ut]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ut=0;ut<D.__webglColorRenderbuffer.length;ut++)D.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[ut]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let mt=G.textures;for(let ut=0,vt=mt.length;ut<vt;ut++){let Et=n.get(mt[ut]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(mt[ut])}n.remove(G)}let R=0;function z(){R=0}function U(){return R}function V(G){R=G}function Z(){let G=R;return G>=s.maxTextures&&le("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,G}function W(G){let D=[];return D.push(G.wrapS),D.push(G.wrapT),D.push(G.wrapR||0),D.push(G.magFilter),D.push(G.minFilter),D.push(G.anisotropy),D.push(G.internalFormat),D.push(G.format),D.push(G.type),D.push(G.generateMipmaps),D.push(G.mipmapsAutoUpdate),D.push(G.premultiplyAlpha),D.push(G.flipY),D.push(G.unpackAlignment),D.push(G.colorSpace),D.join()}function tt(G,D){let Y=n.get(G);if(G.isVideoTexture&&jt(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&Y.__version!==G.version){let mt=G.image;if(mt===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(Y,G,D);return}}else G.isExternalTexture&&(Y.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+D)}function ht(G,D){let Y=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&Y.__version!==G.version){Ce(Y,G,D);return}else G.isExternalTexture&&(Y.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+D)}function ct(G,D){let Y=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&Y.__version!==G.version){Ce(Y,G,D);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+D)}function j(G,D){let Y=n.get(G);if(G.version>0&&Y.__version!==G.version){ze(Y,G,D);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+D)}let yt={[or]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},At={[an]:i.NEAREST,[Ru]:i.NEAREST_MIPMAP_NEAREST,[ho]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[qa]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},_t={[Lu]:i.NEVER,[bh]:i.ALWAYS,[Du]:i.LESS,[vh]:i.LEQUAL,[Nu]:i.EQUAL,[Mh]:i.GEQUAL,[ku]:i.GREATER,[Uu]:i.NOTEQUAL};function re(G,D){if(D.type===di&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===pn||D.magFilter===qa||D.magFilter===ho||D.magFilter===ui||D.minFilter===pn||D.minFilter===qa||D.minFilter===ho||D.minFilter===ui)&&le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(G,i.TEXTURE_WRAP_S,yt[D.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,yt[D.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,yt[D.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,At[D.magFilter]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,At[D.minFilter]),D.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,_t[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===an||D.minFilter!==ho&&D.minFilter!==ui||D.type===di&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(G,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function $t(G,D){let Y=!1;G.__webglInit===void 0&&(G.__webglInit=!0,D.addEventListener("dispose",L),w(D));let mt=D.source,ut=d.get(mt);ut===void 0&&(ut={},d.set(mt,ut));let vt=W(D);if(vt!==G.__cacheKey){ut[vt]===void 0&&(ut[vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ut[vt].usedTimes++;let Et=ut[G.__cacheKey];Et!==void 0&&(ut[G.__cacheKey].usedTimes--,Et.usedTimes===0&&N(D)),G.__cacheKey=vt,G.__webglTexture=ut[vt].texture}return Y}function ie(G,D,Y){return Math.floor(Math.floor(G/Y)/D)}function Re(G,D,Y,mt){let vt=G.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,Y,mt,D.data);else{vt.sort((X,ot)=>X.start-ot.start);let Et=0;for(let X=1;X<vt.length;X++){let ot=vt[Et],it=vt[X],Rt=ot.start+ot.count,St=ie(it.start,D.width,4),wt=ie(ot.start,D.width,4);it.start<=Rt+1&&St===wt&&ie(it.start+it.count-1,D.width,4)===St?ot.count=Math.max(ot.count,it.start+it.count-ot.start):(++Et,vt[Et]=it)}vt.length=Et+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let X=0,ot=vt.length;X<ot;X++){let it=vt[X],Rt=Math.floor(it.start/4),St=Math.ceil(it.count/4),wt=Rt%D.width,qt=Math.floor(Rt/D.width),xt=St,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(i.TEXTURE_2D,0,wt,qt,xt,gt,Y,mt,D.data)}G.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Ce(G,D,Y){let mt=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(mt=i.TEXTURE_3D);let ut=$t(G,D),vt=D.source;e.bindTexture(mt,G.__webglTexture,i.TEXTURE0+Y);let Et=n.get(vt);if(vt.version!==Et.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let gt=ve.getPrimaries(ve.workingColorSpace),Ft=D.colorSpace===gi?null:ve.getPrimaries(D.colorSpace),Yt=D.colorSpace===gi||gt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment);let nt=_(D.image,!1,s.maxTextureSize);nt=bt(D,nt);let Tt=r.convert(D.format,D.colorSpace),X=r.convert(D.type),ot=S(D.internalFormat,Tt,X,D.normalized,D.colorSpace,D.isVideoTexture);re(mt,D);let it,Rt=D.mipmaps,St=D.isVideoTexture!==!0,wt=Et.__version===void 0||ut===!0,qt=vt.dataReady,xt=b(D,nt);if(D.isDepthTexture)ot=x(D.format===qi,D.type),wt&&(St?e.texStorage2D(i.TEXTURE_2D,1,ot,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,ot,nt.width,nt.height,0,Tt,X,null));else if(D.isDataTexture)if(Rt.length>0){St&&wt&&e.texStorage2D(i.TEXTURE_2D,xt,ot,Rt[0].width,Rt[0].height);for(let gt=0,Ft=Rt.length;gt<Ft;gt++)it=Rt[gt],St?qt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,it.width,it.height,Tt,X,it.data):e.texImage2D(i.TEXTURE_2D,gt,ot,it.width,it.height,0,Tt,X,it.data);D.generateMipmaps=!1}else St?(wt&&e.texStorage2D(i.TEXTURE_2D,xt,ot,nt.width,nt.height),qt&&Re(D,nt,Tt,X)):e.texImage2D(i.TEXTURE_2D,0,ot,nt.width,nt.height,0,Tt,X,nt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){St&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,ot,Rt[0].width,Rt[0].height,nt.depth);for(let gt=0,Ft=Rt.length;gt<Ft;gt++)if(it=Rt[gt],D.format!==mi)if(Tt!==null)if(St){if(qt)if(D.layerUpdates.size>0){let Yt=Ch(it.width,it.height,D.format,D.type);for(let Mt of D.layerUpdates){let ge=it.data.subarray(Mt*Yt/it.data.BYTES_PER_ELEMENT,(Mt+1)*Yt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Mt,it.width,it.height,1,Tt,ge)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,it.width,it.height,nt.depth,Tt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,ot,it.width,it.height,nt.depth,0,it.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,it.width,it.height,nt.depth,Tt,X,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,ot,it.width,it.height,nt.depth,0,Tt,X,it.data);D.layerUpdates.size>0&&D.clearLayerUpdates()}else{St&&wt&&e.texStorage2D(i.TEXTURE_2D,xt,ot,Rt[0].width,Rt[0].height);for(let gt=0,Ft=Rt.length;gt<Ft;gt++)it=Rt[gt],D.format!==mi?Tt!==null?St?qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,it.width,it.height,Tt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,ot,it.width,it.height,0,it.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?qt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,it.width,it.height,Tt,X,it.data):e.texImage2D(i.TEXTURE_2D,gt,ot,it.width,it.height,0,Tt,X,it.data)}else if(D.isDataArrayTexture)if(St){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,ot,nt.width,nt.height,nt.depth),qt)if(D.layerUpdates.size>0){let gt=Ch(nt.width,nt.height,D.format,D.type);for(let Ft of D.layerUpdates){let Yt=nt.data.subarray(Ft*gt/nt.data.BYTES_PER_ELEMENT,(Ft+1)*gt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ft,nt.width,nt.height,1,Tt,X,Yt)}D.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Tt,X,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,nt.width,nt.height,nt.depth,0,Tt,X,nt.data);else if(D.isData3DTexture)St?(wt&&e.texStorage3D(i.TEXTURE_3D,xt,ot,nt.width,nt.height,nt.depth),qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Tt,X,nt.data)):e.texImage3D(i.TEXTURE_3D,0,ot,nt.width,nt.height,nt.depth,0,Tt,X,nt.data);else if(D.isFramebufferTexture){if(wt)if(St)e.texStorage2D(i.TEXTURE_2D,xt,ot,nt.width,nt.height);else{let gt=nt.width,Ft=nt.height;for(let Yt=0;Yt<xt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,ot,gt,Ft,0,Tt,X,null),gt>>=1,Ft>>=1}}else if(D.isHTMLTexture){if("texElementImage2D"in i){let gt=i.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),nt.parentNode!==gt){gt.appendChild(nt),f.add(D),gt.onpaint=Ft=>{let Yt=Ft.changedElements;for(let Mt of f)Yt.includes(Mt.image)&&(Mt.needsUpdate=!0)},gt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,nt);else{let Yt=i.RGBA,Mt=i.RGBA,ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Yt,Mt,ge,nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(St&&wt){let gt=Dt(Rt[0]);e.texStorage2D(i.TEXTURE_2D,xt,ot,gt.width,gt.height)}for(let gt=0,Ft=Rt.length;gt<Ft;gt++)it=Rt[gt],St?qt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Tt,X,it):e.texImage2D(i.TEXTURE_2D,gt,ot,Tt,X,it);D.generateMipmaps=!1}else if(St){if(wt){let gt=Dt(nt);e.texStorage2D(i.TEXTURE_2D,xt,ot,gt.width,gt.height)}qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,X,nt)}else e.texImage2D(i.TEXTURE_2D,0,ot,Tt,X,nt);M(D)&&D.mipmapsAutoUpdate===!0&&v(mt),Et.__version=vt.version,D.onUpdate&&D.onUpdate(D)}G.__version=D.version}function ze(G,D,Y){if(D.image.length!==6)return;let mt=$t(G,D),ut=D.source;e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+Y);let vt=n.get(ut);if(ut.version!==vt.__version||mt===!0){e.activeTexture(i.TEXTURE0+Y);let Et=ve.getPrimaries(ve.workingColorSpace),rt=D.colorSpace===gi?null:ve.getPrimaries(D.colorSpace),nt=D.colorSpace===gi||Et===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Tt=D.isCompressedTexture||D.image[0].isCompressedTexture,X=D.image[0]&&D.image[0].isDataTexture,ot=[];for(let Mt=0;Mt<6;Mt++)!Tt&&!X?ot[Mt]=_(D.image[Mt],!0,s.maxCubemapSize):ot[Mt]=X?D.image[Mt].image:D.image[Mt],ot[Mt]=bt(D,ot[Mt]);let it=ot[0],Rt=r.convert(D.format,D.colorSpace),St=r.convert(D.type),wt=S(D.internalFormat,Rt,St,D.normalized,D.colorSpace),qt=D.isVideoTexture!==!0,xt=vt.__version===void 0||mt===!0,gt=ut.dataReady,Ft=b(D,it);re(i.TEXTURE_CUBE_MAP,D);let Yt;if(D.isDepthTexture){if(wt=x(D.format===qi,D.type),xt)if(qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,it.width,it.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,wt,it.width,it.height,0,Rt,St,null)}else if(Tt){qt&&xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,wt,it.width,it.height);for(let Mt=0;Mt<6;Mt++){Yt=ot[Mt].mipmaps;for(let ge=0;ge<Yt.length;ge++){let Ye=Yt[ge];D.format!==mi?Rt!==null?qt?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge,0,0,Ye.width,Ye.height,Rt,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge,wt,Ye.width,Ye.height,0,Ye.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge,0,0,Ye.width,Ye.height,Rt,St,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge,wt,Ye.width,Ye.height,0,Rt,St,Ye.data)}}}else{if(Yt=D.mipmaps,qt&&xt){Yt.length>0&&Ft++;let Mt=Dt(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,wt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(X){qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ot[Mt].width,ot[Mt].height,Rt,St,ot[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,wt,ot[Mt].width,ot[Mt].height,0,Rt,St,ot[Mt].data);for(let ge=0;ge<Yt.length;ge++){let ts=Yt[ge].image[Mt].image;qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge+1,0,0,ts.width,ts.height,Rt,St,ts.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge+1,wt,ts.width,ts.height,0,Rt,St,ts.data)}}else{qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Rt,St,ot[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,wt,Rt,St,ot[Mt]);for(let ge=0;ge<Yt.length;ge++){let Ye=Yt[ge];qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge+1,0,0,Rt,St,Ye.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge+1,wt,Rt,St,Ye.image[Mt])}}}M(D)&&D.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),vt.__version=ut.version,D.onUpdate&&D.onUpdate(D)}G.__version=D.version}function st(G,D,Y,mt,ut,vt){let Et=r.convert(Y.format,Y.colorSpace),rt=r.convert(Y.type),nt=S(Y.internalFormat,Et,rt,Y.normalized,Y.colorSpace),Tt=n.get(D),X=n.get(Y);if(X.__renderTarget=D,!Tt.__hasExternalTextures){let ot=Math.max(1,D.width>>vt),it=Math.max(1,D.height>>vt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,vt,nt,ot,it,D.depth,0,Et,rt,null):e.texImage2D(ut,vt,nt,ot,it,0,Et,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,G),lt(D)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ut,X.__webglTexture,0,Ut(D)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,ut,X.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(G,D,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,G),D.depthBuffer){let mt=D.depthTexture,ut=mt&&mt.isDepthTexture?mt.type:null,vt=x(D.stencilBuffer,ut),Et=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(D)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(D),vt,D.width,D.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(D),vt,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,vt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,G)}else{let mt=D.textures;for(let ut=0;ut<mt.length;ut++){let vt=mt[ut],Et=r.convert(vt.format,vt.colorSpace),rt=r.convert(vt.type),nt=S(vt.internalFormat,Et,rt,vt.normalized,vt.colorSpace);lt(D)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(D),nt,D.width,D.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(D),nt,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,nt,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(G,D,Y){let mt=D.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,G),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(D.depthTexture);ut.__renderTarget=D;let vt=mt?D.depthTexture.image[0]:D.depthTexture.image;(!ut.__webglTexture||vt.width!==D.width||vt.height!==D.height)&&(vt.width=D.width,vt.height=D.height,D.depthTexture.needsUpdate=!0),mt?j(D.depthTexture,0):tt(D.depthTexture,0);let Et=ut.__webglTexture,rt=Ut(D),nt=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Tt=D.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(D.depthTexture.format===Vi)lt(D)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,nt,Et,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,nt,Et,0);else if(D.depthTexture.format===qi)lt(D)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,nt,Et,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,nt,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(G){let D=n.get(G),Y=G.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==G.depthTexture){let mt=G.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),mt){let ut=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,mt.removeEventListener("dispose",ut)};mt.addEventListener("dispose",ut),D.__depthDisposeCallback=ut}D.__boundDepthTexture=mt}if(G.depthTexture&&!D.__autoAllocateDepthBuffer)if(Y)for(let mt=0;mt<6;mt++)Ht(D.__webglFramebuffer[mt],G,mt);else G.texture.mipmaps.length>0?Ht(D.__webglFramebuffer[0],G,0):Ht(D.__webglFramebuffer,G,0);else if(Y){D.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[mt]),D.__webglDepthbuffer[mt]===void 0)D.__webglDepthbuffer[mt]=i.createRenderbuffer(),oe(D.__webglDepthbuffer[mt],G,!1);else{let ut=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=D.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,vt)}}else if(G.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),oe(D.__webglDepthbuffer,G,!1);else{let ut=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(G,D,Y){let mt=n.get(G);D!==void 0&&st(mt.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Xt(G)}function J(G){let D=G.texture,Y=n.get(G),mt=n.get(D);G.addEventListener("dispose",P),w(G);let ut=G.textures,vt=G.isWebGLCubeRenderTarget===!0,Et=ut.length>1;if(Et||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=D.version,o.memory.textures++),vt){Y.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(D.mipmaps.length>0){Y.__webglFramebuffer[rt]=[];for(let nt=0;nt<D.mipmaps.length;nt++)Y.__webglFramebuffer[rt][nt]=i.createFramebuffer()}else Y.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(D.mipmaps.length>0){Y.__webglFramebuffer=[];for(let rt=0;rt<D.mipmaps.length;rt++)Y.__webglFramebuffer[rt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Et)for(let rt=0,nt=ut.length;rt<nt;rt++){let Tt=n.get(ut[rt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(G.samples>0&&lt(G)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let rt=0;rt<ut.length;rt++){let nt=ut[rt];Y.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[rt]);let Tt=r.convert(nt.format,nt.colorSpace),X=r.convert(nt.type),ot=S(nt.internalFormat,Tt,X,nt.normalized,nt.colorSpace,G.isXRRenderTarget===!0),it=Ut(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,ot,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(Y.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),re(i.TEXTURE_CUBE_MAP,D);for(let rt=0;rt<6;rt++)if(D.mipmaps.length>0)for(let nt=0;nt<D.mipmaps.length;nt++)st(Y.__webglFramebuffer[rt][nt],G,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,nt);else st(Y.__webglFramebuffer[rt],G,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);M(D)?v(i.TEXTURE_CUBE_MAP):D.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let rt=0,nt=ut.length;rt<nt;rt++){let Tt=ut[rt],X=n.get(Tt),ot=i.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(ot=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,X.__webglTexture),re(ot,Tt),st(Y.__webglFramebuffer,G,Tt,i.COLOR_ATTACHMENT0+rt,ot,0),M(Tt)&&v(ot)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(rt=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,mt.__webglTexture),re(rt,D),D.mipmaps.length>0)for(let nt=0;nt<D.mipmaps.length;nt++)st(Y.__webglFramebuffer[nt],G,D,i.COLOR_ATTACHMENT0,rt,nt);else st(Y.__webglFramebuffer,G,D,i.COLOR_ATTACHMENT0,rt,0);M(D)?v(rt):D.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),e.unbindTexture()}G.depthBuffer&&Xt(G)}function H(G){let D=G.textures;for(let Y=0,mt=D.length;Y<mt;Y++){let ut=D[Y];if(M(ut)&&ut.mipmapsAutoUpdate===!0){let vt=T(G),Et=n.get(ut).__webglTexture;e.bindTexture(vt,Et),v(vt),e.unbindTexture()}}}let Nt=[];function Ct(G){if(G.samples>0){if(lt(G)===!1){let D=G.textures,Y=G.width,mt=G.height,ut=i.COLOR_BUFFER_BIT,vt=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(G),rt=D.length>1;if(rt)for(let Tt=0;Tt<D.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Tt=0;Tt<D.length;Tt++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Tt]);let X=n.get(D[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,Y,mt,0,0,Y,mt,ut,i.NEAREST),c===!0&&(Nt.length=0,Nt.push(i.COLOR_ATTACHMENT0+Tt),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&Nt.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let Tt=0;Tt<D.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Tt]);let X=n.get(D[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,X,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&c){let D=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function Ut(G){return Math.min(s.maxSamples,G.samples)}function lt(G){let D=n.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function jt(G){let D=o.render.frame;h.get(G)!==D&&(h.set(G,D),G.update())}function bt(G,D){let Y=G.colorSpace,mt=G.format,ut=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||Y!==Xr&&Y!==gi&&(ve.getTransfer(Y)===Le?(mt!==mi||ut!==Xn)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",Y)),D}function Dt(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(a.width=G.naturalWidth||G.width,a.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(a.width=G.displayWidth,a.height=G.displayHeight):(a.width=G.width,a.height=G.height),a}this.allocateTextureUnit=Z,this.resetTextureUnits=z,this.getTextureUnits=U,this.setTextureUnits=V,this.setTexture2D=tt,this.setTexture2DArray=ht,this.setTexture3D=ct,this.setTextureCube=j,this.rebindTextures=ae,this.setupRenderTarget=J,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=lt,this.dispose=O}function V2(i,t){function e(n,s=gi){let r,o=ve.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return i.BYTE;if(n===ph)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===Ya)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===pi)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===yh)return i.RGB;if(n===mi)return i.RGBA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===_h)return i.RED;if(n===Ka)return i.RED_INTEGER;if(n===ps)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===il||n===sl||n===rl||n===ol||n===al||n===go||n===ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===il||n===sl)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ol)return r.COMPRESSED_R11_EAC;if(n===al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===go)return r.COMPRESSED_RG11_EAC;if(n===ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===yl||n===_l||n===vl||n===Ml||n===bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ul)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ml)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ml)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sl||n===wl||n===Tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sl)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Al||n===xo||n===Rl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===El)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var W2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X2=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new eo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ti({vertexShader:W2,fragmentShader:X2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new no(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",c=1,a=null,h=null,f=null,u=null,d=null,p=null,y=typeof XRWebGLBinding<"u",g=new Fh,m={},_=e.getContextAttributes(),M=null,v=null,T=[],S=[],x=new Me,b=null,w=null,A=new An;A.viewport=new qe;let L=new An;L.viewport=new qe;let P=[A,L],B=new Ha,E=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let tt=T[W];return tt===void 0&&(tt=new hr,T[W]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(W){let tt=T[W];return tt===void 0&&(tt=new hr,T[W]=tt),tt.getGripSpace()},this.getHand=function(W){let tt=T[W];return tt===void 0&&(tt=new hr,T[W]=tt),tt.getHandSpace()};function I(W){let tt=S.indexOf(W.inputSource);if(tt===-1)return;let ht=T[tt];ht!==void 0&&(ht.update(W.inputSource,W.frame,a||o),ht.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",C);for(let W=0;W<T.length;W++){let tt=S[W];tt!==null&&(S[W]=null,T[W].disconnect(tt))}E=null,O=null,g.reset();for(let W in m)delete m[W];if(t.setRenderTarget(M),d=null,u=null,f=null,s=null,v=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),w!==null){let W=w.camera;W.fov=w.fov,W.zoom=w.zoom,W.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,n.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||o},this.setReferenceSpace=function(W){a=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",N),s.addEventListener("inputsourceschange",C),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,ct=null,j=null;_.depth&&(j=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=_.stencil?qi:Vi,ct=_.stencil?Ds:fi);let yt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Hn(u.textureWidth,u.textureHeight,{format:mi,type:Xn,depthTexture:new Wi(u.textureWidth,u.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ht={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Hn(d.framebufferWidth,d.framebufferHeight,{format:mi,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),a=null,o=await s.requestReferenceSpace(l),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function C(W){for(let tt=0;tt<W.removed.length;tt++){let ht=W.removed[tt],ct=S.indexOf(ht);ct>=0&&(S[ct]=null,T[ct].disconnect(ht))}for(let tt=0;tt<W.added.length;tt++){let ht=W.added[tt],ct=S.indexOf(ht);if(ct===-1){for(let yt=0;yt<T.length;yt++)if(yt>=S.length){S.push(ht),ct=yt;break}else if(S[yt]===null){S[yt]=ht,ct=yt;break}if(ct===-1)break}let j=T[ct];j&&j.connect(ht)}}function R(W,tt){tt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(tt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let tt=W.near,ht=W.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),B.near=L.near=A.near=tt,B.far=L.far=A.far=ht,(E!==B.near||O!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),E=B.near,O=B.far),B.layers.mask=W.layers.mask|6,A.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let ct=W.parent,j=B.cameras;R(B,ct);for(let yt=0;yt<j.length;yt++)R(j[yt],ct);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),w===null&&W.isPerspectiveCamera&&(w={camera:W,fov:W.fov,zoom:W.zoom}),z(W,B,ct)};function z(W,tt,ht){ht===null?W.matrix.copy(tt.matrixWorld):(W.matrix.copy(ht.matrixWorld),W.matrix.invert(),W.matrix.multiply(tt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(tt.projectionMatrix),W.projectionMatrixInverse.copy(tt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ba*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(W){return m[W]};let U=null;function V(W,tt){if(h=tt.getViewerPose(a||o),p=tt,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let ct=!1;ht.length!==B.cameras.length&&(B.cameras.length=0,ct=!0);for(let _t=0;_t<ht.length;_t++){let re=ht[_t],$t=null;if(d!==null)$t=d.getViewport(re);else{let Re=f.getViewSubImage(u,re);$t=Re.viewport,_t===0&&(t.setRenderTargetTextures(v,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(v))}let ie=P[_t];ie===void 0&&(ie=new An,ie.layers.enable(_t),ie.viewport=new qe,P[_t]=ie),ie.matrix.fromArray(re.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(re.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set($t.x,$t.y,$t.width,$t.height),_t===0&&(B.matrix.copy(ie.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ct===!0&&B.cameras.push(ie)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let _t=f.getDepthInformation(ht[0]);_t&&_t.isValid&&_t.texture&&g.init(_t,s.renderState)}if(j&&j.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let _t=0;_t<ht.length;_t++){let re=ht[_t].camera;if(re){let $t=m[re];$t||($t=new eo,m[re]=$t);let ie=f.getCameraImage(re);$t.sourceTexture=ie}}}}for(let ht=0;ht<T.length;ht++){let ct=S[ht],j=T[ht];ct!==null&&j!==void 0&&j.update(ct,tt,a||o)}U&&U(W,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),p=null}let Z=new mf;Z.setAnimationLoop(V),this.setAnimationLoop=function(W){U=W},this.dispose=function(){}}},q2=new Bt,Tf=new he;Tf.set(-1,0,0,0,1,0,0,0,1);function Y2(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Eh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?c(g,m,_,M):m.isSpriteMaterial?a(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),M=_.envMap,v=_.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(q2.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Tf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z2(i,t,e,n){let s={},r={};function o(_,M){let v=M.program;n.uniformBlockBinding(_,v,s[_.id])}function l(_,M){let v=s[_.id];v===void 0&&(p(_),v=c(_),s[_.id]=v,_.addEventListener("dispose",g));let T=M.program;n.updateUBOMapping(_,T);let S=t.render.frame;r[_.id]!==S&&(a(_),r[_.id]=S)}function c(_){let M=i.createBuffer(),v=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function a(_){let M=s[_.id],v=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=v.length;S<x;S++){let b=v[S];if(Array.isArray(b))for(let w=0,A=b.length;w<A;w++)h(b[w],S,w,T);else h(b,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,v,T){if(u(_,M,v,T)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let w=0;w<x.length;w++){let A=x[w],L=y(A,!0);f(A,_.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function f(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function u(_,M,v,T){let S=_.value,x=M+"_"+v;if(Array.isArray(S)){T[x]===void 0&&(T[x]=[]);let b=T[x],w=!1;for(let A=0;A<S.length;A++)d(S[A],b,A)===!0&&(w=!0);return w}return d(S,T,x)}function d(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let T=M[v];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let M=_.uniforms,v=0,T=16;for(let x=0,b=M.length;x<b;x++){let w=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,L=w.length;A<L;A++){let P=w[A],B=Array.isArray(P.value)?P.value:[P.value],E=Array.isArray(M[x])||Array.isArray(P.value),O=v;for(let N=0,C=B.length;N<C;N++){let R=B[N],z=y(R,E),U=v%T,V=U%z.boundary,Z=U+V;v+=V,Z!==0&&T-Z<z.storage&&(v+=T-Z),N===0&&(O=v),v+=z.storage}let I=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new I((v-O)/Float32Array.BYTES_PER_ELEMENT),P.__offset=O}}let S=v%T;return S>0&&(v+=T-S),_.__size=v,_.__cache={},this}function y(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):le("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(_){let M=_.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:l,dispose:m}}var J2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function K2(){return Ai===null&&(Ai=new Ea(J2,16,16,ps,pi),Ai.name="DFG_LUT",Ai.minFilter=pn,Ai.magFilter=pn,Ai.wrapS=Si,Ai.wrapT=Si,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var Dl=class{constructor(t={}){let{canvas:e=Fu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:a=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Xn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,g=new Set([ja,$a,Ka]),m=new Set([Xn,fi,yr,Ds,Za,Ja]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,S=null,x=[],b=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,P=null,B=null,E=null,O=null;this._outputColorSpace=Mn;let I=0,N=0,C=null,R=-1,z=null,U=new qe,V=new qe,Z=null,W=new Te(0),tt=0,ht=e.width,ct=e.height,j=1,yt=null,At=null,_t=new qe(0,0,ht,ct),re=new qe(0,0,ht,ct),$t=!1,ie=new Cs,Re=new Aa,Ce=!1,ze=!1,st=new Bt,oe=new K,Ht=new qe,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function J(){return C===null?j:1}let H=n;function Nt(k,q){return e.getContext(k,q)}let Ct,Ut,lt,jt,bt,Dt,G,D,Y,mt,ut,vt,Et,rt,nt,Tt,X,ot,it,Rt,St,wt,qt;try{let k={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:a,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),H===null){let q="webgl2";if(H=Nt(q,k),H===null)throw Nt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(k){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),ce("WebGLRenderer: "+k.message),k}function xt(){Ct=new ax(H),Ct.init(),St=new V2(H,Ct),Ut=new Kg(H,Ct,t,St),lt=new G2(H,Ct),Ut.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),B=H.createFramebuffer(),E=H.createFramebuffer(),O=H.createFramebuffer(),jt=new hx(H),bt=new A2,Dt=new H2(H,Ct,lt,bt,Ut,St,jt),G=new ox(A),D=new fm(H),wt=new Zg(H,D),Y=new lx(H,D,jt,wt),mt=new fx(H,Y,D,wt,jt),ot=new ux(H,Ut,Dt),nt=new $g(bt),ut=new E2(A,G,Ct,Ut,wt,nt),vt=new Y2(A,bt),Et=new C2,rt=new k2(Ct),X=new Yg(A,G,lt,mt,p,c),Tt=new z2(A,mt,Ut),qt=new Z2(H,jt,Ut,lt),it=new Jg(H,Ct,jt),Rt=new cx(H,Ct,jt),jt.programs=ut.programs,A.capabilities=Ut,A.extensions=Ct,A.properties=bt,A.renderLists=Et,A.shadowMap=Tt,A.state=lt,A.info=jt}y!==Xn&&(w=new px(y,e.width,e.height,l,s,r));let gt=new Bh(A,H);this.xr=gt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let k=Ct.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=Ct.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(k){k!==void 0&&(j=k,this.setSize(ht,ct,!1))},this.getSize=function(k){return k.set(ht,ct)},this.setSize=function(k,q,et=!0){if(gt.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=k,ct=q,e.width=Math.floor(k*j),e.height=Math.floor(q*j),et===!0&&(e.style.width=k+"px",e.style.height=q+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,k,q)},this.getDrawingBufferSize=function(k){return k.set(ht*j,ct*j).floor()},this.setDrawingBufferSize=function(k,q,et){ht=k,ct=q,j=et,e.width=Math.floor(k*et),e.height=Math.floor(q*et),this.setViewport(0,0,k,q)},this.setEffects=function(k){if(y===Xn){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let q=0;q<k.length;q++)if(k[q].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(U)},this.getViewport=function(k){return k.copy(_t)},this.setViewport=function(k,q,et,$){k.isVector4?_t.set(k.x,k.y,k.z,k.w):_t.set(k,q,et,$),lt.viewport(U.copy(_t).multiplyScalar(J()).round())},this.getScissor=function(k){return k.copy(re)},this.setScissor=function(k,q,et,$){k.isVector4?re.set(k.x,k.y,k.z,k.w):re.set(k,q,et,$),lt.scissor(V.copy(re).multiplyScalar(J()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(k){lt.setScissorTest($t=k)},this.setOpaqueSort=function(k){yt=k},this.setTransparentSort=function(k){At=k},this.getClearColor=function(k){return k.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(k=!0,q=!0,et=!0){let $=0;if(k){let Q=!1;if(C!==null){let Pt=C.texture.format;Q=g.has(Pt)}if(Q){let Pt=C.texture.type,Gt=m.has(Pt),It=X.getClearColor(),Ot=X.getClearAlpha(),Zt=It.r,fe=It.g,ye=It.b;Gt?(_[0]=Zt,_[1]=fe,_[2]=ye,_[3]=Ot,H.clearBufferuiv(H.COLOR,0,_)):(M[0]=Zt,M[1]=fe,M[2]=ye,M[3]=Ot,H.clearBufferiv(H.COLOR,0,M))}else $|=H.COLOR_BUFFER_BIT}q&&($|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),P=k},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),X.dispose(),Et.dispose(),rt.dispose(),Dt.dispose(),bt.dispose(),G.dispose(),mt.dispose(),Y.dispose(),wt.dispose(),qt.dispose(),ut.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",I0),gt.removeEventListener("sessionend",P0),vs.stop()};function Ft(k){k.preventDefault(),wh("WebGLRenderer: Context Lost."),L=!0}function Yt(){wh("WebGLRenderer: Context Restored."),L=!1;let k=jt.autoReset,q=Tt.enabled,et=Tt.autoUpdate,$=Tt.needsUpdate,Q=Tt.type;xt(),jt.autoReset=k,Tt.enabled=q,Tt.autoUpdate=et,Tt.needsUpdate=$,Tt.type=Q}function Mt(k){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function ge(k){let q=k.target;q.removeEventListener("dispose",ge),Ye(q)}function Ye(k){ts(k),bt.remove(k)}function ts(k){let q=bt.get(k).programs;q!==void 0&&(q.forEach(function(et){ut.releaseProgram(et)}),k.isShaderMaterial&&ut.releaseShaderCache(k))}this.renderBufferDirect=function(k,q,et,$,Q,Pt){q===null&&(q=Xt);let Gt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,It=Tp(k,q,et,$,Q);lt.setMaterial($,Gt);let Ot=et.index,Zt=1;if($.wireframe===!0){if(Ot=Y.getWireframeAttribute(et),Ot===void 0)return;Zt=2}let fe=et.drawRange,ye=et.attributes.position,Vt=fe.start*Zt,_e=(fe.start+fe.count)*Zt;Pt!==null&&(Vt=Math.max(Vt,Pt.start*Zt),_e=Math.min(_e,(Pt.start+Pt.count)*Zt)),Ot!==null?(Vt=Math.max(Vt,0),_e=Math.min(_e,Ot.count)):ye!=null&&(Vt=Math.max(Vt,0),_e=Math.min(_e,ye.count));let $e=_e-Vt;if($e<0||$e===1/0)return;wt.setup(Q,$,It,et,Ot);let Fe,Oe=it;if(Ot!==null&&(Fe=D.get(Ot),Oe=Rt,Oe.setIndex(Fe)),Q.isMesh)$.wireframe===!0?(lt.setLineWidth($.wireframeLinewidth*J()),Oe.setMode(H.LINES)):Oe.setMode(H.TRIANGLES);else if(Q.isLine){let xn=$.linewidth;xn===void 0&&(xn=1),lt.setLineWidth(xn*J()),Q.isLineSegments?Oe.setMode(H.LINES):Q.isLineLoop?Oe.setMode(H.LINE_LOOP):Oe.setMode(H.LINE_STRIP)}else Q.isPoints?Oe.setMode(H.POINTS):Q.isSprite&&Oe.setMode(H.TRIANGLES);if(Q.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))Oe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let xn=Q._multiDrawStarts,Wt=Q._multiDrawCounts,En=Q._multiDrawCount,Ie=Ot?D.get(Ot).bytesPerElement:1,Ms=bt.get($).currentProgram.getUniforms();for(let yn=0;yn<En;yn++)Ms.setValue(H,"_gl_DrawID",yn),Oe.render(xn[yn]/Ie,Wt[yn])}else if(Q.isInstancedMesh)Oe.renderInstances(Vt,$e,Q.count);else if(et.isInstancedBufferGeometry){let xn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Wt=Math.min(et.instanceCount,xn);Oe.renderInstances(Vt,$e,Wt)}else Oe.render(Vt,$e)};function C0(k,q,et,$){P!==null&&k.isNodeMaterial&&P.setObject($,k),Ce===!0&&nt.setState(k,et,!1),k.transparent===!0&&k.side===ei&&k.forceSinglePass===!1?(k.side=Rn,k.needsUpdate=!0,Fr(k,q,$),k.side=ds,k.needsUpdate=!0,Fr(k,q,$),k.side=ei):Fr(k,q,$)}this.compile=function(k,q,et=null){et===null&&(et=k),P!==null&&P.renderStart(k,q,et),S=rt.get(et),S.init(q),b.push(S),et.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),k!==et&&k.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),ze=this.localClippingEnabled,Ce=nt.init(this.clippingPlanes,ze),Ce===!0&&nt.setGlobalState(this.clippingPlanes,q),P!==null&&Tt.render(S.state.shadowsArray,et,q);let $=new Set;return k.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Pt=Q.material;if(Pt)if(Array.isArray(Pt))for(let Gt=0;Gt<Pt.length;Gt++){let It=Pt[Gt];C0(It,et,q,Q),$.add(It)}else C0(Pt,et,q,Q),$.add(Pt)}),S=b.pop(),P!==null&&P.renderEnd(),$},this.compileAsync=function(k,q,et=null){let $=this.compile(k,q,et);return new Promise(Q=>{function Pt(){if($.forEach(function(Gt){let Ot=bt.get(Gt).currentProgram;(Ot===void 0||Ot.isReady())&&$.delete(Gt)}),$.size===0){Q(k);return}setTimeout(Pt,10)}Ct.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let bc=null;function Sp(k){bc&&bc(k)}function I0(){vs.stop()}function P0(){vs.start()}let vs=new mf;vs.setAnimationLoop(Sp),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(k){bc=k,gt.setAnimationLoop(k),k===null?vs.stop():vs.start()},gt.addEventListener("sessionstart",I0),gt.addEventListener("sessionend",P0),this.render=function(k,q){if(q!==void 0&&q.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;P!==null&&P.renderStart(k,q);let et=gt.enabled===!0&&gt.isPresenting===!0,$=w!==null&&(C===null||et)&&w.begin(A,C);if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(q),q=gt.getCamera()),k.isScene===!0&&k.onBeforeRender(A,k,q,C),S=rt.get(k,b.length),S.init(q),S.state.textureUnits=Dt.getTextureUnits(),b.push(S),st.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Re.setFromArrayCamera(q):ie.setFromProjectionMatrix(st,jn,q.reversedDepth),ze=this.localClippingEnabled,Ce=nt.init(this.clippingPlanes,ze),T=Et.get(k,x.length),T.init(),x.push(T),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Gt=A.xr.getDepthSensingMesh();Gt!==null&&Sc(Gt,q,-1/0,A.sortObjects)}Sc(k,q,0,A.sortObjects),T.finish(),P!==null&&P.updateLights(S.state.lightsArray),A.sortObjects===!0&&T.sort(yt,At),ae=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,ae&&X.addToRenderList(T,k),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&nt.beginShadows();let Q=S.state.shadowsArray;if(Tt.render(Q,k,q),Ce===!0&&nt.endShadows(),($&&w.hasRenderPass())===!1){let Gt=T.opaque,It=T.transmissive;if(S.setupLights(),q.isArrayCamera){let Ot=q.cameras;if(It.length>0)for(let Zt=0,fe=Ot.length;Zt<fe;Zt++){let ye=Ot[Zt];D0(Gt,It,k,ye)}ae&&X.render(k);for(let Zt=0,fe=Ot.length;Zt<fe;Zt++){let ye=Ot[Zt];L0(T,k,ye,ye.viewport)}}else It.length>0&&D0(Gt,It,k,q),ae&&X.render(k),L0(T,k,q)}C!==null&&N===0&&(Dt.updateMultisampleRenderTarget(C),Dt.updateRenderTargetMipmap(C)),$&&w.end(A),k.isScene===!0&&k.onAfterRender(A,k,q),wt.resetDefaultState(),R=-1,z=null,b.pop(),b.length>0?(S=b[b.length-1],Dt.setTextureUnits(S.state.textureUnits),Ce===!0&&nt.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,P!==null&&P.renderEnd()};function Sc(k,q,et,$){if(k.visible===!1)return;if(k.layers.test(q.layers)){if(k.isGroup)et=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(q);else if(k.isLight)S.pushLight(k),k.castShadow&&S.pushShadow(k);else if(k.isSprite){let Gt=q.isArrayCamera?Re:ie;if(!k.frustumCulled||k.intersectsFrustum(Gt)){$&&Ht.setFromMatrixPosition(k.matrixWorld).applyMatrix4(st);let It=mt.update(k),Ot=k.material;Ot.visible&&T.push(k,It,Ot,et,Ht.z,null,q)}}else if(k.isMesh||k.isLine||k.isPoints){let Gt=q.isArrayCamera?Re:ie;if(!k.frustumCulled||k.intersectsFrustum(Gt)){let It=mt.update(k),Ot=k.material;if($&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Ht.copy(k.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Ht.copy(It.boundingSphere.center)),Ht.applyMatrix4(k.matrixWorld).applyMatrix4(st)),Array.isArray(Ot)){let Zt=It.groups;for(let fe=0,ye=Zt.length;fe<ye;fe++){let Vt=Zt[fe],_e=Ot[Vt.materialIndex];_e&&_e.visible&&T.push(k,It,_e,et,Ht.z,Vt,q)}}else Ot.visible&&T.push(k,It,Ot,et,Ht.z,null,q)}}}let Pt=k.children;for(let Gt=0,It=Pt.length;Gt<It;Gt++)Sc(Pt[Gt],q,et,$)}function L0(k,q,et,$){let{opaque:Q,transmissive:Pt,transparent:Gt}=k;S.setupLightsView(et),Ce===!0&&nt.setGlobalState(A.clippingPlanes,et),$&&lt.viewport(U.copy($)),Q.length>0&&Vo(Q,q,et),Pt.length>0&&Vo(Pt,q,et),Gt.length>0&&Vo(Gt,q,et),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function D0(k,q,et,$){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let Vt=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new Hn(1,1,{generateMipmaps:!0,type:Vt?pi:Xn,minFilter:ui,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Pt=S.state.transmissionRenderTarget[$.id],Gt=$.viewport||U;Pt.setSize(Gt.z*A.transmissionResolutionScale,Gt.w*A.transmissionResolutionScale);let It=A.getRenderTarget(),Ot=A.getActiveCubeFace(),Zt=A.getActiveMipmapLevel();A.setRenderTarget(Pt),A.getClearColor(W),tt=A.getClearAlpha(),tt<1&&A.setClearColor(16777215,.5),A.clear(),ae&&X.render(et);let fe=A.toneMapping;A.toneMapping=Ei;let ye=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),Ce===!0&&nt.setGlobalState(A.clippingPlanes,$),Vo(k,et,$),Dt.updateMultisampleRenderTarget(Pt),Dt.updateRenderTargetMipmap(Pt),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let _e=0,$e=q.length;_e<$e;_e++){let Fe=q[_e],{object:Oe,geometry:xn,material:Wt,group:En}=Fe;if(Wt.side===ei&&Oe.layers.test($.layers)){let Ie=Wt.side;Wt.side=Rn,Wt.needsUpdate=!0,N0(Oe,et,$,xn,Wt,En),Wt.side=Ie,Wt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Dt.updateMultisampleRenderTarget(Pt),Dt.updateRenderTargetMipmap(Pt))}A.setRenderTarget(It,Ot,Zt),A.setClearColor(W,tt),ye!==void 0&&($.viewport=ye),A.toneMapping=fe}function Vo(k,q,et){let $=q.isScene===!0?q.overrideMaterial:null;for(let Q=0,Pt=k.length;Q<Pt;Q++){let Gt=k[Q],{object:It,geometry:Ot,group:Zt}=Gt,fe=Gt.material;fe.allowOverride===!0&&$!==null&&(fe=$),It.layers.test(et.layers)&&N0(It,q,et,Ot,fe,Zt)}}function N0(k,q,et,$,Q,Pt){P!==null&&Q.isNodeMaterial&&P.setObject(k,Q),k.onBeforeRender(A,q,et,$,Q,Pt),k.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),Q.onBeforeRender(A,q,et,$,k,Pt),Q.transparent===!0&&Q.side===ei&&Q.forceSinglePass===!1?(Q.side=Rn,Q.needsUpdate=!0,A.renderBufferDirect(et,q,$,Q,k,Pt),Q.side=ds,Q.needsUpdate=!0,A.renderBufferDirect(et,q,$,Q,k,Pt),Q.side=ei):A.renderBufferDirect(et,q,$,Q,k,Pt),k.onAfterRender(A,q,et,$,Q,Pt)}function k0(k){let q=0;for(let et of k)et.texture!==null&&q++;return q}function Fr(k,q,et){q.isScene!==!0&&(q=Xt);let $=bt.get(k),Q=S.state.lights,Pt=S.state.shadowsArray,Gt=Q.state.version,It=ut.getParameters(k,Q.state,Pt,q,et,S.state.lightProbeGridArray),Ot=ut.getProgramCacheKey(It),Zt=$.programs;$.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?q.environment:null,$.fog=q.fog;let fe=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;$.envMap=G.get(k.envMap||$.environment,fe),$.envMapRotation=$.environment!==null&&k.envMap===null?q.environmentRotation:k.envMapRotation,Zt===void 0&&(k.addEventListener("dispose",ge),Zt=new Map,$.programs=Zt,$.programVariants=new Map);let ye=Zt.get(Ot);if(ye!==void 0){if($.currentProgram===ye&&$.lightsStateVersion===Gt)return O0(k,It),ye}else It.uniforms=ut.getUniforms(k),P!==null&&k.isNodeMaterial&&P.build(k,et,It),k.onBeforeCompile(It,A),ye=ut.acquireProgram(It,Ot),Zt.set(Ot,ye),$.uniforms=It.uniforms;let Vt=$.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Vt.clippingPlanes=nt.uniform),O0(k,It),$.needsLights=Ap(k),$.lightsStateVersion=Gt,$.needsLights&&(Vt.ambientLightColor.value=Q.state.ambient,Vt.lightProbe.value=Q.state.probe,Vt.sunLights.value=Q.state.sun,Vt.sunLightShadows.value=Q.state.sunShadow,Vt.directionalLights.value=Q.state.directional,Vt.directionalLightShadows.value=Q.state.directionalShadow,Vt.spotLights.value=Q.state.spot,Vt.spotLightShadows.value=Q.state.spotShadow,Vt.rectAreaLights.value=Q.state.rectArea,Vt.ltc_1.value=Q.state.rectAreaLTC1,Vt.ltc_2.value=Q.state.rectAreaLTC2,Vt.pointLights.value=Q.state.point,Vt.pointLightShadows.value=Q.state.pointShadow,Vt.hemisphereLights.value=Q.state.hemi,Vt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Vt.sunShadowCascade.value=Q.state.sunShadowCascade,Vt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Vt.spotLightMatrix.value=Q.state.spotLightMatrix,Vt.spotLightMap.value=Q.state.spotLightMap,Vt.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=k0(S.state.lightProbeGridArray),$.currentProgram=ye,$.uniformsList=null,ye}function wp(k,q,et,$,Q){let Pt=bt.get(k),Gt=Pt.currentProgram.id+","+$+","+Q,It=Pt.programVariants.get(Gt);return It===void 0?(It=Fr(k,q,et),Pt.programVariants.set(Gt,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=$,Pt.toneMapping=Q),It}function U0(k){if(k.uniformsList===null){let q=k.currentProgram.getUniforms();k.uniformsList=_r.seqWithValue(q.seq,k.uniforms)}return k.uniformsList}function O0(k,q){let et=bt.get(k);et.outputColorSpace=q.outputColorSpace,et.batching=q.batching,et.batchingColor=q.batchingColor,et.instancing=q.instancing,et.instancingColor=q.instancingColor,et.instancingMorph=q.instancingMorph,et.skinning=q.skinning,et.morphTargets=q.morphTargets,et.morphNormals=q.morphNormals,et.morphColors=q.morphColors,et.morphTargetsCount=q.morphTargetsCount,et.numClippingPlanes=q.numClippingPlanes,et.numIntersection=q.numClipIntersection,et.vertexAlphas=q.vertexAlphas,et.vertexTangents=q.vertexTangents,et.toneMapping=q.toneMapping}function Tp(k,q,et,$,Q){q.isScene!==!0&&(q=Xt),Dt.resetTextureUnits();let Pt=q.fog,Gt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?q.environment:null,It=C===null?A.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ve.workingColorSpace,Ot=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Zt=G.get($.envMap||Gt,Ot),fe=$.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ye=!!et.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Vt=!!et.morphAttributes.position,_e=!!et.morphAttributes.normal,$e=!!et.morphAttributes.color,Fe=Ei;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Fe=A.toneMapping);let Oe=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,xn=Oe!==void 0?Oe.length:0,Wt=bt.get($),En=S.state.lights;if(Ce===!0&&(ze===!0||k!==z)){let Xe=k===z&&$.id===R;nt.setState($,k,Xe)}let Ie=!1,Ms=!1;$.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==En.state.version||Q.isBatchedMesh&&Wt.batching===!1||!Q.isBatchedMesh&&Wt.batching===!0||Q.isBatchedMesh&&Wt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Wt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Wt.instancing===!1||!Q.isInstancedMesh&&Wt.instancing===!0||Q.isSkinnedMesh&&Wt.skinning===!1||!Q.isSkinnedMesh&&Wt.skinning===!0||Q.isInstancedMesh&&Wt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Wt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Wt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Wt.instancingMorph===!1&&Q.morphTexture!==null||Wt.envMap!==Zt||$.fog===!0&&Wt.fog!==Pt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==nt.numPlanes||Wt.numIntersection!==nt.numIntersection)||Wt.vertexAlphas!==fe||Wt.vertexTangents!==ye||Wt.morphTargets!==Vt||Wt.morphNormals!==_e||Wt.morphColors!==$e||Wt.morphTargetsCount!==xn||Wt.numLightProbeGrids!==k0(S.state.lightProbeGridArray)?Ie=!0:(Wt.outputColorSpace!==It||Wt.toneMapping!==Fe)&&(Ms=!0):(Ie=!0,Wt.__version=$.version);let yn=Wt.currentProgram;(Ie===!0||Ms===!0)&&(yn=Ms===!0?wp($,q,Q,It,Fe):Fr($,q,Q),P&&$.isNodeMaterial&&P.onUpdateProgram($,yn,Wt));let Wo=!1,es=!1,bs=!1,Ee=yn.getUniforms(),dn=Wt.uniforms;if(lt.useProgram(yn.program)&&(Wo=!0,es=!0,bs=!0),$.id!==R&&(R=$.id,es=!0),Wo||z!==k){lt.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Ee.setValue(H,"projectionMatrix",k.projectionMatrix),Ee.setValue(H,"viewMatrix",k.matrixWorldInverse);let rn=Ee.map.cameraPosition;rn!==void 0&&rn.setValue(H,oe.setFromMatrixPosition(k.matrixWorld)),Ut.logarithmicDepthBuffer&&Ee.setValue(H,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ee.setValue(H,"isOrthographic",k.isOrthographicCamera===!0),z!==k&&(z=k,es=!0,bs=!0)}if(Wt.needsLights&&(En.state.sunShadowMap.length>0&&Ee.setValue(H,"sunShadowMap",En.state.sunShadowMap,Dt),En.state.directionalShadowMap.length>0&&Ee.setValue(H,"directionalShadowMap",En.state.directionalShadowMap,Dt),En.state.spotShadowMap.length>0&&Ee.setValue(H,"spotShadowMap",En.state.spotShadowMap,Dt),En.state.pointShadowMap.length>0&&Ee.setValue(H,"pointShadowMap",En.state.pointShadowMap,Dt)),Q.isSkinnedMesh){Ee.setOptional(H,Q,"bindMatrix"),Ee.setOptional(H,Q,"bindMatrixInverse");let Xe=Q.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Ee.setValue(H,"boneTexture",Xe.boneTexture,Dt))}Q.isBatchedMesh&&(Ee.setOptional(H,Q,"batchingTexture"),Ee.setValue(H,"batchingTexture",Q._matricesTexture,Dt),Ee.setOptional(H,Q,"batchingIdTexture"),Ee.setValue(H,"batchingIdTexture",Q._indirectTexture,Dt),Ee.setOptional(H,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ee.setValue(H,"batchingColorTexture",Q._colorsTexture,Dt));let oi=et.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&ot.update(Q,et,yn),(es||Wt.receiveShadow!==Q.receiveShadow)&&(Wt.receiveShadow=Q.receiveShadow,Ee.setValue(H,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&q.environment!==null&&(dn.envMapIntensity.value=q.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=K2()),es){if(Ee.setValue(H,"toneMappingExposure",A.toneMappingExposure),Wt.needsLights&&Ep(dn,bs),Pt&&$.fog===!0&&vt.refreshFogUniforms(dn,Pt),vt.refreshMaterialUniforms(dn,$,j,ct,S.state.transmissionRenderTarget[k.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Xe=v,rn=0;for(let Ui of S.state.lightProbeGridArray)Ui.texture!==null&&(Xe.textures[rn]=Ui.texture,Xe.min[rn]=Ui.boundingBox.min,Xe.max[rn]=Ui.boundingBox.max,Xe.resolution[rn]=Ui.resolution,rn++);for(let Ui in Xe)Xe[Ui].length=rn;dn.probesSH.value=Xe.textures,dn.probesMin.value=Xe.min,dn.probesMax.value=Xe.max,dn.probesResolution.value=Xe.resolution}_r.upload(H,U0(Wt),dn,Dt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(_r.upload(H,U0(Wt),dn,Dt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ee.setValue(H,"center",Q.center),Ee.setValue(H,"modelViewMatrix",Q.modelViewMatrix),Ee.setValue(H,"normalMatrix",Q.normalMatrix),Ee.setValue(H,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){let Xe=$.uniformsGroups;for(let rn=0,Ui=Xe.length;rn<Ui;rn++){let B0=Xe[rn];qt.update(B0,yn),qt.bind(B0,yn)}}return yn}function Ep(k,q){k.ambientLightColor.needsUpdate=q,k.lightProbe.needsUpdate=q,k.sunLights.needsUpdate=q,k.sunLightShadows.needsUpdate=q,k.directionalLights.needsUpdate=q,k.directionalLightShadows.needsUpdate=q,k.pointLights.needsUpdate=q,k.pointLightShadows.needsUpdate=q,k.spotLights.needsUpdate=q,k.spotLightShadows.needsUpdate=q,k.rectAreaLights.needsUpdate=q,k.hemisphereLights.needsUpdate=q}function Ap(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(k,q,et){let $=bt.get(k);$.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),bt.get(k.texture).__webglTexture=q,bt.get(k.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:et,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,q){let et=bt.get(k);et.__webglFramebuffer=q,et.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(k,q=0,et=0){C=k,I=q,N=et;let $=null,Q=!1,Pt=!1;if(k){let It=bt.get(k);if(It.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(H.FRAMEBUFFER,It.__webglFramebuffer),U.copy(k.viewport),V.copy(k.scissor),Z=k.scissorTest,lt.viewport(U),lt.scissor(V),lt.setScissorTest(Z),R=-1;return}else if(It.__webglFramebuffer===void 0)Dt.setupRenderTarget(k);else if(It.__hasExternalTextures)Dt.rebindTextures(k,bt.get(k.texture).__webglTexture,bt.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let fe=k.depthTexture;if(It.__boundDepthTexture!==fe){if(fe!==null&&bt.has(fe)&&(k.width!==fe.image.width||k.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(k)}}let Ot=k.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Pt=!0);let Zt=bt.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Zt[q])?$=Zt[q][et]:$=Zt[q],Q=!0):k.samples>0&&Dt.useMultisampledRTT(k)===!1?$=bt.get(k).__webglMultisampledFramebuffer:Array.isArray(Zt)?$=Zt[et]:$=Zt,U.copy(k.viewport),V.copy(k.scissor),Z=k.scissorTest}else U.copy(_t).multiplyScalar(j).floor(),V.copy(re).multiplyScalar(j).floor(),Z=$t;if(et!==0&&($=B),lt.bindFramebuffer(H.FRAMEBUFFER,$)&&lt.drawBuffers(k,$),lt.viewport(U),lt.scissor(V),lt.setScissorTest(Z),Q){let It=bt.get(k.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+q,It.__webglTexture,et)}else if(Pt){let It=q;for(let Ot=0;Ot<k.textures.length;Ot++){let Zt=bt.get(k.textures[Ot]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ot,Zt.__webglTexture,et,It)}}else if(k!==null&&et!==0){let It=bt.get(k.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,It.__webglTexture,et)}R=-1};function F0(k){let q=bt.get(k);return(q.__readFormat!==k.format||q.__readType!==k.type)&&(q.__readFormat=k.format,q.__readType=k.type,q.__formatReadable=Ut.textureFormatReadable(k.format),q.__typeReadable=Ut.textureTypeReadable(k.type)),q}this.readRenderTargetPixels=function(k,q,et,$,Q,Pt,Gt,It=0){if(!(k&&k.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=bt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){lt.bindFramebuffer(H.FRAMEBUFFER,Ot);try{let Zt=k.textures[It],fe=Zt.format,ye=Zt.type;k.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+It);let Vt=F0(Zt);if(Vt.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=k.width-$&&et>=0&&et<=k.height-Q&&H.readPixels(q,et,$,Q,St.convert(fe),St.convert(ye),Pt)}finally{let Zt=C!==null?bt.get(C).__webglFramebuffer:null;lt.bindFramebuffer(H.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(k,q,et,$,Q,Pt,Gt,It=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=bt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(q>=0&&q<=k.width-$&&et>=0&&et<=k.height-Q){lt.bindFramebuffer(H.FRAMEBUFFER,Ot);let Zt=k.textures[It],fe=Zt.format,ye=Zt.type;k.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+It);let Vt=F0(Zt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,_e),H.bufferData(H.PIXEL_PACK_BUFFER,Pt.byteLength,H.STREAM_READ),H.readPixels(q,et,$,Q,St.convert(fe),St.convert(ye),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let $e=C!==null?bt.get(C).__webglFramebuffer:null;lt.bindFramebuffer(H.FRAMEBUFFER,$e);let Fe=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await zu(H,Fe,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,_e),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Pt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(_e),H.deleteSync(Fe),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,q=null,et=0){let $=Math.pow(2,-et),Q=Math.floor(k.image.width*$),Pt=Math.floor(k.image.height*$),Gt=q!==null?q.x:0,It=q!==null?q.y:0;Dt.setTexture2D(k,0),H.copyTexSubImage2D(H.TEXTURE_2D,et,0,0,Gt,It,Q,Pt),lt.unbindTexture()},this.copyTextureToTexture=function(k,q,et=null,$=null,Q=0,Pt=0){let Gt,It,Ot,Zt,fe,ye,Vt,_e,$e,Fe=k.isCompressedTexture?k.mipmaps[Pt]:k.image;if(et!==null)Gt=et.max.x-et.min.x,It=et.max.y-et.min.y,Ot=et.isBox3?et.max.z-et.min.z:1,Zt=et.min.x,fe=et.min.y,ye=et.isBox3?et.min.z:0;else{let Ee=Math.pow(2,-Q);Gt=Math.floor(Fe.width*Ee),It=Math.floor(Fe.height*Ee),k.isDataArrayTexture?Ot=Fe.depth:k.isData3DTexture?Ot=Math.floor(Fe.depth*Ee):Ot=1,Zt=0,fe=0,ye=0}$!==null?(Vt=$.x,_e=$.y,$e=$.z):(Vt=0,_e=0,$e=0);let Oe=St.convert(q.format),xn=St.convert(q.type),Wt;q.isData3DTexture?(Dt.setTexture3D(q,0),Wt=H.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Dt.setTexture2DArray(q,0),Wt=H.TEXTURE_2D_ARRAY):(Dt.setTexture2D(q,0),Wt=H.TEXTURE_2D),lt.activeTexture(H.TEXTURE0),lt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,q.flipY),lt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),lt.pixelStorei(H.UNPACK_ALIGNMENT,q.unpackAlignment);let En=lt.getParameter(H.UNPACK_ROW_LENGTH),Ie=lt.getParameter(H.UNPACK_IMAGE_HEIGHT),Ms=lt.getParameter(H.UNPACK_SKIP_PIXELS),yn=lt.getParameter(H.UNPACK_SKIP_ROWS),Wo=lt.getParameter(H.UNPACK_SKIP_IMAGES);lt.pixelStorei(H.UNPACK_ROW_LENGTH,Fe.width),lt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Fe.height),lt.pixelStorei(H.UNPACK_SKIP_PIXELS,Zt),lt.pixelStorei(H.UNPACK_SKIP_ROWS,fe),lt.pixelStorei(H.UNPACK_SKIP_IMAGES,ye);let es=k.isDataArrayTexture||k.isData3DTexture,bs=q.isDataArrayTexture||q.isData3DTexture;if(k.isDepthTexture){let Ee=bt.get(k),dn=bt.get(q),oi=bt.get(Ee.__renderTarget),Xe=bt.get(dn.__renderTarget);lt.bindFramebuffer(H.READ_FRAMEBUFFER,oi.__webglFramebuffer),lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let rn=0;rn<Ot;rn++)es&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,bt.get(k).__webglTexture,Q,ye+rn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,bt.get(q).__webglTexture,Pt,$e+rn)),H.blitFramebuffer(Zt,fe,Zt+Gt,fe+It,Vt,_e,Vt+Gt,_e+It,H.DEPTH_BUFFER_BIT,H.NEAREST);lt.bindFramebuffer(H.READ_FRAMEBUFFER,null),lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Q!==0||k.isRenderTargetTexture||bt.has(k)){let Ee=bt.get(k),dn=bt.get(q);lt.bindFramebuffer(H.READ_FRAMEBUFFER,E),lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,O);for(let oi=0;oi<Ot;oi++)es?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ee.__webglTexture,Q,ye+oi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ee.__webglTexture,Q),bs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,dn.__webglTexture,Pt,$e+oi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dn.__webglTexture,Pt),Q!==0?H.blitFramebuffer(Zt,fe,Zt+Gt,fe+It,Vt,_e,Vt+Gt,_e+It,H.COLOR_BUFFER_BIT,H.NEAREST):bs?H.copyTexSubImage3D(Wt,Pt,Vt,_e,$e+oi,Zt,fe,Gt,It):H.copyTexSubImage2D(Wt,Pt,Vt,_e,Zt,fe,Gt,It);lt.bindFramebuffer(H.READ_FRAMEBUFFER,null),lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else bs?k.isDataTexture||k.isData3DTexture?H.texSubImage3D(Wt,Pt,Vt,_e,$e,Gt,It,Ot,Oe,xn,Fe.data):q.isCompressedArrayTexture?H.compressedTexSubImage3D(Wt,Pt,Vt,_e,$e,Gt,It,Ot,Oe,Fe.data):H.texSubImage3D(Wt,Pt,Vt,_e,$e,Gt,It,Ot,Oe,xn,Fe):k.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Pt,Vt,_e,Gt,It,Oe,xn,Fe.data):k.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Pt,Vt,_e,Fe.width,Fe.height,Oe,Fe.data):H.texSubImage2D(H.TEXTURE_2D,Pt,Vt,_e,Gt,It,Oe,xn,Fe);lt.pixelStorei(H.UNPACK_ROW_LENGTH,En),lt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ie),lt.pixelStorei(H.UNPACK_SKIP_PIXELS,Ms),lt.pixelStorei(H.UNPACK_SKIP_ROWS,yn),lt.pixelStorei(H.UNPACK_SKIP_IMAGES,Wo),Pt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&H.generateMipmap(Wt),lt.unbindTexture()},this.initRenderTarget=function(k){bt.get(k).__webglFramebuffer===void 0&&Dt.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?Dt.setTextureCube(k,0):k.isData3DTexture?Dt.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?Dt.setTexture2DArray(k,0):Dt.setTexture2D(k,0),lt.unbindTexture()},this.resetState=function(){I=0,N=0,C=null,lt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var ne=(i,t,e,n,s,r,o={})=>({id:i,kind:t,name:e,cost:n,charm:s,m:r,...o});var $2=[ne("bench_oak","side","Oak bench",50,1,"bench",{w:1.4}),ne("bench_leather","side","Leather bench",70,1,"bench",{w:1.4,t:{wood:"#3a2a22",top:"#8a5a34",plain:1}}),ne("bench_stone","side","Marble bench",120,2,"slab",{w:1.4}),ne("settee","side","Velvet settee",210,2,"settee",{w:1.5,out:.36}),ne("console","side","Console and vase",160,2,"console",{w:1.3,out:.25}),ne("plinths","side","Three plinths",400,3,"plinths",{w:1.3,out:.27}),ne("plant_bush","corner","Potted bush",30,1,"bush"),ne("fern","corner","Fern",40,1,"fern"),ne("palm","corner","Palm",60,1,"palm"),ne("flowers","corner","Flowers",60,1,"flowers"),ne("topiary","corner","Topiary",70,1,"topiary"),ne("orange","corner","Orange tree",80,2,"tree"),ne("lamp","corner","Floor lamp",70,1,"lamp"),ne("urn","corner","Stone urn",150,2,"urn"),ne("amphora","corner","Amphora",110,2,"amphora"),ne("stones","corner","Balanced stones",120,2,"stones"),ne("globe","corner","Globe",195,2,"globe"),ne("bust","corner","Marble bust",320,3,"bust"),ne("ring","corner","Bronze ring",190,3,"ring"),ne("rug_red","rug","Vermilion runner",90,1,"runner",{t:{a:"#b23a24",b:"#e6d8b8",c:"#26386a"}}),ne("rug_navy","rug","Navy runner",90,1,"runner",{t:{a:"#26386a",b:"#e6d8b8",c:"#c9781c"}}),ne("rug_kilim","rug","Kilim",150,2,"kilim",{t:{a:"#b5532a",b:"#e6d8b8",c:"#26386a",d:"#c9781c",e:"#3f6b5a"}}),ne("rug_persian","rug","Persian rug",360,3,"persian",{t:{a:"#8a2a19",b:"#e6d8b8",c:"#1c2a4a",d:"#c9781c"}}),ne("great_palm","centre","Great palm",250,1,"bigpalm",{r:.62}),ne("armillary","centre","Armillary sphere",350,1,"armillary",{r:.6}),ne("fountain","centre","Fountain",400,2,"fountain",{r:1.2}),ne("g_first","corner","Easel",120,2,"easel",{room:"first"}),ne("g_ukiyoe","corner","Bonsai",120,2,"bonsai",{room:"ukiyoe"}),ne("g_masters","corner","Broken column",120,2,"column",{room:"masters"}),ne("g_impress","corner","Lily bowl",120,2,"lilies",{room:"impress"}),ne("g_posters","corner","Poster column",120,2,"postercol",{room:"posters"}),ne("g_vangogh","corner","Sunflowers",120,2,"sunflowers",{room:"vangogh"}),ne("g_klimt","corner","Gold spheres",120,2,"spheres",{room:"klimt"}),ne("g_storybook","corner","Stack of books",120,2,"books",{room:"storybook"}),ne("g_space","corner","Ringed planet",120,2,"planet",{room:"space"}),ne("g_ink","corner","Winter branch",120,2,"branch",{room:"ink"}),ne("g_nature","corner","Monstera",120,2,"monstera",{room:"nature"}),ne("g_oldmasters","corner","Candelabrum",120,2,"candles",{room:"oldmasters"}),ne("g_modern","corner","Color blocks",120,2,"blocks",{room:"modern"}),ne("g_abstract","corner","Standing mobile",120,2,"mobile",{room:"abstract"}),ne("g_silver","corner","Film camera",120,2,"camera",{room:"silver"}),ne("g_egypt","corner","Obelisk",120,2,"obelisk",{room:"egypt"}),ne("r_settee","side","Emerald settee",220,3,"settee",{w:1.5,out:.36,t:{top:"#1f6b4f",leg:"#c9a24a"}}),ne("r_urn","corner","Gilded urn",180,3,"urn",{t:{gold:1}}),ne("r_amphora","corner","Blue and white vase",170,3,"amphora",{t:{body:"#e9ecf2",band:"#2a52b8",gloss:1}}),ne("r_bust","corner","Black marble bust",240,3,"bust",{t:{stone:"#2b2d33",base:"#d8d2c4"}}),ne("r_lemon","corner","Lemon tree",130,3,"tree",{t:{fruit:"#e8c832",pot:"#2a52b8"}}),ne("r_rug","rug","Rose runner",150,2,"runner",{t:{a:"#a8455f",b:"#e6d8b8",c:"#3f6b5a"}}),ne("r_bench","side","Gilt bench",190,3,"bench",{w:1.4,t:{wood:"#c9a24a",top:"#7a2a2a",gloss:1}}),ne("gilded_sun","corner","Golden sun",600,4,"goldensun"),ne("crystal_diamond","corner","Crystal diamond",750,4,"diamond"),ne("marble_urn","centre","Marble urn",225,1,"marbleurn",{r:.65}),ne("gilded_orrery","centre","Gilded orrery",475,2,"orrery",{r:.96}),ne("crystal_obelisk","centre","Crystal obelisk",725,3,"crystalobelisk",{r:.82})],ni=(i,t,e,n)=>ne("sg"+i,t,e,null,2,"guest",{guest:i,...n}),j2=[ni(0,"corner","Vera\u2019s folding stool"),ni(1,"side","Box office",{w:.97,out:.35,scale:.94}),ni(2,"corner","Paint box No. 14",{out:.51,scale:.8}),ni(3,"side","Dennis\u2019s windowsill",{w:.96,out:.25}),ni(4,"corner","Nils\u2019s tide clock",{out:.49,scale:.93}),ni(5,"side","Lane six",{w:1.6,out:.34}),ni(6,"side","Reserved",{w:.8,out:.39,scale:.86}),ni(7,"side","Night desk",{w:1.1,out:.36}),ni(8,"corner","Class camera",{out:.44,scale:.73}),ni(9,"corner","Basil\u2019s dress form",{out:.48}),ni(10,"rug","Finish line"),ni(11,"corner","Table nine",{out:.46,scale:.8})],So=Object.fromEntries([...$2,...j2].map((i,t)=>(i.i=t,[i.id,i]))),Mr=i=>So[i]||null,Af=["c0","c1","c2","c3","wl","wr"],Ul=i=>i==="rug"?"rug":i==="centre"?"centre":i[0]==="c"?"corner":"side",zh={c0:"Far left corner",c1:"Far right corner",c2:"Back left corner",c3:"Back right corner",wl:"Left wall",wr:"Right wall",rug:"Floor",centre:"Great hall"},Q2=[["","Plain",0],["panel","Panelled",120],["stripe","Striped",140],["limewash","Limewash",160],["tile","Glazed tile",200],["walnut","Walnut boiserie",400],["venetian","Venetian plaster",450],["damask","Silk damask",550],["marble","Marble",700]],br=[["","As built",0,"#203354","#182740"],["oak","Carved oak",450,"#60402b","#a77440"],["bronze","Bronze doors",950,"#587168","#bb8d54"],["gilded","Gilded doors",1800,"#432a3b","#dbad4f"],["opal","Opal and gold",2600,"#3f6878","#f2d176"],["roman","Roman triumphal arch",3500,"#dfd0b1","#a68b64"],["gothic","Gothic cathedral portal",4500,"#4a4a4e","#99908b"],["imperial","Imperial gates",6e3,"#282e38","#c7a450"]],ty=[["","As built",0,"#e6d4ae"],["plaster","Warm plaster",90,"#e8d8b8"],["night","Midnight blue",150,"#273653"],["gilt","Gilt coffers",300,"#b8872a"]],ey=[["","Daylight",0],["warm","Warm",100],["dramatic","Dramatic",200],["evening","Evening",300]],ny=[["","As built",0],["sconces","Brass sconces",150],["spots","Picture spotlights",250],["chandelier","Crystal chandelier",600]],iy=[["","Level",0],["raised","Raised",300],["lowered","Lowered",300]],sy=[["","Oak",0,"#a5763f"],["bleach","Pale oak",50,"#d9c39a"],["walnut","Walnut",50,"#5a3a22"],["parquet","Parquet",150,"#8d5e3c"],["stone","Stone",350,"#b9b2a4"],["terrazzo","Terrazzo",450,"#d7c9b4"],["check","Checkered tile",500,"#b9b2a4"]];var Rf=[["","Poster",0,""],["abril","Gallery",40,"Abril Fatface"],["marker","Marker",40,"Permanent Marker"],["bungee","Marquee",40,"Bungee"],["lobster","Script",40,"Lobster"],["elite","Typewriter",40,"Special Elite"],["cormorant","Cormorant",60,"Cormorant Garamond"],["bodoni","Bodoni",80,"Bodoni Moda"],["cinzel","Cinzel",80,"Cinzel"]],Cf=i=>(Rf.find(t=>t[0]===i)||[])[3]||"";function wo(i){let t={wall:"",fin:"",floor:"",ceiling:"",height:"",mood:"",fixture:"",font:"",rug:"",at:{}};if(!i||typeof i!="object")return t;if(typeof i.wall=="string"&&(t.wall=i.wall),Q2.some(s=>s[0]===i.fin)&&(t.fin=i.fin),sy.some(s=>s[0]===i.floor)&&(t.floor=i.floor),ty.some(s=>s[0]===i.ceiling)&&(t.ceiling=i.ceiling),iy.some(s=>s[0]===i.height)&&(t.height=i.height),ey.some(s=>s[0]===i.mood)&&(t.mood=i.mood),ny.some(s=>s[0]===i.fixture)&&(t.fixture=i.fixture),Rf.some(s=>s[0]===i.font)&&(t.font=i.font),So[i.rug]&&So[i.rug].kind==="rug"&&(t.rug=i.rug),i.at&&typeof i.at=="object")for(let s of Af){let r=So[i.at[s]];r&&r.kind===Ul(s)&&(t.at[s]=r.id)}let e=Math.min(2,i.bench|0),n=Math.min(4,i.plant|0);e>=1&&!t.at.wl&&(t.at.wl="bench_oak"),e>=2&&!t.at.wr&&(t.at.wr="bench_oak");for(let s=0;s<n;s++)t.at["c"+s]||(t.at["c"+s]="plant_bush");return t}var Ol=[["north","North wing"],["east","East wing"],["south","South wing"],["west","West wing"]],If=i=>i===0?0:(i%2?-1:1)*Math.ceil(i/2);function Pf(i,t,e=!1,n={}){if(t){let d=Math.max(6,i+3);return d%2&&d++,{N:d,rooms:Array.from({length:i},(p,y)=>y),rope:-1,wings:{}}}let s=new Map(Object.entries(n).map(([d,p])=>[p,d])),r=i-s.size,o=Math.max(8,4*Math.ceil((r+5+(e?1:0))/4)),l=o/4,c={north:0,east:2*l-1,west:2*l,south:o-2},a=new Set(Object.values(c)),h=[];for(let d=0;d<o-1;d++)a.has(d)||h.push(d);let f=0,u=Array.from({length:i},(d,p)=>s.has(p)?c[s.get(p)]:h[f++]);return{N:o,rooms:u,rope:e?h[r]:-1,wings:c}}function Lf(i,t){let e={},n=i&&i.spots||{},s=i&&i.areas||{};for(let[r]of Ol){let o=Array.isArray(s[r])?-1:t.indexOf(n[r]);o>=0&&!Object.values(e).includes(o)&&(e[r]=o)}return e}var ry=12;function Df(i,t){i=wo(i);let e=(i.wall?1:0)+(i.fin?1:0)+(i.floor?1:0)+(i.ceiling?1:0)+(i.mood?1:0)+(i.fixture?1:0);for(let n of[...Af.map(s=>i.at[s]),i.rug]){let s=So[n];s&&(e+=s.charm+(s.room&&s.room===t?1:0))}return Math.min(ry,e)}var Nf={first:"#2a52b8",ukiyoe:"#b23a24",masters:"#26386a",impress:"#3f8f5a",posters:"#b03a5b",vangogh:"#c9781c",klimt:"#7a3f8c",storybook:"#5f8a2f",space:"#1a1f4d",ink:"#33363f",nature:"#2f6b3a",oldmasters:"#7a2233",modern:"#d99a12"},Ef=["#2f7a86","#b5532a","#4a4f9c","#8a6a1f","#9c3a6a","#3d6b4f"],kf=(i,t=0)=>i.wall||Nf[i.id]||Ef[t%Ef.length];var ft={eye:1.56,S:.0066,hero:1.45,archW:2.8,spring:2.9,pier:.95,hallMin:6.2,wallTop:5.5,corniceH:.8,galW:5,galH:5.4,rail:4.55,wallT:.35,neckMin:1.6,neckMax:3.2,gap:1.15,m0:.7,m1:.8,minL:6.5,hang:1.55,low:.6,dado:.86,overDado:1,FA:.13,titleW:1.9,benchL:1.4,benchD:.46,benchOut:.42,plantOut:.42,vest:5.2,back:3.1,heroBack:5,domeK:.42,oculusK:.2,rise:.9,stairLand:1,stairRun:1.95},Uf={wing:{a:5,b:5},stairs:{a:5,b:5}},oy=Ol.map(([i,t])=>[i,"wing",t]),Of="Great hall";var Gh=[["wood",70,"Wood"],["silver",80,"Silver"],["gold",90,"Gold"]],ay=i=>Gh.filter(([,t])=>i>=t).length,Ff=[.06,.092,.105,.128];var ly=kf;var Hh=i=>[Math.cos(i),0,-Math.sin(i)],Lt=(i,t,e,n)=>{let s=Math.sin(i),r=Math.cos(i);return[r*t-s*n,e,-s*t-r*n]},Be=(i,t,e)=>{let n=Math.sin(i),s=Math.cos(i);return[s*t-n*e,-n*t-s*e]},de=i=>(i=(i+Math.PI)%(Math.PI*2),i<0&&(i+=Math.PI*2),i-Math.PI),Ve=(i,t,e,n)=>Math.atan2(-(e-i),-(n-t)),cy=(i,t)=>If(i)*t,hy=(i,t,e)=>Math.max(t,Math.min(e,i)),To=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0},Bf=i=>{let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};function uy(i,t){let e=i.paintings.find(c=>c.id===i.cover)||i.paintings[0],n=i.paintings.filter(c=>c!==e),s=Math.ceil(n.length/2),r=[...n.slice(0,s),e,...n.slice(s)];if(!Array.isArray(t)||!t.length)return r;let o=[],l=new Set;for(let c of t){let a=r.find(h=>h.id===c);a&&!l.has(c)&&(l.add(c),o.push(a))}return r.forEach((c,a)=>{l.has(c.id)||o.splice(Math.min(a,o.length),0,c)}),o}function zf(i,t,e){let n=e.rooms.map(st=>i.find(oe=>oe.id===st)).filter(Boolean),s=n.length,r=!!e.back,o=e.links||[],l=r?{}:Lf(t,n.map(st=>st.id)),c=Pf(s,r,t.firstPick,l),a=c.N,h=Math.PI*2/a,f=Math.tan(Math.PI/a),u=ft.galW/2,d=u+ft.wallT,p=ft.archW/2,y=Math.max(ft.hallMin,(ft.archW+ft.pier)/(2*f)),g=Math.max(y+ft.neckMin,d/f);y=Math.max(y,g-ft.neckMax);let m=y*f,_=y/Math.cos(Math.PI/a),M=[];for(let st=0;st<a;st++)M.push({i:st,psi:de(cy(st,h)),kind:"wall",wing:null});M[a-1].psi=Math.PI;let v=M[c.rope]||null;if(r)M[a-1].kind="link",M[a-1].link=e.back;else{M[a-1].kind="entry",v&&(v.kind="rope");for(let[st,oe]of Ol){let Ht=M[c.wings[st]],Xt=o.find(ae=>ae.to===st);Xt?(Ht.kind="link",Ht.link=Xt):st in l||(Ht.kind="niche",Ht.reserved={to:st,name:oe})}}let T=M.filter(st=>st.kind==="link"),S=[],x=[],b=[];n.forEach((st,oe)=>{let Ht=M[c.rooms[oe]],Xt=Ht.psi,ae=uy(st,t.order&&t.order[st.id]),J=Math.ceil((ae.length-1)/2),H=ae[J],Nt=ae.filter(xt=>xt!==H),Ct=wo(t.deco&&t.deco[st.id]),Ut=Mr(Ct.at.wl),lt=Mr(Ct.at.wr),jt=(xt,gt,Ft)=>{let Yt=t.done[xt.id]||null,Mt=ft.S*(xt.scale||1)*(Ft?ft.hero:1);return{id:xt.id,src:xt.src||xt.id,p:xt,x:st,wing:null,wall:gt,hero:!!Ft,w:(xt.w||200)*Mt,h:(xt.h||150)*Mt,d:Yt,stars:Yt?ay(Yt.avg):-1}},bt=Nt.slice(0,J).map(xt=>jt(xt,"L")),Dt=Nt.slice(J).map(xt=>jt(xt,"R")),G=jt(H,"E",!0),D={title:!0,w:ft.titleW},Y=xt=>xt.title||xt.side?xt.w:xt.w+2*ft.FA,mt=bt.slice(),ut={side:!0,w:Ut?Ut.w||ft.benchL:0},vt={side:!0,w:lt?lt.w||ft.benchL:0};Ut&&mt.splice(Math.ceil(bt.length/2),0,ut);let Et=xt=>ft.m0+ft.m1+xt.reduce((gt,Ft)=>gt+Y(Ft),0)+ft.gap*(xt.length+1),rt=[D,...Dt.slice().reverse()];lt&&rt.splice(1+Math.floor(Dt.length/2),0,vt);let nt=Math.max(ft.minL,Et(mt),Et(rt)),Tt=g+nt,X=xt=>{let gt=nt-ft.m0-ft.m1-xt.reduce((Mt,ge)=>Mt+Y(ge),0),Ft=gt/(xt.length+1),Yt=ft.m0+Ft;for(let Mt of xt)Mt.along=Yt+Y(Mt)/2,Yt+=Y(Mt)+Ft};X(mt),X(rt);let ot={id:st.id,x:st,k:oe,bay:Ht,psi:Xt,r0:g,r1:Tt,L:nt,hw:u,color:Ct.wall||ly(st,Math.max(0,t.open.indexOf(st.id))),area:e.id,fin:Ct.fin,floor:Ct.floor,ceiling:Ct.ceiling,mood:Ct.mood,fixture:Ct.fixture,font:Cf(Ct.font),rug:Mr(Ct.rug),beauty:Df(Ct,st.id),items:[],title:null,people:[],pieces:[]},it=(xt,gt,Ft,Yt,Mt,ge)=>ot.pieces.push({id:xt.id,p:xt,kind:xt.kind,slot:gt,lx:Ft,d:Yt,side:Mt,ry:ge,pos:Lt(Xt,Ft,0,Yt),seed:To("pc:"+st.id+gt+xt.id)});Ut&&it(Ut,"wl",-(u-(Ut.out||ft.benchOut)),g+ut.along,-1,Math.PI/2),lt&&it(lt,"wr",u-(lt.out||ft.benchOut),g+vt.along,1,-Math.PI/2),ot.spots={rug:[0,g+nt/2],wl:[-(u-(Ut?.out||ft.benchOut)),g+(Ut?ut.along:nt/2)],wr:[u-(lt?.out||ft.benchOut),g+(lt?vt.along:nt/2)]};for(let xt=0;xt<4;xt++){let gt="c"+xt,Ft=Mr(Ct.at[gt]),Yt=Ft?.out||ft.plantOut,Mt=xt%2?1:-1,ge=xt<2?Tt-Yt:g+Yt,Ye=Mt*(u-Yt);ot.spots[gt]=[Ye,ge],Ft&&it(Ft,gt,Ye,ge,Mt,Math.atan2(-Ye,ge-(g+nt/2)))}Ht.kind="wing",Ht.wing=ot;let Rt=Ct.fin==="panel"||Ct.fin==="tile"?ft.overDado:ft.low,St=xt=>Math.max(ft.hang,Rt+ft.FA+xt.h/2),wt=(xt,gt,Ft,Yt,Mt)=>{xt.wing=ot,xt.yaw=de(Yt),xt.cy=St(xt),xt.pos=Lt(Xt,gt,xt.cy,Ft),xt.nrm=[Math.sin(Yt),0,Math.cos(Yt)],xt.right=Hh(Yt),xt.maxBack=Mt,xt.ow=xt.w+2*Ff[Math.max(0,xt.stars)],xt.oh=xt.h+2*Ff[Math.max(0,xt.stars)],xt.index=S.length,S.push(xt),ot.items.push(xt)};for(let xt of bt)wt(xt,-u,g+xt.along,Xt+Math.PI/2,ft.back);wt(G,0,Tt,Xt,Math.min(ft.heroBack,nt-1.4));for(let xt of Dt)wt(xt,u,g+xt.along,Xt-Math.PI/2,ft.back);ot.title={along:D.along,pos:Lt(Xt,u,1.86,g+D.along),yaw:de(Xt-Math.PI/2),w:ft.titleW},ot.hero=G;let qt=Lt(Xt,0,0,g+Math.min(1.7,nt*.22));ot.enter={x:qt[0],z:qt[2],yaw:Xt},x.push(ot)});let w=[[-1,.36,1.05],[1,.4,1.45],[-1,.5,1.85]],A=[],L=(st,oe,Ht)=>{let Xt=oe-st.pos[0],ae=Ht-st.pos[2],J=Xt*st.nrm[0]+ae*st.nrm[2],H=Xt*st.right[0]+ae*st.right[2],Nt=st.maxBack+.3;return J<0||J>Nt?!1:Math.abs(H)<(st.ow/2+.1)*(1-J/Nt)+.3},P=(st,oe,Ht,Xt)=>(st.x-oe)*(st.x-oe)+(st.z-Ht)*(st.z-Ht)<Xt*Xt,B=(st,oe,Ht,Xt)=>{let[ae,J]=Be(st.psi,oe,Ht);if(Math.abs(ae)>u-.4||Math.abs(ae)<.62||J<g+.55||J>st.r1-.4)return!1;for(let H of A)if(H!==Xt&&(P(H,oe,Ht,.68)||H.to&&P(H.to,oe,Ht,.68)))return!1;for(let H of st.items)if(L(H,oe,Ht))return!1;return!0};for(let st of S)st.people=[],st.rnd=Bf(To("v:"+st.id)),st.flip=st.rnd()<.5?-1:1;for(let st of x)for(let oe of st.pieces)if(oe.kind==="side")for(let Ht of[-.5,0,.5]){let Xt=Lt(st.psi,oe.lx-oe.side*.2,0,oe.d+Ht*(oe.p.w||ft.benchL));A.push({x:Xt[0],z:Xt[2]})}else A.push({x:oe.pos[0],z:oe.pos[2]});for(let st of x){let oe=(J,H,Nt,Ct)=>{let Ut=st.guest;return!Ut||Ut===Nt||!P(Ut,J,H,Ut.space+Ct)&&!(Ut.to&&P(Ut.to,J,H,Ut.space+Ct))};st.visitorSpace=(J,H,Nt)=>B(st,J,H,Nt)&&oe(J,H,Nt,.3),st.visitorWay=(J,H,Nt)=>{let[Ct,Ut]=Be(st.psi,J,H);return Math.abs(Ct)<u-.4&&Ut>g+.4&&Ut<st.r1-.4&&oe(J,H,Nt,.2)&&A.every(lt=>lt===Nt||!P(lt,J,H,lt.seed===void 0?.66:.52))};let Ht=st.beauty>=6?2:st.beauty>=2?1:0,Xt=hy(Math.round(st.L*.6),3,9)+Ht*2,ae=[];for(let J of st.items)for(let H=0;H<(J.d?Math.min(3,J.stars+Ht):0);H++)ae.push([H*10-J.stars,J,H]);ae.sort((J,H)=>J[0]-H[0]||J[1].index-H[1].index);for(let[,J,H]of ae){if(st.people.length>=Xt)break;let[Nt,Ct,Ut]=w[H],lt=Nt*J.flip,jt=J.rnd,bt=[[lt,Ct,Ut],[-lt,Ct,Ut],[lt,Ct+.2,Ut+.32],[-lt,Ct+.2,Ut+.32],[lt,Ct+.05,Ut-.3],[-lt,Ct+.05,Ut-.3]];for(let[Dt,G,D]of bt){let Y=Dt*(J.ow/2+G+(jt()-.5)*.1),mt=Math.max(.8,D+(jt()-.5)*.12),ut=J.pos[0]+J.right[0]*Y+J.nrm[0]*mt,vt=J.pos[2]+J.right[2]*Y+J.nrm[2]*mt;if(!B(J.wing,ut,vt))continue;let Et=J.pos[0]+J.right[0]*Dt*J.w*.12,rt=J.pos[2]+J.right[2]*Dt*J.w*.12,nt={x:ut,z:vt,yaw:Ve(ut,vt,Et,rt),seed:To("p:"+J.id+":"+H),item:J,wing:J.wing,r:.3};J.people.push(nt),J.wing.people.push(nt),b.push(nt),A.push(nt);break}}}for(let st of S)delete st.rnd,delete st.flip;let E=S.filter(st=>st.stars===3).length,O=S.filter(st=>st.d).length,I=O?Math.min(2+Math.floor(E/4),Math.max(2,Math.floor(a/2))):0,N=[],C=null;if(!r&&t.book){let st=M[a-1].psi,oe=-1.45,Ht=y-2.1,Xt=Lt(st,oe,0,Ht),ae=Lt(st,0,0,Ht+1.25),J=Math.hypot(ae[0]-Xt[0],ae[2]-Xt[2]),H=(ae[0]-Xt[0])/J,Nt=(ae[2]-Xt[2])/J;C={x:Xt[0],z:Xt[2],r:.62,ry:Math.atan2(H,Nt),height:1.3,hit:.42,read:[Xt[0]+H,Xt[2]+Nt]}}let R=Bf(To("hall:"+s+":"+O)),z=x.filter(st=>st.items.some(oe=>oe.d));for(let st=0;st<I&&z.length;st++){let oe=z[(st*3+1)%z.length],Ht=st%2?1:-1,Xt=Ht*(ft.archW/2+.55+R()*.5),ae=y-1.5-R()*1.3,J=Lt(oe.psi,Xt,0,ae),H=Lt(oe.psi,0,0,g+3),Nt={x:J[0],z:J[2],yaw:Ve(J[0],J[2],H[0],H[2])+(R()-.5)*.3,seed:To("h:"+st+":"+oe.id),item:null,wing:null,r:.3};C&&Math.hypot(C.x-Nt.x,C.z-Nt.z)<1.3||N.some(Ct=>Math.hypot(Ct.x-Nt.x,Ct.z-Nt.z)<.9)||(N.push(Nt),b.push(Nt))}let U=[{kind:"disc",r:y-.8,where:"hall"}],V=Mr(e.centre),Z=V&&V.kind==="centre"?{id:V.id,p:V,r:V.r||.6}:null,W=Z?Math.min(Z.r+.4,y-2.2):0;for(let st of x)U.push({kind:"rect",psi:st.psi,x0:-.78,x1:.78,d0:y-1.3,d1:g+.95,where:st.id,wing:st}),U.push({kind:"rect",psi:st.psi,x0:-(u-.72),x1:u-.72,d0:g+.72,d1:st.r1-.8,where:st.id,wing:st});let tt=M[a-1];r||U.push({kind:"rect",psi:tt.psi,x0:-.7,x1:.7,d0:y-1.3,d1:y+ft.vest-1.1,where:"entry"});for(let st of T)U.push({kind:"rect",psi:st.psi,x0:-.78,x1:.78,d0:y-1.3,d1:y+st.link.own+.6,where:"link:"+st.link.to,link:st});let ht=[{kind:"ngon",R:y}];for(let st of x)ht.push({kind:"rect",psi:st.psi,x0:-p,x1:p,d0:y-.05,d1:g+.05}),ht.push({kind:"rect",psi:st.psi,x0:-u,x1:u,d0:g,d1:st.r1});r||(ht.push({kind:"rect",psi:tt.psi,x0:-p,x1:p,d0:y-.05,d1:y+ft.vest}),v&&ht.push({kind:"rect",psi:v.psi,x0:-p,x1:p,d0:y-.05,d1:y+.5}));for(let st of T)ht.push({kind:"rect",psi:st.psi,x0:-p,x1:p,d0:y-.05,d1:y+st.link.own+.7});let ct=ft.wallTop+Math.max(0,Math.min(1.6,(y-ft.hallMin)*.25)),j=Lt(tt.psi,0,0,r?y-1.5:y+ft.vest-1.5),yt={x:j[0],z:j[2],yaw:de(tt.psi+Math.PI)},At=S.slice(),_t=T.filter(st=>st.link.kind==="stairs"&&!r),re=(st,oe)=>{for(let Ht of _t){let[Xt,ae]=Be(Ht.psi,st,oe);if(Math.abs(Xt)<p+.3&&ae>y+ft.stairLand&&ae<=y+Ht.link.own+.7)return Ht.link.rise*Math.min(1,(ae-y-ft.stairLand)/ft.stairRun)}return 0},{ceiling:$t,floor:ie,wall:Re,fin:Ce,height:ze}=wo(t.deco?.[r?"hall:"+e.id:"hall"]);return{id:e.id,name:e.name,sub:r,low:!!e.low,ceiling:$t,N:a,n:s,step:h,R:y,r0:g,fw:m,Rc:_,H:ct,bays:M,wings:x,items:S,tour:At,people:b,hallPeople:N,regions:U,air:ht,entry:tt,start:yt,floor:r?ie:"",wall:Re,fin:Ce,height:r?ze:"",rope:v,links:T,floorY:re,exhibits:i,save:t,centre:Z,block:W,book:C,frame:{x:0,y:0,z:0,rot:0}}}function Yi(i,t,e,n){if(i===t)return[e,n];let s=i.frame,r=Math.sin(s.rot),o=Math.cos(s.rot),l=o*e+r*n+s.x,c=-r*e+o*n+s.z;s=t.frame,r=Math.sin(s.rot),o=Math.cos(s.rot);let a=l-s.x,h=c-s.z;return[o*a-r*h,r*a+o*h]}var Hf=(i,t,e)=>de(e+i.frame.rot-t.frame.rot);function Gf(i,t=null,e=0){let n=[],s=(o,l,c,a,h)=>{let f=[[-l,c],[l,c],[l,a],[-l,a]].map(([u,d])=>{let p=Lt(o,u,0,d);return Yi(i,i.root,p[0],p[2])});f.tag=h,n.push(f)},r=[];for(let o=0;o<16;o++){let l=o/16*Math.PI*2;r.push(Yi(i,i.root,Math.sin(l)*(i.Rc+.6),Math.cos(l)*(i.Rc+.6)))}r.tag="hub",n.push(r);for(let o of i.wings)s(o.psi,o.hw+ft.wallT+.5,i.R,o.r1+.9,"room");i.sub||s(i.entry.psi,3.2,i.R,i.R+ft.vest+7,"room");for(let o of i.links){let l=i.R+o.link.own-.05;s(o.psi,ft.archW/2+.7,i.R,o===t||o.link.area?l:Math.max(l,e),"link:"+o.link.to+":"+i.id)}return n}function fy(i,t){for(let e of[i,t])for(let n=0;n<e.length;n++){let s=e[n],r=e[(n+1)%e.length],o=r[1]-s[1],l=s[0]-r[0],c=1/0,a=-1/0,h=1/0,f=-1/0;for(let u of i){let d=u[0]*o+u[1]*l;c=Math.min(c,d),a=Math.max(a,d)}for(let u of t){let d=u[0]*o+u[1]*l;h=Math.min(h,d),f=Math.max(f,d)}if(a<=h||f<=c)return!1}return!0}function Vf(i,t){let e=Object.assign({},t.areas),n=t.centres||{};Array.isArray(e.down)&&!Array.isArray(e.north)&&(e.north=e.down);let s=oy.filter(([c])=>Array.isArray(e[c])),r=new Set,o={};for(let[c]of s)o[c]=e[c].filter(a=>t.open.includes(a)&&!r.has(a)),o[c].forEach(a=>r.add(a));let l=zf(i,t,{id:"main",name:Of,rooms:t.open.filter(c=>!r.has(c)),centre:t.centre,links:s.map(([c,a,h])=>{let f=wo(t.deco?.["hall:"+c]).height,u=f==="raised"?ft.rise:f==="lowered"?-ft.rise:0,d=u?"stairs":"wing";return{to:c,kind:d,name:h,rise:u,own:Uf[d].a}})});l.door=br.some(([c])=>c===t.door)?t.door:"",l.root=l,l.areas=[l];for(let c of l.links){let{to:a,kind:h,name:f,rise:u}=c.link,d=null;for(let p=Uf[h].b,y=0;y<40;p+=2,y++){d=zf(i,t,{id:a,name:f,rooms:o[a],back:{to:"main",kind:h,name:Of,own:p,rise:u?-u:0},centre:n[a]}),d.clash=!1,d.root=l;let g=l.R+c.link.own+p+d.R,m=Lt(c.psi,0,0,g);d.frame={x:m[0],y:u,z:m[2],rot:c.psi};let _=Gf(d),M="link:"+a+":main",v="link:main:"+a,T=g+d.wings.reduce((x,b)=>Math.max(x,b.r1),d.Rc)+ft.galW;if(!l.areas.some(x=>Gf(x,c,T).some(b=>_.some(w=>!(b.tag===M&&(w.tag===v||w.tag==="hub"))&&!(w.tag===v&&b.tag==="hub"&&x===l)&&fy(b,w)))))break;d.clash=!0}c.link.area=d,d.entry.link.area=l,d.via=c,l.areas.push(d)}l.all={wings:[],items:[],people:[]};for(let c of l.areas)c.areas=l.areas,c.all=l.all,l.all.wings.push(...c.wings),l.all.items.push(...c.items),l.all.people.push(...c.people);return l}var xi=(i,t)=>i.areas.find(e=>e.id===t)||null,Vh=(i,t)=>i.areas.find(e=>e.wings.some(n=>n.id===t))||null,Wf=(i,t,e,n=0)=>{if(i.kind==="disc")return t*t+e*e<=(i.r+n)*(i.r+n);let[s,r]=Be(i.psi,t,e);return s>=i.x0-n&&s<=i.x1+n&&r>=i.d0-n&&r<=i.d1+n},dy=(i,t,e)=>i.regions.find(n=>Wf(n,t,e,.02))||null,Zi=(i,t,e,n=0)=>!(i.book&&Math.hypot(t-i.book.x,e-i.book.z)<i.book.r-n)&&!(i.block&&t*t+e*e<(i.block-n)*(i.block-n))&&i.regions.some(s=>Wf(s,t,e,.02+n));function ms(i,t,e){let n=null,s=1/0;for(let o of i.regions){let l,c;if(o.kind==="disc"){let h=Math.hypot(t,e)||1,f=Math.min(1,o.r/h);l=t*f,c=e*f}else{let[h,f]=Be(o.psi,t,e),u=Lt(o.psi,Math.max(o.x0,Math.min(o.x1,h)),0,Math.max(o.d0,Math.min(o.d1,f)));l=u[0],c=u[2]}let a=(l-t)*(l-t)+(c-e)*(c-e);a<s&&(s=a,n=[l,c,o])}if(i.block&&n[0]*n[0]+n[1]*n[1]<i.block*i.block){let o=Math.hypot(n[0],n[1]),l=(i.block+.03)/(o||1);o<1e-4?(n[0]=0,n[1]=i.block+.03):(n[0]*=l,n[1]*=l)}let r=i.book;if(r){let o=n[0]-r.x,l=n[1]-r.z,c=Math.hypot(o,l);if(c<r.r){let a=(r.r+.03)/(c||1);n[0]=r.x+(c?o*a:Math.sin(r.ry)*(r.r+.03)),n[1]=r.z+(c?l*a:Math.cos(r.ry)*(r.r+.03))}}return n}var py=(i,t,e)=>{for(let n of i.air)if(n.kind==="ngon"){let s=!0;for(let r of i.bays)if(Be(r.psi,t,e)[1]>n.R){s=!1;break}if(s)return!0}else{let[s,r]=Be(n.psi,t,e);if(s>=n.x0&&s<=n.x1&&r>=n.d0&&r<=n.d1)return!0}return!1};function ks(i,t,e){let n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.max(1,Math.ceil(n/.12));for(let r=1;r<=s;r++){let o=r/s;if(!py(i,t[0]+(e[0]-t[0])*o,t[1]+(e[1]-t[1])*o))return(r-1)/s}return 1}var Sr=(i,t,e)=>(dy(i,t,e)||ms(i,t,e)[2]).where,my=(i,t,e)=>{let n=[],s=Math.min(t[0],e[0])-1,r=Math.max(t[0],e[0])+1,o=Math.min(t[1],e[1])-1,l=Math.max(t[1],e[1])+1;for(let c of i.people)c.x>s&&c.x<r&&c.z>o&&c.z<l&&n.push(c);return n};function Eo(i,t,e,n=0){let s=Math.hypot(e[0]-t[0],e[1]-t[1]),r=Math.max(2,Math.ceil(s/.22)),o=my(i,t,e);for(let l=0;l<=r;l++){let c=l/r,a=t[0]+(e[0]-t[0])*c,h=t[1]+(e[1]-t[1])*c;if(!Zi(i,a,h))return!1;let f=c*s;if(!(f<n||s-f<n)){for(let u of o)if((u.x-a)*(u.x-a)+(u.z-h)*(u.z-h)<(u.space||.5)**2)return!1}}return!0}function gy(i,t,e){let n=i.block?[]:[[0,0]],s=Math.max(i.R*.5,(i.block||0)+.7);for(let o of i.bays){let l=Lt(o.psi,0,0,s);n.push([l[0],l[2]]);let c=Lt(o.psi+i.step/2,0,0,s);n.push([c[0],c[2]])}let r=(o,l)=>{let c=Lt(o,0,0,l);n.push([c[0],c[2]])};for(let o of i.wings)if(r(o.psi,i.R-1.25),!(o.id!==t&&o.id!==e)){r(o.psi,i.r0+.9);for(let l=i.r0+2.4;l<o.r1-1.2;l+=2.2)r(o.psi,l);r(o.psi,o.r1-1.6)}r(i.entry.psi,i.R-1.25),!i.sub&&(t==="entry"||e==="entry")&&(r(i.entry.psi,i.R+1.2),r(i.entry.psi,i.R+ft.vest-1.4));for(let o of i.links)r(o.psi,i.R-1.25),r(o.psi,i.R+1.2),r(o.psi,i.R+o.link.own+.5);return n}function Xf(i,t,e){if(Eo(i,t,e,.55))return[t,e];let n=[t,e,...gy(i,Sr(i,t[0],t[1]),Sr(i,e[0],e[1]))],s=n.length,r=new Array(s).fill(1/0),o=new Array(s).fill(-1),l=new Array(s).fill(!1),c=new Map,a=(f,u)=>{let d=f<u?f*s+u:u*s+f;return c.has(d)||c.set(d,Eo(i,n[f],n[u],f<2||u<2?.55:0)),c.get(d)};for(r[0]=0;;){let f=-1,u=1/0;for(let d=0;d<s;d++)!l[d]&&r[d]<u&&(u=r[d],f=d);if(f<0)return null;if(f===1)break;l[f]=!0;for(let d=0;d<s;d++){if(l[d]||d===f)continue;let p=Math.hypot(n[d][0]-n[f][0],n[d][1]-n[f][1]);r[f]+p>=r[d]||a(f,d)&&(r[d]=r[f]+p,o[d]=f)}}let h=[];for(let f=1;f>=0;f=o[f])h.unshift(n[f]);return h}function Wh(i,t=null){let e=i;if(i.length>2){e=[i[0]];for(let r=1;r<i.length-1;r++){let o=i[r-1],l=i[r],c=i[r+1],a=Math.hypot(l[0]-o[0],l[1]-o[1]),h=Math.hypot(c[0]-l[0],c[1]-l[1]);if(a<1e-4||h<1e-4){e.push(l);continue}let f=Math.min(1.1,a*.45,h*.45),u=null;for(let d=0;d<4&&!u;d++,f*=.5){let p=[l[0]+(o[0]-l[0])*(f/a),l[1]+(o[1]-l[1])*(f/a)],y=[l[0]+(c[0]-l[0])*(f/h),l[1]+(c[1]-l[1])*(f/h)],g=[];for(let m=0;m<=8;m++){let _=m/8,M=1-_;g.push([M*M*p[0]+2*M*_*l[0]+_*_*y[0],M*M*p[1]+2*M*_*l[1]+_*_*y[1]])}(!t||g.every(m=>Zi(t,m[0],m[1],.06)))&&(u=g)}u?e.push(...u):e.push(l)}e.push(i[i.length-1])}let n=[e[0]],s=[0];for(let r=1;r<e.length;r++){let o=e[r-1],l=e[r],c=Math.hypot(l[0]-o[0],l[1]-o[1]);if(c<1e-6)continue;let a=Math.max(1,Math.ceil(c/.12));for(let h=1;h<=a;h++)n.push([o[0]+(l[0]-o[0])*(h/a),o[1]+(l[1]-o[1])*(h/a)]),s.push(s[s.length-1]+c/a)}return{pts:n,acc:s,len:s[s.length-1]}}function qf(i,t,e){let s=Math.max((i.ow/2+.22)/t,(i.oh/2+.22)/e),r=Math.max(1.25,Math.min(i.maxBack,s));return{x:i.pos[0]+i.nrm[0]*r,z:i.pos[2]+i.nrm[2]*r,yaw:i.yaw,back:r,fit:s/r}}var Xh=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4),at=i=>{let t=parseInt(i.replace("#",""),16);return[Xh((t>>16&255)/255),Xh((t>>8&255)/255),Xh((t&255)/255)]},Qt=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Nn=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],kn=(i,t,e)=>i+(t-i)*e,ke=(i,t,e)=>Math.max(t,Math.min(e,i)),te=i=>(i=ke(i,0,1),i*i*(3-2*i)),Ki=(i,t)=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let[n,s]=i[e-1],[r,o]=i[e];return s+(o-s)*((t-n)/(r-n||1))}return i[i.length-1][1]},Sn=i=>{let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};var Ci=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Us=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Ao=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Ji=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]};var Ln=[1,1,1],gs=new K,Dn=class{constructor(){this.P=[],this.N=[],this.U=[],this.C=[],this.I=[],this.m=null,this.nm=null}get empty(){return this.I.length===0}get verts(){return this.P.length/3}xf(t){return this.m=t||null,this.nm=t?new he().getNormalMatrix(t):null,this}vert(t,e,n,s){let r=t[0],o=t[1],l=t[2],c=e[0],a=e[1],h=e[2];return this.m&&(gs.set(r,o,l).applyMatrix4(this.m),r=gs.x,o=gs.y,l=gs.z,gs.set(c,a,h).applyMatrix3(this.nm).normalize(),c=gs.x,a=gs.y,h=gs.z),this.P.push(r,o,l),this.N.push(c,a,h),this.U.push(n[0],n[1]),this.C.push(s[0],s[1],s[2]),this.P.length/3-1}quad(t,e,n,s,r={}){let o=Ji(Us(Ci(e,t),Ci(s,t))),l=[t,e,n,s],c=r.uv||[[0,0],[1,0],[1,1],[0,1]],a=r.c?typeof r.c[0]=="number"?[r.c,r.c,r.c,r.c]:r.c:[Ln,Ln,Ln,Ln];r.face&&Ao(o,r.face)<0&&(l=[t,s,n,e],c=[c[0],c[3],c[2],c[1]],a=[a[0],a[3],a[2],a[1]],o=[-o[0],-o[1],-o[2]]);let h=r.n||[o,o,o,o],f=typeof h[0]=="number"?[h,h,h,h]:r.face&&l[1]===s?[h[0],h[3],h[2],h[1]]:h,u=this.vert(l[0],f[0],c[0],a[0]),d=this.vert(l[1],f[1],c[1],a[1]),p=this.vert(l[2],f[2],c[2],a[2]),y=this.vert(l[3],f[3],c[3],a[3]);return this.I.push(u,d,p,u,p,y),this}tri(t,e,n,s={}){let r=Ji(Us(Ci(e,t),Ci(n,t))),o=[t,e,n],l=s.c?typeof s.c[0]=="number"?[s.c,s.c,s.c]:s.c:[Ln,Ln,Ln],c=s.uv||[[0,0],[1,0],[0,1]];s.face&&Ao(r,s.face)<0&&(o=[t,n,e],l=[l[0],l[2],l[1]],c=[c[0],c[2],c[1]],r=[-r[0],-r[1],-r[2]]);let a=this.vert(o[0],r,c[0],l[0]),h=this.vert(o[1],r,c[1],l[1]),f=this.vert(o[2],r,c[2],l[2]);return this.I.push(a,h,f),this}grid(t,e,n,s,r,o,l){let c=Ji(Us(e,n)),a=!1;l&&Ao(c,l)<0&&(a=!0,c=[-c[0],-c[1],-c[2]]);let h=[];for(let f=0;f<r.length;f++){let u=[];for(let d=0;d<s.length;d++){let p=s[d],y=r[f],g=[t[0]+e[0]*p+n[0]*y,t[1]+e[1]*p+n[1]*y,t[2]+e[2]*p+n[2]*y],m=o(p,y,g);u.push(this.vert(g,c,m.uv||[p,y],m.c||Ln))}h.push(u)}for(let f=0;f<r.length-1;f++)for(let u=0;u<s.length-1;u++){let d=h[f][u],p=h[f][u+1],y=h[f+1][u+1],g=h[f+1][u];a?this.I.push(d,y,p,d,g,y):this.I.push(d,p,y,d,y,g)}return this}net(t,e={}){let n=t.length,s=t[0].length,r=[];for(let c=0;c<n;c++){let a=[];for(let h=0;h<s;h++){let f=t[c][Math.max(0,h-1)].p,u=t[c][Math.min(s-1,h+1)].p,d=t[Math.max(0,c-1)][h].p,p=t[Math.min(n-1,c+1)][h].p,y=Us(Ci(u,f),Ci(p,d)),g=Math.hypot(y[0],y[1],y[2]);a.push(g>1e-12?[y[0]/g,y[1]/g,y[2]/g]:[0,1,0])}r.push(a)}let o=!1;if(e.face)t:for(let c=0;c<n-1;c++)for(let a=0;a<s-1;a++){let h=Us(Ci(t[c][a+1].p,t[c][a].p),Ci(t[c+1][a].p,t[c][a].p));if(Math.hypot(h[0],h[1],h[2])>1e-9){o=Ao(h,e.face)<0;break t}}let l=t.map((c,a)=>c.map((h,f)=>{let u=r[a][f];return this.vert(h.p,o?[-u[0],-u[1],-u[2]]:u,h.uv||[0,0],h.c||Ln)}));for(let c=0;c<n-1;c++)for(let a=0;a<s-1;a++){let h=l[c][a],f=l[c][a+1],u=l[c+1][a+1],d=l[c+1][a];o?this.I.push(h,u,f,h,d,u):this.I.push(h,f,u,h,u,d)}return this}box(t,e,n=Ln,s=""){let[r,o,l]=t,[c,a,h]=e,f=(u,d,p,y,g,m)=>{s.includes(m)||this.quad(u,d,p,y,{c:typeof n=="function"?n(g):n,face:g})};return f([r,o,h],[c,o,h],[c,a,h],[r,a,h],[0,0,1],"f"),f([c,o,l],[r,o,l],[r,a,l],[c,a,l],[0,0,-1],"b"),f([r,o,l],[r,o,h],[r,a,h],[r,a,l],[-1,0,0],"l"),f([c,o,h],[c,o,l],[c,a,l],[c,a,h],[1,0,0],"r"),f([r,a,h],[c,a,h],[c,a,l],[r,a,l],[0,1,0],"t"),f([r,o,l],[c,o,l],[c,o,h],[r,o,h],[0,-1,0],"u"),this}lathe(t,e,n={}){let s=n.x||0,r=n.y||0,o=n.z||0,l=n.sx||1,c=n.sz||1,a=n.a0||0,h=n.a1===void 0?Math.PI*2:n.a1,f=typeof n.c=="function"?n.c:()=>n.c||Ln,u=n.flip?-1:1;return typeof t[0][0]=="number"&&(t=[t]),t.forEach((d,p)=>{let y=[];for(let g=0;g<d.length;g++){let m=d[Math.max(0,g-1)],_=d[Math.min(d.length-1,g+1)],M=_[0]-m[0],v=_[1]-m[1],T=Math.hypot(M,v)||1;M/=T,v/=T;let S=v*u,x=-M*u,b=[];for(let w=0;w<=e;w++){let A=a+(h-a)*(w/e),L=Math.cos(A),P=Math.sin(A),B=[s+d[g][0]*L*l,r+d[g][1],o+d[g][0]*P*c],E=Ji([S*L/l,x,S*P/c]);b.push(this.vert(B,E,n.uv?n.uv(g,w,p):[w/e,g/(d.length-1)],f(g,d[g],A,p)))}y.push(b)}for(let g=0;g<d.length-1;g++)for(let m=0;m<e;m++){let _=y[g][m],M=y[g][m+1],v=y[g+1][m+1],T=y[g+1][m];n.flip?this.I.push(_,M,v,_,v,T):this.I.push(_,v,M,_,T,v)}}),this}ball(t,e,n,s,r,o,l=Ln,c=-1,a=1){let h=[];for(let f=0;f<=o;f++){let u=c+(a-c)*(f/o),d=Math.asin(ke(u,-1,1));h.push([Math.cos(d),Math.sin(d)*n])}return this.lathe(h,r,{x:t[0],y:t[1],z:t[2],sx:e,sz:s,c:l})}tube(t,e,n,s=Ln,r=!1){let o=[],l=[],c=[0,1,0];for(let a=0;a<t.length;a++){let h=Ji(Ci(t[Math.min(t.length-1,a+1)],t[Math.max(0,a-1)]));Math.abs(Ao(h,c))>.95&&(c=[1,0,0]);let f=Ji(Us(h,c)),u=Ji(Us(f,h));c=u;let d=typeof e=="function"?e(a/(t.length-1)):e,p=[],y=[];for(let g=0;g<=n;g++){let m=g/n*Math.PI*2,_=Math.cos(m),M=Math.sin(m),v=[u[0]*_+f[0]*M,u[1]*_+f[1]*M,u[2]*_+f[2]*M],T=[t[a][0]+v[0]*d,t[a][1]+v[1]*d,t[a][2]+v[2]*d];y.push(T),p.push(this.vert(T,v,[g/n,a/(t.length-1)],typeof s=="function"?s(a/(t.length-1)):s))}o.push(p),l.push(y)}for(let a=0;a<t.length-1;a++)for(let h=0;h<n;h++){let f=o[a][h],u=o[a][h+1],d=o[a+1][h+1],p=o[a+1][h];this.I.push(f,u,d,f,d,p)}if(r)for(let[a,h]of[[0,-1],[t.length-1,1]]){let f=Ji(Ci(t[Math.min(t.length-1,a+1)],t[Math.max(0,a-1)])),u=[f[0]*h,f[1]*h,f[2]*h],d=this.vert(t[a],u,[.5,.5],typeof s=="function"?s(a?1:0):s);for(let p=0;p<n;p++){let y=this.vert(l[a][p],u,[0,0],typeof s=="function"?s(a?1:0):s),g=this.vert(l[a][p+1],u,[0,0],typeof s=="function"?s(a?1:0):s);h>0?this.I.push(d,y,g):this.I.push(d,g,y)}}return this}frame(t,e,n,s,r,o,l,c=Ln){let a=(f,u,d)=>[t[0]+e[0]*f+n[0]*u+s[0]*d,t[1]+e[1]*f+n[1]*u+s[1]*d,t[2]+e[2]*f+n[2]*u+s[2]*d],h=(f,u,d)=>Ji([e[0]*f+n[0]*u+s[0]*d,e[1]*f+n[1]*u+s[1]*d,e[2]*f+n[2]*u+s[2]*d]);for(let f=0;f<l.length-1;f++){let[u,d]=l[f],[p,y]=l[f+1],g=r/2+u,m=o/2+u,_=r/2+p,M=o/2+p,v=p-u,T=y-d,S=Math.hypot(v,T)||1,x=-T/S,b=v/S,w=(b<0||b===0&&x<0&&T>0,1),A=typeof c=="function"?c(f):c;this.quad(a(-g,m,d),a(g,m,d),a(_,M,y),a(-_,M,y),{c:A,n:h(0,x*w,b*w),face:h(0,x,b)}),this.quad(a(g,m,d),a(g,-m,d),a(_,-M,y),a(_,M,y),{c:A,n:h(x*w,0,b*w),face:h(x,0,b)}),this.quad(a(g,-m,d),a(-g,-m,d),a(-_,-M,y),a(_,-M,y),{c:A,n:h(0,-x*w,b*w),face:h(0,-x,b)}),this.quad(a(-g,-m,d),a(-g,m,d),a(-_,M,y),a(-_,-M,y),{c:A,n:h(-x*w,0,b*w),face:h(-x,0,b)})}return this}build(){let t=new Vn;return t.setAttribute("position",new We(this.P,3)),t.setAttribute("normal",new We(this.N,3)),t.setAttribute("uv",new We(this.U,2)),t.setAttribute("color",new We(this.C,3)),t.setIndex(this.verts>65535?new Rs(this.I,1):new As(this.I,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}};var pt=(i,t)=>Qt(i,Math.pow(Math.max(0,t),2.2)),qh=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4),Ae=(i,t=i,e=i)=>[qh(Math.max(0,i)),qh(Math.max(0,t)),qh(Math.max(0,e))],Pe=1.7,wr=3,xe=[0,1,0],Un=2,Je=3,Jt={stone:at("#eadfc8"),trim:at("#f4ecd8"),navy:at("#1c2a4a"),parch:at("#f2e6cc"),white:[1,1,1],brass:at("#d0a650"),rope:at("#8f1d2c"),soon:at("#6d7486"),warm:at("#fff0d2"),cool:at("#eef2f6"),dark:at("#17130f")},xy={walnut:[.5,.36,.3],bleach:[1.3,1.24,1.12]};function zl(i){let t=!i||i==="walnut"||i==="bleach",e={stone:wr,check:1.8,terrazzo:1.1,parquet:1.4}[i]||1.8,n=xy[i]||Jt.white;return{material:t?"oak":i,uv:t?(s,r)=>[(s+r)*.7071/e,(r-s)*.7071/e]:(s,r)=>[s/e,r/e],tone:n}}var zt=ft.archW/2,Ze=ft.spring,Fl=16,Ro=[0,.3,1.1,2,Ze],Gl=i=>new Bt().makeRotationY(i),Bl=class{constructor(t){this.name=t,this.g={}}geo(t,e=null){return(this.g[t]||(this.g[t]=new Dn)).xf(e)}},ii=(i,t,e)=>{let n=Math.max(1,Math.round(Math.abs(t-i)/e)),s=[];for(let r=0;r<n;r++)s.push(i+(t-i)*r/n);return s.push(t),s},Ii=(i=0)=>{let t=[];for(let e of Ro)t.push([-(zt+i),e]);for(let e=1;e<Fl;e++){let n=Math.PI-e/Fl*Math.PI;t.push([Math.cos(n)*(zt+i),Ze+Math.sin(n)*(zt+i)])}for(let e=Ro.length-1;e>=0;e--)t.push([zt+i,Ro[e]]);return t};function Os(i,t){let{d:e,x0:n,x1:s,y1:r,col:o}=t,l=-e,c=[0,0,t.face],a=(g,m)=>({p:[g,m,l],uv:t.uv?t.uv(g,m):[g/Pe,m/Pe],c:o(g,m)}),h=[0,.34,.67,1],f=t.arc||Ii().filter(([,g])=>g>=Ze),[u,d]=f[0],p=[...Ro.slice(0,-1),...h.map(g=>d+g*(r-d))];for(let[g,m]of[[n,u],[-u,s]]){if(Math.abs(m-g)<1e-6)continue;let _=ii(g,m,.7);i.net(p.map(M=>_.map(v=>a(v,M))),{face:c})}let y=h.map(g=>f.map(([m,_])=>a(m,_+g*(r-_))));i.net(y,{face:c})}function Yh(i,t){let{d:e,col:n}=t,s=Ro.map(l=>l/Ze),r=t.uv||((l,c)=>[l/Pe,c/Pe]),o=s.map(l=>{let c=[];for(let a=0;a<=Fl;a++){let h=Math.PI-a/Fl*Math.PI,f=Math.cos(h)*zt,u=Ze+Math.sin(h)*zt;c.push({p:[f,l*u,-e],uv:r(f,l*u),c:n(f,l*u)})}return c});i.net(o,{face:[0,0,t.face]})}function Fs(i,t){let{d0:e,d1:n,col:s}=t,r=Ii(0),o=[0];for(let a=1;a<r.length;a++)o.push(o[a-1]+Math.hypot(r[a][0]-r[a-1][0],r[a][1]-r[a-1][1]));let l=t.ds||ii(e,n,t.every||.8),c=t.lift||(()=>0);i.net(l.map(a=>{let h=c(a);return r.map(([f,u],d)=>({p:[f,u+h,-a],uv:t.uv?t.uv(a,o[d],o[o.length-1]):[o[d]/Pe,a/Pe],c:s(a,f,u)}))}),{face:[1,0,0]})}function Bs(i,t){let{d:e,w:n,proud:s,col:r}=t,o=t.face,l=-e+o*s,c=-e,a=Ii(0),h=Ii(n),f=(u,d,p=1)=>u.map(([y,g])=>({p:[y,g,d],uv:[y/Pe,g/Pe],c:p===1?r(y,g):Qt(r(y,g),p)}));i.net([f(a,l),f(h,l)],{face:[0,0,o]}),i.net([f(h,l,.55),f(h,c,.55)],{face:[-1,0,0]})}function On(i,t,e,n,s,r,o,l,c,a){let h=(u,d,p)=>[t[0]+e[0]*u+s[0]*p,d,t[2]+e[2]*u+s[2]*p],f=typeof c=="function"?[c(r),c(r),c(o),c(o)]:c;i.quad(h(0,r,l),h(n,r,l),h(n,o,l),h(0,o,l),{c:f,uv:[[0,r/Pe],[n/Pe,r/Pe],[n/Pe,o/Pe],[0,o/Pe]],face:s}),a&&i.quad(h(0,o,l),h(n,o,l),h(n,o,0),h(0,o,0),{c:a,face:xe})}var yy=i=>{let t=parseInt(i.replace("#",""),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},qn=(i,t=1,e=1)=>{let n=yy(i);return Ae((1+(n[0]-1)*t)*e,(1+(n[1]-1)*t)*e,(1+(n[2]-1)*t)*e)};function cn(i,t,e,n,s,r=14,o=1,l=1,c=0){let a=Math.cos(c),h=Math.sin(c),f=(u,d)=>{let p=Math.cos(d)*u*o,y=Math.sin(d)*u*l;return[t+p*a+y*h,n,e-p*h+y*a]};for(let u=0;u<s.length-1;u++){let[d,p]=s[u],[y,g]=s[u+1];for(let m=0;m<r;m++){let _=m/r*Math.PI*2,M=(m+1)/r*Math.PI*2;d===0?i.tri(f(0,0),f(y,_),f(y,M),{c:[p,g,g],face:xe}):i.quad(f(d,_),f(y,_),f(y,M),f(d,M),{c:[p,g,g,p],face:xe})}}}var Co="#1c2a4a",_y="#f2e6cc",Jh='"Titan One", "Arial Black", sans-serif',Zh='Karla, "Helvetica Neue", Arial, sans-serif',yi=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},_i=(i,t={})=>{let e=new Qr(i);return e.colorSpace=Mn,t.repeat&&(e.wrapS=e.wrapT=or),e.anisotropy=t.aniso||1,e.generateMipmaps=t.mip!==!1,e.minFilter=t.mip===!1?pn:ui,t.data&&(e.colorSpace=gi),e.needsUpdate=!0,e};function vy(i,t,e){let n=Sn(e),s=new Float32Array(t*t);for(let l=0;l<s.length;l++)s[l]=n();let r=new Float32Array(i*i),o=t/i;for(let l=0;l<i;l++)for(let c=0;c<i;c++){let a=c*o,h=l*o,f=Math.floor(a),u=Math.floor(h),d=a-f,p=h-u;d=d*d*(3-2*d),p=p*p*(3-2*p);let y=(f+1)%t,g=(u+1)%t,m=s[u*t+f],_=s[u*t+y],M=s[g*t+f],v=s[g*t+y];r[l*i+c]=m+(_-m)*d+(M-m)*p+(m-_-M+v)*d*p}return r}function Io(i,t,e){let n=new Float32Array(i*i),s=0;for(let[r,o]of e){let l=vy(i,r,t+r*7);for(let c=0;c<n.length;c++)n[c]+=l[c]*o;s+=o}for(let r=0;r<n.length;r++)n[r]/=s;return n}function Zf(i){let e=yi(256,256),n=e.getContext("2d"),s=n.createImageData(256,256),r=Io(256,11,[[4,.5],[16,.3],[64,.35],[128,.3]]);for(let o=0;o<256*256;o++){let l=232+(r[o]-.5)*46;s.data[o*4]=l,s.data[o*4+1]=l,s.data[o*4+2]=l,s.data[o*4+3]=255}return n.putImageData(s,0,0),_i(e,{repeat:!0,aniso:i})}var Er={walnut:{w:1.7,h:4.55,color:"#80482e"},venetian:{w:3.6,h:3.6},damask:{w:.66,h:.88},marble:{w:4.8,h:4.55,color:"#fffaf4"}},Po={...Er,stripe:{w:.42,h:1.7},limewash:{w:3.2,h:3.2}};function My(i){i.fillStyle="#cacaca",i.fillRect(0,0,256,256);let t=new Path2D("M0 54 C-4 38 -24 30 0 4 C24 30 4 38 0 54 M4 64 Q12 30 39 34 Q26 38 32 46 Q22 46 4 64 M4 80 C27 41 56 60 46 70 C36 80 35 66 41 65 Q28 61 4 80 M2 97 Q15 70 35 77 Q27 93 2 97"),e=new Path2D("M0 122 C9 87 70 103 74 48 C77 8 37 9 45 26 C52 37 64 22 55 21 M0 108 Q64 95 59 57 Q56 39 70 38 M0 117 L0 42");i.lineCap="round",i.lineWidth=3.4;for(let[n,s]of[[128,0],[128,256],[0,128],[256,128]])for(let r of[-1,1])i.save(),i.translate(n,s-64),i.scale(r,1),i.fillStyle="#f6f6f6",i.strokeStyle="#ededed",i.fill(t),i.stroke(e),i.fill(new Path2D("M61 84 Q91 68 86 33 Q98 49 99 47 Q101 74 61 84 M20 103 Q52 83 75 95 Q54 113 20 103")),i.restore();i.fillStyle="#ffffff21";for(let n=0;n<256;n+=2)i.fillRect(n,0,1,256)}function Jf(i,t){let e=i==="marble"?512:256,n=yi(e,e),s=n.getContext("2d");if(i==="stripe")s.fillStyle="#ececec",s.fillRect(0,0,e,e),s.fillStyle="#bfbfbf",s.fillRect(e/4,0,e/2,e);else if(i==="damask")My(s);else{let r=s.createImageData(e,e),o=Sn(429),l=Io(e,37,[[4,1],[8,.45],[16,.18],[64,.09]]),c=Io(e,75,[[6,1],[18,.48],[48,.23],[112,.12]]);for(let a=0;a<e*e;a++){let h=a%e/e,f=(a/e|0)/e,u=l[a]-.5,d=c[a]-.5,p,y,g;if(i==="limewash"){let m=221+93*u+37*d+7*(o()-.5);p=m+4,y=m,g=m-4}else if(i==="walnut"){let m=(h+u*.09+d*.012)*Math.PI*2;p=y=g=211+26*Math.sin(m*4)+17*Math.sin(m*19)+11*Math.sin(m*51)+8*Math.sin(m*103)-o()*10}else if(i==="marble"){let m=h+f+u*.46+d*.18,_=m-Math.round(m),M=m*2+d*.5,v=Math.max(0,1-Math.abs(_)*19)**2*(.82+u+d),T=Math.max(0,1-Math.abs(M-Math.round(M))*61)*(.7-u),S=Math.max(0,1-Math.abs(_+u*.17-d*.28)*96)*(.73-d);g=235+u*46+d*36-66*v-54*T-101*S,y=g+S*39-v*6,p=g+S*72-v*9}else p=y=g=218+66*u+50*d+9*Math.tanh(22*(u+d))+5*(o()-.5);r.data[a*4]=p,r.data[a*4+1]=y,r.data[a*4+2]=g,r.data[a*4+3]=255}if(s.putImageData(r,0,0),i==="marble")for(let a of[0,e/2])s.fillStyle="#3926152b",s.fillRect(a,0,1,e),s.fillStyle="#ffffff65",s.fillRect(a+1,0,1,e);if(i==="venetian")for(let a=0;a<530;a++){let h=o()*e,f=o()*e,u=o()*Math.PI,d=8+o()*18;s.fillStyle=o()<.55?"#fff2":"#0000000a";for(let p of[h,h+(h<e/2?e:-e)])for(let y of[f,f+(f<e/2?e:-e)])s.beginPath(),s.ellipse(p,y,d,d*.36,u,0,Math.PI),s.fill()}}return _i(n,{repeat:!0,aniso:t})}function Kf(i){let e=yi(512,512),n=e.getContext("2d"),s=n.createImageData(512,512),r=Io(512,5,[[3,.6],[8,.5],[32,.3],[128,.22]]),o=Io(512,23,[[4,.7],[12,.4],[48,.2]]),l=Sn(91),c=[.97+l()*.06,.97+l()*.06,.97+l()*.06,.97+l()*.06];for(let a=0;a<512*512;a++){let h=a%512,f=a/512|0,u=512/2,d=Math.max(0,1-Math.abs(o[a]-.5)*26),p=.86+(r[a]-.5)*.3-d*.09;p*=c[(h<u?0:1)+(f<u?0:2)];let y=Math.min(h%u,u-h%u),g=Math.min(f%u,u-f%u),m=Math.min(y,g);m<1.5?p*=.8:m<2.5&&(p*=.93),s.data[a*4]=Math.min(255,255*p),s.data[a*4+1]=Math.min(255,247*p),s.data[a*4+2]=Math.min(255,232*p),s.data[a*4+3]=255}return n.putImageData(s,0,0),_i(e,{repeat:!0,aniso:i})}function $f(i){let t=i.image.width/2,e=yi(2*t,2*t),n=e.getContext("2d");return n.drawImage(i.image,0,0),n.fillStyle="rgba(0,0,0,.58)",n.fillRect(0,0,t,t),n.fillRect(t,t,t,t),_i(e,{repeat:!0,aniso:i.anisotropy})}function jf(i){let r=yi(1024,1024),o=r.getContext("2d"),l=Sn(77);o.fillStyle="#8a5f35",o.fillRect(0,0,1024,1024);let c=(a,h,f,u)=>{let d=l(),p=l(),y=.86+d*.26,g=`rgb(${Math.round((176+p*14)*y)},${Math.round((126+p*6)*y)},${Math.round(74*y)})`;for(let m of[-20,0,20])for(let _ of[-20,0,20]){let M=(a+m)*51.2,v=(h+_)*51.2,T=f*51.2,S=u*51.2;if(M>1024||v>1024||M+T<0||v+S<0)continue;o.fillStyle=g,o.fillRect(M,v,T,S),o.save(),o.beginPath(),o.rect(M,v,T,S),o.clip();let x=Sn(Math.floor(d*1e6)+3);for(let b=0;b<9;b++){if(o.strokeStyle=`rgba(${x()<.5?"60,34,12":"255,226,170"},${.05+x()*.08})`,o.lineWidth=.6+x()*1.6,o.beginPath(),f>u){let w=v+x()*S;o.moveTo(M,w),o.bezierCurveTo(M+T*.3,w+(x()-.5)*6,M+T*.7,w+(x()-.5)*6,M+T,w+(x()-.5)*4)}else{let w=M+x()*T;o.moveTo(w,v),o.bezierCurveTo(w+(x()-.5)*6,v+S*.3,w+(x()-.5)*6,v+S*.7,w+(x()-.5)*4,v+S)}o.stroke()}o.restore(),o.strokeStyle="rgba(46,26,10,0.55)",o.lineWidth=1.4,o.strokeRect(M+.5,v+.5,T-1,S-1),o.strokeStyle="rgba(255,230,180,0.10)",o.lineWidth=1,o.strokeRect(M+2,v+2,T-4,S-4)}};for(let a=-20;a<40;a++)for(let h=-2;h<=2;h++){let f=a+10*h,u=a,d=p=>(p%20+20)%20;if(a>=0&&a<20){f>=0&&f<20&&c(d(f),d(u),5,1);let p=a+5+10*h,y=a-5+1;p>=0&&p<20&&c(d(p),d(y),1,5)}}return _i(r,{repeat:!0,aniso:i})}function Qf(i){let e=yi(256,256),n=e.getContext("2d"),s=Sn(51),r=["#f4e9d6","#b3a390","#8e654e","#80635e","#55645e","#604d46"];n.fillStyle="#d7c9b4",n.fillRect(0,0,256,256);for(let o=0;o<170;o++){let l=1+s()**2*6,c=s()*Math.PI*2,a=l+s()*(256-l*2),h=l+s()*(256-l*2);n.fillStyle=r[Math.floor(s()*r.length)],n.beginPath();for(let f=0;f<5;f++){let u=c+f*Math.PI*2/5,d=l*(.55+s()*.45);n.lineTo(a+Math.cos(u)*d,h+Math.sin(u)*d)}n.closePath(),n.fill()}return _i(e,{repeat:!0,aniso:i})}function td(i){let e=yi(256,256),n=e.getContext("2d"),s=Sn(83),r=256/2,o=r/4,l=["#8d5e3c","#a06d47","#875437","#966140","#a77550"];n.fillStyle="#503322",n.fillRect(0,0,256,256);for(let c=0;c<2;c++)for(let a=0;a<2;a++){n.save(),n.translate(r*(a+.5),r*(c+.5)),(c+a)%2&&n.rotate(Math.PI/2),n.translate(-r/2,-r/2);for(let h=0;h<4;h++){let f=h*o;n.fillStyle=l[Math.floor(s()*l.length)],n.fillRect(1,f+1,r-2,o-2);for(let u=0;u<7;u++){let d=f+4+s()*(o-8);n.strokeStyle=s()<.5?"rgba(49,25,13,.17)":"rgba(230,177,120,.20)",n.beginPath(),n.moveTo(2,d),n.bezierCurveTo(r*.35,d+2,r*.72,d-2,r-2,d),n.stroke()}}n.restore()}return _i(e,{repeat:!0,aniso:i})}function ed(){let t=yi(256,256),e=t.getContext("2d");e.fillStyle="#f4f4f4",e.fillRect(0,0,256,256);let n=(s,r,o,l,c)=>{let a=s,h=256-s;e.fillStyle=c,e.fillRect(a,a,h-a,h-a);let f=14;e.fillStyle=r,e.beginPath(),e.moveTo(a,a),e.lineTo(h,a),e.lineTo(h-f,a+f),e.lineTo(a+f,a+f),e.fill(),e.fillStyle=l,e.beginPath(),e.moveTo(a,h),e.lineTo(h,h),e.lineTo(h-f,h-f),e.lineTo(a+f,h-f),e.fill(),e.fillStyle=o,e.beginPath(),e.moveTo(a,a),e.lineTo(a+f,a+f),e.lineTo(a+f,h-f),e.lineTo(a,h),e.fill(),e.beginPath(),e.moveTo(h,a),e.lineTo(h-f,a+f),e.lineTo(h-f,h-f),e.lineTo(h,h),e.fill()};return n(26,"#ffffff","#d2d2d2","#a9a9a9","#dcdcdc"),n(58,"#f6f6f6","#c4c4c4","#9e9e9e","#cfcfcf"),e.fillStyle="#e6e6e6",e.beginPath(),e.arc(256/2,256/2,20,0,7),e.fill(),e.fillStyle="#b5b5b5",e.beginPath(),e.arc(256/2,256/2+2,11,0,7),e.fill(),e.fillStyle="#f2f2f2",e.beginPath(),e.arc(256/2,256/2,9,0,7),e.fill(),_i(t,{repeat:!0,aniso:4})}function nd(){let t=yi(128,128),e=t.getContext("2d");e.fillStyle="#5b5448",e.fillRect(0,0,128,128);let n=e.createRadialGradient(128/2,128/2,128*.1,128/2,128/2,128*.72);return n.addColorStop(0,"#ffffff"),n.addColorStop(.6,"#fff6e2"),n.addColorStop(1,"#efdcb8"),e.fillStyle=n,e.fillRect(4,4,120,120),_i(t,{repeat:!0,aniso:4})}function Yf(i,t){let e=yi(i,i),n=e.getContext("2d");return n.fillStyle="#000",n.fillRect(0,0,i,i),t(n,i),_i(e,{mip:!0})}function id(){let i=Yf(256,(e,n)=>{let s=e.createRadialGradient(n*.5,n*.5,0,n*.5,n*.5,n*.5);s.addColorStop(0,"#8f8f8f"),s.addColorStop(.6,"#6e6e6e"),s.addColorStop(.86,"#454545"),s.addColorStop(1,"#2a2a2a"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createLinearGradient(0,0,0,n),s.addColorStop(0,"rgba(255,255,255,0.42)"),s.addColorStop(.45,"rgba(255,255,255,0.05)"),s.addColorStop(1,"rgba(0,0,0,0.3)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.36,n*.24,0,n*.36,n*.24,n*.34),s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,255,255,0.75)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.7,n*.84,0,n*.7,n*.84,n*.3),s.addColorStop(0,"rgba(255,240,215,0.35)"),s.addColorStop(1,"rgba(255,240,215,0)"),e.fillStyle=s,e.fillRect(0,0,n,n)}),t=Yf(256,(e,n)=>{let s=e.createLinearGradient(0,0,0,n);s.addColorStop(0,"#f2f2f2"),s.addColorStop(.35,"#c9c9c9"),s.addColorStop(.75,"#8a8a8a"),s.addColorStop(1,"#666"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.5,n*.5,n*.2,n*.5,n*.5,n*.5),s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,0.3)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.4,n*.22,0,n*.4,n*.22,n*.4),s.addColorStop(0,"rgba(255,255,255,0.5)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,n,n)});return{gloss:i,clay:t}}var Tr=(i,t,e,n,s,r=10)=>{let o=n;for(;;){if(i.font=e.replace("%",o),i.measureText(t).width<=s||o<=r)return o;o-=2}},Hl=class{constructor(t,e,n,s,r={}){this.w=t,this.h=e,this.cw=n,this.ch=s,this.cols=Math.floor(t/n),this.rows=Math.floor(e/s),this.c=yi(t,e),this.x=this.c.getContext("2d"),this.n=0,this.o=r,this.tex=_i(this.c,{aniso:r.aniso||4,data:!!r.mask}),this.wipe(0,0,t,e)}wipe(t,e,n,s){let r=this.x;this.o.mask?(r.fillStyle="#000",r.fillRect(t,e,n,s)):r.clearRect(t,e,n,s)}get room(){return this.cols*this.rows-this.n}add(t){let e=Math.min(this.n,this.cols*this.rows-1);this.n++;let n=e%this.cols*this.cw,s=Math.floor(e/this.cols)*this.ch,r=this.x;r.save(),r.beginPath(),r.rect(n,s,this.cw,this.ch),r.clip(),this.wipe(n,s,this.cw,this.ch),r.translate(n,s),t(r,this.cw,this.ch),r.restore(),this.tex.needsUpdate=!0;let o=.75;return[(n+o)/this.w,1-(s+this.ch-o)/this.h,(n+this.cw-o)/this.w,1-(s+o)/this.h]}clear(){this.n=0,this.wipe(0,0,this.w,this.h),this.tex.needsUpdate=!0}},Kh=i=>(i?`"${i}", `:"")+Jh,sd=(i,t,e)=>(n,s,r)=>{let o=Kh(e);n.fillStyle=_y,n.fillRect(0,0,s,r),n.fillStyle=t||Co,n.fillRect(0,r-16,s,16),n.fillStyle=Co,n.textAlign="center",n.textBaseline="middle";let l=(r-16)/2,c=Tr(n,i,`400 %px ${o}`,Math.round(r*.56),s-90);n.font=`400 ${c}px ${o}`,n.fillText(i,s/2,l+c*.04)},rd=(i,t,e)=>(n,s,r)=>{let o=Kh(e);n.fillStyle="#f6eedc",n.fillRect(0,0,s,r),n.strokeStyle="rgba(28,42,74,0.35)",n.lineWidth=3,n.strokeRect(1.5,1.5,s-3,r-3),n.fillStyle=Co,n.textAlign="left",n.textBaseline="alphabetic";let l=Tr(n,i,`400 %px ${o}`,44,s-40);n.font=`400 ${l}px ${o}`,n.fillText(i,20,r*.5),n.fillStyle="#4a4a55";let c=Tr(n,t,`700 %px ${Zh}`,28,s-40);n.font=`700 ${c}px ${Zh}`,n.fillText(t,20,r*.5+38)},by=(i,t,e,n,s)=>{for(let r=n;;r-=2){if(i.font=e.replace("%",r),i.measureText(t).width<=s)return{s:r,rows:[t]};let o=t.split(" "),l=null;for(let c=1;c<o.length;c++){let a=o.slice(0,c).join(" "),h=o.slice(c).join(" "),f=i.measureText(a).width,u=i.measureText(h).width;f<=s&&u<=s&&(!l||Math.abs(f-u)<l.d)&&(l={d:Math.abs(f-u),rows:[a,h]})}if(l)return{s:r,rows:l.rows};if(r<=20)return{s:r,rows:[t]}}},od=(i,t,e,n)=>(s,r,o)=>{let l=Kh(n),c=10,a=r-c*2,h=`400 %px ${l}`;s.fillStyle=e,s.textAlign="left",s.textBaseline="alphabetic";let f=t.filter(Boolean),u=y=>{let g=Tr(s,i,h,y,a),m=[i],_=g,M=i.split(" ");for(let x=1;x<M.length;x++){let b=[M.slice(0,x).join(" "),M.slice(x).join(" ")],w=Math.min(Tr(s,b[0],h,y,a),Tr(s,b[1],h,y,a));w>=g*1.25&&w>(m.length===2?_:0)&&(m=b,_=w)}let v=[],T=_*.8;m.forEach((x,b)=>{b&&(T+=_*1.04),v.push({t:x,y:T,font:h.replace("%",_)})}),T+=_*.24;let S=T;return T+=8,f.forEach((x,b)=>{let w=n?h:`${b===0?700:500} %px ${Zh}`,A=by(s,x,w,b===0?46:40,a);A.rows.forEach((L,P)=>{T+=A.s*(P===0?1.22:1.2),v.push({t:L,y:T,font:w.replace("%",A.s)})}),T+=4}),{out:v,bar:S,total:T+12}},d=u(116);for(let y=104;d.total>o-12&&y>=56;y-=12)d=u(y);let p=Math.max(4,(o-d.total)/2);for(let y of d.out)s.font=y.font,s.fillText(y.t,c,p+y.y);s.fillRect(c,p+d.bar,170,8)};var Lo=(i,t)=>{let e=new mn(i);return e.colorSpace=Mn,e.anisotropy=t||1,e.needsUpdate=!0,e};var ad=["stone","check","oak","terrazzo","parquet"];function Do(i,t,e){let n=new ti({map:i,vertexColors:!0,transparent:!0,depthWrite:!1});return n.userData.uR={value:new Me(t,e)},n.userData.shine=[t,e],n.onBeforeCompile=s=>{s.uniforms.uR=n.userData.uR,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
uniform vec2 uR;`).replace("#include <opaque_fragment>",`float fr = pow(1.0 - clamp(normalize(cameraPosition - vWp).y, 0.0, 1.0), 3.0);
diffuseColor.a = 1.0 - mix(uR.x, uR.y, fr);
#include <opaque_fragment>`)},n}var $h=(i,t)=>new ti({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Va,blendEquation:Xi,blendSrc:i,blendDst:t,blendSrcAlpha:lo,blendDstAlpha:Ps,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});function ld(i,t){let e=Math.min(8,i.capabilities.getMaxAnisotropy()),n=id(),s={plaster:Zf(e),stone:Kf(e),oak:jf(e),terrazzo:Qf(e),parquet:td(e),coffer:ed(),glass:nd(),gloss:n.gloss,clay:n.clay};s.check=$f(s.stone);let r=c=>new ti({vertexColors:!0,...c}),o={wall:r({map:s.plaster}),flat:r({}),dome:r({map:s.coffer}),glow:r({map:s.glass}),paint:r({map:t}),label:r({}),plaque:r({}),gloss:new dr({vertexColors:!0,matcap:s.gloss}),clay:new dr({vertexColors:!0,matcap:s.clay}),stone:Do(s.stone,.06,.36),check:Do(s.check,.06,.36),oak:Do(s.oak,.04,.27),terrazzo:Do(s.terrazzo,.06,.34),parquet:Do(s.parquet,.04,.27),title:new ti({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),rug:r({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),shade:$h(co,lo),radiance:$h(Ps,Ps),light:$h(co,Ps)};for(let c of ad)o["step:"+c]=r({map:s[c]});for(let c of Object.keys(Po)){let a;Object.defineProperty(o,c,{get(){return a||(s[c]=Jf(c,e),a=r({map:s[c]}),a.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
            float glance = 1.0 - abs(dot(normalize(normalMatrix * normal), normalize(mvPosition.xyz)));
            vColor.rgb = mix(vColor.rgb, vec3(1.0, 0.97, 0.89), 0.086 * glance * glance);
          `)}),a}})}return{M:o,T:s,aniso:e,setShine:c=>{for(let a of[o.stone,o.check,o.oak,o.terrazzo,o.parquet])a.userData.uR.value.set(a.userData.shine[0]*c,a.userData.shine[1]*c)}}}var jh={...Object.fromEntries(ad.map(i=>["step:"+i,{}])),...Object.fromEntries(Object.keys(Po).map(i=>[i,{twin:!0}])),wall:{twin:!0},flat:{twin:!0},dome:{twin:!0},glow:{twin:!0},paint:{twin:!0},plaque:{twin:!0},gloss:{twin:!0},clay:{twin:!0},label:{},stone:{order:0},check:{order:0},oak:{order:0},terrazzo:{order:0},parquet:{order:0},rug:{order:0},shade:{order:1},light:{order:2},radiance:{order:2},title:{order:3}};var No=at("#bd8e48"),Qh=at("#f3d595"),ko=at("#ede1c5"),t0=[0,0,1],cd=[1,0,0];function e0(i,t){let e=Po[i],n=e?i:"wall",s=(u,d)=>e?[u/e.w,d/e.h]:[u/Pe,d/Pe],r=e?.color?at(e.color):t,o=Er[i]&&i!=="marble"?1.1:1,l=i==="limewash"?Nn(r,Jt.trim,.065):pt(r,o);function c(u,d,p,y,g,m,_,M=!1){if(!i||m<=0)return;let v=u.geo("flat",d),T=(x,b,w,A,L)=>On(v,p,y,m,g,x,b,w,A,L),S=(x,b,w)=>[p[0]+y[0]*x+g[0]*w,b,p[2]+y[2]*x+g[2]*w];if(i==="tile"){let x=pt(Nn(r,Jt.trim,.54),.84),b=u.geo("gloss",d),w=Math.max(1,Math.round(m/.34)),A=m/w;T(.18,1.18,.012,x);for(let L=0;L<w;L++)for(let P=0;P<4;P++){let B=A*L+.006,E=A*(L+1)-.006,O=.188+.25*P,I=pt(r,.78+.08*Math.sin(L*2.7+P*3.1)),N=Nn(I,Jt.trim,.24);b.quad(S(B,O,.02),S(E,O,.02),S(E,O+.236,.02),S(B,O+.236,.02),{c:[I,I,N,N].map(C=>Qt(C,Je)),face:g})}T(1.18,1.235,.032,pt(r,.7),Jt.trim)}else if(i==="panel"||i==="walnut"){let x=i==="walnut",b=Math.max(1,Math.round(m/(x?1.5:.92))),w=m/b;x||T(.18,1.18,.01,pt(ko,.81)),T(1.18,1.24,.034,pt(x?r:ko,.74),x?No:Jt.trim);let A=[[0,.011],[.025,.033],[.045,.033],[.064,.011]],L=x?[pt(r,.58),No,pt(r,.86)]:[pt(ko,.68),ko,pt(ko,.93)],P=(B,E,O)=>v.frame(S((B+.5)*w,(E+O)/2,0),y,xe,g,w-.27,O-E,A,I=>L[I]);if(w>.36)for(let B=0;B<b;B++)P(B,.34,1.03),x&&P(B,1.42,_-.19)}if(Er[i])if(T(.18,.215,.025,No,Qh),M){let x=(b,w)=>Ii(-b).map(([A,L])=>({p:[A,Math.max(.215,L),p[2]+.016],c:w}));v.net([x(.055,Qh),x(.083,No)],{face:t0})}else T(_-.09,_-.055,.025,No,Qh);T(0,.18,.034,pt(r,.69),pt(r,.96))}function a(u,d,p,y,g,m){c(u,d,[p,0,-y],cd,t0,g,m)}function h(u,d,p){c(u,d,[-zt,0,-p],cd,t0,2*zt,Ze,!0)}function f(u,d,p,y,g,m,_=y){Fs(u.geo(n,d),{d0:p,d1:y,uv:e&&((M,v,T)=>m?s(_-M,T-v):s(M-_,v)),col:(M,v,T)=>pt(l,g(T))});for(let M of[-1,1])c(u,d,[M*zt,0,-p],[0,0,-1],[-M,0,0],y-p,Ze)}return{ink:l,material:n,uv:s,bay:a,niche:h,passage:f}}function Uo(i){let t=i==="gothic",e=i==="imperial";if(!t&&!e&&i!=="roman")return null;let[n,s,r]=t?[1.65,3.74,2.57]:e?[2.15,5.3,0]:[1.82,3.42,1.82],o=s+r;return{style:i,gothic:t,imperial:e,w:n,spring:s,top:o,arc:(c=0)=>{let a=n+c;if(e)return[[-a,o+c],[a,o+c]];let h=(r*r-n*n)/(2*n),f=Math.acos(h/(a+h));return Array.from({length:25},(u,d)=>{let p=f*(1-Math.abs(d-12)/12);return[Math.sign(d-12)*((a+h)*Math.cos(p)-h),s+(a+h)*Math.sin(p)]})},hinge:n-.1,height:o+.74,width:n+.79}}function hd(i,t,e,n,s,r,o,l){let{width:c,height:a,arc:h,gothic:f}=s,u=i.geo("wall",t),d=Ii(),p=at(f?"#bcb4a9":"#e1d1b9"),y=m=>te((m-e)/3.65),g=ii(e,n,.57);u.net(g.map(m=>{let _=y(m),M=.75+.16*te((m-e)/(n-e));return d.map(([v,T],S)=>{let x=kn(v,v*c/zt,_),b=kn(T,a*Math.min(T/Ze,1),_),w=T>Ze?a+x+c:v<0?b:2*(a+c)-b;return{p:[x,b,-m],uv:[w/Pe,m/Pe],c:pt(p,M*(.76+.24*te(b/2))*(S===4||S===d.length-5?.86:1))}})}),{face:[1,0,0]}),i.geo(r.material).net(g.map(m=>[-1,0,1].map(_=>{let M=Lt(l,_*kn(zt,c,y(m)),0,m);return r.vertex(M,o+y(m)*(.15-.13*Math.abs(_)))})),{face:xe}),Os(u,{d:n,x0:-c,x1:c,y1:a,arc:h(),face:1,col:(m,_)=>pt(p,.72+.22*te(_/2)-.1*te((Math.abs(m)-c+.45)/.45))})}var Sy=i=>.84+.2*Math.cos(i+2.35),ud=i=>t=>pt(i,t[1]>0?1.08:t[1]<0?.68:t[0]?.78:.97);function fd(i,t,e,n){i.notwin=!0;let s=i.geo("wall",t),r=i.geo("flat",t),o=-e,l=[0,0,-1],c=Jt.trim,a=at(n?.gothic?"#a79e91":"#d6be98"),h=at("#6eaddb"),f=at("#cfe5f1"),u=n?n.height:4.79,d=n?n.width+.31:2.04;r.quad([-22,u,o+1],[22,u,o+1],[22,18,o+1],[-22,18,o+1],{face:l,c:[f,f,h,h]}),Os(s,{d:e,x0:-12,x1:12,y1:u+.3,arc:n?.arc(),face:-1,col:(y,g)=>pt(a,(.77+.23*te(g))*(1-.2*te((g-u+.8)/.9)))}),n||(Bs(s,{d:e,w:.26,proud:.085,face:-1,col:()=>c}),Bs(s,{d:e+.085,w:.055,proud:.02,face:-1,col:()=>Jt.brass}));let p=(y,g,m,_,M,v)=>r.box([y-g/2,m,o-M],[y+g/2,m+_,o],ud(v));for(let y of[-1,1]){let g=y*d;p(g,.74,0,.34,.84,c),cn(i.geo("shade",t),g,o-.49,.002,[[0,Ae(.48)],[.92,Ae(1)]],16),r.lathe([[.37,.34],[.32,.41],[.34,.46],[.26,.52],[.23,u-.43],[.29,u-.37],[.26,u-.31],[.34,u-.17]],20,{x:g,z:o-.42,c:(m,_,M)=>pt(c,Sy(M)*(1-.16*te((_[1]-u+.79)/.6)))}),p(g,.76,u-.17,.17,.85,c),p(y*(d+2.8),4.85,0,.31,.3,c);for(let m=.36;m<u;m+=.48)p(y*(d+2.8),4.85,m,.012,.012,pt(a,.77))}p(0,24,u,.11,.92,c),p(0,24,u+.11,.32,.72,a),p(0,24,u+.43,.08,.82,Jt.brass),p(0,24,u+.51,.17,1.03,c);for(let[y,g,m,_]of[[.86,1.14,d+.82,c],[.88,.84,d+.25,pt(a,.91)]])r.tri([-m,u+.68,o-y],[m,u+.68,o-y],[0,u+.68+g,o-y],{face:l,c:_});for(let y=-12;y<=12;y++)p(y*.24,.13,u+.29,.14,.8,c)}function dd(i,t,e){let n=i.geo("flat",t),s=i.geo("wall",t),r=i.geo("shade",t),o=-e,l=Sn(480),c=[0,0,1],a=at("#e1d7c3"),h=at("#eee6d4"),f=at("#918d84"),u=(_,M,v,T,S,x,b)=>n.box([_-T/2,v,o-M-S/2],[_+T/2,v+x,o-M+S/2],ud(b),"u"),d=at("#fbf6ea"),p=at("#7cafd0"),y=[[0,d],[1.7,d],[5,at("#cce0ed")],[11,p],[28,p]];n.net(y.map(([_,M])=>[[-7,0],[-7,12],[7,12],[7,0]].map(([v,T])=>({p:[v,_,o-T],c:M}))),{face:[1,0,0]});for(let _ of[0,1,2]){let M,v=at(["#c9d6d1","#aabfb7","#7e9885"][_]);for(let T=0;T<=60;T++){let S=T/4-7.5,x=o-11.9+_*.22,b=2.66-_*.37+Math.sin(S*.81+_*3)*.22+Math.cos(S*1.6+_)*.09+l()*.12;M&&n.quad([S-.25,0,x],[S,0,x],[S,b,x],M,{face:c,c:[d,d,v,v]}),M=[S,b,x]}}n.quad([-7,-.004,o],[7,-.004,o],[7,-.004,o-12],[-7,-.004,o-12],{c:f,face:xe});for(let _=0;_<15;_++){let M=_*.7,v=(S,x,b)=>{let w=A=>[S+.004,x-.004].map(L=>({p:[L,0,o-A],uv:[L/Pe,A/Pe],c:pt(b,.73+.27*te(A/3)-.13*te((Math.abs(L)-1.8)/1.1))}));s.net([w(M+.004),w(M+.696)],{face:xe})},T=_%2?[-2.05,-1.54,-.51,.51,1.54,2.05]:[-2.05,-1.025,0,1.025,2.05];for(let S=1;S<T.length;S++)v(T[S-1],T[S],pt(a,.94+.08*l()));for(let S of[-1,1]){let x=[2.05,2.16,2.47,2.52,3.5,4.5,5.5];for(let b=1;b<x.length;b++){let w=x[b-1],A=x[b];v(S<0?-A:w,S<0?-w:A,b===1||b===3?f:b===2?h:a)}}}let g=(_,M,v,T,S)=>{let x=at("#223a32"),b=at("#8f995c"),w=[0,.07,.22,.39,.54,.69,.83,.94,1];s.net(w.map((A,L)=>{let P=[];for(let B=0;B<11;B++){let E=Math.PI*2*B/11,O=[.28,.8,1,.96,.84,.69,.44,.23,0][L]*S*(.83+.27*l()),I=pt(Nn(x,b,A*A*.48+.28*l()),.83+.34*Math.cos(E+.21));P.push({p:[_+Math.cos(E)*O,v+T*A+O*l()*.25,o-M+Math.sin(E)*O],uv:[1.2*B,1.3*L],c:I})}if(L>0&&L<w.length-1)for(let B=0;B<P.length;B++){let{p:E,c:O}=P[B],[I,N,C]=E,R=(I-_)*.16,z=(C-o+M)*.16;n.tri([I-z,N,C+R],[I+z,N,C-R],[I+R*l(),N+.09+l()*.095,C+z*l()],{face:[R,0,z],c:[pt(O,.9),O,pt(O,1.17)]})}return P.concat(P[0])}),{face:[1,0,0]})};for(let _ of[-1,1]){let M=_*3.42;u(_*4.28,5.5,0,.25,11,1.01,a),u(_*4.28,5.5,1.01,.32,11,.1,h),u(M,5.48,0,1.47,7.7,.39,pt(a,.85)),u(M,5.48,.39,1.58,7.84,.085,h),u(M,5.48,.46,1.26,7.53,.25,at("#485a37"));for(let v=0;v<3;v++)g(M,2.32+v*2.83,.67,3.6+l(),.57);for(let v=0;v<22;v++)n.ball([M-_*.39,.72,o-2-v*.33],.27,.12+l()*.065,.25,7,4,(T,S,x)=>pt(at("#74814e"),.54+.12*T+l()*.15));for(let v=0;v<4;v++)g(_*(1.7+1.15*v),10.25+l(),.45,2.7+l()*1.5,.38+l()*.2);for(let v=0;v<3;v++){let T=2.32+v*2.83;cn(r,M-.93,o-T-.44,.002,[[0,Ae(.71)],[.78,Ae(.8)],[1,Ae(1)]],12,1.65,.47,-.45)}cn(r,_*2.74,o-5.4,.002,[[0,Ae(.57)],[1,Ae(1)]],16,.64,4.7)}u(0,9.75,0,12,.43,.27,a),u(0,9.75,.88,12,.44,.12,h);let m=(_,M,v,T,S)=>n.lathe(v,S,{x:_,z:o-M,c:(x,b,w)=>pt(T,.8+Math.cos(w-.46)*.2)});for(let _=-15;_<=15;_++)_%5===0?u(_*.36,9.75,.27,.35,.4,.61,a):m(_*.36,9.75,[[.1,.27],[.075,.38],[.115,.5],[.05,.76],[.115,.88]],a,7);cn(r,0,o-8.92,.002,[[0,Ae(.5)],[1.3,Ae(1)]],16,1,.65);for(let[_,M,v]of[[1.38,0,.16],[1.14,.16,.12],[.92,.28,.77],[1.11,1.05,.13]])u(0,8.92,M,_,_,v,a);m(0,8.92,[[.38,1.18],[.35,1.25],[.15,1.35],[.22,1.45],[.47,1.52],[.66,1.66],[.71,1.85],[.81,1.9],[.81,1.95],[.71,1.98]],at("#526759"),24)}var xs=.78,pd={stone:pt(at("#dcc8a2"),.8),trim:pt(at("#e6d4ae"),.82)};function md(i,t,e){let{N:n,R:s,r0:r,fw:o,Rc:l,H:c,step:a}=i,h=t("hall"),f=e0(i.fin,i.wall?at(i.wall):i.low?pd.stone:Jt.stone),u=f.ink,d=i.low?pd.trim:Jt.trim,p=J=>Ki([[0,.72],[.3,.8],[1.2,.92],[2.6,1],[c-.6,.97],[c,.86]],J),y=J=>1-.14*te((Math.abs(J)-(o-.7))/.7),g=(J,H)=>pt(u,p(H)*y(J)),m=ke(1.9*Math.pow(s/6.2,.8),1.9,2*o-1),_=m*150/682,M=(4.52+c)/2,v=s-.035,T=J=>{let{material:H,uv:Nt,tone:Ct}=zl(J.floor||"stone"),Ut=J.floor==="stone",lt=Ut?[.7,.75,.82]:Ct;return{material:H,vertex:(bt,Dt,G=bt)=>{let[D,Y]=J!==i?Yi(i,J,G[0],G[2]):[G[0],G[2]];return{p:bt,uv:Ut?Nt(1.5*D,1.5*Y):Nt(D,Y),c:pt(lt,Dt)}}}},S=T(i),x=(J,H,Nt,Ct,Ut,lt=i)=>{let{material:jt,vertex:bt}=lt===i?S:T(lt),Dt=ii(Nt,Ct,.9).map(G=>[-zt,0,zt].map(D=>bt(Lt(H.psi,D,0,G),Ut(G))));J.geo(jt).net(Dt,{face:xe})};for(let J of i.bays){let H=Gl(J.psi),Nt=J.wing,Ct=Nt?t(Nt.id):h;if(J.kind==="wall"){let lt=h.geo(f.material,H);lt.grid([-o,0,-s],[1,0,0],xe,ii(0,2*o,.7),[0,.3,1.2,2.6,c-.6,c],(jt,bt)=>({uv:f.uv(jt-o,bt),c:g(jt-o,bt)}),[0,0,1]),i.fin?f.bay(h,H,-o,s,o*2,c):On(lt,[-o,0,-s],[1,0,0],o*2,[0,0,1],0,.3,.04,pt(u,.74),pt(u,.92));continue}Os(h.geo(f.material,H),{d:s,x0:-o,x1:o,y1:c,face:1,col:g,uv:f.uv}),Bs(h.geo("wall",H),{d:s,w:.2,proud:.035,face:1,col:(lt,jt)=>pt(d,.9+.1*te(jt/4.4))});for(let lt of[-o,zt+.2])i.fin?f.bay(h,H,lt,s,o-zt-.2,c):On(h.geo("wall",H),[lt,0,-s],[1,0,0],o-zt-.2,[0,0,1],0,.3,.04,pt(u,.74),pt(u,.92));if(J.kind==="wing"){let lt=at(Nt.color),jt=r-s;Fs(Ct.geo("wall",H),{d0:v,d1:r+.035,col:(bt,Dt,G)=>pt(lt,(.7+.2*Math.abs(2*(bt-s)/jt-1))*(.82+.18*te(G/2.2)))}),x(Ct,J,s,r,bt=>xs-.07*Math.sin(Math.PI*(bt-s)/jt))}else if(J.kind==="niche")Fs(h.geo("wall",H),{d0:v,d1:s+.4,col:(lt,jt,bt)=>pt(u,.74*p(bt)),every:.4}),Yh(h.geo(f.material,H),{d:s+.4,face:1,uv:f.uv,col:(lt,jt)=>pt(u,.8*p(jt)*(1-.1*te((Math.abs(lt)-.8)/.6)))}),f.niche(h,H,s+.4),x(h,J,s,s+.4,()=>xs-.1);else if(J.kind==="link")wy(i,J,h,t,H,x,T);else if(J.kind==="rope"){let jt=D=>te((D-s)/3.4);Fs(h.geo("wall",H),{d0:v,d1:s+3.4,col:(D,Y,mt)=>Nn(pt(Jt.stone,.72*p(mt)),Qt(Jt.dark,.6),jt(D))}),Yh(h.geo("flat",H),{d:s+3.4,face:1,col:()=>Qt(Jt.dark,.5)}),x(h,J,s,s+3.4,D=>xs*(1-.82*jt(D)));let bt=i.revealRope?t("rope:barrier"):h,Dt=-(s-.5);for(let D of[-1.15,1.15])bt.geo("gloss",H).lathe([[.15,0],[.15,.022],[.12,.04],[.036,.062],[.022,.1],[.022,.9],[.04,.915],[.047,.95],[.03,.985],[.001,.995]],12,{x:D,z:Dt,c:Qt(Jt.brass,Je)}),Ty(bt,Lt(J.psi,D,0,s-.5),.3,.7);let G=[];for(let D=0;D<=14;D++){let Y=D/14;G.push([-1.15+2.3*Y,.93-.22*(1-(2*Y-1)*(2*Y-1)),Dt])}bt.geo("clay",H).tube(G,.021,7,Qt(Jt.rope,Un))}else{let lt=s+ft.vest,jt=Dt=>(Dt-s)/ft.vest,bt=Uo(i.door);bt?(hd(h,H,s,lt,bt,S,xs,J.psi),Ay(h,t,H,lt,bt)):(Fs(h.geo("wall",H),{d0:v,d1:lt,col:(Dt,G,D)=>pt(Jt.trim,(.74+.22*jt(Dt)*jt(Dt))*(.84+.16*te(D/2.2)))}),x(h,J,s,lt,Dt=>xs-.08*Math.sin(Math.PI*jt(Dt))+.1*jt(Dt)*jt(Dt)),Ey(h,t,H,lt,i.door)),dd(t("door:garden"),H,lt),fd(t("exterior"),H,lt,bt)}let Ut=Nt?Nt.x.name:J.kind==="rope"?"Coming soon":J.link?.name;if(Ut){let lt=Nt?Nt.color:J.kind==="link"?Co:"#6d7486",[jt,bt,Dt,G]=e.plaque.add(sd(Ut,lt,Nt?.font)),D=-(s-.05),Y=.045,mt=-(s-.014),ut=J.kind==="rope"&&i.revealRope?t("rope:sign"):h;ut.geo("plaque",H).quad([-m/2,M-_/2,D],[m/2,M-_/2,D],[m/2,M+_/2,D],[-m/2,M+_/2,D],{uv:[[jt,bt],[Dt,bt],[Dt,G],[jt,G]],c:pt(Jt.white,.97),face:[0,0,1]}),ut.geo("flat",H).quad([-m/2+Y,M-_/2-Y,mt],[m/2+Y,M-_/2-Y,mt],[m/2+Y,M+_/2-Y,mt],[-m/2+Y,M+_/2-Y,mt],{c:Jt.navy,face:[0,0,1]})}}let b=c-.34;for(let J=0;J<n;J++){let H=(J+.5)*a,Nt=-Math.sin(H)*(l-.1),Ct=-Math.cos(H)*(l-.1),Ut=Math.PI/2-H;h.geo("flat").lathe([[[.37,0],[.37,.3],[.33,.32]],[[.33,.32],[.348,.37],[.33,.42],[.29,.46],[.27,.5]],[[.265,.5],[.262,b*.4],[.24,b]],[[.24,b],[.266,b+.03],[.25,b+.07],[.3,b+.2],[.35,b+.26]],[[.36,b+.26],[.36,c]]],14,{x:Nt,z:Ct,a0:Ut-2.05,a1:Ut+2.05,c:(lt,jt,bt)=>pt(d,(.76+.24*Math.cos(bt-Ut))*p(jt[1]))})}let w=1/Math.cos(Math.PI/n),A=-Math.PI/2-a/2,L={a0:A,a1:A+Math.PI*2,sx:w,sz:w,flip:!0},P=[.76,.95,.82,.92,.74,1],B=i.ceiling==="plaster",E=i.ceiling==="night",O=i.ceiling==="gilt",I=at("#e6b24f"),N=O?I:E?at("#7287aa"):d;h.geo("flat").lathe([[[s,c],[s-.05,c]],[[s-.05,c],[s-.05,c+.2]],[[s-.05,c+.2],[s-.02,c+.2]],[[s-.02,c+.2],[s-.02,c+.48]],[[s-.02,c+.48],[s-.36,c+.5]],[[s-.36,c+.5],[s-.36,c+.58],[s-.44,c+.7],[s-.46,c+.8]]],n,{...L,c:(J,H,Nt,Ct)=>pt(Ct===3||Ct===5?N:d,P[Ct]*(Ct===5?.92+.08*J/3:1))});let C=s-.14,R=s*ft.oculusK,z=s*ft.domeK*(i.low?.5:1),U=c+ft.corniceH,V=J=>[R+(C-R)*Math.cos(J),U+z*Math.sin(J)],Z=J=>2*J*Math.tan(Math.PI/n),W=J=>Math.hypot((C-R)*Math.sin(J),z*Math.cos(J)),tt=Math.max(3,Math.round(Z(C)/1.05)),ht=[.09];for(let J=0;J<5;J++){let H=ht[ht.length-1],Nt=H+Z(V(H)[0])/tt/W(H);if(Nt>1.34)break;ht.push(Nt)}let ct=ht[ht.length-1],j=[],yt=[];ht.forEach((J,H)=>{j.push(V(J)),yt.push(H),H<ht.length-1&&(j.push(V((J+ht[H+1])/2)),yt.push(H+.5))});let At=[0,.3,.6,.85,1].map(J=>V(ct+(Math.PI/2-ct)*J)),_t=B?at("#f7d098"):E?at("#192a4b"):O?at("#b77a26"):Jt.warm,re=B?at("#ffead0"):E?at("#465e87"):O?at("#ffe5a4"):Jt.cool;h.geo(B?"wall":"dome").lathe([[V(0),V(.045),V(.09)],j,At],n,{...L,uv:(J,H,Nt)=>B?[H*tt,J*.5]:Nt===1?[H*tt,yt[J]]:[.04,.04],c:(J,H,Nt,Ct)=>{let Ut=ke((H[1]-U)/z,0,1);return i.low?pt(_t,Ki([[0,.7],[.5,.78],[1,.9]],Ut)):O&&Ct===1?pt(I,J%2?.91:1.17):pt(Nn(_t,re,te(Ut)),Ki([[0,1],[.12,.9],[.55,.92],[1,1]],Ut))}});let $t=U+z;h.geo("flat").lathe([[R,$t],[R,$t+.12],[R-.06,$t+.12],[R-.06,$t+.4]],n,{...L,c:J=>pt(N,[.78,.86,.7,.98][J])});let ie=h.geo("glow"),Re=(R-.06)*w,Ce=(R-.06)/1.5;for(let J=0;J<n;J++){let H=A+J*a,Nt=H+a,Ct=[Math.cos(H)*Re,$t+.4,Math.sin(H)*Re],Ut=[Math.cos(Nt)*Re,$t+.4,Math.sin(Nt)*Re];ie.tri([0,$t+.4,0],Ct,Ut,{c:i.low?pt(at("#ffd9a0"),.95):Jt.white,uv:[[.5,.5],[Ct[0]/Ce+.5,Ct[2]/Ce+.5],[Ut[0]/Ce+.5,Ut[2]/Ce+.5]],face:[0,-1,0]})}let ze=[];for(let J=0;J<n;J++)for(let H of[o,zt,0,-zt])ze.push(Lt(J*a,H,0,s));ze.push(ze[0]);let st=[0,.18,.4,.62,.8,.92,1],oe=J=>i.low?Ki([[0,.94],[.4,.9],[.8,.84],[1,xs]],J):Ki([[0,1.05],[.4,1],[.8,.9],[1,xs]],J);h.geo(S.material).net(st.map(J=>ze.map(H=>S.vertex([H[0]*J,0,H[2]*J],oe(J)))),{face:xe});let Ht=h.geo("shade"),Xt=.002,ae=(J,H)=>[-Math.sin(H)*J,Xt,-Math.cos(H)*J];for(let J=0;J<n;J++){let H=(J-.5)*a,Nt=(J+.5)*a,Ct=qn("#5b4a3a",.55);Ht.quad(ae(.8*s*w,H),ae(.835*s*w,H),ae(.835*s*w,Nt),ae(.8*s*w,Nt),{c:Ct,face:xe})}for(let J=0;J<40;J++){let H=J/40*Math.PI*2,Nt=(J+1)/40*Math.PI*2,Ct=qn("#1c2a4a",.6);Ht.quad(ae(.128*s,H),ae(.158*s,H),ae(.158*s,Nt),ae(.128*s,Nt),{c:Ct,face:xe})}for(let J of i.bays){let H=J.wing?J.wing.color:J.kind==="rope"?"#6d7486":J.kind==="entry"||J.kind==="link"?"#1c2a4a":"#a89878",Nt=J.wing?.72:.5,Ct=.36*s,Ut=Ct*Math.tan(Math.PI/n)*.5,lt=ae(.19*s,J.psi),jt=ae(.765*s,J.psi),bt=Lt(J.psi,0,Xt,Ct),Dt=Lt(J.psi,-Ut,Xt,Ct),G=Lt(J.psi,Ut,Xt,Ct);Ht.tri(lt,Dt,bt,{c:qn(H,Nt),face:xe}),Ht.tri(Dt,jt,bt,{c:qn(H,Nt),face:xe}),Ht.tri(lt,bt,G,{c:qn(H,Nt,.86),face:xe}),Ht.tri(bt,jt,G,{c:qn(H,Nt,.86),face:xe})}}function wy(i,t,e,n,s,r,o){let{R:l}=i,{own:c,rise:a,to:h}=t.link,f=l-.035,u=l+c,d=i.sub?i:t.link.area,p=d.wall?at(d.wall):Jt.trim,y=e0(d.fin,p),g=C=>.8*(.84+.16*te(C/2.2)),m=C=>xs-.08*te((C-l)/c),_=n(`pass:${i.sub?i.id+":in":h}`);if(_.link=d,!a||i.sub){y.passage(_,s,f,u,g,i.sub),r(_,t,l,u,m,d);return}let M=_;M.notwin=!0;let v=6,T=a/v,S=ft.stairRun,x=S/v,b=l+ft.stairLand,w=b+S,A=C=>a*ke((C-b)/S,0,1);for(let[C,R]of[[f,b],[b,w],[w,u]]){let z=(A(R)-A(C))/(R-C),U=new Bt().makeShear(0,0,0,0,0,-z).setPosition(0,A(C)-z*C,0);y.passage(M,s.clone().multiply(U),C,R,g,!1,u)}let{material:L,vertex:P}=o(d),B=M.geo("step:"+L),E=M.geo("flat",s),O=(C,R,z,U=0)=>[-zt,-zt+.14,0,zt-.14,zt].map(V=>P(Lt(t.psi,V,R,C),z*(Math.abs(V)===zt?.85:1),U?Lt(t.psi,V,0,C+U):void 0)),I=Math.sign(a),N=Lt(t.psi,0,0,-I);for(let C=0;C<=v;C++){let R=C?b+x*(C-.5):l,z=C*T,U=C===v?u:b+x*(C+.5),V=C?I>0?.92:.63:m(R),Z=C===v?m(U):I>0?.63:.92;if(B.net([O(R,z,V),O((R+U)/2,z,m((R+U)/2)+.055),O(U,z,Z)],{face:xe}),C===v)break;let W=Math.min(z,z+T),tt=W+Math.abs(T),ht=[0,0,I];B.net([O(U,W,.57,-T),O(U,tt-.028,.43)],{face:N});let ct=-U+I*.012;E.quad([-zt,tt-.028,-U],[zt,tt-.028,-U],[zt,tt,ct],[-zt,tt,ct],{c:pt(Jt.brass,.8),face:ht}),E.quad([-zt,tt,ct],[zt,tt,ct],[zt,tt+.002,-U-I*.032],[-zt,tt+.002,-U-I*.032],{c:pt(Jt.brass,1.13),face:xe})}for(let C of[-1,1]){let R=[-C,0,0],z=C*(zt-.037),U=(ct,j)=>[z,A(ct)+j,-ct];for(let[ct,j]of[[l,b],[b,w],[w,u]]){let yt=pt(y.ink,.68),At=pt(y.ink,.9);E.quad(U(ct,-.09),U(j,-.09),U(j,.15),U(ct,.15),{face:R,c:[yt,yt,At,At]}),E.quad(U(ct,.15),U(j,.15),[C*zt,A(j)+.15,-j],[C*zt,A(ct)+.15,-ct],{face:xe,c:At})}let V=M.geo("gloss",s),Z=Qt(Jt.brass,Je),W=(ct,j=.13,yt=.92)=>[C*(zt-j),A(ct)+yt,-ct],tt=b-.43,ht=w+.43;V.tube([W(tt,0),W(tt),W(b),W(w),W(ht),W(ht,0)],.034,9,Z);for(let ct of[b-.12,(b+w)/2,w+.12])V.tube([W(ct,0,.77),W(ct,.13,.8),W(ct)],.018,7,Z),V.ball(W(ct,.033,.77),.028,.062,.062,8,5,Z)}}function Ty(i,t,e,n){let s=i.geo("shade");for(let r=0;r<12;r++){let o=r/12*Math.PI*2,l=(r+1)/12*Math.PI*2;s.tri([t[0],.003,t[2]],[t[0]+Math.cos(o)*e,.003,t[2]+Math.sin(o)*e],[t[0]+Math.cos(l)*e,.003,t[2]+Math.sin(l)*e],{c:[Ae(n),Ae(1),Ae(1)],face:xe})}}function Vl(i,t,e){let n=[0,0,e],s=(a,h,f=0)=>[a,h,t+f*e],r=(a,h,f,u,d,p=0)=>i.quad(s(a,h,p),s(f,h,p),s(f,u,p),s(a,u,p),{c:d,face:n});function o(a,h,f,u,d,p,y=0){let g=Math.hypot(f-a,u-h),m=(h-u)*d/g,_=(f-a)*d/g,M=y+d*.62;for(let v of[-1,1]){let T=pt(p,v>0?1.18:.73);i.quad(s(a+m*v,h+_*v,y),s(f+m*v,u+_*v,y),s(f,u,M),s(a,h,M),{c:T,face:n})}}function l(a,h,f,u,d,p,y,g){let m=_=>{let M=_*Math.PI/d,v=_%2?p:1;return s(a+f*v*Math.sin(M),h+u*v*Math.cos(M),g)};for(let _=0;_<2*d;_++)i.tri(m(_),m(_+1),s(a,h,g+Math.min(.04,f*.4)),{c:y[_%y.length],face:n})}function c(a,h,f,u,d){i.frame(s(a,h),[1,0,0],xe,n,f,u,[[0,.001],[.014,.026],[.035,.026],[.052,.001]],p=>pt(d,[.62,1.26,.88][p]))}return{p:s,face:n,rect:r,bar:o,jewel:l,rim:c}}function Ey(i,t,e,n,s){let r=s==="oak",o=s==="bronze",l=s==="gilded",c=s==="opal",a=l||c,h=!r&&!o&&!a,[,,,f,u]=br.find(([S])=>S===s)||br[0],d=h?Jt.navy:at(f),p=h?d:at(u),y=c?at("#bbe5df"):l?at("#b66b29"):pt(d,1.25),g=[1.25,.75,1.04,.87].map(S=>pt(p,S)),m=["#f7f6ff","#75d7d2","#79aad8","#ddc7f5","#9becda","#fff6e8"].map(at),_=i.geo("flat",e),M=zt-.1,v=.035,T=Ii(0).filter(S=>S[1]>=Ze);for(let S of[1,-1]){let x=-n+v*S,b=Vl(_,x,S);b.rect(-zt,0,-M,Ze,d),b.rect(M,0,zt,Ze,d),b.rect(-M,2.56,M,2.73,d);let w=(L,P,B)=>T.map(([E,O])=>({p:b.p(E*L/zt,Ze+(O-Ze)*L/zt,P),c:B}));if(_.net([w(zt,0,d),w(zt-.09,0,d)],{face:b.face}),!h){_.net([w(zt-.016,.006,pt(p,.65)),w(zt-.045,.03,pt(p,1.3)),w(zt-.074,.006,p)],{face:b.face});for(let L of[-1,1])b.bar(L*(zt-.045),0,L*(zt-.045),Ze,.029,p,.005);b.rect(-M,2.607,M,2.68,p,.01)}let A=h?4:r?6:o?8:12;for(let L=1;L<A;L++){let P=L*Math.PI/A,B=Math.cos(P),E=Math.sin(P),O=(I,N=0)=>[I*B-N*E,Ze+I*E+N*B];if(b.bar(...O(h?.04:.17),...O(zt-.06),h?.016:.022,p,.004),a&&L%2){let I=b.p(...O(1.27),.034),N=b.p(...O(.48),.034);for(let C of[-1,1]){let R=b.p(...O(.99,C*.155),.034);_.tri(N,I,R,{face:b.face,c:c?[m[1],m[0],m[C+3]]:g[C+1]})}}}b.bar(0,2.72,0,Ze,.02,p,.01),h||(b.jewel(0,Ze,.32,.32,12,.72,g,.035),b.jewel(0,Ze,.14,.14,6,.98,c?m:[d,y],.08));for(let L of[-1,1]){let P=t(L<0?"door:L":"door:R"),B=P.geo("flat",e),{rect:E,bar:O,jewel:I,rim:N,p:C}=Vl(B,x,S),R=L<0?-M:.07,z=L<0?-.07:M,U=(R+z)/2,V=(At,_t,re,$t)=>E(At,_t,re,$t,d);V(L<0?-.07:0,0,L<0?0:.07,2.56);let Z=R+.1,W=z-.1,tt=.14,ht=.84;V(R,0,z,tt),V(R,ht,z,.98),V(R,tt,Z,ht),V(W,tt,z,ht),E(Z,tt,W,ht,y);let ct=R+.09,j=z-.09;if(V(R,.98,ct,2.44),V(j,.98,z,2.44),V(R,2.44,z,2.56),h)V(U-.016,.98,U+.016,2.44),V(ct,1.7,U-.016,1.732),V(U+.016,1.7,j,1.732);else if(N(U,.49,W-Z,.7,p),N(U,1.71,j-ct,1.46,p),O(L*.034,.03,L*.034,2.53,.021,p,.004),r){for(let At of[-1,1]){let _t=U+At*.25;N(_t,.49,.31,.51,d),I(_t,.49,.115,.214,4,.63,g,.01),O(U+At*.175,.98,U+At*.175,2.44,.025,d)}O(ct,2.12,j,2.12,.024,d,.018)}else if(o){for(let At of[-1,1]){for(let _t of[.98,2.44])O(U,_t,U+At*.525,1.71,.034,p,.004);for(let _t of[.226,.754])I(U+At*.42,_t,.048,.048,4,.92,g,.005)}I(U,.49,.36,.29,8,.53,g,.01),O(U,.98,U,2.44,.017,d,.03)}else{let At=c?8:12;for(let _t=0;_t<At;_t++){let re=2*Math.PI*_t/At,$t=Math.cos(re),ie=Math.sin(re),Re=Math.min((j-U)/Math.abs($t),.73/Math.abs(ie));O(U+$t*.12,1.71+ie*.12,U+$t*Re,1.71+ie*Re,.022,p,.005)}I(U,1.71,.4,.58,At,.43,g,.026),I(U,1.71,.162,c?.276:.18,c?4:8,.86,c?m:[d,y],.07),I(U,.49,.445,.332,8,.51,g,.01),I(U,.49,.17,.14,4,.76,c?m:[d,y],.055);for(let _t of[.046,2.508])E(R,_t-.019,z,_t+.019,p,.01)}let yt=L*.109;if(P.geo("gloss",e).tube([C(yt,1.02),C(yt,1.05,.075),C(yt,1.33,.075),C(yt,1.36)],h?.014:.023,8,Qt(o?p:Jt.brass,Je)),S===1){let At=(_t,re,$t,ie,Re)=>B.quad(C(_t,re),C($t,ie),C($t,ie,-2*v),C(_t,re,-2*v),{c:pt(d,.75),face:Re});At(0,0,0,2.56,[-L,0,0]),At(ct,.98,ct,2.44,[1,0,0]),At(j,.98,j,2.44,[-1,0,0]),At(ct,.98,j,.98,xe),At(ct,2.44,j,2.44,[0,-1,0])}}}}function Ay(i,t,e,n,s){let{style:r,w:o,hinge:l,arc:c,spring:a,top:h,gothic:f,imperial:u}=s,[,,,d,p]=br.find(([S])=>S===r),y=i.geo("flat",e),g=at(d),m=at(p),_=at("#d7aa52"),M=at(f?"#3c3436":u?d:"#405854"),v=u?4.25:a-.14,T=[.72,1.19,.95,1.33].map(S=>pt(_,S));for(let S of[1,-1]){let x=-n+.035*S,b=Vl(y,x,S),w=(B,E,O,I,N,C)=>y.box([B-O/2,E,-n-(S<0?N:0)],[B+O/2,E+I,-n+(S>0?N:0)],R=>pt(C,R[1]?.74+R[1]*.32:R[0]?.77:1)),A=(B,E,O)=>c(B).map(([I,N])=>({p:b.p(I,N,E),c:O})),L=(B,E,O,I)=>y.net([A(B,E,pt(I,.67)),A(B+O*.33,E+.05,pt(I,1.12)),A(B+O*.77,E+.05,I),A(B+O,E,pt(I,.68))],{face:b.face}),P=(B,E,O,I,N,C,R)=>{let z=U=>[B+O*Math.sin(U*Math.PI/12),E+I*Math.cos(U*Math.PI/12)];for(let U=0;U<24;U++)b.bar(...z(U),...z(U+1),C,N,R)};b.rect(-l,v,l,v+.14,M),b.rect(-l,v+.04,l,v+.09,_,.008);for(let B of[-1,1]){b.rect(B*l,0,B*o,a,M);let E=B*(o+.36);if(u){w(E,0,.61,h,.23,g);for(let O=-2;O<=2;O++)w(E+O*.1,.48,.025,h-.86,.25,O%2?pt(m,.76):m);for(let O of[0,h-.34])w(E,O,.74,.34,.31,g);for(let O of[.32,h-.39,h-.12])w(E,O,.71,.06,.33,m)}else{let O=f?3:1;for(let I=0;I<O;I++){let N=f?.084:.22,C=f?B*(o+.1+I*.18):E,R=f?pt(m,.92+.07*I):g;y.lathe([[N*1.3,.24],[N*1.32,.31],[N,.39],[N*.9,a-.33],[N*1.1,a-.29],[N,a-.24],[N*1.3,a-.13]],14,{x:C,z:b.p(0,0,.12)[2],c:(z,U,V)=>pt(R,(.84+.23*Math.sin(V*S+.54))*(z===4?.84:1))})}for(let I of[0,a-.14])w(E,I,.72,I?.14:.25,.44,f?m:g);w(E,a-.16,.74,.038,.45,f?g:m)}}if(u){w(0,h,o*2+1.48,.43,.27,g);for(let B of[h,h+.33])w(0,B,o*2+1.5,.07,.35,m);for(let B=-8;B<=8;B++)b.jewel(B*.32,h+.2,.078,.078,4,.57,T,.25);for(let B=-7;B<=7;B++){let E=B*.27,O=v+.28+.4*(1-(E/l)**2);b.bar(E,v+.13,E,O,.024,M),b.jewel(E,O,.07,.15,4,.48,T,.02)}P(0,v+.49,.45,.45,_,.035,.04),b.jewel(0,v+.49,.42,.42,12,.58,T,.06),b.jewel(0,v+.49,.19,.19,8,.93,[g,pt(g,1.35)],.11)}else if(f){for(let E=0;E<3;E++)L(E*.18,.08,.18,E===1?pt(m,.76):m);L(-.1,0,.1,M);let B=a+1.02;P(0,B,.87,.87,M,.06,.012),P(0,B,.79,.79,_,.017,.04);for(let E=0;E<8;E++){let O=2*Math.PI*E/8,I=.55*Math.cos(O),N=B+.55*Math.sin(O);P(I,N,.21,.21,M,.024,.01),b.jewel(I,N,.19,.19,6,.82,(E%2?["#437eac","#71b8c5"]:["#843348","#c9615c"]).map(at),.015)}b.jewel(0,B,.36,.36,8,.6,T,.03);for(let E of[-1,1])b.bar(E*.47,a,E*1.16,a+.78,.055,M),b.bar(E*1.16,a+.78,E*1.52,a,.055,M)}else{L(-.1,0,.1,M);let B=c(0),E=c(.43);for(let O=0;O<B.length-1;O++){let I=C=>b.p(...B[C],.12),N=C=>b.p(...E[C],.12);y.quad(I(O),I(O+1),N(O+1),N(O),{face:b.face,c:pt(g,O%2?1:.94)}),b.bar(...B[O],...E[O],.009,m,.125),O%2===0&&b.bar(0,a,...B[O],.035,M)}L(.41,.1,.12,g),L(.02,.12,.09,g),L(-.68,.01,.075,_),w(0,h-.02,.39,.61,.27,g),b.jewel(0,h+.25,.17,.17,8,.7,T,.25),b.jewel(0,a,.46,.46,16,.8,T,.044)}for(let B of[-1,1]){let E=t(B<0?"door:L":"door:R"),O=E.geo("flat",e),{p:I,bar:N,rect:C,rim:R,jewel:z}=Vl(O,x,S),U=B*l/2,V=U-l/2+.14,Z=U+l/2-.14,W=u?.68:f?1.05:1.24;C(U-l/2,0,U+l/2,W,M),C(U-l/2,W,V,v,M),C(Z,W,U+l/2,v,M),C(V,v-.14,Z,v,M),R(U,(v+W-.14)/2,Z-V,v-W-.14,_);let tt=u?3:2,ht=(Z-V)/tt;for(let j=0;j<tt;j++){let yt=V+ht*(j+.5);R(yt,W/2,ht-.14,W-.32,_),z(yt,W/2,.17,u?.14:.28,f?4:8,.63,T,.01)}if(f)for(let j=0;j<3;j++){let yt=V+(j+.5)*(Z-V)/3,At=(Z-V)/6;for(let _t of[-At,At])N(yt+_t,v-.64,yt,v-.12,.03,m,.01),_t>0&&j<2&&N(yt+_t,W,yt+_t,v-.64,.034,m,.01);z(yt,v-.67,.135,.26,4,.66,[at("#297489"),at("#63b1ba")],.015),N(yt,W,yt,v-.43,.012,_)}else if(u){for(let j=1;j<8;j++){let yt=kn(V,Z,j/8),At=v-.52+j%2*.12;N(yt,W,yt,At,.033,M),N(yt,W,yt,At,.012,_,.021),z(yt,At,.096,.21,4,.44,T,.03);for(let _t of[W+.29,v-.93])z(yt,_t,.064,.072,6,.89,T,.034)}for(let j of[W+.29,v-.93])N(V,j,Z,j,.036,_,.008);for(let j of[-1,1]){let yt=At=>[U+j*(.4+(.4-At*.33)*Math.cos(At*8+Math.PI)),2.14+(.85-At*.68)*Math.sin(At*8+Math.PI)];for(let At=0;At<24;At++)N(...yt(At/24),...yt((At+1)/24),.026,_,.047)}z(U,2.14,.24,.39,8,.5,T,.08)}else for(let j=1;j<4;j++){let yt=kn(V,Z,j/4),At=kn(W,v-.14,j/4);N(yt,W,yt,v-.14,.03,M),N(V,At,Z,At,.031,M);for(let _t=1;_t<4;_t++)z(yt,kn(W,v-.14,_t/4),.06,.06,4,.72,T,.025)}let ct=B*.085;if(E.geo("gloss",e).tube([I(ct,1.08),I(ct,1.14,.1),I(ct,1.64,.1),I(ct,1.7)],.027,8,Qt(_,Je)),S===1)for(let[j,yt,At,_t]of[[0,0,v,-B],[V,W,v-.14,1],[Z,W,v-.14,-1]])O.quad(I(j,yt),I(j,At),I(j,At,-.07),I(j,yt,-.07),{c:pt(M,.73),face:[_t,0,0]})}}}var Ry={warm:{sky:"#ffda98",room:[1.15,.76,.46],bounce:[.052,.018,.004]},dramatic:{sky:"#837676",room:[.26,.22,.22],bounce:[.008,.005,.006]},evening:{sky:"#7595e9",room:[.31,.43,.8],bounce:[.01,.015,.065]}},$i=Qt(Jt.brass,Je),xd=Qt(at("#945627"),Je),n0=at("#fffcdb"),yd=at("#ffc566"),Wl=(i,t,e,n)=>i.clone().multiply(new Bt().makeTranslation(t,e,n));function _d(i,t,e,n,s){let r=Ry[t.mood];if(r){let o=at(r.sky),l=Math.cos(t.psi),c=Math.sin(t.psi);for(let[a,{P:h,C:f}]of Object.entries(i.g))if(!(a==="shade"||a==="light"))for(let u=0;u<f.length;u+=3){let d=-h[u]*c-h[u+2]*l,p=te(1+(d-t.r0)/ft.neckMin);for(let y=0;y<3;y++){let g=f[u+y],m=a==="glow"?g*o[y]:g*r.room[y]+r.bounce[y];f[u+y]+=(m-g)*p}}}if(t.fixture==="sconces"){for(let o of["L","R"]){let l=o==="L"?-1:1,c=t.items.filter(a=>a.wall===o);o==="R"&&c.push({along:t.title.along,ow:t.title.w}),c.sort((a,h)=>a.along-h.along);for(let a=1;a<c.length;a++){let h=c[a-1],f=c[a],u=(h.along+h.ow/2+f.along-f.ow/2)/2;gd(i,Wl(e,l*t.hw,2.7,-t.r0-u).multiply(new Bt().makeRotationY(-l*Math.PI/2)))}}for(let o of[-1,1])gd(i,Wl(e,o*(t.hw-.7),2.7,-t.r1))}else if(t.fixture==="chandelier"){let o=Math.max(1,Math.round(t.L/7));for(let l=0;l<o;l++)Cy(i,Wl(e,0,0,-t.r0-(l+.5)*t.L/o),n)}return r?s.map((o,l)=>o*r.room[l]+r.bounce[l]):s}function vd(i,t,e,n,s,r,o){let l=Wl(t,e,n,.002).multiply(new Bt().makeRotationX(Math.PI/2)),c=a=>Ae(a*o,a*o*.66,a*o*.29);cn(i.geo("radiance",l),0,0,0,[[0,c(1)],[.26,c(.67)],[.59,c(.23)],[1,c(0)]],16,s,r)}function gd(i,t){let e=i.geo("gloss",t);e.ball([0,-.09,.025],.12,.24,.055,10,5,xd),e.ball([0,-.09,.052],.094,.2,.05,10,5,$i),e.tube([[0,-.16,.08],[0,-.22,.2],[0,-.18,.32],[0,-.065,.32]],.026,6,$i),e.lathe([[0,-.15],[.065,-.12],[.045,-.06],[.14,0],[.14,.028],[0,.028]],12,{z:.32,c:$i}),i.geo("flat",t).lathe([[.13,.02],[.115,.16],[.098,.32],[0,.32]],12,{z:.32,c:n=>n===0?yd:n0}),e.lathe([[.103,.31],[.103,.334],[.083,.334]],12,{z:.32,c:$i}),vd(i,t,0,.29,.65,1.14,.52)}function Md(i,t,e){vd(i,t,0,.14,e.ow*.57+.67,e.oh*.57+.75,.25)}function bd(i,t,e){let n=Math.min(e.oh/2+.54,ft.rail-.14-e.cy),s=Math.max(.13,e.w*.26),r=i.geo("gloss",t),o=Qt(at("#372b26"),Je);r.box([-s-.11,n-.052,0],[s+.11,n+.052,.07],o);for(let l of[-s,s]){r.tube([[l,n,.05],[l,n,.44]],.024,6,$i),r.tube([[l,n+.075,.48],[l,n-.16,.36]],.103,12,o,!0),r.tube([[l,n-.14,.37],[l,n-.18,.35]],.113,12,$i),i.geo("flat",t).tube([[l,n-.16,.36],[l,n-.205,.338]],.101,12,n0,!0);let c=[[0,0],[.12,.12],[.36,.31],[.6,.24],[1.2,0]];i.geo("radiance",t).net(c.map(([a,h])=>[-1,-.6,0,.6,1].map(f=>{let u=h*(1-f*f);return{p:[l+f*(.075+a*.76),n-.12-a,.002],c:Ae(u,u*.78,u*.44)}})),{face:[0,0,1]})}}function Cy(i,t,e){let n=i.geo("gloss",t),s=i.geo("flat",t),r=ft.galH;n.box([-e.hw,r+.015,-.048],[e.hw,r+.085,.048],xd),n.lathe([[0,3.89],[.23,4.01],[.32,4.1],[.33,4.15],[.14,4.19],[.07,4.32],[.115,4.46],[.06,4.57],[.18,4.78],[.18,4.82],[.04,4.87],[.022,r-.12],[.19,r-.04],[.19,r+.025],[0,r+.025]],16,{c:$i});let o=[at("#bad9ff"),Jt.white,Jt.warm,at("#80a1c1"),Jt.white,at("#c4efff")];function l(c,a,h,f){let u=[c,a,h],d=[c,a-f,h],p=y=>[c+f*.23*Math.cos(y*Math.PI/3),a-f*.31,h+f*.23*Math.sin(y*Math.PI/3)];for(let y=0;y<6;y++){let g=p(y),m=p(y+1);s.tri(u,m,g,{c:o[y]}),s.tri(d,g,m,{c:[Jt.white,o[(y+2)%6],o[(y+2)%6]]})}}l(0,3.95,0,.35);for(let c=0;c<8;c++){let a=(c+.5)*Math.PI/4,h=Math.cos(a),f=Math.sin(a),u=h*.77,d=f*.77,p=y=>y.map(([g,m])=>[g*h,m,g*f]);n.tube(p([[.27,4.12],[.46,4.05],[.63,4.06],[.75,4.15],[.77,4.28]]),.022,6,$i),s.tube(p([[.15,4.8],[.25,4.55],[.38,4.37],[.57,4.28],[.77,4.28]]),.014,4,o[0]),n.lathe([[.03,4.22],[.116,4.28],[.116,4.31],[0,4.31]],10,{x:u,z:d,c:$i}),s.lathe([[.049,4.31],[.049,4.46],[.032,4.49],[.052,4.55],[0,4.67]],8,{x:u,z:d,c:y=>y<2?Jt.parch:y===4?yd:n0}),l(h*.62,4.06,f*.62,.23),l(h*.27,4.08,f*.27,.31),l(h*.38,4.38,f*.38,.15)}cn(i.geo("light",t),0,0,.007,[[0,Ae(.35,.27,.16)],[.9,Ae(.24,.17,.09)],[2.38,Ae(0)]],20)}var Sd=["TICKETS","ADMIT 1","HIGH","LOW","V.I.S.","M. Vale",...Array.from({length:18},(i,t)=>String(t+1))],s0=i=>i.all.wings.some(t=>t.pieces.some(e=>e.p.m==="guest"));function wd(i){let[n,s,r,o]=i.add((l,c,a)=>{l.fillStyle="#fff",l.textAlign="center",l.textBaseline="middle",l.font="900 71px Arial, sans-serif",Sd.forEach((h,f)=>l.fillText(h,(f%4+.5)*c/4,(Math.floor(f/4)+.54)*a/6,c/4-10))});return l=>{let c=Sd.indexOf(l),a=(r-n)/4,h=(o-s)/6,f=n+(c%4+.5)*a,u=o-(Math.floor(c/4)+.5)*h,d=a*Math.min(.5,l.length*.17),p=h*.48;return[[f-d,u-p],[f+d,u-p],[f+d,u+p],[f-d,u+p]]}}function ue(i,t=0,e=0,n=0,s){let r=new Pn;return i?.add(r),r.position.set(t,e,n),r.draw=s,r}var Iy=new Set(["#e6a342","#ffce68","#985727","#efb443","#ffda7b","#ad6527","#9da6b3","#8197a9"]),Yn=(i,t,e,n,s,r)=>ue(i,t,e,n,(o,l)=>{let c=Iy.has(s)&&!l;r(o(l?"rug":c?"gloss":"clay"),Qt(at(s),l?.86:c?Je:Un))}),dt=(i,t,e,n,s,r,o,l)=>Yn(i,t,e,n,l,(c,a)=>c.box([-s/2,-r/2,-o/2],[s/2,r/2,o/2],h=>Qt(a,h[1]>0?1.04:h[1]<0?.46:.83))),De=(i,t,e,n,s,r,o,l)=>Yn(i,t,e,n,l,(c,a)=>c.ball([0,0,0],s,r,o,12,7,a)),be=(i,t,e,n,s,r,o,l,c)=>Yn(i,t,e,n,l,(a,h)=>{let f=[s,o/2],u=[r,-o/2];a.lathe([[[0,-o/2],u],[u,f],[f,[0,o/2]]],c||(Math.max(s,r)>.12?24:12),{c:h})}),Qe=(i,t,e,n,s)=>Yn(i,0,0,0,s,(r,o)=>r.tube([t,e],n,n>.05?20:8,o,!0)),Cn=(i,t,e,n)=>Yn(i,0,0,0,n,(s,r)=>s.tube(t,e,7,r,!0));function si(i,t,e,n,s,r,o){let l=s>.18?36:20,c=Array.from({length:l+1},(a,h)=>[s*Math.cos(h*2*Math.PI/l),s*Math.sin(h*2*Math.PI/l),0]);return Yn(i,t,e,n,o,(a,h)=>a.tube(c,r,6,h))}function Pi(i,t,e,n,s,r,o,l){return ue(i,e,n,s,(c,a,h)=>{h&&c("title").quad([-r/2,-o/2,0],[r/2,-o/2,0],[r/2,o/2,0],[-r/2,o/2,0],{c:at(l),uv:h(t)})})}var i0=new Map;function r0(i,t,e,n){if(!i0.has(e)){let r=e===0?Py():e<=5?Ly(e):Dy(e);e===10&&(r.scale.y=.3),r.updateMatrixWorld(),i0.set(e,r)}let s=new Bt;i0.get(e).traverse(r=>{r.draw&&(s.multiplyMatrices(t,r.matrixWorld),r.draw(o=>i.geo(o,s),e===10,n))})}function Py(){let i=ue(null);for(let e of[-1,1]){for(let n of[-1,1]){let s=e*.168+n*.021;Qe(i,[n*.179,.02,s],[-n*.178,.445,s],.023,n>0?"#99421a":"#b3622b"),Qe(i,[n*.192,.007,s],[n*.17,.039,s],.025,"#38272a")}Qe(i,[0,.232,e*.102],[0,.232,e*.218],.017,"#df9a38"),Qe(i,[e*.178,.445,-.207],[e*.178,.445,.207],.023,"#974628"),Qe(i,[e*.14,.068,-.163],[e*.14,.068,.165],.014,"#a15e36")}let t=e=>.434+e*e;for(let e=0;e<22;e++){let n=-.18+.36*e/22,s=n+.36/22;Yn(i,0,0,0,[2,3,18,19].includes(e)?"#913437":"#efb54f",(r,o)=>{let l=[n,t(n),-.178],c=[n,t(n),.178],a=[s,t(s),-.178],h=[s,t(s),.178];r.quad(l,c,h,a,{c:o}).quad(a,h,c,l,{c:Qt(o,.68)})});for(let r of[-1,1])Qe(i,[n,t(n),.178*r],[s,t(s),.178*r],.0055,"#d99339")}return Pi(i,"V.I.S.",0,.432,0,.125,.04,"#301d21").rotation.x=Math.PI/2,i}function Ly(i){let t=ue(null),e=[-1,1],n=Math.PI,s="#e6a342",r="#ffce68",o="#985727",l="#412329",c="#183349",a="#fff0cf",h="#c37a40",f="#80422a",u="#c03833";function d(m,_,M,v,T,S,x){si(m,_,M,v,T,S,x).rotation.x=n/2}function p(m,_,M,v,T,S,x){be(m,_,M,v,T,T,S,x).rotation.x=n/2}function y(m,_,M,v,T,S,x,b){Pi(m,_,M,v,T,S,x,b).rotation.x=-n/2}function g(m,_,M,v,T,S){let x=Array.from({length:10},(b,w)=>{let A=w*n/5,L=(w%2?.45:1)*T;return[Math.sin(A)*L,Math.cos(A)*L,0]});Yn(m,_,M,v,S,(b,w)=>{for(let A=0;A<10;A++)b.tri([0,0,0],x[(A+1)%10],x[A],{c:w})})}if(i===1){let m="#841f2b",_="#b03231",M="#ef9c9a",v="#8a3641";dt(t,0,.42,0,.86,.76,.412,m);for(let[x,b,w,A,L]of[[.043,.935,.086,.48,l],[.09,.918,.015,.47,s],[.118,.88,.045,.44,_],[.765,.91,.06,.465,l],[.805,.97,.025,.51,s],[.844,1.02,.062,.55,"#63302a"]])dt(t,0,x,0,b,w,A,L);for(let x=-5;x<=5;x++)dt(t,x*.074,.296,.213,.064,.314,.026,_);for(let x of e){dt(t,x*.42,.44,.202,.053,.595,.05,o),dt(t,x*.42,.44,.229,.025,.595,.01,r);for(let b=-2;b<=2;b++)dt(t,x*.43,.433,b*.076,.028,.587,.066,_)}dt(t,0,.44,.23,.68,.17,.025,s),dt(t,0,.44,.246,.654,.145,.014,c),Pi(t,"TICKETS",0,.44,.255,.456,.108,a);for(let x of e)g(t,.276*x,.44,.256,.037,r);dt(t,0,.637,.22,.73,.188,.04,l),dt(t,0,.637,.255,.696,.161,.075,o),dt(t,0,.637,.294,.662,.127,.01,s);for(let x of e)p(t,.135*x,.64,.317,.036,.041,o),p(t,.278*x,.64,.305,.014,.014,r);Qe(t,[-.151,.64,.341],[.151,.64,.341],.022,r);let T=ue(t,-.23,.875,.013);T.rotation.y=-.28,dt(T,0,.021,0,.192,.042,.286,c),dt(T,0,.052,0,.175,.02,.26,o);for(let x of e)dt(T,x*.064,.11,-.081,.034,.105,.08,c);Qe(T,[-.1,.153,-.081],[.1,.153,-.081],.026,s),dt(T,0,.177,.024,.11,.043,.264,c).rotation.x=-.27,be(T,0,.147,.082,.031,.031,.102,s),Qe(T,[-.106,.226,.16],[.106,.226,.16],.038,u);let S=ue(t,.255,1.024,.017);Qe(S,[-.091,0,0],[.091,0,0],.149,M);for(let x of e){let b=ue(S,x*.092,0,0);b.rotation.y=x*n/2;for(let w of[.097,.121,.142])si(b,0,0,0,w,.002,"#ce777a");p(b,0,0,0,.061,.012,h),p(b,0,0,.008,.043,.006,l)}dt(t,.255,.88,.169,.18,.01,.305,M),y(t,"ADMIT 1",.255,.886,.25,.135,.056,v);for(let x of[.208,.295])dt(t,.255,.886,x,.135,.002,.005,v);for(let x=0;x<2;x++){let b=ue(t,.255,.817-.126*x,.322);dt(b,0,0,0,.18,.128,.009,M),Pi(b,"ADMIT 1",0,.002,.006,.135,.052,v);for(let w of e)dt(b,0,w*.043,.005,.135,.005,.002,v);for(let w=-4;w<=4;w++)dt(b,.019*w,-.06,.005,.008,.004,.002,v)}}if(i===2){let m="#a8442a",_="#e6a350",M=["#623439","#862942","#c73e35","#ed743d","#508158","#1c7368","#193862","#3069ba","#669eb9","#855691","#d16a7c","#e89783","#39343a",null,"#97572e","#cf8a49","#cec1a7","#f7e7cc"];for(let S of e){for(let x of e){let b=ue(t,S*(.326+.025*x),.362,0);b.rotation.x=.53*x,dt(b,0,0,0,.049,.81,.058,x<0?f:h),dt(b,0,-.395,0,.051,.02,.061,l)}Qe(t,[S*.28,.362,0],[S*.397,.362,0],.024,s),dt(t,0,.157,S*.12,.65,.04,.04,f)}let v=ue(t,0,.724,0);v.rotation.x=.34,dt(v,0,-.017,0,.836,.063,.452,m),dt(v,0,.016,0,.79,.008,.41,"#633429");for(let S of e)dt(v,S*.407,.03,0,.027,.065,.45,_),dt(v,0,.03,S*.212,.788,.066,.025,h),dt(v,S*.297,.011,.226,.064,.071,.016,s),dt(v,S*.297,.011,.236,.037,.03,.01,o);Cn(v,[[-.118,.008,.227],[-.098,.008,.28],[0,.008,.291],[.098,.008,.28],[.118,.008,.227]],.014,l),M.forEach((S,x)=>{let b=ue(v,(x%6-2.5)*.127,0,(Math.floor(x/6)-1)*.125);S?(be(b,0,.059,0,.053,.045,.078,S),be(b,0,.103,0,.056,.056,.026,a),be(b,0,.118,0,.05,.05,.008,S),y(b,String(x+1),0,.123,0,.061,.056,x>14?l:a)):(d(b,0,.025,0,.049,.007,"#ffc129"),y(b,"14",0,.025,0,.06,.052,"#ffcc45"))});let T=ue(v,0,.055,-.216);T.rotation.x=-.68,dt(T,0,.215,0,.835,.43,.04,m),dt(T,0,.215,.023,.772,.374,.01,"#f4d399");for(let S of e)dt(T,S*.402,.215,.036,.032,.43,.043,h),dt(T,0,.215+S*.202,.036,.79,.026,.043,_),Qe(T,[S*.27-.045,0,.032],[S*.27+.045,0,.032],.019,s);[0,1,2,3,4,7,9].forEach((S,x)=>{let b=(x-3)*.098;De(T,b,.339,.03,.035,.022,.004,M[S]),De(T,b+.021,.318,.03,.018,.023,.004,M[S])});for(let S of e){let x=ue(T,0,.165+.054*S,.058);x.rotation.z=-n/2+.091,be(x,0,-.08,0,.018,.011,.49,S>0?u:c),be(x,0,.212,0,.023,.018,.096,s),be(x,0,.297,0,.013,.022,.075,S>0?f:"#315f72")}for(let S of[-.175,.092])dt(T,S,.168+S*.09,.084,.031,.193,.014,m)}if(i===3){let m="#2e767c",_="#e3a85e",M="#8197a9";for(let x of e){let b=.33*x;dt(t,b,.175,-.138,.062,.35,.041,m),dt(t,b,.312,0,.066,.044,.31,m),dt(t,b,.176,-.008,.044,.326,.049,m).rotation.x=.719;for(let w of[.044,.256])p(t,b,w,-.115,.011,.012,r)}dt(t,0,.36,0,.926,.069,.36,h),dt(t,0,.399,0,.957,.037,.384,_),dt(t,0,.439,-.162,.928,.056,.036,h);for(let x of e)for(let b of[-.1,.115])be(t,x*.33,.418,b,.008,.008,.002,o);for(let[x,b,w]of[[-.307,.063,1.17],[-.126,-.025,1.77]]){let A=ue(t,x,.418,b);A.rotation.y=w,De(A,0,0,-.02,.039,.0012,.028,f);for(let L of[-1.5,-.5,.5,1.5])De(A,.029*L,0,.049-.014*L*L,.012,.001,.018,f)}let v=ue(t,.237,.418,.086),T="#e44235",S=[[0,0],[.081,0],[.081,.02],[.107,.155],[.11,.214],[.101,.214],[.098,.156],[.072,.021],[0,.021]];Yn(v,0,0,0,T,(x,b)=>x.lathe(S,24,{c:b})),d(v,0,.215,0,.108,.009,a);for(let x=0;x<3;x++)d(v,0,.144-x*.015,0,.105-x*.003,.004,x===0?a:"#c6362f");d(v,0,.012,0,.081,.004,"#bd2929"),be(v,0,.025,0,.028,.028,.008,M);for(let x of[0,n/2])dt(v,0,.03,0,.032,.003,.006,c).rotation.y=x;be(v,0,-.15,0,.015,.015,.128,M);for(let x=0;x<6;x++)d(v,0,-.158-.009*x,0,.015,.003,c);be(v,0,-.104,0,.047,.047,.031,M),be(v,0,-.115,0,.034,.034,.033,c,6)}if(i===4){for(let[_,M,v,T,S]of[[.034,.295,.304,.068,c],[.078,.26,.292,.024,s],[.125,.158,.248,.078,c],[.181,.105,.158,.045,s],[.262,.086,.114,.121,c],[.322,.099,.098,.042,r],[.725,.061,.083,.79,c],[1.093,.09,.085,.062,s],[1.155,.152,.082,.094,c]])be(t,0,_,0,M,v,T,S);for(let _=0;_<3;_++)d(t,0,.401+.044*_,0,.08,.012,s);let m=ue(t,0,1.55,0);p(m,0,0,0,.408,.205,o),p(m,0,0,.076,.418,.104,s),p(m,0,0,.135,.377,.023,c),p(m,0,0,.15,.34,.014,a),si(m,0,0,.14,.394,.022,r),si(m,0,0,.159,.334,.008,o),si(m,0,0,.159,.273,.003,s);for(let _=0;_<48;_++){let M=ue(m);M.rotation.z=_*n/24,dt(M,0,.304,.161,_%4?.006:.013,_%4?.024:.042,.007,c),_%6===3&&p(M,0,.359,.15,.01,.009,r)}Pi(m,"HIGH",0,.212,.166,.241,.088,c),Pi(m,"LOW",0,-.211,.166,.188,.062,c);for(let _ of e)g(m,_*.205,0,.166,.031,o);for(let _ of[-.092,-.133])Cn(m,Array.from({length:17},(M,v)=>[(v-8)*.018,_+.012*Math.cos(v*n/3),.167]),.008,"#2b8196");for(let[_,M,v,T]of[[.16,.167,c,.187],[-.18,.142,u,.205]]){let S=ue(m,0,0,T);S.rotation.z=_,dt(S,0,(M-.072)/2,0,.019,M+.024,.012,v),be(S,0,M-.026,0,0,.029,.052,v)}p(m,0,0,.217,.034,.023,o),p(m,0,0,.231,.023,.015,r),be(m,0,.419,0,.064,.064,.048,s),si(m,0,.495,0,.067,.015,s)}if(i===5){let m="#e9ac60",_="#da9248",M="#215176";for(let v of e){for(let T of e){let S=ue(t,v*.665,.226,T*.145);S.rotation.x=-T*.17,dt(S,0,0,0,.076,.433,.066,c),dt(S,0,-.212,0,.083,.036,.078,o)}dt(t,v*.665,.415,0,.086,.046,.455,c),dt(t,v*.665,.555,-.189,.064,.548,.05,c).rotation.x=-.127,dt(t,v*.665,.14,0,.061,.047,.314,c)}for(let v=-1;v<=1;v++)dt(t,0,.466,v*.15,1.595,.067,.144,v===0?_:m);dt(t,0,.748,-.175,1.59,.2,.058,m).rotation.x=-.127;for(let v of e){for(let T of[.695,.799])p(t,v*.665,T,-.137,.013,.018,o);dt(t,0,.748+.062*v,-.143-.008*v,1.575,.013,.01,u)}p(t,0,.748,-.121,.128,.044,u),si(t,0,.748,-.095,.109,.006,a),Pi(t,"6",0,.748,-.09,.137,.179,a);for(let v of e)g(t,v*.201,.748,-.128,.032,u);for(let[v,T,S,x,b]of[[-.454,.132,-.12,u,.91],[-.229,.127,.15,M,.91],[.118,.142,-.16,M,1.07],[.406,.162,.5,u,1.07]]){let w=ue(t,v,0,T);w.scale.setScalar(b),w.rotation.y=S;let A=x===u?M:u;De(w,0,.026,0,.095,.028,.198,l),De(w,0,.047,0,.096,.023,.195,a),De(w,0,.079,.059,.093,.059,.137,x),De(w,0,.106,-.061,.089,.093,.121,A),De(w,0,.164,-.09,.082,.052,.084,A);let L=si(w,0,.198,-.094,.057,.011,a);L.rotation.x=n/2,L.scale.y=1.13,De(w,0,.201,-.094,.051,.008,.058,l);for(let P of e)Cn(w,[[P*.088,.056,.071],[P*.084,.113,.039],[P*.053,.169,-.019]],.012,a);for(let P=0;P<4;P++){let B=.183-P*.015,E=-.011+P*.028;Cn(w,[[-.043,B-.007,E],[0,B+.007,E+.003],[.043,B-.007,E]],.007,a)}}Cn(t,[[-.45,.147,.149],[-.387,.185,.189],[-.34,.155,.227],[-.294,.174,.186],[-.228,.152,.148]],.009,a);for(let v of e)Cn(t,[[-.34,.155,.227],[-.34+v*.074,.208,.232],[-.34+v*.08,.158,.244],[-.34,.155,.227],[-.34+v*.024,.073,.258]],.008,a)}return t}function Dy(i){let t=ue(null),e=Math.PI,n=[-1,1],s="#efb443",r="#ffda7b",o="#ad6527",l="#84233e",c="#a95629",a="#67322a",h="#3d2024",f="#23222d",u="#9da6b3",d="#fff9e9",p="#fffdfa",y=(M,v,T,S,x,b,w)=>{si(M,v,T,S,x,b,w).rotation.x=e/2};function g(M,v,T,S,x){for(let[b,w,A,L]of x)be(M,v,T+b/2,S,A,w,b,L),T+=b}function m(M,v){for(let T of n){let S=T*v;if(De(M,S,.008,.084,.014,.007,.078,s),Qe(M,[S,.01,.086],[S,.01,-.08],.006,o),T>0)dt(M,S-.006,.011,-.086,.026,.009,.132,s);else{dt(M,S,.01,-.078,.039,.01,.045,s);for(let x of[-3,-1,1,3])dt(M,S+x*.0055,.01,-.119,.006,.008,.052,s)}}}function _(M,v,T){g(M,v,0,T,[[.01,.048,.027,o],[.095,.009,.007,s],[.031,.018,.052,l],[.081,.052,.066,"#b53756"]]),y(M,v,.217,T,.063,.005,r),be(M,v,.217,T,.059,.059,.001,"#671938"),De(M,v-.02,.171,T+.051,.008,.029,.006,"#fc9193").rotation.x=.19}if(i===6){for(let x of[-.336,.336])for(let b of[-.223,.223])g(t,x,0,b,[[.032,.033,.039,h],[.016,.038,.032,s],[.34,.024,.045,a],[.067,.054,.053,c],[.017,.055,.055,o],[.24,.043,.043,a]]);dt(t,0,.692,0,.83,.112,.6,a);let M=ue(t,0,.765,0);dt(M,0,-.018,0,.872,.036,.652,p);for(let x of n){dt(M,0,-.125,x*.321,.872,.238,.013,p),dt(M,x*.429,-.125,0,.014,.238,.631,d);for(let b of[-.201,-.221])dt(M,0,b,x*.328,.872,.009,.003,l),dt(M,x*.437,b,0,.002,.009,.642,l);for(let b of n)dt(M,x*.413,-.143,b*.327,.061,.27,.018,d).rotation.set(-b*.072,b*x*.45,x*.15)}let v=ue(M,0,0,.058);m(v,.239),g(v,0,0,0,[[.031,.141,.195,l],[.009,.195,.195,s],[.016,.151,.176,p],[.007,.176,.176,l],[.006,.17,.17,p]]),y(v,0,.07,0,.117,.004,s);let T=ue(v,0,.084,0);T.rotation.y=-.37,dt(T,0,0,0,.086,.029,.205,l),dt(T,-.008,.017,0,.055,.009,.204,"#af3551"),dt(T,0,.021,0,.09,.014,.032,s),_(M,.287,-.186);let S=ue(M,-.09,0,-.216);for(let x of n){let b=ue(S,0,.055,x*.025);b.rotation.x=-x*.427,dt(b,0,0,0,.225,.121,.005,"#ffdda0");for(let w of[-.047,.047])dt(b,0,w,x*.003,.205,.005,.001,o);x===-1&&(Pi(b,"M. Vale",0,0,-.004,.188,.061,l).rotation.y=e)}}else if(i===7){for(let v of[-.44,.44])for(let T of[-.155,.155])De(t,v,.045,T,.061,.045,.06,a),be(t,v,.078,T,.057,.053,.022,o);dt(t,0,.117,0,1.072,.075,.488,a),dt(t,0,.161,0,1.025,.015,.452,s),dt(t,0,.513,-.196,1,.72,.036,h);for(let v of[-.478,.478])dt(t,v,.513,0,.052,.709,.427,a),dt(t,v,.513,.216,.028,.654,.009,c),dt(t,v,.513,.222,.005,.638,.006,s),dt(t,v,.513,0,.069,.63,.358,"#84412a");for(let v of[-.25,.25]){dt(t,v,.265,.011,.482,.185,.416,c),dt(t,v,.266,.222,.43,.128,.018,a);for(let T of[-.09,.09])De(t,v+T,.266,.245,.023,.022,.023,s);Qe(t,[v-.09,.266,.251],[v+.09,.266,.251],.013,o)}for(let v=0;v<2;v++){let T=.39+v*.224;dt(t,0,T,0,.934,.072,.45,c);for(let S of[-.233,.233])dt(t,S,T+.118,0,.022,.17,.411,a);if(v)for(let S of[-.017,.017])dt(t,S,T+.118,0,.018,.17,.411,a);else dt(t,0,T+.118,0,.024,.17,.411,a);for(let S=0;S<4;S++){let x=(S-1.5)*.226;if(dt(t,x,T,.228,.135,.057,.008,s),Pi(t,String(10+v*4+S+(v&&S>=2?1:0)),x,T,.234,.085,.053,h),(v+S)%3===1)continue;let b=ue(t,x,T+.043,.088);b.rotation.y=(S-1.6)*.11;for(let w=0;w<1+S%3;w++)dt(b,0,w*.018,0,.168,.015,.183,[d,"#eab772","#afc9cd"][w])}}dt(t,0,.723,.142,.009,.126,.216,"#ffe8b4"),dt(t,0,.851,0,1.031,.049,.464,a),dt(t,0,.882,0,1.055,.015,.48,s),dt(t,0,.915,0,1.097,.055,.513,"#8a4427");let M=ue(t,0,.942,0);g(M,0,0,0,[[.034,.177,.167,f],[.011,.165,.166,o],[.027,.159,.137,h]]),De(M,0,.076,0,.147,.119,.147,s),y(M,0,.081,0,.146,.009,r),be(M,0,.204,0,.014,.014,.058,o),be(M,0,.232,0,.053,.041,.024,s)}else if(i===8){for(let T=0;T<3;T++){let S=ue(t);S.rotation.y=1.534+T*e*2/3;let x=ue(S,0,.024,.454);x.rotation.x=-.32,dt(x,0,.562,0,.061,1.169,.063,"#ac5a2d");for(let b of[-.041,.041])dt(x,b,.797,0,.026,.713,.069,"#dc8a41");for(let b of[.041,.481,1.087])dt(x,0,b,0,.121,.055,.078,b===.481?s:f);if(De(x,0,.478,.046,.013,.013,.008,f),T===0){let b=[[.012,1.327,.154],[.178,1.29,.131],[.136,1.03,.094],[0,.935,.084]];for(let w=1;w<=76;w++)b.push([.09*Math.sin(w*.331),.935-w*.007,.084*Math.cos(w*.331)]);b.push([-.037,.289,.085],[-.047,.211,.083]),Cn(x,b,.012,"#25232b"),De(x,-.047,.174,.083,.034,.072,.034,f)}}g(t,0,1.07,0,[[.045,.146,.146,f],[.021,.137,.137,s],[.061,.072,.072,u]]);let M=ue(t,0,1.323,0);dt(M,0,0,0,.833,.278,.219,f),dt(M,0,0,.112,.798,.218,.013,"#14141e");for(let T of n)dt(M,T*.37,0,.109,.088,.258,.067,"#353542"),dt(M,0,T*.136,0,.838,.025,.226,"#555562"),be(M,.323*T,.17,0,.046,.046,.044,u),be(M,.323*T,.196,0,.04,.04,.013,f);dt(M,-.102,.182,0,.152,.067,.143,f),dt(M,-.102,.182,.074,.113,.044,.012,"#7bbcc8"),De(M,.27,.054,.12,.021,.021,.012,"#f0392a");let v=ue(M,0,0,.113);v.rotation.x=e/2,g(v,0,0,0,[[.045,.148,.148,"#424252"],[.057,.139,.122,f],[.019,.131,.131,s],[.053,.135,.135,"#383540"],[.023,.127,.127,f],[.007,.107,.107,u],[.009,.097,.097,"#13283d"]]),De(v,0,.207,0,.078,.018,.078,"#28647c"),De(v,-.031,.222,.028,.026,.007,.02,"#b5e2ee")}if(i===9){let b=function(w,A){Yn(S,0,0,0,A,(L,P)=>{for(let B=2;B<w.length;B++)L.tri(w[0],w[B-1],w[B],{c:P,face:[0,0,1]})})},M="#1c5c69",v="#143445",T="#eed6a5";g(t,0,0,0,[[.03,.235,.235,h],[.044,.231,.149,a],[.018,.145,.134,s],[.042,.121,.06,a],[.065,.057,.054,c],[.023,.062,.062,o],[.397,.028,.028,a],[.014,.043,.043,s],[.084,.041,.085,a]]),De(t,0,.692,0,.103,.08,.103,a);let S=ue(t,0,.72,0),x=[[0,.227,.147],[.072,.222,.142],[.291,.181,.122],[.495,.238,.162],[.622,.244,.132],[.683,.116,.099],[.704,.084,.087]];Yn(S,0,0,0,M,(w,A)=>{let L=x.map(([P,B,E],O)=>Array.from({length:21},(I,N)=>{let C=N*e/10;return{p:[B*Math.cos(C),P,E*Math.sin(C)],c:O===6?Qt(at(T),Un):A}}));w.net(L,{face:[1,0,0]})}),g(S,0,.66,0,[[.163,.079,.064,T],[.018,.075,.075,a],[.012,.069,.069,s]]),De(S,0,.873,0,.041,.039,.041,a);for(let w of n){let A=ue(S,.232*w,.574,0);A.rotation.z=w*.142,A.rotation.x=-.07,De(A,0,0,0,.087,.088,.095,M),be(A,0,-.266,0,.089,.066,.536,M),be(A,0,-.542,0,.068,.068,.034,v),be(A,0,-.565,0,.058,.058,.018,T);for(let P=0;P<3;P++)De(A,.029*w,-.504+.028*P,.061,.01,.01,.009,s);if(w===-1)for(let P=0;P<6;P++){let B=[.03,-.032-.062*P,.09-.003*P];Qe(A,B,[-.035,B[1]-.024,B[2]-.004],.003,r),De(A,...B,.016,.016,.016,[l,s,d][P%3])}b([[0,.319,.159],[.047*w,.496,.183],[0,.496,.185]],T),b([[0,.496,.185],[.047*w,.496,.183],[.076*w,.685,.116],[0,.685,.138]],T),b([[.042*w,.486,.186],[.073*w,.697,.113],[.162*w,.644,.121],[.119*w,.599,.152],[.186*w,.601,.122],[.012*w,.292,.159],[0,.324,.16]],v),Cn(S,[[.076*w,.693,.115],[.061*w,.606,.148],[.045*w,.493,.188],[0,.312,.162]],.004,"#498994"),w>0&&De(S,.122,.159,.104,.079,.076,.065,"#246678");let L=dt(S,w*.124,.217,w>0?.184:.101,.145,.036,.018,v);L.rotation.y=w*.421,L.rotation.z=w*.056}for(let w of[.276,.196])De(S,0,w,.13,.017,.017,.009,s);Cn(S,[[0,.178,.134],[0,.115,.143],[-.013,0,.148]],.004,v)}if(i===10){let M="#c44835",v="#81333b",T="#fff6db",S="#40844c",x="#1a5c39";dt(t,0,.015,0,.87,.03,2.18,M);for(let w=0;w<86;w++)dt(t,0,.031,-1.073+w*.025,.86,.003,.007,w%2?"#ce5637":"#b43e32");for(let w of n){for(let A=0;A<32;A++){let L=(A-15.5)*.026;Qe(t,[L,.013,w*1.067],[L+.006*Math.sin(A),.012,w*(1.182+.01*Math.cos(A))],.01,T)}dt(t,0,.033,w*1.054,.87,.009,.07,v),dt(t,w*.405,.034,0,.061,.009,2.18,v);for(let A=0;A<31;A++){let L=dt(t,w*.405,.04,(A-15)*.07,.012,.005,.041,r);L.rotation.y=w*.55}dt(t,w*.361,.036,0,.011,.007,2.04,r),dt(t,0,.039,-.385+w*.083,.745,.01,.092,T)}for(let w=0;w<12;w++)dt(t,0,.034,w*.17-.947,.015,.006,.102,r);let b=ue(t,.184,.046,-.718);dt(b,0,0,0,.236,.016,.234,x),dt(b,0,.012,0,.21,.01,.204,S);for(let w of n){dt(b,.068*w,.02,0,.015,.009,.2,"#7fb154");for(let A=0;A<7;A++)dt(b,.107*w,.019,.032*A-.096,.009,.008,.017,T)}Cn(b,[[-.068,.014,-.106],[-.052,.014,-.185],[0,.014,-.204],[.052,.014,-.185],[.068,.014,-.106]],.017,x)}if(i===11){let M="#b63837",v="#25202d";g(t,0,0,0,[[.035,.264,.264,v],[.04,.259,.154,"#44303a"],[.013,.155,.15,s],[.061,.12,.05,v],[.418,.044,.044,v],[.021,.063,.063,s],[.071,.064,.19,v],[.021,.199,.199,v],[.039,.408,.408,l],[.011,.414,.414,s],[.024,.416,.416,M]]);let T=ue(t,0,.753,0);y(T,0,.002,0,.379,.005,r),m(T,.242),_(T,.225,-.219);let S=ue(T,-.294,0,-.121);be(S,0,.009,0,.035,.05,.018,o),be(S,0,.138,0,.008,.008,.265,s),dt(S,0,.275,0,.138,.15,.018,p),Pi(S,"9",0,.275,.011,.108,.136,v);let x=ue(T,0,.103,.066),b=[];for(let w=0;w<=18;w++){let A=w*e/18;b.push([.168*Math.cos(A),.047+.186*Math.sin(A),0])}Cn(x,b,.025,s),Cn(x,b.slice(4,15).map(([w,A])=>[w,A-.02,0]),.026,v);for(let w of n){let A=ue(x,.134*w,0,0);A.rotation.z=-w*.166,A.rotation.y=-w*.26,De(A,-w*.044,0,0,.047,.095,.094,v),si(A,-w*.062,0,0,.061,.029,"#393443").rotation.y=e/2;let L=ue(A);L.rotation.z=-w*e/2,g(L,0,-.025,0,[[.025,.088,.096,o],[.044,.096,.086,s],[.014,.086,.066,r],[.005,.056,.056,o],[.01,.044,.044,s]])}}return t}var se=(i,t=1)=>Qt(at(i),Un*t),Kt=(i,t=1)=>Qt(at(i),Je*t),Ne=(i,t=1,e=se)=>n=>e(i,t*(n[1]>0?1.12:n[1]<0?.4:.78)),vi=(i,t,e=1,n=se)=>(s,r)=>n(i,e*(.62+.5*ke(r[1]/t,0,1))),Ue=(i,t,e,n,s=0,r=0,o=0,l=1)=>i.clone().multiply(new Bt().compose(new K(t,e,n),new Qn().setFromEuler(new ln(r,s,o,"YXZ")),new K(l,l,l))),Li=i=>{let t=i>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)},sn="#c9a24a",Ke="#e9e4d8",Xl="#b9b2a4",Ed="#b5532a",a0="#3b2a1c",Td="#26262a",Oo="#4a2f1e",Ar="#6b4426",hn=["#2f6b3a","#3f8f5a","#5f8a2f"],Rr=(i,t,e,n=Ed,s=se)=>{i.lathe([[0,0],[t*.7,0],[t*.78,e*.08],[t,e*.88],[t*1.12,e*.9],[t*1.12,e],[t*.9,e]],14,{c:(r,o)=>s(n,o[1]>e*.86?1.15:.55+.6*o[1]/e)}),i.lathe([[t*.9,e*.95],[0,e*.95]],14,{c:se(a0)})},Zn=(i,t,e,n=Ke,s=0,r=0)=>{let o=t/2;i.box([s-o-.025,0,r-o-.025],[s+o+.025,.07,r+o+.025],Ne(n,.92)),i.box([s-o,.07,r-o],[s+o,e-.04,r+o],Ne(n)),i.box([s-o-.02,e-.04,r-o-.02],[s+o+.02,e,r+o+.02],Ne(n,1.05))},zs=(i,t,e,n,s,r,o,l=1,c=0,a=0,h=0)=>i.clay(Ue(i.m,a,t,h,e,0,n)).ball([c+s/2,0,0],s/2,.012,r/2,8,4,se(o,l)),wn=(i,t,e,n,s=1,r=se)=>i.tube(t,e,6,r(n,s),!0),o0=(i,t,e,n,s,r)=>{for(let o of[-1,1])for(let l of[-1,1])i.box([o*t-s,0,l*e-s],[o*t+s,n,l*e+s],r)},Ny={bench(i){let t=i.t,e=.7,n=.23,s=t.gloss?i.gloss():i.clay(),r=t.gloss?Kt:se,o=Ne(t.wood||Ar,1,r),l=t.top||"#1c2a4a";o0(s,e-.07,n-.06,.36,.035,o),s.box([-e,.33,-n],[e,.39,n],o);let c=i.clay();if(c.box([-e+.02,.39,-n+.02],[e-.02,t.plain?.49:.47,n-.02],a=>se(l,a[1]>0?1.25:.7)),t.plain)for(let a of[-1,1])c.box([a*.235-.004,.39,-n+.02],[a*.235+.004,.492,n-.02],se(l,.5));else for(let a=-2;a<=2;a++)c.ball([a*(e-.1)/2,.472,0],.018,.006,.018,6,2,se(l,.55))},slab(i){let t=i.clay();for(let e of[-1,1])t.box([e*.46-.11,0,-.19],[e*.46+.11,.36,.19],Ne(Ke,.9)),t.box([e*.46-.13,0,-.21],[e*.46+.13,.05,.21],Ne(Ke,.85));t.box([-.7,.36,-.23],[.7,.46,.23],Ne(Ke,1.05)),t.box([-.68,.33,-.21],[.68,.36,.21],Ne(Ke,.7))},settee(i){let t=i.t,e=t.top||"#7a2a3a",n=i.clay(),s=.75,r=.27,o=l=>c=>se(e,l*(c[1]>0?1.2:c[2]>0?.95:.7));o0(i.gloss(),s-.07,r-.06,.16,.022,Kt(t.leg||Oo,.9)),n.box([-s,.16,-r],[s,.3,r],o(.8)),n.box([-s+.1,.3,-r+.12],[s-.1,.42,r],o(1)),n.box([-s,.3,-r],[s,.86,-r+.12],o(.95));for(let l of[-1,1])n.box([l*s-(l>0?.1:0),.3,-r+.12],[l*s+(l<0?.1:0),.58,r],o(.9));for(let l of[-1,1])n.ball([l*(s-.05),.58,.06],.055,.04,r-.07,8,4,se(e,1.1));for(let l=-2;l<=2;l++)for(let c of[.56,.72])n.ball([l*.26,c,-r+.122],.016,.016,.006,6,2,se(e,.5))},console(i){let t=i.clay(),e=Ne(Oo);o0(t,.58,.14,.78,.022,e),t.box([-.64,.78,-.19],[.64,.83,.19],e),t.box([-.6,.68,-.16],[.6,.78,.16],Ne(Oo,.8));for(let s of[-1,1])i.gloss().ball([s*.3,.73,.165],.016,.016,.01,6,3,Kt(sn));i.gloss().lathe([[0,.83],[.06,.83],[.11,.93],[.12,1.02],[.07,1.14],[.045,1.2],[.06,1.24],[.045,1.24]],14,{x:-.3,c:(s,r)=>Kt("#2a52b8",.7+.5*(r[1]-.83))});let n=i.clay(Ue(i.m,.32,.83,.01,.25));n.box([-.13,0,-.09],[.13,.035,.09],Ne("#8a2a19")),n.box([-.11,.035,-.08],[.12,.065,.08],Ne("#e6d8b8")),i.gloss().ball([.32,.935,.01],.04,.04,.04,10,6,Kt(sn))},plinths(i){let t=i.clay();Zn(t,.26,.86,Ke,-.45,0),Zn(t,.26,1.06,Ke,0,-.02),Zn(t,.26,.7,Ke,.45,0),i.gloss().ball([-.45,.86+.11,0],.11,.11,.11,14,8,Kt("#26386a",1.1)),i.clay().lathe([[.1,1.06],[.001,1.36]],14,{c:(e,n)=>se("#b23a24",.8+.5*(n[1]-1.06))}),i.gloss(Ue(i.m,.45,.7,0,.6)).box([-.08,0,-.08],[.08,.16,.08],Ne(sn,1,Kt))},bush(i){let t=i.clay(),e=Li(i.seed);Rr(t,.24,.58),[[0,1,0,.36],[.14,.82,.1,.28],[-.13,.86,-.08,.27],[.05,1.24,-.06,.24],[-.08,.7,.14,.22],[.1,.72,-.15,.22]].forEach(([s,r,o,l],c)=>t.ball([s+(e()-.5)*.05,r,o+(e()-.5)*.05],l,l*.92,l,10,6,se(hn[(c+(i.seed&3))%3],.55+.25*(r-.6)+.15*e())))},fern(i){let t=Li(i.seed);Rr(i.clay(),.2,.36,"#e6d8b8");for(let e=0;e<16;e++){let n=e*2.4+t()*.4,s=.15+e%4*.28;zs(i,.36,n,s,.46+t()*.16,.13,hn[e%3],.6+.4*t(),.02)}},palm(i){let t=Li(i.seed);Rr(i.clay(),.22,.42,"#26386a"),wn(i.clay(),[[0,.4,0],[.02,.8,.01],[-.01,1.2,0],[.01,1.5,0]],e=>.04-.012*e,"#6b5a3a",.8);for(let e=0;e<9;e++){let n=e*.7+t()*.3,s=.75-e%3*.38;zs(i,1.5,n,s,.5,.15,hn[e%2],.75+.3*t(),0);let r=Math.cos(n)*Math.cos(s)*.48,o=-Math.sin(n)*Math.cos(s)*.48,l=1.5+Math.sin(s)*.48;zs(i,l,n,s-.85,.42,.13,hn[e%2],.6+.3*t(),-.02,r,o)}},flowers(i){let t=Li(i.seed),e=i.clay();Zn(e,.3,.72,Ke),i.gloss().lathe([[0,.72],[.07,.72],[.1,.8],[.09,.92],[.055,1],[.07,1.04],[.05,1.04]],12,{c:(s,r)=>Kt("#e9ecf2",.8+.5*(r[1]-.72))});let n=["#a8455f","#e6d8b8","#c9781c","#a8455f","#7a3f8c"];for(let s=0;s<6;s++)e.ball([(t()-.5)*.2,1.1+t()*.08,(t()-.5)*.2],.1,.07,.1,8,4,se(hn[s%3],.6+.2*t()));for(let s=0;s<11;s++){let r=s*2.4,o=.05+s%4*.045;e.ball([Math.cos(r)*o,1.2+s%3*.055+t()*.03,Math.sin(r)*o],.055,.045,.055,8,4,se(n[s%n.length],.9+.3*t()))}},topiary(i){let t=i.clay();Rr(t,.22,.4,"#e6d8b8"),wn(t,[[0,.38,0],[0,1.3,0]],.022,"#5a4630",.8),t.ball([0,.78,0],.24,.23,.24,14,8,se(hn[0],.8)),t.ball([0,1.3,0],.17,.165,.17,12,7,se(hn[0],.95))},tree(i){let t=i.t,e=Li(i.seed),n=i.clay();Rr(n,.26,.46,t.pot||Ed),wn(n,[[0,.44,0],[.015,.8,0],[0,1.12,.01]],.028,"#5a4630",.8),[[0,1.42,0,.33],[.13,1.3,.08,.24],[-.12,1.32,-.1,.24],[.02,1.62,-.04,.22]].forEach(([o,l,c,a],h)=>n.ball([o,l,c],a,a*.95,a,12,7,se(hn[h%2],.65+.3*(l-1.2))));let r=i.gloss();for(let o=0;o<9;o++){let l=o*2.4+e(),c=1.22+o%5*.1,a=Math.sqrt(Math.max(.01,.33*.33-(c-1.42)*(c-1.42)))*.98+.01;r.ball([Math.cos(l)*a,c,Math.sin(l)*a],.04,.04,.04,8,5,Kt(t.fruit||"#e07a1c",1.1))}},lamp(i){i.gloss().lathe([[0,0],[.15,0],[.15,.025],[.03,.05],[.016,.1],[.016,1.34]],12,{c:Kt(sn,.9)}),i.flat().lathe([[.2,1.3],[.12,1.62]],16,{c:(e,n)=>Qt(at("#ffe2b0"),n[1]>1.5?1:1.25)}),i.flat().lathe([[.12,1.62],[0,1.62]],16,{c:Qt(at("#ffe2b0"),.9)}),cn(i.light(),0,0,.004,[[0,[.3,.24,.13]],[.5,[.14,.11,.06]],[1.25,[0,0,0]]],18)},urn(i){let t=i.t,e=t.gold?Kt:se,n=t.gold?"#d4a93c":Xl,s=t.gold?i.gloss():i.clay();i.clay().box([-.2,0,-.2],[.2,.34,.2],Ne(t.gold?"#2b2d33":Xl,.9)),s.lathe([[0,.34],[.13,.34],[.13,.38],[.06,.44],[.05,.52],[.17,.62],[.25,.82],[.26,.96],[.2,1.04],[.17,1.1],[.24,1.16],[.24,1.19],[.16,1.19]],16,{c:(r,o)=>e(n,.6+.5*o[1])});for(let r of[-1,1])s.tube([[r*.24,.9,0],[r*.33,.96,0],[r*.33,1.06,0],[r*.2,1.08,0]],.018,6,e(n,.95))},amphora(i){let t=i.t,e=t.gloss?Kt:se,n=t.body||"#b5532a",s=t.band||"#23252b",r=t.gloss?i.gloss():i.clay();for(let l=0;l<3;l++){let c=l*2.094+.5;wn(i.gloss(),[[Math.cos(c)*.2,0,Math.sin(c)*.2],[Math.cos(c)*.12,.34,Math.sin(c)*.12]],.012,Td,.8,Kt)}i.gloss().tube(Array.from({length:13},(l,c)=>[Math.cos(c*Math.PI/6)*.125,.34,Math.sin(c*Math.PI/6)*.125]),.012,6,Kt(Td,.8));let o=[[.01,.2],[.06,.26],[.17,.5],[.22,.72],[.21,.88],[.13,1],[.07,1.06],[.065,1.2],[.1,1.25],[.08,1.25]];r.lathe(o,16,{c:(l,c)=>e(c[1]>.6&&c[1]<.75||c[1]>1.02&&c[1]<1.1?s:n,.65+.45*c[1])});for(let l of[-1,1])r.tube([[l*.075,1.18,0],[l*.19,1.14,0],[l*.21,1,0],[l*.19,.9,0]],.016,6,e(n,1))},stones(i){let t=i.clay();t.box([-.24,0,-.24],[.24,.1,.24],Ne("#2b2d33")),[[0,.3,0,.21,.2,.18,"#8d8a84"],[.02,.62,.01,.16,.13,.15,"#b9b2a4"],[-.01,.84,0,.11,.1,.1,"#6f6c68"],[.01,1,0,.07,.065,.07,"#d8d2c4"]].forEach(([e,n,s,r,o,l,c])=>t.ball([e,n,s],r,o,l,12,8,se(c,.9)))},globe(i){let t=i.clay();for(let e=0;e<3;e++){let n=e*2.094;wn(t,[[Math.cos(n)*.25,0,Math.sin(n)*.25],[Math.cos(n)*.05,.6,Math.sin(n)*.05]],.02,Oo)}t.lathe([[.07,.58],[.07,.64],[.02,.66],[.02,.74]],10,{c:se(Oo)}),i.gloss(Ue(i.m,0,1,0,0,0,.4)).lathe(Array.from({length:13},(e,n)=>{let s=-Math.PI/2+n*Math.PI/12;return[Math.cos(s)*.25+1e-4,Math.sin(s)*.25]}),20,{c:(e,n,s)=>Kt(Math.sin(s*3+n[1]*9)+Math.sin(s*5-n[1]*14+1)>.55?"#7a8a4a":"#2f5a86",.9)}),i.gloss(Ue(i.m,0,1,0,0,0,.4)).tube(Array.from({length:13},(e,n)=>{let s=-Math.PI/2+n*Math.PI/12;return[Math.cos(s)*.285,Math.sin(s)*.285,0]}),.012,6,Kt(sn))},bust(i){let t=i.t,e=t.stone||Ke,n=i.clay();Zn(n,.32,1,t.base||"#d8d2c4");let s=t.stone?Kt:se,r=t.stone?i.gloss():n;r.lathe([[.1,1],[.1,1.04],[.07,1.07]],12,{c:s(e,.85)}),r.ball([0,1.16,0],.19,.11,.11,14,7,s(e,.95)),r.lathe([[.055,1.2],[.05,1.32]],10,{c:s(e,.9)}),r.ball([0,1.41,.01],.085,.11,.095,14,9,s(e,1.05)),r.ball([0,1.44,-.015],.09,.095,.095,12,6,s(e,.9),.1,1),r.ball([0,1.4,.098],.014,.03,.02,6,4,s(e,1.05))},ring(i){Zn(i.clay(),.3,.66,"#2b2d33");let t=Array.from({length:25},(e,n)=>{let s=n*Math.PI/12;return[Math.cos(s)*.27,1+Math.sin(s)*.27,0]});i.gloss(Ue(i.m,0,0,0,.6)).tube(t,e=>.05+.018*Math.sin(e*Math.PI*2),10,e=>Kt("#8a5a2a",.9+.3*Math.sin(e*Math.PI)))},bigpalm(i){let t=i.clay();t.lathe([[0,0],[.5,0],[.52,.06],[.58,.56],[.62,.58],[.62,.66],[.54,.66]],20,{c:vi(Xl,.66)}),t.lathe([[.54,.62],[0,.62]],20,{c:se(a0)});let e=Li(i.seed);wn(t,[[0,.6,0],[.04,1.3,.02],[-.02,2,0],[.02,2.6,0]],n=>.075-.025*n,"#6b5a3a",.8);for(let n=0;n<14;n++){let s=n*.9+e()*.3,r=.8-n%4*.33;zs(i,2.6,s,r,.85,.24,hn[n%2],.75+.3*e(),0);let o=Math.cos(s)*Math.cos(r)*.82,l=-Math.sin(s)*Math.cos(r)*.82,c=2.6+Math.sin(r)*.82;zs(i,c,s,r-.8,.7,.2,hn[n%2],.6+.3*e(),-.03,o,l)}for(let n=0;n<9;n++)zs(i,.64,n*.7,.25+n%3*.2,.42,.14,hn[(n+1)%3],.6+.3*e(),.1)},armillary(i){i.clay().lathe([[0,0],[.5,0],[.5,.08],[.4,.12],[.36,.7],[.44,.76],[.44,.84],[0,.84]],20,{c:vi(Ke,.84)}),i.gloss().lathe([[.1,.84],[.04,.9],[.025,1.05]],10,{c:Kt(sn,.9)});let e=(n,s=24)=>Array.from({length:s+1},(r,o)=>{let l=o*Math.PI*2/s;return[Math.cos(l)*n,Math.sin(l)*n,0]});[[0,0,0,.5],[Math.PI/2,0,0,.5],[0,Math.PI/2,0,.5],[.5,.4,.41,.43],[1.3,.4,.41,.36]].forEach(([n,s,r,o])=>i.gloss(Ue(i.m,0,1.6,0,n,s,r)).tube(e(o),.016,6,Kt(sn))),i.gloss(Ue(i.m,0,1.6,0,0,0,.41)).tube([[0,-.6,0],[0,.6,0]],.01,6,Kt(sn,.9),!0),i.gloss().ball([0,1.6,0],.11,.11,.11,14,8,Kt("#2a52b8"))},fountain(i){let t=i.clay();t.lathe([[0,0],[1.12,0],[1.15,.05],[1.15,.36],[1.19,.4],[1.19,.47],[1.02,.47],[1,.3]],32,{c:vi(Ke,.47)}),i.gloss().lathe([[1,.38],[0,.38]],32,{c:(e,n)=>Kt("#2f6f8f",n[0]>.5?.75:1)}),t.lathe([[.2,.3],[.2,.44],[.13,.5],[.1,.9],[.14,.98],[.34,1.08],[.56,1.2],[.58,1.25],[.5,1.25],[.46,1.19]],24,{c:vi(Ke,1.25)}),i.gloss().lathe([[.46,1.21],[0,1.21]],24,{c:Kt("#2f6f8f",1.05)}),t.lathe([[.07,1.19],[.05,1.5],[.09,1.54],[.09,1.58],[.001,1.72]],12,{c:vi(Ke,1.7,1.05)});for(let e=0;e<4;e++){let n=e*Math.PI/2+.4;i.gloss().tube([[Math.cos(n)*.5,1.2,Math.sin(n)*.5],[Math.cos(n)*.62,.95,Math.sin(n)*.62],[Math.cos(n)*.68,.4,Math.sin(n)*.68]],s=>.012+.01*s,5,Kt("#9fc4d8",1.1))}},marbleurn(i){let t=i.clay(),e=vi(Ke,2);Zn(t,.85,.24),t.lathe([[.35,.24],[.36,.29],[.31,.36],[.27,.4],[.25,.99],[.28,1.05],[.35,1.1],[.35,1.17]],24,{c:e});for(let n=0;n<16;n++){let s=n*Math.PI/8,r=Math.cos(s),o=Math.sin(s);t.tube([[r*.271,.42,o*.271],[r*.252,.99,o*.252]],.014,5,se("#bdb8ac",.88))}t.lathe([[0,1.17],[.18,1.17],[.19,1.25],[.13,1.31],[.25,1.4],[.34,1.56],[.31,1.69],[.21,1.79],[.19,1.88],[.24,1.94],[.19,1.94],[.17,1.89],[0,1.87]],24,{c:e});for(let n of[-1,1])t.tube([[n*.2,1.83,0],[n*.38,1.85,0],[n*.44,1.75,0],[n*.39,1.58,0],[n*.3,1.54,0]],.037,8,se(Ke,1.02))},orrery(i){let t=i.clay(),e=i.gloss(),n=1.36;t.lathe([[0,0],[.57,0],[.57,.09],[.47,.14],[.37,.21],[.32,.95],[.4,1.02],[.47,1.06],[.47,1.12],[0,1.12]],24,{c:vi("#30323a",1.12,1.3)}),e.lathe([[0,1.12],[.41,1.12],[.41,1.16],[.12,1.16],[.05,1.19],[.05,n]],20,{c:Kt(sn)}),e.ball([0,n+.12,0],.16,.16,.16,20,12,Kt("#e8b745"));let s=[[.34,.1,-.9,.047,"#be6a42"],[.53,-.08,1.2,.062,"#3d8194"],[.71,.15,2.9,.074,"#df9673"],[.85,-.22,.36,.092,"#e5bd6f"]];for(let[r,o,l,c,a]of s){let h=i.gloss(Ue(i.m,0,n,0,0,o)),f=u=>[r*Math.cos(u),0,r*Math.sin(u)];h.tube(Array.from({length:33},(u,d)=>f(d*Math.PI/16)),.012,5,Kt(sn)),h.tube([[0,0,0],f(l)],.015,6,Kt("#b58736"),!0),h.ball(f(l),c,c,c,12,6,Kt(a,1.1))}},crystalobelisk(i){Zn(i.clay(),1.05,.5,"#262c39"),i.gloss().lathe([[.4,.5],[.4,.548],[.34,.57],[0,.57]],24,{c:Kt("#9f8b71")});let t=[[0,0,.29,2.38],[-.29,.14,.13,1.49],[.28,-.13,.14,1.7]],e=["#8c9cd9","#a4dce8","#c7edeb","#74a5c5","#aec4f1","#7ca492"];for(let[n,s,r,o]of t){let l=i.gloss(),c=.57,a=o-.34,h=(f,u)=>[n+r*Math.cos(f*Math.PI/3),u,s+r*Math.sin(f*Math.PI/3)];for(let f=0;f<6;f++){let u=(f+.5)*Math.PI/3,d=[Math.cos(u),0,Math.sin(u)],p=Kt(e[f],1.12),y=Kt(e[(f+3)%e.length],.72);l.quad(h(f,c),h(f+1,c),h(f+1,a),h(f,a),{c:[y,y,p,p],face:d}),l.tri(h(f,a),h(f+1,a),[n+r*.12,o,s],{c:Kt(e[(f+1)%e.length],1.18),face:d})}}},easel(i){let t=i.clay(),e=se(Ar,.9);wn(t,[[-.26,0,.14],[-.03,1.72,-.04]],.02,Ar,.9),wn(t,[[.26,0,.14],[.03,1.72,-.04]],.02,Ar,.9),wn(t,[[0,0,-.26],[0,1.72,-.04]],.02,Ar,.8);let n=i.clay(Ue(i.m,0,.72,.1,0,-.13));n.box([-.3,-.03,-.01],[.3,0,.07],()=>e),n.box([-.27,0,0],[.27,.7,.03],r=>se("#efe7d2",r[2]>0?1.1:.6));let s=i.flat(Ue(i.m,0,.72,.1,0,-.13));[[-.12,.45,.1,"#2a52b8"],[.07,.38,.13,"#b23a24"],[-.02,.2,.09,"#e8b832"],[.13,.55,.06,"#3f8f5a"]].forEach(([r,o,l,c])=>s.ball([r,o,.031],l,l*.8,.002,12,3,Qt(at(c),.9)))},bonsai(i){let t=i.clay();Zn(t,.3,.7,"#3a2a22"),t.box([-.2,.7,-.13],[.2,.74,.13],Ne("#1c2a4a",.8)),t.box([-.18,.74,-.11],[.18,.83,.11],Ne("#26386a")),t.box([-.16,.825,-.09],[.16,.835,.09],()=>se(a0)),wn(t,[[-.04,.83,0],[-.08,.98,.02],[.03,1.1,-.02],[.1,1.22,.02],[.04,1.34,0]],e=>.035-.02*e,"#4a3626",.8),wn(t,[[0,1.06,0],[-.16,1.14,.04]],.014,"#4a3626",.8),[[.05,1.38,0,.19,.07],[-.2,1.17,.05,.14,.055],[.2,1.22,.02,.13,.05],[0,1.47,-.02,.11,.05]].forEach(([e,n,s,r,o],l)=>t.ball([e,n,s],r,o,r*.85,12,6,se(hn[l%2],.85)))},column(i){let t=i.clay();t.box([-.24,0,-.24],[.24,.09,.24],Ne(Ke,.9)),t.lathe([[.22,.09],[.24,.13],[.2,.18],[.21,.21],[.17,.25]],16,{c:vi(Ke,.3,1.1)}),t.lathe([[.165,.25],[.15,1.05],[.15,1.24]],16,{c:(e,n,s)=>se(Ke,(.7+.35*n[1])*(Math.cos(s*16)>.2?1:.8))}),t.lathe([[.15,1.24],[.08,1.3],[0,1.26]],16,{c:se(Ke,.8)}),i.clay(Ue(i.m,.16,.13,.2,.5,0,1.4)).lathe([[0,0],[.13,0],[.13,.22],[0,.22]],12,{c:(e,n,s)=>se(Ke,Math.cos(s*16)>.2?.9:.72)})},lilies(i){let t=i.clay();t.lathe([[0,0],[.16,0],[.16,.05],[.08,.1],[.07,.4],[.2,.5],[.36,.6],[.37,.64],[.32,.64],[.3,.6]],20,{c:vi(Xl,.64)}),i.gloss().lathe([[.3,.61],[0,.61]],20,{c:Kt("#3f7a7a")}),[[.12,.08,.1],[-.13,.02,.09],[0,-.15,.1],[-.02,.14,.07],[.17,-.1,.06]].forEach(([e,n,s])=>t.lathe([[s,.618],[0,.622]],10,{x:e,z:n,a0:.5,a1:Math.PI*2-.1,c:se(hn[1],.9)})),[[.12,.08],[-.13,.02],[0,-.15]].forEach(([e,n],s)=>{t.ball([e,.645,n],.045,.03,.045,8,4,se(s===1?"#f2e6cc":"#d98aa0",1.1)),t.ball([e,.665,n],.018,.018,.018,6,3,se("#e8b832",1.1))})},postercol(i){let t=i.clay(),e=["#b23a24","#e6d8b8","#26386a","#e8b832","#3f6b5a","#e6d8b8","#7a3f8c","#c9781c"];t.lathe([[0,0],[.3,0],[.3,.2],[.27,.24]],18,{c:vi("#1f3d33",.24,1.2)}),t.lathe([[.265,.24],[.265,1.5]],24,{c:(n,s,r)=>{let o=Math.floor(r/(Math.PI*2)*8+.001)%8,l=r/(Math.PI*2)*8%1;return se(l<.08||l>.92?"#1f3d33":e[o],.9)}});for(let n=0;n<4;n++)t.lathe([[.267,.86-.012],[.267,.86+.012]],24,{c:se("#1f3d33",.9)});t.lathe([[.265,1.5],[.31,1.53],[.31,1.58],[.24,1.64],[.12,1.8],[.03,1.86],[.03,1.94],[.001,1.98]],18,{c:vi("#1f3d33",1.98,.9)})},sunflowers(i){let t=Li(i.seed),e=i.clay();Zn(e,.3,.7,"#e6d8b8"),e.lathe([[0,.7],[.08,.7],[.13,.8],[.13,.92],[.09,1],[.1,1.03],[.08,1.03]],14,{c:(n,s)=>se(s[1]<.86?"#c9781c":"#e8c060",.95)});for(let n=0;n<7;n++){let s=n*.9+t()*.3,r=.1+n%3*.06,o=1.22+n%4*.1,l=Math.cos(s)*r,c=Math.sin(s)*r;wn(e,[[l*.3,1,c*.3],[l,o,c]],.008,hn[0],.7);let a=Ue(i.m,l,o,c,-s+Math.PI/2,-.5-t()*.4);i.clay(a).ball([0,0,0],.095,.095,.012,12,4,se(n%3?"#e8b832":"#d99a1c",1.1)),i.clay(a).ball([0,0,.012],.045,.045,.02,8,4,se("#4a2f1e"))}for(let n=0;n<4;n++)zs(i,1.08,n*1.6+.4,.2,.2,.1,hn[0],.8,.04)},spheres(i){i.clay().box([-.3,0,-.3],[.3,.08,.3],Ne("#23252b"));let t=i.gloss();[[-.06,.3,-.04,.22],[.16,.2,.14,.12],[-.16,.16,.17,.08],[.06,.62,-.02,.11],[.2,.13,-.16,.05]].forEach(([e,n,s,r],o)=>t.ball([e,n,s],r,r,r,16,10,Kt(o===3?"#e8c060":"#d4a93c",1.05)))},books(i){let t=Li(i.seed),e=["#8a2a19","#26386a","#3f6b5a","#c9781c","#7a3f8c","#1c2a4a","#b23a24","#e6d8b8"],n=0;for(let s=0;s<9;s++){let r=.07+t()*.05,o=.2-s*.008+t()*.03,l=.15-s*.004+t()*.02,c=i.clay(Ue(i.m,(t()-.5)*.04,n,(t()-.5)*.04,(t()-.5)*.9));c.box([-o,0,-l],[o,r,l],Ne(e[s%e.length])),c.box([-o+.012,.012,-l+.01],[o+.004,r-.012,l+.004],Ne("#efe7d2",.9)),n+=r}i.gloss().lathe([[0,n],[.05,n],[.03,n+.02],[.012,n+.05],[.012,n+.13],[.03,n+.15],[.03,n+.17]],10,{c:Kt(sn)}),i.flat().ball([0,n+.21,0],.014,.035,.014,6,4,Qt(at("#ffd98a"),1.3))},planet(i){i.gloss().lathe([[0,0],[.2,0],[.2,.03],[.04,.07],[.02,.14],[.02,.92],[.05,.96]],12,{c:Kt(sn,.9)});let t=["#c9a36a","#e0c08a","#b5834a","#e6d0a0","#c9a36a","#a87a48","#e0c08a"],e=Ue(i.m,0,1.2,0,.4,.42);i.clay(e).lathe(Array.from({length:15},(s,r)=>{let o=-Math.PI/2+r*Math.PI/14;return[Math.cos(o)*.23+1e-4,Math.sin(o)*.23]}),20,{c:s=>se(t[Math.floor(s/2)%t.length],.95)});let n=i.clay(e);n.lathe([[.3,.004],[.44,.004]],28,{c:s=>se(s?"#d8c8a0":"#a89878",.9)}),n.lathe([[.3,-.004],[.44,-.004]],28,{flip:!0,c:se("#a89878",.7)})},branch(i){let t=Li(i.seed);Zn(i.clay(),.3,.6,"#efe7d2"),i.gloss().lathe([[0,.6],[.09,.6],[.14,.72],[.12,.9],[.05,1.04],[.04,1.14],[.055,1.16],[.04,1.16]],14,{c:Kt("#17181c",1.4)});let e=i.clay(),n=i.gloss();for(let s=0;s<4;s++){let r=s*1.7+t(),o=Math.cos(r),l=Math.sin(r),c=[o*.06,1.42,l*.06],a=[o*.2,1.68+t()*.1,l*.2],h=[o*.3+(t()-.5)*.1,1.95+t()*.12,l*.3];wn(e,[[0,1.12,0],c,a,h],u=>.012-.007*u,"#2a211b",.8);let f=[a[0]-l*.14,a[1]+.16,a[2]+o*.14];wn(e,[a,f],.005,"#2a211b",.8);for(let u of[h,f,[(a[0]+h[0])/2,(a[1]+h[1])/2,(a[2]+h[2])/2]])for(let d=0;d<2;d++)n.ball([u[0]+(t()-.5)*.04,u[1]+(t()-.5)*.04,u[2]+(t()-.5)*.04],.017,.017,.017,6,4,Kt("#b2241c",1.1))}},monstera(i){let t=Li(i.seed),e=i.clay();Rr(e,.25,.44,"#efe7d2");for(let n=0;n<8;n++){let s=n*.85+t()*.3,r=.16+n%3*.1,o=.85+n%4*.2+t()*.08,l=Math.cos(s)*r,c=-Math.sin(s)*r;wn(e,[[l*.2,.42,c*.2],[l*.7,o*.7+.1,c*.7],[l,o,c]],.011,hn[0],.7);let a=Ue(i.m,l,o,c,s,.3*(t()-.5),.1+t()*.3);i.clay(a).ball([.19,0,0],.23,.012,.19,10,4,se(hn[n%2],.7+.35*t())),i.clay(a).tube([[0,.012,0],[.4,.012,0]],.006,4,se(hn[2],.9))}},candles(i){let t=i.gloss();t.lathe([[0,0],[.2,0],[.2,.03],[.09,.07],[.03,.12],[.022,.5],[.05,.55],[.022,.6],[.022,1.15],[.045,1.2],[.02,1.25],[.02,1.36],[.05,1.38],[.05,1.4]],12,{c:(n,s)=>Kt(sn,.7+.3*s[1])});let e=(n,s,r)=>{t.lathe([[.016,r-.04],[.045,r],[.045,r+.015]],10,{x:n,z:s,c:Kt(sn)}),i.clay().lathe([[.02,r],[.02,r+.2],[0,r+.2]],8,{x:n,z:s,c:se("#efe7d2",1.05)}),i.flat().ball([n,r+.245,s],.013,.036,.013,6,4,Qt(at("#ffd98a"),1.35))};e(0,0,1.4);for(let n=0;n<4;n++){let s=n*Math.PI/2+.3,r=Math.cos(s),o=Math.sin(s);t.tube([[0,1.1,0],[r*.12,1.04,o*.12],[r*.22,1.1,o*.22],[r*.24,1.24,o*.24]],.012,6,Kt(sn)),e(r*.24,o*.24,1.27)}cn(i.light(),0,0,.004,[[0,[.2,.15,.07]],[.5,[.1,.07,.03]],[1,[0,0,0]]],18)},blocks(i){i.clay(Ue(i.m,0,0,0,.3)).box([-.22,0,-.22],[.22,.44,.22],Ne("#b23a24",1.05)),i.clay(Ue(i.m,.03,.44,-.02,-.25)).box([-.16,0,-.16],[.16,.32,.16],Ne("#e8b832",1.05)),i.clay(Ue(i.m,-.03,.76,.02,.7)).box([-.11,0,-.11],[.11,.22,.11],Ne("#2a52b8",1.05)),i.clay(Ue(i.m,.02,.98,0,.1)).box([-.2,0,-.03],[.2,.025,.03],Ne("#17181c")),i.clay(Ue(i.m,0,1.005,0,.5)).box([-.06,0,-.06],[.06,.12,.06],Ne("#efe7d2",1.05))},mobile(i){let t=i.gloss(),e=Kt("#17181c",1.3);for(let s=0;s<3;s++){let r=s*2.094+.3;t.tube([[Math.cos(r)*.26,0,Math.sin(r)*.26],[Math.cos(r)*.05,.6,Math.sin(r)*.05],[0,1.1,0]],.014,6,e,!0)}t.tube([[0,1.1,0],[.02,1.5,0],[-.1,1.86,.02]],.01,6,e);let n=(s,r)=>{t.tube(s,.006,5,e);for(let[o,l,c,a,h,f]of r){let u=i.clay(Ue(i.m,o,l,c,f,0,.25));u.lathe([[0,.004],[a,.004]],12,{flip:!0,c:se(h,1.05)}),u.lathe([[0,-.004],[a,-.004]],12,{c:se(h,.6)})}};n([[-.1,1.86,.02],[.12,1.92,-.1],[.3,1.8,-.22]],[[.3,1.79,-.22,.1,"#b23a24",.3]]),n([[-.1,1.86,.02],[-.24,1.8,.14],[-.32,1.62,.2]],[[-.32,1.61,.2,.075,"#e8b832",1.2]]),n([[-.24,1.8,.14],[-.1,1.66,.26],[.06,1.5,.3]],[[.06,1.49,.3,.06,"#2a52b8",2],[-.1,1.65,.26,.04,"#17181c",.8]])},camera(i){let t=i.clay();for(let s=0;s<3;s++){let r=s*2.094+Math.PI/2;wn(t,[[Math.cos(r)*.3,0,Math.sin(r)*.3],[Math.cos(r)*.03,1.18,Math.sin(r)*.03]],.018,Ar,.9)}i.gloss().lathe([[.06,1.16],[.06,1.22]],10,{c:Kt(sn,.9)});let e=i.clay(Ue(i.m,0,1.22,0,.5));e.box([-.09,0,-.16],[.09,.26,.16],Ne("#23252b",1.3)),e.box([-.095,.02,-.165],[.095,.035,.165],Ne("#4a2f1e")),e.box([-.095,.225,-.165],[.095,.24,.165],Ne("#4a2f1e"));let n=i.gloss(Ue(i.m,0,1.22,0,.5,Math.PI/2));n.lathe([[.05,.16],[.05,.25],[.062,.25],[.062,.27],[.04,.27]],12,{y:0,z:-.13,c:Kt(sn)}),n.lathe([[.04,.262],[0,.262]],12,{z:-.13,c:Kt("#1c2a4a",1.2)});for(let[s,r]of[[-.09,.36],[.1,.36]])i.clay(Ue(i.m,0,1.22,0,.5,0,Math.PI/2)).lathe([[0,-.02],[.105,-.02],[.105,.02],[0,.02]],14,{x:r,y:0,z:s,c:se("#23252b",1.4)});i.gloss(Ue(i.m,0,1.22,0,.5)).tube([[.09,.12,.05],[.14,.12,.05],[.14,.06,.05]],.008,5,Kt(sn))},obelisk(i){let t=i.clay(),e=Math.PI/4;t.box([-.24,0,-.24],[.24,.14,.24],Ne("#c9a36a",.85)),t.lathe([[.235,.14],[.13,1.62]],4,{a0:e,a1:e+Math.PI*2,c:(n,s,r)=>se("#d8b47a",(.7+.25*s[1])*(Math.cos(r-1.2)>0?1.1:.8))}),i.gloss().lathe([[.13,1.62],[.001,1.84]],4,{a0:e,a1:e+Math.PI*2,c:Kt("#d4a93c",1.1)});for(let n=0;n<4;n++)i.flat(Ue(i.m,0,0,0,n*Math.PI/2)).box([-.02,.5+n*.07,.164-(.5+n*.07)*.05],[.02,.9+n*.05,.166-(.5+n*.07)*.05],()=>Qt(at("#8a6a3a"),.9))},goldensun(i){Zn(i.clay(),.46,.58,"#282831");let t=i.gloss(),e=1.04;t.lathe([[.1,.58],[.1,.62],[.032,.67],[.032,e]],12,{c:Kt(sn)});let n=(s,r,o)=>[Math.cos(s)*r,e+Math.sin(s)*r,o];for(let s=0;s<14;s++){let r=s*Math.PI/7,o=n(r-.15,.17,0),l=n(r+.15,.17,0),c=n(r,s%2?.3:.37,0),a=n(r,.22,.038),h=[0,0,1],f=[0,0,-1];t.tri(o,c,a,{c:Kt("#ffe48b"),face:h}),t.tri(a,c,l,{c:Kt("#b67c22"),face:h}),t.tri(o,l,c,{c:Kt("#d5a542"),face:f})}t.ball([0,e,0],.192,.192,.058,28,12,Kt("#d6a33c")),t.tube(Array.from({length:33},(s,r)=>n(r*Math.PI/16,.15,.041)),.007,6,Kt("#ffe48b"))},diamond(i){Zn(i.clay(),.49,.65,"#3b4252");let t=i.gloss();t.lathe([[.13,.65],[.145,.68],[.13,.71],[.058,.78]],16,{c:Kt("#abb5c9")});let e=["#b4e3fb","#6d9bc7","#e2f7fe","#91bade","#d3e9fe","#80c8e2","#f2fbff","#9ab8de"],n=(s,r,o)=>[Math.cos(s*Math.PI/4)*r,o,Math.sin(s*Math.PI/4)*r];for(let s=0;s<e.length;s++){let r=(s+.5)*Math.PI/4,o=[Math.cos(r),0,Math.sin(r)],l=n(s,.36,1.22),c=n(s+1,.36,1.22),a=n(s+.5,.22,1.49),h=n(s-.5,.22,1.49),f=e[s],u=e[(s+3)%e.length];t.tri([0,.78,0],l,c,{c:Kt(f,.88),face:o}),t.tri(l,c,a,{c:Kt(u),face:o}),t.tri(h,l,a,{c:Kt(f),face:o}),t.tri(h,a,[0,1.49,0],{c:Kt("#daedff",.87),face:xe})}}},ky={bench:[.84,.39],slab:[.84,.39],settee:[.9,.42],console:[.76,.3],plinths:[.75,.28],bigpalm:[.9,.9],armillary:[.78,.78],fountain:[1.45,1.45],marbleurn:[.76,.76],orrery:[.79,.79],crystalobelisk:[.85,.85]};function ql(i,t,e,n=1,s=!0,r){let o=Ny[e.m];if(!o&&e.m!=="guest")return;if(s){let[a,h]=ky[e.m]||(e.m==="guest"&&e.w?[e.w/2+.12,e.out]:[.42,.42]);cn(i.geo("shade",t),0,0,.003,[[0,qn("#3b2a1c",.55)],[1,[1,1,1]]],14,a,h)}if(e.m==="guest")return r0(i,e.scale?Ue(t,0,0,0,0,0,0,e.scale):t,e.guest,r);let l=a=>h=>{let f=h||t,u=new Proxy({},{get:(d,p)=>p==="m"?f:(...y)=>{let g=i.geo(a,f),m=g[p](...y);return m===g?u:m}});return u},c={m:t,t:e.t||{},seed:n,clay:l("clay"),gloss:l("gloss"),flat:l("flat"),light:l("light")};o(c)}var Yl=(i,t,e,n=0)=>(i?i.clone():new Bt).multiply(new Bt().makeRotationY(n).setPosition(t,0,e)),Uy={runner(i,t,e,n){let s=Math.min(e-Math.abs(i),n-Math.abs(t));if(s<.05)return"c";if(s<.17)return"b";if(s<.21)return"c";let r=Math.abs(((i/.36+.5)%1+1)%1-.5),o=Math.abs(((t/.36+.5)%1+1)%1-.5);return r+o<.17?"b":"a"},kilim(i,t,e,n){if(Math.min(e-Math.abs(i),n-Math.abs(t))<.06)return"c";let r=Math.abs((i/.5%1+1)%1-.5)*2,o=Math.floor((t+n+.2*r)/.26);return["a","b","c","b","d","b","e","b"][(o%8+8)%8]},persian(i,t,e,n){let s=Math.abs(i),r=Math.abs(t),o=Math.min(e-s,n-r);if(o<.05)return"d";if(o<.3){let f=Math.abs(((i+t)/.24%1+1)%1-.5),u=Math.abs(((i-t)/.24%1+1)%1-.5);return f<.13&&u<.13?"b":"c"}if(o<.35)return"d";let l=s/(e*.62)+r/(n*.52);if(l<.3)return"b";if(l<.5)return"c";if(l<.68)return"d";if(l<.76)return"b";let c=(e-.35-s)/(e*.5)+(n-.35-r)/(n*.34);if(c<.45)return"c";if(c<.54)return"d";let a=Math.abs(((i/.3+.5)%1+1)%1-.5),h=Math.abs(((t/.3+.5)%1+1)%1-.5);return a+h<.12?"d":"a"}},Ad=(i,t)=>i.m==="guest"?[.435,1.2]:i.m==="runner"?[.62,ke((t-3.4)/2,1.2,2.7)]:[1.05,ke((t-3.6)/2,1.2,1.95)];function Rd(i,t,e,n,s,r,o,l=.004,c=.82){if(e.m==="guest")return r0(i,Ue(t||new Bt,n,l,s),e.guest);let a=Uy[e.m];if(!a)return;let h=i.geo("rug",t),f=.04,u={};for(let y of Object.keys(e.t||{}))u[y]=Qt(at(e.t[y]),c);let d=Math.round(2*r/f),p=Math.round(2*o/f);for(let y=0;y<p;y++){let g=-o+y*f,m=g+f/2,_=0,M=a(-r+f/2,m,r,o);for(let v=1;v<=d;v++){let T=v<d?a(-r+(v+.5)*f,m,r,o):null;if(T===M)continue;let S=-r+_*f,x=-r+v*f;h.quad([n+S,l,s+g+f],[n+x,l,s+g+f],[n+x,l,s+g],[n+S,l,s+g],{c:u[M]||[1,1,1],face:xe}),_=v,M=T}}for(let y of[-1,1])h.quad([n-r,l-.001,s+y*o+(y>0?.07:0)],[n+r,l-.001,s+y*o+(y>0?.07:0)],[n+r,l-.001,s+y*o-(y<0?.07:0)],[n-r,l-.001,s+y*o-(y<0?.07:0)],{c:Qt(at("#e6d8b8"),.7),face:xe})}var Cd=.8,Fo=.05,Gs={hw:1.1,end:1.5,up:.2},Id=at("#3b2a1c"),Mi={w:.4,h:.4*128/384,y:1.22,gap:.14},Oy=ft.titleW*480/640,Zl=(i,t,e)=>i.map((n,s)=>Qt(at(n),t[s]*e)),Fy=[{bucket:"clay",profile:[[0,.012],[0,.03],[.012,.034],[.048,.034],[.06,.028],[.06,0]],cols:Zl(["#2b241f","#2b241f","#2b241f","#2b241f","#2b241f"],[.7,1.2,1,.9,.6],Un)},{bucket:"clay",profile:[[0,.012],[0,.026],[.014,.04],[.036,.046],[.07,.04],[.084,.03],[.092,.022],[.092,0]],cols:Zl(["#5a3a20","#7d5230","#6b4426","#7d5230","#6b4426","#5a3a20","#5a3a20"],[.6,1.12,1,1.05,.92,.8,.6],Un)},{bucket:"gloss",profile:[[0,.012],[0,.024],[.012,.034],[.03,.03],[.045,.05],[.075,.058],[.095,.046],[.105,.03],[.105,0]],cols:Zl(["#aeb3bb","#e3e5e8","#aeb3bb","#c9ccd2","#e3e5e8","#c9ccd2","#aeb3bb","#aeb3bb"],[.6,1.1,.8,1,1.08,.95,.85,.6],Je)},{bucket:"gloss",profile:[[0,.012],[0,.03],[.016,.044],[.034,.038],[.05,.066],[.082,.078],[.104,.066],[.118,.046],[.128,.03],[.128,0]],cols:Zl(["#b8872a","#f0c95a","#b8872a","#d9a938","#f0c95a","#d9a938","#d9a938","#b8872a","#b8872a"],[.6,1.1,.78,1,1.1,1,.9,.8,.6],Je)}];function l0(i,t,e,n,s,r,o=5){let[l,c,a,h]=e,[f,u,d,p]=n,y=[[a,h,d,p],[l,h,f,p],[l,c,f,u],[a,c,d,u]],g=s.map(([m,_])=>{let M=[];return y.forEach(([v,T,S,x],b)=>{for(let w=0;w<=o;w++){let A=(b+w/o)*Math.PI/2,L=v+Math.cos(A)*m*S,P=T+Math.sin(A)*m*x;M.push({p:[L,P,t],c:r(_,ke((P-c)/(h-c),0,1))})}}),M.push(M[0]),M});i.net(g,{face:[0,0,1]})}function Pd(i,t,e,n,s,r){let o=(h,f)=>[h,t,-f],l=[0,-1,0],c=[s,s,r,r],a=(...h)=>i.quad(...h,{c,face:l,uv:h.map(([f,,u])=>[f/Pe,-u/Pe])});a(o(e[0],e[1]),o(e[2],e[1]),o(n[2],n[1]),o(n[0],n[1])),a(o(e[2],e[1]),o(e[2],e[3]),o(n[2],n[3]),o(n[2],n[1])),a(o(e[2],e[3]),o(e[0],e[3]),o(n[0],n[3]),o(n[2],n[3])),a(o(e[0],e[3]),o(e[0],e[1]),o(n[0],n[1]),o(n[0],n[3]))}function By(i,t,e,n,s){let r=(y,g)=>[y,t,-g],o=[0,-1,0],[l,c,a,h]=e,[f,u,d,p]=n;for(let[y,g,m,_]of[[l,c,f,h],[d,c,a,h],[f,c,d,u],[f,p,d,h]]){let M=Math.max(1,Math.round((m-y)/.72)),v=Math.max(1,Math.round((_-g)/.72));i.quad(r(y,g),r(m,g),r(m,_),r(y,_),{c:s,face:o,uv:[[0,0],[M,0],[M,v],[0,v]]})}}function zy(i,[t,e,n,s],r,o){let l=[0];if(o!=="E"){let h=r.items.filter(f=>f.wall===o).map(f=>{let u=f.d?Mi.gap+Mi.w:0;return[f.along-f.ow/2-(o==="R"?u:0),f.along+f.ow/2+(o==="L"?u:0)]});o==="R"&&h.push([r.title.along-r.title.w/2,r.title.along+r.title.w/2]),h.sort((f,u)=>f[0]-u[0]);for(let f=1;f<h.length;f++)l.push((h[f-1][1]+h[f][0])/2)}l.push(n);let c=[[0,0],[.016,.016],[.026,.018],[.035,.011],[.052,.028],[.08,.028],[.096,0]],a=["#391d13","#b97443","#4b2415","#96512c","#63321e","#361d14"].map(at);for(let h=1;h<l.length;h++){let f=(l[h-1]+l[h])/2,u=l[h]-l[h-1]-.32,d=(p,y)=>i.frame([t[0]+f*e[0],(p+y)/2,t[2]+f*e[2]],e,xe,s,u,y-p,c,g=>a[g]);d(.29,.38),d(.59,ft.rail-.22)}}function Ld(i,t,e,n){let{r0:s}=i,{r1:r,L:o,hw:l,psi:c}=t,a=Gl(c),h=Er[t.fin],f=h?t.fin:"wall",u=at(h?.color||t.color),d=(C,R)=>h?[C/h.w,R/h.h]:[C/Pe,R/Pe],p=h&&f!=="marble"?1.1:1,y=C=>Ki([[0,.52],[.5,.7],[1.4,.93],[2.2,1],[3.6,.96],[ft.rail,.84]],C),g=(C,R)=>1-.16*te(1-Math.min(C,R-C)/.9),m=t.fin==="limewash",_=m?ii(0,ft.rail,.24):[0,.5,1.4,2.2,3.6,ft.rail],M={L:[[-l,0,-s],[0,0,-1],o,[1,0,0]],R:[[l,0,-s],[0,0,-1],o,[-1,0,0]],E:[[-l,0,-r],[1,0,0],2*l,[0,0,1]],D:[[-l,0,-s],[1,0,0],2*l,[0,0,-1]]};for(let C of["L","R","E"]){let[R,z,U,V]=M[C],Z=(W,tt)=>{let ht=y(tt)*g(W,U);if(!m)return pt(u,ht*p);let ct=.5+.22*Math.sin(W*2.8+Math.sin(tt*3.7))+.18*Math.sin(tt*5.1-W*1.2)+.09*Math.sin(W*7.7+tt*8.3);return pt(Nn(u,Jt.trim,ct*.16),ht*(.87+ct*.19))};e.geo(f,a).grid(R,z,xe,ii(0,U,m?.24:1),_,(W,tt)=>({c:Z(W,tt),uv:d(W,tt)}),V)}Os(e.geo(f,a),{d:s,uv:d,x0:-l,x1:l,y1:ft.rail,face:-1,col:(C,R)=>pt(u,y(R)*g(C+l,2*l)*.94*p)}),Bs(e.geo("wall",a),{d:s,w:.2,proud:.035,face:-1,col:(C,R)=>pt(Jt.trim,.8+.1*te(R/4.4))});let v=(C,R,z,U)=>On(e.geo("flat",a),C,R,z,U,0,.14,.02,pt(Id,.9),pt(Id,1.25));for(let C of["L","R","E"])v(M[C][0],M[C][1],M[C][2],M[C][3]);if(v([-l,0,-s],[1,0,0],l-zt-.2,[0,0,-1]),v([zt+.2,0,-s],[1,0,0],l-zt-.2,[0,0,-1]),h){let C=e.geo("flat",a),R=at("#c59b58"),z=at("#f3d595");for(let U of["L","R","E"]){let[V,Z,W,tt]=M[U];f==="walnut"&&zy(C,M[U],t,U),On(C,V,Z,W,tt,ft.rail-.065,ft.rail-.035,.025,R,z),On(C,V,Z,W,tt,.14,.16,.02,pt(R,.8),R)}}else if(t.fin==="panel"){let C=at("#e6d8b8"),R=ft.dado;for(let z of["L","R","E"]){let[U,V,Z,W]=M[z],tt=e.geo("flat",a);On(tt,U,V,Z,W,.14,R,.012,pt(C,.72),pt(C,.86)),On(tt,U,V,Z,W,R,R+.05,.03,pt(C,.8),pt(C,.98));let ht=Math.max(1,Math.round(Z/.95)),ct=Z/ht;for(let j=0;j<ht;j++)On(tt,[U[0]+V[0]*(j*ct+.09),0,U[2]+V[2]*(j*ct+.09)],V,ct-.18,W,.25,R-.1,.024,pt(C,.8),pt(C,.95))}}else if(t.fin==="stripe"){let C=[.74,.74,.74],R=.16;for(let z of["L","R","E"]){let[U,V,Z,W]=M[z],tt=e.geo("shade",a),ht=Math.max(1,Math.round(Z/(R*2))),ct=Z/ht;for(let j=0;j<ht;j++){let yt=j*ct+ct*.25,At=yt+ct*.5,_t=(re,$t)=>[U[0]+V[0]*re+W[0]*.003,$t,U[2]+V[2]*re+W[2]*.003];tt.quad(_t(yt,.14),_t(At,.14),_t(At,ft.rail),_t(yt,ft.rail),{c:C,face:W})}}}else if(t.fin==="tile"){let R=ft.dado,z=4,U=(R-.14)/z,V=.011,Z=pt(Nn(u,Jt.trim,.38),.78);for(let W of["L","R","E"]){let[tt,ht,ct,j]=M[W],yt=e.geo("gloss",a);On(e.geo("flat",a),tt,ht,ct,j,.14,R,.005,Z,Z);let At=Math.max(1,Math.round(ct/.32)),_t=ct/At,re=($t,ie)=>[tt[0]+ht[0]*$t+j[0]*.012,ie,tt[2]+ht[2]*$t+j[2]*.012];for(let $t=0;$t<z;$t++){let ie=.14+$t*U+V,Re=ie+U-2*V;for(let Ce=0;Ce<At;Ce++){let ze=Ce*_t+V,st=ze+_t-2*V,oe=.85+.08*Math.sin(Ce*2.7+$t*3.1),Ht=pt(u,oe),Xt=Nn(Ht,Jt.trim,.2);yt.quad(re(ze,ie),re(st,ie),re(st,Re),re(ze,Re),{c:[Ht,Ht,Xt,Xt].map(ae=>Qt(ae,Je)),face:j})}}On(yt,tt,ht,ct,j,R,R+.04,.022,Qt(pt(u,.74),Je),Qt(Nn(u,Jt.trim,.28),Je))}}let T=t.ceiling==="plaster"?at("#ffe6b7"):t.ceiling==="night"?at("#293d63"):Jt.trim,S=[[0,ft.rail,.55],[Fo,ft.rail,.55],[Fo,ft.rail,.93],[Fo,ft.rail+.1,.96]];for(let C=0;C<=7;C++){let R=C/7*Math.PI/2;S.push([Fo+Cd*(1-Math.cos(R)),ft.rail+.1+(ft.galH-ft.rail-.1)*Math.sin(R),.9+.06*Math.sin(R*2)-.06*te(C/7)])}for(let C of["L","R","E","D"]){let[R,z,U,V]=M[C],Z=S.map(([W,tt,ht])=>[W,U-W].map(ct=>({p:[R[0]+z[0]*ct+V[0]*W,tt,R[2]+z[2]*ct+V[2]*W],c:pt(tt>ft.rail?T:Jt.trim,ht)})));e.geo("flat",a).net(Z,{face:[0,-1,0]})}let x=Fo+Cd,b=[-(l-x),s+x,l-x,r-x],w=[-Gs.hw,s+Gs.end,Gs.hw,r-Gs.end],A=ft.galH,L=ft.galH+Gs.up;if(Pd(e.geo(t.ceiling==="plaster"?"wall":"flat",a),A,b,w,pt(T,.84),pt(T,.97)),t.ceiling==="gilt"){By(e.geo("dome",a),A-.008,b,w,at("#e7d8af"));let C=w.map((z,U)=>z+(U<2?-.045:.045)),R=at("#c6a05a");Pd(e.geo("flat",a),A-.016,C,w,pt(R,.82),pt(R,1.03))}{let C=e.geo("flat",a),R=[pt(Jt.warm,.9),pt(Jt.warm,.9),pt(Jt.warm,1),pt(Jt.warm,1)],z=(V,Z,W)=>[V,W,-Z];C.quad(z(w[0],w[1],A),z(w[0],w[3],A),z(w[0],w[3],L),z(w[0],w[1],L),{c:R,face:[1,0,0]}),C.quad(z(w[2],w[1],A),z(w[2],w[3],A),z(w[2],w[3],L),z(w[2],w[1],L),{c:R,face:[-1,0,0]}),C.quad(z(w[0],w[1],A),z(w[2],w[1],A),z(w[2],w[1],L),z(w[0],w[1],L),{c:R,face:[0,0,-1]}),C.quad(z(w[0],w[3],A),z(w[2],w[3],A),z(w[2],w[3],L),z(w[0],w[3],L),{c:R,face:[0,0,1]});let U=Math.max(2,Math.round((w[3]-w[1])/Gs.hw));e.geo("glow",a).quad(z(w[0],w[1],L),z(w[2],w[1],L),z(w[2],w[3],L),z(w[0],w[3],L),{uv:[[0,0],[2,0],[2,U],[0,U]],c:Jt.white,face:[0,-1,0]})}let P=C=>Ki([[0,1],[1.4,.97],[1.9,.9],[l,.74]],Math.abs(C)),B=C=>1-.2*te(1-Math.min(C-s,r-C)/1),E=[-l,-1.9,-zt,0,zt,1.9,l];if(t.floor==="stone")e.geo("stone",a).net(ii(s,r,1.2).map(C=>E.map(R=>({p:[R,0,-C],uv:[R/wr,C/wr],c:pt(Jt.white,P(R)*B(C)*.98)}))),{face:xe});else if(t.floor==="check"){let R=2*l/6,z=e.geo("stone",a),U=Math.max(1,Math.round(o/R)),V=o/U;for(let Z=0;Z<U;Z++)for(let W=0;W<6;W++){let tt=-l+W*R,ht=s+Z*V,ct=(W+Z)%2?.42:1.04,j=(yt,At)=>({p:[yt,0,-At],uv:[yt/wr*.5,At/wr*.5],c:pt(Jt.white,P(yt)*B(At)*ct)});z.net([[j(tt,ht),j(tt+R,ht)],[j(tt,ht+V),j(tt+R,ht+V)]],{face:xe})}}else{let{material:C,uv:R,tone:z}=zl(t.floor),U=ii(s,r,1.2).map(V=>E.map(Z=>({p:[Z,0,-V],uv:R(Z,C==="oak"?V:V-s),c:pt(z,P(Z)*B(V))})));e.geo(C,a).net(U,{face:xe})}{let C=e.geo("shade",a),R=qn("#3b2a1c",.7),z=.002;C.quad([-zt,z,-(s-.05)],[zt,z,-(s-.05)],[zt,z,-(s+.05)],[-zt,z,-(s+.05)],{c:R,face:xe})}let O=_d(e,t,a,Gs,u);for(let C of t.items)Vy(e,C,O,n);let I=i.fx&&i.fx.room===t.id&&n.fx?i.fx.slot:null,N=C=>n.fx&&(i.deco===t.id||I===C)?n.fx(C):e;for(let C of t.pieces||[])ql(N(C.slot),Yl(a,C.lx,-C.d,C.ry),C.p,C.seed,!0,n.giftLabels);if(t.rug){let[C,R]=Ad(t.rug,o);Rd(N("rug"),a,t.rug,0,-(s+o/2),C,R)}{let C=t.x,R=t.title,z=Hh(R.yaw),U=[Math.sin(R.yaw),0,Math.cos(R.yaw)],V=.2126*O[0]+.7152*O[1]+.0722*O[2],Z=C.first?["Every great artist started somewhere"]:[C.who&&C.who!==(C.long||C.name)?C.who:null,C.when],[W,tt,ht,ct]=n.sheets.title.add(od(C.long||C.name,Z,"#ffffff",t.font)),j=V>.24?Jt.navy:Jt.parch,yt=R.w,At=Oy,_t=(re,$t)=>[R.pos[0]+z[0]*re+U[0]*.004,R.pos[1]+$t,R.pos[2]+z[2]*re+U[2]*.004];e.geo("title").quad(_t(-yt/2,-At/2),_t(yt/2,-At/2),_t(yt/2,At/2),_t(-yt/2,At/2),{uv:[[W,tt],[ht,tt],[ht,ct],[W,ct]],c:j,face:U})}}var c0=i=>new Bt().makeBasis(new K(...i.right),new K(0,1,0),new K(...i.nrm)).setPosition(i.pos[0],i.pos[1],i.pos[2]),Gy=[1,0,0],Jl=[0,0,1],Hy=[0,0,0];function Vy(i,t,e,n){let s=c0(t),r=Math.max(0,t.stars),o=Fy[r],l=!!t.d,c=t.w/2,a=t.h/2,h=t.ow/2,f=t.oh/2,u=o.profile[0][1];if(i.geo(o.bucket,s).frame(Hy,Gy,xe,Jl,t.w,t.h,o.profile,w=>o.cols[w]),l){let[w,A,L,P]=n.atlas.rects[t.src],B=pt(Jt.white,.93),E=Jt.white;i.geo("paint",s).quad([-c,-a,u],[c,-a,u],[c,a,u],[-c,a,u],{uv:[[w,1-P],[L,1-P],[L,1-A],[w,1-A]],c:[B,B,E,E],face:Jl})}else{let w=pt(e,.6),A=pt(e,.46);i.geo("wall",s).quad([-c,-a,u],[c,-a,u],[c,a,u],[-c,a,u],{uv:[[0,0],[t.w/Pe,0],[t.w/Pe,t.h/Pe],[0,t.h/Pe]],c:[w,w,A,A],face:Jl})}if(t.wing.mood==="dramatic"&&Md(i,s,t),t.wing.fixture==="spots")bd(i,s,t);else{let w=f,A=ke(t.w*.5,.3,.9),L=w+.13,P=.2,B=Qt(Jt.brass,Je*(l?1:.4)),E=i.geo("gloss",s);if(E.ball([0,w+.2,.004],.032,.032,.01,10,4,B),E.tube([[0,w+.2,.006],[0,w+.238,.09],[0,w+.215,.165],[0,L+.012,P]],.009,6,B),E.tube([[-A/2,L,P],[A/2,L,P]],.021,8,B,!0),l){let O=Qt(Jt.warm,1);i.geo("flat",s).quad([-A/2+.02,L-.0215,P-.014],[A/2-.02,L-.0215,P-.014],[A/2-.02,L-.0215,P+.014],[-A/2+.02,L-.0215,P+.014],{c:O,face:[0,-1,0]})}}if(l){let w=t.wing.fixture==="spots"?.24:1;l0(i.geo("light",s),.004,[-h,-f,h,f],[.6,.85,.6,.34],[[0,1],[.3,.6],[.62,.24],[1,0]],(A,L)=>{let P=w*A*(.2+.3*L);return Ae(P,P*.92,P*.72)})}if(l0(i.geo("shade",s),.003,[-h,-f,h,f],[.035,.12,.035,0],[[0,1],[.45,.5],[1,0]],w=>Ae(1-.42*w)),!l){t.label=null;return}let d=t.p,p=d.by?"Inspired by "+d.by:"Painted by you",[y,g,m,_]=n.sheets.label.add(rd(d.name,p,t.wing&&t.wing.font)),M=t.wall==="E"?ft.galW/2-.3:1/0,v=Math.min(h+Mi.gap+Mi.w/2,M-Mi.w/2),T=Mi.y-t.cy,S=Mi.w/2,x=Mi.h/2;t.label={x:v,y:T};let b=pt(Jt.white,l?.98:.8);i.geo("label",s).quad([v-S,T-x,.006],[v+S,T-x,.006],[v+S,T+x,.006],[v-S,T+x,.006],{uv:[[y,g],[m,g],[m,_],[y,_]],c:b,face:Jl}),l0(i.geo("shade",s),.003,[v-S,T-x,v+S,T+x],[.012,.03,.012,0],[[0,1],[1,0]],w=>Ae(1-.38*w),3)}var h0=.4,Wy=.44,Xy=.1;function Kl(...i){let t=[];if(i.slice(1).forEach((e,n)=>{let s=i[n],r=Math.max(1,Math.round(Math.hypot(e.x-s.x,e.z-s.z)/Xy));for(let o=n?1:0;o<=r;o++)t.push({x:kn(s.x,e.x,o/r),z:kn(s.z,e.z,o/r)})}),i.length>2)for(let e=0;e<14;e++)t=t.map((n,s)=>s&&s<t.length-1?{x:(t[s-1].x+n.x*2+t[s+1].x)/4,z:(t[s-1].z+n.z*2+t[s+1].z)/4}:n);return t}var Cr=class{constructor(t,e){this.path=t,this.far=[0];for(let n=1;n<t.length;n++)this.far.push(this.far[n-1]+Math.hypot(t[n].x-t[n-1].x,t[n].z-t[n-1].z));this.length=this.far[this.far.length-1],this.speed=Math.min(e,this.length/h0*.6),this.time=this.length/this.speed+h0,this.steps=Math.max(1,Math.round(this.length/Wy)),this.t=-.45,this.flow=1,this.held=0,this.pace=this.phase=0,this.place(0)}place(t){let{path:e,far:n}=this,s=this.i||1;for(;s<e.length-1&&n[s]<t;)s++;this.i=s;let r=ke((t-n[s-1])/(n[s]-n[s-1]||1),0,1),o=e[s-1],l=e[s];this.x=kn(o.x,l.x,r),this.z=kn(o.z,l.z,r);let c=e[Math.min(e.length-1,s+2)],a=e[Math.max(0,s-1)];this.yaw=Math.atan2(a.x-c.x,a.z-c.z)}step(t,e){this.flow=ke(this.flow+(e?-t:t)/.25,0,1),this.held=e?this.held+t:0;let n=this.t=Math.min(this.time,this.t+t*this.flow),s=h0,r=this.time-n,o=this.speed*(n<0?0:n<s?n*n/(2*s):r<s?this.time-s-r*r/(2*s):n-s/2);this.place(o),this.pace=ke(Math.min(n,r)/s,0,1)*this.flow,this.phase=ke(o/this.length,0,1)*this.steps*Math.PI,this.done=r<=0}},Ir=class{constructor(t,e){this.want=new Float32Array(t),this.soft=this.want.slice(),this.now=this.want.slice(),this.facing=e,this.rate=0}turn(t,e){let n=ke((de(t-this.facing)*5-this.rate)*Math.min(1,e*8),-14*e,14*e);this.rate=ke(this.rate+n,-3,3),this.facing=de(this.facing+this.rate*e)}ease(t){let{want:e,soft:n,now:s}=this,r=1-Math.exp(-t*13);for(let o=0;o<s.length;o++)n[o]+=(e[o]-n[o])*r,s[o]+=(n[o]-s[o])*r}},$l=(i,t,e=[])=>i.every(({x:n,z:s})=>t(n,s)&&e.every(r=>r.path.every(o=>Math.hypot(o.x-n,o.z-s)>.62)));var{sin:un,abs:Nd,max:ec,hypot:ji,PI:kd}=Math,qy=1/30,Yy=.86,Ud=.94,Di={lean:0,twist:1,tilt:2,nod:3,glance:4,cock:5,armL:6,armR:7,legL:8,legR:9,sway:10},u0=["snob","grump","gush"],jl=new Bt,Pr=new Bt,ys=new Bt,f0=new Bt,Zy=new Bt,Jy=new ln,Ql=(i,t,e,n,s)=>i.makeRotationFromEuler(Jy.set(t,e,n)).setPosition(0,s,0).multiply(Zy.makeTranslation(0,-s,0));function tc(i,t,e,n,s){let r=i.clay.position.array,o=i.clay.normal.array,{pos:l,norm:c}=i,a=i.bounds[0]*3,h=n.elements,f=s?.elements,u=Ud*i.sc-.1,d=1/(.24*i.sc),[p,y,g,,m,_,M,,v,T,S,,x,b,w]=h;for(let A=t*3;A<e*3;A+=3){let L=A-a,P=l[L],B=l[L+1],E=l[L+2],O=c[L],I=c[L+1],N=c[L+2];if(f){let C=te((B-u)*d),R=1-C;p=h[0]*R+f[0]*C,y=h[1]*R+f[1]*C,g=h[2]*R+f[2]*C,m=h[4]*R+f[4]*C,_=h[5]*R+f[5]*C,M=h[6]*R+f[6]*C,v=h[8]*R+f[8]*C,T=h[9]*R+f[9]*C,S=h[10]*R+f[10]*C,x=h[12]*R+f[12]*C,b=h[13]*R+f[13]*C,w=h[14]*R+f[14]*C}r[A]=p*P+m*B+v*E+x,r[A+1]=y*P+_*B+T*E+b,r[A+2]=g*P+M*B+S*E+w,o[A]=p*O+m*I+v*N,o[A+1]=y*O+_*I+T*N,o[A+2]=g*O+M*I+S*N}}function Od(i){let{who:t,sc:e,bounds:n,clay:s,shade:r,body:o}=i,l=o.now,c=un(i.time*kd*2/i.breath),a=Yy*e,h=l[Di.sway];jl.makeRotationY(o.facing).setPosition(t.x,0,t.z),Pr.identity(),Pr.elements[4]=h/a,Pr.premultiply(jl),Ql(ys,l[Di.lean]+.009*c,l[Di.twist],l[Di.tilt],Ud*e),ys.elements[12]+=h,ys.elements[13]+=.004*c,ys.premultiply(jl);let f=.012*(i.walk?Nd(un(i.walk.phase))*i.walk.pace:0);Pr.elements[13]+=f,ys.elements[13]+=f,tc(i,n[0],n[1],Pr,ys);for(let p=0;p<2;p++){let y=p?1:-1;tc(i,n[1+p],n[2+p],Ql(f0,l[Di.legL+p],0,0,a).premultiply(Pr)),tc(i,n[3+p],n[4+p],Ql(f0,l[Di.armL+p],0,.011*c*y,1.338*e).premultiply(ys))}tc(i,n[5],n[6],Ql(f0,l[Di.nod],l[Di.glance],l[Di.cock],1.49*e).premultiply(ys));let u=r.position.array,d=jl.elements;for(let p=0,y=i.shadowAt*3;p<i.shadow.length;p+=3){let g=i.shadow[p],m=i.shadow[p+2];u[y+p]=d[0]*g+d[8]*m+d[12],u[y+p+1]=i.shadow[p+1],u[y+p+2]=d[2]*g+d[10]*m+d[14]}for(let[p,y,g]of[[s.position,n[0],n[6]],[s.normal,n[0],n[6]],[r.position,i.shadowAt,i.shadowEnd]])p.addUpdateRange(y*3,(g-y)*3),p.needsUpdate=!0}function Fd(i,t){if(!i.actors)return[];let e=r=>t.find(o=>o.userData.bucket===r).geometry,n=e("clay").attributes,s=e("shade").attributes;for(let r of i.actors){let{yaw:o,seed:l}=r.who,c=Sn(l),a=r.bounds[0]*3,h=r.bounds[6]*3;Object.assign(r,{clay:n,shade:s,zone:i.name,area:i.area,yaw:o,rand:c,pos:r.pos||n.position.array.slice(a,h),norm:r.norm||n.normal.array.slice(a,h),shadow:s.position.array.slice(r.shadowAt*3,r.shadowEnd*3),body:new Ir(11,o),walk:null,time:c()*9,breath:3.2+c()*1.4,look:{until:0,x:0,y:0,cock:0},lean:{until:0,x:0},habit:null}),r.habitAt=r.time+c()*4,r.roamAt=r.time+1.5+c()*9,Od(r)}for(let r of[n.position,n.normal,s.position])r.clearUpdateRanges();for(let r of[e("clay"),e("shade")]){r.computeBoundingBox();let{wing:o}=i.actors[0].who,{R:l}=i.area,c=o?[o.r0,o.r1].map(a=>Lt(o.psi,0,0,a)):[[-l,0,-l],[l,0,l]];for(let[a,,h]of c)r.boundingBox.expandByPoint(new K(a,1,h));r.boundingBox.expandByScalar(1.7),r.boundingBox.getBoundingSphere(r.boundingSphere)}return i.actors}var Bd={peer:{for:3.6,do:(i,t,e)=>{i("lean",-.2*t),i("nod",-.05*t),i("glance",.16*t*un(e*1.6))}},ponder:{for:3.2,do:(i,t,e,n)=>{i("cock",.2*t*n),i("glance",.12*t*n),i("lean",.04*t)}},point:{for:2.8,arms:!0,do:(i,t,e,n)=>{i(n>0?"armR":"armL",(1.12+.07*un(e*5))*t),i("twist",.12*t*n),i("nod",.06*t),i("glance",-.3*t*n*te((e-1.1)/.4))}},nod:{for:2.2,do:(i,t,e)=>{i("nod",-.11*t*ec(0,un(e*6)))}},gaze:{for:4.4,do:(i,t,e,n)=>{i("nod",.2*t),i("glance",.75*t*un(e*1.35)*n),i("twist",.24*t*un(e*1.35)*n)}},stretch:{for:2.6,arms:!0,do:(i,t,e)=>{i("lean",.07*t),i("nod",.08*t),i("armL",-.32*t),i("armR",-.32*t),i("tilt",.04*t*un(e*3))}},rock:{for:3.4,do:(i,t,e)=>{i("sway",.018*t*un(e*3.4)),i("tilt",-.04*t*un(e*3.4)),i("cock",.07*t*un(e*3.4))}}},Dd=Object.keys(Bd),Ky=({who:i,yaw:t})=>i.item?Ve(i.x,i.z,i.tx??i.item.pos[0],i.tz??i.item.pos[2]):t;function $y(i,t,e){let{who:n,area:s,rand:r}=i,{wing:o}=n;for(let l=0;l<14;l++){let c,a,h;if(o){let u=o.items.filter(m=>m.d&&(m===n.item||m.people.length<3));if(a=l<9&&u.length>1?u[Math.floor(r()*u.length)]:n.item,!a)return;let d=r()<.5?-1:1,p=d*(a.ow/2+.3+r()*.35),y=.9+r()*1.1;if(c={x:a.pos[0]+a.right[0]*p+a.nrm[0]*y,z:a.pos[2]+a.right[2]*p+a.nrm[2]*y,tx:a.pos[0]+a.right[0]*d*a.w*.12,tz:a.pos[2]+a.right[2]*d*a.w*.12},!o.visitorSpace(c.x,c.z,n))continue;let g=m=>{let[,_]=Be(o.psi,m.x,m.z),[M,,v]=Lt(o.psi,0,0,_);return{x:M,z:v}};h=[[n,c],[n,g(n),g(c),c]]}else{let u=Math.atan2(n.x,n.z)+(r()-.5)*1.5,d=ec(s.block+.4,s.R*(.5+r()*.3));if(c={x:d*un(u),z:d*Math.cos(u)},s.hallPeople.some(p=>p!==n&&ji((p.to||p).x-c.x,(p.to||p).z-c.z)<.85))continue;h=[[n,c]]}if(ji(c.x-n.x,c.z-n.z)<.6||!t(c.x,c.z,1.05))continue;let f=(u,d)=>{if(!t(u,d,.95))return!1;if(o)return o.visitorWay(u,d,n);let p=ji(u,d);return p>s.block+.25&&p<s.R-.7&&!(s.book&&ji(u-s.book.x,d-s.book.z)<s.book.r+.4)&&s.hallPeople.every(y=>y===n||ji(y.x-u,y.z-d)>.7)};for(let u of h){let d=Kl(...u);if($l(d,f,e)){i.walk=new Cr(d,.62+r()*.2),i.habit=null,n.to=c,o?(n.item.people.splice(n.item.people.indexOf(n),1),a.people.push(n),Object.assign(n,{item:a,tx:c.tx,tz:c.tz})):i.yaw=r()<.5?Ve(c.x,c.z,0,0):i.yaw;return}}}}var nc=class{actors=[];elapsed=0;update(t,e,n=null,{visiting:s=null,going:r=null}={}){if(this.elapsed+=Math.min(e,.1),this.elapsed<qy-.002)return;e=this.elapsed,this.elapsed=0;let{eye:o,plan:l,guest:c}=t;if(!o||!l||l.deco)return;let a=Math.atan(Math.tan(t.camera.fov*kd/360)*t.camera.aspect),h=({x:p,z:y})=>{let g=ji(p-o.x,y-o.z);return g<14&&(g<1||Nd(de(Ve(o.x,o.z,p,y)-o.yaw))<a+.5/g)&&ks(l,[o.x,o.z],[p,y])>0},f=this.actors.filter(p=>p.area===l&&t.zoneOn.get(p.zone)),u=p=>[...f,...c?.wing.id===p?[c.motion]:[]].filter(y=>(y.zone||c?.wing.id)===p&&y.walk).map(y=>y.walk),d=(p,y,g)=>ji(o.x-p,o.z-y)>g&&(!r||ji(r.x-p,r.z-y)>g);for(let p of f)h(p.who)&&(this.live(p,e,{eye:o,speaker:n,away:d,walks:()=>u(p.zone)}),Od(p),t.dirty=!0);c?.motion&&l.wings.includes(c.wing)&&t.zoneOn.get(c.wing.id)&&h(c)&&(c.motion.update(e,{eye:o,talking:s===c,still:!!r||s===c,walks:u(c.wing.id)}),t.dirty=!0)}live(t,e,{eye:n,speaker:s,away:r,walks:o}){let{who:l,body:c,rand:a}=t,{want:h}=c,f=t.time+=e,u=(y,g)=>{h[Di[y]]+=g};h.fill(0);let d=l===s,p=t.walk;if(p&&!(d&&p.pace===0)){p.step(e,d||ji(n.x-p.x,n.z-p.z)<.95),l.x=p.x,l.z=p.z;let y=un(p.phase)*p.pace;u("legL",.27*y),u("legR",-.27*y),u0.includes(t.kind)||(u("armL",-.2*y),u("armR",.2*y)),u("twist",.05*y),u("lean",-.02*p.pace),c.turn(p.yaw,e),(p.done||p.held>2.5)&&(t.walk=l.to=null,t.roamAt=f+(p.done?5+a()*12:1.5))}else{let y=s&&s!==l&&s.item&&s.item===l.item&&!p,g=Ky(t);d?g=Ve(l.x,l.z,n.x,n.z):y&&(g+=.7*de(Ve(l.x,l.z,s.x,s.z)-g)),c.turn(g,e);let{look:m,lean:_}=t;f>m.until&&(m.until=f+1.4+a()*3,m.x=(a()-.5)*.24,m.y=(a()-.5)*(a()<.3?1.3:.5),m.cock=(a()-.5)*.12);let M=d||y?.25:1;if(u("nod",m.x*M),u("glance",m.y*M),u("cock",m.cock),u("twist",m.y*.22*M),f>_.until&&(_.until=f+3+a()*5,_.x=_.x>0?-.026:.026),u("sway",_.x),u("tilt",-_.x*1.4),d){t.said=(t.said||0)+e;let v=te(t.said/.4)*(.35+.65*ec(0,un(t.said*1.3+.6)));u("nod",-.07*v*un(t.said*5)),u0.includes(t.kind)||(u("armL",v*(.3+.14*un(t.said*4.4))),t.kind!=="nan"&&u("armR",v*(.22+.14*un(t.said*4.4+1))))}else{t.said=0;let v=t.habit;if(y)u("nod",-.05*ec(0,un(f*3)));else if(v){let T=f-v.start;v.do(u,te(T/.5)*te((v.for-T)/.5),T,v.side),T>v.for&&(t.habit=null,t.habitAt=f+1.5+a()*4.5)}else if(f>t.habitAt){let T=Dd[Math.floor(a()*Dd.length)],S=Bd[T];S.arms&&u0.includes(t.kind)||!l.item&&(T==="peer"||T==="point")?t.habitAt=f+.3:t.habit={...S,start:f,side:t.kind!=="nan"&&a()<.5?1:-1}}else!s&&f>t.roamAt&&(t.roamAt=f+2+a()*3,$y(t,r,o()))}}c.ease(e)}};var zd={snob:{bad:["Derivative. Of what, I couldn't tell you.","I see what they were going for. I just wish they'd gone.","Ah. A brave place to stop.","The brushwork is... present.","One senses the painter was rushed. Or hungry.","It's giving community centre.","I've seen more tension in a bath towel.","A first draft, hung with enormous confidence.","{by} would be... interested. Let's say interested.","They called it {name}. Ambitious.","I see the influence of a deadline."],ok:["Competent. Which is, of course, the enemy of great.","There's something here. I'd like to speak to it alone.","Nearly. The colors almost know what they want.","Fine. I'll allow it on the wall.","A quiet confidence. I respect that, quietly.","Silver. Yes. That feels about right.","{by} would nod at this. Not smile. Nod.","One more drop and I might have applauded."],great:["Ah. Now this is a conversation.","The color. The restraint. I may need to sit down.","This is the one people will lie about having seen first.","I came for the room. I'm staying for this.","Luminous. I don't use that word lightly. I use it often, but not lightly.","Whoever mixed this understands grief. Or at least green.","I'd write about this, but words would cheapen it. I'll write about it anyway.","They call it {name}. I call it a turning point.","Frankly, {by} should be nervous.","I took my glasses off. Still exquisite."],low:["A room full of earnest attempts. How brave of everyone.","I've seen better curation in a dentist's waiting room.","The whole room is a cry for help. In beige.","I need a palate cleanser. And possibly a palette cleanser."],high:["Every frame gold. It's almost vulgar. I adore it.","Finally, a room that understands me.","I could live in here. I'd change the lighting, but still."],busy:["So many people. Half of them looking at it wrong.","Crowds. The natural enemy of contemplation.","Must everyone breathe so loudly near the art?","Someone else just called it luminous. Now I'll have to wait."],empty:["Quiet. As it should be. Art is not a theme park.","At last, some silence to judge things in."],gaps:["The empty frames are the most honest thing in here.","I rather like the blank ones. Very conceptual."],hall:["The dome is fine. I'd have gone bigger.",'You can tell a lot about a museum from its floor. This floor says "trying".',"I don't do the hall. I go straight to the rooms nobody likes.","Do you suppose the echo has a second opinion?"],any:["I studied this period. Well, I read a book about it. Well, the back of one.","I prefer to look at the wall next to the painting. It's where the real work happens.","Do they sell a catalog? I'd like to correct it.","I used to paint. Criticism dries faster."],sconces:["I prefer a single candle. The fire marshal disagrees."],spots:["At last, a spotlight on the right person. Almost."],chandelier:["The chandelier is making an opening statement."],warm:["Warm light. Very forgiving. Stand here."],dramatic:["Even my shadow looks important."],evening:["That blue at dusk. I'd forgive a great deal for that blue."],company:["I said 'hmm' and they wrote it down."]},wit:{bad:["Looks like the painter sneezed halfway through.","I think it's upside down. I hope it's upside down.","Bold of them to frame this.","My fridge has better art, and it's mostly magnets.","It's like the colors had an argument and nobody won.","Somebody's mum is very proud of this.",`They called it {name}. I'd have called it "oops".`,"The frame's doing a lot of heavy lifting here.","Squint a little. More. Perfect. Keep them shut."],ok:["Not bad. I'd steal it, but only if it was easy.","Solid. Like a good sandwich.","Nice one. Don't tell it I said so.","I'd hang this in my hallway. Not the living room. The hallway.","It's good. Annoyingly good. I had a joke ready.","Silver suits it. Goes with my fillings."],great:["Okay, that's ridiculous. In a good way.","Pretty sure this one's showing off.","If this were a song, it'd be stuck in my head for a week.","This is the one the gift shop puts on a mug.","I'd frame it, but somebody already did. In gold, no less.","{by} called. They want their reputation back.","I was going to buy a postcard. Now I need a wall."],low:["This room's a buffet where everything is beige.","Five minutes in here and I already miss the corridor.","Every painting in here looks a bit embarrassed."],high:["Everything's gold in here. I feel underdressed.","This room is all killer, no filler."],busy:["It's like a concert in here, but nobody's singing.","One more elbow and I'm becoming part of the exhibit.","I can see a third of the painting and most of a man's ear.","We've both stepped left three times. We're a dance act now."],empty:["Hardly anyone in here. Should I start giving tours?","Is it closing time? Did nobody tell me?","I could do cartwheels in here and nobody would know."],gaps:["Love the empty frames. Very minimalist. Very cheap.","That blank one's my favourite. No notes."],hall:["Big room. Big echo. Big feelings.","I came in looking for the toilets and stayed for the dome.","I tried to whistle. The dome did a much better job."],any:["I'm only here because it was raining.","I've been standing like this for ten minutes so people think I get it.","Is there a map of where I put the map?","My favorite medium? A medium coffee."],sconces:["Brass sconces. Try saying that with a cookie in your mouth."],spots:["I stood under one. Nobody bid."],chandelier:["Think they'll notice if I borrow one crystal?"],warm:["Is it warm in here or am I standing in a sunset?"],dramatic:["The lighting knows who did it."],evening:["I came in at noon. Did we miss lunch?"],company:["That one nodded. I nodded back. We're both bluffing."]},naive:{bad:["I like it! Is it supposed to be a boat? I like boats.","Is this one finished? Oh, it's in a frame. So it's finished!","I think I could paint this. Is that a compliment?","The colors are a bit muddy. Maybe it was a muddy day.","My nephew does ones like this! He's six.","Do the colors change as it dries? Let's wait."],ok:["Ooh, pretty! Can you buy these?","How do they get the colors so nice? Do they buy them like that?","This one makes me happy. I don't know why. It just does.","I'd put this one on my phone background.","{name}! Is that a real place?","Do you get to pick the frame? I'd have picked that one!"],great:["Wow. Is it real? Like, real paint?","I didn't know paint could look like that.","Do you think they'd let me touch it? Just a tiny bit?","This is the best one. I've decided. I haven't seen the others.","Whoever did this must be really, really good at colors.","Who's {by}? Are they here today?","I want a tiny one for my pocket."],low:["They're all a bit wobbly. Maybe that's the style?","Maybe the good ones are in the next room."],high:["Every single one has a gold frame! Is it real gold?","Is this the famous room? It feels like the famous room."],busy:["So many people! Is somebody famous here?","Everyone's so quiet. Are we allowed to talk?","Am I in the way? I keep saying that to a statue."],empty:["Oh! Am I allowed in here? Hardly anyone else is.","It's so quiet. I'm whispering and I don't know why."],gaps:["Why are some frames empty? Did somebody steal them?","I think the empty ones are still drying."],hall:["Which way is the gift shop? Is there a gift shop?","It's so big! Like a church, but for paintings.","Can you hear that? My shoes sound so official."],any:["I've never been to a museum before. I keep wanting to clap.","Is it rude to take a photo? I took four.","Are we doing the rooms in order? Is there an order?","Do painters try the colors on their hands? I do."],sconces:["Do they polish the little lamps every morning?"],spots:["How do they get the light to stop right there?"],chandelier:["Does anyone know how many crystals? I lost count."],warm:["How did they get the whole room to look like honey?"],dramatic:["Is something about to start?"],evening:["Is it that late already?"],company:["Did you hear? Someone else picked this one too!"]},grump:{bad:["I paid to get in for this?","My cat could do better. My cat is dead.","No. Just no.",'Somebody looked at this and said "hang it".',"I've had sandwiches with more going on.","I put my glasses on for this."],ok:["It's alright. Don't tell anyone I said that.","Fine. It's fine. Happy now?","Could be worse. Most of them are.","The frame's nice.","I came back to check. Still decent."],great:["Hmph. Alright. That's actually good.","I hate that I like this.","Fine. This one can stay.","Somebody finally got the colors right. Took them long enough.","Now I'll have to take back what I said."],low:["I want to leave. I'd like to leave now.","Whole room's rubbish. Where's the exit?","If I wanted to look at mud, I'd have stayed in my garden."],high:["Gold, gold, gold. Show-offs.","Fine. This room's good. I'm still not smiling."],busy:["Too many people. Too many elbows.","Why is everyone standing exactly where I want to stand?","Can't see a thing. Story of my life.","I was here first. I think."],empty:["Nearly empty. Good. People ruin everything.","No queue. First nice thing all day."],gaps:["Half the frames are empty. Do I get half my money back?"],hall:["Why's it round? Rooms should have corners.","My feet hurt and I haven't even started.","Every squeak I make comes back twice."],any:["In my day paintings were brown and we were grateful.","Don't talk to me. I'm looking.","There's always one more room. Always.","My shoes have opinions too. Loud ones."],sconces:["Nice lamps. I suppose I'm paying for those."],spots:["The painting gets a spotlight. I get a glare on my glasses."],chandelier:["That's a lot of dusting."],warm:["Nice light. Makes my coat look expensive."],dramatic:["Now where did my shadow go?"],evening:["Is it closing time or did someone lean on a switch?"],company:["That one keeps nodding. Once is plenty."]},gush:{bad:["Aw, it's trying its best! I love it for that.","It's a bit wonky, but so am I!","There's love in this. Not much skill. But so much love!","Look at that little patch of color, trying so hard!"],ok:["Oh, that's lovely. That's really lovely.","I want to give it a hug. Is that weird?","Look at the colors! Just look at them!","{name}! Even the name is beautiful.","Oh! I kept a ribbon that exact shade for years."],great:["I'm going to cry. I'm actually going to cry.","I could stand here forever. Somebody bring me a chair.","Most beautiful thing I've ever seen. Again.","My heart just did a little flip.","I want to live inside this painting.","I walked away twice. Here I am again!"],low:["Every one of them is special in its own way! So special.","It's like a nursery fridge. I mean that nicely!"],high:["I want to stay here forever. Can I stay here forever?","This whole room! I don't know where to look first!"],busy:["Everyone loves it too! We're all in love together!","It's so nice to see so many people here!","I love hearing everyone pick a different favorite."],empty:["All this beauty and nobody to share it with!","I've nearly got it all to myself! Is that allowed?"],gaps:["The empty frames are so hopeful. Something's coming!"],hall:["Isn't it gorgeous? The light! The ceiling!","I've walked round the hall three times. I just love it.","I wish I could send my sister this whole ceiling."],any:["Art just makes everything better, doesn't it?","I want to take someone by the hand and show them this room.","Do you ever miss a color? I do."],sconces:["Those little lights look like pairs of earrings!"],spots:["It's like the painting just took a bow!"],chandelier:["Little rainbows! Look up!"],warm:["I feel like I'm inside a peach."],dramatic:["That light! I just got goose bumps."],evening:["It feels like we stayed after closing."],company:["We both smiled at the very same bit!"]},tired:{bad:["Is this the last room? Please say it's the last room.","I'll look at this one longer if it means I can sit down.","Lovely. Very nice. Can we go now?","I think I liked it better from the doorway."],ok:["Nice. Is there a caf\xE9?","I like it. I'd like it more from a bench.","Good one. My feet say hello.","Very nice. I admire it a little more with each shoe I take off."],great:["Okay, this one's worth standing up for.","Right. I'm awake now.","So good I forgot my feet hurt. Oh. They're back.","My feet voted to leave. I overruled them."],low:["I want to leave. I'm going to tell them I want to leave.","I've seen everything in here twice. By accident."],high:["I'd stay all day if there were a bench. There should be a bench."],busy:["All these people and not one free bench.","I'll wait till it gets quieter. Could be days.","I keep following people who look like they know a shortcut."],empty:["Hardly anyone here. I could have a little nap."],gaps:["The empty frames are the restful ones."],hall:["How many rooms are there? Don't tell me. No, tell me.","I came for the gift shop. I'm told this is not the gift shop.","A round hall. So that's why I keep passing myself."],any:["My friend said this would take an hour. It's been three.","I folded the map into a little fan.","I've done six thousand steps. Four of them on purpose."],sconces:["Those lights look like the ones by my bed. Big mistake."],spots:["Could they point one of those at the exit?"],chandelier:["Someone had to climb a ladder for every one of those."],warm:["Warm, quiet, and I'm blinking very slowly."],dramatic:["At least nobody can see me yawn."],evening:["This is exactly when I take a nap."],company:["Let me know when they move. I'm leaning on them in spirit."]},nan:{bad:["It's lovely, dear. Did you do it at school?","My grandson does ones like this. They go on the fridge.","Very nice. Bit dark. Could do with a lamp.","Keep it, dear. You'll want to see how far you've come."],ok:["Oh, that's nice. That would look lovely over a fireplace.","Reminds me of a holiday we had. It rained the whole time.","Your granddad would have liked this. He liked anything with a frame.","I'd knit you a sweater in those colors."],great:["Oh my. That's proper art, that is.","I'd have that in my front room. I'd have to move the clock.","Now that's a painting. Somebody's very clever.","Maureen said it was lovely. She never says that."],low:["They all look like they were done in a hurry, love.","Well. Everybody starts somewhere."],high:["Ooh, all gold. Somebody's been busy."],busy:["Mind your bags, dear. Lot of people about.","Busy, isn't it? Like the shops before Christmas.","Hold on to my sleeve, dear."],empty:["Nice and quiet. Just how I like it."],gaps:["Shame about the empty ones. Maybe they're being cleaned."],hall:["Ooh, lovely floor. You could eat your dinner off that floor.","I've lost my friend Maureen. Have you seen a Maureen?","Listen, dear. Even my knees echo."],any:["I brought sandwiches. Don't tell the guard.","I'd take the whole room, but the car's full.","I told Maureen to meet me by the painting. Oh dear."],sconces:["Brass! A little lemon will bring that right up."],spots:["One of those lights would be handy for threading a needle."],chandelier:["Maureen had one like that. Over a very small table."],warm:["This light takes ten years off. Let's stay."],dramatic:["That's how I light the house when I haven't dusted."],evening:["Such a lovely evening. I hope I brought my keys."],company:["We've agreed to disagree. Nicely."]}},d0=Object.keys(zd),jy=["Margot","Gerald","Priya","Dev","Ines","Walter","June","Tom\xE1s","Bea","Oskar","Ruth","Kofi","Lena","Hugo","Mei","Frank","Ada","Rafael","Nell","Sami","Agnes","Theo","Rosa","Ken"],Qy=["Nan","Granny Pat","Nana Jo","Auntie Vi","Grandma Lou"],t_={bad:3,ok:3,great:3,low:3,high:3,busy:1.6,empty:1.6,gaps:1,hall:3,any:1,company:2,sconces:2,spots:2,chandelier:2,warm:2,dramatic:2,evening:2},e_=["bad","bad","ok","great"],n_=8,i_=2;function Bo(i){let t=i.seed>>>0,e=d0[t%d0.length],n=e==="nan"?Qy:jy;return{kind:e,name:n[Math.floor(t/d0.length)%n.length]}}function s_(i,t){let e=["any"],n=t.item,s=t.wing;if(!s)return e.push("hall"),i.hallPeople.length>=4&&e.push("busy"),e;n&&n.d&&e.push(e_[Math.max(0,n.stars)]),n?.people?.length>1&&e.push("company"),s.mood&&e.push(s.mood),s.fixture&&e.push(s.fixture);let r=s.items.filter(o=>o.d);return r.length>=2&&r.every(o=>o.stars<=1)&&e.push("low"),r.length>=2&&r.every(o=>o.stars===3)&&e.push("high"),s.people.length>=n_&&e.push("busy"),s.people.length<=i_&&e.push("empty"),s.items.length-r.length>=s.items.length/2&&e.push("gaps"),e}var r_=(i,t,e)=>i.replace(/\{name\}/g,t?t.p.name:"").replace(/\{room\}/g,e?e.x.name:"").replace(/\{by\}/g,t&&t.p.by||"");function o_(i,t){let e=zd[Bo(t).kind],n=t.item,s=t.wing,r=[];for(let o of s_(i,t))for(let l of e[o]||[])l.includes("{by}")&&!(n&&n.p.by)||l.includes("{name}")&&!(n&&n.p.name)||r.push({key:o,text:r_(l,n,s),wt:t_[o]});return r}function Gd(i,t,e=Math.random){let n=o_(i,t);if(!n.length)return"";let s=t.heard||(t.heard=[]),r=n.filter(a=>!s.includes(a.text));r.length||(s.length=0,r=n);let o=0;for(let a of r)o+=a.wt;let l=e()*o,c=r[r.length-1];for(let a of r)if(l-=a.wt,l<=0){c=a;break}return s.push(c.text),c.text}var Dr=i=>i.map(t=>Qt(at(t),Un)),a_=Dr(["#414763","#9b4042","#3c6b56","#b08454","#315883","#7e5176","#a34e2b","#36777a"]),Hd=Dr(["#2a211b","#3a2a1c","#6b6258","#15110e","#7a5a34","#b9b2a6"]),l_=Dr(["#e8c4a2","#d2a17c","#a8754f","#7a5236","#f0d2b6"]),c_=Dr(["#2a2d36","#3a3f4a","#4a4238","#1f2430","#5a5f6a"]),h_=Dr(["#d63745","#50a8ab","#e9ac33","#d1748e","#f7dbad"]),[Lr,Vd,p0]=Dr(["#211c23","#fff1d5","#efb144"]),u_=Qt(at("#1d1a18"),Un),zo=Qt(at("#6a4a2c"),Un),Wd=(i,t,e,n=5)=>{let s=[];for(let r=0;r<n;r++){let o=r/(n-1),l=1-o;s.push([l*l*i[0]+2*l*o*t[0]+o*o*e[0],l*l*i[1]+2*l*o*t[1]+o*o*e[1],l*l*i[2]+2*l*o*t[2]+o*o*e[2]])}return s},ic=new Map,f_=400,Xd=(i,t)=>{let e=i.geo("shade"),n=e.verts;return cn(e,0,0,.003,[[0,Ae(.52)],[.2*t,Ae(.64)],[.42*t,Ae(1)]],12,1,.8,0),i.geo("clay"),{shadowAt:n,shadowEnd:e.verts}};function m0(i,t){let e=ic.get(t.seed);if(e){let I=i.geo("clay"),N=I.verts,{P:C,N:R,U:z,C:U,I:V}=e;for(let Z=0;Z<C.length;Z++)I.P.push(C[Z]),I.N.push(R[Z]),I.C.push(U[Z]);for(let Z=0;Z<z.length;Z++)I.U.push(z[Z]);for(let Z=0;Z<V.length;Z++)I.I.push(V[Z]+N);t.height=e.height,(i.actors||=[]).push({who:t,sc:e.sc,kind:e.kind,bounds:e.bounds.map(Z=>Z+N),pos:C,norm:R,...Xd(i,e.sc)});return}let n=Sn(t.seed),s=I=>I[Math.floor(n()*I.length)],{kind:r}=Bo(t),o=(r==="nan"?.86:.89)+n()*.16,l=.91+n()*.24,c=new Bt().makeScale(o*l,o,o*l),a=i.geo("clay",c),h=a.verts,f=a.I.length,u=s(a_),d=r==="nan"?Hd[5]:s(Hd),p=s(l_),y=s(c_),g=s(h_),m=r==="grump",_=r==="snob",M=r==="nan"||r==="gush",v=M?.58:_?.68:.82,T=M?.235:.2;a.lathe([[T-.012,v-.004],[T,v],[T+.004,v+.03],[.178,1.05],[.193,1.22],[.215,1.33],[.19,1.39],[.07,1.435]],12,{sz:.66,c:(I,N)=>Qt(u,.84+.16*Math.min(1,(N[1]-v)/.5))}),a.tube([[0,1.39,0],[0,1.55,0]],.056,8,p),_||M||r==="tired"?(a.ball([0,1.43,0],.16,.067,.129,10,4,g),a.tube([[.09,1.43,.074],[.097,1.32,.119],[.058,1.15,.135],[.092,1.03,.15]],.036,6,g),a.ball([.092,1.04,.15],.038,.018,.038,6,3,Vd)):a.lathe([[.14,1.418],[.107,1.455],[.067,1.46]],10,{sz:.76,c:g});for(let I=0;I<4;I++)a.ball([0,.94+I*.118,I<2?-.126:-.138],.016,.016,.012,5,2,p0);if(r==="naive"||r==="tired"){for(let I of[-1,1])a.tube([[I*.14,1.12,-.07],[I*.134,1.396,-.075],[I*.134,1.42,.01],[I*.12,1.26,.16]],.019,5,zo);a.ball([0,1.145,.154],.16,.212,.105,9,6,g),a.ball([0,1.085,.233],.111,.074,.043,8,4,zo),a.ball([0,1.105,.276],.016,.016,.009,5,2,p0)}let S=[],x=[];for(let I of[-1,1])S.push(a.verts),a.ball([I*.09,.048,-.04],.065,.049,.134,8,4,r==="wit"?g:u_),a.tube([[I*.09,.062,0],[I*.09,.48,.006],[I*.094,.9,0]],N=>.061+.028*N,7,y);for(let I of[-1,1]){x.push(a.verts);let N=[I*.2,1.338,0],C=[I*.254,1.08,.015],R=[I*.244,.86,-.045];_&&(C=[I*.278,1.03,.124],R=[I*.044,.985,.166]),m&&(C=[I*.31,.98,-.17],R=[-I*.085,1.17+.038*I,-.184]),r==="gush"&&(C=[I*.29,1,-.16],R=[I*.042,1.32,-.196]),a.ball(N,.058,.058,.058,7,4,u),a.tube(Wd(N,C,R,7),z=>.058-.014*z,7,z=>z>.79?Qt(u,.62):u),a.ball(R,.046,.056,.046,7,4,p),r==="nan"&&I===1&&(a.tube(Wd([.24,.78,-.122],[.24,.97,-.05],[.24,.78,.042]),.012,4,zo),a.ball([.242,.715,-.046],.062,.116,.14,8,5,zo),a.ball([.303,.756,-.046],.012,.02,.02,6,3,p0))}let b=a.verts,w=[0,1.61,-.012],A=_||r==="nan";a.ball(w,.127,.149,.133,12,8,p),a.ball([0,1.586,-.141],.022,.019,.024,7,4,Qt(p,.89));for(let I of[-1,1]){a.ball([I*.122,1.592,-.003],.02,.034,.024,6,4,p),a.ball([I*.049,1.612,-.134],.0115,.018,.01,6,4,Lr);let N=m?-.014:r==="wit"&&I>0?.014:0;if(a.tube([[I*.027,1.653+N,-.141],[I*.051,1.658,-.133],[I*.075,1.647,-.119]],.005,4,d),A){let C=Array.from({length:13},(R,z)=>[I*.051+.04*Math.cos(z*Math.PI/6),1.612+.036*Math.sin(z*Math.PI/6),-.153]);a.tube(C,.005,4,Lr),a.tube([[I*.09,1.612,-.153],[I*.13,1.62,-.02]],.005,4,Lr)}}A&&a.tube([[-.013,1.613,-.153],[.013,1.613,-.153]],.005,4,Lr);let L=m?-.009:_||r==="tired"?.004:.015;a.tube([[-.032,1.548+L,-.133],[0,1.548,-.135],[.032,1.548+L,-.133]],.005,5,Lr);let P=new Bt().makeTranslation(...w).multiply(new Bt().makeRotationX(.66));if(a.xf(c.clone().multiply(P)).ball([0,0,0],.14,.164,.148,12,6,d,-.17,1),a.xf(c),r==="nan"&&a.ball([0,1.73,.087],.085,.079,.082,9,5,d),r==="gush")for(let I of[-1,1])a.ball([I*.079,1.71,.089],.084,.086,.079,8,5,d);if(r==="wit")a.ball([0,1.678,-.009],.145,.14,.15,12,5,g,0),a.lathe([[.149,1.668],[.149,1.701],[.141,1.71]],12,{z:-.009,c:Qt(g,.75)}),a.ball([0,1.832,0],.046,.046,.046,8,4,Vd);else if(_||m||r==="naive"){let I=_?Lr:m?zo:g;a.ball([0,1.701,-.02],_?.19:.139,_?.018:.034,.2,12,4,I),a.lathe([[.147,1.691],[.151,1.733],[.122,_?1.82:1.775],[0,_?1.811:1.794]],12,{z:-.009,c:I}),_&&a.lathe([[.153,1.716],[.155,1.742]],12,{z:-.009,c:g})}else r==="tired"&&a.ball([0,1.524,.084],.121,.151,.075,10,6,d);t.height=o*(r==="wit"?1.88:1.81);let B=[h,...S,...x,b,a.verts];ic.size>=f_&&ic.clear();let E=Float32Array.from(a.P.slice(h*3)),O=Float32Array.from(a.N.slice(h*3));ic.set(t.seed,{sc:o,kind:r,height:t.height,bounds:B.map(I=>I-h),P:E,N:O,U:Float32Array.from(a.U.slice(h*2)),C:Float32Array.from(a.C.slice(h*3)),I:Uint16Array.from(a.I.slice(f),I=>I-h)}),(i.actors||=[]).push({who:t,sc:o,kind:r,bounds:B,pos:E,norm:O,...Xd(i,o)})}var Nr="#8a4b2b",sc="#5d3020",Go="#e6a342",qd="#b5332c",g0="#fbf1da",d_="#3a4a78",p_=.5;function Zd(i){let[t,e,n,s]=i.add((l,c,a)=>{l.fillStyle="#fff",l.textAlign="center",l.textBaseline="middle",l.font=`400 100px ${Jh}`,l.fillText("GUEST BOOK",c/2,a/2+4,c-24)}),r=(e+s)/2,o=(s-e)*.125;return[[t,r-o],[n,r-o],[n,r+o],[t,r+o]]}function Yd(i,t,e,n){let l=c=>e+.034*Math.sin(Math.min(1,c*1.25)*Math.PI)*(1-c*.35)+.012*(1-c);return Yn(i,0,0,0,n,(c,a)=>{for(let h=0;h<8;h++){let f=h/8,u=(h+1)/8,d=t*f*.3,p=t*u*.3,y=Qt(a,.74+.3*Math.min(1,f*3.5)),g=Qt(a,.74+.3*Math.min(1,u*3.5));c.quad([d,l(f),.2],[p,l(u),.2],[p,l(u),-.2],[d,l(f),-.2],{c:[y,g,g,y],face:[0,9,0]}),c.quad([d,e-.02,.2],[p,e-.02,.2],[p,l(u),.2],[d,l(f),.2],{c:Qt(a,.8),face:[0,0,9]})}c.quad([t*.3,e-.02,.2],[t*.3,e-.02,-.2],[t*.3,l(1),-.2],[t*.3,l(1),.2],{c:Qt(a,.72),face:[t*9,0,0]})}),(c,a)=>[c*t,l(c/.3)+.004,a]}function m_(){let i=ue(null);be(i,0,.035,0,.29,.31,.07,sc,28),be(i,0,.095,0,.21,.25,.05,Nr,28),be(i,0,.17,0,.075,.15,.1,Nr,20),be(i,0,.47,0,.058,.075,.52,Nr,20),De(i,0,.5,0,.092,.075,.092,Nr),be(i,0,.235,0,.086,.086,.022,Go,20),be(i,0,.735,0,.086,.066,.022,Go,20),be(i,0,.82,0,.15,.06,.15,Nr,20);let t=ue(i,0,.97,0);t.rotation.x=p_,dt(t,0,0,0,.8,.045,.56,Nr),dt(t,0,-.032,0,.72,.03,.48,sc),dt(t,0,.038,.262,.8,.055,.034,sc),dt(t,0,.034,.015,.66,.02,.44,qd);let e=Yd(t,-1,.062,g0),n=Yd(t,1,.062,g0);t.children.slice(-2).forEach(o=>{o.position.z=.015});let s=(o,l,c,a,h=.0032,f=d_)=>{let u=[];for(let d=0;d<=6;d++){let p=o(l+(c-l)*d/6,a+.004*Math.sin(d*2.6+a*40));p[2]+=.015,u.push(p)}Cn(t,u,h,f)};for(let o=0;o<6;o++)s(e,.27,.07+o*37%5*.018,-.135+o*.05);s(e,.13,.06,.165,.005,qd);for(let o=0;o<3;o++)s(n,.06,.25-o*23%4*.02,-.135+o*.05);s(n,.17,.25,.025,.005,"#2f7f74"),Cn(t,[[.012,.082,-.2],[.012,.08,.05],[.014,.085,.22],[.02,.07,.288],[.026,-.05,.296]],.008,"#e6a342"),Qe(t,[.09,.118,.17],[.245,.112,.075],.011,"#253b6e"),Qe(t,[.075,.112,.179],[.09,.118,.17],.006,Go),si(t,.36,.028,-.2,.012,.004,Go);let r=ue(i,0,.71,.255);r.rotation.x=-.12,dt(r,0,0,0,.6,.155,.026,sc),dt(r,0,0,.012,.565,.12,.014,g0);for(let o of[-1,1])Qe(i,[o*.22,.785,.246],[o*.22,.86,.2],.008,Go);return ue(r,0,0,.0215,(o,l,c)=>o("title").quad([-.265,-.0497,0],[.265,-.0497,0],[.265,.0497,0],[-.265,.0497,0],{c:at("#8f2520"),uv:c})),i.updateMatrixWorld(),i}var x0=null;function Jd(i,t,e){x0=x0||m_(),cn(i.geo("shade",t),0,0,.003,[[0,qn("#3b2a1c",.55)],[1,[1,1,1]]],18,.52,.46);let n=new Bt;x0.traverse(s=>{s.draw&&(n.multiplyMatrices(t,s.matrixWorld),s.draw(r=>i.geo(r,n),!1,e))})}var rc=Math.PI/180,y0=i=>ke(2*Math.atan(Math.tan(39*rc)/i)/rc,46,80),Kd={label:i=>[i.all.items.length>160?4096:2048,384,128,i.all.items.length,{}],plaque:i=>[2048,682,150,i.areas.reduce((t,e)=>t+e.bays.filter(n=>n.wing||n.link||n===e.rope).length,0),{}],title:i=>[2560,640,480,i.all.wings.length+Number(s0(i))+ +!!i.book,{mask:!0}]},$d=22,oc=class{constructor(t,e){this.canvas=t,this.pics=e,this.atlasInfo={rects:{}};let n=this.renderer=new Dl({canvas:t,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"});n.setClearColor(1775380,1),this.scene=new Kr,this.scene.matrixWorldAutoUpdate=!1,this.root=new In,this.root.matrixAutoUpdate=!1,this.marks=new In,this.groups=new Map,this.scene.add(this.root,this.marks),this.camera=new An(60,1,.1,170),this.camera.rotation.order="YXZ";let s=document.createElement("canvas");s.width=s.height=4;let{M:r,T:o,aniso:l,setShine:c}=ld(n,Lo(s,1));this.M=r,this.T=o,this.aniso=l,this.setShine=c,this.sheets={},this.byZone=new Map,this.zoneOn=new Map,this.zoneOf=new Map,this.overlays=new Map,this.hiTex=new Map,this.gen=0,this.stamp=0,this.size={w:1,h:1,dpr:1},this.quality={ratio:1,mirror:!0},this.fov0=60,this.dirty=!0,this.cullOn=!0,this.quad=this.unitQuad();let a=new He(new io(.17,.235,48).rotateX(-Math.PI/2),new ti({color:15918796,transparent:!0,opacity:0,depthWrite:!1}));a.renderOrder=5,a.visible=!1,a.matrixAutoUpdate=!1,this.ring=a,this.marks.add(a)}setAtlas(t,e){let n=this.M.paint.map;t.anisotropy=this.aniso,this.M.paint.map=t,this.M.paint.needsUpdate=!0,this.atlasInfo=e,n&&n!==t&&n.dispose(),this.dirty=!0}forget(){for(let t of this.hiTex.keys())this.dropHi(t)}dropHi(t){let{tex:e}=this.hiTex.get(t);this.hiTex.delete(t),e&&(e.dispose(),e.image.width=0)}get maxTex(){return this.renderer.capabilities.maxTextureSize||4096}unitQuad(){let t=new Vn,e=pt([1,1,1],.93);return t.setAttribute("position",new We([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setAttribute("uv",new We([0,0,1,0,1,1,0,1],2)),t.setAttribute("color",new We([...e,...e,1,1,1,1,1,1],3)),t.setIndex([0,1,2,0,2,3]),t}sizeSheets(t){for(let s of Object.keys(Kd)){let[r,o,l,c,a]=Kd[s](t),h=Math.floor(r/o),f=Math.max(1,Math.ceil(c/h))*l,u=this.sheets[s];if(u&&u.w===r&&u.h===f){u.clear();continue}u&&u.tex.dispose(),this.sheets[s]=new Hl(r,f,o,l,{aniso:this.aniso,...a})}let e=this.M,n=this.sheets;e.label.map!==n.label.tex&&(e.label.map=n.label.tex,e.label.needsUpdate=!0),e.plaque.map!==n.plaque.tex&&(e.plaque.map=n.plaque.tex,e.plaque.needsUpdate=!0),e.title.alphaMap!==n.title.tex&&(e.title.alphaMap=n.title.tex,e.title.needsUpdate=!0)}clear(){for(let t of this.byZone.values())for(let e of t)e.parent.remove(e),e.userData.twin||e.geometry.dispose();this.byZone.clear(),this.zoneOn.clear(),this.zoneOf.clear();for(let t of this.overlays.values())t.mesh&&(t.mesh.parent.remove(t.mesh),t.mesh.material.dispose());this.overlays.clear();for(let t of this.groups.values())this.root.remove(t.g);this.groups.clear(),this.gen++}build(t,e=t){let n=performance.now();this.clear(),this.visitors=new nc,this.sizeSheets(t);let s=s0(t)?wd(this.sheets.title):null,r=t.book?Zd(this.sheets.title):null,o=new Map;for(let a of t.areas){let h=a.frame,f={g:new In,real:new In,mirror:new In,over:new In};f.g.matrixAutoUpdate=!1,f.g.matrix.makeRotationY(h.rot).setPosition(h.x,h.y,h.z),f.mirror.scale.y=-1,f.mirror.visible=this.quality.mirror,f.g.add(f.real,f.mirror,f.over),this.root.add(f.g),this.groups.set(a.id,f);let u=(p,y=null)=>{let g=p==="hall"&&a.sub?"hall@"+a.id:p,m=o.get(g);return m||(o.set(g,m=new Bl(g)),m.area=a,m.wing=y||a.wings.find(_=>_.id===p)||null,m.fx=p.startsWith("fx:")),m};md(a,u,this.sheets);for(let p of a.wings)if(Ld(a,p,u(p.id,p),{sheets:this.sheets,giftLabels:s,atlas:this.atlasInfo,fx:y=>u("fx:"+y)}),a.deco!==p.id)for(let y of p.people)m0(u(p.id,p),y);for(let p of a.hallPeople)m0(u("hall"),p);a.book&&Jd(u("hall"),Yl(null,a.book.x,a.book.z,a.book.ry),r);let d=a.sub?"hall:"+a.id:"hall";a.centre&&ql(u(a.deco===d||a.fx&&a.fx.slot==="centre"&&a.fx.room===d?"fx:centre":"hall"),new Bt,a.centre.p,7)}let l=0,c=0;for(let[a,h]of o){let f=[],u=this.groups.get(h.area.id);for(let d of Object.keys(h.g)){let p=h.g[d];if(p.empty)continue;if(!this.M[d])throw new Error("no material for "+d);let y=p.build();l+=y.index.count/3;let g=new He(y,this.M[d]);if(g.matrixAutoUpdate=!1,g.renderOrder=jh[d].order||0,g.userData={zone:a,bucket:d},u.real.add(g),f.push(g),jh[d].twin&&!h.notwin){let m=new He(y,this.M[d]);m.matrixAutoUpdate=!1,m.userData={zone:a,bucket:d,twin:!0},u.mirror.add(m),f.push(m)}}this.visitors.actors.push(...Fd(h,f)),c+=f.length,this.byZone.set(a,f),this.zoneOn.set(a,!0),this.zoneOf.set(a,{area:h.area,wing:h.wing,fx:h.fx,link:h.link})}return this.root0=t,this.setArea(e),this.built={ms:Math.round(performance.now()-n),tris:l,zones:o.size,meshes:c},this.dirty=!0,this.built}setArea(t){this.plan=t,this.root.matrix.copy(this.groups.get(t.id).g.matrix).invert(),this.scene.updateMatrixWorld(!0),this.dirty=!0}resize(t,e,n){this.size={w:t,h:e,dpr:n};let s=this.renderer;s.setPixelRatio(Math.min(n||1,2)*this.quality.ratio),s.setSize(t,e,!1),this.camera.aspect=t/e,this.fov0=y0(t/e),this.camera.updateProjectionMatrix(),this.dirty=!0}setQuality(t){Object.assign(this.quality,t);for(let e of this.groups.values())e.mirror.visible=this.quality.mirror;this.setShine(this.quality.mirror?1:0),this.renderer.setPixelRatio(Math.min(this.size.dpr||1,2)*this.quality.ratio),this.renderer.setSize(this.size.w,this.size.h,!1),this.dirty=!0}place(t,e,n,s,r){let o=this.camera;o.position.set(t,ft.eye+(this.plan?this.plan.floorY(t,e):0),e),o.rotation.set(s,n,0),r&&Math.abs(o.fov-r)>1e-4&&(o.fov=r,o.updateProjectionMatrix()),this.eye={x:t,z:e,yaw:n,pitch:s},this.dirty=!0}setRing(t,e,n){let s=this.ring;s.visible=n>.01,s.visible&&(s.matrix.makeTranslation(t,.006+(this.plan?this.plan.floorY(t,e):0),e),s.updateMatrixWorld(!0),s.material.opacity=n),this.dirty=!0}cull(){let t=this.plan,e=this.eye;if(!t||!e)return;let n=new Map,s=new Map,r=new Map,[o,l]=Be(t.entry.psi,e.x,e.z),c=Math.abs(o)<=zt+.3,a=l>=t.R-.4,h=!t.sub&&c&&l>t.R+ft.vest-.5,f=t.sub||c||!a,u=!1,d=!0,p=this.camera,y=Math.tan(p.fov*rc/2),g=y*p.aspect,m=Math.cos(e.pitch)-y*Math.abs(Math.sin(e.pitch));if(!this.cullOn||m<=.05)u=!0;else{let _=Math.atan(g/m)+5*rc,M=[-_,_],v=(I,N)=>{let C=de(Ve(e.x,e.z,I[0],I[2])-e.yaw),R=de(Ve(e.x,e.z,N[0],N[2])-e.yaw-C),z=Math.min(C,C+R),U=Math.max(C,C+R),V=(z+U)/2,Z=Math.round(V/(Math.PI*2))*Math.PI*2;return[z-Z,U-Z]},T=(I,N)=>I[0]<=N[1]&&I[1]>=N[0],S=(I,N)=>[Math.max(I[0],N[0]),Math.min(I[1],N[1])],x=I=>I[0]>I[1],b=(I,N,C=t)=>{let R=Lt(I.psi,-zt,0,N),z=Lt(I.psi,zt,0,N);if(C===t)return v(R,z);let U=Yi(C,t,R[0],R[2]),V=Yi(C,t,z[0],z[2]);return v([U[0],0,U[1]],[V[0],0,V[1]])},w=null,A=!1;for(let I of t.wings){let[N,C]=Be(I.psi,e.x,e.z);if(Math.abs(N)<=I.hw+.1&&C>t.R-.4&&C<I.r1+.1){w=I,A=C>t.r0+.3;break}}s.set(t.id,!0);let L=M;if(w&&A){L=S(M,b(w,t.r0)),x(L)?s.set(t.id,!1):L=S(L,b(w,t.R));for(let I of t.wings)n.set(I.id,I===w||!x(L)&&T(L,b(I,t.R)))}else for(let I of t.wings)n.set(I.id,I===w||T(M,b(I,t.R)));!t.sub&&!a&&(d=!x(L)&&T(L,b(t.entry,t.R)));let P=(I,N,C,R,z)=>{if(!N||x(N))return[null,null];let[U,V]=Be(C.psi,e.x,e.z),Z=I===t&&Math.abs(U)<zt+.3&&V>t.R-.4?N:S(N,b(C,I.R,I));if(x(Z))return[null,null];let W=S(Z,b(z,R.R,R));return[Z,x(W)?null:W]},B=(I,N)=>{s.set(I.id,!!N);for(let C of I.wings)n.set(C.id,!!N&&T(N,b(C,I.R,I)))},E=t.sub?t.root:t,O=L;if(t.sub){let[I,N]=P(t,L,t.entry,E,t.via);r.set(t.id,!!I),B(E,N),O=N}for(let I of t.areas){if(I===t||I===E)continue;let[N,C]=P(E,O,I.via,I,I.entry);r.set(I.id,!!N),B(I,C)}}for(let[_,M]of this.byZone){let v=this.zoneOf.get(_),T=_==="exterior"?h:_==="door:garden"?h||f&&d&&s.get(v.area.id)!==!1:u||(v.link?r.get(v.link.id)!==!1:v.wing?n.get(v.wing.id)!==!1:v.fx&&v.area===t||s.get(v.area.id)!==!1);if(this.zoneOn.get(_)!==T){this.zoneOn.set(_,T);for(let S of M)S.visible=T}}}hi(t){let e=t.src,n=this.hiTex.get(e);return n||(n={tex:null,at:0},n.ready=this.pics.hi(t).then(s=>this.hiTex.get(e)!==n?(s.width=0,null):(n.tex=Lo(s,this.aniso),n.tex)),n.ready.catch(()=>{this.hiTex.get(e)===n&&this.hiTex.delete(e)}),this.hiTex.set(e,n)),n.at=++this.stamp,n.ready}sharpen(t){let e=this.gen,n=new Map;for(let o of t)o.d&&n.size<$d&&n.set(o.id,o);for(let[o,l]of this.overlays)n.has(o)||(l.mesh&&(l.mesh.parent.remove(l.mesh),l.mesh.material.dispose(),this.dirty=!0),this.overlays.delete(o));let s=new Set([...n.values()].map(o=>o.src)),r=[...this.hiTex].filter(([o])=>!s.has(o)).sort((o,l)=>l[1].at-o[1].at);for(let[o]of r.slice($d-s.size))this.dropHi(o);for(let[o,l]of n){if(this.overlays.has(o)){let a=this.hiTex.get(l.src);a&&(a.at=++this.stamp);continue}let c={mesh:null};this.overlays.set(o,c),this.hi(l).then(a=>{if(!a||this.gen!==e||this.overlays.get(o)!==c)return;let h=new He(this.quad,new ti({map:a,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));h.matrixAutoUpdate=!1,h.matrix.copy(c0(l)).multiply(new Bt().makeTranslation(0,0,.0128)).multiply(new Bt().makeScale(l.w,l.h,1)),this.groups.get(l.wing.area).over.add(h),h.updateMatrixWorld(!0),c.mesh=h,this.dirty=!0},()=>{this.overlays.get(o)===c&&this.overlays.delete(o)})}}render(){this.cull(),this.renderer.render(this.scene,this.camera),this.dirty=!1}stats(){let t=this.renderer.info;return{calls:t.render.calls,triangles:t.render.triangles,geometries:t.memory.geometries,textures:t.memory.textures,built:this.built,zones:[...this.zoneOn].filter(([,e])=>e).map(([e])=>e)}}};var Jn=Math.PI/180,tn=(i,t,e)=>Math.max(t,Math.min(e,i)),ac=ft.archW/2,g_=ft.spring,Tn={lo:-52*Jn,hi:72*Jn,zoom:3.4,turn:2.7},x_=4.2,jd=3.6,y_=.64,__=3.4;function Qd(i,t){let e=Math.max(tn(2.6+.26*i,3,6),i/x_),n=tn(i/2.5,.55,1)*tn(e/6,1,2),s=.42*n,r=.62*n;t=tn(t,0,Math.min(e,1.25*i/(s+r)));let o=s*(t+e)/2,l=r*e/2;o+l>i&&(e=(2*i-s*t)/(s+r),o=s*(t+e)/2,l=r*e/2);let c=Math.max(0,(i-o-l)/e);return{len:i,v0:t,vc:e,ta:s,td:r,tc:c,da:o,T:s+c+r}}function v_(i,t){if(t<=0)return 0;if(t>=i.T)return i.len;if(t<i.ta){let n=t/i.ta;return i.v0*t+(i.vc-i.v0)*i.ta*(n*n*n-n*n*n*n/2)}if(t<i.ta+i.tc)return i.da+i.vc*(t-i.ta);let e=(i.T-t)/i.td;return i.len-i.vc*i.td*(e*e*e-e*e*e*e/2)}function _0(i,t){if(t<=0)return i.v0;if(t>=i.T)return 0;if(t<i.ta){let n=t/i.ta;return i.v0+(i.vc-i.v0)*n*n*(3-2*n)}if(t<i.ta+i.tc)return i.vc;let e=(i.T-t)/i.td;return i.vc*e*e*(3-2*e)}function kr(i,t){let{pts:e,acc:n}=i;if(t<=0)return e[0];if(t>=i.len)return e[e.length-1];let s=0,r=n.length-1;for(;r-s>1;){let a=s+r>>1;n[a]<=t?s=a:r=a}let o=(t-n[s])/(n[r]-n[s]||1),l=e[s],c=e[r];return[l[0]+(c[0]-l[0])*o,l[1]+(c[1]-l[1])*o]}function tp(i,t,e,n,s,r,o){let l=Math.max(1,Math.ceil(r/.008)),c=r/l,a=1/(n*n),h=2/n;for(let f=0;f<l;f++){let u=o?de(e-i):e-i;t+=(a*u-h*t)*c,t>s?t=s:t<-s&&(t=-s),i+=t*c}return[o?de(i):i,t]}var lc=class{constructor(t,e={}){this.world=t,this.hooks=e,this.plan=null,this.el=null,this.x=0,this.z=0,this.yaw=0,this.pitch=0,this.zoom=1,this.zoomT=1,this.vy=0,this.vp=0,this.fling=!1,this.walk=null,this.hold=null,this.tele=null,this.ring={x:0,z:0,a:0,to:0,sx:NaN,sz:NaN,sa:-1},this.w=1,this.h=1,this.inset={top:0,bottom:0},this.ctx={where:"",wing:null,item:null,bay:null,canBack:!1,walking:!1},this.ptr=new Map,this.drag=null,this.pinch=null,this.hov=null,this.locked=!1,this.since=0,this.tick=0,this.last={x:NaN,z:NaN,yaw:NaN,pitch:NaN,fov:NaN},this._a={},this._aim={yaw:null,pitch:null,tau:.25,cap:Tn.turn}}say(t,...e){let n=this.hooks[t];return n?n(...e):void 0}setPlan(t,e=t){this.root=t,this.useArea(e),this.last.x=NaN,this.walk=null,this.hold=null,this.tele=null,this.fling=!1,this.ctx={where:"",wing:null,item:null,bay:null,canBack:!1,walking:!1}}useArea(t){this.plan=t,this.bayAt=new Map;for(let e of t.bays)this.bayAt.set(this.slot(e.psi),e)}switchTo(t){let e=this.plan,n=(a,h)=>Yi(e,t,a,h),s=a=>Hf(e,t,a),r=e.frame.y-t.frame.y;[this.x,this.z]=n(this.x,this.z),this.yaw=s(this.yaw);let o=this.walk,l=this.hold,c=this.ring;if(o){if(o.path.pts=o.path.pts.map(a=>n(a[0],a[1])),o.end.yaw!=null&&(o.end.yaw=s(o.end.yaw)),o.point){let a=n(o.point[0],o.point[2]);o.point=[a[0],o.point[1]+r,a[1]]}o.lastYaw=s(o.lastYaw),o.item=null}if(l&&l.yaw!=null&&(l.yaw=s(l.yaw),l.bay=null),[c.x,c.z]=n(c.x,c.z),this.useArea(t),this.world.setArea(t),this.last.x=NaN,this.say("area",t),o&&o.next){let a=o.next;o.next=null,a()}}linkTo(t){let e=this.plan;return e===t?null:e.sub?e.entry:t.via}cross(t,e){let n=this.plan;if(!t||n===t){e();return}if(n.sub&&t.sub){this.cross(this.root,()=>this.cross(t,e));return}let s=this.linkTo(t),r=Lt(s.psi,0,0,n.R+s.link.own+.5);this.goTo(r[0],r[2],{yaw:s.psi,next:e})}toLink(t){let e=t.link.area,n=this.plan;this.cross(e,()=>{if(e.sub){let o=this.midSpot();this.goTo(o.x,o.z,{yaw:o.yaw});return}let s=n.via||e.entry,r=Lt(s.psi,0,0,e.R-2.6);this.goTo(r[0],r[2],{yaw:de(s.psi+Math.PI)})})}slot(t){let e=this.plan.N;return(Math.round(t/this.plan.step)%e+e)%e}resize(t,e){this.w=t,this.h=e,this.last.fov=NaN}tans(){let t=Math.tan(this.world.fov0*Jn/2)/this.zoom;return[t*this.w/this.h,t]}fovNow(){return 2*Math.atan(Math.tan(this.world.fov0*Jn/2)/this.zoom)/Jn}ray(t,e){let n=Math.sin(this.yaw),s=Math.cos(this.yaw),r=Math.sin(this.pitch),o=Math.cos(this.pitch),[l,c]=this.tans(),a=(2*t/this.w-1)*l,h=(1-2*e/this.h)*c,f=[-n*o+s*a+n*r*h,r+o*h,-s*o-n*a+s*r*h],u=Math.hypot(f[0],f[1],f[2]);return[f[0]/u,f[1]/u,f[2]/u]}stance(t){let e=Math.tan(this.world.fov0*Jn/2),n=e*this.w/this.h,s=tn((this.h-this.inset.top-this.inset.bottom)/this.h,.5,1);return qf(t,n*.94,e*s*.94)}pitchFor(t,e){let n=Math.tan(this.world.fov0*Jn/2);return Math.atan2(t.cy-ft.eye,e)-Math.atan((this.inset.bottom-this.inset.top)*n/this.h)}spaceAt(t,e,n={}){let s=this.plan,r=this.bayAt.get(this.slot(Math.atan2(-t,-e))),[o,l]=Be(r.psi,t,e);if(n.bay=r,n.lx=o,n.d=l,n.floor=0,l<=s.R)return n.kind="hall",n.top=s.H+ft.corniceH,n;if(r.kind==="wall")return null;let c=Math.abs(o),a=r.wing;if(a&&l>s.r0)return c>a.hw||l>a.r1?null:(n.kind="room",n.top=ft.galH,n);let h=a?s.r0:r.kind==="entry"?s.R+ft.vest:r.kind==="rope"?s.R+__:r.kind==="link"?s.R+r.link.own+.6:s.R+.4;return c>ac||l>h?null:(n.kind="tunnel",n.floor=s.floorY(t,e),n.top=n.floor+g_+Math.sqrt(ac*ac-o*o),n)}cast(t,e){let n=this._a,s=80;if(!this.spaceAt(t[0],t[2],n))return null;let r=0,o=n.kind,l=n.bay;for(let c=.1;;c+=.1){let a=Math.min(c,s),h=t[1]+e[1]*a,f=this.spaceAt(t[0]+e[0]*a,t[2]+e[2]*a,n);if(!f||h>f.top||h<=f.floor){let u=r,d=a;for(let _=0;_<9;_++){let M=(u+d)/2,v=this.spaceAt(t[0]+e[0]*M,t[2]+e[2]*M,n),T=t[1]+e[1]*M;v&&T<=v.top&&T>v.floor?(u=M,o=v.kind,l=v.bay):d=M}let p=t[0]+e[0]*d,y=t[1]+e[1]*d,g=t[2]+e[2]*d,m=this.spaceAt(p,g,n);return m&&y<=m.floor?{kind:"floor",t:d,x:p,y:m.floor,z:g,from:m.kind,bay:m.bay}:{kind:"wall",t:d,x:p,y,z:g,from:o,bay:l,roof:!!m&&y>m.top}}if(o=f.kind,l=f.bay,r=a,a>=s)break}return null}sees(t){let e=[this.x,this.z];return ks(this.plan,e,[t.pos[0]+t.nrm[0]*.15,t.pos[2]+t.nrm[2]*.15])>.999}pickItem(t,e,n){let s=this.plan,r=2*this.tans()[1]/this.h,o=null;for(let l of s.wings)for(let c of l.items){let a=c.nrm,h=(t[0]-c.pos[0])*a[0]+(t[2]-c.pos[2])*a[2];if(h<.25)continue;let f=e[0]*a[0]+e[2]*a[2];if(f>-.02)continue;let u=-h/f;if(u>70)continue;let d=t[0]+e[0]*u,p=t[1]+e[1]*u,y=t[2]+e[2]*u,g=(d-c.pos[0])*c.right[0]+(y-c.pos[2])*c.right[2],m=p-c.cy,_=Math.max(1e-4,n*r*u),M=_/Math.max(.25,-f),v=Math.max((Math.abs(g)-c.ow/2)/M,(Math.abs(m)-c.oh/2)/_,0);if(c.label&&(v=Math.min(v,Math.max((Math.abs(g-c.label.x)-Mi.w/2)/M,(Math.abs(m-c.label.y)-Mi.h/2)/_,0))),v>1||o&&(v>o.miss+1e-6||v>o.miss-1e-6&&u>o.t))continue;let T=tn(g,-c.ow/2,c.ow/2);ks(s,[t[0],t[2]],[c.pos[0]+c.right[0]*T+a[0]*.15,c.pos[2]+c.right[2]*T+a[2]*.15])<.999||(o={it:c,miss:v,t:u})}return o&&o.it}pickBook(t,e,n){let s=this.plan.book,r=e[0]*e[0]+e[2]*e[2];if(!s||r<1e-4)return 0;let o=((s.x-t[0])*e[0]+(s.z-t[2])*e[2])/r,l=t[1]+e[1]*o,c=n*2*this.tans()[1]/this.h*o;return o<.2||o>16||l<-c||l>s.height+c||Math.hypot(t[0]+e[0]*o-s.x,t[2]+e[2]*o-s.z)>s.hit+c||ks(this.plan,[t[0],t[2]],[s.x,s.z])<.999?0:o}pickPerson(t,e,n){let s=this.plan,r=2*this.tans()[1]/this.h,o=e[0]*e[0]+e[2]*e[2];if(o<1e-4)return null;let l=null;for(let c of s.people){let a=((c.x-t[0])*e[0]+(c.z-t[2])*e[2])/o;if(a<.4||a>14||l&&a>l.t)continue;let h=t[1]+e[1]*a,f=t[0]+e[0]*a-c.x,u=t[2]+e[2]*a-c.z,d=Math.hypot(f,u);(h<.1||h>(c.height||1.85)||d>(c.hit||.24)+n*r*a)&&(!c.hitProp||d>1.1||!c.hitProp(t,e))||ks(s,[t[0],t[2]],[c.x,c.z])<.999||(l={who:c,t:a})}return l}deepIn(t){return Be(t.psi,this.x,this.z)[1]>this.plan.r0+.2}pick(t,e,n=6){let s=[this.x,ft.eye+this.plan.floorY(this.x,this.z),this.z],r=this.ray(t,e),o=this.pickPerson(s,r,n),l=this.pickBook(s,r,n);if(l&&!(o&&o.t<l))return{kind:"book"};if(o)return{kind:"person",who:o.who};let c=this.pickItem(s,r,n);if(c)return{kind:"item",item:c};let a=this.cast(s,r);if(!a)return null;if(a.kind!=="floor"&&!a.roof&&a.t<5){let p=this.pickItem(s,r,46);if(p)return{kind:"item",item:p}}let h=this.plan,f=a.bay,u=f.wing,d=Sr(h,this.x,this.z);if(f.kind==="link"&&(a.from==="tunnel"||a.from==="hall"&&a.kind!=="floor"&&!a.roof&&a.y<=h.H+.1)){let p=f.link.kind==="stairs"&&!h.sub;if(a.kind!=="floor"||p&&Be(f.psi,a.x,a.z)[1]>h.R+ft.stairLand-.2||!Zi(h,a.x,a.z))return{kind:"link",bay:f}}if(a.kind==="floor"){if(f.kind==="rope"&&a.from==="tunnel")return{kind:"soon"};let p=a.x,y=a.z;if(!Zi(h,p,y)){let g=ms(h,p,y);if(Math.hypot(g[0]-p,g[1]-y)>1.7)return null;p=g[0],y=g[1]}for(let g of h.people){let m=p-g.x,_=y-g.z,M=Math.hypot(m,_),v=(g.space||.5)+.12;if(M>=v)continue;let T=Math.hypot(r[0],r[2])||1,S=M>.001?m/M:-r[0]/T,x=M>.001?_/M:-r[2]/T;p=g.x+S*(v+.04),y=g.z+x*(v+.04)}if(!Zi(h,p,y)){let g=ms(h,p,y);p=g[0],y=g[1]}return Math.hypot(p-this.x,y-this.z)<.25?null:{kind:"floor",x:p,z:y}}return a.from==="hall"?a.roof||a.y>h.H+.1?null:f.kind==="wing"?{kind:"room",wing:u}:f.kind==="rope"?{kind:"soon"}:f.kind==="entry"?{kind:"door"}:this.towards(a,r):a.from==="tunnel"?f.kind==="wing"?d===u.id&&this.deepIn(u)?{kind:"out",wing:u}:{kind:"room",wing:u}:f.kind==="rope"?{kind:"soon"}:f.kind==="entry"?{kind:"door"}:this.towards(a,r):d!==u.id||!this.deepIn(u)?{kind:"room",wing:u}:a.roof||a.y>ft.rail+.15?null:Be(u.psi,a.x,a.z)[1]<h.r0+.3?{kind:"out",wing:u}:this.towards(a,r)}towards(t,e){let n=Math.hypot(e[0],e[2]);if(n<.2||t.t*n<2.1)return null;let s=this.plan,r=t.x-e[0]/n*1.5,o=t.z-e[2]/n*1.5;if(!Zi(s,r,o)){let l=ms(s,r,o);r=l[0],o=l[1]}return Math.hypot(r-this.x,o-this.z)<.5?null:{kind:"wall",x:r,z:o,look:[t.x,ft.eye+tn(t.y-ft.eye,-.25,.25),t.z]}}isAt(t){let e=this.x-t.pos[0],n=this.z-t.pos[2],s=e*t.nrm[0]+n*t.nrm[2],r=e*t.right[0]+n*t.right[2];return s>.3&&s<=this.stance(t).back+.5&&Math.abs(r)<Math.max(.5,t.ow*.3)&&Math.abs(de(Ve(this.x,this.z,t.pos[0],t.pos[2])-this.yaw))<.5}act(t){if(t)switch(t.kind){case"item":if(this.walk&&this.walk.item===t.item)return;if(!t.item.d){this.isAt(t.item)?this.say("empty",t.item):this.toItem(t.item);break}this.isAt(t.item)?this.say("quick",t.item):this.toItem(t.item);break;case"floor":this.goTo(t.x,t.z,{keep:!0,level:!0,ring:!0});break;case"wall":this.goTo(t.x,t.z,{point:t.look,ring:!0});break;case"room":this.toRoom(t.wing.id);break;case"out":this.toHall(t.wing);break;case"spot":this.goTo(t.x,t.z,{yaw:t.yaw});break;case"person":this.say("chat",t.who);break;case"book":this.toBook();break;case"soon":this.say("soon");break;case"door":this.toDoor();break;case"link":this.toLink(t.bay);break}}toItem(t){if(!t)return;if(t.wing&&t.wing.area!==this.plan.id){this.cross(xi(this.root,t.wing.area),()=>this.toItem(t));return}let e=this.stance(t);this.goTo(e.x,e.z,{item:t})}toRoom(t){let e=this.plan.wings.find(n=>n.id===t);if(e)this.goTo(e.enter.x,e.enter.z,{yaw:e.psi});else{let n=Vh(this.root,t);n&&this.cross(n,()=>this.toRoom(t))}}toHall(t){let e=this.plan,n=t||e.wings.find(r=>r.id===this.ctx.where);if(n){let r=Lt(n.psi,0,0,e.R-2.2);this.goTo(r[0],r[2],{yaw:de(n.psi+Math.PI)});return}let s=Lt(e.entry.psi,0,0,e.R*.45);this.goTo(s[0],s[2],{yaw:de(e.entry.psi+Math.PI)})}toRope(t){if(this.plan.sub){this.cross(this.root,()=>this.toRope(t));return}let e=this.plan;if(!e.rope)return;let n=Lt(e.rope.psi,0,0,Math.max(e.R-8.5,Math.min(e.R-3,(e.block||0)+1.1)));this.goTo(n[0],n[2],{yaw:e.rope.psi,pitch:.09,done:t})}viewSpot(){let t=this.plan,e=Lt(t.entry.psi,0,0,t.R*.6);return{x:e[0],z:e[2],yaw:de(t.entry.psi+Math.PI)}}midSpot(){let t=this.plan,e=Lt(t.entry.psi,0,0,Math.max(t.R*.22,(t.block||0)+1.1));return{x:e[0],z:e[2],yaw:de(t.entry.psi+Math.PI)}}walkIn(t,e){let n=this.plan,s=this.midSpot(),r=n.start;this.jump(r.x,r.z,r.yaw,t?.12:0),this.goTo(s.x,s.z,{yaw:s.yaw,done:e});let o=this.walk;if(!t||!o)return;let[l,,c]=Lt(n.entry.psi,0,0,n.R+ft.vest+t);this.x=l,this.z=c,o.path=Wh([[l,c],...o.path.pts]),o.prof=Qd(o.path.len,0),o.approach=t}skipApproach(){if(!this.walk?.approach)return;let t=this.plan.start;this.jump(t.x,t.z,t.yaw)}toBook(){let t=this.plan.book;t&&this.goTo(t.read[0],t.read[1],{point:[t.x,.95,t.z],faced:()=>this.say("book")})}toDoor(t={}){if(this.plan.sub){this.cross(this.root,()=>this.toDoor(t));return}let e=this.plan,n=Lt(e.entry.psi,0,0,e.R+ft.vest-3.5);this.goTo(n[0],n[2],{yaw:e.entry.psi,brisk:!!t.brisk,done:()=>this.say("door")})}toView(){let t=this.viewSpot();this.goTo(t.x,t.z,{yaw:t.yaw})}tourStep(t){let e=this.plan.tour;if(!e.length)return;let n=this.walk&&this.walk.item||this.ctx.item,s=this.ctx.wing,r;n?r=e[(n.index+t+e.length)%e.length]:s?r=t>0?s.items[0]:s.items[s.items.length-1]:r=t>0?e[0]:e[e.length-1],this.toItem(r)}goTo(t,e,n={}){this.skipApproach();let s=this.plan;if(!Zi(s,t,e)){let p=ms(s,t,e);t=p[0],e=p[1]}let r=Math.hypot(t-this.x,e-this.z);this.zoomT=1,this.fling=!1,this.tele=null;let o={yaw:null,pitch:null};if(n.item){let p=n.item;o.yaw=p.yaw,o.pitch=this.pitchFor(p,Math.max(.5,(t-p.pos[0])*p.nrm[0]+(e-p.pos[2])*p.nrm[2]))}else n.point?(o.yaw=Ve(t,e,n.point[0],n.point[2]),o.pitch=tn(Math.atan2(n.point[1]-ft.eye-s.floorY(t,e),Math.hypot(n.point[0]-t,n.point[2]-e)),-.5,.6)):n.yaw!=null?(o.yaw=de(n.yaw),o.pitch=n.pitch||0):n.keep?o.pitch=n.level?0:null:o.pitch=0;let l=Sr(s,t,e),c=s.wings.find(p=>p.id===l);if(c&&this.sharpenFor(c,t,e),r<.2){this.walk=null,this.ringTo(0,0,0),this.hold={yaw:o.yaw,pitch:o.pitch,tau:.22,cap:Tn.turn,faced:n.faced},n.done&&n.done();return}let a=Xf(s,[this.x,this.z],[t,e]);if(!a){this.fadeTo(t,e,o.yaw==null?this.yaw:o.yaw,o.pitch==null?0:o.pitch,n.done||n.faced);return}let h=Wh(a,s),f=0,u=this.walk;if(u&&u.t>0){let p=_0(u.prof,u.t),y=kr(u.path,u.s),g=kr(u.path,Math.min(u.path.len,u.s+.3)),m=kr(h,Math.min(h.len,.3)),_=Math.hypot(g[0]-y[0],g[1]-y[1])||1,M=Math.hypot(m[0]-this.x,m[1]-this.z)||1;f=Math.max(0,p*((g[0]-y[0])*(m[0]-this.x)+(g[1]-y[1])*(m[1]-this.z))/(_*M))}let d=this.walk={path:h,prof:Qd(h.len,f),t:0,s:0,n:0,foot:0,item:n.item||null,point:n.point||null,keep:!!n.keep&&a.length===2,end:o,user:!1,done:n.done||null,faced:n.faced||null,seen:!1,lastYaw:this.yaw,straight:a.length===2,rate:n.brisk?2.2:1,next:n.next||null};if(n.keep&&!d.keep&&(o.yaw=null),this.hold=null,!d.keep){let p=this.aimNow();p&&p.yaw!=null&&(d.t=-tn((Math.abs(de(p.yaw-this.yaw))-.6)*.2,0,.5))}n.ring?this.ringTo(t,e,.9):this.ringTo(0,0,0),this.say("used","walk")}fadeTo(t,e,n,s,r){this.walk=null,this.hold=null,this.ringTo(0,0,0),this.tele={t:.17,x:t,z:e,yaw:n,pitch:s,done:r},this.say("fade",!0)}jump(t,e,n,s=0){let r=this.plan;if(!Zi(r,t,e)){let o=ms(r,t,e);t=o[0],e=o[1]}this.x=t,this.z=e,this.yaw=de(n),this.pitch=tn(s,Tn.lo,Tn.hi),this.walk=null,this.hold=null,this.tele=null,this.fling=!1,this.vy=this.vp=0,this.zoom=this.zoomT=1,this.ringTo(0,0,0),this.refresh(!0)}paceSpot(t){let e=this.plan,n=-Math.sin(this.yaw)*t,s=-Math.cos(this.yaw)*t,r=[this.x,this.z],o=h=>{let f=[this.x+n*h,this.z+s*h];if(!Eo(e,r,f,.3))return!1;for(let u of e.people)if((u.x-f[0])*(u.x-f[0])+(u.z-f[1])*(u.z-f[1])<((u.space||.5)+.05)**2)return!1;return!0},l=2.2,c=l;if(!o(c)){let h=0,f=l;for(let u=0;u<6;u++){let d=(h+f)/2;o(d)?h=d:f=d}c=h}if(c>=.35)return[this.x+n*c,this.z+s*c];let a=ms(e,this.x+n*1.6,this.z+s*1.6);return Math.hypot(a[0]-this.x,a[1]-this.z)>.5&&Eo(e,r,[a[0],a[1]],.3)?[a[0],a[1]]:null}stepBack(){let t=this.paceSpot(-1);return t&&this.goTo(t[0],t[1],{keep:!0}),!!t}stepOn(){let t=this.paceSpot(1);return t&&this.goTo(t[0],t[1],{keep:!0,level:!0}),!!t}turn(t,e=!1){let n=this.hold&&this.hold.yaw!=null?this.hold.yaw:this.yaw;this.walk&&(this.walk.user=!0),this.fling=!1,this.hold={yaw:de(n+t),pitch:Math.abs(t)>2?0:null,tau:e?.12:.2,cap:e?5:4},this.say("used","look")}faceBay(t){let e=this.plan,n=h=>Lt(h.psi,0,0,e.R),s=h=>{let f=n(h);return Ve(this.x,this.z,f[0],f[2])},r=h=>{let f=n(h);return Math.hypot(f[0]-this.x,f[2]-this.z)<1.2},o=this.hold&&this.hold.bay||!this.walk&&this.ctx.bay||null,l=o&&!r(o)?s(o):this.hold&&this.hold.yaw!=null?this.hold.yaw:this.yaw,c=null,a=1/0;for(let h of e.bays){if(h.kind==="niche"||h.kind==="wall"||h===o||r(h))continue;let f=de(s(h)-l)*t;f<.03&&(f+=Math.PI*2),f<a&&(a=f,c=h)}c&&(this.walk&&(this.walk.user=!0),this.fling=!1,this.zoomT=1,this.hold={yaw:s(c),pitch:0,tau:.2,cap:4,bay:c},this.say("used","look"))}aimNow(){if(this.hold)return this.hold;let t=this.walk;if(!t||t.user)return null;let e=this._aim,n=t.path.len-t.s;if(e.cap=Tn.turn,t.item){let s=t.item,r=s.pos[0]-this.x,o=s.pos[2]-this.z;return((this.tick&3)===0||n<2.4)&&(t.seen=-(r*s.nrm[0]+o*s.nrm[2])>.3&&(n<2.4||this.sees(s))),t.seen?(e.yaw=Ve(this.x,this.z,s.pos[0],s.pos[2]),e.pitch=this.pitchFor(s,Math.hypot(r,o)),e.tau=.24):(e.yaw=this.ahead(t),e.pitch=0,e.tau=.26),e}if(t.keep)return e.yaw=null,e.pitch=t.end.pitch,e.tau=.35,e;if(t.point&&n>6)return e.yaw=this.ahead(t),e.pitch=0,e.tau=.28,e;if(t.point)return e.yaw=Ve(this.x,this.z,t.point[0],t.point[2]),e.pitch=tn(Math.atan2(t.point[1]-ft.eye-this.plan.floorY(this.x,this.z),Math.hypot(t.point[0]-this.x,t.point[2]-this.z)),-.5,.6),e.tau=.3,e;if(e.yaw=t.end.yaw!=null&&n<Math.min(1.8,.45*t.path.len)?t.end.yaw:this.ahead(t),e.pitch=t.end.pitch==null?0:t.end.pitch,e.tau=.28,n>1){let s=this.plan,r=kr(t.path,Math.min(t.path.len,t.s+2.2)),o=s.floorY(r[0],r[1])-s.floorY(this.x,this.z);o&&(e.pitch=tn(Math.atan2(o,2.2)*.75,-.4,.4))}return e}ahead(t){if(t.path.len-t.s>.35){let e=kr(t.path,Math.min(t.path.len,t.s+1.4+.22*Math.max(0,_0(t.prof,t.t)-6)));t.lastYaw=Ve(this.x,this.z,e[0],e[1])}return t.lastYaw}arrive(){let t=this.walk;if(this.walk=null,this.ring.to=0,!t.user){let e=t.end.yaw!=null?t.end.yaw:t.keep?null:t.lastYaw;this.hold={yaw:e,pitch:t.end.pitch,tau:.22,cap:Tn.turn,faced:t.faced}}this.refresh(!0),t.done&&t.done()}update(t){if(!this.plan)return!1;t=Math.min(Math.max(t,0),.1),this.tick++;let e=!1;if(this.tele){e=!0;let a=this.tele;a.t-=t,a.t<=0&&(this.jump(a.x,a.z,a.yaw,a.pitch),this.say("fade",!1),a.done&&a.done())}let n=this.walk;if(n&&(e=!0,n.t+=t*(n.rate||1),n.t>0)){let a=Math.min(n.path.len,v_(n.prof,n.t)),h=kr(n.path,a),f=_0(n.prof,n.t);this.x=h[0],this.z=h[1],n.s=a,n.foot+=Math.min(f,jd)*t*(n.rate||1);let u=Math.floor(n.foot/y_);u!==n.n&&(n.n=u,this.say("step",Math.min(f,jd),this.floorAt(h[0],h[1])));for(let d of this.plan.links){let[p,y]=Be(d.psi,this.x,this.z);if(Math.abs(p)<ac+.4&&y>this.plan.R+d.link.own+.3){this.switchTo(d.link.area);break}}this.walk===n&&n.t>=n.prof.T&&this.arrive()}let s=this.drag&&this.drag.moved?null:this.aimNow();if(s){e=!0;let a=!this.walk;s.yaw!=null?([this.yaw,this.vy]=tp(this.yaw,this.vy,s.yaw,s.tau,s.cap,t,!0),(Math.abs(de(s.yaw-this.yaw))>.002||Math.abs(this.vy)>.01)&&(a=!1)):this.vy=0,s.pitch!=null?([this.pitch,this.vp]=tp(this.pitch,this.vp,s.pitch,s.tau,s.cap,t,!1),(Math.abs(s.pitch-this.pitch)>.002||Math.abs(this.vp)>.01)&&(a=!1)):this.vp=0;let{faced:h}=s;h&&this.hold===s&&Math.abs(de(s.yaw-this.yaw))<.015&&Math.abs(s.pitch-this.pitch)<.015&&(s.faced=null,h()),a&&this.hold===s&&(s.yaw!=null&&(this.yaw=de(s.yaw)),s.pitch!=null&&(this.pitch=s.pitch),this.hold=null,this.vy=this.vp=0,this.refresh(!0))}else if(this.fling){e=!0,this.yaw=de(this.yaw+this.vy*t),this.pitch+=this.vp*t;let a=Math.exp(-t/.28);this.vy*=a,this.vp*=a,Math.hypot(this.vy,this.vp)<.03&&(this.fling=!1,this.vy=this.vp=0)}this.pitch=tn(this.pitch,Tn.lo,Tn.hi),Math.abs(this.zoomT-this.zoom)>.001?(e=!0,this.zoom+=(this.zoomT-this.zoom)*(1-Math.exp(-t/.1))):this.zoom=this.zoomT;let r=this.hov;if(r&&!this.drag&&!this.locked&&(r.dirty||e)){r.dirty=!1;let a=this.pick(r.x,r.y,4);this.walk||(a&&(a.kind==="floor"||a.kind==="wall"||a.kind==="spot")?this.ringTo(a.x,a.z,.5):this.ring.to=0),this.el&&(this.el.style.cursor=a?"pointer":"grab")}let o=this.ring;Math.abs(o.to-o.a)>.004?(o.a+=(o.to-o.a)*(1-Math.exp(-t/.1)),e=!0):o.a=o.to,(o.sx!==o.x||o.sz!==o.z||o.sa!==o.a)&&(this.world.setRing(o.x,o.z,o.a),o.sx=o.x,o.sz=o.z,o.sa=o.a);let l=this.last,c=this.fovNow();return(l.x!==this.x||l.z!==this.z||l.yaw!==this.yaw||l.pitch!==this.pitch||l.fov!==c)&&(this.world.place(this.x,this.z,this.yaw,this.pitch,c),l.x=this.x,l.z=this.z,l.yaw=this.yaw,l.pitch=this.pitch,l.fov=c,this.stale=!0),this.since+=t,this.stale&&this.since>.15&&this.refresh(!1),e||!!this.drag}floorAt(t,e){let n=this.spaceAt(t,e,this._a);return n&&n.kind==="room"?"oak":"stone"}ringTo(t,e,n){let s=this.ring;n>0&&(s.x=t,s.z=e),s.to=n}faced(t){let e=null,n=1/0;for(let s of t.items){let r=this.x-s.pos[0],o=this.z-s.pos[2],l=r*s.nrm[0]+o*s.nrm[2],c=r*s.right[0]+o*s.right[2];if(l<.6||l>s.maxBack+2.4||Math.abs(c)>s.ow/2+1.1)continue;let a=Math.abs(de(Ve(this.x,this.z,s.pos[0],s.pos[2])-this.yaw));if(a>30*Jn)continue;let h=a+.08*Math.abs(c)+.03*l-(s===this.ctx.item?.12:0);h<n&&(n=h,e=s)}return e}facedBay(t){let e=this.plan;if(t==="entry"&&Math.abs(de(this.yaw-e.entry.psi))<60*Jn)return e.entry;if(t.startsWith("link:")){let r=e.links.find(o=>"link:"+o.link.to===t);return r&&Math.abs(de(this.yaw-r.psi))<75*Jn?r:null}let n=null,s=Math.max(24*Jn,.55*e.step);for(let r of e.bays){if(r.kind==="niche"||r.kind==="wall"||Be(r.psi,this.x,this.z)[1]>e.R-.3)continue;let o=Lt(r.psi,0,0,e.R),l=Math.abs(de(Ve(this.x,this.z,o[0],o[2])-this.yaw));l<s&&(s=l,n=r)}return n}refresh(t){let e=this.plan,n=this.ctx,s=this.walk;this.since=0,this.stale=!1;let r=Sr(e,this.x,this.z),o=e.wings.find(f=>f.id===r)||null,l=null,c=null,a=n.canBack;s?s.item&&s.item.wing===o&&Math.hypot(s.item.pos[0]-this.x,s.item.pos[2]-this.z)<3.6&&(l=s.item):(o?l=this.faced(o):c=this.facedBay(r),a=!!this.paceSpot(-1));let h=!!s;n.where!==r&&(o&&this.sharpenFor(o,this.x,this.z),this.say("enter",r,o,n.where)),(t||n.where!==r||n.item!==l||n.bay!==c||n.canBack!==a||n.walking!==h)&&(this.ctx={where:r,wing:o,item:l,bay:c,canBack:a,walking:h,area:e},this.say("ctx",this.ctx))}sharpenFor(t,e,n){let s=r=>(r.pos[0]-e)*(r.pos[0]-e)+(r.pos[2]-n)*(r.pos[2]-n);this.world.sharpen(t.items.filter(r=>r.d).sort((r,o)=>s(r)-s(o)))}bookmark(){let t=this.plan,e=this.ctx,n={yaw:this.yaw,pitch:this.pitch,area:t.id},s=t.wings.find(r=>r.id===e.where);if(e.item&&this.isAt(e.item)&&(n.item=e.item.id),s){let[r,o]=Be(s.psi,this.x,this.z);n.room=s.id,n.lx=r,n.d=o-t.r0,n.rel=de(this.yaw-s.psi)}else{let r=this.bayAt.get(this.slot(Math.atan2(-this.x,-this.z))),[o,l]=Be(r.psi,this.x,this.z);n.bay=r.kind==="entry"?"entry":r.kind==="rope"?"rope":r.kind==="link"?"link:"+r.link.to:r.i,n.lx=o/t.R,n.d=l/t.R,n.rel=de(this.yaw-r.psi),(e.where==="entry"||l>t.R)&&(n.vest=l-t.R,n.lx=o)}return n}restore(t){let e=this.root,n=t&&t.item&&e.all.items.find(h=>h.id===t.item),s=n&&xi(e,n.wing.area)||t&&t.room&&Vh(e,t.room)||t&&t.area&&!t.room&&xi(e,t.area)||e;s!==this.plan&&(this.useArea(s),this.world.setArea(s),this.say("area",s));let r=s.start.x,o=s.start.z,l=s.start.yaw,c=t?t.pitch:0,a=t&&t.room&&s.wings.find(h=>h.id===t.room);if(n){let h=this.stance(n);r=h.x,o=h.z,l=n.yaw,c=this.pitchFor(n,h.back)}else if(a){let h=Lt(a.psi,t.lx,0,s.r0+Math.min(t.d,a.L-.8));r=h[0],o=h[2],l=a.psi+t.rel}else if(t&&t.bay!=null){let h=(t.bay==="entry"?s.entry:t.bay==="rope"?s.rope:typeof t.bay=="string"?s.links.find(u=>"link:"+u.link.to===t.bay):s.bays[Math.min(t.bay,s.bays.length-1)])||s.entry,f=t.vest!=null?Lt(h.psi,t.lx,0,s.R+t.vest):Lt(h.psi,t.lx*s.R,0,t.d*s.R);r=f[0],o=f[2],l=h.psi+t.rel}this.jump(r,o,l,c)}attach(t){this.el=t,t.addEventListener("pointerdown",e=>this.down(e)),t.addEventListener("pointermove",e=>this.move(e)),t.addEventListener("pointerup",e=>this.up(e,!1)),t.addEventListener("pointercancel",e=>this.up(e,!0)),t.addEventListener("pointerleave",e=>{e.pointerType==="mouse"&&!this.drag&&(this.hov=null,this.walk||(this.ring.to=0))}),t.addEventListener("wheel",e=>this.wheel(e),{passive:!1}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.style.cursor="grab"}grab(){this.walk&&(this.walk.user=!0),this.hold=null,this.fling=!1,this.vy=this.vp=0,this.say("used","look")}down(t){if(!(this.locked||t.pointerType==="mouse"&&t.button!==0)){try{this.el.setPointerCapture(t.pointerId)}catch{}if(this.ptr.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.fling&&(this.fling=!1,this.vy=this.vp=0),this.ptr.size===1)this.drag={id:t.pointerId,x0:t.clientX,y0:t.clientY,t0:t.timeStamp,moved:!1,touch:t.pointerType!=="mouse",trail:[]},this.drag.touch||(this.el.style.cursor="grabbing");else if(this.ptr.size===2){let[e,n]=[...this.ptr.values()];this.pinch={d0:Math.hypot(e.x-n.x,e.y-n.y)||1,z0:this.zoom,mx:(e.x+n.x)/2,my:(e.y+n.y)/2},this.drag&&(this.drag.moved=!0),this.grab()}}}move(t){let e=this.ptr.get(t.pointerId);if(!e){t.pointerType==="mouse"&&(this.hov={x:t.clientX,y:t.clientY,dirty:!0});return}let n=t.clientX-e.x,s=t.clientY-e.y;e.x=t.clientX,e.y=t.clientY;let r=2*this.tans()[1]/this.h;if(this.pinch&&this.ptr.size>=2){let[c,a]=[...this.ptr.values()],h=this.pinch,f=(c.x+a.x)/2,u=(c.y+a.y)/2;this.yaw=de(this.yaw+(f-h.mx)*r),this.pitch=tn(this.pitch+(u-h.my)*r,Tn.lo,Tn.hi),h.mx=f,h.my=u,this.zoomAbout(f,u,tn(h.z0*Math.hypot(c.x-a.x,c.y-a.y)/h.d0,1,Tn.zoom));return}let o=this.drag;if(!o||o.id!==t.pointerId)return;if(!o.moved){if(Math.hypot(t.clientX-o.x0,t.clientY-o.y0)<(o.touch?9:5))return;o.moved=!0,this.grab()}let l=o.touch&&this.w<this.h?1.35:1;for(this.yaw=de(this.yaw+n*r*l),this.pitch=tn(this.pitch+s*r,Tn.lo,Tn.hi),o.trail.push([t.timeStamp,n*r*l,s*r]);o.trail.length>12;)o.trail.shift()}up(t,e){if(!this.ptr.has(t.pointerId))return;this.ptr.delete(t.pointerId);try{this.el.releasePointerCapture(t.pointerId)}catch{}if(this.pinch){if(this.ptr.size<2){this.pinch=null;let h=[...this.ptr.entries()][0];this.drag=h?{id:h[0],x0:h[1].x,y0:h[1].y,t0:t.timeStamp,moved:!0,touch:!0,trail:[]}:null}return}let n=this.drag;if(!n||n.id!==t.pointerId||(this.drag=null,n.touch||(this.el.style.cursor="grab"),e))return;if(!n.moved){t.timeStamp-n.t0<700&&this.tap(t.clientX,t.clientY,n.touch);return}let s=0,r=0,o=t.timeStamp;for(let[h,f,u]of n.trail)t.timeStamp-h<90&&(s+=f,r+=u,o=Math.min(o,h));let l=Math.max(.03,(t.timeStamp-o)/1e3+.016),c=s/l,a=r/l;Math.hypot(c,a)>.25&&(this.vy=tn(c,-5,5),this.vp=tn(a,-5,5),this.fling=!0)}zoomAbout(t,e,n){let[s,r]=this.tans(),o=2*t/this.w-1,l=1-2*e/this.h;this.zoom=this.zoomT=n;let[c,a]=this.tans();this.yaw=de(this.yaw-(Math.atan(o*s)-Math.atan(o*c))),this.pitch=tn(this.pitch+(Math.atan(l*r)-Math.atan(l*a)),Tn.lo,Tn.hi)}wheel(t){if(t.preventDefault(),this.locked)return;let e=tn(this.zoomT*Math.exp(-t.deltaY*(t.ctrlKey?.01:.0016)),1,Tn.zoom);e!==this.zoom&&(this.grab(),this.zoomAbout(t.clientX,t.clientY,e))}tap(t,e,n){this.locked||this.say("tap")===!0||this.act(this.pick(t,e,n?16:5))}key(t){if(this.locked||t.metaKey||t.ctrlKey||t.altKey)return!1;switch(t.key){case"ArrowUp":case"w":case"W":return this.stepOn(),!0;case"ArrowDown":case"s":case"S":return this.stepBack(),!0;case"ArrowLeft":case"a":case"A":return this.turn(30*Jn,!0),!0;case"ArrowRight":case"d":case"D":return this.turn(-30*Jn,!0),!0}return!1}};var M_="http://www.w3.org/2000/svg",cc="#e6dcc4",ep=["#2b2623","#8a5a2c","#c3c7cd","#d9a520"],ri=ft.archW/2,we=i=>String(i).split(/\s+/).filter(Boolean).map(t=>"h3-"+t).join(" ");function ee(i,t,...e){let n=document.createElement(i);t&&(n.className=we(t));for(let s of e)s!=null&&n.append(s);return n}function fn(i,t,...e){let n=ee("button",i,...e);return n.type="button",t&&n.setAttribute("aria-label",t),n}function Fn(i,t){let e=document.createElementNS(M_,i);for(let n in t)e.setAttribute(n,n==="class"?we(t[n]):t[n]);return e}var b_={back:["M15 5l-7 7 7 7"],next:["M9 5l7 7-7 7"],close:["M6 6l12 12M18 6L6 18"],more:["M7 14.5l5-5 5 5"],map:["M9 4.5L3.5 6.5v13L9 17.5l6 2 5.5-2v-13L15 6.5l-6-2z","M9 4.5v13M15 6.5v13"],sndOn:["M4 9.5v5h3.2l4.8 4v-13l-4.8 4H4z","M15.6 9.2a4 4 0 010 5.6M18.2 6.6a7.6 7.6 0 010 10.8"],sndOff:["M4 9.5v5h3.2l4.8 4v-13l-4.8 4H4z","M16.2 9.6l4.8 4.8M21 9.6l-4.8 4.8"],arch:["M6.5 20V11a5.5 5.5 0 0111 0v9"],person:["M12 4.5a3.2 3.2 0 110 6.4 3.2 3.2 0 010-6.4z","M5.5 20v-1.5a6.5 6.5 0 0113 0V20"],book:["M12 6Q6 3 2.5 5v14Q7 17 12 20Q17 17 21.5 19V5Q16 3 12 6v14"],zoom:["M10.5 4a6.5 6.5 0 110 13 6.5 6.5 0 010-13z","M15.5 15.5L21 21M8 10.5h5M10.5 8v5"]};function Kn(i,t){let e=Fn("svg",{viewBox:"0 0 24 24",class:"ic"+(t?" "+t:""),"aria-hidden":"true"});for(let n of b_[i])e.append(Fn("path",{d:n}));return e}var S_=i=>(i.first?i.when:i.who||i.when)||"",w_=i=>new Date(i).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),np=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},T_=()=>{try{return window.matchMedia("(pointer: coarse)").matches}catch{return!0}},hc=class{constructor(t,e){this.root=t,this.app=e,this.plan=null,this.ctx=null,this.open="",this.quick=null,this.hintOn=!1,this.tt=0,this.ht=0,this.capKey="",this.make()}make(){let{nav:t}=this.app,e=()=>this.app.sound.tick(),n=(o,l,c)=>(o.addEventListener("click",a=>{a.stopPropagation(),c||e(),l(a)}),o);this.veil=ee("div","veil"),this.backTxt=ee("b"),this.backBtn=n(fn("leave","Leave hall",Kn("back"),this.backTxt),()=>this.goBack()),this.top=ee("div","top",this.backBtn),this.paintBtn=n(fn("paint","",ee("b","","Paint more")),()=>this.app.paintMore&&this.app.paintMore()),this.paintBtn.hidden=!0,this.visN=ee("b","","0"),this.visT=ee("span","","visitors"),this.vis=n(fn("vis","",Kn("person"),this.visN,this.visT),()=>this.visInfo()),this.vis.setAttribute("aria-expanded","false"),this.visCard=ee("div","visinfo"),this.visCard.setAttribute("role","status"),this.top.append(this.vis,this.paintBtn,this.visCard),this.toastEl=ee("div","toast"),this.toastEl.setAttribute("role","status"),this.hint=ee("div","hint","Drag to look around. "+(T_()?"Tap":"Click")+" where you want to go."),this.capTitle=ee("b"),this.capMore=Kn("more","more"),this.capMid=n(fn("mid","",ee("span","txt",this.capTitle),this.capMore),()=>this.capTap()),this.capGo=n(fn("go","","Go in"),()=>{let o=this.ctx&&this.ctx.bay;o&&o.wing?t.toRoom(o.wing.id):o&&o.kind==="link"&&t.toLink(o)}),this.capPrev=n(fn("arrow","Previous",Kn("back")),()=>this.capStep(-1)),this.capNext=n(fn("arrow","Next",Kn("next")),()=>this.capStep(1)),this.cap=ee("div","cap",this.capPrev,this.capMid,this.capGo,this.capNext),this.place=n(fn("place","Exhibits",Kn("map"),ee("b","","Exhibits")),()=>this.show("rooms")),this.foot=ee("div","foot",this.cap,ee("div","low",this.place)),this.guestName=ee("b");let s=n(fn("read","",ee("span","stamp",Kn("book")),ee("span","",this.guestName,ee("small","","Read guest book")),Kn("next")),()=>this.readBook(this.focused.guest.index));this.link=ee("div","guest",s,n(fn("ib","Close guest link",Kn("close")),()=>this.closeGuest())),this.link.hidden=!0,this.qBody=ee("div","qbody"),this.qv=ee("div","quick",n(fn("x","Close",Kn("close")),()=>this.closeQuick()),this.qBody),this.scrim=ee("div","scrim"),this.scrim.addEventListener("click",()=>{this.open&&this.hide()});let r=(o,l)=>{let c=ee("div","body"),a=n(fn("x","Close",Kn("close")),()=>this.hide()),h=ee("div","sheet "+o,ee("header","",ee("h2","",l),a),c);return h.setAttribute("role","dialog"),h.setAttribute("aria-label",l),{s:h,body:c,x:a}};this.rooms=r("rooms","Exhibits"),this.rooms.body.classList.add("scroll"),this.bubName=ee("b"),this.bubText=ee("span"),this.bub=ee("div","bub",this.bubName,this.bubText),this.bub.setAttribute("role","status"),this.talker=null,this.root.append(this.veil,this.top,this.toastEl,this.hint,this.bub,this.foot,this.link,this.qv,this.scrim,this.rooms.s)}guest(){return this.app.visit||null}hallName(){let t=this.guest();return t?t.hall:"Your hall"}setPlan(t){this.plan=t,this.capKey="",this.hush(),this.quick&&this.closeQuick(!1)}syncGuest(t){this.focused&&this.focused!==t&&this.closeGuest();let e=this.plan,n=e.all.people.filter(s=>!e.deco||!s.wing||s.wing.id!==e.deco).length;this.visN.textContent=n.toLocaleString("en-US"),this.visT.textContent=n===1?"visitor":"visitors",this.vis.setAttribute("aria-label",n+(n===1?" visitor":" visitors")+(this.guest()?" in this museum":" in your museum"))}area(){this.capKey="",this.hush(),this.closeGuest(),this.quick&&this.closeQuick(!1)}toast(t){let e=this.toastEl;e.textContent=t,e.classList.add(we("on")),clearTimeout(this.tt),this.tt=setTimeout(()=>e.classList.remove(we("on")),2e3)}visInfo(t=!this.visCard.classList.contains(we("on"))){let e=this.visCard;if(t){let n=this.app.visits||{},s=n.perDrop||10,r=n.capH||24;e.replaceChildren(ee("b","","Visitors")),this.guest()||e.append(ee("p","","Every "+s+" visitors leave you a paint drop."),ee("p","","They keep coming while you're away, up to "+r+" hours' worth.")),e.append(ee("p","","More paintings, better frames and nicer decorated rooms bring more people.")),this.hush(),this.quick&&this.closeQuick(!1),this.hintStop(),clearTimeout(this.vt),this.vt=setTimeout(()=>this.visInfo(!1),9e3)}else clearTimeout(this.vt);e.classList.toggle(we("on"),t),this.vis.setAttribute("aria-expanded",t?"true":"false")}readBook(t){this.visInfo(!1),this.hush(),this.hintStop(),this.closeGuest(),t==null?this.app.guestBook():this.app.guestBook(t)}focusGuest(t){this.app.sound.tick(),this.hintStop(),this.hush(),this.visInfo(!1);let{nav:e}=this.app,{x:n,z:s,yaw:r,cx:o,cz:l,height:c,guest:a}=t;np()?e.jump(o,l,r,Math.atan2(c/2-ft.eye,Math.hypot(n-o,s-l))):e.goTo(o,l,{point:[n,c/2,s],brisk:!0}),this.focused=t,this.guestName.textContent=a.name,this.link.hidden=!1,this.foot.classList.add(we("away")),document.body.classList.add("h3guest"),this.busy()}closeGuest(){this.focused&&(this.focused=null,this.link.hidden=!0,this.foot.classList.remove(we("away")),document.body.classList.remove("h3guest"),this.busy())}chat(t){let e=this.plan;if(!e||!t)return;if(t.guest){this.focusGuest(t);return}let n=Gd(this.app.nav.plan||e,t);if(!n)return;this.app.sound.tick(),this.quick&&this.closeQuick(!1),this.hintStop(),this.bubName.textContent=Bo(t).name,this.bubText.textContent=n,this.talker=t;let s=this.bub;s.classList.remove(we("on")),s.offsetWidth,s.classList.add(we("on")),this.placeBub(),clearTimeout(this.bt),this.bt=setTimeout(()=>this.hush(),3200+n.length*45)}soon(){this.guest()?this.toast("More rooms coming"):this.app.soon()}hush(){clearTimeout(this.bt),this.talker=null,this.bub.classList.remove(we("on"))}placeBub(){let t=this.talker;if(!t)return;let e=this.app.project(t.x,(t.height||1.8)+.15,t.z);if(!e){this.hush();return}let n=this.bub,s=this.root.clientWidth||window.innerWidth,r=Math.min(n.offsetWidth/2,s/2-10),o=Math.max(10+r,Math.min(s-10-r,e.x));n.style.left=o+"px",n.style.top=Math.max(n.offsetHeight+70,e.y)+"px",n.style.setProperty("--tail",e.x-o+"px")}fade(t){this.veil.classList.toggle(we("on"),!!t)}day(t){this.veil.classList.toggle(we("day"),!!t),this.veil.classList.toggle(we("on"),!!t),this.busy()}busy(){document.body.classList.toggle("h3card",!!(this.focused||this.quick||this.open||this.veil.classList.contains(we("day"))))}used(t){this.closeGuest(),t==="walk"&&this.hintOn&&this.hintStop()}hintStart(){this.hintOn=!0,this.hint.classList.add(we("on")),clearTimeout(this.ht),this.ht=setTimeout(()=>this.hintStop(),12e3)}hintStop(){this.hintOn=!1,this.hint.classList.remove(we("on")),clearTimeout(this.ht)}reset(){this.closeGuest(),this.quick&&this.closeQuick(!1),this.open&&(this[this.open].s.classList.remove(we("on")),this.scrim.classList.remove(we("on")),this.top.inert=this.foot.inert=!1,this.open=""),this.hintStop(),this.day(!1),this.hush(),this.visInfo(!1),this.toastEl.classList.remove(we("on")),this.app.nav.locked=!1,this.leaving=!1}syncPaint(){this.paintBtn.hidden=!this.app.paintMore}goBack(){if(this.visCard.classList.contains(we("on"))){this.visInfo(!1);return}if(this.quick){this.closeQuick();return}let t=this.app.nav;if(this.leaving||t.locked||np()){this.leaving=!1,this.app.leave();return}this.leaving=!0,this.hintStop(),t.toDoor({brisk:!0})}layout(){let t=this.quick?this.qv:this.foot,e=getComputedStyle(t),n=this.top.offsetTop+this.top.offsetHeight+8,s=t.offsetHeight+(parseFloat(e.bottom)||0)+8;this.app.nav.inset={top:n,bottom:s}}setCtx(t){this.ctx=t;{let e=this.guest()?"Leave museum":"Leave hall";this.backBtn.setAttribute("aria-label",e),this.backTxt.textContent=this.guest()?e:""}this.caption(t),this.quick&&!t.walking&&t.item!==this.quick&&this.closeQuick(!1)}caption(t){let e="hall",n=(this.app.nav.plan||{}).sub?this.app.nav.plan.name:this.hallName();if(t.item)e="pic",n=t.item.d?t.item.p.name:"Empty frame";else if(t.wing)e="room",n=t.wing.x.name;else if(t.walking){this.cap.classList.add(we("moving"));return}else t.bay&&t.bay.kind==="wing"?(e="arch",n=t.bay.wing.x.name):t.bay&&t.bay.kind==="rope"?(e="note",n="Coming soon"):t.bay&&t.bay.kind==="link"?(e="arch",n=t.bay.link.name):t.bay&&t.bay.kind==="entry"&&(e="note",n="Way out");this.cap.classList.remove(we("moving"));let s=e+"|"+n;if(s===this.capKey)return;this.capKey=s,this.cap.dataset.mode=e,this.capTitle.textContent=n;let r=e==="pic"||e==="room";this.capPrev.setAttribute("aria-label",r?"The picture before":"Turn to the arch on the left"),this.capNext.setAttribute("aria-label",r?"The next picture":"Turn to the arch on the right"),this.capMid.setAttribute("aria-label",e==="pic"?"About "+n:e==="arch"?"Go in to "+n:n)}capTap(){let t=this.ctx;if(t)if(t.item)this.openQuick(t.item);else{if(t.wing||!t.bay)return;t.bay.wing?this.app.nav.toRoom(t.bay.wing.id):t.bay.kind==="link"?this.app.nav.toLink(t.bay):t.bay.kind==="rope"?this.soon():t.bay.kind==="entry"&&this.app.nav.toDoor()}}capStep(t){let e=this.ctx,n=this.app.nav;e&&(e.wing||e.item||n.walk&&n.walk.item)?n.tourStep(t):n.faceBay(-t)}openQuick(t){if(!t)return;if(this.visInfo(!1),!t.d){this.guest()?this.toast("Not painted yet"):this.app.pick&&this.app.pick(t.x.id);return}let e=t.p,n=this.qBody,s=ee("div","tiers");if(n.replaceChildren(ee("h2","",e.name)),t.d){e.by&&n.append(ee("p","","Inspired by "+e.by+(e.year?", "+String(e.year).replace(/^c\.\s*/,""):"")));let r=this.guest();n.append(ee("p","you","Painted by "+(r?r.by:"you")+" \xB7 "+w_(t.d.at))),Gh.forEach(([,a,h],f)=>{let u=ee("i");u.style.background=ep[f+1],s.append(ee("span","tier"+(t.stars===f+1?" on":""),u,h+" "+a+"%"))});let o=fn("btn","","Repaint"),l=fn("btn gold","","Share"),c=fn("btn look","See it full screen",Kn("zoom"),ee("span","","Look closer"));c.addEventListener("click",a=>{a.stopPropagation(),this.app.view&&this.app.view(t.src)}),o.addEventListener("click",a=>{a.stopPropagation(),this.app.repaint(t.src)}),l.addEventListener("click",a=>{a.stopPropagation(),this.app.share(t.src)}),r?n.append(s,...this.app.canView?[c]:[]):n.append(s,c,ee("div","row",o,l))}else{let r=fn("btn gold","","Paint it");r.addEventListener("click",o=>{o.stopPropagation(),this.app.paint(t.src)}),n.append(ee("p","","Not painted yet"),ee("div","row",r))}this.quick=t,this.app.quick(t.src),this.qv.classList.add(we("on")),this.foot.classList.add(we("away")),this.busy(),this.hintStop(),this.layout(),this.app.nav.toItem(t)}closeQuick(t=!0){let e=this.quick;if(!e)return;this.quick=null,this.app.quick(null),this.qv.classList.remove(we("on")),this.foot.classList.remove(we("away")),this.busy(),this.layout();let n=this.app.nav;t&&!n.walk&&n.ctx.item===e&&n.toItem(e)}tapped(){return this.leaving=!1,this.closeGuest(),this.visCard.classList.contains(we("on"))?(this.visInfo(!1),!0):(this.talker&&this.hush(),this.quick?(this.closeQuick(),!0):!1)}show(t){this.closeGuest(),this.visInfo(!1),this.quick&&this.closeQuick(!1),this.open&&this[this.open].s.classList.remove(we("on")),this.fillRooms(),this.open=t,this.scrim.classList.add(we("on")),this[t].s.classList.add(we("on")),this[t].body.scrollTop=0,this.top.inert=this.foot.inert=!0,this.busy(),this.app.nav.locked=!0,this.hintStop();try{this[t].x.focus({preventScroll:!0})}catch{}}hide(){if(!this.open)return;this[this.open].s.classList.remove(we("on")),this.scrim.classList.remove(we("on")),this.top.inert=this.foot.inert=!1,this.open="",this.busy(),this.app.nav.locked=!1,this.leaving=!1}key(t){return t.metaKey||t.ctrlKey||t.altKey?!1:t.key==="Escape"&&this.focused?(this.closeGuest(),!0):t.key==="Escape"?this.open?(this.hide(),!0):this.quick?(this.closeQuick(),!0):(this.goBack(),!0):t.key==="m"||t.key==="M"?(this.open==="rooms"?this.hide():this.open||this.show("rooms"),!0):!1}fillRooms(){let t=this.plan,e=this.app.nav,n=e.plan||t,s=this.ctx||{},r=s.wing?s.wing.id:"hall",o=P=>()=>{this.app.sound.tick(),this.hide(),P()},l=1/0,c=-1/0,a=1/0,h=-1/0,f=(P,B)=>B.map(([E,O])=>{let I=Lt(P,E,0,O);return l=Math.min(l,I[0]),c=Math.max(c,I[0]),a=Math.min(a,I[2]),h=Math.max(h,I[2]),I[0].toFixed(2)+","+I[2].toFixed(2)}).join(" "),u=Fn("svg",{class:"map",role:"img","aria-label":this.guest()?"A plan of the hall":"A plan of your hall"}),d=(P,B,E,O,I)=>{let N=Fn("polygon",{points:P,class:B});return E&&(N.style.fill=E),O&&(N.addEventListener("click",O),N.setAttribute("role","button"),N.setAttribute("aria-label",I)),u.append(N),N},p=P=>[[-ri,n.R-.3],[-ri,P],[ri,P],[ri,n.R-.3]];n.rope&&d(f(n.rope.psi,p(n.R+3.4)),"soon","",o(()=>this.soon()),"Coming soon"),n.sub||d(f(n.entry.psi,p(n.R+ft.vest)),"stone",cc);let y=[],g=n.wings.length>8,m=(P,B,E,O,I)=>{let[N,,C]=Lt(P,0,0,(B+E)/2),R=90-P*180/Math.PI,z=R>90?R-180:R,U=Fn("text",{class:"map-name"+I,x:N,y:C,"font-size":Math.min(2.15,(E-B-1)/(O.length*.65)),transform:`rotate(${z} ${N} ${C})`,"aria-hidden":"true"});U.textContent=O,u.append(U)};for(let P of n.bays)if(P.kind==="link"){let B=ft.galW/2,E=n.r0+11,O=o(()=>e.toLink(P)),I=P.link.area.sub?P.link.name:this.hallName();if(d(f(P.psi,[[-ri,n.R-.3],[-ri,n.r0],[-B,n.r0],[-B,E],[B,E],[B,n.r0],[ri,n.r0],[ri,n.R-.3]]),"stone",cc,O,I),g){let[N,,C]=Lt(P.psi,0,0,E);y.push({name:I,x:N,z:C,open:O})}else m(P.psi,n.r0,E,I," map-hall")}for(let P of n.wings){let B=[[-ri,n.R-.3],[-ri,P.r0],[-P.hw,P.r0],[-P.hw,P.r1],[P.hw,P.r1],[P.hw,P.r0],[ri,P.r0],[ri,n.R-.3]];if(d(f(P.psi,B),"room"+(r===P.id?" here":""),P.color,o(()=>e.toRoom(P.id)),P.x.name),g){let[E,,O]=Lt(P.psi,0,0,P.r1);y.push({name:P.x.name,x:E,z:O,open:o(()=>e.toRoom(P.id))})}else m(P.psi,P.r0,P.r1,P.x.name,"")}let _=[];for(let P=0;P<n.N;P++){let B=(P+.5)*n.step;_.push([-Math.sin(B)*n.Rc,Math.cos(B)*n.Rc])}d(f(0,_),"stone"+(r==="hall"?" here":""),cc,o(()=>e.toView()),n.sub?n.name:this.hallName());let M=Math.max(c-l,h-a),v=Math.max(.5,M*.019),T=Math.max(2.2,M*.085),S=e.yaw,x=P=>(e.x-Math.sin(S+P)*T).toFixed(2)+","+(e.z-Math.cos(S+P)*T).toFixed(2);u.append(Fn("polygon",{points:e.x.toFixed(2)+","+e.z.toFixed(2)+" "+x(.42)+" "+x(-.42),class:"cone"})),u.append(Fn("circle",{cx:e.x.toFixed(2),cy:e.z.toFixed(2),r:v.toFixed(2),class:"me"}));let b=M*.045+.6;g?this.mapCallouts(u,y,[l-b,a-b,c-l+2*b,h-a+2*b]):u.setAttribute("viewBox",[l-b,a-b,c-l+2*b,h-a+2*b].map(P=>P.toFixed(2)).join(" "));let w=(P,B,E,O,I,N)=>{let C=fn("rrow "+P,"",B,ee("span","t",ee("b","",E),O?ee("small","",O):null),N?ee("span","pill","You are here"):null);return I?C.addEventListener("click",I):C.setAttribute("aria-disabled","true"),C},A=ee("div","rlist");for(let P of t.areas){let B=P===n,E=B&&r==="hall",O=ee("span","tile",Kn("arch"));O.style.background=cc,A.append(w(E?"here":"",O,P.sub?P.name:this.hallName(),"",o(()=>{B?e.toView():e.cross(P,()=>{let I=e.midSpot();e.goTo(I.x,I.z,{yaw:I.yaw})})}),E))}for(let P of t.areas){let B=P===n;t.areas.length>1&&P.wings.length&&A.append(ee("h3","rgroup",P.sub?P.name:this.hallName()));for(let E of P.wings){let O=ee("span","tile"),I=E.hero,N=B&&r===E.id;O.style.background=E.color;let C=I&&I.d?this.app.thumb(I):null;C?(C.className=we("cover"),C.style.outlineColor=ep[Math.max(0,I.stars)],O.append(C)):O.append(ee("i","cover")),A.append(w(N?"here":"",O,E.x.name,S_(E.x),o(()=>e.toRoom(E.id)),N))}}A.append(w("soon",ee("span","tile blank"),"Coming soon","",o(()=>this.soon()),!1));let L=this.rooms.body;if(L.replaceChildren(u,A),!this.guest()&&this.app.arrange){let P=ee("div","manage"),B=(E,O,I)=>{let N=fn("btn "+E,"",O);N.addEventListener("click",o(I)),P.append(N)};this.app.canAdd&&B("gold add","Add exhibit",()=>this.soon()),B("arrange","Arrange exhibits",this.app.arrange),L.prepend(P)}}mapCallouts(t,e,[n,s,r,o]){let l=[e.filter(d=>d.x<0),e.filter(d=>d.x>=0)],c=Math.max(216,25*Math.max(...l.map(d=>d.length))),a=Math.min(138/r,(c-16)/o),h=160-(n+r/2)*a,f=c/2-(s+o/2)*a,u=Fn("g",{transform:`translate(${h} ${f}) scale(${a})`});u.append(...t.children),t.append(u),t.classList.add(we("map-crowded")),t.setAttribute("viewBox",`0 0 320 ${c}`),l.forEach((d,p)=>{let y=_=>Math.atan2(_.z,Math.abs(_.x));d.sort((_,M)=>y(_)-y(M));let g=p?274:46,m=p?230:90;d.forEach((_,M)=>{let v=c*(M+.5)/d.length,T=Fn("line",{class:"map-leader",x1:h+_.x*a,y1:f+_.z*a,x2:m,y2:v}),S=Fn("g",{class:"map-callout",role:"button","aria-label":_.name});S.addEventListener("click",_.open);let x=Fn("rect",{x:g-44,y:v-12,width:88,height:24,fill:"transparent"}),b=Fn("text",{class:"map-name",x:g,y:v,"aria-hidden":"true"}),w=_.name.indexOf(" ");if(_.name.length>14&&w>0){let A=Fn("tspan",{x:g,y:v-5.5}),L=Fn("tspan",{x:g,y:v+5.5});A.textContent=_.name.slice(0,w+1),L.textContent=_.name.slice(w+1),b.append(A,L)}else b.textContent=_.name;S.append(x,b),t.append(T,S)})})}};var E_=(i,t,e)=>Math.max(t,Math.min(e,i));function A_(i,t,e,n){let s=i.sampleRate,r=Math.floor(s*t),o=Math.floor(s*e),l=i.createBuffer(2,r,s);for(let c=0;c<2;c++){let a=l.getChannelData(c),h=0;for(let f=o;f<r;f++){let u=(f-o)/(r-o),d=1-n*u;h+=(Math.random()*2-1-h)*Math.max(.03,.55*d*d),a[f]=h*Math.exp(-6.9*u)}}return l}function R_(i,t){let e=Math.floor(i.sampleRate*t),n=i.createBuffer(1,e,i.sampleRate),s=n.getChannelData(0);for(let r=0;r<e;r++)s[r]=Math.random()*2-1;return n}function C_(i,t){let e=i.sampleRate,n=Math.floor(e*t),s=Math.floor(e*.4),r=new Float32Array(n+s),o=0;for(let a=0;a<n+s;a++)o=(o+.02*(Math.random()*2-1))/1.02,r[a]=o*3.5;let l=i.createBuffer(1,n,e),c=l.getChannelData(0);for(let a=0;a<n;a++)c[a]=a<s?r[a]*(a/s)+r[n+a]*(1-a/s):r[a];return l}var uc=class{constructor(t=!0){this.on=!!t,this.ctx=null,this.side=1,this.space="hall",this.last=0}start(t){if(this.ctx)return this.wake(),!0;try{let e=window.AudioContext||window.webkitAudioContext;if(!t&&!e)return!1;this.ctx=t||new e,this.test=!!t,this.wire()}catch{return this.ctx=null,!1}return this.wake(),!0}wake(){let t=this.ctx;if(t&&t.state==="suspended"&&t.resume)try{let e=t.resume();e&&e.catch&&e.catch(()=>{})}catch{}}rest(){let t=this.ctx;if(t&&t.state==="running"&&t.suspend)try{let e=t.suspend();e&&e.catch&&e.catch(()=>{})}catch{}}wire(){let t=this.ctx,e=this.out=t.createGain();e.gain.value=this.on?.9:0;let n=t.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=12,n.ratio.value=3,n.attack.value=.004,n.release.value=.22,e.connect(n),n.connect(t.destination);let s=this.bus=t.createGain();s.connect(e);let r=(a,h,f,u)=>{let d=t.createGain(),p=t.createConvolver(),y=t.createGain();return p.buffer=A_(t,a,h,f),d.gain.value=0,y.gain.value=u,s.connect(d),d.connect(p),p.connect(y),y.connect(e),d};this.sendHall=r(2.8,.014,.72,.9),this.sendRoom=r(1.15,.006,.8,.8),this.noise=R_(t,1.5);let o=t.createBufferSource(),l=t.createBiquadFilter(),c=this.tone=t.createGain();o.buffer=C_(t,4),o.loop=!0,l.type="lowpass",l.frequency.value=240,c.gain.value=.028,o.connect(l),l.connect(c),c.connect(e),o.start(),this.setSpace(this.space,!0)}get live(){return!!this.ctx&&this.on&&(this.test||this.ctx.state==="running")}setOn(t){if(this.on=!!t,this.on&&!this.ctx){this.start();return}if(!this.ctx)return;let e=this.ctx.currentTime;this.out.gain.cancelScheduledValues(e),this.out.gain.setTargetAtTime(this.on?.9:0,e,.04),this.on&&this.wake()}setSpace(t,e){if(this.space=t,!this.ctx)return;let n=this.ctx.currentTime,s=e?.001:.3,r=t==="hall";this.sendHall.gain.setTargetAtTime(r?.5:.07,n,s),this.sendRoom.gain.setTargetAtTime(r?0:.42,n,s)}step(t=3,e="stone",n){if(!this.live)return;let s=this.ctx,r=n??s.currentTime+.004,o=e==="oak",l=E_(.45+t*.12,.5,1)*(.84+Math.random()*.32),c=.94+Math.random()*.12;this.side=-this.side;let a=this.bus;if(s.createStereoPanner){let y=s.createStereoPanner();y.pan.value=this.side*.14,y.connect(this.bus),a=y}let h=(y,g,m,_,M,v)=>{let T=s.createOscillator(),S=s.createGain();T.type=y,T.frequency.setValueAtTime(g*c,r),T.frequency.exponentialRampToValueAtTime(m*c,r+v*.8),S.gain.setValueAtTime(1e-4,r),S.gain.linearRampToValueAtTime(_*l,r+M),S.gain.exponentialRampToValueAtTime(1e-4,r+v),T.connect(S),S.connect(a),T.start(r),T.stop(r+v+.02)};o?(h("sine",150,84,.2,.005,.12),h("triangle",310,250,.075,.003,.05)):(h("sine",190,112,.17,.004,.09),h("triangle",450,380,.07,.002,.035));let f=s.createBufferSource(),u=s.createBiquadFilter(),d=s.createGain(),p=o?.08:.055;f.buffer=this.noise,f.loop=!0,u.type="bandpass",u.frequency.value=(o?720:1900)*c,u.Q.value=o?1.2:.8,d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime((o?.085:.06)*l,r+.003),d.gain.exponentialRampToValueAtTime(1e-4,r+p),f.connect(u),u.connect(d),d.connect(a),f.start(r,Math.random()*1.2),f.stop(r+p+.02)}chime(t){if(!this.live)return;let e=this.ctx,n=t??e.currentTime+.02;if(t==null&&n-this.last<1.2)return;this.last=n;let s=(r,o,l)=>{for(let[c,a]of[[1,1],[2,.22],[3,.05]]){let h=e.createOscillator(),f=e.createGain();h.type="sine",h.frequency.value=r*c,f.gain.setValueAtTime(1e-4,o),f.gain.linearRampToValueAtTime(l*a,o+.009),f.gain.exponentialRampToValueAtTime(1e-4,o+1.5/c),h.connect(f),f.connect(this.bus),h.start(o),h.stop(o+1.6/c)}};s(659.25,n,.05),s(987.77,n+.1,.04)}tick(t){if(!this.live)return;let e=this.ctx,n=t??e.currentTime+.002,s=e.createOscillator(),r=e.createGain();s.type="sine",s.frequency.setValueAtTime(1150,n),s.frequency.exponentialRampToValueAtTime(860,n+.04),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.035,n+.004),r.gain.exponentialRampToValueAtTime(1e-4,n+.05),s.connect(r),r.connect(this.out),s.start(n),s.stop(n+.07)}};var Vs=["waist","head","armL","armR","legL","legR","prop"],Ur=0,v0=1,ip=2,M0=4,I_=6,Hs=7,b0=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1],i[2]-t[2]),P_=[0,0,0],Ni=class{constructor(t){this.g=t,this.parts=[],this.pivots=Vs.map(()=>P_)}pivot(t,e){let n=this.g.m?new K(...e).applyMatrix4(this.g.m).toArray():e;return this.pivots[Vs.indexOf(t)]=n,n}part(t){this.parts.push([this.g.verts,t])}hips(t,e=.1,n=0){this.hip=t,this.pivots[0]=[0,t,n],this.pivots[M0]=[-e,t,n],this.pivots[M0+1]=[e,t,n]}leg(t){this.part((e,n)=>{n[M0+(t>0)]=te((this.hip+.04-e[1])/.2),n[Hs]=ke(e[1]/this.hip,0,1)})}torso(){this.part((t,e)=>this.upper(t,e))}upper(t,e){e[Ur]=te((t[1]-this.hip)/.26),e[Hs]=ke(t[1]/this.hip,0,1)}head(t){let[,e]=this.pivot("head",t);this.part((n,s)=>{s[Ur]=s[Hs]=1,s[v0]=te((n[1]-e+.1)/.09)})}arm(t,e,n,s){let r=ip+(t>0),o=this.pivot(t>0?"armR":"armL",e),l=this.g.m,c=s&&(l?new K(...s).applyMatrix4(l).toArray():s);this.part((a,h)=>{if(this.upper(a,h),!n){h[r]=te(b0(a,o)/.15);return}let f=b0(a,o),u=b0(a,c),d=te(1.1*f/(f+u||1));n==="head"?(h[Ur]=h[Hs]=1,h[v0]=d):(h[Ur]*=1-d,h[Hs]=1-d)})}carried(t,e){e&&this.pivot("prop",e),this.part((n,s)=>{s[Ur]=s[Hs]=s[ip+(t>0)]=1,e&&(s[I_]=1)})}worn(){this.part((t,e)=>{e[Ur]=e[Hs]=e[v0]=1})}still(){this.part(()=>{})}build(){let t=this.g.build(),e=this.g.verts,n=new Float32Array(e*4),s=new Float32Array(e*4),r=new Float32Array(8),o=0;for(let l=0;l<e;l++){for(;o+1<this.parts.length&&this.parts[o+1][0]<=l;)o++;r.fill(0),this.parts[o][1](this.g.P.slice(l*3,l*3+3),r),n.set(r.subarray(0,4),l*4),s.set(r.subarray(4),l*4)}return t.setAttribute("jointA",new Gn(n,4)),t.setAttribute("jointB",new Gn(s,4)),t.userData.pivots=this.pivots,t}};function sp(i){let t=i.clone();t.color.multiplyScalar(2.12),t.side=ei;let e=t.userData.pose={pivot:{value:Vs.map(()=>new K)},turn:{value:Vs.map(()=>new K)},sway:{value:new K}};return t.onBeforeCompile=n=>{Object.assign(n.uniforms,{jointPivot:e.pivot,jointTurn:e.turn,jointSway:e.sway}),n.vertexShader=`
attribute vec4 jointA, jointB;
uniform vec3 jointPivot[7], jointTurn[7], jointSway;
void bend(int j, float w, inout vec3 p, inout vec3 n) {
  vec3 r = jointTurn[j] * w;
  float a = length(r);
  if (a < 0.0001) return;
  vec3 k = r / a, d = p - jointPivot[j];
  float c = cos(a), s = sin(a);
  p = jointPivot[j] + d * c + cross(k, d) * s + k * dot(k, d) * (1.0 - c);
  n = n * c + cross(k, n) * s + k * dot(k, n) * (1.0 - c);
}
`+n.vertexShader.replace("#include <beginnormal_vertex>",`
  vec3 bent = position, objectNormal = normal;
  bend(6, jointB.z, bent, objectNormal);
  bend(2, jointA.z, bent, objectNormal);
  bend(3, jointA.w, bent, objectNormal);
  bend(1, jointA.y, bent, objectNormal);
  bend(0, jointA.x, bent, objectNormal);
  bend(4, jointB.x, bent, objectNormal);
  bend(5, jointB.y, bent, objectNormal);
  bent += jointSway * jointB.w;`).replace("#include <begin_vertex>","vec3 transformed = bent;")},t.customProgramCacheKey=()=>"guest",t}var{sin:pe,cos:L_,abs:Or,PI:fc,hypot:_s,max:D_}=Math,dc=fc*2,N_=[{look:[.55,.14],walk:.15,arms:[0,.12],for:3.4,habit:(i,t,e)=>{i("armR",.2*t*pe(e*3.6)),i("prop",.13*t*pe(e*3.6-.7)),i("head",-.13*t*D_(0,pe(e*5)),0,.05*t)}},{look:[.24,.07],walk:.24,arms:[0,.03],up:.24,for:4.2,habit:(i,t,e)=>{i("waist",-.16*t,.14*t*pe(e*1.5)),i("head",-.05*t,.08*t*pe(e*1.5+.5))}},{look:[.5,.15],walk:.23,arms:[0,.05],for:3,habit:(i,t,e)=>{i("legL",.12*t*Or(pe(e*6.5))),i("head",-.05*t,-.22*t,-.16*t),i("waist",0,0,.035*t*pe(e*6.5))}},{look:[.62,.24],for:3.6,habit:(i,t,e)=>{i("waist",.06*t*pe(e*4),0,.05*t*pe(e*2)),i("head",.16*t,.42*pe(e*1.75)*t,.1*t*pe(e*1.75))}},{look:[.2,.06],walk:.24,arms:[.12,0],for:5.4,habit:(i,t,e)=>{i("waist",0,.36*t*pe(e*1.16)),i("head",.05*t*pe(e*.9),.17*t*pe(e*1.16))}},{look:[.4,.1],walk:.14,for:3.4,pair:!0,habit:(i,t,e)=>{let n=t*Or(pe(e*9));i("waist",.05*n,0,-.07*t),i("head",.09*t+.05*n,-.25*t,-.05*t),i("armR",-.05*n,0,.08*t),i("armL",-.12*t-.04*n,.3*t,.07*t)}},{look:[.48,.12],walk:.12,arms:[0,0],for:3.8,habit:(i,t,e)=>{i("prop",.13*t*pe(e*15),.05*t*pe(e*15),.05*t),i("armR",.05*t,.06*t),i("head",.07*t,-.2*t,.07*t)}},{look:[.55,.16],for:3,habit:(i,t,e)=>{i("armR",.1*t+.05*t*pe(e*13),0,.04*t*pe(e*11)),i("prop",.26*t*pe(e*13-.9),0,.2*t*pe(e*11)),i("head",-.08*t,.14*t)}},{look:[.4,.12],walk:.23,arms:[0,0],for:4.4,habit:(i,t,e)=>{let n=.62*t;i("armL",n),i("armR",n),i("head",-.12*t,-.08*t,-.22*t),i("waist",.03*t,.17*t*pe(e*1.3))}},{look:[.5,.12],walk:.2,arms:[0,.03],for:3.6,habit:(i,t,e)=>{i("armL",.16*t*pe(e*5.2),.1*t*pe(e*2.6),-.09*t),i("head",-.06*t*pe(e*5.2),.1*t),i("waist",0,.08*t*pe(e*2.6))}},{look:[.5,.15],for:3.2,habit:(i,t,e)=>{i("head",.03*t,.24*t*pe(e*2.6),.07*t),i("prop",.1*t*pe(e*5.2),.3*t*pe(e*2.6-1),.12*t*pe(e*5.2)),i("legL",.06*t*Or(pe(e*6)))}},{look:[.3,.1],for:5.2,habit:(i,t,e,n)=>{let s=e*dc*.9;i("waist",-.05*t*Or(pe(s)),.07*t*pe(s),.05*t*pe(s)),i("head",-.13*t*Or(pe(s)),0,.07*t*pe(s)),i("armL",0,.16*t*pe(s),.12*t*pe(s-.8)),i("legL",.07*t*pe(s)),n.spins&&(n.spin=dc*te((e-1.5)/1.5))}}],pc=class{constructor(t,e){let{index:n}=t.guest,[s]=t.meshes;this.who=t,this.pose=e,this.way=N_[n],this.rand=Sn(n*977+31),this.rest=s.rotation.y-(t.yaw+fc),this.scale=s.scale.y,this.body=new Ir(Vs.length*3+1,s.rotation.y),s.geometry.userData.pivots.forEach((r,o)=>e.pivot.value[o].fromArray(r)),this.time=this.rand()*9,this.look={until:0,y:0,x:0},this.lean={until:0,x:0},this.habitAt=this.time+1.4,this.roamAt=this.time+4+this.rand()*4,this.home={x:t.x,z:t.z},this.spin=this.bob=0,this.settle(0)}update(t,{eye:e,talking:n,still:s,walks:r}){let{who:o,way:l,body:c,rand:a}=this,{want:h}=c,f=this.time+=t,u=(p,y=0,g=0,m=0)=>{let _=Vs.indexOf(p)*3;h[_]+=y,h[_+1]+=g,h[_+2]+=m};h.fill(0),this.bob=0;let d=this.walk;if(d){d.step(t,n||_s(e.x-d.x,e.z-d.z)<o.space+.5),o.x=d.x,o.z=d.z;let p=pe(d.phase)*d.pace;u("legL",l.walk*p),u("legR",-l.walk*p),l.arms&&(u("armL",-l.arms[0]*p),u("armR",l.arms[1]*p)),u("waist",(l.up||0)*d.pace,.03*p),this.bob=.012*Or(p),c.turn(d.yaw+fc,t),(d.done||d.held>.5)&&(this.walk=o.to=null,o.yaw=Ve(o.cx,o.cz,o.x,o.z),this.look.until=0)}else{c.turn(o.yaw+fc+this.rest,t);let{look:p,lean:y}=this;f>p.until&&(p.until=f+1.5+a()*2.8,p.you=a()<.4,p.y=(a()*2-1)*l.look[0],p.x=(a()*2-1)*l.look[1]);let{x:g,y:m}=p;(n||p.you)&&(m=ke(de(Ve(o.x,o.z,e.x,e.z)-c.facing),-l.look[0],l.look[0]),g=0),u("head",g,m),u("waist",0,m*.22),l.pair&&(u("armL",g*.6,-m*.7),u("armR",0,-m*.12)),f>y.until&&(y.until=f+3.5+a()*4.5,y.x=y.x>0?-.022:.022),h[h.length-1]=y.x,u("waist",0,0,-y.x*1.5);let _=f-this.habitAt;_>l.for?(this.habitAt=f+3.5+a()*3.5,this.busy=!1,this.spin=0):_>0?(this.busy||(this.busy=!0,this.spins=!n&&a()<.55&&_s(e.x-o.x,e.z-o.z)>1.7),l.habit(u,te(_/.55)*te((l.for-_)/.55),_,this)):!n&&!s&&l.walk&&f>this.roamAt&&this.roam(e,r)}this.settle(t)}settle(t){let{pose:e,who:n,scale:s,body:r}=this,o=pe(this.time*dc/3.7);r.ease(t);let{now:l}=r,{turn:c,sway:a}=e;c.value.forEach((d,p)=>d.fromArray(l,p*3)),c.value[0].x+=.011*o,c.value[1].x-=.007*o,this.way.pair||(c.value[2].z-=.012*o,c.value[3].z+=.012*o),a.value.set(l[l.length-1]/s,.0035*o/s,0);let[h,f,u]=n.meshes;for(let d of n.meshes)d.position.set(n.x,d===f?0:this.bob,n.z),d.rotation.y=r.facing;h.rotation.y=u.rotation.y=r.facing+this.spin;for(let d of n.meshes)d.updateMatrixWorld(!0)}roam(t,e){let{who:n,rand:s,home:r}=this,{wing:o,space:l,cx:c,cz:a}=n;this.roamAt=this.time+9+s()*9;let h=(d,p,y)=>_s(t.x-d,t.z-p)>l+y&&o.people.every(g=>_s(g.x-d,g.z-p)>l+.3),f=_s(r.x-c,r.z-a),u=_s(n.x-r.x,n.z-r.z)>.3;for(let d=0;d<24;d++){let p=s()*dc,y=.6+s()*1.1,g=u&&!d?r:{x:r.x+y*pe(p),z:r.z+y*L_(p)},{x:m,z:_}=g;if(_s(m-n.x,_-n.z)<.5||_s(m-c,_-a)<Math.min(3,f)||!h(m,_,.6)||!o.visitorSpace(m,_,n))continue;let M=Kl(n,g);if($l(M,(v,T)=>h(v,T,.5)&&o.visitorWay(v,T,n),e)){this.walk=new Cr(M,.6),n.to=g;return}}}};function rp(i,t){let e=i===0,n=i===1,s=i===2,r=new Dn,o=new Ni(r),l=Bt,c=(E,O,I,N,C)=>r.ball(E,O,I,N,18,11,at(C)),a=(E,O,I)=>r.tube(E,O,12,at(I),!0),h=(E,O,I)=>r.box(E,O,at(I)),f=(E,O,I)=>new l().makeTranslation(E,O,I),u=E=>new l().makeRotationX(E),d=E=>new l().makeRotationY(E),p=E=>new l().makeRotationZ(E),y=["#8b285f","#37507b","#c94821"][i],g=["#91543a","#bb7650","#e4aa79"][i],m=["#eee7d8","#2c1b17","#2a211d"][i],_=["#252139","#51463c","#214564"][i],M="#281e22",v="#1c1820",T="#f7b738",S="#fff0cf",x=[.2,.265,.175][i],b=f(0,.88,0).multiply(u(n?-.36:s?.035:0)).multiply(p(s?-.058:0)).multiply(f(0,-.88,0)),w=E=>r.xf(b.clone().multiply(E));o.hips(n?.963:.901,.1);for(let E of[-1,1]){o.leg(E);let O=E*(n?.168:.101),I=E*(n?.098:.032),N=.053,C=0,R=[O,.49,I-.03];n&&(R=[E*.15,.463,I-.08]),s&&(O=E>0?.112:-.104,I=E>0?.005:.127,R=[E>0?.097:-.111,.51,I-.112],E<0&&(C=-.51,N=.127)),a([[O,N,I],R,[E*(n?.108:.096),n?.963:.901,n?.009:0]],z=>(s?.061:n?.083:.063)+z*(n?.025:.029),_),r.xf(f(O,N,I).multiply(d(s?E*.18:-E*.13)).multiply(u(C))),c([0,0,-.046],s?.072:.081,.053,.146,s?"#61372b":M),s&&(a([[0,0,0],[0,.135,0]],z=>.074-.004*z,"#673a2b"),a([[0,.124,0],[0,.158,0]],.075,"#835239"),c([0,-.021,-.046],.072,.035,.149,"#3b261e")),r.xf(null)}r.xf(b),o.torso();let A=e?[[.2,.31],[.393,.31],[.406,.329],[.363,.503],[.201,.98],[.176,1.055],[.215,1.315],[.206,1.36],[.075,1.42]]:n?[[.264,.835],[.276,.832],[.285,.868],[.282,1.03],[.276,1.23],[.265,1.327],[.23,1.373],[.09,1.42]]:[[.114,.876],[.201,.876],[.209,.916],[.183,1.065],[.198,1.23],[.192,1.33],[.151,1.37],[.067,1.42]];r.lathe(A,26,{sz:e?.69:.74,c:(E,O)=>Qt(at(y),.7+.3*O[1]/1.4)}),o.head([0,1.47,-.01]),a([[0,1.36,0],[0,1.58,-.02]],.071,g),o.torso();for(let E=0;E<(e?3:4);E++)c([0,1.31-E*.116,-(e?[.149,.136,.127]:n?[.195,.204,.208,.21]:[.145,.145,.136,.151])[E]],.014,.014,.013,n?S:T);if(e){let E=(I,N)=>r.lathe(I,26,{sz:.695,c:at(N)});E([[.402,.355],[.391,.403]],"#53143f"),E([[.389,.407],[.386,.419]],T),E([[.208,.974],[.183,1.044]],"#53143f"),h([-.045,.983,-.147],[.045,1.038,-.13],T),h([-.028,.995,-.148],[.028,1.026,-.147],y),c([0,1.391,0],.262,.086,.17,"#f3a323"),c([.137,1.366,-.156],.065,.059,.048,"#ffce54");let O=(I,N,C,R,z)=>{let U=(V,Z)=>[-1,-.5,0,.5,1].map(W=>({p:[.137+I*V+(.036+.032*V)*W,1.365-N*V+R*V*W,C+.024*V+.012*W*W-.021*Math.sin(Math.PI*V)],c:at(Z)}));r.net([U(0,z),U(.46,z),U(.82,z),U(.83,S),U(.89,S),U(.9,z),U(1,z)])};O(.129,.222,-.137,.028,"#e99218"),O(.021,.318,-.18,-.021,T)}if(n){for(let E of[-1,1])a([[E*.14,1.4,0],[E*.085,1.385,-.128],[E*.044,1.314,-.18]],.039,S);h([-.212,1.117,-.193],[-.068,1.248,-.128],"#253c61"),a([[-.185,1.225,-.195],[-.173,1.302,-.197]],.011,T)}s&&(a([[.145,1.355,-.071],[0,1.18,-.145],[-.145,1.355,-.071]],.047,S),c([0,1.421,0],.117,.069,.11,"#f5d8a6"),r.lathe([[.14,.828],[.202,.828],[.212,.838],[.213,.889],[.203,.902]],26,{sz:.74,c:at(S)}));let L=f(.459,.624,-.316).multiply(d(.151)).multiply(p(.288)),P=E=>new K(...E).applyMatrix4(L).toArray();for(let E of[-1,1]){let O=[x*E,1.313,0],I=[(x+.054)*E,1.07,.01],N=[(x+.068)*E,.84,-.05];e&&E===-1&&(I=[-.405,1.119,.039],N=[-.208,1.03,-.055]),e&&E===1&&(I=[.322,1.079,-.062],N=[.432,.857,-.217]),n&&E===-1&&(I=[-.343,1.255,-.25],N=[-.172,1.46,-.341]),n&&E===1&&(I=[.39,1.08,.012],N=[.215,1.112,-.214]),s&&E===1&&(I=[.339,1.104,-.042],N=P([-.059,.423,.035])),s&&E===-1&&(I=[-.29,1.064,-.061],N=[-.13,1.18,-.211]),o.arm(E,O,n&&E===-1&&"head",N);let C=n?.095:s?.063:.067;c(O,C,C,C,y),a([O,I],C,y),c(I,C*.964,C*.964,C*.964,n?g:y),a([I,N],R=>C*(.956-R*.314),n?g:y),n||a([.64,.91].map(R=>N.map((z,U)=>z*R+I[U]*(1-R))),s?.058:.056,s?S:"#53143f"),e&&(c(N,.054,.065,.05,g),c([N[0]-.017,N[1]-.011,N[2]-.035],.024,.038,.023,g)),s&&E<0&&(c(N,.046,.049,.043,g),c([N[0]-.023,N[1]+.036,N[2]],.017,.035,.022,g)),n&&(a([O.map((R,z)=>.38*R+.62*I[z]),I.map((R,z)=>R*.9+O[z]*.1)],C+.009,"#627797"),E<0?(c(N,.061,.058,.053,g),a([N,[-.146,1.495,-.341]],.027,g)):(c(N,.063,.067,.059,g),a([N,[.24,1.17,-.222]],.026,g)))}if(e){o.carried(1,[.432,.857,-.217]),w(f(.438,.82,-.209).multiply(p(.13)));for(let E of[-1,1])a([[E*.145,-.467,.03],[-E*.133,0,.03]],.023,"#915429"),a([[E*.145,-.467,.03],[E*.145,-.5,.03]],.024,v);c([0,-.235,-.006],.024,.024,.016,T),h([-.163,-.023,-.02],[.163,.019,.067],"#dc953c"),h([-.133,-.095,.006],[.133,-.021,.055],"#ad6130")}if(n){o.worn(),a([[-.207,1.39,-.363],[-.107,1.598,-.266]],.019,"#4c2520"),a([[-.143,1.522,-.3],[-.107,1.598,-.266]],.017,"#e7ab42"),w(f(-.065,1.678,-.235).multiply(u(.29)));let E=Array.from({length:25},(O,I)=>[.089*Math.cos(I*Math.PI*2/24),.089*Math.sin(I*Math.PI*2/24),0]);a(E,.012,v),a(E.map(O=>[O[0],O[1],O[2]-.009]),.004,"#e7ab42"),o.carried(1);for(let O=0;O<3;O++){w(f(.294+O*.05,1.148,-.193+O*.074).multiply(p(-.36-O*.084)).multiply(u(.39)));let I=[.771,.46,.586][O];a([[0,-.43,0],[0,I,0]],.057,[S,"#d35132","#ffd774"][O]),a([[0,I,0],[0,I+.002,0]],.04,"#643722"),a([[0,.003,0],[0,.052,0]],.06,v),a([[0,-.33,0],[0,-.314,0]],.06,v)}}s&&(o.carried(1),w(L),r.frame([0,0,0],[1,0,0],[0,1,0],[0,0,-1],.514,.692,[[0,-.018],[0,.015],[.013,.021],[.021,.016],[.033,.015],[.055,.024],[.067,.024],[.074,.017],[.074,-.025],[0,-.025]],E=>at(["#633018","#ffe698","#b67829","#763515","#e59829","#ffd564","#aa5418","#622919","#804623"][E])),c([-.054,.424,.016],.052,.032,.043,g),a([[-.05,.423,-.01],[-.05,.406,-.038],[-.05,.382,-.038]],.024,g),c([-.05,.4,-.03],.046,.035,.023,g),a([[-.031,.429,.023],[-.002,.426,.027],[.005,.396,.036]],.018,g)),o.worn(),w(f(0,1.593,n?-.056:-.018).multiply(d([.25,.074,-.145][i])).multiply(u([.1,.268,.092][i])).multiply(p([0,-.127,-.152][i]))),c([0,0,0],n?.147:.126,.164,.14,g),c([0,-.02,-.134],.021,.026,.025,g);for(let E of[-1,1]){c([E*(n?.14:.12),-.017,0],.023,.037,.019,g),n&&E>0?a([[.035,.006,-.136],[.053,.003,-.134],[.07,.006,-.126]],.0056,v):c([E*.05,s?.013:.006,-.13],.009,e?.01:s?.015:.013,.008,v);let O=e&&E<0?[.06,.068,.06]:n&&E>0?[.037,.043,.048]:s?[.062,.061,.049]:[.045,.05,.046];a([[E*.025,O[0],-.137],[E*.06,O[1],-.127],[E*.08,O[2],-.11]],n?.009:.0055,e?"#392833":m),e&&(c([E*.133,-.059,-.014],.018,.026,.018,T),a([[.01,.006],[.017,.019],[.048,.026],[.116,.034],[.101,-.007],[.079,-.032],[.05,-.038],[.027,-.03],[.012,-.01],[.01,.006]].map(([N,C])=>[E*N,C,-.153]),.008,"#431037"),a([[E*.11,.028,-.153],[E*.129,.017,-.01]],.007,"#431037"),c([E*.107,.027,-.159],.007,.007,.005,T))}if(e&&a([[-.012,.003,-.154],[.012,.003,-.154]],.005,v),n?c([-.009,-.074,-.125],.013,.009,.008,v):a([[-.035,s?-.056:-.065,-.126],[-.019,s?-.062:-.065,-.128],[0,-.065,-.129],[.021,s?-.061:-.065,-.128],[.033,s?-.053:-.064,-.126]],.005,v),c([0,.085,.048],n?.156:.148,.117,.134,m),e){let E=r.m;c([0,.089,.09],.171,.183,.122,m),c([-.081,.134,-.044],.1,.09,.09,m),r.xf(E.clone().multiply(f(.035,.176,-.037)).multiply(p(.284))),c([0,0,0],.164,.113,.127,m),r.xf(E);for(let O of[-1,1])c([O*.121,.059,.008],.029,.063,.086,m)}if(n){c([0,.156,-.017],.16,.077,.145,m),c([0,.098,-.076],.146,.037,.077,m);for(let E of[-1,1])c([E*.135,.049,.001],.022,.064,.075,m),c([E*.027,-.048,-.126],.034,.015,.019,m)}if(s){c([0,.004,.115],.152,.189,.098,m),c([0,.158,.025],.143,.071,.139,m),c([-.054,.117,-.044],.088,.043,.083,m);for(let I of[-1,1])c([I*.117,-.038,.05],.048,.144,.103,m);let E=r.m.clone().multiply(f(-.007,.122,.002)).multiply(u(.016));r.xf(E),r.lathe([[.143,-.028],[.166,-.018],[.171,.013],[.165,.058],[.147,.071],[0,.071]],28,{sz:1.02,c:at(T)});for(let I=-3;I<=3;I++)c([.169*Math.sin(.408*I),.018,-.172*Math.cos(.408*I)],.012,.012,.012,S);for(let I of[-1,1]){r.xf(E.clone().multiply(f(-.108,.059,-.076)).multiply(p(I>0?1.24:.095))),r.lathe([[0,-.015],[.046,.042],[.052,.089],[.032,.135],[0,.177]],20,{sz:.64,c:at(T)});for(let N of[-1,1])c([.012*N,.086+N*.029,-.027],.013,.013,.009,S)}r.xf(E),c([-.108,.059,-.086],.052,.049,.056,"#ffaf1b"),r.xf(b),o.part((I,N)=>{o.upper(I,N),N[1]=te((I[1]-1.2)/.24)});let O=[[-.156,1.456,-.015],[-.164,1.39,-.094],[-.17,1.323,-.143],[-.163,1.258,-.18],[-.147,1.196,-.186],[-.127,1.131,-.196],[-.105,1.063,-.205]];a(O,I=>.041-I*.011,m);for(let I=0;I<7;I++)c(O[I],.049-.002*I,.055,.048-.002*I,m);c([-.11,1.098,-.201],.04,.016,.038,T)}let B=new He(o.build(),t);return B.rotation.y=[.318,.397,.16][i],B.scale.setScalar([1.013,.946,1.033][i]),B}function op(i,t){let e=new Dn,n=new Ni(e),s=Bt,r=[-1,1],o=(S,x,b,w=0,A=0,L=0)=>new s().makeTranslation(S,x,b).multiply(new s().makeRotationFromEuler(new ln(w,A,L,"YZX"))),l=(S,x,b,w,A)=>e.ball(S,x,b,w,20,12,at(A)),c=(S,x,b)=>l(S,x,x,x,b),a=(S,x,b)=>e.tube(S,x,12,at(b),!0),h=(S,x,b=.75,w={})=>e.lathe(S,32,{sz:b,c:at(x),...w}),f=(S,x,b,w,A,L,P,B=0,E=0)=>Array.from({length:27},(O,I)=>{let N=L+(P-L)*I/26;return[S+w*Math.cos(N),x+A*Math.sin(N),b+B*Math.cos(N)**2+E*Math.cos(N)]}),u=(S,x,b)=>S.map((w,A)=>w*(1-b)+x[A]*b),d=(S,x,b,w,A,L,P=w*.77)=>{l(S,w,w,w,A),a([S,x],w,A),c(x,w,A),a([x,b],B=>w*(1-B)+P*B,A),a([u(x,b,.75),u(x,b,.96)],P+.005,L)},p="#211b24",y="#1f3144",g="#fff1cf",m="#c83b26",_="#33232a",M="#efb140",v=Math.PI;if(i===3){let S="#ae6943",x="#ffc82a",b="#e29a17",w="#375271",A="#bd3322",L="#302020";n.hips(.45,.1,.05);for(let P of r){n.leg(P);let B=.14*P,E=[B,.073,P*.04],O=[.177*P,.296,-.145+P*.038];a([[P*.07,.453,.052],O],.069,w),c(O,.069,w),a([O,E],.056,w),e.xf(o(...E,0,-P*.25)),l([0,-.032,-.04],.075,.041,.13,"#5a2f27"),l([0,-.019,-.04],.074,.048,.127,A),a([[0,-.019,0],[0,.133,-.082]],N=>.071-N*.004,A),a([[0,.095,-.062],[0,.113,-.072]],.0705,g),e.xf(null);let I=[O[0]+P*.007,O[1]+.054,O[2]-.031];n.arm(P,[P*.143,.675,-.109],"planted",I),d([P*.143,.675,-.109],[P*.226,.524,-.087],I,.057,x,b,.045),l(I,.045,.05,.044,S),l([I[0]-P*.036,I[1]+.012,I[2]-.005],.017,.028,.021,S)}n.torso(),e.xf(o(0,.462,.05,-.515)),h([[0,-.018],[.216,-.018],[.226,.001],[.181,.152],[.18,.239],[.142,.281],[.075,.303]],x,.82),h([[.218,.03],[.212,.054]],g,.837),a([[0,.001,-.171],[0,.184,-.151],[0,.254,-.135]],.007,b);for(let P=0;P<3;P++)c([0,.079+.063*P,-.165+.007*P],.012,y);e.xf(null),n.head([0,.72,-.12]),e.xf(o(0,.829,-.213,-.08,.064,.121)),e.xf(e.m.clone().multiply(o(0,.004,.022,v/2))),h([[.111,-.114],[.164,-.102],[.188,-.032],[.179,.065],[.143,.142],[.092,.189],[0,.2]],x,1.103),h([[0,-.118],[.155,-.118],[.171,-.111],[.176,-.1],[.169,-.095]],b,1.13),a([[0,-.118,0],[0,-.121,0]],.15,L),e.xf(o(0,.829,-.213,-.08,.064,.121)),l([0,-.014,-.072],.137,.145,.115,S);for(let P=-2;P<3;P++)l([P*.055,.087-P*P*.007,-.127+P*P*.009],.04,.035,.035,L);l([0,.158,-.101],.173,.043,.131,x);for(let P of r){let B=.052*P;a([[B-P*.018,-.011,-.183],[B,-.008,-.18],[B+P*.019,-.003,-.172]],.006,p),l([B,-.013,-.18],.009,.009,.007,p),a([[P*.029,.025,-.183],[P*.07,.041,-.158],[P*.085,.037,-.15]],.007,L),a([[P*.08,-.154,-.091],[P*.068,-.2,-.083]],.006,g),c([P*.068,-.2,-.083],.012,y)}l([0,-.033,-.184],.018,.014,.013,S),l([.023,-.066,-.176],.02,.008,.009,p),e.xf(null)}if(i===4){let S="#edb890",x="#ae4d25",b="#207c7c",w="#1c5b64",A="#3a3541",L="#223854",P="#5db0c6";n.hips(1.02,.09);for(let N of r){n.leg(N);let C=[N*.095,.55,N*-.022],R=[N*.14,.079,N*-.06];a([R,C,[N*.088,1.04,0]],z=>.055+z*.029,A),l([R[0],.054,R[2]-.061],.074,.054,.15,"#653525"),a([u(R,C,.04),u(R,C,.12)],.063,"#534858")}n.torso(),e.xf(o(0,1.002,0,.14)),h([[0,-.043],[.149,-.04],[.173,-.026],[.175,.03],[.19,.065],[.171,.25],[.192,.414],[.181,.471],[.082,.527]],b),h([[.175,-.025],[.179,.03]],w),h([[.101,.482],[.115,.55],[.102,.57]],w,1),h([[.186,.34],[.19,.38]],g,.76),n.head([0,.6,0]),a([[0,.52,0],[0,.666,-.015]],.058,S),e.xf(null);let B=o(0,1.758,.064,.27,.135,-.041),E=N=>new K(...N).applyMatrix4(B).toArray();e.xf(B),l([0,0,0],.128,.167,.133,S),l([0,-.021,-.136],.019,.026,.024,S);for(let N of r)l([N*.123,-.019,0],.021,.031,.016,S),l([N*.051,.011,-.123],.009,.015,.011,p),a([[N*.035,.052,-.122],[N*.054,.063,-.112],[N*.079,.059,-.093]],.007,x),l([N*.11,.03,.018],.03,.08,.078,x),l([N*.11,-.002,.045],.044,.046,.068,x),l([N*.076,-.032,.096],.049,.057,.061,x);a([[-.045,-.055,-.119],[-.027,-.073,-.121],[.007,-.082,-.119],[.031,-.071,-.12],[.051,-.05,-.117]],.007,p),l([0,.092,.022],.144,.087,.14,x);for(let N=-2;N<3;N++)l([N*.04,.105-N*N*.002,-.084+.007*N*N],.044,.038,.053,x);e.xf(B.clone().multiply(o(.017,.098,.022,-.12,.023,-.17))),h([[.129,0],[.149,.024],[.135,.079],[.124,.117],[.068,.142],[0,.147]],L,.98),h([[.152,.02],[.148,.044]],g,.98),h([[.144,.057],[.14,.071]],g,.98),c([0,.15,0],.032,"#b43824"),e.xf(B);for(let N=0;N<2;N++){let C=.052+N*.12;a([[C,.012,-.162],[C,.012,-.25],[C,.012,-.35]],R=>.058-R*.022,y),a([[C,.012,-.157],[C,.012,-.186]],.06,p),a([[C,.012,-.35],[C,.012,-.389]],.031,"#805c3c"),a([[C,.012,-.377],[C,.012,-.393]],.034,y),a([[C,.012,-.393],[C,.012,-.394]],.022,P),a([[C,.012,-.327],[C,.012,-.344]],.041,M)}a([[.05,.01,-.256],[.18,.01,-.256]],.029,"#414348"),e.xf(null);let O=E([.198,.002,-.255]);n.arm(1,[.167,1.444,.051],"head",O),d([.167,1.444,.051],[.461,1.563,-.043],O,.063,b,w,.044),l(O,.06,.072,.048,S);let I=[-.164,1.032,-.11];n.arm(-1,[-.176,1.439,.058]),d([-.176,1.439,.058],[-.346,1.159,.115],I,.063,b,w,.044),l(I,.052,.067,.044,S)}if(i===5){n.hips(.78);for(let S of r){let z=function(U,V,Z){let W=[U*.173,.324,.001],tt=x?.069:.057,ht=u(W,V,.63);c(W,tt,m),a([W,ht],tt,m),a([u(W,V,.54),ht],tt+.001,g),a([ht,V],tt*.83,b),c(V,tt*.83,b),a([V,Z],ct=>tt*(.83-ct*.23),b),l(Z,.046,.059,.044,b)},x=S===1,b=x?"#804730":"#dfa580",w=x?"#281d22":"#acaba4",A=x?.69:.868,L=x?.225:.155,P=o(S*.284,0,0,0,S*.19);e.xf(P);let B=x?3:0,E=x?2:1,O=U=>ke(U/A,0,1),I=(U,V)=>{V[B]=te((U[1]-A)/.26),V[7]=O(U[1])};n.pivot(x?"armR":"waist",[0,A,0]);for(let U of r){n.part((Z,W)=>{I(Z,W),W[4+(U>0)]=te((A+.04-Z[1])/.2)});let V=(x?.103:.092)*U;a([[V,.14,.029*U],[V,A*.46,.029*U],[V,A+.03,0]],Z=>(x?.066:.058)+Z*(x?.046:.024),p),a([[V,.07,.029*U],[V,.163,.029*U]],.057,g),l([V,.036,.029*U-.049],.075,.036,.14,_),l([V,.064,.029*U-.049],.073,.049,.14,g),l([V,.078,.029*U-.107],.045,.038,.084,m)}n.part(I);let N=P.clone().multiply(o(0,A,0,-.074,.013,S*(x?.1:.173)));e.xf(N),h([[0,-.04],[L,-.04],[L+.026,-.006],[L+.012,.078],[L-.014,.225],[.185,.318],[.17,.366],[.083,.433]],m,.8),h([[L+.026,.006],[L+.023,.025]],"#aa2720",.807);let[,C]=n.pivot(x?"armL":"head",[0,.48,0]),R=(U,V)=>{I(U,V),V[E]=te((U[1]-C+.1)/.09)};n.part(R),a([[0,.425,0],[0,.558,0]],.062,b),n.part(I);for(let U of r)a([[U*.103,.401,.048],[U*.092,.401,-.073],[U*.038,.339,-.143]],.03,g),a([[U*.082,.352,-.128],[U*.082,.24,-(L-.037)*.715],[U*.082,.093,-(L+.005)*.75],[U*.082,-.033,-(L+.015)*.751]],.024,g);n.part((U,V)=>{V[B]=V[E]=V[7]=1}),e.xf(N.clone().multiply(o(0,.583,-.017,x?.174:-.057,S*.207,x?-.154:-.21))),l([0,0,0],x?.143:.121,.154,.131,b),l([0,-.017,-.133],.022,.02,.022,b);for(let U of r)l([U*(x?.137:.118),-.008,0],.021,.029,.02,b),x?(l([U*.146,-.047,-.025],.017,.02,.017,M),l([U*.052,.008,-.125],.011,.017,.01,p),a([[U*.034,.046,-.122],[U*.056,.063,-.111],[U*.078,.055,-.101]],.006,w),l([.002,-.064,-.122],.019,.017,.012,p)):(a([[U*.031,.005,-.13],[U*.052,.015,-.126],[U*.067,.006,-.112]],.005,p),a([[U*.032,.057,-.122],[U*.071,.057,-.102]],.007,w),a(f(U*.049,.01,-.146,.043,.032,0,2*v),.006,"#413331"),a([[U*.089,.01,-.146],[U*.121,.012,-.021]],.006,"#413331"),a([[-.01,.01,-.146],[.01,.01,-.146]],.005,p),a([[-.047,-.037,-.12],[-.025,-.063,-.122],[.004,-.073,-.119],[.031,-.061,-.118],[.047,-.036,-.115]],.007,p));if(x){l([0,.123,.047],.175,.153,.16,w);for(let U=0;U<13;U++){let V=U*2*v/13;l([.132*Math.sin(V),.107+.042*Math.cos(V),.041+.109*Math.cos(V)],.055,.063,.06,w)}a(f(0,.083,-.061,.148,.125,.031,v-.031,.061),.017,g)}else{l([0,.071,.078],.132,.113,.102,w);for(let U of r)l([U*.105,.062,.01],.028,.065,.069,w);l([-.031,.142,-.02],.096,.038,.083,w)}if(e.xf(N),n.part(I),x){z(-1,[-.234,.268,-.25],[-.09,.521,-.174]),l([-.094,.55,-.169],.062,.054,.033,b),z(1,[.257,.089,0],[.243,-.116,-.123]),a([[.243,-.054,-.098],[.244,-.072,-.107]],.051,M),e.xf(N.clone().multiply(o(.249,-.11,-.135,0,-.752,.011))),a(f(0,-.14,0,.078,.142,0,v),.017,"#27232c"),h([[0,-.439],[.176,-.439],[.195,-.418],[.186,-.232],[.166,-.18],[.103,-.122],[0,-.11]],"#23212c",.641);for(let V of r)a([[-.124,-.415,.125*V],[.124,-.415,.125*V],[.14,-.39,.094*V],[.128,-.248,.092*V],[.093,-.205,.098*V],[0,-.176,.11*V],[-.093,-.205,.098*V],[-.128,-.248,.092*V],[-.14,-.39,.094*V],[-.124,-.415,.125*V]],.006,g),l([0,-.317,V*.119],.039,.022,.009,g)}else z(-1,[-.271,.124,-.034],[-.064,.191,-.178]),z(1,[.182,.169,-.17],[.063,.469,-.157]),l([.061,.49,-.156],.045,.051,.043,b);e.xf(null)}}let T=new He(n.build(),t);return T.rotation.y=[-.53,-.56,-.06][i-3],T}function ap(i,t){let e=new Dn,n=new Ni(e),s=Bt,r=[-1,1],o=(A,L,P,B=0,E=0,O=0)=>new s().makeTranslation(A,L,P).multiply(new s().makeRotationFromEuler(new ln(B,E,O,"YZX"))),l=(A,L,P,B,E)=>e.ball(A,L,P,B,20,12,at(E)),c=(A,L,P)=>l(A,L,L,L,P),a=(A,L,P)=>e.tube(A,L,12,at(P),!0),h=(A,L,P=.75,B={})=>e.lathe(A,32,{sz:P,c:at(L),...B}),f=(A,L,P,B,E,O,I,N=0,C=0)=>Array.from({length:27},(R,z)=>{let U=O+(I-O)*z/26;return[A+B*Math.cos(U),L+E*Math.sin(U),P+N*Math.cos(U)**2+C*Math.cos(U)]}),u=(A,L,P)=>A.map((B,E)=>B*(1-P)+L[E]*P),d=(A,L,P,B,E,O,I=B*.77)=>{l(A,B,B,B,E),a([A,L],B,E),c(L,B,E),a([L,P],N=>B*(1-N)+I*N,E),a([u(L,P,.75),u(L,P,.96)],I+.005,O)},p="#211b24",y="#1f3144",g="#fff1cf",m="#c83b26",_="#33232a",M="#efb140",v=Math.PI,T=(A,L,P)=>e.box(A,L,at(P)),S=(A,L,P,B,E,O,I)=>T([A-B*.5,L-E*.5,P-O*.5],[A+B*.5,L+E*.5,P+O*.5],I),x=(A,L=.123)=>{l([0,0,0],L,.158,.134,A),l([0,-.021,-.135],.02,.023,.022,A);for(let P of r)l([P*L,-.015,-.003],.018,.032,.019,A)},b=(A,L)=>a([[0,0,0],[0,0,-.05]],A,L);if(i===6){let A="#632859",L="#893d70",P="#201c29",B="#fff4da",E="#e5ad8d",O="#645049";n.hips(.9,.09);for(let C of r){n.leg(C);let R=[C*.09,.085,C*.042];a([R,[C*.093,.43,0]],.054,E),l([R[0],.061,R[2]-.057],.067,.047,.15,P),a([[R[0],0,R[2]+.045],[R[0],.055,R[2]+.045]],.024,P),l([R[0],.097,R[2]-.122],.032,.014,.012,M)}n.torso(),h([[0,.227],[.298,.227],[.295,.269],[.211,.884],[.17,1.051],[.148,1.15],[.198,1.325],[.217,1.403],[.197,1.44],[.08,1.504]],A,.75),h([[.296,.253],[.296,.268]],L),h([[.16,1.118],[.157,1.164]],P),S(0,1.138,-.119,.079,.05,.018,M),S(0,1.138,-.131,.041,.025,.007,P),n.head([0,1.53,-.01]),a([[0,1.426,0],[0,1.623,0]],.061,E),n.arm(-1,[-.185,1.397,.003]),d([-.185,1.397,.003],[-.379,1.19,.035],[-.166,1.11,-.059],.063,A,L,.044),l([-.164,1.103,-.06],.045,.063,.039,E),n.arm(1,[.185,1.397,.003]),d([.185,1.397,.003],[.337,1.164,-.117],[.161,1.391,-.236],.064,A,L,.044),n.torso();for(let C=0;C<15;C++){let R=v*C/14;l([.148*Math.cos(R),1.455-.092*Math.sin(R),-.08-.077*Math.sin(R)],.016,.016,.016,B)}n.worn();let I=o(0,1.693,-.025,.125,-.115,-.047);e.xf(I),x(E);for(let C of r){let R=C*.049;l([R,.006,-.127],.009,.01,.009,p),a([[R-C*.017,.013,-.133],[R,.013,-.13],[R+C*.028,.017,-.114]],.005,p),a([[C*.027,.046-C*.009,-.128],[.057*C,.056-C*.012,-.11],[C*.081,.048-C*.008,-.097]],.006,_),a([[C*.134,-.034,-.019],[C*.134,-.072,-.019]],.003,M),l([C*.134,-.074,-.019],.014,.02,.014,B),l([C*.113,.057,.005],.033,.055,.078,O)}a([[-.024,-.062,-.122],[.015,-.062,-.124],[.033,-.059,-.12]],.008,"#8b2932"),l([0,.027,.074],.127,.135,.088,O),l([0,-.026,.154],.083,.082,.083,O),e.xf(I.clone().multiply(o(0,.075,0,-.036,0,.125))),h([[0,-.012],[.189,-.012],[.327,-.03],[.344,-.022],[.34,-.015],[.16,.013],[.134,.127],[.123,.135],[0,.135]],P,1.02),h([[.164,.008],[.156,.05]],L,1.02),l([.157,.03,-.061],.029,.031,.029,M),e.xf(null),n.carried(1,[.161,1.391,-.236]),e.xf(o(.159,1.395,-.244,-.035,-.16,.235));let N=(C,R,z=0)=>[R*Math.sin((C-9)*.131),R*Math.cos((C-9)*.131),(C%2?-.012:0)-z];for(let C=0;C<=18;C++)if(C%2===0&&a([[0,0,0],N(C,.29,.001)],C===0||C===18?.008:.003,"#ad764b"),C<18)for(let[R,z,U]of[[.08,.257,C%2?B:"#efdbb7"],[.257,.268,M],[.268,.29,B]])e.quad(N(C,R),N(C+1,R),N(C+1,z),N(C,z),{c:at(U),face:[0,0,-1]});l([.009,.001,0],.049,.059,.037,E),c([0,.018,-.036],.009,M),e.xf(null)}if(i===7){let A="#852438",L="#551c29",P="#bd7d5c",B="#31272a",E="#b9a495",O="#dc9a20",I="#966021";n.hips(.86,.1,.04);for(let V of r){n.leg(V);let Z=[.112*V,.084,V*.075];l([Z[0],.054,Z[2]-.05],.077,.054,.15,p),a([Z,[.103*V,.42,V*.046-.06],[.092*V,.878,.038]],W=>.069+W*.026,y)}let N=o(0,.81,.041,-.244,-.052,-.042);e.xf(N),n.torso(),h([[0,-.068],[.221,-.068],[.226,.046],[.208,.181],[.242,.366],[.211,.432],[.106,.478]],A,.771),h([[.228,-.057],[.228,-.045]],M,.78),n.head([0,.5,-.035]),a([[0,.401,0],[0,.593,-.068]],.065,P),n.torso(),h([[.11,.431],[.114,.506]],L,.92),h([[.114,.493],[.115,.503]],M,.94);for(let V of r){for(let Z=0;Z<4;Z++)c([V*.08,.036+.092*Z,-[.161,.154,.159,.173][Z]],.015,M);a([[.106*V,.467,0],[.23*V,.41,0]],.033,L),a([[.207*V,.426,0],[.227*V,.418,0]],.037,M)}let C=[-.431,.017,-.161];n.arm(-1,[-.217,.361,0],"planted",C),d([-.217,.361,0],[-.302,.111,-.023],[-.431,.017,-.162],.073,A,L,.056),n.arm(1,[.217,.361,0]),d([.217,.361,0],[.327,.128,-.123],[.281,.283,-.31],.073,A,L,.056),l([.28,.29,-.311],.05,.065,.052,P),n.arm(-1,[-.217,.361,0],"planted",C),l([-.431,.017,-.161],.059,.055,.05,P);let R=new K(-.431,.017,-.161).applyMatrix4(N),z=new K(.28,.29,-.311).applyMatrix4(N);e.xf(null),n.carried(1,z.toArray()),e.xf(o(z.x,z.y-.063,z.z,0,-.16)),a(f(0,0,0,.074,.074,0,2*v),.009,"#bb8745");for(let V=-1;V<=1;V++){let Z=o(z.x+.049*V,z.y-.13+.015*Math.abs(V),z.z+.025*V,0,-.1,.352*V);e.xf(Z),a(f(0,-.026,0,.021,.021,0,2*v),.008,M),a([[0,-.048,0],[0,-.154,0]],.01,M),S(.013,-.138,0,.033,.026,.015,M)}n.still(),e.xf(o(R.x,.045,R.z,0,.36));let U=R.y-.043;for(let V of r)l([V*.148,0,0],.036,.045,.045,p),a([[V*.076,.459,0],[V*.076,U,0]],.012,E);a([[-.092,U,0],[.092,U,0]],.024,_),h([[0,.022],[.193,.022],[.212,.043],[.212,.465],[.196,.486],[0,.486]],O,.565);for(let V of[0,.021,.038,.425,.451])h([[.214,.029+V],[.214,.036+V]],V===0?I:"#bd771c",.57);for(let V of r)S(V*.113,.256,0,.039,.46,.205,I),S(V*.113,.385,-.104,.045,.056,.012,M),S(V*.113,.386,-.112,.024,.03,.007,L);S(-.003,.329,-.12,.093,.067,.008,g),a([[-.035,.33,-.125],[.03,.33,-.125]],.009,"#2b5c77"),n.worn(),e.xf(N.clone().multiply(o(0,.636,-.094,.201,-.147,-.135))),x(P,.134),l([0,.093,.026],.146,.095,.131,B);for(let V of r)l([V*.121,.048,.012],.026,.064,.069,B),l([V*.051,.003,-.126],.011,.016,.011,p),a([[V*.025,.07,-.12],[V*.053,.061,-.113],[V*.082,.036,-.104]],.006,B);l([-.008,-.074,-.119],.02,.013,.012,p),e.xf(e.m.clone().multiply(o(0,.112,.018,-.085,.016,.082))),h([[0,0],[.155,0],[.15,.109],[.139,.119],[0,.119]],A,.978),h([[.157,.003],[.157,.02]],L,.978),h([[.155,.092],[.155,.103]],M,.978),l([0,.054,-.149],.025,.025,.009,M),e.xf(null)}if(i===8){let A="#714032",L="#211b29",P="#ff7428",B="#222541",E="#ffdb93",O="#1d1e26",I="#919199";n.hips(.95,.09);for(let C of r){n.leg(C);let R=[C*.142,.08,C*.098];l([R[0],.042,R[2]-.049],.08,.042,.153,"#cebca8"),l([R[0],.062,R[2]-.049],.077,.053,.15,B),a([R,[C*.108,.505,C*.062-.049],[C*.085,.97,.016]],z=>.074+.018*z,P),a([R,[R[0],.161,R[2]-.01]],.08,E)}let N=o(0,.933,.021,-.07,-.117,-.024);e.xf(N),n.torso(),h([[0,-.039],[.166,-.039],[.181,-.009],[.157,.181],[.195,.357],[.183,.469],[.09,.536]],P,.766),h([[.165,.14],[.164,.183]],B,.816),S(0,.163,-.132,.084,.033,.019,I),n.head([0,.6,0]),a([[0,.51,0],[0,.689,0]],.06,A);for(let C of r){n.torso(),a([[C*.116,.492,.069],[C*.105,.497,-.079],[C*.052,.44,-.133]],.036,E),n.part((V,Z)=>{n.upper(V,Z),Z[2+(C>0)]=te(-V[2]/.2)}),a([[C*.104,.515,.089],[C*.107,.523,-.095],[C*.169,.316,-.2]],.012,p);let R=[C*.167,.427,0],z=[C*.279,.161,-.136],U=C===1?[.166,.318,-.327]:[-.042,.224,-.397];n.arm(C,R),c(R,.063,P),a([R,z],.06,P),a([u(R,z,.688),z],.065,E),c(z,.055,A),a([z,U],V=>.054-.014*V,A),l(U,.057,.052,.057,A)}n.carried(1),e.xf(N.clone().multiply(o(0,.318,-.246,0,.134,.101))),S(0,0,0,.323,.192,.134,O),S(0,.099,0,.302,.017,.129,I),S(0,.11,0,.121,.075,.104,O),S(.123,-.003,-.067,.079,.189,.056,p),S(-.104,.116,.012,.042,.021,.065,p),S(.021,.119,-.052,.071,.034,.008,g);for(let[C,R,z,U]of[[.06,.11,.098,I],[.099,.266,.089,g],[.144,.193,.093,p],[.221,.256,.094,O],[.252,.306,.106,p],[.286,.304,.107,P],[.305,.307,.083,"#22495d"],[.307,.31,.055,"#182637"]])a([[0,0,-C],[0,0,-R]],z,U);l([.048,.037,-.31],.013,.01,.006,"#94c3cb"),n.worn(),e.xf(N.clone().multiply(o(0,.717,-.022,-.086,.119,.284))),e.ball([0,.087,.102],.248,.25,.221,36,28,at(L)),x(A,.124);for(let C of r)l([C*.11,.064,.014],.033,.049,.068,L),a(f(C*.122,-.054,-.019,.024,.034,0,2*v),.005,M),l([C*.051,.002,-.128],.01,.014,.01,p),a([[C*.024,.046,-.126],[C*.05,.053,-.122],[C*.075,.046,-.104]],.006,p);l([0,.113,.001],.129,.069,.115,L),a([[-.025,-.063,-.122],[.023,-.062,-.122]],.006,p)}let w=new He(n.build(),t);return w.rotation.y=[.413,-.101,.582][i-6],w}function lp(i,t){let e=new Dn,n=new Ni(e),s=Bt,r=(S,x,b,w,A)=>e.ball(S,x,b,w,18,11,at(A)),o=(S,x,b)=>r(S,x,x,x,b),l=(S,x,b)=>e.tube(S,x,12,at(b),!0),c=(S,x,b=.76,w={})=>e.lathe(S,30,{sz:b,c:at(x),...w}),a=(S,x,b,w=0,A=0,L=0)=>new s().makeTranslation(S,x,b).multiply(new s().makeRotationFromEuler(new ln(w,A,L,"YXZ"))),h=(S,x)=>new K(...x).applyMatrix4(S).toArray(),f=(S,x,b,w,A,L=0)=>Array.from({length:22},(P,B)=>{let E=w+(A-w)*B/21;return[S[0]+x*Math.cos(E),S[1]+b*Math.sin(E),S[2]+L*Math.cos(E)**2]}),u=(S,x,b)=>S.map((w,A)=>w*(1-b)+x[A]*b),d=[-1,1],p="#1b1b27",y="#f9b11c",g="#fff2cf",m="#1c1a22",_=Math.PI;function M(S,x,b,w=0,A=0,L=1){e.xf(a(...S,A,w).scale(new K(L,L,L))),r([0,-.023,-.04],.079,.031,.152,b),r([0,0,-.04],.078,.051,.15,x),r([0,.015,-.015],.071,.052,.094,x);for(let P=0;P<3;P++)l([[-.034,.041+P*.005,-.118+P*.022],[0,.049+P*.005,-.118+P*.022],[.034,.041+P*.005,-.118+P*.022]],.004,b);e.xf(null)}function v(S,x,b,w,A,L=.67){o(S,w,A),l([S,x],w,A),o(x,w,A),l([x,b],P=>w*(.99-P*(.99-L)),A)}if(i===9){let S="#d79b66",x="#827b73",b="#fff1d7",w="#16735e",A="#bd302d",L="#f8d79b";n.hips(.78,.12);for(let R of d){n.leg(R);let z=[R*.139,.055,R*.024],U=[R*.139,.376,-.04];l([z,U,[R*.118,.763,0]],V=>.08+.046*V,"#45424a"),l([u(z,U,.11),u(z,U,.23)],.089,"#3b3843"),M(z,"#5c3524","#271820",-R*.278)}n.torso(),r([0,.684,.008],.277,.165,.2,"#45424a");let P=a(0,.706,.01,-.068);e.xf(P),c([[.204,-.092],[.289,-.08],[.321,.02],[.339,.138],[.319,.267],[.279,.39],[.28,.449],[.228,.489],[.071,.52]],w,.806);for(let R=0;R<4;R++)o([0,-.016+R*.097,[-.242,-.263,-.271,-.252][R]],.015,y);n.head([0,.54,0]),l([[0,.417,0],[0,.62,0]],.076,S),n.torso(),e.tri([-.109,.492,-.139],[.109,.492,-.139],[0,.327,-.248],{c:at(b)});for(let R of d)l([[R*.14,.498,.008],[R*.096,.498,-.121],[R*.084,.458,-.177],[0,.328,-.234]],.039,b),l([[0,.41,-.214],[R*.077,.417,-.208]],z=>.021+z*.027,"#74232d");o([0,.41,-.227],.025,"#a52f36");let B=[.416,.221,-.023],E=[.306,.251,-.31];n.arm(1,[.27,.414,0]),v([.27,.414,0],B,E,.087,b),l([u(B,E,.739),E],.068,L),r([.289,.257,-.334],.066,.048,.048,S),r([.25,.265,-.318],.03,.024,.033,S),n.carried(1);let O=P.clone().multiply(a(.364,.253,-.181,0,-.337,.042));e.xf(O),((R,z,U,V=0)=>{let Z=[[-.158,-.474+V],[-.118,-.126],[-.093,.007],[-.073,.083],[-.035,.112],[.041,.113],[.105,.088],[.123,.022],[.156,-.385+V]];for(let W=0;W<Z.length-1;W++){let tt=Z[W],ht=Z[W+1],ct=U===A?1:.998;e.quad([tt[0],tt[1],R-z],[tt[0],tt[1],R+z],[ht[0],ht[1],R+z],[ht[0],ht[1],R-z],{c:Qt(at(U),ct)})}})(0,.097,A);for(let R of[-.345,-.311,-.267]){let z=.123+.033*(.022-R)/.407;l([[z,R,-.096],[z,R,.096]],.008,g);let U=-.118-.04*(-.126-R)/.348;l([[U,R,-.096],[U,R,.096]],.008,g)}for(let R of d){let z=[[-.158,-.474,R*.097],[-.118,-.126,R*.097],[-.093,.007,R*.097],[-.073,.083,R*.097],[-.035,.112,R*.097],[.041,.113,R*.097],[.105,.088,R*.097],[.123,.022,R*.097],[.156,-.385,R*.097]];l(z,.009,"#922129")}e.xf(P);let N=[-.404,.239,-.086],C=[-.426,.406,-.269];n.arm(-1,[-.271,.419,0]),v([-.271,.419,0],N,C,.085,b),l([u(N,C,.695),C],.065,L),r([-.428,.434,-.279],.051,.051,.049,S),l([[-.393,.433,-.287],[-.357,.469,-.316],[-.371,.492,-.326]],.019,S),l([[-.451,.455,-.273],[-.448,.497,-.29],[-.417,.514,-.311],[-.385,.503,-.329]],.02,S);for(let R=0;R<2;R++)l([[-.457,.438,-.274],[-.487-R*.019,.463-R*.018,-.284]],.015,S);n.torso();for(let R of d){let z=[[R*.126,.498,.092],[R*.129,.535,.016],[R*.149,.514,-.115],[R*.155,.453,-.197],[R*.156,.305,-.245],[R*.162,.17,-.264],[R*.161,-.034,-.263],[R*.19,R>0?-.21:-.134,-.254]];for(let V=0;V<z.length-1;V++){let Z=z[V],W=z[V+1],tt=(ct,j)=>[ct[0]+j*.024,ct[1],ct[2]];if(e.quad(tt(Z,-1),tt(Z,1),tt(W,1),tt(W,-1),{c:at("#f9ba13")}),V<3)continue;let ht=Math.round((Z[1]-W[1])/.022);for(let ct=0;ct<ht;ct++){let j=u(Z,W,ct/ht);l([[j[0]-.022,j[1],j[2]-.001],[j[0]+(ct%3===0?.007:-.01),j[1],j[2]-.001]],.0027,p)}}let U=z[z.length-1];l([[U[0]-.022,U[1],U[2]],[U[0]+.022,U[1],U[2]]],.009,"#ab6626")}n.worn(),e.xf(P.clone().multiply(a(0,.674,-.048,.083,.176,.124))),r([0,0,0],.156,.167,.148,S),r([0,.092,.045],.165,.102,.135,x),r([.067,.119,-.053],.115,.056,.085,"#96928a");for(let R of d)r([R*.142,-.015,0],.027,.039,.029,S),r([R*.144,.063,0],.026,.067,.071,x),r([R*.031,-.06,-.134],.039,.019,.022,"#918681"),l([[R*.024,.008,-.148],[R*.046,.022,-.142],[R*.066,.02,-.136],[R*.084,.008,-.126]],.005,p),l([[R*.032,.061,-.14],[R*.058,.07,-.13],[R*.093,.061,-.112]],.009,x);r([0,-.021,-.147],.029,.023,.026,S),r([0,-.111,-.101],.054,.052,.043,"#7a736d"),r([0,-.137,-.101],.032,.042,.036,"#918981"),l([[-.043,-.068,-.13],[-.02,-.083,-.142],[0,-.086,-.147],[.024,-.082,-.141],[.043,-.068,-.13]],.006,p)}if(i===10){let S="#774030",x="#251b20",b="#ed5a26",w="#ffc562",A="#232840",L="#2855bf",P="#213c80";n.hips(.92,.08);for(let U of d){n.leg(U);let V=U===1?[.103,.053,.025]:[-.302,.055,-.042],Z=U===1?[.111,.532,-.032]:[-.194,.507,-.129],W=U===1?[.129,.92,0]:[-.041,.926,0];M(V,"#fff0cc","#92625a",U>0?-.08:.5),l([V,Z,W],tt=>.047+.038*tt,A),l([u(V,Z,.07),u(V,Z,.144)],.053,b),l([u(V,Z,.147),u(V,Z,.176)],.055,w)}n.torso(),r([.045,.913,.002],.192,.105,.126,A);let B=a(.047,.941,0,.016,0,.087);e.xf(B),c([[.147,-.081],[.224,-.066],[.221,.01],[.171,.13],[.205,.326],[.205,.407],[.18,.451],[.09,.492]],b),c([[.167,-.094],[.225,-.094],[.228,-.074],[.226,-.04]],"#b43626"),c([[.104,.473],[.116,.532],[.103,.554]],"#d34820"),l([[0,-.074,-.175],[0,.126,-.132],[0,.32,-.158],[0,.429,-.15],[0,.492,-.084],[0,.547,-.087]],.008,w),n.head([0,.56,0]),l([[0,.456,0],[0,.639,0]],.064,S),n.torso();for(let U of d)l([[U*.142,.007,-.126],[U*.096,.095,-.116]],.009,"#ae3627"),l([[U*.088,.46,-.074],[U*.17,.423,-.078],[U*.202,.4,-.04]],.015,w);let E=[-.369,.197,-.037],O=[-.169,.078,-.095];n.arm(-1,[-.187,.385,0]),v([-.187,.385,0],E,O,.065,b),r(O,.049,.062,.047,S);let I=[.285,.146,-.035],N=[.302,.017,-.217];n.arm(1,[.19,.389,0],"planted",N),v([.19,.389,0],I,N,.07,b),l([u(I,N,.7),u(I,N,.888)],.053,"#bd3723"),r(N,.051,.052,.051,S),n.still();let C=h(B,N);e.xf(a(...C,.07,-.273,.46)),l([[0,.127,0],[0,-.846,0]],.014,p),l(f([.055,.121,0],.055,.055,0,_),.018,p),c([[.01,-.818],[.052,-.48],[.076,-.109],[.021,-.07]],L,1,{c:(U,V,Z)=>at(Math.cos(Z*6)>0?L:P)}),c([[.051,-.48],[.056,-.438]],g,1),l([[0,-.812,0],[0,-.867,0]],.015,"#9a6548"),n.worn(),e.xf(B.clone().multiply(a(0,.678,-.021,.035,-.176,-.169))),r([0,0,0],.127,.159,.139,S),r([0,.079,.047],.147,.123,.155,x),r([0,.16,.142],.062,.059,.06,y);let R=[[0,.163,.143],[-.014,.236,.188],[-.052,.252,.258],[-.087,.171,.323],[-.116,.057,.356],[-.148,-.045,.42]],z=n.pivot("prop",R[0]);n.part((U,V)=>{V[0]=V[1]=V[7]=1,V[6]=te(Math.hypot(U[1]-z[1],U[2]-z[2])/.2)}),l(R,U=>.081-.044*U,x);for(let U=1;U<R.length;U++)o(R[U],.094-.01*U,x);n.worn(),c([[.145,.055],[.151,.072],[.146,.108]],g,1.05),r([0,.075,-.153],.159,.018,.135,g),r([0,.063,-.158],.159,.01,.131,"#f28032");for(let U of d)r([U*.124,-.012,0],.021,.032,.022,S),o([U*.135,-.046,-.017],.013,y),r([U*.051,.002,-.132],.01,.014,.01,p),l([[U*.03,.042,-.136],[U*.056,.054,-.123],[U*.076,.042,-.111]],.006,x);r([0,-.021,-.134],.022,.021,.024,S),r([0,-.07,-.122],.046,.022,.013,"#3b181c"),l([[-.042,-.057,-.123],[-.018,-.065,-.133],[.018,-.065,-.133],[.042,-.057,-.123]],.008,g)}if(i===11){let S="#d7966b",x="#a94821",b="#7f311b",w="#232330",A="#181727",L="#f36921",P=[.02,.054,.014],B=[.018,.519,.005],E=[.084,1.037,.023];n.hips(1.04,.1),n.leg(1),M(P,L,"#a83c1f",-.26),l([P,u(P,B,.64),B,u(B,E,.64),E],R=>[.048,.081,.068,.112,.113][Math.round(R*4)],A),n.leg(-1);let O=[-.114,1.041,.025],I=[-.469,.77,-.138],N=[-.094,.562,-.049];l([O,u(O,I,.55),I],R=>[.111,.102,.073][Math.round(R*2)],A),o(I,.073,A),l([I,u(I,N,.4),N],R=>[.073,.08,.049][Math.round(R*2)],A),e.xf(a(...N,-1.22,.039,-.134)),r([0,-.022,-.048],.064,.031,.134,"#ad341c"),r([0,.004,-.048],.065,.052,.137,L),e.xf(null),n.torso(),r([-.011,1.019,0],.221,.139,.145,A);let C=a(-.008,1.03,0,-.052,0,-.083);e.xf(C),c([[.149,-.091],[.228,-.054],[.203,.125],[.269,.323],[.264,.431],[.239,.463],[.104,.531]],w,.733),c([[.231,-.055],[.228,-.016]],"#111322"),n.head([0,.56,0]),l([[0,.479,0],[0,.654,0]],.091,S),n.torso(),c([[.106,.525],[.111,.531]],"#161423");for(let R of d){let z=[R*.25,.399,0],U=R>0?[.454,.471,-.026]:[-.562,.317,-.017],V=R>0?[.211,.719,-.023]:[-.858,.377,-.061];n.arm(R,z,R>0&&"head",V),o(z,.101,S),l([z,u(z,U,.382),U],Z=>[.093,.097,.069][Math.round(Z*2)],S),o(U,.069,S),l([U,u(U,V,.236),V],Z=>[.069,.073,.043][Math.round(Z*2)],S),R>0?(r(V,.05,.075,.055,S),l([[.223,.73,-.022],[.209,.777,.005],[.178,.785,.034]],.02,S)):(r([-.9,.387,-.064],.088,.032,.041,S),l([[-.903,.389,-.061],[-.981,.39,-.07],[-1.011,.382,-.084]],.018,S),l([[-.89,.39,-.086],[-.928,.377,-.112]],.018,S))}n.worn(),e.xf(C.clone().multiply(a(0,.696,-.019,.102,-.206,.102))),r([0,.005,-.013],.145,.182,.155,S),r([0,-.087,-.015],.143,.108,.146,x),r([0,-.032,-.171],.023,.021,.021,S);for(let R of d)l([[R*.032,-.007,-.166],[R*.05,-.012,-.162],[R*.073,-.005,-.15]],.005,p),l([[R*.027,.045,-.164],[R*.063,.044,-.151],[R*.087,.036,-.138]],.008,b),r([R*.04,-.069,-.145],.049,.02,.018,b),r([R*.151,0,0],.045,.084,.081,"#403335"),r([R*.173,0,0],.037,.073,.068,y),r([R*.202,0,0],.012,.046,.044,"#ffcc57");l([[-.025,-.091,-.156],[0,-.096,-.159],[.025,-.091,-.156]],.004,p),l(f([0,.014,0],.167,.188,0,_),.019,y)}let T=new He(n.build(),t);return T.rotation.y=[-.344,-.63,.259][i-9],T}function cp(i,t){return[rp,op,ap,lp][Math.floor(i/3)](i,t)}function k_(i,t,e,n){let s=t===5,o=s||t===11?.81:.59,l=s?4.65:4.12,c=[1,-1,1,-1,1,1,-1,1,-1,1,-1,-1][t],a=n&&i.items.find(g=>g.id===n),[h,f]=a?Be(i.psi,a.pos[0],a.pos[2]):[0,0],u=a&&h?f-a.ow/2-.7:i.r1-2.42,d=a&&h?Math.sign(h):c,p=null,y=1/0;for(let g=i.r1-1.3;g>i.r0+1;g-=.25){let m=Math.min(l,g-i.r0+.45),[_,,M]=Lt(i.psi,0,0,g-m);for(let v of[d,-d])for(let T of[.89,1.12,1.35,.71]){if(T<o)continue;let[S,,x]=Lt(i.psi,v*T,0,g);if(e&&Math.hypot(e.x-S,e.z-x)<o+.35)continue;let w=(i.visitorSpace(S,x)?0:100)+Math.abs(g-u)+(l-m)*3+Math.abs(T-.89)+(v===d?0:.24);if(!(w>=y)){for(let A of i.people){let L=Math.max(0,Math.min(1,((A.x-_)*(S-_)+(A.z-M)*(x-M))/(m**2+T**2))),P=Math.hypot(A.x-_-(S-_)*L,A.z-M-(x-M)*L);w+=50*Math.max(0,o+.3-P)}w>=y||(y=w,p={x:S,z:x,wing:i,space:o,cx:_,cz:M,yaw:Ve(_,M,S,x),hit:s?.6:.34})}}}return p}function U_(i){let t=i.guest;if(!t)return;let{wing:e,meshes:n}=t,s=(r,o)=>r.splice(r.indexOf(o),1);for(let r of n)r.removeFromParent(),s(i.byZone.get(e.id),r),r.userData.twin||r.geometry.dispose();s(xi(i.root0,e.area).people,t),s(i.root0.all.people,t),e.guest=i.guest=null,i.dirty=!0}function S0(i,t){if(i.guest?.guest.index===t?.index&&i.guest?.wing.id===t?.room&&i.guest?.guest.near===t?.near||(U_(i),!t))return;let e=i.root0.all.wings.find(y=>y.id===t.room);if(!e)return;let{index:n}=t,s=xi(i.root0,e.area),r=k_(e,n,s===i.plan&&i.eye,t.near),{x:o,z:l,yaw:c}=r;i.M.guest||=sp(i.M.clay);let a=cp(n,i.M.guest);a.rotation.y+=c+Math.PI,a.position.set(o,0,l),r.height=a.geometry.boundingBox.max.y*a.scale.y;let h=new oo;r.hitProp=(y,g)=>(h.ray.origin.fromArray(y),h.ray.direction.fromArray(g),h.intersectObject(a,!1).length>0);let f=new Dn;for(let y of n===5?[-.29,.29]:[0])cn(f,y,0,.003,[[0,Ae(.52)],[.2,Ae(.64)],[.46,Ae(1)]],18,1,.86,0);let u=new He(f.build(),i.M.shade);u.renderOrder=1;let d=a.clone();d.userData.twin=!0;let p=i.groups.get(s.id);p.real.add(a,u),p.mirror.add(d),r.meshes=[a,u,d],r.guest=t,r.motion=new pc(r,i.M.guest.userData.pose);for(let y of r.meshes)y.visible=i.zoneOn.get(e.id);i.byZone.get(e.id).push(...r.meshes),e.guest=i.guest=r,s.people.push(r),s.all.people.push(r),i.dirty=!0}var hp=[{ratio:1,mirror:!0},{ratio:.85,mirror:!0},{ratio:.72,mirror:!0},{ratio:.72,mirror:!1},{ratio:.6,mirror:!1}],O_=30*6e4,pp=256,F_=900,F=null;function mT(){try{let i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}}var yc=(i,t)=>i.src+"|"+i.d.at+"|"+i.d.avg+"|"+t,Qi=new Map;function B_(i,t){let e=yc(i,t),n=Qi.get(e);return n||(n=Promise.resolve().then(()=>F.o.draw(i.p,i.d,t)).then(s=>(Qi.get(e)===n&&Qi.set(e,s),s)),n.catch(()=>{Qi.get(e)===n&&Qi.delete(e)}),Qi.set(e,n)),Promise.resolve(n)}var mp=(i,t)=>{let e=Qi.get(yc(i,t));return e&&!(e instanceof Promise)?e:null},z_=i=>{let t=new Set,e=[];for(let n of[...i.all.items.filter(s=>s.hero),...i.all.items])n.d&&!t.has(n.src)&&(t.add(n.src),e.push(n));return e},G_=(i,t)=>t+"#"+i.map(e=>yc(e,e.w+"x"+e.h)).join(",");function H_(i,t){let e=Math.max(1,i.length),n=Math.ceil(Math.sqrt(e)),s=6,r=Math.max(64,Math.min(pp,Math.floor(Math.min(2048,t)/n)-2*s)),o=r+2*s,l=Math.ceil(e/n),c=n*o,a=l*o,h=document.createElement("canvas");h.width=c,h.height=a;let f=h.getContext("2d");f.fillStyle="#3a332c",f.fillRect(0,0,c,a);let u={},d=[];return i.forEach((p,y)=>{let g=p.w/p.h,m=g>=1?r:Math.round(r*g),_=g>=1?Math.round(r/g):r,M=y%n*o+s,v=Math.floor(y/n)*o+s;u[p.src]=[(M+.5)/c,(v+.5)/a,(M+m-.5)/c,(v+_-.5)/a],d.push({it:p,cx:M,cy:v,w:m,h:_})}),{cv:h,x:f,rects:u,cells:d,long:r}}function V_(i,t){let e=F.gen,n=new Set(i.cells.map(f=>yc(f.it,i.long)));for(let f of Qi.keys())n.has(f)||Qi.delete(f);let s=0,r=0,o=(f,u)=>{i.x.drawImage(u,f.cx-3,f.cy-3,f.w+6,f.h+6),i.x.drawImage(u,f.cx,f.cy,f.w,f.h)},l=f=>{let u=performance.now();!f&&u-s<400||(s=u,t.needsUpdate=!0,F.world.dirty=!0)},c=[];for(let f of i.cells){let u=mp(f.it,i.long);u?o(f,u):c.push(f)}if(l(!0),!c.length)return;r=c.length;let a=0,h=()=>{if(a>=c.length||F.gen!==e)return;let f=c[a++];B_(f.it,i.long).then(u=>{F.gen===e&&o(f,u)},()=>{}).then(()=>{F.gen===e&&(r--,l(r===0),h())})};for(let f=0;f<3;f++)h()}function W_(i){if(!i||!i.d)return null;let t=mp(i,F.atlasLong);if(!t)return null;let e=document.createElement("canvas");return e.width=t.width,e.height=t.height,e.getContext("2d").drawImage(t,0,0),e}var X_=i=>i.open.join(",")+"#"+Object.keys(i.done).sort().map(t=>t+":"+i.done[t].avg+":"+i.done[t].at).join(",")+"#"+JSON.stringify(i.order||{})+JSON.stringify(i.deco||{})+"#"+(i.centre||"")+JSON.stringify(i.centres||{})+"#"+(i.door||"")+"#"+(i.decoRoom||"")+"#"+JSON.stringify(i.areas||{})+JSON.stringify(i.spots||{})+"#"+!!i.tour+gp(i);function gp(i){return!i.visit&&!i.tour&&!!i.book}function q_(i){F.relabelPending=!1,F.door&&vc();let t=!!(F.shown&&F.deco&&F.dv&&(F.nav.walk||F.nav.tele||F.nav.hold)),e=F.shown&&F.plan?(()=>{try{let a=F.nav.bookmark();return delete a.item,a}catch{return null}})():null,n=Vf(i.exhibits,{open:i.open,done:i.done,order:i.order,deco:i.deco,centre:i.centre,centres:i.centres,areas:i.areas,spots:i.spots,door:i.door,book:gp(i),firstPick:i.tour&&!i.reveal}),s=F.deco&&F.dv?.look==="door"&&F.plan?.door!==n.door,r=F.plan&&F.plan.rope;e&&e.bay==="rope"&&r&&i.reveal&&n.bays[r.i]?.wing?.id===i.reveal&&(e.bay=r.i);for(let a of n.areas)a.fx=i.fx||null,a.deco=i.decoRoom||null;n.revealRope=!!i.tour;let o=z_(n),l=G_(o,F.world.maxTex),c=null;if(l!==F.atlasKey){F.atlasKey=l,F.gen++;let a=H_(o,F.world.maxTex),h=Lo(a.cv,1);F.atlasLong=a.long,F.world.forget(),F.world.setAtlas(h,{rects:a.rects}),c=[a,h]}if(S0(F.world,null),F.world.build(n),F.plan=n,F.nav.setPlan(n),F.ui.setPlan(n),c&&V_(...c),e&&(F.nav.restore(e),F.nav.update(0)),Z_(n),F.deco&&Mc(),t||s){let a=F.dv;F.dv=null,vp(a)}Y_(n)}var up=document.createElement("canvas").getContext("2d"),R0="Hamburgefonstiv 1913 QWR \u014C",mc=i=>(up.font="400 40px "+i,up.measureText(R0).width),A0=i=>{try{return document.fonts.check(`400 40px "${i}"`,R0)&&(mc(`"${i}", monospace`)!==mc("monospace")||mc(`"${i}", serif`)!==mc("serif"))}catch{return!0}},w0=new Set,T0=new Set;function xp(){if(!(!F||!F.plan)){if(F.shown&&F.nav.walk?.approach){F.relabelPending=!0;return}if(F.sig="",F.shown){let i=Object.assign({},F.o,{fx:null,enter:!1,focus:null});rv(i),F.dv&&Mc()}}}function Y_(i){for(let t of i.all.wings){let e=t.font;if(!e||w0.has(e)||T0.has(e))continue;if(A0(e)){w0.add(e);continue}T0.add(e);let n=0,s=o=>{T0.delete(e),o&&(w0.add(e),xp())},r=()=>{A0(e)?s(!0):++n>40?s(!1):setTimeout(r,150)};try{document.fonts.load('400 40px "'+e+'"',R0).then(r,r)}catch{r()}}}var _c=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},gc=new Bt,xc=new Bt;function Z_(i){F.fx=null;let t=i.fx,e=t&&F.world.byZone.get("fx:"+t.slot);if(!e||!e.length||_c())return;let n=i.all.wings.find(o=>o.id===t.room),s=t.slot==="centre"?null:n&&n.spots[t.slot];if(t.slot!=="centre"&&!s)return;let r=s?Lt(n.psi,s[0],0,s[1]):[0,0,0];F.fx={list:e,x:r[0],z:r[2],rug:t.slot==="rug",t0:0,T:t.slot==="rug"?420:460},yp(performance.now())}function yp(i){let t=F.fx;if(!t)return;t.t0||(t.t0=i);let e=Math.min(1,(i-t.t0)/t.T),n=1-Math.pow(1-e,3),s=e>.7?Math.sin((e-.7)/.3*Math.PI)*.035:0,r=t.rug?.55+.45*n:.9+.1*n,o=t.rug?1:r-s,l=t.rug?0:.42*(1-n)*(1-n);gc.makeTranslation(t.x,l,t.z).multiply(xc.makeScale(r+(t.rug?0:s),o,r+(t.rug?0:s))).multiply(xc.makeTranslation(-t.x,0,-t.z));for(let c of t.list)c.userData.bucket!=="shade"&&(c.matrix.copy(gc),c.updateMatrixWorld(!0));if(F.world.dirty=!0,e>=1){for(let c of t.list)c.matrix.identity(),c.updateMatrixWorld(!0);F.fx=null}}function _p(i=null){let t=F.plan,e=t.R+ft.vest-.035,n=Uo(t.door)?.hinge??ft.archW/2-.1;F.door={t0:0,walk:i,leaves:[["door:L",Lt(t.entry.psi,-n,0,e),-1],["door:R",Lt(t.entry.psi,n,0,e),1]]}}function J_(){if(!(!F||F.door||F.deco)){if(F.nav.locked=!0,_c()){F.o.leave();return}_p(),F.sound.tick()}}function K_(i){let t=F.door;if(!t)return;t.t0||(t.t0=i);let e=i-t.t0,n=te(e/760);if(t.walk){let s=t.walk.approach-t.walk.s;if(F.nav.walk!==t.walk||s<-1.5){vc();return}n=te((4.8-s)/4.3),n&&!t.opening&&(t.opening=!0,F.sound.tick())}for(let[s,r,o]of t.leaves){gc.makeTranslation(r[0],0,r[2]).multiply(xc.makeRotationY(o*n*1.36)).multiply(xc.makeTranslation(-r[0],0,-r[2]));for(let l of F.world.byZone.get(s)||[])l.matrix.copy(gc),l.updateMatrixWorld(!0)}F.world.dirty=!0,!t.walk&&(e>520&&F.ui.day(!0),e>980&&!t.gone&&(t.gone=!0,F.o.leave()))}function vc(){if(!(!F||!F.door)){for(let[i]of F.door.leaves)for(let t of F.world.byZone.get(i)||[])t.matrix.identity(),t.updateMatrixWorld(!0);F.door.walk&&delete F.door.walk.approach,F.door=null,F.world.dirty=!0}}function vp(i){if(!F||!F.plan)return;let t=!!i,e=F.dv;if(t!==!!F.deco&&(F.deco=t,F.root.classList.toggle("deco",t),F.ui.reset(),t||F.ui.layout()),F.dv=i||null,Mc(),!t||!F.shown)return;let n=F.nav,s=(m,_,M)=>n.goTo(m,_,Object.assign({brisk:!0},M)),r=i.look==="height"?F.plan:i.area?xi(F.plan,i.area)||F.plan:i.slot==="centre"||i.room==="hall"?F.plan:xi(F.plan,(F.plan.all.wings.find(m=>m.id===i.room)||{}).area);if(r&&r!==n.plan){n.cross(r,()=>{F.dv===i&&(F.dv=null,vp(i))});return}let o=n.plan,l=!e||e.room!==i.room||e.slot==="centre"!=(i.slot==="centre")||(e.look||"")!==(i.look||"")||(e.area||"")!==(i.area||""),c=i.room==="hall"||i.room.startsWith("hall:");if(c&&i.look==="height"){let m=o.links.find(_=>_.link.to===i.area||"hall:"+_.link.to===i.room);if(l&&m){let _=Lt(m.psi,0,0,o.R-.1);s(_[0],_[2],{yaw:m.psi,pitch:-.46})}return}if(c&&i.look==="ceiling"){if(l){let m=o.R*.7,_=Lt(o.entry.psi,0,0,m),M=o.H+ft.corniceH+o.R*ft.domeK-ft.eye;s(_[0],_[2],{yaw:o.entry.psi+Math.PI,pitch:Math.atan2(M,m)-.13})}return}if(c&&i.look==="wall"){if(l){let m=o.bays.find(v=>v.kind==="wall")||o.bays.find(v=>v.kind==="niche")||o.bays.find(v=>v.kind==="wing")||o.entry,_=Lt(m.psi,0,0,-o.R*.45),M=Lt(m.psi,0,o.H*.42,o.R);s(_[0],_[2],{point:M})}return}if(i.look==="door"&&!o.sub){if(l){let m=F.canvas.clientHeight||n.h,_=(F.canvas.clientWidth||n.w)/m,M=Uo(o.door),v=M?M.w+1.09:ft.archW/2+.18,T=Math.tan(y0(_)*Math.PI/360),S=M?M.top+.4:ft.spring+ft.archW/2,x=Math.min(ft.vest+1.5,Math.max(S/Math.max(1,2-340/m),v/_)/T),b=Lt(o.entry.psi,0,0,o.R+ft.vest-x);s(b[0],b[2],{yaw:o.entry.psi,pitch:Math.atan2(S/2-ft.eye,x)-(M?58/m:.07)})}return}if(i.slot==="centre"||c){if(!l)return;if(i.look==="floor"){let m=Lt(o.entry.psi,0,0,o.R*.71);s(m[0],m[2],{yaw:o.entry.psi+Math.PI,pitch:-.37})}else if(o.sub&&i.slot!=="centre"){let m=n.midSpot();s(m.x,m.z,{yaw:m.yaw})}else{let m=Lt(o.entry.psi,0,0,o.R*.62);s(m[0],m[2],{point:[0,1.1,0]})}return}let a=o.wings.find(m=>m.id===i.room);if(!a)return;let h=a.r0+.45,f=a.r1-.9,u=m=>Math.max(h,Math.min(f,m)),d=(m,_,M)=>{let v=Lt(a.psi,m,0,_),T=M.length===3&&M.world?M:Lt(a.psi,M[0],M[1],M[2]);s(v[0],v[2],{point:T})};if(i.look==="ceiling"){if(l){let m=Lt(a.psi,0,0,u(a.r0+Math.min(2.6,a.L*.25)));s(m[0],m[2],{yaw:a.psi,pitch:.63})}return}if(i.look==="lighting"||i.look==="chandelier"){if(l)if(i.look==="chandelier"){let m=h,_=a.r0+a.L/(2*Math.max(1,Math.round(a.L/7))),M=Lt(a.psi,0,0,m);s(M[0],M[2],{yaw:a.psi,pitch:Math.atan2(4.25-ft.eye,_-m)-.3})}else{let m=a.r0+a.L/2,_=u(m-4.6);d(0,_,[0,.5,m])}return}if(i.look==="title"){if(l){let m=Lt(a.psi,-a.hw*.45,0,u(a.r0+a.title.along+.3));s(m[0],m[2],{point:a.title.pos})}return}let p=i.slot&&a.spots[i.slot];if(p&&i.close){if(!l&&e.slot===i.slot)return;let m=p[1]-h>a.r1-p[1]?-1:1,_=u(p[1]+m*(i.slot[0]==="c"?1.7:3));d(p[0]*.25,_,[p[0],.1,p[1]]);return}if(!l&&(!p||$_(Lt(a.psi,p[0],0,p[1]))))return;let y=a.r0+a.L/2,g=u(y-4.6);p&&(i.slot==="c2"||i.slot==="c3")?d(0,g,[p[0],.35,p[1]]):d(0,g,[0,-.3,y])}var ki=new K;function Ho(i,t,e){let n=F.world.camera,s=F.canvas;n.updateMatrixWorld(),ki.set(i,t,e).applyMatrix4(n.matrixWorldInverse);let r=ki.x,o=-ki.z;if(o<.15)return{off:r<0?-1:1,dist:o};ki.applyMatrix4(n.projectionMatrix);let l=s.clientWidth||window.innerWidth,c=s.clientHeight||window.innerHeight,a={x:(ki.x+1)/2*l,y:(1-ki.y)/2*c,dist:o,off:0,w:l,h:c};return(Math.abs(ki.x)>.97||ki.y<-.97||ki.y>.9)&&(a.off=ki.x<0?-1:1),a}function $_(i){let t=Ho(i[0],i[1],i[2]);return!t.off&&t.dist<6.2&&t.x>t.w*.1&&t.x<t.w*.9&&t.y>t.h*.14&&t.y<t.h*.93}function Mp(i){let t=F.plan;if(!t||!i)return null;for(let e of[t].concat(t.areas||[])){let n=e.wings&&e.wings.find(s=>s.id===i);if(n)return{w:n,a:e}}return null}function j_(){let i=F.nav&&F.nav.plan;if(!i||!i.rope||i.sub)return null;let t=Lt(i.rope.psi,0,0,i.R+.9);return{x:t[0],z:t[2]}}function Q_(){let i=F.o&&F.o.guide;if(!i||F.deco)return null;if(i==="soon"){let e=j_();return e?{e,name:"the empty room",rope:!0}:null}if(F.here===i)return null;let t=Mp(i);return!t||t.a!==F.nav.plan?null:{e:t.w.enter,name:t.w.x&&t.w.x.name||"the room"}}function tv(){let i=F.guideEl;if(!i)return;let t=Q_();if(!t){i.hidden||(i.hidden=!0,i.dataset.key="");return}i.hidden=!1;let e=t.e,n=Ho(e.x,1.7,e.z),s=F.canvas.clientWidth||window.innerWidth,r=F.canvas.clientHeight||window.innerHeight,o;if(n.off||n.x<30||n.x>s-30||n.y<120||n.y>r-60){let a=n.off?n.off:n.x<s/2?-1:1;o=`edge ${a<0?"l":"r"}|translate(${a<0?34:s-34}px,${Math.round(r*.46)}px)`}else o=`on|translate(${n.x.toFixed(1)}px,${n.y.toFixed(1)}px) scale(${Math.max(.7,Math.min(1.2,5/n.dist)).toFixed(3)})`;if(o===i.dataset.key)return;i.dataset.key=o;let[l,c]=o.split("|");i.className="h3guide "+l,i.style.transform=c,i.setAttribute("aria-label","Walk to "+t.name)}function Mc(){let i=F.spotBox,t=F.dv,e=F.plan,n=F.nav.plan;if(F.spots=[],!i)return;let s=[],r=t&&t.kinds||[];if(t&&e&&r.includes("centre")){let c=t.area&&xi(e,t.area)||e;n===c&&s.push({slot:"centre",pos:[0,0,0],full:!!c.centre})}else if(t&&e&&r.length){let c=n.wings.find(a=>a.id===t.room);if(c)for(let a of["c0","c1","wl","wr","c2","c3","rug"]){if(!r.includes(Ul(a)))continue;let h=c.spots[a];s.push({slot:a,wing:c,sp:h,pos:Lt(c.psi,h[0],0,h[1]),full:a==="rug"?!!c.rug:c.pieces.some(f=>f.slot===a)})}}let o=F.o&&F.o.trySlot,l=new Map([...i.children].map(c=>[c.dataset.slot,c]));for(let c of s){let a=l.get(c.slot);if(a)l.delete(c.slot);else{a=document.createElement("button"),a.type="button",a.dataset.slot=c.slot;let h=document.createElement("b");h.textContent=zh[c.slot],a.append(document.createElement("i"),h),a.addEventListener("click",f=>{f.detail===0&&F.o.spot&&F.o.spot(a.dataset.slot)}),i.append(a)}c.kind=Ul(c.slot),c.el=a,c.key="",a.className="h3spot k-"+c.kind+(c.slot===t.slot?" on":"")+(c.full?" full":"")+(o===c.slot?" try":""),a.setAttribute("aria-label",zh[c.slot]+(c.full?"":": empty")),F.spots.push(c)}for(let c of l.values())c.remove();bp()}function bp(){let i=F.spots;if(!i||!i.length)return;let t=F.canvas.clientWidth||window.innerWidth,e=F.canvas.clientHeight||window.innerHeight,n=Math.min(Math.max(66,(F.nav.inset.top||0)+13),e*.4),s=e-(F.o.trySlot?105:23),r=Math.max(0,s-n),o=i.map(a=>({m:a,s:Ho(a.pos[0],.02,a.pos[2])})),l={"-1":0,1:0},c={"-1":0,1:0};for(let{s:a}of o)a.off&&l[a.off]++;for(let{m:a,s:h}of o){let f,u="";if(h.off){let p=l[h.off]-1,y=Math.min(46,r/Math.max(1,p)),g=n+(r-y*p)/2+y*c[h.off]++;u=`${Math.min(36,Math.max(22,Math.floor(y-3)))}px`,f=`translate(${h.off<0?26:t-26}px,${g.toFixed(1)}px)`}else{let p=Math.max(.5,Math.min(1.3,4.2/h.dist));f=`translate(${h.x.toFixed(1)}px,${h.y.toFixed(1)}px) scale(${p.toFixed(3)})`}a.off=h.off;let d=`${h.off}|${f}|${u}`;d!==a.key&&(a.key=d,a.el.classList.toggle("off",!!h.off),a.el.classList.toggle("offl",h.off<0),a.el.classList.toggle("offr",h.off>0),a.el.style.transform=f,a.el.style.setProperty("--spot-size",u))}}function ev(i,t){let e=null,n=46;for(let s of F.spots||[]){if(!s.full||s.off||s.kind==="rug")continue;let r=Ho(s.pos[0],.05,s.pos[2]),o=Ho(s.pos[0],s.kind==="centre"?1.6:.9,s.pos[2]);if(r.off&&o.off)continue;let l=r.x,c=r.y,a=o.x,h=o.y,f=(a-l)**2+(h-c)**2||1,u=Math.max(0,Math.min(1,((i-l)*(a-l)+(t-c)*(h-c))/f)),d=Math.hypot(i-l-u*(a-l),t-c-u*(h-c));d<n&&(n=d,e=s)}return e}var E0=new Bt,fp=new Bt;function nv(i){let t=F.grab;if(!t||i.pointerId!==t.id)return;let e=t.m,n=F.canvas.getBoundingClientRect(),s=i.clientX-n.left,r=i.clientY-n.top;if(!t.on){if(Math.hypot(i.clientX-t.x0,i.clientY-t.y0)<8)return;if(t.list=e.full&&(e.kind==="side"||e.kind==="corner")?F.world.byZone.get("fx:"+e.slot):null,!t.list||!t.list.length){t.dead=!0;return}t.on=!0,F.fx=null,F.root.classList.add("grabbing"),e.el.classList.add("lift")}if(t.dead)return;i.preventDefault();let o=F.world.camera.position,l=F.nav.ray(s,r);if(l[1]>-.03)return;let c=-o.y/l[1],a=e.wing,[h,f]=Be(a.psi,o.x+l[0]*c,o.z+l[2]*c);h=Math.max(-(a.hw-.35),Math.min(a.hw-.35,h)),f=Math.max(a.r0+.35,Math.min(a.r1-.35,f));let u=e,d=1/0;for(let m of F.spots){if(m.kind!==e.kind)continue;let _=Math.hypot(m.sp[0]-h,m.sp[1]-f);_<d&&(d=_,u=m)}u!==t.over&&(t.over&&t.over.el.classList.remove("over"),t.over=u,u!==e&&u.el.classList.add("over"));let p=Lt(a.psi,h,0,f),y=e.kind==="side"&&u!==e,g=m=>(E0.makeTranslation(p[0],m,p[2]),y&&E0.multiply(fp.makeRotationY(Math.PI)),E0.multiply(fp.makeTranslation(-e.pos[0],0,-e.pos[2])));for(let m of t.list)m.matrix.copy(g(m.userData.bucket==="shade"?0:.14)),m.updateMatrixWorld(!0);F.world.dirty=!0}function dp(i,t){let e=F.grab;if(!e||i&&i.pointerId!==e.id)return;if(F.grab=null,F.root.classList.remove("grabbing"),!e.on){t&&!e.dead&&F.o.spot&&F.o.spot(e.m.slot);return}e.m.el.classList.remove("lift"),e.over&&e.over.el.classList.remove("over");let n=()=>{for(let s of e.list)s.matrix.identity(),s.updateMatrixWorld(!0);F.world.dirty=!0};if(t&&e.over&&e.over!==e.m&&F.o.move){let s=F.sig;F.o.move(e.m.slot,e.over.slot),F.sig===s&&n()}else n()}var Ws=new K;function iv(i,t,e){let n=F.world.camera,s=F.canvas;if(n.updateMatrixWorld(),Ws.set(i,t,e).project(n),Ws.z>1||Ws.z<-1||Math.abs(Ws.x)>1.05||Math.abs(Ws.y)>1.05)return null;let r=s.clientWidth||window.innerWidth,o=s.clientHeight||window.innerHeight;return{x:(Ws.x+1)/2*r,y:(1-Ws.y)/2*o}}function sv(i){let t=document.createElement("div");t.id="hall3d";let e=document.createElement("canvas");e.className="h3view";let n=document.createElement("div");n.className="h3ui";let s=document.createElement("div");s.className="h3spots";let r=document.createElement("button");r.type="button",r.className="h3guide",r.hidden=!0,r.innerHTML='<i aria-hidden="true"></i>',t.append(e,n,s,r);let o=document.getElementById("app");document.body.insertBefore(t,o||null),F={root:t,canvas:e,spotBox:s,guideEl:r,here:null,spots:[],dv:null,grab:null,o:i,gen:0,sig:"",mark:null,raf:0,shown:!1,plan:null,atlasLong:pp};let l=F.world=new oc(e,{hi:async _=>F.o.draw(_.p,_.d,F_)}),c=F.sound=new uc(!!i.sound),a=!0;F.quiet=_=>{a=_};let h=F.nav=new lc(l,{ctx:_=>F.ui&&F.ui.setCtx(_),toast:_=>F.ui&&F.ui.toast(_),quick:_=>F.ui&&F.ui.openQuick(_),empty:_=>{F.o.pick?F.o.pick(_.x.id):F.ui&&F.ui.toast("Not painted yet")},chat:_=>F.ui&&F.ui.chat(_),book:()=>F.ui&&F.ui.app.guestBook&&F.ui.readBook(),fade:_=>F.ui&&F.ui.fade(_),step:(_,M)=>c.step(_,M),enter:(_,M,v)=>{F.here=M?M.id:null,c.setSpace(M?"room":"hall"),M&&v!==""&&!a&&c.chime(),F.o.room&&F.o.room(M?M.id:null)},used:_=>F.ui&&F.ui.used(_),tap:()=>!!F.deco||!!F.ui&&F.ui.tapped(),soon:()=>{F.o.soon?F.o.soon():F.ui&&F.ui.toast("Coming soon")},door:()=>J_(),area:_=>{F.ui&&F.ui.area(_),F.deco&&Mc(),F.o.area&&F.o.area(_.id)}});F.ui=new hc(n,{nav:h,sound:c,get plan(){return F.plan},project:iv,thumb:W_,leave:()=>F.o.leave(),get paintMore(){return F.o.paintMore||null},paint:_=>F.o.paint(_),repaint:_=>F.o.repaint(_),share:_=>F.o.share(_),view:_=>F.o.view&&F.o.view(_),pick:_=>F.o.pick&&F.o.pick(_),soon:()=>{F.o.soon?F.o.soon():F.ui.toast("Coming soon")},quick:_=>F.o.quick&&F.o.quick(_),get arrange(){return F.o.arrange},get canAdd(){return F.o.canAdd},get visit(){return F.o.visit||null},get guestBook(){return!F.o.visit&&!F.o.tour&&!F.o.decoRoom&&F.o.guestBook},get visits(){return F.o.visits||null},get canView(){return!!F.o.view}}),h.attach(e);let f=_=>{F.shown&&F.door?.walk&&!r.contains(_.target)&&(h.skipApproach(),vc())};document.addEventListener("pointerdown",f,!0),document.addEventListener("keydown",f,!0),r.addEventListener("click",()=>{let _=F.o&&F.o.guide;if(!_)return;if(_==="soon"){h.toRope(()=>setTimeout(()=>{F.shown&&F.o.guide==="soon"&&F.o.soon&&F.o.soon()},1100));return}let M=Mp(_);if(!M)return;let v=M.w.items&&(M.w.items.find(T=>T.d)||M.w.items[0]);v&&M.a===h.plan?h.toItem(v):h.toRoom(_)}),t.addEventListener("pointerdown",_=>{if(!F.deco||F.grab||!F.spots.length||_.pointerType==="mouse"&&_.button!==0)return;let M=_.target.closest&&_.target.closest(".h3spot"),v=e.getBoundingClientRect(),T=M?F.spots.find(S=>S.el===M):_.target===e?ev(_.clientX-v.left,_.clientY-v.top):null;T&&(_.stopPropagation(),F.grab={m:T,id:_.pointerId,x0:_.clientX,y0:_.clientY,on:!1})},!0),window.addEventListener("pointermove",nv,{passive:!1}),window.addEventListener("pointerup",_=>dp(_,!0)),window.addEventListener("pointercancel",_=>dp(_,!1));let u="";F.fit=()=>{if(!F.shown)return;let _=e.clientWidth||window.innerWidth,M=e.clientHeight||window.innerHeight,v=window.devicePixelRatio||1,T=_+"x"+M+"@"+v;T!==u&&(u=T,l.resize(_,M,v),h.resize(_,M),F.ui.layout(),h.update(0),l.render())},window.addEventListener("resize",F.fit),window.ResizeObserver&&new ResizeObserver(F.fit).observe(e),window.addEventListener("keydown",_=>{if(!F.shown)return;let M=_.target;M&&(M.tagName==="INPUT"||M.tagName==="TEXTAREA")||F.deco||F.reveal||(F.ui.key(_)||h.key(_))&&_.preventDefault()}),t.addEventListener("pointerup",()=>{c.on&&c.start()},!0),document.addEventListener("visibilitychange",()=>{F.shown&&(document.hidden?c.rest():(c.wake(),F.lastT=0,l.dirty=!0))}),e.addEventListener("webglcontextrestored",()=>{l.dirty=!0});let d=window.matchMedia?.("(prefers-reduced-motion: reduce)"),p=0,y=0,g=[];F.lastT=0;let m=_=>{if(F.raf=0,!F.shown)return;let M=F.lastT?(_-F.lastT)/1e3:.016;F.lastT=_;let v=h.update(Math.min(M,.1));if(F.fx&&yp(_),F.door&&K_(_),F.relabelPending&&!h.walk&&xp(),!(F.reveal&&(ov(_),!F.shown))){if(!d?.matches&&!F.deco&&!F.reveal&&!F.door&&!h.locked&&!h.tele&&l.visitors.update(l,M,F.ui.talker,{visiting:F.ui.focused,going:h.walk?.end}),l.dirty&&l.render(),F.deco&&bp(),tv(),F.ui.talker&&F.ui.placeBub(),v&&p<hp.length-1){if(M<.4&&g.push(M),g.length>=30){let T=g.sort((S,x)=>S-x)[15];g=[],y=T>.024?y+1:0,y>=2&&(y=0,p++,l.setQuality(hp[p]),l.render())}}else v||(g=[]);F.raf=requestAnimationFrame(m)}};F.loop=()=>{F.raf||(F.lastT=0,F.raf=requestAnimationFrame(m))},window.__hall={get spots(){return F.spots},get world(){return F.world},get nav(){return F.nav},get ui(){return F.ui},get plan(){return F.plan},fontReady:A0,stats:()=>F.world.stats()}}function rv(i){F||sv(i),F.o=i,F.sound.on=!!i.sound,F.sound.out&&F.sound.setOn(!!i.sound);let t=X_(i),e=!F.plan,n=!F.shown;t!==F.sig&&(F.sig=t,q_(i)),S0(F.world,F.ui.app.guestBook?i.guest:null),F.ui.syncGuest(F.world.guest),F.ui.syncPaint();let s=i.focus&&F.plan.all.items.find(l=>l.id===i.focus),r=()=>{F.nav.plan!==F.plan&&(F.nav.useArea(F.plan),F.world.setArea(F.plan),F.ui.area(F.plan),i.area&&i.area("main"))};if(!n){s&&F.nav.toItem(s);return}F.shown=!0,F.root.hidden=!1,document.body.classList.add("h3on"),F.quiet(!0),F.fit();let o=!i.enter&&F.mark&&Date.now()-F.mark.at<O_?F.mark.b:null;if(o)F.nav.restore(o),F.ui.reset(),i.area&&i.area(F.nav.plan===F.plan?"main":F.nav.plan.id),s&&F.nav.toItem(s);else if(s){let l=F.plan;F.ui.reset(),r(),F.nav.jump(l.start.x,l.start.z,l.start.yaw,0),F.nav.toItem(s)}else{F.ui.reset(),r();let l=()=>{F.o.hint&&F.ui.hintStart()};if(_c()){let c=F.nav.midSpot();F.nav.jump(c.x,c.z,c.yaw),l()}else F.nav.walkIn(i.enter&&!i.decoRoom?7.2:0,l),F.nav.walk?.approach&&_p(F.nav.walk)}F.nav.update(0),F.world.render(),F.quiet(!1),F.loop(),e&&(document.documentElement.dataset.hall3d="1")}function gT(i,t){if(!F||!F.shown||!F.plan.rope||_c()){t();return}let e=F.nav;e.jump(e.x,e.z,e.yaw,e.pitch),e.locked=!0,F.root.inert=!0,F.reveal={open:i,done:t,start:performance.now()}}function ov(i){let t=F.reveal,e=i-t.start,n=Math.min(1,e/650),s=n*n*(3-2*n);if(n<1){for(let[r,o]of[["rope:barrier",-1.1],["rope:sign",1.5]])for(let l of F.world.byZone.get(r)||[])l.matrix.makeTranslation(0,o*s,0),l.updateMatrixWorld(!0);F.world.dirty=!0}else if(t.open){let r=t.open;t.open=null,t.openedAt=i,r()}else i-t.openedAt>=900&&(F.reveal=null,t.done())}function xT(){if(!(!F||!F.shown)){try{F.mark={b:F.nav.bookmark(),at:Date.now()}}catch{F.mark=null}F.shown=!1,F.relabelPending&&(F.sig=""),F.reveal=null,F.root.inert=!1,vc(),F.ui.reset(),F.root.hidden=!0,document.body.classList.remove("h3on"),F.raf&&cancelAnimationFrame(F.raf),F.raf=0,F.sound.rest()}}export{xT as closeHall,vp as decoView,A0 as fontReady,mT as hallOk,rv as openHall,gT as revealRope};
