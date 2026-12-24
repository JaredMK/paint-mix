var xu=0,Qc=1,yu=2;var lo=1,_u=2,mr=3,ds=0,Cn=1,ei=2,Is=0,gr=1,th=2,eh=3,nh=4,Xa=5;var Xi=100,vu=101,Mu=102,bu=103,Su=104,co=200,Ps=201,wu=202,Tu=203,ih=204,sh=205,Eu=206,Au=207,ho=208,Ru=209,Cu=210,Iu=211,Pu=212,Lu=213,Nu=214,ma=0,ga=1,xa=2,rr=3,ya=4,_a=5,va=6,Ma=7,rh=0,Du=1,ku=2,Ei=0,oh=1,ah=2,lh=3,ch=4,hh=5,uh=6,fh=7;var dh=300,Ls=301,xr=302,qa=303,Ya=304,or=1e3,Si=1001,ba=1002,ln=1003,Uu=1004;var uo=1005;var mn=1006,Za=1007;var ui=1008;var Xn=1009,ph=1010,mh=1011,yr=1012,Ja=1013,fi=1014,di=1015,pi=1016,Ka=1017,$a=1018,Ns=1020,gh=35902,xh=35899,yh=1021,_h=1022,mi=1023,Vi=1026,qi=1027,vh=1028,ja=1029,ps=1030,Qa=1031;var tl=1033,fo=33776,po=33777,mo=33778,go=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,ol=37492,al=37496,ll=37488,cl=37489,xo=37490,hl=37491,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,xl=37814,yl=37815,_l=37816,vl=37817,Ml=37818,bl=37819,Sl=37820,wl=37821,Tl=36492,El=36494,Al=36495,Rl=36283,Cl=36284,yo=36285,Il=36286;var Xr=2300,Sa=2301,da=2302,qc=2303,Yc=2400,Zc=2401,Jc=2402;var Ou=3200;var Pl=0,Fu=1,gi="",bn="srgb",qr="srgb-linear",Yr="linear",Le="srgb";var pa=7680;var Bu=519,zu=512,Hu=513,Gu=514,Mh=515,Vu=516,Wu=517,bh=518,Sh=519,Xu=35044;var wh="300 es",jn=2e3,Zr=2001;function Lp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Np(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qu(){let i=Jr("canvas");return i.style.display="block",i}var Z0={},ar=null;function Th(...i){let t="THREE."+i.shift();ar?ar("log",t,...i):console.log(t,...i)}function Yu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function le(...i){i=Yu(i);let t="THREE."+i.shift();if(ar)ar("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=Yu(i);let t="THREE."+i.shift();if(ar)ar("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wr(...i){let t=i.join(" ");t in Z0||(Z0[t]=!0,le(...i))}function Zu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ju={[ma]:ma,[xa]:va,[ya]:ya,[rr]:_a,[ga]:ga,[va]:xa,[Ma]:Ma,[_a]:rr},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tc=Math.PI/180,wa=180/Math.PI;function _o(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function Dp(i,t){return(i%t+t)%t}function Ec(i,t,e){return(1-e)*i+e*t}function Ku(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Eh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kp(i,t){if(t.constructor===Float32Array)return i;let e=Eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Up(i,t){if(t.constructor===Float32Array)return i;let e=Eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Me=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let c=n[s+0],a=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(f!==_||c!==u||a!==d||h!==m){let p=c*u+a*d+h*m+f*_;p<0&&(u=-u,d=-d,m=-m,_=-_,p=-p);let g=1-l;if(p<.9995){let y=Math.acos(p),S=Math.sin(y);g=Math.sin(g*y)/S,l=Math.sin(l*y)/S,c=c*g+u*l,a=a*g+d*l,h=h*g+m*l,f=f*g+_*l}else{c=c*g+u*l,a=a*g+d*l,h=h*g+m*l,f=f*g+_*l;let y=1/Math.sqrt(c*c+a*a+h*h+f*f);c*=y,a*=y,h*=y,f*=y}}t[e]=c,t[e+1]=a,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],c=n[s+1],a=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=l*m+h*f+c*d-a*u,t[e+1]=c*m+h*u+a*f-l*d,t[e+2]=a*m+h*d+l*u-c*f,t[e+3]=h*m-l*f-c*u-a*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,c=Math.sin,a=l(n/2),h=l(s/2),f=l(r/2),u=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*f+a*d*m,this._y=a*d*f-u*h*m,this._z=a*h*m+u*d*f,this._w=a*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+a*d*m,this._y=a*d*f-u*h*m,this._z=a*h*m-u*d*f,this._w=a*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-a*d*m,this._y=a*d*f+u*h*m,this._z=a*h*m+u*d*f,this._w=a*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-a*d*m,this._y=a*d*f+u*h*m,this._z=a*h*m-u*d*f,this._w=a*h*f+u*d*m;break;case"YZX":this._x=u*h*f+a*d*m,this._y=a*d*f+u*h*m,this._z=a*h*m-u*d*f,this._w=a*h*f-u*d*m;break;case"XZY":this._x=u*h*f-a*d*m,this._y=a*d*f-u*h*m,this._z=a*h*m+u*d*f,this._w=a*h*f+u*d*m;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],c=e[9],a=e[2],h=e[6],f=e[10],u=n+l+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-a)*d,this._z=(o-s)*d}else if(n>l&&n>f){let d=2*Math.sqrt(1+n-l-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+a)/d}else if(l>f){let d=2*Math.sqrt(1+l-n-f);this._w=(r-a)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-l);this._w=(o-s)/d,this._x=(r+a)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,c=e._y,a=e._z,h=e._w;return this._x=n*h+o*l+s*a-r*c,this._y=s*h+o*c+r*l-n*a,this._z=r*h+o*a+n*c-s*l,this._w=o*h-n*l-s*c-r*a,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let c=1-e;if(l<.9995){let a=Math.acos(l),h=Math.sin(a);c=Math.sin(c*a)/h,e=Math.sin(e*a)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(J0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(J0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,c=t.w,a=2*(o*s-l*n),h=2*(l*e-r*s),f=2*(r*n-o*e);return this.x=e+c*a+o*f-l*h,this.y=n+c*h+l*a-r*f,this.z=s+c*f+r*h-o*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*o-n*c,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ac.copy(this).projectOnVector(t),this.sub(Ac)}reflect(t){return this.sub(Ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ac=new J,J0=new Qn,he=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,c,a){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,c,a)}set(t,e,n,s,r,o,l,c,a){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],c=n[6],a=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],_=s[0],p=s[3],g=s[6],y=s[1],S=s[4],v=s[7],w=s[2],b=s[5],x=s[8];return r[0]=o*_+l*y+c*w,r[3]=o*p+l*S+c*b,r[6]=o*g+l*v+c*x,r[1]=a*_+h*y+f*w,r[4]=a*p+h*S+f*b,r[7]=a*g+h*v+f*x,r[2]=u*_+d*y+m*w,r[5]=u*p+d*S+m*b,r[8]=u*g+d*v+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],h=t[8];return e*o*h-e*l*a-n*r*h+n*l*c+s*r*a-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],h=t[8],f=h*o-l*a,u=l*c-h*r,d=a*r-o*c,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*a-h*n)*_,t[2]=(l*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-l*e)*_,t[6]=d*_,t[7]=(n*c-a*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let c=Math.cos(r),a=Math.sin(r);return this.set(n*c,n*a,-n*(c*o+a*l)+o+t,-s*a,s*c,-s*(-a*o+c*l)+l+e,0,0,1),this}scale(t,e){return Wr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rc.makeScale(t,e)),this}rotate(t){return Wr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rc.makeRotation(-t)),this}translate(t,e){return Wr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rc=new he,K0=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$0=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Op(){let i={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qr]:{primaries:t,whitePoint:n,transfer:Yr,toXYZ:K0,fromXYZ:$0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:K0,fromXYZ:$0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var ve=Op();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xs,Ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xs===void 0&&(Xs=Jr("canvas")),Xs.width=t.width,Xs.height=t.height;let s=Xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fp=0,lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=_o(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Cc(s[o].image)):r.push(Cc(s[o]))}else r=Cc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var Bp=0,Ic=new J,gn=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Si,s=Si,r=mn,o=ui,l=mi,c=Xn,a=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=_o(),this.name="",this.source=new lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=a,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case or:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case or:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=dh;gn.DEFAULT_ANISOTROPY=1;var Xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,a=c[0],h=c[4],f=c[8],u=c[1],d=c[5],m=c[9],_=c[2],p=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+p)<.1&&Math.abs(a+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(a+1)/2,v=(d+1)/2,w=(g+1)/2,b=(h+u)/4,x=(f+_)/4,M=(m+p)/4;return S>v&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=x/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((a+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new lr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Kr=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Bt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,c,a,h,f,u,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,c,a,h,f,u,d,m,_,p)}set(t,e,n,s,r,o,l,c,a,h,f,u,d,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=c,g[2]=a,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),o=1/qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(s),a=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,m=l*h,_=l*f;e[0]=c*h,e[4]=-c*f,e[8]=a,e[1]=d+m*a,e[5]=u-_*a,e[9]=-l*c,e[2]=_-u*a,e[6]=m+d*a,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,m=a*h,_=a*f;e[0]=u+_*l,e[4]=m*l-d,e[8]=o*a,e[1]=o*f,e[5]=o*h,e[9]=-l,e[2]=d*l-m,e[6]=_+u*l,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,m=a*h,_=a*f;e[0]=u-_*l,e[4]=-o*f,e[8]=m+d*l,e[1]=d+m*l,e[5]=o*h,e[9]=_-u*l,e[2]=-o*a,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,m=l*h,_=l*f;e[0]=c*h,e[4]=m*a-d,e[8]=u*a+_,e[1]=c*f,e[5]=_*a+u,e[9]=d*a-m,e[2]=-a,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*a,m=l*c,_=l*a;e[0]=c*h,e[4]=_-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-l*h,e[2]=-a*h,e[6]=d*f+m,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*c,d=o*a,m=l*c,_=l*a;e[0]=c*h,e[4]=-f,e[8]=a*h,e[1]=u*f+_,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=l*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zp,t,Hp)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ns.crossVectors(n,zn),ns.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ns.crossVectors(n,zn)),ns.normalize(),Yo.crossVectors(zn,ns),s[0]=ns.x,s[4]=Yo.x,s[8]=zn.x,s[1]=ns.y,s[5]=Yo.y,s[9]=zn.y,s[2]=ns.z,s[6]=Yo.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],c=n[8],a=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],_=n[6],p=n[10],g=n[14],y=n[3],S=n[7],v=n[11],w=n[15],b=s[0],x=s[4],M=s[8],T=s[12],E=s[1],L=s[5],C=s[9],B=s[13],A=s[2],U=s[6],P=s[10],D=s[14],I=s[3],R=s[7],z=s[11],O=s[15];return r[0]=o*b+l*E+c*A+a*I,r[4]=o*x+l*L+c*U+a*R,r[8]=o*M+l*C+c*P+a*z,r[12]=o*T+l*B+c*D+a*O,r[1]=h*b+f*E+u*A+d*I,r[5]=h*x+f*L+u*U+d*R,r[9]=h*M+f*C+u*P+d*z,r[13]=h*T+f*B+u*D+d*O,r[2]=m*b+_*E+p*A+g*I,r[6]=m*x+_*L+p*U+g*R,r[10]=m*M+_*C+p*P+g*z,r[14]=m*T+_*B+p*D+g*O,r[3]=y*b+S*E+v*A+w*I,r[7]=y*x+S*L+v*U+w*R,r[11]=y*M+S*C+v*P+w*z,r[15]=y*T+S*B+v*D+w*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],c=t[9],a=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],_=t[7],p=t[11],g=t[15],y=c*d-a*u,S=l*d-a*f,v=l*u-c*f,w=o*d-a*h,b=o*u-c*h,x=o*f-l*h;return e*(_*y-p*S+g*v)-n*(m*y-p*w+g*b)+s*(m*S-_*w+g*x)-r*(m*v-_*b+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],a=t[6],h=t[10];return e*(o*h-l*a)-n*(r*h-l*c)+s*(r*a-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],_=t[13],p=t[14],g=t[15],y=e*l-n*o,S=e*c-s*o,v=e*a-r*o,w=n*c-s*l,b=n*a-r*l,x=s*a-r*c,M=h*_-f*m,T=h*p-u*m,E=h*g-d*m,L=f*p-u*_,C=f*g-d*_,B=u*g-d*p,A=y*B-S*C+v*L+w*E-b*T+x*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/A;return t[0]=(l*B-c*C+a*L)*U,t[1]=(s*C-n*B-r*L)*U,t[2]=(_*x-p*b+g*w)*U,t[3]=(u*b-f*x-d*w)*U,t[4]=(c*E-o*B-a*T)*U,t[5]=(e*B-s*E+r*T)*U,t[6]=(p*v-m*x-g*S)*U,t[7]=(h*x-u*v+d*S)*U,t[8]=(o*C-l*E+a*M)*U,t[9]=(n*E-e*C-r*M)*U,t[10]=(m*b-_*v+g*y)*U,t[11]=(f*v-h*b-d*y)*U,t[12]=(l*T-o*L-c*M)*U,t[13]=(e*L-n*T+s*M)*U,t[14]=(_*S-m*w-p*y)*U,t[15]=(h*w-f*S+u*y)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,c=t.z,a=r*o,h=r*l;return this.set(a*o+n,a*l-s*c,a*c+s*l,0,a*l+s*c,h*l+n,h*c-s*o,0,a*c-s*l,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,c=e._w,a=r+r,h=o+o,f=l+l,u=r*a,d=r*h,m=r*f,_=o*h,p=o*f,g=l*f,y=c*a,S=c*h,v=c*f,w=n.x,b=n.y,x=n.z;return s[0]=(1-(_+g))*w,s[1]=(d+v)*w,s[2]=(m-S)*w,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(u+g))*b,s[6]=(p+y)*b,s[7]=0,s[8]=(m+S)*x,s[9]=(p-y)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=qs.set(s[0],s[1],s[2]).length(),l=qs.set(s[4],s[5],s[6]).length(),c=qs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ai.copy(this);let a=1/o,h=1/l,f=1/c;return ai.elements[0]*=a,ai.elements[1]*=a,ai.elements[2]*=a,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=f,ai.elements[9]*=f,ai.elements[10]*=f,e.setFromRotationMatrix(ai),n.x=o,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,o,l=jn,c=!1){let a=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(l===jn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===Zr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=h,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=f,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=m,a[14]=_,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=jn,c=!1){let a=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,_;if(c)m=1/(o-r),_=o/(o-r);else if(l===jn)m=-2/(o-r),_=-(o+r)/(o-r);else if(l===Zr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=h,a[4]=0,a[8]=0,a[12]=u,a[1]=0,a[5]=f,a[9]=0,a[13]=d,a[2]=0,a[6]=0,a[10]=m,a[14]=_,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qs=new J,ai=new Bt,zp=new J(0,0,0),Hp=new J(1,1,1),ns=new J,Yo=new J,zn=new J,j0=new Bt,Q0=new Qn,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],c=s[1],a=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,a),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,a)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(Se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,a),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,a),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return j0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(j0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Q0.setFromEuler(this),this.setFromQuaternion(Q0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gp=0,tu=new J,Ys=new Qn,Oi=new Bt,Zo=new J,zr=new J,Vp=new J,Wp=new Qn,eu=new J(1,0,0),nu=new J(0,1,0),iu=new J(0,0,1),su={type:"added"},Xp={type:"removed"},Zs={type:"childadded",child:null},Pc={type:"childremoved",child:null},Ln=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=_o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new cn,n=new Qn,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new he}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(eu,t)}rotateY(t){return this.rotateOnAxis(nu,t)}rotateZ(t){return this.rotateOnAxis(iu,t)}translateOnAxis(t,e){return tu.copy(t).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eu,t)}translateY(t){return this.translateOnAxis(nu,t)}translateZ(t){return this.translateOnAxis(iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zo.copy(t):Zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(zr,Zo,this.up):Oi.lookAt(Zo,zr,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Oi),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(su),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xp),Pc.child=t,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(su),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,Vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let a=0,h=c.length;a<h;a++){let f=c[a];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,a=this.material.length;c<a;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),a=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),a.length>0&&(n.textures=a),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(l){let c=[];for(let a in l){let h=l[a];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ln.DEFAULT_UP=new J(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},qp={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,c=this._grip,a=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(a&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),g=this._getHandJoint(a,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=a.joints["index-finger-tip"],f=a.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;a.inputState.pinching&&u>d+m?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!a.inputState.pinching&&u<=d-m&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),a!==null&&(a.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function Lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Dp(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Lc(o,r,t+1/3),this.g=Lc(o,r,t),this.b=Lc(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=bn){function n(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let n=$u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return ve.workingToColorSpace(Mn.copy(this),t),Math.round(Se(Mn.r*255,0,255))*65536+Math.round(Se(Mn.g*255,0,255))*256+Math.round(Se(Mn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),c,a,h=(l+o)/2;if(l===o)c=0,a=0;else{let f=o-l;switch(a=h<=.5?f/(o+l):f/(2-o-l),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=a,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=bn){ve.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(Jo);let n=Ec(is.h,Jo.h,e),s=Ec(is.s,Jo.s,e),r=Ec(is.l,Jo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Te;Te.NAMES=$u;var $r=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new J,Fi=new J,Nc=new J,Bi=new J,Js=new J,Ks=new J,ru=new J,Dc=new J,kc=new J,Uc=new J,Oc=new Xe,Fc=new Xe,Bc=new Xe,as=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Fi.subVectors(n,e),Nc.subVectors(t,e);let o=li.dot(li),l=li.dot(Fi),c=li.dot(Nc),a=Fi.dot(Fi),h=Fi.dot(Nc),f=o*a-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(a*c-l*h)*u,m=(o*h-l*c)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,o,l,c){return this.getBarycoord(t,e,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(l,Bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Oc.setScalar(0),Fc.setScalar(0),Bc.setScalar(0),Oc.fromBufferAttribute(t,e),Fc.fromBufferAttribute(t,n),Bc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Oc,r.x),o.addScaledVector(Fc,r.y),o.addScaledVector(Bc,r.z),o}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Fi.subVectors(t,e),li.cross(Fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),li.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Js.subVectors(s,n),Ks.subVectors(r,n),Dc.subVectors(t,n);let c=Js.dot(Dc),a=Ks.dot(Dc);if(c<=0&&a<=0)return e.copy(n);kc.subVectors(t,s);let h=Js.dot(kc),f=Ks.dot(kc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*a;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Js,o);Uc.subVectors(t,r);let d=Js.dot(Uc),m=Ks.dot(Uc);if(m>=0&&d<=m)return e.copy(r);let _=d*a-c*m;if(_<=0&&a>=0&&m<=0)return l=a/(a-m),e.copy(n).addScaledVector(Ks,l);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return ru.subVectors(r,s),l=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(ru,l);let g=1/(p+_+u);return o=_*g,l=u*g,e.copy(n).addScaledVector(Js,o).addScaledVector(Ks,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ls=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hr),$o.subVectors(this.max,Hr),$s.subVectors(t.a,Hr),js.subVectors(t.b,Hr),Qs.subVectors(t.c,Hr),ss.subVectors(js,$s),rs.subVectors(Qs,js),Ss.subVectors($s,Qs);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ss.z,Ss.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ss.z,0,-Ss.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ss.y,Ss.x,0];return!zc(e,$s,js,Qs,$o)||(e=[1,0,0,0,1,0,0,0,1],!zc(e,$s,js,Qs,$o))?!1:(jo.crossVectors(ss,rs),e=[jo.x,jo.y,jo.z],zc(e,$s,js,Qs,$o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new J,new J,new J,new J,new J,new J,new J,new J],ci=new J,Ko=new ls,$s=new J,js=new J,Qs=new J,ss=new J,rs=new J,Ss=new J,Hr=new J,$o=new J,jo=new J,ws=new J;function zc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ws.fromArray(i,r);let l=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),c=t.dot(ws),a=e.dot(ws),h=n.dot(ws);if(Math.max(-Math.max(c,a,h),Math.min(c,a,h))>l)return!1}return!0}var $e=new J,Qo=new Me,Yp=0,an=class extends wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xu,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=t!==void 0?Eh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qo.fromBufferAttribute(this,e),Qo.applyMatrix3(t),this.setXY(e,Qo.x,Qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Up(t,this.array)}};var As=class extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rs=class extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var tn=class extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zp=new ls,Gr=new J,Hc=new J,ur=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(Hc)),this.expandByPoint(Gr.copy(t.center).sub(Hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jp=0,$n=new Bt,Gc=new Ln,tr=new J,Hn=new ls,Vr=new ls,on=new J,Vn=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=_o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lp(t)?Rs:As)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return Gc.lookAt(t),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Vr.setFromBufferAttribute(l),this.morphTargetsRelative?(on.addVectors(Hn.min,Vr.min),Hn.expandByPoint(on),on.addVectors(Hn.max,Vr.max),Hn.expandByPoint(on)):(Hn.expandByPoint(Vr.min),Hn.expandByPoint(Vr.max))}Hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],c=this.morphTargetsRelative;for(let a=0,h=l.count;a<h;a++)on.fromBufferAttribute(l,a),c&&(tr.fromBufferAttribute(t,a),on.add(tr)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],c=[],a=new Uint8Array(n.count);for(let T=0;T<n.count;T++)l[T]=new J,c[T]=new J;let h=new J,f=new J,u=new J,d=new Me,m=new Me,_=new Me,p=new J,g=new J;function y(T,E,L){a[T]=a[E]=a[L]=1,h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,L),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,L),f.sub(h),u.sub(h),m.sub(d),_.sub(d);let C=1/(m.x*_.y-_.x*m.y);isFinite(C)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(C),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(C),l[T].add(p),l[E].add(p),l[L].add(p),c[T].add(g),c[E].add(g),c[L].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let T=0,E=S.length;T<E;++T){let L=S[T],C=L.start,B=L.count;for(let A=C,U=C+B;A<U;A+=3)y(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let v=new J,w=new J,b=new J,x=new J;function M(T){b.fromBufferAttribute(s,T),x.copy(b);let E=l[T];v.copy(E),v.sub(b.multiplyScalar(b.dot(E))).normalize(),w.crossVectors(x,E);let C=w.dot(c[T])<0?-1:1;o.setXYZW(T,v.x,v.y,v.z,C)}for(let T=0,E=n.count;T<E;++T)a[T]&&M(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new J,r=new J,o=new J,l=new J,c=new J,a=new J,h=new J,f=new J;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),a.fromBufferAttribute(n,p),l.add(h),c.add(h),a.add(h),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,a.x,a.y,a.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(l,c){let a=l.array,h=l.itemSize,f=l.normalized,u=new a.constructor(c.length*h),d=0,m=0;for(let _=0,p=c.length;_<p;_++){l.isInterleavedBufferAttribute?d=c[_]*l.data.stride+l.offset:d=c[_]*h;for(let g=0;g<h;g++)u[m++]=a[d++]}return new an(u,h,f)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],a=t(c,n);e.setAttribute(l,a)}let r=this.morphAttributes;for(let l in r){let c=[],a=r[l];for(let h=0,f=a.length;h<f;h++){let u=a[h],d=t(u,n);c.push(d)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let a=o[l];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let a in c)c[a]!==void 0&&(t[a]=c[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let a=n[c];t.data.attributes[c]=a.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let a=this.morphAttributes[c],h=[];for(let f=0,u=a.length;f<u;f++){let d=a[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let a in s){let h=s[a];this.setAttribute(a,h.clone(e))}let r=t.morphAttributes;for(let a in r){let h=[],f=r[a];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[a]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let a=0,h=o.length;a<h;a++){let f=o[a];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vc=new J,Kp=new J,$p=new he,hi=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vc.subVectors(n,e).cross(Kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$p.getNormalMatrix(t),s=this.coplanarPoint(Vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jp=0,cs=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=_o(),this.name="",this.type="Material",this.blending=gr,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=sh,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hi=new J,Wc=new J,ta=new J,ea=new J,jr=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wc.copy(t).add(e).multiplyScalar(.5),ta.copy(e).sub(t).normalize(),ea.copy(this.origin).sub(Wc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ta),l=ea.dot(this.direction),c=-ea.dot(ta),a=ea.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*c-l,u=o*l-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*l)+u*(o*f+u+2*c)+a}else u=r,f=Math.max(0,-(o*u+l)),d=-f*f+u*(u+2*c)+a;else u=-r,f=Math.max(0,-(o*u+l)),d=-f*f+u*(u+2*c)+a;else u<=-m?(f=Math.max(0,-(-o*r+l)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+a):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+a):(f=Math.max(0,-(o*r+l)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+a);else u=o>0?-r:r,f=Math.max(0,-(o*u+l)),d=-f*f+u*(u+2*c)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wc).addScaledVector(ta,u),d}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,c,a=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return a>=0?(n=(t.min.x-u.x)*a,s=(t.max.x-u.x)*a):(n=(t.max.x-u.x)*a,s=(t.min.x-u.x)*a),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(l=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,c=l.x,a=l.y,h=l.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,m=e.x-o.x,_=e.y-o.y,p=e.z-o.z,g=n.x-o.x,y=n.y-o.y,S=n.z-o.z,v=Math.abs(c),w=Math.abs(a),b=Math.abs(h),x,M,T,E,L,C,B,A,U,P,D,I;if(v>=w&&v>=b?(T=c,C=f,U=m,I=g,c>=0?(x=a,M=h,E=u,L=d,B=_,A=p,P=y,D=S):(x=h,M=a,E=d,L=u,B=p,A=_,P=S,D=y)):w>=b?(T=a,C=u,U=_,I=y,a>=0?(x=h,M=c,E=d,L=f,B=p,A=m,P=S,D=g):(x=c,M=h,E=f,L=d,B=m,A=p,P=g,D=S)):(T=h,C=d,U=p,I=S,h>=0?(x=c,M=a,E=f,L=u,B=m,A=_,P=g,D=y):(x=a,M=c,E=u,L=f,B=_,A=m,P=y,D=g)),T===0)return null;let R=x/T,z=M/T,O=1/T,V=E-R*C,tt=L-z*C,W=B-R*U,Q=A-z*U,ht=P-R*I,ct=D-z*I,$=ht*Q-ct*W,yt=V*ct-tt*ht,At=W*tt-Q*V;if(s){if($<0||yt<0||At<0)return null}else if(($<0||yt<0||At<0)&&($>0||yt>0||At>0))return null;let _t=$+yt+At;if(_t===0)return null;let re=O*($*C+yt*U+At*I);return(_t>0?re<0:re>0)?null:this.at(re/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ti=class extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ou=new Bt,Ts=new jr,na=new ur,au=new J,ia=new J,sa=new J,ra=new J,Xc=new J,oa=new J,lu=new J,aa=new J,Ge=class extends Ln{constructor(t=new Vn,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){oa.set(0,0,0);for(let c=0,a=r.length;c<a;c++){let h=l[c],f=r[c];h!==0&&(Xc.fromBufferAttribute(f,t),o?oa.addScaledVector(Xc,h):oa.addScaledVector(Xc.sub(e),h))}e.add(oa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(na.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(na,au)===null||Ts.origin.distanceToSquared(au)>(t.far-t.near)**2))&&(ou.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(ou),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,a=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let p=u[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,w=S;v<w;v+=3){let b=l.getX(v),x=l.getX(v+1),M=l.getX(v+2);s=la(this,g,t,n,a,h,f,b,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let y=l.getX(p),S=l.getX(p+1),v=l.getX(p+2);s=la(this,o,t,n,a,h,f,y,S,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let p=u[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),S=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,w=S;v<w;v+=3){let b=v,x=v+1,M=v+2;s=la(this,g,t,n,a,h,f,b,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let y=p,S=p+1,v=p+2;s=la(this,o,t,n,a,h,f,y,S,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Qp(i,t,e,n,s,r,o,l){let c;if(t.side===Cn?c=n.intersectTriangle(o,r,s,!0,l):c=n.intersectTriangle(s,r,o,t.side===ds,l),c===null)return null;aa.copy(l),aa.applyMatrix4(i.matrixWorld);let a=e.ray.origin.distanceTo(aa);return a<e.near||a>e.far?null:{distance:a,point:aa.clone(),object:i}}function la(i,t,e,n,s,r,o,l,c,a){i.getVertexPosition(l,ia),i.getVertexPosition(c,sa),i.getVertexPosition(a,ra);let h=Qp(i,t,e,n,ia,sa,ra,lu);if(h){let f=new J;as.getBarycoord(lu,ia,sa,ra,f),s&&(h.uv=as.getInterpolatedAttribute(s,l,c,a,f,new Me)),r&&(h.uv1=as.getInterpolatedAttribute(r,l,c,a,f,new Me)),o&&(h.normal=as.getInterpolatedAttribute(o,l,c,a,f,new J),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:c,c:a,normal:new J,materialIndex:0};as.getNormal(ia,sa,ra,u.normal),h.face=u,h.barycoord=f}return h}var Ra=class extends gn{constructor(t=null,e=1,n=1,s,r,o,l,c,a=ln,h=ln,f,u){super(null,o,l,c,a,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Es=new ur,tm=new Me(.5,.5),ca=new J,Cs=class{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,o=new hi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],c=r[2],a=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],_=r[9],p=r[10],g=r[11],y=r[12],S=r[13],v=r[14],w=r[15];if(s[0].setComponents(a-o,d-h,g-m,w-y).normalize(),s[1].setComponents(a+o,d+h,g+m,w+y).normalize(),s[2].setComponents(a+l,d+f,g+_,w+S).normalize(),s[3].setComponents(a-l,d-f,g-_,w-S).normalize(),n)s[4].setComponents(c,u,p,v).normalize(),s[5].setComponents(a-c,d-u,g-p,w-v).normalize();else if(s[4].setComponents(a-c,d-u,g-p,w-v).normalize(),e===jn)s[5].setComponents(a+c,d+u,g+p,w+v).normalize();else if(e===Zr)s[5].setComponents(c,u,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=tm.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ca.x=s.normal.x>0?t.max.x:t.min.x,ca.y=s.normal.y>0?t.max.y:t.min.y,ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cu=new Bt,Ca=class i{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cs),n[s].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Qr=class extends gn{constructor(t=[],e=Ls,n,s,r,o,l,c,a,h){super(t,e,n,s,r,o,l,c,a,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},to=class extends gn{constructor(t,e,n,s,r,o,l,c,a){super(t,e,n,s,r,o,l,c,a),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wi=class extends gn{constructor(t,e,n=fi,s,r,o,l=ln,c=ln,a,h=Vi,f=1){if(h!==Vi&&h!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,l,c,h,n,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},eo=class extends Wi{constructor(t,e=fi,n=Ls,s,r,o=ln,l=ln,c,a=Vi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,c,a),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},no=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fr=class i extends Vn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],a=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tn(a,3)),this.setAttribute("normal",new tn(h,3)),this.setAttribute("uv",new tn(f,2));function m(_,p,g,y,S,v,w,b,x,M,T){let E=v/x,L=w/M,C=v/2,B=w/2,A=b/2,U=x+1,P=M+1,D=0,I=0,R=new J;for(let z=0;z<P;z++){let O=z*L-B;for(let V=0;V<U;V++){let tt=V*E-C;R[_]=tt*y,R[p]=O*S,R[g]=A,a.push(R.x,R.y,R.z),R[_]=0,R[p]=0,R[g]=b>0?1:-1,h.push(R.x,R.y,R.z),f.push(V/x),f.push(1-z/M),D+=1}}for(let z=0;z<M;z++)for(let O=0;O<x;O++){let V=u+O+U*z,tt=u+O+U*(z+1),W=u+(O+1)+U*(z+1),Q=u+(O+1)+U*z;c.push(V,tt,Q),c.push(tt,W,Q),I+=6}l.addGroup(d,I,T),d+=I,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var io=class i extends Vn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),c=Math.floor(s),a=l+1,h=c+1,f=t/l,u=e/c,d=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let y=g*u-o;for(let S=0;S<a;S++){let v=S*f-r;m.push(v,-y,0),_.push(0,0,1),p.push(S/l),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<l;y++){let S=y+a*g,v=y+a*(g+1),w=y+1+a*(g+1),b=y+1+a*g;d.push(S,v,b),d.push(v,w,b)}this.setIndex(d),this.setAttribute("position",new tn(m,3)),this.setAttribute("normal",new tn(_,3)),this.setAttribute("uv",new tn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},so=class i extends Vn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let l=[],c=[],a=[],h=[],f=t,u=(e-t)/s,d=new J,m=new Me;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let g=r+p/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),c.push(d.x,d.y,d.z),a.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let _=0;_<s;_++){let p=_*(n+1);for(let g=0;g<n;g++){let y=g+p,S=y,v=y+n+1,w=y+n+2,b=y+1;l.push(S,v,b),l.push(v,w,b)}}this.setIndex(l),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(a,3)),this.setAttribute("uv",new tn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function Ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(hu(s))s.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hu(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=Ds(i[e]);for(let s in n)t[s]=n[s]}return t}function hu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function em(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ah(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var ju={clone:Ds,merge:Sn},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ti=class extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=em(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new he().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ia=class extends Ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Pa=class extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},La=class extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},dr=class extends cs{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Te(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],c=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Zc:r=t,l=2*e-n;break;case Jc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zc:o=t,c=2*n-e;break;case Jc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let a=(n-e)*.5,h=this.valueSize;this._weightPrev=a/(e-l),this._weightNext=a/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),_=m*m,p=_*m,g=-u*p+2*u*_-u*m,y=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*m+1,S=(-1-d)*p+(1.5+d)*_+.5*m,v=d*p-d*_;for(let w=0;w!==l;++w)r[w]=g*o[h+w]+y*o[a+w]+S*o[c+w]+v*o[f+w];return r}},Da=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==l;++u)r[u]=o[a+u]*f+o[c+u]*h;return r}},ka=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ua=class extends hs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),_=1-m;for(let p=0;p!==l;++p)r[p]=o[a+p]*_+o[c+p]*m;return r}let u=l*2,d=t-1;for(let m=0;m!==l;++m){let _=o[a+m],p=o[c+m],g=d*u+m*2,y=f[g],S=f[g+1],v=t*u+m*2,w=h[v],b=h[v+1],x=rm(n,e,y,w,s);r[m]=Qu(x,_,S,b,p)}return r}};function Qu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function sm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function rm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=Qu(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=sm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ha(t.settings)&&(n.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ua(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case Sa:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break;case qc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return le("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ha(this.settings)&&(uu(this.settings.inTangents,t),uu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ha(this.settings)&&(fu(this.settings.inTangents,t),fu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){ce("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){ce("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(s!==void 0&&Np(s))for(let l=0,c=s.length;l!==c;++l){let a=s[l];if(isNaN(a)){ce("KeyframeTrack: Value is not a valid number.",this,l,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=t.length-1,o=1;for(let l=1;l<r;++l){let c=!1,a=t[l],h=t[l+1];if(a!==h&&(l!==1||a!==t[0]))if(s)c=!0;else{let f=l*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let _=e[f+m];if(_!==e[u+m]||_!==e[d+m]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let f=l*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,c=o*n,a=0;a!==n;++a)e[c+a]=e[l+a];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function fu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Sa;var us=class extends Wn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Xr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Oa.prototype.ValueTypeName="color";var Fa=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Fa.prototype.ValueTypeName="number";var Ba=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),a=t*l;for(let h=a+l;a!==h;a+=4)Qn.slerpFlat(r,0,o,a-l,o,a,c);return r}},ro=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Wn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Xr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="vector";var Ha=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,c,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return a.push(h,f),this},this.removeHandler=function(h){let f=a.indexOf(h);return f!==-1&&a.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=a.length;f<u;f+=2){let d=a[f],m=a[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tf=new Ha,Ga=class{constructor(t){this.manager=t!==void 0?t:tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=new J,fa=new Qn,bi=new J,oo=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ua,fa,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,fa,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ua,fa,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,fa,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},os=new J,du=new Me,pu=new Me,Rn=class extends oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(Tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,du,pu),e.subVectors(pu,du)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,a=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/a,s*=o.width/c,n*=o.height/a}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Va=class extends oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,o=r+a*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var nr=-90,ir=1,pr=class extends Ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new Rn(nr,ir,t,e);r.layers=this.layers,this.add(r);let o=new Rn(nr,ir,t,e);o.layers=this.layers,this.add(o);let l=new Rn(nr,ir,t,e);l.layers=this.layers,this.add(l);let c=new Rn(nr,ir,t,e);c.layers=this.layers,this.add(c);let a=new Rn(nr,ir,t,e);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,c]=e;for(let a of e)this.remove(a);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let a of e)this.add(a),a.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,c,a,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Wa=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rh="\\[\\]\\.:\\/",om=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",am="[^"+Rh.replace("\\.","")+"]",lm=/((?:WC+[\/:])*)/.source.replace("WC",Ch),cm=/(WCOD+)?/.source.replace("WCOD",am),hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),fm=new RegExp("^"+lm+cm+hm+um+"$"),dm=["material","materials","bones","map"],Kc=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(om,"")}static parseTrackName(t){let e=fm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let a=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===a){a=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(a!==void 0){if(t[a]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let o=t[s];if(o===void 0){let a=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+a+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=Kc;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dv=new Float32Array(1);var mu=new Bt,ao=class{constructor(t,e,n=0,s=1/0){this.ray=new jr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ce("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mu),this}intersectObject(t,e=!0,n=[]){return $c(t,this,n,e),n.sort(gu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)$c(t[s],this,n,e);return n.sort(gu),n}};function gu(i,t){return i.distance-t.distance}function $c(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)$c(r[o],t,e,!0)}}var jc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ih(i,t,e,n){let s=pm(n);switch(e){case yh:return i*t;case vh:return i*t/s.components*s.byteLength;case ja:return i*t/s.components*s.byteLength;case ps:return i*t*2/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case _h:return i*t*3/s.components*s.byteLength;case mi:return i*t*4/s.components*s.byteLength;case tl:return i*t*4/s.components*s.byteLength;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(t,8)/4;case el:case il:return Math.max(i,8)*Math.max(t,8)/2;case rl:case ol:case ll:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case al:case xo:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tl:case El:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yo:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pm(i){switch(i){case Xn:case ph:return{byteLength:1,components:1};case yr:case mh:case pi:return{byteLength:2,components:1};case Ka:case $a:return{byteLength:2,components:4};case fi:case Ja:case di:return{byteLength:4,components:1};case gh:case xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Sf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gm(i){let t=new WeakMap;function e(l,c){let a=l.array,h=l.usage,f=a.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,a,h),l.onUploadCallback();let d;if(a instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)d=i.HALF_FLOAT;else if(a instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(a instanceof Int16Array)d=i.SHORT;else if(a instanceof Uint32Array)d=i.UNSIGNED_INT;else if(a instanceof Int32Array)d=i.INT;else if(a instanceof Int8Array)d=i.BYTE;else if(a instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:u,type:d,bytesPerElement:a.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,a){let h=c.array,f=c.updateRanges;if(i.bindBuffer(a,l),f.length===0)i.bufferSubData(a,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],_=f[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let _=f[d];i.bufferSubData(a,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let a=t.get(l);if(a===void 0)t.set(l,e(l,c));else if(a.version<l.version){if(a.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(a.buffer,l,c),a.version=l.version}}return{get:s,remove:r,update:o}}var xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ym=`#ifdef USE_ALPHAHASH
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
#endif`,_m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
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
#endif`,Em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Im=`#ifdef USE_IRIDESCENCE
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
#endif`,Pm=`#ifdef USE_BUMPMAP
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,Hm=`vec3 transformedNormal = objectNormal;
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
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i1=`#ifdef USE_GRADIENTMAP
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
}`,s1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d1=`PhysicalMaterial material;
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
#endif`,p1=`uniform sampler2D dfgLUT;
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
}`,m1=`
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
#endif`,g1=`#if defined( RE_IndirectDiffuse )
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
#endif`,x1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E1=`#if defined( USE_POINTS_UV )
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
#endif`,A1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I1=`#if defined( USE_MORPHCOLORS )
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
#endif`,P1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L1=`#ifdef USE_MORPHTARGETS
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
#endif`,N1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B1=`#ifdef USE_NORMALMAP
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
#endif`,z1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform float backgroundBlurriness;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Ng=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,kg=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,Og=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,Zg=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:xm,alphahash_pars_fragment:ym,alphamap_fragment:_m,alphamap_pars_fragment:vm,alphatest_fragment:Mm,alphatest_pars_fragment:bm,aomap_fragment:Sm,aomap_pars_fragment:wm,batching_pars_vertex:Tm,batching_vertex:Em,begin_vertex:Am,beginnormal_vertex:Rm,bsdfs:Cm,iridescence_fragment:Im,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Nm,clipping_planes_pars_vertex:Dm,clipping_planes_vertex:km,color_fragment:Um,color_pars_fragment:Om,color_pars_vertex:Fm,color_vertex:Bm,common:zm,defaultnormal_vertex:Hm,displacementmap_pars_vertex:Gm,displacementmap_vertex:Vm,emissivemap_fragment:Wm,emissivemap_pars_fragment:Xm,colorspace_fragment:qm,colorspace_pars_fragment:Ym,envmap_fragment:Zm,envmap_common_pars_fragment:Jm,envmap_pars_fragment:Km,envmap_pars_vertex:$m,envmap_physical_pars_fragment:l1,envmap_vertex:jm,fog_vertex:Qm,fog_pars_vertex:t1,fog_fragment:e1,fog_pars_fragment:n1,gradientmap_pars_fragment:i1,lightmap_pars_fragment:s1,lights_lambert_fragment:r1,lights_lambert_pars_fragment:o1,lights_pars_begin:a1,lights_toon_fragment:c1,lights_toon_pars_fragment:h1,lights_phong_fragment:u1,lights_phong_pars_fragment:f1,lights_physical_fragment:d1,lights_physical_pars_fragment:p1,lights_fragment_begin:m1,lights_fragment_maps:g1,lights_fragment_end:x1,lightprobes_pars_fragment:y1,logdepthbuf_fragment:_1,logdepthbuf_pars_fragment:v1,logdepthbuf_pars_vertex:M1,logdepthbuf_vertex:b1,map_fragment:S1,map_pars_fragment:w1,map_particle_fragment:T1,map_particle_pars_fragment:E1,metalnessmap_fragment:A1,metalnessmap_pars_fragment:R1,morphinstance_vertex:C1,morphcolor_vertex:I1,morphnormal_vertex:P1,morphtarget_pars_vertex:L1,morphtarget_vertex:N1,normal_fragment_begin:D1,normal_fragment_maps:k1,normal_pars_fragment:U1,normal_pars_vertex:O1,normal_vertex:F1,normalmap_pars_fragment:B1,clearcoat_normal_fragment_begin:z1,clearcoat_normal_fragment_maps:H1,clearcoat_pars_fragment:G1,iridescence_pars_fragment:V1,opaque_fragment:W1,packing:X1,premultiplied_alpha_fragment:q1,project_vertex:Y1,dithering_fragment:Z1,dithering_pars_fragment:J1,roughnessmap_fragment:K1,roughnessmap_pars_fragment:$1,shadowmap_pars_fragment:j1,shadowmap_pars_vertex:Q1,shadowmap_vertex:tg,shadowmask_pars_fragment:eg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:og,specularmap_pars_fragment:ag,tonemapping_fragment:lg,tonemapping_pars_fragment:cg,transmission_fragment:hg,transmission_pars_fragment:ug,uv_pars_fragment:fg,uv_pars_vertex:dg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:xg,backgroundCube_vert:yg,backgroundCube_frag:_g,cube_vert:vg,cube_frag:Mg,depth_vert:bg,depth_frag:Sg,distance_vert:wg,distance_frag:Tg,equirect_vert:Eg,equirect_frag:Ag,linedashed_vert:Rg,linedashed_frag:Cg,meshbasic_vert:Ig,meshbasic_frag:Pg,meshlambert_vert:Lg,meshlambert_frag:Ng,meshmatcap_vert:Dg,meshmatcap_frag:kg,meshnormal_vert:Ug,meshnormal_frag:Og,meshphong_vert:Fg,meshphong_frag:Bg,meshphysical_vert:zg,meshphysical_frag:Hg,meshtoon_vert:Gg,meshtoon_frag:Vg,points_vert:Wg,points_frag:Xg,shadow_vert:qg,shadow_frag:Yg,sprite_vert:Zg,sprite_frag:Jg},kt={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Ri={basic:{uniforms:Sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Sn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Sn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Te(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Sn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Sn([kt.points,kt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Sn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Sn([kt.common,kt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Sn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Sn([kt.sprite,kt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Sn([kt.common,kt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Sn([kt.lights,kt.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Ri.physical={uniforms:Sn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Ll={r:0,b:0,g:0},Kg=new Bt,wf=new he;wf.set(-1,0,0,0,1,0,0,0,1);function $g(i,t,e,n,s,r){let o=new Te(0),l=s===!0?0:1,c,a,h=null,f=0,u=null;function d(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let v=y.backgroundBlurriness>0;S=t.get(S,v)}return S}function m(y){let S=!1,v=d(y);v===null?p(o,l):v&&v.isColor&&(p(v,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,S){let v=d(S);v&&v.isCubeTexture?(a===void 0&&(a=new Ge(new fr(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:Ds(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(w,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(a)),a.material.uniforms.envMap.value=v,a.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(wf),a.material.toneMapped=ve.getTransfer(v.colorSpace)!==Le,(h!==v||f!==v.version||u!==i.toneMapping)&&(a.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),a.layers.enableAll(),y.unshift(a,a.geometry,a.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ge(new io(2,2),new Ti({name:"BackgroundMaterial",uniforms:Ds(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ve.getTransfer(v.colorSpace)!==Le,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,S){y.getRGB(Ll,Ah(i)),e.buffers.color.setClear(Ll.r,Ll.g,Ll.b,S,r)}function g(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:m,addToRenderList:_,dispose:g}}function jg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function l(L,C,B,A,U){let P=!1,D=f(L,A,B,C);r!==D&&(r=D,a(r.object)),P=d(L,A,B,U),P&&m(L,A,B,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,v(L,C,B,A),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function a(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,C,B,A){let U=A.wireframe===!0,P=n[C.id];P===void 0&&(P={},n[C.id]=P);let D=L.isInstancedMesh===!0?L.id:0,I=P[D];I===void 0&&(I={},P[D]=I);let R=I[B.id];R===void 0&&(R={},I[B.id]=R);let z=R[U];return z===void 0&&(z=u(c()),R[U]=z),z}function u(L){let C=[],B=[],A=[];for(let U=0;U<e;U++)C[U]=0,B[U]=0,A[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:A,object:L,attributes:{},index:null}}function d(L,C,B,A){let U=r.attributes,P=C.attributes,D=0,I=B.getAttributes();for(let R in I)if(I[R].location>=0){let O=U[R],V=P[R];if(V===void 0&&(R==="instanceMatrix"&&L.instanceMatrix&&(V=L.instanceMatrix),R==="instanceColor"&&L.instanceColor&&(V=L.instanceColor)),O===void 0||O.attribute!==V||V&&O.data!==V.data)return!0;D++}return r.attributesNum!==D||r.index!==A}function m(L,C,B,A){let U={},P=C.attributes,D=0,I=B.getAttributes();for(let R in I)if(I[R].location>=0){let O=P[R];O===void 0&&(R==="instanceMatrix"&&L.instanceMatrix&&(O=L.instanceMatrix),R==="instanceColor"&&L.instanceColor&&(O=L.instanceColor));let V={};V.attribute=O,O&&O.data&&(V.data=O.data),U[R]=V,D++}r.attributes=U,r.attributesNum=D,r.index=A}function _(){let L=r.newAttributes;for(let C=0,B=L.length;C<B;C++)L[C]=0}function p(L){g(L,0)}function g(L,C){let B=r.newAttributes,A=r.enabledAttributes,U=r.attributeDivisors;B[L]=1,A[L]===0&&(i.enableVertexAttribArray(L),A[L]=1),U[L]!==C&&(i.vertexAttribDivisor(L,C),U[L]=C)}function y(){let L=r.newAttributes,C=r.enabledAttributes;for(let B=0,A=C.length;B<A;B++)C[B]!==L[B]&&(i.disableVertexAttribArray(B),C[B]=0)}function S(L,C,B,A,U,P,D){D===!0?i.vertexAttribIPointer(L,C,B,U,P):i.vertexAttribPointer(L,C,B,A,U,P)}function v(L,C,B,A){_();let U=A.attributes,P=B.getAttributes(),D=C.defaultAttributeValues;for(let I in P){let R=P[I];if(R.location>=0){let z=U[I];if(z===void 0&&(I==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),I==="instanceColor"&&L.instanceColor&&(z=L.instanceColor)),z!==void 0){let O=z.normalized,V=z.itemSize,tt=t.get(z);if(tt===void 0)continue;let W=tt.buffer,Q=tt.type,ht=tt.bytesPerElement,ct=Q===i.INT||Q===i.UNSIGNED_INT||z.gpuType===Ja;if(z.isInterleavedBufferAttribute){let $=z.data,yt=$.isInterleavedBuffer===!0?$.stride:$.itemSize,At=z.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let _t=0;_t<R.locationSize;_t++)g(R.location+_t,$.meshPerAttribute);L.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let _t=0;_t<R.locationSize;_t++)p(R.location+_t);i.bindBuffer(i.ARRAY_BUFFER,W);for(let _t=0;_t<R.locationSize;_t++)S(R.location+_t,V/R.locationSize,Q,O,yt*ht,(At+V/R.locationSize*_t)*ht,ct)}else{if(z.isInstancedBufferAttribute){for(let $=0;$<R.locationSize;$++)g(R.location+$,z.meshPerAttribute);L.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let $=0;$<R.locationSize;$++)p(R.location+$);i.bindBuffer(i.ARRAY_BUFFER,W);for(let $=0;$<R.locationSize;$++)S(R.location+$,V/R.locationSize,Q,O,V*ht,V/R.locationSize*$*ht,ct)}}else if(D!==void 0){let O=D[I];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(R.location,O);break;case 3:i.vertexAttrib3fv(R.location,O);break;case 4:i.vertexAttrib4fv(R.location,O);break;default:i.vertexAttrib1fv(R.location,O)}}}}y()}function w(){T();for(let L in n){let C=n[L];for(let B in C){let A=C[B];for(let U in A){let P=A[U];for(let D in P)h(P[D].object),delete P[D];delete A[U]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let C=n[L.id];for(let B in C){let A=C[B];for(let U in A){let P=A[U];for(let D in P)h(P[D].object),delete P[D];delete A[U]}}delete n[L.id]}function x(L){for(let C in n){let B=n[C];for(let A in B){let U=B[A];if(U[L.id]===void 0)continue;let P=U[L.id];for(let D in P)h(P[D].object),delete P[D];delete U[L.id]}}}function M(L){for(let C in n){let B=n[C],A=L.isInstancedMesh===!0?L.id:0,U=B[A];if(U!==void 0){for(let P in U){let D=U[P];for(let I in D)h(D[I].object),delete D[I];delete U[P]}delete B[A],Object.keys(B).length===0&&delete n[C]}}}function T(){E(),o=!0,r!==s&&(r=s,a(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:T,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function Qg(i,t,e){let n;function s(c){n=c}function r(c,a){i.drawArrays(n,c,a),e.update(a,n,1)}function o(c,a,h){h!==0&&(i.drawArraysInstanced(n,c,a,h),e.update(a,n,h))}function l(c,a,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,a,0,h);let u=0;for(let d=0;d<h;d++)u+=a[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function t2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==mi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let M=x===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Xn&&x!==di&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",h=c(a);h!==a&&(le("WebGLRenderer:",a,"not supported, using",h,"instead."),a=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:a,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,maxSamples:w,samples:b}}function e2(i){let t=this,e=null,n=0,s=!1,r=!1,o=new hi,l=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):a();else{let y=r?0:n,S=y*4,v=g.clippingState||null;c.value=v,v=h(m,u,S,d);for(let w=0;w!==S;++w)v[w]=e[w];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function a(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=c.value,m!==!0||p===null){let g=d+_*4,y=u.matrixWorldInverse;l.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,v=d;S!==_;++S,v+=4)o.copy(f[S]).applyMatrix4(y,l),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var bo=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fr(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:Is});r.uniforms.tEquirect.value=e;let o=new Ge(s,r),l=e.minFilter;return e.minFilter===ui&&(e.minFilter=mn),new pr(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ef=256,n2=3,i2=20,Tf=256,Ef=16,s2=3,r2=new J,o2=new Te,Dl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pr(1,10,null),this._boxMesh=new Ge(new fr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=r2}=r,c=this._renderer;this._setSize(o);let a=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(o2));let p=new pr(n,s,h);return p.position.copy(l),p.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(a,e)),this._applyPMREM(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ef,Ku(t))}_fromTexture(t,e){t.mapping===Ls||t.mapping===xr?this._setSize(t.image.length===0?ef:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nf(t,!1,!1),n=Math.log2(t)-n2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ls||t.mapping===xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=a2(),this._integrationMaterial=l2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ef);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-s2)r.roughness.value=l,this._renderCube(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(Tf*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function nf(i,t,e){return new bo(i,{minFilter:ui,generateMipmaps:t,type:pi,colorSpace:qr,depthBuffer:e})}function So(i,t,e){return new Ti({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:Cn,blending:Is,depthTest:!1,depthWrite:!1})}function a2(){return So("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tf}u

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
	`)}function l2(){return So("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ef}},`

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
	`)}function c2(){return So("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i2}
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
	`)}function sf(){return So("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rf(){return So("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function h2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===qa||d===Ya)if(t.has(u)){let m=t.get(u).texture;return l(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new bo(m.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",a),l(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===qa||d===Ya,_=d===Ls||d===xr;if(m||_){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Dl(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return m&&y&&y.height>0||_&&y&&c(y)?(n===null&&(n=new Dl(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function l(u,d){return d===qa?u.mapping=Ls:d===Ya&&(u.mapping=xr),u}function c(u){let d=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&d++;return d===m}function a(u){let d=u.target;d.removeEventListener("dispose",a);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function u2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wr("WebGLRenderer: "+n+" extension not supported."),s}}}function f2(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function l(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",l),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function f(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=_!==null?_.array.length:p.array.length/3-1,S=p.count>=65535?Rs:As,v=new S(Math.ceil(y/3)*6,1),w=v.array;if(_!==null){let x=_.array;g=_.version;for(let M=0,T=0;M<y;M+=3){let E=x[M+0],L=x[M+1],C=x[M+2];w[T++]=E,w[T++]=L,w[T++]=L,w[T++]=C,w[T++]=C,w[T++]=E}}else{g=p.version;for(let x=0,M=0;x<y;x+=3){let T=x+0,E=x+1,L=x+2;w[M++]=T,w[M++]=E,w[M++]=E,w[M++]=L,w[M++]=L,w[M++]=T}}v.version=g;let b=r.get(m);b&&t.remove(b),r.set(m,v)}function u(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&c(_)}}return{get:a,update:h,getWireframeAttribute:u,dispose:d}}function d2(i,t,e){let n;function s(f){n=f}let r,o;function l(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function a(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let p=0;p<d;p++)_+=u[p];e.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=a,this.renderMultiDraw=h}function p2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function m2(i,t,e){let n=new WeakMap,s=new Xe;function r(o,l,c){let a=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==f){let T=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let v=l.attributes.position.count*S,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*w*4*f),x=new Kr(b,v,w,f);x.type=di,x.needsUpdate=!0;let M=S*4;for(let E=0;E<f;E++){let L=p[E],C=g[E],B=y[E],A=v*w*4*E;for(let U=0;U<L.count;U++){let P=U*M;d===!0&&(s.fromBufferAttribute(L,U),b[A+P+0]=s.x,b[A+P+1]=s.y,b[A+P+2]=s.z,b[A+P+3]=0),m===!0&&(s.fromBufferAttribute(C,U),b[A+P+4]=s.x,b[A+P+5]=s.y,b[A+P+6]=s.z,b[A+P+7]=0),_===!0&&(s.fromBufferAttribute(B,U),b[A+P+8]=s.x,b[A+P+9]=s.y,b[A+P+10]=s.z,b[A+P+11]=B.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Me(v,w)},n.set(l,u),l.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<a.length;_++)d+=a[_];let m=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",a)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function g2(i,t,e,n,s){let r=new WeakMap;function o(a){let h=s.render.frame,f=a.geometry,u=t.get(a,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),a.isInstancedMesh&&(a.hasEventListener("dispose",c)===!1&&a.addEventListener("dispose",c),r.get(a)!==h&&(e.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,h))),a.isSkinnedMesh){let d=a.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function l(){r=new WeakMap}function c(a){let h=a.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var x2={[oh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[ch]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};function y2(i,t,e,n,s,r){let o=new Gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,a=null,h=new Vn;h.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tn([0,2,0,0,2,0],2));let f=new Ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ge(h,f),d=new Va(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,y=null,S=[],v=!1;this.setSize=function(w,b){o.setSize(w,b),l!==null&&l.setSize(w,b),c!==null&&c.setSize(w,b);for(let x=0;x<S.length;x++){let M=S[x];M.setSize&&M.setSize(w,b)}},this.setEffects=function(w){S=w,v=S.length>0&&S[0].isRenderPass===!0;let b=o.width,x=o.height;S.length>0&&l===null&&(l=new Gn(b,x,{type:pi,depthBuffer:!1,stencilBuffer:!1}),c=new Gn(b,x,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(T=>T.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&a===null&&(a=new Wi(b,x),r===!0&&(a.format=qi,a.type=Ns)),o.dispose(),o.depthTexture=M?a:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let T=0;T<S.length;T++){let E=S[T];E.setSize&&E.setSize(b,x),M&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(a)}},this.begin=function(w,b){if(p||w.toneMapping===Ei&&S.length===0)return!1;if(y=b,b!==null){let x=b.width,M=b.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return v===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Ei,!0},this.hasRenderPass=function(){return v},this.end=function(w,b){w.toneMapping=g,p=!0;let x=o,M=l;for(let T=0;T<S.length;T++){let E=S[T];E.enabled!==!1&&(E.render(w,M,x,b),E.needsSwap!==!1&&(x=M,M=M===l?c:l))}if(m!==w.outputColorSpace||_!==w.toneMapping){m=w.outputColorSpace,_=w.toneMapping,f.defines={},ve.getTransfer(m)===Le&&(f.defines.SRGB_TRANSFER="");let T=x2[_];T&&(f.defines[T]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(y),w.render(u,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Af=new gn,Rf=new Wi(1,1),Cf=new eo(1),If=new Kr,Pf=new Aa,Lf=new Qr,of=[],af=[],lf=new Float32Array(16),cf=new Float32Array(9),hf=new Float32Array(4);function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=of[s];if(r===void 0&&(r=new Float32Array(s),of[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ul(i,t){let e=af[t];e===void 0&&(e=new Int32Array(t),af[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function v2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function M2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function b2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function S2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;hf.set(n),i.uniformMatrix2fv(this.addr,!1,hf),nn(e,n)}}function w2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;cf.set(n),i.uniformMatrix3fv(this.addr,!1,cf),nn(e,n)}}function T2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;lf.set(n),i.uniformMatrix4fv(this.addr,!1,lf),nn(e,n)}}function E2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function R2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function C2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function I2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function P2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function L2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function N2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function Ol(i){return i.version===0&&(i.compareFunction=Sh,i.needsUpdate=!0),i}function D2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ol(Rf):r=Af,e.setTexture2D(t||r,s)}function k2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pf,s)}function U2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ol(Cf):r=Lf,e.setTextureCube(t||r,s)}function O2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||If,s)}function F2(i){switch(i){case 5126:return _2;case 35664:return v2;case 35665:return M2;case 35666:return b2;case 35674:return S2;case 35675:return w2;case 35676:return T2;case 5124:case 35670:return E2;case 35667:case 35671:return A2;case 35668:case 35672:return R2;case 35669:case 35673:return C2;case 5125:return I2;case 36294:return P2;case 36295:return L2;case 36296:return N2;case 35678:case 36198:case 36298:case 36306:case 35682:return D2;case 35679:case 36299:case 36307:return k2;case 35680:case 36300:case 36308:case 36293:return U2;case 36289:case 36303:case 36311:case 36292:return O2}}function B2(i,t){i.uniform1fv(this.addr,t)}function z2(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}function H2(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}function G2(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}function V2(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W2(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X2(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q2(i,t){i.uniform1iv(this.addr,t)}function Y2(i,t){i.uniform2iv(this.addr,t)}function Z2(i,t){i.uniform3iv(this.addr,t)}function J2(i,t){i.uniform4iv(this.addr,t)}function K2(i,t){i.uniform1uiv(this.addr,t)}function $2(i,t){i.uniform2uiv(this.addr,t)}function j2(i,t){i.uniform3uiv(this.addr,t)}function Q2(i,t){i.uniform4uiv(this.addr,t)}function tx(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ol(Rf):o=Af;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function ex(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Pf,r[o])}function nx(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ol(Cf):o=Lf;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function ix(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||If,r[o])}function sx(i){switch(i){case 5126:return B2;case 35664:return z2;case 35665:return H2;case 35666:return G2;case 35674:return V2;case 35675:return W2;case 35676:return X2;case 5124:case 35670:return q2;case 35667:case 35671:return Y2;case 35668:case 35672:return Z2;case 35669:case 35673:return J2;case 5125:return K2;case 36294:return $2;case 36295:return j2;case 36296:return Q2;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}var Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=F2(e.type)}},Dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function uf(i,t){i.seq.push(t),i.map[t.id]=t}function rx(i,t,e){let n=i.name,s=n.length;for(Ph.lastIndex=0;;){let r=Ph.exec(n),o=Ph.lastIndex,l=r[1],c=r[2]==="]",a=r[3];if(c&&(l=l|0),a===void 0||a==="["&&o+2===s){uf(e,a===void 0?new Nh(l,i,t):new Dh(l,i,t));break}else{let f=e.map[l];f===void 0&&(f=new kh(l),uf(e,f)),e=f}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);rx(l,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ff(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ox=37297,ax=0;function lx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var df=new he;function cx(i){ve._getMatrix(df,ve.workingColorSpace,i);let t=`mat3( ${df.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case Yr:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+lx(i.getShaderSource(t),l)}else return r}function hx(i,t){let e=cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ux={[oh]:"Linear",[ah]:"Reinhard",[lh]:"Cineon",[ch]:"ACESFilmic",[uh]:"AgX",[fh]:"Neutral",[hh]:"Custom"};function fx(i,t){let e=ux[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nl=new J;function dx(){ve.getLuminanceCoefficients(Nl);let i=Nl.x.toFixed(4),t=Nl.y.toFixed(4),e=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function mx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Mo(i){return i!==""}function mf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(i){return i.replace(xx,yx)}function yx(i,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uh(e)}var _x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xf(i){return i.replace(_x,vx)}function vx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Mx={[lo]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function bx(i){return Mx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sx={[xr]:"ENVMAP_MODE_REFRACTION"};function wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tx={[rh]:"ENVMAP_BLENDING_MULTIPLY",[Du]:"ENVMAP_BLENDING_MIX",[ku]:"ENVMAP_BLENDING_ADD"};function Ex(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ax(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,c=bx(e),a=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wx(e),f=Ex(e),u=px(e),d=mx(r),m=s.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Mo).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Mo).join(`
`),p.length>0&&(p+=`
`)):(_=[yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),p=[yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?me.tonemapping_pars_fragment:"",e.toneMapping!==Ei?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,hx("linearToOutputTexel",e.outputColorSpace),dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mo).join(`
`)),o=Uh(o),o=mf(o,e),o=gf(o,e),l=Uh(l),l=mf(l,e),l=gf(l,e),o=xf(o),l=xf(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+_+o,S=g+p+l,v=ff(s,s.VERTEX_SHADER,y),w=ff(s,s.FRAGMENT_SHADER,S);s.attachShader(m,v),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",C=s.getShaderInfoLog(v)||"",B=s.getShaderInfoLog(w)||"",A=L.trim(),U=C.trim(),P=B.trim(),D=!0,I=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,w);else{let R=pf(s,v,"vertex"),z=pf(s,w,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+A+`
`+R+`
`+z)}else A!==""?le("WebGLProgram: Program Info Log:",A):(U===""||P==="")&&(I=!1);I&&(E.diagnostics={runnable:D,programLog:A,vertexShader:{log:U,prefix:_},fragmentShader:{log:P,prefix:p}})}s.deleteShader(v),s.deleteShader(w),x=new _r(s,m),M=gx(s,m)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,ox)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ax++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=w,this}var Rx=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fh(t),e.set(t,n)),n}},Fh=class{constructor(t){this.id=Rx++,this.code=t,this.usedTimes=0}};function Cx(i){return i===ps||i===xo||i===yo}function Ix(i,t,e,n,s,r){let o=new cr,l=new Oh,c=new Set,a=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,M,T,E,L,C){let B=E.fog,A=L.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,P=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,D=t.get(x.envMap||U,P),I=u[x.type],R=n.precision;x.precision!==null&&(R=n.getMaxPrecision(x.precision),R!==x.precision&&le("WebGLProgram.getParameters:",x.precision,"not supported, using",R,"instead."));let z=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,O=z!==void 0?z.length:0,V=0;A.morphAttributes.position!==void 0&&(V=1),A.morphAttributes.normal!==void 0&&(V=2),A.morphAttributes.color!==void 0&&(V=3);let tt,W,Q,ht;if(I){let Mt=Ri[I];tt=Mt.vertexShader,W=Mt.fragmentShader}else{tt=x.vertexShader,W=x.fragmentShader;let Mt=l.getVertexShaderStage(x),ge=l.getFragmentShaderStage(x);l.update(x,Mt,ge),Q=Mt.id,ht=ge.id}let ct=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),yt=L.isInstancedMesh===!0,At=L.isBatchedMesh===!0,_t=!!x.map,re=!!x.matcap,$t=!!D,ie=$t&&D.isPMREMTexture===!0,Re=!!x.aoMap,Ce=!!x.lightMap,ze=!!x.bumpMap&&x.wireframe===!1,st=!!x.normalMap,oe=!!x.displacementMap,Gt=!!x.emissiveMap,Xt=!!x.metalnessMap,ae=!!x.roughnessMap,Z=x.anisotropy>0,G=x.clearcoat>0,Dt=x.diffuseRoughness>0,Ct=x.dispersion>0,Ut=x.retroreflectivity>0,lt=x.iridescence>0,jt=x.sheen>0,bt=x.transmission>0,Nt=Z&&!!x.anisotropyMap,H=G&&!!x.clearcoatMap,N=G&&!!x.clearcoatNormalMap,Y=G&&!!x.clearcoatRoughnessMap,mt=Dt&&!!x.diffuseRoughnessMap,ut=lt&&!!x.iridescenceMap,vt=lt&&!!x.iridescenceThicknessMap,Et=jt&&!!x.sheenColorMap,rt=jt&&!!x.sheenRoughnessMap,nt=!!x.specularMap,Tt=!!x.specularColorMap,X=!!x.specularIntensityMap,ot=bt&&!!x.transmissionMap,it=bt&&!!x.thicknessMap,Rt=!!x.gradientMap,St=!!x.alphaMap,wt=x.alphaTest>0,qt=!!x.alphaHash,xt=!!x.extensions,gt=Ei;x.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(gt=i.toneMapping);let Ft=ie?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Yt={shaderID:I,shaderType:x.type,shaderName:x.name,vertexShader:tt,fragmentShader:W,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:ht,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:R,batching:At,batchingColor:At&&L._colorsTexture!==null,instancing:yt,instancingColor:yt&&L.instanceColor!==null,instancingMorph:yt&&L.morphTexture!==null,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:_t,matcap:re,envMap:$t,envMapMode:$t&&D.mapping,envMapPMREM:ie,envMapMaxLod:ie?Ft.length-1:null,envMapSize:ie?Ft[0].width:null,aoMap:Re,lightMap:Ce,bumpMap:ze,normalMap:st,displacementMap:oe,emissiveMap:Gt,normalMapObjectSpace:st&&x.normalMapType===Fu,normalMapTangentSpace:st&&x.normalMapType===Pl,packedNormalMap:st&&x.normalMapType===Pl&&Cx(x.normalMap.format),metalnessMap:Xt,roughnessMap:ae,anisotropy:Z,anisotropyMap:Nt,clearcoat:G,clearcoatMap:H,clearcoatNormalMap:N,clearcoatRoughnessMap:Y,diffuseRoughness:Dt,diffuseRoughnessMap:mt,dispersion:Ct,retroreflection:Ut,iridescence:lt,iridescenceMap:ut,iridescenceThicknessMap:vt,sheen:jt,sheenColorMap:Et,sheenRoughnessMap:rt,specularMap:nt,specularColorMap:Tt,specularIntensityMap:X,transmission:bt,transmissionMap:ot,thicknessMap:it,gradientMap:Rt,opaque:x.transparent===!1&&x.blending===gr&&x.alphaToCoverage===!1,alphaMap:St,alphaTest:wt,alphaHash:qt,combine:x.combine,mapUv:_t&&d(x.map.channel),aoMapUv:Re&&d(x.aoMap.channel),lightMapUv:Ce&&d(x.lightMap.channel),bumpMapUv:ze&&d(x.bumpMap.channel),normalMapUv:st&&d(x.normalMap.channel),displacementMapUv:oe&&d(x.displacementMap.channel),emissiveMapUv:Gt&&d(x.emissiveMap.channel),metalnessMapUv:Xt&&d(x.metalnessMap.channel),roughnessMapUv:ae&&d(x.roughnessMap.channel),anisotropyMapUv:Nt&&d(x.anisotropyMap.channel),clearcoatMapUv:H&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:N&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:rt&&d(x.sheenRoughnessMap.channel),specularMapUv:nt&&d(x.specularMap.channel),specularColorMapUv:Tt&&d(x.specularColorMap.channel),specularIntensityMapUv:X&&d(x.specularIntensityMap.channel),transmissionMapUv:ot&&d(x.transmissionMap.channel),thicknessMapUv:it&&d(x.thicknessMap.channel),alphaMapUv:St&&d(x.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(st||Z),vertexNormals:!!A.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!A.attributes.uv&&(_t||St),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||A.attributes.normal===void 0&&st===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:$,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:V,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:C.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:_t&&x.map.isVideoTexture===!0&&ve.getTransfer(x.map.colorSpace)===Le,decodeVideoTextureEmissive:Gt&&x.emissiveMap.isVideoTexture===!0&&ve.getTransfer(x.emissiveMap.colorSpace)===Le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ei,flipSided:x.side===Cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&x.extensions.multiDraw===!0||At)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let T in x.defines)M.push(T),M.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(p(M,x),g(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let M=u[x.type],T;if(M){let E=Ri[M];T=ju.clone(E.uniforms)}else T=x.uniforms;return T}function S(x,M){let T=h.get(M);return T!==void 0?++T.usedTimes:(T=new Ax(i,M,x,s),a.push(T),h.set(M,T)),T}function v(x){if(--x.usedTimes===0){let M=a.indexOf(x);a[M]=a[a.length-1],a.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){l.remove(x)}function b(){l.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:v,releaseShaderCache:w,programs:a,dispose:b}}function Px(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,c){i.get(o)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function l(u,d,m,_,p,g){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:g},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=m,y.materialVariant=o(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=p,y.group=g),t++,y}function c(u,d,m,_,p,g,y){y.reversedDepth===!0&&(p=-p);let S=l(u,d,m,_,p,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):e.push(S)}function a(u,d,m,_,p,g){let y=l(u,d,m,_,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||Lx),n.length>1&&n.sort(d||_f),s.length>1&&s.sort(d||_f)}function f(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:a,finish:f,sort:h}}function Nx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new vf,i.set(n,[o])):s>=r.length?(o=new vf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new Te};break;case"SpotLight":e={position:new J,direction:new J,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new Te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":e={color:new Te,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function kx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ux=0;function Ox(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fx(i){let t=new Dx,e=kx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new J);let s=new J,r=new Bt,o=new Bt;function l(a){let h=0,f=0,u=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,m=0,_=0,p=0,g=0,y=0,S=0,v=0,w=0,b=0,x=0,M=0,T=0,E=0;a.sort(Ox);for(let C=0,B=a.length;C<B;C++){let A=a[C],U=A.color,P=A.intensity,D=A.distance,I=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===ps?I=A.shadow.map.texture:I=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=U.r*P,f+=U.g*P,u+=U.b*P;else if(A.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(A.sh.coefficients[R],P);E++}else if(A.isSunLight){let R=t.get(A);if(R.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,O=e.get(A);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[m]=O,n.sunShadowMap[m]=I;let V=z.getViewportCount();for(let tt=0;tt<V;tt++)n.sunShadowMatrix[_+tt]=z.getMatrix(tt),n.sunShadowCascade[_+tt]=z._cascadeData[tt];_+=V,m++}n.sun[d]=R,d++}else if(A.isDirectionalLight){let R=t.get(A);if(R.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,O=e.get(A);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=I,n.directionalShadowMatrix[p]=A.shadow.matrix,w++}n.directional[p]=R,p++}else if(A.isSpotLight){let R=t.get(A);R.position.setFromMatrixPosition(A.matrixWorld),R.color.copy(U).multiplyScalar(P),R.distance=D,R.coneCos=Math.cos(A.angle),R.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),R.decay=A.decay,n.spot[y]=R;let z=A.shadow;if(A.map&&(n.spotLightMap[M]=A.map,M++,z.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[y]=z.matrix,A.castShadow){let O=e.get(A);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.spotShadow[y]=O,n.spotShadowMap[y]=I,x++}y++}else if(A.isRectAreaLight){let R=t.get(A);R.color.copy(U).multiplyScalar(P),R.halfWidth.set(A.width*.5,0,0),R.halfHeight.set(0,A.height*.5,0),n.rectArea[S]=R,S++}else if(A.isPointLight){let R=t.get(A);if(R.color.copy(A.color).multiplyScalar(A.intensity),R.distance=A.distance,R.decay=A.decay,A.castShadow){let z=A.shadow,O=e.get(A);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=A.shadow.matrix,b++}n.point[g]=R,g++}else if(A.isHemisphereLight){let R=t.get(A);R.skyColor.copy(A.color).multiplyScalar(P),R.groundColor.copy(A.groundColor).multiplyScalar(P),n.hemi[v]=R,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let L=n.hash;(L.sunLength!==d||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==S||L.hemiLength!==v||L.numSunShadows!==m||L.numDirectionalShadows!==w||L.numPointShadows!==b||L.numSpotShadows!==x||L.numSpotMaps!==M||L.numLightProbes!==E)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=S,n.point.length=g,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,L.sunLength=d,L.directionalLength=p,L.pointLength=g,L.spotLength=y,L.rectAreaLength=S,L.hemiLength=v,L.numSunShadows=m,L.numDirectionalShadows=w,L.numPointShadows=b,L.numSpotShadows=x,L.numSpotMaps=M,L.numLightProbes=E,n.version=Ux++)}function c(a,h){let f=0,u=0,d=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let y=0,S=a.length;y<S;y++){let v=a[y];if(v.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),f++}else if(v.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(v.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:l,setupView:c,state:n}}function Mf(i){let t=new Fx(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function a(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:a,pushLight:o,pushShadow:l}}function Bx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new Mf(i),t.set(s,[l])):r>=o.length?(l=new Mf(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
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
}`,Gx=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Vx=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],bf=new Bt,vo=new J,Lh=new J;function Wx(i,t,e){let n=new Cs,s=new Me,r=new Me,o=new Xe,l=new Pa,c=new La,a={},h=e.maxTextureSize,f={[ds]:Cn,[Cn]:ds,[ei]:ei},u=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:zx,fragmentShader:Hx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Vn;m.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ge(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lo;let g=this.type;this.render=function(b,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===_u&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lo);let T=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Is),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let B=g!==this.type;B&&x.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(U=>U.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,U=b.length;A<U;A++){let P=b[A],D=P.shadow;if(D===void 0){le("WebGLShadowMap:",P,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let I=D.getFrameExtents();s.multiply(I),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/I.x),s.x=r.x*I.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/I.y),s.y=r.y*I.y,D.mapSize.y=r.y));let R=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=R,D.map===null||B===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===mr){if(P.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Gn(s.x,s.y,{format:ps,type:pi,minFilter:mn,magFilter:mn,generateMipmaps:!1}),D.map.texture.name=P.name+".shadowMap",D.map.depthTexture=new Wi(s.x,s.y,di),D.map.depthTexture.name=P.name+".shadowMapDepth",D.map.depthTexture.format=Vi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ln,D.map.depthTexture.magFilter=ln}else P.isPointLight?(D.map=new bo(s.x),D.map.depthTexture=new eo(s.x,fi)):(D.map=new Gn(s.x,s.y),D.map.depthTexture=new Wi(s.x,s.y,fi)),D.map.depthTexture.name=P.name+".shadowMap",D.map.depthTexture.format=Vi,this.type===lo?(D.map.depthTexture.compareFunction=R?bh:Mh,D.map.depthTexture.minFilter=mn,D.map.depthTexture.magFilter=mn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ln,D.map.depthTexture.magFilter=ln);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let z=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();P.isPointLight!==!0&&D.updateMatrices(P,M);let O=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:M.layers;for(let V=0;V<z;V++){let tt=D.getCamera(V);if(P.isPointLight){let W=D.camera,Q=D.matrix,ht=P.distance||W.far;ht!==W.far&&(W.far=ht,W.updateProjectionMatrix()),vo.setFromMatrixPosition(P.matrixWorld),W.position.copy(vo),Lh.copy(W.position),Lh.add(Gx[V]),W.up.copy(Vx[V]),W.lookAt(Lh),W.updateMatrixWorld(),Q.makeTranslation(-vo.x,-vo.y,-vo.z),bf.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),D._frustum.setFromProjectionMatrix(bf,W.coordinateSystem,W.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,V),i.clear();else{V===0&&(i.setRenderTarget(D.map),i.clear());let W=D.getViewport(V);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),C.viewport(o)}n=D.getFrustum(V),v(x,M,tt,P,O,this.type)}D.isPointLightShadow!==!0&&this.type===mr&&y(D,M),D.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(T,E,L)};function y(b,x){let M=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Gn(s.x,s.y,{format:ps,type:pi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,M,u,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,M,d,_,null)}function S(b,x,M,T){let E=null,L=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)E=L;else if(E=M.isPointLight===!0?c:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let C=E.uuid,B=x.uuid,A=a[C];A===void 0&&(A={},a[C]=A);let U=A[B];U===void 0&&(U=E.clone(),A[B]=U,x.addEventListener("dispose",w)),E=U}if(E.visible=x.visible,E.wireframe=x.wireframe,T===mr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:f[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let C=i.properties.get(E);C.light=M}return E}function v(b,x,M,T,E,L){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===mr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let A=t.update(b),U=b.material;if(Array.isArray(U)){let P=A.groups;for(let D=0,I=P.length;D<I;D++){let R=P[D],z=U[R.materialIndex];if(z&&z.visible){let O=S(b,z,T,L);b.onBeforeShadow(i,b,x,M,A,O,R),i.renderBufferDirect(M,null,A,O,b,R),b.onAfterShadow(i,b,x,M,A,O,R)}}}else if(U.visible){let P=S(b,U,T,L);b.onBeforeShadow(i,b,x,M,A,P,null),i.renderBufferDirect(M,null,A,P,b,null),b.onAfterShadow(i,b,x,M,A,P,null)}}let B=b.children;for(let A=0,U=B.length;A<U;A++)v(B[A],x,M,T,E,L)}function w(b){b.target.removeEventListener("dispose",w);for(let M in a){let T=a[M],E=b.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function Xx(i,t){function e(){let X=!1,ot=new Xe,it=null,Rt=new Xe(0,0,0,0);return{setMask:function(St){it!==St&&!X&&(i.colorMask(St,St,St,St),it=St)},setLocked:function(St){X=St},setClear:function(St,wt,qt,xt,gt){gt===!0&&(St*=xt,wt*=xt,qt*=xt),ot.set(St,wt,qt,xt),Rt.equals(ot)===!1&&(i.clearColor(St,wt,qt,xt),Rt.copy(ot))},reset:function(){X=!1,it=null,Rt.set(-1,0,0,0)}}}function n(){let X=!1,ot=!1,it=null,Rt=null,St=null;return{setReversed:function(wt){if(ot!==wt){let qt=t.get("EXT_clip_control");wt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),ot=wt;let xt=St;St=null,this.setClear(xt)}},getReversed:function(){return ot},setTest:function(wt){wt?$(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(wt){it!==wt&&!X&&(i.depthMask(wt),it=wt)},setFunc:function(wt){if(ot&&(wt=Ju[wt]),Rt!==wt){switch(wt){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case xa:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case ya:i.depthFunc(i.EQUAL);break;case _a:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=wt}},setLocked:function(wt){X=wt},setClear:function(wt){St!==wt&&(St=wt,ot&&(wt=1-wt),i.clearDepth(wt))},reset:function(){X=!1,it=null,Rt=null,St=null,ot=!1}}}function s(){let X=!1,ot=null,it=null,Rt=null,St=null,wt=null,qt=null,xt=null,gt=null;return{setTest:function(Ft){X||(Ft?$(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(Ft){ot!==Ft&&!X&&(i.stencilMask(Ft),ot=Ft)},setFunc:function(Ft,Yt,Mt){(it!==Ft||Rt!==Yt||St!==Mt)&&(i.stencilFunc(Ft,Yt,Mt),it=Ft,Rt=Yt,St=Mt)},setOp:function(Ft,Yt,Mt){(wt!==Ft||qt!==Yt||xt!==Mt)&&(i.stencilOp(Ft,Yt,Mt),wt=Ft,qt=Yt,xt=Mt)},setLocked:function(Ft){X=Ft},setClear:function(Ft){gt!==Ft&&(i.clearStencil(Ft),gt=Ft)},reset:function(){X=!1,ot=null,it=null,Rt=null,St=null,wt=null,qt=null,xt=null,gt=null}}}let r=new e,o=new n,l=new s,c={},a=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],_=null,p=!1,g=null,y=null,S=null,v=null,w=null,b=null,x=null,M=new Te(0,0,0),T=0,E=!1,L=null,C=null,B=null,A=null,U=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,I=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(R)[1]),D=I>=1):R.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),D=I>=2);let z=null,O={},V=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),W=new Xe().fromArray(V),Q=new Xe().fromArray(tt);function ht(X,ot,it,Rt){let St=new Uint8Array(4),wt=i.createTexture();i.bindTexture(X,wt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<it;qt++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(ot+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return wt}let ct={};ct[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),$(i.DEPTH_TEST),o.setFunc(rr),ze(!1),st(Qc),$(i.CULL_FACE),Re(Is);function $(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function yt(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function At(X,ot){return u[X]!==ot?(i.bindFramebuffer(X,ot),u[X]=ot,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ot),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function _t(X,ot){let it=m,Rt=!1;if(X){it=d.get(ot),it===void 0&&(it=[],d.set(ot,it));let St=X.textures;if(it.length!==St.length||it[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,qt=St.length;wt<qt;wt++)it[wt]=i.COLOR_ATTACHMENT0+wt;it.length=St.length,Rt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(it)}function re(X){return _!==X?(i.useProgram(X),_=X,!0):!1}let $t={[Xi]:i.FUNC_ADD,[vu]:i.FUNC_SUBTRACT,[Mu]:i.FUNC_REVERSE_SUBTRACT};$t[bu]=i.MIN,$t[Su]=i.MAX;let ie={[co]:i.ZERO,[Ps]:i.ONE,[wu]:i.SRC_COLOR,[ih]:i.SRC_ALPHA,[Cu]:i.SRC_ALPHA_SATURATE,[ho]:i.DST_COLOR,[Eu]:i.DST_ALPHA,[Tu]:i.ONE_MINUS_SRC_COLOR,[sh]:i.ONE_MINUS_SRC_ALPHA,[Ru]:i.ONE_MINUS_DST_COLOR,[Au]:i.ONE_MINUS_DST_ALPHA,[Iu]:i.CONSTANT_COLOR,[Pu]:i.ONE_MINUS_CONSTANT_COLOR,[Lu]:i.CONSTANT_ALPHA,[Nu]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(X,ot,it,Rt,St,wt,qt,xt,gt,Ft){if(X===Is){p===!0&&(yt(i.BLEND),p=!1);return}if(p===!1&&($(i.BLEND),p=!0),X!==Xa){if(X!==g||Ft!==E){if((y!==Xi||w!==Xi)&&(i.blendEquation(i.FUNC_ADD),y=Xi,w=Xi),Ft)switch(X){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",X);break}else switch(X){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eh:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",X);break}S=null,v=null,b=null,x=null,M.set(0,0,0),T=0,g=X,E=Ft}return}St=St||ot,wt=wt||it,qt=qt||Rt,(ot!==y||St!==w)&&(i.blendEquationSeparate($t[ot],$t[St]),y=ot,w=St),(it!==S||Rt!==v||wt!==b||qt!==x)&&(i.blendFuncSeparate(ie[it],ie[Rt],ie[wt],ie[qt]),S=it,v=Rt,b=wt,x=qt),(xt.equals(M)===!1||gt!==T)&&(i.blendColor(xt.r,xt.g,xt.b,gt),M.copy(xt),T=gt),g=X,E=!1}function Ce(X,ot){X.side===ei?yt(i.CULL_FACE):$(i.CULL_FACE);let it=X.side===Cn;ot&&(it=!it),ze(it),X.blending===gr&&X.transparent===!1?Re(Is):Re(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Rt=X.stencilWrite;l.setTest(Rt),Rt&&(l.setMask(X.stencilWriteMask),l.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),l.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Gt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(X){L!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),L=X)}function st(X){X!==xu?($(i.CULL_FACE),X!==C&&(X===Qc?i.cullFace(i.BACK):X===yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),C=X}function oe(X){X!==B&&(D&&i.lineWidth(X),B=X)}function Gt(X,ot,it){X?($(i.POLYGON_OFFSET_FILL),(A!==ot||U!==it)&&(A=ot,U=it,o.getReversed()&&(ot=-ot,it=-it),i.polygonOffset(ot,it))):yt(i.POLYGON_OFFSET_FILL)}function Xt(X){X?$(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function ae(X){X===void 0&&(X=i.TEXTURE0+P-1),z!==X&&(i.activeTexture(X),z=X)}function Z(X,ot,it){it===void 0&&(z===null?it=i.TEXTURE0+P-1:it=z);let Rt=O[it];Rt===void 0&&(Rt={type:void 0,texture:void 0},O[it]=Rt),(Rt.type!==X||Rt.texture!==ot)&&(z!==it&&(i.activeTexture(it),z=it),i.bindTexture(X,ot||ct[X]),Rt.type=X,Rt.texture=ot)}function G(){let X=O[z];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Dt(){try{i.compressedTexImage2D(...arguments)}catch(X){ce("WebGLState:",X)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(X){ce("WebGLState:",X)}}function Ut(){try{i.texSubImage2D(...arguments)}catch(X){ce("WebGLState:",X)}}function lt(){try{i.texSubImage3D(...arguments)}catch(X){ce("WebGLState:",X)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(X){ce("WebGLState:",X)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(X){ce("WebGLState:",X)}}function Nt(){try{i.texStorage2D(...arguments)}catch(X){ce("WebGLState:",X)}}function H(){try{i.texStorage3D(...arguments)}catch(X){ce("WebGLState:",X)}}function N(){try{i.texImage2D(...arguments)}catch(X){ce("WebGLState:",X)}}function Y(){try{i.texImage3D(...arguments)}catch(X){ce("WebGLState:",X)}}function mt(X){return f[X]!==void 0?f[X]:i.getParameter(X)}function ut(X,ot){f[X]!==ot&&(i.pixelStorei(X,ot),f[X]=ot)}function vt(X){W.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),W.copy(X))}function Et(X){Q.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),Q.copy(X))}function rt(X,ot){let it=a.get(ot);it===void 0&&(it=new WeakMap,a.set(ot,it));let Rt=it.get(X);Rt===void 0&&(Rt=i.getUniformBlockIndex(ot,X.name),i.uniformBlockBinding(ot,Rt,Rt),it.set(X,Rt))}function nt(X,ot,it){let St=a.get(ot).get(X);c[St]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,it),c[St]=it)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},z=null,O={},u={},c={},d=new WeakMap,m=[],_=null,p=!1,g=null,y=null,S=null,v=null,w=null,b=null,x=null,M=new Te(0,0,0),T=0,E=!1,L=null,C=null,B=null,A=null,U=null,W.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:$,disable:yt,bindFramebuffer:At,drawBuffers:_t,useProgram:re,setBlending:Re,setMaterial:Ce,setFlipSided:ze,setCullFace:st,setLineWidth:oe,setPolygonOffset:Gt,setScissorTest:Xt,activeTexture:ae,bindTexture:Z,unbindTexture:G,compressedTexImage2D:Dt,compressedTexImage3D:Ct,texImage2D:N,texImage3D:Y,pixelStorei:ut,getParameter:mt,updateUBOMapping:rt,uniformBlockBinding:nt,texStorage2D:Nt,texStorage3D:H,texSubImage2D:Ut,texSubImage3D:lt,compressedTexSubImage2D:jt,compressedTexSubImage3D:bt,scissor:vt,viewport:Et,reset:Tt}}function qx(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new Me,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,_=new FinalizationRegistry(H=>m.delete(H)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(H,N){return p?new OffscreenCanvas(H,N):Jr("canvas")}function y(H,N,Y){let mt=1,ut=Nt(H);if((ut.width>Y||ut.height>Y)&&(mt=Y/Math.max(ut.width,ut.height)),mt<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let vt=Math.floor(mt*ut.width),Et=Math.floor(mt*ut.height);u===void 0&&(u=g(vt,Et));let rt=N?g(vt,Et):u;return rt.width=vt,rt.height=Et,rt.getContext("2d").drawImage(H,0,0,vt,Et),le("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+vt+"x"+Et+")."),rt}else return"data"in H&&le("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),H;return H}function S(H){return H.generateMipmaps}function v(H){i.generateMipmap(H)}function w(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(H,N,Y,mt,ut,vt=!1){if(H!==null){if(i[H]!==void 0)return i[H];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Et;mt&&(Et=t.get("EXT_texture_norm16"),Et||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=N;if(N===i.RED&&(Y===i.FLOAT&&(rt=i.R32F),Y===i.HALF_FLOAT&&(rt=i.R16F),Y===i.UNSIGNED_BYTE&&(rt=i.R8),Y===i.UNSIGNED_SHORT&&Et&&(rt=Et.R16_EXT),Y===i.SHORT&&Et&&(rt=Et.R16_SNORM_EXT)),N===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.R8UI),Y===i.UNSIGNED_SHORT&&(rt=i.R16UI),Y===i.UNSIGNED_INT&&(rt=i.R32UI),Y===i.BYTE&&(rt=i.R8I),Y===i.SHORT&&(rt=i.R16I),Y===i.INT&&(rt=i.R32I)),N===i.RG&&(Y===i.FLOAT&&(rt=i.RG32F),Y===i.HALF_FLOAT&&(rt=i.RG16F),Y===i.UNSIGNED_BYTE&&(rt=i.RG8),Y===i.UNSIGNED_SHORT&&Et&&(rt=Et.RG16_EXT),Y===i.SHORT&&Et&&(rt=Et.RG16_SNORM_EXT)),N===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RG16UI),Y===i.UNSIGNED_INT&&(rt=i.RG32UI),Y===i.BYTE&&(rt=i.RG8I),Y===i.SHORT&&(rt=i.RG16I),Y===i.INT&&(rt=i.RG32I)),N===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),Y===i.UNSIGNED_INT&&(rt=i.RGB32UI),Y===i.BYTE&&(rt=i.RGB8I),Y===i.SHORT&&(rt=i.RGB16I),Y===i.INT&&(rt=i.RGB32I)),N===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(rt=i.RGBA32UI),Y===i.BYTE&&(rt=i.RGBA8I),Y===i.SHORT&&(rt=i.RGBA16I),Y===i.INT&&(rt=i.RGBA32I)),N===i.RGB&&(Y===i.UNSIGNED_SHORT&&Et&&(rt=Et.RGB16_EXT),Y===i.SHORT&&Et&&(rt=Et.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),N===i.RGBA){let nt=vt?Yr:ve.getTransfer(ut);Y===i.FLOAT&&(rt=i.RGBA32F),Y===i.HALF_FLOAT&&(rt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(rt=nt===Le?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Et&&(rt=Et.RGBA16_EXT),Y===i.SHORT&&Et&&(rt=Et.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function x(H,N){let Y;return H?N===null||N===fi||N===Ns?Y=i.DEPTH24_STENCIL8:N===di?Y=i.DEPTH32F_STENCIL8:N===yr&&(Y=i.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===fi||N===Ns?Y=i.DEPTH_COMPONENT24:N===di?Y=i.DEPTH_COMPONENT32F:N===yr&&(Y=i.DEPTH_COMPONENT16),Y}function M(H,N){return S(H)===!0||H.isFramebufferTexture&&H.minFilter!==ln&&H.minFilter!==mn?Math.log2(Math.max(N.width,N.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?N.mipmaps.length:1}function T(H){let N=new WeakRef(H);n.get(H).__ref=N,m.add(N),_.register(H,N,N)}function E(H){let N=n.get(H).__ref;N!==void 0&&(m.delete(N),_.unregister(N))}function L(H){B(H.target)}function C(H){A(H.target)}function B(H){H.removeEventListener("dispose",L),E(H),P(H),H.isVideoTexture&&h.delete(H),H.isHTMLTexture&&f.delete(H)}function A(H){H.removeEventListener("dispose",C),E(H),I(H)}function U(){for(let H of m){let N=H.deref();N!==void 0&&(N.isRenderTarget===!0?A(N):B(N))}m.clear(),f.clear()}function P(H){let N=n.get(H);if(N.__webglInit===void 0)return;let Y=H.source,mt=d.get(Y);if(mt){let ut=mt[N.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&D(H),Object.keys(mt).length===0&&d.delete(Y)}n.remove(H)}function D(H){let N=n.get(H);i.deleteTexture(N.__webglTexture);let Y=H.source,mt=d.get(Y);delete mt[N.__cacheKey],o.memory.textures--}function I(H){let N=n.get(H);N.__depthDisposeCallback&&N.__depthDisposeCallback();let Y=H.depthTexture;if(Y&&Y.renderTarget===H&&B(Y),H.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(N.__webglFramebuffer[ut]))for(let vt=0;vt<N.__webglFramebuffer[ut].length;vt++)i.deleteFramebuffer(N.__webglFramebuffer[ut][vt]);else i.deleteFramebuffer(N.__webglFramebuffer[ut]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[ut])}else{if(Array.isArray(N.__webglFramebuffer))for(let ut=0;ut<N.__webglFramebuffer.length;ut++)i.deleteFramebuffer(N.__webglFramebuffer[ut]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let ut=0;ut<N.__webglColorRenderbuffer.length;ut++)N.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[ut]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let mt=H.textures;for(let ut=0,vt=mt.length;ut<vt;ut++){let Et=n.get(mt[ut]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(mt[ut])}n.remove(H)}let R=0;function z(){R=0}function O(){return R}function V(H){R=H}function tt(){let H=R;return H>=s.maxTextures&&le("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,H}function W(H){let N=[];return N.push(H.wrapS),N.push(H.wrapT),N.push(H.wrapR||0),N.push(H.magFilter),N.push(H.minFilter),N.push(H.anisotropy),N.push(H.internalFormat),N.push(H.format),N.push(H.type),N.push(H.generateMipmaps),N.push(H.mipmapsAutoUpdate),N.push(H.premultiplyAlpha),N.push(H.flipY),N.push(H.unpackAlignment),N.push(H.colorSpace),N.join()}function Q(H,N){let Y=n.get(H);if(H.isVideoTexture&&jt(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&Y.__version!==H.version){let mt=H.image;if(mt===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(Y,H,N);return}}else H.isExternalTexture&&(Y.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+N)}function ht(H,N){let Y=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&Y.__version!==H.version){Ce(Y,H,N);return}else H.isExternalTexture&&(Y.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+N)}function ct(H,N){let Y=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&Y.__version!==H.version){Ce(Y,H,N);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+N)}function $(H,N){let Y=n.get(H);if(H.version>0&&Y.__version!==H.version){ze(Y,H,N);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+N)}let yt={[or]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},At={[ln]:i.NEAREST,[Uu]:i.NEAREST_MIPMAP_NEAREST,[uo]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Za]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},_t={[zu]:i.NEVER,[Sh]:i.ALWAYS,[Hu]:i.LESS,[Mh]:i.LEQUAL,[Gu]:i.EQUAL,[bh]:i.GEQUAL,[Vu]:i.GREATER,[Wu]:i.NOTEQUAL};function re(H,N){if(N.type===di&&t.has("OES_texture_float_linear")===!1&&(N.magFilter===mn||N.magFilter===Za||N.magFilter===uo||N.magFilter===ui||N.minFilter===mn||N.minFilter===Za||N.minFilter===uo||N.minFilter===ui)&&le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(H,i.TEXTURE_WRAP_S,yt[N.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,yt[N.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,yt[N.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,At[N.magFilter]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,At[N.minFilter]),N.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,_t[N.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===ln||N.minFilter!==uo&&N.minFilter!==ui||N.type===di&&t.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||n.get(N).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(H,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,s.getMaxAnisotropy())),n.get(N).__currentAnisotropy=N.anisotropy}}}function $t(H,N){let Y=!1;H.__webglInit===void 0&&(H.__webglInit=!0,N.addEventListener("dispose",L),T(N));let mt=N.source,ut=d.get(mt);ut===void 0&&(ut={},d.set(mt,ut));let vt=W(N);if(vt!==H.__cacheKey){ut[vt]===void 0&&(ut[vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ut[vt].usedTimes++;let Et=ut[H.__cacheKey];Et!==void 0&&(ut[H.__cacheKey].usedTimes--,Et.usedTimes===0&&D(N)),H.__cacheKey=vt,H.__webglTexture=ut[vt].texture}return Y}function ie(H,N,Y){return Math.floor(Math.floor(H/Y)/N)}function Re(H,N,Y,mt){let vt=H.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,N.width,N.height,Y,mt,N.data);else{vt.sort((X,ot)=>X.start-ot.start);let Et=0;for(let X=1;X<vt.length;X++){let ot=vt[Et],it=vt[X],Rt=ot.start+ot.count,St=ie(it.start,N.width,4),wt=ie(ot.start,N.width,4);it.start<=Rt+1&&St===wt&&ie(it.start+it.count-1,N.width,4)===St?ot.count=Math.max(ot.count,it.start+it.count-ot.start):(++Et,vt[Et]=it)}vt.length=Et+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,N.width);for(let X=0,ot=vt.length;X<ot;X++){let it=vt[X],Rt=Math.floor(it.start/4),St=Math.ceil(it.count/4),wt=Rt%N.width,qt=Math.floor(Rt/N.width),xt=St,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(i.TEXTURE_2D,0,wt,qt,xt,gt,Y,mt,N.data)}H.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Ce(H,N,Y){let mt=i.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),N.isData3DTexture&&(mt=i.TEXTURE_3D);let ut=$t(H,N),vt=N.source;e.bindTexture(mt,H.__webglTexture,i.TEXTURE0+Y);let Et=n.get(vt);if(vt.version!==Et.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){let gt=ve.getPrimaries(ve.workingColorSpace),Ft=N.colorSpace===gi?null:ve.getPrimaries(N.colorSpace),Yt=N.colorSpace===gi||gt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment);let nt=y(N.image,!1,s.maxTextureSize);nt=bt(N,nt);let Tt=r.convert(N.format,N.colorSpace),X=r.convert(N.type),ot=b(N.internalFormat,Tt,X,N.normalized,N.colorSpace,N.isVideoTexture);re(mt,N);let it,Rt=N.mipmaps,St=N.isVideoTexture!==!0,wt=Et.__version===void 0||ut===!0,qt=vt.dataReady,xt=M(N,nt);if(N.isDepthTexture)ot=x(N.format===qi,N.type),wt&&(St?e.texStorage2D(i.TEXTURE_2D,1,ot,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,ot,nt.width,nt.height,0,Tt,X,null));else if(N.isDataTexture)if(Rt.length>0){St&&wt&&e.texStorage2D(i.TEXTURE_2D,xt,ot,Rt[0].width,Rt[0].height);for(let gt=0,Ft=Rt.length;gt<Ft;gt++)it=Rt[gt],St?qt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,it.width,it.height,Tt,X,it.data):e.texImage2D(i.TEXTURE_2D,gt,ot,it.width,it.height,0,Tt,X,it.data);N.generateMipmaps=!1}else St?(wt&&e.texStorage2D(i.TEXTURE_2D,xt,ot,nt.width,nt.height),qt&&Re(N,nt,Tt,X)):e.texImage2D(i.TEXTURE_2D,0,ot,nt.width,nt.height,0,Tt,X,nt.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){St&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,ot,Rt[0].width,Rt[0].height,nt.depth);for(let gt=0,Ft=Rt.length;gt<Ft;gt++)if(it=Rt[gt],N.format!==mi)if(Tt!==null)if(St){if(qt)if(N.layerUpdates.size>0){let Yt=Ih(it.width,it.height,N.format,N.type);for(let Mt of N.layerUpdates){let ge=it.data.subarray(Mt*Yt/it.data.BYTES_PER_ELEMENT,(Mt+1)*Yt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Mt,it.width,it.height,1,Tt,ge)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,it.width,it.height,nt.depth,Tt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,ot,it.width,it.height,nt.depth,0,it.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,it.width,it.height,nt.depth,Tt,X,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,ot,it.width,it.height,nt.depth,0,Tt,X,it.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{St&&wt&&e.texStorage2D(i.TEXTURE_2D,xt,ot,Rt[0].width,Rt[0].height);for(let gt=0,Ft=Rt.length;gt<Ft;gt++)it=Rt[gt],N.format!==mi?Tt!==null?St?qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,it.width,it.height,Tt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,ot,it.width,it.height,0,it.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?qt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,it.width,it.height,Tt,X,it.data):e.texImage2D(i.TEXTURE_2D,gt,ot,it.width,it.height,0,Tt,X,it.data)}else if(N.isDataArrayTexture)if(St){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,ot,nt.width,nt.height,nt.depth),qt)if(N.layerUpdates.size>0){let gt=Ih(nt.width,nt.height,N.format,N.type);for(let Ft of N.layerUpdates){let Yt=nt.data.subarray(Ft*gt/nt.data.BYTES_PER_ELEMENT,(Ft+1)*gt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ft,nt.width,nt.height,1,Tt,X,Yt)}N.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Tt,X,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,nt.width,nt.height,nt.depth,0,Tt,X,nt.data);else if(N.isData3DTexture)St?(wt&&e.texStorage3D(i.TEXTURE_3D,xt,ot,nt.width,nt.height,nt.depth),qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Tt,X,nt.data)):e.texImage3D(i.TEXTURE_3D,0,ot,nt.width,nt.height,nt.depth,0,Tt,X,nt.data);else if(N.isFramebufferTexture){if(wt)if(St)e.texStorage2D(i.TEXTURE_2D,xt,ot,nt.width,nt.height);else{let gt=nt.width,Ft=nt.height;for(let Yt=0;Yt<xt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,ot,gt,Ft,0,Tt,X,null),gt>>=1,Ft>>=1}}else if(N.isHTMLTexture){if("texElementImage2D"in i){let gt=i.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),nt.parentNode!==gt){gt.appendChild(nt),f.add(N),gt.onpaint=Ft=>{let Yt=Ft.changedElements;for(let Mt of f)Yt.includes(Mt.image)&&(Mt.needsUpdate=!0)},gt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,nt);else{let Yt=i.RGBA,Mt=i.RGBA,ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Yt,Mt,ge,nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(St&&wt){let gt=Nt(Rt[0]);e.texStorage2D(i.TEXTURE_2D,xt,ot,gt.width,gt.height)}for(let gt=0,Ft=Rt.length;gt<Ft;gt++)it=Rt[gt],St?qt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Tt,X,it):e.texImage2D(i.TEXTURE_2D,gt,ot,Tt,X,it);N.generateMipmaps=!1}else if(St){if(wt){let gt=Nt(nt);e.texStorage2D(i.TEXTURE_2D,xt,ot,gt.width,gt.height)}qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,X,nt)}else e.texImage2D(i.TEXTURE_2D,0,ot,Tt,X,nt);S(N)&&N.mipmapsAutoUpdate===!0&&v(mt),Et.__version=vt.version,N.onUpdate&&N.onUpdate(N)}H.__version=N.version}function ze(H,N,Y){if(N.image.length!==6)return;let mt=$t(H,N),ut=N.source;e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+Y);let vt=n.get(ut);if(ut.version!==vt.__version||mt===!0){e.activeTexture(i.TEXTURE0+Y);let Et=ve.getPrimaries(ve.workingColorSpace),rt=N.colorSpace===gi?null:ve.getPrimaries(N.colorSpace),nt=N.colorSpace===gi||Et===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Tt=N.isCompressedTexture||N.image[0].isCompressedTexture,X=N.image[0]&&N.image[0].isDataTexture,ot=[];for(let Mt=0;Mt<6;Mt++)!Tt&&!X?ot[Mt]=y(N.image[Mt],!0,s.maxCubemapSize):ot[Mt]=X?N.image[Mt].image:N.image[Mt],ot[Mt]=bt(N,ot[Mt]);let it=ot[0],Rt=r.convert(N.format,N.colorSpace),St=r.convert(N.type),wt=b(N.internalFormat,Rt,St,N.normalized,N.colorSpace),qt=N.isVideoTexture!==!0,xt=vt.__version===void 0||mt===!0,gt=ut.dataReady,Ft=M(N,it);re(i.TEXTURE_CUBE_MAP,N);let Yt;if(N.isDepthTexture){if(wt=x(N.format===qi,N.type),xt)if(qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,it.width,it.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,wt,it.width,it.height,0,Rt,St,null)}else if(Tt){qt&&xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,wt,it.width,it.height);for(let Mt=0;Mt<6;Mt++){Yt=ot[Mt].mipmaps;for(let ge=0;ge<Yt.length;ge++){let qe=Yt[ge];N.format!==mi?Rt!==null?qt?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge,0,0,qe.width,qe.height,Rt,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge,wt,qe.width,qe.height,0,qe.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge,0,0,qe.width,qe.height,Rt,St,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge,wt,qe.width,qe.height,0,Rt,St,qe.data)}}}else{if(Yt=N.mipmaps,qt&&xt){Yt.length>0&&Ft++;let Mt=Nt(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,wt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(X){qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ot[Mt].width,ot[Mt].height,Rt,St,ot[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,wt,ot[Mt].width,ot[Mt].height,0,Rt,St,ot[Mt].data);for(let ge=0;ge<Yt.length;ge++){let ts=Yt[ge].image[Mt].image;qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge+1,0,0,ts.width,ts.height,Rt,St,ts.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge+1,wt,ts.width,ts.height,0,Rt,St,ts.data)}}else{qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Rt,St,ot[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,wt,Rt,St,ot[Mt]);for(let ge=0;ge<Yt.length;ge++){let qe=Yt[ge];qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge+1,0,0,Rt,St,qe.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge+1,wt,Rt,St,qe.image[Mt])}}}S(N)&&N.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),vt.__version=ut.version,N.onUpdate&&N.onUpdate(N)}H.__version=N.version}function st(H,N,Y,mt,ut,vt){let Et=r.convert(Y.format,Y.colorSpace),rt=r.convert(Y.type),nt=b(Y.internalFormat,Et,rt,Y.normalized,Y.colorSpace),Tt=n.get(N),X=n.get(Y);if(X.__renderTarget=N,!Tt.__hasExternalTextures){let ot=Math.max(1,N.width>>vt),it=Math.max(1,N.height>>vt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,vt,nt,ot,it,N.depth,0,Et,rt,null):e.texImage2D(ut,vt,nt,ot,it,0,Et,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,H),lt(N)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ut,X.__webglTexture,0,Ut(N)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,ut,X.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(H,N,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,H),N.depthBuffer){let mt=N.depthTexture,ut=mt&&mt.isDepthTexture?mt.type:null,vt=x(N.stencilBuffer,ut),Et=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(N)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(N),vt,N.width,N.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(N),vt,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,vt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,H)}else{let mt=N.textures;for(let ut=0;ut<mt.length;ut++){let vt=mt[ut],Et=r.convert(vt.format,vt.colorSpace),rt=r.convert(vt.type),nt=b(vt.internalFormat,Et,rt,vt.normalized,vt.colorSpace);lt(N)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(N),nt,N.width,N.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(N),nt,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,nt,N.width,N.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(H,N,Y){let mt=N.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,H),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(N.depthTexture);ut.__renderTarget=N;let vt=mt?N.depthTexture.image[0]:N.depthTexture.image;(!ut.__webglTexture||vt.width!==N.width||vt.height!==N.height)&&(vt.width=N.width,vt.height=N.height,N.depthTexture.needsUpdate=!0),mt?$(N.depthTexture,0):Q(N.depthTexture,0);let Et=ut.__webglTexture,rt=Ut(N),nt=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Tt=N.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(N.depthTexture.format===Vi)lt(N)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,nt,Et,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,nt,Et,0);else if(N.depthTexture.format===qi)lt(N)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,nt,Et,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,nt,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(H){let N=n.get(H),Y=H.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==H.depthTexture){let mt=H.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),mt){let ut=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,mt.removeEventListener("dispose",ut)};mt.addEventListener("dispose",ut),N.__depthDisposeCallback=ut}N.__boundDepthTexture=mt}if(H.depthTexture&&!N.__autoAllocateDepthBuffer)if(Y)for(let mt=0;mt<6;mt++)Gt(N.__webglFramebuffer[mt],H,mt);else H.texture.mipmaps.length>0?Gt(N.__webglFramebuffer[0],H,0):Gt(N.__webglFramebuffer,H,0);else if(Y){N.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[mt]),N.__webglDepthbuffer[mt]===void 0)N.__webglDepthbuffer[mt]=i.createRenderbuffer(),oe(N.__webglDepthbuffer[mt],H,!1);else{let ut=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=N.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,vt)}}else if(H.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=i.createRenderbuffer(),oe(N.__webglDepthbuffer,H,!1);else{let ut=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=N.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(H,N,Y){let mt=n.get(H);N!==void 0&&st(mt.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Xt(H)}function Z(H){let N=H.texture,Y=n.get(H),mt=n.get(N);H.addEventListener("dispose",C),T(H);let ut=H.textures,vt=H.isWebGLCubeRenderTarget===!0,Et=ut.length>1;if(Et||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=N.version,o.memory.textures++),vt){Y.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(N.mipmaps.length>0){Y.__webglFramebuffer[rt]=[];for(let nt=0;nt<N.mipmaps.length;nt++)Y.__webglFramebuffer[rt][nt]=i.createFramebuffer()}else Y.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(N.mipmaps.length>0){Y.__webglFramebuffer=[];for(let rt=0;rt<N.mipmaps.length;rt++)Y.__webglFramebuffer[rt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Et)for(let rt=0,nt=ut.length;rt<nt;rt++){let Tt=n.get(ut[rt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(H.samples>0&&lt(H)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let rt=0;rt<ut.length;rt++){let nt=ut[rt];Y.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[rt]);let Tt=r.convert(nt.format,nt.colorSpace),X=r.convert(nt.type),ot=b(nt.internalFormat,Tt,X,nt.normalized,nt.colorSpace,H.isXRRenderTarget===!0),it=Ut(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,ot,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(Y.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),re(i.TEXTURE_CUBE_MAP,N);for(let rt=0;rt<6;rt++)if(N.mipmaps.length>0)for(let nt=0;nt<N.mipmaps.length;nt++)st(Y.__webglFramebuffer[rt][nt],H,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,nt);else st(Y.__webglFramebuffer[rt],H,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);S(N)?v(i.TEXTURE_CUBE_MAP):N.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let rt=0,nt=ut.length;rt<nt;rt++){let Tt=ut[rt],X=n.get(Tt),ot=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(ot=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,X.__webglTexture),re(ot,Tt),st(Y.__webglFramebuffer,H,Tt,i.COLOR_ATTACHMENT0+rt,ot,0),S(Tt)&&v(ot)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(rt=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,mt.__webglTexture),re(rt,N),N.mipmaps.length>0)for(let nt=0;nt<N.mipmaps.length;nt++)st(Y.__webglFramebuffer[nt],H,N,i.COLOR_ATTACHMENT0,rt,nt);else st(Y.__webglFramebuffer,H,N,i.COLOR_ATTACHMENT0,rt,0);S(N)?v(rt):N.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),e.unbindTexture()}H.depthBuffer&&Xt(H)}function G(H){let N=H.textures;for(let Y=0,mt=N.length;Y<mt;Y++){let ut=N[Y];if(S(ut)&&ut.mipmapsAutoUpdate===!0){let vt=w(H),Et=n.get(ut).__webglTexture;e.bindTexture(vt,Et),v(vt),e.unbindTexture()}}}let Dt=[];function Ct(H){if(H.samples>0){if(lt(H)===!1){let N=H.textures,Y=H.width,mt=H.height,ut=i.COLOR_BUFFER_BIT,vt=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(H),rt=N.length>1;if(rt)for(let Tt=0;Tt<N.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Tt=0;Tt<N.length;Tt++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Tt]);let X=n.get(N[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,Y,mt,0,0,Y,mt,ut,i.NEAREST),c===!0&&(Dt.length=0,Dt.push(i.COLOR_ATTACHMENT0+Tt),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&Dt.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let Tt=0;Tt<N.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Tt]);let X=n.get(N[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,X,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){let N=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[N])}}}function Ut(H){return Math.min(s.maxSamples,H.samples)}function lt(H){let N=n.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function jt(H){let N=o.render.frame;h.get(H)!==N&&(h.set(H,N),H.update())}function bt(H,N){let Y=H.colorSpace,mt=H.format,ut=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||Y!==qr&&Y!==gi&&(ve.getTransfer(Y)===Le?(mt!==mi||ut!==Xn)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",Y)),N}function Nt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(a.width=H.naturalWidth||H.width,a.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(a.width=H.displayWidth,a.height=H.displayHeight):(a.width=H.width,a.height=H.height),a}this.allocateTextureUnit=tt,this.resetTextureUnits=z,this.getTextureUnits=O,this.setTextureUnits=V,this.setTexture2D=Q,this.setTexture2DArray=ht,this.setTexture3D=ct,this.setTextureCube=$,this.rebindTextures=ae,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=lt,this.dispose=U}function Yx(i,t){function e(n,s=gi){let r,o=ve.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===pi)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===_h)return i.RGB;if(n===mi)return i.RGBA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===vh)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===ps)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===ol||n===al||n===ll||n===cl||n===xo||n===hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===ol)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ll)return r.COMPRESSED_R11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xo)return r.COMPRESSED_RG11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===yl||n===_l||n===vl||n===Ml||n===bl||n===Sl||n===wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===El||n===Al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===Cl||n===yo||n===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`,Bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new no(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ti({vertexShader:Zx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new io(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",c=1,a=null,h=null,f=null,u=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new Bh,g={},y=e.getContextAttributes(),S=null,v=null,w=[],b=[],x=new Me,M=null,T=null,E=new Rn;E.viewport=new Xe;let L=new Rn;L.viewport=new Xe;let C=[E,L],B=new Wa,A=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=w[W];return Q===void 0&&(Q=new hr,w[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=w[W];return Q===void 0&&(Q=new hr,w[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=w[W];return Q===void 0&&(Q=new hr,w[W]=Q),Q.getHandSpace()};function P(W){let Q=b.indexOf(W.inputSource);if(Q===-1)return;let ht=w[Q];ht!==void 0&&(ht.update(W.inputSource,W.frame,a||o),ht.dispatchEvent({type:W.type,data:W.inputSource}))}function D(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",I);for(let W=0;W<w.length;W++){let Q=b[W];Q!==null&&(b[W]=null,w[W].disconnect(Q))}A=null,U=null,p.reset();for(let W in g)delete g[W];if(t.setRenderTarget(S),d=null,u=null,f=null,s=null,v=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),T!==null){let W=T.camera;W.fov=T.fov,W.zoom=T.zoom,W.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,n.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||o},this.setReferenceSpace=function(W){a=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",D),s.addEventListener("inputsourceschange",I),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,ct=null,$=null;y.depth&&($=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=y.stencil?qi:Vi,ct=y.stencil?Ns:fi);let yt={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Gn(u.textureWidth,u.textureHeight,{format:mi,type:Xn,depthTexture:new Wi(u.textureWidth,u.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ht={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Gn(d.framebufferWidth,d.framebufferHeight,{format:mi,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),a=null,o=await s.requestReferenceSpace(l),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function I(W){for(let Q=0;Q<W.removed.length;Q++){let ht=W.removed[Q],ct=b.indexOf(ht);ct>=0&&(b[ct]=null,w[ct].disconnect(ht))}for(let Q=0;Q<W.added.length;Q++){let ht=W.added[Q],ct=b.indexOf(ht);if(ct===-1){for(let yt=0;yt<w.length;yt++)if(yt>=b.length){b.push(ht),ct=yt;break}else if(b[yt]===null){b[yt]=ht,ct=yt;break}if(ct===-1)break}let $=w[ct];$&&$.connect(ht)}}function R(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Q=W.near,ht=W.far;p.texture!==null&&(p.depthNear>0&&(Q=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),B.near=L.near=E.near=Q,B.far=L.far=E.far=ht,(A!==B.near||U!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),A=B.near,U=B.far),B.layers.mask=W.layers.mask|6,E.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let ct=W.parent,$=B.cameras;R(B,ct);for(let yt=0;yt<$.length;yt++)R($[yt],ct);B.projectionMatrix.copy(E.projectionMatrix),B.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&W.isPerspectiveCamera&&(T={camera:W,fov:W.fov,zoom:W.zoom}),z(W,B,ct)};function z(W,Q,ht){ht===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(ht.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=wa*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(W){return g[W]};let O=null;function V(W,Q){if(h=Q.getViewerPose(a||o),m=Q,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let ct=!1;ht.length!==B.cameras.length&&(B.cameras.length=0,ct=!0);for(let _t=0;_t<ht.length;_t++){let re=ht[_t],$t=null;if(d!==null)$t=d.getViewport(re);else{let Re=f.getViewSubImage(u,re);$t=Re.viewport,_t===0&&(t.setRenderTargetTextures(v,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(v))}let ie=C[_t];ie===void 0&&(ie=new Rn,ie.layers.enable(_t),ie.viewport=new Xe,C[_t]=ie),ie.matrix.fromArray(re.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(re.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set($t.x,$t.y,$t.width,$t.height),_t===0&&(B.matrix.copy(ie.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ct===!0&&B.cameras.push(ie)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let _t=f.getDepthInformation(ht[0]);_t&&_t.isValid&&_t.texture&&p.init(_t,s.renderState)}if($&&$.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let _t=0;_t<ht.length;_t++){let re=ht[_t].camera;if(re){let $t=g[re];$t||($t=new no,g[re]=$t);let ie=f.getCameraImage(re);$t.sourceTexture=ie}}}}for(let ht=0;ht<w.length;ht++){let ct=b[ht],$=w[ht];ct!==null&&$!==void 0&&$.update(ct,Q,a||o)}O&&O(W,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),m=null}let tt=new Sf;tt.setAnimationLoop(V),this.setAnimationLoop=function(W){O=W},this.dispose=function(){}}},Kx=new Bt,Nf=new he;Nf.set(-1,0,0,0,1,0,0,0,1);function $x(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ah(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,S,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&l(p,g)):g.isPointsMaterial?c(p,g,y,S):g.isSpriteMaterial?a(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Cn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Cn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),S=y.envMap,v=y.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Nf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function l(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,y,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=S*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Cn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jx(i,t,e,n){let s={},r={};function o(y,S){let v=S.program;n.uniformBlockBinding(y,v,s[y.id])}function l(y,S){let v=s[y.id];v===void 0&&(m(y),v=c(y),s[y.id]=v,y.addEventListener("dispose",p));let w=S.program;n.updateUBOMapping(y,w);let b=t.render.frame;r[y.id]!==b&&(a(y),r[y.id]=b)}function c(y){let S=i.createBuffer(),v=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function a(y){let S=s[y.id],v=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,x=v.length;b<x;b++){let M=v[b];if(Array.isArray(M))for(let T=0,E=M.length;T<E;T++)h(M[T],b,T,w);else h(M,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,v,w){if(u(y,S,v,w)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let T=0;T<x.length;T++){let E=x[T],L=_(E,!0);f(E,y.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function f(y,S,v){typeof y=="number"||typeof y=="boolean"?S[v]=y:y.isMatrix3?(S[v]=y.elements[0],S[v+1]=y.elements[1],S[v+2]=y.elements[2],S[v+3]=0,S[v+4]=y.elements[3],S[v+5]=y.elements[4],S[v+6]=y.elements[5],S[v+7]=0,S[v+8]=y.elements[6],S[v+9]=y.elements[7],S[v+10]=y.elements[8],S[v+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-v),v):y.toArray(S,v)}function u(y,S,v,w){let b=y.value,x=S+"_"+v;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let M=w[x],T=!1;for(let E=0;E<b.length;E++)d(b[E],M,E)===!0&&(T=!0);return T}return d(b,w,x)}function d(y,S,v){if(S[v]===void 0)return typeof y=="number"||typeof y=="boolean"?S[v]=y:ArrayBuffer.isView(y)?S[v]=y.slice():S[v]=y.clone(),!0;{let w=S[v];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function m(y){let S=y.uniforms,v=0,w=16;for(let x=0,M=S.length;x<M;x++){let T=Array.isArray(S[x])?S[x]:[S[x]];for(let E=0,L=T.length;E<L;E++){let C=T[E],B=Array.isArray(C.value)?C.value:[C.value],A=Array.isArray(S[x])||Array.isArray(C.value),U=v;for(let D=0,I=B.length;D<I;D++){let R=B[D],z=_(R,A),O=v%w,V=O%z.boundary,tt=O+V;v+=V,tt!==0&&w-tt<z.storage&&(v+=w-tt),D===0&&(U=v),v+=z.storage}let P=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new P((v-U)/Float32Array.BYTES_PER_ELEMENT),C.__offset=U}}let b=v%w;return b>0&&(v+=w-b),y.__size=v,y.__cache={},this}function _(y,S){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):le("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let S=y.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:g}}var Qx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function ty(){return Ai===null&&(Ai=new Ra(Qx,16,16,ps,pi),Ai.name="DFG_LUT",Ai.minFilter=mn,Ai.magFilter=mn,Ai.wrapS=Si,Ai.wrapT=Si,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var kl=class{constructor(t={}){let{canvas:e=qu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:a=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Xn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=d,p=new Set([tl,Qa,ja]),g=new Set([Xn,fi,yr,Ns,Ka,$a]),y=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,b=null,x=[],M=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,C=null,B=null,A=null,U=null;this._outputColorSpace=bn;let P=0,D=0,I=null,R=-1,z=null,O=new Xe,V=new Xe,tt=null,W=new Te(0),Q=0,ht=e.width,ct=e.height,$=1,yt=null,At=null,_t=new Xe(0,0,ht,ct),re=new Xe(0,0,ht,ct),$t=!1,ie=new Cs,Re=new Ca,Ce=!1,ze=!1,st=new Bt,oe=new J,Gt=new Xe,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function Z(){return I===null?$:1}let G=n;function Dt(k,q){return e.getContext(k,q)}let Ct,Ut,lt,jt,bt,Nt,H,N,Y,mt,ut,vt,Et,rt,nt,Tt,X,ot,it,Rt,St,wt,qt;try{let k={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:a,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),G===null){let q="webgl2";if(G=Dt(q,k),G===null)throw Dt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(k){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),ce("WebGLRenderer: "+k.message),k}function xt(){Ct=new u2(G),Ct.init(),St=new Yx(G,Ct),Ut=new t2(G,Ct,t,St),lt=new Xx(G,Ct),Ut.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),B=G.createFramebuffer(),A=G.createFramebuffer(),U=G.createFramebuffer(),jt=new p2(G),bt=new Px,Nt=new qx(G,Ct,lt,bt,Ut,St,jt),H=new h2(E),N=new gm(G),wt=new jg(G,N),Y=new f2(G,N,jt,wt),mt=new g2(G,Y,N,wt,jt),ot=new m2(G,Ut,Nt),nt=new e2(bt),ut=new Ix(E,H,Ct,Ut,wt,nt),vt=new $x(E,bt),Et=new Nx,rt=new Bx(Ct),X=new $g(E,H,lt,mt,m,c),Tt=new Wx(E,mt,Ut),qt=new jx(G,jt,Ut,lt),it=new Qg(G,Ct,jt),Rt=new d2(G,Ct,jt),jt.programs=ut.programs,E.capabilities=Ut,E.extensions=Ct,E.properties=bt,E.renderLists=Et,E.shadowMap=Tt,E.state=lt,E.info=jt}_!==Xn&&(T=new y2(_,e.width,e.height,l,s,r));let gt=new zh(E,G);this.xr=gt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let k=Ct.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=Ct.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(k){k!==void 0&&($=k,this.setSize(ht,ct,!1))},this.getSize=function(k){return k.set(ht,ct)},this.setSize=function(k,q,et=!0){if(gt.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=k,ct=q,e.width=Math.floor(k*$),e.height=Math.floor(q*$),et===!0&&(e.style.width=k+"px",e.style.height=q+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,k,q)},this.getDrawingBufferSize=function(k){return k.set(ht*$,ct*$).floor()},this.setDrawingBufferSize=function(k,q,et){ht=k,ct=q,$=et,e.width=Math.floor(k*et),e.height=Math.floor(q*et),this.setViewport(0,0,k,q)},this.setEffects=function(k){if(_===Xn){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let q=0;q<k.length;q++)if(k[q].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(O)},this.getViewport=function(k){return k.copy(_t)},this.setViewport=function(k,q,et,K){k.isVector4?_t.set(k.x,k.y,k.z,k.w):_t.set(k,q,et,K),lt.viewport(O.copy(_t).multiplyScalar(Z()).round())},this.getScissor=function(k){return k.copy(re)},this.setScissor=function(k,q,et,K){k.isVector4?re.set(k.x,k.y,k.z,k.w):re.set(k,q,et,K),lt.scissor(V.copy(re).multiplyScalar(Z()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(k){lt.setScissorTest($t=k)},this.setOpaqueSort=function(k){yt=k},this.setTransparentSort=function(k){At=k},this.getClearColor=function(k){return k.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(k=!0,q=!0,et=!0){let K=0;if(k){let j=!1;if(I!==null){let Pt=I.texture.format;j=p.has(Pt)}if(j){let Pt=I.texture.type,Ht=g.has(Pt),It=X.getClearColor(),Ot=X.getClearAlpha(),Zt=It.r,fe=It.g,ye=It.b;Ht?(y[0]=Zt,y[1]=fe,y[2]=ye,y[3]=Ot,G.clearBufferuiv(G.COLOR,0,y)):(S[0]=Zt,S[1]=fe,S[2]=ye,S[3]=Ot,G.clearBufferiv(G.COLOR,0,S))}else K|=G.COLOR_BUFFER_BIT}q&&(K|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(K|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&G.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),C=k},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),X.dispose(),Et.dispose(),rt.dispose(),Nt.dispose(),bt.dispose(),H.dispose(),mt.dispose(),Y.dispose(),wt.dispose(),qt.dispose(),ut.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",F0),gt.removeEventListener("sessionend",B0),vs.stop()};function Ft(k){k.preventDefault(),Th("WebGLRenderer: Context Lost."),L=!0}function Yt(){Th("WebGLRenderer: Context Restored."),L=!1;let k=jt.autoReset,q=Tt.enabled,et=Tt.autoUpdate,K=Tt.needsUpdate,j=Tt.type;xt(),jt.autoReset=k,Tt.enabled=q,Tt.autoUpdate=et,Tt.needsUpdate=K,Tt.type=j}function Mt(k){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function ge(k){let q=k.target;q.removeEventListener("dispose",ge),qe(q)}function qe(k){ts(k),bt.remove(k)}function ts(k){let q=bt.get(k).programs;q!==void 0&&(q.forEach(function(et){ut.releaseProgram(et)}),k.isShaderMaterial&&ut.releaseShaderCache(k))}this.renderBufferDirect=function(k,q,et,K,j,Pt){q===null&&(q=Xt);let Ht=j.isMesh&&j.matrixWorld.determinantAffine()<0,It=Cp(k,q,et,K,j);lt.setMaterial(K,Ht);let Ot=et.index,Zt=1;if(K.wireframe===!0){if(Ot=Y.getWireframeAttribute(et),Ot===void 0)return;Zt=2}let fe=et.drawRange,ye=et.attributes.position,Vt=fe.start*Zt,_e=(fe.start+fe.count)*Zt;Pt!==null&&(Vt=Math.max(Vt,Pt.start*Zt),_e=Math.min(_e,(Pt.start+Pt.count)*Zt)),Ot!==null?(Vt=Math.max(Vt,0),_e=Math.min(_e,Ot.count)):ye!=null&&(Vt=Math.max(Vt,0),_e=Math.min(_e,ye.count));let Ke=_e-Vt;if(Ke<0||Ke===1/0)return;wt.setup(j,K,It,et,Ot);let Fe,Oe=it;if(Ot!==null&&(Fe=N.get(Ot),Oe=Rt,Oe.setIndex(Fe)),j.isMesh)K.wireframe===!0?(lt.setLineWidth(K.wireframeLinewidth*Z()),Oe.setMode(G.LINES)):Oe.setMode(G.TRIANGLES);else if(j.isLine){let yn=K.linewidth;yn===void 0&&(yn=1),lt.setLineWidth(yn*Z()),j.isLineSegments?Oe.setMode(G.LINES):j.isLineLoop?Oe.setMode(G.LINE_LOOP):Oe.setMode(G.LINE_STRIP)}else j.isPoints?Oe.setMode(G.POINTS):j.isSprite&&Oe.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))Oe.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let yn=j._multiDrawStarts,Wt=j._multiDrawCounts,An=j._multiDrawCount,Ie=Ot?N.get(Ot).bytesPerElement:1,Ms=bt.get(K).currentProgram.getUniforms();for(let _n=0;_n<An;_n++)Ms.setValue(G,"_gl_DrawID",_n),Oe.render(yn[_n]/Ie,Wt[_n])}else if(j.isInstancedMesh)Oe.renderInstances(Vt,Ke,j.count);else if(et.isInstancedBufferGeometry){let yn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Wt=Math.min(et.instanceCount,yn);Oe.renderInstances(Vt,Ke,Wt)}else Oe.render(Vt,Ke)};function O0(k,q,et,K){C!==null&&k.isNodeMaterial&&C.setObject(K,k),Ce===!0&&nt.setState(k,et,!1),k.transparent===!0&&k.side===ei&&k.forceSinglePass===!1?(k.side=Cn,k.needsUpdate=!0,Br(k,q,K),k.side=ds,k.needsUpdate=!0,Br(k,q,K),k.side=ei):Br(k,q,K)}this.compile=function(k,q,et=null){et===null&&(et=k),C!==null&&C.renderStart(k,q,et),b=rt.get(et),b.init(q),M.push(b),et.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),k!==et&&k.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),b.setupLights(),C!==null&&C.updateLights(b.state.lightsArray),ze=this.localClippingEnabled,Ce=nt.init(this.clippingPlanes,ze),Ce===!0&&nt.setGlobalState(this.clippingPlanes,q),C!==null&&Tt.render(b.state.shadowsArray,et,q);let K=new Set;return k.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Pt=j.material;if(Pt)if(Array.isArray(Pt))for(let Ht=0;Ht<Pt.length;Ht++){let It=Pt[Ht];O0(It,et,q,j),K.add(It)}else O0(Pt,et,q,j),K.add(Pt)}),b=M.pop(),C!==null&&C.renderEnd(),K},this.compileAsync=function(k,q,et=null){let K=this.compile(k,q,et);return new Promise(j=>{function Pt(){if(K.forEach(function(Ht){let Ot=bt.get(Ht).currentProgram;(Ot===void 0||Ot.isReady())&&K.delete(Ht)}),K.size===0){j(k);return}setTimeout(Pt,10)}Ct.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Sc=null;function Ap(k){Sc&&Sc(k)}function F0(){vs.stop()}function B0(){vs.start()}let vs=new Sf;vs.setAnimationLoop(Ap),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(k){Sc=k,gt.setAnimationLoop(k),k===null?vs.stop():vs.start()},gt.addEventListener("sessionstart",F0),gt.addEventListener("sessionend",B0),this.render=function(k,q){if(q!==void 0&&q.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;C!==null&&C.renderStart(k,q);let et=gt.enabled===!0&&gt.isPresenting===!0,K=T!==null&&(I===null||et)&&T.begin(E,I);if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(q),q=gt.getCamera()),k.isScene===!0&&k.onBeforeRender(E,k,q,I),b=rt.get(k,M.length),b.init(q),b.state.textureUnits=Nt.getTextureUnits(),M.push(b),st.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Re.setFromArrayCamera(q):ie.setFromProjectionMatrix(st,jn,q.reversedDepth),ze=this.localClippingEnabled,Ce=nt.init(this.clippingPlanes,ze),w=Et.get(k,x.length),w.init(),x.push(w),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Ht=E.xr.getDepthSensingMesh();Ht!==null&&wc(Ht,q,-1/0,E.sortObjects)}wc(k,q,0,E.sortObjects),w.finish(),C!==null&&C.updateLights(b.state.lightsArray),E.sortObjects===!0&&w.sort(yt,At),ae=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,ae&&X.addToRenderList(w,k),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&nt.beginShadows();let j=b.state.shadowsArray;if(Tt.render(j,k,q),Ce===!0&&nt.endShadows(),(K&&T.hasRenderPass())===!1){let Ht=w.opaque,It=w.transmissive;if(b.setupLights(),q.isArrayCamera){let Ot=q.cameras;if(It.length>0)for(let Zt=0,fe=Ot.length;Zt<fe;Zt++){let ye=Ot[Zt];H0(Ht,It,k,ye)}ae&&X.render(k);for(let Zt=0,fe=Ot.length;Zt<fe;Zt++){let ye=Ot[Zt];z0(w,k,ye,ye.viewport)}}else It.length>0&&H0(Ht,It,k,q),ae&&X.render(k),z0(w,k,q)}I!==null&&D===0&&(Nt.updateMultisampleRenderTarget(I),Nt.updateRenderTargetMipmap(I)),K&&T.end(E),k.isScene===!0&&k.onAfterRender(E,k,q),wt.resetDefaultState(),R=-1,z=null,M.pop(),M.length>0?(b=M[M.length-1],Nt.setTextureUnits(b.state.textureUnits),Ce===!0&&nt.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,C!==null&&C.renderEnd()};function wc(k,q,et,K){if(k.visible===!1)return;if(k.layers.test(q.layers)){if(k.isGroup)et=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(q);else if(k.isLight)b.pushLight(k),k.castShadow&&b.pushShadow(k);else if(k.isSprite){let Ht=q.isArrayCamera?Re:ie;if(!k.frustumCulled||k.intersectsFrustum(Ht)){K&&Gt.setFromMatrixPosition(k.matrixWorld).applyMatrix4(st);let It=mt.update(k),Ot=k.material;Ot.visible&&w.push(k,It,Ot,et,Gt.z,null,q)}}else if(k.isMesh||k.isLine||k.isPoints){let Ht=q.isArrayCamera?Re:ie;if(!k.frustumCulled||k.intersectsFrustum(Ht)){let It=mt.update(k),Ot=k.material;if(K&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Gt.copy(k.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Gt.copy(It.boundingSphere.center)),Gt.applyMatrix4(k.matrixWorld).applyMatrix4(st)),Array.isArray(Ot)){let Zt=It.groups;for(let fe=0,ye=Zt.length;fe<ye;fe++){let Vt=Zt[fe],_e=Ot[Vt.materialIndex];_e&&_e.visible&&w.push(k,It,_e,et,Gt.z,Vt,q)}}else Ot.visible&&w.push(k,It,Ot,et,Gt.z,null,q)}}}let Pt=k.children;for(let Ht=0,It=Pt.length;Ht<It;Ht++)wc(Pt[Ht],q,et,K)}function z0(k,q,et,K){let{opaque:j,transmissive:Pt,transparent:Ht}=k;b.setupLightsView(et),Ce===!0&&nt.setGlobalState(E.clippingPlanes,et),K&&lt.viewport(O.copy(K)),j.length>0&&Xo(j,q,et),Pt.length>0&&Xo(Pt,q,et),Ht.length>0&&Xo(Ht,q,et),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function H0(k,q,et,K){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){let Vt=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new Gn(1,1,{generateMipmaps:!0,type:Vt?pi:Xn,minFilter:ui,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Pt=b.state.transmissionRenderTarget[K.id],Ht=K.viewport||O;Pt.setSize(Ht.z*E.transmissionResolutionScale,Ht.w*E.transmissionResolutionScale);let It=E.getRenderTarget(),Ot=E.getActiveCubeFace(),Zt=E.getActiveMipmapLevel();E.setRenderTarget(Pt),E.getClearColor(W),Q=E.getClearAlpha(),Q<1&&E.setClearColor(16777215,.5),E.clear(),ae&&X.render(et);let fe=E.toneMapping;E.toneMapping=Ei;let ye=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),Ce===!0&&nt.setGlobalState(E.clippingPlanes,K),Xo(k,et,K),Nt.updateMultisampleRenderTarget(Pt),Nt.updateRenderTargetMipmap(Pt),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let _e=0,Ke=q.length;_e<Ke;_e++){let Fe=q[_e],{object:Oe,geometry:yn,material:Wt,group:An}=Fe;if(Wt.side===ei&&Oe.layers.test(K.layers)){let Ie=Wt.side;Wt.side=Cn,Wt.needsUpdate=!0,G0(Oe,et,K,yn,Wt,An),Wt.side=Ie,Wt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Nt.updateMultisampleRenderTarget(Pt),Nt.updateRenderTargetMipmap(Pt))}E.setRenderTarget(It,Ot,Zt),E.setClearColor(W,Q),ye!==void 0&&(K.viewport=ye),E.toneMapping=fe}function Xo(k,q,et){let K=q.isScene===!0?q.overrideMaterial:null;for(let j=0,Pt=k.length;j<Pt;j++){let Ht=k[j],{object:It,geometry:Ot,group:Zt}=Ht,fe=Ht.material;fe.allowOverride===!0&&K!==null&&(fe=K),It.layers.test(et.layers)&&G0(It,q,et,Ot,fe,Zt)}}function G0(k,q,et,K,j,Pt){C!==null&&j.isNodeMaterial&&C.setObject(k,j),k.onBeforeRender(E,q,et,K,j,Pt),k.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),j.onBeforeRender(E,q,et,K,k,Pt),j.transparent===!0&&j.side===ei&&j.forceSinglePass===!1?(j.side=Cn,j.needsUpdate=!0,E.renderBufferDirect(et,q,K,j,k,Pt),j.side=ds,j.needsUpdate=!0,E.renderBufferDirect(et,q,K,j,k,Pt),j.side=ei):E.renderBufferDirect(et,q,K,j,k,Pt),k.onAfterRender(E,q,et,K,j,Pt)}function V0(k){let q=0;for(let et of k)et.texture!==null&&q++;return q}function Br(k,q,et){q.isScene!==!0&&(q=Xt);let K=bt.get(k),j=b.state.lights,Pt=b.state.shadowsArray,Ht=j.state.version,It=ut.getParameters(k,j.state,Pt,q,et,b.state.lightProbeGridArray),Ot=ut.getProgramCacheKey(It),Zt=K.programs;K.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?q.environment:null,K.fog=q.fog;let fe=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;K.envMap=H.get(k.envMap||K.environment,fe),K.envMapRotation=K.environment!==null&&k.envMap===null?q.environmentRotation:k.envMapRotation,Zt===void 0&&(k.addEventListener("dispose",ge),Zt=new Map,K.programs=Zt,K.programVariants=new Map);let ye=Zt.get(Ot);if(ye!==void 0){if(K.currentProgram===ye&&K.lightsStateVersion===Ht)return X0(k,It),ye}else It.uniforms=ut.getUniforms(k),C!==null&&k.isNodeMaterial&&C.build(k,et,It),k.onBeforeCompile(It,E),ye=ut.acquireProgram(It,Ot),Zt.set(Ot,ye),K.uniforms=It.uniforms;let Vt=K.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Vt.clippingPlanes=nt.uniform),X0(k,It),K.needsLights=Pp(k),K.lightsStateVersion=Ht,K.needsLights&&(Vt.ambientLightColor.value=j.state.ambient,Vt.lightProbe.value=j.state.probe,Vt.sunLights.value=j.state.sun,Vt.sunLightShadows.value=j.state.sunShadow,Vt.directionalLights.value=j.state.directional,Vt.directionalLightShadows.value=j.state.directionalShadow,Vt.spotLights.value=j.state.spot,Vt.spotLightShadows.value=j.state.spotShadow,Vt.rectAreaLights.value=j.state.rectArea,Vt.ltc_1.value=j.state.rectAreaLTC1,Vt.ltc_2.value=j.state.rectAreaLTC2,Vt.pointLights.value=j.state.point,Vt.pointLightShadows.value=j.state.pointShadow,Vt.hemisphereLights.value=j.state.hemi,Vt.sunShadowMatrix.value=j.state.sunShadowMatrix,Vt.sunShadowCascade.value=j.state.sunShadowCascade,Vt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Vt.spotLightMatrix.value=j.state.spotLightMatrix,Vt.spotLightMap.value=j.state.spotLightMap,Vt.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=V0(b.state.lightProbeGridArray),K.currentProgram=ye,K.uniformsList=null,ye}function Rp(k,q,et,K,j){let Pt=bt.get(k),Ht=Pt.currentProgram.id+","+K+","+j,It=Pt.programVariants.get(Ht);return It===void 0?(It=Br(k,q,et),Pt.programVariants.set(Ht,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=K,Pt.toneMapping=j),It}function W0(k){if(k.uniformsList===null){let q=k.currentProgram.getUniforms();k.uniformsList=_r.seqWithValue(q.seq,k.uniforms)}return k.uniformsList}function X0(k,q){let et=bt.get(k);et.outputColorSpace=q.outputColorSpace,et.batching=q.batching,et.batchingColor=q.batchingColor,et.instancing=q.instancing,et.instancingColor=q.instancingColor,et.instancingMorph=q.instancingMorph,et.skinning=q.skinning,et.morphTargets=q.morphTargets,et.morphNormals=q.morphNormals,et.morphColors=q.morphColors,et.morphTargetsCount=q.morphTargetsCount,et.numClippingPlanes=q.numClippingPlanes,et.numIntersection=q.numClipIntersection,et.vertexAlphas=q.vertexAlphas,et.vertexTangents=q.vertexTangents,et.toneMapping=q.toneMapping}function Cp(k,q,et,K,j){q.isScene!==!0&&(q=Xt),Nt.resetTextureUnits();let Pt=q.fog,Ht=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?q.environment:null,It=I===null?E.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ve.workingColorSpace,Ot=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Zt=H.get(K.envMap||Ht,Ot),fe=K.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ye=!!et.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Vt=!!et.morphAttributes.position,_e=!!et.morphAttributes.normal,Ke=!!et.morphAttributes.color,Fe=Ei;K.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Fe=E.toneMapping);let Oe=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,yn=Oe!==void 0?Oe.length:0,Wt=bt.get(K),An=b.state.lights;if(Ce===!0&&(ze===!0||k!==z)){let We=k===z&&K.id===R;nt.setState(K,k,We)}let Ie=!1,Ms=!1;K.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==An.state.version||j.isBatchedMesh&&Wt.batching===!1||!j.isBatchedMesh&&Wt.batching===!0||j.isBatchedMesh&&Wt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Wt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Wt.instancing===!1||!j.isInstancedMesh&&Wt.instancing===!0||j.isSkinnedMesh&&Wt.skinning===!1||!j.isSkinnedMesh&&Wt.skinning===!0||j.isInstancedMesh&&Wt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Wt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Wt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Wt.instancingMorph===!1&&j.morphTexture!==null||Wt.envMap!==Zt||K.fog===!0&&Wt.fog!==Pt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==nt.numPlanes||Wt.numIntersection!==nt.numIntersection)||Wt.vertexAlphas!==fe||Wt.vertexTangents!==ye||Wt.morphTargets!==Vt||Wt.morphNormals!==_e||Wt.morphColors!==Ke||Wt.morphTargetsCount!==yn||Wt.numLightProbeGrids!==V0(b.state.lightProbeGridArray)?Ie=!0:(Wt.outputColorSpace!==It||Wt.toneMapping!==Fe)&&(Ms=!0):(Ie=!0,Wt.__version=K.version);let _n=Wt.currentProgram;(Ie===!0||Ms===!0)&&(_n=Ms===!0?Rp(K,q,j,It,Fe):Br(K,q,j),C&&K.isNodeMaterial&&C.onUpdateProgram(K,_n,Wt));let qo=!1,es=!1,bs=!1,Ee=_n.getUniforms(),pn=Wt.uniforms;if(lt.useProgram(_n.program)&&(qo=!0,es=!0,bs=!0),K.id!==R&&(R=K.id,es=!0),qo||z!==k){lt.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Ee.setValue(G,"projectionMatrix",k.projectionMatrix),Ee.setValue(G,"viewMatrix",k.matrixWorldInverse);let rn=Ee.map.cameraPosition;rn!==void 0&&rn.setValue(G,oe.setFromMatrixPosition(k.matrixWorld)),Ut.logarithmicDepthBuffer&&Ee.setValue(G,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ee.setValue(G,"isOrthographic",k.isOrthographicCamera===!0),z!==k&&(z=k,es=!0,bs=!0)}if(Wt.needsLights&&(An.state.sunShadowMap.length>0&&Ee.setValue(G,"sunShadowMap",An.state.sunShadowMap,Nt),An.state.directionalShadowMap.length>0&&Ee.setValue(G,"directionalShadowMap",An.state.directionalShadowMap,Nt),An.state.spotShadowMap.length>0&&Ee.setValue(G,"spotShadowMap",An.state.spotShadowMap,Nt),An.state.pointShadowMap.length>0&&Ee.setValue(G,"pointShadowMap",An.state.pointShadowMap,Nt)),j.isSkinnedMesh){Ee.setOptional(G,j,"bindMatrix"),Ee.setOptional(G,j,"bindMatrixInverse");let We=j.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Ee.setValue(G,"boneTexture",We.boneTexture,Nt))}j.isBatchedMesh&&(Ee.setOptional(G,j,"batchingTexture"),Ee.setValue(G,"batchingTexture",j._matricesTexture,Nt),Ee.setOptional(G,j,"batchingIdTexture"),Ee.setValue(G,"batchingIdTexture",j._indirectTexture,Nt),Ee.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&Ee.setValue(G,"batchingColorTexture",j._colorsTexture,Nt));let oi=et.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&ot.update(j,et,_n),(es||Wt.receiveShadow!==j.receiveShadow)&&(Wt.receiveShadow=j.receiveShadow,Ee.setValue(G,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&q.environment!==null&&(pn.envMapIntensity.value=q.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=ty()),es){if(Ee.setValue(G,"toneMappingExposure",E.toneMappingExposure),Wt.needsLights&&Ip(pn,bs),Pt&&K.fog===!0&&vt.refreshFogUniforms(pn,Pt),vt.refreshMaterialUniforms(pn,K,$,ct,b.state.transmissionRenderTarget[k.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let We=v,rn=0;for(let Ui of b.state.lightProbeGridArray)Ui.texture!==null&&(We.textures[rn]=Ui.texture,We.min[rn]=Ui.boundingBox.min,We.max[rn]=Ui.boundingBox.max,We.resolution[rn]=Ui.resolution,rn++);for(let Ui in We)We[Ui].length=rn;pn.probesSH.value=We.textures,pn.probesMin.value=We.min,pn.probesMax.value=We.max,pn.probesResolution.value=We.resolution}_r.upload(G,W0(Wt),pn,Nt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(_r.upload(G,W0(Wt),pn,Nt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ee.setValue(G,"center",j.center),Ee.setValue(G,"modelViewMatrix",j.modelViewMatrix),Ee.setValue(G,"normalMatrix",j.normalMatrix),Ee.setValue(G,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let We=K.uniformsGroups;for(let rn=0,Ui=We.length;rn<Ui;rn++){let Y0=We[rn];qt.update(Y0,_n),qt.bind(Y0,_n)}}return _n}function Ip(k,q){k.ambientLightColor.needsUpdate=q,k.lightProbe.needsUpdate=q,k.sunLights.needsUpdate=q,k.sunLightShadows.needsUpdate=q,k.directionalLights.needsUpdate=q,k.directionalLightShadows.needsUpdate=q,k.pointLights.needsUpdate=q,k.pointLightShadows.needsUpdate=q,k.spotLights.needsUpdate=q,k.spotLightShadows.needsUpdate=q,k.rectAreaLights.needsUpdate=q,k.hemisphereLights.needsUpdate=q}function Pp(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(k,q,et){let K=bt.get(k);K.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),bt.get(k.texture).__webglTexture=q,bt.get(k.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:et,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,q){let et=bt.get(k);et.__webglFramebuffer=q,et.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(k,q=0,et=0){I=k,P=q,D=et;let K=null,j=!1,Pt=!1;if(k){let It=bt.get(k);if(It.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(G.FRAMEBUFFER,It.__webglFramebuffer),O.copy(k.viewport),V.copy(k.scissor),tt=k.scissorTest,lt.viewport(O),lt.scissor(V),lt.setScissorTest(tt),R=-1;return}else if(It.__webglFramebuffer===void 0)Nt.setupRenderTarget(k);else if(It.__hasExternalTextures)Nt.rebindTextures(k,bt.get(k.texture).__webglTexture,bt.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let fe=k.depthTexture;if(It.__boundDepthTexture!==fe){if(fe!==null&&bt.has(fe)&&(k.width!==fe.image.width||k.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(k)}}let Ot=k.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Pt=!0);let Zt=bt.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Zt[q])?K=Zt[q][et]:K=Zt[q],j=!0):k.samples>0&&Nt.useMultisampledRTT(k)===!1?K=bt.get(k).__webglMultisampledFramebuffer:Array.isArray(Zt)?K=Zt[et]:K=Zt,O.copy(k.viewport),V.copy(k.scissor),tt=k.scissorTest}else O.copy(_t).multiplyScalar($).floor(),V.copy(re).multiplyScalar($).floor(),tt=$t;if(et!==0&&(K=B),lt.bindFramebuffer(G.FRAMEBUFFER,K)&&lt.drawBuffers(k,K),lt.viewport(O),lt.scissor(V),lt.setScissorTest(tt),j){let It=bt.get(k.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+q,It.__webglTexture,et)}else if(Pt){let It=q;for(let Ot=0;Ot<k.textures.length;Ot++){let Zt=bt.get(k.textures[Ot]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ot,Zt.__webglTexture,et,It)}}else if(k!==null&&et!==0){let It=bt.get(k.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,It.__webglTexture,et)}R=-1};function q0(k){let q=bt.get(k);return(q.__readFormat!==k.format||q.__readType!==k.type)&&(q.__readFormat=k.format,q.__readType=k.type,q.__formatReadable=Ut.textureFormatReadable(k.format),q.__typeReadable=Ut.textureTypeReadable(k.type)),q}this.readRenderTargetPixels=function(k,q,et,K,j,Pt,Ht,It=0){if(!(k&&k.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=bt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ot=Ot[Ht],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){lt.bindFramebuffer(G.FRAMEBUFFER,Ot);try{let Zt=k.textures[It],fe=Zt.format,ye=Zt.type;k.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+It);let Vt=q0(Zt);if(Vt.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=k.width-K&&et>=0&&et<=k.height-j&&G.readPixels(q,et,K,j,St.convert(fe),St.convert(ye),Pt)}finally{let Zt=I!==null?bt.get(I).__webglFramebuffer:null;lt.bindFramebuffer(G.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(k,q,et,K,j,Pt,Ht,It=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=bt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ot=Ot[Ht],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(q>=0&&q<=k.width-K&&et>=0&&et<=k.height-j){lt.bindFramebuffer(G.FRAMEBUFFER,Ot);let Zt=k.textures[It],fe=Zt.format,ye=Zt.type;k.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+It);let Vt=q0(Zt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,_e),G.bufferData(G.PIXEL_PACK_BUFFER,Pt.byteLength,G.STREAM_READ),G.readPixels(q,et,K,j,St.convert(fe),St.convert(ye),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Ke=I!==null?bt.get(I).__webglFramebuffer:null;lt.bindFramebuffer(G.FRAMEBUFFER,Ke);let Fe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Zu(G,Fe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,_e),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Pt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(_e),G.deleteSync(Fe),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,q=null,et=0){let K=Math.pow(2,-et),j=Math.floor(k.image.width*K),Pt=Math.floor(k.image.height*K),Ht=q!==null?q.x:0,It=q!==null?q.y:0;Nt.setTexture2D(k,0),G.copyTexSubImage2D(G.TEXTURE_2D,et,0,0,Ht,It,j,Pt),lt.unbindTexture()},this.copyTextureToTexture=function(k,q,et=null,K=null,j=0,Pt=0){let Ht,It,Ot,Zt,fe,ye,Vt,_e,Ke,Fe=k.isCompressedTexture?k.mipmaps[Pt]:k.image;if(et!==null)Ht=et.max.x-et.min.x,It=et.max.y-et.min.y,Ot=et.isBox3?et.max.z-et.min.z:1,Zt=et.min.x,fe=et.min.y,ye=et.isBox3?et.min.z:0;else{let Ee=Math.pow(2,-j);Ht=Math.floor(Fe.width*Ee),It=Math.floor(Fe.height*Ee),k.isDataArrayTexture?Ot=Fe.depth:k.isData3DTexture?Ot=Math.floor(Fe.depth*Ee):Ot=1,Zt=0,fe=0,ye=0}K!==null?(Vt=K.x,_e=K.y,Ke=K.z):(Vt=0,_e=0,Ke=0);let Oe=St.convert(q.format),yn=St.convert(q.type),Wt;q.isData3DTexture?(Nt.setTexture3D(q,0),Wt=G.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Nt.setTexture2DArray(q,0),Wt=G.TEXTURE_2D_ARRAY):(Nt.setTexture2D(q,0),Wt=G.TEXTURE_2D),lt.activeTexture(G.TEXTURE0),lt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),lt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),lt.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment);let An=lt.getParameter(G.UNPACK_ROW_LENGTH),Ie=lt.getParameter(G.UNPACK_IMAGE_HEIGHT),Ms=lt.getParameter(G.UNPACK_SKIP_PIXELS),_n=lt.getParameter(G.UNPACK_SKIP_ROWS),qo=lt.getParameter(G.UNPACK_SKIP_IMAGES);lt.pixelStorei(G.UNPACK_ROW_LENGTH,Fe.width),lt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Fe.height),lt.pixelStorei(G.UNPACK_SKIP_PIXELS,Zt),lt.pixelStorei(G.UNPACK_SKIP_ROWS,fe),lt.pixelStorei(G.UNPACK_SKIP_IMAGES,ye);let es=k.isDataArrayTexture||k.isData3DTexture,bs=q.isDataArrayTexture||q.isData3DTexture;if(k.isDepthTexture){let Ee=bt.get(k),pn=bt.get(q),oi=bt.get(Ee.__renderTarget),We=bt.get(pn.__renderTarget);lt.bindFramebuffer(G.READ_FRAMEBUFFER,oi.__webglFramebuffer),lt.bindFramebuffer(G.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let rn=0;rn<Ot;rn++)es&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,bt.get(k).__webglTexture,j,ye+rn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,bt.get(q).__webglTexture,Pt,Ke+rn)),G.blitFramebuffer(Zt,fe,Zt+Ht,fe+It,Vt,_e,Vt+Ht,_e+It,G.DEPTH_BUFFER_BIT,G.NEAREST);lt.bindFramebuffer(G.READ_FRAMEBUFFER,null),lt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(j!==0||k.isRenderTargetTexture||bt.has(k)){let Ee=bt.get(k),pn=bt.get(q);lt.bindFramebuffer(G.READ_FRAMEBUFFER,A),lt.bindFramebuffer(G.DRAW_FRAMEBUFFER,U);for(let oi=0;oi<Ot;oi++)es?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ee.__webglTexture,j,ye+oi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ee.__webglTexture,j),bs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,pn.__webglTexture,Pt,Ke+oi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,pn.__webglTexture,Pt),j!==0?G.blitFramebuffer(Zt,fe,Zt+Ht,fe+It,Vt,_e,Vt+Ht,_e+It,G.COLOR_BUFFER_BIT,G.NEAREST):bs?G.copyTexSubImage3D(Wt,Pt,Vt,_e,Ke+oi,Zt,fe,Ht,It):G.copyTexSubImage2D(Wt,Pt,Vt,_e,Zt,fe,Ht,It);lt.bindFramebuffer(G.READ_FRAMEBUFFER,null),lt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else bs?k.isDataTexture||k.isData3DTexture?G.texSubImage3D(Wt,Pt,Vt,_e,Ke,Ht,It,Ot,Oe,yn,Fe.data):q.isCompressedArrayTexture?G.compressedTexSubImage3D(Wt,Pt,Vt,_e,Ke,Ht,It,Ot,Oe,Fe.data):G.texSubImage3D(Wt,Pt,Vt,_e,Ke,Ht,It,Ot,Oe,yn,Fe):k.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Pt,Vt,_e,Ht,It,Oe,yn,Fe.data):k.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Pt,Vt,_e,Fe.width,Fe.height,Oe,Fe.data):G.texSubImage2D(G.TEXTURE_2D,Pt,Vt,_e,Ht,It,Oe,yn,Fe);lt.pixelStorei(G.UNPACK_ROW_LENGTH,An),lt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ie),lt.pixelStorei(G.UNPACK_SKIP_PIXELS,Ms),lt.pixelStorei(G.UNPACK_SKIP_ROWS,_n),lt.pixelStorei(G.UNPACK_SKIP_IMAGES,qo),Pt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&G.generateMipmap(Wt),lt.unbindTexture()},this.initRenderTarget=function(k){bt.get(k).__webglFramebuffer===void 0&&Nt.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?Nt.setTextureCube(k,0):k.isData3DTexture?Nt.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?Nt.setTexture2DArray(k,0):Nt.setTexture2D(k,0),lt.unbindTexture()},this.resetState=function(){P=0,D=0,I=null,lt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var ne=(i,t,e,n,s,r,o={})=>({id:i,kind:t,name:e,cost:n,charm:s,m:r,...o});var ey=[ne("bench_oak","side","Oak bench",50,1,"bench",{w:1.4}),ne("bench_leather","side","Leather bench",70,1,"bench",{w:1.4,t:{wood:"#3a2a22",top:"#8a5a34",plain:1}}),ne("bench_stone","side","Marble bench",120,2,"slab",{w:1.4}),ne("settee","side","Velvet settee",210,2,"settee",{w:1.5,out:.36}),ne("console","side","Console and vase",160,2,"console",{w:1.3,out:.25}),ne("plinths","side","Three plinths",400,3,"plinths",{w:1.3,out:.27}),ne("plant_bush","corner","Potted bush",30,1,"bush"),ne("fern","corner","Fern",40,1,"fern"),ne("palm","corner","Palm",60,1,"palm"),ne("flowers","corner","Flowers",60,1,"flowers"),ne("topiary","corner","Topiary",70,1,"topiary"),ne("orange","corner","Orange tree",80,2,"tree"),ne("lamp","corner","Floor lamp",70,1,"lamp"),ne("urn","corner","Stone urn",150,2,"urn"),ne("amphora","corner","Amphora",110,2,"amphora"),ne("stones","corner","Balanced stones",120,2,"stones"),ne("globe","corner","Globe",195,2,"globe"),ne("bust","corner","Marble bust",320,3,"bust"),ne("ring","corner","Bronze ring",190,3,"ring"),ne("rug_red","rug","Vermilion runner",90,1,"runner",{t:{a:"#b23a24",b:"#e6d8b8",c:"#26386a"}}),ne("rug_navy","rug","Navy runner",90,1,"runner",{t:{a:"#26386a",b:"#e6d8b8",c:"#c9781c"}}),ne("rug_kilim","rug","Kilim",150,2,"kilim",{t:{a:"#b5532a",b:"#e6d8b8",c:"#26386a",d:"#c9781c",e:"#3f6b5a"}}),ne("rug_persian","rug","Persian rug",360,3,"persian",{t:{a:"#8a2a19",b:"#e6d8b8",c:"#1c2a4a",d:"#c9781c"}}),ne("great_palm","centre","Great palm",250,1,"bigpalm",{r:.62}),ne("armillary","centre","Armillary sphere",350,1,"armillary",{r:.6}),ne("fountain","centre","Fountain",400,2,"fountain",{r:1.2}),ne("g_first","corner","Easel",120,2,"easel",{room:"first"}),ne("g_ukiyoe","corner","Bonsai",120,2,"bonsai",{room:"ukiyoe"}),ne("g_masters","corner","Broken column",120,2,"column",{room:"masters"}),ne("g_impress","corner","Lily bowl",120,2,"lilies",{room:"impress"}),ne("g_posters","corner","Poster column",120,2,"postercol",{room:"posters"}),ne("g_vangogh","corner","Sunflowers",120,2,"sunflowers",{room:"vangogh"}),ne("g_klimt","corner","Gold spheres",120,2,"spheres",{room:"klimt"}),ne("g_storybook","corner","Stack of books",120,2,"books",{room:"storybook"}),ne("g_space","corner","Ringed planet",120,2,"planet",{room:"space"}),ne("g_ink","corner","Winter branch",120,2,"branch",{room:"ink"}),ne("g_nature","corner","Monstera",120,2,"monstera",{room:"nature"}),ne("g_oldmasters","corner","Candelabrum",120,2,"candles",{room:"oldmasters"}),ne("g_modern","corner","Color blocks",120,2,"blocks",{room:"modern"}),ne("g_abstract","corner","Standing mobile",120,2,"mobile",{room:"abstract"}),ne("g_silver","corner","Film camera",120,2,"camera",{room:"silver"}),ne("g_egypt","corner","Obelisk",120,2,"obelisk",{room:"egypt"}),ne("r_settee","side","Emerald settee",220,3,"settee",{w:1.5,out:.36,t:{top:"#1f6b4f",leg:"#c9a24a"}}),ne("r_urn","corner","Gilded urn",180,3,"urn",{t:{gold:1}}),ne("r_amphora","corner","Blue and white vase",170,3,"amphora",{t:{body:"#e9ecf2",band:"#2a52b8",gloss:1}}),ne("r_bust","corner","Black marble bust",240,3,"bust",{t:{stone:"#2b2d33",base:"#d8d2c4"}}),ne("r_lemon","corner","Lemon tree",130,3,"tree",{t:{fruit:"#e8c832",pot:"#2a52b8"}}),ne("r_rug","rug","Rose runner",150,2,"runner",{t:{a:"#a8455f",b:"#e6d8b8",c:"#3f6b5a"}}),ne("r_bench","side","Gilt bench",190,3,"bench",{w:1.4,t:{wood:"#c9a24a",top:"#7a2a2a",gloss:1}}),ne("gilded_sun","corner","Golden sun",600,4,"goldensun"),ne("crystal_diamond","corner","Crystal diamond",750,4,"diamond"),ne("marble_urn","centre","Marble urn",225,1,"marbleurn",{r:.65}),ne("gilded_orrery","centre","Gilded orrery",475,2,"orrery",{r:.96}),ne("crystal_obelisk","centre","Crystal obelisk",725,3,"crystalobelisk",{r:.82})],ni=(i,t,e,n)=>ne("sg"+i,t,e,null,2,"guest",{guest:i,...n}),ny=[ni(0,"corner","Vera\u2019s folding stool"),ni(1,"side","Box office",{w:.97,out:.35,scale:.94}),ni(2,"corner","Paint box No. 14",{out:.51,scale:.8}),ni(3,"side","Dennis\u2019s windowsill",{w:.96,out:.25}),ni(4,"corner","Nils\u2019s tide clock",{out:.49,scale:.93}),ni(5,"side","Lane six",{w:1.6,out:.34}),ni(6,"side","Reserved",{w:.8,out:.39,scale:.86}),ni(7,"side","Night desk",{w:1.1,out:.36}),ni(8,"corner","Class camera",{out:.44,scale:.73}),ni(9,"corner","Basil\u2019s dress form",{out:.48}),ni(10,"rug","Finish line"),ni(11,"corner","Table nine",{out:.46,scale:.8})],wo=Object.fromEntries([...ey,...ny].map((i,t)=>(i.i=t,[i.id,i]))),Mr=i=>wo[i]||null,kf=["c0","c1","c2","c3","wl","wr"],Fl=i=>i==="rug"?"rug":i==="centre"?"centre":i[0]==="c"?"corner":"side",Hh={c0:"Far left corner",c1:"Far right corner",c2:"Back left corner",c3:"Back right corner",wl:"Left wall",wr:"Right wall",rug:"Floor",centre:"Centerpiece"},iy=[["","Plain",0],["panel","Panelled",120],["stripe","Striped",140],["limewash","Limewash",160],["tile","Glazed tile",200],["walnut","Walnut boiserie",400],["venetian","Venetian plaster",450],["damask","Silk damask",550],["marble","Marble",700]],br=[["","As built",0,"#203354","#182740"],["oak","Carved oak",450,"#60402b","#a77440"],["bronze","Bronze doors",950,"#587168","#bb8d54"],["gilded","Gilded doors",1800,"#432a3b","#dbad4f"],["opal","Opal and gold",2600,"#3f6878","#f2d176"],["roman","Roman triumphal arch",3500,"#dfd0b1","#a68b64"],["gothic","Gothic cathedral portal",4500,"#4a4a4e","#99908b"],["imperial","Imperial gates",6e3,"#282e38","#c7a450"]],sy=[["","As built",0,"#e6d4ae"],["plaster","Warm plaster",90,"#e8d8b8"],["night","Midnight blue",150,"#273653"],["gilt","Gilt coffers",300,"#b8872a"]],ry=[["","Daylight",0],["warm","Warm",100],["dramatic","Dramatic",200],["evening","Evening",300]],oy=[["","As built",0],["sconces","Brass sconces",150],["spots","Picture spotlights",250],["chandelier","Crystal chandelier",600]],ay=[["","Level",0],["raised","Raised",300],["lowered","Lowered",300]],ly=[["","Oak",0,"#a5763f"],["bleach","Pale oak",50,"#d9c39a"],["walnut","Walnut",50,"#5a3a22"],["parquet","Parquet",150,"#8d5e3c"],["stone","Stone",350,"#b9b2a4"],["terrazzo","Terrazzo",450,"#d7c9b4"],["check","Checkered tile",500,"#b9b2a4"]];var Uf=[["","Poster",0,""],["abril","Classic",40,"Abril Fatface"],["marker","Marker",40,"Permanent Marker"],["bungee","Marquee",40,"Bungee"],["lobster","Script",40,"Lobster"],["elite","Typewriter",40,"Special Elite"],["cormorant","Cormorant",60,"Cormorant Garamond"],["bodoni","Bodoni",80,"Bodoni Moda"],["cinzel","Cinzel",80,"Cinzel"]],Of=i=>(Uf.find(t=>t[0]===i)||[])[3]||"";function To(i){let t={wall:"",fin:"",floor:"",ceiling:"",height:"",mood:"",fixture:"",font:"",rug:"",at:{}};if(!i||typeof i!="object")return t;if(typeof i.wall=="string"&&(t.wall=i.wall),iy.some(s=>s[0]===i.fin)&&(t.fin=i.fin),ly.some(s=>s[0]===i.floor)&&(t.floor=i.floor),sy.some(s=>s[0]===i.ceiling)&&(t.ceiling=i.ceiling),ay.some(s=>s[0]===i.height)&&(t.height=i.height),ry.some(s=>s[0]===i.mood)&&(t.mood=i.mood),oy.some(s=>s[0]===i.fixture)&&(t.fixture=i.fixture),Uf.some(s=>s[0]===i.font)&&(t.font=i.font),wo[i.rug]&&wo[i.rug].kind==="rug"&&(t.rug=i.rug),i.at&&typeof i.at=="object")for(let s of kf){let r=wo[i.at[s]];r&&r.kind===Fl(s)&&(t.at[s]=r.id)}let e=Math.min(2,i.bench|0),n=Math.min(4,i.plant|0);e>=1&&!t.at.wl&&(t.at.wl="bench_oak"),e>=2&&!t.at.wr&&(t.at.wr="bench_oak");for(let s=0;s<n;s++)t.at["c"+s]||(t.at["c"+s]="plant_bush");return t}var Bl=[["north","North wing"],["east","East wing"],["south","South wing"],["west","West wing"]],Ff=i=>i===0?0:(i%2?-1:1)*Math.ceil(i/2);function Bf(i,t,e=!1,n={}){if(t){let d=Math.max(6,i+3);return d%2&&d++,{N:d,rooms:Array.from({length:i},(m,_)=>_),rope:-1,wings:{}}}let s=new Map(Object.entries(n).map(([d,m])=>[m,d])),r=i-s.size,o=Math.max(8,4*Math.ceil((r+5+(e?1:0))/4)),l=o/4,c={north:0,east:2*l-1,west:2*l,south:o-2},a=new Set(Object.values(c)),h=[];for(let d=0;d<o-1;d++)a.has(d)||h.push(d);let f=0,u=Array.from({length:i},(d,m)=>s.has(m)?c[s.get(m)]:h[f++]);return{N:o,rooms:u,rope:e?h[r]:-1,wings:c}}function zf(i,t){let e={},n=i&&i.spots||{},s=i&&i.areas||{};for(let[r]of Bl){let o=Array.isArray(s[r])?-1:t.indexOf(n[r]);o>=0&&!Object.values(e).includes(o)&&(e[r]=o)}return e}var cy=12;function Hf(i,t){i=To(i);let e=(i.wall?1:0)+(i.fin?1:0)+(i.floor?1:0)+(i.ceiling?1:0)+(i.mood?1:0)+(i.fixture?1:0);for(let n of[...kf.map(s=>i.at[s]),i.rug]){let s=wo[n];s&&(e+=s.charm+(s.room&&s.room===t?1:0))}return Math.min(cy,e)}var Gf={first:"#2a52b8",ukiyoe:"#b23a24",masters:"#26386a",impress:"#3f8f5a",posters:"#b03a5b",vangogh:"#c9781c",klimt:"#7a3f8c",storybook:"#5f8a2f",space:"#1a1f4d",ink:"#33363f",nature:"#2f6b3a",oldmasters:"#7a2233",modern:"#d99a12"},Df=["#2f7a86","#b5532a","#4a4f9c","#8a6a1f","#9c3a6a","#3d6b4f"],Vf=(i,t=0)=>i.wall||Gf[i.id]||Df[t%Df.length];var ft={eye:1.56,S:.0066,hero:1.45,archW:2.8,spring:2.9,pier:.95,hallMin:6.2,wallTop:5.5,corniceH:.8,galW:5,galH:5.4,rail:4.55,wallT:.35,neckMin:1.6,neckMax:3.2,gap:1.15,m0:.7,m1:.8,minL:6.5,hang:1.55,low:.6,dado:.86,overDado:1,FA:.13,titleW:1.9,benchL:1.4,benchD:.46,benchOut:.42,plantOut:.42,vest:5.2,back:3.1,heroBack:5,domeK:.42,oculusK:.2,rise:.9,stairLand:1,stairRun:1.95},Wf={wing:{a:5,b:5},stairs:{a:5,b:5}},hy=Bl.map(([i,t])=>[i,"wing",t]),Xf="Lobby";var Gh=[["wood",70,"Wood"],["silver",80,"Silver"],["gold",90,"Gold"]],uy=i=>Gh.filter(([,t])=>i>=t).length,qf=[.06,.092,.105,.128];var fy=Vf,Vh=i=>[Math.cos(i),0,-Math.sin(i)],Lt=(i,t,e,n)=>{let s=Math.sin(i),r=Math.cos(i);return[r*t-s*n,e,-s*t-r*n]},Be=(i,t,e)=>{let n=Math.sin(i),s=Math.cos(i);return[s*t-n*e,-n*t-s*e]},de=i=>(i=(i+Math.PI)%(Math.PI*2),i<0&&(i+=Math.PI*2),i-Math.PI),Ve=(i,t,e,n)=>Math.atan2(-(e-i),-(n-t)),dy=(i,t)=>Ff(i)*t,py=(i,t,e)=>Math.max(t,Math.min(e,i)),Eo=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0},Yf=i=>{let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};function my(i,t){let e=i.paintings.find(c=>c.id===i.cover)||i.paintings[0],n=i.paintings.filter(c=>c!==e),s=Math.ceil(n.length/2),r=[...n.slice(0,s),e,...n.slice(s)];if(!Array.isArray(t)||!t.length)return r;let o=[],l=new Set;for(let c of t){let a=r.find(h=>h.id===c);a&&!l.has(c)&&(l.add(c),o.push(a))}return r.forEach((c,a)=>{l.has(c.id)||o.splice(Math.min(a,o.length),0,c)}),o}function Zf(i,t,e){let n=e.rooms.map(st=>i.find(oe=>oe.id===st)).filter(Boolean),s=n.length,r=!!e.back,o=e.links||[],l=r?{}:zf(t,n.map(st=>st.id)),c=Bf(s,r,t.firstPick,l),a=c.N,h=Math.PI*2/a,f=Math.tan(Math.PI/a),u=ft.galW/2,d=u+ft.wallT,m=ft.archW/2,_=Math.max(ft.hallMin,(ft.archW+ft.pier)/(2*f)),p=Math.max(_+ft.neckMin,d/f);_=Math.max(_,p-ft.neckMax);let g=_*f,y=_/Math.cos(Math.PI/a),S=[];for(let st=0;st<a;st++)S.push({i:st,psi:de(dy(st,h)),kind:"wall",wing:null});S[a-1].psi=Math.PI;let v=S[c.rope]||null;if(r)S[a-1].kind="link",S[a-1].link=e.back;else{S[a-1].kind="entry",v&&(v.kind="rope");for(let[st,oe]of Bl){let Gt=S[c.wings[st]],Xt=o.find(ae=>ae.to===st);Xt?(Gt.kind="link",Gt.link=Xt):st in l||(Gt.kind="niche",Gt.reserved={to:st,name:oe})}}let w=S.filter(st=>st.kind==="link"),b=[],x=[],M=[];n.forEach((st,oe)=>{let Gt=S[c.rooms[oe]],Xt=Gt.psi,ae=my(st,t.order&&t.order[st.id]),Z=Math.ceil((ae.length-1)/2),G=ae[Z],Dt=ae.filter(xt=>xt!==G),Ct=To(t.deco&&t.deco[st.id]),Ut=Mr(Ct.at.wl),lt=Mr(Ct.at.wr),jt=(xt,gt,Ft)=>{let Yt=t.done[xt.id]||null,Mt=ft.S*(xt.scale||1)*(Ft?ft.hero:1);return{id:xt.id,src:xt.src||xt.id,p:xt,x:st,wing:null,wall:gt,hero:!!Ft,w:(xt.w||200)*Mt,h:(xt.h||150)*Mt,d:Yt,stars:Yt?uy(Yt.avg):-1}},bt=Dt.slice(0,Z).map(xt=>jt(xt,"L")),Nt=Dt.slice(Z).map(xt=>jt(xt,"R")),H=jt(G,"E",!0),N={title:!0,w:ft.titleW},Y=xt=>xt.title||xt.side?xt.w:xt.w+2*ft.FA,mt=bt.slice(),ut={side:!0,w:Ut?Ut.w||ft.benchL:0},vt={side:!0,w:lt?lt.w||ft.benchL:0};Ut&&mt.splice(Math.ceil(bt.length/2),0,ut);let Et=xt=>ft.m0+ft.m1+xt.reduce((gt,Ft)=>gt+Y(Ft),0)+ft.gap*(xt.length+1),rt=[N,...Nt.slice().reverse()];lt&&rt.splice(1+Math.floor(Nt.length/2),0,vt);let nt=Math.max(ft.minL,Et(mt),Et(rt)),Tt=p+nt,X=xt=>{let gt=nt-ft.m0-ft.m1-xt.reduce((Mt,ge)=>Mt+Y(ge),0),Ft=gt/(xt.length+1),Yt=ft.m0+Ft;for(let Mt of xt)Mt.along=Yt+Y(Mt)/2,Yt+=Y(Mt)+Ft};X(mt),X(rt);let ot={id:st.id,x:st,k:oe,bay:Gt,psi:Xt,r0:p,r1:Tt,L:nt,hw:u,color:Ct.wall||fy(st,Math.max(0,t.open.indexOf(st.id))),area:e.id,fin:Ct.fin,floor:Ct.floor,ceiling:Ct.ceiling,mood:Ct.mood,fixture:Ct.fixture,font:Of(Ct.font),rug:Mr(Ct.rug),beauty:Hf(Ct,st.id),items:[],title:null,people:[],pieces:[]},it=(xt,gt,Ft,Yt,Mt,ge)=>ot.pieces.push({id:xt.id,p:xt,kind:xt.kind,slot:gt,lx:Ft,d:Yt,side:Mt,ry:ge,pos:Lt(Xt,Ft,0,Yt),seed:Eo("pc:"+st.id+gt+xt.id)});Ut&&it(Ut,"wl",-(u-(Ut.out||ft.benchOut)),p+ut.along,-1,Math.PI/2),lt&&it(lt,"wr",u-(lt.out||ft.benchOut),p+vt.along,1,-Math.PI/2),ot.spots={rug:[0,p+nt/2],wl:[-(u-(Ut?.out||ft.benchOut)),p+(Ut?ut.along:nt/2)],wr:[u-(lt?.out||ft.benchOut),p+(lt?vt.along:nt/2)]};for(let xt=0;xt<4;xt++){let gt="c"+xt,Ft=Mr(Ct.at[gt]),Yt=Ft?.out||ft.plantOut,Mt=xt%2?1:-1,ge=xt<2?Tt-Yt:p+Yt,qe=Mt*(u-Yt);ot.spots[gt]=[qe,ge],Ft&&it(Ft,gt,qe,ge,Mt,Math.atan2(-qe,ge-(p+nt/2)))}Gt.kind="wing",Gt.wing=ot;let Rt=Ct.fin==="panel"||Ct.fin==="tile"?ft.overDado:ft.low,St=xt=>Math.max(ft.hang,Rt+ft.FA+xt.h/2),wt=(xt,gt,Ft,Yt,Mt)=>{xt.wing=ot,xt.yaw=de(Yt),xt.cy=St(xt),xt.pos=Lt(Xt,gt,xt.cy,Ft),xt.nrm=[Math.sin(Yt),0,Math.cos(Yt)],xt.right=Vh(Yt),xt.maxBack=Mt,xt.ow=xt.w+2*qf[Math.max(0,xt.stars)],xt.oh=xt.h+2*qf[Math.max(0,xt.stars)],xt.index=b.length,b.push(xt),ot.items.push(xt)};for(let xt of bt)wt(xt,-u,p+xt.along,Xt+Math.PI/2,ft.back);wt(H,0,Tt,Xt,Math.min(ft.heroBack,nt-1.4));for(let xt of Nt)wt(xt,u,p+xt.along,Xt-Math.PI/2,ft.back);ot.title={along:N.along,pos:Lt(Xt,u,1.86,p+N.along),yaw:de(Xt-Math.PI/2),w:ft.titleW},ot.hero=H;let qt=Lt(Xt,0,0,p+Math.min(1.7,nt*.22));ot.enter={x:qt[0],z:qt[2],yaw:Xt},x.push(ot)});let T=[[-1,.36,1.05],[1,.4,1.45],[-1,.5,1.85]],E=[],L=(st,oe,Gt)=>{let Xt=oe-st.pos[0],ae=Gt-st.pos[2],Z=Xt*st.nrm[0]+ae*st.nrm[2],G=Xt*st.right[0]+ae*st.right[2],Dt=st.maxBack+.3;return Z<0||Z>Dt?!1:Math.abs(G)<(st.ow/2+.1)*(1-Z/Dt)+.3},C=(st,oe,Gt,Xt)=>(st.x-oe)*(st.x-oe)+(st.z-Gt)*(st.z-Gt)<Xt*Xt,B=(st,oe,Gt,Xt)=>{let[ae,Z]=Be(st.psi,oe,Gt);if(Math.abs(ae)>u-.4||Math.abs(ae)<.62||Z<p+.55||Z>st.r1-.4)return!1;for(let G of E)if(G!==Xt&&(C(G,oe,Gt,.68)||G.to&&C(G.to,oe,Gt,.68)))return!1;for(let G of st.items)if(L(G,oe,Gt))return!1;return!0};for(let st of b)st.people=[],st.rnd=Yf(Eo("v:"+st.id)),st.flip=st.rnd()<.5?-1:1;for(let st of x)for(let oe of st.pieces)if(oe.kind==="side")for(let Gt of[-.5,0,.5]){let Xt=Lt(st.psi,oe.lx-oe.side*.2,0,oe.d+Gt*(oe.p.w||ft.benchL));E.push({x:Xt[0],z:Xt[2]})}else E.push({x:oe.pos[0],z:oe.pos[2]});for(let st of x){let oe=(Z,G,Dt,Ct)=>{let Ut=st.guest;return!Ut||Ut===Dt||!C(Ut,Z,G,Ut.space+Ct)&&!(Ut.to&&C(Ut.to,Z,G,Ut.space+Ct))};st.visitorSpace=(Z,G,Dt)=>B(st,Z,G,Dt)&&oe(Z,G,Dt,.3),st.visitorWay=(Z,G,Dt)=>{let[Ct,Ut]=Be(st.psi,Z,G);return Math.abs(Ct)<u-.4&&Ut>p+.4&&Ut<st.r1-.4&&oe(Z,G,Dt,.2)&&E.every(lt=>lt===Dt||!C(lt,Z,G,lt.seed===void 0?.66:.52))};let Gt=st.beauty>=6?2:st.beauty>=2?1:0,Xt=py(Math.round(st.L*.6),3,9)+Gt*2,ae=[];for(let Z of st.items)for(let G=0;G<(Z.d?Math.min(3,Z.stars+Gt):0);G++)ae.push([G*10-Z.stars,Z,G]);ae.sort((Z,G)=>Z[0]-G[0]||Z[1].index-G[1].index);for(let[,Z,G]of ae){if(st.people.length>=Xt)break;let[Dt,Ct,Ut]=T[G],lt=Dt*Z.flip,jt=Z.rnd,bt=[[lt,Ct,Ut],[-lt,Ct,Ut],[lt,Ct+.2,Ut+.32],[-lt,Ct+.2,Ut+.32],[lt,Ct+.05,Ut-.3],[-lt,Ct+.05,Ut-.3]];for(let[Nt,H,N]of bt){let Y=Nt*(Z.ow/2+H+(jt()-.5)*.1),mt=Math.max(.8,N+(jt()-.5)*.12),ut=Z.pos[0]+Z.right[0]*Y+Z.nrm[0]*mt,vt=Z.pos[2]+Z.right[2]*Y+Z.nrm[2]*mt;if(!B(Z.wing,ut,vt))continue;let Et=Z.pos[0]+Z.right[0]*Nt*Z.w*.12,rt=Z.pos[2]+Z.right[2]*Nt*Z.w*.12,nt={x:ut,z:vt,yaw:Ve(ut,vt,Et,rt),seed:Eo("p:"+Z.id+":"+G),item:Z,wing:Z.wing,r:.3};Z.people.push(nt),Z.wing.people.push(nt),M.push(nt),E.push(nt);break}}}for(let st of b)delete st.rnd,delete st.flip;let A=b.filter(st=>st.stars===3).length,U=b.filter(st=>st.d).length,P=U?Math.min(2+Math.floor(A/4),Math.max(2,Math.floor(a/2))):0,D=[],I=null;if(!r&&t.book){let st=S[a-1].psi,oe=-1.45,Gt=_-2.1,Xt=Lt(st,oe,0,Gt),ae=Lt(st,0,0,Gt+1.25),Z=Math.hypot(ae[0]-Xt[0],ae[2]-Xt[2]),G=(ae[0]-Xt[0])/Z,Dt=(ae[2]-Xt[2])/Z;I={x:Xt[0],z:Xt[2],r:.62,ry:Math.atan2(G,Dt),height:1.3,hit:.42,read:[Xt[0]+G,Xt[2]+Dt]}}let R=Yf(Eo("hall:"+s+":"+U)),z=x.filter(st=>st.items.some(oe=>oe.d));for(let st=0;st<P&&z.length;st++){let oe=z[(st*3+1)%z.length],Gt=st%2?1:-1,Xt=Gt*(ft.archW/2+.55+R()*.5),ae=_-1.5-R()*1.3,Z=Lt(oe.psi,Xt,0,ae),G=Lt(oe.psi,0,0,p+3),Dt={x:Z[0],z:Z[2],yaw:Ve(Z[0],Z[2],G[0],G[2])+(R()-.5)*.3,seed:Eo("h:"+st+":"+oe.id),item:null,wing:null,r:.3};I&&Math.hypot(I.x-Dt.x,I.z-Dt.z)<1.3||D.some(Ct=>Math.hypot(Ct.x-Dt.x,Ct.z-Dt.z)<.9)||(D.push(Dt),M.push(Dt))}let O=[{kind:"disc",r:_-.8,where:"hall"}],V=Mr(e.centre),tt=V&&V.kind==="centre"?{id:V.id,p:V,r:V.r||.6}:null,W=tt?Math.min(tt.r+.4,_-2.2):0;for(let st of x)O.push({kind:"rect",psi:st.psi,x0:-.78,x1:.78,d0:_-1.3,d1:p+.95,where:st.id,wing:st}),O.push({kind:"rect",psi:st.psi,x0:-(u-.72),x1:u-.72,d0:p+.72,d1:st.r1-.8,where:st.id,wing:st});let Q=S[a-1];r||O.push({kind:"rect",psi:Q.psi,x0:-.7,x1:.7,d0:_-1.3,d1:_+ft.vest-1.1,where:"entry"});for(let st of w)O.push({kind:"rect",psi:st.psi,x0:-.78,x1:.78,d0:_-1.3,d1:_+st.link.own+.6,where:"link:"+st.link.to,link:st});let ht=[{kind:"ngon",R:_}];for(let st of x)ht.push({kind:"rect",psi:st.psi,x0:-m,x1:m,d0:_-.05,d1:p+.05}),ht.push({kind:"rect",psi:st.psi,x0:-u,x1:u,d0:p,d1:st.r1});r||(ht.push({kind:"rect",psi:Q.psi,x0:-m,x1:m,d0:_-.05,d1:_+ft.vest}),v&&ht.push({kind:"rect",psi:v.psi,x0:-m,x1:m,d0:_-.05,d1:_+.5}));for(let st of w)ht.push({kind:"rect",psi:st.psi,x0:-m,x1:m,d0:_-.05,d1:_+st.link.own+.7});let ct=ft.wallTop+Math.max(0,Math.min(1.6,(_-ft.hallMin)*.25)),$=Lt(Q.psi,0,0,r?_-1.5:_+ft.vest-1.5),yt={x:$[0],z:$[2],yaw:de(Q.psi+Math.PI)},At=b.slice(),_t=w.filter(st=>st.link.kind==="stairs"&&!r),re=(st,oe)=>{for(let Gt of _t){let[Xt,ae]=Be(Gt.psi,st,oe);if(Math.abs(Xt)<m+.3&&ae>_+ft.stairLand&&ae<=_+Gt.link.own+.7)return Gt.link.rise*Math.min(1,(ae-_-ft.stairLand)/ft.stairRun)}return 0},{ceiling:$t,floor:ie,wall:Re,fin:Ce,height:ze}=To(t.deco?.[r?"hall:"+e.id:"hall"]);return{id:e.id,name:e.name,sub:r,low:!!e.low,ceiling:$t,N:a,n:s,step:h,R:_,r0:p,fw:g,Rc:y,H:ct,bays:S,wings:x,items:b,tour:At,people:M,hallPeople:D,regions:O,air:ht,entry:Q,start:yt,floor:r?ie:"",wall:Re,fin:Ce,height:r?ze:"",rope:v,links:w,floorY:re,exhibits:i,save:t,centre:tt,block:W,book:I,frame:{x:0,y:0,z:0,rot:0}}}function Yi(i,t,e,n){if(i===t)return[e,n];let s=i.frame,r=Math.sin(s.rot),o=Math.cos(s.rot),l=o*e+r*n+s.x,c=-r*e+o*n+s.z;s=t.frame,r=Math.sin(s.rot),o=Math.cos(s.rot);let a=l-s.x,h=c-s.z;return[o*a-r*h,r*a+o*h]}var Kf=(i,t,e)=>de(e+i.frame.rot-t.frame.rot);function Jf(i,t=null,e=0){let n=[],s=(o,l,c,a,h)=>{let f=[[-l,c],[l,c],[l,a],[-l,a]].map(([u,d])=>{let m=Lt(o,u,0,d);return Yi(i,i.root,m[0],m[2])});f.tag=h,n.push(f)},r=[];for(let o=0;o<16;o++){let l=o/16*Math.PI*2;r.push(Yi(i,i.root,Math.sin(l)*(i.Rc+.6),Math.cos(l)*(i.Rc+.6)))}r.tag="hub",n.push(r);for(let o of i.wings)s(o.psi,o.hw+ft.wallT+.5,i.R,o.r1+.9,"room");i.sub||s(i.entry.psi,3.2,i.R,i.R+ft.vest+7,"room");for(let o of i.links){let l=i.R+o.link.own-.05;s(o.psi,ft.archW/2+.7,i.R,o===t||o.link.area?l:Math.max(l,e),"link:"+o.link.to+":"+i.id)}return n}function gy(i,t){for(let e of[i,t])for(let n=0;n<e.length;n++){let s=e[n],r=e[(n+1)%e.length],o=r[1]-s[1],l=s[0]-r[0],c=1/0,a=-1/0,h=1/0,f=-1/0;for(let u of i){let d=u[0]*o+u[1]*l;c=Math.min(c,d),a=Math.max(a,d)}for(let u of t){let d=u[0]*o+u[1]*l;h=Math.min(h,d),f=Math.max(f,d)}if(a<=h||f<=c)return!1}return!0}function $f(i,t){let e=Object.assign({},t.areas),n=t.centres||{};Array.isArray(e.down)&&!Array.isArray(e.north)&&(e.north=e.down);let s=hy.filter(([c])=>Array.isArray(e[c])),r=new Set,o={};for(let[c]of s)o[c]=e[c].filter(a=>t.open.includes(a)&&!r.has(a)),o[c].forEach(a=>r.add(a));let l=Zf(i,t,{id:"main",name:Xf,rooms:t.open.filter(c=>!r.has(c)),centre:t.centre,links:s.map(([c,a,h])=>{let f=To(t.deco?.["hall:"+c]).height,u=f==="raised"?ft.rise:f==="lowered"?-ft.rise:0,d=u?"stairs":"wing";return{to:c,kind:d,name:h,rise:u,own:Wf[d].a}})});l.door=br.some(([c])=>c===t.door)?t.door:"",l.root=l,l.areas=[l];for(let c of l.links){let{to:a,kind:h,name:f,rise:u}=c.link,d=null;for(let m=Wf[h].b,_=0;_<40;m+=2,_++){d=Zf(i,t,{id:a,name:f,rooms:o[a],back:{to:"main",kind:h,name:Xf,own:m,rise:u?-u:0},centre:n[a]}),d.clash=!1,d.root=l;let p=l.R+c.link.own+m+d.R,g=Lt(c.psi,0,0,p);d.frame={x:g[0],y:u,z:g[2],rot:c.psi};let y=Jf(d),S="link:"+a+":main",v="link:main:"+a,w=p+d.wings.reduce((x,M)=>Math.max(x,M.r1),d.Rc)+ft.galW;if(!l.areas.some(x=>Jf(x,c,w).some(M=>y.some(T=>!(M.tag===S&&(T.tag===v||T.tag==="hub"))&&!(T.tag===v&&M.tag==="hub"&&x===l)&&gy(M,T)))))break;d.clash=!0}c.link.area=d,d.entry.link.area=l,d.via=c,l.areas.push(d)}l.all={wings:[],items:[],people:[]};for(let c of l.areas)c.areas=l.areas,c.all=l.all,l.all.wings.push(...c.wings),l.all.items.push(...c.items),l.all.people.push(...c.people);return l}var xi=(i,t)=>i.areas.find(e=>e.id===t)||null,Wh=(i,t)=>i.areas.find(e=>e.wings.some(n=>n.id===t))||null,jf=(i,t,e,n=0)=>{if(i.kind==="disc")return t*t+e*e<=(i.r+n)*(i.r+n);let[s,r]=Be(i.psi,t,e);return s>=i.x0-n&&s<=i.x1+n&&r>=i.d0-n&&r<=i.d1+n},xy=(i,t,e)=>i.regions.find(n=>jf(n,t,e,.02))||null,Zi=(i,t,e,n=0)=>!(i.book&&Math.hypot(t-i.book.x,e-i.book.z)<i.book.r-n)&&!(i.block&&t*t+e*e<(i.block-n)*(i.block-n))&&i.regions.some(s=>jf(s,t,e,.02+n));function ms(i,t,e){let n=null,s=1/0;for(let o of i.regions){let l,c;if(o.kind==="disc"){let h=Math.hypot(t,e)||1,f=Math.min(1,o.r/h);l=t*f,c=e*f}else{let[h,f]=Be(o.psi,t,e),u=Lt(o.psi,Math.max(o.x0,Math.min(o.x1,h)),0,Math.max(o.d0,Math.min(o.d1,f)));l=u[0],c=u[2]}let a=(l-t)*(l-t)+(c-e)*(c-e);a<s&&(s=a,n=[l,c,o])}if(i.block&&n[0]*n[0]+n[1]*n[1]<i.block*i.block){let o=Math.hypot(n[0],n[1]),l=(i.block+.03)/(o||1);o<1e-4?(n[0]=0,n[1]=i.block+.03):(n[0]*=l,n[1]*=l)}let r=i.book;if(r){let o=n[0]-r.x,l=n[1]-r.z,c=Math.hypot(o,l);if(c<r.r){let a=(r.r+.03)/(c||1);n[0]=r.x+(c?o*a:Math.sin(r.ry)*(r.r+.03)),n[1]=r.z+(c?l*a:Math.cos(r.ry)*(r.r+.03))}}return n}var yy=(i,t,e)=>{for(let n of i.air)if(n.kind==="ngon"){let s=!0;for(let r of i.bays)if(Be(r.psi,t,e)[1]>n.R){s=!1;break}if(s)return!0}else{let[s,r]=Be(n.psi,t,e);if(s>=n.x0&&s<=n.x1&&r>=n.d0&&r<=n.d1)return!0}return!1};function ks(i,t,e){let n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.max(1,Math.ceil(n/.12));for(let r=1;r<=s;r++){let o=r/s;if(!yy(i,t[0]+(e[0]-t[0])*o,t[1]+(e[1]-t[1])*o))return(r-1)/s}return 1}var Sr=(i,t,e)=>(xy(i,t,e)||ms(i,t,e)[2]).where,_y=(i,t,e)=>{let n=[],s=Math.min(t[0],e[0])-1,r=Math.max(t[0],e[0])+1,o=Math.min(t[1],e[1])-1,l=Math.max(t[1],e[1])+1;for(let c of i.people)c.x>s&&c.x<r&&c.z>o&&c.z<l&&n.push(c);return n};function Ao(i,t,e,n=0){let s=Math.hypot(e[0]-t[0],e[1]-t[1]),r=Math.max(2,Math.ceil(s/.22)),o=_y(i,t,e);for(let l=0;l<=r;l++){let c=l/r,a=t[0]+(e[0]-t[0])*c,h=t[1]+(e[1]-t[1])*c;if(!Zi(i,a,h))return!1;let f=c*s;if(!(f<n||s-f<n)){for(let u of o)if((u.x-a)*(u.x-a)+(u.z-h)*(u.z-h)<(u.space||.5)**2)return!1}}return!0}function vy(i,t,e){let n=i.block?[]:[[0,0]],s=Math.max(i.R*.5,(i.block||0)+.7);for(let o of i.bays){let l=Lt(o.psi,0,0,s);n.push([l[0],l[2]]);let c=Lt(o.psi+i.step/2,0,0,s);n.push([c[0],c[2]])}let r=(o,l)=>{let c=Lt(o,0,0,l);n.push([c[0],c[2]])};for(let o of i.wings)if(r(o.psi,i.R-1.25),!(o.id!==t&&o.id!==e)){r(o.psi,i.r0+.9);for(let l=i.r0+2.4;l<o.r1-1.2;l+=2.2)r(o.psi,l);r(o.psi,o.r1-1.6)}r(i.entry.psi,i.R-1.25),!i.sub&&(t==="entry"||e==="entry")&&(r(i.entry.psi,i.R+1.2),r(i.entry.psi,i.R+ft.vest-1.4));for(let o of i.links)r(o.psi,i.R-1.25),r(o.psi,i.R+1.2),r(o.psi,i.R+o.link.own+.5);return n}function Qf(i,t,e){if(Ao(i,t,e,.55))return[t,e];let n=[t,e,...vy(i,Sr(i,t[0],t[1]),Sr(i,e[0],e[1]))],s=n.length,r=new Array(s).fill(1/0),o=new Array(s).fill(-1),l=new Array(s).fill(!1),c=new Map,a=(f,u)=>{let d=f<u?f*s+u:u*s+f;return c.has(d)||c.set(d,Ao(i,n[f],n[u],f<2||u<2?.55:0)),c.get(d)};for(r[0]=0;;){let f=-1,u=1/0;for(let d=0;d<s;d++)!l[d]&&r[d]<u&&(u=r[d],f=d);if(f<0)return null;if(f===1)break;l[f]=!0;for(let d=0;d<s;d++){if(l[d]||d===f)continue;let m=Math.hypot(n[d][0]-n[f][0],n[d][1]-n[f][1]);r[f]+m>=r[d]||a(f,d)&&(r[d]=r[f]+m,o[d]=f)}}let h=[];for(let f=1;f>=0;f=o[f])h.unshift(n[f]);return h}function Xh(i,t=null){let e=i;if(i.length>2){e=[i[0]];for(let r=1;r<i.length-1;r++){let o=i[r-1],l=i[r],c=i[r+1],a=Math.hypot(l[0]-o[0],l[1]-o[1]),h=Math.hypot(c[0]-l[0],c[1]-l[1]);if(a<1e-4||h<1e-4){e.push(l);continue}let f=Math.min(1.1,a*.45,h*.45),u=null;for(let d=0;d<4&&!u;d++,f*=.5){let m=[l[0]+(o[0]-l[0])*(f/a),l[1]+(o[1]-l[1])*(f/a)],_=[l[0]+(c[0]-l[0])*(f/h),l[1]+(c[1]-l[1])*(f/h)],p=[];for(let g=0;g<=8;g++){let y=g/8,S=1-y;p.push([S*S*m[0]+2*S*y*l[0]+y*y*_[0],S*S*m[1]+2*S*y*l[1]+y*y*_[1]])}(!t||p.every(g=>Zi(t,g[0],g[1],.06)))&&(u=p)}u?e.push(...u):e.push(l)}e.push(i[i.length-1])}let n=[e[0]],s=[0];for(let r=1;r<e.length;r++){let o=e[r-1],l=e[r],c=Math.hypot(l[0]-o[0],l[1]-o[1]);if(c<1e-6)continue;let a=Math.max(1,Math.ceil(c/.12));for(let h=1;h<=a;h++)n.push([o[0]+(l[0]-o[0])*(h/a),o[1]+(l[1]-o[1])*(h/a)]),s.push(s[s.length-1]+c/a)}return{pts:n,acc:s,len:s[s.length-1]}}function td(i,t,e){let s=Math.max((i.ow/2+.22)/t,(i.oh/2+.22)/e),r=Math.max(1.25,Math.min(i.maxBack,s));return{x:i.pos[0]+i.nrm[0]*r,z:i.pos[2]+i.nrm[2]*r,yaw:i.yaw,back:r,fit:s/r}}var qh=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4),at=i=>{let t=parseInt(i.replace("#",""),16);return[qh((t>>16&255)/255),qh((t>>8&255)/255),qh((t&255)/255)]},Qt=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],kn=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],Un=(i,t,e)=>i+(t-i)*e,ke=(i,t,e)=>Math.max(t,Math.min(e,i)),te=i=>(i=ke(i,0,1),i*i*(3-2*i)),Ki=(i,t)=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let[n,s]=i[e-1],[r,o]=i[e];return s+(o-s)*((t-n)/(r-n||1))}return i[i.length-1][1]},wn=i=>{let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};var Ci=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Us=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Ro=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Ji=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]};var Nn=[1,1,1],gs=new J,Dn=class{constructor(){this.verts=0,this.I=[],this.P=new Float32Array(192),this.N=new Float32Array(192),this.C=new Float32Array(192),this.U=new Float32Array(128),this.m=null,this.nm=null}get empty(){return this.I.length===0}room(t){let e=this.verts+t,n=this.P.length/3;if(!(e<=n)){for(;n<e;)n*=2;for(let[s,r]of[["P",3],["N",3],["C",3],["U",2]]){let o=new Float32Array(n*r);o.set(this[s]),this[s]=o}}}append({P:t,N:e,U:n,C:s,I:r}){let o=this.verts,l=t.length/3;this.room(l),this.P.set(t,o*3),this.N.set(e,o*3),this.C.set(s,o*3),this.U.set(n,o*2);for(let c=0;c<r.length;c++)this.I.push(r[c]+o);return this.verts+=l,this}xf(t){return this.m=t||null,this.nm=t?new he().getNormalMatrix(t):null,this}vert(t,e,n,s){let r=t[0],o=t[1],l=t[2],c=e[0],a=e[1],h=e[2];this.m&&(gs.set(r,o,l).applyMatrix4(this.m),r=gs.x,o=gs.y,l=gs.z,gs.set(c,a,h).applyMatrix3(this.nm).normalize(),c=gs.x,a=gs.y,h=gs.z);let f=this.verts,u=f*3,{P:d,N:m,C:_,U:p}=f*3<this.P.length?this:(this.room(1),this);return d[u]=r,d[u+1]=o,d[u+2]=l,m[u]=c,m[u+1]=a,m[u+2]=h,_[u]=s[0],_[u+1]=s[1],_[u+2]=s[2],p[f*2]=n[0],p[f*2+1]=n[1],this.verts++}quad(t,e,n,s,r={}){let o=Ji(Us(Ci(e,t),Ci(s,t))),l=[t,e,n,s],c=r.uv||[[0,0],[1,0],[1,1],[0,1]],a=r.c?typeof r.c[0]=="number"?[r.c,r.c,r.c,r.c]:r.c:[Nn,Nn,Nn,Nn];r.face&&Ro(o,r.face)<0&&(l=[t,s,n,e],c=[c[0],c[3],c[2],c[1]],a=[a[0],a[3],a[2],a[1]],o=[-o[0],-o[1],-o[2]]);let h=r.n||[o,o,o,o],f=typeof h[0]=="number"?[h,h,h,h]:r.face&&l[1]===s?[h[0],h[3],h[2],h[1]]:h,u=this.vert(l[0],f[0],c[0],a[0]),d=this.vert(l[1],f[1],c[1],a[1]),m=this.vert(l[2],f[2],c[2],a[2]),_=this.vert(l[3],f[3],c[3],a[3]);return this.I.push(u,d,m,u,m,_),this}tri(t,e,n,s={}){let r=Ji(Us(Ci(e,t),Ci(n,t))),o=[t,e,n],l=s.c?typeof s.c[0]=="number"?[s.c,s.c,s.c]:s.c:[Nn,Nn,Nn],c=s.uv||[[0,0],[1,0],[0,1]];s.face&&Ro(r,s.face)<0&&(o=[t,n,e],l=[l[0],l[2],l[1]],c=[c[0],c[2],c[1]],r=[-r[0],-r[1],-r[2]]);let a=this.vert(o[0],r,c[0],l[0]),h=this.vert(o[1],r,c[1],l[1]),f=this.vert(o[2],r,c[2],l[2]);return this.I.push(a,h,f),this}grid(t,e,n,s,r,o,l){let c=Ji(Us(e,n)),a=!1;l&&Ro(c,l)<0&&(a=!0,c=[-c[0],-c[1],-c[2]]);let h=[];for(let f=0;f<r.length;f++){let u=[];for(let d=0;d<s.length;d++){let m=s[d],_=r[f],p=[t[0]+e[0]*m+n[0]*_,t[1]+e[1]*m+n[1]*_,t[2]+e[2]*m+n[2]*_],g=o(m,_,p);u.push(this.vert(p,c,g.uv||[m,_],g.c||Nn))}h.push(u)}for(let f=0;f<r.length-1;f++)for(let u=0;u<s.length-1;u++){let d=h[f][u],m=h[f][u+1],_=h[f+1][u+1],p=h[f+1][u];a?this.I.push(d,_,m,d,p,_):this.I.push(d,m,_,d,_,p)}return this}net(t,e={}){let n=t.length,s=t[0].length,r=[];for(let c=0;c<n;c++){let a=[];for(let h=0;h<s;h++){let f=t[c][Math.max(0,h-1)].p,u=t[c][Math.min(s-1,h+1)].p,d=t[Math.max(0,c-1)][h].p,m=t[Math.min(n-1,c+1)][h].p,_=Us(Ci(u,f),Ci(m,d)),p=Math.hypot(_[0],_[1],_[2]);a.push(p>1e-12?[_[0]/p,_[1]/p,_[2]/p]:[0,1,0])}r.push(a)}let o=!1;if(e.face)t:for(let c=0;c<n-1;c++)for(let a=0;a<s-1;a++){let h=Us(Ci(t[c][a+1].p,t[c][a].p),Ci(t[c+1][a].p,t[c][a].p));if(Math.hypot(h[0],h[1],h[2])>1e-9){o=Ro(h,e.face)<0;break t}}let l=t.map((c,a)=>c.map((h,f)=>{let u=r[a][f];return this.vert(h.p,o?[-u[0],-u[1],-u[2]]:u,h.uv||[0,0],h.c||Nn)}));for(let c=0;c<n-1;c++)for(let a=0;a<s-1;a++){let h=l[c][a],f=l[c][a+1],u=l[c+1][a+1],d=l[c+1][a];o?this.I.push(h,u,f,h,d,u):this.I.push(h,f,u,h,u,d)}return this}box(t,e,n=Nn,s=""){let[r,o,l]=t,[c,a,h]=e,f=(u,d,m,_,p,g)=>{s.includes(g)||this.quad(u,d,m,_,{c:typeof n=="function"?n(p):n,face:p})};return f([r,o,h],[c,o,h],[c,a,h],[r,a,h],[0,0,1],"f"),f([c,o,l],[r,o,l],[r,a,l],[c,a,l],[0,0,-1],"b"),f([r,o,l],[r,o,h],[r,a,h],[r,a,l],[-1,0,0],"l"),f([c,o,h],[c,o,l],[c,a,l],[c,a,h],[1,0,0],"r"),f([r,a,h],[c,a,h],[c,a,l],[r,a,l],[0,1,0],"t"),f([r,o,l],[c,o,l],[c,o,h],[r,o,h],[0,-1,0],"u"),this}lathe(t,e,n={}){let s=n.x||0,r=n.y||0,o=n.z||0,l=n.sx||1,c=n.sz||1,a=n.a0||0,h=n.a1===void 0?Math.PI*2:n.a1,f=typeof n.c=="function"?n.c:()=>n.c||Nn,u=n.flip?-1:1,d=[];for(let m=0;m<=e;m++){let _=a+(h-a)*(m/e);d.push([_,Math.cos(_),Math.sin(_)])}return typeof t[0][0]=="number"&&(t=[t]),t.forEach((m,_)=>{let p=[];for(let g=0;g<m.length;g++){let y=m[Math.max(0,g-1)],S=m[Math.min(m.length-1,g+1)],v=S[0]-y[0],w=S[1]-y[1],b=Math.hypot(v,w)||1;v/=b,w/=b;let x=w*u,M=-v*u,T=[];for(let E=0;E<=e;E++){let[L,C,B]=d[E],A=[s+m[g][0]*C*l,r+m[g][1],o+m[g][0]*B*c],U=Ji([x*C/l,M,x*B/c]);T.push(this.vert(A,U,n.uv?n.uv(g,E,_):[E/e,g/(m.length-1)],f(g,m[g],L,_)))}p.push(T)}for(let g=0;g<m.length-1;g++)for(let y=0;y<e;y++){let S=p[g][y],v=p[g][y+1],w=p[g+1][y+1],b=p[g+1][y];n.flip?this.I.push(S,v,w,S,w,b):this.I.push(S,w,v,S,b,w)}}),this}ball(t,e,n,s,r,o,l=Nn,c=-1,a=1){let h=[];for(let f=0;f<=o;f++){let u=c+(a-c)*(f/o),d=Math.asin(ke(u,-1,1));h.push([Math.cos(d),Math.sin(d)*n])}return this.lathe(h,r,{x:t[0],y:t[1],z:t[2],sx:e,sz:s,c:l})}tube(t,e,n,s=Nn,r=!1){let o=[],l=[],c=[0,1,0];for(let a=0;a<t.length;a++){let h=Ji(Ci(t[Math.min(t.length-1,a+1)],t[Math.max(0,a-1)]));Math.abs(Ro(h,c))>.95&&(c=[1,0,0]);let f=Ji(Us(h,c)),u=Ji(Us(f,h));c=u;let d=typeof e=="function"?e(a/(t.length-1)):e,m=[],_=[];for(let p=0;p<=n;p++){let g=p/n*Math.PI*2,y=Math.cos(g),S=Math.sin(g),v=[u[0]*y+f[0]*S,u[1]*y+f[1]*S,u[2]*y+f[2]*S],w=[t[a][0]+v[0]*d,t[a][1]+v[1]*d,t[a][2]+v[2]*d];_.push(w),m.push(this.vert(w,v,[p/n,a/(t.length-1)],typeof s=="function"?s(a/(t.length-1)):s))}o.push(m),l.push(_)}for(let a=0;a<t.length-1;a++)for(let h=0;h<n;h++){let f=o[a][h],u=o[a][h+1],d=o[a+1][h+1],m=o[a+1][h];this.I.push(f,u,d,f,d,m)}if(r)for(let[a,h]of[[0,-1],[t.length-1,1]]){let f=Ji(Ci(t[Math.min(t.length-1,a+1)],t[Math.max(0,a-1)])),u=[f[0]*h,f[1]*h,f[2]*h],d=this.vert(t[a],u,[.5,.5],typeof s=="function"?s(a?1:0):s);for(let m=0;m<n;m++){let _=this.vert(l[a][m],u,[0,0],typeof s=="function"?s(a?1:0):s),p=this.vert(l[a][m+1],u,[0,0],typeof s=="function"?s(a?1:0):s);h>0?this.I.push(d,_,p):this.I.push(d,p,_)}}return this}frame(t,e,n,s,r,o,l,c=Nn){let a=(f,u,d)=>[t[0]+e[0]*f+n[0]*u+s[0]*d,t[1]+e[1]*f+n[1]*u+s[1]*d,t[2]+e[2]*f+n[2]*u+s[2]*d],h=(f,u,d)=>Ji([e[0]*f+n[0]*u+s[0]*d,e[1]*f+n[1]*u+s[1]*d,e[2]*f+n[2]*u+s[2]*d]);for(let f=0;f<l.length-1;f++){let[u,d]=l[f],[m,_]=l[f+1],p=r/2+u,g=o/2+u,y=r/2+m,S=o/2+m,v=m-u,w=_-d,b=Math.hypot(v,w)||1,x=-w/b,M=v/b,T=(M<0||M===0&&x<0&&w>0,1),E=typeof c=="function"?c(f):c;this.quad(a(-p,g,d),a(p,g,d),a(y,S,_),a(-y,S,_),{c:E,n:h(0,x*T,M*T),face:h(0,x,M)}),this.quad(a(p,g,d),a(p,-g,d),a(y,-S,_),a(y,S,_),{c:E,n:h(x*T,0,M*T),face:h(x,0,M)}),this.quad(a(p,-g,d),a(-p,-g,d),a(-y,-S,_),a(y,-S,_),{c:E,n:h(0,-x*T,M*T),face:h(0,-x,M)}),this.quad(a(-p,-g,d),a(-p,g,d),a(-y,S,_),a(-y,-S,_),{c:E,n:h(-x*T,0,M*T),face:h(-x,0,M)})}return this}build(){let t=new Vn;return t.setAttribute("position",new an(this.P.slice(0,this.verts*3),3)),t.setAttribute("normal",new an(this.N.slice(0,this.verts*3),3)),t.setAttribute("uv",new an(this.U.slice(0,this.verts*2),2)),t.setAttribute("color",new an(this.C.slice(0,this.verts*3),3)),t.setIndex(this.verts>65535?new Rs(this.I,1):new As(this.I,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}};var pt=(i,t)=>Qt(i,Math.pow(Math.max(0,t),2.2)),Yh=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4),Ae=(i,t=i,e=i)=>[Yh(Math.max(0,i)),Yh(Math.max(0,t)),Yh(Math.max(0,e))],Pe=1.7,Tr=3,xe=[0,1,0],On=2,Ze=3,Jt={stone:at("#eadfc8"),trim:at("#f4ecd8"),navy:at("#1c2a4a"),parch:at("#f2e6cc"),white:[1,1,1],brass:at("#d0a650"),rope:at("#8f1d2c"),soon:at("#6d7486"),warm:at("#fff0d2"),cool:at("#eef2f6"),dark:at("#17130f")},My={walnut:[.5,.36,.3],bleach:[1.3,1.24,1.12]};function Hl(i){let t=!i||i==="walnut"||i==="bleach",e={stone:Tr,check:1.8,terrazzo:1.1,parquet:1.4}[i]||1.8,n=My[i]||Jt.white;return{material:t?"oak":i,uv:t?(s,r)=>[(s+r)*.7071/e,(r-s)*.7071/e]:(s,r)=>[s/e,r/e],tone:n}}var zt=ft.archW/2,Ye=ft.spring,zl=16,Co=[0,.3,1.1,2,Ye],Gl=i=>new Bt().makeRotationY(i),wr=class{constructor(t){this.name=t,this.g={}}geo(t,e=null){return(this.g[t]||(this.g[t]=new Dn)).xf(e)}},ii=(i,t,e)=>{let n=Math.max(1,Math.round(Math.abs(t-i)/e)),s=[];for(let r=0;r<n;r++)s.push(i+(t-i)*r/n);return s.push(t),s},Ii=(i=0)=>{let t=[];for(let e of Co)t.push([-(zt+i),e]);for(let e=1;e<zl;e++){let n=Math.PI-e/zl*Math.PI;t.push([Math.cos(n)*(zt+i),Ye+Math.sin(n)*(zt+i)])}for(let e=Co.length-1;e>=0;e--)t.push([zt+i,Co[e]]);return t};function Os(i,t){let{d:e,x0:n,x1:s,y1:r,col:o}=t,l=-e,c=[0,0,t.face],a=(p,g)=>({p:[p,g,l],uv:t.uv?t.uv(p,g):[p/Pe,g/Pe],c:o(p,g)}),h=[0,.34,.67,1],f=t.arc||Ii().filter(([,p])=>p>=Ye),[u,d]=f[0],m=[...Co.slice(0,-1),...h.map(p=>d+p*(r-d))];for(let[p,g]of[[n,u],[-u,s]]){if(Math.abs(g-p)<1e-6)continue;let y=ii(p,g,.7);i.net(m.map(S=>y.map(v=>a(v,S))),{face:c})}let _=h.map(p=>f.map(([g,y])=>a(g,y+p*(r-y))));i.net(_,{face:c})}function Zh(i,t){let{d:e,col:n}=t,s=Co.map(l=>l/Ye),r=t.uv||((l,c)=>[l/Pe,c/Pe]),o=s.map(l=>{let c=[];for(let a=0;a<=zl;a++){let h=Math.PI-a/zl*Math.PI,f=Math.cos(h)*zt,u=Ye+Math.sin(h)*zt;c.push({p:[f,l*u,-e],uv:r(f,l*u),c:n(f,l*u)})}return c});i.net(o,{face:[0,0,t.face]})}function Fs(i,t){let{d0:e,d1:n,col:s}=t,r=Ii(0),o=[0];for(let a=1;a<r.length;a++)o.push(o[a-1]+Math.hypot(r[a][0]-r[a-1][0],r[a][1]-r[a-1][1]));let l=t.ds||ii(e,n,t.every||.8),c=t.lift||(()=>0);i.net(l.map(a=>{let h=c(a);return r.map(([f,u],d)=>({p:[f,u+h,-a],uv:t.uv?t.uv(a,o[d],o[o.length-1]):[o[d]/Pe,a/Pe],c:s(a,f,u)}))}),{face:[1,0,0]})}function Bs(i,t){let{d:e,w:n,proud:s,col:r}=t,o=t.face,l=-e+o*s,c=-e,a=Ii(0),h=Ii(n),f=(u,d,m=1)=>u.map(([_,p])=>({p:[_,p,d],uv:[_/Pe,p/Pe],c:m===1?r(_,p):Qt(r(_,p),m)}));i.net([f(a,l),f(h,l)],{face:[0,0,o]}),i.net([f(h,l,.55),f(h,c,.55)],{face:[-1,0,0]})}function Fn(i,t,e,n,s,r,o,l,c,a){let h=(u,d,m)=>[t[0]+e[0]*u+s[0]*m,d,t[2]+e[2]*u+s[2]*m],f=typeof c=="function"?[c(r),c(r),c(o),c(o)]:c;i.quad(h(0,r,l),h(n,r,l),h(n,o,l),h(0,o,l),{c:f,uv:[[0,r/Pe],[n/Pe,r/Pe],[n/Pe,o/Pe],[0,o/Pe]],face:s}),a&&i.quad(h(0,o,l),h(n,o,l),h(n,o,0),h(0,o,0),{c:a,face:xe})}var by=i=>{let t=parseInt(i.replace("#",""),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},qn=(i,t=1,e=1)=>{let n=by(i);return Ae((1+(n[0]-1)*t)*e,(1+(n[1]-1)*t)*e,(1+(n[2]-1)*t)*e)};function hn(i,t,e,n,s,r=14,o=1,l=1,c=0){let a=Math.cos(c),h=Math.sin(c),f=(u,d)=>{let m=Math.cos(d)*u*o,_=Math.sin(d)*u*l;return[t+m*a+_*h,n,e-m*h+_*a]};for(let u=0;u<s.length-1;u++){let[d,m]=s[u],[_,p]=s[u+1];for(let g=0;g<r;g++){let y=g/r*Math.PI*2,S=(g+1)/r*Math.PI*2;d===0?i.tri(f(0,0),f(_,y),f(_,S),{c:[m,p,p],face:xe}):i.quad(f(d,y),f(_,y),f(_,S),f(d,S),{c:[m,p,p,m],face:xe})}}}var Io="#1c2a4a",Sy="#f2e6cc",$h='"Titan One", "Arial Black", sans-serif',Jh='Karla, "Helvetica Neue", Arial, sans-serif',yi=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},_i=(i,t={})=>{let e=new to(i);return e.colorSpace=bn,t.repeat&&(e.wrapS=e.wrapT=or),e.anisotropy=t.aniso||1,e.generateMipmaps=t.mip!==!1,e.minFilter=t.mip===!1?mn:ui,t.data&&(e.colorSpace=gi),e.needsUpdate=!0,e},Kh=new Map,Lo=(i,t)=>{let e=Kh.get(i);return e||Kh.set(i,e=t()),e};function wy(i,t,e){let n=wn(e),s=new Float32Array(t*t);for(let h=0;h<s.length;h++)s[h]=n();let r=new Float32Array(i*i),o=t/i,l=new Int32Array(i),c=new Int32Array(i),a=new Float64Array(i);for(let h=0;h<i;h++){let f=h*o,u=Math.floor(f),d=f-u;l[h]=u,c[h]=(u+1)%t,a[h]=d*d*(3-2*d)}for(let h=0;h<i;h++){let f=l[h]*t,u=c[h]*t,d=a[h],m=h*i;for(let _=0;_<i;_++){let p=a[_],g=s[f+l[_]],y=s[f+c[_]],S=s[u+l[_]],v=s[u+c[_]];r[m+_]=g+(y-g)*p+(S-g)*d+(g-y-S+v)*p*d}}return r}function Po(i,t,e){let n=new Float32Array(i*i),s=0;for(let[r,o]of e){let l=wy(i,r,t+r*7);for(let c=0;c<n.length;c++)n[c]+=l[c]*o;s+=o}for(let r=0;r<n.length;r++)n[r]/=s;return n}function jh(i){let t=Lo("plaster",()=>{let n=yi(256,256),s=n.getContext("2d"),r=s.createImageData(256,256),o=Po(256,11,[[4,.5],[16,.3],[64,.35],[128,.3]]);for(let l=0;l<65536;l++){let c=232+(o[l]-.5)*46;r.data[l*4]=c,r.data[l*4+1]=c,r.data[l*4+2]=c,r.data[l*4+3]=255}return s.putImageData(r,0,0),n});return _i(t,{repeat:!0,aniso:i})}var Ar={walnut:{w:1.7,h:4.55,color:"#80482e"},venetian:{w:3.6,h:3.6},damask:{w:.66,h:.88},marble:{w:4.8,h:4.55,color:"#fffaf4"}},No={...Ar,stripe:{w:.42,h:1.7},limewash:{w:3.2,h:3.2}};function Ty(i){i.fillStyle="#cacaca",i.fillRect(0,0,256,256);let t=new Path2D("M0 54 C-4 38 -24 30 0 4 C24 30 4 38 0 54 M4 64 Q12 30 39 34 Q26 38 32 46 Q22 46 4 64 M4 80 C27 41 56 60 46 70 C36 80 35 66 41 65 Q28 61 4 80 M2 97 Q15 70 35 77 Q27 93 2 97"),e=new Path2D("M0 122 C9 87 70 103 74 48 C77 8 37 9 45 26 C52 37 64 22 55 21 M0 108 Q64 95 59 57 Q56 39 70 38 M0 117 L0 42");i.lineCap="round",i.lineWidth=3.4;for(let[n,s]of[[128,0],[128,256],[0,128],[256,128]])for(let r of[-1,1])i.save(),i.translate(n,s-64),i.scale(r,1),i.fillStyle="#f6f6f6",i.strokeStyle="#ededed",i.fill(t),i.stroke(e),i.fill(new Path2D("M61 84 Q91 68 86 33 Q98 49 99 47 Q101 74 61 84 M20 103 Q52 83 75 95 Q54 113 20 103")),i.restore();i.fillStyle="#ffffff21";for(let n=0;n<256;n+=2)i.fillRect(n,0,1,256)}function nd(i,t){let e=i==="marble"?512:256,n=yi(e,e),s=n.getContext("2d");if(i==="stripe")s.fillStyle="#ececec",s.fillRect(0,0,e,e),s.fillStyle="#bfbfbf",s.fillRect(e/4,0,e/2,e);else if(i==="damask")Ty(s);else{let r=s.createImageData(e,e),o=wn(429),l=Po(e,37,[[4,1],[8,.45],[16,.18],[64,.09]]),c=Po(e,75,[[6,1],[18,.48],[48,.23],[112,.12]]);for(let a=0;a<e*e;a++){let h=a%e/e,f=(a/e|0)/e,u=l[a]-.5,d=c[a]-.5,m,_,p;if(i==="limewash"){let g=221+93*u+37*d+7*(o()-.5);m=g+4,_=g,p=g-4}else if(i==="walnut"){let g=(h+u*.09+d*.012)*Math.PI*2;m=_=p=211+26*Math.sin(g*4)+17*Math.sin(g*19)+11*Math.sin(g*51)+8*Math.sin(g*103)-o()*10}else if(i==="marble"){let g=h+f+u*.46+d*.18,y=g-Math.round(g),S=g*2+d*.5,v=Math.max(0,1-Math.abs(y)*19)**2*(.82+u+d),w=Math.max(0,1-Math.abs(S-Math.round(S))*61)*(.7-u),b=Math.max(0,1-Math.abs(y+u*.17-d*.28)*96)*(.73-d);p=235+u*46+d*36-66*v-54*w-101*b,_=p+b*39-v*6,m=p+b*72-v*9}else m=_=p=218+66*u+50*d+9*Math.tanh(22*(u+d))+5*(o()-.5);r.data[a*4]=m,r.data[a*4+1]=_,r.data[a*4+2]=p,r.data[a*4+3]=255}if(s.putImageData(r,0,0),i==="marble")for(let a of[0,e/2])s.fillStyle="#3926152b",s.fillRect(a,0,1,e),s.fillStyle="#ffffff65",s.fillRect(a+1,0,1,e);if(i==="venetian")for(let a=0;a<530;a++){let h=o()*e,f=o()*e,u=o()*Math.PI,d=8+o()*18;s.fillStyle=o()<.55?"#fff2":"#0000000a";for(let m of[h,h+(h<e/2?e:-e)])for(let _ of[f,f+(f<e/2?e:-e)])s.beginPath(),s.ellipse(m,_,d,d*.36,u,0,Math.PI),s.fill()}}return _i(n,{repeat:!0,aniso:t})}function Qh(i){let t=Lo("stone",()=>{let n=yi(512,512),s=n.getContext("2d"),r=s.createImageData(512,512),o=Po(512,5,[[3,.6],[8,.5],[32,.3],[128,.22]]),l=Po(512,23,[[4,.7],[12,.4],[48,.2]]),c=wn(91),a=[.97+c()*.06,.97+c()*.06,.97+c()*.06,.97+c()*.06];for(let h=0;h<262144;h++){let f=h%512,u=h/512|0,d=512/2,m=Math.max(0,1-Math.abs(l[h]-.5)*26),_=.86+(o[h]-.5)*.3-m*.09;_*=a[(f<d?0:1)+(u<d?0:2)];let p=Math.min(f%d,d-f%d),g=Math.min(u%d,d-u%d),y=Math.min(p,g);y<1.5?_*=.8:y<2.5&&(_*=.93),r.data[h*4]=Math.min(255,255*_),r.data[h*4+1]=Math.min(255,247*_),r.data[h*4+2]=Math.min(255,232*_),r.data[h*4+3]=255}return s.putImageData(r,0,0),n});return _i(t,{repeat:!0,aniso:i})}function id(i){let t=i.image.width/2,e=yi(2*t,2*t),n=e.getContext("2d");return n.drawImage(i.image,0,0),n.fillStyle="rgba(0,0,0,.58)",n.fillRect(0,0,t,t),n.fillRect(t,t,t,t),_i(e,{repeat:!0,aniso:i.anisotropy})}function t0(i){let t=Lo("oak",()=>{let o=yi(1024,1024),l=o.getContext("2d"),c=wn(77);l.fillStyle="#8a5f35",l.fillRect(0,0,1024,1024);let a=(h,f,u,d)=>{let m=c(),_=c(),p=.86+m*.26,g=`rgb(${Math.round((176+_*14)*p)},${Math.round((126+_*6)*p)},${Math.round(74*p)})`;for(let y of[-20,0,20])for(let S of[-20,0,20]){let v=(h+y)*51.2,w=(f+S)*51.2,b=u*51.2,x=d*51.2;if(v>1024||w>1024||v+b<0||w+x<0)continue;l.fillStyle=g,l.fillRect(v,w,b,x),l.save(),l.beginPath(),l.rect(v,w,b,x),l.clip();let M=wn(Math.floor(m*1e6)+3);for(let T=0;T<9;T++){if(l.strokeStyle=`rgba(${M()<.5?"60,34,12":"255,226,170"},${.05+M()*.08})`,l.lineWidth=.6+M()*1.6,l.beginPath(),u>d){let E=w+M()*x;l.moveTo(v,E),l.bezierCurveTo(v+b*.3,E+(M()-.5)*6,v+b*.7,E+(M()-.5)*6,v+b,E+(M()-.5)*4)}else{let E=v+M()*b;l.moveTo(E,w),l.bezierCurveTo(E+(M()-.5)*6,w+x*.3,E+(M()-.5)*6,w+x*.7,E+(M()-.5)*4,w+x)}l.stroke()}l.restore(),l.strokeStyle="rgba(46,26,10,0.55)",l.lineWidth=1.4,l.strokeRect(v+.5,w+.5,b-1,x-1),l.strokeStyle="rgba(255,230,180,0.10)",l.lineWidth=1,l.strokeRect(v+2,w+2,b-4,x-4)}};for(let h=-20;h<40;h++)for(let f=-2;f<=2;f++){let u=h+10*f,d=h,m=_=>(_%20+20)%20;if(h>=0&&h<20){u>=0&&u<20&&a(m(u),m(d),5,1);let _=h+5+10*f,p=h-5+1;_>=0&&_<20&&a(m(_),m(p),1,5)}}return o});return _i(t,{repeat:!0,aniso:i})}function e0(i){let t=Lo("terrazzo",()=>{let n=yi(256,256),s=n.getContext("2d"),r=wn(51),o=["#f4e9d6","#b3a390","#8e654e","#80635e","#55645e","#604d46"];s.fillStyle="#d7c9b4",s.fillRect(0,0,256,256);for(let l=0;l<170;l++){let c=1+r()**2*6,a=r()*Math.PI*2,h=c+r()*(256-c*2),f=c+r()*(256-c*2);s.fillStyle=o[Math.floor(r()*o.length)],s.beginPath();for(let u=0;u<5;u++){let d=a+u*Math.PI*2/5,m=c*(.55+r()*.45);s.lineTo(h+Math.cos(d)*m,f+Math.sin(d)*m)}s.closePath(),s.fill()}return n});return _i(t,{repeat:!0,aniso:i})}function n0(i){let t=Lo("parquet",()=>{let n=yi(256,256),s=n.getContext("2d"),r=wn(83),o=256/2,l=o/4,c=["#8d5e3c","#a06d47","#875437","#966140","#a77550"];s.fillStyle="#503322",s.fillRect(0,0,256,256);for(let a=0;a<2;a++)for(let h=0;h<2;h++){s.save(),s.translate(o*(h+.5),o*(a+.5)),(a+h)%2&&s.rotate(Math.PI/2),s.translate(-o/2,-o/2);for(let f=0;f<4;f++){let u=f*l;s.fillStyle=c[Math.floor(r()*c.length)],s.fillRect(1,u+1,o-2,l-2);for(let d=0;d<7;d++){let m=u+4+r()*(l-8);s.strokeStyle=r()<.5?"rgba(49,25,13,.17)":"rgba(230,177,120,.20)",s.beginPath(),s.moveTo(2,m),s.bezierCurveTo(o*.35,m+2,o*.72,m-2,o-2,m),s.stroke()}}s.restore()}return n});return _i(t,{repeat:!0,aniso:i})}function sd(){let t=yi(256,256),e=t.getContext("2d");e.fillStyle="#f4f4f4",e.fillRect(0,0,256,256);let n=(s,r,o,l,c)=>{let a=s,h=256-s;e.fillStyle=c,e.fillRect(a,a,h-a,h-a);let f=14;e.fillStyle=r,e.beginPath(),e.moveTo(a,a),e.lineTo(h,a),e.lineTo(h-f,a+f),e.lineTo(a+f,a+f),e.fill(),e.fillStyle=l,e.beginPath(),e.moveTo(a,h),e.lineTo(h,h),e.lineTo(h-f,h-f),e.lineTo(a+f,h-f),e.fill(),e.fillStyle=o,e.beginPath(),e.moveTo(a,a),e.lineTo(a+f,a+f),e.lineTo(a+f,h-f),e.lineTo(a,h),e.fill(),e.beginPath(),e.moveTo(h,a),e.lineTo(h-f,a+f),e.lineTo(h-f,h-f),e.lineTo(h,h),e.fill()};return n(26,"#ffffff","#d2d2d2","#a9a9a9","#dcdcdc"),n(58,"#f6f6f6","#c4c4c4","#9e9e9e","#cfcfcf"),e.fillStyle="#e6e6e6",e.beginPath(),e.arc(256/2,256/2,20,0,7),e.fill(),e.fillStyle="#b5b5b5",e.beginPath(),e.arc(256/2,256/2+2,11,0,7),e.fill(),e.fillStyle="#f2f2f2",e.beginPath(),e.arc(256/2,256/2,9,0,7),e.fill(),_i(t,{repeat:!0,aniso:4})}function rd(){let t=yi(128,128),e=t.getContext("2d");e.fillStyle="#5b5448",e.fillRect(0,0,128,128);let n=e.createRadialGradient(128/2,128/2,128*.1,128/2,128/2,128*.72);return n.addColorStop(0,"#ffffff"),n.addColorStop(.6,"#fff6e2"),n.addColorStop(1,"#efdcb8"),e.fillStyle=n,e.fillRect(4,4,120,120),_i(t,{repeat:!0,aniso:4})}function ed(i,t){let e=yi(i,i),n=e.getContext("2d");return n.fillStyle="#000",n.fillRect(0,0,i,i),t(n,i),_i(e,{mip:!0})}function od(){let i=ed(256,(e,n)=>{let s=e.createRadialGradient(n*.5,n*.5,0,n*.5,n*.5,n*.5);s.addColorStop(0,"#8f8f8f"),s.addColorStop(.6,"#6e6e6e"),s.addColorStop(.86,"#454545"),s.addColorStop(1,"#2a2a2a"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createLinearGradient(0,0,0,n),s.addColorStop(0,"rgba(255,255,255,0.42)"),s.addColorStop(.45,"rgba(255,255,255,0.05)"),s.addColorStop(1,"rgba(0,0,0,0.3)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.36,n*.24,0,n*.36,n*.24,n*.34),s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,255,255,0.75)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.7,n*.84,0,n*.7,n*.84,n*.3),s.addColorStop(0,"rgba(255,240,215,0.35)"),s.addColorStop(1,"rgba(255,240,215,0)"),e.fillStyle=s,e.fillRect(0,0,n,n)}),t=ed(256,(e,n)=>{let s=e.createLinearGradient(0,0,0,n);s.addColorStop(0,"#f2f2f2"),s.addColorStop(.35,"#c9c9c9"),s.addColorStop(.75,"#8a8a8a"),s.addColorStop(1,"#666"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.5,n*.5,n*.2,n*.5,n*.5,n*.5),s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,0.3)"),e.fillStyle=s,e.fillRect(0,0,n,n),s=e.createRadialGradient(n*.4,n*.22,0,n*.4,n*.22,n*.4),s.addColorStop(0,"rgba(255,255,255,0.5)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,n,n)});return{gloss:i,clay:t}}var Er=(i,t,e,n,s,r=10)=>{let o=n;for(;;){if(i.font=e.replace("%",o),i.measureText(t).width<=s||o<=r)return o;o-=2}},Vl=class{constructor(t,e,n,s,r={}){this.w=t,this.h=e,this.cw=n,this.ch=s,this.cols=Math.floor(t/n),this.rows=Math.floor(e/s),this.c=yi(t,e),this.x=this.c.getContext("2d"),this.n=0,this.o=r,this.held=[],this.tex=_i(this.c,{aniso:r.aniso||4,data:!!r.mask}),this.wipe(0,0,t,e)}wipe(t,e,n,s){let r=this.x;this.o.mask?(r.fillStyle="#000",r.fillRect(t,e,n,s)):r.clearRect(t,e,n,s)}get room(){return this.cols*this.rows-this.n}add(t){let e=Math.min(this.n,this.cols*this.rows-1);this.n++;let n=e%this.cols*this.cw,s=Math.floor(e/this.cols)*this.ch,r=this.x,o=.75,l=[(n+o)/this.w,1-(s+this.ch-o)/this.h,(n+this.cw-o)/this.w,1-(s+o)/this.h];return t.key&&this.held[e]===t.key||(this.held[e]=t.key,r.save(),r.beginPath(),r.rect(n,s,this.cw,this.ch),r.clip(),this.wipe(n,s,this.cw,this.ch),r.translate(n,s),t(r,this.cw,this.ch),r.restore(),this.tex.needsUpdate=!0),l}clear(){this.n=0}forget(){this.held.length=0}},i0=(i,...t)=>Object.assign(i,{key:JSON.stringify(t)}),s0=i=>(i?`"${i}", `:"")+$h,ad=(i,t,e)=>i0((n,s,r)=>{let o=s0(e);n.fillStyle=Sy,n.fillRect(0,0,s,r),n.fillStyle=t||Io,n.fillRect(0,r-16,s,16),n.fillStyle=Io,n.textAlign="center",n.textBaseline="middle";let l=(r-16)/2,c=Er(n,i,`400 %px ${o}`,Math.round(r*.56),s-90);n.font=`400 ${c}px ${o}`,n.fillText(i,s/2,l+c*.04)},i,t,e),ld=(i,t,e)=>i0((n,s,r)=>{let o=s0(e);n.fillStyle="#f6eedc",n.fillRect(0,0,s,r),n.strokeStyle="rgba(28,42,74,0.35)",n.lineWidth=3,n.strokeRect(1.5,1.5,s-3,r-3),n.fillStyle=Io,n.textAlign="left",n.textBaseline="alphabetic";let l=Er(n,i,`400 %px ${o}`,44,s-40);n.font=`400 ${l}px ${o}`,n.fillText(i,20,r*.5),n.fillStyle="#4a4a55";let c=Er(n,t,`700 %px ${Jh}`,28,s-40);n.font=`700 ${c}px ${Jh}`,n.fillText(t,20,r*.5+38)},i,t,e),Ey=(i,t,e,n,s)=>{for(let r=n;;r-=2){if(i.font=e.replace("%",r),i.measureText(t).width<=s)return{s:r,rows:[t]};let o=t.split(" "),l=null;for(let c=1;c<o.length;c++){let a=o.slice(0,c).join(" "),h=o.slice(c).join(" "),f=i.measureText(a).width,u=i.measureText(h).width;f<=s&&u<=s&&(!l||Math.abs(f-u)<l.d)&&(l={d:Math.abs(f-u),rows:[a,h]})}if(l)return{s:r,rows:l.rows};if(r<=20)return{s:r,rows:[t]}}},cd=(i,t,e,n)=>i0((s,r,o)=>{let l=s0(n),c=10,a=r-c*2,h=`400 %px ${l}`;s.fillStyle=e,s.textAlign="left",s.textBaseline="alphabetic";let f=t.filter(Boolean),u=_=>{let p=Er(s,i,h,_,a),g=[i],y=p,S=i.split(" ");for(let x=1;x<S.length;x++){let M=[S.slice(0,x).join(" "),S.slice(x).join(" ")],T=Math.min(Er(s,M[0],h,_,a),Er(s,M[1],h,_,a));T>=p*1.25&&T>(g.length===2?y:0)&&(g=M,y=T)}let v=[],w=y*.8;g.forEach((x,M)=>{M&&(w+=y*1.04),v.push({t:x,y:w,font:h.replace("%",y)})}),w+=y*.24;let b=w;return w+=8,f.forEach((x,M)=>{let T=n?h:`${M===0?700:500} %px ${Jh}`,E=Ey(s,x,T,M===0?46:40,a);E.rows.forEach((L,C)=>{w+=E.s*(C===0?1.22:1.2),v.push({t:L,y:w,font:T.replace("%",E.s)})}),w+=4}),{out:v,bar:b,total:w+12}},d=u(116);for(let _=104;d.total>o-12&&_>=56;_-=12)d=u(_);let m=Math.max(4,(o-d.total)/2);for(let _ of d.out)s.font=_.font,s.fillText(_.t,c,m+_.y);s.fillRect(c,m+d.bar,170,8)},i,t,e,n),Do=(i,t)=>{let e=new gn(i);return e.colorSpace=bn,e.anisotropy=t||1,e.needsUpdate=!0,e},Ay=[["plaster",jh],["stone",Qh],["oak",t0],["terrazzo",e0],["parquet",n0]];function hd(){let i=Ay.find(([t])=>!Kh.has(t));return i?(i[1](1).dispose(),!0):!1}var ud=["stone","check","oak","terrazzo","parquet"];function ko(i,t,e){let n=new ti({map:i,vertexColors:!0,transparent:!0,depthWrite:!1});return n.userData.uR={value:new Me(t,e)},n.userData.shine=[t,e],n.onBeforeCompile=s=>{s.uniforms.uR=n.userData.uR,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
uniform vec2 uR;`).replace("#include <opaque_fragment>",`float fr = pow(1.0 - clamp(normalize(cameraPosition - vWp).y, 0.0, 1.0), 3.0);
diffuseColor.a = 1.0 - mix(uR.x, uR.y, fr);
#include <opaque_fragment>`)},n}var r0=(i,t)=>new ti({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Xa,blendEquation:Xi,blendSrc:i,blendDst:t,blendSrcAlpha:co,blendDstAlpha:Ps,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});function fd(i,t){let e=Math.min(8,i.capabilities.getMaxAnisotropy()),n=od(),s={plaster:jh(e),stone:Qh(e),oak:t0(e),terrazzo:e0(e),parquet:n0(e),coffer:sd(),glass:rd(),gloss:n.gloss,clay:n.clay};s.check=id(s.stone);let r=c=>new ti({vertexColors:!0,...c}),o={wall:r({map:s.plaster}),flat:r({}),dome:r({map:s.coffer}),glow:r({map:s.glass}),paint:r({map:t}),label:r({}),plaque:r({}),gloss:new dr({vertexColors:!0,matcap:s.gloss}),clay:new dr({vertexColors:!0,matcap:s.clay}),stone:ko(s.stone,.06,.36),check:ko(s.check,.06,.36),oak:ko(s.oak,.04,.27),terrazzo:ko(s.terrazzo,.06,.34),parquet:ko(s.parquet,.04,.27),title:new ti({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),rug:r({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),shade:r0(ho,co),radiance:r0(Ps,Ps),light:r0(ho,Ps)};for(let c of ud)o["step:"+c]=r({map:s[c]});for(let c of Object.keys(No)){let a;Object.defineProperty(o,c,{get(){return a||(s[c]=nd(c,e),a=r({map:s[c]}),a.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
            float glance = 1.0 - abs(dot(normalize(normalMatrix * normal), normalize(mvPosition.xyz)));
            vColor.rgb = mix(vColor.rgb, vec3(1.0, 0.97, 0.89), 0.086 * glance * glance);
          `)}),a}})}return{M:o,T:s,aniso:e,setShine:c=>{for(let a of[o.stone,o.check,o.oak,o.terrazzo,o.parquet])a.userData.uR.value.set(a.userData.shine[0]*c,a.userData.shine[1]*c)}}}var o0={...Object.fromEntries(ud.map(i=>["step:"+i,{}])),...Object.fromEntries(Object.keys(No).map(i=>[i,{twin:!0}])),wall:{twin:!0},flat:{twin:!0},dome:{twin:!0},glow:{twin:!0},paint:{twin:!0},plaque:{twin:!0},gloss:{twin:!0},clay:{twin:!0},label:{},stone:{order:0},check:{order:0},oak:{order:0},terrazzo:{order:0},parquet:{order:0},rug:{order:0},shade:{order:1},light:{order:2},radiance:{order:2},title:{order:3}};var Uo=at("#bd8e48"),a0=at("#f3d595"),Oo=at("#ede1c5"),l0=[0,0,1],dd=[1,0,0];function c0(i,t){let e=No[i],n=e?i:"wall",s=(u,d)=>e?[u/e.w,d/e.h]:[u/Pe,d/Pe],r=e?.color?at(e.color):t,o=Ar[i]&&i!=="marble"?1.1:1,l=i==="limewash"?kn(r,Jt.trim,.065):pt(r,o);function c(u,d,m,_,p,g,y,S=!1){if(!i||g<=0)return;let v=u.geo("flat",d),w=(x,M,T,E,L)=>Fn(v,m,_,g,p,x,M,T,E,L),b=(x,M,T)=>[m[0]+_[0]*x+p[0]*T,M,m[2]+_[2]*x+p[2]*T];if(i==="tile"){let x=pt(kn(r,Jt.trim,.54),.84),M=u.geo("gloss",d),T=Math.max(1,Math.round(g/.34)),E=g/T;w(.18,1.18,.012,x);for(let L=0;L<T;L++)for(let C=0;C<4;C++){let B=E*L+.006,A=E*(L+1)-.006,U=.188+.25*C,P=pt(r,.78+.08*Math.sin(L*2.7+C*3.1)),D=kn(P,Jt.trim,.24);M.quad(b(B,U,.02),b(A,U,.02),b(A,U+.236,.02),b(B,U+.236,.02),{c:[P,P,D,D].map(I=>Qt(I,Ze)),face:p})}w(1.18,1.235,.032,pt(r,.7),Jt.trim)}else if(i==="panel"||i==="walnut"){let x=i==="walnut",M=Math.max(1,Math.round(g/(x?1.5:.92))),T=g/M;x||w(.18,1.18,.01,pt(Oo,.81)),w(1.18,1.24,.034,pt(x?r:Oo,.74),x?Uo:Jt.trim);let E=[[0,.011],[.025,.033],[.045,.033],[.064,.011]],L=x?[pt(r,.58),Uo,pt(r,.86)]:[pt(Oo,.68),Oo,pt(Oo,.93)],C=(B,A,U)=>v.frame(b((B+.5)*T,(A+U)/2,0),_,xe,p,T-.27,U-A,E,P=>L[P]);if(T>.36)for(let B=0;B<M;B++)C(B,.34,1.03),x&&C(B,1.42,y-.19)}if(Ar[i])if(w(.18,.215,.025,Uo,a0),S){let x=(M,T)=>Ii(-M).map(([E,L])=>({p:[E,Math.max(.215,L),m[2]+.016],c:T}));v.net([x(.055,a0),x(.083,Uo)],{face:l0})}else w(y-.09,y-.055,.025,Uo,a0);w(0,.18,.034,pt(r,.69),pt(r,.96))}function a(u,d,m,_,p,g){c(u,d,[m,0,-_],dd,l0,p,g)}function h(u,d,m){c(u,d,[-zt,0,-m],dd,l0,2*zt,Ye,!0)}function f(u,d,m,_,p,g,y=_){Fs(u.geo(n,d),{d0:m,d1:_,uv:e&&((S,v,w)=>g?s(y-S,w-v):s(S-y,v)),col:(S,v,w)=>pt(l,p(w))});for(let S of[-1,1])c(u,d,[S*zt,0,-m],[0,0,-1],[-S,0,0],_-m,Ye)}return{ink:l,material:n,uv:s,bay:a,niche:h,passage:f}}function Fo(i){let t=i==="gothic",e=i==="imperial";if(!t&&!e&&i!=="roman")return null;let[n,s,r]=t?[1.65,3.74,2.57]:e?[2.15,5.3,0]:[1.82,3.42,1.82],o=s+r;return{style:i,gothic:t,imperial:e,w:n,spring:s,top:o,arc:(c=0)=>{let a=n+c;if(e)return[[-a,o+c],[a,o+c]];let h=(r*r-n*n)/(2*n),f=Math.acos(h/(a+h));return Array.from({length:25},(u,d)=>{let m=f*(1-Math.abs(d-12)/12);return[Math.sign(d-12)*((a+h)*Math.cos(m)-h),s+(a+h)*Math.sin(m)]})},hinge:n-.1,height:o+.74,width:n+.79}}function pd(i,t,e,n,s,r,o,l){let{width:c,height:a,arc:h,gothic:f}=s,u=i.geo("wall",t),d=Ii(),m=at(f?"#bcb4a9":"#e1d1b9"),_=g=>te((g-e)/3.65),p=ii(e,n,.57);u.net(p.map(g=>{let y=_(g),S=.75+.16*te((g-e)/(n-e));return d.map(([v,w],b)=>{let x=Un(v,v*c/zt,y),M=Un(w,a*Math.min(w/Ye,1),y),T=w>Ye?a+x+c:v<0?M:2*(a+c)-M;return{p:[x,M,-g],uv:[T/Pe,g/Pe],c:pt(m,S*(.76+.24*te(M/2))*(b===4||b===d.length-5?.86:1))}})}),{face:[1,0,0]}),i.geo(r.material).net(p.map(g=>[-1,0,1].map(y=>{let S=Lt(l,y*Un(zt,c,_(g)),0,g);return r.vertex(S,o+_(g)*(.15-.13*Math.abs(y)))})),{face:xe}),Os(u,{d:n,x0:-c,x1:c,y1:a,arc:h(),face:1,col:(g,y)=>pt(m,.72+.22*te(y/2)-.1*te((Math.abs(g)-c+.45)/.45))})}var Ry=i=>.84+.2*Math.cos(i+2.35),md=i=>t=>pt(i,t[1]>0?1.08:t[1]<0?.68:t[0]?.78:.97);function gd(i,t,e,n){i.notwin=!0;let s=i.geo("wall",t),r=i.geo("flat",t),o=-e,l=[0,0,-1],c=Jt.trim,a=at(n?.gothic?"#a79e91":"#d6be98"),h=at("#6eaddb"),f=at("#cfe5f1"),u=n?n.height:4.79,d=n?n.width+.31:2.04;r.quad([-22,u,o+1],[22,u,o+1],[22,18,o+1],[-22,18,o+1],{face:l,c:[f,f,h,h]}),Os(s,{d:e,x0:-12,x1:12,y1:u+.3,arc:n?.arc(),face:-1,col:(_,p)=>pt(a,(.77+.23*te(p))*(1-.2*te((p-u+.8)/.9)))}),n||(Bs(s,{d:e,w:.26,proud:.085,face:-1,col:()=>c}),Bs(s,{d:e+.085,w:.055,proud:.02,face:-1,col:()=>Jt.brass}));let m=(_,p,g,y,S,v)=>r.box([_-p/2,g,o-S],[_+p/2,g+y,o],md(v));for(let _ of[-1,1]){let p=_*d;m(p,.74,0,.34,.84,c),hn(i.geo("shade",t),p,o-.49,.002,[[0,Ae(.48)],[.92,Ae(1)]],16),r.lathe([[.37,.34],[.32,.41],[.34,.46],[.26,.52],[.23,u-.43],[.29,u-.37],[.26,u-.31],[.34,u-.17]],20,{x:p,z:o-.42,c:(g,y,S)=>pt(c,Ry(S)*(1-.16*te((y[1]-u+.79)/.6)))}),m(p,.76,u-.17,.17,.85,c),m(_*(d+2.8),4.85,0,.31,.3,c);for(let g=.36;g<u;g+=.48)m(_*(d+2.8),4.85,g,.012,.012,pt(a,.77))}m(0,24,u,.11,.92,c),m(0,24,u+.11,.32,.72,a),m(0,24,u+.43,.08,.82,Jt.brass),m(0,24,u+.51,.17,1.03,c);for(let[_,p,g,y]of[[.86,1.14,d+.82,c],[.88,.84,d+.25,pt(a,.91)]])r.tri([-g,u+.68,o-_],[g,u+.68,o-_],[0,u+.68+p,o-_],{face:l,c:y});for(let _=-12;_<=12;_++)m(_*.24,.13,u+.29,.14,.8,c)}function xd(i,t,e){let n=i.geo("flat",t),s=i.geo("wall",t),r=i.geo("shade",t),o=-e,l=wn(480),c=[0,0,1],a=at("#e1d7c3"),h=at("#eee6d4"),f=at("#918d84"),u=(y,S,v,w,b,x,M)=>n.box([y-w/2,v,o-S-b/2],[y+w/2,v+x,o-S+b/2],md(M),"u"),d=at("#fbf6ea"),m=at("#7cafd0"),_=[[0,d],[1.7,d],[5,at("#cce0ed")],[11,m],[28,m]];n.net(_.map(([y,S])=>[[-7,0],[-7,12],[7,12],[7,0]].map(([v,w])=>({p:[v,y,o-w],c:S}))),{face:[1,0,0]});for(let y of[0,1,2]){let S,v=at(["#c9d6d1","#aabfb7","#7e9885"][y]);for(let w=0;w<=60;w++){let b=w/4-7.5,x=o-11.9+y*.22,M=2.66-y*.37+Math.sin(b*.81+y*3)*.22+Math.cos(b*1.6+y)*.09+l()*.12;S&&n.quad([b-.25,0,x],[b,0,x],[b,M,x],S,{face:c,c:[d,d,v,v]}),S=[b,M,x]}}n.quad([-7,-.004,o],[7,-.004,o],[7,-.004,o-12],[-7,-.004,o-12],{c:f,face:xe});for(let y=0;y<15;y++){let S=y*.7,v=(b,x,M)=>{let T=E=>[b+.004,x-.004].map(L=>({p:[L,0,o-E],uv:[L/Pe,E/Pe],c:pt(M,.73+.27*te(E/3)-.13*te((Math.abs(L)-1.8)/1.1))}));s.net([T(S+.004),T(S+.696)],{face:xe})},w=y%2?[-2.05,-1.54,-.51,.51,1.54,2.05]:[-2.05,-1.025,0,1.025,2.05];for(let b=1;b<w.length;b++)v(w[b-1],w[b],pt(a,.94+.08*l()));for(let b of[-1,1]){let x=[2.05,2.16,2.47,2.52,3.5,4.5,5.5];for(let M=1;M<x.length;M++){let T=x[M-1],E=x[M];v(b<0?-E:T,b<0?-T:E,M===1||M===3?f:M===2?h:a)}}}let p=(y,S,v,w,b)=>{let x=at("#223a32"),M=at("#8f995c"),T=[0,.07,.22,.39,.54,.69,.83,.94,1];s.net(T.map((E,L)=>{let C=[];for(let B=0;B<11;B++){let A=Math.PI*2*B/11,U=[.28,.8,1,.96,.84,.69,.44,.23,0][L]*b*(.83+.27*l()),P=pt(kn(x,M,E*E*.48+.28*l()),.83+.34*Math.cos(A+.21));C.push({p:[y+Math.cos(A)*U,v+w*E+U*l()*.25,o-S+Math.sin(A)*U],uv:[1.2*B,1.3*L],c:P})}if(L>0&&L<T.length-1)for(let B=0;B<C.length;B++){let{p:A,c:U}=C[B],[P,D,I]=A,R=(P-y)*.16,z=(I-o+S)*.16;n.tri([P-z,D,I+R],[P+z,D,I-R],[P+R*l(),D+.09+l()*.095,I+z*l()],{face:[R,0,z],c:[pt(U,.9),U,pt(U,1.17)]})}return C.concat(C[0])}),{face:[1,0,0]})};for(let y of[-1,1]){let S=y*3.42;u(y*4.28,5.5,0,.25,11,1.01,a),u(y*4.28,5.5,1.01,.32,11,.1,h),u(S,5.48,0,1.47,7.7,.39,pt(a,.85)),u(S,5.48,.39,1.58,7.84,.085,h),u(S,5.48,.46,1.26,7.53,.25,at("#485a37"));for(let v=0;v<3;v++)p(S,2.32+v*2.83,.67,3.6+l(),.57);for(let v=0;v<22;v++)n.ball([S-y*.39,.72,o-2-v*.33],.27,.12+l()*.065,.25,7,4,(w,b,x)=>pt(at("#74814e"),.54+.12*w+l()*.15));for(let v=0;v<4;v++)p(y*(1.7+1.15*v),10.25+l(),.45,2.7+l()*1.5,.38+l()*.2);for(let v=0;v<3;v++){let w=2.32+v*2.83;hn(r,S-.93,o-w-.44,.002,[[0,Ae(.71)],[.78,Ae(.8)],[1,Ae(1)]],12,1.65,.47,-.45)}hn(r,y*2.74,o-5.4,.002,[[0,Ae(.57)],[1,Ae(1)]],16,.64,4.7)}u(0,9.75,0,12,.43,.27,a),u(0,9.75,.88,12,.44,.12,h);let g=(y,S,v,w,b)=>n.lathe(v,b,{x:y,z:o-S,c:(x,M,T)=>pt(w,.8+Math.cos(T-.46)*.2)});for(let y=-15;y<=15;y++)y%5===0?u(y*.36,9.75,.27,.35,.4,.61,a):g(y*.36,9.75,[[.1,.27],[.075,.38],[.115,.5],[.05,.76],[.115,.88]],a,7);hn(r,0,o-8.92,.002,[[0,Ae(.5)],[1.3,Ae(1)]],16,1,.65);for(let[y,S,v]of[[1.38,0,.16],[1.14,.16,.12],[.92,.28,.77],[1.11,1.05,.13]])u(0,8.92,S,y,y,v,a);g(0,8.92,[[.38,1.18],[.35,1.25],[.15,1.35],[.22,1.45],[.47,1.52],[.66,1.66],[.71,1.85],[.81,1.9],[.81,1.95],[.71,1.98]],at("#526759"),24)}var xs=.78,yd={stone:pt(at("#dcc8a2"),.8),trim:pt(at("#e6d4ae"),.82)};function _d(i,t,e){let{N:n,R:s,r0:r,fw:o,Rc:l,H:c,step:a}=i,h=t("hall"),f=c0(i.fin,i.wall?at(i.wall):i.low?yd.stone:Jt.stone),u=f.ink,d=i.low?yd.trim:Jt.trim,m=Z=>Ki([[0,.72],[.3,.8],[1.2,.92],[2.6,1],[c-.6,.97],[c,.86]],Z),_=Z=>1-.14*te((Math.abs(Z)-(o-.7))/.7),p=(Z,G)=>pt(u,m(G)*_(Z)),g=ke(1.9*Math.pow(s/6.2,.8),1.9,2*o-1),y=g*150/682,S=(4.52+c)/2,v=s-.035,w=Z=>{let{material:G,uv:Dt,tone:Ct}=Hl(Z.floor||"stone"),Ut=Z.floor==="stone",lt=Ut?[.7,.75,.82]:Ct;return{material:G,vertex:(bt,Nt,H=bt)=>{let[N,Y]=Z!==i?Yi(i,Z,H[0],H[2]):[H[0],H[2]];return{p:bt,uv:Ut?Dt(1.5*N,1.5*Y):Dt(N,Y),c:pt(lt,Nt)}}}},b=w(i),x=(Z,G,Dt,Ct,Ut,lt=i)=>{let{material:jt,vertex:bt}=lt===i?b:w(lt),Nt=ii(Dt,Ct,.9).map(H=>[-zt,0,zt].map(N=>bt(Lt(G.psi,N,0,H),Ut(H))));Z.geo(jt).net(Nt,{face:xe})};for(let Z of i.bays){let G=Gl(Z.psi),Dt=Z.wing,Ct=Dt?t(Dt.id):h;if(Z.kind==="wall"){let lt=h.geo(f.material,G);lt.grid([-o,0,-s],[1,0,0],xe,ii(0,2*o,.7),[0,.3,1.2,2.6,c-.6,c],(jt,bt)=>({uv:f.uv(jt-o,bt),c:p(jt-o,bt)}),[0,0,1]),i.fin?f.bay(h,G,-o,s,o*2,c):Fn(lt,[-o,0,-s],[1,0,0],o*2,[0,0,1],0,.3,.04,pt(u,.74),pt(u,.92));continue}Os(h.geo(f.material,G),{d:s,x0:-o,x1:o,y1:c,face:1,col:p,uv:f.uv}),Bs(h.geo("wall",G),{d:s,w:.2,proud:.035,face:1,col:(lt,jt)=>pt(d,.9+.1*te(jt/4.4))});for(let lt of[-o,zt+.2])i.fin?f.bay(h,G,lt,s,o-zt-.2,c):Fn(h.geo("wall",G),[lt,0,-s],[1,0,0],o-zt-.2,[0,0,1],0,.3,.04,pt(u,.74),pt(u,.92));if(Z.kind==="wing"){let lt=at(Dt.color),jt=r-s;Fs(Ct.geo("wall",G),{d0:v,d1:r+.035,col:(bt,Nt,H)=>pt(lt,(.7+.2*Math.abs(2*(bt-s)/jt-1))*(.82+.18*te(H/2.2)))}),x(Ct,Z,s,r,bt=>xs-.07*Math.sin(Math.PI*(bt-s)/jt))}else if(Z.kind==="niche")Fs(h.geo("wall",G),{d0:v,d1:s+.4,col:(lt,jt,bt)=>pt(u,.74*m(bt)),every:.4}),Zh(h.geo(f.material,G),{d:s+.4,face:1,uv:f.uv,col:(lt,jt)=>pt(u,.8*m(jt)*(1-.1*te((Math.abs(lt)-.8)/.6)))}),f.niche(h,G,s+.4),x(h,Z,s,s+.4,()=>xs-.1);else if(Z.kind==="link")Cy(i,Z,h,t,G,x,w);else if(Z.kind==="rope"){let jt=N=>te((N-s)/3.4);Fs(h.geo("wall",G),{d0:v,d1:s+3.4,col:(N,Y,mt)=>kn(pt(Jt.stone,.72*m(mt)),Qt(Jt.dark,.6),jt(N))}),Zh(h.geo("flat",G),{d:s+3.4,face:1,col:()=>Qt(Jt.dark,.5)}),x(h,Z,s,s+3.4,N=>xs*(1-.82*jt(N)));let bt=i.revealRope?t("rope:barrier"):h,Nt=-(s-.5);for(let N of[-1.15,1.15])bt.geo("gloss",G).lathe([[.15,0],[.15,.022],[.12,.04],[.036,.062],[.022,.1],[.022,.9],[.04,.915],[.047,.95],[.03,.985],[.001,.995]],12,{x:N,z:Nt,c:Qt(Jt.brass,Ze)}),Iy(bt,Lt(Z.psi,N,0,s-.5),.3,.7);let H=[];for(let N=0;N<=14;N++){let Y=N/14;H.push([-1.15+2.3*Y,.93-.22*(1-(2*Y-1)*(2*Y-1)),Nt])}bt.geo("clay",G).tube(H,.021,7,Qt(Jt.rope,On))}else{let lt=s+ft.vest,jt=Nt=>(Nt-s)/ft.vest,bt=Fo(i.door);bt?(pd(h,G,s,lt,bt,b,xs,Z.psi),Ly(h,t,G,lt,bt)):(Fs(h.geo("wall",G),{d0:v,d1:lt,col:(Nt,H,N)=>pt(Jt.trim,(.74+.22*jt(Nt)*jt(Nt))*(.84+.16*te(N/2.2)))}),x(h,Z,s,lt,Nt=>xs-.08*Math.sin(Math.PI*jt(Nt))+.1*jt(Nt)*jt(Nt)),Py(h,t,G,lt,i.door)),xd(t("door:garden"),G,lt),gd(t("exterior"),G,lt,bt)}let Ut=Dt?Dt.x.name:Z.kind==="rope"?"Coming soon":Z.link?.name;if(Ut){let lt=Dt?Dt.color:Z.kind==="link"?Io:"#6d7486",[jt,bt,Nt,H]=e.plaque.add(ad(Ut,lt,Dt?.font)),N=-(s-.05),Y=.045,mt=-(s-.014),ut=Z.kind==="rope"&&i.revealRope?t("rope:sign"):h;ut.geo("plaque",G).quad([-g/2,S-y/2,N],[g/2,S-y/2,N],[g/2,S+y/2,N],[-g/2,S+y/2,N],{uv:[[jt,bt],[Nt,bt],[Nt,H],[jt,H]],c:pt(Jt.white,.97),face:[0,0,1]}),ut.geo("flat",G).quad([-g/2+Y,S-y/2-Y,mt],[g/2+Y,S-y/2-Y,mt],[g/2+Y,S+y/2-Y,mt],[-g/2+Y,S+y/2-Y,mt],{c:Jt.navy,face:[0,0,1]})}}let M=c-.34;for(let Z=0;Z<n;Z++){let G=(Z+.5)*a,Dt=-Math.sin(G)*(l-.1),Ct=-Math.cos(G)*(l-.1),Ut=Math.PI/2-G;h.geo("flat").lathe([[[.37,0],[.37,.3],[.33,.32]],[[.33,.32],[.348,.37],[.33,.42],[.29,.46],[.27,.5]],[[.265,.5],[.262,M*.4],[.24,M]],[[.24,M],[.266,M+.03],[.25,M+.07],[.3,M+.2],[.35,M+.26]],[[.36,M+.26],[.36,c]]],14,{x:Dt,z:Ct,a0:Ut-2.05,a1:Ut+2.05,c:(lt,jt,bt)=>pt(d,(.76+.24*Math.cos(bt-Ut))*m(jt[1]))})}let T=1/Math.cos(Math.PI/n),E=-Math.PI/2-a/2,L={a0:E,a1:E+Math.PI*2,sx:T,sz:T,flip:!0},C=[.76,.95,.82,.92,.74,1],B=i.ceiling==="plaster",A=i.ceiling==="night",U=i.ceiling==="gilt",P=at("#e6b24f"),D=U?P:A?at("#7287aa"):d;h.geo("flat").lathe([[[s,c],[s-.05,c]],[[s-.05,c],[s-.05,c+.2]],[[s-.05,c+.2],[s-.02,c+.2]],[[s-.02,c+.2],[s-.02,c+.48]],[[s-.02,c+.48],[s-.36,c+.5]],[[s-.36,c+.5],[s-.36,c+.58],[s-.44,c+.7],[s-.46,c+.8]]],n,{...L,c:(Z,G,Dt,Ct)=>pt(Ct===3||Ct===5?D:d,C[Ct]*(Ct===5?.92+.08*Z/3:1))});let I=s-.14,R=s*ft.oculusK,z=s*ft.domeK*(i.low?.5:1),O=c+ft.corniceH,V=Z=>[R+(I-R)*Math.cos(Z),O+z*Math.sin(Z)],tt=Z=>2*Z*Math.tan(Math.PI/n),W=Z=>Math.hypot((I-R)*Math.sin(Z),z*Math.cos(Z)),Q=Math.max(3,Math.round(tt(I)/1.05)),ht=[.09];for(let Z=0;Z<5;Z++){let G=ht[ht.length-1],Dt=G+tt(V(G)[0])/Q/W(G);if(Dt>1.34)break;ht.push(Dt)}let ct=ht[ht.length-1],$=[],yt=[];ht.forEach((Z,G)=>{$.push(V(Z)),yt.push(G),G<ht.length-1&&($.push(V((Z+ht[G+1])/2)),yt.push(G+.5))});let At=[0,.3,.6,.85,1].map(Z=>V(ct+(Math.PI/2-ct)*Z)),_t=B?at("#f7d098"):A?at("#192a4b"):U?at("#b77a26"):Jt.warm,re=B?at("#ffead0"):A?at("#465e87"):U?at("#ffe5a4"):Jt.cool;h.geo(B?"wall":"dome").lathe([[V(0),V(.045),V(.09)],$,At],n,{...L,uv:(Z,G,Dt)=>B?[G*Q,Z*.5]:Dt===1?[G*Q,yt[Z]]:[.04,.04],c:(Z,G,Dt,Ct)=>{let Ut=ke((G[1]-O)/z,0,1);return i.low?pt(_t,Ki([[0,.7],[.5,.78],[1,.9]],Ut)):U&&Ct===1?pt(P,Z%2?.91:1.17):pt(kn(_t,re,te(Ut)),Ki([[0,1],[.12,.9],[.55,.92],[1,1]],Ut))}});let $t=O+z;h.geo("flat").lathe([[R,$t],[R,$t+.12],[R-.06,$t+.12],[R-.06,$t+.4]],n,{...L,c:Z=>pt(D,[.78,.86,.7,.98][Z])});let ie=h.geo("glow"),Re=(R-.06)*T,Ce=(R-.06)/1.5;for(let Z=0;Z<n;Z++){let G=E+Z*a,Dt=G+a,Ct=[Math.cos(G)*Re,$t+.4,Math.sin(G)*Re],Ut=[Math.cos(Dt)*Re,$t+.4,Math.sin(Dt)*Re];ie.tri([0,$t+.4,0],Ct,Ut,{c:i.low?pt(at("#ffd9a0"),.95):Jt.white,uv:[[.5,.5],[Ct[0]/Ce+.5,Ct[2]/Ce+.5],[Ut[0]/Ce+.5,Ut[2]/Ce+.5]],face:[0,-1,0]})}let ze=[];for(let Z=0;Z<n;Z++)for(let G of[o,zt,0,-zt])ze.push(Lt(Z*a,G,0,s));ze.push(ze[0]);let st=[0,.18,.4,.62,.8,.92,1],oe=Z=>i.low?Ki([[0,.94],[.4,.9],[.8,.84],[1,xs]],Z):Ki([[0,1.05],[.4,1],[.8,.9],[1,xs]],Z);h.geo(b.material).net(st.map(Z=>ze.map(G=>b.vertex([G[0]*Z,0,G[2]*Z],oe(Z)))),{face:xe});let Gt=h.geo("shade"),Xt=.002,ae=(Z,G)=>[-Math.sin(G)*Z,Xt,-Math.cos(G)*Z];for(let Z=0;Z<n;Z++){let G=(Z-.5)*a,Dt=(Z+.5)*a,Ct=qn("#5b4a3a",.55);Gt.quad(ae(.8*s*T,G),ae(.835*s*T,G),ae(.835*s*T,Dt),ae(.8*s*T,Dt),{c:Ct,face:xe})}for(let Z=0;Z<40;Z++){let G=Z/40*Math.PI*2,Dt=(Z+1)/40*Math.PI*2,Ct=qn("#1c2a4a",.6);Gt.quad(ae(.128*s,G),ae(.158*s,G),ae(.158*s,Dt),ae(.128*s,Dt),{c:Ct,face:xe})}for(let Z of i.bays){let G=Z.wing?Z.wing.color:Z.kind==="rope"?"#6d7486":Z.kind==="entry"||Z.kind==="link"?"#1c2a4a":"#a89878",Dt=Z.wing?.72:.5,Ct=.36*s,Ut=Ct*Math.tan(Math.PI/n)*.5,lt=ae(.19*s,Z.psi),jt=ae(.765*s,Z.psi),bt=Lt(Z.psi,0,Xt,Ct),Nt=Lt(Z.psi,-Ut,Xt,Ct),H=Lt(Z.psi,Ut,Xt,Ct);Gt.tri(lt,Nt,bt,{c:qn(G,Dt),face:xe}),Gt.tri(Nt,jt,bt,{c:qn(G,Dt),face:xe}),Gt.tri(lt,bt,H,{c:qn(G,Dt,.86),face:xe}),Gt.tri(bt,jt,H,{c:qn(G,Dt,.86),face:xe})}}function Cy(i,t,e,n,s,r,o){let{R:l}=i,{own:c,rise:a,to:h}=t.link,f=l-.035,u=l+c,d=i.sub?i:t.link.area,m=d.wall?at(d.wall):Jt.trim,_=c0(d.fin,m),p=I=>.8*(.84+.16*te(I/2.2)),g=I=>xs-.08*te((I-l)/c),y=n(`pass:${i.sub?i.id+":in":h}`);if(y.link=d,!a||i.sub){_.passage(y,s,f,u,p,i.sub),r(y,t,l,u,g,d);return}let S=y;S.notwin=!0;let v=6,w=a/v,b=ft.stairRun,x=b/v,M=l+ft.stairLand,T=M+b,E=I=>a*ke((I-M)/b,0,1);for(let[I,R]of[[f,M],[M,T],[T,u]]){let z=(E(R)-E(I))/(R-I),O=new Bt().makeShear(0,0,0,0,0,-z).setPosition(0,E(I)-z*I,0);_.passage(S,s.clone().multiply(O),I,R,p,!1,u)}let{material:L,vertex:C}=o(d),B=S.geo("step:"+L),A=S.geo("flat",s),U=(I,R,z,O=0)=>[-zt,-zt+.14,0,zt-.14,zt].map(V=>C(Lt(t.psi,V,R,I),z*(Math.abs(V)===zt?.85:1),O?Lt(t.psi,V,0,I+O):void 0)),P=Math.sign(a),D=Lt(t.psi,0,0,-P);for(let I=0;I<=v;I++){let R=I?M+x*(I-.5):l,z=I*w,O=I===v?u:M+x*(I+.5),V=I?P>0?.92:.63:g(R),tt=I===v?g(O):P>0?.63:.92;if(B.net([U(R,z,V),U((R+O)/2,z,g((R+O)/2)+.055),U(O,z,tt)],{face:xe}),I===v)break;let W=Math.min(z,z+w),Q=W+Math.abs(w),ht=[0,0,P];B.net([U(O,W,.57,-w),U(O,Q-.028,.43)],{face:D});let ct=-O+P*.012;A.quad([-zt,Q-.028,-O],[zt,Q-.028,-O],[zt,Q,ct],[-zt,Q,ct],{c:pt(Jt.brass,.8),face:ht}),A.quad([-zt,Q,ct],[zt,Q,ct],[zt,Q+.002,-O-P*.032],[-zt,Q+.002,-O-P*.032],{c:pt(Jt.brass,1.13),face:xe})}for(let I of[-1,1]){let R=[-I,0,0],z=I*(zt-.037),O=(ct,$)=>[z,E(ct)+$,-ct];for(let[ct,$]of[[l,M],[M,T],[T,u]]){let yt=pt(_.ink,.68),At=pt(_.ink,.9);A.quad(O(ct,-.09),O($,-.09),O($,.15),O(ct,.15),{face:R,c:[yt,yt,At,At]}),A.quad(O(ct,.15),O($,.15),[I*zt,E($)+.15,-$],[I*zt,E(ct)+.15,-ct],{face:xe,c:At})}let V=S.geo("gloss",s),tt=Qt(Jt.brass,Ze),W=(ct,$=.13,yt=.92)=>[I*(zt-$),E(ct)+yt,-ct],Q=M-.43,ht=T+.43;V.tube([W(Q,0),W(Q),W(M),W(T),W(ht),W(ht,0)],.034,9,tt);for(let ct of[M-.12,(M+T)/2,T+.12])V.tube([W(ct,0,.77),W(ct,.13,.8),W(ct)],.018,7,tt),V.ball(W(ct,.033,.77),.028,.062,.062,8,5,tt)}}function Iy(i,t,e,n){let s=i.geo("shade");for(let r=0;r<12;r++){let o=r/12*Math.PI*2,l=(r+1)/12*Math.PI*2;s.tri([t[0],.003,t[2]],[t[0]+Math.cos(o)*e,.003,t[2]+Math.sin(o)*e],[t[0]+Math.cos(l)*e,.003,t[2]+Math.sin(l)*e],{c:[Ae(n),Ae(1),Ae(1)],face:xe})}}function Wl(i,t,e){let n=[0,0,e],s=(a,h,f=0)=>[a,h,t+f*e],r=(a,h,f,u,d,m=0)=>i.quad(s(a,h,m),s(f,h,m),s(f,u,m),s(a,u,m),{c:d,face:n});function o(a,h,f,u,d,m,_=0){let p=Math.hypot(f-a,u-h),g=(h-u)*d/p,y=(f-a)*d/p,S=_+d*.62;for(let v of[-1,1]){let w=pt(m,v>0?1.18:.73);i.quad(s(a+g*v,h+y*v,_),s(f+g*v,u+y*v,_),s(f,u,S),s(a,h,S),{c:w,face:n})}}function l(a,h,f,u,d,m,_,p){let g=y=>{let S=y*Math.PI/d,v=y%2?m:1;return s(a+f*v*Math.sin(S),h+u*v*Math.cos(S),p)};for(let y=0;y<2*d;y++)i.tri(g(y),g(y+1),s(a,h,p+Math.min(.04,f*.4)),{c:_[y%_.length],face:n})}function c(a,h,f,u,d){i.frame(s(a,h),[1,0,0],xe,n,f,u,[[0,.001],[.014,.026],[.035,.026],[.052,.001]],m=>pt(d,[.62,1.26,.88][m]))}return{p:s,face:n,rect:r,bar:o,jewel:l,rim:c}}function Py(i,t,e,n,s){let r=s==="oak",o=s==="bronze",l=s==="gilded",c=s==="opal",a=l||c,h=!r&&!o&&!a,[,,,f,u]=br.find(([b])=>b===s)||br[0],d=h?Jt.navy:at(f),m=h?d:at(u),_=c?at("#bbe5df"):l?at("#b66b29"):pt(d,1.25),p=[1.25,.75,1.04,.87].map(b=>pt(m,b)),g=["#f7f6ff","#75d7d2","#79aad8","#ddc7f5","#9becda","#fff6e8"].map(at),y=i.geo("flat",e),S=zt-.1,v=.035,w=Ii(0).filter(b=>b[1]>=Ye);for(let b of[1,-1]){let x=-n+v*b,M=Wl(y,x,b);M.rect(-zt,0,-S,Ye,d),M.rect(S,0,zt,Ye,d),M.rect(-S,2.56,S,2.73,d);let T=(L,C,B)=>w.map(([A,U])=>({p:M.p(A*L/zt,Ye+(U-Ye)*L/zt,C),c:B}));if(y.net([T(zt,0,d),T(zt-.09,0,d)],{face:M.face}),!h){y.net([T(zt-.016,.006,pt(m,.65)),T(zt-.045,.03,pt(m,1.3)),T(zt-.074,.006,m)],{face:M.face});for(let L of[-1,1])M.bar(L*(zt-.045),0,L*(zt-.045),Ye,.029,m,.005);M.rect(-S,2.607,S,2.68,m,.01)}let E=h?4:r?6:o?8:12;for(let L=1;L<E;L++){let C=L*Math.PI/E,B=Math.cos(C),A=Math.sin(C),U=(P,D=0)=>[P*B-D*A,Ye+P*A+D*B];if(M.bar(...U(h?.04:.17),...U(zt-.06),h?.016:.022,m,.004),a&&L%2){let P=M.p(...U(1.27),.034),D=M.p(...U(.48),.034);for(let I of[-1,1]){let R=M.p(...U(.99,I*.155),.034);y.tri(D,P,R,{face:M.face,c:c?[g[1],g[0],g[I+3]]:p[I+1]})}}}M.bar(0,2.72,0,Ye,.02,m,.01),h||(M.jewel(0,Ye,.32,.32,12,.72,p,.035),M.jewel(0,Ye,.14,.14,6,.98,c?g:[d,_],.08));for(let L of[-1,1]){let C=t(L<0?"door:L":"door:R"),B=C.geo("flat",e),{rect:A,bar:U,jewel:P,rim:D,p:I}=Wl(B,x,b),R=L<0?-S:.07,z=L<0?-.07:S,O=(R+z)/2,V=(At,_t,re,$t)=>A(At,_t,re,$t,d);V(L<0?-.07:0,0,L<0?0:.07,2.56);let tt=R+.1,W=z-.1,Q=.14,ht=.84;V(R,0,z,Q),V(R,ht,z,.98),V(R,Q,tt,ht),V(W,Q,z,ht),A(tt,Q,W,ht,_);let ct=R+.09,$=z-.09;if(V(R,.98,ct,2.44),V($,.98,z,2.44),V(R,2.44,z,2.56),h)V(O-.016,.98,O+.016,2.44),V(ct,1.7,O-.016,1.732),V(O+.016,1.7,$,1.732);else if(D(O,.49,W-tt,.7,m),D(O,1.71,$-ct,1.46,m),U(L*.034,.03,L*.034,2.53,.021,m,.004),r){for(let At of[-1,1]){let _t=O+At*.25;D(_t,.49,.31,.51,d),P(_t,.49,.115,.214,4,.63,p,.01),U(O+At*.175,.98,O+At*.175,2.44,.025,d)}U(ct,2.12,$,2.12,.024,d,.018)}else if(o){for(let At of[-1,1]){for(let _t of[.98,2.44])U(O,_t,O+At*.525,1.71,.034,m,.004);for(let _t of[.226,.754])P(O+At*.42,_t,.048,.048,4,.92,p,.005)}P(O,.49,.36,.29,8,.53,p,.01),U(O,.98,O,2.44,.017,d,.03)}else{let At=c?8:12;for(let _t=0;_t<At;_t++){let re=2*Math.PI*_t/At,$t=Math.cos(re),ie=Math.sin(re),Re=Math.min(($-O)/Math.abs($t),.73/Math.abs(ie));U(O+$t*.12,1.71+ie*.12,O+$t*Re,1.71+ie*Re,.022,m,.005)}P(O,1.71,.4,.58,At,.43,p,.026),P(O,1.71,.162,c?.276:.18,c?4:8,.86,c?g:[d,_],.07),P(O,.49,.445,.332,8,.51,p,.01),P(O,.49,.17,.14,4,.76,c?g:[d,_],.055);for(let _t of[.046,2.508])A(R,_t-.019,z,_t+.019,m,.01)}let yt=L*.109;if(C.geo("gloss",e).tube([I(yt,1.02),I(yt,1.05,.075),I(yt,1.33,.075),I(yt,1.36)],h?.014:.023,8,Qt(o?m:Jt.brass,Ze)),b===1){let At=(_t,re,$t,ie,Re)=>B.quad(I(_t,re),I($t,ie),I($t,ie,-2*v),I(_t,re,-2*v),{c:pt(d,.75),face:Re});At(0,0,0,2.56,[-L,0,0]),At(ct,.98,ct,2.44,[1,0,0]),At($,.98,$,2.44,[-1,0,0]),At(ct,.98,$,.98,xe),At(ct,2.44,$,2.44,[0,-1,0])}}}}function Ly(i,t,e,n,s){let{style:r,w:o,hinge:l,arc:c,spring:a,top:h,gothic:f,imperial:u}=s,[,,,d,m]=br.find(([b])=>b===r),_=i.geo("flat",e),p=at(d),g=at(m),y=at("#d7aa52"),S=at(f?"#3c3436":u?d:"#405854"),v=u?4.25:a-.14,w=[.72,1.19,.95,1.33].map(b=>pt(y,b));for(let b of[1,-1]){let x=-n+.035*b,M=Wl(_,x,b),T=(B,A,U,P,D,I)=>_.box([B-U/2,A,-n-(b<0?D:0)],[B+U/2,A+P,-n+(b>0?D:0)],R=>pt(I,R[1]?.74+R[1]*.32:R[0]?.77:1)),E=(B,A,U)=>c(B).map(([P,D])=>({p:M.p(P,D,A),c:U})),L=(B,A,U,P)=>_.net([E(B,A,pt(P,.67)),E(B+U*.33,A+.05,pt(P,1.12)),E(B+U*.77,A+.05,P),E(B+U,A,pt(P,.68))],{face:M.face}),C=(B,A,U,P,D,I,R)=>{let z=O=>[B+U*Math.sin(O*Math.PI/12),A+P*Math.cos(O*Math.PI/12)];for(let O=0;O<24;O++)M.bar(...z(O),...z(O+1),I,D,R)};M.rect(-l,v,l,v+.14,S),M.rect(-l,v+.04,l,v+.09,y,.008);for(let B of[-1,1]){M.rect(B*l,0,B*o,a,S);let A=B*(o+.36);if(u){T(A,0,.61,h,.23,p);for(let U=-2;U<=2;U++)T(A+U*.1,.48,.025,h-.86,.25,U%2?pt(g,.76):g);for(let U of[0,h-.34])T(A,U,.74,.34,.31,p);for(let U of[.32,h-.39,h-.12])T(A,U,.71,.06,.33,g)}else{let U=f?3:1;for(let P=0;P<U;P++){let D=f?.084:.22,I=f?B*(o+.1+P*.18):A,R=f?pt(g,.92+.07*P):p;_.lathe([[D*1.3,.24],[D*1.32,.31],[D,.39],[D*.9,a-.33],[D*1.1,a-.29],[D,a-.24],[D*1.3,a-.13]],14,{x:I,z:M.p(0,0,.12)[2],c:(z,O,V)=>pt(R,(.84+.23*Math.sin(V*b+.54))*(z===4?.84:1))})}for(let P of[0,a-.14])T(A,P,.72,P?.14:.25,.44,f?g:p);T(A,a-.16,.74,.038,.45,f?p:g)}}if(u){T(0,h,o*2+1.48,.43,.27,p);for(let B of[h,h+.33])T(0,B,o*2+1.5,.07,.35,g);for(let B=-8;B<=8;B++)M.jewel(B*.32,h+.2,.078,.078,4,.57,w,.25);for(let B=-7;B<=7;B++){let A=B*.27,U=v+.28+.4*(1-(A/l)**2);M.bar(A,v+.13,A,U,.024,S),M.jewel(A,U,.07,.15,4,.48,w,.02)}C(0,v+.49,.45,.45,y,.035,.04),M.jewel(0,v+.49,.42,.42,12,.58,w,.06),M.jewel(0,v+.49,.19,.19,8,.93,[p,pt(p,1.35)],.11)}else if(f){for(let A=0;A<3;A++)L(A*.18,.08,.18,A===1?pt(g,.76):g);L(-.1,0,.1,S);let B=a+1.02;C(0,B,.87,.87,S,.06,.012),C(0,B,.79,.79,y,.017,.04);for(let A=0;A<8;A++){let U=2*Math.PI*A/8,P=.55*Math.cos(U),D=B+.55*Math.sin(U);C(P,D,.21,.21,S,.024,.01),M.jewel(P,D,.19,.19,6,.82,(A%2?["#437eac","#71b8c5"]:["#843348","#c9615c"]).map(at),.015)}M.jewel(0,B,.36,.36,8,.6,w,.03);for(let A of[-1,1])M.bar(A*.47,a,A*1.16,a+.78,.055,S),M.bar(A*1.16,a+.78,A*1.52,a,.055,S)}else{L(-.1,0,.1,S);let B=c(0),A=c(.43);for(let U=0;U<B.length-1;U++){let P=I=>M.p(...B[I],.12),D=I=>M.p(...A[I],.12);_.quad(P(U),P(U+1),D(U+1),D(U),{face:M.face,c:pt(p,U%2?1:.94)}),M.bar(...B[U],...A[U],.009,g,.125),U%2===0&&M.bar(0,a,...B[U],.035,S)}L(.41,.1,.12,p),L(.02,.12,.09,p),L(-.68,.01,.075,y),T(0,h-.02,.39,.61,.27,p),M.jewel(0,h+.25,.17,.17,8,.7,w,.25),M.jewel(0,a,.46,.46,16,.8,w,.044)}for(let B of[-1,1]){let A=t(B<0?"door:L":"door:R"),U=A.geo("flat",e),{p:P,bar:D,rect:I,rim:R,jewel:z}=Wl(U,x,b),O=B*l/2,V=O-l/2+.14,tt=O+l/2-.14,W=u?.68:f?1.05:1.24;I(O-l/2,0,O+l/2,W,S),I(O-l/2,W,V,v,S),I(tt,W,O+l/2,v,S),I(V,v-.14,tt,v,S),R(O,(v+W-.14)/2,tt-V,v-W-.14,y);let Q=u?3:2,ht=(tt-V)/Q;for(let $=0;$<Q;$++){let yt=V+ht*($+.5);R(yt,W/2,ht-.14,W-.32,y),z(yt,W/2,.17,u?.14:.28,f?4:8,.63,w,.01)}if(f)for(let $=0;$<3;$++){let yt=V+($+.5)*(tt-V)/3,At=(tt-V)/6;for(let _t of[-At,At])D(yt+_t,v-.64,yt,v-.12,.03,g,.01),_t>0&&$<2&&D(yt+_t,W,yt+_t,v-.64,.034,g,.01);z(yt,v-.67,.135,.26,4,.66,[at("#297489"),at("#63b1ba")],.015),D(yt,W,yt,v-.43,.012,y)}else if(u){for(let $=1;$<8;$++){let yt=Un(V,tt,$/8),At=v-.52+$%2*.12;D(yt,W,yt,At,.033,S),D(yt,W,yt,At,.012,y,.021),z(yt,At,.096,.21,4,.44,w,.03);for(let _t of[W+.29,v-.93])z(yt,_t,.064,.072,6,.89,w,.034)}for(let $ of[W+.29,v-.93])D(V,$,tt,$,.036,y,.008);for(let $ of[-1,1]){let yt=At=>[O+$*(.4+(.4-At*.33)*Math.cos(At*8+Math.PI)),2.14+(.85-At*.68)*Math.sin(At*8+Math.PI)];for(let At=0;At<24;At++)D(...yt(At/24),...yt((At+1)/24),.026,y,.047)}z(O,2.14,.24,.39,8,.5,w,.08)}else for(let $=1;$<4;$++){let yt=Un(V,tt,$/4),At=Un(W,v-.14,$/4);D(yt,W,yt,v-.14,.03,S),D(V,At,tt,At,.031,S);for(let _t=1;_t<4;_t++)z(yt,Un(W,v-.14,_t/4),.06,.06,4,.72,w,.025)}let ct=B*.085;if(A.geo("gloss",e).tube([P(ct,1.08),P(ct,1.14,.1),P(ct,1.64,.1),P(ct,1.7)],.027,8,Qt(y,Ze)),b===1)for(let[$,yt,At,_t]of[[0,0,v,-B],[V,W,v-.14,1],[tt,W,v-.14,-1]])U.quad(P($,yt),P($,At),P($,At,-.07),P($,yt,-.07),{c:pt(S,.73),face:[_t,0,0]})}}}var Ny={warm:{sky:"#ffda98",room:[1.15,.76,.46],bounce:[.052,.018,.004]},dramatic:{sky:"#837676",room:[.26,.22,.22],bounce:[.008,.005,.006]},evening:{sky:"#7595e9",room:[.31,.43,.8],bounce:[.01,.015,.065]}},$i=Qt(Jt.brass,Ze),Md=Qt(at("#945627"),Ze),h0=at("#fffcdb"),bd=at("#ffc566"),Xl=(i,t,e,n)=>i.clone().multiply(new Bt().makeTranslation(t,e,n));function Sd(i,t,e,n,s){let r=Ny[t.mood];if(r){let o=at(r.sky),l=Math.cos(t.psi),c=Math.sin(t.psi);for(let[a,{P:h,C:f,verts:u}]of Object.entries(i.g))if(!(a==="shade"||a==="light"))for(let d=0;d<u*3;d+=3){let m=-h[d]*c-h[d+2]*l,_=te(1+(m-t.r0)/ft.neckMin);for(let p=0;p<3;p++){let g=f[d+p],y=a==="glow"?g*o[p]:g*r.room[p]+r.bounce[p];f[d+p]+=(y-g)*_}}}if(t.fixture==="sconces"){for(let o of["L","R"]){let l=o==="L"?-1:1,c=t.items.filter(a=>a.wall===o);o==="R"&&c.push({along:t.title.along,ow:t.title.w}),c.sort((a,h)=>a.along-h.along);for(let a=1;a<c.length;a++){let h=c[a-1],f=c[a],u=(h.along+h.ow/2+f.along-f.ow/2)/2;vd(i,Xl(e,l*t.hw,2.7,-t.r0-u).multiply(new Bt().makeRotationY(-l*Math.PI/2)))}}for(let o of[-1,1])vd(i,Xl(e,o*(t.hw-.7),2.7,-t.r1))}else if(t.fixture==="chandelier"){let o=Math.max(1,Math.round(t.L/7));for(let l=0;l<o;l++)Dy(i,Xl(e,0,0,-t.r0-(l+.5)*t.L/o),n)}return r?s.map((o,l)=>o*r.room[l]+r.bounce[l]):s}function wd(i,t,e,n,s,r,o){let l=Xl(t,e,n,.002).multiply(new Bt().makeRotationX(Math.PI/2)),c=a=>Ae(a*o,a*o*.66,a*o*.29);hn(i.geo("radiance",l),0,0,0,[[0,c(1)],[.26,c(.67)],[.59,c(.23)],[1,c(0)]],16,s,r)}function vd(i,t){let e=i.geo("gloss",t);e.ball([0,-.09,.025],.12,.24,.055,10,5,Md),e.ball([0,-.09,.052],.094,.2,.05,10,5,$i),e.tube([[0,-.16,.08],[0,-.22,.2],[0,-.18,.32],[0,-.065,.32]],.026,6,$i),e.lathe([[0,-.15],[.065,-.12],[.045,-.06],[.14,0],[.14,.028],[0,.028]],12,{z:.32,c:$i}),i.geo("flat",t).lathe([[.13,.02],[.115,.16],[.098,.32],[0,.32]],12,{z:.32,c:n=>n===0?bd:h0}),e.lathe([[.103,.31],[.103,.334],[.083,.334]],12,{z:.32,c:$i}),wd(i,t,0,.29,.65,1.14,.52)}function Td(i,t,e){wd(i,t,0,.14,e.ow*.57+.67,e.oh*.57+.75,.25)}function Ed(i,t,e){let n=Math.min(e.oh/2+.54,ft.rail-.14-e.cy),s=Math.max(.13,e.w*.26),r=i.geo("gloss",t),o=Qt(at("#372b26"),Ze);r.box([-s-.11,n-.052,0],[s+.11,n+.052,.07],o);for(let l of[-s,s]){r.tube([[l,n,.05],[l,n,.44]],.024,6,$i),r.tube([[l,n+.075,.48],[l,n-.16,.36]],.103,12,o,!0),r.tube([[l,n-.14,.37],[l,n-.18,.35]],.113,12,$i),i.geo("flat",t).tube([[l,n-.16,.36],[l,n-.205,.338]],.101,12,h0,!0);let c=[[0,0],[.12,.12],[.36,.31],[.6,.24],[1.2,0]];i.geo("radiance",t).net(c.map(([a,h])=>[-1,-.6,0,.6,1].map(f=>{let u=h*(1-f*f);return{p:[l+f*(.075+a*.76),n-.12-a,.002],c:Ae(u,u*.78,u*.44)}})),{face:[0,0,1]})}}function Dy(i,t,e){let n=i.geo("gloss",t),s=i.geo("flat",t),r=ft.galH;n.box([-e.hw,r+.015,-.048],[e.hw,r+.085,.048],Md),n.lathe([[0,3.89],[.23,4.01],[.32,4.1],[.33,4.15],[.14,4.19],[.07,4.32],[.115,4.46],[.06,4.57],[.18,4.78],[.18,4.82],[.04,4.87],[.022,r-.12],[.19,r-.04],[.19,r+.025],[0,r+.025]],16,{c:$i});let o=[at("#bad9ff"),Jt.white,Jt.warm,at("#80a1c1"),Jt.white,at("#c4efff")];function l(c,a,h,f){let u=[c,a,h],d=[c,a-f,h],m=_=>[c+f*.23*Math.cos(_*Math.PI/3),a-f*.31,h+f*.23*Math.sin(_*Math.PI/3)];for(let _=0;_<6;_++){let p=m(_),g=m(_+1);s.tri(u,g,p,{c:o[_]}),s.tri(d,p,g,{c:[Jt.white,o[(_+2)%6],o[(_+2)%6]]})}}l(0,3.95,0,.35);for(let c=0;c<8;c++){let a=(c+.5)*Math.PI/4,h=Math.cos(a),f=Math.sin(a),u=h*.77,d=f*.77,m=_=>_.map(([p,g])=>[p*h,g,p*f]);n.tube(m([[.27,4.12],[.46,4.05],[.63,4.06],[.75,4.15],[.77,4.28]]),.022,6,$i),s.tube(m([[.15,4.8],[.25,4.55],[.38,4.37],[.57,4.28],[.77,4.28]]),.014,4,o[0]),n.lathe([[.03,4.22],[.116,4.28],[.116,4.31],[0,4.31]],10,{x:u,z:d,c:$i}),s.lathe([[.049,4.31],[.049,4.46],[.032,4.49],[.052,4.55],[0,4.67]],8,{x:u,z:d,c:_=>_<2?Jt.parch:_===4?bd:h0}),l(h*.62,4.06,f*.62,.23),l(h*.27,4.08,f*.27,.31),l(h*.38,4.38,f*.38,.15)}hn(i.geo("light",t),0,0,.007,[[0,Ae(.35,.27,.16)],[.9,Ae(.24,.17,.09)],[2.38,Ae(0)]],20)}var Ad=["TICKETS","ADMIT 1","HIGH","LOW","V.I.S.","M. Vale",...Array.from({length:18},(i,t)=>String(t+1))],f0=i=>i.all.wings.some(t=>t.pieces.some(e=>e.p.m==="guest"));function Rd(i){let[n,s,r,o]=i.add((l,c,a)=>{l.fillStyle="#fff",l.textAlign="center",l.textBaseline="middle",l.font="900 71px Arial, sans-serif",Ad.forEach((h,f)=>l.fillText(h,(f%4+.5)*c/4,(Math.floor(f/4)+.54)*a/6,c/4-10))});return l=>{let c=Ad.indexOf(l),a=(r-n)/4,h=(o-s)/6,f=n+(c%4+.5)*a,u=o-(Math.floor(c/4)+.5)*h,d=a*Math.min(.5,l.length*.17),m=h*.48;return[[f-d,u-m],[f+d,u-m],[f+d,u+m],[f-d,u+m]]}}function ue(i,t=0,e=0,n=0,s){let r=new Ln;return i?.add(r),r.position.set(t,e,n),r.draw=s,r}var ky=new Set(["#e6a342","#ffce68","#985727","#efb443","#ffda7b","#ad6527","#9da6b3","#8197a9"]),Yn=(i,t,e,n,s,r)=>ue(i,t,e,n,(o,l)=>{let c=ky.has(s)&&!l;r(o(l?"rug":c?"gloss":"clay"),Qt(at(s),l?.86:c?Ze:On))}),dt=(i,t,e,n,s,r,o,l)=>Yn(i,t,e,n,l,(c,a)=>c.box([-s/2,-r/2,-o/2],[s/2,r/2,o/2],h=>Qt(a,h[1]>0?1.04:h[1]<0?.46:.83))),Ne=(i,t,e,n,s,r,o,l)=>Yn(i,t,e,n,l,(c,a)=>c.ball([0,0,0],s,r,o,12,7,a)),be=(i,t,e,n,s,r,o,l,c)=>Yn(i,t,e,n,l,(a,h)=>{let f=[s,o/2],u=[r,-o/2];a.lathe([[[0,-o/2],u],[u,f],[f,[0,o/2]]],c||(Math.max(s,r)>.12?24:12),{c:h})}),je=(i,t,e,n,s)=>Yn(i,0,0,0,s,(r,o)=>r.tube([t,e],n,n>.05?20:8,o,!0)),In=(i,t,e,n)=>Yn(i,0,0,0,n,(s,r)=>s.tube(t,e,7,r,!0));function si(i,t,e,n,s,r,o){let l=s>.18?36:20,c=Array.from({length:l+1},(a,h)=>[s*Math.cos(h*2*Math.PI/l),s*Math.sin(h*2*Math.PI/l),0]);return Yn(i,t,e,n,o,(a,h)=>a.tube(c,r,6,h))}function Pi(i,t,e,n,s,r,o,l){return ue(i,e,n,s,(c,a,h)=>{h&&c("title").quad([-r/2,-o/2,0],[r/2,-o/2,0],[r/2,o/2,0],[-r/2,o/2,0],{c:at(l),uv:h(t)})})}var u0=new Map;function d0(i,t,e,n){if(!u0.has(e)){let r=e===0?Uy():e<=5?Oy(e):Fy(e);e===10&&(r.scale.y=.3),r.updateMatrixWorld(),u0.set(e,r)}let s=new Bt;u0.get(e).traverse(r=>{r.draw&&(s.multiplyMatrices(t,r.matrixWorld),r.draw(o=>i.geo(o,s),e===10,n))})}function Uy(){let i=ue(null);for(let e of[-1,1]){for(let n of[-1,1]){let s=e*.168+n*.021;je(i,[n*.179,.02,s],[-n*.178,.445,s],.023,n>0?"#99421a":"#b3622b"),je(i,[n*.192,.007,s],[n*.17,.039,s],.025,"#38272a")}je(i,[0,.232,e*.102],[0,.232,e*.218],.017,"#df9a38"),je(i,[e*.178,.445,-.207],[e*.178,.445,.207],.023,"#974628"),je(i,[e*.14,.068,-.163],[e*.14,.068,.165],.014,"#a15e36")}let t=e=>.434+e*e;for(let e=0;e<22;e++){let n=-.18+.36*e/22,s=n+.36/22;Yn(i,0,0,0,[2,3,18,19].includes(e)?"#913437":"#efb54f",(r,o)=>{let l=[n,t(n),-.178],c=[n,t(n),.178],a=[s,t(s),-.178],h=[s,t(s),.178];r.quad(l,c,h,a,{c:o}).quad(a,h,c,l,{c:Qt(o,.68)})});for(let r of[-1,1])je(i,[n,t(n),.178*r],[s,t(s),.178*r],.0055,"#d99339")}return Pi(i,"V.I.S.",0,.432,0,.125,.04,"#301d21").rotation.x=Math.PI/2,i}function Oy(i){let t=ue(null),e=[-1,1],n=Math.PI,s="#e6a342",r="#ffce68",o="#985727",l="#412329",c="#183349",a="#fff0cf",h="#c37a40",f="#80422a",u="#c03833";function d(g,y,S,v,w,b,x){si(g,y,S,v,w,b,x).rotation.x=n/2}function m(g,y,S,v,w,b,x){be(g,y,S,v,w,w,b,x).rotation.x=n/2}function _(g,y,S,v,w,b,x,M){Pi(g,y,S,v,w,b,x,M).rotation.x=-n/2}function p(g,y,S,v,w,b){let x=Array.from({length:10},(M,T)=>{let E=T*n/5,L=(T%2?.45:1)*w;return[Math.sin(E)*L,Math.cos(E)*L,0]});Yn(g,y,S,v,b,(M,T)=>{for(let E=0;E<10;E++)M.tri([0,0,0],x[(E+1)%10],x[E],{c:T})})}if(i===1){let g="#841f2b",y="#b03231",S="#ef9c9a",v="#8a3641";dt(t,0,.42,0,.86,.76,.412,g);for(let[x,M,T,E,L]of[[.043,.935,.086,.48,l],[.09,.918,.015,.47,s],[.118,.88,.045,.44,y],[.765,.91,.06,.465,l],[.805,.97,.025,.51,s],[.844,1.02,.062,.55,"#63302a"]])dt(t,0,x,0,M,T,E,L);for(let x=-5;x<=5;x++)dt(t,x*.074,.296,.213,.064,.314,.026,y);for(let x of e){dt(t,x*.42,.44,.202,.053,.595,.05,o),dt(t,x*.42,.44,.229,.025,.595,.01,r);for(let M=-2;M<=2;M++)dt(t,x*.43,.433,M*.076,.028,.587,.066,y)}dt(t,0,.44,.23,.68,.17,.025,s),dt(t,0,.44,.246,.654,.145,.014,c),Pi(t,"TICKETS",0,.44,.255,.456,.108,a);for(let x of e)p(t,.276*x,.44,.256,.037,r);dt(t,0,.637,.22,.73,.188,.04,l),dt(t,0,.637,.255,.696,.161,.075,o),dt(t,0,.637,.294,.662,.127,.01,s);for(let x of e)m(t,.135*x,.64,.317,.036,.041,o),m(t,.278*x,.64,.305,.014,.014,r);je(t,[-.151,.64,.341],[.151,.64,.341],.022,r);let w=ue(t,-.23,.875,.013);w.rotation.y=-.28,dt(w,0,.021,0,.192,.042,.286,c),dt(w,0,.052,0,.175,.02,.26,o);for(let x of e)dt(w,x*.064,.11,-.081,.034,.105,.08,c);je(w,[-.1,.153,-.081],[.1,.153,-.081],.026,s),dt(w,0,.177,.024,.11,.043,.264,c).rotation.x=-.27,be(w,0,.147,.082,.031,.031,.102,s),je(w,[-.106,.226,.16],[.106,.226,.16],.038,u);let b=ue(t,.255,1.024,.017);je(b,[-.091,0,0],[.091,0,0],.149,S);for(let x of e){let M=ue(b,x*.092,0,0);M.rotation.y=x*n/2;for(let T of[.097,.121,.142])si(M,0,0,0,T,.002,"#ce777a");m(M,0,0,0,.061,.012,h),m(M,0,0,.008,.043,.006,l)}dt(t,.255,.88,.169,.18,.01,.305,S),_(t,"ADMIT 1",.255,.886,.25,.135,.056,v);for(let x of[.208,.295])dt(t,.255,.886,x,.135,.002,.005,v);for(let x=0;x<2;x++){let M=ue(t,.255,.817-.126*x,.322);dt(M,0,0,0,.18,.128,.009,S),Pi(M,"ADMIT 1",0,.002,.006,.135,.052,v);for(let T of e)dt(M,0,T*.043,.005,.135,.005,.002,v);for(let T=-4;T<=4;T++)dt(M,.019*T,-.06,.005,.008,.004,.002,v)}}if(i===2){let g="#a8442a",y="#e6a350",S=["#623439","#862942","#c73e35","#ed743d","#508158","#1c7368","#193862","#3069ba","#669eb9","#855691","#d16a7c","#e89783","#39343a",null,"#97572e","#cf8a49","#cec1a7","#f7e7cc"];for(let b of e){for(let x of e){let M=ue(t,b*(.326+.025*x),.362,0);M.rotation.x=.53*x,dt(M,0,0,0,.049,.81,.058,x<0?f:h),dt(M,0,-.395,0,.051,.02,.061,l)}je(t,[b*.28,.362,0],[b*.397,.362,0],.024,s),dt(t,0,.157,b*.12,.65,.04,.04,f)}let v=ue(t,0,.724,0);v.rotation.x=.34,dt(v,0,-.017,0,.836,.063,.452,g),dt(v,0,.016,0,.79,.008,.41,"#633429");for(let b of e)dt(v,b*.407,.03,0,.027,.065,.45,y),dt(v,0,.03,b*.212,.788,.066,.025,h),dt(v,b*.297,.011,.226,.064,.071,.016,s),dt(v,b*.297,.011,.236,.037,.03,.01,o);In(v,[[-.118,.008,.227],[-.098,.008,.28],[0,.008,.291],[.098,.008,.28],[.118,.008,.227]],.014,l),S.forEach((b,x)=>{let M=ue(v,(x%6-2.5)*.127,0,(Math.floor(x/6)-1)*.125);b?(be(M,0,.059,0,.053,.045,.078,b),be(M,0,.103,0,.056,.056,.026,a),be(M,0,.118,0,.05,.05,.008,b),_(M,String(x+1),0,.123,0,.061,.056,x>14?l:a)):(d(M,0,.025,0,.049,.007,"#ffc129"),_(M,"14",0,.025,0,.06,.052,"#ffcc45"))});let w=ue(v,0,.055,-.216);w.rotation.x=-.68,dt(w,0,.215,0,.835,.43,.04,g),dt(w,0,.215,.023,.772,.374,.01,"#f4d399");for(let b of e)dt(w,b*.402,.215,.036,.032,.43,.043,h),dt(w,0,.215+b*.202,.036,.79,.026,.043,y),je(w,[b*.27-.045,0,.032],[b*.27+.045,0,.032],.019,s);[0,1,2,3,4,7,9].forEach((b,x)=>{let M=(x-3)*.098;Ne(w,M,.339,.03,.035,.022,.004,S[b]),Ne(w,M+.021,.318,.03,.018,.023,.004,S[b])});for(let b of e){let x=ue(w,0,.165+.054*b,.058);x.rotation.z=-n/2+.091,be(x,0,-.08,0,.018,.011,.49,b>0?u:c),be(x,0,.212,0,.023,.018,.096,s),be(x,0,.297,0,.013,.022,.075,b>0?f:"#315f72")}for(let b of[-.175,.092])dt(w,b,.168+b*.09,.084,.031,.193,.014,g)}if(i===3){let g="#2e767c",y="#e3a85e",S="#8197a9";for(let x of e){let M=.33*x;dt(t,M,.175,-.138,.062,.35,.041,g),dt(t,M,.312,0,.066,.044,.31,g),dt(t,M,.176,-.008,.044,.326,.049,g).rotation.x=.719;for(let T of[.044,.256])m(t,M,T,-.115,.011,.012,r)}dt(t,0,.36,0,.926,.069,.36,h),dt(t,0,.399,0,.957,.037,.384,y),dt(t,0,.439,-.162,.928,.056,.036,h);for(let x of e)for(let M of[-.1,.115])be(t,x*.33,.418,M,.008,.008,.002,o);for(let[x,M,T]of[[-.307,.063,1.17],[-.126,-.025,1.77]]){let E=ue(t,x,.418,M);E.rotation.y=T,Ne(E,0,0,-.02,.039,.0012,.028,f);for(let L of[-1.5,-.5,.5,1.5])Ne(E,.029*L,0,.049-.014*L*L,.012,.001,.018,f)}let v=ue(t,.237,.418,.086),w="#e44235",b=[[0,0],[.081,0],[.081,.02],[.107,.155],[.11,.214],[.101,.214],[.098,.156],[.072,.021],[0,.021]];Yn(v,0,0,0,w,(x,M)=>x.lathe(b,24,{c:M})),d(v,0,.215,0,.108,.009,a);for(let x=0;x<3;x++)d(v,0,.144-x*.015,0,.105-x*.003,.004,x===0?a:"#c6362f");d(v,0,.012,0,.081,.004,"#bd2929"),be(v,0,.025,0,.028,.028,.008,S);for(let x of[0,n/2])dt(v,0,.03,0,.032,.003,.006,c).rotation.y=x;be(v,0,-.15,0,.015,.015,.128,S);for(let x=0;x<6;x++)d(v,0,-.158-.009*x,0,.015,.003,c);be(v,0,-.104,0,.047,.047,.031,S),be(v,0,-.115,0,.034,.034,.033,c,6)}if(i===4){for(let[y,S,v,w,b]of[[.034,.295,.304,.068,c],[.078,.26,.292,.024,s],[.125,.158,.248,.078,c],[.181,.105,.158,.045,s],[.262,.086,.114,.121,c],[.322,.099,.098,.042,r],[.725,.061,.083,.79,c],[1.093,.09,.085,.062,s],[1.155,.152,.082,.094,c]])be(t,0,y,0,S,v,w,b);for(let y=0;y<3;y++)d(t,0,.401+.044*y,0,.08,.012,s);let g=ue(t,0,1.55,0);m(g,0,0,0,.408,.205,o),m(g,0,0,.076,.418,.104,s),m(g,0,0,.135,.377,.023,c),m(g,0,0,.15,.34,.014,a),si(g,0,0,.14,.394,.022,r),si(g,0,0,.159,.334,.008,o),si(g,0,0,.159,.273,.003,s);for(let y=0;y<48;y++){let S=ue(g);S.rotation.z=y*n/24,dt(S,0,.304,.161,y%4?.006:.013,y%4?.024:.042,.007,c),y%6===3&&m(S,0,.359,.15,.01,.009,r)}Pi(g,"HIGH",0,.212,.166,.241,.088,c),Pi(g,"LOW",0,-.211,.166,.188,.062,c);for(let y of e)p(g,y*.205,0,.166,.031,o);for(let y of[-.092,-.133])In(g,Array.from({length:17},(S,v)=>[(v-8)*.018,y+.012*Math.cos(v*n/3),.167]),.008,"#2b8196");for(let[y,S,v,w]of[[.16,.167,c,.187],[-.18,.142,u,.205]]){let b=ue(g,0,0,w);b.rotation.z=y,dt(b,0,(S-.072)/2,0,.019,S+.024,.012,v),be(b,0,S-.026,0,0,.029,.052,v)}m(g,0,0,.217,.034,.023,o),m(g,0,0,.231,.023,.015,r),be(g,0,.419,0,.064,.064,.048,s),si(g,0,.495,0,.067,.015,s)}if(i===5){let g="#e9ac60",y="#da9248",S="#215176";for(let v of e){for(let w of e){let b=ue(t,v*.665,.226,w*.145);b.rotation.x=-w*.17,dt(b,0,0,0,.076,.433,.066,c),dt(b,0,-.212,0,.083,.036,.078,o)}dt(t,v*.665,.415,0,.086,.046,.455,c),dt(t,v*.665,.555,-.189,.064,.548,.05,c).rotation.x=-.127,dt(t,v*.665,.14,0,.061,.047,.314,c)}for(let v=-1;v<=1;v++)dt(t,0,.466,v*.15,1.595,.067,.144,v===0?y:g);dt(t,0,.748,-.175,1.59,.2,.058,g).rotation.x=-.127;for(let v of e){for(let w of[.695,.799])m(t,v*.665,w,-.137,.013,.018,o);dt(t,0,.748+.062*v,-.143-.008*v,1.575,.013,.01,u)}m(t,0,.748,-.121,.128,.044,u),si(t,0,.748,-.095,.109,.006,a),Pi(t,"6",0,.748,-.09,.137,.179,a);for(let v of e)p(t,v*.201,.748,-.128,.032,u);for(let[v,w,b,x,M]of[[-.454,.132,-.12,u,.91],[-.229,.127,.15,S,.91],[.118,.142,-.16,S,1.07],[.406,.162,.5,u,1.07]]){let T=ue(t,v,0,w);T.scale.setScalar(M),T.rotation.y=b;let E=x===u?S:u;Ne(T,0,.026,0,.095,.028,.198,l),Ne(T,0,.047,0,.096,.023,.195,a),Ne(T,0,.079,.059,.093,.059,.137,x),Ne(T,0,.106,-.061,.089,.093,.121,E),Ne(T,0,.164,-.09,.082,.052,.084,E);let L=si(T,0,.198,-.094,.057,.011,a);L.rotation.x=n/2,L.scale.y=1.13,Ne(T,0,.201,-.094,.051,.008,.058,l);for(let C of e)In(T,[[C*.088,.056,.071],[C*.084,.113,.039],[C*.053,.169,-.019]],.012,a);for(let C=0;C<4;C++){let B=.183-C*.015,A=-.011+C*.028;In(T,[[-.043,B-.007,A],[0,B+.007,A+.003],[.043,B-.007,A]],.007,a)}}In(t,[[-.45,.147,.149],[-.387,.185,.189],[-.34,.155,.227],[-.294,.174,.186],[-.228,.152,.148]],.009,a);for(let v of e)In(t,[[-.34,.155,.227],[-.34+v*.074,.208,.232],[-.34+v*.08,.158,.244],[-.34,.155,.227],[-.34+v*.024,.073,.258]],.008,a)}return t}function Fy(i){let t=ue(null),e=Math.PI,n=[-1,1],s="#efb443",r="#ffda7b",o="#ad6527",l="#84233e",c="#a95629",a="#67322a",h="#3d2024",f="#23222d",u="#9da6b3",d="#fff9e9",m="#fffdfa",_=(S,v,w,b,x,M,T)=>{si(S,v,w,b,x,M,T).rotation.x=e/2};function p(S,v,w,b,x){for(let[M,T,E,L]of x)be(S,v,w+M/2,b,E,T,M,L),w+=M}function g(S,v){for(let w of n){let b=w*v;if(Ne(S,b,.008,.084,.014,.007,.078,s),je(S,[b,.01,.086],[b,.01,-.08],.006,o),w>0)dt(S,b-.006,.011,-.086,.026,.009,.132,s);else{dt(S,b,.01,-.078,.039,.01,.045,s);for(let x of[-3,-1,1,3])dt(S,b+x*.0055,.01,-.119,.006,.008,.052,s)}}}function y(S,v,w){p(S,v,0,w,[[.01,.048,.027,o],[.095,.009,.007,s],[.031,.018,.052,l],[.081,.052,.066,"#b53756"]]),_(S,v,.217,w,.063,.005,r),be(S,v,.217,w,.059,.059,.001,"#671938"),Ne(S,v-.02,.171,w+.051,.008,.029,.006,"#fc9193").rotation.x=.19}if(i===6){for(let x of[-.336,.336])for(let M of[-.223,.223])p(t,x,0,M,[[.032,.033,.039,h],[.016,.038,.032,s],[.34,.024,.045,a],[.067,.054,.053,c],[.017,.055,.055,o],[.24,.043,.043,a]]);dt(t,0,.692,0,.83,.112,.6,a);let S=ue(t,0,.765,0);dt(S,0,-.018,0,.872,.036,.652,m);for(let x of n){dt(S,0,-.125,x*.321,.872,.238,.013,m),dt(S,x*.429,-.125,0,.014,.238,.631,d);for(let M of[-.201,-.221])dt(S,0,M,x*.328,.872,.009,.003,l),dt(S,x*.437,M,0,.002,.009,.642,l);for(let M of n)dt(S,x*.413,-.143,M*.327,.061,.27,.018,d).rotation.set(-M*.072,M*x*.45,x*.15)}let v=ue(S,0,0,.058);g(v,.239),p(v,0,0,0,[[.031,.141,.195,l],[.009,.195,.195,s],[.016,.151,.176,m],[.007,.176,.176,l],[.006,.17,.17,m]]),_(v,0,.07,0,.117,.004,s);let w=ue(v,0,.084,0);w.rotation.y=-.37,dt(w,0,0,0,.086,.029,.205,l),dt(w,-.008,.017,0,.055,.009,.204,"#af3551"),dt(w,0,.021,0,.09,.014,.032,s),y(S,.287,-.186);let b=ue(S,-.09,0,-.216);for(let x of n){let M=ue(b,0,.055,x*.025);M.rotation.x=-x*.427,dt(M,0,0,0,.225,.121,.005,"#ffdda0");for(let T of[-.047,.047])dt(M,0,T,x*.003,.205,.005,.001,o);x===-1&&(Pi(M,"M. Vale",0,0,-.004,.188,.061,l).rotation.y=e)}}else if(i===7){for(let v of[-.44,.44])for(let w of[-.155,.155])Ne(t,v,.045,w,.061,.045,.06,a),be(t,v,.078,w,.057,.053,.022,o);dt(t,0,.117,0,1.072,.075,.488,a),dt(t,0,.161,0,1.025,.015,.452,s),dt(t,0,.513,-.196,1,.72,.036,h);for(let v of[-.478,.478])dt(t,v,.513,0,.052,.709,.427,a),dt(t,v,.513,.216,.028,.654,.009,c),dt(t,v,.513,.222,.005,.638,.006,s),dt(t,v,.513,0,.069,.63,.358,"#84412a");for(let v of[-.25,.25]){dt(t,v,.265,.011,.482,.185,.416,c),dt(t,v,.266,.222,.43,.128,.018,a);for(let w of[-.09,.09])Ne(t,v+w,.266,.245,.023,.022,.023,s);je(t,[v-.09,.266,.251],[v+.09,.266,.251],.013,o)}for(let v=0;v<2;v++){let w=.39+v*.224;dt(t,0,w,0,.934,.072,.45,c);for(let b of[-.233,.233])dt(t,b,w+.118,0,.022,.17,.411,a);if(v)for(let b of[-.017,.017])dt(t,b,w+.118,0,.018,.17,.411,a);else dt(t,0,w+.118,0,.024,.17,.411,a);for(let b=0;b<4;b++){let x=(b-1.5)*.226;if(dt(t,x,w,.228,.135,.057,.008,s),Pi(t,String(10+v*4+b+(v&&b>=2?1:0)),x,w,.234,.085,.053,h),(v+b)%3===1)continue;let M=ue(t,x,w+.043,.088);M.rotation.y=(b-1.6)*.11;for(let T=0;T<1+b%3;T++)dt(M,0,T*.018,0,.168,.015,.183,[d,"#eab772","#afc9cd"][T])}}dt(t,0,.723,.142,.009,.126,.216,"#ffe8b4"),dt(t,0,.851,0,1.031,.049,.464,a),dt(t,0,.882,0,1.055,.015,.48,s),dt(t,0,.915,0,1.097,.055,.513,"#8a4427");let S=ue(t,0,.942,0);p(S,0,0,0,[[.034,.177,.167,f],[.011,.165,.166,o],[.027,.159,.137,h]]),Ne(S,0,.076,0,.147,.119,.147,s),_(S,0,.081,0,.146,.009,r),be(S,0,.204,0,.014,.014,.058,o),be(S,0,.232,0,.053,.041,.024,s)}else if(i===8){for(let w=0;w<3;w++){let b=ue(t);b.rotation.y=1.534+w*e*2/3;let x=ue(b,0,.024,.454);x.rotation.x=-.32,dt(x,0,.562,0,.061,1.169,.063,"#ac5a2d");for(let M of[-.041,.041])dt(x,M,.797,0,.026,.713,.069,"#dc8a41");for(let M of[.041,.481,1.087])dt(x,0,M,0,.121,.055,.078,M===.481?s:f);if(Ne(x,0,.478,.046,.013,.013,.008,f),w===0){let M=[[.012,1.327,.154],[.178,1.29,.131],[.136,1.03,.094],[0,.935,.084]];for(let T=1;T<=76;T++)M.push([.09*Math.sin(T*.331),.935-T*.007,.084*Math.cos(T*.331)]);M.push([-.037,.289,.085],[-.047,.211,.083]),In(x,M,.012,"#25232b"),Ne(x,-.047,.174,.083,.034,.072,.034,f)}}p(t,0,1.07,0,[[.045,.146,.146,f],[.021,.137,.137,s],[.061,.072,.072,u]]);let S=ue(t,0,1.323,0);dt(S,0,0,0,.833,.278,.219,f),dt(S,0,0,.112,.798,.218,.013,"#14141e");for(let w of n)dt(S,w*.37,0,.109,.088,.258,.067,"#353542"),dt(S,0,w*.136,0,.838,.025,.226,"#555562"),be(S,.323*w,.17,0,.046,.046,.044,u),be(S,.323*w,.196,0,.04,.04,.013,f);dt(S,-.102,.182,0,.152,.067,.143,f),dt(S,-.102,.182,.074,.113,.044,.012,"#7bbcc8"),Ne(S,.27,.054,.12,.021,.021,.012,"#f0392a");let v=ue(S,0,0,.113);v.rotation.x=e/2,p(v,0,0,0,[[.045,.148,.148,"#424252"],[.057,.139,.122,f],[.019,.131,.131,s],[.053,.135,.135,"#383540"],[.023,.127,.127,f],[.007,.107,.107,u],[.009,.097,.097,"#13283d"]]),Ne(v,0,.207,0,.078,.018,.078,"#28647c"),Ne(v,-.031,.222,.028,.026,.007,.02,"#b5e2ee")}if(i===9){let M=function(T,E){Yn(b,0,0,0,E,(L,C)=>{for(let B=2;B<T.length;B++)L.tri(T[0],T[B-1],T[B],{c:C,face:[0,0,1]})})},S="#1c5c69",v="#143445",w="#eed6a5";p(t,0,0,0,[[.03,.235,.235,h],[.044,.231,.149,a],[.018,.145,.134,s],[.042,.121,.06,a],[.065,.057,.054,c],[.023,.062,.062,o],[.397,.028,.028,a],[.014,.043,.043,s],[.084,.041,.085,a]]),Ne(t,0,.692,0,.103,.08,.103,a);let b=ue(t,0,.72,0),x=[[0,.227,.147],[.072,.222,.142],[.291,.181,.122],[.495,.238,.162],[.622,.244,.132],[.683,.116,.099],[.704,.084,.087]];Yn(b,0,0,0,S,(T,E)=>{let L=x.map(([C,B,A],U)=>Array.from({length:21},(P,D)=>{let I=D*e/10;return{p:[B*Math.cos(I),C,A*Math.sin(I)],c:U===6?Qt(at(w),On):E}}));T.net(L,{face:[1,0,0]})}),p(b,0,.66,0,[[.163,.079,.064,w],[.018,.075,.075,a],[.012,.069,.069,s]]),Ne(b,0,.873,0,.041,.039,.041,a);for(let T of n){let E=ue(b,.232*T,.574,0);E.rotation.z=T*.142,E.rotation.x=-.07,Ne(E,0,0,0,.087,.088,.095,S),be(E,0,-.266,0,.089,.066,.536,S),be(E,0,-.542,0,.068,.068,.034,v),be(E,0,-.565,0,.058,.058,.018,w);for(let C=0;C<3;C++)Ne(E,.029*T,-.504+.028*C,.061,.01,.01,.009,s);if(T===-1)for(let C=0;C<6;C++){let B=[.03,-.032-.062*C,.09-.003*C];je(E,B,[-.035,B[1]-.024,B[2]-.004],.003,r),Ne(E,...B,.016,.016,.016,[l,s,d][C%3])}M([[0,.319,.159],[.047*T,.496,.183],[0,.496,.185]],w),M([[0,.496,.185],[.047*T,.496,.183],[.076*T,.685,.116],[0,.685,.138]],w),M([[.042*T,.486,.186],[.073*T,.697,.113],[.162*T,.644,.121],[.119*T,.599,.152],[.186*T,.601,.122],[.012*T,.292,.159],[0,.324,.16]],v),In(b,[[.076*T,.693,.115],[.061*T,.606,.148],[.045*T,.493,.188],[0,.312,.162]],.004,"#498994"),T>0&&Ne(b,.122,.159,.104,.079,.076,.065,"#246678");let L=dt(b,T*.124,.217,T>0?.184:.101,.145,.036,.018,v);L.rotation.y=T*.421,L.rotation.z=T*.056}for(let T of[.276,.196])Ne(b,0,T,.13,.017,.017,.009,s);In(b,[[0,.178,.134],[0,.115,.143],[-.013,0,.148]],.004,v)}if(i===10){let S="#c44835",v="#81333b",w="#fff6db",b="#40844c",x="#1a5c39";dt(t,0,.015,0,.87,.03,2.18,S);for(let T=0;T<86;T++)dt(t,0,.031,-1.073+T*.025,.86,.003,.007,T%2?"#ce5637":"#b43e32");for(let T of n){for(let E=0;E<32;E++){let L=(E-15.5)*.026;je(t,[L,.013,T*1.067],[L+.006*Math.sin(E),.012,T*(1.182+.01*Math.cos(E))],.01,w)}dt(t,0,.033,T*1.054,.87,.009,.07,v),dt(t,T*.405,.034,0,.061,.009,2.18,v);for(let E=0;E<31;E++){let L=dt(t,T*.405,.04,(E-15)*.07,.012,.005,.041,r);L.rotation.y=T*.55}dt(t,T*.361,.036,0,.011,.007,2.04,r),dt(t,0,.039,-.385+T*.083,.745,.01,.092,w)}for(let T=0;T<12;T++)dt(t,0,.034,T*.17-.947,.015,.006,.102,r);let M=ue(t,.184,.046,-.718);dt(M,0,0,0,.236,.016,.234,x),dt(M,0,.012,0,.21,.01,.204,b);for(let T of n){dt(M,.068*T,.02,0,.015,.009,.2,"#7fb154");for(let E=0;E<7;E++)dt(M,.107*T,.019,.032*E-.096,.009,.008,.017,w)}In(M,[[-.068,.014,-.106],[-.052,.014,-.185],[0,.014,-.204],[.052,.014,-.185],[.068,.014,-.106]],.017,x)}if(i===11){let S="#b63837",v="#25202d";p(t,0,0,0,[[.035,.264,.264,v],[.04,.259,.154,"#44303a"],[.013,.155,.15,s],[.061,.12,.05,v],[.418,.044,.044,v],[.021,.063,.063,s],[.071,.064,.19,v],[.021,.199,.199,v],[.039,.408,.408,l],[.011,.414,.414,s],[.024,.416,.416,S]]);let w=ue(t,0,.753,0);_(w,0,.002,0,.379,.005,r),g(w,.242),y(w,.225,-.219);let b=ue(w,-.294,0,-.121);be(b,0,.009,0,.035,.05,.018,o),be(b,0,.138,0,.008,.008,.265,s),dt(b,0,.275,0,.138,.15,.018,m),Pi(b,"9",0,.275,.011,.108,.136,v);let x=ue(w,0,.103,.066),M=[];for(let T=0;T<=18;T++){let E=T*e/18;M.push([.168*Math.cos(E),.047+.186*Math.sin(E),0])}In(x,M,.025,s),In(x,M.slice(4,15).map(([T,E])=>[T,E-.02,0]),.026,v);for(let T of n){let E=ue(x,.134*T,0,0);E.rotation.z=-T*.166,E.rotation.y=-T*.26,Ne(E,-T*.044,0,0,.047,.095,.094,v),si(E,-T*.062,0,0,.061,.029,"#393443").rotation.y=e/2;let L=ue(E);L.rotation.z=-T*e/2,p(L,0,-.025,0,[[.025,.088,.096,o],[.044,.096,.086,s],[.014,.086,.066,r],[.005,.056,.056,o],[.01,.044,.044,s]])}}return t}var se=(i,t=1)=>Qt(at(i),On*t),Kt=(i,t=1)=>Qt(at(i),Ze*t),De=(i,t=1,e=se)=>n=>e(i,t*(n[1]>0?1.12:n[1]<0?.4:.78)),vi=(i,t,e=1,n=se)=>(s,r)=>n(i,e*(.62+.5*ke(r[1]/t,0,1))),Ue=(i,t,e,n,s=0,r=0,o=0,l=1)=>i.clone().multiply(new Bt().compose(new J(t,e,n),new Qn().setFromEuler(new cn(r,s,o,"YXZ")),new J(l,l,l))),Li=i=>{let t=i>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)},sn="#c9a24a",Je="#e9e4d8",ql="#b9b2a4",Id="#b5532a",m0="#3b2a1c",Cd="#26262a",Bo="#4a2f1e",Rr="#6b4426",un=["#2f6b3a","#3f8f5a","#5f8a2f"],Cr=(i,t,e,n=Id,s=se)=>{i.lathe([[0,0],[t*.7,0],[t*.78,e*.08],[t,e*.88],[t*1.12,e*.9],[t*1.12,e],[t*.9,e]],14,{c:(r,o)=>s(n,o[1]>e*.86?1.15:.55+.6*o[1]/e)}),i.lathe([[t*.9,e*.95],[0,e*.95]],14,{c:se(m0)})},Zn=(i,t,e,n=Je,s=0,r=0)=>{let o=t/2;i.box([s-o-.025,0,r-o-.025],[s+o+.025,.07,r+o+.025],De(n,.92)),i.box([s-o,.07,r-o],[s+o,e-.04,r+o],De(n)),i.box([s-o-.02,e-.04,r-o-.02],[s+o+.02,e,r+o+.02],De(n,1.05))},zs=(i,t,e,n,s,r,o,l=1,c=0,a=0,h=0)=>i.clay(Ue(i.m,a,t,h,e,0,n)).ball([c+s/2,0,0],s/2,.012,r/2,8,4,se(o,l)),Tn=(i,t,e,n,s=1,r=se)=>i.tube(t,e,6,r(n,s),!0),p0=(i,t,e,n,s,r)=>{for(let o of[-1,1])for(let l of[-1,1])i.box([o*t-s,0,l*e-s],[o*t+s,n,l*e+s],r)},By={bench(i){let t=i.t,e=.7,n=.23,s=t.gloss?i.gloss():i.clay(),r=t.gloss?Kt:se,o=De(t.wood||Rr,1,r),l=t.top||"#1c2a4a";p0(s,e-.07,n-.06,.36,.035,o),s.box([-e,.33,-n],[e,.39,n],o);let c=i.clay();if(c.box([-e+.02,.39,-n+.02],[e-.02,t.plain?.49:.47,n-.02],a=>se(l,a[1]>0?1.25:.7)),t.plain)for(let a of[-1,1])c.box([a*.235-.004,.39,-n+.02],[a*.235+.004,.492,n-.02],se(l,.5));else for(let a=-2;a<=2;a++)c.ball([a*(e-.1)/2,.472,0],.018,.006,.018,6,2,se(l,.55))},slab(i){let t=i.clay();for(let e of[-1,1])t.box([e*.46-.11,0,-.19],[e*.46+.11,.36,.19],De(Je,.9)),t.box([e*.46-.13,0,-.21],[e*.46+.13,.05,.21],De(Je,.85));t.box([-.7,.36,-.23],[.7,.46,.23],De(Je,1.05)),t.box([-.68,.33,-.21],[.68,.36,.21],De(Je,.7))},settee(i){let t=i.t,e=t.top||"#7a2a3a",n=i.clay(),s=.75,r=.27,o=l=>c=>se(e,l*(c[1]>0?1.2:c[2]>0?.95:.7));p0(i.gloss(),s-.07,r-.06,.16,.022,Kt(t.leg||Bo,.9)),n.box([-s,.16,-r],[s,.3,r],o(.8)),n.box([-s+.1,.3,-r+.12],[s-.1,.42,r],o(1)),n.box([-s,.3,-r],[s,.86,-r+.12],o(.95));for(let l of[-1,1])n.box([l*s-(l>0?.1:0),.3,-r+.12],[l*s+(l<0?.1:0),.58,r],o(.9));for(let l of[-1,1])n.ball([l*(s-.05),.58,.06],.055,.04,r-.07,8,4,se(e,1.1));for(let l=-2;l<=2;l++)for(let c of[.56,.72])n.ball([l*.26,c,-r+.122],.016,.016,.006,6,2,se(e,.5))},console(i){let t=i.clay(),e=De(Bo);p0(t,.58,.14,.78,.022,e),t.box([-.64,.78,-.19],[.64,.83,.19],e),t.box([-.6,.68,-.16],[.6,.78,.16],De(Bo,.8));for(let s of[-1,1])i.gloss().ball([s*.3,.73,.165],.016,.016,.01,6,3,Kt(sn));i.gloss().lathe([[0,.83],[.06,.83],[.11,.93],[.12,1.02],[.07,1.14],[.045,1.2],[.06,1.24],[.045,1.24]],14,{x:-.3,c:(s,r)=>Kt("#2a52b8",.7+.5*(r[1]-.83))});let n=i.clay(Ue(i.m,.32,.83,.01,.25));n.box([-.13,0,-.09],[.13,.035,.09],De("#8a2a19")),n.box([-.11,.035,-.08],[.12,.065,.08],De("#e6d8b8")),i.gloss().ball([.32,.935,.01],.04,.04,.04,10,6,Kt(sn))},plinths(i){let t=i.clay();Zn(t,.26,.86,Je,-.45,0),Zn(t,.26,1.06,Je,0,-.02),Zn(t,.26,.7,Je,.45,0),i.gloss().ball([-.45,.86+.11,0],.11,.11,.11,14,8,Kt("#26386a",1.1)),i.clay().lathe([[.1,1.06],[.001,1.36]],14,{c:(e,n)=>se("#b23a24",.8+.5*(n[1]-1.06))}),i.gloss(Ue(i.m,.45,.7,0,.6)).box([-.08,0,-.08],[.08,.16,.08],De(sn,1,Kt))},bush(i){let t=i.clay(),e=Li(i.seed);Cr(t,.24,.58),[[0,1,0,.36],[.14,.82,.1,.28],[-.13,.86,-.08,.27],[.05,1.24,-.06,.24],[-.08,.7,.14,.22],[.1,.72,-.15,.22]].forEach(([s,r,o,l],c)=>t.ball([s+(e()-.5)*.05,r,o+(e()-.5)*.05],l,l*.92,l,10,6,se(un[(c+(i.seed&3))%3],.55+.25*(r-.6)+.15*e())))},fern(i){let t=Li(i.seed);Cr(i.clay(),.2,.36,"#e6d8b8");for(let e=0;e<16;e++){let n=e*2.4+t()*.4,s=.15+e%4*.28;zs(i,.36,n,s,.46+t()*.16,.13,un[e%3],.6+.4*t(),.02)}},palm(i){let t=Li(i.seed);Cr(i.clay(),.22,.42,"#26386a"),Tn(i.clay(),[[0,.4,0],[.02,.8,.01],[-.01,1.2,0],[.01,1.5,0]],e=>.04-.012*e,"#6b5a3a",.8);for(let e=0;e<9;e++){let n=e*.7+t()*.3,s=.75-e%3*.38;zs(i,1.5,n,s,.5,.15,un[e%2],.75+.3*t(),0);let r=Math.cos(n)*Math.cos(s)*.48,o=-Math.sin(n)*Math.cos(s)*.48,l=1.5+Math.sin(s)*.48;zs(i,l,n,s-.85,.42,.13,un[e%2],.6+.3*t(),-.02,r,o)}},flowers(i){let t=Li(i.seed),e=i.clay();Zn(e,.3,.72,Je),i.gloss().lathe([[0,.72],[.07,.72],[.1,.8],[.09,.92],[.055,1],[.07,1.04],[.05,1.04]],12,{c:(s,r)=>Kt("#e9ecf2",.8+.5*(r[1]-.72))});let n=["#a8455f","#e6d8b8","#c9781c","#a8455f","#7a3f8c"];for(let s=0;s<6;s++)e.ball([(t()-.5)*.2,1.1+t()*.08,(t()-.5)*.2],.1,.07,.1,8,4,se(un[s%3],.6+.2*t()));for(let s=0;s<11;s++){let r=s*2.4,o=.05+s%4*.045;e.ball([Math.cos(r)*o,1.2+s%3*.055+t()*.03,Math.sin(r)*o],.055,.045,.055,8,4,se(n[s%n.length],.9+.3*t()))}},topiary(i){let t=i.clay();Cr(t,.22,.4,"#e6d8b8"),Tn(t,[[0,.38,0],[0,1.3,0]],.022,"#5a4630",.8),t.ball([0,.78,0],.24,.23,.24,14,8,se(un[0],.8)),t.ball([0,1.3,0],.17,.165,.17,12,7,se(un[0],.95))},tree(i){let t=i.t,e=Li(i.seed),n=i.clay();Cr(n,.26,.46,t.pot||Id),Tn(n,[[0,.44,0],[.015,.8,0],[0,1.12,.01]],.028,"#5a4630",.8),[[0,1.42,0,.33],[.13,1.3,.08,.24],[-.12,1.32,-.1,.24],[.02,1.62,-.04,.22]].forEach(([o,l,c,a],h)=>n.ball([o,l,c],a,a*.95,a,12,7,se(un[h%2],.65+.3*(l-1.2))));let r=i.gloss();for(let o=0;o<9;o++){let l=o*2.4+e(),c=1.22+o%5*.1,a=Math.sqrt(Math.max(.01,.33*.33-(c-1.42)*(c-1.42)))*.98+.01;r.ball([Math.cos(l)*a,c,Math.sin(l)*a],.04,.04,.04,8,5,Kt(t.fruit||"#e07a1c",1.1))}},lamp(i){i.gloss().lathe([[0,0],[.15,0],[.15,.025],[.03,.05],[.016,.1],[.016,1.34]],12,{c:Kt(sn,.9)}),i.flat().lathe([[.2,1.3],[.12,1.62]],16,{c:(e,n)=>Qt(at("#ffe2b0"),n[1]>1.5?1:1.25)}),i.flat().lathe([[.12,1.62],[0,1.62]],16,{c:Qt(at("#ffe2b0"),.9)}),hn(i.light(),0,0,.004,[[0,[.3,.24,.13]],[.5,[.14,.11,.06]],[1.25,[0,0,0]]],18)},urn(i){let t=i.t,e=t.gold?Kt:se,n=t.gold?"#d4a93c":ql,s=t.gold?i.gloss():i.clay();i.clay().box([-.2,0,-.2],[.2,.34,.2],De(t.gold?"#2b2d33":ql,.9)),s.lathe([[0,.34],[.13,.34],[.13,.38],[.06,.44],[.05,.52],[.17,.62],[.25,.82],[.26,.96],[.2,1.04],[.17,1.1],[.24,1.16],[.24,1.19],[.16,1.19]],16,{c:(r,o)=>e(n,.6+.5*o[1])});for(let r of[-1,1])s.tube([[r*.24,.9,0],[r*.33,.96,0],[r*.33,1.06,0],[r*.2,1.08,0]],.018,6,e(n,.95))},amphora(i){let t=i.t,e=t.gloss?Kt:se,n=t.body||"#b5532a",s=t.band||"#23252b",r=t.gloss?i.gloss():i.clay();for(let l=0;l<3;l++){let c=l*2.094+.5;Tn(i.gloss(),[[Math.cos(c)*.2,0,Math.sin(c)*.2],[Math.cos(c)*.12,.34,Math.sin(c)*.12]],.012,Cd,.8,Kt)}i.gloss().tube(Array.from({length:13},(l,c)=>[Math.cos(c*Math.PI/6)*.125,.34,Math.sin(c*Math.PI/6)*.125]),.012,6,Kt(Cd,.8));let o=[[.01,.2],[.06,.26],[.17,.5],[.22,.72],[.21,.88],[.13,1],[.07,1.06],[.065,1.2],[.1,1.25],[.08,1.25]];r.lathe(o,16,{c:(l,c)=>e(c[1]>.6&&c[1]<.75||c[1]>1.02&&c[1]<1.1?s:n,.65+.45*c[1])});for(let l of[-1,1])r.tube([[l*.075,1.18,0],[l*.19,1.14,0],[l*.21,1,0],[l*.19,.9,0]],.016,6,e(n,1))},stones(i){let t=i.clay();t.box([-.24,0,-.24],[.24,.1,.24],De("#2b2d33")),[[0,.3,0,.21,.2,.18,"#8d8a84"],[.02,.62,.01,.16,.13,.15,"#b9b2a4"],[-.01,.84,0,.11,.1,.1,"#6f6c68"],[.01,1,0,.07,.065,.07,"#d8d2c4"]].forEach(([e,n,s,r,o,l,c])=>t.ball([e,n,s],r,o,l,12,8,se(c,.9)))},globe(i){let t=i.clay();for(let e=0;e<3;e++){let n=e*2.094;Tn(t,[[Math.cos(n)*.25,0,Math.sin(n)*.25],[Math.cos(n)*.05,.6,Math.sin(n)*.05]],.02,Bo)}t.lathe([[.07,.58],[.07,.64],[.02,.66],[.02,.74]],10,{c:se(Bo)}),i.gloss(Ue(i.m,0,1,0,0,0,.4)).lathe(Array.from({length:13},(e,n)=>{let s=-Math.PI/2+n*Math.PI/12;return[Math.cos(s)*.25+1e-4,Math.sin(s)*.25]}),20,{c:(e,n,s)=>Kt(Math.sin(s*3+n[1]*9)+Math.sin(s*5-n[1]*14+1)>.55?"#7a8a4a":"#2f5a86",.9)}),i.gloss(Ue(i.m,0,1,0,0,0,.4)).tube(Array.from({length:13},(e,n)=>{let s=-Math.PI/2+n*Math.PI/12;return[Math.cos(s)*.285,Math.sin(s)*.285,0]}),.012,6,Kt(sn))},bust(i){let t=i.t,e=t.stone||Je,n=i.clay();Zn(n,.32,1,t.base||"#d8d2c4");let s=t.stone?Kt:se,r=t.stone?i.gloss():n;r.lathe([[.1,1],[.1,1.04],[.07,1.07]],12,{c:s(e,.85)}),r.ball([0,1.16,0],.19,.11,.11,14,7,s(e,.95)),r.lathe([[.055,1.2],[.05,1.32]],10,{c:s(e,.9)}),r.ball([0,1.41,.01],.085,.11,.095,14,9,s(e,1.05)),r.ball([0,1.44,-.015],.09,.095,.095,12,6,s(e,.9),.1,1),r.ball([0,1.4,.098],.014,.03,.02,6,4,s(e,1.05))},ring(i){Zn(i.clay(),.3,.66,"#2b2d33");let t=Array.from({length:25},(e,n)=>{let s=n*Math.PI/12;return[Math.cos(s)*.27,1+Math.sin(s)*.27,0]});i.gloss(Ue(i.m,0,0,0,.6)).tube(t,e=>.05+.018*Math.sin(e*Math.PI*2),10,e=>Kt("#8a5a2a",.9+.3*Math.sin(e*Math.PI)))},bigpalm(i){let t=i.clay();t.lathe([[0,0],[.5,0],[.52,.06],[.58,.56],[.62,.58],[.62,.66],[.54,.66]],20,{c:vi(ql,.66)}),t.lathe([[.54,.62],[0,.62]],20,{c:se(m0)});let e=Li(i.seed);Tn(t,[[0,.6,0],[.04,1.3,.02],[-.02,2,0],[.02,2.6,0]],n=>.075-.025*n,"#6b5a3a",.8);for(let n=0;n<14;n++){let s=n*.9+e()*.3,r=.8-n%4*.33;zs(i,2.6,s,r,.85,.24,un[n%2],.75+.3*e(),0);let o=Math.cos(s)*Math.cos(r)*.82,l=-Math.sin(s)*Math.cos(r)*.82,c=2.6+Math.sin(r)*.82;zs(i,c,s,r-.8,.7,.2,un[n%2],.6+.3*e(),-.03,o,l)}for(let n=0;n<9;n++)zs(i,.64,n*.7,.25+n%3*.2,.42,.14,un[(n+1)%3],.6+.3*e(),.1)},armillary(i){i.clay().lathe([[0,0],[.5,0],[.5,.08],[.4,.12],[.36,.7],[.44,.76],[.44,.84],[0,.84]],20,{c:vi(Je,.84)}),i.gloss().lathe([[.1,.84],[.04,.9],[.025,1.05]],10,{c:Kt(sn,.9)});let e=(n,s=24)=>Array.from({length:s+1},(r,o)=>{let l=o*Math.PI*2/s;return[Math.cos(l)*n,Math.sin(l)*n,0]});[[0,0,0,.5],[Math.PI/2,0,0,.5],[0,Math.PI/2,0,.5],[.5,.4,.41,.43],[1.3,.4,.41,.36]].forEach(([n,s,r,o])=>i.gloss(Ue(i.m,0,1.6,0,n,s,r)).tube(e(o),.016,6,Kt(sn))),i.gloss(Ue(i.m,0,1.6,0,0,0,.41)).tube([[0,-.6,0],[0,.6,0]],.01,6,Kt(sn,.9),!0),i.gloss().ball([0,1.6,0],.11,.11,.11,14,8,Kt("#2a52b8"))},fountain(i){let t=i.clay();t.lathe([[0,0],[1.12,0],[1.15,.05],[1.15,.36],[1.19,.4],[1.19,.47],[1.02,.47],[1,.3]],32,{c:vi(Je,.47)}),i.gloss().lathe([[1,.38],[0,.38]],32,{c:(e,n)=>Kt("#2f6f8f",n[0]>.5?.75:1)}),t.lathe([[.2,.3],[.2,.44],[.13,.5],[.1,.9],[.14,.98],[.34,1.08],[.56,1.2],[.58,1.25],[.5,1.25],[.46,1.19]],24,{c:vi(Je,1.25)}),i.gloss().lathe([[.46,1.21],[0,1.21]],24,{c:Kt("#2f6f8f",1.05)}),t.lathe([[.07,1.19],[.05,1.5],[.09,1.54],[.09,1.58],[.001,1.72]],12,{c:vi(Je,1.7,1.05)});for(let e=0;e<4;e++){let n=e*Math.PI/2+.4;i.gloss().tube([[Math.cos(n)*.5,1.2,Math.sin(n)*.5],[Math.cos(n)*.62,.95,Math.sin(n)*.62],[Math.cos(n)*.68,.4,Math.sin(n)*.68]],s=>.012+.01*s,5,Kt("#9fc4d8",1.1))}},marbleurn(i){let t=i.clay(),e=vi(Je,2);Zn(t,.85,.24),t.lathe([[.35,.24],[.36,.29],[.31,.36],[.27,.4],[.25,.99],[.28,1.05],[.35,1.1],[.35,1.17]],24,{c:e});for(let n=0;n<16;n++){let s=n*Math.PI/8,r=Math.cos(s),o=Math.sin(s);t.tube([[r*.271,.42,o*.271],[r*.252,.99,o*.252]],.014,5,se("#bdb8ac",.88))}t.lathe([[0,1.17],[.18,1.17],[.19,1.25],[.13,1.31],[.25,1.4],[.34,1.56],[.31,1.69],[.21,1.79],[.19,1.88],[.24,1.94],[.19,1.94],[.17,1.89],[0,1.87]],24,{c:e});for(let n of[-1,1])t.tube([[n*.2,1.83,0],[n*.38,1.85,0],[n*.44,1.75,0],[n*.39,1.58,0],[n*.3,1.54,0]],.037,8,se(Je,1.02))},orrery(i){let t=i.clay(),e=i.gloss(),n=1.36;t.lathe([[0,0],[.57,0],[.57,.09],[.47,.14],[.37,.21],[.32,.95],[.4,1.02],[.47,1.06],[.47,1.12],[0,1.12]],24,{c:vi("#30323a",1.12,1.3)}),e.lathe([[0,1.12],[.41,1.12],[.41,1.16],[.12,1.16],[.05,1.19],[.05,n]],20,{c:Kt(sn)}),e.ball([0,n+.12,0],.16,.16,.16,20,12,Kt("#e8b745"));let s=[[.34,.1,-.9,.047,"#be6a42"],[.53,-.08,1.2,.062,"#3d8194"],[.71,.15,2.9,.074,"#df9673"],[.85,-.22,.36,.092,"#e5bd6f"]];for(let[r,o,l,c,a]of s){let h=i.gloss(Ue(i.m,0,n,0,0,o)),f=u=>[r*Math.cos(u),0,r*Math.sin(u)];h.tube(Array.from({length:33},(u,d)=>f(d*Math.PI/16)),.012,5,Kt(sn)),h.tube([[0,0,0],f(l)],.015,6,Kt("#b58736"),!0),h.ball(f(l),c,c,c,12,6,Kt(a,1.1))}},crystalobelisk(i){Zn(i.clay(),1.05,.5,"#262c39"),i.gloss().lathe([[.4,.5],[.4,.548],[.34,.57],[0,.57]],24,{c:Kt("#9f8b71")});let t=[[0,0,.29,2.38],[-.29,.14,.13,1.49],[.28,-.13,.14,1.7]],e=["#8c9cd9","#a4dce8","#c7edeb","#74a5c5","#aec4f1","#7ca492"];for(let[n,s,r,o]of t){let l=i.gloss(),c=.57,a=o-.34,h=(f,u)=>[n+r*Math.cos(f*Math.PI/3),u,s+r*Math.sin(f*Math.PI/3)];for(let f=0;f<6;f++){let u=(f+.5)*Math.PI/3,d=[Math.cos(u),0,Math.sin(u)],m=Kt(e[f],1.12),_=Kt(e[(f+3)%e.length],.72);l.quad(h(f,c),h(f+1,c),h(f+1,a),h(f,a),{c:[_,_,m,m],face:d}),l.tri(h(f,a),h(f+1,a),[n+r*.12,o,s],{c:Kt(e[(f+1)%e.length],1.18),face:d})}}},easel(i){let t=i.clay(),e=se(Rr,.9);Tn(t,[[-.26,0,.14],[-.03,1.72,-.04]],.02,Rr,.9),Tn(t,[[.26,0,.14],[.03,1.72,-.04]],.02,Rr,.9),Tn(t,[[0,0,-.26],[0,1.72,-.04]],.02,Rr,.8);let n=i.clay(Ue(i.m,0,.72,.1,0,-.13));n.box([-.3,-.03,-.01],[.3,0,.07],()=>e),n.box([-.27,0,0],[.27,.7,.03],r=>se("#efe7d2",r[2]>0?1.1:.6));let s=i.flat(Ue(i.m,0,.72,.1,0,-.13));[[-.12,.45,.1,"#2a52b8"],[.07,.38,.13,"#b23a24"],[-.02,.2,.09,"#e8b832"],[.13,.55,.06,"#3f8f5a"]].forEach(([r,o,l,c])=>s.ball([r,o,.031],l,l*.8,.002,12,3,Qt(at(c),.9)))},bonsai(i){let t=i.clay();Zn(t,.3,.7,"#3a2a22"),t.box([-.2,.7,-.13],[.2,.74,.13],De("#1c2a4a",.8)),t.box([-.18,.74,-.11],[.18,.83,.11],De("#26386a")),t.box([-.16,.825,-.09],[.16,.835,.09],()=>se(m0)),Tn(t,[[-.04,.83,0],[-.08,.98,.02],[.03,1.1,-.02],[.1,1.22,.02],[.04,1.34,0]],e=>.035-.02*e,"#4a3626",.8),Tn(t,[[0,1.06,0],[-.16,1.14,.04]],.014,"#4a3626",.8),[[.05,1.38,0,.19,.07],[-.2,1.17,.05,.14,.055],[.2,1.22,.02,.13,.05],[0,1.47,-.02,.11,.05]].forEach(([e,n,s,r,o],l)=>t.ball([e,n,s],r,o,r*.85,12,6,se(un[l%2],.85)))},column(i){let t=i.clay();t.box([-.24,0,-.24],[.24,.09,.24],De(Je,.9)),t.lathe([[.22,.09],[.24,.13],[.2,.18],[.21,.21],[.17,.25]],16,{c:vi(Je,.3,1.1)}),t.lathe([[.165,.25],[.15,1.05],[.15,1.24]],16,{c:(e,n,s)=>se(Je,(.7+.35*n[1])*(Math.cos(s*16)>.2?1:.8))}),t.lathe([[.15,1.24],[.08,1.3],[0,1.26]],16,{c:se(Je,.8)}),i.clay(Ue(i.m,.16,.13,.2,.5,0,1.4)).lathe([[0,0],[.13,0],[.13,.22],[0,.22]],12,{c:(e,n,s)=>se(Je,Math.cos(s*16)>.2?.9:.72)})},lilies(i){let t=i.clay();t.lathe([[0,0],[.16,0],[.16,.05],[.08,.1],[.07,.4],[.2,.5],[.36,.6],[.37,.64],[.32,.64],[.3,.6]],20,{c:vi(ql,.64)}),i.gloss().lathe([[.3,.61],[0,.61]],20,{c:Kt("#3f7a7a")}),[[.12,.08,.1],[-.13,.02,.09],[0,-.15,.1],[-.02,.14,.07],[.17,-.1,.06]].forEach(([e,n,s])=>t.lathe([[s,.618],[0,.622]],10,{x:e,z:n,a0:.5,a1:Math.PI*2-.1,c:se(un[1],.9)})),[[.12,.08],[-.13,.02],[0,-.15]].forEach(([e,n],s)=>{t.ball([e,.645,n],.045,.03,.045,8,4,se(s===1?"#f2e6cc":"#d98aa0",1.1)),t.ball([e,.665,n],.018,.018,.018,6,3,se("#e8b832",1.1))})},postercol(i){let t=i.clay(),e=["#b23a24","#e6d8b8","#26386a","#e8b832","#3f6b5a","#e6d8b8","#7a3f8c","#c9781c"];t.lathe([[0,0],[.3,0],[.3,.2],[.27,.24]],18,{c:vi("#1f3d33",.24,1.2)}),t.lathe([[.265,.24],[.265,1.5]],24,{c:(n,s,r)=>{let o=Math.floor(r/(Math.PI*2)*8+.001)%8,l=r/(Math.PI*2)*8%1;return se(l<.08||l>.92?"#1f3d33":e[o],.9)}});for(let n=0;n<4;n++)t.lathe([[.267,.86-.012],[.267,.86+.012]],24,{c:se("#1f3d33",.9)});t.lathe([[.265,1.5],[.31,1.53],[.31,1.58],[.24,1.64],[.12,1.8],[.03,1.86],[.03,1.94],[.001,1.98]],18,{c:vi("#1f3d33",1.98,.9)})},sunflowers(i){let t=Li(i.seed),e=i.clay();Zn(e,.3,.7,"#e6d8b8"),e.lathe([[0,.7],[.08,.7],[.13,.8],[.13,.92],[.09,1],[.1,1.03],[.08,1.03]],14,{c:(n,s)=>se(s[1]<.86?"#c9781c":"#e8c060",.95)});for(let n=0;n<7;n++){let s=n*.9+t()*.3,r=.1+n%3*.06,o=1.22+n%4*.1,l=Math.cos(s)*r,c=Math.sin(s)*r;Tn(e,[[l*.3,1,c*.3],[l,o,c]],.008,un[0],.7);let a=Ue(i.m,l,o,c,-s+Math.PI/2,-.5-t()*.4);i.clay(a).ball([0,0,0],.095,.095,.012,12,4,se(n%3?"#e8b832":"#d99a1c",1.1)),i.clay(a).ball([0,0,.012],.045,.045,.02,8,4,se("#4a2f1e"))}for(let n=0;n<4;n++)zs(i,1.08,n*1.6+.4,.2,.2,.1,un[0],.8,.04)},spheres(i){i.clay().box([-.3,0,-.3],[.3,.08,.3],De("#23252b"));let t=i.gloss();[[-.06,.3,-.04,.22],[.16,.2,.14,.12],[-.16,.16,.17,.08],[.06,.62,-.02,.11],[.2,.13,-.16,.05]].forEach(([e,n,s,r],o)=>t.ball([e,n,s],r,r,r,16,10,Kt(o===3?"#e8c060":"#d4a93c",1.05)))},books(i){let t=Li(i.seed),e=["#8a2a19","#26386a","#3f6b5a","#c9781c","#7a3f8c","#1c2a4a","#b23a24","#e6d8b8"],n=0;for(let s=0;s<9;s++){let r=.07+t()*.05,o=.2-s*.008+t()*.03,l=.15-s*.004+t()*.02,c=i.clay(Ue(i.m,(t()-.5)*.04,n,(t()-.5)*.04,(t()-.5)*.9));c.box([-o,0,-l],[o,r,l],De(e[s%e.length])),c.box([-o+.012,.012,-l+.01],[o+.004,r-.012,l+.004],De("#efe7d2",.9)),n+=r}i.gloss().lathe([[0,n],[.05,n],[.03,n+.02],[.012,n+.05],[.012,n+.13],[.03,n+.15],[.03,n+.17]],10,{c:Kt(sn)}),i.flat().ball([0,n+.21,0],.014,.035,.014,6,4,Qt(at("#ffd98a"),1.3))},planet(i){i.gloss().lathe([[0,0],[.2,0],[.2,.03],[.04,.07],[.02,.14],[.02,.92],[.05,.96]],12,{c:Kt(sn,.9)});let t=["#c9a36a","#e0c08a","#b5834a","#e6d0a0","#c9a36a","#a87a48","#e0c08a"],e=Ue(i.m,0,1.2,0,.4,.42);i.clay(e).lathe(Array.from({length:15},(s,r)=>{let o=-Math.PI/2+r*Math.PI/14;return[Math.cos(o)*.23+1e-4,Math.sin(o)*.23]}),20,{c:s=>se(t[Math.floor(s/2)%t.length],.95)});let n=i.clay(e);n.lathe([[.3,.004],[.44,.004]],28,{c:s=>se(s?"#d8c8a0":"#a89878",.9)}),n.lathe([[.3,-.004],[.44,-.004]],28,{flip:!0,c:se("#a89878",.7)})},branch(i){let t=Li(i.seed);Zn(i.clay(),.3,.6,"#efe7d2"),i.gloss().lathe([[0,.6],[.09,.6],[.14,.72],[.12,.9],[.05,1.04],[.04,1.14],[.055,1.16],[.04,1.16]],14,{c:Kt("#17181c",1.4)});let e=i.clay(),n=i.gloss();for(let s=0;s<4;s++){let r=s*1.7+t(),o=Math.cos(r),l=Math.sin(r),c=[o*.06,1.42,l*.06],a=[o*.2,1.68+t()*.1,l*.2],h=[o*.3+(t()-.5)*.1,1.95+t()*.12,l*.3];Tn(e,[[0,1.12,0],c,a,h],u=>.012-.007*u,"#2a211b",.8);let f=[a[0]-l*.14,a[1]+.16,a[2]+o*.14];Tn(e,[a,f],.005,"#2a211b",.8);for(let u of[h,f,[(a[0]+h[0])/2,(a[1]+h[1])/2,(a[2]+h[2])/2]])for(let d=0;d<2;d++)n.ball([u[0]+(t()-.5)*.04,u[1]+(t()-.5)*.04,u[2]+(t()-.5)*.04],.017,.017,.017,6,4,Kt("#b2241c",1.1))}},monstera(i){let t=Li(i.seed),e=i.clay();Cr(e,.25,.44,"#efe7d2");for(let n=0;n<8;n++){let s=n*.85+t()*.3,r=.16+n%3*.1,o=.85+n%4*.2+t()*.08,l=Math.cos(s)*r,c=-Math.sin(s)*r;Tn(e,[[l*.2,.42,c*.2],[l*.7,o*.7+.1,c*.7],[l,o,c]],.011,un[0],.7);let a=Ue(i.m,l,o,c,s,.3*(t()-.5),.1+t()*.3);i.clay(a).ball([.19,0,0],.23,.012,.19,10,4,se(un[n%2],.7+.35*t())),i.clay(a).tube([[0,.012,0],[.4,.012,0]],.006,4,se(un[2],.9))}},candles(i){let t=i.gloss();t.lathe([[0,0],[.2,0],[.2,.03],[.09,.07],[.03,.12],[.022,.5],[.05,.55],[.022,.6],[.022,1.15],[.045,1.2],[.02,1.25],[.02,1.36],[.05,1.38],[.05,1.4]],12,{c:(n,s)=>Kt(sn,.7+.3*s[1])});let e=(n,s,r)=>{t.lathe([[.016,r-.04],[.045,r],[.045,r+.015]],10,{x:n,z:s,c:Kt(sn)}),i.clay().lathe([[.02,r],[.02,r+.2],[0,r+.2]],8,{x:n,z:s,c:se("#efe7d2",1.05)}),i.flat().ball([n,r+.245,s],.013,.036,.013,6,4,Qt(at("#ffd98a"),1.35))};e(0,0,1.4);for(let n=0;n<4;n++){let s=n*Math.PI/2+.3,r=Math.cos(s),o=Math.sin(s);t.tube([[0,1.1,0],[r*.12,1.04,o*.12],[r*.22,1.1,o*.22],[r*.24,1.24,o*.24]],.012,6,Kt(sn)),e(r*.24,o*.24,1.27)}hn(i.light(),0,0,.004,[[0,[.2,.15,.07]],[.5,[.1,.07,.03]],[1,[0,0,0]]],18)},blocks(i){i.clay(Ue(i.m,0,0,0,.3)).box([-.22,0,-.22],[.22,.44,.22],De("#b23a24",1.05)),i.clay(Ue(i.m,.03,.44,-.02,-.25)).box([-.16,0,-.16],[.16,.32,.16],De("#e8b832",1.05)),i.clay(Ue(i.m,-.03,.76,.02,.7)).box([-.11,0,-.11],[.11,.22,.11],De("#2a52b8",1.05)),i.clay(Ue(i.m,.02,.98,0,.1)).box([-.2,0,-.03],[.2,.025,.03],De("#17181c")),i.clay(Ue(i.m,0,1.005,0,.5)).box([-.06,0,-.06],[.06,.12,.06],De("#efe7d2",1.05))},mobile(i){let t=i.gloss(),e=Kt("#17181c",1.3);for(let s=0;s<3;s++){let r=s*2.094+.3;t.tube([[Math.cos(r)*.26,0,Math.sin(r)*.26],[Math.cos(r)*.05,.6,Math.sin(r)*.05],[0,1.1,0]],.014,6,e,!0)}t.tube([[0,1.1,0],[.02,1.5,0],[-.1,1.86,.02]],.01,6,e);let n=(s,r)=>{t.tube(s,.006,5,e);for(let[o,l,c,a,h,f]of r){let u=i.clay(Ue(i.m,o,l,c,f,0,.25));u.lathe([[0,.004],[a,.004]],12,{flip:!0,c:se(h,1.05)}),u.lathe([[0,-.004],[a,-.004]],12,{c:se(h,.6)})}};n([[-.1,1.86,.02],[.12,1.92,-.1],[.3,1.8,-.22]],[[.3,1.79,-.22,.1,"#b23a24",.3]]),n([[-.1,1.86,.02],[-.24,1.8,.14],[-.32,1.62,.2]],[[-.32,1.61,.2,.075,"#e8b832",1.2]]),n([[-.24,1.8,.14],[-.1,1.66,.26],[.06,1.5,.3]],[[.06,1.49,.3,.06,"#2a52b8",2],[-.1,1.65,.26,.04,"#17181c",.8]])},camera(i){let t=i.clay();for(let s=0;s<3;s++){let r=s*2.094+Math.PI/2;Tn(t,[[Math.cos(r)*.3,0,Math.sin(r)*.3],[Math.cos(r)*.03,1.18,Math.sin(r)*.03]],.018,Rr,.9)}i.gloss().lathe([[.06,1.16],[.06,1.22]],10,{c:Kt(sn,.9)});let e=i.clay(Ue(i.m,0,1.22,0,.5));e.box([-.09,0,-.16],[.09,.26,.16],De("#23252b",1.3)),e.box([-.095,.02,-.165],[.095,.035,.165],De("#4a2f1e")),e.box([-.095,.225,-.165],[.095,.24,.165],De("#4a2f1e"));let n=i.gloss(Ue(i.m,0,1.22,0,.5,Math.PI/2));n.lathe([[.05,.16],[.05,.25],[.062,.25],[.062,.27],[.04,.27]],12,{y:0,z:-.13,c:Kt(sn)}),n.lathe([[.04,.262],[0,.262]],12,{z:-.13,c:Kt("#1c2a4a",1.2)});for(let[s,r]of[[-.09,.36],[.1,.36]])i.clay(Ue(i.m,0,1.22,0,.5,0,Math.PI/2)).lathe([[0,-.02],[.105,-.02],[.105,.02],[0,.02]],14,{x:r,y:0,z:s,c:se("#23252b",1.4)});i.gloss(Ue(i.m,0,1.22,0,.5)).tube([[.09,.12,.05],[.14,.12,.05],[.14,.06,.05]],.008,5,Kt(sn))},obelisk(i){let t=i.clay(),e=Math.PI/4;t.box([-.24,0,-.24],[.24,.14,.24],De("#c9a36a",.85)),t.lathe([[.235,.14],[.13,1.62]],4,{a0:e,a1:e+Math.PI*2,c:(n,s,r)=>se("#d8b47a",(.7+.25*s[1])*(Math.cos(r-1.2)>0?1.1:.8))}),i.gloss().lathe([[.13,1.62],[.001,1.84]],4,{a0:e,a1:e+Math.PI*2,c:Kt("#d4a93c",1.1)});for(let n=0;n<4;n++)i.flat(Ue(i.m,0,0,0,n*Math.PI/2)).box([-.02,.5+n*.07,.164-(.5+n*.07)*.05],[.02,.9+n*.05,.166-(.5+n*.07)*.05],()=>Qt(at("#8a6a3a"),.9))},goldensun(i){Zn(i.clay(),.46,.58,"#282831");let t=i.gloss(),e=1.04;t.lathe([[.1,.58],[.1,.62],[.032,.67],[.032,e]],12,{c:Kt(sn)});let n=(s,r,o)=>[Math.cos(s)*r,e+Math.sin(s)*r,o];for(let s=0;s<14;s++){let r=s*Math.PI/7,o=n(r-.15,.17,0),l=n(r+.15,.17,0),c=n(r,s%2?.3:.37,0),a=n(r,.22,.038),h=[0,0,1],f=[0,0,-1];t.tri(o,c,a,{c:Kt("#ffe48b"),face:h}),t.tri(a,c,l,{c:Kt("#b67c22"),face:h}),t.tri(o,l,c,{c:Kt("#d5a542"),face:f})}t.ball([0,e,0],.192,.192,.058,28,12,Kt("#d6a33c")),t.tube(Array.from({length:33},(s,r)=>n(r*Math.PI/16,.15,.041)),.007,6,Kt("#ffe48b"))},diamond(i){Zn(i.clay(),.49,.65,"#3b4252");let t=i.gloss();t.lathe([[.13,.65],[.145,.68],[.13,.71],[.058,.78]],16,{c:Kt("#abb5c9")});let e=["#b4e3fb","#6d9bc7","#e2f7fe","#91bade","#d3e9fe","#80c8e2","#f2fbff","#9ab8de"],n=(s,r,o)=>[Math.cos(s*Math.PI/4)*r,o,Math.sin(s*Math.PI/4)*r];for(let s=0;s<e.length;s++){let r=(s+.5)*Math.PI/4,o=[Math.cos(r),0,Math.sin(r)],l=n(s,.36,1.22),c=n(s+1,.36,1.22),a=n(s+.5,.22,1.49),h=n(s-.5,.22,1.49),f=e[s],u=e[(s+3)%e.length];t.tri([0,.78,0],l,c,{c:Kt(f,.88),face:o}),t.tri(l,c,a,{c:Kt(u),face:o}),t.tri(h,l,a,{c:Kt(f),face:o}),t.tri(h,a,[0,1.49,0],{c:Kt("#daedff",.87),face:xe})}}},zy={bench:[.84,.39],slab:[.84,.39],settee:[.9,.42],console:[.76,.3],plinths:[.75,.28],bigpalm:[.9,.9],armillary:[.78,.78],fountain:[1.45,1.45],marbleurn:[.76,.76],orrery:[.79,.79],crystalobelisk:[.85,.85]};function Yl(i,t,e,n=1,s=!0,r){let o=By[e.m];if(!o&&e.m!=="guest")return;if(s){let[a,h]=zy[e.m]||(e.m==="guest"&&e.w?[e.w/2+.12,e.out]:[.42,.42]);hn(i.geo("shade",t),0,0,.003,[[0,qn("#3b2a1c",.55)],[1,[1,1,1]]],14,a,h)}if(e.m==="guest")return d0(i,e.scale?Ue(t,0,0,0,0,0,0,e.scale):t,e.guest,r);let l=a=>h=>{let f=h||t,u=new Proxy({},{get:(d,m)=>m==="m"?f:(..._)=>{let p=i.geo(a,f),g=p[m](..._);return g===p?u:g}});return u},c={m:t,t:e.t||{},seed:n,clay:l("clay"),gloss:l("gloss"),flat:l("flat"),light:l("light")};o(c)}var Zl=(i,t,e,n=0)=>(i?i.clone():new Bt).multiply(new Bt().makeRotationY(n).setPosition(t,0,e)),Hy={runner(i,t,e,n){let s=Math.min(e-Math.abs(i),n-Math.abs(t));if(s<.05)return"c";if(s<.17)return"b";if(s<.21)return"c";let r=Math.abs(((i/.36+.5)%1+1)%1-.5),o=Math.abs(((t/.36+.5)%1+1)%1-.5);return r+o<.17?"b":"a"},kilim(i,t,e,n){if(Math.min(e-Math.abs(i),n-Math.abs(t))<.06)return"c";let r=Math.abs((i/.5%1+1)%1-.5)*2,o=Math.floor((t+n+.2*r)/.26);return["a","b","c","b","d","b","e","b"][(o%8+8)%8]},persian(i,t,e,n){let s=Math.abs(i),r=Math.abs(t),o=Math.min(e-s,n-r);if(o<.05)return"d";if(o<.3){let f=Math.abs(((i+t)/.24%1+1)%1-.5),u=Math.abs(((i-t)/.24%1+1)%1-.5);return f<.13&&u<.13?"b":"c"}if(o<.35)return"d";let l=s/(e*.62)+r/(n*.52);if(l<.3)return"b";if(l<.5)return"c";if(l<.68)return"d";if(l<.76)return"b";let c=(e-.35-s)/(e*.5)+(n-.35-r)/(n*.34);if(c<.45)return"c";if(c<.54)return"d";let a=Math.abs(((i/.3+.5)%1+1)%1-.5),h=Math.abs(((t/.3+.5)%1+1)%1-.5);return a+h<.12?"d":"a"}},Pd=(i,t)=>i.m==="guest"?[.435,1.2]:i.m==="runner"?[.62,ke((t-3.4)/2,1.2,2.7)]:[1.05,ke((t-3.6)/2,1.2,1.95)];function Ld(i,t,e,n,s,r,o,l=.004,c=.82){if(e.m==="guest")return d0(i,Ue(t||new Bt,n,l,s),e.guest);let a=Hy[e.m];if(!a)return;let h=i.geo("rug",t),f=.04,u={};for(let _ of Object.keys(e.t||{}))u[_]=Qt(at(e.t[_]),c);let d=Math.round(2*r/f),m=Math.round(2*o/f);for(let _=0;_<m;_++){let p=-o+_*f,g=p+f/2,y=0,S=a(-r+f/2,g,r,o);for(let v=1;v<=d;v++){let w=v<d?a(-r+(v+.5)*f,g,r,o):null;if(w===S)continue;let b=-r+y*f,x=-r+v*f;h.quad([n+b,l,s+p+f],[n+x,l,s+p+f],[n+x,l,s+p],[n+b,l,s+p],{c:u[S]||[1,1,1],face:xe}),y=v,S=w}}for(let _ of[-1,1])h.quad([n-r,l-.001,s+_*o+(_>0?.07:0)],[n+r,l-.001,s+_*o+(_>0?.07:0)],[n+r,l-.001,s+_*o-(_<0?.07:0)],[n-r,l-.001,s+_*o-(_<0?.07:0)],{c:Qt(at("#e6d8b8"),.7),face:xe})}var Nd=.8,zo=.05,Hs={hw:1.1,end:1.5,up:.2},Dd=at("#3b2a1c"),Mi={w:.4,h:.4*128/384,y:1.22,gap:.14},Gy=ft.titleW*480/640,Jl=(i,t,e)=>i.map((n,s)=>Qt(at(n),t[s]*e)),Vy=[{bucket:"clay",profile:[[0,.012],[0,.03],[.012,.034],[.048,.034],[.06,.028],[.06,0]],cols:Jl(["#2b241f","#2b241f","#2b241f","#2b241f","#2b241f"],[.7,1.2,1,.9,.6],On)},{bucket:"clay",profile:[[0,.012],[0,.026],[.014,.04],[.036,.046],[.07,.04],[.084,.03],[.092,.022],[.092,0]],cols:Jl(["#5a3a20","#7d5230","#6b4426","#7d5230","#6b4426","#5a3a20","#5a3a20"],[.6,1.12,1,1.05,.92,.8,.6],On)},{bucket:"gloss",profile:[[0,.012],[0,.024],[.012,.034],[.03,.03],[.045,.05],[.075,.058],[.095,.046],[.105,.03],[.105,0]],cols:Jl(["#aeb3bb","#e3e5e8","#aeb3bb","#c9ccd2","#e3e5e8","#c9ccd2","#aeb3bb","#aeb3bb"],[.6,1.1,.8,1,1.08,.95,.85,.6],Ze)},{bucket:"gloss",profile:[[0,.012],[0,.03],[.016,.044],[.034,.038],[.05,.066],[.082,.078],[.104,.066],[.118,.046],[.128,.03],[.128,0]],cols:Jl(["#b8872a","#f0c95a","#b8872a","#d9a938","#f0c95a","#d9a938","#d9a938","#b8872a","#b8872a"],[.6,1.1,.78,1,1.1,1,.9,.8,.6],Ze)}];function g0(i,t,e,n,s,r,o=5){let[l,c,a,h]=e,[f,u,d,m]=n,_=[[a,h,d,m],[l,h,f,m],[l,c,f,u],[a,c,d,u]],p=s.map(([g,y])=>{let S=[];return _.forEach(([v,w,b,x],M)=>{for(let T=0;T<=o;T++){let E=(M+T/o)*Math.PI/2,L=v+Math.cos(E)*g*b,C=w+Math.sin(E)*g*x;S.push({p:[L,C,t],c:r(y,ke((C-c)/(h-c),0,1))})}}),S.push(S[0]),S});i.net(p,{face:[0,0,1]})}function kd(i,t,e,n,s,r){let o=(h,f)=>[h,t,-f],l=[0,-1,0],c=[s,s,r,r],a=(...h)=>i.quad(...h,{c,face:l,uv:h.map(([f,,u])=>[f/Pe,-u/Pe])});a(o(e[0],e[1]),o(e[2],e[1]),o(n[2],n[1]),o(n[0],n[1])),a(o(e[2],e[1]),o(e[2],e[3]),o(n[2],n[3]),o(n[2],n[1])),a(o(e[2],e[3]),o(e[0],e[3]),o(n[0],n[3]),o(n[2],n[3])),a(o(e[0],e[3]),o(e[0],e[1]),o(n[0],n[1]),o(n[0],n[3]))}function Wy(i,t,e,n,s){let r=(_,p)=>[_,t,-p],o=[0,-1,0],[l,c,a,h]=e,[f,u,d,m]=n;for(let[_,p,g,y]of[[l,c,f,h],[d,c,a,h],[f,c,d,u],[f,m,d,h]]){let S=Math.max(1,Math.round((g-_)/.72)),v=Math.max(1,Math.round((y-p)/.72));i.quad(r(_,p),r(g,p),r(g,y),r(_,y),{c:s,face:o,uv:[[0,0],[S,0],[S,v],[0,v]]})}}function Xy(i,[t,e,n,s],r,o){let l=[0];if(o!=="E"){let h=r.items.filter(f=>f.wall===o).map(f=>{let u=f.d?Mi.gap+Mi.w:0;return[f.along-f.ow/2-(o==="R"?u:0),f.along+f.ow/2+(o==="L"?u:0)]});o==="R"&&h.push([r.title.along-r.title.w/2,r.title.along+r.title.w/2]),h.sort((f,u)=>f[0]-u[0]);for(let f=1;f<h.length;f++)l.push((h[f-1][1]+h[f][0])/2)}l.push(n);let c=[[0,0],[.016,.016],[.026,.018],[.035,.011],[.052,.028],[.08,.028],[.096,0]],a=["#391d13","#b97443","#4b2415","#96512c","#63321e","#361d14"].map(at);for(let h=1;h<l.length;h++){let f=(l[h-1]+l[h])/2,u=l[h]-l[h-1]-.32,d=(m,_)=>i.frame([t[0]+f*e[0],(m+_)/2,t[2]+f*e[2]],e,xe,s,u,_-m,c,p=>a[p]);d(.29,.38),d(.59,ft.rail-.22)}}function Ud(i,t,e,n){let{r0:s}=i,{r1:r,L:o,hw:l,psi:c}=t,a=Gl(c),h=Ar[t.fin],f=h?t.fin:"wall",u=at(h?.color||t.color),d=(I,R)=>h?[I/h.w,R/h.h]:[I/Pe,R/Pe],m=h&&f!=="marble"?1.1:1,_=I=>Ki([[0,.52],[.5,.7],[1.4,.93],[2.2,1],[3.6,.96],[ft.rail,.84]],I),p=(I,R)=>1-.16*te(1-Math.min(I,R-I)/.9),g=t.fin==="limewash",y=g?ii(0,ft.rail,.24):[0,.5,1.4,2.2,3.6,ft.rail],S={L:[[-l,0,-s],[0,0,-1],o,[1,0,0]],R:[[l,0,-s],[0,0,-1],o,[-1,0,0]],E:[[-l,0,-r],[1,0,0],2*l,[0,0,1]],D:[[-l,0,-s],[1,0,0],2*l,[0,0,-1]]};for(let I of["L","R","E"]){let[R,z,O,V]=S[I],tt=(W,Q)=>{let ht=_(Q)*p(W,O);if(!g)return pt(u,ht*m);let ct=.5+.22*Math.sin(W*2.8+Math.sin(Q*3.7))+.18*Math.sin(Q*5.1-W*1.2)+.09*Math.sin(W*7.7+Q*8.3);return pt(kn(u,Jt.trim,ct*.16),ht*(.87+ct*.19))};e.geo(f,a).grid(R,z,xe,ii(0,O,g?.24:1),y,(W,Q)=>({c:tt(W,Q),uv:d(W,Q)}),V)}Os(e.geo(f,a),{d:s,uv:d,x0:-l,x1:l,y1:ft.rail,face:-1,col:(I,R)=>pt(u,_(R)*p(I+l,2*l)*.94*m)}),Bs(e.geo("wall",a),{d:s,w:.2,proud:.035,face:-1,col:(I,R)=>pt(Jt.trim,.8+.1*te(R/4.4))});let v=(I,R,z,O)=>Fn(e.geo("flat",a),I,R,z,O,0,.14,.02,pt(Dd,.9),pt(Dd,1.25));for(let I of["L","R","E"])v(S[I][0],S[I][1],S[I][2],S[I][3]);if(v([-l,0,-s],[1,0,0],l-zt-.2,[0,0,-1]),v([zt+.2,0,-s],[1,0,0],l-zt-.2,[0,0,-1]),h){let I=e.geo("flat",a),R=at("#c59b58"),z=at("#f3d595");for(let O of["L","R","E"]){let[V,tt,W,Q]=S[O];f==="walnut"&&Xy(I,S[O],t,O),Fn(I,V,tt,W,Q,ft.rail-.065,ft.rail-.035,.025,R,z),Fn(I,V,tt,W,Q,.14,.16,.02,pt(R,.8),R)}}else if(t.fin==="panel"){let I=at("#e6d8b8"),R=ft.dado;for(let z of["L","R","E"]){let[O,V,tt,W]=S[z],Q=e.geo("flat",a);Fn(Q,O,V,tt,W,.14,R,.012,pt(I,.72),pt(I,.86)),Fn(Q,O,V,tt,W,R,R+.05,.03,pt(I,.8),pt(I,.98));let ht=Math.max(1,Math.round(tt/.95)),ct=tt/ht;for(let $=0;$<ht;$++)Fn(Q,[O[0]+V[0]*($*ct+.09),0,O[2]+V[2]*($*ct+.09)],V,ct-.18,W,.25,R-.1,.024,pt(I,.8),pt(I,.95))}}else if(t.fin==="stripe"){let I=[.74,.74,.74],R=.16;for(let z of["L","R","E"]){let[O,V,tt,W]=S[z],Q=e.geo("shade",a),ht=Math.max(1,Math.round(tt/(R*2))),ct=tt/ht;for(let $=0;$<ht;$++){let yt=$*ct+ct*.25,At=yt+ct*.5,_t=(re,$t)=>[O[0]+V[0]*re+W[0]*.003,$t,O[2]+V[2]*re+W[2]*.003];Q.quad(_t(yt,.14),_t(At,.14),_t(At,ft.rail),_t(yt,ft.rail),{c:I,face:W})}}}else if(t.fin==="tile"){let R=ft.dado,z=4,O=(R-.14)/z,V=.011,tt=pt(kn(u,Jt.trim,.38),.78);for(let W of["L","R","E"]){let[Q,ht,ct,$]=S[W],yt=e.geo("gloss",a);Fn(e.geo("flat",a),Q,ht,ct,$,.14,R,.005,tt,tt);let At=Math.max(1,Math.round(ct/.32)),_t=ct/At,re=($t,ie)=>[Q[0]+ht[0]*$t+$[0]*.012,ie,Q[2]+ht[2]*$t+$[2]*.012];for(let $t=0;$t<z;$t++){let ie=.14+$t*O+V,Re=ie+O-2*V;for(let Ce=0;Ce<At;Ce++){let ze=Ce*_t+V,st=ze+_t-2*V,oe=.85+.08*Math.sin(Ce*2.7+$t*3.1),Gt=pt(u,oe),Xt=kn(Gt,Jt.trim,.2);yt.quad(re(ze,ie),re(st,ie),re(st,Re),re(ze,Re),{c:[Gt,Gt,Xt,Xt].map(ae=>Qt(ae,Ze)),face:$})}}Fn(yt,Q,ht,ct,$,R,R+.04,.022,Qt(pt(u,.74),Ze),Qt(kn(u,Jt.trim,.28),Ze))}}let w=t.ceiling==="plaster"?at("#ffe6b7"):t.ceiling==="night"?at("#293d63"):Jt.trim,b=[[0,ft.rail,.55],[zo,ft.rail,.55],[zo,ft.rail,.93],[zo,ft.rail+.1,.96]];for(let I=0;I<=7;I++){let R=I/7*Math.PI/2;b.push([zo+Nd*(1-Math.cos(R)),ft.rail+.1+(ft.galH-ft.rail-.1)*Math.sin(R),.9+.06*Math.sin(R*2)-.06*te(I/7)])}for(let I of["L","R","E","D"]){let[R,z,O,V]=S[I],tt=b.map(([W,Q,ht])=>[W,O-W].map(ct=>({p:[R[0]+z[0]*ct+V[0]*W,Q,R[2]+z[2]*ct+V[2]*W],c:pt(Q>ft.rail?w:Jt.trim,ht)})));e.geo("flat",a).net(tt,{face:[0,-1,0]})}let x=zo+Nd,M=[-(l-x),s+x,l-x,r-x],T=[-Hs.hw,s+Hs.end,Hs.hw,r-Hs.end],E=ft.galH,L=ft.galH+Hs.up;if(kd(e.geo(t.ceiling==="plaster"?"wall":"flat",a),E,M,T,pt(w,.84),pt(w,.97)),t.ceiling==="gilt"){Wy(e.geo("dome",a),E-.008,M,T,at("#e7d8af"));let I=T.map((z,O)=>z+(O<2?-.045:.045)),R=at("#c6a05a");kd(e.geo("flat",a),E-.016,I,T,pt(R,.82),pt(R,1.03))}{let I=e.geo("flat",a),R=[pt(Jt.warm,.9),pt(Jt.warm,.9),pt(Jt.warm,1),pt(Jt.warm,1)],z=(V,tt,W)=>[V,W,-tt];I.quad(z(T[0],T[1],E),z(T[0],T[3],E),z(T[0],T[3],L),z(T[0],T[1],L),{c:R,face:[1,0,0]}),I.quad(z(T[2],T[1],E),z(T[2],T[3],E),z(T[2],T[3],L),z(T[2],T[1],L),{c:R,face:[-1,0,0]}),I.quad(z(T[0],T[1],E),z(T[2],T[1],E),z(T[2],T[1],L),z(T[0],T[1],L),{c:R,face:[0,0,-1]}),I.quad(z(T[0],T[3],E),z(T[2],T[3],E),z(T[2],T[3],L),z(T[0],T[3],L),{c:R,face:[0,0,1]});let O=Math.max(2,Math.round((T[3]-T[1])/Hs.hw));e.geo("glow",a).quad(z(T[0],T[1],L),z(T[2],T[1],L),z(T[2],T[3],L),z(T[0],T[3],L),{uv:[[0,0],[2,0],[2,O],[0,O]],c:Jt.white,face:[0,-1,0]})}let C=I=>Ki([[0,1],[1.4,.97],[1.9,.9],[l,.74]],Math.abs(I)),B=I=>1-.2*te(1-Math.min(I-s,r-I)/1),A=[-l,-1.9,-zt,0,zt,1.9,l];if(t.floor==="stone")e.geo("stone",a).net(ii(s,r,1.2).map(I=>A.map(R=>({p:[R,0,-I],uv:[R/Tr,I/Tr],c:pt(Jt.white,C(R)*B(I)*.98)}))),{face:xe});else if(t.floor==="check"){let R=2*l/6,z=e.geo("stone",a),O=Math.max(1,Math.round(o/R)),V=o/O;for(let tt=0;tt<O;tt++)for(let W=0;W<6;W++){let Q=-l+W*R,ht=s+tt*V,ct=(W+tt)%2?.42:1.04,$=(yt,At)=>({p:[yt,0,-At],uv:[yt/Tr*.5,At/Tr*.5],c:pt(Jt.white,C(yt)*B(At)*ct)});z.net([[$(Q,ht),$(Q+R,ht)],[$(Q,ht+V),$(Q+R,ht+V)]],{face:xe})}}else{let{material:I,uv:R,tone:z}=Hl(t.floor),O=ii(s,r,1.2).map(V=>A.map(tt=>({p:[tt,0,-V],uv:R(tt,I==="oak"?V:V-s),c:pt(z,C(tt)*B(V))})));e.geo(I,a).net(O,{face:xe})}{let I=e.geo("shade",a),R=qn("#3b2a1c",.7),z=.002;I.quad([-zt,z,-(s-.05)],[zt,z,-(s-.05)],[zt,z,-(s+.05)],[-zt,z,-(s+.05)],{c:R,face:xe})}let U=Sd(e,t,a,Hs,u);for(let I of t.items)Zy(e,I,U,n);let P=i.fx&&i.fx.room===t.id&&n.fx?i.fx.slot:null,D=I=>n.fx&&(i.deco===t.id||P===I)?n.fx(I):e;for(let I of t.pieces||[])Yl(D(I.slot),Zl(a,I.lx,-I.d,I.ry),I.p,I.seed,!0,n.giftLabels);if(t.rug){let[I,R]=Pd(t.rug,o);Ld(D("rug"),a,t.rug,0,-(s+o/2),I,R)}{let I=t.x,R=t.title,z=Vh(R.yaw),O=[Math.sin(R.yaw),0,Math.cos(R.yaw)],V=.2126*U[0]+.7152*U[1]+.0722*U[2],tt=I.first?["Every great artist started somewhere"]:[I.who&&I.who!==(I.long||I.name)?I.who:null,I.when],[W,Q,ht,ct]=n.sheets.title.add(cd(I.long||I.name,tt,"#ffffff",t.font)),$=V>.24?Jt.navy:Jt.parch,yt=R.w,At=Gy,_t=(re,$t)=>[R.pos[0]+z[0]*re+O[0]*.004,R.pos[1]+$t,R.pos[2]+z[2]*re+O[2]*.004];e.geo("title").quad(_t(-yt/2,-At/2),_t(yt/2,-At/2),_t(yt/2,At/2),_t(-yt/2,At/2),{uv:[[W,Q],[ht,Q],[ht,ct],[W,ct]],c:$,face:O})}}var x0=i=>new Bt().makeBasis(new J(...i.right),new J(0,1,0),new J(...i.nrm)).setPosition(i.pos[0],i.pos[1],i.pos[2]),qy=[1,0,0],Kl=[0,0,1],Yy=[0,0,0];function Zy(i,t,e,n){let s=x0(t),r=Math.max(0,t.stars),o=Vy[r],l=!!t.d,c=t.w/2,a=t.h/2,h=t.ow/2,f=t.oh/2,u=o.profile[0][1];if(i.geo(o.bucket,s).frame(Yy,qy,xe,Kl,t.w,t.h,o.profile,T=>o.cols[T]),l){let[T,E,L,C]=n.atlas.rects[t.src],B=pt(Jt.white,.93),A=Jt.white;i.geo("paint",s).quad([-c,-a,u],[c,-a,u],[c,a,u],[-c,a,u],{uv:[[T,1-C],[L,1-C],[L,1-E],[T,1-E]],c:[B,B,A,A],face:Kl})}else{let T=pt(e,.6),E=pt(e,.46);i.geo("wall",s).quad([-c,-a,u],[c,-a,u],[c,a,u],[-c,a,u],{uv:[[0,0],[t.w/Pe,0],[t.w/Pe,t.h/Pe],[0,t.h/Pe]],c:[T,T,E,E],face:Kl})}if(t.wing.mood==="dramatic"&&Td(i,s,t),t.wing.fixture==="spots")Ed(i,s,t);else{let T=f,E=ke(t.w*.5,.3,.9),L=T+.13,C=.2,B=Qt(Jt.brass,Ze*(l?1:.4)),A=i.geo("gloss",s);if(A.ball([0,T+.2,.004],.032,.032,.01,10,4,B),A.tube([[0,T+.2,.006],[0,T+.238,.09],[0,T+.215,.165],[0,L+.012,C]],.009,6,B),A.tube([[-E/2,L,C],[E/2,L,C]],.021,8,B,!0),l){let U=Qt(Jt.warm,1);i.geo("flat",s).quad([-E/2+.02,L-.0215,C-.014],[E/2-.02,L-.0215,C-.014],[E/2-.02,L-.0215,C+.014],[-E/2+.02,L-.0215,C+.014],{c:U,face:[0,-1,0]})}}if(l){let T=t.wing.fixture==="spots"?.24:1;g0(i.geo("light",s),.004,[-h,-f,h,f],[.6,.85,.6,.34],[[0,1],[.3,.6],[.62,.24],[1,0]],(E,L)=>{let C=T*E*(.2+.3*L);return Ae(C,C*.92,C*.72)})}if(g0(i.geo("shade",s),.003,[-h,-f,h,f],[.035,.12,.035,0],[[0,1],[.45,.5],[1,0]],T=>Ae(1-.42*T)),!l){t.label=null;return}let d=t.p,m=d.by?"Inspired by "+d.by:"Painted by you",[_,p,g,y]=n.sheets.label.add(ld(d.name,m,t.wing&&t.wing.font)),S=t.wall==="E"?ft.galW/2-.3:1/0,v=Math.min(h+Mi.gap+Mi.w/2,S-Mi.w/2),w=Mi.y-t.cy,b=Mi.w/2,x=Mi.h/2;t.label={x:v,y:w};let M=pt(Jt.white,l?.98:.8);i.geo("label",s).quad([v-b,w-x,.006],[v+b,w-x,.006],[v+b,w+x,.006],[v-b,w+x,.006],{uv:[[_,p],[g,p],[g,y],[_,y]],c:M,face:Kl}),g0(i.geo("shade",s),.003,[v-b,w-x,v+b,w+x],[.012,.03,.012,0],[[0,1],[1,0]],T=>Ae(1-.38*T),3)}var y0=.4,Jy=.44,Ky=.1;function $l(...i){let t=[];if(i.slice(1).forEach((e,n)=>{let s=i[n],r=Math.max(1,Math.round(Math.hypot(e.x-s.x,e.z-s.z)/Ky));for(let o=n?1:0;o<=r;o++)t.push({x:Un(s.x,e.x,o/r),z:Un(s.z,e.z,o/r)})}),i.length>2)for(let e=0;e<14;e++)t=t.map((n,s)=>s&&s<t.length-1?{x:(t[s-1].x+n.x*2+t[s+1].x)/4,z:(t[s-1].z+n.z*2+t[s+1].z)/4}:n);return t}var Ir=class{constructor(t,e){this.path=t,this.far=[0];for(let n=1;n<t.length;n++)this.far.push(this.far[n-1]+Math.hypot(t[n].x-t[n-1].x,t[n].z-t[n-1].z));this.length=this.far[this.far.length-1],this.speed=Math.min(e,this.length/y0*.6),this.time=this.length/this.speed+y0,this.steps=Math.max(1,Math.round(this.length/Jy)),this.t=-.45,this.flow=1,this.held=0,this.pace=this.phase=0,this.place(0)}place(t){let{path:e,far:n}=this,s=this.i||1;for(;s<e.length-1&&n[s]<t;)s++;this.i=s;let r=ke((t-n[s-1])/(n[s]-n[s-1]||1),0,1),o=e[s-1],l=e[s];this.x=Un(o.x,l.x,r),this.z=Un(o.z,l.z,r);let c=e[Math.min(e.length-1,s+2)],a=e[Math.max(0,s-1)];this.yaw=Math.atan2(a.x-c.x,a.z-c.z)}step(t,e){this.flow=ke(this.flow+(e?-t:t)/.25,0,1),this.held=e?this.held+t:0;let n=this.t=Math.min(this.time,this.t+t*this.flow),s=y0,r=this.time-n,o=this.speed*(n<0?0:n<s?n*n/(2*s):r<s?this.time-s-r*r/(2*s):n-s/2);this.place(o),this.pace=ke(Math.min(n,r)/s,0,1)*this.flow,this.phase=ke(o/this.length,0,1)*this.steps*Math.PI,this.done=r<=0}},Pr=class{constructor(t,e){this.want=new Float32Array(t),this.soft=this.want.slice(),this.now=this.want.slice(),this.facing=e,this.rate=0}turn(t,e){let n=ke((de(t-this.facing)*5-this.rate)*Math.min(1,e*8),-14*e,14*e);this.rate=ke(this.rate+n,-3,3),this.facing=de(this.facing+this.rate*e)}ease(t){let{want:e,soft:n,now:s}=this,r=1-Math.exp(-t*13);for(let o=0;o<s.length;o++)n[o]+=(e[o]-n[o])*r,s[o]+=(n[o]-s[o])*r}},jl=(i,t,e=[])=>i.every(({x:n,z:s})=>t(n,s)&&e.every(r=>r.path.every(o=>Math.hypot(o.x-n,o.z-s)>.62)));var{sin:fn,abs:Fd,max:nc,hypot:ji,PI:Bd}=Math,$y=1/30,jy=.86,zd=.94,Ni={lean:0,twist:1,tilt:2,nod:3,glance:4,cock:5,armL:6,armR:7,legL:8,legR:9,sway:10},_0=["snob","grump","gush"],Ql=new Bt,Lr=new Bt,ys=new Bt,v0=new Bt,Qy=new Bt,t_=new cn,tc=(i,t,e,n,s)=>i.makeRotationFromEuler(t_.set(t,e,n)).setPosition(0,s,0).multiply(Qy.makeTranslation(0,-s,0));function ec(i,t,e,n,s){let r=i.clay.position.array,o=i.clay.normal.array,{pos:l,norm:c}=i,a=i.bounds[0]*3,h=n.elements,f=s?.elements,u=zd*i.sc-.1,d=1/(.24*i.sc),[m,_,p,,g,y,S,,v,w,b,,x,M,T]=h;for(let E=t*3;E<e*3;E+=3){let L=E-a,C=l[L],B=l[L+1],A=l[L+2],U=c[L],P=c[L+1],D=c[L+2];if(f){let I=te((B-u)*d),R=1-I;m=h[0]*R+f[0]*I,_=h[1]*R+f[1]*I,p=h[2]*R+f[2]*I,g=h[4]*R+f[4]*I,y=h[5]*R+f[5]*I,S=h[6]*R+f[6]*I,v=h[8]*R+f[8]*I,w=h[9]*R+f[9]*I,b=h[10]*R+f[10]*I,x=h[12]*R+f[12]*I,M=h[13]*R+f[13]*I,T=h[14]*R+f[14]*I}r[E]=m*C+g*B+v*A+x,r[E+1]=_*C+y*B+w*A+M,r[E+2]=p*C+S*B+b*A+T,o[E]=m*U+g*P+v*D,o[E+1]=_*U+y*P+w*D,o[E+2]=p*U+S*P+b*D}}function Hd(i){let{who:t,sc:e,bounds:n,clay:s,shade:r,body:o}=i,l=o.now,c=fn(i.time*Bd*2/i.breath),a=jy*e,h=l[Ni.sway];Ql.makeRotationY(o.facing).setPosition(t.x,0,t.z),Lr.identity(),Lr.elements[4]=h/a,Lr.premultiply(Ql),tc(ys,l[Ni.lean]+.009*c,l[Ni.twist],l[Ni.tilt],zd*e),ys.elements[12]+=h,ys.elements[13]+=.004*c,ys.premultiply(Ql);let f=.012*(i.walk?Fd(fn(i.walk.phase))*i.walk.pace:0);Lr.elements[13]+=f,ys.elements[13]+=f,ec(i,n[0],n[1],Lr,ys);for(let m=0;m<2;m++){let _=m?1:-1;ec(i,n[1+m],n[2+m],tc(v0,l[Ni.legL+m],0,0,a).premultiply(Lr)),ec(i,n[3+m],n[4+m],tc(v0,l[Ni.armL+m],0,.011*c*_,1.338*e).premultiply(ys))}ec(i,n[5],n[6],tc(v0,l[Ni.nod],l[Ni.glance],l[Ni.cock],1.49*e).premultiply(ys));let u=r.position.array,d=Ql.elements;for(let m=0,_=i.shadowAt*3;m<i.shadow.length;m+=3){let p=i.shadow[m],g=i.shadow[m+2];u[_+m]=d[0]*p+d[8]*g+d[12],u[_+m+1]=i.shadow[m+1],u[_+m+2]=d[2]*p+d[10]*g+d[14]}for(let[m,_,p]of[[s.position,n[0],n[6]],[s.normal,n[0],n[6]],[r.position,i.shadowAt,i.shadowEnd]])m.addUpdateRange(_*3,(p-_)*3),m.needsUpdate=!0}function Gd(i,t){if(!i.actors)return[];let e=r=>t.find(o=>o.userData.bucket===r).geometry,n=e("clay").attributes,s=e("shade").attributes;for(let r of i.actors){let{yaw:o,seed:l}=r.who,c=wn(l),a=r.bounds[0]*3,h=r.bounds[6]*3;Object.assign(r,{clay:n,shade:s,zone:i.name,area:i.area,yaw:o,rand:c,pos:r.pos||n.position.array.slice(a,h),norm:r.norm||n.normal.array.slice(a,h),shadow:s.position.array.slice(r.shadowAt*3,r.shadowEnd*3),body:new Pr(11,o),walk:null,time:c()*9,breath:3.2+c()*1.4,look:{until:0,x:0,y:0,cock:0},lean:{until:0,x:0},habit:null}),r.habitAt=r.time+c()*4,r.roamAt=r.time+1.5+c()*9,Hd(r)}for(let r of[n.position,n.normal,s.position])r.clearUpdateRanges();for(let r of[e("clay"),e("shade")]){r.computeBoundingBox();let{wing:o}=i.actors[0].who,{R:l}=i.area,c=o?[o.r0,o.r1].map(a=>Lt(o.psi,0,0,a)):[[-l,0,-l],[l,0,l]];for(let[a,,h]of c)r.boundingBox.expandByPoint(new J(a,1,h));r.boundingBox.expandByScalar(1.7),r.boundingBox.getBoundingSphere(r.boundingSphere)}return i.actors}var Vd={peer:{for:3.6,do:(i,t,e)=>{i("lean",-.2*t),i("nod",-.05*t),i("glance",.16*t*fn(e*1.6))}},ponder:{for:3.2,do:(i,t,e,n)=>{i("cock",.2*t*n),i("glance",.12*t*n),i("lean",.04*t)}},point:{for:2.8,arms:!0,do:(i,t,e,n)=>{i(n>0?"armR":"armL",(1.12+.07*fn(e*5))*t),i("twist",.12*t*n),i("nod",.06*t),i("glance",-.3*t*n*te((e-1.1)/.4))}},nod:{for:2.2,do:(i,t,e)=>{i("nod",-.11*t*nc(0,fn(e*6)))}},gaze:{for:4.4,do:(i,t,e,n)=>{i("nod",.2*t),i("glance",.75*t*fn(e*1.35)*n),i("twist",.24*t*fn(e*1.35)*n)}},stretch:{for:2.6,arms:!0,do:(i,t,e)=>{i("lean",.07*t),i("nod",.08*t),i("armL",-.32*t),i("armR",-.32*t),i("tilt",.04*t*fn(e*3))}},rock:{for:3.4,do:(i,t,e)=>{i("sway",.018*t*fn(e*3.4)),i("tilt",-.04*t*fn(e*3.4)),i("cock",.07*t*fn(e*3.4))}}},Od=Object.keys(Vd),e_=({who:i,yaw:t})=>i.item?Ve(i.x,i.z,i.tx??i.item.pos[0],i.tz??i.item.pos[2]):t;function n_(i,t,e){let{who:n,area:s,rand:r}=i,{wing:o}=n;for(let l=0;l<14;l++){let c,a,h;if(o){let u=o.items.filter(g=>g.d&&(g===n.item||g.people.length<3));if(a=l<9&&u.length>1?u[Math.floor(r()*u.length)]:n.item,!a)return;let d=r()<.5?-1:1,m=d*(a.ow/2+.3+r()*.35),_=.9+r()*1.1;if(c={x:a.pos[0]+a.right[0]*m+a.nrm[0]*_,z:a.pos[2]+a.right[2]*m+a.nrm[2]*_,tx:a.pos[0]+a.right[0]*d*a.w*.12,tz:a.pos[2]+a.right[2]*d*a.w*.12},!o.visitorSpace(c.x,c.z,n))continue;let p=g=>{let[,y]=Be(o.psi,g.x,g.z),[S,,v]=Lt(o.psi,0,0,y);return{x:S,z:v}};h=[[n,c],[n,p(n),p(c),c]]}else{let u=Math.atan2(n.x,n.z)+(r()-.5)*1.5,d=nc(s.block+.4,s.R*(.5+r()*.3));if(c={x:d*fn(u),z:d*Math.cos(u)},s.hallPeople.some(m=>m!==n&&ji((m.to||m).x-c.x,(m.to||m).z-c.z)<.85))continue;h=[[n,c]]}if(ji(c.x-n.x,c.z-n.z)<.6||!t(c.x,c.z,1.05))continue;let f=(u,d)=>{if(!t(u,d,.95))return!1;if(o)return o.visitorWay(u,d,n);let m=ji(u,d);return m>s.block+.25&&m<s.R-.7&&!(s.book&&ji(u-s.book.x,d-s.book.z)<s.book.r+.4)&&s.hallPeople.every(_=>_===n||ji(_.x-u,_.z-d)>.7)};for(let u of h){let d=$l(...u);if(jl(d,f,e)){i.walk=new Ir(d,.62+r()*.2),i.habit=null,n.to=c,o?(n.item.people.splice(n.item.people.indexOf(n),1),a.people.push(n),Object.assign(n,{item:a,tx:c.tx,tz:c.tz})):i.yaw=r()<.5?Ve(c.x,c.z,0,0):i.yaw;return}}}}var ic=class{actors=[];elapsed=0;update(t,e,n=null,{visiting:s=null,going:r=null}={}){if(this.elapsed+=Math.min(e,.1),this.elapsed<$y-.002)return;e=this.elapsed,this.elapsed=0;let{eye:o,plan:l,guest:c}=t;if(!o||!l||l.deco)return;let a=Math.atan(Math.tan(t.camera.fov*Bd/360)*t.camera.aspect),h=({x:m,z:_})=>{let p=ji(m-o.x,_-o.z);return p<14&&(p<1||Fd(de(Ve(o.x,o.z,m,_)-o.yaw))<a+.5/p)&&ks(l,[o.x,o.z],[m,_])>0},f=this.actors.filter(m=>m.area===l&&t.zoneOn.get(m.zone)),u=m=>[...f,...c?.wing.id===m?[c.motion]:[]].filter(_=>(_.zone||c?.wing.id)===m&&_.walk).map(_=>_.walk),d=(m,_,p)=>ji(o.x-m,o.z-_)>p&&(!r||ji(r.x-m,r.z-_)>p);for(let m of f)h(m.who)&&(this.live(m,e,{eye:o,speaker:n,away:d,walks:()=>u(m.zone)}),Hd(m),t.dirty=!0);c?.motion&&l.wings.includes(c.wing)&&t.zoneOn.get(c.wing.id)&&h(c)&&(c.motion.update(e,{eye:o,talking:s===c,still:!!r||s===c,walks:u(c.wing.id)}),t.dirty=!0)}live(t,e,{eye:n,speaker:s,away:r,walks:o}){let{who:l,body:c,rand:a}=t,{want:h}=c,f=t.time+=e,u=(_,p)=>{h[Ni[_]]+=p};h.fill(0);let d=l===s,m=t.walk;if(m&&!(d&&m.pace===0)){m.step(e,d||ji(n.x-m.x,n.z-m.z)<.95),l.x=m.x,l.z=m.z;let _=fn(m.phase)*m.pace;u("legL",.27*_),u("legR",-.27*_),_0.includes(t.kind)||(u("armL",-.2*_),u("armR",.2*_)),u("twist",.05*_),u("lean",-.02*m.pace),c.turn(m.yaw,e),(m.done||m.held>2.5)&&(t.walk=l.to=null,t.roamAt=f+(m.done?5+a()*12:1.5))}else{let _=s&&s!==l&&s.item&&s.item===l.item&&!m,p=e_(t);d?p=Ve(l.x,l.z,n.x,n.z):_&&(p+=.7*de(Ve(l.x,l.z,s.x,s.z)-p)),c.turn(p,e);let{look:g,lean:y}=t;f>g.until&&(g.until=f+1.4+a()*3,g.x=(a()-.5)*.24,g.y=(a()-.5)*(a()<.3?1.3:.5),g.cock=(a()-.5)*.12);let S=d||_?.25:1;if(u("nod",g.x*S),u("glance",g.y*S),u("cock",g.cock),u("twist",g.y*.22*S),f>y.until&&(y.until=f+3+a()*5,y.x=y.x>0?-.026:.026),u("sway",y.x),u("tilt",-y.x*1.4),d){t.said=(t.said||0)+e;let v=te(t.said/.4)*(.35+.65*nc(0,fn(t.said*1.3+.6)));u("nod",-.07*v*fn(t.said*5)),_0.includes(t.kind)||(u("armL",v*(.3+.14*fn(t.said*4.4))),t.kind!=="nan"&&u("armR",v*(.22+.14*fn(t.said*4.4+1))))}else{t.said=0;let v=t.habit;if(_)u("nod",-.05*nc(0,fn(f*3)));else if(v){let w=f-v.start;v.do(u,te(w/.5)*te((v.for-w)/.5),w,v.side),w>v.for&&(t.habit=null,t.habitAt=f+1.5+a()*4.5)}else if(f>t.habitAt){let w=Od[Math.floor(a()*Od.length)],b=Vd[w];b.arms&&_0.includes(t.kind)||!l.item&&(w==="peer"||w==="point")?t.habitAt=f+.3:t.habit={...b,start:f,side:t.kind!=="nan"&&a()<.5?1:-1}}else!s&&f>t.roamAt&&(t.roamAt=f+2+a()*3,n_(t,r,o()))}}c.ease(e)}};var Wd={snob:{bad:["Derivative. Of what, I couldn't tell you.","I see what they were going for. I just wish they'd gone.","Ah. A brave place to stop.","The brushwork is... present.","One senses the painter was rushed. Or hungry.","It's giving community centre.","I've seen more tension in a bath towel.","A first draft, hung with enormous confidence.","{by} would be... interested. Let's say interested.","They called it {name}. Ambitious.","I see the influence of a deadline."],ok:["Competent. Which is, of course, the enemy of great.","There's something here. I'd like to speak to it alone.","Nearly. The colors almost know what they want.","Fine. I'll allow it on the wall.","A quiet confidence. I respect that, quietly.","Silver. Yes. That feels about right.","{by} would nod at this. Not smile. Nod.","One more drop and I might have applauded."],great:["Ah. Now this is a conversation.","The color. The restraint. I may need to sit down.","This is the one people will lie about having seen first.","I came for the room. I'm staying for this.","Luminous. I don't use that word lightly. I use it often, but not lightly.","Whoever mixed this understands grief. Or at least green.","I'd write about this, but words would cheapen it. I'll write about it anyway.","They call it {name}. I call it a turning point.","Frankly, {by} should be nervous.","I took my glasses off. Still exquisite."],low:["A room full of earnest attempts. How brave of everyone.","I've seen better curation in a dentist's waiting room.","The whole room is a cry for help. In beige.","I need a palate cleanser. And possibly a palette cleanser."],high:["Every frame gold. It's almost vulgar. I adore it.","Finally, a room that understands me.","I could live in here. I'd change the lighting, but still."],busy:["So many people. Half of them looking at it wrong.","Crowds. The natural enemy of contemplation.","Must everyone breathe so loudly near the art?","Someone else just called it luminous. Now I'll have to wait."],empty:["Quiet. As it should be. Art is not a theme park.","At last, some silence to judge things in."],gaps:["The empty frames are the most honest thing in here.","I rather like the blank ones. Very conceptual."],hall:["The dome is fine. I'd have gone bigger.",'You can tell a lot about a museum from its floor. This floor says "trying".',"I don't do the lobby. I go straight to the rooms nobody likes.","Do you suppose the echo has a second opinion?"],any:["I studied this period. Well, I read a book about it. Well, the back of one.","I prefer to look at the wall next to the painting. It's where the real work happens.","Do they sell a catalog? I'd like to correct it.","I used to paint. Criticism dries faster."],sconces:["I prefer a single candle. The fire marshal disagrees."],spots:["At last, a spotlight on the right person. Almost."],chandelier:["The chandelier is making an opening statement."],warm:["Warm light. Very forgiving. Stand here."],dramatic:["Even my shadow looks important."],evening:["That blue at dusk. I'd forgive a great deal for that blue."],company:["I said 'hmm' and they wrote it down."]},wit:{bad:["Looks like the painter sneezed halfway through.","I think it's upside down. I hope it's upside down.","Bold of them to frame this.","My fridge has better art, and it's mostly magnets.","It's like the colors had an argument and nobody won.","Somebody's mum is very proud of this.",`They called it {name}. I'd have called it "oops".`,"The frame's doing a lot of heavy lifting here.","Squint a little. More. Perfect. Keep them shut."],ok:["Not bad. I'd steal it, but only if it was easy.","Solid. Like a good sandwich.","Nice one. Don't tell it I said so.","I'd hang this in my hallway. Not the living room. The hallway.","It's good. Annoyingly good. I had a joke ready.","Silver suits it. Goes with my fillings."],great:["Okay, that's ridiculous. In a good way.","Pretty sure this one's showing off.","If this were a song, it'd be stuck in my head for a week.","This is the one the gift shop puts on a mug.","I'd frame it, but somebody already did. In gold, no less.","{by} called. They want their reputation back.","I was going to buy a postcard. Now I need a wall."],low:["This room's a buffet where everything is beige.","Five minutes in here and I already miss the corridor.","Every painting in here looks a bit embarrassed."],high:["Everything's gold in here. I feel underdressed.","This room is all killer, no filler."],busy:["It's like a concert in here, but nobody's singing.","One more elbow and I'm becoming part of the exhibit.","I can see a third of the painting and most of a man's ear.","We've both stepped left three times. We're a dance act now."],empty:["Hardly anyone in here. Should I start giving tours?","Is it closing time? Did nobody tell me?","I could do cartwheels in here and nobody would know."],gaps:["Love the empty frames. Very minimalist. Very cheap.","That blank one's my favourite. No notes."],hall:["Big room. Big echo. Big feelings.","I came in looking for the toilets and stayed for the dome.","I tried to whistle. The dome did a much better job."],any:["I'm only here because it was raining.","I've been standing like this for ten minutes so people think I get it.","Is there a map of where I put the map?","My favorite medium? A medium coffee."],sconces:["Brass sconces. Try saying that with a cookie in your mouth."],spots:["I stood under one. Nobody bid."],chandelier:["Think they'll notice if I borrow one crystal?"],warm:["Is it warm in here or am I standing in a sunset?"],dramatic:["The lighting knows who did it."],evening:["I came in at noon. Did we miss lunch?"],company:["That one nodded. I nodded back. We're both bluffing."]},naive:{bad:["I like it! Is it supposed to be a boat? I like boats.","Is this one finished? Oh, it's in a frame. So it's finished!","I think I could paint this. Is that a compliment?","The colors are a bit muddy. Maybe it was a muddy day.","My nephew does ones like this! He's six.","Do the colors change as it dries? Let's wait."],ok:["Ooh, pretty! Can you buy these?","How do they get the colors so nice? Do they buy them like that?","This one makes me happy. I don't know why. It just does.","I'd put this one on my phone background.","{name}! Is that a real place?","Do you get to pick the frame? I'd have picked that one!"],great:["Wow. Is it real? Like, real paint?","I didn't know paint could look like that.","Do you think they'd let me touch it? Just a tiny bit?","This is the best one. I've decided. I haven't seen the others.","Whoever did this must be really, really good at colors.","Who's {by}? Are they here today?","I want a tiny one for my pocket."],low:["They're all a bit wobbly. Maybe that's the style?","Maybe the good ones are in the next room."],high:["Every single one has a gold frame! Is it real gold?","Is this the famous room? It feels like the famous room."],busy:["So many people! Is somebody famous here?","Everyone's so quiet. Are we allowed to talk?","Am I in the way? I keep saying that to a statue."],empty:["Oh! Am I allowed in here? Hardly anyone else is.","It's so quiet. I'm whispering and I don't know why."],gaps:["Why are some frames empty? Did somebody steal them?","I think the empty ones are still drying."],hall:["Which way is the gift shop? Is there a gift shop?","It's so big! Like a church, but for paintings.","Can you hear that? My shoes sound so official."],any:["I've never been to a museum before. I keep wanting to clap.","Is it rude to take a photo? I took four.","Are we doing the rooms in order? Is there an order?","Do painters try the colors on their hands? I do."],sconces:["Do they polish the little lamps every morning?"],spots:["How do they get the light to stop right there?"],chandelier:["Does anyone know how many crystals? I lost count."],warm:["How did they get the whole room to look like honey?"],dramatic:["Is something about to start?"],evening:["Is it that late already?"],company:["Did you hear? Someone else picked this one too!"]},grump:{bad:["I paid to get in for this?","My cat could do better. My cat is dead.","No. Just no.",'Somebody looked at this and said "hang it".',"I've had sandwiches with more going on.","I put my glasses on for this."],ok:["It's alright. Don't tell anyone I said that.","Fine. It's fine. Happy now?","Could be worse. Most of them are.","The frame's nice.","I came back to check. Still decent."],great:["Hmph. Alright. That's actually good.","I hate that I like this.","Fine. This one can stay.","Somebody finally got the colors right. Took them long enough.","Now I'll have to take back what I said."],low:["I want to leave. I'd like to leave now.","Whole room's rubbish. Where's the exit?","If I wanted to look at mud, I'd have stayed in my garden."],high:["Gold, gold, gold. Show-offs.","Fine. This room's good. I'm still not smiling."],busy:["Too many people. Too many elbows.","Why is everyone standing exactly where I want to stand?","Can't see a thing. Story of my life.","I was here first. I think."],empty:["Nearly empty. Good. People ruin everything.","No queue. First nice thing all day."],gaps:["Half the frames are empty. Do I get half my money back?"],hall:["Why's it round? Rooms should have corners.","My feet hurt and I haven't even started.","Every squeak I make comes back twice."],any:["In my day paintings were brown and we were grateful.","Don't talk to me. I'm looking.","There's always one more room. Always.","My shoes have opinions too. Loud ones."],sconces:["Nice lamps. I suppose I'm paying for those."],spots:["The painting gets a spotlight. I get a glare on my glasses."],chandelier:["That's a lot of dusting."],warm:["Nice light. Makes my coat look expensive."],dramatic:["Now where did my shadow go?"],evening:["Is it closing time or did someone lean on a switch?"],company:["That one keeps nodding. Once is plenty."]},gush:{bad:["Aw, it's trying its best! I love it for that.","It's a bit wonky, but so am I!","There's love in this. Not much skill. But so much love!","Look at that little patch of color, trying so hard!"],ok:["Oh, that's lovely. That's really lovely.","I want to give it a hug. Is that weird?","Look at the colors! Just look at them!","{name}! Even the name is beautiful.","Oh! I kept a ribbon that exact shade for years."],great:["I'm going to cry. I'm actually going to cry.","I could stand here forever. Somebody bring me a chair.","Most beautiful thing I've ever seen. Again.","My heart just did a little flip.","I want to live inside this painting.","I walked away twice. Here I am again!"],low:["Every one of them is special in its own way! So special.","It's like a nursery fridge. I mean that nicely!"],high:["I want to stay here forever. Can I stay here forever?","This whole room! I don't know where to look first!"],busy:["Everyone loves it too! We're all in love together!","It's so nice to see so many people here!","I love hearing everyone pick a different favorite."],empty:["All this beauty and nobody to share it with!","I've nearly got it all to myself! Is that allowed?"],gaps:["The empty frames are so hopeful. Something's coming!"],hall:["Isn't it gorgeous? The light! The ceiling!","I've walked round the lobby three times. I just love it.","I wish I could send my sister this whole ceiling."],any:["Art just makes everything better, doesn't it?","I want to take someone by the hand and show them this room.","Do you ever miss a color? I do."],sconces:["Those little lights look like pairs of earrings!"],spots:["It's like the painting just took a bow!"],chandelier:["Little rainbows! Look up!"],warm:["I feel like I'm inside a peach."],dramatic:["That light! I just got goose bumps."],evening:["It feels like we stayed after closing."],company:["We both smiled at the very same bit!"]},tired:{bad:["Is this the last room? Please say it's the last room.","I'll look at this one longer if it means I can sit down.","Lovely. Very nice. Can we go now?","I think I liked it better from the doorway."],ok:["Nice. Is there a caf\xE9?","I like it. I'd like it more from a bench.","Good one. My feet say hello.","Very nice. I admire it a little more with each shoe I take off."],great:["Okay, this one's worth standing up for.","Right. I'm awake now.","So good I forgot my feet hurt. Oh. They're back.","My feet voted to leave. I overruled them."],low:["I want to leave. I'm going to tell them I want to leave.","I've seen everything in here twice. By accident."],high:["I'd stay all day if there were a bench. There should be a bench."],busy:["All these people and not one free bench.","I'll wait till it gets quieter. Could be days.","I keep following people who look like they know a shortcut."],empty:["Hardly anyone here. I could have a little nap."],gaps:["The empty frames are the restful ones."],hall:["How many rooms are there? Don't tell me. No, tell me.","I came for the gift shop. I'm told this is not the gift shop.","A round lobby. So that's why I keep passing myself."],any:["My friend said this would take an hour. It's been three.","I folded the map into a little fan.","I've done six thousand steps. Four of them on purpose."],sconces:["Those lights look like the ones by my bed. Big mistake."],spots:["Could they point one of those at the exit?"],chandelier:["Someone had to climb a ladder for every one of those."],warm:["Warm, quiet, and I'm blinking very slowly."],dramatic:["At least nobody can see me yawn."],evening:["This is exactly when I take a nap."],company:["Let me know when they move. I'm leaning on them in spirit."]},nan:{bad:["It's lovely, dear. Did you do it at school?","My grandson does ones like this. They go on the fridge.","Very nice. Bit dark. Could do with a lamp.","Keep it, dear. You'll want to see how far you've come."],ok:["Oh, that's nice. That would look lovely over a fireplace.","Reminds me of a holiday we had. It rained the whole time.","Your granddad would have liked this. He liked anything with a frame.","I'd knit you a sweater in those colors."],great:["Oh my. That's proper art, that is.","I'd have that in my front room. I'd have to move the clock.","Now that's a painting. Somebody's very clever.","Maureen said it was lovely. She never says that."],low:["They all look like they were done in a hurry, love.","Well. Everybody starts somewhere."],high:["Ooh, all gold. Somebody's been busy."],busy:["Mind your bags, dear. Lot of people about.","Busy, isn't it? Like the shops before Christmas.","Hold on to my sleeve, dear."],empty:["Nice and quiet. Just how I like it."],gaps:["Shame about the empty ones. Maybe they're being cleaned."],hall:["Ooh, lovely floor. You could eat your dinner off that floor.","I've lost my friend Maureen. Have you seen a Maureen?","Listen, dear. Even my knees echo."],any:["I brought sandwiches. Don't tell the guard.","I'd take the whole room, but the car's full.","I told Maureen to meet me by the painting. Oh dear."],sconces:["Brass! A little lemon will bring that right up."],spots:["One of those lights would be handy for threading a needle."],chandelier:["Maureen had one like that. Over a very small table."],warm:["This light takes ten years off. Let's stay."],dramatic:["That's how I light the house when I haven't dusted."],evening:["Such a lovely evening. I hope I brought my keys."],company:["We've agreed to disagree. Nicely."]}},M0=Object.keys(Wd),i_=["Margot","Gerald","Priya","Dev","Ines","Walter","June","Tom\xE1s","Bea","Oskar","Ruth","Kofi","Lena","Hugo","Mei","Frank","Ada","Rafael","Nell","Sami","Agnes","Theo","Rosa","Ken"],s_=["Nan","Granny Pat","Nana Jo","Auntie Vi","Grandma Lou"],r_={bad:3,ok:3,great:3,low:3,high:3,busy:1.6,empty:1.6,gaps:1,hall:3,any:1,company:2,sconces:2,spots:2,chandelier:2,warm:2,dramatic:2,evening:2},o_=["bad","bad","ok","great"],a_=8,l_=2;function Ho(i){let t=i.seed>>>0,e=M0[t%M0.length],n=e==="nan"?s_:i_;return{kind:e,name:n[Math.floor(t/M0.length)%n.length]}}function c_(i,t){let e=["any"],n=t.item,s=t.wing;if(!s)return e.push("hall"),i.hallPeople.length>=4&&e.push("busy"),e;n&&n.d&&e.push(o_[Math.max(0,n.stars)]),n?.people?.length>1&&e.push("company"),s.mood&&e.push(s.mood),s.fixture&&e.push(s.fixture);let r=s.items.filter(o=>o.d);return r.length>=2&&r.every(o=>o.stars<=1)&&e.push("low"),r.length>=2&&r.every(o=>o.stars===3)&&e.push("high"),s.people.length>=a_&&e.push("busy"),s.people.length<=l_&&e.push("empty"),s.items.length-r.length>=s.items.length/2&&e.push("gaps"),e}var h_=(i,t,e)=>i.replace(/\{name\}/g,t?t.p.name:"").replace(/\{room\}/g,e?e.x.name:"").replace(/\{by\}/g,t&&t.p.by||"");function u_(i,t){let e=Wd[Ho(t).kind],n=t.item,s=t.wing,r=[];for(let o of c_(i,t))for(let l of e[o]||[])l.includes("{by}")&&!(n&&n.p.by)||l.includes("{name}")&&!(n&&n.p.name)||r.push({key:o,text:h_(l,n,s),wt:r_[o]});return r}function Xd(i,t,e=Math.random){let n=u_(i,t);if(!n.length)return"";let s=t.heard||(t.heard=[]),r=n.filter(a=>!s.includes(a.text));r.length||(s.length=0,r=n);let o=0;for(let a of r)o+=a.wt;let l=e()*o,c=r[r.length-1];for(let a of r)if(l-=a.wt,l<=0){c=a;break}return s.push(c.text),c.text}var Dr=i=>i.map(t=>Qt(at(t),On)),f_=Dr(["#414763","#9b4042","#3c6b56","#b08454","#315883","#7e5176","#a34e2b","#36777a"]),qd=Dr(["#2a211b","#3a2a1c","#6b6258","#15110e","#7a5a34","#b9b2a6"]),d_=Dr(["#e8c4a2","#d2a17c","#a8754f","#7a5236","#f0d2b6"]),p_=Dr(["#2a2d36","#3a3f4a","#4a4238","#1f2430","#5a5f6a"]),m_=Dr(["#d63745","#50a8ab","#e9ac33","#d1748e","#f7dbad"]),[Nr,Yd,b0]=Dr(["#211c23","#fff1d5","#efb144"]),g_=Qt(at("#1d1a18"),On),Go=Qt(at("#6a4a2c"),On),Zd=(i,t,e,n=5)=>{let s=[];for(let r=0;r<n;r++){let o=r/(n-1),l=1-o;s.push([l*l*i[0]+2*l*o*t[0]+o*o*e[0],l*l*i[1]+2*l*o*t[1]+o*o*e[1],l*l*i[2]+2*l*o*t[2]+o*o*e[2]])}return s},sc=new Map,x_=400,Jd=(i,t)=>{let e=i.geo("shade"),n=e.verts;return hn(e,0,0,.003,[[0,Ae(.52)],[.2*t,Ae(.64)],[.42*t,Ae(1)]],12,1,.8,0),i.geo("clay"),{shadowAt:n,shadowEnd:e.verts}};function S0(i,t){let e=sc.get(t.seed);if(e){let P=i.geo("clay"),D=P.verts,{P:I,N:R}=e;P.append(e),t.height=e.height,(i.actors||=[]).push({who:t,sc:e.sc,kind:e.kind,bounds:e.bounds.map(z=>z+D),pos:I,norm:R,...Jd(i,e.sc)});return}let n=wn(t.seed),s=P=>P[Math.floor(n()*P.length)],{kind:r}=Ho(t),o=(r==="nan"?.86:.89)+n()*.16,l=.91+n()*.24,c=new Bt().makeScale(o*l,o,o*l),a=i.geo("clay",c),h=a.verts,f=a.I.length,u=s(f_),d=r==="nan"?qd[5]:s(qd),m=s(d_),_=s(p_),p=s(m_),g=r==="grump",y=r==="snob",S=r==="nan"||r==="gush",v=S?.58:y?.68:.82,w=S?.235:.2;a.lathe([[w-.012,v-.004],[w,v],[w+.004,v+.03],[.178,1.05],[.193,1.22],[.215,1.33],[.19,1.39],[.07,1.435]],12,{sz:.66,c:(P,D)=>Qt(u,.84+.16*Math.min(1,(D[1]-v)/.5))}),a.tube([[0,1.39,0],[0,1.55,0]],.056,8,m),y||S||r==="tired"?(a.ball([0,1.43,0],.16,.067,.129,10,4,p),a.tube([[.09,1.43,.074],[.097,1.32,.119],[.058,1.15,.135],[.092,1.03,.15]],.036,6,p),a.ball([.092,1.04,.15],.038,.018,.038,6,3,Yd)):a.lathe([[.14,1.418],[.107,1.455],[.067,1.46]],10,{sz:.76,c:p});for(let P=0;P<4;P++)a.ball([0,.94+P*.118,P<2?-.126:-.138],.016,.016,.012,5,2,b0);if(r==="naive"||r==="tired"){for(let P of[-1,1])a.tube([[P*.14,1.12,-.07],[P*.134,1.396,-.075],[P*.134,1.42,.01],[P*.12,1.26,.16]],.019,5,Go);a.ball([0,1.145,.154],.16,.212,.105,9,6,p),a.ball([0,1.085,.233],.111,.074,.043,8,4,Go),a.ball([0,1.105,.276],.016,.016,.009,5,2,b0)}let b=[],x=[];for(let P of[-1,1])b.push(a.verts),a.ball([P*.09,.048,-.04],.065,.049,.134,8,4,r==="wit"?p:g_),a.tube([[P*.09,.062,0],[P*.09,.48,.006],[P*.094,.9,0]],D=>.061+.028*D,7,_);for(let P of[-1,1]){x.push(a.verts);let D=[P*.2,1.338,0],I=[P*.254,1.08,.015],R=[P*.244,.86,-.045];y&&(I=[P*.278,1.03,.124],R=[P*.044,.985,.166]),g&&(I=[P*.31,.98,-.17],R=[-P*.085,1.17+.038*P,-.184]),r==="gush"&&(I=[P*.29,1,-.16],R=[P*.042,1.32,-.196]),a.ball(D,.058,.058,.058,7,4,u),a.tube(Zd(D,I,R,7),z=>.058-.014*z,7,z=>z>.79?Qt(u,.62):u),a.ball(R,.046,.056,.046,7,4,m),r==="nan"&&P===1&&(a.tube(Zd([.24,.78,-.122],[.24,.97,-.05],[.24,.78,.042]),.012,4,Go),a.ball([.242,.715,-.046],.062,.116,.14,8,5,Go),a.ball([.303,.756,-.046],.012,.02,.02,6,3,b0))}let M=a.verts,T=[0,1.61,-.012],E=y||r==="nan";a.ball(T,.127,.149,.133,12,8,m),a.ball([0,1.586,-.141],.022,.019,.024,7,4,Qt(m,.89));for(let P of[-1,1]){a.ball([P*.122,1.592,-.003],.02,.034,.024,6,4,m),a.ball([P*.049,1.612,-.134],.0115,.018,.01,6,4,Nr);let D=g?-.014:r==="wit"&&P>0?.014:0;if(a.tube([[P*.027,1.653+D,-.141],[P*.051,1.658,-.133],[P*.075,1.647,-.119]],.005,4,d),E){let I=Array.from({length:13},(R,z)=>[P*.051+.04*Math.cos(z*Math.PI/6),1.612+.036*Math.sin(z*Math.PI/6),-.153]);a.tube(I,.005,4,Nr),a.tube([[P*.09,1.612,-.153],[P*.13,1.62,-.02]],.005,4,Nr)}}E&&a.tube([[-.013,1.613,-.153],[.013,1.613,-.153]],.005,4,Nr);let L=g?-.009:y||r==="tired"?.004:.015;a.tube([[-.032,1.548+L,-.133],[0,1.548,-.135],[.032,1.548+L,-.133]],.005,5,Nr);let C=new Bt().makeTranslation(...T).multiply(new Bt().makeRotationX(.66));if(a.xf(c.clone().multiply(C)).ball([0,0,0],.14,.164,.148,12,6,d,-.17,1),a.xf(c),r==="nan"&&a.ball([0,1.73,.087],.085,.079,.082,9,5,d),r==="gush")for(let P of[-1,1])a.ball([P*.079,1.71,.089],.084,.086,.079,8,5,d);if(r==="wit")a.ball([0,1.678,-.009],.145,.14,.15,12,5,p,0),a.lathe([[.149,1.668],[.149,1.701],[.141,1.71]],12,{z:-.009,c:Qt(p,.75)}),a.ball([0,1.832,0],.046,.046,.046,8,4,Yd);else if(y||g||r==="naive"){let P=y?Nr:g?Go:p;a.ball([0,1.701,-.02],y?.19:.139,y?.018:.034,.2,12,4,P),a.lathe([[.147,1.691],[.151,1.733],[.122,y?1.82:1.775],[0,y?1.811:1.794]],12,{z:-.009,c:P}),y&&a.lathe([[.153,1.716],[.155,1.742]],12,{z:-.009,c:p})}else r==="tired"&&a.ball([0,1.524,.084],.121,.151,.075,10,6,d);t.height=o*(r==="wit"?1.88:1.81);let B=[h,...b,...x,M,a.verts];sc.size>=x_&&sc.clear();let A=a.P.slice(h*3,a.verts*3),U=a.N.slice(h*3,a.verts*3);sc.set(t.seed,{sc:o,kind:r,height:t.height,bounds:B.map(P=>P-h),P:A,N:U,U:a.U.slice(h*2,a.verts*2),C:a.C.slice(h*3,a.verts*3),I:Uint16Array.from(a.I.slice(f),P=>P-h)}),(i.actors||=[]).push({who:t,sc:o,kind:r,bounds:B,pos:A,norm:U,...Jd(i,o)})}var kr="#8a4b2b",rc="#5d3020",Vo="#e6a342",Kd="#b5332c",w0="#fbf1da",y_="#3a4a78",__=.5;function jd(i){let[t,e,n,s]=i.add((l,c,a)=>{l.fillStyle="#fff",l.textAlign="center",l.textBaseline="middle",l.font=`400 100px ${$h}`,l.fillText("GUEST BOOK",c/2,a/2+4,c-24)}),r=(e+s)/2,o=(s-e)*.125;return[[t,r-o],[n,r-o],[n,r+o],[t,r+o]]}function $d(i,t,e,n){let l=c=>e+.034*Math.sin(Math.min(1,c*1.25)*Math.PI)*(1-c*.35)+.012*(1-c);return Yn(i,0,0,0,n,(c,a)=>{for(let h=0;h<8;h++){let f=h/8,u=(h+1)/8,d=t*f*.3,m=t*u*.3,_=Qt(a,.74+.3*Math.min(1,f*3.5)),p=Qt(a,.74+.3*Math.min(1,u*3.5));c.quad([d,l(f),.2],[m,l(u),.2],[m,l(u),-.2],[d,l(f),-.2],{c:[_,p,p,_],face:[0,9,0]}),c.quad([d,e-.02,.2],[m,e-.02,.2],[m,l(u),.2],[d,l(f),.2],{c:Qt(a,.8),face:[0,0,9]})}c.quad([t*.3,e-.02,.2],[t*.3,e-.02,-.2],[t*.3,l(1),-.2],[t*.3,l(1),.2],{c:Qt(a,.72),face:[t*9,0,0]})}),(c,a)=>[c*t,l(c/.3)+.004,a]}function v_(){let i=ue(null);be(i,0,.035,0,.29,.31,.07,rc,28),be(i,0,.095,0,.21,.25,.05,kr,28),be(i,0,.17,0,.075,.15,.1,kr,20),be(i,0,.47,0,.058,.075,.52,kr,20),Ne(i,0,.5,0,.092,.075,.092,kr),be(i,0,.235,0,.086,.086,.022,Vo,20),be(i,0,.735,0,.086,.066,.022,Vo,20),be(i,0,.82,0,.15,.06,.15,kr,20);let t=ue(i,0,.97,0);t.rotation.x=__,dt(t,0,0,0,.8,.045,.56,kr),dt(t,0,-.032,0,.72,.03,.48,rc),dt(t,0,.038,.262,.8,.055,.034,rc),dt(t,0,.034,.015,.66,.02,.44,Kd);let e=$d(t,-1,.062,w0),n=$d(t,1,.062,w0);t.children.slice(-2).forEach(o=>{o.position.z=.015});let s=(o,l,c,a,h=.0032,f=y_)=>{let u=[];for(let d=0;d<=6;d++){let m=o(l+(c-l)*d/6,a+.004*Math.sin(d*2.6+a*40));m[2]+=.015,u.push(m)}In(t,u,h,f)};for(let o=0;o<6;o++)s(e,.27,.07+o*37%5*.018,-.135+o*.05);s(e,.13,.06,.165,.005,Kd);for(let o=0;o<3;o++)s(n,.06,.25-o*23%4*.02,-.135+o*.05);s(n,.17,.25,.025,.005,"#2f7f74"),In(t,[[.012,.082,-.2],[.012,.08,.05],[.014,.085,.22],[.02,.07,.288],[.026,-.05,.296]],.008,"#e6a342"),je(t,[.09,.118,.17],[.245,.112,.075],.011,"#253b6e"),je(t,[.075,.112,.179],[.09,.118,.17],.006,Vo),si(t,.36,.028,-.2,.012,.004,Vo);let r=ue(i,0,.71,.255);r.rotation.x=-.12,dt(r,0,0,0,.6,.155,.026,rc),dt(r,0,0,.012,.565,.12,.014,w0);for(let o of[-1,1])je(i,[o*.22,.785,.246],[o*.22,.86,.2],.008,Vo);return ue(r,0,0,.0215,(o,l,c)=>o("title").quad([-.265,-.0497,0],[.265,-.0497,0],[.265,.0497,0],[-.265,.0497,0],{c:at("#8f2520"),uv:c})),i.updateMatrixWorld(),i}var T0=null;function Qd(i,t,e){T0=T0||v_(),hn(i.geo("shade",t),0,0,.003,[[0,qn("#3b2a1c",.55)],[1,[1,1,1]]],18,.52,.46);let n=new Bt;T0.traverse(s=>{s.draw&&(n.multiplyMatrices(t,s.matrixWorld),s.draw(r=>i.geo(r,n),!1,e))})}var oc=Math.PI/180,E0=i=>ke(2*Math.atan(Math.tan(39*oc)/i)/oc,46,80),tp={label:i=>[i.all.items.length>160?4096:2048,384,128,i.all.items.length,{}],plaque:i=>[2048,682,150,i.areas.reduce((t,e)=>t+e.bays.filter(n=>n.wing||n.link||n===e.rope).length,0),{}],title:i=>[2560,640,480,i.all.wings.length+Number(f0(i))+ +!!i.book,{mask:!0}]},M_=(i,t,e,...n)=>JSON.stringify([i.R,i.r0,i.floor,n,t.items.map(s=>s.d&&e[s.src]),t],(s,r)=>{if(!(s==="wing"||s==="bay"||s==="people"||s==="guest"||s==="label"))return!r||typeof r!="object"?r:s==="x"?[r.id,r.name,r.long,r.who,r.when,r.first]:s==="p"?[r.id,r.name,r.by]:s==="d"?1:r}),ep=22,ac=class{constructor(t,e){this.canvas=t,this.pics=e,this.atlasInfo={rects:{}};let n=this.renderer=new kl({canvas:t,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"});n.setClearColor(1775380,1),this.scene=new $r,this.scene.matrixWorldAutoUpdate=!1,this.root=new Pn,this.root.matrixAutoUpdate=!1,this.marks=new Pn,this.groups=new Map,this.scene.add(this.root,this.marks),this.camera=new Rn(60,1,.1,170),this.camera.rotation.order="YXZ";let s=document.createElement("canvas");s.width=s.height=4;let{M:r,T:o,aniso:l,setShine:c}=fd(n,Do(s,1));this.M=r,this.T=o,this.aniso=l,this.setShine=c,this.sheets={},this.byZone=new Map,this.zoneOn=new Map,this.zoneOf=new Map,this.rooms=new Map,this.overlays=new Map,this.hiTex=new Map,this.gen=0,this.stamp=0,this.size={w:1,h:1,dpr:1},this.quality={ratio:1,mirror:!0},this.fov0=60,this.dirty=!0,this.cullOn=!0,this.quad=this.unitQuad(),document.fonts?.addEventListener?.("loadingdone",()=>this.reletter());let a=new Ge(new so(.17,.235,48).rotateX(-Math.PI/2),new ti({color:15918796,transparent:!0,opacity:0,depthWrite:!1}));a.renderOrder=5,a.visible=!1,a.matrixAutoUpdate=!1,this.ring=a,this.marks.add(a)}setAtlas(t,e){let n=this.M.paint.map;t.anisotropy=this.aniso,this.M.paint.map=t,this.M.paint.needsUpdate=!0,this.atlasInfo=e,n&&n!==t&&n.dispose(),this.dirty=!0}forget(){for(let t of this.hiTex.keys())this.dropHi(t)}dropHi(t){let{tex:e}=this.hiTex.get(t);this.hiTex.delete(t),e&&(e.dispose(),e.image.width=0)}get maxTex(){return this.renderer.capabilities.maxTextureSize||4096}unitQuad(){let t=new Vn,e=pt([1,1,1],.93);return t.setAttribute("position",new tn([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setAttribute("uv",new tn([0,0,1,0,1,1,0,1],2)),t.setAttribute("color",new tn([...e,...e,1,1,1,1,1,1],3)),t.setIndex([0,1,2,0,2,3]),t}sizeSheets(t){for(let s of Object.keys(tp)){let[r,o,l,c,a]=tp[s](t),h=Math.floor(r/o),f=Math.max(1,Math.ceil(c/h))*l,u=this.sheets[s];if(u&&u.w===r&&u.h===f){u.clear();continue}u&&u.tex.dispose(),this.sheets[s]=new Vl(r,f,o,l,{aniso:this.aniso,...a})}let e=this.M,n=this.sheets;e.label.map!==n.label.tex&&(e.label.map=n.label.tex,e.label.needsUpdate=!0),e.plaque.map!==n.plaque.tex&&(e.plaque.map=n.plaque.tex,e.plaque.needsUpdate=!0),e.title.alphaMap!==n.title.tex&&(e.title.alphaMap=n.title.tex,e.title.needsUpdate=!0)}clear(){for(let t of this.byZone.values())for(let e of t)e.parent.remove(e),!e.userData.twin&&!e.userData.kept&&e.geometry.dispose();this.byZone.clear(),this.zoneOn.clear(),this.zoneOf.clear();for(let t of this.overlays.values())t.mesh&&(t.mesh.parent.remove(t.mesh),t.mesh.material.dispose());this.overlays.clear();for(let t of this.groups.values())this.root.remove(t.g);this.groups.clear(),this.gen++}reletter(){for(let t of Object.values(this.sheets))t.forget()}build(t,e=t){let n=performance.now();this.clear(),this.visitors=new ic,this.sizeSheets(t);let s=f0(t)?Rd(this.sheets.title):null,r=t.book?jd(this.sheets.title):null,o=new Map,l=[],c=this.sheets,a=this.rooms,h=this.rooms=new Map,f=c.label.n,u=c.title.n;for(let p of t.areas){let g=p.frame,y={g:new Pn,real:new Pn,mirror:new Pn,over:new Pn};y.g.matrixAutoUpdate=!1,y.g.matrix.makeRotationY(g.rot).setPosition(g.x,g.y,g.z),y.mirror.scale.y=-1,y.mirror.visible=this.quality.mirror,y.g.add(y.real,y.mirror,y.over),this.root.add(y.g),this.groups.set(p.id,y);let S=(M,T=null)=>{let E=M==="hall"&&p.sub?"hall@"+p.id:M,L=o.get(E);return L||(o.set(E,L=new wr(E)),L.area=p,L.wing=T||p.wings.find(C=>C.id===M)||null,L.fx=M.startsWith("fx:")),L},v=new Map,w=new Map;for(let M of p.wings){let T=M_(p,M,this.atlasInfo.rects,f,u,c.label.w,c.label.h,c.title.w,c.title.h),E=a.get(M.id);if(p.deco===M.id||!!(p.fx&&p.fx.room===M.id))E&&h.set(M.id,E);else if(E&&E.key===T)v.set(M.id,E),h.set(M.id,E);else{let C={key:T};w.set(M.id,C),h.set(M.id,C)}f+=M.items.filter(C=>C.d).length,u++}let b=new wr("");_d(p,(M,T)=>v.has(M)?b:S(M,T),c);for(let M of p.wings){let T=S(M.id,M),E=v.get(M.id);if(E){for(let[L,C]of E.letters)c[L].add(C);M.items.forEach((L,C)=>{L.label=E.labels[C]}),T.kept=E}else{let L=w.get(M.id),C=[],B=A=>({add:U=>(C.push([A,U]),c[A].add(U))});Ud(p,M,T,{sheets:{label:B("label"),title:B("title")},giftLabels:s,atlas:this.atlasInfo,fx:A=>S("fx:"+A)}),L&&(Object.assign(L,{letters:C,labels:M.items.map(A=>A.label)}),T.keep=L)}if(p.deco!==M.id&&M.people.length){let L=new wr(M.id);L.area=p;for(let C of M.people)S0(L,C);l.push(L)}}for(let M of p.hallPeople)S0(S("hall"),M);p.book&&Qd(S("hall"),Zl(null,p.book.x,p.book.z,p.book.ry),r);let x=p.sub?"hall:"+p.id:"hall";p.centre&&Yl(S(p.deco===x||p.fx&&p.fx.slot==="centre"&&p.fx.room===x?"fx:centre":"hall"),new Bt,p.centre.p,7)}let d=0,m=0,_=p=>{let g=[],{name:y}=p,S=this.groups.get(p.area.id),v=p.kept||p.keep,w=p.kept?p.kept.shapes:Object.keys(p.g).filter(b=>!p.g[b].empty).map(b=>[b,p.g[b].build()]);p.keep&&(p.keep.shapes=w);for(let[b,x]of w){if(!this.M[b])throw new Error("no material for "+b);d+=x.index.count/3;let M=new Ge(x,this.M[b]);if(M.matrixAutoUpdate=!1,M.renderOrder=o0[b].order||0,M.userData={zone:y,bucket:b,kept:!!v},S.real.add(M),g.push(M),o0[b].twin&&!p.notwin){let T=new Ge(x,this.M[b]);T.matrixAutoUpdate=!1,T.userData={zone:y,bucket:b,twin:!0},S.mirror.add(T),g.push(T)}}return this.visitors.actors.push(...Gd(p,g)),m+=g.length,g};for(let[p,g]of o)this.byZone.set(p,_(g)),this.zoneOn.set(p,!0),this.zoneOf.set(p,{area:g.area,wing:g.wing,fx:g.fx,link:g.link});for(let p of l)this.byZone.get(p.name).push(..._(p));for(let[p,g]of a)if(h.get(p)!==g)for(let[,y]of g.shapes)y.dispose();return this.root0=t,this.setArea(e),this.built={ms:Math.round(performance.now()-n),tris:d,zones:o.size,meshes:m},this.dirty=!0,this.built}setArea(t){this.plan=t,this.root.matrix.copy(this.groups.get(t.id).g.matrix).invert(),this.scene.updateMatrixWorld(!0),this.dirty=!0}resize(t,e,n){this.size={w:t,h:e,dpr:n};let s=this.renderer;s.setPixelRatio(Math.min(n||1,2)*this.quality.ratio),s.setSize(t,e,!1),this.camera.aspect=t/e,this.fov0=E0(t/e),this.camera.updateProjectionMatrix(),this.dirty=!0}setQuality(t){Object.assign(this.quality,t);for(let e of this.groups.values())e.mirror.visible=this.quality.mirror;this.setShine(this.quality.mirror?1:0),this.renderer.setPixelRatio(Math.min(this.size.dpr||1,2)*this.quality.ratio),this.renderer.setSize(this.size.w,this.size.h,!1),this.dirty=!0}place(t,e,n,s,r){let o=this.camera;o.position.set(t,ft.eye+(this.plan?this.plan.floorY(t,e):0),e),o.rotation.set(s,n,0),r&&Math.abs(o.fov-r)>1e-4&&(o.fov=r,o.updateProjectionMatrix()),this.eye={x:t,z:e,yaw:n,pitch:s},this.dirty=!0}setRing(t,e,n){let s=this.ring;s.visible=n>.01,s.visible&&(s.matrix.makeTranslation(t,.006+(this.plan?this.plan.floorY(t,e):0),e),s.updateMatrixWorld(!0),s.material.opacity=n),this.dirty=!0}cull(){let t=this.plan,e=this.eye;if(!t||!e)return;let n=new Map,s=new Map,r=new Map,[o,l]=Be(t.entry.psi,e.x,e.z),c=Math.abs(o)<=zt+.3,a=l>=t.R-.4,h=!t.sub&&c&&l>t.R+ft.vest-.5,f=t.sub||c||!a,u=!1,d=!0,m=this.camera,_=Math.tan(m.fov*oc/2),p=_*m.aspect,g=Math.cos(e.pitch)-_*Math.abs(Math.sin(e.pitch));if(!this.cullOn||g<=.05)u=!0;else{let y=Math.atan(p/g)+5*oc,S=[-y,y],v=(P,D)=>{let I=de(Ve(e.x,e.z,P[0],P[2])-e.yaw),R=de(Ve(e.x,e.z,D[0],D[2])-e.yaw-I),z=Math.min(I,I+R),O=Math.max(I,I+R),V=(z+O)/2,tt=Math.round(V/(Math.PI*2))*Math.PI*2;return[z-tt,O-tt]},w=(P,D)=>P[0]<=D[1]&&P[1]>=D[0],b=(P,D)=>[Math.max(P[0],D[0]),Math.min(P[1],D[1])],x=P=>P[0]>P[1],M=(P,D,I=t)=>{let R=Lt(P.psi,-zt,0,D),z=Lt(P.psi,zt,0,D);if(I===t)return v(R,z);let O=Yi(I,t,R[0],R[2]),V=Yi(I,t,z[0],z[2]);return v([O[0],0,O[1]],[V[0],0,V[1]])},T=null,E=!1;for(let P of t.wings){let[D,I]=Be(P.psi,e.x,e.z);if(Math.abs(D)<=P.hw+.1&&I>t.R-.4&&I<P.r1+.1){T=P,E=I>t.r0+.3;break}}s.set(t.id,!0);let L=S;if(T&&E){L=b(S,M(T,t.r0)),x(L)?s.set(t.id,!1):L=b(L,M(T,t.R));for(let P of t.wings)n.set(P.id,P===T||!x(L)&&w(L,M(P,t.R)))}else for(let P of t.wings)n.set(P.id,P===T||w(S,M(P,t.R)));!t.sub&&!a&&(d=!x(L)&&w(L,M(t.entry,t.R)));let C=(P,D,I,R,z)=>{if(!D||x(D))return[null,null];let[O,V]=Be(I.psi,e.x,e.z),tt=P===t&&Math.abs(O)<zt+.3&&V>t.R-.4?D:b(D,M(I,P.R,P));if(x(tt))return[null,null];let W=b(tt,M(z,R.R,R));return[tt,x(W)?null:W]},B=(P,D)=>{s.set(P.id,!!D);for(let I of P.wings)n.set(I.id,!!D&&w(D,M(I,P.R,P)))},A=t.sub?t.root:t,U=L;if(t.sub){let[P,D]=C(t,L,t.entry,A,t.via);r.set(t.id,!!P),B(A,D),U=D}for(let P of t.areas){if(P===t||P===A)continue;let[D,I]=C(A,U,P.via,P,P.entry);r.set(P.id,!!D),B(P,I)}}for(let[y,S]of this.byZone){let v=this.zoneOf.get(y),w=y==="exterior"?h:y==="door:garden"?h||f&&d&&s.get(v.area.id)!==!1:u||(v.link?r.get(v.link.id)!==!1:v.wing?n.get(v.wing.id)!==!1:v.fx&&v.area===t||s.get(v.area.id)!==!1);if(this.zoneOn.get(y)!==w){this.zoneOn.set(y,w);for(let b of S)b.visible=w}}}hi(t){let e=t.src,n=this.hiTex.get(e);if(!n){n={tex:null,at:0};let s=(this.hiLine||Promise.resolve()).then(()=>this.hiTex.get(e)===n?this.pics.hi(t):null);this.hiLine=s.then(()=>new Promise(r=>setTimeout(r,24)),()=>{}),n.ready=s.then(r=>r?this.hiTex.get(e)!==n?(r.width=0,null):(n.tex=Do(r,this.aniso),n.tex):null),n.ready.catch(()=>{this.hiTex.get(e)===n&&this.hiTex.delete(e)}),this.hiTex.set(e,n)}return n.at=++this.stamp,n.ready}sharpen(t){let e=this.gen,n=new Map;for(let o of t)o.d&&n.size<ep&&n.set(o.id,o);for(let[o,l]of this.overlays)n.has(o)||(l.mesh&&(l.mesh.parent.remove(l.mesh),l.mesh.material.dispose(),this.dirty=!0),this.overlays.delete(o));let s=new Set([...n.values()].map(o=>o.src)),r=[...this.hiTex].filter(([o])=>!s.has(o)).sort((o,l)=>l[1].at-o[1].at);for(let[o]of r.slice(ep-s.size))this.dropHi(o);for(let[o,l]of n){if(this.overlays.has(o)){let a=this.hiTex.get(l.src);a&&(a.at=++this.stamp);continue}let c={mesh:null};this.overlays.set(o,c),this.hi(l).then(a=>{if(!a||this.gen!==e||this.overlays.get(o)!==c)return;let h=new Ge(this.quad,new ti({map:a,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));h.matrixAutoUpdate=!1,h.matrix.copy(x0(l)).multiply(new Bt().makeTranslation(0,0,.0128)).multiply(new Bt().makeScale(l.w,l.h,1)),this.groups.get(l.wing.area).over.add(h),h.updateMatrixWorld(!0),c.mesh=h,this.dirty=!0},()=>{this.overlays.get(o)===c&&this.overlays.delete(o)})}}render(){this.cull(),this.renderer.render(this.scene,this.camera),this.dirty=!1}stats(){let t=this.renderer.info;return{calls:t.render.calls,triangles:t.render.triangles,geometries:t.memory.geometries,textures:t.memory.textures,built:this.built,zones:[...this.zoneOn].filter(([,e])=>e).map(([e])=>e)}}};var Jn=Math.PI/180,Qe=(i,t,e)=>Math.max(t,Math.min(e,i)),lc=ft.archW/2,b_=ft.spring,En={lo:-52*Jn,hi:72*Jn,zoom:3.4,turn:2.7},S_=4.2,np=3.6,w_=.64,T_=3.4;function ip(i,t){let e=Math.max(Qe(2.6+.26*i,3,6),i/S_),n=Qe(i/2.5,.55,1)*Qe(e/6,1,2),s=.42*n,r=.62*n;t=Qe(t,0,Math.min(e,1.25*i/(s+r)));let o=s*(t+e)/2,l=r*e/2;o+l>i&&(e=(2*i-s*t)/(s+r),o=s*(t+e)/2,l=r*e/2);let c=Math.max(0,(i-o-l)/e);return{len:i,v0:t,vc:e,ta:s,td:r,tc:c,da:o,T:s+c+r}}function E_(i,t){if(t<=0)return 0;if(t>=i.T)return i.len;if(t<i.ta){let n=t/i.ta;return i.v0*t+(i.vc-i.v0)*i.ta*(n*n*n-n*n*n*n/2)}if(t<i.ta+i.tc)return i.da+i.vc*(t-i.ta);let e=(i.T-t)/i.td;return i.len-i.vc*i.td*(e*e*e-e*e*e*e/2)}function A0(i,t){if(t<=0)return i.v0;if(t>=i.T)return 0;if(t<i.ta){let n=t/i.ta;return i.v0+(i.vc-i.v0)*n*n*(3-2*n)}if(t<i.ta+i.tc)return i.vc;let e=(i.T-t)/i.td;return i.vc*e*e*(3-2*e)}function Ur(i,t){let{pts:e,acc:n}=i;if(t<=0)return e[0];if(t>=i.len)return e[e.length-1];let s=0,r=n.length-1;for(;r-s>1;){let a=s+r>>1;n[a]<=t?s=a:r=a}let o=(t-n[s])/(n[r]-n[s]||1),l=e[s],c=e[r];return[l[0]+(c[0]-l[0])*o,l[1]+(c[1]-l[1])*o]}function sp(i,t,e,n,s,r,o){let l=Math.max(1,Math.ceil(r/.008)),c=r/l,a=1/(n*n),h=2/n;for(let f=0;f<l;f++){let u=o?de(e-i):e-i;t+=(a*u-h*t)*c,t>s?t=s:t<-s&&(t=-s),i+=t*c}return[o?de(i):i,t]}var cc=class{constructor(t,e={}){this.world=t,this.hooks=e,this.plan=null,this.el=null,this.x=0,this.z=0,this.yaw=0,this.pitch=0,this.zoom=1,this.zoomT=1,this.vy=0,this.vp=0,this.fling=!1,this.walk=null,this.hold=null,this.tele=null,this.ring={x:0,z:0,a:0,to:0,sx:NaN,sz:NaN,sa:-1},this.w=1,this.h=1,this.inset={top:0,bottom:0},this.ctx={where:"",wing:null,item:null,bay:null,canBack:!1,walking:!1},this.ptr=new Map,this.drag=null,this.pinch=null,this.hov=null,this.locked=!1,this.since=0,this.tick=0,this.last={x:NaN,z:NaN,yaw:NaN,pitch:NaN,fov:NaN},this._a={},this._aim={yaw:null,pitch:null,tau:.25,cap:En.turn}}say(t,...e){let n=this.hooks[t];return n?n(...e):void 0}setPlan(t,e=t){this.root=t,this.useArea(e),this.last.x=NaN,this.walk=null,this.hold=null,this.tele=null,this.fling=!1,this.ctx={where:"",wing:null,item:null,bay:null,canBack:!1,walking:!1}}useArea(t){this.plan=t,this.bayAt=new Map;for(let e of t.bays)this.bayAt.set(this.slot(e.psi),e)}switchTo(t){let e=this.plan,n=(a,h)=>Yi(e,t,a,h),s=a=>Kf(e,t,a),r=e.frame.y-t.frame.y;[this.x,this.z]=n(this.x,this.z),this.yaw=s(this.yaw);let o=this.walk,l=this.hold,c=this.ring;if(o){if(o.path.pts=o.path.pts.map(a=>n(a[0],a[1])),o.end.yaw!=null&&(o.end.yaw=s(o.end.yaw)),o.point){let a=n(o.point[0],o.point[2]);o.point=[a[0],o.point[1]+r,a[1]]}o.lastYaw=s(o.lastYaw),o.item=null}if(l&&l.yaw!=null&&(l.yaw=s(l.yaw),l.bay=null),[c.x,c.z]=n(c.x,c.z),this.useArea(t),this.world.setArea(t),this.last.x=NaN,this.say("area",t),o&&o.next){let a=o.next;o.next=null,a()}}linkTo(t){let e=this.plan;return e===t?null:e.sub?e.entry:t.via}cross(t,e){let n=this.plan;if(!t||n===t){e();return}if(n.sub&&t.sub){this.cross(this.root,()=>this.cross(t,e));return}let s=this.linkTo(t),r=Lt(s.psi,0,0,n.R+s.link.own+.5);this.goTo(r[0],r[2],{yaw:s.psi,next:e})}toLink(t){let e=t.link.area,n=this.plan;this.cross(e,()=>{if(e.sub){let o=this.midSpot();this.goTo(o.x,o.z,{yaw:o.yaw});return}let s=n.via||e.entry,r=Lt(s.psi,0,0,e.R-2.6);this.goTo(r[0],r[2],{yaw:de(s.psi+Math.PI)})})}slot(t){let e=this.plan.N;return(Math.round(t/this.plan.step)%e+e)%e}resize(t,e){this.w=t,this.h=e,this.last.fov=NaN}tans(){let t=Math.tan(this.world.fov0*Jn/2)/this.zoom;return[t*this.w/this.h,t]}fovNow(){return 2*Math.atan(Math.tan(this.world.fov0*Jn/2)/this.zoom)/Jn}ray(t,e){let n=Math.sin(this.yaw),s=Math.cos(this.yaw),r=Math.sin(this.pitch),o=Math.cos(this.pitch),[l,c]=this.tans(),a=(2*t/this.w-1)*l,h=(1-2*e/this.h)*c,f=[-n*o+s*a+n*r*h,r+o*h,-s*o-n*a+s*r*h],u=Math.hypot(f[0],f[1],f[2]);return[f[0]/u,f[1]/u,f[2]/u]}stance(t){let e=Math.tan(this.world.fov0*Jn/2),n=e*this.w/this.h,s=Qe((this.h-this.inset.top-this.inset.bottom)/this.h,.5,1);return td(t,n*.94,e*s*.94)}pitchFor(t,e){let n=Math.tan(this.world.fov0*Jn/2);return Math.atan2(t.cy-ft.eye,e)-Math.atan((this.inset.bottom-this.inset.top)*n/this.h)}spaceAt(t,e,n={}){let s=this.plan,r=this.bayAt.get(this.slot(Math.atan2(-t,-e))),[o,l]=Be(r.psi,t,e);if(n.bay=r,n.lx=o,n.d=l,n.floor=0,l<=s.R)return n.kind="hall",n.top=s.H+ft.corniceH,n;if(r.kind==="wall")return null;let c=Math.abs(o),a=r.wing;if(a&&l>s.r0)return c>a.hw||l>a.r1?null:(n.kind="room",n.top=ft.galH,n);let h=a?s.r0:r.kind==="entry"?s.R+ft.vest:r.kind==="rope"?s.R+T_:r.kind==="link"?s.R+r.link.own+.6:s.R+.4;return c>lc||l>h?null:(n.kind="tunnel",n.floor=s.floorY(t,e),n.top=n.floor+b_+Math.sqrt(lc*lc-o*o),n)}cast(t,e){let n=this._a,s=80;if(!this.spaceAt(t[0],t[2],n))return null;let r=0,o=n.kind,l=n.bay;for(let c=.1;;c+=.1){let a=Math.min(c,s),h=t[1]+e[1]*a,f=this.spaceAt(t[0]+e[0]*a,t[2]+e[2]*a,n);if(!f||h>f.top||h<=f.floor){let u=r,d=a;for(let y=0;y<9;y++){let S=(u+d)/2,v=this.spaceAt(t[0]+e[0]*S,t[2]+e[2]*S,n),w=t[1]+e[1]*S;v&&w<=v.top&&w>v.floor?(u=S,o=v.kind,l=v.bay):d=S}let m=t[0]+e[0]*d,_=t[1]+e[1]*d,p=t[2]+e[2]*d,g=this.spaceAt(m,p,n);return g&&_<=g.floor?{kind:"floor",t:d,x:m,y:g.floor,z:p,from:g.kind,bay:g.bay}:{kind:"wall",t:d,x:m,y:_,z:p,from:o,bay:l,roof:!!g&&_>g.top}}if(o=f.kind,l=f.bay,r=a,a>=s)break}return null}sees(t){let e=[this.x,this.z];return ks(this.plan,e,[t.pos[0]+t.nrm[0]*.15,t.pos[2]+t.nrm[2]*.15])>.999}pickItem(t,e,n){let s=this.plan,r=2*this.tans()[1]/this.h,o=null;for(let l of s.wings)for(let c of l.items){let a=c.nrm,h=(t[0]-c.pos[0])*a[0]+(t[2]-c.pos[2])*a[2];if(h<.25)continue;let f=e[0]*a[0]+e[2]*a[2];if(f>-.02)continue;let u=-h/f;if(u>70)continue;let d=t[0]+e[0]*u,m=t[1]+e[1]*u,_=t[2]+e[2]*u,p=(d-c.pos[0])*c.right[0]+(_-c.pos[2])*c.right[2],g=m-c.cy,y=Math.max(1e-4,n*r*u),S=y/Math.max(.25,-f),v=Math.max((Math.abs(p)-c.ow/2)/S,(Math.abs(g)-c.oh/2)/y,0);if(c.label&&(v=Math.min(v,Math.max((Math.abs(p-c.label.x)-Mi.w/2)/S,(Math.abs(g-c.label.y)-Mi.h/2)/y,0))),v>1||o&&(v>o.miss+1e-6||v>o.miss-1e-6&&u>o.t))continue;let w=Qe(p,-c.ow/2,c.ow/2);ks(s,[t[0],t[2]],[c.pos[0]+c.right[0]*w+a[0]*.15,c.pos[2]+c.right[2]*w+a[2]*.15])<.999||(o={it:c,miss:v,t:u})}return o&&o.it}pickBook(t,e,n){let s=this.plan.book,r=e[0]*e[0]+e[2]*e[2];if(!s||r<1e-4)return 0;let o=((s.x-t[0])*e[0]+(s.z-t[2])*e[2])/r,l=t[1]+e[1]*o,c=n*2*this.tans()[1]/this.h*o;return o<.2||o>16||l<-c||l>s.height+c||Math.hypot(t[0]+e[0]*o-s.x,t[2]+e[2]*o-s.z)>s.hit+c||ks(this.plan,[t[0],t[2]],[s.x,s.z])<.999?0:o}pickPerson(t,e,n){let s=this.plan,r=2*this.tans()[1]/this.h,o=e[0]*e[0]+e[2]*e[2];if(o<1e-4)return null;let l=null;for(let c of s.people){let a=((c.x-t[0])*e[0]+(c.z-t[2])*e[2])/o;if(a<.4||a>14||l&&a>l.t)continue;let h=t[1]+e[1]*a,f=t[0]+e[0]*a-c.x,u=t[2]+e[2]*a-c.z,d=Math.hypot(f,u);(h<.1||h>(c.height||1.85)||d>(c.hit||.24)+n*r*a)&&(!c.hitProp||d>1.1||!c.hitProp(t,e))||ks(s,[t[0],t[2]],[c.x,c.z])<.999||(l={who:c,t:a})}return l}deepIn(t){return Be(t.psi,this.x,this.z)[1]>this.plan.r0+.2}pick(t,e,n=6){let s=[this.x,ft.eye+this.plan.floorY(this.x,this.z),this.z],r=this.ray(t,e),o=this.pickPerson(s,r,n),l=this.pickBook(s,r,n);if(l&&!(o&&o.t<l))return{kind:"book"};if(o)return{kind:"person",who:o.who};let c=this.pickItem(s,r,n);if(c)return{kind:"item",item:c};let a=this.cast(s,r);if(!a)return null;if(a.kind!=="floor"&&!a.roof&&a.t<5){let m=this.pickItem(s,r,46);if(m)return{kind:"item",item:m}}let h=this.plan,f=a.bay,u=f.wing,d=Sr(h,this.x,this.z);if(f.kind==="link"&&(a.from==="tunnel"||a.from==="hall"&&a.kind!=="floor"&&!a.roof&&a.y<=h.H+.1)){let m=f.link.kind==="stairs"&&!h.sub;if(a.kind!=="floor"||m&&Be(f.psi,a.x,a.z)[1]>h.R+ft.stairLand-.2||!Zi(h,a.x,a.z))return{kind:"link",bay:f}}if(a.kind==="floor"){if(f.kind==="rope"&&a.from==="tunnel")return{kind:"soon"};let m=a.x,_=a.z;if(!Zi(h,m,_)){let p=ms(h,m,_);if(Math.hypot(p[0]-m,p[1]-_)>1.7)return null;m=p[0],_=p[1]}for(let p of h.people){let g=m-p.x,y=_-p.z,S=Math.hypot(g,y),v=(p.space||.5)+.12;if(S>=v)continue;let w=Math.hypot(r[0],r[2])||1,b=S>.001?g/S:-r[0]/w,x=S>.001?y/S:-r[2]/w;m=p.x+b*(v+.04),_=p.z+x*(v+.04)}if(!Zi(h,m,_)){let p=ms(h,m,_);m=p[0],_=p[1]}return Math.hypot(m-this.x,_-this.z)<.25?null:{kind:"floor",x:m,z:_}}return a.from==="hall"?a.roof||a.y>h.H+.1?null:f.kind==="wing"?{kind:"room",wing:u}:f.kind==="rope"?{kind:"soon"}:f.kind==="entry"?{kind:"door"}:this.towards(a,r):a.from==="tunnel"?f.kind==="wing"?d===u.id&&this.deepIn(u)?{kind:"out",wing:u}:{kind:"room",wing:u}:f.kind==="rope"?{kind:"soon"}:f.kind==="entry"?{kind:"door"}:this.towards(a,r):d!==u.id||!this.deepIn(u)?{kind:"room",wing:u}:a.roof||a.y>ft.rail+.15?null:Be(u.psi,a.x,a.z)[1]<h.r0+.3?{kind:"out",wing:u}:this.towards(a,r)}towards(t,e){let n=Math.hypot(e[0],e[2]);if(n<.2||t.t*n<2.1)return null;let s=this.plan,r=t.x-e[0]/n*1.5,o=t.z-e[2]/n*1.5;if(!Zi(s,r,o)){let l=ms(s,r,o);r=l[0],o=l[1]}return Math.hypot(r-this.x,o-this.z)<.5?null:{kind:"wall",x:r,z:o,look:[t.x,ft.eye+Qe(t.y-ft.eye,-.25,.25),t.z]}}isAt(t){let e=this.x-t.pos[0],n=this.z-t.pos[2],s=e*t.nrm[0]+n*t.nrm[2],r=e*t.right[0]+n*t.right[2];return s>.3&&s<=this.stance(t).back+.5&&Math.abs(r)<Math.max(.5,t.ow*.3)&&Math.abs(de(Ve(this.x,this.z,t.pos[0],t.pos[2])-this.yaw))<.5}act(t){if(t)switch(t.kind){case"item":if(this.walk&&this.walk.item===t.item)return;if(!t.item.d){this.isAt(t.item)?this.say("empty",t.item):this.toItem(t.item);break}this.isAt(t.item)?this.say("quick",t.item):this.toItem(t.item);break;case"floor":this.goTo(t.x,t.z,{keep:!0,level:!0,ring:!0});break;case"wall":this.goTo(t.x,t.z,{point:t.look,ring:!0});break;case"room":this.toRoom(t.wing.id);break;case"out":this.toHall(t.wing);break;case"spot":this.goTo(t.x,t.z,{yaw:t.yaw});break;case"person":this.say("chat",t.who);break;case"book":this.toBook();break;case"soon":this.say("soon");break;case"door":this.toDoor();break;case"link":this.toLink(t.bay);break}}toItem(t){if(!t)return;if(t.wing&&t.wing.area!==this.plan.id){this.cross(xi(this.root,t.wing.area),()=>this.toItem(t));return}let e=this.stance(t);this.goTo(e.x,e.z,{item:t})}toRoom(t){let e=this.plan.wings.find(n=>n.id===t);if(e)this.goTo(e.enter.x,e.enter.z,{yaw:e.psi});else{let n=Wh(this.root,t);n&&this.cross(n,()=>this.toRoom(t))}}toHall(t){let e=this.plan,n=t||e.wings.find(r=>r.id===this.ctx.where);if(n){let r=Lt(n.psi,0,0,e.R-2.2);this.goTo(r[0],r[2],{yaw:de(n.psi+Math.PI)});return}let s=Lt(e.entry.psi,0,0,e.R*.45);this.goTo(s[0],s[2],{yaw:de(e.entry.psi+Math.PI)})}toRope(t){if(this.plan.sub){this.cross(this.root,()=>this.toRope(t));return}let e=this.plan;if(!e.rope)return;let n=Lt(e.rope.psi,0,0,Math.max(e.R-8.5,Math.min(e.R-3,(e.block||0)+1.1)));this.goTo(n[0],n[2],{yaw:e.rope.psi,pitch:.09,done:t})}viewSpot(){let t=this.plan,e=Lt(t.entry.psi,0,0,t.R*.6);return{x:e[0],z:e[2],yaw:de(t.entry.psi+Math.PI)}}midSpot(){let t=this.plan,e=Lt(t.entry.psi,0,0,Math.max(t.R*.22,(t.block||0)+1.1));return{x:e[0],z:e[2],yaw:de(t.entry.psi+Math.PI)}}walkIn(t,e){let n=this.plan,s=this.midSpot(),r=n.start;this.jump(r.x,r.z,r.yaw,t?.12:0),this.goTo(s.x,s.z,{yaw:s.yaw,done:e});let o=this.walk;if(!t||!o)return;let[l,,c]=Lt(n.entry.psi,0,0,n.R+ft.vest+t);this.x=l,this.z=c,o.path=Xh([[l,c],...o.path.pts]),o.prof=ip(o.path.len,0),o.approach=t}skipApproach(){if(!this.walk?.approach)return;let t=this.plan.start;this.jump(t.x,t.z,t.yaw)}toBook(){let t=this.plan.book;t&&this.goTo(t.read[0],t.read[1],{point:[t.x,.95,t.z],faced:()=>this.say("book")})}toDoor(t={}){if(this.plan.sub){this.cross(this.root,()=>this.toDoor(t));return}let e=this.plan,n=Lt(e.entry.psi,0,0,e.R+ft.vest-3.5);this.goTo(n[0],n[2],{yaw:e.entry.psi,brisk:!!t.brisk,done:()=>this.say("door")})}toView(){let t=this.viewSpot();this.goTo(t.x,t.z,{yaw:t.yaw})}tourStep(t){let e=this.plan.tour;if(!e.length)return;let n=this.walk&&this.walk.item||this.ctx.item,s=this.ctx.wing,r;n?r=e[(n.index+t+e.length)%e.length]:s?r=t>0?s.items[0]:s.items[s.items.length-1]:r=t>0?e[0]:e[e.length-1],this.toItem(r)}goTo(t,e,n={}){this.skipApproach();let s=this.plan;if(!Zi(s,t,e)){let m=ms(s,t,e);t=m[0],e=m[1]}let r=Math.hypot(t-this.x,e-this.z);this.zoomT=1,this.fling=!1,this.tele=null;let o={yaw:null,pitch:null};if(n.item){let m=n.item;o.yaw=m.yaw,o.pitch=this.pitchFor(m,Math.max(.5,(t-m.pos[0])*m.nrm[0]+(e-m.pos[2])*m.nrm[2]))}else n.point?(o.yaw=Ve(t,e,n.point[0],n.point[2]),o.pitch=Qe(Math.atan2(n.point[1]-ft.eye-s.floorY(t,e),Math.hypot(n.point[0]-t,n.point[2]-e)),-.5,.6)):n.yaw!=null?(o.yaw=de(n.yaw),o.pitch=n.pitch||0):n.keep?o.pitch=n.level?0:null:o.pitch=0;let l=Sr(s,t,e),c=s.wings.find(m=>m.id===l);if(c&&this.sharpenFor(c,t,e),r<.2){this.walk=null,this.ringTo(0,0,0),this.hold={yaw:o.yaw,pitch:o.pitch,tau:.22,cap:En.turn,faced:n.faced},n.done&&n.done();return}let a=Qf(s,[this.x,this.z],[t,e]);if(!a){this.fadeTo(t,e,o.yaw==null?this.yaw:o.yaw,o.pitch==null?0:o.pitch,n.done||n.faced);return}let h=Xh(a,s),f=0,u=this.walk;if(u&&u.t>0){let m=A0(u.prof,u.t),_=Ur(u.path,u.s),p=Ur(u.path,Math.min(u.path.len,u.s+.3)),g=Ur(h,Math.min(h.len,.3)),y=Math.hypot(p[0]-_[0],p[1]-_[1])||1,S=Math.hypot(g[0]-this.x,g[1]-this.z)||1;f=Math.max(0,m*((p[0]-_[0])*(g[0]-this.x)+(p[1]-_[1])*(g[1]-this.z))/(y*S))}let d=this.walk={path:h,prof:ip(h.len,f),t:0,s:0,n:0,foot:0,item:n.item||null,point:n.point||null,keep:!!n.keep&&a.length===2,end:o,user:!1,done:n.done||null,faced:n.faced||null,seen:!1,lastYaw:this.yaw,straight:a.length===2,rate:n.brisk?2.2:1,next:n.next||null};if(n.keep&&!d.keep&&(o.yaw=null),this.hold=null,!d.keep){let m=this.aimNow();m&&m.yaw!=null&&(d.t=-Qe((Math.abs(de(m.yaw-this.yaw))-.6)*.2,0,.5))}n.ring?this.ringTo(t,e,.9):this.ringTo(0,0,0),this.say("used","walk")}fadeTo(t,e,n,s,r){this.walk=null,this.hold=null,this.ringTo(0,0,0),this.tele={t:.17,x:t,z:e,yaw:n,pitch:s,done:r},this.say("fade",!0)}jump(t,e,n,s=0){let r=this.plan;if(!Zi(r,t,e)){let o=ms(r,t,e);t=o[0],e=o[1]}this.x=t,this.z=e,this.yaw=de(n),this.pitch=Qe(s,En.lo,En.hi),this.walk=null,this.hold=null,this.tele=null,this.fling=!1,this.vy=this.vp=0,this.zoom=this.zoomT=1,this.ringTo(0,0,0),this.refresh(!0)}paceSpot(t){let e=this.plan,n=-Math.sin(this.yaw)*t,s=-Math.cos(this.yaw)*t,r=[this.x,this.z],o=h=>{let f=[this.x+n*h,this.z+s*h];if(!Ao(e,r,f,.3))return!1;for(let u of e.people)if((u.x-f[0])*(u.x-f[0])+(u.z-f[1])*(u.z-f[1])<((u.space||.5)+.05)**2)return!1;return!0},l=2.2,c=l;if(!o(c)){let h=0,f=l;for(let u=0;u<6;u++){let d=(h+f)/2;o(d)?h=d:f=d}c=h}if(c>=.35)return[this.x+n*c,this.z+s*c];let a=ms(e,this.x+n*1.6,this.z+s*1.6);return Math.hypot(a[0]-this.x,a[1]-this.z)>.5&&Ao(e,r,[a[0],a[1]],.3)?[a[0],a[1]]:null}stepBack(){let t=this.paceSpot(-1);return t&&this.goTo(t[0],t[1],{keep:!0}),!!t}stepOn(){let t=this.paceSpot(1);return t&&this.goTo(t[0],t[1],{keep:!0,level:!0}),!!t}turn(t,e=!1){let n=this.hold&&this.hold.yaw!=null?this.hold.yaw:this.yaw;this.walk&&(this.walk.user=!0),this.fling=!1,this.hold={yaw:de(n+t),pitch:Math.abs(t)>2?0:null,tau:e?.12:.2,cap:e?5:4},this.say("used","look")}faceBay(t){let e=this.plan,n=h=>Lt(h.psi,0,0,e.R),s=h=>{let f=n(h);return Ve(this.x,this.z,f[0],f[2])},r=h=>{let f=n(h);return Math.hypot(f[0]-this.x,f[2]-this.z)<1.2},o=this.hold&&this.hold.bay||!this.walk&&this.ctx.bay||null,l=o&&!r(o)?s(o):this.hold&&this.hold.yaw!=null?this.hold.yaw:this.yaw,c=null,a=1/0;for(let h of e.bays){if(h.kind==="niche"||h.kind==="wall"||h===o||r(h))continue;let f=de(s(h)-l)*t;f<.03&&(f+=Math.PI*2),f<a&&(a=f,c=h)}c&&(this.walk&&(this.walk.user=!0),this.fling=!1,this.zoomT=1,this.hold={yaw:s(c),pitch:0,tau:.2,cap:4,bay:c},this.say("used","look"))}aimNow(){if(this.hold)return this.hold;let t=this.walk;if(!t||t.user)return null;let e=this._aim,n=t.path.len-t.s;if(e.cap=En.turn,t.item){let s=t.item,r=s.pos[0]-this.x,o=s.pos[2]-this.z;return((this.tick&3)===0||n<2.4)&&(t.seen=-(r*s.nrm[0]+o*s.nrm[2])>.3&&(n<2.4||this.sees(s))),t.seen?(e.yaw=Ve(this.x,this.z,s.pos[0],s.pos[2]),e.pitch=this.pitchFor(s,Math.hypot(r,o)),e.tau=.24):(e.yaw=this.ahead(t),e.pitch=0,e.tau=.26),e}if(t.keep)return e.yaw=null,e.pitch=t.end.pitch,e.tau=.35,e;if(t.point&&n>6)return e.yaw=this.ahead(t),e.pitch=0,e.tau=.28,e;if(t.point)return e.yaw=Ve(this.x,this.z,t.point[0],t.point[2]),e.pitch=Qe(Math.atan2(t.point[1]-ft.eye-this.plan.floorY(this.x,this.z),Math.hypot(t.point[0]-this.x,t.point[2]-this.z)),-.5,.6),e.tau=.3,e;if(e.yaw=t.end.yaw!=null&&n<Math.min(1.8,.45*t.path.len)?t.end.yaw:this.ahead(t),e.pitch=t.end.pitch==null?0:t.end.pitch,e.tau=.28,n>1){let s=this.plan,r=Ur(t.path,Math.min(t.path.len,t.s+2.2)),o=s.floorY(r[0],r[1])-s.floorY(this.x,this.z);o&&(e.pitch=Qe(Math.atan2(o,2.2)*.75,-.4,.4))}return e}ahead(t){if(t.path.len-t.s>.35){let e=Ur(t.path,Math.min(t.path.len,t.s+1.4+.22*Math.max(0,A0(t.prof,t.t)-6)));t.lastYaw=Ve(this.x,this.z,e[0],e[1])}return t.lastYaw}arrive(){let t=this.walk;if(this.walk=null,this.ring.to=0,!t.user){let e=t.end.yaw!=null?t.end.yaw:t.keep?null:t.lastYaw;this.hold={yaw:e,pitch:t.end.pitch,tau:.22,cap:En.turn,faced:t.faced}}this.refresh(!0),t.done&&t.done()}update(t){if(!this.plan)return!1;t=Math.min(Math.max(t,0),.1),this.tick++;let e=!1;if(this.tele){e=!0;let a=this.tele;a.t-=t,a.t<=0&&(this.jump(a.x,a.z,a.yaw,a.pitch),this.say("fade",!1),a.done&&a.done())}let n=this.walk;if(n&&(e=!0,n.t+=t*(n.rate||1),n.t>0)){let a=Math.min(n.path.len,E_(n.prof,n.t)),h=Ur(n.path,a),f=A0(n.prof,n.t);this.x=h[0],this.z=h[1],n.s=a,n.foot+=Math.min(f,np)*t*(n.rate||1);let u=Math.floor(n.foot/w_);u!==n.n&&(n.n=u,this.say("step",Math.min(f,np),this.floorAt(h[0],h[1])));for(let d of this.plan.links){let[m,_]=Be(d.psi,this.x,this.z);if(Math.abs(m)<lc+.4&&_>this.plan.R+d.link.own+.3){this.switchTo(d.link.area);break}}this.walk===n&&n.t>=n.prof.T&&this.arrive()}let s=this.drag&&this.drag.moved?null:this.aimNow();if(s){e=!0;let a=!this.walk;s.yaw!=null?([this.yaw,this.vy]=sp(this.yaw,this.vy,s.yaw,s.tau,s.cap,t,!0),(Math.abs(de(s.yaw-this.yaw))>.002||Math.abs(this.vy)>.01)&&(a=!1)):this.vy=0,s.pitch!=null?([this.pitch,this.vp]=sp(this.pitch,this.vp,s.pitch,s.tau,s.cap,t,!1),(Math.abs(s.pitch-this.pitch)>.002||Math.abs(this.vp)>.01)&&(a=!1)):this.vp=0;let{faced:h}=s;h&&this.hold===s&&Math.abs(de(s.yaw-this.yaw))<.015&&Math.abs(s.pitch-this.pitch)<.015&&(s.faced=null,h()),a&&this.hold===s&&(s.yaw!=null&&(this.yaw=de(s.yaw)),s.pitch!=null&&(this.pitch=s.pitch),this.hold=null,this.vy=this.vp=0,this.refresh(!0))}else if(this.fling){e=!0,this.yaw=de(this.yaw+this.vy*t),this.pitch+=this.vp*t;let a=Math.exp(-t/.28);this.vy*=a,this.vp*=a,Math.hypot(this.vy,this.vp)<.03&&(this.fling=!1,this.vy=this.vp=0)}this.pitch=Qe(this.pitch,En.lo,En.hi),Math.abs(this.zoomT-this.zoom)>.001?(e=!0,this.zoom+=(this.zoomT-this.zoom)*(1-Math.exp(-t/.1))):this.zoom=this.zoomT;let r=this.hov;if(r&&!this.drag&&!this.locked&&(r.dirty||e)){r.dirty=!1;let a=this.pick(r.x,r.y,4);this.walk||(a&&(a.kind==="floor"||a.kind==="wall"||a.kind==="spot")?this.ringTo(a.x,a.z,.5):this.ring.to=0),this.el&&(this.el.style.cursor=a?"pointer":"grab")}let o=this.ring;Math.abs(o.to-o.a)>.004?(o.a+=(o.to-o.a)*(1-Math.exp(-t/.1)),e=!0):o.a=o.to,(o.sx!==o.x||o.sz!==o.z||o.sa!==o.a)&&(this.world.setRing(o.x,o.z,o.a),o.sx=o.x,o.sz=o.z,o.sa=o.a);let l=this.last,c=this.fovNow();return(l.x!==this.x||l.z!==this.z||l.yaw!==this.yaw||l.pitch!==this.pitch||l.fov!==c)&&(this.world.place(this.x,this.z,this.yaw,this.pitch,c),l.x=this.x,l.z=this.z,l.yaw=this.yaw,l.pitch=this.pitch,l.fov=c,this.stale=!0),this.since+=t,this.stale&&this.since>.15&&this.refresh(!1),e||!!this.drag}floorAt(t,e){let n=this.spaceAt(t,e,this._a);return n&&n.kind==="room"?"oak":"stone"}ringTo(t,e,n){let s=this.ring;n>0&&(s.x=t,s.z=e),s.to=n}faced(t){let e=null,n=1/0;for(let s of t.items){let r=this.x-s.pos[0],o=this.z-s.pos[2],l=r*s.nrm[0]+o*s.nrm[2],c=r*s.right[0]+o*s.right[2];if(l<.6||l>s.maxBack+2.4||Math.abs(c)>s.ow/2+1.1)continue;let a=Math.abs(de(Ve(this.x,this.z,s.pos[0],s.pos[2])-this.yaw));if(a>30*Jn)continue;let h=a+.08*Math.abs(c)+.03*l-(s===this.ctx.item?.12:0);h<n&&(n=h,e=s)}return e}facedBay(t){let e=this.plan;if(t==="entry"&&Math.abs(de(this.yaw-e.entry.psi))<60*Jn)return e.entry;if(t.startsWith("link:")){let r=e.links.find(o=>"link:"+o.link.to===t);return r&&Math.abs(de(this.yaw-r.psi))<75*Jn?r:null}let n=null,s=Math.max(24*Jn,.55*e.step);for(let r of e.bays){if(r.kind==="niche"||r.kind==="wall"||Be(r.psi,this.x,this.z)[1]>e.R-.3)continue;let o=Lt(r.psi,0,0,e.R),l=Math.abs(de(Ve(this.x,this.z,o[0],o[2])-this.yaw));l<s&&(s=l,n=r)}return n}refresh(t){let e=this.plan,n=this.ctx,s=this.walk;this.since=0,this.stale=!1;let r=Sr(e,this.x,this.z),o=e.wings.find(f=>f.id===r)||null,l=null,c=null,a=n.canBack;s?s.item&&s.item.wing===o&&Math.hypot(s.item.pos[0]-this.x,s.item.pos[2]-this.z)<3.6&&(l=s.item):(o?l=this.faced(o):c=this.facedBay(r),a=!!this.paceSpot(-1));let h=!!s;n.where!==r&&(o&&this.sharpenFor(o,this.x,this.z),this.say("enter",r,o,n.where)),(t||n.where!==r||n.item!==l||n.bay!==c||n.canBack!==a||n.walking!==h)&&(this.ctx={where:r,wing:o,item:l,bay:c,canBack:a,walking:h,area:e},this.say("ctx",this.ctx))}sharpenFor(t,e,n){let s=r=>(r.pos[0]-e)*(r.pos[0]-e)+(r.pos[2]-n)*(r.pos[2]-n);this.world.sharpen(t.items.filter(r=>r.d).sort((r,o)=>s(r)-s(o)))}bookmark(){let t=this.plan,e=this.ctx,n={yaw:this.yaw,pitch:this.pitch,area:t.id},s=t.wings.find(r=>r.id===e.where);if(e.item&&this.isAt(e.item)&&(n.item=e.item.id),s){let[r,o]=Be(s.psi,this.x,this.z);n.room=s.id,n.lx=r,n.d=o-t.r0,n.rel=de(this.yaw-s.psi)}else{let r=this.bayAt.get(this.slot(Math.atan2(-this.x,-this.z))),[o,l]=Be(r.psi,this.x,this.z);n.bay=r.kind==="entry"?"entry":r.kind==="rope"?"rope":r.kind==="link"?"link:"+r.link.to:r.i,n.lx=o/t.R,n.d=l/t.R,n.rel=de(this.yaw-r.psi),(e.where==="entry"||l>t.R)&&(n.vest=l-t.R,n.lx=o)}return n}restore(t){let e=this.root,n=t&&t.item&&e.all.items.find(h=>h.id===t.item),s=n&&xi(e,n.wing.area)||t&&t.room&&Wh(e,t.room)||t&&t.area&&!t.room&&xi(e,t.area)||e;s!==this.plan&&(this.useArea(s),this.world.setArea(s),this.say("area",s));let r=s.start.x,o=s.start.z,l=s.start.yaw,c=t?t.pitch:0,a=t&&t.room&&s.wings.find(h=>h.id===t.room);if(n){let h=this.stance(n);r=h.x,o=h.z,l=n.yaw,c=this.pitchFor(n,h.back)}else if(a){let h=Lt(a.psi,t.lx,0,s.r0+Math.min(t.d,a.L-.8));r=h[0],o=h[2],l=a.psi+t.rel}else if(t&&t.bay!=null){let h=(t.bay==="entry"?s.entry:t.bay==="rope"?s.rope:typeof t.bay=="string"?s.links.find(u=>"link:"+u.link.to===t.bay):s.bays[Math.min(t.bay,s.bays.length-1)])||s.entry,f=t.vest!=null?Lt(h.psi,t.lx,0,s.R+t.vest):Lt(h.psi,t.lx*s.R,0,t.d*s.R);r=f[0],o=f[2],l=h.psi+t.rel}this.jump(r,o,l,c)}attach(t){this.el=t,t.addEventListener("pointerdown",e=>this.down(e)),t.addEventListener("pointermove",e=>this.move(e)),t.addEventListener("pointerup",e=>this.up(e,!1)),t.addEventListener("pointercancel",e=>this.up(e,!0)),t.addEventListener("pointerleave",e=>{e.pointerType==="mouse"&&!this.drag&&(this.hov=null,this.walk||(this.ring.to=0))}),t.addEventListener("wheel",e=>this.wheel(e),{passive:!1}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.style.cursor="grab"}grab(){this.walk&&(this.walk.user=!0),this.hold=null,this.fling=!1,this.vy=this.vp=0,this.say("used","look")}down(t){if(!(this.locked||t.pointerType==="mouse"&&t.button!==0)){try{this.el.setPointerCapture(t.pointerId)}catch{}if(this.ptr.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.fling&&(this.fling=!1,this.vy=this.vp=0),this.ptr.size===1)this.drag={id:t.pointerId,x0:t.clientX,y0:t.clientY,t0:t.timeStamp,moved:!1,touch:t.pointerType!=="mouse",trail:[]},this.drag.touch||(this.el.style.cursor="grabbing");else if(this.ptr.size===2){let[e,n]=[...this.ptr.values()];this.pinch={d0:Math.hypot(e.x-n.x,e.y-n.y)||1,z0:this.zoom,mx:(e.x+n.x)/2,my:(e.y+n.y)/2},this.drag&&(this.drag.moved=!0),this.grab()}}}move(t){let e=this.ptr.get(t.pointerId);if(!e){t.pointerType==="mouse"&&(this.hov={x:t.clientX,y:t.clientY,dirty:!0});return}let n=t.clientX-e.x,s=t.clientY-e.y;e.x=t.clientX,e.y=t.clientY;let r=2*this.tans()[1]/this.h;if(this.pinch&&this.ptr.size>=2){let[c,a]=[...this.ptr.values()],h=this.pinch,f=(c.x+a.x)/2,u=(c.y+a.y)/2;this.yaw=de(this.yaw+(f-h.mx)*r),this.pitch=Qe(this.pitch+(u-h.my)*r,En.lo,En.hi),h.mx=f,h.my=u,this.zoomAbout(f,u,Qe(h.z0*Math.hypot(c.x-a.x,c.y-a.y)/h.d0,1,En.zoom));return}let o=this.drag;if(!o||o.id!==t.pointerId)return;if(!o.moved){if(Math.hypot(t.clientX-o.x0,t.clientY-o.y0)<(o.touch?9:5))return;o.moved=!0,this.grab()}let l=o.touch&&this.w<this.h?1.35:1;for(this.yaw=de(this.yaw+n*r*l),this.pitch=Qe(this.pitch+s*r,En.lo,En.hi),o.trail.push([t.timeStamp,n*r*l,s*r]);o.trail.length>12;)o.trail.shift()}up(t,e){if(!this.ptr.has(t.pointerId))return;this.ptr.delete(t.pointerId);try{this.el.releasePointerCapture(t.pointerId)}catch{}if(this.pinch){if(this.ptr.size<2){this.pinch=null;let h=[...this.ptr.entries()][0];this.drag=h?{id:h[0],x0:h[1].x,y0:h[1].y,t0:t.timeStamp,moved:!0,touch:!0,trail:[]}:null}return}let n=this.drag;if(!n||n.id!==t.pointerId||(this.drag=null,n.touch||(this.el.style.cursor="grab"),e))return;if(!n.moved){t.timeStamp-n.t0<700&&this.tap(t.clientX,t.clientY,n.touch);return}let s=0,r=0,o=t.timeStamp;for(let[h,f,u]of n.trail)t.timeStamp-h<90&&(s+=f,r+=u,o=Math.min(o,h));let l=Math.max(.03,(t.timeStamp-o)/1e3+.016),c=s/l,a=r/l;Math.hypot(c,a)>.25&&(this.vy=Qe(c,-5,5),this.vp=Qe(a,-5,5),this.fling=!0)}zoomAbout(t,e,n){let[s,r]=this.tans(),o=2*t/this.w-1,l=1-2*e/this.h;this.zoom=this.zoomT=n;let[c,a]=this.tans();this.yaw=de(this.yaw-(Math.atan(o*s)-Math.atan(o*c))),this.pitch=Qe(this.pitch+(Math.atan(l*r)-Math.atan(l*a)),En.lo,En.hi)}wheel(t){if(t.preventDefault(),this.locked)return;let e=Qe(this.zoomT*Math.exp(-t.deltaY*(t.ctrlKey?.01:.0016)),1,En.zoom);e!==this.zoom&&(this.grab(),this.zoomAbout(t.clientX,t.clientY,e))}tap(t,e,n){this.locked||this.say("tap")===!0||this.act(this.pick(t,e,n?16:5))}key(t){if(this.locked||t.metaKey||t.ctrlKey||t.altKey)return!1;switch(t.key){case"ArrowUp":case"w":case"W":return this.stepOn(),!0;case"ArrowDown":case"s":case"S":return this.stepBack(),!0;case"ArrowLeft":case"a":case"A":return this.turn(30*Jn,!0),!0;case"ArrowRight":case"d":case"D":return this.turn(-30*Jn,!0),!0}return!1}};var A_="http://www.w3.org/2000/svg",hc="#e6dcc4",rp=["#2b2623","#8a5a2c","#c3c7cd","#d9a520"],ri=ft.archW/2,we=i=>String(i).split(/\s+/).filter(Boolean).map(t=>"h3-"+t).join(" ");function ee(i,t,...e){let n=document.createElement(i);t&&(n.className=we(t));for(let s of e)s!=null&&n.append(s);return n}function dn(i,t,...e){let n=ee("button",i,...e);return n.type="button",t&&n.setAttribute("aria-label",t),n}function Bn(i,t){let e=document.createElementNS(A_,i);for(let n in t)e.setAttribute(n,n==="class"?we(t[n]):t[n]);return e}var R_={back:["M15 5l-7 7 7 7"],next:["M9 5l7 7-7 7"],close:["M6 6l12 12M18 6L6 18"],more:["M7 14.5l5-5 5 5"],map:["M9 4.5L3.5 6.5v13L9 17.5l6 2 5.5-2v-13L15 6.5l-6-2z","M9 4.5v13M15 6.5v13"],sndOn:["M4 9.5v5h3.2l4.8 4v-13l-4.8 4H4z","M15.6 9.2a4 4 0 010 5.6M18.2 6.6a7.6 7.6 0 010 10.8"],sndOff:["M4 9.5v5h3.2l4.8 4v-13l-4.8 4H4z","M16.2 9.6l4.8 4.8M21 9.6l-4.8 4.8"],arch:["M6.5 20V11a5.5 5.5 0 0111 0v9"],person:["M12 4.5a3.2 3.2 0 110 6.4 3.2 3.2 0 010-6.4z","M5.5 20v-1.5a6.5 6.5 0 0113 0V20"],book:["M12 6Q6 3 2.5 5v14Q7 17 12 20Q17 17 21.5 19V5Q16 3 12 6v14"],zoom:["M10.5 4a6.5 6.5 0 110 13 6.5 6.5 0 010-13z","M15.5 15.5L21 21M8 10.5h5M10.5 8v5"]};function Kn(i,t){let e=Bn("svg",{viewBox:"0 0 24 24",class:"ic"+(t?" "+t:""),"aria-hidden":"true"});for(let n of R_[i])e.append(Bn("path",{d:n}));return e}var C_=i=>(i.first?i.when:i.who||i.when)||"",I_=i=>new Date(i).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),op=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},P_=()=>{try{return window.matchMedia("(pointer: coarse)").matches}catch{return!0}},uc=class{constructor(t,e){this.root=t,this.app=e,this.plan=null,this.ctx=null,this.open="",this.quick=null,this.hintOn=!1,this.tt=0,this.ht=0,this.capKey="",this.make()}make(){let{nav:t}=this.app,e=()=>this.app.sound.tick(),n=(o,l,c)=>(o.addEventListener("click",a=>{a.stopPropagation(),c||e(),l(a)}),o);this.veil=ee("div","veil"),this.backTxt=ee("b"),this.backBtn=n(dn("leave","Leave museum",Kn("back"),this.backTxt),()=>this.goBack()),this.top=ee("div","top",this.backBtn),this.paintBtn=n(dn("paint","",ee("b","","Paint more")),()=>this.app.paintMore&&this.app.paintMore()),this.paintBtn.hidden=!0,this.visN=ee("b","","0"),this.visT=ee("span","","visitors"),this.vis=n(dn("vis","",Kn("person"),this.visN,this.visT),()=>this.visInfo()),this.vis.setAttribute("aria-expanded","false"),this.visCard=ee("div","visinfo"),this.visCard.setAttribute("role","status"),this.top.append(this.vis,this.paintBtn,this.visCard),this.toastEl=ee("div","toast"),this.toastEl.setAttribute("role","status"),this.hint=ee("div","hint","Drag to look around. "+(P_()?"Tap":"Click")+" where you want to go."),this.capTitle=ee("b"),this.capMore=Kn("more","more"),this.capMid=n(dn("mid","",ee("span","txt",this.capTitle),this.capMore),()=>this.capTap()),this.capGo=n(dn("go","","Go in"),()=>{let o=this.ctx&&this.ctx.bay;o&&o.wing?t.toRoom(o.wing.id):o&&o.kind==="link"&&t.toLink(o)}),this.capPrev=n(dn("arrow","Previous",Kn("back")),()=>this.capStep(-1)),this.capNext=n(dn("arrow","Next",Kn("next")),()=>this.capStep(1)),this.cap=ee("div","cap",this.capPrev,this.capMid,this.capGo,this.capNext),this.place=n(dn("place","Exhibits",Kn("map"),ee("b","","Exhibits")),()=>this.show("rooms")),this.foot=ee("div","foot",this.cap,ee("div","low",this.place)),this.guestName=ee("b");let s=n(dn("read","",ee("span","stamp",Kn("book")),ee("span","",this.guestName,ee("small","","Read guest book")),Kn("next")),()=>this.readBook(this.focused.guest.index));this.link=ee("div","guest",s,n(dn("ib","Close guest link",Kn("close")),()=>this.closeGuest())),this.link.hidden=!0,this.qBody=ee("div","qbody"),this.qv=ee("div","quick",n(dn("x","Close",Kn("close")),()=>this.closeQuick()),this.qBody),this.scrim=ee("div","scrim"),this.scrim.addEventListener("click",()=>{this.open&&this.hide()});let r=(o,l)=>{let c=ee("div","body"),a=n(dn("x","Close",Kn("close")),()=>this.hide()),h=ee("div","sheet "+o,ee("header","",ee("h2","",l),a),c);return h.setAttribute("role","dialog"),h.setAttribute("aria-label",l),{s:h,body:c,x:a}};this.rooms=r("rooms","Exhibits"),this.rooms.body.classList.add("scroll"),this.bubName=ee("b"),this.bubText=ee("span"),this.bub=ee("div","bub",this.bubName,this.bubText),this.bub.setAttribute("role","status"),this.talker=null,this.root.append(this.veil,this.top,this.toastEl,this.hint,this.bub,this.foot,this.link,this.qv,this.scrim,this.rooms.s)}guest(){return this.app.visit||null}hallName(){let t=this.guest();return t?t.hall:"Lobby"}setPlan(t){this.plan=t,this.capKey="",this.hush(),this.quick&&this.closeQuick(!1)}syncGuest(t){this.focused&&this.focused!==t&&this.closeGuest();let e=this.plan,n=e.all.people.filter(s=>!e.deco||!s.wing||s.wing.id!==e.deco).length;this.visN.textContent=n.toLocaleString("en-US"),this.visT.textContent=n===1?"visitor":"visitors",this.vis.setAttribute("aria-label",n+(n===1?" visitor":" visitors")+(this.guest()?" in this museum":" in your museum"))}area(){this.capKey="",this.hush(),this.closeGuest(),this.quick&&this.closeQuick(!1)}toast(t){let e=this.toastEl;e.textContent=t,e.classList.add(we("on")),clearTimeout(this.tt),this.tt=setTimeout(()=>e.classList.remove(we("on")),2e3)}visInfo(t=!this.visCard.classList.contains(we("on"))){let e=this.visCard;if(t){let n=this.app.visits||{},s=n.perDrop||10,r=n.capH||24;e.replaceChildren(ee("b","","Visitors")),this.guest()||e.append(ee("p","","Every "+s+" visitors leave you a paint drop."),ee("p","","They keep coming while you're away, up to "+r+" hours' worth.")),e.append(ee("p","","More paintings, better frames and nicer decorated rooms bring more people.")),this.hush(),this.quick&&this.closeQuick(!1),this.hintStop(),clearTimeout(this.vt),this.vt=setTimeout(()=>this.visInfo(!1),9e3)}else clearTimeout(this.vt);e.classList.toggle(we("on"),t),this.vis.setAttribute("aria-expanded",t?"true":"false")}readBook(t){this.visInfo(!1),this.hush(),this.hintStop(),this.closeGuest(),t==null?this.app.guestBook():this.app.guestBook(t)}focusGuest(t){this.app.sound.tick(),this.hintStop(),this.hush(),this.visInfo(!1);let{nav:e}=this.app,{x:n,z:s,yaw:r,cx:o,cz:l,height:c,guest:a}=t;op()?e.jump(o,l,r,Math.atan2(c/2-ft.eye,Math.hypot(n-o,s-l))):e.goTo(o,l,{point:[n,c/2,s],brisk:!0}),this.focused=t,this.guestName.textContent=a.name,this.link.hidden=!1,this.foot.classList.add(we("away")),document.body.classList.add("h3guest"),this.busy()}closeGuest(){this.focused&&(this.focused=null,this.link.hidden=!0,this.foot.classList.remove(we("away")),document.body.classList.remove("h3guest"),this.busy())}chat(t){let e=this.plan;if(!e||!t)return;if(t.guest){this.focusGuest(t);return}let n=Xd(this.app.nav.plan||e,t);if(!n)return;this.app.sound.tick(),this.quick&&this.closeQuick(!1),this.hintStop(),this.bubName.textContent=Ho(t).name,this.bubText.textContent=n,this.talker=t;let s=this.bub;s.classList.remove(we("on")),s.offsetWidth,s.classList.add(we("on")),this.placeBub(),clearTimeout(this.bt),this.bt=setTimeout(()=>this.hush(),3200+n.length*45)}soon(){this.guest()?this.toast("More rooms coming"):this.app.soon()}hush(){clearTimeout(this.bt),this.talker=null,this.bub.classList.remove(we("on"))}placeBub(){let t=this.talker;if(!t)return;let e=this.app.project(t.x,(t.height||1.8)+.15,t.z);if(!e){this.hush();return}let n=this.bub,s=this.root.clientWidth||window.innerWidth,r=Math.min(n.offsetWidth/2,s/2-10),o=Math.max(10+r,Math.min(s-10-r,e.x));n.style.left=o+"px",n.style.top=Math.max(n.offsetHeight+70,e.y)+"px",n.style.setProperty("--tail",e.x-o+"px")}fade(t){this.veil.classList.toggle(we("on"),!!t)}day(t){this.veil.classList.toggle(we("day"),!!t),this.veil.classList.toggle(we("on"),!!t),this.busy()}busy(){document.body.classList.toggle("h3card",!!(this.focused||this.quick||this.open||this.veil.classList.contains(we("day"))))}used(t){this.closeGuest(),t==="walk"&&this.hintOn&&this.hintStop()}hintStart(){this.hintOn=!0,this.hint.classList.add(we("on")),clearTimeout(this.ht),this.ht=setTimeout(()=>this.hintStop(),12e3)}hintStop(){this.hintOn=!1,this.hint.classList.remove(we("on")),clearTimeout(this.ht)}reset(){this.closeGuest(),this.quick&&this.closeQuick(!1),this.open&&(this[this.open].s.classList.remove(we("on")),this.scrim.classList.remove(we("on")),this.top.inert=this.foot.inert=!1,this.open=""),this.hintStop(),this.day(!1),this.hush(),this.visInfo(!1),this.toastEl.classList.remove(we("on")),this.app.nav.locked=!1,this.leaving=!1}syncPaint(){this.paintBtn.hidden=!this.app.paintMore}goBack(){if(this.visCard.classList.contains(we("on"))){this.visInfo(!1);return}if(this.quick){this.closeQuick();return}let t=this.app.nav;if(this.leaving||t.locked||op()){this.leaving=!1,this.app.leave();return}this.leaving=!0,this.hintStop(),t.toDoor({brisk:!0})}layout(){let t=this.quick?this.qv:this.foot,e=getComputedStyle(t),n=this.top.offsetTop+this.top.offsetHeight+8,s=t.offsetHeight+(parseFloat(e.bottom)||0)+8;this.app.nav.inset={top:n,bottom:s}}setCtx(t){this.ctx=t;{let e="Leave museum";this.backBtn.setAttribute("aria-label",e),this.backTxt.textContent=this.guest()?e:""}this.caption(t),this.quick&&!t.walking&&t.item!==this.quick&&this.closeQuick(!1)}caption(t){let e="hall",n=(this.app.nav.plan||{}).sub?this.app.nav.plan.name:this.hallName();if(t.item)e="pic",n=t.item.d?t.item.p.name:"Empty frame";else if(t.wing)e="room",n=t.wing.x.name;else if(t.walking){this.cap.classList.add(we("moving"));return}else t.bay&&t.bay.kind==="wing"?(e="arch",n=t.bay.wing.x.name):t.bay&&t.bay.kind==="rope"?(e="note",n="Coming soon"):t.bay&&t.bay.kind==="link"?(e="arch",n=t.bay.link.name):t.bay&&t.bay.kind==="entry"&&(e="note",n="Way out");this.cap.classList.remove(we("moving"));let s=e+"|"+n;if(s===this.capKey)return;this.capKey=s,this.cap.dataset.mode=e,this.capTitle.textContent=n;let r=e==="pic"||e==="room";this.capPrev.setAttribute("aria-label",r?"The picture before":"Turn to the arch on the left"),this.capNext.setAttribute("aria-label",r?"The next picture":"Turn to the arch on the right"),this.capMid.setAttribute("aria-label",e==="pic"?"About "+n:e==="arch"?"Go in to "+n:n)}capTap(){let t=this.ctx;if(t)if(t.item)this.openQuick(t.item);else{if(t.wing||!t.bay)return;t.bay.wing?this.app.nav.toRoom(t.bay.wing.id):t.bay.kind==="link"?this.app.nav.toLink(t.bay):t.bay.kind==="rope"?this.soon():t.bay.kind==="entry"&&this.app.nav.toDoor()}}capStep(t){let e=this.ctx,n=this.app.nav;e&&(e.wing||e.item||n.walk&&n.walk.item)?n.tourStep(t):n.faceBay(-t)}openQuick(t){if(!t)return;if(this.visInfo(!1),!t.d){this.guest()?this.toast("Not painted yet"):this.app.pick&&this.app.pick(t.x.id);return}let e=t.p,n=this.qBody,s=ee("div","tiers");if(n.replaceChildren(ee("h2","",e.name)),t.d){e.by&&n.append(ee("p","","Inspired by "+e.by+(e.year?", "+String(e.year).replace(/^c\.\s*/,""):"")));let r=this.guest();n.append(ee("p","you","Painted by "+(r?r.by:"you")+" \xB7 "+I_(t.d.at))),Gh.forEach(([,a,h],f)=>{let u=ee("i");u.style.background=rp[f+1],s.append(ee("span","tier"+(t.stars===f+1?" on":""),u,h+" "+a+"%"))});let o=dn("btn","","Repaint"),l=dn("btn gold","","Share"),c=dn("btn look","See it full screen",Kn("zoom"),ee("span","","Look closer"));c.addEventListener("click",a=>{a.stopPropagation(),this.app.view&&this.app.view(t.src)}),o.addEventListener("click",a=>{a.stopPropagation(),this.app.repaint(t.src)}),l.addEventListener("click",a=>{a.stopPropagation(),this.app.share(t.src)}),r?n.append(s,...this.app.canView?[c]:[]):n.append(s,c,ee("div","row",o,l))}else{let r=dn("btn gold","","Paint it");r.addEventListener("click",o=>{o.stopPropagation(),this.app.paint(t.src)}),n.append(ee("p","","Not painted yet"),ee("div","row",r))}this.quick=t,this.app.quick(t.src),this.qv.classList.add(we("on")),this.foot.classList.add(we("away")),this.busy(),this.hintStop(),this.layout(),this.app.nav.toItem(t)}closeQuick(t=!0){let e=this.quick;if(!e)return;this.quick=null,this.app.quick(null),this.qv.classList.remove(we("on")),this.foot.classList.remove(we("away")),this.busy(),this.layout();let n=this.app.nav;t&&!n.walk&&n.ctx.item===e&&n.toItem(e)}tapped(){return this.leaving=!1,this.closeGuest(),this.visCard.classList.contains(we("on"))?(this.visInfo(!1),!0):(this.talker&&this.hush(),this.quick?(this.closeQuick(),!0):!1)}show(t){this.closeGuest(),this.visInfo(!1),this.quick&&this.closeQuick(!1),this.open&&this[this.open].s.classList.remove(we("on")),this.fillRooms(),this.open=t,this.scrim.classList.add(we("on")),this[t].s.classList.add(we("on")),this[t].body.scrollTop=0,this.top.inert=this.foot.inert=!0,this.busy(),this.app.nav.locked=!0,this.hintStop();try{this[t].x.focus({preventScroll:!0})}catch{}}hide(){if(!this.open)return;this[this.open].s.classList.remove(we("on")),this.scrim.classList.remove(we("on")),this.top.inert=this.foot.inert=!1,this.open="",this.busy(),this.app.nav.locked=!1,this.leaving=!1}key(t){return t.metaKey||t.ctrlKey||t.altKey?!1:t.key==="Escape"&&this.focused?(this.closeGuest(),!0):t.key==="Escape"?this.open?(this.hide(),!0):this.quick?(this.closeQuick(),!0):(this.goBack(),!0):t.key==="m"||t.key==="M"?(this.open==="rooms"?this.hide():this.open||this.show("rooms"),!0):!1}fillRooms(){let t=this.plan,e=this.app.nav,n=e.plan||t,s=this.ctx||{},r=s.wing?s.wing.id:"hall",o=C=>()=>{this.app.sound.tick(),this.hide(),C()},l=1/0,c=-1/0,a=1/0,h=-1/0,f=(C,B)=>B.map(([A,U])=>{let P=Lt(C,A,0,U);return l=Math.min(l,P[0]),c=Math.max(c,P[0]),a=Math.min(a,P[2]),h=Math.max(h,P[2]),P[0].toFixed(2)+","+P[2].toFixed(2)}).join(" "),u=Bn("svg",{class:"map",role:"img","aria-label":this.guest()?"A plan of the museum":"A plan of your museum"}),d=(C,B,A,U,P)=>{let D=Bn("polygon",{points:C,class:B});return A&&(D.style.fill=A),U&&(D.addEventListener("click",U),D.setAttribute("role","button"),D.setAttribute("aria-label",P)),u.append(D),D},m=C=>[[-ri,n.R-.3],[-ri,C],[ri,C],[ri,n.R-.3]];n.rope&&d(f(n.rope.psi,m(n.R+3.4)),"soon","",o(()=>this.soon()),"Coming soon"),n.sub||d(f(n.entry.psi,m(n.R+ft.vest)),"stone",hc);let _=[],p=n.wings.length>8,g=(C,B,A,U,P)=>{let[D,,I]=Lt(C,0,0,(B+A)/2),R=90-C*180/Math.PI,z=R>90?R-180:R,O=Bn("text",{class:"map-name"+P,x:D,y:I,"font-size":Math.min(2.15,(A-B-1)/(U.length*.65)),transform:`rotate(${z} ${D} ${I})`,"aria-hidden":"true"});O.textContent=U,u.append(O)};for(let C of n.bays)if(C.kind==="link"){let B=ft.galW/2,A=n.r0+11,U=o(()=>e.toLink(C)),P=C.link.area.sub?C.link.name:this.hallName();if(d(f(C.psi,[[-ri,n.R-.3],[-ri,n.r0],[-B,n.r0],[-B,A],[B,A],[B,n.r0],[ri,n.r0],[ri,n.R-.3]]),"stone",hc,U,P),p){let[D,,I]=Lt(C.psi,0,0,A);_.push({name:P,x:D,z:I,open:U})}else g(C.psi,n.r0,A,P," map-hall")}for(let C of n.wings){let B=[[-ri,n.R-.3],[-ri,C.r0],[-C.hw,C.r0],[-C.hw,C.r1],[C.hw,C.r1],[C.hw,C.r0],[ri,C.r0],[ri,n.R-.3]];if(d(f(C.psi,B),"room"+(r===C.id?" here":""),C.color,o(()=>e.toRoom(C.id)),C.x.name),p){let[A,,U]=Lt(C.psi,0,0,C.r1);_.push({name:C.x.name,x:A,z:U,open:o(()=>e.toRoom(C.id))})}else g(C.psi,C.r0,C.r1,C.x.name,"")}let y=[];for(let C=0;C<n.N;C++){let B=(C+.5)*n.step;y.push([-Math.sin(B)*n.Rc,Math.cos(B)*n.Rc])}d(f(0,y),"stone"+(r==="hall"?" here":""),hc,o(()=>e.toView()),n.sub?n.name:this.hallName());let S=Math.max(c-l,h-a),v=Math.max(.5,S*.019),w=Math.max(2.2,S*.085),b=e.yaw,x=C=>(e.x-Math.sin(b+C)*w).toFixed(2)+","+(e.z-Math.cos(b+C)*w).toFixed(2);u.append(Bn("polygon",{points:e.x.toFixed(2)+","+e.z.toFixed(2)+" "+x(.42)+" "+x(-.42),class:"cone"})),u.append(Bn("circle",{cx:e.x.toFixed(2),cy:e.z.toFixed(2),r:v.toFixed(2),class:"me"}));let M=S*.045+.6;p?this.mapCallouts(u,_,[l-M,a-M,c-l+2*M,h-a+2*M]):u.setAttribute("viewBox",[l-M,a-M,c-l+2*M,h-a+2*M].map(C=>C.toFixed(2)).join(" "));let T=(C,B,A,U,P,D)=>{let I=dn("rrow "+C,"",B,ee("span","t",ee("b","",A),U?ee("small","",U):null),D?ee("span","pill","You are here"):null);return P?I.addEventListener("click",P):I.setAttribute("aria-disabled","true"),I},E=ee("div","rlist");for(let C of t.areas){let B=C===n,A=B&&r==="hall",U=ee("span","tile",Kn("arch"));U.style.background=hc,E.append(T(A?"here":"",U,C.sub?C.name:this.hallName(),"",o(()=>{B?e.toView():e.cross(C,()=>{let P=e.midSpot();e.goTo(P.x,P.z,{yaw:P.yaw})})}),A))}for(let C of t.areas){let B=C===n;t.areas.length>1&&C.wings.length&&E.append(ee("h3","rgroup",C.sub?C.name:this.hallName()));for(let A of C.wings){let U=ee("span","tile"),P=A.hero,D=B&&r===A.id;U.style.background=A.color;let I=P&&P.d?this.app.thumb(P):null;I?(I.className=we("cover"),I.style.outlineColor=rp[Math.max(0,P.stars)],U.append(I)):U.append(ee("i","cover")),E.append(T(D?"here":"",U,A.x.name,C_(A.x),o(()=>e.toRoom(A.id)),D))}}E.append(T("soon",ee("span","tile blank"),"Coming soon","",o(()=>this.soon()),!1));let L=this.rooms.body;if(L.replaceChildren(u,E),!this.guest()&&this.app.arrange){let C=ee("div","manage"),B=(A,U,P)=>{let D=dn("btn "+A,"",U);D.addEventListener("click",o(P)),C.append(D)};this.app.canAdd&&B("gold add","Add exhibit",()=>this.soon()),B("arrange","Arrange exhibits",this.app.arrange),L.prepend(C)}}mapCallouts(t,e,[n,s,r,o]){let l=[e.filter(d=>d.x<0),e.filter(d=>d.x>=0)],c=Math.max(216,25*Math.max(...l.map(d=>d.length))),a=Math.min(138/r,(c-16)/o),h=160-(n+r/2)*a,f=c/2-(s+o/2)*a,u=Bn("g",{transform:`translate(${h} ${f}) scale(${a})`});u.append(...t.children),t.append(u),t.classList.add(we("map-crowded")),t.setAttribute("viewBox",`0 0 320 ${c}`),l.forEach((d,m)=>{let _=y=>Math.atan2(y.z,Math.abs(y.x));d.sort((y,S)=>_(y)-_(S));let p=m?274:46,g=m?230:90;d.forEach((y,S)=>{let v=c*(S+.5)/d.length,w=Bn("line",{class:"map-leader",x1:h+y.x*a,y1:f+y.z*a,x2:g,y2:v}),b=Bn("g",{class:"map-callout",role:"button","aria-label":y.name});b.addEventListener("click",y.open);let x=Bn("rect",{x:p-44,y:v-12,width:88,height:24,fill:"transparent"}),M=Bn("text",{class:"map-name",x:p,y:v,"aria-hidden":"true"}),T=y.name.indexOf(" ");if(y.name.length>14&&T>0){let E=Bn("tspan",{x:p,y:v-5.5}),L=Bn("tspan",{x:p,y:v+5.5});E.textContent=y.name.slice(0,T+1),L.textContent=y.name.slice(T+1),M.append(E,L)}else M.textContent=y.name;b.append(x,M),t.append(w,b)})})}};var L_=(i,t,e)=>Math.max(t,Math.min(e,i));function N_(i,t,e,n){let s=i.sampleRate,r=Math.floor(s*t),o=Math.floor(s*e),l=i.createBuffer(2,r,s);for(let c=0;c<2;c++){let a=l.getChannelData(c),h=0;for(let f=o;f<r;f++){let u=(f-o)/(r-o),d=1-n*u;h+=(Math.random()*2-1-h)*Math.max(.03,.55*d*d),a[f]=h*Math.exp(-6.9*u)}}return l}function D_(i,t){let e=Math.floor(i.sampleRate*t),n=i.createBuffer(1,e,i.sampleRate),s=n.getChannelData(0);for(let r=0;r<e;r++)s[r]=Math.random()*2-1;return n}function k_(i,t){let e=i.sampleRate,n=Math.floor(e*t),s=Math.floor(e*.4),r=new Float32Array(n+s),o=0;for(let a=0;a<n+s;a++)o=(o+.02*(Math.random()*2-1))/1.02,r[a]=o*3.5;let l=i.createBuffer(1,n,e),c=l.getChannelData(0);for(let a=0;a<n;a++)c[a]=a<s?r[a]*(a/s)+r[n+a]*(1-a/s):r[a];return l}var fc=class{constructor(t=!0){this.on=!!t,this.ctx=null,this.side=1,this.space="hall",this.last=0}start(t){if(this.ctx)return this.wake(),!0;try{let e=window.AudioContext||window.webkitAudioContext;if(!t&&!e)return!1;this.ctx=t||new e,this.test=!!t,this.wire()}catch{return this.ctx=null,!1}return this.wake(),!0}soon(t){if(this.test){t();return}this.wait=(this.wait||0)+1,setTimeout(()=>{try{t()}catch{}},60*this.wait)}wake(){let t=this.ctx;if(t&&t.state==="suspended"&&t.resume)try{let e=t.resume();e&&e.catch&&e.catch(()=>{})}catch{}}rest(){let t=this.ctx;if(t&&t.state==="running"&&t.suspend)try{let e=t.suspend();e&&e.catch&&e.catch(()=>{})}catch{}}wire(){let t=this.ctx,e=this.out=t.createGain();e.gain.value=this.on?.9:0;let n=t.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=12,n.ratio.value=3,n.attack.value=.004,n.release.value=.22,e.connect(n),n.connect(t.destination);let s=this.bus=t.createGain();s.connect(e);let r=(a,h,f,u)=>{let d=t.createGain(),m=t.createConvolver(),_=t.createGain();return this.soon(()=>{m.buffer=N_(t,a,h,f)}),d.gain.value=0,_.gain.value=u,s.connect(d),d.connect(m),m.connect(_),_.connect(e),d};this.sendHall=r(2.8,.014,.72,.9),this.sendRoom=r(1.15,.006,.8,.8),this.noise=D_(t,1.5);let o=t.createBufferSource(),l=t.createBiquadFilter(),c=this.tone=t.createGain();o.loop=!0,l.type="lowpass",l.frequency.value=240,c.gain.value=.028,o.connect(l),l.connect(c),c.connect(e),this.soon(()=>{o.buffer=k_(t,4),o.start()}),this.setSpace(this.space,!0)}get live(){return!!this.ctx&&this.on&&(this.test||this.ctx.state==="running")}setOn(t){if(this.on=!!t,this.on&&!this.ctx){this.start();return}if(!this.ctx)return;let e=this.ctx.currentTime;this.out.gain.cancelScheduledValues(e),this.out.gain.setTargetAtTime(this.on?.9:0,e,.04),this.on&&this.wake()}setSpace(t,e){if(this.space=t,!this.ctx)return;let n=this.ctx.currentTime,s=e?.001:.3,r=t==="hall";this.sendHall.gain.setTargetAtTime(r?.5:.07,n,s),this.sendRoom.gain.setTargetAtTime(r?0:.42,n,s)}step(t=3,e="stone",n){if(!this.live)return;let s=this.ctx,r=n??s.currentTime+.004,o=e==="oak",l=L_(.45+t*.12,.5,1)*(.84+Math.random()*.32),c=.94+Math.random()*.12;this.side=-this.side;let a=this.bus;if(s.createStereoPanner){let _=s.createStereoPanner();_.pan.value=this.side*.14,_.connect(this.bus),a=_}let h=(_,p,g,y,S,v)=>{let w=s.createOscillator(),b=s.createGain();w.type=_,w.frequency.setValueAtTime(p*c,r),w.frequency.exponentialRampToValueAtTime(g*c,r+v*.8),b.gain.setValueAtTime(1e-4,r),b.gain.linearRampToValueAtTime(y*l,r+S),b.gain.exponentialRampToValueAtTime(1e-4,r+v),w.connect(b),b.connect(a),w.start(r),w.stop(r+v+.02)};o?(h("sine",150,84,.2,.005,.12),h("triangle",310,250,.075,.003,.05)):(h("sine",190,112,.17,.004,.09),h("triangle",450,380,.07,.002,.035));let f=s.createBufferSource(),u=s.createBiquadFilter(),d=s.createGain(),m=o?.08:.055;f.buffer=this.noise,f.loop=!0,u.type="bandpass",u.frequency.value=(o?720:1900)*c,u.Q.value=o?1.2:.8,d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime((o?.085:.06)*l,r+.003),d.gain.exponentialRampToValueAtTime(1e-4,r+m),f.connect(u),u.connect(d),d.connect(a),f.start(r,Math.random()*1.2),f.stop(r+m+.02)}chime(t){if(!this.live)return;let e=this.ctx,n=t??e.currentTime+.02;if(t==null&&n-this.last<1.2)return;this.last=n;let s=(r,o,l)=>{for(let[c,a]of[[1,1],[2,.22],[3,.05]]){let h=e.createOscillator(),f=e.createGain();h.type="sine",h.frequency.value=r*c,f.gain.setValueAtTime(1e-4,o),f.gain.linearRampToValueAtTime(l*a,o+.009),f.gain.exponentialRampToValueAtTime(1e-4,o+1.5/c),h.connect(f),f.connect(this.bus),h.start(o),h.stop(o+1.6/c)}};s(659.25,n,.05),s(987.77,n+.1,.04)}tick(t){if(!this.live)return;let e=this.ctx,n=t??e.currentTime+.002,s=e.createOscillator(),r=e.createGain();s.type="sine",s.frequency.setValueAtTime(1150,n),s.frequency.exponentialRampToValueAtTime(860,n+.04),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.035,n+.004),r.gain.exponentialRampToValueAtTime(1e-4,n+.05),s.connect(r),r.connect(this.out),s.start(n),s.stop(n+.07)}};var Vs=["waist","head","armL","armR","legL","legR","prop"],Or=0,R0=1,ap=2,C0=4,U_=6,Gs=7,I0=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1],i[2]-t[2]),O_=[0,0,0],Di=class{constructor(t){this.g=t,this.parts=[],this.pivots=Vs.map(()=>O_)}pivot(t,e){let n=this.g.m?new J(...e).applyMatrix4(this.g.m).toArray():e;return this.pivots[Vs.indexOf(t)]=n,n}part(t){this.parts.push([this.g.verts,t])}hips(t,e=.1,n=0){this.hip=t,this.pivots[0]=[0,t,n],this.pivots[C0]=[-e,t,n],this.pivots[C0+1]=[e,t,n]}leg(t){this.part((e,n)=>{n[C0+(t>0)]=te((this.hip+.04-e[1])/.2),n[Gs]=ke(e[1]/this.hip,0,1)})}torso(){this.part((t,e)=>this.upper(t,e))}upper(t,e){e[Or]=te((t[1]-this.hip)/.26),e[Gs]=ke(t[1]/this.hip,0,1)}head(t){let[,e]=this.pivot("head",t);this.part((n,s)=>{s[Or]=s[Gs]=1,s[R0]=te((n[1]-e+.1)/.09)})}arm(t,e,n,s){let r=ap+(t>0),o=this.pivot(t>0?"armR":"armL",e),l=this.g.m,c=s&&(l?new J(...s).applyMatrix4(l).toArray():s);this.part((a,h)=>{if(this.upper(a,h),!n){h[r]=te(I0(a,o)/.15);return}let f=I0(a,o),u=I0(a,c),d=te(1.1*f/(f+u||1));n==="head"?(h[Or]=h[Gs]=1,h[R0]=d):(h[Or]*=1-d,h[Gs]=1-d)})}carried(t,e){e&&this.pivot("prop",e),this.part((n,s)=>{s[Or]=s[Gs]=s[ap+(t>0)]=1,e&&(s[U_]=1)})}worn(){this.part((t,e)=>{e[Or]=e[Gs]=e[R0]=1})}still(){this.part(()=>{})}build(){let t=this.g.build(),e=this.g.verts,n=new Float32Array(e*4),s=new Float32Array(e*4),r=new Float32Array(8),o=0;for(let l=0;l<e;l++){for(;o+1<this.parts.length&&this.parts[o+1][0]<=l;)o++;r.fill(0),this.parts[o][1](this.g.P.slice(l*3,l*3+3),r),n.set(r.subarray(0,4),l*4),s.set(r.subarray(4),l*4)}return t.setAttribute("jointA",new an(n,4)),t.setAttribute("jointB",new an(s,4)),t.userData.pivots=this.pivots,t}};function lp(i){let t=i.clone();t.color.multiplyScalar(2.12),t.side=ei;let e=t.userData.pose={pivot:{value:Vs.map(()=>new J)},turn:{value:Vs.map(()=>new J)},sway:{value:new J}};return t.onBeforeCompile=n=>{Object.assign(n.uniforms,{jointPivot:e.pivot,jointTurn:e.turn,jointSway:e.sway}),n.vertexShader=`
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
  bent += jointSway * jointB.w;`).replace("#include <begin_vertex>","vec3 transformed = bent;")},t.customProgramCacheKey=()=>"guest",t}var{sin:pe,cos:F_,abs:Fr,PI:dc,hypot:_s,max:B_}=Math,pc=dc*2,z_=[{look:[.55,.14],walk:.15,arms:[0,.12],for:3.4,habit:(i,t,e)=>{i("armR",.2*t*pe(e*3.6)),i("prop",.13*t*pe(e*3.6-.7)),i("head",-.13*t*B_(0,pe(e*5)),0,.05*t)}},{look:[.24,.07],walk:.24,arms:[0,.03],up:.24,for:4.2,habit:(i,t,e)=>{i("waist",-.16*t,.14*t*pe(e*1.5)),i("head",-.05*t,.08*t*pe(e*1.5+.5))}},{look:[.5,.15],walk:.23,arms:[0,.05],for:3,habit:(i,t,e)=>{i("legL",.12*t*Fr(pe(e*6.5))),i("head",-.05*t,-.22*t,-.16*t),i("waist",0,0,.035*t*pe(e*6.5))}},{look:[.62,.24],for:3.6,habit:(i,t,e)=>{i("waist",.06*t*pe(e*4),0,.05*t*pe(e*2)),i("head",.16*t,.42*pe(e*1.75)*t,.1*t*pe(e*1.75))}},{look:[.2,.06],walk:.24,arms:[.12,0],for:5.4,habit:(i,t,e)=>{i("waist",0,.36*t*pe(e*1.16)),i("head",.05*t*pe(e*.9),.17*t*pe(e*1.16))}},{look:[.4,.1],walk:.14,for:3.4,pair:!0,habit:(i,t,e)=>{let n=t*Fr(pe(e*9));i("waist",.05*n,0,-.07*t),i("head",.09*t+.05*n,-.25*t,-.05*t),i("armR",-.05*n,0,.08*t),i("armL",-.12*t-.04*n,.3*t,.07*t)}},{look:[.48,.12],walk:.12,arms:[0,0],for:3.8,habit:(i,t,e)=>{i("prop",.13*t*pe(e*15),.05*t*pe(e*15),.05*t),i("armR",.05*t,.06*t),i("head",.07*t,-.2*t,.07*t)}},{look:[.55,.16],for:3,habit:(i,t,e)=>{i("armR",.1*t+.05*t*pe(e*13),0,.04*t*pe(e*11)),i("prop",.26*t*pe(e*13-.9),0,.2*t*pe(e*11)),i("head",-.08*t,.14*t)}},{look:[.4,.12],walk:.23,arms:[0,0],for:4.4,habit:(i,t,e)=>{let n=.62*t;i("armL",n),i("armR",n),i("head",-.12*t,-.08*t,-.22*t),i("waist",.03*t,.17*t*pe(e*1.3))}},{look:[.5,.12],walk:.2,arms:[0,.03],for:3.6,habit:(i,t,e)=>{i("armL",.16*t*pe(e*5.2),.1*t*pe(e*2.6),-.09*t),i("head",-.06*t*pe(e*5.2),.1*t),i("waist",0,.08*t*pe(e*2.6))}},{look:[.5,.15],for:3.2,habit:(i,t,e)=>{i("head",.03*t,.24*t*pe(e*2.6),.07*t),i("prop",.1*t*pe(e*5.2),.3*t*pe(e*2.6-1),.12*t*pe(e*5.2)),i("legL",.06*t*Fr(pe(e*6)))}},{look:[.3,.1],for:5.2,habit:(i,t,e,n)=>{let s=e*pc*.9;i("waist",-.05*t*Fr(pe(s)),.07*t*pe(s),.05*t*pe(s)),i("head",-.13*t*Fr(pe(s)),0,.07*t*pe(s)),i("armL",0,.16*t*pe(s),.12*t*pe(s-.8)),i("legL",.07*t*pe(s)),n.spins&&(n.spin=pc*te((e-1.5)/1.5))}}],mc=class{constructor(t,e){let{index:n}=t.guest,[s]=t.meshes;this.who=t,this.pose=e,this.way=z_[n],this.rand=wn(n*977+31),this.rest=s.rotation.y-(t.yaw+dc),this.scale=s.scale.y,this.body=new Pr(Vs.length*3+1,s.rotation.y),s.geometry.userData.pivots.forEach((r,o)=>e.pivot.value[o].fromArray(r)),this.time=this.rand()*9,this.look={until:0,y:0,x:0},this.lean={until:0,x:0},this.habitAt=this.time+1.4,this.roamAt=this.time+4+this.rand()*4,this.home={x:t.x,z:t.z},this.spin=this.bob=0,this.settle(0)}update(t,{eye:e,talking:n,still:s,walks:r}){let{who:o,way:l,body:c,rand:a}=this,{want:h}=c,f=this.time+=t,u=(m,_=0,p=0,g=0)=>{let y=Vs.indexOf(m)*3;h[y]+=_,h[y+1]+=p,h[y+2]+=g};h.fill(0),this.bob=0;let d=this.walk;if(d){d.step(t,n||_s(e.x-d.x,e.z-d.z)<o.space+.5),o.x=d.x,o.z=d.z;let m=pe(d.phase)*d.pace;u("legL",l.walk*m),u("legR",-l.walk*m),l.arms&&(u("armL",-l.arms[0]*m),u("armR",l.arms[1]*m)),u("waist",(l.up||0)*d.pace,.03*m),this.bob=.012*Fr(m),c.turn(d.yaw+dc,t),(d.done||d.held>.5)&&(this.walk=o.to=null,o.yaw=Ve(o.cx,o.cz,o.x,o.z),this.look.until=0)}else{c.turn(o.yaw+dc+this.rest,t);let{look:m,lean:_}=this;f>m.until&&(m.until=f+1.5+a()*2.8,m.you=a()<.4,m.y=(a()*2-1)*l.look[0],m.x=(a()*2-1)*l.look[1]);let{x:p,y:g}=m;(n||m.you)&&(g=ke(de(Ve(o.x,o.z,e.x,e.z)-c.facing),-l.look[0],l.look[0]),p=0),u("head",p,g),u("waist",0,g*.22),l.pair&&(u("armL",p*.6,-g*.7),u("armR",0,-g*.12)),f>_.until&&(_.until=f+3.5+a()*4.5,_.x=_.x>0?-.022:.022),h[h.length-1]=_.x,u("waist",0,0,-_.x*1.5);let y=f-this.habitAt;y>l.for?(this.habitAt=f+3.5+a()*3.5,this.busy=!1,this.spin=0):y>0?(this.busy||(this.busy=!0,this.spins=!n&&a()<.55&&_s(e.x-o.x,e.z-o.z)>1.7),l.habit(u,te(y/.55)*te((l.for-y)/.55),y,this)):!n&&!s&&l.walk&&f>this.roamAt&&this.roam(e,r)}this.settle(t)}settle(t){let{pose:e,who:n,scale:s,body:r}=this,o=pe(this.time*pc/3.7);r.ease(t);let{now:l}=r,{turn:c,sway:a}=e;c.value.forEach((d,m)=>d.fromArray(l,m*3)),c.value[0].x+=.011*o,c.value[1].x-=.007*o,this.way.pair||(c.value[2].z-=.012*o,c.value[3].z+=.012*o),a.value.set(l[l.length-1]/s,.0035*o/s,0);let[h,f,u]=n.meshes;for(let d of n.meshes)d.position.set(n.x,d===f?0:this.bob,n.z),d.rotation.y=r.facing;h.rotation.y=u.rotation.y=r.facing+this.spin;for(let d of n.meshes)d.updateMatrixWorld(!0)}roam(t,e){let{who:n,rand:s,home:r}=this,{wing:o,space:l,cx:c,cz:a}=n;this.roamAt=this.time+9+s()*9;let h=(d,m,_)=>_s(t.x-d,t.z-m)>l+_&&o.people.every(p=>_s(p.x-d,p.z-m)>l+.3),f=_s(r.x-c,r.z-a),u=_s(n.x-r.x,n.z-r.z)>.3;for(let d=0;d<24;d++){let m=s()*pc,_=.6+s()*1.1,p=u&&!d?r:{x:r.x+_*pe(m),z:r.z+_*F_(m)},{x:g,z:y}=p;if(_s(g-n.x,y-n.z)<.5||_s(g-c,y-a)<Math.min(3,f)||!h(g,y,.6)||!o.visitorSpace(g,y,n))continue;let S=$l(n,p);if(jl(S,(v,w)=>h(v,w,.5)&&o.visitorWay(v,w,n),e)){this.walk=new Ir(S,.6),n.to=p;return}}}};function cp(i,t){let e=i===0,n=i===1,s=i===2,r=new Dn,o=new Di(r),l=Bt,c=(A,U,P,D,I)=>r.ball(A,U,P,D,18,11,at(I)),a=(A,U,P)=>r.tube(A,U,12,at(P),!0),h=(A,U,P)=>r.box(A,U,at(P)),f=(A,U,P)=>new l().makeTranslation(A,U,P),u=A=>new l().makeRotationX(A),d=A=>new l().makeRotationY(A),m=A=>new l().makeRotationZ(A),_=["#8b285f","#37507b","#c94821"][i],p=["#91543a","#bb7650","#e4aa79"][i],g=["#eee7d8","#2c1b17","#2a211d"][i],y=["#252139","#51463c","#214564"][i],S="#281e22",v="#1c1820",w="#f7b738",b="#fff0cf",x=[.2,.265,.175][i],M=f(0,.88,0).multiply(u(n?-.36:s?.035:0)).multiply(m(s?-.058:0)).multiply(f(0,-.88,0)),T=A=>r.xf(M.clone().multiply(A));o.hips(n?.963:.901,.1);for(let A of[-1,1]){o.leg(A);let U=A*(n?.168:.101),P=A*(n?.098:.032),D=.053,I=0,R=[U,.49,P-.03];n&&(R=[A*.15,.463,P-.08]),s&&(U=A>0?.112:-.104,P=A>0?.005:.127,R=[A>0?.097:-.111,.51,P-.112],A<0&&(I=-.51,D=.127)),a([[U,D,P],R,[A*(n?.108:.096),n?.963:.901,n?.009:0]],z=>(s?.061:n?.083:.063)+z*(n?.025:.029),y),r.xf(f(U,D,P).multiply(d(s?A*.18:-A*.13)).multiply(u(I))),c([0,0,-.046],s?.072:.081,.053,.146,s?"#61372b":S),s&&(a([[0,0,0],[0,.135,0]],z=>.074-.004*z,"#673a2b"),a([[0,.124,0],[0,.158,0]],.075,"#835239"),c([0,-.021,-.046],.072,.035,.149,"#3b261e")),r.xf(null)}r.xf(M),o.torso();let E=e?[[.2,.31],[.393,.31],[.406,.329],[.363,.503],[.201,.98],[.176,1.055],[.215,1.315],[.206,1.36],[.075,1.42]]:n?[[.264,.835],[.276,.832],[.285,.868],[.282,1.03],[.276,1.23],[.265,1.327],[.23,1.373],[.09,1.42]]:[[.114,.876],[.201,.876],[.209,.916],[.183,1.065],[.198,1.23],[.192,1.33],[.151,1.37],[.067,1.42]];r.lathe(E,26,{sz:e?.69:.74,c:(A,U)=>Qt(at(_),.7+.3*U[1]/1.4)}),o.head([0,1.47,-.01]),a([[0,1.36,0],[0,1.58,-.02]],.071,p),o.torso();for(let A=0;A<(e?3:4);A++)c([0,1.31-A*.116,-(e?[.149,.136,.127]:n?[.195,.204,.208,.21]:[.145,.145,.136,.151])[A]],.014,.014,.013,n?b:w);if(e){let A=(P,D)=>r.lathe(P,26,{sz:.695,c:at(D)});A([[.402,.355],[.391,.403]],"#53143f"),A([[.389,.407],[.386,.419]],w),A([[.208,.974],[.183,1.044]],"#53143f"),h([-.045,.983,-.147],[.045,1.038,-.13],w),h([-.028,.995,-.148],[.028,1.026,-.147],_),c([0,1.391,0],.262,.086,.17,"#f3a323"),c([.137,1.366,-.156],.065,.059,.048,"#ffce54");let U=(P,D,I,R,z)=>{let O=(V,tt)=>[-1,-.5,0,.5,1].map(W=>({p:[.137+P*V+(.036+.032*V)*W,1.365-D*V+R*V*W,I+.024*V+.012*W*W-.021*Math.sin(Math.PI*V)],c:at(tt)}));r.net([O(0,z),O(.46,z),O(.82,z),O(.83,b),O(.89,b),O(.9,z),O(1,z)])};U(.129,.222,-.137,.028,"#e99218"),U(.021,.318,-.18,-.021,w)}if(n){for(let A of[-1,1])a([[A*.14,1.4,0],[A*.085,1.385,-.128],[A*.044,1.314,-.18]],.039,b);h([-.212,1.117,-.193],[-.068,1.248,-.128],"#253c61"),a([[-.185,1.225,-.195],[-.173,1.302,-.197]],.011,w)}s&&(a([[.145,1.355,-.071],[0,1.18,-.145],[-.145,1.355,-.071]],.047,b),c([0,1.421,0],.117,.069,.11,"#f5d8a6"),r.lathe([[.14,.828],[.202,.828],[.212,.838],[.213,.889],[.203,.902]],26,{sz:.74,c:at(b)}));let L=f(.459,.624,-.316).multiply(d(.151)).multiply(m(.288)),C=A=>new J(...A).applyMatrix4(L).toArray();for(let A of[-1,1]){let U=[x*A,1.313,0],P=[(x+.054)*A,1.07,.01],D=[(x+.068)*A,.84,-.05];e&&A===-1&&(P=[-.405,1.119,.039],D=[-.208,1.03,-.055]),e&&A===1&&(P=[.322,1.079,-.062],D=[.432,.857,-.217]),n&&A===-1&&(P=[-.343,1.255,-.25],D=[-.172,1.46,-.341]),n&&A===1&&(P=[.39,1.08,.012],D=[.215,1.112,-.214]),s&&A===1&&(P=[.339,1.104,-.042],D=C([-.059,.423,.035])),s&&A===-1&&(P=[-.29,1.064,-.061],D=[-.13,1.18,-.211]),o.arm(A,U,n&&A===-1&&"head",D);let I=n?.095:s?.063:.067;c(U,I,I,I,_),a([U,P],I,_),c(P,I*.964,I*.964,I*.964,n?p:_),a([P,D],R=>I*(.956-R*.314),n?p:_),n||a([.64,.91].map(R=>D.map((z,O)=>z*R+P[O]*(1-R))),s?.058:.056,s?b:"#53143f"),e&&(c(D,.054,.065,.05,p),c([D[0]-.017,D[1]-.011,D[2]-.035],.024,.038,.023,p)),s&&A<0&&(c(D,.046,.049,.043,p),c([D[0]-.023,D[1]+.036,D[2]],.017,.035,.022,p)),n&&(a([U.map((R,z)=>.38*R+.62*P[z]),P.map((R,z)=>R*.9+U[z]*.1)],I+.009,"#627797"),A<0?(c(D,.061,.058,.053,p),a([D,[-.146,1.495,-.341]],.027,p)):(c(D,.063,.067,.059,p),a([D,[.24,1.17,-.222]],.026,p)))}if(e){o.carried(1,[.432,.857,-.217]),T(f(.438,.82,-.209).multiply(m(.13)));for(let A of[-1,1])a([[A*.145,-.467,.03],[-A*.133,0,.03]],.023,"#915429"),a([[A*.145,-.467,.03],[A*.145,-.5,.03]],.024,v);c([0,-.235,-.006],.024,.024,.016,w),h([-.163,-.023,-.02],[.163,.019,.067],"#dc953c"),h([-.133,-.095,.006],[.133,-.021,.055],"#ad6130")}if(n){o.worn(),a([[-.207,1.39,-.363],[-.107,1.598,-.266]],.019,"#4c2520"),a([[-.143,1.522,-.3],[-.107,1.598,-.266]],.017,"#e7ab42"),T(f(-.065,1.678,-.235).multiply(u(.29)));let A=Array.from({length:25},(U,P)=>[.089*Math.cos(P*Math.PI*2/24),.089*Math.sin(P*Math.PI*2/24),0]);a(A,.012,v),a(A.map(U=>[U[0],U[1],U[2]-.009]),.004,"#e7ab42"),o.carried(1);for(let U=0;U<3;U++){T(f(.294+U*.05,1.148,-.193+U*.074).multiply(m(-.36-U*.084)).multiply(u(.39)));let P=[.771,.46,.586][U];a([[0,-.43,0],[0,P,0]],.057,[b,"#d35132","#ffd774"][U]),a([[0,P,0],[0,P+.002,0]],.04,"#643722"),a([[0,.003,0],[0,.052,0]],.06,v),a([[0,-.33,0],[0,-.314,0]],.06,v)}}s&&(o.carried(1),T(L),r.frame([0,0,0],[1,0,0],[0,1,0],[0,0,-1],.514,.692,[[0,-.018],[0,.015],[.013,.021],[.021,.016],[.033,.015],[.055,.024],[.067,.024],[.074,.017],[.074,-.025],[0,-.025]],A=>at(["#633018","#ffe698","#b67829","#763515","#e59829","#ffd564","#aa5418","#622919","#804623"][A])),c([-.054,.424,.016],.052,.032,.043,p),a([[-.05,.423,-.01],[-.05,.406,-.038],[-.05,.382,-.038]],.024,p),c([-.05,.4,-.03],.046,.035,.023,p),a([[-.031,.429,.023],[-.002,.426,.027],[.005,.396,.036]],.018,p)),o.worn(),T(f(0,1.593,n?-.056:-.018).multiply(d([.25,.074,-.145][i])).multiply(u([.1,.268,.092][i])).multiply(m([0,-.127,-.152][i]))),c([0,0,0],n?.147:.126,.164,.14,p),c([0,-.02,-.134],.021,.026,.025,p);for(let A of[-1,1]){c([A*(n?.14:.12),-.017,0],.023,.037,.019,p),n&&A>0?a([[.035,.006,-.136],[.053,.003,-.134],[.07,.006,-.126]],.0056,v):c([A*.05,s?.013:.006,-.13],.009,e?.01:s?.015:.013,.008,v);let U=e&&A<0?[.06,.068,.06]:n&&A>0?[.037,.043,.048]:s?[.062,.061,.049]:[.045,.05,.046];a([[A*.025,U[0],-.137],[A*.06,U[1],-.127],[A*.08,U[2],-.11]],n?.009:.0055,e?"#392833":g),e&&(c([A*.133,-.059,-.014],.018,.026,.018,w),a([[.01,.006],[.017,.019],[.048,.026],[.116,.034],[.101,-.007],[.079,-.032],[.05,-.038],[.027,-.03],[.012,-.01],[.01,.006]].map(([D,I])=>[A*D,I,-.153]),.008,"#431037"),a([[A*.11,.028,-.153],[A*.129,.017,-.01]],.007,"#431037"),c([A*.107,.027,-.159],.007,.007,.005,w))}if(e&&a([[-.012,.003,-.154],[.012,.003,-.154]],.005,v),n?c([-.009,-.074,-.125],.013,.009,.008,v):a([[-.035,s?-.056:-.065,-.126],[-.019,s?-.062:-.065,-.128],[0,-.065,-.129],[.021,s?-.061:-.065,-.128],[.033,s?-.053:-.064,-.126]],.005,v),c([0,.085,.048],n?.156:.148,.117,.134,g),e){let A=r.m;c([0,.089,.09],.171,.183,.122,g),c([-.081,.134,-.044],.1,.09,.09,g),r.xf(A.clone().multiply(f(.035,.176,-.037)).multiply(m(.284))),c([0,0,0],.164,.113,.127,g),r.xf(A);for(let U of[-1,1])c([U*.121,.059,.008],.029,.063,.086,g)}if(n){c([0,.156,-.017],.16,.077,.145,g),c([0,.098,-.076],.146,.037,.077,g);for(let A of[-1,1])c([A*.135,.049,.001],.022,.064,.075,g),c([A*.027,-.048,-.126],.034,.015,.019,g)}if(s){c([0,.004,.115],.152,.189,.098,g),c([0,.158,.025],.143,.071,.139,g),c([-.054,.117,-.044],.088,.043,.083,g);for(let P of[-1,1])c([P*.117,-.038,.05],.048,.144,.103,g);let A=r.m.clone().multiply(f(-.007,.122,.002)).multiply(u(.016));r.xf(A),r.lathe([[.143,-.028],[.166,-.018],[.171,.013],[.165,.058],[.147,.071],[0,.071]],28,{sz:1.02,c:at(w)});for(let P=-3;P<=3;P++)c([.169*Math.sin(.408*P),.018,-.172*Math.cos(.408*P)],.012,.012,.012,b);for(let P of[-1,1]){r.xf(A.clone().multiply(f(-.108,.059,-.076)).multiply(m(P>0?1.24:.095))),r.lathe([[0,-.015],[.046,.042],[.052,.089],[.032,.135],[0,.177]],20,{sz:.64,c:at(w)});for(let D of[-1,1])c([.012*D,.086+D*.029,-.027],.013,.013,.009,b)}r.xf(A),c([-.108,.059,-.086],.052,.049,.056,"#ffaf1b"),r.xf(M),o.part((P,D)=>{o.upper(P,D),D[1]=te((P[1]-1.2)/.24)});let U=[[-.156,1.456,-.015],[-.164,1.39,-.094],[-.17,1.323,-.143],[-.163,1.258,-.18],[-.147,1.196,-.186],[-.127,1.131,-.196],[-.105,1.063,-.205]];a(U,P=>.041-P*.011,g);for(let P=0;P<7;P++)c(U[P],.049-.002*P,.055,.048-.002*P,g);c([-.11,1.098,-.201],.04,.016,.038,w)}let B=new Ge(o.build(),t);return B.rotation.y=[.318,.397,.16][i],B.scale.setScalar([1.013,.946,1.033][i]),B}function hp(i,t){let e=new Dn,n=new Di(e),s=Bt,r=[-1,1],o=(b,x,M,T=0,E=0,L=0)=>new s().makeTranslation(b,x,M).multiply(new s().makeRotationFromEuler(new cn(T,E,L,"YZX"))),l=(b,x,M,T,E)=>e.ball(b,x,M,T,20,12,at(E)),c=(b,x,M)=>l(b,x,x,x,M),a=(b,x,M)=>e.tube(b,x,12,at(M),!0),h=(b,x,M=.75,T={})=>e.lathe(b,32,{sz:M,c:at(x),...T}),f=(b,x,M,T,E,L,C,B=0,A=0)=>Array.from({length:27},(U,P)=>{let D=L+(C-L)*P/26;return[b+T*Math.cos(D),x+E*Math.sin(D),M+B*Math.cos(D)**2+A*Math.cos(D)]}),u=(b,x,M)=>b.map((T,E)=>T*(1-M)+x[E]*M),d=(b,x,M,T,E,L,C=T*.77)=>{l(b,T,T,T,E),a([b,x],T,E),c(x,T,E),a([x,M],B=>T*(1-B)+C*B,E),a([u(x,M,.75),u(x,M,.96)],C+.005,L)},m="#211b24",_="#1f3144",p="#fff1cf",g="#c83b26",y="#33232a",S="#efb140",v=Math.PI;if(i===3){let b="#ae6943",x="#ffc82a",M="#e29a17",T="#375271",E="#bd3322",L="#302020";n.hips(.45,.1,.05);for(let C of r){n.leg(C);let B=.14*C,A=[B,.073,C*.04],U=[.177*C,.296,-.145+C*.038];a([[C*.07,.453,.052],U],.069,T),c(U,.069,T),a([U,A],.056,T),e.xf(o(...A,0,-C*.25)),l([0,-.032,-.04],.075,.041,.13,"#5a2f27"),l([0,-.019,-.04],.074,.048,.127,E),a([[0,-.019,0],[0,.133,-.082]],D=>.071-D*.004,E),a([[0,.095,-.062],[0,.113,-.072]],.0705,p),e.xf(null);let P=[U[0]+C*.007,U[1]+.054,U[2]-.031];n.arm(C,[C*.143,.675,-.109],"planted",P),d([C*.143,.675,-.109],[C*.226,.524,-.087],P,.057,x,M,.045),l(P,.045,.05,.044,b),l([P[0]-C*.036,P[1]+.012,P[2]-.005],.017,.028,.021,b)}n.torso(),e.xf(o(0,.462,.05,-.515)),h([[0,-.018],[.216,-.018],[.226,.001],[.181,.152],[.18,.239],[.142,.281],[.075,.303]],x,.82),h([[.218,.03],[.212,.054]],p,.837),a([[0,.001,-.171],[0,.184,-.151],[0,.254,-.135]],.007,M);for(let C=0;C<3;C++)c([0,.079+.063*C,-.165+.007*C],.012,_);e.xf(null),n.head([0,.72,-.12]),e.xf(o(0,.829,-.213,-.08,.064,.121)),e.xf(e.m.clone().multiply(o(0,.004,.022,v/2))),h([[.111,-.114],[.164,-.102],[.188,-.032],[.179,.065],[.143,.142],[.092,.189],[0,.2]],x,1.103),h([[0,-.118],[.155,-.118],[.171,-.111],[.176,-.1],[.169,-.095]],M,1.13),a([[0,-.118,0],[0,-.121,0]],.15,L),e.xf(o(0,.829,-.213,-.08,.064,.121)),l([0,-.014,-.072],.137,.145,.115,b);for(let C=-2;C<3;C++)l([C*.055,.087-C*C*.007,-.127+C*C*.009],.04,.035,.035,L);l([0,.158,-.101],.173,.043,.131,x);for(let C of r){let B=.052*C;a([[B-C*.018,-.011,-.183],[B,-.008,-.18],[B+C*.019,-.003,-.172]],.006,m),l([B,-.013,-.18],.009,.009,.007,m),a([[C*.029,.025,-.183],[C*.07,.041,-.158],[C*.085,.037,-.15]],.007,L),a([[C*.08,-.154,-.091],[C*.068,-.2,-.083]],.006,p),c([C*.068,-.2,-.083],.012,_)}l([0,-.033,-.184],.018,.014,.013,b),l([.023,-.066,-.176],.02,.008,.009,m),e.xf(null)}if(i===4){let b="#edb890",x="#ae4d25",M="#207c7c",T="#1c5b64",E="#3a3541",L="#223854",C="#5db0c6";n.hips(1.02,.09);for(let D of r){n.leg(D);let I=[D*.095,.55,D*-.022],R=[D*.14,.079,D*-.06];a([R,I,[D*.088,1.04,0]],z=>.055+z*.029,E),l([R[0],.054,R[2]-.061],.074,.054,.15,"#653525"),a([u(R,I,.04),u(R,I,.12)],.063,"#534858")}n.torso(),e.xf(o(0,1.002,0,.14)),h([[0,-.043],[.149,-.04],[.173,-.026],[.175,.03],[.19,.065],[.171,.25],[.192,.414],[.181,.471],[.082,.527]],M),h([[.175,-.025],[.179,.03]],T),h([[.101,.482],[.115,.55],[.102,.57]],T,1),h([[.186,.34],[.19,.38]],p,.76),n.head([0,.6,0]),a([[0,.52,0],[0,.666,-.015]],.058,b),e.xf(null);let B=o(0,1.758,.064,.27,.135,-.041),A=D=>new J(...D).applyMatrix4(B).toArray();e.xf(B),l([0,0,0],.128,.167,.133,b),l([0,-.021,-.136],.019,.026,.024,b);for(let D of r)l([D*.123,-.019,0],.021,.031,.016,b),l([D*.051,.011,-.123],.009,.015,.011,m),a([[D*.035,.052,-.122],[D*.054,.063,-.112],[D*.079,.059,-.093]],.007,x),l([D*.11,.03,.018],.03,.08,.078,x),l([D*.11,-.002,.045],.044,.046,.068,x),l([D*.076,-.032,.096],.049,.057,.061,x);a([[-.045,-.055,-.119],[-.027,-.073,-.121],[.007,-.082,-.119],[.031,-.071,-.12],[.051,-.05,-.117]],.007,m),l([0,.092,.022],.144,.087,.14,x);for(let D=-2;D<3;D++)l([D*.04,.105-D*D*.002,-.084+.007*D*D],.044,.038,.053,x);e.xf(B.clone().multiply(o(.017,.098,.022,-.12,.023,-.17))),h([[.129,0],[.149,.024],[.135,.079],[.124,.117],[.068,.142],[0,.147]],L,.98),h([[.152,.02],[.148,.044]],p,.98),h([[.144,.057],[.14,.071]],p,.98),c([0,.15,0],.032,"#b43824"),e.xf(B);for(let D=0;D<2;D++){let I=.052+D*.12;a([[I,.012,-.162],[I,.012,-.25],[I,.012,-.35]],R=>.058-R*.022,_),a([[I,.012,-.157],[I,.012,-.186]],.06,m),a([[I,.012,-.35],[I,.012,-.389]],.031,"#805c3c"),a([[I,.012,-.377],[I,.012,-.393]],.034,_),a([[I,.012,-.393],[I,.012,-.394]],.022,C),a([[I,.012,-.327],[I,.012,-.344]],.041,S)}a([[.05,.01,-.256],[.18,.01,-.256]],.029,"#414348"),e.xf(null);let U=A([.198,.002,-.255]);n.arm(1,[.167,1.444,.051],"head",U),d([.167,1.444,.051],[.461,1.563,-.043],U,.063,M,T,.044),l(U,.06,.072,.048,b);let P=[-.164,1.032,-.11];n.arm(-1,[-.176,1.439,.058]),d([-.176,1.439,.058],[-.346,1.159,.115],P,.063,M,T,.044),l(P,.052,.067,.044,b)}if(i===5){n.hips(.78);for(let b of r){let z=function(O,V,tt){let W=[O*.173,.324,.001],Q=x?.069:.057,ht=u(W,V,.63);c(W,Q,g),a([W,ht],Q,g),a([u(W,V,.54),ht],Q+.001,p),a([ht,V],Q*.83,M),c(V,Q*.83,M),a([V,tt],ct=>Q*(.83-ct*.23),M),l(tt,.046,.059,.044,M)},x=b===1,M=x?"#804730":"#dfa580",T=x?"#281d22":"#acaba4",E=x?.69:.868,L=x?.225:.155,C=o(b*.284,0,0,0,b*.19);e.xf(C);let B=x?3:0,A=x?2:1,U=O=>ke(O/E,0,1),P=(O,V)=>{V[B]=te((O[1]-E)/.26),V[7]=U(O[1])};n.pivot(x?"armR":"waist",[0,E,0]);for(let O of r){n.part((tt,W)=>{P(tt,W),W[4+(O>0)]=te((E+.04-tt[1])/.2)});let V=(x?.103:.092)*O;a([[V,.14,.029*O],[V,E*.46,.029*O],[V,E+.03,0]],tt=>(x?.066:.058)+tt*(x?.046:.024),m),a([[V,.07,.029*O],[V,.163,.029*O]],.057,p),l([V,.036,.029*O-.049],.075,.036,.14,y),l([V,.064,.029*O-.049],.073,.049,.14,p),l([V,.078,.029*O-.107],.045,.038,.084,g)}n.part(P);let D=C.clone().multiply(o(0,E,0,-.074,.013,b*(x?.1:.173)));e.xf(D),h([[0,-.04],[L,-.04],[L+.026,-.006],[L+.012,.078],[L-.014,.225],[.185,.318],[.17,.366],[.083,.433]],g,.8),h([[L+.026,.006],[L+.023,.025]],"#aa2720",.807);let[,I]=n.pivot(x?"armL":"head",[0,.48,0]),R=(O,V)=>{P(O,V),V[A]=te((O[1]-I+.1)/.09)};n.part(R),a([[0,.425,0],[0,.558,0]],.062,M),n.part(P);for(let O of r)a([[O*.103,.401,.048],[O*.092,.401,-.073],[O*.038,.339,-.143]],.03,p),a([[O*.082,.352,-.128],[O*.082,.24,-(L-.037)*.715],[O*.082,.093,-(L+.005)*.75],[O*.082,-.033,-(L+.015)*.751]],.024,p);n.part((O,V)=>{V[B]=V[A]=V[7]=1}),e.xf(D.clone().multiply(o(0,.583,-.017,x?.174:-.057,b*.207,x?-.154:-.21))),l([0,0,0],x?.143:.121,.154,.131,M),l([0,-.017,-.133],.022,.02,.022,M);for(let O of r)l([O*(x?.137:.118),-.008,0],.021,.029,.02,M),x?(l([O*.146,-.047,-.025],.017,.02,.017,S),l([O*.052,.008,-.125],.011,.017,.01,m),a([[O*.034,.046,-.122],[O*.056,.063,-.111],[O*.078,.055,-.101]],.006,T),l([.002,-.064,-.122],.019,.017,.012,m)):(a([[O*.031,.005,-.13],[O*.052,.015,-.126],[O*.067,.006,-.112]],.005,m),a([[O*.032,.057,-.122],[O*.071,.057,-.102]],.007,T),a(f(O*.049,.01,-.146,.043,.032,0,2*v),.006,"#413331"),a([[O*.089,.01,-.146],[O*.121,.012,-.021]],.006,"#413331"),a([[-.01,.01,-.146],[.01,.01,-.146]],.005,m),a([[-.047,-.037,-.12],[-.025,-.063,-.122],[.004,-.073,-.119],[.031,-.061,-.118],[.047,-.036,-.115]],.007,m));if(x){l([0,.123,.047],.175,.153,.16,T);for(let O=0;O<13;O++){let V=O*2*v/13;l([.132*Math.sin(V),.107+.042*Math.cos(V),.041+.109*Math.cos(V)],.055,.063,.06,T)}a(f(0,.083,-.061,.148,.125,.031,v-.031,.061),.017,p)}else{l([0,.071,.078],.132,.113,.102,T);for(let O of r)l([O*.105,.062,.01],.028,.065,.069,T);l([-.031,.142,-.02],.096,.038,.083,T)}if(e.xf(D),n.part(P),x){z(-1,[-.234,.268,-.25],[-.09,.521,-.174]),l([-.094,.55,-.169],.062,.054,.033,M),z(1,[.257,.089,0],[.243,-.116,-.123]),a([[.243,-.054,-.098],[.244,-.072,-.107]],.051,S),e.xf(D.clone().multiply(o(.249,-.11,-.135,0,-.752,.011))),a(f(0,-.14,0,.078,.142,0,v),.017,"#27232c"),h([[0,-.439],[.176,-.439],[.195,-.418],[.186,-.232],[.166,-.18],[.103,-.122],[0,-.11]],"#23212c",.641);for(let V of r)a([[-.124,-.415,.125*V],[.124,-.415,.125*V],[.14,-.39,.094*V],[.128,-.248,.092*V],[.093,-.205,.098*V],[0,-.176,.11*V],[-.093,-.205,.098*V],[-.128,-.248,.092*V],[-.14,-.39,.094*V],[-.124,-.415,.125*V]],.006,p),l([0,-.317,V*.119],.039,.022,.009,p)}else z(-1,[-.271,.124,-.034],[-.064,.191,-.178]),z(1,[.182,.169,-.17],[.063,.469,-.157]),l([.061,.49,-.156],.045,.051,.043,M);e.xf(null)}}let w=new Ge(n.build(),t);return w.rotation.y=[-.53,-.56,-.06][i-3],w}function up(i,t){let e=new Dn,n=new Di(e),s=Bt,r=[-1,1],o=(E,L,C,B=0,A=0,U=0)=>new s().makeTranslation(E,L,C).multiply(new s().makeRotationFromEuler(new cn(B,A,U,"YZX"))),l=(E,L,C,B,A)=>e.ball(E,L,C,B,20,12,at(A)),c=(E,L,C)=>l(E,L,L,L,C),a=(E,L,C)=>e.tube(E,L,12,at(C),!0),h=(E,L,C=.75,B={})=>e.lathe(E,32,{sz:C,c:at(L),...B}),f=(E,L,C,B,A,U,P,D=0,I=0)=>Array.from({length:27},(R,z)=>{let O=U+(P-U)*z/26;return[E+B*Math.cos(O),L+A*Math.sin(O),C+D*Math.cos(O)**2+I*Math.cos(O)]}),u=(E,L,C)=>E.map((B,A)=>B*(1-C)+L[A]*C),d=(E,L,C,B,A,U,P=B*.77)=>{l(E,B,B,B,A),a([E,L],B,A),c(L,B,A),a([L,C],D=>B*(1-D)+P*D,A),a([u(L,C,.75),u(L,C,.96)],P+.005,U)},m="#211b24",_="#1f3144",p="#fff1cf",g="#c83b26",y="#33232a",S="#efb140",v=Math.PI,w=(E,L,C)=>e.box(E,L,at(C)),b=(E,L,C,B,A,U,P)=>w([E-B*.5,L-A*.5,C-U*.5],[E+B*.5,L+A*.5,C+U*.5],P),x=(E,L=.123)=>{l([0,0,0],L,.158,.134,E),l([0,-.021,-.135],.02,.023,.022,E);for(let C of r)l([C*L,-.015,-.003],.018,.032,.019,E)},M=(E,L)=>a([[0,0,0],[0,0,-.05]],E,L);if(i===6){let E="#632859",L="#893d70",C="#201c29",B="#fff4da",A="#e5ad8d",U="#645049";n.hips(.9,.09);for(let I of r){n.leg(I);let R=[I*.09,.085,I*.042];a([R,[I*.093,.43,0]],.054,A),l([R[0],.061,R[2]-.057],.067,.047,.15,C),a([[R[0],0,R[2]+.045],[R[0],.055,R[2]+.045]],.024,C),l([R[0],.097,R[2]-.122],.032,.014,.012,S)}n.torso(),h([[0,.227],[.298,.227],[.295,.269],[.211,.884],[.17,1.051],[.148,1.15],[.198,1.325],[.217,1.403],[.197,1.44],[.08,1.504]],E,.75),h([[.296,.253],[.296,.268]],L),h([[.16,1.118],[.157,1.164]],C),b(0,1.138,-.119,.079,.05,.018,S),b(0,1.138,-.131,.041,.025,.007,C),n.head([0,1.53,-.01]),a([[0,1.426,0],[0,1.623,0]],.061,A),n.arm(-1,[-.185,1.397,.003]),d([-.185,1.397,.003],[-.379,1.19,.035],[-.166,1.11,-.059],.063,E,L,.044),l([-.164,1.103,-.06],.045,.063,.039,A),n.arm(1,[.185,1.397,.003]),d([.185,1.397,.003],[.337,1.164,-.117],[.161,1.391,-.236],.064,E,L,.044),n.torso();for(let I=0;I<15;I++){let R=v*I/14;l([.148*Math.cos(R),1.455-.092*Math.sin(R),-.08-.077*Math.sin(R)],.016,.016,.016,B)}n.worn();let P=o(0,1.693,-.025,.125,-.115,-.047);e.xf(P),x(A);for(let I of r){let R=I*.049;l([R,.006,-.127],.009,.01,.009,m),a([[R-I*.017,.013,-.133],[R,.013,-.13],[R+I*.028,.017,-.114]],.005,m),a([[I*.027,.046-I*.009,-.128],[.057*I,.056-I*.012,-.11],[I*.081,.048-I*.008,-.097]],.006,y),a([[I*.134,-.034,-.019],[I*.134,-.072,-.019]],.003,S),l([I*.134,-.074,-.019],.014,.02,.014,B),l([I*.113,.057,.005],.033,.055,.078,U)}a([[-.024,-.062,-.122],[.015,-.062,-.124],[.033,-.059,-.12]],.008,"#8b2932"),l([0,.027,.074],.127,.135,.088,U),l([0,-.026,.154],.083,.082,.083,U),e.xf(P.clone().multiply(o(0,.075,0,-.036,0,.125))),h([[0,-.012],[.189,-.012],[.327,-.03],[.344,-.022],[.34,-.015],[.16,.013],[.134,.127],[.123,.135],[0,.135]],C,1.02),h([[.164,.008],[.156,.05]],L,1.02),l([.157,.03,-.061],.029,.031,.029,S),e.xf(null),n.carried(1,[.161,1.391,-.236]),e.xf(o(.159,1.395,-.244,-.035,-.16,.235));let D=(I,R,z=0)=>[R*Math.sin((I-9)*.131),R*Math.cos((I-9)*.131),(I%2?-.012:0)-z];for(let I=0;I<=18;I++)if(I%2===0&&a([[0,0,0],D(I,.29,.001)],I===0||I===18?.008:.003,"#ad764b"),I<18)for(let[R,z,O]of[[.08,.257,I%2?B:"#efdbb7"],[.257,.268,S],[.268,.29,B]])e.quad(D(I,R),D(I+1,R),D(I+1,z),D(I,z),{c:at(O),face:[0,0,-1]});l([.009,.001,0],.049,.059,.037,A),c([0,.018,-.036],.009,S),e.xf(null)}if(i===7){let E="#852438",L="#551c29",C="#bd7d5c",B="#31272a",A="#b9a495",U="#dc9a20",P="#966021";n.hips(.86,.1,.04);for(let V of r){n.leg(V);let tt=[.112*V,.084,V*.075];l([tt[0],.054,tt[2]-.05],.077,.054,.15,m),a([tt,[.103*V,.42,V*.046-.06],[.092*V,.878,.038]],W=>.069+W*.026,_)}let D=o(0,.81,.041,-.244,-.052,-.042);e.xf(D),n.torso(),h([[0,-.068],[.221,-.068],[.226,.046],[.208,.181],[.242,.366],[.211,.432],[.106,.478]],E,.771),h([[.228,-.057],[.228,-.045]],S,.78),n.head([0,.5,-.035]),a([[0,.401,0],[0,.593,-.068]],.065,C),n.torso(),h([[.11,.431],[.114,.506]],L,.92),h([[.114,.493],[.115,.503]],S,.94);for(let V of r){for(let tt=0;tt<4;tt++)c([V*.08,.036+.092*tt,-[.161,.154,.159,.173][tt]],.015,S);a([[.106*V,.467,0],[.23*V,.41,0]],.033,L),a([[.207*V,.426,0],[.227*V,.418,0]],.037,S)}let I=[-.431,.017,-.161];n.arm(-1,[-.217,.361,0],"planted",I),d([-.217,.361,0],[-.302,.111,-.023],[-.431,.017,-.162],.073,E,L,.056),n.arm(1,[.217,.361,0]),d([.217,.361,0],[.327,.128,-.123],[.281,.283,-.31],.073,E,L,.056),l([.28,.29,-.311],.05,.065,.052,C),n.arm(-1,[-.217,.361,0],"planted",I),l([-.431,.017,-.161],.059,.055,.05,C);let R=new J(-.431,.017,-.161).applyMatrix4(D),z=new J(.28,.29,-.311).applyMatrix4(D);e.xf(null),n.carried(1,z.toArray()),e.xf(o(z.x,z.y-.063,z.z,0,-.16)),a(f(0,0,0,.074,.074,0,2*v),.009,"#bb8745");for(let V=-1;V<=1;V++){let tt=o(z.x+.049*V,z.y-.13+.015*Math.abs(V),z.z+.025*V,0,-.1,.352*V);e.xf(tt),a(f(0,-.026,0,.021,.021,0,2*v),.008,S),a([[0,-.048,0],[0,-.154,0]],.01,S),b(.013,-.138,0,.033,.026,.015,S)}n.still(),e.xf(o(R.x,.045,R.z,0,.36));let O=R.y-.043;for(let V of r)l([V*.148,0,0],.036,.045,.045,m),a([[V*.076,.459,0],[V*.076,O,0]],.012,A);a([[-.092,O,0],[.092,O,0]],.024,y),h([[0,.022],[.193,.022],[.212,.043],[.212,.465],[.196,.486],[0,.486]],U,.565);for(let V of[0,.021,.038,.425,.451])h([[.214,.029+V],[.214,.036+V]],V===0?P:"#bd771c",.57);for(let V of r)b(V*.113,.256,0,.039,.46,.205,P),b(V*.113,.385,-.104,.045,.056,.012,S),b(V*.113,.386,-.112,.024,.03,.007,L);b(-.003,.329,-.12,.093,.067,.008,p),a([[-.035,.33,-.125],[.03,.33,-.125]],.009,"#2b5c77"),n.worn(),e.xf(D.clone().multiply(o(0,.636,-.094,.201,-.147,-.135))),x(C,.134),l([0,.093,.026],.146,.095,.131,B);for(let V of r)l([V*.121,.048,.012],.026,.064,.069,B),l([V*.051,.003,-.126],.011,.016,.011,m),a([[V*.025,.07,-.12],[V*.053,.061,-.113],[V*.082,.036,-.104]],.006,B);l([-.008,-.074,-.119],.02,.013,.012,m),e.xf(e.m.clone().multiply(o(0,.112,.018,-.085,.016,.082))),h([[0,0],[.155,0],[.15,.109],[.139,.119],[0,.119]],E,.978),h([[.157,.003],[.157,.02]],L,.978),h([[.155,.092],[.155,.103]],S,.978),l([0,.054,-.149],.025,.025,.009,S),e.xf(null)}if(i===8){let E="#714032",L="#211b29",C="#ff7428",B="#222541",A="#ffdb93",U="#1d1e26",P="#919199";n.hips(.95,.09);for(let I of r){n.leg(I);let R=[I*.142,.08,I*.098];l([R[0],.042,R[2]-.049],.08,.042,.153,"#cebca8"),l([R[0],.062,R[2]-.049],.077,.053,.15,B),a([R,[I*.108,.505,I*.062-.049],[I*.085,.97,.016]],z=>.074+.018*z,C),a([R,[R[0],.161,R[2]-.01]],.08,A)}let D=o(0,.933,.021,-.07,-.117,-.024);e.xf(D),n.torso(),h([[0,-.039],[.166,-.039],[.181,-.009],[.157,.181],[.195,.357],[.183,.469],[.09,.536]],C,.766),h([[.165,.14],[.164,.183]],B,.816),b(0,.163,-.132,.084,.033,.019,P),n.head([0,.6,0]),a([[0,.51,0],[0,.689,0]],.06,E);for(let I of r){n.torso(),a([[I*.116,.492,.069],[I*.105,.497,-.079],[I*.052,.44,-.133]],.036,A),n.part((V,tt)=>{n.upper(V,tt),tt[2+(I>0)]=te(-V[2]/.2)}),a([[I*.104,.515,.089],[I*.107,.523,-.095],[I*.169,.316,-.2]],.012,m);let R=[I*.167,.427,0],z=[I*.279,.161,-.136],O=I===1?[.166,.318,-.327]:[-.042,.224,-.397];n.arm(I,R),c(R,.063,C),a([R,z],.06,C),a([u(R,z,.688),z],.065,A),c(z,.055,E),a([z,O],V=>.054-.014*V,E),l(O,.057,.052,.057,E)}n.carried(1),e.xf(D.clone().multiply(o(0,.318,-.246,0,.134,.101))),b(0,0,0,.323,.192,.134,U),b(0,.099,0,.302,.017,.129,P),b(0,.11,0,.121,.075,.104,U),b(.123,-.003,-.067,.079,.189,.056,m),b(-.104,.116,.012,.042,.021,.065,m),b(.021,.119,-.052,.071,.034,.008,p);for(let[I,R,z,O]of[[.06,.11,.098,P],[.099,.266,.089,p],[.144,.193,.093,m],[.221,.256,.094,U],[.252,.306,.106,m],[.286,.304,.107,C],[.305,.307,.083,"#22495d"],[.307,.31,.055,"#182637"]])a([[0,0,-I],[0,0,-R]],z,O);l([.048,.037,-.31],.013,.01,.006,"#94c3cb"),n.worn(),e.xf(D.clone().multiply(o(0,.717,-.022,-.086,.119,.284))),e.ball([0,.087,.102],.248,.25,.221,36,28,at(L)),x(E,.124);for(let I of r)l([I*.11,.064,.014],.033,.049,.068,L),a(f(I*.122,-.054,-.019,.024,.034,0,2*v),.005,S),l([I*.051,.002,-.128],.01,.014,.01,m),a([[I*.024,.046,-.126],[I*.05,.053,-.122],[I*.075,.046,-.104]],.006,m);l([0,.113,.001],.129,.069,.115,L),a([[-.025,-.063,-.122],[.023,-.062,-.122]],.006,m)}let T=new Ge(n.build(),t);return T.rotation.y=[.413,-.101,.582][i-6],T}function fp(i,t){let e=new Dn,n=new Di(e),s=Bt,r=(b,x,M,T,E)=>e.ball(b,x,M,T,18,11,at(E)),o=(b,x,M)=>r(b,x,x,x,M),l=(b,x,M)=>e.tube(b,x,12,at(M),!0),c=(b,x,M=.76,T={})=>e.lathe(b,30,{sz:M,c:at(x),...T}),a=(b,x,M,T=0,E=0,L=0)=>new s().makeTranslation(b,x,M).multiply(new s().makeRotationFromEuler(new cn(T,E,L,"YXZ"))),h=(b,x)=>new J(...x).applyMatrix4(b).toArray(),f=(b,x,M,T,E,L=0)=>Array.from({length:22},(C,B)=>{let A=T+(E-T)*B/21;return[b[0]+x*Math.cos(A),b[1]+M*Math.sin(A),b[2]+L*Math.cos(A)**2]}),u=(b,x,M)=>b.map((T,E)=>T*(1-M)+x[E]*M),d=[-1,1],m="#1b1b27",_="#f9b11c",p="#fff2cf",g="#1c1a22",y=Math.PI;function S(b,x,M,T=0,E=0,L=1){e.xf(a(...b,E,T).scale(new J(L,L,L))),r([0,-.023,-.04],.079,.031,.152,M),r([0,0,-.04],.078,.051,.15,x),r([0,.015,-.015],.071,.052,.094,x);for(let C=0;C<3;C++)l([[-.034,.041+C*.005,-.118+C*.022],[0,.049+C*.005,-.118+C*.022],[.034,.041+C*.005,-.118+C*.022]],.004,M);e.xf(null)}function v(b,x,M,T,E,L=.67){o(b,T,E),l([b,x],T,E),o(x,T,E),l([x,M],C=>T*(.99-C*(.99-L)),E)}if(i===9){let b="#d79b66",x="#827b73",M="#fff1d7",T="#16735e",E="#bd302d",L="#f8d79b";n.hips(.78,.12);for(let R of d){n.leg(R);let z=[R*.139,.055,R*.024],O=[R*.139,.376,-.04];l([z,O,[R*.118,.763,0]],V=>.08+.046*V,"#45424a"),l([u(z,O,.11),u(z,O,.23)],.089,"#3b3843"),S(z,"#5c3524","#271820",-R*.278)}n.torso(),r([0,.684,.008],.277,.165,.2,"#45424a");let C=a(0,.706,.01,-.068);e.xf(C),c([[.204,-.092],[.289,-.08],[.321,.02],[.339,.138],[.319,.267],[.279,.39],[.28,.449],[.228,.489],[.071,.52]],T,.806);for(let R=0;R<4;R++)o([0,-.016+R*.097,[-.242,-.263,-.271,-.252][R]],.015,_);n.head([0,.54,0]),l([[0,.417,0],[0,.62,0]],.076,b),n.torso(),e.tri([-.109,.492,-.139],[.109,.492,-.139],[0,.327,-.248],{c:at(M)});for(let R of d)l([[R*.14,.498,.008],[R*.096,.498,-.121],[R*.084,.458,-.177],[0,.328,-.234]],.039,M),l([[0,.41,-.214],[R*.077,.417,-.208]],z=>.021+z*.027,"#74232d");o([0,.41,-.227],.025,"#a52f36");let B=[.416,.221,-.023],A=[.306,.251,-.31];n.arm(1,[.27,.414,0]),v([.27,.414,0],B,A,.087,M),l([u(B,A,.739),A],.068,L),r([.289,.257,-.334],.066,.048,.048,b),r([.25,.265,-.318],.03,.024,.033,b),n.carried(1);let U=C.clone().multiply(a(.364,.253,-.181,0,-.337,.042));e.xf(U),((R,z,O,V=0)=>{let tt=[[-.158,-.474+V],[-.118,-.126],[-.093,.007],[-.073,.083],[-.035,.112],[.041,.113],[.105,.088],[.123,.022],[.156,-.385+V]];for(let W=0;W<tt.length-1;W++){let Q=tt[W],ht=tt[W+1],ct=O===E?1:.998;e.quad([Q[0],Q[1],R-z],[Q[0],Q[1],R+z],[ht[0],ht[1],R+z],[ht[0],ht[1],R-z],{c:Qt(at(O),ct)})}})(0,.097,E);for(let R of[-.345,-.311,-.267]){let z=.123+.033*(.022-R)/.407;l([[z,R,-.096],[z,R,.096]],.008,p);let O=-.118-.04*(-.126-R)/.348;l([[O,R,-.096],[O,R,.096]],.008,p)}for(let R of d){let z=[[-.158,-.474,R*.097],[-.118,-.126,R*.097],[-.093,.007,R*.097],[-.073,.083,R*.097],[-.035,.112,R*.097],[.041,.113,R*.097],[.105,.088,R*.097],[.123,.022,R*.097],[.156,-.385,R*.097]];l(z,.009,"#922129")}e.xf(C);let D=[-.404,.239,-.086],I=[-.426,.406,-.269];n.arm(-1,[-.271,.419,0]),v([-.271,.419,0],D,I,.085,M),l([u(D,I,.695),I],.065,L),r([-.428,.434,-.279],.051,.051,.049,b),l([[-.393,.433,-.287],[-.357,.469,-.316],[-.371,.492,-.326]],.019,b),l([[-.451,.455,-.273],[-.448,.497,-.29],[-.417,.514,-.311],[-.385,.503,-.329]],.02,b);for(let R=0;R<2;R++)l([[-.457,.438,-.274],[-.487-R*.019,.463-R*.018,-.284]],.015,b);n.torso();for(let R of d){let z=[[R*.126,.498,.092],[R*.129,.535,.016],[R*.149,.514,-.115],[R*.155,.453,-.197],[R*.156,.305,-.245],[R*.162,.17,-.264],[R*.161,-.034,-.263],[R*.19,R>0?-.21:-.134,-.254]];for(let V=0;V<z.length-1;V++){let tt=z[V],W=z[V+1],Q=(ct,$)=>[ct[0]+$*.024,ct[1],ct[2]];if(e.quad(Q(tt,-1),Q(tt,1),Q(W,1),Q(W,-1),{c:at("#f9ba13")}),V<3)continue;let ht=Math.round((tt[1]-W[1])/.022);for(let ct=0;ct<ht;ct++){let $=u(tt,W,ct/ht);l([[$[0]-.022,$[1],$[2]-.001],[$[0]+(ct%3===0?.007:-.01),$[1],$[2]-.001]],.0027,m)}}let O=z[z.length-1];l([[O[0]-.022,O[1],O[2]],[O[0]+.022,O[1],O[2]]],.009,"#ab6626")}n.worn(),e.xf(C.clone().multiply(a(0,.674,-.048,.083,.176,.124))),r([0,0,0],.156,.167,.148,b),r([0,.092,.045],.165,.102,.135,x),r([.067,.119,-.053],.115,.056,.085,"#96928a");for(let R of d)r([R*.142,-.015,0],.027,.039,.029,b),r([R*.144,.063,0],.026,.067,.071,x),r([R*.031,-.06,-.134],.039,.019,.022,"#918681"),l([[R*.024,.008,-.148],[R*.046,.022,-.142],[R*.066,.02,-.136],[R*.084,.008,-.126]],.005,m),l([[R*.032,.061,-.14],[R*.058,.07,-.13],[R*.093,.061,-.112]],.009,x);r([0,-.021,-.147],.029,.023,.026,b),r([0,-.111,-.101],.054,.052,.043,"#7a736d"),r([0,-.137,-.101],.032,.042,.036,"#918981"),l([[-.043,-.068,-.13],[-.02,-.083,-.142],[0,-.086,-.147],[.024,-.082,-.141],[.043,-.068,-.13]],.006,m)}if(i===10){let b="#774030",x="#251b20",M="#ed5a26",T="#ffc562",E="#232840",L="#2855bf",C="#213c80";n.hips(.92,.08);for(let O of d){n.leg(O);let V=O===1?[.103,.053,.025]:[-.302,.055,-.042],tt=O===1?[.111,.532,-.032]:[-.194,.507,-.129],W=O===1?[.129,.92,0]:[-.041,.926,0];S(V,"#fff0cc","#92625a",O>0?-.08:.5),l([V,tt,W],Q=>.047+.038*Q,E),l([u(V,tt,.07),u(V,tt,.144)],.053,M),l([u(V,tt,.147),u(V,tt,.176)],.055,T)}n.torso(),r([.045,.913,.002],.192,.105,.126,E);let B=a(.047,.941,0,.016,0,.087);e.xf(B),c([[.147,-.081],[.224,-.066],[.221,.01],[.171,.13],[.205,.326],[.205,.407],[.18,.451],[.09,.492]],M),c([[.167,-.094],[.225,-.094],[.228,-.074],[.226,-.04]],"#b43626"),c([[.104,.473],[.116,.532],[.103,.554]],"#d34820"),l([[0,-.074,-.175],[0,.126,-.132],[0,.32,-.158],[0,.429,-.15],[0,.492,-.084],[0,.547,-.087]],.008,T),n.head([0,.56,0]),l([[0,.456,0],[0,.639,0]],.064,b),n.torso();for(let O of d)l([[O*.142,.007,-.126],[O*.096,.095,-.116]],.009,"#ae3627"),l([[O*.088,.46,-.074],[O*.17,.423,-.078],[O*.202,.4,-.04]],.015,T);let A=[-.369,.197,-.037],U=[-.169,.078,-.095];n.arm(-1,[-.187,.385,0]),v([-.187,.385,0],A,U,.065,M),r(U,.049,.062,.047,b);let P=[.285,.146,-.035],D=[.302,.017,-.217];n.arm(1,[.19,.389,0],"planted",D),v([.19,.389,0],P,D,.07,M),l([u(P,D,.7),u(P,D,.888)],.053,"#bd3723"),r(D,.051,.052,.051,b),n.still();let I=h(B,D);e.xf(a(...I,.07,-.273,.46)),l([[0,.127,0],[0,-.846,0]],.014,m),l(f([.055,.121,0],.055,.055,0,y),.018,m),c([[.01,-.818],[.052,-.48],[.076,-.109],[.021,-.07]],L,1,{c:(O,V,tt)=>at(Math.cos(tt*6)>0?L:C)}),c([[.051,-.48],[.056,-.438]],p,1),l([[0,-.812,0],[0,-.867,0]],.015,"#9a6548"),n.worn(),e.xf(B.clone().multiply(a(0,.678,-.021,.035,-.176,-.169))),r([0,0,0],.127,.159,.139,b),r([0,.079,.047],.147,.123,.155,x),r([0,.16,.142],.062,.059,.06,_);let R=[[0,.163,.143],[-.014,.236,.188],[-.052,.252,.258],[-.087,.171,.323],[-.116,.057,.356],[-.148,-.045,.42]],z=n.pivot("prop",R[0]);n.part((O,V)=>{V[0]=V[1]=V[7]=1,V[6]=te(Math.hypot(O[1]-z[1],O[2]-z[2])/.2)}),l(R,O=>.081-.044*O,x);for(let O=1;O<R.length;O++)o(R[O],.094-.01*O,x);n.worn(),c([[.145,.055],[.151,.072],[.146,.108]],p,1.05),r([0,.075,-.153],.159,.018,.135,p),r([0,.063,-.158],.159,.01,.131,"#f28032");for(let O of d)r([O*.124,-.012,0],.021,.032,.022,b),o([O*.135,-.046,-.017],.013,_),r([O*.051,.002,-.132],.01,.014,.01,m),l([[O*.03,.042,-.136],[O*.056,.054,-.123],[O*.076,.042,-.111]],.006,x);r([0,-.021,-.134],.022,.021,.024,b),r([0,-.07,-.122],.046,.022,.013,"#3b181c"),l([[-.042,-.057,-.123],[-.018,-.065,-.133],[.018,-.065,-.133],[.042,-.057,-.123]],.008,p)}if(i===11){let b="#d7966b",x="#a94821",M="#7f311b",T="#232330",E="#181727",L="#f36921",C=[.02,.054,.014],B=[.018,.519,.005],A=[.084,1.037,.023];n.hips(1.04,.1),n.leg(1),S(C,L,"#a83c1f",-.26),l([C,u(C,B,.64),B,u(B,A,.64),A],R=>[.048,.081,.068,.112,.113][Math.round(R*4)],E),n.leg(-1);let U=[-.114,1.041,.025],P=[-.469,.77,-.138],D=[-.094,.562,-.049];l([U,u(U,P,.55),P],R=>[.111,.102,.073][Math.round(R*2)],E),o(P,.073,E),l([P,u(P,D,.4),D],R=>[.073,.08,.049][Math.round(R*2)],E),e.xf(a(...D,-1.22,.039,-.134)),r([0,-.022,-.048],.064,.031,.134,"#ad341c"),r([0,.004,-.048],.065,.052,.137,L),e.xf(null),n.torso(),r([-.011,1.019,0],.221,.139,.145,E);let I=a(-.008,1.03,0,-.052,0,-.083);e.xf(I),c([[.149,-.091],[.228,-.054],[.203,.125],[.269,.323],[.264,.431],[.239,.463],[.104,.531]],T,.733),c([[.231,-.055],[.228,-.016]],"#111322"),n.head([0,.56,0]),l([[0,.479,0],[0,.654,0]],.091,b),n.torso(),c([[.106,.525],[.111,.531]],"#161423");for(let R of d){let z=[R*.25,.399,0],O=R>0?[.454,.471,-.026]:[-.562,.317,-.017],V=R>0?[.211,.719,-.023]:[-.858,.377,-.061];n.arm(R,z,R>0&&"head",V),o(z,.101,b),l([z,u(z,O,.382),O],tt=>[.093,.097,.069][Math.round(tt*2)],b),o(O,.069,b),l([O,u(O,V,.236),V],tt=>[.069,.073,.043][Math.round(tt*2)],b),R>0?(r(V,.05,.075,.055,b),l([[.223,.73,-.022],[.209,.777,.005],[.178,.785,.034]],.02,b)):(r([-.9,.387,-.064],.088,.032,.041,b),l([[-.903,.389,-.061],[-.981,.39,-.07],[-1.011,.382,-.084]],.018,b),l([[-.89,.39,-.086],[-.928,.377,-.112]],.018,b))}n.worn(),e.xf(I.clone().multiply(a(0,.696,-.019,.102,-.206,.102))),r([0,.005,-.013],.145,.182,.155,b),r([0,-.087,-.015],.143,.108,.146,x),r([0,-.032,-.171],.023,.021,.021,b);for(let R of d)l([[R*.032,-.007,-.166],[R*.05,-.012,-.162],[R*.073,-.005,-.15]],.005,m),l([[R*.027,.045,-.164],[R*.063,.044,-.151],[R*.087,.036,-.138]],.008,M),r([R*.04,-.069,-.145],.049,.02,.018,M),r([R*.151,0,0],.045,.084,.081,"#403335"),r([R*.173,0,0],.037,.073,.068,_),r([R*.202,0,0],.012,.046,.044,"#ffcc57");l([[-.025,-.091,-.156],[0,-.096,-.159],[.025,-.091,-.156]],.004,m),l(f([0,.014,0],.167,.188,0,y),.019,_)}let w=new Ge(n.build(),t);return w.rotation.y=[-.344,-.63,.259][i-9],w}function dp(i,t){return[cp,hp,up,fp][Math.floor(i/3)](i,t)}function H_(i,t,e,n){let s=t===5,o=s||t===11?.81:.59,l=s?4.65:4.12,c=[1,-1,1,-1,1,1,-1,1,-1,1,-1,-1][t],a=n&&i.items.find(p=>p.id===n),[h,f]=a?Be(i.psi,a.pos[0],a.pos[2]):[0,0],u=a&&h?f-a.ow/2-.7:i.r1-2.42,d=a&&h?Math.sign(h):c,m=null,_=1/0;for(let p=i.r1-1.3;p>i.r0+1;p-=.25){let g=Math.min(l,p-i.r0+.45),[y,,S]=Lt(i.psi,0,0,p-g);for(let v of[d,-d])for(let w of[.89,1.12,1.35,.71]){if(w<o)continue;let[b,,x]=Lt(i.psi,v*w,0,p);if(e&&Math.hypot(e.x-b,e.z-x)<o+.35)continue;let T=(i.visitorSpace(b,x)?0:100)+Math.abs(p-u)+(l-g)*3+Math.abs(w-.89)+(v===d?0:.24);if(!(T>=_)){for(let E of i.people){let L=Math.max(0,Math.min(1,((E.x-y)*(b-y)+(E.z-S)*(x-S))/(g**2+w**2))),C=Math.hypot(E.x-y-(b-y)*L,E.z-S-(x-S)*L);T+=50*Math.max(0,o+.3-C)}T>=_||(_=T,m={x:b,z:x,wing:i,space:o,cx:y,cz:S,yaw:Ve(y,S,b,x),hit:s?.6:.34})}}}return m}function G_(i){let t=i.guest;if(!t)return;let{wing:e,meshes:n}=t,s=(r,o)=>r.splice(r.indexOf(o),1);for(let r of n)r.removeFromParent(),s(i.byZone.get(e.id),r),r.userData.twin||r.geometry.dispose();s(xi(i.root0,e.area).people,t),s(i.root0.all.people,t),e.guest=i.guest=null,i.dirty=!0}function P0(i,t){if(i.guest?.guest.index===t?.index&&i.guest?.wing.id===t?.room&&i.guest?.guest.near===t?.near||(G_(i),!t))return;let e=i.root0.all.wings.find(_=>_.id===t.room);if(!e)return;let{index:n}=t,s=xi(i.root0,e.area),r=H_(e,n,s===i.plan&&i.eye,t.near),{x:o,z:l,yaw:c}=r;i.M.guest||=lp(i.M.clay);let a=dp(n,i.M.guest);a.rotation.y+=c+Math.PI,a.position.set(o,0,l),r.height=a.geometry.boundingBox.max.y*a.scale.y;let h=new ao;r.hitProp=(_,p)=>(h.ray.origin.fromArray(_),h.ray.direction.fromArray(p),h.intersectObject(a,!1).length>0);let f=new Dn;for(let _ of n===5?[-.29,.29]:[0])hn(f,_,0,.003,[[0,Ae(.52)],[.2,Ae(.64)],[.46,Ae(1)]],18,1,.86,0);let u=new Ge(f.build(),i.M.shade);u.renderOrder=1;let d=a.clone();d.userData.twin=!0;let m=i.groups.get(s.id);m.real.add(a,u),m.mirror.add(d),r.meshes=[a,u,d],r.guest=t,r.motion=new mc(r,i.M.guest.userData.pose);for(let _ of r.meshes)_.visible=i.zoneOn.get(e.id);i.byZone.get(e.id).push(...r.meshes),e.guest=i.guest=r,s.people.push(r),s.all.people.push(r),i.dirty=!0}var pp=[{ratio:1,mirror:!0},{ratio:.85,mirror:!0},{ratio:.72,mirror:!0},{ratio:.72,mirror:!1},{ratio:.6,mirror:!1}],V_=30*6e4,yp=256,W_=900,F=null,_c=(i,t)=>i.src+"|"+i.d.at+"|"+i.d.avg+"|"+t,Qi=new Map;function X_(i,t){let e=_c(i,t),n=Qi.get(e);return n||(n=Promise.resolve().then(()=>F.o.draw(i.p,i.d,t)).then(s=>(Qi.get(e)===n&&Qi.set(e,s),s)),n.catch(()=>{Qi.get(e)===n&&Qi.delete(e)}),Qi.set(e,n)),Promise.resolve(n)}var _p=(i,t)=>{let e=Qi.get(_c(i,t));return e&&!(e instanceof Promise)?e:null},q_=i=>{let t=new Set,e=[];for(let n of[...i.all.items.filter(s=>s.hero),...i.all.items])n.d&&!t.has(n.src)&&(t.add(n.src),e.push(n));return e},Y_=(i,t)=>t+"#"+i.map(e=>_c(e,e.w+"x"+e.h)).join(",");function Z_(i,t){let e=Math.max(1,i.length),n=Math.ceil(Math.sqrt(e)),s=6,r=Math.max(64,Math.min(yp,Math.floor(Math.min(2048,t)/n)-2*s)),o=r+2*s,l=Math.ceil(e/n),c=n*o,a=l*o,h=document.createElement("canvas");h.width=c,h.height=a;let f=h.getContext("2d");f.fillStyle="#3a332c",f.fillRect(0,0,c,a);let u={},d=[];return i.forEach((m,_)=>{let p=m.w/m.h,g=p>=1?r:Math.round(r*p),y=p>=1?Math.round(r/p):r,S=_%n*o+s,v=Math.floor(_/n)*o+s;u[m.src]=[(S+.5)/c,(v+.5)/a,(S+g-.5)/c,(v+y-.5)/a],d.push({it:m,cx:S,cy:v,w:g,h:y})}),{cv:h,x:f,rects:u,cells:d,long:r}}function J_(i,t){let e=F.gen,n=new Set(i.cells.map(f=>_c(f.it,i.long)));for(let f of Qi.keys())n.has(f)||Qi.delete(f);let s=0,r=0,o=(f,u)=>{i.x.drawImage(u,f.cx-3,f.cy-3,f.w+6,f.h+6),i.x.drawImage(u,f.cx,f.cy,f.w,f.h)},l=f=>{let u=performance.now();!f&&u-s<400||(s=u,t.needsUpdate=!0,F.world.dirty=!0)},c=[];for(let f of i.cells){let u=_p(f.it,i.long);u?o(f,u):c.push(f)}if(l(!0),!c.length)return;r=c.length;let a=0,h=()=>{if(a>=c.length||F.gen!==e)return;let f=c[a++];X_(f.it,i.long).then(u=>{F.gen===e&&o(f,u)},()=>{}).then(()=>{F.gen===e&&(r--,l(r===0),h())})};for(let f=0;f<3;f++)h()}function K_(i){if(!i||!i.d)return null;let t=_p(i,F.atlasLong);if(!t)return null;let e=document.createElement("canvas");return e.width=t.width,e.height=t.height,e.getContext("2d").drawImage(t,0,0),e}var $_=i=>i.open.join(",")+"#"+Object.keys(i.done).sort().map(t=>t+":"+i.done[t].avg+":"+i.done[t].at).join(",")+"#"+JSON.stringify(i.order||{})+JSON.stringify(i.deco||{})+"#"+(i.centre||"")+JSON.stringify(i.centres||{})+"#"+(i.door||"")+"#"+(i.decoRoom||"")+"#"+JSON.stringify(i.areas||{})+JSON.stringify(i.spots||{})+"#"+!!i.tour+vp(i);function vp(i){return!i.visit&&!i.tour&&!!i.book}function j_(i){F.relabelPending=!1,F.door&&Mc();let t=!!(F.shown&&F.deco&&F.dv&&(F.nav.walk||F.nav.tele||F.nav.hold)),e=F.shown&&F.plan?(()=>{try{let a=F.nav.bookmark();return delete a.item,a}catch{return null}})():null,n=$f(i.exhibits,{open:i.open,done:i.done,order:i.order,deco:i.deco,centre:i.centre,centres:i.centres,areas:i.areas,spots:i.spots,door:i.door,book:vp(i),firstPick:i.tour&&!i.reveal}),s=F.deco&&F.dv?.look==="door"&&F.plan?.door!==n.door,r=F.plan&&F.plan.rope;e&&e.bay==="rope"&&r&&i.reveal&&n.bays[r.i]?.wing?.id===i.reveal&&(e.bay=r.i);for(let a of n.areas)a.fx=i.fx||null,a.deco=i.decoRoom||null;n.revealRope=!!i.tour;let o=q_(n),l=Y_(o,F.world.maxTex),c=null;if(l!==F.atlasKey){F.atlasKey=l,F.gen++;let a=Z_(o,F.world.maxTex),h=Do(a.cv,1);F.atlasLong=a.long,F.world.forget(),F.world.setAtlas(h,{rects:a.rects}),c=[a,h]}if(P0(F.world,null),F.world.build(n),F.plan=n,F.nav.setPlan(n),F.ui.setPlan(n),c&&J_(...c),e&&(F.nav.restore(e),F.nav.update(0)),tv(n),F.deco&&bc(),t||s){let a=F.dv;F.dv=null,wp(a)}Q_(n)}var mp=document.createElement("canvas").getContext("2d"),U0="Hamburgefonstiv 1913 QWR \u014C",gc=i=>(mp.font="400 40px "+i,mp.measureText(U0).width),k0=i=>{try{return document.fonts.check(`400 40px "${i}"`,U0)&&(gc(`"${i}", monospace`)!==gc("monospace")||gc(`"${i}", serif`)!==gc("serif"))}catch{return!0}},L0=new Set,N0=new Set;function Mp(){if(!(!F||!F.plan)){if(F.shown&&F.nav.walk?.approach){F.relabelPending=!0;return}if(F.sig="",F.world.reletter(),F.shown){let i=Object.assign({},F.o,{fx:null,enter:!1,focus:null});uv(i),F.dv&&bc()}}}function Q_(i){for(let t of i.all.wings){let e=t.font;if(!e||L0.has(e)||N0.has(e))continue;if(k0(e)){L0.add(e);continue}N0.add(e);let n=0,s=o=>{N0.delete(e),o&&(L0.add(e),Mp())},r=()=>{k0(e)?s(!0):++n>40?s(!1):setTimeout(r,150)};try{document.fonts.load('400 40px "'+e+'"',U0).then(r,r)}catch{r()}}}var vc=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},xc=new Bt,yc=new Bt;function tv(i){F.fx=null;let t=i.fx,e=t&&F.world.byZone.get("fx:"+t.slot);if(!e||!e.length||vc())return;let n=i.all.wings.find(o=>o.id===t.room),s=t.slot==="centre"?null:n&&n.spots[t.slot];if(t.slot!=="centre"&&!s)return;let r=s?Lt(n.psi,s[0],0,s[1]):[0,0,0];F.fx={list:e,x:r[0],z:r[2],rug:t.slot==="rug",t0:0,T:t.slot==="rug"?420:460},bp(performance.now())}function bp(i){let t=F.fx;if(!t)return;t.t0||(t.t0=i);let e=Math.min(1,(i-t.t0)/t.T),n=1-Math.pow(1-e,3),s=e>.7?Math.sin((e-.7)/.3*Math.PI)*.035:0,r=t.rug?.55+.45*n:.9+.1*n,o=t.rug?1:r-s,l=t.rug?0:.42*(1-n)*(1-n);xc.makeTranslation(t.x,l,t.z).multiply(yc.makeScale(r+(t.rug?0:s),o,r+(t.rug?0:s))).multiply(yc.makeTranslation(-t.x,0,-t.z));for(let c of t.list)c.userData.bucket!=="shade"&&(c.matrix.copy(xc),c.updateMatrixWorld(!0));if(F.world.dirty=!0,e>=1){for(let c of t.list)c.matrix.identity(),c.updateMatrixWorld(!0);F.fx=null}}function Sp(i=null){let t=F.plan,e=t.R+ft.vest-.035,n=Fo(t.door)?.hinge??ft.archW/2-.1;F.door={t0:0,walk:i,leaves:[["door:L",Lt(t.entry.psi,-n,0,e),-1],["door:R",Lt(t.entry.psi,n,0,e),1]]}}function ev(){if(!(!F||F.door||F.deco)){if(F.nav.locked=!0,vc()){F.o.leave();return}Sp(),F.sound.tick()}}function nv(i){let t=F.door;if(!t)return;t.t0||(t.t0=i);let e=i-t.t0,n=te(e/760);if(t.walk){let s=t.walk.approach-t.walk.s;if(F.nav.walk!==t.walk||s<-1.5){Mc();return}n=te((4.8-s)/4.3),n&&!t.opening&&(t.opening=!0,F.sound.tick())}for(let[s,r,o]of t.leaves){xc.makeTranslation(r[0],0,r[2]).multiply(yc.makeRotationY(o*n*1.36)).multiply(yc.makeTranslation(-r[0],0,-r[2]));for(let l of F.world.byZone.get(s)||[])l.matrix.copy(xc),l.updateMatrixWorld(!0)}F.world.dirty=!0,!t.walk&&(e>520&&F.ui.day(!0),e>980&&!t.gone&&(t.gone=!0,F.o.leave()))}function Mc(){if(!(!F||!F.door)){for(let[i]of F.door.leaves)for(let t of F.world.byZone.get(i)||[])t.matrix.identity(),t.updateMatrixWorld(!0);F.door.walk&&delete F.door.walk.approach,F.door=null,F.world.dirty=!0}}function wp(i){if(!F||!F.plan)return;let t=!!i,e=F.dv;if(t!==!!F.deco&&(F.deco=t,F.root.classList.toggle("deco",t),F.ui.reset(),t||F.ui.layout()),F.dv=i||null,bc(),!t||!F.shown)return;let n=F.nav,s=(g,y,S)=>n.goTo(g,y,Object.assign({brisk:!0},S)),r=i.look==="height"?F.plan:i.area?xi(F.plan,i.area)||F.plan:i.slot==="centre"||i.room==="hall"?F.plan:xi(F.plan,(F.plan.all.wings.find(g=>g.id===i.room)||{}).area);if(r&&r!==n.plan){n.cross(r,()=>{F.dv===i&&(F.dv=null,wp(i))});return}let o=n.plan,l=!e||e.room!==i.room||e.slot==="centre"!=(i.slot==="centre")||(e.look||"")!==(i.look||"")||(e.area||"")!==(i.area||""),c=i.room==="hall"||i.room.startsWith("hall:");if(c&&i.look==="height"){let g=o.links.find(y=>y.link.to===i.area||"hall:"+y.link.to===i.room);if(l&&g){let y=Lt(g.psi,0,0,o.R-.1);s(y[0],y[2],{yaw:g.psi,pitch:-.46})}return}if(c&&i.look==="ceiling"){if(l){let g=o.R*.7,y=Lt(o.entry.psi,0,0,g),S=o.H+ft.corniceH+o.R*ft.domeK-ft.eye;s(y[0],y[2],{yaw:o.entry.psi+Math.PI,pitch:Math.atan2(S,g)-.13})}return}if(c&&i.look==="wall"){if(l){let g=o.bays.find(v=>v.kind==="wall")||o.bays.find(v=>v.kind==="niche")||o.bays.find(v=>v.kind==="wing")||o.entry,y=Lt(g.psi,0,0,-o.R*.45),S=Lt(g.psi,0,o.H*.42,o.R);s(y[0],y[2],{point:S})}return}if(i.look==="door"&&!o.sub){if(l){let g=F.canvas.clientHeight||n.h,y=(F.canvas.clientWidth||n.w)/g,S=Fo(o.door),v=S?S.w+1.09:ft.archW/2+.18,w=Math.tan(E0(y)*Math.PI/360),b=S?S.top+.4:ft.spring+ft.archW/2,x=Math.min(ft.vest+1.5,Math.max(b/Math.max(1,2-340/g),v/y)/w),M=Lt(o.entry.psi,0,0,o.R+ft.vest-x);s(M[0],M[2],{yaw:o.entry.psi,pitch:Math.atan2(b/2-ft.eye,x)-(S?58/g:.07)})}return}if(i.slot==="centre"||c){if(!l)return;if(i.look==="floor"){let g=Lt(o.entry.psi,0,0,o.R*.71);s(g[0],g[2],{yaw:o.entry.psi+Math.PI,pitch:-.37})}else if(o.sub&&i.slot!=="centre"){let g=n.midSpot();s(g.x,g.z,{yaw:g.yaw})}else{let g=Lt(o.entry.psi,0,0,o.R*.62);s(g[0],g[2],{point:[0,1.1,0]})}return}let a=o.wings.find(g=>g.id===i.room);if(!a)return;let h=a.r0+.45,f=a.r1-.9,u=g=>Math.max(h,Math.min(f,g)),d=(g,y,S)=>{let v=Lt(a.psi,g,0,y),w=S.length===3&&S.world?S:Lt(a.psi,S[0],S[1],S[2]);s(v[0],v[2],{point:w})};if(i.look==="ceiling"){if(l){let g=Lt(a.psi,0,0,u(a.r0+Math.min(2.6,a.L*.25)));s(g[0],g[2],{yaw:a.psi,pitch:.63})}return}if(i.look==="lighting"||i.look==="chandelier"){if(l)if(i.look==="chandelier"){let g=h,y=a.r0+a.L/(2*Math.max(1,Math.round(a.L/7))),S=Lt(a.psi,0,0,g);s(S[0],S[2],{yaw:a.psi,pitch:Math.atan2(4.25-ft.eye,y-g)-.3})}else{let g=a.r0+a.L/2,y=u(g-4.6);d(0,y,[0,.5,g])}return}if(i.look==="title"){if(l){let g=Lt(a.psi,-a.hw*.45,0,u(a.r0+a.title.along+.3));s(g[0],g[2],{point:a.title.pos})}return}let m=i.slot&&a.spots[i.slot];if(m&&i.close){if(!l&&e.slot===i.slot)return;let g=m[1]-h>a.r1-m[1]?-1:1,y=u(m[1]+g*(i.slot[0]==="c"?1.7:3));d(m[0]*.25,y,[m[0],.1,m[1]]);return}if(!l&&(!m||iv(Lt(a.psi,m[0],0,m[1]))))return;let _=a.r0+a.L/2,p=u(_-4.6);m&&(i.slot==="c2"||i.slot==="c3")?d(0,p,[m[0],.35,m[1]]):d(0,p,[0,-.3,_])}var ki=new J;function Wo(i,t,e){let n=F.world.camera,s=F.canvas;n.updateMatrixWorld(),ki.set(i,t,e).applyMatrix4(n.matrixWorldInverse);let r=ki.x,o=-ki.z;if(o<.15)return{off:r<0?-1:1,dist:o};ki.applyMatrix4(n.projectionMatrix);let l=s.clientWidth||window.innerWidth,c=s.clientHeight||window.innerHeight,a={x:(ki.x+1)/2*l,y:(1-ki.y)/2*c,dist:o,off:0,w:l,h:c};return(Math.abs(ki.x)>.97||ki.y<-.97||ki.y>.9)&&(a.off=ki.x<0?-1:1),a}function iv(i){let t=Wo(i[0],i[1],i[2]);return!t.off&&t.dist<6.2&&t.x>t.w*.1&&t.x<t.w*.9&&t.y>t.h*.14&&t.y<t.h*.93}function Tp(i){let t=F.plan;if(!t||!i)return null;for(let e of[t].concat(t.areas||[])){let n=e.wings&&e.wings.find(s=>s.id===i);if(n)return{w:n,a:e}}return null}function sv(){let i=F.nav&&F.nav.plan;if(!i||!i.rope||i.sub)return null;let t=Lt(i.rope.psi,0,0,i.R+.9);return{x:t[0],z:t[2]}}function rv(){let i=F.o&&F.o.guide;if(!i||F.deco)return null;if(i==="soon"){let e=sv();return e?{e,name:"the empty room",rope:!0}:null}if(F.here===i)return null;let t=Tp(i);return!t||t.a!==F.nav.plan?null:{e:t.w.enter,name:t.w.x&&t.w.x.name||"the room"}}function ov(){let i=F.guideEl;if(!i)return;let t=rv();if(!t){i.hidden||(i.hidden=!0,i.dataset.key="");return}i.hidden=!1;let e=t.e,n=Wo(e.x,1.7,e.z),s=F.canvas.clientWidth||window.innerWidth,r=F.canvas.clientHeight||window.innerHeight,o;if(n.off||n.x<30||n.x>s-30||n.y<120||n.y>r-60){let a=n.off?n.off:n.x<s/2?-1:1;o=`edge ${a<0?"l":"r"}|translate(${a<0?34:s-34}px,${Math.round(r*.46)}px)`}else o=`on|translate(${n.x.toFixed(1)}px,${n.y.toFixed(1)}px) scale(${Math.max(.7,Math.min(1.2,5/n.dist)).toFixed(3)})`;if(o===i.dataset.key)return;i.dataset.key=o;let[l,c]=o.split("|");i.className="h3guide "+l,i.style.transform=c,i.setAttribute("aria-label","Walk to "+t.name)}function bc(){let i=F.spotBox,t=F.dv,e=F.plan,n=F.nav.plan;if(F.spots=[],!i)return;let s=[],r=t&&t.kinds||[];if(t&&e&&r.includes("centre")){let c=t.area&&xi(e,t.area)||e;n===c&&s.push({slot:"centre",pos:[0,0,0],full:!!c.centre})}else if(t&&e&&r.length){let c=n.wings.find(a=>a.id===t.room);if(c)for(let a of["c0","c1","wl","wr","c2","c3","rug"]){if(!r.includes(Fl(a)))continue;let h=c.spots[a];s.push({slot:a,wing:c,sp:h,pos:Lt(c.psi,h[0],0,h[1]),full:a==="rug"?!!c.rug:c.pieces.some(f=>f.slot===a)})}}let o=F.o&&F.o.trySlot,l=new Map([...i.children].map(c=>[c.dataset.slot,c]));for(let c of s){let a=l.get(c.slot);if(a)l.delete(c.slot);else{a=document.createElement("button"),a.type="button",a.dataset.slot=c.slot;let h=document.createElement("b");h.textContent=Hh[c.slot],a.append(document.createElement("i"),h),a.addEventListener("click",f=>{f.detail===0&&F.o.spot&&F.o.spot(a.dataset.slot)}),i.append(a)}c.kind=Fl(c.slot),c.el=a,c.key="",a.className="h3spot k-"+c.kind+(c.slot===t.slot?" on":"")+(c.full?" full":"")+(o===c.slot?" try":""),a.setAttribute("aria-label",Hh[c.slot]+(c.full?"":": empty")),F.spots.push(c)}for(let c of l.values())c.remove();Ep()}function Ep(){let i=F.spots;if(!i||!i.length)return;let t=F.canvas.clientWidth||window.innerWidth,e=F.canvas.clientHeight||window.innerHeight,n=Math.min(Math.max(66,(F.nav.inset.top||0)+13),e*.4),s=e-(F.o.trySlot?105:23),r=Math.max(0,s-n),o=i.map(a=>({m:a,s:Wo(a.pos[0],.02,a.pos[2])})),l={"-1":0,1:0},c={"-1":0,1:0};for(let{s:a}of o)a.off&&l[a.off]++;for(let{m:a,s:h}of o){let f,u="";if(h.off){let m=l[h.off]-1,_=Math.min(46,r/Math.max(1,m)),p=n+(r-_*m)/2+_*c[h.off]++;u=`${Math.min(36,Math.max(22,Math.floor(_-3)))}px`,f=`translate(${h.off<0?26:t-26}px,${p.toFixed(1)}px)`}else{let m=Math.max(.5,Math.min(1.3,4.2/h.dist));f=`translate(${h.x.toFixed(1)}px,${h.y.toFixed(1)}px) scale(${m.toFixed(3)})`}a.off=h.off;let d=`${h.off}|${f}|${u}`;d!==a.key&&(a.key=d,a.el.classList.toggle("off",!!h.off),a.el.classList.toggle("offl",h.off<0),a.el.classList.toggle("offr",h.off>0),a.el.style.transform=f,a.el.style.setProperty("--spot-size",u))}}function av(i,t){let e=null,n=46;for(let s of F.spots||[]){if(!s.full||s.off||s.kind==="rug")continue;let r=Wo(s.pos[0],.05,s.pos[2]),o=Wo(s.pos[0],s.kind==="centre"?1.6:.9,s.pos[2]);if(r.off&&o.off)continue;let l=r.x,c=r.y,a=o.x,h=o.y,f=(a-l)**2+(h-c)**2||1,u=Math.max(0,Math.min(1,((i-l)*(a-l)+(t-c)*(h-c))/f)),d=Math.hypot(i-l-u*(a-l),t-c-u*(h-c));d<n&&(n=d,e=s)}return e}var D0=new Bt,gp=new Bt;function lv(i){let t=F.grab;if(!t||i.pointerId!==t.id)return;let e=t.m,n=F.canvas.getBoundingClientRect(),s=i.clientX-n.left,r=i.clientY-n.top;if(!t.on){if(Math.hypot(i.clientX-t.x0,i.clientY-t.y0)<8)return;if(t.list=e.full&&(e.kind==="side"||e.kind==="corner")?F.world.byZone.get("fx:"+e.slot):null,!t.list||!t.list.length){t.dead=!0;return}t.on=!0,F.fx=null,F.root.classList.add("grabbing"),e.el.classList.add("lift")}if(t.dead)return;i.preventDefault();let o=F.world.camera.position,l=F.nav.ray(s,r);if(l[1]>-.03)return;let c=-o.y/l[1],a=e.wing,[h,f]=Be(a.psi,o.x+l[0]*c,o.z+l[2]*c);h=Math.max(-(a.hw-.35),Math.min(a.hw-.35,h)),f=Math.max(a.r0+.35,Math.min(a.r1-.35,f));let u=e,d=1/0;for(let g of F.spots){if(g.kind!==e.kind)continue;let y=Math.hypot(g.sp[0]-h,g.sp[1]-f);y<d&&(d=y,u=g)}u!==t.over&&(t.over&&t.over.el.classList.remove("over"),t.over=u,u!==e&&u.el.classList.add("over"));let m=Lt(a.psi,h,0,f),_=e.kind==="side"&&u!==e,p=g=>(D0.makeTranslation(m[0],g,m[2]),_&&D0.multiply(gp.makeRotationY(Math.PI)),D0.multiply(gp.makeTranslation(-e.pos[0],0,-e.pos[2])));for(let g of t.list)g.matrix.copy(p(g.userData.bucket==="shade"?0:.14)),g.updateMatrixWorld(!0);F.world.dirty=!0}function xp(i,t){let e=F.grab;if(!e||i&&i.pointerId!==e.id)return;if(F.grab=null,F.root.classList.remove("grabbing"),!e.on){t&&!e.dead&&F.o.spot&&F.o.spot(e.m.slot);return}e.m.el.classList.remove("lift"),e.over&&e.over.el.classList.remove("over");let n=()=>{for(let s of e.list)s.matrix.identity(),s.updateMatrixWorld(!0);F.world.dirty=!0};if(t&&e.over&&e.over!==e.m&&F.o.move){let s=F.sig;F.o.move(e.m.slot,e.over.slot),F.sig===s&&n()}else n()}var Ws=new J;function cv(i,t,e){let n=F.world.camera,s=F.canvas;if(n.updateMatrixWorld(),Ws.set(i,t,e).project(n),Ws.z>1||Ws.z<-1||Math.abs(Ws.x)>1.05||Math.abs(Ws.y)>1.05)return null;let r=s.clientWidth||window.innerWidth,o=s.clientHeight||window.innerHeight;return{x:(Ws.x+1)/2*r,y:(1-Ws.y)/2*o}}function hv(i){let t=document.createElement("div");t.id="hall3d";let e=document.createElement("canvas");e.className="h3view";let n=document.createElement("div");n.className="h3ui";let s=document.createElement("div");s.className="h3spots";let r=document.createElement("button");r.type="button",r.className="h3guide",r.hidden=!0,r.innerHTML='<i aria-hidden="true"></i>',t.append(e,n,s,r);let o=document.getElementById("app");document.body.insertBefore(t,o||null),F={root:t,canvas:e,spotBox:s,guideEl:r,here:null,spots:[],dv:null,grab:null,o:i,gen:0,sig:"",mark:null,raf:0,shown:!1,plan:null,atlasLong:yp};let l=F.world=new ac(e,{hi:async y=>F.o.draw(y.p,y.d,W_)}),c=F.sound=new fc(!!i.sound),a=!0;F.quiet=y=>{a=y};let h=F.nav=new cc(l,{ctx:y=>F.ui&&F.ui.setCtx(y),toast:y=>F.ui&&F.ui.toast(y),quick:y=>F.ui&&F.ui.openQuick(y),empty:y=>{F.o.pick?F.o.pick(y.x.id):F.ui&&F.ui.toast("Not painted yet")},chat:y=>F.ui&&F.ui.chat(y),book:()=>F.ui&&F.ui.app.guestBook&&F.ui.readBook(),fade:y=>F.ui&&F.ui.fade(y),step:(y,S)=>c.step(y,S),enter:(y,S,v)=>{F.here=S?S.id:null,c.setSpace(S?"room":"hall"),S&&v!==""&&!a&&c.chime(),F.o.room&&F.o.room(S?S.id:null)},used:y=>F.ui&&F.ui.used(y),tap:()=>!!F.deco||!!F.ui&&F.ui.tapped(),soon:()=>{F.o.soon?F.o.soon():F.ui&&F.ui.toast("Coming soon")},door:()=>ev(),area:y=>{F.ui&&F.ui.area(y),F.deco&&bc(),F.o.area&&F.o.area(y.id)}});F.ui=new uc(n,{nav:h,sound:c,get plan(){return F.plan},project:cv,thumb:K_,leave:()=>F.o.leave(),get paintMore(){return F.o.paintMore||null},paint:y=>F.o.paint(y),repaint:y=>F.o.repaint(y),share:y=>F.o.share(y),view:y=>F.o.view&&F.o.view(y),pick:y=>F.o.pick&&F.o.pick(y),soon:()=>{F.o.soon?F.o.soon():F.ui.toast("Coming soon")},quick:y=>F.o.quick&&F.o.quick(y),get arrange(){return F.o.arrange},get canAdd(){return F.o.canAdd},get visit(){return F.o.visit||null},get guestBook(){return!F.o.visit&&!F.o.tour&&!F.o.decoRoom&&F.o.guestBook},get visits(){return F.o.visits||null},get canView(){return!!F.o.view}}),h.attach(e);let f=y=>{F.shown&&F.door?.walk&&!r.contains(y.target)&&(h.skipApproach(),Mc())};document.addEventListener("pointerdown",f,!0),document.addEventListener("keydown",f,!0),r.addEventListener("click",()=>{let y=F.o&&F.o.guide;if(!y)return;if(y==="soon"){h.toRope(()=>setTimeout(()=>{F.shown&&F.o.guide==="soon"&&F.o.soon&&F.o.soon()},1100));return}let S=Tp(y);if(!S)return;let v=S.w.items&&(S.w.items.find(w=>w.d)||S.w.items[0]);v&&S.a===h.plan?h.toItem(v):h.toRoom(y)}),t.addEventListener("pointerdown",y=>{if(!F.deco||F.grab||!F.spots.length||y.pointerType==="mouse"&&y.button!==0)return;let S=y.target.closest&&y.target.closest(".h3spot"),v=e.getBoundingClientRect(),w=S?F.spots.find(b=>b.el===S):y.target===e?av(y.clientX-v.left,y.clientY-v.top):null;w&&(y.stopPropagation(),F.grab={m:w,id:y.pointerId,x0:y.clientX,y0:y.clientY,on:!1})},!0),window.addEventListener("pointermove",lv,{passive:!1}),window.addEventListener("pointerup",y=>xp(y,!0)),window.addEventListener("pointercancel",y=>xp(y,!1));let u="";F.fit=(y=!0)=>{if(!F.shown)return;let S=e.clientWidth||window.innerWidth,v=e.clientHeight||window.innerHeight,w=window.devicePixelRatio||1,b=S+"x"+v+"@"+w;b!==u&&(u=b,l.resize(S,v,w),h.resize(S,v),F.ui.layout(),y&&(h.update(0),l.render()))},window.addEventListener("resize",F.fit),window.ResizeObserver&&new ResizeObserver(F.fit).observe(e),window.addEventListener("keydown",y=>{if(!F.shown)return;let S=y.target;S&&(S.tagName==="INPUT"||S.tagName==="TEXTAREA")||F.deco||F.reveal||(F.ui.key(y)||h.key(y))&&y.preventDefault()}),t.addEventListener("pointerup",()=>{c.on&&c.start()},!0),document.addEventListener("visibilitychange",()=>{F.shown&&(document.hidden?c.rest():(c.wake(),F.lastT=0,l.dirty=!0))}),e.addEventListener("webglcontextrestored",()=>{l.dirty=!0});let d=window.matchMedia?.("(prefers-reduced-motion: reduce)"),m=0,_=0,p=[];F.lastT=0;let g=y=>{if(F.raf=0,!F.shown)return;let S=F.lastT?(y-F.lastT)/1e3:.016;F.lastT=y;let v=h.update(Math.min(S,.1));if(F.fx&&bp(y),F.door&&nv(y),F.relabelPending&&!h.walk&&Mp(),!(F.reveal&&(fv(y),!F.shown))){if(!d?.matches&&!F.deco&&!F.reveal&&!F.door&&!h.locked&&!h.tele&&l.visitors.update(l,S,F.ui.talker,{visiting:F.ui.focused,going:h.walk?.end}),l.dirty&&l.render(),F.deco&&Ep(),ov(),F.ui.talker&&F.ui.placeBub(),v&&m<pp.length-1){if(S<.4&&p.push(S),p.length>=30){let w=p.sort((b,x)=>b-x)[15];p=[],_=w>.024?_+1:0,_>=2&&(_=0,m++,l.setQuality(pp[m]),l.render())}}else v||(p=[]);F.raf=requestAnimationFrame(g)}};F.loop=()=>{F.raf||(F.lastT=0,F.raf=requestAnimationFrame(g))},window.__hall={get spots(){return F.spots},get world(){return F.world},get nav(){return F.nav},get ui(){return F.ui},get plan(){return F.plan},fontReady:k0,stats:()=>F.world.stats()}}function xT(i=()=>!1){let t=()=>{if(!F){if(i()){setTimeout(t,600);return}hd()&&setTimeout(t,120)}};setTimeout(t,0)}function uv(i){F||hv(i),F.o=i,F.sound.on=!!i.sound,F.sound.out&&F.sound.setOn(!!i.sound);let t=$_(i),e=!F.plan,n=!F.shown;t!==F.sig&&(F.sig=t,j_(i)),P0(F.world,F.ui.app.guestBook?i.guest:null),F.ui.syncGuest(F.world.guest),F.ui.syncPaint();let s=i.focus&&F.plan.all.items.find(l=>l.id===i.focus),r=()=>{F.nav.plan!==F.plan&&(F.nav.useArea(F.plan),F.world.setArea(F.plan),F.ui.area(F.plan),i.area&&i.area("main"))};if(!n){s&&F.nav.toItem(s);return}F.shown=!0,F.root.hidden=!1,document.body.classList.add("h3on"),F.quiet(!0),F.fit(!1);let o=!i.enter&&F.mark&&Date.now()-F.mark.at<V_?F.mark.b:null;if(o)F.nav.restore(o),F.ui.reset(),i.area&&i.area(F.nav.plan===F.plan?"main":F.nav.plan.id),s&&F.nav.toItem(s);else if(s){let l=F.plan;F.ui.reset(),r(),F.nav.jump(l.start.x,l.start.z,l.start.yaw,0),F.nav.toItem(s)}else{F.ui.reset(),r();let l=()=>{F.o.hint&&F.ui.hintStart()};if(vc()){let c=F.nav.midSpot();F.nav.jump(c.x,c.z,c.yaw),l()}else F.nav.walkIn(i.enter&&!i.decoRoom?7.2:0,l),F.nav.walk?.approach&&Sp(F.nav.walk)}F.nav.update(0),F.world.render(),F.quiet(!1),F.loop(),e&&(document.documentElement.dataset.hall3d="1")}function yT(i,t){if(!F||!F.shown||!F.plan.rope||vc()){t();return}let e=F.nav;e.jump(e.x,e.z,e.yaw,e.pitch),e.locked=!0,F.root.inert=!0,F.reveal={open:i,done:t,start:performance.now()}}function fv(i){let t=F.reveal,e=i-t.start,n=Math.min(1,e/650),s=n*n*(3-2*n);if(n<1){for(let[r,o]of[["rope:barrier",-1.1],["rope:sign",1.5]])for(let l of F.world.byZone.get(r)||[])l.matrix.makeTranslation(0,o*s,0),l.updateMatrixWorld(!0);F.world.dirty=!0}else if(t.open){let r=t.open;t.open=null,t.openedAt=i,r()}else i-t.openedAt>=900&&(F.reveal=null,t.done())}function _T(){if(!(!F||!F.shown)){try{F.mark={b:F.nav.bookmark(),at:Date.now()}}catch{F.mark=null}F.shown=!1,F.relabelPending&&(F.sig=""),F.reveal=null,F.root.inert=!1,Mc(),F.ui.reset(),F.root.hidden=!0,document.body.classList.remove("h3on"),F.raf&&cancelAnimationFrame(F.raf),F.raf=0,F.sound.rest()}}export{_T as closeHall,wp as decoView,k0 as fontReady,uv as openHall,yT as revealRope,xT as warm};
