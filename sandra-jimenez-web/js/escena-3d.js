var SJScene=(()=>{var qo=Object.defineProperty;var hh=Object.getOwnPropertyDescriptor;var uh=Object.getOwnPropertyNames;var Ah=Object.prototype.hasOwnProperty;var dh=(i,e)=>{for(var t in e)qo(i,t,{get:e[t],enumerable:!0})},fh=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of uh(e))!Ah.call(i,s)&&s!==t&&qo(i,s,{get:()=>e[s],enumerable:!(n=hh(e,s))||n.enumerable});return i};var ph=i=>fh(qo({},"__esModule",{value:!0}),i);var Yp={};dh(Yp,{create:()=>Vp});var Nc=0,xa=1,kc=2;var Ps=1,Hc=2,Zi=3,$n=0,wt=1,Lt=2,pi=0,qi=1,Vi=2,Da=3,Ca=4,Gc=5;var mi=100,Zc=101,qc=102,Vc=103,Yc=104,jc=200,Kc=201,Wc=202,Jc=203,Pa=204,Sa=205,Xc=206,$c=207,el=208,tl=209,nl=210,il=211,sl=212,rl=213,ol=214,mr=0,gr=1,Mr=2,Fi=3,vr=4,Er=5,wr=6,xr=7,ya=0,al=1,cl=2,Cn=0,Ba=1,Ta=2,za=3,_a=4,Ra=5,Ia=6,ba=7;var Ua=300,Fn=301,ei=302,Ss=303,ys=304,Dr=1e3,vn=1001,Cr=1002,dt=1003,Kr=1004;var Fa=1005;var Qt=1006,ll=1007;var gi=1008;var Yt=1009,Qa=1010,Oa=1011,Yi=1012,Wr=1013,An=1014,en=1015,dn=1016,Jr=1017,Xr=1018,Mi=1020,La=35902,Na=35899,ka=1021,Ha=1022,fn=1023,wn=1026,Pn=1027,Ga=1028,$r=1029,ti=1030,eo=1031;var to=1033,Bs=33776,Ts=33777,zs=33778,_s=33779,no=35840,io=35841,so=35842,ro=35843,oo=36196,ao=37492,co=37496,lo=37488,ho=37489,Rs=37490,uo=37491,Ao=37808,fo=37809,po=37810,mo=37811,go=37812,Mo=37813,vo=37814,Eo=37815,wo=37816,xo=37817,Do=37818,Co=37819,Po=37820,So=37821,yo=36492,Bo=36494,To=36495,zo=36283,_o=36284,Is=36285,Ro=36286;var as=2300,Pr=2301,dr=2302,pa=2303,ma=2400,ga=2401,Ma=2402;var hl=3200;var Za=0,ul=1,pn="",Zt="srgb",Ai="srgb-linear",cs="linear",Je="srgb";var fr=7680;var Al=519,dl=512,fl=513,pl=514,qa=515,ml=516,gl=517,Va=518,Ya=519,Ml=35044;var ja="300 es",Jt=2e3,ls=2001;function mh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var gh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gh.Float16Array=Float16Array);function Mh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vl(){let i=Qi("canvas");return i.style.display="block",i}var dc={},Oi=null;function Ka(...i){let e="THREE."+i.shift();Oi?Oi("log",e,...i):console.log(e,...i)}function El(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ie(...i){i=El(i);let e="THREE."+i.shift();if(Oi)Oi("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function _e(...i){i=El(i);let e="THREE."+i.shift();if(Oi)Oi("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function En(...i){let e=i.join(" ");e in dc||(dc[e]=!0,Ie(...i))}function wl(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var xl={[mr]:mr,[Mr]:wr,[vr]:vr,[Fi]:Er,[gr]:gr,[wr]:Mr,[xr]:xr,[Er]:Fi},xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vo=Math.PI/180,Sr=180/Math.PI;function bs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_t[i&255]+_t[i>>8&255]+_t[i>>16&255]+_t[i>>24&255]+"-"+_t[e&255]+_t[e>>8&255]+"-"+_t[e>>16&15|64]+_t[e>>24&255]+"-"+_t[t&63|128]+_t[t>>8&255]+"-"+_t[t>>16&255]+_t[t>>24&255]+_t[n&255]+_t[n>>8&255]+_t[n>>16&255]+_t[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function vh(i,e){return(i%e+e)%e}function Yo(i,e,t){return(1-t)*i+t*e}function Io(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Eh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function wh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var He=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(f!==x||c!==u||l!==m||h!==g){let p=c*u+l*m+h*g+f*x;p<0&&(u=-u,m=-m,g=-g,x=-x,p=-p);let d=1-a;if(p<.9995){let P=Math.acos(p),_=Math.sin(P);d=Math.sin(d*P)/_,a=Math.sin(a*P)/_,c=c*d+u*a,l=l*d+m*a,h=h*d+g*a,f=f*d+x*a}else{c=c*d+u*a,l=l*d+m*a,h=h*d+g*a,f=f*d+x*a;let P=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=P,l*=P,h*=P,f*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+h*f+c*m-l*u,e[t+1]=c*g+h*u+l*f-a*m,e[t+2]=l*g+h*m+a*u-c*f,e[t+3]=h*g-a*f-c*u-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f-u*m*g;break;case"YXZ":this._x=u*h*f+l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f+u*m*g;break;case"ZXY":this._x=u*h*f-l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f-u*m*g;break;case"ZYX":this._x=u*h*f-l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f+u*m*g;break;case"YZX":this._x=u*h*f+l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f-u*m*g;break;case"XZY":this._x=u*h*f-l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f+u*m*g;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jo.copy(this).projectOnVector(e),this.sub(jo)}reflect(e){return this.sub(jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jo=new L,fc=new Dn,Qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],m=n[5],g=n[8],x=s[0],p=s[3],d=s[6],P=s[1],_=s[4],S=s[7],y=s[2],w=s[5],A=s[8];return r[0]=o*x+a*P+c*y,r[3]=o*p+a*_+c*w,r[6]=o*d+a*S+c*A,r[1]=l*x+h*P+f*y,r[4]=l*p+h*_+f*w,r[7]=l*d+h*S+f*A,r[2]=u*x+m*P+g*y,r[5]=u*p+m*_+g*w,r[8]=u*d+m*S+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*r,m=l*r-o*c,g=t*f+n*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=u*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=m*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return En("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ko.makeScale(e,t)),this}rotate(e){return En("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ko.makeRotation(-e)),this}translate(e,t){return En("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ko.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ko=new Qe,pc=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xh(){let i={enabled:!0,workingColorSpace:Ai,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Je&&(s.r=bn(s.r),s.g=bn(s.g),s.b=bn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Je&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pn?cs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ai]:{primaries:e,whitePoint:n,transfer:cs,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:Je,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var Ze=xh();function bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ui(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wi,yr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wi===void 0&&(wi=Qi("canvas")),wi.width=e.width,wi.height=e.height;let s=wi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=wi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bn(t[n]/255)*255):t[n]=bn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dh=0,Li=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wo(s[o].image)):r.push(Wo(s[o]))}else r=Wo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var Ch=0,Jo=new L,Ot=class i extends xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vn,s=vn,r=Qt,o=gi,a=fn,c=Yt,l=i.DEFAULT_ANISOTROPY,h=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=bs(),this.name="",this.source=new Li(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jo).x}get height(){return this.source.getSize(Jo).y}get depth(){return this.source.getSize(Jo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ua)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dr:e.x=e.x-Math.floor(e.x);break;case vn:e.x=e.x<0?0:1;break;case Cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dr:e.y=e.y-Math.floor(e.y);break;case vn:e.y=e.y<0?0:1;break;case Cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Ua;Ot.DEFAULT_ANISOTROPY=1;var it=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=qe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],g=c[9],x=c[2],p=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,S=(m+1)/2,y=(d+1)/2,w=(h+u)/4,A=(f+x)/4,E=(g+p)/4;return _>S&&_>y?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=A/n):S>y?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=E/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=A/r,s=E/r),this.set(n,s,r,t),this}let P=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(P)<.001&&(P=1),this.x=(p-g)/P,this.y=(f-x)/P,this.z=(u-h)/P,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Br=class extends xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ot({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Li(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends Br{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hs=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dt,this.minFilter=dt,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tr=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dt,this.minFilter=dt,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,f,u,m,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,u,m,g,x,p)}set(e,t,n,s,r,o,a,c,l,h,f,u,m,g,x,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xi.setFromMatrixColumn(e,0).length(),r=1/xi.setFromMatrixColumn(e,1).length(),o=1/xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,m=o*f,g=a*h,x=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=m+g*l,t[5]=u-x*l,t[9]=-a*c,t[2]=x-u*l,t[6]=g+m*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,m=c*f,g=l*h,x=l*f;t[0]=u+x*a,t[4]=g*a-m,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=m*a-g,t[6]=x+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,m=c*f,g=l*h,x=l*f;t[0]=u-x*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,m=o*f,g=a*h,x=a*f;t[0]=c*h,t[4]=g*l-m,t[8]=u*l+x,t[1]=c*f,t[5]=x*l+u,t[9]=m*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-u*f,t[8]=g*f+m,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=m*f+g,t[10]=u-x*f}else if(e.order==="XZY"){let u=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+x,t[5]=o*h,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ph,e,Sh)}lookAt(e,t,n){let s=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Hn.crossVectors(n,Ht),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Hn.crossVectors(n,Ht)),Hn.normalize(),Ns.crossVectors(Ht,Hn),s[0]=Hn.x,s[4]=Ns.x,s[8]=Ht.x,s[1]=Hn.y,s[5]=Ns.y,s[9]=Ht.y,s[2]=Hn.z,s[6]=Ns.z,s[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],m=n[13],g=n[2],x=n[6],p=n[10],d=n[14],P=n[3],_=n[7],S=n[11],y=n[15],w=s[0],A=s[4],E=s[8],U=s[12],z=s[1],Q=s[5],N=s[9],I=s[13],F=s[2],Z=s[6],K=s[10],H=s[14],ee=s[3],V=s[7],ne=s[11],ge=s[15];return r[0]=o*w+a*z+c*F+l*ee,r[4]=o*A+a*Q+c*Z+l*V,r[8]=o*E+a*N+c*K+l*ne,r[12]=o*U+a*I+c*H+l*ge,r[1]=h*w+f*z+u*F+m*ee,r[5]=h*A+f*Q+u*Z+m*V,r[9]=h*E+f*N+u*K+m*ne,r[13]=h*U+f*I+u*H+m*ge,r[2]=g*w+x*z+p*F+d*ee,r[6]=g*A+x*Q+p*Z+d*V,r[10]=g*E+x*N+p*K+d*ne,r[14]=g*U+x*I+p*H+d*ge,r[3]=P*w+_*z+S*F+y*ee,r[7]=P*A+_*Q+S*Z+y*V,r[11]=P*E+_*N+S*K+y*ne,r[15]=P*U+_*I+S*H+y*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],m=e[14],g=e[3],x=e[7],p=e[11],d=e[15],P=c*m-l*u,_=a*m-l*f,S=a*u-c*f,y=o*m-l*h,w=o*u-c*h,A=o*f-a*h;return t*(x*P-p*_+d*S)-n*(g*P-p*y+d*w)+s*(g*_-x*y+d*A)-r*(g*S-x*w+p*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],m=e[11],g=e[12],x=e[13],p=e[14],d=e[15],P=t*a-n*o,_=t*c-s*o,S=t*l-r*o,y=n*c-s*a,w=n*l-r*a,A=s*l-r*c,E=h*x-f*g,U=h*p-u*g,z=h*d-m*g,Q=f*p-u*x,N=f*d-m*x,I=u*d-m*p,F=P*I-_*N+S*Q+y*z-w*U+A*E;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/F;return e[0]=(a*I-c*N+l*Q)*Z,e[1]=(s*N-n*I-r*Q)*Z,e[2]=(x*A-p*w+d*y)*Z,e[3]=(u*w-f*A-m*y)*Z,e[4]=(c*z-o*I-l*U)*Z,e[5]=(t*I-s*z+r*U)*Z,e[6]=(p*S-g*A-d*_)*Z,e[7]=(h*A-u*S+m*_)*Z,e[8]=(o*N-a*z+l*E)*Z,e[9]=(n*z-t*N-r*E)*Z,e[10]=(g*w-x*S+d*P)*Z,e[11]=(f*S-h*w-m*P)*Z,e[12]=(a*U-o*Q-c*E)*Z,e[13]=(t*Q-n*U+s*E)*Z,e[14]=(x*_-g*y-p*P)*Z,e[15]=(h*y-f*_+u*P)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,u=r*l,m=r*h,g=r*f,x=o*h,p=o*f,d=a*f,P=c*l,_=c*h,S=c*f,y=n.x,w=n.y,A=n.z;return s[0]=(1-(x+d))*y,s[1]=(m+S)*y,s[2]=(g-_)*y,s[3]=0,s[4]=(m-S)*w,s[5]=(1-(u+d))*w,s[6]=(p+P)*w,s[7]=0,s[8]=(g+_)*A,s[9]=(p-P)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=xi.set(s[0],s[1],s[2]).length(),a=xi.set(s[4],s[5],s[6]).length(),c=xi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),rn.copy(this);let l=1/o,h=1/a,f=1/c;return rn.elements[0]*=l,rn.elements[1]*=l,rn.elements[2]*=l,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=f,rn.elements[9]*=f,rn.elements[10]*=f,t.setFromRotationMatrix(rn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Jt,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),m=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Jt)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ls)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Jt,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),m=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Jt)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ls)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xi=new L,rn=new ut,Ph=new L(0,0,0),Sh=new L(1,1,1),Hn=new L,Ns=new L,Ht=new L,gc=new ut,Mc=new Dn,Vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mc.setFromEuler(this),this.setFromQuaternion(Mc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var us=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yh=0,vc=new L,Di=new Dn,Tn=new ut,ks=new L,is=new L,Bh=new L,Th=new Dn,Ec=new L(1,0,0),wc=new L(0,1,0),xc=new L(0,0,1),Dc={type:"added"},zh={type:"removed"},Ci={type:"childadded",child:null},Xo={type:"childremoved",child:null},$o=!0,ea=!0,un=class i extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Vn,n=new Dn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Qe}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=$o,this.matrixWorldAutoUpdate=ea,this.matrixWorldNeedsUpdate=!1,this.layers=new us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(Ec,e)}rotateY(e){return this.rotateOnAxis(wc,e)}rotateZ(e){return this.rotateOnAxis(xc,e)}translateOnAxis(e,t){return vc.copy(e).applyQuaternion(this.quaternion),this.position.add(vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ec,e)}translateY(e){return this.translateOnAxis(wc,e)}translateZ(e){return this.translateOnAxis(xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ks.copy(e):ks.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(is,ks,this.up):Tn.lookAt(ks,is,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(Tn),this.quaternion.premultiply(Di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dc),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):_e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zh),Xo.child=e,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dc),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,e,Bh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,Th,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$o}static set DEFAULT_MATRIX_AUTO_UPDATE(e){En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$o=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ea}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ea=e}};un.DEFAULT_UP=new L(0,1,0);var hn=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},_h={type:"move"},Ni=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),d=this._getHandJoint(l,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&u>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_h)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},on={h:0,s:0,l:0},ai={h:0,s:0,l:0};function ta(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=vh(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ta(o,r,e+1/3),this.g=ta(o,r,e),this.b=ta(o,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=Dl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return Ze.workingToColorSpace(Rt.copy(this),e),Math.round(qe(Rt.r*255,0,255))*65536+Math.round(qe(Rt.g*255,0,255))*256+Math.round(qe(Rt.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Rt.copy(this),t);let n=Rt.r,s=Rt.g,r=Rt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Zt){Ze.workingToColorSpace(Rt.copy(this),e);let t=Rt.r,n=Rt.g,s=Rt.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(on),this.setHSL(on.h+e,on.s+t,on.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(on),e.getHSL(ai),on.s===0&&(on.h=ai.h),ai.s===0&&(ai.h=on.h);let n=Yo(on.h,ai.h,t),s=Yo(on.s,ai.s,t),r=Yo(on.l,ai.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new Ve;Ve.NAMES=Dl;var As=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},an=new L,zn=new L,na=new L,_n=new L,Pi=new L,Si=new L,Cc=new L,ia=new L,sa=new L,ra=new L,oa=new it,aa=new it,ca=new it,ds=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),an.subVectors(e,t),s.cross(an);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){an.subVectors(s,t),zn.subVectors(n,t),na.subVectors(e,t);let o=an.dot(an),a=an.dot(zn),c=an.dot(na),l=zn.dot(zn),h=zn.dot(na),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,_n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_n.x),c.addScaledVector(o,_n.y),c.addScaledVector(a,_n.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return oa.setScalar(0),aa.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(e,t),aa.fromBufferAttribute(e,n),ca.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(oa,r.x),o.addScaledVector(aa,r.y),o.addScaledVector(ca,r.z),o}static isFrontFacing(e,t,n,s){return an.subVectors(n,t),zn.subVectors(e,t),an.cross(zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),an.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Pi.subVectors(s,n),Si.subVectors(r,n),ia.subVectors(e,n);let c=Pi.dot(ia),l=Si.dot(ia);if(c<=0&&l<=0)return t.copy(n);sa.subVectors(e,s);let h=Pi.dot(sa),f=Si.dot(sa);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(Pi,o);ra.subVectors(e,r);let m=Pi.dot(ra),g=Si.dot(ra);if(g>=0&&m<=g)return t.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Si,a);let p=h*g-m*f;if(p<=0&&f-h>=0&&m-g>=0)return Cc.subVectors(r,s),a=(f-h)/(f-h+(m-g)),t.copy(s).addScaledVector(Cc,a);let d=1/(p+x+u);return o=x*d,a=u*d,t.copy(n).addScaledVector(Pi,o).addScaledVector(Si,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,cn):cn.fromBufferAttribute(r,o),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(e.matrixWorld),this.union(Hs)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ss),Gs.subVectors(this.max,ss),yi.subVectors(e.a,ss),Bi.subVectors(e.b,ss),Ti.subVectors(e.c,ss),!la(Rh,yi,Bi,Ti,Gs)))return!1;Gn.subVectors(Bi,yi),Zn.subVectors(Ti,Bi),ci.subVectors(yi,Ti);let t=[0,-Gn.z,Gn.y,0,-Zn.z,Zn.y,0,-ci.z,ci.y,Gn.z,0,-Gn.x,Zn.z,0,-Zn.x,ci.z,0,-ci.x,-Gn.y,Gn.x,0,-Zn.y,Zn.x,0,-ci.y,ci.x,0];return la(t,yi,Bi,Ti,Gs)?(Zs.crossVectors(Gn,Zn),t=[Zs.x,Zs.y,Zs.z],la(t,yi,Bi,Ti,Gs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Rn=[new L,new L,new L,new L,new L,new L,new L,new L],cn=new L,Hs=new Yn,yi=new L,Bi=new L,Ti=new L,Gn=new L,Zn=new L,ci=new L,ss=new L,Gs=new L,Zs=new L,li=new L,Rh=[1,0,0,0,1,0,0,0,1];function la(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){li.fromArray(i,r);let a=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),c=e.dot(li),l=t.dot(li),h=n.dot(li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Mt=new L,qs=new He,Ih=0,gt=class extends xn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ih++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ml,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?Wa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qs.fromBufferAttribute(this,t),qs.applyMatrix3(e),this.setXY(t,qs.x,qs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Eh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wh(e,this.array)}};var fs=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ps=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},bh=new Yn,rs=new L,ha=new L,di=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rs.subVectors(e,this.center);let t=rs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(rs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rs.copy(e.center).add(ha)),this.expandByPoint(rs.copy(e.center).sub(ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Uh=0,Wt=new ut,ua=new un,zi=new L,Gt=new Yn,os=new Yn,gn=new L,Vs=new L,Ys=new L,Et=class i extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mh(e)?ps:fs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,n){return Wt.makeTranslation(e,t,n),this.applyMatrix4(Wt),this}scale(e,t,n){return Wt.makeScale(e,t,n),this.applyMatrix4(Wt),this}lookAt(e){return ua.lookAt(e),ua.updateMatrix(),this.applyMatrix4(ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gt.setFromBufferAttribute(r),this.morphTargetsRelative?(Vs.addVectors(this.boundingBox.min,Gt.min),Ys.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(Vs),this.boundingBox.expandByPoint(Ys)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];os.setFromBufferAttribute(a),this.morphTargetsRelative?(Vs.addVectors(Gt.min,os.min),Ys.addVectors(Gt.max,os.max),Gt.expandByPoint(Vs),Gt.expandByPoint(Ys)):(Gt.expandByPoint(os.min),Gt.expandByPoint(os.max))}Gt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(gn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)gn.fromBufferAttribute(a,l),c&&(zi.fromBufferAttribute(e,l),gn.add(zi)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new L,c[U]=new L;let h=new L,f=new L,u=new L,m=new He,g=new He,x=new He,p=new L,d=new L;function P(U,z,Q){l[U]=l[z]=l[Q]=1,h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,z),u.fromBufferAttribute(n,Q),m.fromBufferAttribute(r,U),g.fromBufferAttribute(r,z),x.fromBufferAttribute(r,Q),f.sub(h),u.sub(h),g.sub(m),x.sub(m);let N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(N),d.copy(u).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(N),a[U].add(p),a[z].add(p),a[Q].add(p),c[U].add(d),c[z].add(d),c[Q].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let U=0,z=_.length;U<z;++U){let Q=_[U],N=Q.start,I=Q.count;for(let F=N,Z=Math.min(e.count,N+I);F<Z;F+=3)P(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let S=new L,y=new L,w=new L,A=new L;function E(U){w.fromBufferAttribute(s,U),A.copy(w);let z=a[U];S.copy(z),S.sub(w.multiplyScalar(w.dot(z))).normalize(),S.lengthSq()===0&&(Math.abs(A.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(A,S).normalize()),y.crossVectors(A,z);let N=y.dot(c[U])<0?-1:1;o.setXYZW(U,S.x,S.y,S.z,N)}for(let U=0,z=n.count;U<z;++U)l[U]&&E(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,f=new L;if(e)for(let u=0,m=e.count;u<m;u+=3){let g=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),m=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*h;for(let d=0;d<h;d++)u[g++]=l[m++]}return new gt(u,h,f)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=e(u,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Aa=new L,Fh=new L,Qh=new Qe,ln=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Aa.subVectors(n,t).cross(Fh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Aa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qh.getNormalMatrix(e),s=this.coplanarPoint(Aa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Oh=0,jn=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=qi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pa,this.blendDst=Sa,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ln().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new He().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var In=new L,da=new L,js=new L,Ks=new L,ms=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){da.copy(e).add(t).multiplyScalar(.5),js.copy(t).sub(e).normalize(),Ks.copy(this.origin).sub(da);let r=e.distanceTo(t)*.5,o=-this.direction.dot(js),a=Ks.dot(this.direction),c=-Ks.dot(js),l=Ks.lengthSq(),h=Math.abs(1-o*o),f,u,m,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,m=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(da).addScaledVector(js,u),m}intersectSphere(e,t){if(e.radius<0)return null;In.subVectors(e.center,this.origin);let n=In.dot(this.direction),s=In.dot(In)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,m=e.z-o.z,g=t.x-o.x,x=t.y-o.y,p=t.z-o.z,d=n.x-o.x,P=n.y-o.y,_=n.z-o.z,S=Math.abs(c),y=Math.abs(l),w=Math.abs(h),A,E,U,z,Q,N,I,F,Z,K,H,ee;if(S>=y&&S>=w?(U=c,N=f,Z=g,ee=d,c>=0?(A=l,E=h,z=u,Q=m,I=x,F=p,K=P,H=_):(A=h,E=l,z=m,Q=u,I=p,F=x,K=_,H=P)):y>=w?(U=l,N=u,Z=x,ee=P,l>=0?(A=h,E=c,z=m,Q=f,I=p,F=g,K=_,H=d):(A=c,E=h,z=f,Q=m,I=g,F=p,K=d,H=_)):(U=h,N=m,Z=p,ee=_,h>=0?(A=c,E=l,z=f,Q=u,I=g,F=x,K=d,H=P):(A=l,E=c,z=u,Q=f,I=x,F=g,K=P,H=d)),U===0)return null;let V=A/U,ne=E/U,ge=1/U,De=z-V*N,Le=Q-ne*N,W=I-V*Z,fe=F-ne*Z,Ce=K-V*ee,ye=H-ne*ee,pe=Ce*fe-ye*W,be=De*ye-Le*Ce,st=W*Le-fe*De;if(s){if(pe<0||be<0||st<0)return null}else if((pe<0||be<0||st<0)&&(pe>0||be>0||st>0))return null;let Te=pe+be+st;if(Te===0)return null;let je=ge*(pe*N+be*Z+st*ee);return(Te>0?je<0:je>0)?null:this.at(je/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zr=class extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pc=new ut,hi=new ms,Ws=new di,Sc=new L,Js=new L,Xs=new L,$s=new L,yc=new L,Bc=new L,Tc=new L,er=new He,tr=new He,nr=new He,fa=new it,ir=new it,zc=new L,sr=new L,ht=class extends un{constructor(e=new Et,t=new zr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){ir.setScalar(0);for(let l=0,h=o.length;l<h;l++){let f=c[l];f!==0&&(fa.fromBufferAttribute(o[l],t),a?ir.addScaledVector(fa,f):ir.addScaledVector(fa.sub(n),f))}n.add(ir)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(r),hi.copy(e.ray).recast(e.near),!(Ws.containsPoint(hi.origin)===!1&&(hi.intersectSphere(Ws,Sc)===null||hi.origin.distanceToSquared(Sc)>(e.far-e.near)**2))&&(Pc.copy(r).invert(),hi.copy(e.ray).applyMatrix4(Pc),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],d=o[p.materialIndex],P=Math.max(p.start,m.start),_=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let S=P,y=_;S<y;S+=3){let w=a.getX(S),A=a.getX(S+1),E=a.getX(S+2);s=rr(this,d,e,n,l,h,f,w,A,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let P=a.getX(p),_=a.getX(p+1),S=a.getX(p+2);s=rr(this,o,e,n,l,h,f,P,_,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],d=o[p.materialIndex],P=Math.max(p.start,m.start),_=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let S=P,y=_;S<y;S+=3){let w=S,A=S+1,E=S+2;s=rr(this,d,e,n,l,h,f,w,A,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let P=p,_=p+1,S=p+2;s=rr(this,o,e,n,l,h,f,P,_,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Lh(i,e,t,n,s,r,o,a){let c;if(e.side===wt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===$n,a),c===null)return null;sr.copy(a),sr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(sr);return l<t.near||l>t.far?null:{distance:l,point:sr.clone(),object:i}}function rr(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Js),i.getVertexAttribute("position",c,Xs),i.getVertexAttribute("position",l,$s);let h=Lh(i,e,t,n,Js,Xs,$s,zc);if(h){let f=new L;ds.getBarycoord(zc,Js,Xs,$s,f),s&&(i.getVertexAttribute("uv",a,er),i.getVertexAttribute("uv",c,tr),i.getVertexAttribute("uv",l,nr),h.uv=new He().addScaledVector(er,f.x).addScaledVector(tr,f.y).addScaledVector(nr,f.z)),r&&(i.getVertexAttribute("uv1",a,er),i.getVertexAttribute("uv1",c,tr),i.getVertexAttribute("uv1",l,nr),h.uv1=new He().addScaledVector(er,f.x).addScaledVector(tr,f.y).addScaledVector(nr,f.z)),o&&(i.getVertexAttribute("normal",a,yc),i.getVertexAttribute("normal",c,Bc),i.getVertexAttribute("normal",l,Tc),h.normal=new L().addScaledVector(yc,f.x).addScaledVector(Bc,f.y).addScaledVector(Tc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new L,materialIndex:0};ds.getNormal(Js,Xs,$s,u.normal),h.face=u,h.barycoord=f}return h}var _r=class extends Ot{constructor(e=null,t=1,n=1,s,r,o,a,c,l=dt,h=dt,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=new di,Nh=new He(.5,.5),or=new L,fi=class{constructor(e=new ln,t=new ln,n=new ln,s=new ln,r=new ln,o=new ln){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jt,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],m=r[7],g=r[8],x=r[9],p=r[10],d=r[11],P=r[12],_=r[13],S=r[14],y=r[15];if(s[0].setComponents(l-o,m-h,d-g,y-P).normalize(),s[1].setComponents(l+o,m+h,d+g,y+P).normalize(),s[2].setComponents(l+a,m+f,d+x,y+_).normalize(),s[3].setComponents(l-a,m-f,d-x,y-_).normalize(),n)s[4].setComponents(c,u,p,S).normalize(),s[5].setComponents(l-c,m-u,d-p,y-S).normalize();else if(s[4].setComponents(l-c,m-u,d-p,y-S).normalize(),t===Jt)s[5].setComponents(l+c,m+u,d+p,y+S).normalize();else if(t===ls)s[5].setComponents(c,u,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){ui.center.set(0,0,0);let t=Nh.distanceTo(e.center);return ui.radius=.7071067811865476+t,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(or.x=s.normal.x>0?e.max.x:e.min.x,or.y=s.normal.y>0?e.max.y:e.min.y,or.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(or)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_c=new ut,Rr=class i{constructor(){this.coordinateSystem=Jt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_c.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new fi),n[s].setFromProjectionMatrix(_c,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new fi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ir=class extends jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rc=new ut,va=new ms,ar=new di,cr=new L,Kn=class extends un{constructor(e=new Et,t=new Ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(s),ar.radius+=r,e.ray.intersectsSphere(ar)===!1)return;Rc.copy(s).invert(),va.copy(e.ray).applyMatrix4(Rc);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=u,x=m;g<x;g++){let p=l.getX(g);cr.fromBufferAttribute(f,p),Ic(cr,p,c,s,e,t,this)}}else{let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=u,x=m;g<x;g++)cr.fromBufferAttribute(f,g),Ic(cr,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ic(i,e,t,n,s,r,o){let a=va.distanceSqToPoint(i);if(a<t){let c=new L;va.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var gs=class extends Ot{constructor(e=[],t=Fn,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Un=class extends Ot{constructor(e,t,n=An,s,r,o,a=dt,c=dt,l,h=wn,f=1){if(h!==wn&&h!==Pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Li(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ms=class extends Un{constructor(e,t=An,n=Fn,s,r,o=dt,a=dt,c,l=wn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vs=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ki=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(f,2));function g(x,p,d,P,_,S,y,w,A,E,U){let z=S/A,Q=y/E,N=S/2,I=y/2,F=w/2,Z=A+1,K=E+1,H=0,ee=0,V=new L;for(let ne=0;ne<K;ne++){let ge=ne*Q-I;for(let De=0;De<Z;De++){let Le=De*z-N;V[x]=Le*P,V[p]=ge*_,V[d]=F,l.push(V.x,V.y,V.z),V[x]=0,V[p]=0,V[d]=w>0?1:-1,h.push(V.x,V.y,V.z),f.push(De/A),f.push(1-ne/E),H+=1}}for(let ne=0;ne<E;ne++)for(let ge=0;ge<A;ge++){let De=u+ge+Z*ne,Le=u+ge+Z*(ne+1),W=u+(ge+1)+Z*(ne+1),fe=u+(ge+1)+Z*ne;c.push(De,Le,fe),c.push(Le,W,fe),ee+=6}a.addGroup(m,ee,U),m+=ee,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Es=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],g=0,x=[],p=n/2,d=0;P(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new At(f,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(m,2));function P(){let S=new L,y=new L,w=0,A=(t-e)/n;for(let E=0;E<=r;E++){let U=[],z=E/r,Q=z*(t-e)+e;for(let N=0;N<=s;N++){let I=N/s,F=I*c+a,Z=Math.sin(F),K=Math.cos(F);y.x=Q*Z,y.y=-z*n+p,y.z=Q*K,f.push(y.x,y.y,y.z),S.set(Z,A,K).normalize(),u.push(S.x,S.y,S.z),m.push(I,1-z),U.push(g++)}x.push(U)}for(let E=0;E<s;E++)for(let U=0;U<r;U++){let z=x[U][E],Q=x[U+1][E],N=x[U+1][E+1],I=x[U][E+1];(e>0||U!==0)&&(h.push(z,Q,I),w+=3),(t>0||U!==r-1)&&(h.push(Q,N,I),w+=3)}l.addGroup(d,w,0),d+=w}function _(S){let y=g,w=new He,A=new L,E=0,U=S===!0?e:t,z=S===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,p*z,0),u.push(0,z,0),m.push(.5,.5),g++;let Q=g;for(let N=0;N<=s;N++){let F=N/s*c+a,Z=Math.cos(F),K=Math.sin(F);A.x=U*K,A.y=p*z,A.z=U*Z,f.push(A.x,A.y,A.z),u.push(0,z,0),w.x=Z*.5+.5,w.y=K*.5*z+.5,m.push(w.x,w.y),g++}for(let N=0;N<s;N++){let I=y+N,F=Q+N;S===!0?h.push(F,F+1,I):h.push(F+1,F,I),E+=3}l.addGroup(d,E,S===!0?1:2),d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xt=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,m=[],g=[],x=[],p=[];for(let d=0;d<h;d++){let P=d*u-o;for(let _=0;_<l;_++){let S=_*f-r;g.push(S,-P,0),x.push(0,0,1),p.push(_/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let P=0;P<a;P++){let _=P+l*d,S=P+l*(d+1),y=P+1+l*(d+1),w=P+1+l*d;m.push(_,S,w),m.push(S,y,w)}this.setIndex(m),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(x,3)),this.setAttribute("uv",new At(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ws=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new L,u=new L,m=[],g=[],x=[],p=[];for(let d=0;d<=n;d++){let P=[],_=d/n,S=o+_*a,y=e*Math.cos(S),w=Math.sqrt(e*e-y*y),A=0;d===0&&o===0?A=.5/t:d===n&&c===Math.PI&&(A=-.5/t);for(let E=0;E<=t;E++){let U=E/t,z=s+U*r;f.x=-w*Math.cos(z),f.y=y,f.z=w*Math.sin(z),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(U+A,1-_),P.push(l++)}h.push(P)}for(let d=0;d<n;d++)for(let P=0;P<t;P++){let _=h[d][P+1],S=h[d][P],y=h[d+1][P],w=h[d+1][P+1];(d!==0||o>0)&&m.push(_,S,w),(d!==n-1||c<Math.PI)&&m.push(S,y,w)}this.setIndex(m),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(x,3)),this.setAttribute("uv",new At(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function vi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(bc(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(bc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function It(i){let e={};for(let t=0;t<i.length;t++){let n=vi(i[t]);for(let s in n)e[s]=n[s]}return e}function bc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ja(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var Cl={clone:vi,merge:It},Hh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hh,this.fragmentShader=Gh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vi(e.uniforms),this.uniformsGroups=kh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new He().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new it().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},br=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ur=class extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fr=class extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _i(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function lr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Wn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qr=class extends Wn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ma,endingEnd:ma}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ga:r=e,a=2*t-n;break;case Ma:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ga:o=e,c=2*n-t;break;case Ma:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,d=-u*p+2*u*x-u*g,P=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,_=(-1-m)*p+(1.5+m)*x+.5*g,S=m*p-m*x;for(let y=0;y!==a;++y)r[y]=d*o[h+y]+P*o[l+y]+_*o[c+y]+S*o[f+y];return r}},Or=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Lr=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nr=class extends Wn{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),x=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*x+o[c+p]*g;return r}let u=a*2,m=e-1;for(let g=0;g!==a;++g){let x=o[l+g],p=o[c+g],d=m*u+g*2,P=f[d],_=f[d+1],S=e*u+g*2,y=h[S],w=h[S+1],A=qh(n,t,P,y,s);r[g]=Pl(A,x,_,w,p)}return r}};function Pl(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Zh(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function qh(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Pl(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Zh(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Vt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_i(t,this.TimeBufferType),this.values=_i(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_i(e.times,Array),values:_i(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),lr(e.settings)&&(n.settings={inTangents:_i(e.settings.inTangents,Array),outTangents:_i(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Or(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case as:t=this.InterpolantFactoryMethodDiscrete;break;case Pr:t=this.InterpolantFactoryMethodLinear;break;case dr:t=this.InterpolantFactoryMethodSmooth;break;case pa:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ie("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return as;case this.InterpolantFactoryMethodLinear:return Pr;case this.InterpolantFactoryMethodSmooth:return dr;case this.InterpolantFactoryMethodBezier:return pa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;lr(this.settings)&&(Uc(this.settings.inTangents,e),Uc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;lr(this.settings)&&(Fc(this.settings.inTangents,e),Fc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(_e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){_e("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){_e("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Mh(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){_e("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dr,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,u=f-n,m=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[u+g]||x!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let m=0;m!==n;++m)t[u+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,lr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Fc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Vt.prototype.ValueTypeName="";Vt.prototype.TimeBufferType=Float32Array;Vt.prototype.ValueBufferType=Float32Array;Vt.prototype.DefaultInterpolation=Pr;var Jn=class extends Vt{constructor(e,t,n){super(e,t,n)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=as;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}};kr.prototype.ValueTypeName="color";var Hr=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}};Hr.prototype.ValueTypeName="number";var Gr=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Dn.slerpFlat(r,0,o,l-a,o,l,c);return r}},xs=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Gr(this.times,this.values,this.getValueSize(),e)}};xs.prototype.ValueTypeName="quaternion";xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends Vt{constructor(e,t,n){super(e,t,n)}};Xn.prototype.ValueTypeName="string";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=as;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Zr=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}};Zr.prototype.ValueTypeName="vector";var pr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Qc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Qc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Qc(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var qr=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],g=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sl=new qr,Hi=class{constructor(e){this.manager=e!==void 0?e:Sl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri=new WeakMap,Vr=class extends Hi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pr.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Ri.get(o);f===void 0&&(f=[],Ri.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Qi("img");function c(){h(),t&&t(this);let f=Ri.get(this)||[];for(let u=0;u<f.length;u++){let m=f[u];m.onLoad&&m.onLoad(this)}Ri.delete(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),pr.remove(`image:${e}`);let u=Ri.get(this)||[];for(let m=0;m<u.length;m++){let g=u[m];g.onError&&g.onError(f)}Ri.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pr.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ds=class extends Hi{constructor(e){super(e)}load(e,t,n,s){let r=new Ot,o=new Vr(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var hr=new L,ur=new Dn,Mn=new L,Cs=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Jt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hr,ur,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hr,ur,Mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hr,ur,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hr,ur,Mn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qn=new L,Oc=new He,Lc=new He,Ft=class extends Cs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,Oc,Lc),t.subVectors(Lc,Oc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yr=class extends Cs{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ii=-90,bi=1,Gi=class extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(Ii,bi,e,t);s.layers=this.layers,this.add(s);let r=new Ft(Ii,bi,e,t);r.layers=this.layers,this.add(r);let o=new Ft(Ii,bi,e,t);o.layers=this.layers,this.add(o);let a=new Ft(Ii,bi,e,t);a.layers=this.layers,this.add(a);let c=new Ft(Ii,bi,e,t);c.layers=this.layers,this.add(c);let l=new Ft(Ii,bi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Jt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},jr=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xa="\\[\\]\\.:\\/",Vh=new RegExp("["+Xa+"]","g"),$a="[^"+Xa+"]",Yh="[^"+Xa.replace("\\.","")+"]",jh=/((?:WC+[\/:])*)/.source.replace("WC",$a),Kh=/(WCOD+)?/.source.replace("WCOD",Yh),Wh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$a),Jh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$a),Xh=new RegExp("^"+jh+Kh+Wh+Jh+"$"),$h=["material","materials","bones","map"],Ar=["__proto__","constructor","prototype"],Ea=class{constructor(e,t,n){let s=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vh,"")}static parseTrackName(e){let t=Xh.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$h.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ar.includes(n)||Ar.includes(t.objectIndex)||Ar.includes(s)||Ar.includes(r)){_e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){_e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){_e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;_e("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){_e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=Ea;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kp=new Float32Array(1);var wa=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ec(i,e,t,n){let s=eu(n);switch(t){case ka:return i*e;case Ga:return i*e/s.components*s.byteLength;case $r:return i*e/s.components*s.byteLength;case ti:return i*e*2/s.components*s.byteLength;case eo:return i*e*2/s.components*s.byteLength;case Ha:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case to:return i*e*4/s.components*s.byteLength;case Bs:case Ts:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zs:case _s:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case io:case ro:return Math.max(i,16)*Math.max(e,8)/4;case no:case so:return Math.max(i,8)*Math.max(e,8)/2;case oo:case ao:case lo:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case co:case Rs:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yo:case Bo:case To:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zo:case _o:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Is:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function eu(i){switch(i){case Yt:case Qa:return{byteLength:1,components:1};case Yi:case Oa:case dn:return{byteLength:2,components:1};case Jr:case Xr:return{byteLength:2,components:4};case An:case Wr:case en:return{byteLength:4,components:1};case La:case Na:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function jl(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function nu(i){let e=new WeakMap;function t(c,l){let h=c.array,f=c.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,h,f),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let f=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let g=1;g<u.length;g++){let x=u[m],p=u[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++m,u[m]=p)}u.length=m+1;for(let g=0,x=u.length;g<x;g++){let p=u[g];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var iu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,su=`#ifdef USE_ALPHAHASH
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
#endif`,ru=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ou=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,au=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,hu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uu=`#ifdef USE_BATCHING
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
#endif`,Au=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,du=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mu=`#ifdef USE_IRIDESCENCE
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
#endif`,gu=`#ifdef USE_BUMPMAP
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
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Du=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Su=`#define PI 3.141592653589793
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
} // validated`,yu=`vec3 transformedNormal = objectNormal;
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
#endif`,Bu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_u=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ru="gl_FragColor = linearToOutputTexel( gl_FragColor );",Iu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bu=`#ifdef USE_ENVMAP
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
#endif`,Uu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fu=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ou=`#ifdef USE_ENVMAP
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
#endif`,Lu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ku=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ju=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ku=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ju=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$u=`PhysicalMaterial material;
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
#endif`,eA=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,tA=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,iA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sA=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,rA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,AA=`#if defined( USE_POINTS_UV )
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
#endif`,dA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mA=`#if defined( USE_MORPHCOLORS )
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
#endif`,gA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,MA=`#ifdef USE_MORPHTARGETS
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
#endif`,vA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,EA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,PA=`#ifdef USE_NORMALMAP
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
#endif`,SA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,BA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,TA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_A=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,RA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,UA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,FA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,QA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,OA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,LA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kA=`float getShadowMask() {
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
}`,HA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,GA=`#ifdef USE_SKINNING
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
#endif`,ZA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qA=`#ifdef USE_SKINNING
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
#endif`,VA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,YA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,KA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,WA=`#ifdef USE_TRANSMISSION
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
#endif`,JA=`#ifdef USE_TRANSMISSION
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
#endif`,XA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$A=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ed=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,td=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,id=`uniform sampler2D t2D;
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
}`,sd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rd=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,od=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ad=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cd=`#include <common>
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
}`,ld=`#if DEPTH_PACKING == 3200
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
}`,hd=`#define DISTANCE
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
}`,ud=`#define DISTANCE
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
}`,Ad=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fd=`uniform float scale;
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
}`,pd=`uniform vec3 diffuse;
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
}`,md=`#include <common>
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
}`,gd=`uniform vec3 diffuse;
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
}`,Md=`#define LAMBERT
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
}`,vd=`#define LAMBERT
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
}`,Ed=`#define MATCAP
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
}`,wd=`#define MATCAP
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
}`,xd=`#define NORMAL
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
}`,Dd=`#define NORMAL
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
}`,Cd=`#define PHONG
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
}`,Pd=`#define PHONG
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
}`,Sd=`#define STANDARD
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
}`,yd=`#define STANDARD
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
}`,Bd=`#define TOON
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
}`,Td=`#define TOON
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
}`,zd=`uniform float size;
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
}`,_d=`uniform vec3 diffuse;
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
}`,Rd=`#include <common>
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
}`,Id=`uniform vec3 color;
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
}`,bd=`uniform float rotation;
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
}`,Ud=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:iu,alphahash_pars_fragment:su,alphamap_fragment:ru,alphamap_pars_fragment:ou,alphatest_fragment:au,alphatest_pars_fragment:cu,aomap_fragment:lu,aomap_pars_fragment:hu,batching_pars_vertex:uu,batching_vertex:Au,begin_vertex:du,beginnormal_vertex:fu,bsdfs:pu,iridescence_fragment:mu,bumpmap_pars_fragment:gu,clipping_planes_fragment:Mu,clipping_planes_pars_fragment:vu,clipping_planes_pars_vertex:Eu,clipping_planes_vertex:wu,color_fragment:xu,color_pars_fragment:Du,color_pars_vertex:Cu,color_vertex:Pu,common:Su,defaultnormal_vertex:yu,displacementmap_pars_vertex:Bu,displacementmap_vertex:Tu,emissivemap_fragment:zu,emissivemap_pars_fragment:_u,colorspace_fragment:Ru,colorspace_pars_fragment:Iu,envmap_fragment:bu,envmap_common_pars_fragment:Uu,envmap_pars_fragment:Fu,envmap_pars_vertex:Qu,envmap_physical_pars_fragment:ju,envmap_vertex:Ou,fog_vertex:Lu,fog_pars_vertex:Nu,fog_fragment:ku,fog_pars_fragment:Hu,gradientmap_pars_fragment:Gu,lightmap_pars_fragment:Zu,lights_lambert_fragment:qu,lights_lambert_pars_fragment:Vu,lights_pars_begin:Yu,lights_toon_fragment:Ku,lights_toon_pars_fragment:Wu,lights_phong_fragment:Ju,lights_phong_pars_fragment:Xu,lights_physical_fragment:$u,lights_physical_pars_fragment:eA,lights_fragment_begin:tA,lights_fragment_maps:nA,lights_fragment_end:iA,lightprobes_pars_fragment:sA,logdepthbuf_fragment:rA,logdepthbuf_pars_fragment:oA,logdepthbuf_pars_vertex:aA,logdepthbuf_vertex:cA,map_fragment:lA,map_pars_fragment:hA,map_particle_fragment:uA,map_particle_pars_fragment:AA,metalnessmap_fragment:dA,metalnessmap_pars_fragment:fA,morphinstance_vertex:pA,morphcolor_vertex:mA,morphnormal_vertex:gA,morphtarget_pars_vertex:MA,morphtarget_vertex:vA,normal_fragment_begin:EA,normal_fragment_maps:wA,normal_pars_fragment:xA,normal_pars_vertex:DA,normal_vertex:CA,normalmap_pars_fragment:PA,clearcoat_normal_fragment_begin:SA,clearcoat_normal_fragment_maps:yA,clearcoat_pars_fragment:BA,iridescence_pars_fragment:TA,opaque_fragment:zA,packing:_A,premultiplied_alpha_fragment:RA,project_vertex:IA,dithering_fragment:bA,dithering_pars_fragment:UA,roughnessmap_fragment:FA,roughnessmap_pars_fragment:QA,shadowmap_pars_fragment:OA,shadowmap_pars_vertex:LA,shadowmap_vertex:NA,shadowmask_pars_fragment:kA,skinbase_vertex:HA,skinning_pars_vertex:GA,skinning_vertex:ZA,skinnormal_vertex:qA,specularmap_fragment:VA,specularmap_pars_fragment:YA,tonemapping_fragment:jA,tonemapping_pars_fragment:KA,transmission_fragment:WA,transmission_pars_fragment:JA,uv_pars_fragment:XA,uv_pars_vertex:$A,uv_vertex:ed,worldpos_vertex:td,background_vert:nd,background_frag:id,backgroundCube_vert:sd,backgroundCube_frag:rd,cube_vert:od,cube_frag:ad,depth_vert:cd,depth_frag:ld,distance_vert:hd,distance_frag:ud,equirect_vert:Ad,equirect_frag:dd,linedashed_vert:fd,linedashed_frag:pd,meshbasic_vert:md,meshbasic_frag:gd,meshlambert_vert:Md,meshlambert_frag:vd,meshmatcap_vert:Ed,meshmatcap_frag:wd,meshnormal_vert:xd,meshnormal_frag:Dd,meshphong_vert:Cd,meshphong_frag:Pd,meshphysical_vert:Sd,meshphysical_frag:yd,meshtoon_vert:Bd,meshtoon_frag:Td,points_vert:zd,points_frag:_d,shadow_vert:Rd,shadow_frag:Id,sprite_vert:bd,sprite_frag:Ud},Qs=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ki(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wt,blending:pi});r.uniforms.tEquirect.value=t;let o=new ht(s,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=Qt),new Gi(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Fo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Gi(1,10,null),this._boxMesh=new ht(new ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Fn||e.mapping===ei?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bl(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yl(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Qo(i,e,t){return new Qs(i,{minFilter:gi,generateMipmaps:e,type:dn,colorSpace:Ai,depthBuffer:t})}function Ki(i,e,t){return new $t({name:i,uniforms:e,vertexShader:Ne.cube_vert,fragmentShader:t,side:wt,blending:pi,depthTest:!1,depthWrite:!1})}function yl(i){return Ki(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bl(i){return Ki(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Fd=256,Tl=256,Qd=512,ic=class{constructor(e){this._cubeMapGenerator=new Fo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Io(6/r),16),Fd),a=Math.min(2*o,Tl),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Qo(o,!1,!1),n.texture.minFilter=Qt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Od());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Fn||e.mapping===ei?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Io(s),Tl),Qd);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Qo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Od(){return Ki("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ve={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},yn={basic:{uniforms:It([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:It([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:It([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:It([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:It([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:It([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:It([ve.points,ve.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:It([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:It([ve.common,ve.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:It([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:It([ve.sprite,ve.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:It([ve.common,ve.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:It([ve.lights,ve.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};yn.physical={uniforms:It([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var bo={r:0,b:0,g:0},Ld=new ut,Kl=new Qe;Kl.set(-1,0,0,0,1,0,0,0,1);function Nd(i,e,t,n,s,r){let o=new Ve(0),a=s===!0?0:1,c,l,h=null,f=0,u=null,m=new WeakMap,g=null;function x(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let A=w.mapping;(A===Fn||A===ei||A===Ss||A===ys)&&y.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(y):w=e.get(w)}return w}function p(y){let w=y.background,A=m.get(y);A===void 0&&(A={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){A.texture.removeEventListener("dispose",A.onTextureDispose),A.texture=null,A.renderTarget.dispose(),A.renderTarget=null}},m.set(y,A));let E=y.backgroundBlurriness;if(A.texture!==w||A.version!==w.pmremVersion||A.blurriness!==E){let U=w.image;if(!(U&&(w.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;g===null&&(g=new ic(i)),A.renderTarget=g.fromTexture(w,E,A.renderTarget),A.texture!==w&&(A.texture!==null&&A.texture.removeEventListener("dispose",A.onTextureDispose),w.addEventListener("dispose",A.onTextureDispose),A.texture=w),A.version=w.pmremVersion,A.blurriness=E}return A.renderTarget.texture}function d(y){let w=!1,A=x(y);A===null?_(o,a):A&&A.isColor&&(_(A,1),w=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function P(y,w){let A=x(w);A&&A.isCubeTexture?(l===void 0&&(l=new ht(new ki(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:vi(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,U,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=A,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ld.makeRotationFromEuler(w.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Kl),l.material.toneMapped=Ze.getTransfer(A.colorSpace)!==Je,(h!==A||f!==A.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,f=A.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new ht(new Xt(2,2),new $t({name:"BackgroundMaterial",uniforms:vi(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(A.colorSpace)!==Je,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,f=A.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function _(y,w){y.getRGB(bo,Ja(i)),t.buffers.color.setClear(bo.r,bo.g,bo.b,w,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,_(o,a)},render:d,addToRenderList:P,dispose:S}}function kd(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(Q,N,I,F,Z){let K=!1,H=f(Q,F,I,N);r!==H&&(r=H,l(r.object)),K=m(Q,F,I,Z),K&&g(Q,F,I,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,S(Q,N,I,F),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function c(){return i.createVertexArray()}function l(Q){return i.bindVertexArray(Q)}function h(Q){return i.deleteVertexArray(Q)}function f(Q,N,I,F){let Z=F.wireframe===!0,K=n[N.id];K===void 0&&(K={},n[N.id]=K);let H=Q.isInstancedMesh===!0?Q.id:0,ee=K[H];ee===void 0&&(ee={},K[H]=ee);let V=ee[I.id];V===void 0&&(V={},ee[I.id]=V);let ne=V[Z];return ne===void 0&&(ne=u(c()),V[Z]=ne),ne}function u(Q){let N=[],I=[],F=[];for(let Z=0;Z<t;Z++)N[Z]=0,I[Z]=0,F[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:F,object:Q,attributes:{},index:null}}function m(Q,N,I,F){let Z=r.attributes,K=N.attributes,H=0,ee=I.getAttributes();for(let V in ee)if(ee[V].location>=0){let ge=Z[V],De=K[V];if(De===void 0&&(V==="instanceMatrix"&&Q.instanceMatrix&&(De=Q.instanceMatrix),V==="instanceColor"&&Q.instanceColor&&(De=Q.instanceColor)),ge===void 0||ge.attribute!==De||De&&ge.data!==De.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function g(Q,N,I,F){let Z={},K=N.attributes,H=0,ee=I.getAttributes();for(let V in ee)if(ee[V].location>=0){let ge=K[V];ge===void 0&&(V==="instanceMatrix"&&Q.instanceMatrix&&(ge=Q.instanceMatrix),V==="instanceColor"&&Q.instanceColor&&(ge=Q.instanceColor));let De={};De.attribute=ge,ge&&ge.data&&(De.data=ge.data),Z[V]=De,H++}r.attributes=Z,r.attributesNum=H,r.index=F}function x(){let Q=r.newAttributes;for(let N=0,I=Q.length;N<I;N++)Q[N]=0}function p(Q){d(Q,0)}function d(Q,N){let I=r.newAttributes,F=r.enabledAttributes,Z=r.attributeDivisors;I[Q]=1,F[Q]===0&&(i.enableVertexAttribArray(Q),F[Q]=1),Z[Q]!==N&&(i.vertexAttribDivisor(Q,N),Z[Q]=N)}function P(){let Q=r.newAttributes,N=r.enabledAttributes;for(let I=0,F=N.length;I<F;I++)N[I]!==Q[I]&&(i.disableVertexAttribArray(I),N[I]=0)}function _(Q,N,I,F,Z,K,H){H===!0?i.vertexAttribIPointer(Q,N,I,Z,K):i.vertexAttribPointer(Q,N,I,F,Z,K)}function S(Q,N,I,F){x();let Z=F.attributes,K=I.getAttributes(),H=N.defaultAttributeValues;for(let ee in K){let V=K[ee];if(V.location>=0){let ne=Z[ee];if(ne===void 0&&(ee==="instanceMatrix"&&Q.instanceMatrix&&(ne=Q.instanceMatrix),ee==="instanceColor"&&Q.instanceColor&&(ne=Q.instanceColor)),ne!==void 0){let ge=ne.normalized,De=ne.itemSize,Le=e.get(ne);if(Le===void 0)continue;let W=Le.buffer,fe=Le.type,Ce=Le.bytesPerElement,ye=fe===i.INT||fe===i.UNSIGNED_INT||ne.gpuType===Wr;if(ne.isInterleavedBufferAttribute){let pe=ne.data,be=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,st=ne.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Te=0;Te<V.locationSize;Te++)d(V.location+Te,pe.meshPerAttribute);Q.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Te=0;Te<V.locationSize;Te++)p(V.location+Te);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Te=0;Te<V.locationSize;Te++)_(V.location+Te,De/V.locationSize,fe,ge,be*Ce,(st+De/V.locationSize*Te)*Ce,ye)}else{if(ne.isInstancedBufferAttribute){for(let pe=0;pe<V.locationSize;pe++)d(V.location+pe,ne.meshPerAttribute);Q.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let pe=0;pe<V.locationSize;pe++)p(V.location+pe);i.bindBuffer(i.ARRAY_BUFFER,W);for(let pe=0;pe<V.locationSize;pe++)_(V.location+pe,De/V.locationSize,fe,ge,De*Ce,De/V.locationSize*pe*Ce,ye)}}else if(H!==void 0){let ge=H[ee];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(V.location,ge);break;case 3:i.vertexAttrib3fv(V.location,ge);break;case 4:i.vertexAttrib4fv(V.location,ge);break;default:i.vertexAttrib1fv(V.location,ge)}}}}P()}function y(){U();for(let Q in n){let N=n[Q];for(let I in N){let F=N[I];for(let Z in F){let K=F[Z];for(let H in K)h(K[H].object),delete K[H];delete F[Z]}}delete n[Q]}}function w(Q){if(n[Q.id]===void 0)return;let N=n[Q.id];for(let I in N){let F=N[I];for(let Z in F){let K=F[Z];for(let H in K)h(K[H].object),delete K[H];delete F[Z]}}delete n[Q.id]}function A(Q){for(let N in n){let I=n[N];for(let F in I){let Z=I[F];if(Z[Q.id]===void 0)continue;let K=Z[Q.id];for(let H in K)h(K[H].object),delete K[H];delete Z[Q.id]}}}function E(Q){for(let N in n){let I=n[N],F=Q.isInstancedMesh===!0?Q.id:0,Z=I[F];if(Z!==void 0){for(let K in Z){let H=Z[K];for(let ee in H)h(H[ee].object),delete H[ee];delete Z[K]}delete I[F],Object.keys(I).length===0&&delete n[N]}}}function U(){z(),o=!0,r!==s&&(r=s,l(r.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:z,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:P}}function Hd(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let m=0;m<h;m++)u+=l[m];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Gd(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==fn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let E=A===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Yt&&A!==en&&!E&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ie("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),P=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:P,maxVaryings:_,maxFragmentUniforms:S,maxSamples:y,samples:w}}function Zd(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ln,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,m){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let P=r?0:n,_=P*4,S=d.clippingState||null;c.value=S,S=h(g,u,_,m);for(let y=0;y!==_;++y)S[y]=t[y];d.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=P}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,m,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let d=m+x*4,P=u.matrixWorldInverse;a.getNormalMatrix(P),(p===null||p.length<d)&&(p=new Float32Array(d));for(let _=0,S=m;_!==x;++_,S+=4)o.copy(f[_]).applyMatrix4(P,a),o.normal.toArray(p,S),p[S+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var zl=256,qd=3,Vd=20,Wl=256,Jl=16,Yd=3,jd=new L,Kd=new Ve,Oo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=jd}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,g=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Kd));let p=new Gi(n,s,h);return p.position.copy(a),p.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zl,Io(e))}_fromTexture(e,t){e.mapping===Fn||e.mapping===ei?this._setSize(e.image.length===0?zl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qo(e,!1,!1),n=Math.log2(e)-qd;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Wd(),this._integrationMaterial=Jd());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jl);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Yd)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Wl*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Xd());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Wd(){return Ki("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wl}u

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
	`)}function Jd(){return Ki("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jl}},`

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
	`)}function Xd(){return Ki("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vd}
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
	`)}function $d(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?o(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Ss||m===ys)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new Qs(g.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,g=m===Ss||m===ys,x=m===Fn||m===ei;if(g||x){let p=t.get(u),d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new Oo(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let P=u.image;return g&&P&&P.height>0||x&&P&&c(P)?(n===null&&(n=new Oo(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,m){return m===Ss?u.mapping=Fn:m===ys&&(u.mapping=ei),u}function c(u){let m=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&m++;return m===g}function l(u){let m=u.target;m.removeEventListener("dispose",l);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function ef(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&En("WebGLRenderer: "+n+" extension not supported."),s}}}function tf(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function f(g){let x=g.index,p=g.attributes.position,d=0;if(p===void 0)return;let P=x!==null?x.count:p.count-1,_=p.count>=65535?ps:fs,S=new _(Math.ceil(P/3)*6,1),y=S.array;if(x!==null){let A=x.array;d=x.version;for(let E=0,U=0;E<P;E+=3){let z=A[E+0],Q=A[E+1],N=A[E+2];y[U++]=z,y[U++]=Q,y[U++]=Q,y[U++]=N,y[U++]=N,y[U++]=z}}else{d=p.version;for(let A=0,E=0;A<P;A+=3){let U=A+0,z=A+1,Q=A+2;y[E++]=U,y[E++]=z,y[E++]=z,y[E++]=Q,y[E++]=Q,y[E++]=U}}S.version=d;let w=r.get(g);w&&e.remove(w),r.set(g,S)}function u(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&f(g)}else f(g);return r.get(g)}function m(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:m}}function nf(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function l(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*o,m),t.update(u,n,m))}function h(f,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=u[p];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function sf(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:_e("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function rf(i,e,t){let n=new WeakMap,s=new it;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let U=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],P=a.morphAttributes.color||[],_=0;m===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let S=a.attributes.position.count*_,y=1;S>e.maxTextureSize&&(y=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*y*4*f),A=new hs(w,S,y,f);A.type=en,A.needsUpdate=!0;let E=_*4;for(let z=0;z<f;z++){let Q=p[z],N=d[z],I=P[z],F=S*y*4*z;for(let Z=0;Z<Q.count;Z++){let K=Z*E;m===!0&&(s.fromBufferAttribute(Q,Z),w[F+K+0]=s.x,w[F+K+1]=s.y,w[F+K+2]=s.z,w[F+K+3]=0),g===!0&&(s.fromBufferAttribute(N,Z),w[F+K+4]=s.x,w[F+K+5]=s.y,w[F+K+6]=s.z,w[F+K+7]=0),x===!0&&(s.fromBufferAttribute(I,Z),w[F+K+8]=s.x,w[F+K+9]=s.y,w[F+K+10]=s.z,w[F+K+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new He(S,y)},n.set(a,u),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function of(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var af={[Ba]:"LINEAR_TONE_MAPPING",[Ta]:"REINHARD_TONE_MAPPING",[za]:"CINEON_TONE_MAPPING",[_a]:"ACES_FILMIC_TONE_MAPPING",[Ia]:"AGX_TONE_MAPPING",[ba]:"NEUTRAL_TONE_MAPPING",[Ra]:"CUSTOM_TONE_MAPPING"};function cf(i,e,t,n,s,r){let o=new qt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Et;h.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new At([0,2,0,0,2,0],2));let f=new br({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ht(h,f),m=new Yr(-1,1,1,-1,0,1),g=null,x=null,p=!1,d,P=null,_=[],S=!1,y=performance.now();this.setSize=function(w,A){o.setSize(w,A),a!==null&&a.setSize(w,A),c!==null&&c.setSize(w,A);for(let E=0;E<_.length;E++){let U=_[E];U.setSize&&U.setSize(w,A)}},this.setEffects=function(w){_=w,S=_.length>0&&_[0].isRenderPass===!0;let A=o.width,E=o.height;_.length>0&&a===null&&(a=new qt(A,E,{type:dn,depthBuffer:!1,stencilBuffer:!1}),c=new qt(A,E,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&_.some(z=>z.needsDepthTexture===!0);U!==(o.depthTexture!==null)&&(U===!0&&l===null&&(l=new Un(A,E),r===!0&&(l.format=Pn,l.type=Mi)),o.dispose(),o.depthTexture=U?l:null,o.resolveDepthBuffer=U,o.storeMultisampledDepthBuffer=U);for(let z=0;z<_.length;z++){let Q=_[z];Q.setSize&&Q.setSize(A,E),U&&Q.needsDepthTexture===!0&&Q.setDepthTexture&&Q.setDepthTexture(l)}},this.begin=function(w,A){if(p||w.toneMapping===Cn&&_.length===0)return!1;if(P=A,A!==null){let E=A.width,U=A.height;(o.width!==E||o.height!==U)&&this.setSize(E,U)}return S===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=Cn,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=d,p=!0;let A=performance.now(),E=(A-y)/1e3;y=A;let U=o,z=a;for(let Q=0;Q<_.length;Q++){let N=_[Q];N.enabled!==!1&&(N.render(w,z,U,E),N.needsSwap!==!1&&(U=z,z=z===a?c:a))}if(g!==w.outputColorSpace||x!==w.toneMapping){g=w.outputColorSpace,x=w.toneMapping,f.defines={},Ze.getTransfer(g)===Je&&(f.defines.SRGB_TRANSFER="");let Q=af[x];Q&&(f.defines[Q]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=U.texture,w.setRenderTarget(P),w.render(u,m),P=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Xl=new Ot,$l=new Un(1,1),eh=new Ms(1),th=new hs,nh=new Tr,ih=new gs,_l=[],Rl=[],Il=new Float32Array(16),bl=new Float32Array(9),Ul=new Float32Array(4);function Wi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_l[s];if(r===void 0&&(r=new Float32Array(s),_l[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function No(i,e){let t=Rl[e];t===void 0&&(t=new Int32Array(e),Rl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function uf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function Af(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function df(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(xt(t,n))return;Ul.set(n),i.uniformMatrix2fv(this.addr,!1,Ul),Dt(t,n)}}function ff(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(xt(t,n))return;bl.set(n),i.uniformMatrix3fv(this.addr,!1,bl),Dt(t,n)}}function pf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(xt(t,n))return;Il.set(n),i.uniformMatrix4fv(this.addr,!1,Il),Dt(t,n)}}function mf(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function Mf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function vf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function Ef(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function xf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function Df(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function ko(i){return i.version===0&&(i.compareFunction=Ya,i.needsUpdate=!0),i}function Cf(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ko($l):r=Xl,t.setTexture2D(e||r,s)}function Pf(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nh,s)}function Sf(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ko(eh):r=ih,t.setTextureCube(e||r,s)}function yf(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||th,s)}function Bf(i){switch(i){case 5126:return lf;case 35664:return hf;case 35665:return uf;case 35666:return Af;case 35674:return df;case 35675:return ff;case 35676:return pf;case 5124:case 35670:return mf;case 35667:case 35671:return gf;case 35668:case 35672:return Mf;case 35669:case 35673:return vf;case 5125:return Ef;case 36294:return wf;case 36295:return xf;case 36296:return Df;case 35678:case 36198:case 36298:case 36306:case 35682:return Cf;case 35679:case 36299:case 36307:return Pf;case 35680:case 36300:case 36308:case 36293:return Sf;case 36289:case 36303:case 36311:case 36292:return yf}}function Tf(i,e){i.uniform1fv(this.addr,e)}function zf(i,e){let t=Wi(e,this.size,2);i.uniform2fv(this.addr,t)}function _f(i,e){let t=Wi(e,this.size,3);i.uniform3fv(this.addr,t)}function Rf(i,e){let t=Wi(e,this.size,4);i.uniform4fv(this.addr,t)}function If(i,e){let t=Wi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bf(i,e){let t=Wi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Uf(i,e){let t=Wi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ff(i,e){i.uniform1iv(this.addr,e)}function Qf(i,e){i.uniform2iv(this.addr,e)}function Of(i,e){i.uniform3iv(this.addr,e)}function Lf(i,e){i.uniform4iv(this.addr,e)}function Nf(i,e){i.uniform1uiv(this.addr,e)}function kf(i,e){i.uniform2uiv(this.addr,e)}function Hf(i,e){i.uniform3uiv(this.addr,e)}function Gf(i,e){i.uniform4uiv(this.addr,e)}function Zf(i,e,t){let n=this.cache,s=e.length,r=No(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ko($l):o=Xl;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function qf(i,e,t){let n=this.cache,s=e.length,r=No(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||nh,r[o])}function Vf(i,e,t){let n=this.cache,s=e.length,r=No(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ko(eh):o=ih;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Yf(i,e,t){let n=this.cache,s=e.length,r=No(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||th,r[o])}function jf(i){switch(i){case 5126:return Tf;case 35664:return zf;case 35665:return _f;case 35666:return Rf;case 35674:return If;case 35675:return bf;case 35676:return Uf;case 5124:case 35670:return Ff;case 35667:case 35671:return Qf;case 35668:case 35672:return Of;case 35669:case 35673:return Lf;case 5125:return Nf;case 36294:return kf;case 36295:return Hf;case 36296:return Gf;case 35678:case 36198:case 36298:case 36306:case 35682:return Zf;case 35679:case 36299:case 36307:return qf;case 35680:case 36300:case 36308:case 36293:return Vf;case 36289:case 36303:case 36311:case 36292:return Yf}}var sc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bf(t.type)}},rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jf(t.type)}},oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},tc=/(\w+)(\])?(\[|\.)?/g;function Fl(i,e){i.seq.push(e),i.map[e.id]=e}function Kf(i,e,t){let n=i.name,s=n.length;for(tc.lastIndex=0;;){let r=tc.exec(n),o=tc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Fl(t,l===void 0?new sc(a,i,e):new rc(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new oc(a),Fl(t,f)),t=f}}}var ji=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Kf(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ql(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Wf=37297,Jf=0;function Xf(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ol=new Qe;function $f(i){Ze._getMatrix(Ol,Ze.workingColorSpace,i);let e=`mat3( ${Ol.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case cs:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ll(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Xf(i.getShaderSource(e),a)}else return r}function ep(i,e){let t=$f(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tp={[Ba]:"Linear",[Ta]:"Reinhard",[za]:"Cineon",[_a]:"ACESFilmic",[Ia]:"AgX",[ba]:"Neutral",[Ra]:"Custom"};function np(i,e){let t=tp[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uo=new L;function ip(){Ze.getLuminanceCoefficients(Uo);let i=Uo.x.toFixed(4),e=Uo.y.toFixed(4),t=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function rp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function op(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Fs(i){return i!==""}function Nl(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function kl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ap=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(i){return i.replace(ap,cp)}function cp(i,e){let t=Ne[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ac(t)}var lp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hl(i){return i.replace(lp,hp)}function hp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gl(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var up={[Ps]:"SHADOWMAP_TYPE_PCF",[Zi]:"SHADOWMAP_TYPE_VSM"};function Ap(i){return up[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dp={[ei]:"ENVMAP_MODE_REFRACTION"};function fp(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dp[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pp={[ya]:"ENVMAP_BLENDING_MULTIPLY",[al]:"ENVMAP_BLENDING_MIX",[cl]:"ENVMAP_BLENDING_ADD"};function mp(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pp[i.combine]||"ENVMAP_BLENDING_NONE"}function gp(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ap(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fp(t),f=mp(t),u=sp(t),m=rp(r),g=s.createProgram(),x,p,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fs).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fs).join(`
`),p.length>0&&(p+=`
`)):(x=[Gl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),p=[Gl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cn?"#define TONE_MAPPING":"",t.toneMapping!==Cn?Ne.tonemapping_pars_fragment:"",t.toneMapping!==Cn?np("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,ep("linearToOutputTexel",t.outputColorSpace),ip(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fs).join(`
`)),o=ac(o),o=Nl(o,t),o=kl(o,t),a=ac(a),a=Nl(a,t),a=kl(a,t),o=Hl(o),a=Hl(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===ja?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ja?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let P=d+x+o,_=d+p+a,S=Ql(s,s.VERTEX_SHADER,P),y=Ql(s,s.FRAGMENT_SHADER,_);s.attachShader(g,S),s.attachShader(g,y),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(z){if(i.debug.checkShaderErrors){let Q=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(y)||"",F=Q.trim(),Z=N.trim(),K=I.trim(),H=!0,ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,y);else{let V=Ll(s,S,"vertex"),ne=Ll(s,y,"fragment");_e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+F+`
`+V+`
`+ne)}else F!==""?Ie("WebGLProgram: Program Info Log:",F):(Z===""||K==="")&&(ee=!1);ee&&(z.diagnostics={runnable:H,programLog:F,vertexShader:{log:Z,prefix:x},fragmentShader:{log:K,prefix:p}})}s.deleteShader(S),s.deleteShader(y),A=new ji(s,g),E=op(s,g)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,Wf)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jf++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=y,this}var Mp=0,cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lc(e),t.set(e,n)),n}},lc=class{constructor(e){this.id=Mp++,this.code=e,this.usedTimes=0}};function vp(i){return i===ti||i===Rs||i===Is}function Ep(i,e,t,n,s,r){let o=new us,a=new cc,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(A){return c.add(A),A===0?"uv":`uv${A}`}function g(A,E,U,z,Q,N){let I=z.fog,F=Q.geometry,Z=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,K=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,H=e.get(A.envMap||Z,K),ee=u[A.type],V=n.precision;A.precision!==null&&(V=n.getMaxPrecision(A.precision),V!==A.precision&&Ie("WebGLProgram.getParameters:",A.precision,"not supported, using",V,"instead."));let ne=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ge=ne!==void 0?ne.length:0,De=0;F.morphAttributes.position!==void 0&&(De=1),F.morphAttributes.normal!==void 0&&(De=2),F.morphAttributes.color!==void 0&&(De=3);let Le,W,fe,Ce;if(ee){let le=yn[ee];Le=le.vertexShader,W=le.fragmentShader}else{Le=A.vertexShader,W=A.fragmentShader;let le=a.getVertexShaderStage(A),Oe=a.getFragmentShaderStage(A);a.update(A,le,Oe),fe=le.id,Ce=Oe.id}let ye=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),be=Q.isInstancedMesh===!0,st=Q.isBatchedMesh===!0,Te=!!A.map,je=!!A.matcap,Xe=!!H,ke=Xe&&H.isPMREMTexture===!0,pt=!!A.aoMap,at=!!A.lightMap,yt=!!A.bumpMap&&A.wireframe===!1,tt=!!A.normalMap,Nt=!!A.displacementMap,mt=!!A.emissiveMap,St=!!A.metalnessMap,Bt=!!A.roughnessMap,bt=A.anisotropy>0,b=A.clearcoat>0,Tt=A.diffuseRoughness>0,$e=A.dispersion>0,et=A.retroreflectivity>0,he=A.iridescence>0,ft=A.sheen>0,Be=A.transmission>0,ze=bt&&!!A.anisotropyMap,D=b&&!!A.clearcoatMap,M=b&&!!A.clearcoatNormalMap,O=b&&!!A.clearcoatRoughnessMap,te=Tt&&!!A.diffuseRoughnessMap,J=he&&!!A.iridescenceMap,ae=he&&!!A.iridescenceThicknessMap,ue=ft&&!!A.sheenColorMap,Y=ft&&!!A.sheenRoughnessMap,j=!!A.specularMap,ce=!!A.specularColorMap,we=!!A.specularIntensityMap,T=Be&&!!A.transmissionMap,q=Be&&!!A.thicknessMap,re=!!A.gradientMap,oe=!!A.alphaMap,Ae=A.alphaTest>0,de=!!A.alphaHash,Pe=!!A.extensions,X=Cn;A.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(X=i.toneMapping);let Ue=ke?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ee={shaderID:ee,shaderType:A.type,shaderName:A.name,vertexShader:Le,fragmentShader:W,defines:A.defines,customVertexShaderID:fe,customFragmentShaderID:Ce,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:V,batching:st,batchingColor:st&&Q._colorsTexture!==null,instancing:be,instancingColor:be&&Q.instanceColor!==null,instancingMorph:be&&Q.morphTexture!==null,outputColorSpace:ye===null?i.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:Te,matcap:je,envMap:Xe,envMapMode:Xe&&H.mapping,envMapPMREM:ke,envMapMaxLod:ke?Ue.length-1:null,envMapSize:ke?Ue[0].width:null,aoMap:pt,lightMap:at,bumpMap:yt,normalMap:tt,displacementMap:Nt,emissiveMap:mt,normalMapObjectSpace:tt&&A.normalMapType===ul,normalMapTangentSpace:tt&&A.normalMapType===Za,packedNormalMap:tt&&A.normalMapType===Za&&vp(A.normalMap.format),metalnessMap:St,roughnessMap:Bt,anisotropy:bt,anisotropyMap:ze,clearcoat:b,clearcoatMap:D,clearcoatNormalMap:M,clearcoatRoughnessMap:O,diffuseRoughness:Tt,diffuseRoughnessMap:te,dispersion:$e,retroreflection:et,iridescence:he,iridescenceMap:J,iridescenceThicknessMap:ae,sheen:ft,sheenColorMap:ue,sheenRoughnessMap:Y,specularMap:j,specularColorMap:ce,specularIntensityMap:we,transmission:Be,transmissionMap:T,thicknessMap:q,gradientMap:re,opaque:A.transparent===!1&&A.blending===qi&&A.alphaToCoverage===!1,alphaMap:oe,alphaTest:Ae,alphaHash:de,combine:A.combine,mapUv:Te&&m(A.map.channel),aoMapUv:pt&&m(A.aoMap.channel),lightMapUv:at&&m(A.lightMap.channel),bumpMapUv:yt&&m(A.bumpMap.channel),normalMapUv:tt&&m(A.normalMap.channel),displacementMapUv:Nt&&m(A.displacementMap.channel),emissiveMapUv:mt&&m(A.emissiveMap.channel),metalnessMapUv:St&&m(A.metalnessMap.channel),roughnessMapUv:Bt&&m(A.roughnessMap.channel),anisotropyMapUv:ze&&m(A.anisotropyMap.channel),clearcoatMapUv:D&&m(A.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&m(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&m(A.diffuseRoughnessMap.channel),iridescenceMapUv:J&&m(A.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&m(A.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&m(A.sheenColorMap.channel),sheenRoughnessMapUv:Y&&m(A.sheenRoughnessMap.channel),specularMapUv:j&&m(A.specularMap.channel),specularColorMapUv:ce&&m(A.specularColorMap.channel),specularIntensityMapUv:we&&m(A.specularIntensityMap.channel),transmissionMapUv:T&&m(A.transmissionMap.channel),thicknessMapUv:q&&m(A.thicknessMap.channel),alphaMapUv:oe&&m(A.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(tt||bt),vertexNormals:!!F.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!F.attributes.uv&&(Te||oe),fog:!!I,useFog:A.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||F.attributes.normal===void 0&&tt===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pe,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:De,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(le=>le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:X,decodeVideoTexture:Te&&A.map.isVideoTexture===!0&&Ze.getTransfer(A.map.colorSpace)===Je,decodeVideoTextureEmissive:mt&&A.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(A.emissiveMap.colorSpace)===Je,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Lt,flipSided:A.side===wt,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Pe&&A.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&A.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function x(A){let E=[];if(A.shaderID?E.push(A.shaderID):(E.push(A.customVertexShaderID),E.push(A.customFragmentShaderID)),A.defines!==void 0)for(let U in A.defines)E.push(U),E.push(A.defines[U]);return A.isRawShaderMaterial===!1&&(p(E,A),d(E,A)),E.push(A.customProgramCacheKey),E.join()}function p(A,E){A.push(E.precision),A.push(E.outputColorSpace),A.push(E.envMapMode),A.push(E.envMapPMREM),A.push(E.envMapMaxLod),A.push(E.envMapSize),A.push(E.mapUv),A.push(E.alphaMapUv),A.push(E.lightMapUv),A.push(E.aoMapUv),A.push(E.bumpMapUv),A.push(E.normalMapUv),A.push(E.displacementMapUv),A.push(E.emissiveMapUv),A.push(E.metalnessMapUv),A.push(E.roughnessMapUv),A.push(E.anisotropyMapUv),A.push(E.clearcoatMapUv),A.push(E.clearcoatNormalMapUv),A.push(E.clearcoatRoughnessMapUv),A.push(E.diffuseRoughnessMapUv),A.push(E.iridescenceMapUv),A.push(E.iridescenceThicknessMapUv),A.push(E.sheenColorMapUv),A.push(E.sheenRoughnessMapUv),A.push(E.specularMapUv),A.push(E.specularColorMapUv),A.push(E.specularIntensityMapUv),A.push(E.transmissionMapUv),A.push(E.thicknessMapUv),A.push(E.combine),A.push(E.fogExp2),A.push(E.sizeAttenuation),A.push(E.morphTargetsCount),A.push(E.numSunLights),A.push(E.numDirLights),A.push(E.numPointLights),A.push(E.numSpotLights),A.push(E.numSpotLightMaps),A.push(E.numHemiLights),A.push(E.numRectAreaLights),A.push(E.numSunLightShadows),A.push(E.numDirLightShadows),A.push(E.numPointLightShadows),A.push(E.numSpotLightShadows),A.push(E.numSpotLightShadowsWithMaps),A.push(E.numLightProbeGrids),A.push(E.shadowMapType),A.push(E.toneMapping),A.push(E.numClippingPlanes),A.push(E.numClipIntersection),A.push(E.depthPacking)}function d(A,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),A.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),A.push(o.mask)}function P(A){let E=u[A.type],U;if(E){let z=yn[E];U=Cl.clone(z.uniforms)}else U=A.uniforms;return U}function _(A,E){let U=h.get(E);return U!==void 0?++U.usedTimes:(U=new gp(i,E,A,s),l.push(U),h.set(E,U)),U}function S(A){if(--A.usedTimes===0){let E=l.indexOf(A);l[E]=l[l.length-1],l.pop(),h.delete(A.cacheKey),A.destroy()}}function y(A){a.remove(A)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:P,acquireProgram:_,releaseProgram:S,releaseShaderCache:y,programs:l,dispose:w}}function wp(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function xp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ql(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,g,x,p,d){let P=i[e];return P===void 0?(P={id:u.id,object:u,geometry:m,material:g,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:d},i[e]=P):(P.id=u.id,P.object=u,P.geometry=m,P.material=g,P.materialVariant=o(u),P.groupOrder=x,P.renderOrder=u.renderOrder,P.z=p,P.group=d),e++,P}function c(u,m,g,x,p,d,P){P.reversedDepth===!0&&(p=-p);let _=a(u,m,g,x,p,d);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function l(u,m,g,x,p,d){let P=a(u,m,g,x,p,d);g.transmission>0?n.unshift(P):g.transparent===!0?s.unshift(P):t.unshift(P)}function h(u,m){t.length>1&&t.sort(u||xp),n.length>1&&n.sort(m||Zl),s.length>1&&s.sort(m||Zl)}function f(){for(let u=e,m=i.length;u<m;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Dp(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ql,i.set(n,[o])):s>=r.length?(o=new ql,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ve};break;case"SpotLight":t={position:new L,direction:new L,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Pp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Sp=0;function yp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bp(i){let e=new Cp,t=Pp(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new ut,o=new ut;function a(l){let h=0,f=0,u=0,m=0,g=0,x=0,p=0,d=0,P=0,_=0,S=0,y=0,w=0,A=0,E=0,U=0;l.sort(yp);for(let Q=0,N=l.length;Q<N;Q++){let I=l[Q],F=I.color,Z=I.intensity,K=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ti?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*Z,f+=F.g*Z,u+=F.b*Z;else if(I.isSunLight){let ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,ne=t.get(I);ne.shadowIntensity=V.intensity,ne.shadowBias=V.bias,ne.shadowNormalBias=V.normalBias,ne.shadowRadius=V.radius,ne.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[g]=ne,n.sunShadowMap[g]=H;let ge=V.getViewportCount();for(let De=0;De<ge;De++)n.sunShadowMatrix[x+De]=V.getMatrix(De),n.sunShadowCascade[x+De]=V._cascadeData[De];x+=ge,g++}n.sun[m]=ee,m++}else if(I.isDirectionalLight){let ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,ne=t.get(I);ne.shadowIntensity=V.intensity,ne.shadowBias=V.bias,ne.shadowNormalBias=V.normalBias,ne.shadowRadius=V.radius,ne.shadowMapSize=V.mapSize,n.directionalShadow[p]=ne,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=I.shadow.matrix,y++}n.directional[p]=ee,p++}else if(I.isSpotLight){let ee=e.get(I);ee.position.setFromMatrixPosition(I.matrixWorld),ee.color.copy(F).multiplyScalar(Z),ee.distance=K,ee.coneCos=Math.cos(I.angle),ee.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),ee.decay=I.decay,n.spot[P]=ee;let V=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,V.updateMatrices(I),I.castShadow&&U++),n.spotLightMatrix[P]=V.matrix,I.castShadow){let ne=t.get(I);ne.shadowIntensity=V.intensity,ne.shadowBias=V.bias,ne.shadowNormalBias=V.normalBias,ne.shadowRadius=V.radius,ne.shadowMapSize=V.mapSize,n.spotShadow[P]=ne,n.spotShadowMap[P]=H,A++}P++}else if(I.isRectAreaLight){let ee=e.get(I);ee.color.copy(F).multiplyScalar(Z),ee.halfWidth.set(I.width*.5,0,0),ee.halfHeight.set(0,I.height*.5,0),n.rectArea[_]=ee,_++}else if(I.isPointLight){let ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),ee.distance=I.distance,ee.decay=I.decay,I.castShadow){let V=I.shadow,ne=t.get(I);ne.shadowIntensity=V.intensity,ne.shadowBias=V.bias,ne.shadowNormalBias=V.normalBias,ne.shadowRadius=V.radius,ne.shadowMapSize=V.mapSize,ne.shadowCameraNear=V.camera.near,ne.shadowCameraFar=V.camera.far,n.pointShadow[d]=ne,n.pointShadowMap[d]=H,n.pointShadowMatrix[d]=I.shadow.matrix,w++}n.point[d]=ee,d++}else if(I.isHemisphereLight){let ee=e.get(I);ee.skyColor.copy(I.color).multiplyScalar(Z),ee.groundColor.copy(I.groundColor).multiplyScalar(Z),n.hemi[S]=ee,S++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let z=n.hash;(z.sunLength!==m||z.directionalLength!==p||z.pointLength!==d||z.spotLength!==P||z.rectAreaLength!==_||z.hemiLength!==S||z.numSunShadows!==g||z.numDirectionalShadows!==y||z.numPointShadows!==w||z.numSpotShadows!==A||z.numSpotMaps!==E)&&(n.sun.length=m,n.directional.length=p,n.spot.length=P,n.rectArea.length=_,n.point.length=d,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+E-U,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=U,z.sunLength=m,z.directionalLength=p,z.pointLength=d,z.spotLength=P,z.rectAreaLength=_,z.hemiLength=S,z.numSunShadows=g,z.numDirectionalShadows=y,z.numPointShadows=w,z.numSpotShadows=A,z.numSpotMaps=E,n.version=Sp++)}function c(l,h){let f=0,u=0,m=0,g=0,x=0,p=0,d=h.matrixWorldInverse;for(let P=0,_=l.length;P<_;P++){let S=l[P];if(S.isSunLight){let y=n.sun[f];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(d),f++}else if(S.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),u++}else if(S.isSpotLight){let y=n.spot[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),g++}else if(S.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(d),o.identity(),r.copy(S.matrixWorld),r.premultiply(d),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let y=n.point[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(d),m++}else if(S.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(d),p++}}}return{setup:a,setupView:c,state:n}}function Vl(i){let e=new Bp(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Tp(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Vl(i),e.set(s,[a])):r>=o.length?(a=new Vl(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var zp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_p=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Rp=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Ip=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Yl=new ut,Us=new L,nc=new L;function bp(i,e,t){let n=new fi,s=new He,r=new He,o=new it,a=new Ur,c=new Fr,l={},h=t.maxTextureSize,f={[$n]:wt,[wt]:$n,[Lt]:Lt},u=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:zp,fragmentShader:_p}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let d=this.type;this.render=function(w,A,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Hc&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);let U=i.getRenderTarget(),z=i.getActiveCubeFace(),Q=i.getActiveMipmapLevel(),N=i.state;N.setBlending(pi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=d!==this.type;I&&A.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(Z=>Z.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,Z=w.length;F<Z;F++){let K=w[F],H=K.shadow;if(H===void 0){Ie("WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ee=H.getFrameExtents();s.multiply(ee),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,H.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=V,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Zi){if(K.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new qt(s.x,s.y,{format:ti,type:dn,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),H.map.texture.name=K.name+".shadowMap",H.map.depthTexture=new Un(s.x,s.y,en),H.map.depthTexture.name=K.name+".shadowMapDepth",H.map.depthTexture.format=wn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=dt,H.map.depthTexture.magFilter=dt}else K.isPointLight?(H.map=new Qs(s.x),H.map.depthTexture=new Ms(s.x,An)):(H.map=new qt(s.x,s.y),H.map.depthTexture=new Un(s.x,s.y,An)),H.map.depthTexture.name=K.name+".shadowMap",H.map.depthTexture.format=wn,this.type===Ps?(H.map.depthTexture.compareFunction=V?Va:qa,H.map.depthTexture.minFilter=Qt,H.map.depthTexture.magFilter=Qt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=dt,H.map.depthTexture.magFilter=dt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let ne=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();K.isPointLight!==!0&&H.updateMatrices(K,E);let ge=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let De=0;De<ne;De++){let Le=H.getCamera(De);if(K.isPointLight){let W=H.camera,fe=H.matrix,Ce=K.distance||W.far;Ce!==W.far&&(W.far=Ce,W.updateProjectionMatrix()),Us.setFromMatrixPosition(K.matrixWorld),W.position.copy(Us),nc.copy(W.position),nc.add(Rp[De]),W.up.copy(Ip[De]),W.lookAt(nc),W.updateMatrixWorld(),fe.makeTranslation(-Us.x,-Us.y,-Us.z),Yl.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Yl,W.coordinateSystem,W.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,De),i.clear();else{De===0&&(i.setRenderTarget(H.map),i.clear());let W=H.getViewport(De);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),N.viewport(o)}n=H.getFrustum(De),S(A,E,Le,K,ge,this.type)}H.isPointLightShadow!==!0&&this.type===Zi&&P(H,E),H.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(U,z,Q)};function P(w,A){let E=e.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new qt(s.x,s.y,{format:ti,type:dn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,E,u,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,E,m,x,null)}function _(w,A,E,U){let z=null,Q=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(Q!==void 0)z=Q;else if(z=E.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=z.uuid,I=A.uuid,F=l[N];F===void 0&&(F={},l[N]=F);let Z=F[I];Z===void 0&&(Z=z.clone(),F[I]=Z,A.addEventListener("dispose",y)),z=Z}if(z.visible=A.visible,z.wireframe=A.wireframe,U===Zi?z.side=A.shadowSide!==null?A.shadowSide:A.side:z.side=A.shadowSide!==null?A.shadowSide:f[A.side],z.alphaMap=A.alphaMap,z.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,z.map=A.map,z.clipShadows=A.clipShadows,z.clippingPlanes=A.clippingPlanes,z.clipIntersection=A.clipIntersection,z.displacementMap=A.displacementMap,z.displacementScale=A.displacementScale,z.displacementBias=A.displacementBias,z.wireframeLinewidth=A.wireframeLinewidth,z.linewidth=A.linewidth,E.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let N=i.properties.get(z);N.light=E}return z}function S(w,A,E,U,z,Q){if(w.visible===!1)return;if(w.layers.test(z)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&Q===Zi)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let F=e.update(w),Z=w.material;if(Array.isArray(Z)){let K=F.groups;for(let H=0,ee=K.length;H<ee;H++){let V=K[H],ne=Z[V.materialIndex];if(ne&&ne.visible){let ge=_(w,ne,U,Q);w.onBeforeShadow(i,w,A,E,F,ge,V),i.renderBufferDirect(E,null,F,ge,w,V),w.onAfterShadow(i,w,A,E,F,ge,V)}}}else if(Z.visible){let K=_(w,Z,U,Q);w.onBeforeShadow(i,w,A,E,F,K,null),i.renderBufferDirect(E,null,F,K,w,null),w.onAfterShadow(i,w,A,E,F,K,null)}}let I=w.children;for(let F=0,Z=I.length;F<Z;F++)S(I[F],A,E,U,z,Q)}function y(w){w.target.removeEventListener("dispose",y);for(let E in l){let U=l[E],z=w.target.uuid;z in U&&(U[z].dispose(),delete U[z])}}}function Up(i,e){function t(){let T=!1,q=new it,re=null,oe=new it(0,0,0,0);return{setMask:function(Ae){re!==Ae&&!T&&(i.colorMask(Ae,Ae,Ae,Ae),re=Ae)},setLocked:function(Ae){T=Ae},setClear:function(Ae,de,Pe,X,Ue){Ue===!0&&(Ae*=X,de*=X,Pe*=X),q.set(Ae,de,Pe,X),oe.equals(q)===!1&&(i.clearColor(Ae,de,Pe,X),oe.copy(q))},reset:function(){T=!1,re=null,oe.set(-1,0,0,0)}}}function n(){let T=!1,q=!1,re=null,oe=null,Ae=null;return{setReversed:function(de){if(q!==de){let Pe=e.get("EXT_clip_control");de?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),q=de;let X=Ae;Ae=null,this.setClear(X)}},getReversed:function(){return q},setTest:function(de){de?pe(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(de){re!==de&&!T&&(i.depthMask(de),re=de)},setFunc:function(de){if(q&&(de=xl[de]),oe!==de){switch(de){case mr:i.depthFunc(i.NEVER);break;case gr:i.depthFunc(i.ALWAYS);break;case Mr:i.depthFunc(i.LESS);break;case Fi:i.depthFunc(i.LEQUAL);break;case vr:i.depthFunc(i.EQUAL);break;case Er:i.depthFunc(i.GEQUAL);break;case wr:i.depthFunc(i.GREATER);break;case xr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=de}},setLocked:function(de){T=de},setClear:function(de){Ae!==de&&(Ae=de,q&&(de=1-de),i.clearDepth(de))},reset:function(){T=!1,re=null,oe=null,Ae=null,q=!1}}}function s(){let T=!1,q=null,re=null,oe=null,Ae=null,de=null,Pe=null,X=null,Ue=null;return{setTest:function(Ee){T||(Ee?pe(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(Ee){q!==Ee&&!T&&(i.stencilMask(Ee),q=Ee)},setFunc:function(Ee,le,Oe){(re!==Ee||oe!==le||Ae!==Oe)&&(i.stencilFunc(Ee,le,Oe),re=Ee,oe=le,Ae=Oe)},setOp:function(Ee,le,Oe){(de!==Ee||Pe!==le||X!==Oe)&&(i.stencilOp(Ee,le,Oe),de=Ee,Pe=le,X=Oe)},setLocked:function(Ee){T=Ee},setClear:function(Ee){Ue!==Ee&&(i.clearStencil(Ee),Ue=Ee)},reset:function(){T=!1,q=null,re=null,oe=null,Ae=null,de=null,Pe=null,X=null,Ue=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},f={},u={},m=new WeakMap,g=[],x=null,p=!1,d=null,P=null,_=null,S=null,y=null,w=null,A=null,E=new Ve(0,0,0),U=0,z=!1,Q=null,N=null,I=null,F=null,Z=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ee=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=ee>=1):V.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=ee>=2);let ne=null,ge={},De=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),W=new it().fromArray(De),fe=new it().fromArray(Le);function Ce(T,q,re,oe){let Ae=new Uint8Array(4),de=i.createTexture();i.bindTexture(T,de),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<re;Pe++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(q+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return de}let ye={};ye[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(i.DEPTH_TEST),o.setFunc(Fi),tt(!1),Nt(xa),pe(i.CULL_FACE),at(pi);function pe(T){h[T]!==!0&&(i.enable(T),h[T]=!0)}function be(T){h[T]!==!1&&(i.disable(T),h[T]=!1)}function st(T,q){return T===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[T]===q?!1:(i.bindFramebuffer(T,q),u[T]=q,!0)}function Te(T){return T===i.FRAMEBUFFER&&(T=i.DRAW_FRAMEBUFFER),u[T]||null}function je(T,q){let re=g,oe=!1;if(T){re=m.get(q),re===void 0&&(re=[],m.set(q,re));let Ae=T.textures;if(re.length!==Ae.length||re[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Pe=Ae.length;de<Pe;de++)re[de]=i.COLOR_ATTACHMENT0+de;re.length=Ae.length,oe=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,oe=!0);oe&&i.drawBuffers(re)}function Xe(T){return x!==T?(i.useProgram(T),x=T,!0):!1}let ke={[mi]:i.FUNC_ADD,[Zc]:i.FUNC_SUBTRACT,[qc]:i.FUNC_REVERSE_SUBTRACT};ke[Vc]=i.MIN,ke[Yc]=i.MAX;let pt={[jc]:i.ZERO,[Kc]:i.ONE,[Wc]:i.SRC_COLOR,[Pa]:i.SRC_ALPHA,[nl]:i.SRC_ALPHA_SATURATE,[el]:i.DST_COLOR,[Xc]:i.DST_ALPHA,[Jc]:i.ONE_MINUS_SRC_COLOR,[Sa]:i.ONE_MINUS_SRC_ALPHA,[tl]:i.ONE_MINUS_DST_COLOR,[$c]:i.ONE_MINUS_DST_ALPHA,[il]:i.CONSTANT_COLOR,[sl]:i.ONE_MINUS_CONSTANT_COLOR,[rl]:i.CONSTANT_ALPHA,[ol]:i.ONE_MINUS_CONSTANT_ALPHA};function at(T,q,re,oe,Ae,de,Pe,X,Ue,Ee){if(T===pi){p===!0&&(be(i.BLEND),p=!1);return}if(p===!1&&(pe(i.BLEND),p=!0),T!==Gc){if(T!==d||Ee!==z){if((P!==mi||y!==mi)&&(i.blendEquation(i.FUNC_ADD),P=mi,y=mi),Ee)switch(T){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vi:i.blendFunc(i.ONE,i.ONE);break;case Da:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ca:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_e("WebGLState: Invalid blending: ",T);break}else switch(T){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Da:_e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ca:_e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_e("WebGLState: Invalid blending: ",T);break}_=null,S=null,w=null,A=null,E.set(0,0,0),U=0,d=T,z=Ee}return}Ae=Ae||q,de=de||re,Pe=Pe||oe,(q!==P||Ae!==y)&&(i.blendEquationSeparate(ke[q],ke[Ae]),P=q,y=Ae),(re!==_||oe!==S||de!==w||Pe!==A)&&(i.blendFuncSeparate(pt[re],pt[oe],pt[de],pt[Pe]),_=re,S=oe,w=de,A=Pe),(X.equals(E)===!1||Ue!==U)&&(i.blendColor(X.r,X.g,X.b,Ue),E.copy(X),U=Ue),d=T,z=!1}function yt(T,q){T.side===Lt?be(i.CULL_FACE):pe(i.CULL_FACE);let re=T.side===wt;q&&(re=!re),tt(re),T.blending===qi&&T.transparent===!1?at(pi):at(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),r.setMask(T.colorWrite);let oe=T.stencilWrite;a.setTest(oe),oe&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),St(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(T){Q!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),Q=T)}function Nt(T){T!==Nc?(pe(i.CULL_FACE),T!==N&&(T===xa?i.cullFace(i.BACK):T===kc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),N=T}function mt(T){T!==I&&(H&&i.lineWidth(T),I=T)}function St(T,q,re){T?(pe(i.POLYGON_OFFSET_FILL),(F!==q||Z!==re)&&(F=q,Z=re,o.getReversed()&&(q=-q,re=-re),i.polygonOffset(q,re))):be(i.POLYGON_OFFSET_FILL)}function Bt(T){T?pe(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function bt(T){T===void 0&&(T=i.TEXTURE0+K-1),ne!==T&&(i.activeTexture(T),ne=T)}function b(T,q,re){re===void 0&&(ne===null?re=i.TEXTURE0+K-1:re=ne);let oe=ge[re];oe===void 0&&(oe={type:void 0,texture:void 0},ge[re]=oe),(oe.type!==T||oe.texture!==q)&&(ne!==re&&(i.activeTexture(re),ne=re),i.bindTexture(T,q||ye[T]),oe.type=T,oe.texture=q)}function Tt(){let T=ge[ne];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function $e(){try{i.compressedTexImage2D(...arguments)}catch(T){_e("WebGLState:",T)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(T){_e("WebGLState:",T)}}function he(){try{i.texSubImage2D(...arguments)}catch(T){_e("WebGLState:",T)}}function ft(){try{i.texSubImage3D(...arguments)}catch(T){_e("WebGLState:",T)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(T){_e("WebGLState:",T)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(T){_e("WebGLState:",T)}}function D(){try{i.texStorage2D(...arguments)}catch(T){_e("WebGLState:",T)}}function M(){try{i.texStorage3D(...arguments)}catch(T){_e("WebGLState:",T)}}function O(){try{i.texImage2D(...arguments)}catch(T){_e("WebGLState:",T)}}function te(){try{i.texImage3D(...arguments)}catch(T){_e("WebGLState:",T)}}function J(T){return f[T]!==void 0?f[T]:i.getParameter(T)}function ae(T,q){f[T]!==q&&(i.pixelStorei(T,q),f[T]=q)}function ue(T){W.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),W.copy(T))}function Y(T){fe.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),fe.copy(T))}function j(T,q){let re=l.get(q);re===void 0&&(re=new WeakMap,l.set(q,re));let oe=re.get(T);oe===void 0&&(oe=i.getUniformBlockIndex(q,T.name),i.uniformBlockBinding(q,oe,oe),re.set(T,oe))}function ce(T,q,re){let Ae=l.get(q).get(T);c[Ae]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,re),c[Ae]=re)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ne=null,ge={},u={},c={},m=new WeakMap,g=[],x=null,p=!1,d=null,P=null,_=null,S=null,y=null,w=null,A=null,E=new Ve(0,0,0),U=0,z=!1,Q=null,N=null,I=null,F=null,Z=null,W.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pe,disable:be,bindFramebuffer:st,getBoundFramebuffer:Te,drawBuffers:je,useProgram:Xe,setBlending:at,setMaterial:yt,setFlipSided:tt,setCullFace:Nt,setLineWidth:mt,setPolygonOffset:St,setScissorTest:Bt,activeTexture:bt,bindTexture:b,unbindTexture:Tt,compressedTexImage2D:$e,compressedTexImage3D:et,texImage2D:O,texImage3D:te,pixelStorei:ae,getParameter:J,updateUBOMapping:j,uniformBlockBinding:ce,texStorage2D:D,texStorage3D:M,texSubImage2D:he,texSubImage3D:ft,compressedTexSubImage2D:Be,compressedTexSubImage3D:ze,scissor:ue,viewport:Y,reset:we}}function Fp(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,h=new WeakMap,f=new Set,u,m=new WeakMap,g=new Set,x=new FinalizationRegistry(D=>g.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(D,M){return p?new OffscreenCanvas(D,M):Qi("canvas")}function P(D,M,O){let te=1,J=ze(D);if((J.width>O||J.height>O)&&(te=O/Math.max(J.width,J.height)),te<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ae=Math.floor(te*J.width),ue=Math.floor(te*J.height);u===void 0&&(u=d(ae,ue));let Y=M?d(ae,ue):u;return Y.width=ae,Y.height=ue,Y.getContext("2d").drawImage(D,0,0,ae,ue),Ie("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ae+"x"+ue+")."),Y}else return"data"in D&&Ie("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),D;return D}function _(D){return D.type===en&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function S(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(D,M,O,te,J,ae=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ue;te&&(ue=e.get("EXT_texture_norm16"),ue||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=M;if(M===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8),O===i.UNSIGNED_SHORT&&ue&&(Y=ue.R16_EXT),O===i.SHORT&&ue&&(Y=ue.R16_SNORM_EXT)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),M===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8),O===i.UNSIGNED_SHORT&&ue&&(Y=ue.RG16_EXT),O===i.SHORT&&ue&&(Y=ue.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&(O===i.UNSIGNED_SHORT&&ue&&(Y=ue.RGB16_EXT),O===i.SHORT&&ue&&(Y=ue.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),M===i.RGBA){let j=ae?cs:Ze.getTransfer(J);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=j===Je?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ue&&(Y=ue.RGBA16_EXT),O===i.SHORT&&ue&&(Y=ue.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function A(D,M){let O;return D?M===null||M===An||M===Mi?O=i.DEPTH24_STENCIL8:M===en?O=i.DEPTH32F_STENCIL8:M===Yi&&(O=i.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===An||M===Mi?O=i.DEPTH_COMPONENT24:M===en?O=i.DEPTH_COMPONENT32F:M===Yi&&(O=i.DEPTH_COMPONENT16),O}function E(D,M){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==dt&&D.minFilter!==Qt?Math.log2(Math.max(M.width,M.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?M.mipmaps.length:1}function U(D){let M=new WeakRef(D);n.get(D).__ref=M,g.add(M),x.register(D,M,M)}function z(D){let M=n.get(D).__ref;M!==void 0&&(g.delete(M),x.unregister(M))}function Q(D){I(D.target)}function N(D){F(D.target)}function I(D){D.removeEventListener("dispose",Q),z(D),K(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&f.delete(D)}function F(D){D.removeEventListener("dispose",N),z(D),ee(D)}function Z(){for(let D of g){let M=D.deref();M!==void 0&&(M.isRenderTarget===!0?F(M):I(M))}g.clear(),f.clear()}function K(D){let M=n.get(D);if(M.__webglInit===void 0)return;let O=D.source,te=m.get(O);if(te){let J=te[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&H(D),Object.keys(te).length===0&&m.delete(O)}n.remove(D)}function H(D){let M=n.get(D);i.deleteTexture(M.__webglTexture);let O=D.source,te=m.get(O);delete te[M.__cacheKey],o.memory.textures--}function ee(D){let M=n.get(D);M.__depthDisposeCallback&&M.__depthDisposeCallback();let O=D.depthTexture;if(O&&O.renderTarget===D&&I(O),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let ae=0;ae<M.__webglFramebuffer[J].length;ae++)i.deleteFramebuffer(M.__webglFramebuffer[J][ae]);else i.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)i.deleteFramebuffer(M.__webglFramebuffer[J]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let te=D.textures;for(let J=0,ae=te.length;J<ae;J++){let ue=n.get(te[J]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(te[J])}n.remove(D)}let V=0;function ne(){V=0}function ge(){return V}function De(D){V=D}function Le(){let D=V;return D>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,D}function W(D){let M=[];return M.push(D.wrapS),M.push(D.wrapT),M.push(D.wrapR||0),M.push(D.magFilter),M.push(D.minFilter),M.push(D.anisotropy),M.push(D.internalFormat),M.push(D.format),M.push(D.type),M.push(D.generateMipmaps),M.push(D.mipmapsAutoUpdate),M.push(D.premultiplyAlpha),M.push(D.flipY),M.push(D.unpackAlignment),M.push(D.colorSpace),M.join()}function fe(D,M){let O=n.get(D);if(D.isVideoTexture&&ft(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&O.__version!==D.version){let te=D.image;if(te===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{at(O,D,M);return}}else D.isExternalTexture&&(O.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function Ce(D,M){let O=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&O.__version!==D.version){at(O,D,M);return}else D.isExternalTexture&&(O.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function ye(D,M){let O=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&O.__version!==D.version){at(O,D,M);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function pe(D,M){let O=n.get(D);if(D.version>0&&O.__version!==D.version){yt(O,D,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}let be={[Dr]:i.REPEAT,[vn]:i.CLAMP_TO_EDGE,[Cr]:i.MIRRORED_REPEAT},st={[dt]:i.NEAREST,[Kr]:i.NEAREST_MIPMAP_NEAREST,[Fa]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[ll]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Te={[dl]:i.NEVER,[Ya]:i.ALWAYS,[fl]:i.LESS,[qa]:i.LEQUAL,[pl]:i.EQUAL,[Va]:i.GEQUAL,[ml]:i.GREATER,[gl]:i.NOTEQUAL};function je(D,M){let O=M.magFilter,te=M.minFilter;if(M.type===en&&M.format!==wn&&M.format!==Pn&&e.has("OES_texture_float_linear")===!1&&((O!==dt||te!==dt&&te!==Kr)&&En("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=dt,te=te!==dt&&te!==Qt&&M.mipmaps.length>0?Kr:dt),i.texParameteri(D,i.TEXTURE_WRAP_S,be[M.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,be[M.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,be[M.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,st[O]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,st[te]),M.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Te[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===dt||M.minFilter!==Fa&&M.minFilter!==gi||M.type===en&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Xe(D,M){let O=!1;D.__webglInit===void 0&&(D.__webglInit=!0,M.addEventListener("dispose",Q),U(M));let te=M.source,J=m.get(te);J===void 0&&(J={},m.set(te,J));let ae=W(M);if(ae!==D.__cacheKey){J[ae]===void 0&&(J[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),J[ae].usedTimes++;let ue=J[D.__cacheKey];ue!==void 0&&(J[D.__cacheKey].usedTimes--,ue.usedTimes===0&&H(M)),D.__cacheKey=ae,D.__webglTexture=J[ae].texture}return O}function ke(D,M,O){return Math.floor(Math.floor(D/O)/M)}function pt(D,M,O,te){let ae=D.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,O,te,M.data);else{ae.sort((we,T)=>we.start-T.start);let ue=0;for(let we=1;we<ae.length;we++){let T=ae[ue],q=ae[we],re=T.start+T.count,oe=ke(q.start,M.width,4),Ae=ke(T.start,M.width,4);q.start<=re+1&&oe===Ae&&ke(q.start+q.count-1,M.width,4)===oe?T.count=Math.max(T.count,q.start+q.count-T.start):(++ue,ae[ue]=q)}ae.length=ue+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let we=0,T=ae.length;we<T;we++){let q=ae[we],re=Math.floor(q.start/4),oe=Math.ceil(q.count/4),Ae=re%M.width,de=Math.floor(re/M.width),Pe=oe,X=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,de),t.texSubImage2D(i.TEXTURE_2D,0,Ae,de,Pe,X,O,te,M.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function at(D,M,O){let te=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=i.TEXTURE_3D);let J=Xe(D,M),ae=M.source;t.bindTexture(te,D.__webglTexture,i.TEXTURE0+O);let ue=n.get(ae);if(ae.version!==ue.__version||J===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let X=Ze.getPrimaries(Ze.workingColorSpace),Ue=M.colorSpace===pn?null:Ze.getPrimaries(M.colorSpace),Ee=M.colorSpace===pn||X===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let j=P(M.image,!1,s.maxTextureSize);j=Be(M,j);let ce=r.convert(M.format,M.colorSpace),we=r.convert(M.type),T=w(M.internalFormat,ce,we,M.normalized,M.colorSpace,M.isVideoTexture);je(te,M);let q,re=M.mipmaps,oe=M.isVideoTexture!==!0,Ae=ue.__version===void 0||J===!0,de=ae.dataReady,Pe=E(M,j);if(M.isDepthTexture)T=A(M.format===Pn,M.type),Ae&&(oe?t.texStorage2D(i.TEXTURE_2D,1,T,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,T,j.width,j.height,0,ce,we,null));else if(M.isDataTexture)if(re.length>0){oe&&Ae&&t.texStorage2D(i.TEXTURE_2D,Pe,T,re[0].width,re[0].height);for(let X=0,Ue=re.length;X<Ue;X++)q=re[X],oe?de&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,q.width,q.height,ce,we,q.data):t.texImage2D(i.TEXTURE_2D,X,T,q.width,q.height,0,ce,we,q.data);M.generateMipmaps=!1}else oe?(Ae&&t.texStorage2D(i.TEXTURE_2D,Pe,T,j.width,j.height),de&&pt(M,j,ce,we)):t.texImage2D(i.TEXTURE_2D,0,T,j.width,j.height,0,ce,we,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){oe&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,T,re[0].width,re[0].height,j.depth);for(let X=0,Ue=re.length;X<Ue;X++)if(q=re[X],M.format!==fn)if(ce!==null)if(oe){if(de)if(M.layerUpdates.size>0){let Ee=ec(q.width,q.height,M.format,M.type);for(let le of M.layerUpdates){let Oe=q.data.subarray(le*Ee/q.data.BYTES_PER_ELEMENT,(le+1)*Ee/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,le,q.width,q.height,1,ce,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,q.width,q.height,j.depth,ce,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,T,q.width,q.height,j.depth,0,q.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,q.width,q.height,j.depth,ce,we,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,T,q.width,q.height,j.depth,0,ce,we,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{oe&&Ae&&t.texStorage2D(i.TEXTURE_2D,Pe,T,re[0].width,re[0].height);for(let X=0,Ue=re.length;X<Ue;X++)q=re[X],M.format!==fn?ce!==null?oe?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,q.width,q.height,ce,q.data):t.compressedTexImage2D(i.TEXTURE_2D,X,T,q.width,q.height,0,q.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?de&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,q.width,q.height,ce,we,q.data):t.texImage2D(i.TEXTURE_2D,X,T,q.width,q.height,0,ce,we,q.data)}else if(M.isDataArrayTexture)if(oe){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,T,j.width,j.height,j.depth),de)if(M.layerUpdates.size>0){let X=ec(j.width,j.height,M.format,M.type);for(let Ue of M.layerUpdates){let Ee=j.data.subarray(Ue*X/j.data.BYTES_PER_ELEMENT,(Ue+1)*X/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,j.width,j.height,1,ce,we,Ee)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ce,we,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,T,j.width,j.height,j.depth,0,ce,we,j.data);else if(M.isData3DTexture)oe?(Ae&&t.texStorage3D(i.TEXTURE_3D,Pe,T,j.width,j.height,j.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ce,we,j.data)):t.texImage3D(i.TEXTURE_3D,0,T,j.width,j.height,j.depth,0,ce,we,j.data);else if(M.isFramebufferTexture){if(Ae)if(oe)t.texStorage2D(i.TEXTURE_2D,Pe,T,j.width,j.height);else{let X=j.width,Ue=j.height;for(let Ee=0;Ee<Pe;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,T,X,Ue,0,ce,we,null),X>>=1,Ue>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let X=i.canvas;if(X.getAttribute("content")!=="drawable"&&X.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==X){X.appendChild(j),f.add(M),X.onpaint=Oe=>{let ct=Oe.changedElements;for(let jt of f)ct.includes(jt.image)&&(jt.needsUpdate=!0)},X.requestPaint();return}let Ue;try{Ue=X.getElementImageDefaultSize(j)}catch(Oe){if(Oe.name!=="InvalidStateError")throw Oe;X.requestPaint();return}let Ee=Math.ceil(Ue.width),le=Math.ceil(Ue.height);if(Ee===0||le===0)return;(Ae||D.__width!==Ee||D.__height!==le)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ee,le,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Ee,D.__height=le),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ee,height:le}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(oe&&Ae){let X=ze(re[0]);t.texStorage2D(i.TEXTURE_2D,Pe,T,X.width,X.height)}for(let X=0,Ue=re.length;X<Ue;X++)q=re[X],oe?de&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ce,we,q):t.texImage2D(i.TEXTURE_2D,X,T,ce,we,q);M.generateMipmaps=!1}else if(oe){if(Ae){let X=ze(j);t.texStorage2D(i.TEXTURE_2D,Pe,T,X.width,X.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,we,j)}else t.texImage2D(i.TEXTURE_2D,0,T,ce,we,j);_(M)&&M.mipmapsAutoUpdate===!0&&S(te),ue.__version=ae.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function yt(D,M,O){if(M.image.length!==6)return;let te=Xe(D,M),J=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+O);let ae=n.get(J);if(J.version!==ae.__version||te===!0){t.activeTexture(i.TEXTURE0+O);let ue=Ze.getPrimaries(Ze.workingColorSpace),Y=M.colorSpace===pn?null:Ze.getPrimaries(M.colorSpace),j=M.colorSpace===pn||ue===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ce=M.isCompressedTexture||M.image[0].isCompressedTexture,we=M.image[0]&&M.image[0].isDataTexture,T=[];for(let le=0;le<6;le++)!ce&&!we?T[le]=P(M.image[le],!0,s.maxCubemapSize):T[le]=we?M.image[le].image:M.image[le],T[le]=Be(M,T[le]);let q=T[0],re=r.convert(M.format,M.colorSpace),oe=r.convert(M.type),Ae=w(M.internalFormat,re,oe,M.normalized,M.colorSpace),de=M.isVideoTexture!==!0,Pe=ae.__version===void 0||te===!0,X=J.dataReady,Ue=E(M,q);je(i.TEXTURE_CUBE_MAP,M);let Ee;if(M.isDepthTexture){if(Ae=A(M.format===Pn,M.type),Pe)if(de)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,q.width,q.height);else for(let le=0;le<6;le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ae,q.width,q.height,0,re,oe,null)}else if(ce){de&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Ae,q.width,q.height);for(let le=0;le<6;le++){Ee=T[le].mipmaps;for(let Oe=0;Oe<Ee.length;Oe++){let ct=Ee[Oe];M.format!==fn?re!==null?de?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe,0,0,ct.width,ct.height,re,ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe,Ae,ct.width,ct.height,0,ct.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe,0,0,ct.width,ct.height,re,oe,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe,Ae,ct.width,ct.height,0,re,oe,ct.data)}}}else{if(Ee=M.mipmaps,de&&Pe){Ee.length>0&&Ue++;let le=ze(T[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Ae,le.width,le.height)}for(let le=0;le<6;le++)if(we){de?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,T[le].width,T[le].height,re,oe,T[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ae,T[le].width,T[le].height,0,re,oe,T[le].data);for(let Oe=0;Oe<Ee.length;Oe++){let jt=Ee[Oe].image[le].image;de?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe+1,0,0,jt.width,jt.height,re,oe,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe+1,Ae,jt.width,jt.height,0,re,oe,jt.data)}}else{de?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,re,oe,T[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ae,re,oe,T[le]);for(let Oe=0;Oe<Ee.length;Oe++){let ct=Ee[Oe];de?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe+1,0,0,re,oe,ct.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe+1,Ae,re,oe,ct.image[le])}}}_(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ae.__version=J.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function tt(D,M,O,te,J,ae){let ue=r.convert(O.format,O.colorSpace),Y=r.convert(O.type),j=w(O.internalFormat,ue,Y,O.normalized,O.colorSpace),ce=n.get(M),we=n.get(O);if(we.__renderTarget=M,!ce.__hasExternalTextures){let T=Math.max(1,M.width>>ae),q=Math.max(1,M.height>>ae);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,ae,j,T,q,M.depth,0,ue,Y,null):t.texImage2D(J,ae,j,T,q,0,ue,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),he(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,J,we.__webglTexture,0,et(M)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,J,we.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(D,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,D),M.depthBuffer){let te=M.depthTexture,J=te&&te.isDepthTexture?te.type:null,ae=A(M.stencilBuffer,J),ue=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(M),ae,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(M),ae,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ae,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,D)}else{let te=M.textures;for(let J=0;J<te.length;J++){let ae=te[J],ue=r.convert(ae.format,ae.colorSpace),Y=r.convert(ae.type),j=w(ae.internalFormat,ue,Y,ae.normalized,ae.colorSpace);he(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(M),j,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(M),j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(D,M,O){let te=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(M.depthTexture);J.__renderTarget=M;let ae=te?M.depthTexture.image[0]:M.depthTexture.image;(!J.__webglTexture||ae.width!==M.width||ae.height!==M.height)&&(ae.width=M.width,ae.height=M.height,M.depthTexture.needsUpdate=!0),te?pe(M.depthTexture,0):fe(M.depthTexture,0);let ue=J.__webglTexture,Y=et(M),j=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ce=M.depthTexture.format===Pn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===wn)he(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,j,ue,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ce,j,ue,0);else if(M.depthTexture.format===Pn)he(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,j,ue,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ce,j,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(D){let M=n.get(D),O=D.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==D.depthTexture){let te=D.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",J)};te.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=te}if(D.depthTexture&&!M.__autoAllocateDepthBuffer)if(O)for(let te=0;te<6;te++)mt(M.__webglFramebuffer[te],D,te);else D.texture.mipmaps.length>0?mt(M.__webglFramebuffer[0],D,0):mt(M.__webglFramebuffer,D,0);else if(O){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=i.createRenderbuffer(),Nt(M.__webglDepthbuffer[te],D,!1);else{let J=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ae)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Nt(M.__webglDepthbuffer,D,!1);else{let J=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(D,M,O){let te=n.get(D);M!==void 0&&tt(te.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&St(D)}function bt(D){let M=D.texture,O=n.get(D),te=n.get(M);D.addEventListener("dispose",N),U(D);let J=D.textures,ae=D.isWebGLCubeRenderTarget===!0,ue=J.length>1;if(ue||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=M.version,o.memory.textures++),ae){O.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0){O.__webglFramebuffer[Y]=[];for(let j=0;j<M.mipmaps.length;j++)O.__webglFramebuffer[Y][j]=i.createFramebuffer()}else O.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(M.mipmaps.length>0){O.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)O.__webglFramebuffer[Y]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ue)for(let Y=0,j=J.length;Y<j;Y++){let ce=n.get(J[Y]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&he(D)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Y=0;Y<J.length;Y++){let j=J[Y];O.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Y]);let ce=r.convert(j.format,j.colorSpace),we=r.convert(j.type),T=w(j.internalFormat,ce,we,j.normalized,j.colorSpace,D.isXRRenderTarget===!0),q=et(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,T,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,O.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt(O.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),je(i.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)tt(O.__webglFramebuffer[Y][j],D,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,j);else tt(O.__webglFramebuffer[Y],D,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);_(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let Y=0,j=J.length;Y<j;Y++){let ce=J[Y],we=n.get(ce),T=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(T=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(T,we.__webglTexture),je(T,ce),tt(O.__webglFramebuffer,D,ce,i.COLOR_ATTACHMENT0+Y,T,0),_(ce)&&S(T)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Y=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,te.__webglTexture),je(Y,M),M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)tt(O.__webglFramebuffer[j],D,M,i.COLOR_ATTACHMENT0,Y,j);else tt(O.__webglFramebuffer,D,M,i.COLOR_ATTACHMENT0,Y,0);_(M)?S(Y):M.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&St(D)}function b(D){let M=D.textures;for(let O=0,te=M.length;O<te;O++){let J=M[O];if(_(J)&&J.mipmapsAutoUpdate===!0){let ae=y(D),ue=n.get(J).__webglTexture;t.bindTexture(ae,ue),S(ae),t.unbindTexture()}}}let Tt=[];function $e(D){if(D.samples>0){if(he(D)===!1){let M=D.textures,O=D.width,te=D.height,J=i.COLOR_BUFFER_BIT,ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(D),Y=M.length>1;if(Y)for(let ce=0;ce<M.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ce=0;ce<M.length;ce++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let we=n.get(M[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,O,te,0,0,O,te,J,i.NEAREST),c===!0&&(Tt.length=0,Tt.push(i.COLOR_ATTACHMENT0+ce),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Tt.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ce=0;ce<M.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let we=n.get(M[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let M=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function et(D){return Math.min(s.maxSamples,D.samples)}function he(D){let M=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ft(D){let M=o.render.frame;h.get(D)!==M&&(h.set(D,M),D.update())}function Be(D,M){let O=D.colorSpace,te=D.format,J=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||O!==Ai&&O!==pn&&(Ze.getTransfer(O)===Je?(te!==fn||J!==Yt)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_e("WebGLTextures: Unsupported texture color space:",O)),M}function ze(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=Le,this.resetTextureUnits=ne,this.getTextureUnits=ge,this.setTextureUnits=De,this.setTexture2D=fe,this.setTexture2DArray=Ce,this.setTexture3D=ye,this.setTextureCube=pe,this.rebindTextures=Bt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=b,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=he,this.dispose=Z}function Qp(i,e){function t(n,s=pn){let r,o=Ze.getTransfer(s);if(n===Yt)return i.UNSIGNED_BYTE;if(n===Jr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===La)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Na)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qa)return i.BYTE;if(n===Oa)return i.SHORT;if(n===Yi)return i.UNSIGNED_SHORT;if(n===Wr)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===ka)return i.ALPHA;if(n===Ha)return i.RGB;if(n===fn)return i.RGBA;if(n===wn)return i.DEPTH_COMPONENT;if(n===Pn)return i.DEPTH_STENCIL;if(n===Ga)return i.RED;if(n===$r)return i.RED_INTEGER;if(n===ti)return i.RG;if(n===eo)return i.RG_INTEGER;if(n===to)return i.RGBA_INTEGER;if(n===Bs||n===Ts||n===zs||n===_s)if(o===Je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_s)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===no||n===io||n===so||n===ro)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===no)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oo||n===ao||n===co||n===lo||n===ho||n===Rs||n===uo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oo||n===ao)return o===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===co)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lo)return r.COMPRESSED_R11_EAC;if(n===ho)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rs)return r.COMPRESSED_RG11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ao||n===fo||n===po||n===mo||n===go||n===Mo||n===vo||n===Eo||n===wo||n===xo||n===Do||n===Co||n===Po||n===So)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ao)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===po)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===go)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Po)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===So)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yo||n===Bo||n===To)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yo)return o===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zo||n===_o||n===Is||n===Ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Is)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Op=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lp=`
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

}`,hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:Op,fragmentShader:Lp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uc=class extends xn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,g=null,x=typeof XRWebGLBinding<"u",p=new hc,d={},P=t.getContextAttributes(),_=null,S=null,y=[],w=[],A=new He,E=null,U=null,z=new Ft;z.viewport=new it;let Q=new Ft;Q.viewport=new it;let N=[z,Q],I=new jr,F=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let fe=y[W];return fe===void 0&&(fe=new Ni,y[W]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(W){let fe=y[W];return fe===void 0&&(fe=new Ni,y[W]=fe),fe.getGripSpace()},this.getHand=function(W){let fe=y[W];return fe===void 0&&(fe=new Ni,y[W]=fe),fe.getHandSpace()};function K(W){let fe=w.indexOf(W.inputSource);if(fe===-1)return;let Ce=y[fe];Ce!==void 0&&(Ce.update(W.inputSource,W.frame,l||o),Ce.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ee);for(let W=0;W<y.length;W++){let fe=w[W];fe!==null&&(w[W]=null,y[W].disconnect(fe))}F=null,Z=null,p.reset();for(let W in d)delete d[W];if(e.setRenderTarget(_),m=null,u=null,f=null,s=null,S=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),U!==null){let W=U.camera;W.fov=U.fov,W.zoom=U.zoom,W.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ee),P.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,ye=null,pe=null;P.depth&&(pe=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=P.stencil?Pn:wn,ye=P.stencil?Mi:An);let be={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(be),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new qt(u.textureWidth,u.textureHeight,{format:fn,type:Yt,depthTexture:new Un(u.textureWidth,u.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ce={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new qt(m.framebufferWidth,m.framebufferHeight,{format:fn,type:Yt,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ee(W){for(let fe=0;fe<W.removed.length;fe++){let Ce=W.removed[fe],ye=w.indexOf(Ce);ye>=0&&(w[ye]=null,y[ye].disconnect(Ce))}for(let fe=0;fe<W.added.length;fe++){let Ce=W.added[fe],ye=w.indexOf(Ce);if(ye===-1){for(let be=0;be<y.length;be++)if(be>=w.length){w.push(Ce),ye=be;break}else if(w[be]===null){w[be]=Ce,ye=be;break}if(ye===-1)break}let pe=y[ye];pe&&pe.connect(Ce)}}function V(W,fe){fe===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(fe.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let fe=W.near,Ce=W.far;p.texture!==null&&(p.depthNear>0&&(fe=p.depthNear),p.depthFar>0&&(Ce=p.depthFar)),I.near=Q.near=z.near=fe,I.far=Q.far=z.far=Ce,(F!==I.near||Z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,Z=I.far),I.layers.mask=W.layers.mask|6,z.layers.mask=I.layers.mask&-5,Q.layers.mask=I.layers.mask&-3;let ye=W.parent,pe=I.cameras;V(I,ye);for(let be=0;be<pe.length;be++)V(pe[be],ye);I.projectionMatrix.copy(z.projectionMatrix),I.projectionMatrixInverse.copy(z.projectionMatrixInverse),U===null&&W.isPerspectiveCamera&&(U={camera:W,fov:W.fov,zoom:W.zoom}),ne(W,I,ye)};function ne(W,fe,Ce){Ce===null?W.matrix.copy(fe.matrixWorld):(W.matrix.copy(Ce.matrixWorld),W.matrix.invert(),W.matrix.multiply(fe.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(fe.projectionMatrix),W.projectionMatrixInverse.copy(fe.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Sr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(W){return d[W]};let ge=null;function De(W,fe){if(h=fe.getViewerPose(l||o),g=fe,h!==null){let Ce=h.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let ye=!1;Ce.length!==I.cameras.length&&(I.cameras.length=0,ye=!0);for(let Te=0;Te<Ce.length;Te++){let je=Ce[Te],Xe=null;if(m!==null)Xe=m.getViewport(je);else{let pt=f.getViewSubImage(u,je);Xe=pt.viewport,Te===0&&(e.setRenderTargetTextures(S,pt.colorTexture,pt.depthStencilTexture),e.setRenderTarget(S))}let ke=N[Te];ke===void 0&&(ke=new Ft,ke.layers.enable(Te),ke.viewport=new it,N[Te]=ke),ke.matrix.fromArray(je.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(je.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Te===0&&(I.matrix.copy(ke.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ye===!0&&I.cameras.push(ke)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Te=f.getDepthInformation(Ce[0]);Te&&Te.isValid&&Te.texture&&p.init(Te,s.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let Te=0;Te<Ce.length;Te++){let je=Ce[Te].camera;if(je){let Xe=d[je];Xe||(Xe=new vs,d[je]=Xe);let ke=f.getCameraImage(je);Xe.sourceTexture=ke}}}}for(let Ce=0;Ce<y.length;Ce++){let ye=w[Ce],pe=y[Ce];ye!==null&&pe!==void 0&&pe.update(ye,fe,l||o)}ge&&ge(W,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}let Le=new jl;Le.setAnimationLoop(De),this.setAnimationLoop=function(W){ge=W},this.dispose=function(){}}},Np=new ut,sh=new Qe;sh.set(-1,0,0,0,1,0,0,0,1);function kp(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Ja(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,P,_,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,S)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,P,_):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===wt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===wt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let P=e.get(d),_=P.envMap,S=P.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(Np.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(sh),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,P,_){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*P,p.scale.value=_*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,P){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===wt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=P.texture,p.transmissionSamplerSize.value.set(P.width,P.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let P=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(P.matrixWorld),p.nearDistance.value=P.shadow.camera.near,p.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hp(i,e,t,n){let s={},r={};function o(P,_){let S=_.program;n.uniformBlockBinding(P,S,s[P.id])}function a(P,_){let S=s[P.id];S===void 0&&(g(P),S=c(P),s[P.id]=S,P.addEventListener("dispose",p));let y=_.program;n.updateUBOMapping(P,y);let w=e.render.frame;r[P.id]!==w&&(l(P),r[P.id]=w)}function c(P){let _=i.createBuffer(),S=P.__size,y=P.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,y),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(P){let _=s[P.id],S=P.uniforms,y=P.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,A=S.length;w<A;w++){let E=S[w];if(Array.isArray(E))for(let U=0,z=E.length;U<z;U++)h(E[U],w,U,y);else h(E,w,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(P,_,S,y){if(u(P,_,S,y)===!0){let w=P.__offset,A=P.value;if(Array.isArray(A)){let E=0;for(let U=0;U<A.length;U++){let z=A[U],Q=x(z,!0);f(z,P.__data,E),E+=Q.storage/Float32Array.BYTES_PER_ELEMENT}}else f(A,P.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,P.__data)}}function f(P,_,S){typeof P=="number"||typeof P=="boolean"?_[S]=P:P.isMatrix3?(_[S]=P.elements[0],_[S+1]=P.elements[1],_[S+2]=P.elements[2],_[S+3]=0,_[S+4]=P.elements[3],_[S+5]=P.elements[4],_[S+6]=P.elements[5],_[S+7]=0,_[S+8]=P.elements[6],_[S+9]=P.elements[7],_[S+10]=P.elements[8],_[S+11]=0):ArrayBuffer.isView(P)?_.set(P.subarray(0,_.length-S),S):P.toArray(_,S)}function u(P,_,S,y){let w=P.value,A=_+"_"+S;if(Array.isArray(w)){y[A]===void 0&&(y[A]=[]);let E=y[A],U=!1;for(let z=0;z<w.length;z++)m(w[z],E,z)===!0&&(U=!0);return U}return m(w,y,A)}function m(P,_,S){if(_[S]===void 0)return typeof P=="number"||typeof P=="boolean"?_[S]=P:ArrayBuffer.isView(P)?_[S]=P.slice():_[S]=P.clone(),!0;{let y=_[S];if(typeof P=="number"||typeof P=="boolean"){if(y!==P)return _[S]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(y.equals(P)===!1)return y.copy(P),!0}}return!1}function g(P){let _=P.uniforms,S=0,y=16;for(let A=0,E=_.length;A<E;A++){let U=Array.isArray(_[A])?_[A]:[_[A]];for(let z=0,Q=U.length;z<Q;z++){let N=U[z],I=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(_[A])||Array.isArray(N.value),Z=S;for(let H=0,ee=I.length;H<ee;H++){let V=I[H],ne=x(V,F),ge=S%y,De=ge%ne.boundary,Le=ge+De;S+=De,Le!==0&&y-Le<ne.storage&&(S+=y-Le),H===0&&(Z=S),S+=ne.storage}let K=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new K((S-Z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=Z}}let w=S%y;return w>0&&(S+=y-w),P.__size=S,P.__cache={},this}function x(P,_){let S={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(S.boundary=4,S.storage=4):P.isVector2?(S.boundary=8,S.storage=8):P.isVector3||P.isColor?(S.boundary=16,S.storage=12):P.isVector4?(S.boundary=16,S.storage=16):P.isMatrix3?(S.boundary=16,S.storage=48):P.isMatrix4?(S.boundary=16,S.storage=64):P.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(S.boundary=16,S.storage=P.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",P),_===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(P){let _=P.target;_.removeEventListener("dispose",p),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let P in s)i.deleteBuffer(s[P]);s={},r={}}return{bind:o,update:a,dispose:d}}var Gp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sn=null;function Zp(){return Sn===null&&(Sn=new _r(Gp,16,16,ti,dn),Sn.name="DFG_LUT",Sn.minFilter=Qt,Sn.magFilter=Qt,Sn.wrapS=vn,Sn.wrapT=vn,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}var Lo=class{constructor(e={}){let{canvas:t=vl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Yt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=m,p=new Set([to,eo,$r]),d=new Set([Yt,An,Yi,Mi,Jr,Xr]),P=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,w=null,A=[],E=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,Q=!1,N=null,I=null,F=null,Z=null;this._outputColorSpace=Zt;let K=0,H=0,ee=null,V=-1,ne=null,ge=new it,De=new it,Le=null,W=new Ve(0),fe=0,Ce=t.width,ye=t.height,pe=1,be=null,st=null,Te=new it(0,0,Ce,ye),je=new it(0,0,Ce,ye),Xe=!1,ke=new fi,pt=new Rr,at=!1,yt=!1,tt=new ut,Nt=new L,mt=new it,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function bt(){return ee===null?pe:1}let b=n;function Tt(v,R){return t.getContext(v,R)}let $e,et,he,ft,Be,ze,D,M,O,te,J,ae,ue,Y,j,ce,we,T,q,re,oe,Ae,de;try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",le,!1),b===null){let R="webgl2";if(b=Tt(R,v),b===null)throw Tt(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(v){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",le,!1),_e("WebGLRenderer: "+v.message),v}function Pe(){$e=new ef(b),$e.init(),oe=new Qp(b,$e),et=new Gd(b,$e,e,oe),he=new Up(b,$e),et.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),I=b.createFramebuffer(),F=b.createFramebuffer(),Z=b.createFramebuffer(),ft=new sf(b),Be=new wp,ze=new Fp(b,$e,he,Be,et,oe,ft),D=new $d(z),M=new nu(b),Ae=new kd(b,M),O=new tf(b,M,ft,Ae),te=new of(b,O,M,Ae,ft),T=new rf(b,et,ze),j=new Zd(Be),J=new Ep(z,D,$e,et,Ae,j),ae=new kp(z,Be),ue=new Dp,Y=new Tp($e),we=new Nd(z,D,he,te,g,c),ce=new bp(z,te,et),de=new Hp(b,ft,et,he),q=new Hd(b,$e,ft),re=new nf(b,$e,ft),ft.programs=J.programs,z.capabilities=et,z.extensions=$e,z.properties=Be,z.renderLists=ue,z.shadowMap=ce,z.state=he,z.info=ft}x!==Yt&&(U=new cf(x,t.width,t.height,a,s,r));let X=new uc(z,b);this.xr=X,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let v=$e.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=$e.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(v){v===void 0||v===pe||(pe=v,this.setSize(Ce,ye,!1))},this.getSize=function(v){return v.set(Ce,ye)},this.setSize=function(v,R,k=!0){if(X.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=v,ye=R,t.width=Math.floor(v*pe),t.height=Math.floor(R*pe),k===!0&&(t.style.width=v+"px",t.style.height=R+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,v,R)},this.getDrawingBufferSize=function(v){return v.set(Ce*pe,ye*pe).floor()},this.setDrawingBufferSize=function(v,R,k){Ce=v,ye=R,pe=k,t.width=Math.floor(v*k),t.height=Math.floor(R*k),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,v,R)},this.setEffects=function(v){if(x===Yt){_e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let R=0;R<v.length;R++)if(v[R].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ge)},this.getViewport=function(v){return v.copy(Te)},this.setViewport=function(v,R,k,C){v.isVector4?Te.set(v.x,v.y,v.z,v.w):Te.set(v,R,k,C),he.viewport(ge.copy(Te).multiplyScalar(bt()).round())},this.getScissor=function(v){return v.copy(je)},this.setScissor=function(v,R,k,C){v.isVector4?je.set(v.x,v.y,v.z,v.w):je.set(v,R,k,C),he.scissor(De.copy(je).multiplyScalar(bt()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(v){he.setScissorTest(Xe=v)},this.setOpaqueSort=function(v){be=v},this.setTransparentSort=function(v){st=v},this.getClearColor=function(v){return v.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(v=!0,R=!0,k=!0){let C=0;if(v){let B=!1;if(ee!==null){let G=ee.texture.format;B=p.has(G)}if(B){let G=ee.texture.type,ie=d.has(G),$=we.getClearColor(),se=we.getClearAlpha(),xe=$.r,me=$.g,Re=$.b;ie?(P[0]=xe,P[1]=me,P[2]=Re,P[3]=se,b.clearBufferuiv(b.COLOR,0,P)):(_[0]=xe,_[1]=me,_[2]=Re,_[3]=se,b.clearBufferiv(b.COLOR,0,_))}else C|=b.COLOR_BUFFER_BIT}R&&(C|=b.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(C|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&b.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),N=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",le,!1),U!==null&&U.dispose(),we.dispose(),ue.dispose(),Y.dispose(),ze.dispose(),Be.dispose(),D.dispose(),te.dispose(),O.dispose(),Ae.dispose(),de.dispose(),J.dispose(),X.dispose(),X.removeEventListener("sessionstart",Qn),X.removeEventListener("sessionend",Bn),Kt.stop()};function Ue(v){v.preventDefault(),Ka("WebGLRenderer: Context Lost."),Q=!0}function Ee(){Ka("WebGLRenderer: Context Restored."),Q=!1;let v=ft.autoReset,R=ce.enabled,k=ce.autoUpdate,C=ce.needsUpdate,B=ce.type;Pe(),ft.autoReset=v,ce.enabled=R,ce.autoUpdate=k,ce.needsUpdate=C,ce.type=B}function le(v){_e("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Oe(v){let R=v.target;R.removeEventListener("dispose",Oe),ct(R)}function ct(v){jt(v),Be.remove(v)}function jt(v){let R=Be.get(v).programs;R!==void 0&&(R.forEach(function(k){J.releaseProgram(k)}),(v.isShaderMaterial||v.isNodeMaterial)&&J.releaseShaderCache(v))}this.renderBufferDirect=function(v,R,k,C,B,G){R===null&&(R=St);let ie=B.isMesh&&B.matrixWorld.determinantAffine()<0,$=ts(v,R,k,C,B);he.setMaterial(C,ie);let se=k.index,xe=1;if(C.wireframe===!0){if(se=O.getWireframeAttribute(k),se===void 0)return;xe=2}let me=k.drawRange,Re=k.attributes.position,Me=me.start*xe,Fe=(me.start+me.count)*xe;G!==null&&(Me=Math.max(Me,G.start*xe),Fe=Math.min(Fe,(G.start+G.count)*xe)),se!==null?(Me=Math.max(Me,0),Fe=Math.min(Fe,se.count)):Re!=null&&(Me=Math.max(Me,0),Fe=Math.min(Fe,Re.count));let nt=Fe-Me;if(nt<0||nt===1/0)return;Ae.setup(B,C,$,k,se);let Ke,Ge=q;if(se!==null&&(Ke=M.get(se),Ge=re,Ge.setIndex(Ke)),B.isMesh)C.wireframe===!0?(he.setLineWidth(C.wireframeLinewidth*bt()),Ge.setMode(b.LINES)):Ge.setMode(b.TRIANGLES);else if(B.isLine){let lt=C.linewidth;lt===void 0&&(lt=1),he.setLineWidth(lt*bt()),B.isLineSegments?Ge.setMode(b.LINES):B.isLineLoop?Ge.setMode(b.LINE_LOOP):Ge.setMode(b.LINE_STRIP)}else B.isPoints?Ge.setMode(b.POINTS):B.isSprite&&Ge.setMode(b.TRIANGLES);if(B.isBatchedMesh)if($e.get("WEBGL_multi_draw"))Ge.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let lt=B._multiDrawStarts,Se=B._multiDrawCounts,Ut=B._multiDrawCount,We=se?M.get(se).bytesPerElement:1,ri=Be.get(C).currentProgram.getUniforms();for(let zt=0;zt<Ut;zt++)ri.setValue(b,"_gl_DrawID",zt),Ge.render(lt[zt]/We,Se[zt])}else if(B.isInstancedMesh)Ge.renderInstances(Me,nt,B.count);else if(k.isInstancedBufferGeometry){let lt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Se=Math.min(k.instanceCount,lt);Ge.renderInstances(Me,nt,Se)}else Ge.render(Me,nt)};function Ct(v,R,k,C){N!==null&&v.isNodeMaterial&&N.setObject(C,v),at===!0&&j.setState(v,k,!1),v.transparent===!0&&v.side===Lt&&v.forceSinglePass===!1?(v.side=wt,v.needsUpdate=!0,Nn(v,R,C),v.side=$n,v.needsUpdate=!0,Nn(v,R,C),v.side=Lt):Nn(v,R,C)}this.compile=function(v,R,k=null){k===null&&(k=v),N!==null&&N.renderStart(v,R,k),w=Y.get(k),w.init(R),E.push(w),k.traverseVisible(function(B){B.isLight&&B.layers.test(R.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),v!==k&&v.traverseVisible(function(B){B.isLight&&B.layers.test(R.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),yt=this.localClippingEnabled,at=j.init(this.clippingPlanes,yt),at===!0&&j.setGlobalState(this.clippingPlanes,R),N!==null&&ce.render(w.state.shadowsArray,k,R);let C=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let G=B.material;if(G)if(Array.isArray(G))for(let ie=0;ie<G.length;ie++){let $=G[ie];Ct($,k,R,B),C.add($)}else Ct(G,k,R,B),C.add(G)}),w=E.pop(),N!==null&&N.renderEnd(),C},this.compileAsync=function(v,R,k=null){let C=this.compile(v,R,k);return new Promise(B=>{function G(){if(C.forEach(function(ie){let se=Be.get(ie).currentProgram;(se===void 0||se.isReady())&&C.delete(ie)}),C.size===0){B(v);return}setTimeout(G,10)}$e.get("KHR_parallel_shader_compile")!==null?G():setTimeout(G,10)})};let kt=null;function Os(v){kt&&kt(v)}function Qn(){Kt.stop()}function Bn(){Kt.start()}let Kt=new jl;Kt.setAnimationLoop(Os),typeof self<"u"&&Kt.setContext(self),this.setAnimationLoop=function(v){kt=v,X.setAnimationLoop(v),v===null?Kt.stop():Kt.start()},X.addEventListener("sessionstart",Qn),X.addEventListener("sessionend",Bn),this.render=function(v,R){if(R!==void 0&&R.isCamera!==!0){_e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;N!==null&&N.renderStart(v,R);let k=X.enabled===!0&&X.isPresenting===!0,C=U!==null&&(ee===null||k)&&U.begin(z,ee);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(R),R=X.getCamera()),v.isScene===!0&&v.onBeforeRender(z,v,R,ee),w=Y.get(v,E.length),w.init(R),w.state.textureUnits=ze.getTextureUnits(),E.push(w),tt.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?pt.setFromArrayCamera(R):ke.setFromProjectionMatrix(tt,Jt,R.reversedDepth),yt=this.localClippingEnabled,at=j.init(this.clippingPlanes,yt),y=ue.get(v,A.length),y.init(),A.push(y),this.info.render.frame++,X.enabled===!0&&X.isPresenting===!0){let ie=z.xr.getDepthSensingMesh();ie!==null&&ni(ie,R,-1/0,z.sortObjects)}ni(v,R,0,z.sortObjects),y.finish(),N!==null&&N.updateLights(w.state.lightsArray),z.sortObjects===!0&&y.sort(be,st),Bt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Bt&&we.addToRenderList(y,v),this.info.autoReset===!0&&this.info.reset(),at===!0&&j.beginShadows();let B=w.state.shadowsArray;if(ce.render(B,v,R),at===!0&&j.endShadows(),(C&&U.hasRenderPass())===!1){let ie=y.opaque,$=y.transmissive;if(w.setupLights(),R.isArrayCamera){let se=R.cameras;if($.length>0)for(let xe=0,me=se.length;xe<me;xe++){let Re=se[xe];ii(ie,$,v,Re)}Bt&&we.render(v);for(let xe=0,me=se.length;xe<me;xe++){let Re=se[xe];On(y,v,Re,Re.viewport)}}else $.length>0&&ii(ie,$,v,R),Bt&&we.render(v),On(y,v,R)}ee!==null&&H===0&&(ze.updateMultisampleRenderTarget(ee),ze.updateRenderTargetMipmap(ee)),C&&U.end(z),v.isScene===!0&&v.onAfterRender(z,v,R),Ae.resetDefaultState(),V=-1,ne=null,E.pop(),E.length>0?(w=E[E.length-1],ze.setTextureUnits(w.state.textureUnits),at===!0&&j.setGlobalState(z.clippingPlanes,w.state.camera)):w=null,A.pop(),A.length>0?y=A[A.length-1]:y=null,N!==null&&N.renderEnd()};function ni(v,R,k,C){if(v.visible===!1)return;if(v.layers.test(R.layers)){if(v.isGroup)k=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(R);else if(v.isLight)w.pushLight(v),v.castShadow&&w.pushShadow(v);else if(v.isSprite){let ie=R.isArrayCamera?pt:ke;if(!v.frustumCulled||v.intersectsFrustum(ie)){C&&mt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(tt);let $=te.update(v),se=v.material;se.visible&&y.push(v,$,se,k,mt.z,null,R)}}else if(v.isMesh||v.isLine||v.isPoints){let ie=R.isArrayCamera?pt:ke;if(!v.frustumCulled||v.intersectsFrustum(ie)){let $=te.update(v),se=v.material;if(C&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),mt.copy(v.boundingSphere.center)):($.boundingSphere===null&&$.computeBoundingSphere(),mt.copy($.boundingSphere.center)),mt.applyMatrix4(v.matrixWorld).applyMatrix4(tt)),Array.isArray(se)){let xe=$.groups;for(let me=0,Re=xe.length;me<Re;me++){let Me=xe[me],Fe=se[Me.materialIndex];Fe&&Fe.visible&&y.push(v,$,Fe,k,mt.z,Me,R)}}else se.visible&&y.push(v,$,se,k,mt.z,null,R)}}}let G=v.children;for(let ie=0,$=G.length;ie<$;ie++)ni(G[ie],R,k,C)}function On(v,R,k,C){let{opaque:B,transmissive:G,transparent:ie}=v;w.setupLightsView(k),at===!0&&j.setGlobalState(z.clippingPlanes,k),C&&he.viewport(ge.copy(C)),B.length>0&&Ln(B,R,k),G.length>0&&Ln(G,R,k),ie.length>0&&Ln(ie,R,k),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function ii(v,R,k,C){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[C.id]===void 0){let Me=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[C.id]=new qt(1,1,{generateMipmaps:!0,type:Me?dn:Yt,minFilter:gi,samples:Math.max(4,et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let G=w.state.transmissionRenderTarget[C.id],ie=C.viewport||ge;G.setSize(ie.z*z.transmissionResolutionScale,ie.w*z.transmissionResolutionScale);let $=z.getRenderTarget(),se=z.getActiveCubeFace(),xe=z.getActiveMipmapLevel();z.setRenderTarget(G),z.getClearColor(W),fe=z.getClearAlpha(),fe<1&&z.setClearColor(16777215,.5),z.clear(),Bt&&we.render(k);let me=z.toneMapping;z.toneMapping=Cn;let Re=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),w.setupLightsView(C),at===!0&&j.setGlobalState(z.clippingPlanes,C),Ln(v,k,C),ze.updateMultisampleRenderTarget(G),ze.updateRenderTargetMipmap(G),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Fe=0,nt=R.length;Fe<nt;Fe++){let Ke=R[Fe],{object:Ge,geometry:lt,material:Se,group:Ut}=Ke;if(Se.side===Lt&&Ge.layers.test(C.layers)){let We=Se.side;Se.side=wt,Se.needsUpdate=!0,Xi(Ge,k,C,lt,Se,Ut),Se.side=We,Se.needsUpdate=!0,Me=!0}}Me===!0&&(ze.updateMultisampleRenderTarget(G),ze.updateRenderTargetMipmap(G))}z.setRenderTarget($,se,xe),z.setClearColor(W,fe),Re!==void 0&&(C.viewport=Re),z.toneMapping=me}function Ln(v,R,k){let C=R.isScene===!0?R.overrideMaterial:null;for(let B=0,G=v.length;B<G;B++){let ie=v[B],{object:$,geometry:se,group:xe}=ie,me=ie.material;me.allowOverride===!0&&C!==null&&(me=C),$.layers.test(k.layers)&&Xi($,R,k,se,me,xe)}}function Xi(v,R,k,C,B,G){N!==null&&B.isNodeMaterial&&N.setObject(v,B),v.onBeforeRender(z,R,k,C,B,G),v.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(z,R,k,C,v,G),B.transparent===!0&&B.side===Lt&&B.forceSinglePass===!1?(B.side=wt,B.needsUpdate=!0,z.renderBufferDirect(k,R,C,B,v,G),B.side=$n,B.needsUpdate=!0,z.renderBufferDirect(k,R,C,B,v,G),B.side=Lt):z.renderBufferDirect(k,R,C,B,v,G),v.onAfterRender(z,R,k,C,B,G)}function $i(v){let R=0;for(let k of v)k.texture!==null&&R++;return R}function Nn(v,R,k){R.isScene!==!0&&(R=St);let C=Be.get(v),B=w.state.lights,G=w.state.shadowsArray,ie=B.state.version,$=J.getParameters(v,B.state,G,R,k,w.state.lightProbeGridArray),se=J.getProgramCacheKey($),xe=C.programs;C.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,C.fog=R.fog;let me=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;C.envMap=D.get(v.envMap||C.environment,me),C.envMapRotation=C.environment!==null&&v.envMap===null?R.environmentRotation:v.envMapRotation,xe===void 0&&(v.addEventListener("dispose",Oe),xe=new Map,C.programs=xe,C.programVariants=new Map);let Re=xe.get(se);if(Re!==void 0){if(C.currentProgram===Re&&C.lightsStateVersion===ie)return nn(v,$),Re}else $.uniforms=J.getUniforms(v),N!==null&&v.isNodeMaterial&&N.build(v,k,$),v.onBeforeCompile($,z),Re=J.acquireProgram($,se),xe.set(se,Re),C.uniforms=$.uniforms;let Me=C.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Me.clippingPlanes=j.uniform),nn(v,$),C.needsLights=Zo(v),C.lightsStateVersion=ie,C.needsLights&&(Me.ambientLightColor.value=B.state.ambient,Me.sunLights.value=B.state.sun,Me.sunLightShadows.value=B.state.sunShadow,Me.directionalLights.value=B.state.directional,Me.directionalLightShadows.value=B.state.directionalShadow,Me.spotLights.value=B.state.spot,Me.spotLightShadows.value=B.state.spotShadow,Me.rectAreaLights.value=B.state.rectArea,Me.ltc_1.value=B.state.rectAreaLTC1,Me.ltc_2.value=B.state.rectAreaLTC2,Me.pointLights.value=B.state.point,Me.pointLightShadows.value=B.state.pointShadow,Me.hemisphereLights.value=B.state.hemi,Me.sunShadowMatrix.value=B.state.sunShadowMatrix,Me.sunShadowCascade.value=B.state.sunShadowCascade,Me.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Me.spotLightMatrix.value=B.state.spotLightMatrix,Me.spotLightMap.value=B.state.spotLightMap,Me.pointShadowMatrix.value=B.state.pointShadowMatrix),C.numLightProbeGrids=$i(w.state.lightProbeGridArray),C.currentProgram=Re,C.uniformsList=null,Re}function es(v,R,k,C,B){let G=Be.get(v),ie=G.currentProgram.id+","+C+","+B,$=G.programVariants.get(ie);return $===void 0?($=Nn(v,R,k),G.programVariants.set(ie,$)):(G.currentProgram=$,G.uniformsList=null,G.outputColorSpace=C,G.toneMapping=B),$}function Ei(v){if(v.uniformsList===null){let R=v.currentProgram.getUniforms();v.uniformsList=ji.seqWithValue(R.seq,v.uniforms)}return v.uniformsList}function nn(v,R){let k=Be.get(v);k.outputColorSpace=R.outputColorSpace,k.batching=R.batching,k.batchingColor=R.batchingColor,k.instancing=R.instancing,k.instancingColor=R.instancingColor,k.instancingMorph=R.instancingMorph,k.skinning=R.skinning,k.morphTargets=R.morphTargets,k.morphNormals=R.morphNormals,k.morphColors=R.morphColors,k.morphTargetsCount=R.morphTargetsCount,k.numClippingPlanes=R.numClippingPlanes,k.numIntersection=R.numClipIntersection,k.vertexAlphas=R.vertexAlphas,k.vertexTangents=R.vertexTangents,k.toneMapping=R.toneMapping}function ts(v,R,k,C,B){R.isScene!==!0&&(R=St),ze.resetTextureUnits();let G=R.fog,ie=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?R.environment:null,$=ee===null?z.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Ze.workingColorSpace,se=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,xe=D.get(C.envMap||ie,se),me=C.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Re=!!k.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),Me=!!k.morphAttributes.position,Fe=!!k.morphAttributes.normal,nt=!!k.morphAttributes.color,Ke=Cn;C.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ke=z.toneMapping);let Ge=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,lt=Ge!==void 0?Ge.length:0,Se=Be.get(C),Ut=w.state.lights;if(at===!0&&(yt===!0||v!==ne)){let rt=v===ne&&C.id===V;j.setState(C,v,rt)}let We=!1,ri=!1;C.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==Ut.state.version||B.isBatchedMesh&&Se.batching===!1||!B.isBatchedMesh&&Se.batching===!0||B.isBatchedMesh&&Se.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Se.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Se.instancing===!1||!B.isInstancedMesh&&Se.instancing===!0||B.isSkinnedMesh&&Se.skinning===!1||!B.isSkinnedMesh&&Se.skinning===!0||B.isInstancedMesh&&Se.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Se.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Se.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Se.instancingMorph===!1&&B.morphTexture!==null||Se.envMap!==xe||C.fog===!0&&Se.fog!==G||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==j.numPlanes||Se.numIntersection!==j.numIntersection)||Se.vertexAlphas!==me||Se.vertexTangents!==Re||Se.morphTargets!==Me||Se.morphNormals!==Fe||Se.morphColors!==nt||Se.morphTargetsCount!==lt||Se.numLightProbeGrids!==$i(w.state.lightProbeGridArray)?We=!0:(Se.outputColorSpace!==$||Se.toneMapping!==Ke)&&(ri=!0):(We=!0,Se.__version=C.version);let zt=Se.currentProgram;(We===!0||ri===!0)&&(zt=ri===!0?es(C,R,B,$,Ke):Nn(C,R,B),N&&C.isNodeMaterial&&N.onUpdateProgram(C,zt,Se));let Ls=!1,kn=!1,oi=!1,Ye=zt.getUniforms(),Pt=Se.uniforms;if(he.useProgram(zt.program)&&(Ls=!0,kn=!0,oi=!0),C.id!==V&&(V=C.id,kn=!0),Ls||ne!==v){he.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Ye.setValue(b,"projectionMatrix",v.projectionMatrix),Ye.setValue(b,"viewMatrix",v.matrixWorldInverse);let vt=Ye.map.cameraPosition;vt!==void 0&&vt.setValue(b,Nt.setFromMatrixPosition(v.matrixWorld)),et.logarithmicDepthBuffer&&Ye.setValue(b,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&Ye.setValue(b,"isOrthographic",v.isOrthographicCamera===!0),ne!==v&&(ne=v,kn=!0,oi=!0)}if(Se.needsLights&&(Ut.state.sunShadowMap.length>0&&Ye.setValue(b,"sunShadowMap",Ut.state.sunShadowMap,ze),Ut.state.directionalShadowMap.length>0&&Ye.setValue(b,"directionalShadowMap",Ut.state.directionalShadowMap,ze),Ut.state.spotShadowMap.length>0&&Ye.setValue(b,"spotShadowMap",Ut.state.spotShadowMap,ze),Ut.state.pointShadowMap.length>0&&Ye.setValue(b,"pointShadowMap",Ut.state.pointShadowMap,ze)),B.isSkinnedMesh){Ye.setOptional(b,B,"bindMatrix"),Ye.setOptional(b,B,"bindMatrixInverse");let rt=B.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),Ye.setValue(b,"boneTexture",rt.boneTexture,ze))}B.isBatchedMesh&&(Ye.setOptional(b,B,"batchingTexture"),Ye.setValue(b,"batchingTexture",B._matricesTexture,ze),Ye.setOptional(b,B,"batchingIdTexture"),Ye.setValue(b,"batchingIdTexture",B._indirectTexture,ze),Ye.setOptional(b,B,"batchingColorTexture"),B._colorsTexture!==null&&Ye.setValue(b,"batchingColorTexture",B._colorsTexture,ze));let sn=k.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&T.update(B,k,zt),(kn||Se.receiveShadow!==B.receiveShadow)&&(Se.receiveShadow=B.receiveShadow,Ye.setValue(b,"receiveShadow",B.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&R.environment!==null&&(Pt.envMapIntensity.value=R.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=Zp()),kn){if(Ye.setValue(b,"toneMappingExposure",z.toneMappingExposure),Se.needsLights&&si(Pt,oi),G&&C.fog===!0&&ae.refreshFogUniforms(Pt,G),ae.refreshMaterialUniforms(Pt,C,pe,ye,w.state.transmissionRenderTarget[v.id]),Se.needsLights&&Se.numLightProbeGrids>0){let rt=S,vt=0;for(let mn of w.state.lightProbeGridArray)mn.texture!==null&&(rt.textures[vt]=mn.texture,rt.min[vt]=mn.boundingBox.min,rt.max[vt]=mn.boundingBox.max,rt.resolution[vt]=mn.resolution,rt.intensity[vt]=mn.intensity,vt++);for(let mn in rt)rt[mn].length=vt;Pt.probesSH.value=rt.textures,Pt.probesMin.value=rt.min,Pt.probesMax.value=rt.max,Pt.probesResolution.value=rt.resolution,Pt.probesIntensity.value=rt.intensity}ji.upload(b,Ei(Se),Pt,ze)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(ji.upload(b,Ei(Se),Pt,ze),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&Ye.setValue(b,"center",B.center),Ye.setValue(b,"modelViewMatrix",B.modelViewMatrix),Ye.setValue(b,"normalMatrix",B.normalMatrix),Ye.setValue(b,"modelMatrix",B.matrixWorld),C.uniformsGroups!==void 0){let rt=C.uniformsGroups;for(let vt=0,mn=rt.length;vt<mn;vt++){let Ac=rt[vt];de.update(Ac,zt),de.bind(Ac,zt)}}return zt}function si(v,R){v.ambientLightColor.needsUpdate=R,v.sunLights.needsUpdate=R,v.sunLightShadows.needsUpdate=R,v.directionalLights.needsUpdate=R,v.directionalLightShadows.needsUpdate=R,v.pointLights.needsUpdate=R,v.pointLightShadows.needsUpdate=R,v.spotLights.needsUpdate=R,v.spotLightShadows.needsUpdate=R,v.rectAreaLights.needsUpdate=R,v.hemisphereLights.needsUpdate=R}function Zo(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(v,R,k){let C=Be.get(v);C.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),Be.get(v.texture).__webglTexture=R,Be.get(v.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:k,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,R){let k=Be.get(v);k.__webglFramebuffer=R,k.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(v,R=0,k=0){ee=v,K=R,H=k;let C=null,B=!1,G=!1;if(v){let $=Be.get(v);if($.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(b.FRAMEBUFFER,$.__webglFramebuffer),ge.copy(v.viewport),De.copy(v.scissor),Le=v.scissorTest,he.viewport(ge),he.scissor(De),he.setScissorTest(Le),V=-1;return}else if($.__webglFramebuffer===void 0)ze.setupRenderTarget(v);else if($.__hasExternalTextures)ze.rebindTextures(v,Be.get(v.texture).__webglTexture,Be.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let me=v.depthTexture;if($.__boundDepthTexture!==me){if(me!==null&&Be.has(me)&&(v.width!==me.image.width||v.height!==me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(v)}}let se=v.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(G=!0);let xe=Be.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(xe[R])?C=xe[R][k]:C=xe[R],B=!0):v.samples>0&&ze.useMultisampledRTT(v)===!1?C=Be.get(v).__webglMultisampledFramebuffer:Array.isArray(xe)?C=xe[k]:C=xe,ge.copy(v.viewport),De.copy(v.scissor),Le=v.scissorTest}else ge.copy(Te).multiplyScalar(pe).round(),De.copy(je).multiplyScalar(pe).round(),Le=Xe;if(k!==0&&(C=I),he.bindFramebuffer(b.FRAMEBUFFER,C)&&he.drawBuffers(v,C),he.viewport(ge),he.scissor(De),he.setScissorTest(Le),B){let $=Be.get(v.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+R,$.__webglTexture,k)}else if(G){let $=R;for(let se=0;se<v.textures.length;se++){let xe=Be.get(v.textures[se]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+se,xe.__webglTexture,k,$)}}else if(v!==null&&k!==0){let $=Be.get(v.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,$.__webglTexture,k)}V=-1};function ns(v){let R=Be.get(v);return(R.__readFormat!==v.format||R.__readType!==v.type)&&(R.__readFormat=v.format,R.__readType=v.type,R.__formatReadable=et.textureFormatReadable(v.format),R.__typeReadable=et.textureTypeReadable(v.type)),R}this.readRenderTargetPixels=function(v,R,k,C,B,G,ie,$=0){if(!(v&&v.isWebGLRenderTarget)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=Be.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ie!==void 0&&(se=se[ie]),Array.isArray(se)&&(se=se[0]),se){let xe=he.getBoundFramebuffer(b.READ_FRAMEBUFFER);he.bindFramebuffer(b.READ_FRAMEBUFFER,se);try{let me=v.textures[$],Re=me.format,Me=me.type;v.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+$);let Fe=ns(me);if(Fe.__formatReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=v.width-C&&k>=0&&k<=v.height-B&&b.readPixels(R,k,C,B,oe.convert(Re),oe.convert(Me),G)}finally{he.bindFramebuffer(b.READ_FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(v,R,k,C,B,G,ie,$=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=Be.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ie!==void 0&&(se=se[ie]),Array.isArray(se)&&(se=se[0]),se)if(R>=0&&R<=v.width-C&&k>=0&&k<=v.height-B){let xe=he.getBoundFramebuffer(b.READ_FRAMEBUFFER);he.bindFramebuffer(b.READ_FRAMEBUFFER,se);let me=v.textures[$],Re=me.format,Me=me.type;v.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+$);let Fe=ns(me);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,nt),b.bufferData(b.PIXEL_PACK_BUFFER,G.byteLength,b.STREAM_READ),b.readPixels(R,k,C,B,oe.convert(Re),oe.convert(Me),0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(b.READ_FRAMEBUFFER,xe);let Ke=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await wl(b,Ke,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,nt),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,G),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),b.deleteBuffer(nt),b.deleteSync(Ke),G}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,R=null,k=0){let C=Math.pow(2,-k),B=Math.floor(v.image.width*C),G=Math.floor(v.image.height*C),ie=R!==null?R.x:0,$=R!==null?R.y:0;ze.setTexture2D(v,0),he.activeTexture(b.TEXTURE0),b.copyTexSubImage2D(b.TEXTURE_2D,k,0,0,ie,$,B,G),he.unbindTexture()},this.copyTextureToTexture=function(v,R,k=null,C=null,B=0,G=0){let ie,$,se,xe,me,Re,Me,Fe,nt,Ke=v.isCompressedTexture?v.mipmaps[G]:v.image;if(k!==null)ie=k.max.x-k.min.x,$=k.max.y-k.min.y,se=k.isBox3?k.max.z-k.min.z:1,xe=k.min.x,me=k.min.y,Re=k.isBox3?k.min.z:0;else{let Ye=Math.pow(2,-B);ie=Math.floor(v.width*Ye),$=Math.floor(v.height*Ye),v.isDataArrayTexture?se=Ke.depth:v.isData3DTexture?se=Math.floor(Ke.depth*Ye):se=1,xe=0,me=0,Re=0}C!==null?(Me=C.x,Fe=C.y,nt=C.z):(Me=0,Fe=0,nt=0);let Ge=oe.convert(R.format),lt=oe.convert(R.type),Se;R.isData3DTexture?(ze.setTexture3D(R,0),Se=b.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(ze.setTexture2DArray(R,0),Se=b.TEXTURE_2D_ARRAY):(ze.setTexture2D(R,0),Se=b.TEXTURE_2D),he.activeTexture(b.TEXTURE0),he.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,R.flipY),he.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),he.pixelStorei(b.UNPACK_ALIGNMENT,R.unpackAlignment);let Ut=he.getParameter(b.UNPACK_ROW_LENGTH),We=he.getParameter(b.UNPACK_IMAGE_HEIGHT),ri=he.getParameter(b.UNPACK_SKIP_PIXELS),zt=he.getParameter(b.UNPACK_SKIP_ROWS),Ls=he.getParameter(b.UNPACK_SKIP_IMAGES);he.pixelStorei(b.UNPACK_ROW_LENGTH,Ke.width),he.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Ke.height),he.pixelStorei(b.UNPACK_SKIP_PIXELS,xe),he.pixelStorei(b.UNPACK_SKIP_ROWS,me),he.pixelStorei(b.UNPACK_SKIP_IMAGES,Re);let kn=v.isDataArrayTexture||v.isData3DTexture,oi=R.isDataArrayTexture||R.isData3DTexture;if(v.isDepthTexture){let Ye=Be.get(v),Pt=Be.get(R),sn=Be.get(Ye.__renderTarget),rt=Be.get(Pt.__renderTarget);he.bindFramebuffer(b.READ_FRAMEBUFFER,sn.__webglFramebuffer),he.bindFramebuffer(b.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let vt=0;vt<se;vt++)kn&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Be.get(v).__webglTexture,B,Re+vt),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Be.get(R).__webglTexture,G,nt+vt)),b.blitFramebuffer(xe,me,xe+ie,me+$,Me,Fe,Me+ie,Fe+$,b.DEPTH_BUFFER_BIT,b.NEAREST);he.bindFramebuffer(b.READ_FRAMEBUFFER,null),he.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||Be.has(v)){let Ye=Be.get(v),Pt=Be.get(R);he.bindFramebuffer(b.READ_FRAMEBUFFER,F),he.bindFramebuffer(b.DRAW_FRAMEBUFFER,Z);for(let sn=0;sn<se;sn++)kn?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Ye.__webglTexture,B,Re+sn):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Ye.__webglTexture,B),oi?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Pt.__webglTexture,G,nt+sn):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Pt.__webglTexture,G),B!==0?b.blitFramebuffer(xe,me,xe+ie,me+$,Me,Fe,Me+ie,Fe+$,b.COLOR_BUFFER_BIT,b.NEAREST):oi?b.copyTexSubImage3D(Se,G,Me,Fe,nt+sn,xe,me,ie,$):b.copyTexSubImage2D(Se,G,Me,Fe,xe,me,ie,$);he.bindFramebuffer(b.READ_FRAMEBUFFER,null),he.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else oi?v.isDataTexture||v.isData3DTexture?b.texSubImage3D(Se,G,Me,Fe,nt,ie,$,se,Ge,lt,Ke.data):R.isCompressedArrayTexture?b.compressedTexSubImage3D(Se,G,Me,Fe,nt,Ke.width,Ke.height,se,Ge,Ke.data):b.texSubImage3D(Se,G,Me,Fe,nt,ie,$,se,Ge,lt,Ke):v.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,G,Me,Fe,ie,$,Ge,lt,Ke.data):v.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,G,Me,Fe,Ke.width,Ke.height,Ge,Ke.data):b.texSubImage2D(b.TEXTURE_2D,G,Me,Fe,ie,$,Ge,lt,Ke);he.pixelStorei(b.UNPACK_ROW_LENGTH,Ut),he.pixelStorei(b.UNPACK_IMAGE_HEIGHT,We),he.pixelStorei(b.UNPACK_SKIP_PIXELS,ri),he.pixelStorei(b.UNPACK_SKIP_ROWS,zt),he.pixelStorei(b.UNPACK_SKIP_IMAGES,Ls),G===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&b.generateMipmap(Se),he.unbindTexture()},this.initRenderTarget=function(v){Be.get(v).__webglFramebuffer===void 0&&ze.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?ze.setTextureCube(v,0):v.isData3DTexture?ze.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?ze.setTexture2DArray(v,0):ze.setTexture2D(v,0),he.unbindTexture()},this.resetState=function(){K=0,H=0,ee=null,he.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var rh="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s1b3v3sU7j4AAACAelv2v/Yo3D4AAACALmv1v3E9yj4AAACA4Xr0v+xRuD4AAACAqX/zv2Zmpj4AAACAhHnyv+F6lD4AAACAS37xv1yPgj4AAACAJnjwv65HYT4AAACAAXLvv6RwPT4AAACA8GDuv5qZGT4AAACA80Ttvx+F6z0AAACAWfLrvwrXoz0AAACArY7pv8ARSj0AAACAj8Llv4/C9TwAAACAEJ/hvz7DLjwAAACAxwTfvwrXo7wAAACA8tLdv65HYb0AAACA4cHcv+xRuL0AAACAvS3bvwAAAL4AAACAYCzZvwrXI74AAACAKhXXvxSuR74AAACACPPUvx+Fa74AAACAi7PfP/YoXL4AAACAmlLhP+xROL4AAACAvubiP+F6FL4AAACAupDkP65H4b0AAACA3STmP5qZmb0AAACAUI3nPwrXI70AAACAYhDoPwrXo7sAAACAPQrnP4/C9TwAAACAQ9LkP7gehT0AAACA003iP83MzD0AAACAKOrfP3E9Cj4AAACAjwneP3sULj4AAACAudfcP4XrUT4AAACAbefbP4/CdT4AAACA+AzbP83MjD4AAACADnTaP1K4nj4AAACAcT3aP9ejsD4AAACAcT3aP1yPwj4AAACAcT3aP+F61D4AAACA+n7aP2Zm5j4AAACADALbP+xR+D4AAACA46XbP7geBT8AAACAk1/cP3sUDj8AAACALiTdPz0KFz8AAACAjwnePwAAID8AAACAoBrfP8P1KD8AAACAiUHgP4XrMT8AAACAmlLhP0jhOj8AAACA003iPwrXQz8AAACARyjjP83MTD8AAACAWavjP4/CVT8AAACAlYrjP1K4Xj8AAACAvubiPxSuZz8AAACA+zfiP9ejcD8AAACAhl3hP5qZeT8AAACAiUHgP65HgT8AAACAKs7eP4/ChT8AAACAQhndP3E9ij8AAACAgk7bP1K4jj8AAACA6W3ZPzMzkz8AAACAZILXPxSulz8AAACAyS/WP/YonD8AAACAK4fWP+uYoD8AAACATDfZPzBPpD8AAACApHDdP2Zmpj8AAACAhevhP3nppj8AAACAZmbmP6JFpj8AAACASOHqP82FpD8AAACAKVzvP9S/oT8AAACACtfzP7WBnj8AAACA7FH4P0Zvmz8AAACAzcz8P0w3mT8AAACA16MAQJx9mD8AAACASOECQMGDmT8AAACAQhkFQAoenD8AAACAPQoHQOwKoD8AAACAnH0IQOF6pD8AAACAmpkJQMP1qD8AAACANV4KQKRwrT8AAACAvuYKQIXrsT8AAACAgk4LQGZmtj8AAACA5F4LQEjhuj8AAACAlvwKQClcvz8AAACA+zcKQArXwz8AAACAnMQIQBM8yD8AAACAyL0GQPYozD8AAACAagMFQNgV0D8AAACAf2oEQOF61D8AAACAf2oEQMP12D8AAACAHRMEQKRw3T8AAACAggcDQIXr4T8AAACAwjwBQLY65j8AAACAexT+P62O6T8AAACAmpn5P0Zv6z8AAACAuB71Pwoe7D8AAACA16PwP23n6z8AAACAzj7sP0SL7D8AAACAOELpPwFy7z8AAACAdZPoPwrX8z8AAACA6t/oP+xR+D8AAACAOELpP83M/D8AAACArY7pP9ejAEAAAACAmpnpP0jhAkAAAACAmpnpP7geBUAAAACA1XjpPylcB0AAAACArwDpP5qZCUAAAACAdgXoPwrXC0AAAACAU3HmP3sUDkAAAACAqX/jPxM8EEAAAACAKVzfP0rFEUAAAACASOHaP+dCEkAAAACAZmbWP4XrEUAAAACAhevRPzn7EEAAAACApHDNP3e+D0AAAACAw/XIP1NxDkAAAACA4XrEPwc6DUAAAACAAADAPx0TDEAAAACAH4W7PyD3CkAAAACAPQq3P4XrCUAAAACAXI+yPzn7CEAAAACAexSuP08bCEAAAACAmpmpP1FGB0AAAACAuB6lPxeSBkAAAACA16OgP3sUBkAAAACA9iicPwUPBkAAAACAFK6XP3qiBkAAAACAMzOTP9nOB0AAAACAUriOP4akCUAAAACAcT2KPwrXC0AAAACAj8KFP48JDkAAAACArkeBP08bEEAAAACAmpl5P3H2EUAAAACA16NwP/eaE0AAAACAFK5nP8wTFUAAAACAUrheP8l2FkAAAACAj8JVPwG5F0AAAACAzcxMP+rfGEAAAACACtdDP8ARGkAAAACAWmQ7P1mrG0AAAACABoE1P4/CHUAAAACA5F4zPwAAIEAAAACApw00P3E9IkAAAACAA502P+F6JEAAAACAl7U6P1K4JkAAAACAEoNAP8P1KEAAAACAdgVIPzMzK0AAAACA16NQP5E0LUAAAACAmplZPyrOLkAAAACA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",oh="SAoWAr4AwwAbAsIARwGOAkYBggSwA4MEhwR+BH8EhwSJBH4EnAEzAJ0BOQpmCmcKOQo4CmYKYAozCjIKwADCAMEASgJfA/gA/gBOAv0AfASJBI0EuAONBIkE6ATRBOcEOAU5BRoFGwUaBTkFGQYABEgG7QUaBhsGGQYaBv4D7QX+AxoG7QX9A/4DGQEaAWYCZwJmAhoBegNVBHkDsAOxArEDsAOxA4MEsgODBLEDfAR9BIkEfgSJBH0EtwK4ArUDhwS3A4kEuAOJBLcDuAO3A7oCsgOzArMDtwK1A7YCtAO2ArUDBQAGAHQBtwJ4AbgCCQAKAHgBnQEzADQANQCeATQAnQE0AJ4BaQVHBUYFRQVoBUYFaQVGBWgFZQWNBWYFjgVmBY0FnACdAPgBnAD4AZsAngD5AZ0AnQD5AfgBIQMNBCADZgo4CmUKYAphCjMK/ABMAvsATAL6APsASgL4APkA4wA2AuIARQREBGQDFQEWAWMCWAJXAgkBCAEJAVcCCAFXAgcBxQTGBLYEugO+ArsDnQScBKQEvQOkBJwEugONBLkDugO5A7wCuAO5A40EigCLAOkBjACNAOsBigaLBlkGWwYrBloGWQaLBloGWQZaBioGKwYqBloGsgSxBMEEsgSkBLEEvQO+A6QEvwO+A8ICvwOxBL4DpAS+A7EE1gTXBMMEsgTBBMIE1QTCBMEE1gTCBNUE1gTDBMIEwQPCA9EEwQPFAsID5wTRBNAEwwPQBMID0QTCA9AE6ATnBAAFGwUABRoFGQb+A/8DGQb/AwAEeADZAQUD4gGCAIMAZwIaARsBFwEYAWUCGQFlAhgBGQFmAmUCIQFtAmwCegN5A2wCegNsAm0CRwGPAo4CggSBBK0DggSvA7ADmwNwBJoDsgOyArMCsgOxA7ICswKyAnEBsQJwAbEDAABwAW8BbwFwAbECsQNwAbICcQGyAnABuAO6ArsCuAO7ArkDvAK5A7sChwR/BIQEhwSEBLUDgASEBH8EtAO1A4QEtAOEBLMDgASBBIQEsgOzA4QEsgOEBIMEggSDBIQEggSEBIEEuAK2A7UDhwS1A7YDhwS2A7cDBgB1AXQBBgAHAHUB3wPeA+cCJQCQASQAAwByAQIAswJxAQIAswICAHIBAwBzAXIBIQEiAW0CVwR8A30DawVsBVsEawWTBWwFlAVsBZMFtwXgBbgFawWSBZMFugWSBbkFugWTBZIFKQUoBUcFRgVHBSgFaQVqBUcFawVqBZIFWQR+A38DcgJ/A34DWQRuBVgEVwR9A1gEWQRYBH4DfQN+A1gEVwRvBXAFVwRYBG8FbgVvBVgElgVvBW4FlgVuBZUFlAW8BZUFZQVCBWQFigViBYkFigVjBWIFigWLBWMFZAVjBYsFQAViBWMFjgVnBWYFRQVnBWgFtwWPBbYFjgW2BY8FjgWPBWcFaAVnBY8F3QUIBt4F3QW1BbQF3QXeBbUFtgW1Bd4FtAW1BY0FjgWNBbUFjgW1BbYFKQVcBF0EggNdBFwEKQVdBCgFXgQoBV0ExQTZBMYEIwUIBSIFBwUiBQgFRQVEBWcFZgVnBUQFRQUmBUQFJQVEBSYFIwUJBQgFRQdyB3MHoAdzB3IHoAdyB58HQAduB0EHbwdBB24Hkwa/BsAGkQaQBr0GWwYsBisG/wUsBi0G3QW0BdwFkQZfBpAGXgaQBl8GGwIaAsIAwgAaAsEAiga3BosGuAaLBrcGuAa3BuMG4gbjBrcGDwfjBg4H4gYOB+MGDwcOBzsHOgc7Bw4H4gYNBw4HOgcOBw0HYAoyCl8K7QfuB8AHpwjUCKgIZghnCDoIZgiUCGcIogCjAP4BDQQOBAsIIQMOBA0EIQMiAw4EIQP9ASIDogD9AaEAogD+Af0BIgP9Af4BngCfAPoBngD6AfkBDQQLCN0HvAC9ABQCvgAVAr0AvQAVAhQCNAMUAhUCZAplCjcKOAo3CmUKZAo3CjYKDAo2CjcK5Qm5CeQJYgo0CmEKMwphCjQKCgoJCjQKMwo0CgkKSgJgA18DQgRgA2EDTAJhA2AD/QBOAk0C/AD9AE0C/ABNAkwCTAJNAmEDXwNJAvgAPgQ9BFkDNQLgAOEANQLhADYCNgLhAOIAQgRBBGADXwNgA0EERQRkA2UDQgRhA2IDTgJiA00CYQNNAmIDYwNQAmQDYwP/AFACeQNVBFQEHAEdAWkCagJpAh0BFwFkAhYBRwRnA2gDdwSjA3gEpAN6BHkEpAN5BKMDeASjA3kEnQR5BHoEeAR5BKYEpAOlA3oEugN7BI0EfASNBHsEegSlA3sEkAORA2oEqQS2BLcExgS3BLYEdwSeBHYEjANnBGYEuwO+Ar8CvQPBAr4DwgK+A8ECugO8Ar0CugO9Ar4CnQSWBJwEnQR6BJYEugO7A5YEugOWBHsEegR7BJYEjADrAeoBjADqAYsAjgDsAY0AjQDsAesBjgCPAOwBgwdVB4IHggdVB1QHSAYABEcG5wbmBhIH5wa7BuYGqwXTBdQFXAU6BTkFGwU5BToFXAU5BVsFOAVbBTkF0gXTBaoFqwWqBdMF0gX9BdMFKwb9BSoG6ATSBNEEwQPRBNIEvwPABLEEwQSxBMAEwwTXBMQExAPHAsUDiAEcAIkBvwPAA8AEwQPSBMAD0wTAA9IE0wTABMADwQPEAsUCwQPAA8QCiQHHAsYCwwPCA8YCxQLGAsIDiAGJAcYCiAHGAsUCxAPDA8YCxAPGAscCAAT/AxADAAQQAxEDnAXEBcUF7wXFBcQFTgZNBn8GTgZ/BoAGIAZPBlAGTgaABk8G7wXEBe4F7QUbBu4FGwYcBu4F7wXuBRwG4gEMA4IAnAWbBcQFhgDlAYUA/gMPA/8D/gMOAw8D/wMPAxADEAMPA+UB/gP9Aw0D/gMNAw4D4gENAwwD/QMMAw0D4gGDAA0DagIdAR4BeQNrAmwCjgKNAkYBiwRvBHAEcARvBJoDZwGrAqoCgQSsA60DgASsA4EEqgKrAqwDrQOsA6sCggStA64DggSuA68DuAJ4AXkBCgB5AXgBugK3A7kCugK5AnoBuAK5ArYDtwO2A7kCuAJ5AbkCegG5AnkBugJ6AXsBDAANAHsBDAB7AXoBdAF1AbUCtAOzA7UCtAO1ArYCtgK1AnUBzAKPAZABJACQAY8BxQPHAsgCowTHA5sEmwTHA8gD3gPmAucC3gPdA+YC2APhAuICAwAEAHMBBQB0AQQAdAFzAQQAnAEyADMAmwEyAJwBmwExADIAcQEBAAIAAAABAHABcQFwAQEAWwBcAMABOgDaAqIBOgCiATkA7gK6AbsB7gK7AbwBVgC8AbsBVgBXALwB8AK9Ab4BWAC9AVcAvAFXAL0B7gK8Ae8C8ALvAr0BvAG9Ae8CnQGeAdYCnAGdAdYChQTPA9AD2APXA+EC4QPgA+kChQTTA9QDggODA10EXgRdBIMDKQVHBUgFKQVIBVwEawVIBWoFRwVqBUgFawVbBEgFWwRcBEgFWQRtBW4FlAVtBWwFlAWVBW0FbgVtBZUF2wUGBtwFaQWRBWoFkgVqBZEFuQWRBbgFuQWSBZEFugW5BeIFXgQNBSgFRQVGBScFRgUoBScFRQUnBSYFDAUmBScFDAUnBQ0FKAUNBScFlgWXBW8FcAVvBZcFcgVxBZkFcAVxBUkFVwRwBVYEcAVJBVYEVwRWBHwDfANWBHsDVQRWBEkFegNWBFUEegN7A1YEJgEnAXICWQR/A1oEWQRaBG0FWwRsBVoEbAVtBVoEcgJzAn8DcgInAXMCKAFzAicBKQFzAigBKQF0AnMCGAZIBEkEFwYYBkkEFwZJBOwFTQMxBEwDUQdQB34HfQd+B1AHIwVCBSQFIwUkBQkFZAVCBUEFQAVjBUEFZAVBBWMFIwVBBUIFQAVBBSIFIwUiBUEFigWyBYsFtAWNBYwFZQWMBY0FZQVkBYwFZAWLBYwF1gTtBNcEYgVhBYkFtwW4BZAFtwWQBY8FuAWRBZAFaQWQBZEFaQVoBZAFaAWPBZAFtwXfBeAFtwW2Bd8FtgXeBd8FjAONA2cEjAOBAoICOAGCAoECxgTZBNoExQTYBNkExQTEBNgE1wTYBMQEDAULBSYFJQUmBQsFYQRgBIcDYQTyBPMEYQTzBGAEDAVgBPMEDAXzBAsF8gQLBfMEYASGA4cDQAUiBSEFBwUhBSIF8QTaBPAE2QTwBNoE8QTwBAkFCAUJBfAEJQVDBUQFJQUkBUMFQgVDBSQFZgVEBUMFZQVmBUMFZQVDBUIFoAehB3MHoAfPB6EHRQdEB3IHRQcYB0QHFwdEBxgHoAfOB88HoAefB84H+QcoCPoHmwecB24HbwduB5wHQAdBBxQH6gYWB+sGFwfrBhYH6gbrBr8GwAa/BusGkwaSBr8GkQa9Br4GkQa+BpIGvwaSBr4G6ga/Br4GvQaQBrwG5wa8BrsGLQYsBlwGLQZcBl0GWwZcBiwGWwaNBlwGjQaOBlwGXQZcBo4GXgYuBl0GLQZdBi4G/wUtBgAGLQYuBgAGAQYABi4GhwWGBa4FrQWuBYYF2wUFBgYGMAZfBmAGMAZgBjEGkQZgBl8GkQaSBmAGiga2BrcG4ga3BrYGOgc5B2cHOgcNBzkHOAc5BwwHDQcMBzkH4wcSCOQHEwjkBxIIrQbYBtkGAgcDB9cG2AbXBgMHAgcvBwMHMAcDBy8HpQjSCKYIpwh5CKYIpQimCHgIeQh4CKYITghNCHoIeQh6CE0Ipwh6CHkIpwioCHoI1AjVCKgIAQnWCNUIZgg6CDkI3gfdBwwICwgMCN0HCwg5CAwIOggMCDkItAAMArMAtAANAgwCZwiUCJUIoQD8AaAAIQP8Af0BoQD9AfwBIQMgA/sBIQP7AfwBoAD8AfsBnwCgAPsBnwD7AfoBIAP6AfsBmgCbAPcBmwD4AfcB3gewB90HrwfdB7AHrwcLBAwEDQTdBwwErwcMBN0HDQQMBCAD+QH6AR8DIAMfA/oBIAMMBB8DCwQfAwwEGQQYBDADLwMwAxgEtAC1AA0CNAMTAhQCvAAUAhMCZAo2CmMKDAoLCjYK5QnkCRAK5AkPChAK5Qm6CbkJYglhCYwJYgmMCY0JYgo1CjQKYgpjCjUKNgo1CmMKCgo0CjUKCgo1CgsKNgoLCjUKhgmFCbAJrwmwCYUJhgmwCbEJrwnbCbAJMwoJCggKMgozCggKMgoICgcK3QkICgkKSgL5AEsCSgJLAmAD+gBLAvkATAJLAvoATAJgA0sCSAL2APcA+ABJAvcA7wBCAu4AQQJCAlkDQQLuAEICPgRbAz8E4wA3AjYCNgQlB1IHUQdSByUH3gDfADMCTQNMAzMC4AA0At8ANQI0AuAATQMzAjQC3wA0AjMCFwYWBkQGFQYWBusFFwbsBRYG7AXrBRYGPgSjBj0EPQSjBnYGPgQ/BKMGSAJeA10DXwNeA0kCSAL3AF4DSQJeA/cA9QBHAvQASAJdA0cC9QD2AEcCSAJHAvYAPwRcA10DPwRbA1wDZANRAmUDZANQAlECAQFSAlECZQNRAlICUwJmA1ICZQNSAmYDUwIDAQQBUwIEAVQCUwJUAmYDZwNmA1QCBQFnA1QCBQFUAgQB/gD/AE8CYwNPAv8AYwNiA08C/gBPAk4CTgJPAmIDQgRiA0MEYwNDBGIDRARDBGQDYwNkA0ME/wAAAVACAQFRAgABUAIAAVECYwIWAXMDFgFkAnMDbANtA0sEbgNMBG0DbQNMBEsEwgVLBJoFcgWZBZoFcgWaBXMFcwWaBUwESwRMBJoFcgVzBUsFTAVLBXMFagJrAngDeQNUBHgDeQN4A2sCWAIJAQoBbANbAm0DEgFgAhEBcANgAnEDEAERAV8CcANvA18CcANfAmACEQFgAl8CBgFoA1UCZwNVAmgDBgFVAgUBBQFVAmcDBwFXAlYCVwJoA1YCBgEHAVYCBgFWAmgDVwJpA2gDWAJpA1cCRwRpA0gERwRoA2kDsgTCBLMEwwSzBMIEsgSlBKQEsgSzBKUEpgSlBLMEnQSkBKUEnQSlBHkEpgR5BKUEkQNrBGoEjgOFAo8DjgRqBIoEiwRwBIoEiwSKBGsEagRrBIoEdASXBJAEgAR/BKoDxgRjBLcExgTaBGMEdwSiA6MDdwR2BKIDdAR1BJcEngR1BHYEqQS3BGUEvQPAAsECgwHBAsACvgKBAb8CFACBARMAgwEWABcAwgLBAoQBGACEARcAgwGEAcECgwEXAIQBvAJ+Ab0CEQB+ARAAeAB5ANkBWgC/Ab4BWwC/AVoAWwDAAb8BwAHxAr8B8AK+AfECvgG/AfECXAcvBy4HAgcuBy8HlADxAZMAlwDzAZYAgwdWB1UHggdUB4EHrwewB4EHggeBB7AHigDpARIDigaJBrYGJgZVBlYGEgfmBhEH5QYRB+YGagdrBz0HageYB2sHDwc7BzwHagc9BzwHagc8B2kHOwdpBzwHjQaMBrkGWwaMBo0GuAaMBosGuAa5BowGWwZaBowGiwaMBloG5Qa5BuQGDwfkBuMGuAbjBuQGuAbkBrkG5Qa6BrkGuwa6BuYG5QbmBroGjQa5BroGuwaOBroGjQa6Bo4GGwU6BRwFXgWGBV8FYAU9BV8FhwVgBV8FhwVfBYYFXAWEBV0FXAVdBToFqwWsBYQFqwXUBawFqwWEBYMFqwWDBaoFggWqBYMFXAWDBYQFXAVbBYMFggWDBVsFrQWGBYUFrQWFBawFhAWsBYUFXgWFBYYFXgVdBYUFhAWFBV0FggVbBVoFOAVaBVsFOAU3BVoF0wX9Bf4F/wXUBf4F0wX+BdQFKwb+Bf0F/wX+BSwGKwYsBv4FfgV9BaUFpAWlBX0F1QTUBOsE1QTBBNQEwQTABNQE0wTUBMAE6ATpBNIE0wTSBOkEdwR4BKcEeASmBKcExwKKAcgCHgCLAYoByAKKAYsBGACFAYQBwgKEAYUBvwPCAsMCwgKFAcMCvwPDAsADwAPDAsQCHgCKAR0AiQEcAB0AiQEdAMcCxwIdAIoBiAHFAocBxQLEAocBxAO/BMMDxAPFA78ExQO+BL8EowSwBMUDxQOwBL4EhgCHAOUBCQMKA/oD+wP6AwoDegDaAXkA7wUcBh0GTAYdBhwGTAZNBh0GgQCCAOEBggAMA+EBxAWbBcMF7QXDBf0D7QXuBcMFxAXDBe4F+wP8A5sF/QP8AwwD/QPDBfwDmwX8A8MFhADkAQ4DhACFAOQBDgPkAQ8DhQDlAeQB5QEPA+QBhAAOA+MBDgMNA+MBhADjAYMAgwDjAQ0DIQFsAiABbAJrAiABRgGNAkUBiwKUA5MDkwOUA20ERwFIAY8CmAOZA28EmgNvBJkDiwRtBG4EiwRuBG8ElwNuBJYDbQSWA24EmANuBJcDmANvBG4EZwFoAasCrwOuA64CrQOsAq4DaQGsAmgBrQOrAqwCqwJoAawCsAOvA68CbwGxAm4BCgALAHkBDAB6AQsAegF5AQsAtwK2AncBCQB3AQgAtwJ3AXgBCQB4AXcBBwAIAHYBtgJ1AXYBBwB2AXUBtgJ2AXcBCAB3AXYBdAG0AnMBdAG1ArQCswO0ArUCswK0ArMDswJyAbQCcgFzAbQCJACPASMAygLLAscDyAPHA8sCzALLAo8BzALIA8sCowTGA8cDowTFA8YDxQPIAsYD3QPlAuYC1gPgAtcD4QLXA+ACrQTbA9wD3QPcA+UC2APiAtkD4wLZA+IC4QKtAeICNgA3AKABOACgATcAWgC+AVkAWABZAL0BvgG9AVkAOAChAaAB2AKgAaEBOAA5AKEBugFUAFUAVgC7AVUAugFVALsBPACkATsAPQCkATwA7gLtAroBNgCfATUANQCfAZ4BNgCgAZ8B2AKfAaAB0APWAtcC2ALXAp8BngHXAtYCngGfAdcC0APPA9UC0APVAtYCmwGcAdUCnAHWAtUChQTOA88D0wLPA84D0wLOA9ICzQPSAs4D1gPXA4wE2AOMBNcD4QPpAuoC4QPqAusC3gOrBN0DuAS5BKsE1APeAtUDzQPOA4YEhQSGBM4DhQTUA4YE1APVA4YE2gKkAdsC1APTA9wC0wPbAtwC2gLbAtID0wPSA9sCIwFuAiIBegNuAnsDegNtAm4CbQIiAW4CfQNxAn4DJgFyAnECcgJ+A3ECfQN8A3ACfQNwAnECfAN7A28CfANvAnACJAFwAm8CIwEkAW8CIwFvAm4CewNuAm8CggN2AiwBLAF2AisBXgSDA4QDggMsAXcCggN3AoMDLAEtAXcCgwN3Ai0BQQFCAYoCiwKTA0IBkwOKAkIBLgF4Ai0BgwMtAXgCLgGEA3gCgwN4AoQDWwRaBIADfwOAA1oEWwSAA1wEfwNzAoADdAKAA3MCNAYHBgYG3AUGBgcG3QUHBggG3QXcBQcGugXiBeMFuQXhBeIF4AXhBbgFuQW4BeEFNAZjBmQGlQZkBmMGXgRfBA0FXgSEA18EDAVfBGAEDAUNBV8E2gDbADACTANLAzIC3gAyAt0A3gAzAjICTAMyAjMCTAMwBEsDTAMxBDAEogd0B6EHcwehB3QHfQdQB08HIwdPB1AHIAdNByEHTgchB00HwgWaBcEFmQXBBZoFFQbrBeoFwgXqBesFwgXBBeoF6QXqBcEFIwdQByQHUQclByQHUQckB1AHnwaeBssG9gb3BssGiwWyBbMFtAWMBbMFiwWzBYwF2wWzBbIFtAWzBdwF2wXcBbMFBAXsBOsE1QTrBOwE1gTVBOwE1gTsBO0EBwUGBSEFIAUhBQYFQAUhBT8FIAU/BSEFQAU/BWIFYgU/BWEFYAU+BT0FYAVhBT4FYQU/BT4FIAU+BT8FHwU+BSAFHwU9BT4FOAGBAjcBgAI3AYECfgI0ATUBkAOHApEDjAOCAoMCjAODAo0D1wTtBO4E1wTuBNgEBwXuBAYF7QQGBe4EJQULBQoFJQUKBSQFCQUkBQoF8gQKBQsF8QQKBfIE8QQJBQoFBwUIBe8ECAXwBO8EBwXvBO4E2ATuBO8E2QTYBO8E2QTvBPAE+wcqCPwH+wf8B84HzwfOB/wHMggECAMI1AelB9MHpAfTB6UHfQd8B6oHfQdPB3wHTgd8B08HrAerB9oHrAd+B6sH2gerB9kHqgfZB6sHfQerB34HfQeqB6sHcgdEB3EHcAeeB3EHcgdxB58HnwdxB54HnweeB80HnwfNB84H+wfOB80H+wfNB/oHlQfEB5YHxQeWB8QHbAc/Bz4HbAc+B2sHPQdrBz4HEgc+Bz8HEgcRBz4HPQc+BxEHbAdtBz8HmwduB20HQAdtB24HQAc/B20HxQeXB5YHageXB5gHagdpB5cHlgeXB2kHAQkCCdYI2QgECQUJ2QjYCAQJAwkECdgI1gipCNUIqAjVCKkIywedB5wHcAedB54HcAdvB50HbwecB50HmwdtB5oHbAeaB20H6ga+BukGvQbpBr4G5wYSBxMHEgc/BxMHQAcTBz8HQAcUBxMHcAdCB28HbwdCB0EHFwcYB+wGFwfsBusG7QbsBhgHwQbsBu0GwQbABuwGwAbrBuwGkAaPBrwGXgaPBpAGuwa8Bo8GuwaPBo4GXgZdBo8GXQaOBo8GAQYuBi8GMAYvBl8GXgZfBi8GXgYvBi4GrQWsBdUF1AXVBawF/wXVBdQF/wUABtUFiQVhBYgFhwWIBWAFYAWIBWEFkwZhBpIGkgZhBmAGMgYxBmEGMQZgBmEGGwI5AxoCKARBA0IDJAJBA0ADIgLLAMwAPglqCWsJwQnACewJ6wnsCcAJ6wkXCuwJGArsCRcKSAMtAi4C1wDYAC0CLgLYANkALgItAtgAKQLSANMA0ADTANIAKQLTANQAOgdoBzsHOwdoB2kHOgdnB2gHlQdoB2cHlQeWB2gHlgdpB2gHpQjRCNIIpQikCNEIEwgSCEAI7QccCO4HdQhJCEgIdQhICHQIRwh0CEgIZAc3BzYHNQdjBzYHZAc2B2MHCgc2BzcHOAc3B2UHZAdlBzcHZAeSB2UHkwdlB5IHwAfuB8EHwAfBB5IHkweSB8EHNQdiB2MHsgbdBt4GNQc2BwkHCgcJBzYHCgfeBgkH3QYJB94GrQaBBoAGUAZPBoEGgAaBBk8G3AbbBgcHBwfbBgYHrQaABqwGfwasBoAGrQasBtgG2AasBtcGuQeKB7gHMAcEBwMH2AYDBwQHBQfZBgQH2AYEB9kGrwmFCYQJWgmECYUJrwnaCdsJBQraCdkJ0gjRCP0I0gjTCKYIpwjTCNQIpwimCNMIeQhMCHgIeQhNCEwIHghMCB8ITQgfCEwIZgiTCJQIZggRBJMIZgg5CBAEZggQBBEEJQMRBBAEJQMQBCQDJQMBAgICLwMYBC4DLwMuAw0CDQIuAwwCswAMArIADAILArIAZwiVCGgIlAjBCJUImgD2AZkAmgD3AfYBHQP2AfcBCwQeAx8D+AH5AR4D+QEfAx4D4AeyB98H4AffBw4I3gexB7AH3gffB7EHsgexB98HggewB7EHgweCB7EHgwexB7IHOggNCAwI3gcMCA0I3gcNCN8HDgjfBw0IGQQwAzEDLwMNAg4CDQK1AA4CvAATArsASAo1AxYCvgAWAjUDvgA1AxUCNAMVAjUDNAM1Ax0ESwkeCUoJHQlKCR4JCgreCQkK3QkJCt4JOQoOCjgKOQoPCg4K4gkOCuMJ5AnjCQ8KDwrjCQ4KXgowCl0KBQowCgYKBwrbCQYKBQoGCtoJ2wnaCQYKXgoxCjAKXgpfCjEKMgoxCl8KMAoxCgYKMgoHCjEKBwoGCjEKWwouCloKWwovCi4KBQovCjAKsAnbCdwJ3QmxCdwJsAncCbEJBwrcCdsJ3QncCQgKBwoICtwJPgRaA1sDPgRZA1oDWQNCAloD7wBaA0ICNgQ1BFIDNgRSBzUEUQNSAzUEPQRYA1kDPQQ8BFgDQQJZA1gDQQJYA0ACNgRSA1MDNgQ3BCUHNgRTAzcEVAM3BFMDVQNUAz0CFQZDBhYGRAYWBkMGPwRdA0AEXQNeA0AEPwRABKMGQQSjBkAEXwNBBEAEXwNABF4D8wD0AEYCXQNcA0YC9ABHAkYCXQNGAkcC8wBFAvIA8wBGAkUCXANFAkYCWwNEAlwD8QBEAvAAXANEAkUC8QDyAEQC8gBFAkQCRwRGBGcDZwNGBGYDRQRGBBgGRQRlA0YEZQNmA0YEGAZGBEgERwRIBEYEUwJSAgIBUwICAQMBAQECAVICdgajBncGRAR2BncGRAR3BkMEQgRDBHcGQgR3BkEEQQR3BqMGZgJ0A2UCZAJ0A3MDFwFlAnQDFwF0A2QCYwJzA3IDcANxA08EbgNvA00EbgNNBEwETAVzBU0EcwVMBE0EbANLBEoE7AVJBEoE7AVKBOsFwgXrBUoEwgVKBEsEcgVLBUoFcgVKBXEFSQVxBUoFVARKBUsFVQRJBUoFVQRKBVQEWAIKAVkCcQNgAmECcQNhAnIDEgETAWECEgFhAmACFAFhAhMBEAFfAl4CbwNeAl8CDwEQAV4CpAOhAqUDwwTEBLQEwwS0BLMEpgSzBLQEpgS0BKcEfASnA30EkQOSA2sEkwOSA4oCQQGKApIDjgOPA2kEjgSQBGkEjgRpBGoEkANqBGkEkANpBI8DkAOPA4YCkAOGAocCPQE+AYYCPgGHAoYCjgSKBHIEgASrA6wDgASqA6sD2gTbBGME8QTyBNsE8QTbBNoEdgShA6IDdgR1BKEDogOhA58CngSfBHUElwR1BJ8EqQSfBJ4EZwSfBGYEZwSXBJ8EqQRlBJ8EZgSfBGUEjANmBIsDZgRlBIsDjAOLA4ECgAKBAosDtwRjBGQEtwRkBGUEvQO8A8ACvwLAArwDuwO/ArwDvQOcBLwDuwO8A5YEnASWBLwDFAAVAIEBvgKAAYEBEwCBAYABEwCAARIAvgK9An8BvgJ/AYABEgCAAX8BEQASAH8BEQB/AX4BvQJ+AX8BDQAOAHsBvAK7An0BEAB9AQ8AvAJ9AX4BEAB+AX0B4QOZBOAD3wPgA5kEBQP2AwQDXwBgAMMB9ALzAsMBwAFcAPICwAHyAvECkACRAO4BGQZIBkkGGQZJBhoGKgcrB/4GLAdaBy0H0wb+Bv8GLAf/BisH/gYrB/8GAgfXBtYGlACVAPIBlADyAfEBGgPyAfMBlgDyAZUAlgDzAfIBHQMeAwoECwQKBB4DrwcKBAsErweBBwoEVAdTB4EHVAcmB1MHCQQKBFMHgQdTBwoE6QETAxIDiwATA+kBiwDqARMDiAaHBrQGiAZWBocGVQaHBlYG0gX8Bf0F0gXRBfwFKgb9BfwFPQcRBxAHPQcQBzwHDwc8BxAHDwcQB+QG5QYQBxEH5QbkBhAHOAUaBRkFOAUZBTcFNAVWBVcFfgVWBX0FfgVXBVYFuATIBLkE6AQABQEF6AQBBekEGwUBBQAFGwUcBQEFqQSoBLYEqQSeBKgEdwSoBJ4EdwSnBKgEGgCHAYYBGQCGAYUBhQGGAcMCxALDAoYBxAKGAYcBGgAbAIcBiAEbABwAiAGHARsA+wTjBOIE5wTQBOYE+wTiBPoE+wT6BBUF+QT6BOEE4gThBPoEowSiBLAEoQSiBJoEowSbBKIEmwSaBKIEiAAQA+YBiADmAYcAEAPlAeYB5QGHAOYBiACJAOcBEQPnAYkAiADnARADEAPnAREDigASA+gBigDoAYkAEQPoARIDEQOJAOgBfAB9AN0BfgDdAX0ACQPeAQoDCQPdAd4BfgDeAd0B+wMKAwsDDAMLA+EB+wMLA/wDDAP8AwsDfgB/AN4BnAXFBZ0FnAWdBXUFTQV1BU4FTQV0BXUFTQX6A3QFnAV1BXQFnAV0BZsF+wObBXQF+wN0BfoDBQP3A/YDIAbzBfIFyQXzBfQFIAbyBR8GIAYfBk8GTgZPBh8GywXKBfUFyQX0BcoF9AX1BcoFzAWkBaMFzAWjBcsFawIfASABagIeAR8BagIfAWsCiwJCAUMBjgKVA40CjQKVA5QDbQSUA5UDbQSVA5YDjgKPApUDjwKWA5UDSQGQAkgBlwOWA5ACjwKQApYDjwJIAZACTwFQAZUCaQFqAa0CaQGtAqwCrgOsAq0CawGtAmoBawGuAq0CrgOtAq4CsAOvArACbQGwAq8CbQFuAbACsAOwArECsQKwAm4BrwOuAmwBrwNsAa8CawFsAa4CbQGvAmwBmwOaA5YCmwOWAlEBUQGWAlABmgOVApYCUAGWApUC0wIuAJkBmwEwADEAmwGaATAAygLHA8kCxwPGA8kCyALJAsYD5gLlArAB2wPkAtwD5QLcA+QC5gKwAbEB5wLmArEB4APoAukC3wPnAugC3wPoAuADTgDpArQB6QLoArQB1gPfAuAC1gPVA98C1QPeAt8C4wLaA9kDmgTZA9oD4wLkAtoD2wPaA+QCoQTaA9sDoQSaBNoD4wLiAq4B4gKtAa4B2gKjAaQBOwCkAaMBOgCjAdoCOgA7AKMB7AK5Ae0CUwBUALkBugG5AVQAugHtArkB7ALrArgBUwC4AVIAUgC4AbcB6wK3AbgBUwC5AbgB7AK4AbkB9ALoA/MC9AL1AugDmwHUApoBmwHVAtQCzwPUAtUC0wLUAs8D0wKZAdQCmgHUApkB0wKYAS4A0wLSApgBzQPRAtIC0gLRApcBywPMA4wEzQPMA9EC0ALRAswDywPPAswD0ALMA88CmgSVBNkDmwTIA5UEmwSVBJoEywOPBMoDywOMBI8E2AOPBIwE2APZA48E2QOVBI8E3gOqBKsEuASrBKoErQSsBLoE3QOrBKwEugSsBLkEqwS5BKwErQTcA6wE3QOsBNwD1APdAt4C1APcAt0CzQOGBIgE1gOMBIgE1gOIBNUD1QOIBIYEzQOIBMwDjATMA4gEPQClAaQBpAGlAdsC2wKlAdwC2gLSA9kC2gLZAqIB2AKhAdkC2ALZAtIDOQCiAdkCOQDZAqEBhQTRA9MD0wPRA9IDhQTQA9ED2ALSA9ED0APXAtED2ALRA9cCJAElAXACJgFxAiUBcQJwAiUBggNcBIEDggOBA3YCXASAA4EDdAKBA4ADLwF5Ai4BLgF5AoQDNAYzBmMGNAYGBjMGMgYzBgUGBgYFBjMGlQZjBpQGwQaVBpQGwQaUBsAGkwbABpQGugXjBbsFugW7BZMFlAW7BbwFlAWTBbsF4gUNBuMF4AXfBQoGNAZkBjUGCAYHBjUGNAY1BgcGOgY5BmkGnAbIBskG9AbJBsgGwQbtBsIGwQbCBpUGZwaYBpkG3ADdADEC3QAyAjECSwMxAjICSwMwAjEC3AAxAtsA2wAxAjACSwMwBC8EMQQyBK4HTQMyBDEErAd/B34HUQd+B38HUQd/B1IHMQSuB9wHRwcaB0YHRwdGB3QHRQdzB0YHcwd0B0YHRQcZBxgHRQdGBxkHGgcZB0YH7QYYBxkHRwcbBxoH9gb1BiEH9Ab1BskGIAf1BvQGIAchB/UG9gYhByIHIwf3BiIH9gYiB/cGTgciByEHIwciB08HTgdPByIHeQdMB0sHIAdMB00HlwW/BZgFmQVxBZgFcAWXBZgFcAWYBXEF6QXBBcAFvwXABZgFmQXABcEFmQWYBcAF6QUTBhQGFQbqBRQG6QUUBuoFngZsBp0GnAbJBp0GnAadBmsGbAZrBp0GnwZtBp4GngZtBmwGIAUGBQUFHwUFBQQFHwUgBQUF7QQFBQYFBAUFBewE7QTsBAUFgAI2ATcBkQOHAogCkQOIApIDjgONA4QCjQODAoQCMgF7AjEBQAGIAj8BPgE/AYcChwI/AYgClAmTCb4JvQm+CZMJMggzCAQIBgjZB9gHqgfYB9kHpAfSB9MHSQd2B3cHpAelB3cHpAd3B3YHpAd2B6MHpAejB9IHRwd0B3UHogd1B3QHogejB3UHdgd1B6MHTgdNB3sHTgd7B3wHPglrCT8JBggHCNkH2gfZBwcIBgg1CAcINggHCDUIYghjCDUINgg1CGMIYAlhCTQJAwkCCS8JTgggCE0ITgghCCAITQggCB8I8QcfCCAI1giqCKkIIghPCFAITghPCCEIIgghCE8IJAhSCCUIUwglCFIIJAglCPYH9wf2ByUI+QfLB/gHmwfKB5wHywecB8oHywfKB/gH9wf4B8oHJAhRCFIIfQhRCFAI2QisCNgI2QitCKwIywfMB50H+QfMB8sHngfMB80HngedB8wH+Qf6B8wH+gfNB8wHbAeZB5oHbAdrB5kHmAeZB2sHyAeaB5kHIggjCPQHIghQCCMIJAgjCFEIUAhRCCMImAfHB5kHyAeZB8cHIgjzByEIIgj0B/MHFAcVB+kGQQcVBxQH6gYVBxYH6gbpBhUHQQdCBxUHFgcVB0IHvQboBukG5wboBrwGvQa8BugGFAfpBugG5wYTB+gGFAfoBhMHFwcWB0MHFgdCB0MHFwdDB0QHRAdDB3EHcAdxB0MHcAdDB0IHrQXWBa4FrQXVBdYFAQbWBQAGAAbWBdUFkwZiBmEGkwaUBmIGYwZiBpQGMgZhBmIGMgZiBjMGYwYzBmIGQApuCm8K6gm+CekJvQnpCb4J6gnpCRUKFAoVCukJ5QnmCboJuwm6CeYJPAoSChEKPAoRCjsKEAo7ChEKEgrmCREK5QkQChEK5QkRCuYJvQnoCekJFArpCegJGwI6AzkDIgQ6AzsDxgAdAsUAIgQ7AzwDIgIhAssAIgI+AyEC0ADPAMwAJAJAAyMCIgLMACMClAmVCWoJawlqCZUJRQpzCnQKwQnsCe0JGArtCewJ7wnuCRoK0ADSANEAUQl8CVIJ7gccCB0IBQcEBzEHMAcxBwQH7QfAB78H7Qe/B+wHRwhICBoIRwhzCHQIRwhGCHMIOAdlB2YHOAdmBzkHZwc5B2YHkwdmB2UHjweQB2IHYwdiB5AHkwfBB8IHjwdiB2EH3AYIB90G3QYIBwkH3AYHBwgHNQcJBwgHrQauBoEGrQbZBq4GBgfbBtoGBQcGB9oGBQfaBtkGrwbaBtsGrwauBtoG2QbaBq4GVQaGBocGIAZQBiEGIAYhBvMF9AXzBSEGUAaBBoIGrwaCBq4GgQauBoIGVwpYCisKWQosClgKKwpYCiwKAgrWCQEKAgoBCiwKKwosCgEKBQrZCQQKBQoECi8KLgovCgQKrwmECa4JrwmuCdoJ2gmuCdkJAQnVCAAJ1AgACdUIAQkACS0JLAktCQAJWglZCYQJWgktCVkJLAlZCS0JVworCioKoAifCMwIJAMQBA8EOQgPBBAECwgOBA8ECwgPBDkIJQMkAwACJQMAAgECpgABAgACpgAAAqUApQAAAv8BJAP/AQACrACrAKkArAAFAqsAEQQSBJMIEwSTCBIEEwQSBCgDJwMoAxIEBQIoAwQCJwMEAigDJQMmAxEEJQMCAiYDEQQmAxIEJwMSBCYDbQhACGwIbQhsCJoI8AgcCR0J8AjvCBwJGAQXBC4DGgkZCUYJlQiWCGgIlwiWCMMIZwg7CDoIZwhoCDsIOgg7CA0IDggNCDsI7AjtCMEIGgntCBkJ7AgZCe0IEwTACJMI7AjBCMAIlAiTCMAIlAjACMEI4AezB7IH4AfhB7MHtAezB+EHGQRxCUYJLwMPAjADLwMOAg8CSwkfCR4J8AgdCfEIHQkeCfEI8AjxCMUIEwK6ALsASApJCjUDGglGCUcJRglxCUcJcglHCXEJoAmfCcsJnQlzCXIJSwl2CUwJSwlMCR8JIAkfCUwJoAmhCXYJ0QmmCaUJCgoLCt8JCgrfCd4JswneCd8JswmyCd4JswmICbIJ3QmyCbEJ3QneCbIJBwkzCTQJYAkzCV8JYAk0CTMJYAmLCWEJjAlhCYsJtQmLCYoJYAlfCYoJYAmKCYsJaAppCjsKPAppCmoKPAo7CmkKaAo7CjoKaAo6CmcKOQpnCjoKOQo6Cg8KDwo6ChAKEAo6CjsKOAoOCg0KOAoNCjcKDAo3Cg0K4gkNCg4KDAoNCuEJ4gnhCQ0KjAm3CY0J4gnjCbcJWwpcCi8KMApcCl0KMAovClwKBQkECTEJWwNaA0MC8ABEAkMCWwNDAkQC7wDwAEMC7wBDAloD5QDmADkCUQM4AjkC5QA5AjgCUQM5AlID5wA6AuYAUgM5AjoC5gA6AjkC5QA4AuQA4wDkADcCNwLkADgCUQM1BDQEUgc0BDUEPQR2BnUGPQR1BjwEPAR1BnQGcgZzBkMGRAZzBnQGRAZDBnMGQALsAO0AQQJAAu0AQQLtAO4AQAI/AuwA5wDoADsCUgM7AlMD5wA7AjoCUgM6AjsC7AA/AusAVAM8Aj0C6AA8AjsCVANTAzwCUwM7AjwCFAEVAWICFAFiAmECcgNhAmICFQFjAmICYwJyA2ICTAVOBE8ETAVNBE4EbwNOBE0EcANOBG8DcANPBE4EDAENAVsCDwFdAg4BbgNdAm8DDwFeAl0CbwNdAl4CWAJqA2kDWAJZAmoDSARpA2oDSARqA0kEbANKBGsDSQRrA0oESQRqA2sDWQJrA2oDkwNtBGwEkwNsBJIDiwRsBG0EiwRrBGwEawSSA2wEjgNpBGgEkARoBGkEZwSNA2gEjgNoBI0DZwRoBJcEkASXBGgEnANyBHEEigRxBHIEcARxBIoEmwNxBHAEmwOcA3EEfgI1AX8CfgJ/AokDNQE2AX8CgAJ/AjYBYQRiBPIE8gRiBNsEYwRiBIkDYwTbBGIEowOiA6ACogOfAqACXAGhAqACpAOjA6ACpAOgAqECdQSgA6EDdASgA3UEngKgA50CngKhA6ADdASfA6ADgAKKA38CiQN/AooDgAKLA4oDYwSJA4oDYwSKA2QEZQSKA4sDZQRkBIoDvwKBAYIBgQEVAIIBvwKCAcACgwHAAoIBgwGCARYAFgCCARUAewEOAHwBugJ8AbsCugJ7AXwBDwB8AQ4AuwJ8AX0BDwB9AXwBYgBjAMYBZADGAWMA9ALEAfUC9ALDAcQBYADEAcMBXgBfAMIBXwDDAcIB8wLCAcMBXgDCAV0A8wLyAsEBXQDCAcEB8wLBAcIBXQDBAVwAXADBAfICjwDtAewB7AHtARUDkADtAY8AkADuAe0BBAQVAxYD7gEXAxYD7gEWA+0BFQPtARYDKgf9BikHKgf+Bv0GSAZ6BkkGewZJBnoGGwYaBkoGGgZJBkoGewZKBkkGewZ8BkoG1QbWBqoGewaoBnwGKgcpB1cHKQdWB1cHKgdYBysHKgdXB1gHWgeHB4gHXAeJB4oHigeJB7gHuAeJB7cHiAe3B4kHXAcuB1sHLgctB1sHWgdbBy0HWgeIB1sHXAdbB4kHiAeJB1sH0wb/BtQG0wbUBqgG1QbUBgAH/wYAB9QGLActBwAHLAcAB/8GJgcHBAgEJgcIBFMHCQRTBwgECQQIBBsDGgMIBAcEGgMbAwgEEQMSAwEEAAQBBEcGAAQRAwEE6wEUA+oB6gEUAxMD6wHsARQD7AEVAxQDDAfgBgsHCgc3BwsHOAcMBwsHOAcLBzcHtAbfBuAG4AbfBgsHCgffBt4GCgcLB98GtAbgBrUGiAa0BrUGiAa1BokGtgaJBrUG4ga2BuEG4gbhBg0Htga1BuEG4AbhBrUGDQfhBgwHDAfhBuAGWQYqBikGKgb8BSkG+AXOBc0FpQXNBc4FzAXNBaQFpAXNBaUF0wTpBOoE0wTqBNQE6wTUBOoEHwUEBR4FHwUeBT0FXgU7BV0FOgVdBTsFOgU7BRwFHAU7BR0FggWpBaoF0gWqBakF0gWpBdEFggVaBYEFggWBBakF0QWpBagFgAWoBYEFqQWBBagFfgWlBaYFzwWmBc4FpQXOBaYFewV8BVQFpAV9BXwFpAV8BaMFewWjBXwFewVUBVMFMgVUBVUFVAV8BVUFfQVWBVUFfQVVBXwFugTJBMoEugS5BMkEuQTIBMkENAUVBTMFNAUzBVYFMgVVBTMFVgUzBVUFMgUzBRQFFQUUBTMF+QQUBfoEFQX6BBQFpwS0BLUEpwS1BKgEtgSoBLUExQS2BLUExQS1BMQExAS1BLQE+wT8BOME/QT8BBcF0ATPBOYEwwPPBNAEwwO/BM8ENgUXBTUFNgU1BVgFNAVXBTUFVwVYBTUF+wQVBRYF+wQWBfwEFwX8BBYFNAUWBRUFNAU1BRYFFwUWBTUF/QQXBRgF/QQYBf4EGQX+BBgFNgUYBRcFNgU3BRgFNwUZBRgFzQTMBOME4gTjBMwErQS6BLsEugTKBLsEoQSvBKIEsASiBK8EgQDhAeAB4QELA+ABdwWeBZ8FdQV2BU4FdwV2BZ4FdQWdBXYFnQWeBXYFLAX3AysFTQVOBSsFLAUrBU4F9wP4AysFTQUrBfgDyQXIBfMF8gXzBcgF8gXxBR8GzAXLBfYFywX1BfYFjQKMAkUBjQKUA4wCiwKMApQDiwJDAYwCSQFKAZACTwGVApQCmgOZA5QCmgOUApUCnANSAZgCUwGYAlIBmwNRAZcCUQFSAZcCmwOXApwDnAOXAlIBmgGZAS8AmgEvADAALgAvAJkBjwEiACMA5QKvAbAB5QLkAq8BSQCwAa8B4wKvAeQC4wKuAa8BSwCxAUoASQBKALABsAFKALEB4QKsAa0BrQGsAUYARQBGAKwB4QLgAqwBRQCsAasB4AKrAawBRQCrAUQATgC0AU0A6AJNALQBSwBMALIB5wKxAbIBSwCyAbEB3gKpAd8CQQBCAKkB3wKpAaoBQwBEAKoBqwGqAUQA4ALfAqoB4AKqAasBQwCqAUIAQgCqAakB7ALtAuMD4QOYBJkE4QOUBJgEUABRALcBUgC3AVEA6wLqArYB6wK2AbcBUAC3AbYBUAC2AU8A6gJPALYB8ALlA+8C7gLvAuUD0gKXAS0A0gItAJgBlwEsAC0ALgCYAS0AlwHRApYBKwAsAJYBlwGWASwA0AKWAdECKwCWASoA0ALPApQBKACUAc8CygPNAs4CywPKA84CywPOAs8CzALNAskDygPJA80CzALJA8gDyAPJA5UEygOPBMkDlQTJA48EzAKQAZEBzAKRAc0CJQCRAZABJQAmAJEBTgC1AekCTgBPALUB6QK1AeoC6gK1AU8A3wOZBKAE3wOgBN4D3gOgBKoE3gLdAqgBQQCpAagB3gKoAakBQQCoAUAA3QJAAKgB3AKnAd0CPwBAAKcB3QKnAUAA3AKlAaYBPwCnAaYB3AKmAacBKQEqAXQC4gXhBQwG4gUMBg0GOgYNBgwGOgYMBjkGCAYJBt4F3gUJBt8F3wUJBgoGmgabBmkGnAabBsgG7QbuBsIG7QYZB+4GGgfuBhkHlQaWBmQGlQbCBpYGmgZpBmgGmgZoBpkGZwaZBmgGZwZoBjgGOAZoBjkGOQZoBmkGSAMuAkkDSANJAy4ELwQuBEkDNQI2Ak4DTQNOAzIENQJOAzQCTQM0Ak4DrAetB38HrgetB9wHrAfaB9sHrAfbB60H3AetB9sHRwdIBxsHSQdIB3YHRwd1B0gHdgdIB3UHyQb1BsoGyQbKBp0G9gbLBsoG9gbKBvUGngbKBssGngadBsoGpwemB9UHeQemB6cH1AemB6UH1AfVB6YHAwgECNYHAwjWB9UHqAenB9YHpwfVB9YH6QXABegFvwXoBcAF6QXoBRMGlgW+BZcFlwW+Bb8FcgZDBkIGFQZCBkMGFQYUBkIGOgY7Bg0GMgEzAXwChwN8AjMBhwOGA3wCMgF8AnsChgN7AnwChwMzAX0CNAF9AjMBQAGJAogCkgOIAokCQQGJAkABQQGSA4kCjgM7AYUCjgOEAjsBjgmPCWQJjgm5CY8JuQm6CY8JKAgpCPoH+wf6BykI+wcpCCoIlAlqCWkJlAlpCZMJvQmTCZIJMghfCGAIMghgCDMIBAgzCAUIBgjYBwUIqgepB9gHqgd8B6kHqAepB3sHfAd7B6kHeQdLB3gHpQd4B3cHeQd4B6YHpQemB3gHTQdMB3oHTQd6B3sHeQd6B0wHeQenB3oHqAd6B6cHqAd7B3oHKAQnBEEDJgRAAycEQQMnBEADJgRwCSUENghjCGQIkQiQCL4IkQhkCJAIYwiQCGQIhglbCYUJWgmFCVsJ1gjXCKoI1ggCCdcIAwnXCAIJAwnYCNcITgh6CHsITgh7CE8IqAh7CHoIqAipCHsIUwhUCCYIUwgmCCUI9wclCCYI9wcmCPgHyAf1B/YHyAfHB/UH9Af1B8cHJAj2B/UHJAj1ByMI9AcjCPUH+QcnCCgI+Qf4BycI+AcmCCcIVAgnCCYIVAhVCCcIKAgnCFUImweaB8kHmwfJB8oHyAfJB5oHyAf2B8kH9wfJB/YH9wfKB8kHrwiuCNsIUwiACFQIrQiuCIAIfQiqCKsI2AisCKsI2AirCNcIqgjXCKsIxQfyB/MHxQfEB/IH8QfyB8QHIQjzB/IH8QcgCPIHIQjyByAI9AfHB8YH9AfGB/MHxQfzB8YHxQfGB5cHmAeXB8YHmAfGB8cHhwWuBa8FhwWvBYgFMAYxBgMGAQbXBdYF2AWvBdcFrgXWBdcFrgXXBa8F2AUDBtkFcApBCm8KQApvCkEKbgo/Cm0KQAo/Cm4KQAoVCj8KFAo/ChUKPAo9ChIKagprCj0KPApqCj0KvQm8CegJvQmSCbwJEgrnCeYJuwnmCecJuwnnCbwJ6Am8CecJGwIcAjoDxAAcAsMAwwAcAhsCxADFABwCxQAdAhwCOwM6AxwCOwMcAh0CGgI5AzgDeAq/ABcCxgnFCfEJxwA8Ax4COwMeAjwDxgDHAB4CxgAeAh0COwMdAh4CIgQ8AyMExgmbCcUJJQRwCZsJIgI/Az4DPgM/AyUEJgQlBD8DJgQ/A0ADIgIjAj8DQAM/AyMCywAhAsoAPAM9AyME0AAmAs8AQwNCAyYCQgNBAyUCQgMlAiYCzwAmAiUCzgDPACUCJAIlAkEDJALOACUCJAIjAs0AzADNACMCJALNAM4AzgDNAM8AzADPAM0AwAmVCb8J6wnACb8JlAm+Cb8JlAm/CZUJ6gnrCb8J6gm/Cb4JawmVCZYJwQmWCcAJwAmWCZUJcgpDCnEKcgpECkMKcgpzCkQKRQpECnMKRQoaCkQK0gAoAtEAKQIoAtIAdQh0CKIIdQiiCKMIHghLCEwIHggdCEsIeAhMCEsIjweOB70HjwdhB44HjQe8B44HvQeOB7wHuQeLB4oHuQe6B4sHBQcyBwYHBQcxBzIHjwe9B74Hjwe+B5AHvweQB74H7Ae/B74H7AfrBxoI7Ae+B+sHvQfrB74HSAgbCBoISQgcCBsISQgbCEgI7AcaCBsI7QcbCBwI7QfsBxsIbQhBCEAIEwhACEEIEwjlB+QH5AflB7cHuAe3B+UHRggYCEUIoAhyCJ8IoAhzCHIIRghyCHMIRghFCHIIQwhCCG8InwhyCHEIRQhxCHIIwAeSB5EHwAeRB78HvweRB5AHZAeRB5IHZAdjB5EHYweQB5EHkwfCB5QHlQdnB5QHZwdmB5QHkweUB2YHHggfCPAH8QfwBx8IsgazBoYGsgbeBrMGtAaHBrMGhwaGBrMGtAazBt8G3gbfBrMG9AUiBvUF9AUhBiIGUAaCBlEGUAZRBiEGUgYiBlEGIQZRBiIGsgaxBt0G3AbdBrEGsgaGBoUGsgaFBrEGhAaxBoUGrwaDBoIGUgaDBoQGUgZRBoMGggaDBlEGWQpaCi0KWQotCiwKLgotCloKAgosCi0K1AnVCakJ1gnVCQEK1AmpCagJ1gmrCaoJ1gmqCdUJqQnVCaoJfwmpCaoJLgoECgMKAgotCgMKLgoDCi0KhAmDCa4JhAlZCYMJggmBCawJqwmsCYEJJwkoCfsI1AjTCP8I1Aj/CAAJLAkACf8ILAn/CCsJWgkuCS0JWglbCS4JLwkuCVsJAQktCS4JAQkuCQIJAgkuCS8JKQpVClYKVwoqClYKKQpWCioK0Qn8Cf0J1AkACtUJAQrVCQAKKwoBCgAKKwoACioKKQoqCv8JKQr/Cf4JKgoACv8J1An/CQAKUAokCiMKoAnLCcwJzQmhCcwJoAnMCaEJUApRCiQKowCkAP4B/gGkAP8BpQD/AaQA/gH/ASMDIgP+ASMDJAMjA/8BJAMPBCMDIgMjAw4EDgQjAw8EAgKnAKgApgCnAAECAQKnAAICrACtAAYCBwIGAq0ArAAGAgUCBQKqAKsABQIEAqoAqQCrAKoAqQCqAAQCAgKoAAMCAgIDAiYDqQADAqgAJwMmAwMCqQAEAgMCJwMDAgQC4wcRCBII8AjECO8I8AjFCMQI7wjECMMIlwjDCMQImghsCJkInQhvCJwI7wgbCRwJGglHCRsJLgMXBC0DDAItAwsCDAIuAy0DFgQXBEUJRgkZCUUJGARFCRcEGQRFCRgEGQRGCUUJCwKxALIABwIpAwYCEwQoAykDBQIpAygDBQIGAikDFgQYCRUEFgRFCRgJGQkYCUUJ7AgYCRkJ7AgVBBgJFgQVBCsDCQIrAwgCwQjtCMIIlQjBCMIIlQjCCJYIwwiWCMII7AgUBBUE7AjACBQEEwQUBMAIEwQpAxQECQQbAxwDHQMcA/YBHQMKBBwDCQQcAwoElwCYAPQBlwD0AfMBGgPzAfQBGgP0ARsDEAgPCD0I4AcOCA8I4AcPCOEHEAjhBw8IaAg8CDsIPQgPCDwIDgg7CDwIDgg8CA8ItAfhB+IH4wfiBxEIEAjiB+EHEAgRCOIHnQlyCZwJcglxCZwJGQQxAxoExwmcCRoEGQQaBHEJcQkaBJwJEQIyAzEDtQC2AA4CDgK2AA8CEQIxAxACEQIQArgAMAMQAjEDIAn0CPMIIAnzCB8JHgkfCfIIHgnyCPEIHwnzCPIIxwjyCPMIEQK4ALkAHQQ1Ax4ENQNJCh4ESgoeBEkKSgpLCh8KSwlKCXUJSwl1CXYJoAl2CXUJoAl1CZ8JnQmeCXMJnQnJCZ4JHQlJCUoJHQkcCUkJdgl3CUwJdgmhCXcJeAlOCU0JeAlNCXcJTAl3CU0JIAlMCU0JeAmiCaMJeAl3CaIJoQmiCXcJowmiCc4JzQmiCaEJzQnOCaIJ0QnQCfwJ0QmlCdAJBwkGCTMJBwnbCAYJtQmKCbQJswnfCbQJXwmJCYoJswmJCYgJswm0CYkJigmJCbQJjAm2CbcJjAmLCbYJtQm2CYsJ4gm3CbYJ4gm2CeEJtQnhCbYJjgm4CbkJjgmNCbgJjQm3CbgJ5Am5CbgJ5Am4CeMJ4wm4CbcJXwleCYkJiAmJCV4JAwkwCQQJBAkwCTEJAwkvCTAJrgcyBDMEUgd/B4AHUgeABzQErgeAB60HfwetB4AHrgczBIAHNASABzMEdgZGBnUGRQQYBkYGRQRGBkQERARGBnYGRAZ0BkUGdAZ1BkUGdQZGBkUGGAZFBkYGFwZFBhgGFwZEBkUGJQc3BPkGNwTOBvkGJQf5BiQHQAJYA1cDQAJXAz8C6gDrAD4CVQM9Aj4C6gA+Aj0CPwI+AusA6ADpADwC6gA9AukAPQI8AukAagJ3A2kCagJ4A3cDTAUqBUsFTAVPBCoFZwJ1A2YCZgJ1A3QDcQNyA1AEcQNQBE8EcwNQBHIDTwRQBCoFUgQqBVAEbQNbAlwCWwINAVwCbgNtA1wCDgFcAg0BbgNcAl0CDgFdAlwCbANrA1oCbANaAlsCDAFbAloCWQJaAmsDXAFdAaECfASmA6cDfAR7BKYDpQOmA3sEjgRyBHMEdARzBJ8DdASQBHMEjgRzBJAEfgSpA38EfwSpA6oDXwFgAaQCYQGlAmABpwOkAqUCYAGlAqQCngKdAlkBYQSIA2IEYQSHA4gDfgKJA4gDiQNiBIgDhwN9AogDfgKIAzQBNAGIA30CnwJbAaACVwGcAp8DnwOcAqADuATHBMgEAQNyANQBBQMEA9gBeAAFA9gBeADYAXcAdQDWAXQAdADWAQMDYgDGAcUB9QLFAcYB9QLEAcUBYABhAMQBYgDFAWEAxAFhAMUBkQDvAe4B7gHvARcDkgDvAZEABAQWAwUEFwMFBBYD0wbSBv4G/gbSBv0GVQcnB1QHVAcnByYH0Ab7BvwGKQf9BvwGGwZKBksGTAYcBksGGwZLBhwGfAZLBkoGTAZ+Bk0GfwZNBn4G1garBqoG1wasBqsG1warBtYGqgarBn4GfwarBqwGfwZ+BqsGfAaoBqkGqAbUBqkG1QaqBqkG1QapBtQGtAeFB7MHVweFB1gHWgdZB4cHKwdYB1kHLAdZB1oHLAcrB1kH4we1B+IHtAfiB7UH1QYABwEHAgfWBgEH1QYBB9YGLQcBBwAHAgcBBy4HLgcBBy0HBATPBqQGBAQFBM8G0AbPBvsG0AakBs8GRwYBBHgGEwMUAwMEBASkBgMEBAQDBBUDFQMDBBQDWQYpBlgGigZZBlgGigZYBokGJgb5BfgFzwXOBfkF+AX5Bc4FzwX5BfoFHAUdBQIFHAUCBQEF6QQBBQIF6QQCBeoEHQU8BR4FHQU7BTwFPQUeBTwFPQU8BV8FXgVfBTwFXgU8BTsF0QWoBdAFzwX6BdAFfgWmBX8FgAVYBX8FfgV/BVcFVwV/BVgFgAVZBVgFWgVZBYEFgAWBBVkFNgVYBVkFNgVZBTcFNwVZBVoFMgUxBVQFVAUxBVMFyATfBMkE+QQTBRQFEgUxBRMFMgUUBRMFMgUTBTEFGgUABf8EGgX/BBkFGQX/BP4E5wT/BAAF5wTmBP8E5gT+BP8EvwTOBM8EzQTOBL4EvwS+BM4EvATMBL0EvAS9BK8EzQS+BL0EzQS9BMwEvgSwBL0EsASvBL0E4gTMBMsEygThBMsE4gTLBOEEvATLBMwEygTLBLsEvAS7BMsEvASvBK4ErQS7BK4EvASuBLsEoQSuBK8EoQTbA64ErQSuBNsDCgPfAQsDCwPfAeABCgPeAd8B3gF/AN8B9wMGA/gD2QF5AAYDeQDaAQYDBQPZAQYDBQMGA/cDegB7ANsBxQXGBZ0FnQXGBZ4FdwWfBXgFyQWgBcgFnwXIBaAFnwWgBXgFeQV4BaAFewVTBXoFUwVSBXoFeQV6BVIFHwbxBR4GTgYfBh4GTgYeBk0GTQYeBh0G7wXwBcUF7wUdBvAFxQXwBcYF8QXGBfAFHQYeBvAF8QXwBR4GzAX2BfcFzAX3Bc0F+AXNBfcFRQGMAkQBQwFEAYwCSwGRAkoBmAOXA5EClwOQApECkAJKAZECTwGUAk4BTQFOAZQCSwFMAZICmAORApICSwGSApECTQGTAkwBmAOTApkDmAOSApMCTAGTApICmQOTApQCTQGUApMCqgKsA6kCrAOrA6kCZQGpAqgCqgOoAqsDqwOoAqkCZwGqAmYBqgKpAmYBZQFmAakCnAOdA3IEnAOYAp0DHgAfAIsBIQCNASAAygLJAo0BjwHLAo4BjwGOASIAygKOAcsCIQAiAI4BygKNAY4BIQCOAY0B6AKzAU0ATABNALMBTACzAbIBrQFHAK4BrQFGAEcA7ALiA+sC7ALjA+IDlATiA+MD4QPrAuID4QPiA5QElATjA5ME8ALxAuYD8ALmA+UDkgTlA+YD7gLlA+QD7gLkA+0C7QLkA+MD4wPkA5MEkgTkA+UDkgSTBOQD+wLtA+wDkgTsA5ME7QOTBOwDlATuA5gElASTBO4D7QPuA5ME6gP3AvgCZABlAMcBZQD3AscBZADHAcYB9QLGAfYCxgHHAfYC9wL2AscBbADOAc0B+wLNAc4B0AKUAZUB0AKVAZYBKgCWAZUBKAApAJQBKgCVASkAlAEpAJUBKACTAScAJwCTAc4CKADPApMBzwLOApMBJwCSASYAJwDOApIBzQKSAc4CzQKRAZIBJgCSAZEBmQSYBO8DmATuA+8DAQPTAXIAmQTwA6AEmQTvA/AD/gL/AvAD/gLwA+8DuASqBPIDuATyA8cE8wPHBPIDAQPzA/ID3AT1A/QE9gP0BPUD9gP1AwQDBAP1AwMD9gMOBfQE9gP3Aw4FLAUOBfcDDwX0BA4FLAUtBQ4FDwUOBS0FdwVPBXYFTgV2BU8FLAVOBU8FLAVPBS0FDwUtBS4F3AT0BPUEDwX1BPQEPwCmAT4APQA+AKUBpQE+AKYBKwF1AioBdAJ1AoEDdAIqAXUC4AULBuEF4QULBgwG4AUKBgsGOAYLBgoGOAY5BgsGOQYMBgsGvAW7BeQF4wXkBbsFCAY1BjYGCAY2BgkGaQabBmoGOgZpBmoGnAZrBmoGnAZqBpsGOgZqBjsGawY7BmoGmgbHBpsGyAabBscGwgbuBsMGwgbDBpYGxAbDBu8G7gbvBsMGGgcbB+8GGgfvBu4GxAaYBpcGxAaXBsMGlgbDBpcG2gAvAtkA2gAwAi8CLgLZAC8CLgIvAkkDLwQKCC4EMAQKCC8EMQQKCDAEMQTcBwoISAMuBC0ESAMtBEcDLARHAy0EBAjXB9YHBAgFCNcH2AfXBwUIqAfWB9cHqAfXB6kH2AepB9cHvwXnBegFvwW+BecF5gXnBb4F5gW+Bb0FvAW9BZUFlgWVBb0FlgW9Bb4FDQY7Bg4G4wUNBg4G4wUOBuQFDwbkBQ4GbAY8BmsGawY8BjsGDwYOBjwGOwY8Bg4GhQI7ATwBPQGGAjwBhQI8AY8DjwM8AYYCgwI6AYQChAI6ATsBLwF6AnkCLwEwAXoCMQF7AnoCMQF6AjAB1AcCCNUHAwjVBwIIZAk3CWMJjglkCWMJjgljCY0JYgmNCWMJBwk0CQgJKAhVCFYIKAhWCCkICwkKCTcJXwiMCGAIjQhgCIwI4wi3CLYIuAiKCLcI4wjkCLcI4wgPCeQIuAjkCOUIuAi3COQItQjiCLYI4wi2COIItQjhCOIIDQniCOEI5QjkCBAJDwkQCeQI4wgOCQ8J4wjiCA4JDQkOCeIIOwkPCQ4JkwlpCWgJkwloCZIJMwhgCGEIjQhhCGAIBgg0CDUIBggFCDQIMwg0CAUIMwhhCDQIYgg1CDQIYgg0CGEIogfRB6MH0gejB9EHzwf8B/0HSQd3B0oHdwd4B0oHSwdKB3gHSwceB0oH5QgQCREJJgQnBEQJJgRECXAJKARECScEKAQXCUQJ1wAsAtYA1wAtAiwCSAMsAi0CSANHAywC1QDWACsC1gAsAisCRwMrAiwCKQLUACoCKQIqAkUD1QAqAtQA1QArAioCkQi+CL8IFAkVCekI6gjpCBUJqQh8CHsIfQh8CKoIqQiqCHwITwh7CHwIfQhQCHwIUAhPCHwIrwjbCNwIrwjcCLAI3QiwCNwIBwncCNsIBwkICdwI3QjcCAgJ2QgFCdoI2QjaCK0IBQkGCdoI2wjaCAYJrQjaCK4IrgjaCNsIUwhSCH8IUwh/CIAIrQh/CKwIrQiACH8IVAiBCFUIVAiACIEIrwiBCK4IrgiBCIAIiQWIBbAFiAWvBbAF2AWwBa8F2AXZBbAFMQYEBgMGMgYEBjEGMgYFBgQGAwYEBtkF2AUCBgMG2AXXBQIGAQYCBtcFAQYvBgIGMAYCBi8GMAYDBgIG2wWyBdoF2wXaBQUGBQbaBQQG2QUEBtoFcApCCkEKcApxCkIKQwpCCnEKFwpBCkIKGAoXCkIKGApCCkMKQAoWChUKQApBChYKFwoWCkEK6wkWChcK6gkWCusJ6gkVChYKFAo+Cj8KbAptCj4KbQo/Cj4KbAo+CmsKawo+Cj0KwADBABkCwQAaAhkCGgI4AxkCvwAYAhcCvwDAABgCwAAZAhgCOAMYAhkCRQp0CkYKxgnxCfIJxgnyCSMEIgQjBPIJxQnwCfEJPgMgAiECPgM9AyACPgMlBCQEPgMkBD0DIwQ9AyQExgkjBCQExgkkBJsJJQSbCSQEawmWCWwJawlsCT8JPwlsCUAJGApDChkKQwpEChkKGgoZCkQK7gkZChoKGAoZCu0J7gntCRkKQwMnAigC0QAoAicC0ADRACcC0AAnAiYCQwMmAicCzgiiCKEIdAihCKIIoAihCHMIdAhzCKEIzgjNCPkIoAjMCM0IoAjNCKEIzgihCM0IUglTCSYJJwkmCVMJ9wgjCSQJHQhKCEsISQhKCBwIHAhKCB0IjQe7B7wHugfoB7sH6Qe8B7sH6Qe7B+gHRQgYCBcI6QfoBxcI6QcXCBgIQwgVCEIIXAddBy8HMAcvB10HXAeKB10HigeLB10HMQdfBzIHBwcGBzMHBgcyBzMHvQfqB+sH6QfqB7wHvQe8B+oH6QcYCOoHQghBCG4IQghuCG8IbQhuCEEIbwhuCJwI9wjMCMsInwjLCMwInwhxCJ4InwieCMsInQjKCJ4IygjLCJ4IQwhvCHAInQhwCG8InQieCHAIcQhwCJ4IlQfDB8QHlQeUB8MHwgfDB5QHwgfwB8MH8QfEB8MH8QfDB/AHHgjwB+8HHgjvBx0I7gcdCO8HwgfvB/AH7gfvB8EHwQfvB8IHUgYjBiIG9QUjBvYF9QUiBiMGUgaEBlMGhAaFBlMGUgZTBiMGhAawBrEGhAaDBrAGrwawBoMGrwbbBrAG3AawBtsG3AaxBrAGfAmmCacJ2QnYCQQKBArYCQMKrgmDCa0J2QmuCa0JggmsCa0JggmtCYMJ2QmtCdgJrAnYCa0JVgmACYEJfwmqCYAJqwmACaoJqwmBCYAJgglXCYEJVgmBCVcJVglXCSoJKwkqCVcJpAjQCNEIpAijCNAIzgj5CPoIJwn7CPoIJwn6CCYJ+QgmCfoIKAn8CPsI0Qj8CP0I0QjQCPwI+wj8CNAIJwlUCSgJJwlTCVQJfwl+CakJqQl+CagJfwlUCX4JUwl+CVQJKwn/CP4I/QgqCf4IKwn+CCoJ0wj+CP8I0gj9CP4I0gj+CNMI/AknCv0JIgpNCk4KUAojCk8KIgpPCiMKIgpOCk8KTAogCksKHwpLCiAKywnKCfYJyQnKCZ4JywmfCcoJnwmeCcoJywn2CfcJywn3CcwJ+gkkCiUKJApRCiUKUgolClEKUQkkCVAJIwlQCSQJeAl5CU4JeAmjCXkJEAg9CD4IEAg+CBEIxQjGCJkIxQjxCMYIxwiaCMYImgiZCMYIxwjGCPII8QjyCMYIxQiZCJgIlwjECJgIxQiYCMQI9QjJCPQI9QjKCMkInQjJCMoInQicCMkI7wjuCBsJ7wjDCO4IGgnuCO0IGgkbCe4IwwjCCO4I7QjuCMIIFgQsAxcEFwQsAy0DFgQrAywDCQIsAysDCQIIAq8ABwIqAykDKQMqAxQEFQQUBCoDFQQqAysDBwIIAioDCAIrAyoDmQD2AfUB9gEcA/UBmQD1AZgAGwP1ARwDmAD1AfQBGwP0AfUBaAhpCDwIPQg8CGkIlwhpCJYIaAiWCGkINAMdBBwEHQTzCRwExwkcBPMJxwnICZwJxwnzCcgJnQnICckJnQmcCcgJ9AnJCcgJ9AnICfMJDwK2ALcAMAMPArcAMAO3ABACugASArkAEwISAroAEQISAjIDEQK5ABICSgofCh4KSgoeCh4E9AkeCh8K9AnzCR4KHQQeCvMJHQQeBB4Knwl1CXQJnwl0CZ4JcwmeCXQJcwl0CUkJSgl0CXUJSglJCXQJcwlJCUgJcglICUcJcglzCUgJHAlICUkJHAkbCUgJRwlICRsJTgkiCSEJTgkhCU0JIAlNCSEJIAkhCfQI9Qj0CCEJ9QghCSIJpQmkCdAJpQl6CaQJowmkCXkJegl5CaQJ+gnPCc4JownOCc8JownPCaQJ0AmkCc8J3wngCbQJCwrgCd8JtQngCeEJtQm0CeAJDArgCQsKDArhCeAJXwkzCTIJXwkyCV4JMQleCTIJBQkxCTIJBQkyCQYJMwkGCTIJhglcCVsJLwlbCVwJLwlcCTAJNgI3Ak8DNgJPA04DMgROA08DMgRPAzMEzgbNBvkGQAZvBnAGnwZuBm0GbQZuBj4GVQM5BDgEVQM4BFQDVAM4BDcENwQ4BM4GPAQ7BFgDWAM7BFcDPAR0BjsEdAZzBjsEUgR3A1MEUgRTBCoFeANTBHcDVARTBHgDVARLBVMESwUqBVMEaQJ3A3YDUgR2A3cDZwJ2A3UDUgRQBFEEUgRRBHYDdQN2A1EEdAN1A1EEcwN0A1EEcwNRBFAECgELAVkCWQILAVoCpQOhAqICoQJdAaICXgGiAl0BpQOiAqYDYwFkAagCZQGoAmQBVwGfA5sCVwGbAlYBYQFiAaYCYQGmAqUCqgOpA6cCYwGoAqcCqgOnAqgCYwGnAmIBYgGnAqYCqQOmAqcCpwOmA6MCpwOjAqQCXwGkAqMCXwGjAl4BXgGjAqICpgOiAqMCfgSoA6kDfgR9BKgDqQOoA6YCpQKmAqgDfQSnA6gDpwOlAqgDnwJaAVsBngJaAaEDnwKhA1oBngJZAVoBVwFYAZwCnQKgA1gBoAOcAlgBnQJYAVkBAQPUAQIDdwDXAXYABAPXAdgBdwDYAdcBBAMDA9cBAwPWAdcBdQB2ANcBdQDXAdYB8QHyARkD8QEZAxgDGgMZA/IBGgMHBBkDkwDxAfAB8QEYA/ABkgCTAPABFwPwARgDkgDwAe8BFwPvAfAB0waoBqcG0wanBtIGewZ6BqcGewanBqgG/QbSBtEG0Ab8BtEG/QbRBvwG+wYnBygH+wYoB/wGKQf8BigHKQcoB1YHVQdWBygHVQcoBycHTAZ9Bn4GTAZLBn0GfAZ9BksGqgZ+Bn0GfAapBn0GqgZ9BqkGsweFB4QHgweyB4QHsgezB4QHVweEB4UHgweEB1YHVgeEB1cHhwdZB4YHhweGB7UHWAeFB4YHWAeGB1kHtAeGB4UHtAe1B4YH4we2B7UH4wfkB7YH5Ae3B7YHhwe1B7YHiAeHB7YHiAe2B7cH+wbPBvoGJgcnB/oG+wb6BicHBQT6Bs8GSAZHBnkGRwZ4BnkGSAZ5BnoGEwMDBAIEAQQCBHgGpAZ4BgIEpAYCBAMEEgMTAwIEEgMCBAEEiAaJBlcGiQZYBlcGiAZXBlYGBAUDBR4FBAXrBAMFHQUeBQMFHQUDBQIF6wTqBAMF6gQCBQMF+gX7BdAF/AX7BSkG0QX7BfwF0QXQBfsFpgWnBX8FzwWnBaYFgAWnBagFgAV/BacFzwXQBacFqAWnBdAFEgUwBTEFLwUwBREFEgURBTAFUwUxBTAFLwVSBTAFUwUwBVIFEgX3BBEF9gQRBfcEyATHBN4EyATeBN8E9gT3BN4E3wTeBPcE+QThBOAEyQTfBOAEygTgBOEEygTJBOAEzQTjBOQEzQTkBM4E/QTkBPwE4wT8BOQEfwCAAN8B4AHfAYAAgQDgAYAACQMIA90B+AMGAwcD+AMHAwgD2gEHAwYDegAHA9oBegDbAQcDnwWeBccFngXGBccFnwXHBcgF8gXIBccF8gXHBfEF8QXHBcYFyQXKBaEFyQWhBaAFeQWgBaEFeQWhBXoFVQGaAlQBVQFWAZoCIACMAR8AyQKMAY0BIACNAYwBiwEfAIwByAKLAYwByAKMAckCbABtAM4BzwFtAG4A8QLyAucD8QLnA+YD8wLnA/IC8wLoA+cDkgTmA5EE5gPnA5EE6gORBOgD6AORBOcDagDLAWkA7QP8Au4DzwH8Am0AzgFtAPwC+wL8Au0D+wLOAfwCZQDIAfcCZQBmAMgB9wLJAfgC9wLIAckBZgDJAcgB9QLpA+gD9QL2AukD6gPoA+kD6gPpA/cC9wLpA/YCbADNAWsAqgTxA/IDqgSgBPEDoATwA/ED/wLxA/AD/wIAA/ED8gPxAwADAQMAA9MBAQPyAwAD/gLRAf8C0AFuAG8AcADRAW8A/gLQAW8A/gJvANEBdwV4BVAFdwVQBU8FLQVPBVAFLQVQBS4F9gT1BBAF9gQQBREFDwUQBfUEDwUuBRAFLwUQBS4FLwURBRAFCgYJBjcGCQY2BjcGOAYKBjcGZwY4BjcGmgaZBsYGmgbGBscG8gbHBsYG8gbGBvEG8gYeB/MG9AbIBvMGyAbHBvMG8gbzBscGSQccB0gHGwdIBxwH8gYdBx4H8gbxBh0H8QYcBx0HSQcdBxwHSQdKBx0HHgcdB0oHZwZmBpgGmAZmBpcGZwY3BmYGNgZmBjcGMAJKAy8CSwNKAzACSwMvBEoDLwRJA0oDSQMvAkoD3AfbBwkI3AcJCAoILAQtBJIIkQi/CJIIPgYRBhAG5gURBucF5gUQBhEGEwboBRIG6AXnBRIG5wURBhIGEwYSBkAGDwblBeQFDwYQBuUF5gXlBRAG5gW9BeUFvAXkBeUFvAXlBb0FPgYQBj0GbQY+Bj0GDwY8Bj0GDwY9BhAGbAZtBj0GbAY9BjwGOAE5AYICggI5AYMCgwI5AToBhAN5AoUDeQJ6AoUDhAOFA18EYASFA4YDYARfBIUDhgOFA3sCewKFA3oC0wfSBwAIMAgxCAIIMggxCF8IMggDCDEIAwgCCDEINAk1CQgJYgk1CWEJYQk1CTQJrwiwCIIIrwiCCIEIVQiCCFYIVQiBCIIIKggpCFcIKQhWCFcI3QixCLAIhAixCLIIswiFCLIIswiGCIUIhAiyCIUIhghZCIUICwnfCAoJswiyCN8IjQiMCLoIXwgxCF4IMAheCDEItwiJCLYItwiKCIkIDQkMCTkJDQnhCAwJCwk3CTgJCwk4CQwJOQkMCTgJZAk4CTcJZAmPCWUJZAllCTgJOQk4CWUJDQk5CToJOwkOCToJDQk6CQ4JtQi0COEItQiHCLQIswi0CIYIhgi0CIcIOwloCTwJaQk8CWgJOwk8CQ8JDwk8CRAJ/gfRB9AH/gfQB/0Hzwf9B9AHzwfQB6EHogehB9AHogfQB9EHPgk/CRIJPgkSCREJQAlsCW0JwQntCcIJ7gnCCe0JwQmXCZYJwQnCCZcJmAmXCcIJlgmXCWwJmAltCZcJbAmXCW0JFwlDCUQJcAlECUMJRQMqAkYDKwJGAyoCLARGA0cDRwNGAysCjQi6CLsI5wi7CLoIvgi9COoI6gi9COkIvgiQCL0IfQh+CFEIfQirCH4IUghRCH4IUgh+CH8IrAh+CKsIrAh/CH4IiQWwBbEFigWJBbEFigWxBbIF2QWxBbAFsgWxBdoF2QXaBbEFFAoTCj4KFAroCRMKEgo9ChMKPQo+ChMKEgoTCucJ6AnnCRMKeAo2A3cKeAoXAjYDdgp3Ch8Edwo2Ax8EdAp1CkYKIgTyCSEEIgQhBDoDOQM6AyEEOQMhBDgDIAQ4AyEE8QnwCRwKIQLJAMoAIQIgAskAywDKAMkAPAMfAj0DPQMfAiACxwAfAjwDRQMqBEQDKQJFA0QDKQJEAygCQwMoAkQDKARCAykEQwMpBEIDKAQpBBcJQwNEAykEKgQpBEQDRQMrBCoELAQrBEYDRQNGAysELASSCCsEvwgqBCsEvwgrBJII9wj4CMwIzAj4CM0I+QjNCPgI9wgkCfgIUQlSCSUJUgkmCSUJUQklCSQJJAklCfgI+QglCSYJ+Qj4CCUJdQijCHYIpAh2CKMIdQh2CEkISQh2CEoIRQgXCEQIRQhECHEIQwhwCEQIcQhECHAIuQfnB7oHugfnB+gHQggUCEEIQggVCBQIEwhBCBQIEwgUCOUHjQdfB4wHjQeMB7sHugeMB4sHuge7B4wHiwdeB10HiweMB14HXwdeB4wHMAddB14HMAdeBzEHMQdeB18HMgdfB2AHYQczB2AHMgdgBzMHjQdgB18HjQeOB2AHYQdgB44HNQcIBzQHNQc0B2IHBwc0BwgHBwczBzQHYgc0B2EHYQc0BzMHGgjrBxkI6wfqBxkIGAgZCOoHRggZCBgIRwgZCEYIRwgaCBkIbQiaCJsIbQibCG4InAhuCJsIxwibCJoI9wjLCPYI9wj2CCMJ9Qj2CMoIygj2CMsI9QgiCfYIIwn2CCIJhQZUBlMGVQZUBoYGhgZUBoUG0Qn9CdIJ/gnSCf0J0QnSCaYJpgnSCacJAgrXCdYJAgoDCtcJAwrYCdcJ1gnXCasJqwnXCawJrAnXCdgJVgkqCSkJKAkpCfwI/QgpCSoJ/Qj8CCkJggmDCVgJgglYCVcJWQlYCYMJLAlYCVkJLAkrCVgJKwlXCVgJ+wjQCM8I+wjPCPoIzgj6CM8IzgjPCKIIowiiCM8IowjPCNAIqAl9CacJqAl+CX0JfAmnCX0JfAl9CVIJUgl9CVMJUwl9CX4JUwpUCicKTApNCiEKTAohCiAKIgohCk0K9gkgCiEKIgr3CSEK9gkhCvcJ9An1CckJyQn1CcoJ9gnKCfUJ9gn1CSAK9AkfCvUJHwogCvUJzQn5Cc4J+gnOCfkJ+gn5CSQKJAr5CSMKzQnMCfgJzAn3CfgJzQn4CfkJIwr5CfgJIgojCvgJIgr4CfcJ+gklCvsJ/AnQCfsJ+gn7Cc8J0AnPCfsJegl7CVAJpQl7CXoJUQl7CXwJUQlQCXsJfAl7CaYJpQmmCXsJIwlPCVAJIwkiCU8JTglPCSIJeglQCU8JTgl5CU8JeglPCXkJQAg/CGwIEgg/CEAIEggRCD8IEQg+CD8IPQhqCD4IPQhpCGoIlwiYCGoIlwhqCGkICwIKArEACwItAwoCLQMsAwoCCQIKAiwDCQKvALAACQKwAAoCsQAKArAArQCvAK4ACAKuAK8ABwKtAK4ABwKuAAgCxwkbBBwExwkaBBsEMQMbBBoEMQMyAxsENAMzAxMCNAMcBDMDEwIzAxICMgMSAjMDMgMzAxsEHAQbBDMDhgmHCVwJhgmxCYcJsQmyCYcJiAmHCbIJMQkwCV0JMAlcCV0JMQldCV4JiAleCV0JiAldCYcJXAmHCV0JNwJQA08DMwRPA1ADNwI4AlADNAQzBFADUQNQAzgCUQM0BFADzgahBs0GbwahBnAG+QbNBvgGJAf5BvgGIwf4BvcGIwckB/gGnwbLBswG9wbMBssG9wb4BswGzQbMBvgGcgZCBnEGcgZxBjkEcwY6BDsEcgY6BHMGcgY5BDoEVwM7BDoEHAFpAmgCaQJ2A2gCHAFoAhsBZwIbAWgCZwJoAnYDnwNzBJ4DnwOeA5sCnQOaAp4DVgGbAp4DVgGeA5oCcgSeA3MEcgSdA54D1AFzAAIDcgBzANQB3AT0A/UD3ATzA/QDAwP1A/QDAwP0AwIDAQP0A/MDAQMCA/QDJgcGBAcEJgf6BgYEBQQGBPoGBwQGBBkDGAMZAwYEFwMYAwYEFwMGBAUEegamBqcGegZ5BqYG0ganBqYG0gamBtEGJgZWBicGVgZXBicGJgYnBvkF+QUnBvoF9gTdBPUE9gTeBN0E3AT1BN0ExwTdBN4E3ATdBPMD8wPdBMcE3wT3BPgE3wT4BOAE+QTgBPgE+QT4BBMFEgUTBfgEEgX4BPcE/QTlBOQE/QT+BOUE5gTlBP4EzgTkBOUE5gTPBOUEzwTOBOUEfADcAXsAfADdAdwB3QEIA9wBewDcAdsB2wHcAQcDCAMHA9wBTQX4A/kD+AMIA/kDTQX5A/oDCQP6A/kDCQP5AwgDygWiBaEFywWiBcoFywWjBaIFegWhBaIFewWiBaMFewV6BaIFVAGaApkCnQOZApoCUwFUAZkCUwGZApgCmAKZAp0D+wL6As0B+wLsA/oCaABpAMoBaQDLAcoB+ALJAcoBzwH9AvwC7gP8Av0C0AH9Am4AzwFuAP0C/gL9AtAB/gLvA/0C7gP9Au8DZgBnAMkBaADKAWcAyQFnAMoBcABxANIB/wLRAdIBcADSAdEB/wLSAQAD0wEAA9IB0wHSAXEAeAVRBVAFeQVRBXgFeQVSBVEFLgVQBVEFLwVRBVIFLwUuBVEF8QbGBsUGxAbFBpgGmAbFBpkGmQbFBsYGIAf0Bh8H9AbzBh8HHgcfB/MGSwcfBx4HIAcfB0wHSwdMBx8H8QbwBhwH8QbFBvAGGwfwBu8GGwccB/AGxAbvBvAGxAbwBsUGZAZlBjUGZAaWBmUGNQZlBjYGNgZlBmYGlgaXBmUGlwZmBmUGNggICAcI2wcICAkI2gcHCAgI2gcICNsHLgQ4CC0ELgQKCDgICggJCDgIPgY/BhEGEQY/BhIGQAYSBj8GQAY/Bm8GPgZuBj8GbwY/Bm4GLggvCAAI0gf/BwAI0gfRB/8H/gf/B9EHLggACP8HMAgCCAEIMAgBCC8IAAgvCAEI1AcBCAII1AfTBwEI0wcACAEICAk1CQkJ3QgICQkJsAiDCIIIhAiDCLEIsAixCIMIVgiCCIMIhAhXCIMIVgiDCFcIKggrCPwH/AcrCP0HhghaCFkIhgiHCFoIhAhYCFcIhAiFCFgIWQhYCIUIWQgrCFgIKghXCFgIKghYCCsIswjfCOAIswjgCLQI4Qi0COAICwngCN8ICwkMCeAI4QjgCAwJ5wi6COYI5QgRCeYI5wjmCBIJEQkSCeYIigiLCF4IuAiLCIoIXwiLCIwIXwheCIsIhwhbCFoIigheCF0IighdCIkIMAhdCF4IMAgvCF0IjwmQCWUJuwmQCboJugmQCY8JOwlnCWgJOwk6CWcJkgloCWcJaQk9CTwJPgk9CWoJagk9CWkJEAk8CT0JPgkRCT0JEAk9CREJ5wgSCRMJFAkTCUAJPwlACRMJPwkTCRIJQAltCUEJFAlACUEJFAlBCRUJQgkVCUEJxQmbCZoJcAmaCZsJ7wnDCe4J7gnDCcIJmAnCCcMJmAnDCZkJQglBCW4JbQluCUEJmAluCW0JmAmZCW4JFwkWCUMJ6ggVCRYJQgkWCRUJQglDCRYJ5wjoCLsI5wgTCegIFAnpCOgIFAnoCBMJjQi7CI4IYghhCI4IjQiOCGEIFwIYAjcDFwI3AzYDNgM3Ax8EOAM3AxgCIAQ3AzgDIAQfBDcDRgocChsKRQobChoKRQpGChsK8AkbChwK7wkaChsK7wkbCvAJIAQdCh8EIAQhBB0K8gkdCiEE8QkdCvIJ8QkcCh0KxwDIAB8CIALIAMkAIAIfAsgAvwjrCCoEKgTrCCkEFwkpBOsIFwnrCBYJ6ggWCesIvgjqCOsIvgjrCL8IpAh3CHYIpQh3CKQIpQh4CHcISgh2CHcIeAhLCHcISwhKCHcIuQfmB+cHuQe4B+YHuAflB+YHFQjnB+YH5QcUCOYHFQjmBxQIFQgWCOcHQwgWCBUI6AcWCBcI6AfnBxYIQwhECBYIFwgWCEQInAjICMkInAibCMgIxwjICJsIxwjzCMgI9AjICPMI9AjJCMgIJgYlBlUGVQYlBlQGJgb4BSUG+AX3BSUG/gnTCdIJ1AnTCf8J/gn/CdMJpwnSCdMJ1AmoCdMJqAmnCdMJKAlUCVUJKAlVCSkJVgkpCVUJVglVCYAJfwmACVUJfwlVCVQJVQooClQKKQooClUKJwpUCigK/QknCigKKQr+CSgK/gn9CSgK/AkmCicK/An7CSYKJQomCvsJUgomCiUKUwomClIKUwonCiYKPghqCGsIbAg/CGsIPghrCD8ImAhrCGoIbAhrCJkImQhrCJgIbwagBqEGnwagBm4GbwZuBqAGzQahBqAGnwbMBqAGzQagBswGQgZBBnEGFAZBBkIGQAZwBkEGcAZxBkEGEwZBBhQGEwZABkEGcAahBqIGcAaiBnEGzgaiBqEGOQRxBqIGzgY4BKIGOQSiBjgEVwM6BFYDPwJXA1YDPwJWAz4CVQM+AlYDVQNWAzkEOQRWAzoEdADVAXMAAgNzANUBdAADA9UBAwMCA9UB0AalBqQG0AbRBqUG0QamBqUGpAalBngGeAalBnkGeQalBqYGKQb7BSgGKQYoBlgG+gUoBvsF+gUnBigGWAYoBlcGVwYoBicGagDMAcsBywHMAfoCagBrAMwBzQHMAWsAzQH6AswBywH6AvkC6gP4AvkC+ALKAfkCywH5AsoBCQgICDcICQg3CDgINgg3CAgINghkCDcIkQhlCGQIkQiSCGUIZAhlCDcIOAg3CGUILQRlCJIILQQ4CGUINQk2CQkJYgk2CTUJNwkKCTYJCgkJCTYJYgljCTYJNwk2CWMJCgnfCN4ICgneCAkJ3QgJCd4I3QjeCLEIsgixCN4IsgjeCN8I/gctCP8HLgj/By0ILggtCFsIWghbCC0IuAjlCLkI5QjmCLkIugi5COYIjAi5CLoIuAi5CIsIjAiLCLkIhwiICFsItQiICIcItQi2CIgItgiJCIgILghcCC8ILghbCFwILwhcCF0IiQhdCFwIiQhcCIgIWwiICFwIkglnCZEJuwmRCZAJuwm8CZEJkgmRCbwJmQnECZoJmQnDCcQJxQmaCcQJxQnECfAJ7wnwCcQJ7wnECcMJmQmaCW8JmQlvCW4JcAlvCZoJcAlDCW8JQglvCUMJQgluCW8Juwi8CI4I6Qi9CLwI6Qi8COgIuwjoCLwIdgofBEcKHwQdCkcKdgpHCnUKRgp1CkcKRgpHChwKHApHCh0K9wUkBiUG9gUkBvcF9gUjBiQGVAYlBiQGIwZTBiQGUwZUBiQG6gP5AusD+gLrA/kC6gPrA5EE7APrA/oCkgTrA+wDkgSRBOsDWQhaCCwIWggtCCwIWQgsCCsI/QcrCCwI/gf9BywI/gcsCC0IZQmQCWYJkAmRCWYJZwlmCZEJOglmCWcJOQllCWYJOQlmCToJjgi8CI8IYgiOCI8IkAiPCL0IvQiPCLwIYgiPCGMIYwiPCJAIHQP3AR4D+AEeA/cB5wKyAbMB5wKzAegCdgKBA3UCKwF2AnUCvgCPDMEUwgCUDMMARgEHDUcB/A4pDvsO+A73DgAP9w4CDwAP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XAyGDYcNgwBcDIQAhg1cDIMAIAHlDCEBIAHkDOUMRQEGDUYBDA4NDgQN5g4NDgwOCA1IAUcB6A4SDhEOEg7oDhMO5w7mDgQP6A7nDgQPDw7nDhAO5w4PDuYOEA7nDhEO5w7oDhEOJA1oAWcBJw0nDigOJw4lDSYOaAElDWkBJQ0kDSYOJQ1oASQNKA0oDikObgEqDW8B8gsLAAoACwDzCwwACwDyC/ML8AsvDTANCADwCwkA8QvwCzAN8AvxCwkA7wsIAAcA7wvuCy8N7gvvCwcA8AvvCy8N7wvwCwgA7AstDe0LLQ0uDe0LLg0tDSwOLA4tDSwNLQ3rCywNLQ3sC+sLIwAIDCQAQA5EDUMNRA1ADkEOCAxEDUUNRA1BDkUNQA4/DhwPPw4+DhwPPw5BDT4OXw1eDVYOUA5ZDU8OWQ1QDloNVQ5UDiYPXg1VDlYOUg5bDVEOWw1SDlwNWw0mDFoNGQw3ADYANwAZDDgAWQA3DFoANgxZAFgAWQA2DDcMGQwaDDgAGgwZDFENGgw5ADgAVQBUADMMVQA0DFYANAxVADMMOwAdDDwAPAAdDD0AMwxmDWcNNQAYDDYAFwwYDDUAGAwZDDYAGQwYDFENUA1PDUkOGAxQDVENTw1QDRcMUA0YDBcMTg1IDkkOTw1ODUkOTg0VDBQMTg1PDRUMSA5HDv4ORw5IDkwNSw1HDkwNRw5LDUYOBQ9QDk8OUA4FD1EOYw1iDVoOZA1jDVoOVg4kD1cOJA8yDzEPTg5XDU0O/w5HDkYORw7/Dv4O/w5NDv4O/w5ODk0OVA0dDFMNVQ1MDk0OVQ1UDUwOSw5UDVMNVA1LDkwOIgHnDCMB9A3nDPMN5wzmDPMN5wwiAeYM9w3qDPYN6gzrDCYB6gz3DesM6Qz1DfYN6gzpDPYN6Az0DfUN6QzoDPUN6AzpDCQB6AwkASMB5wzoDCMB6AznDPQNLAHvDPsNKwHvDCwB/Q38DdcO8AwsAfsN/A3wDPsN8AwtASwBLQHwDPwNAw1CAUEBQgEMDgQNQgEDDQwOLQHxDC4B8QwtAfwN8Qz9DS4B/Q3xDPwN+Q3TDtQO0w75DfgN1Q75DdQO+Q3sDPgN7Az5De0MfxCAEK0QgBB/EFUQgRCAEFYQgBBVEFYQXBBbEDMQWxBaEDIQMRBaEFkQWhAxEDIQ3RDcEK0Q3BDdEA4Rhg/YDtcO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0w3SDbcO0w27DNINuwzTDe8Ayw2uDq8Org7LEa8Org7LDcoN0g3RDbYO0Q21DrYO0Q3SDboMuQzRDboMzA3LDa8OnhGwDq8OsA7MDa8OzA2wDs0NtgzNDc4NjxC8EI4QvBCPEL0QuQ7WDbgOuQ7XDdYNHBG5DrgOuQ4cEboOuQ66DtgN1w25DtgNvwz0APMAvwzVDdYNvwzADPQAwAy/DNYN8gC+DPMAvgy/DPMAvwy+DNUN1Q29DNQN8AC9DPEAvgy9DNUNvQzyAPEAvQy+DPIA4A2/DsAO3w2/DuANkRC/Dr4Ovw7eDb4Ovw7fDd4NwQ6/DpEQvw7BDsAOAgHLDMwMAwECAcwMywwCAQEB8BAcEe8Q8BDvEL0OvA7wEL0O8BC8DrsOug7wELsOHBHwELoO3gztDd8M7A3tDd0M7Q3eDBcB3QztDRcB6w3sDdwMyA7qDekNxg7oDecNxQ7GDucNxg7sD8UPxg7FDuwPww7EDuUNww7CDmUQZBDDDmUQww5kEDsQxA7DDjsQww/ED+sP6g/DD+sPww/qD8IPxA/DD80Oww/CD84OzQ7DD84O0gwKAdEM2gzZDOoN6w3aDOoN2gwTARIB2QzaDBIBEwHaDBQB1wzYDBAB2AzXDOgN1wwQAQ8BHg4aDR0OLQ89DzwPLA8tDzwPLQ8sDx8PIA8tDx8P9g4gDvUO5A4LDgoOAw0LDgwOCw4DDUEB4g4IDgcO4g4JDwcP4w7iDgcP4g7jDgkOCA7iDgkO/wwIDgkOAA3/DAkO/ww+AT0B/wwADT4B6w4DDwcPJQ4kDvkOJA4jDvkO3A5UD1MPVA9rD2oPUw9UD2oPGw4aDu8OGg7uDu8OGA0aDhsO7g4YDxcPGA/uDhAPFw8YDyIP3w4YD+AOGA8QD+AOGA/eDiIP3g4YD98OBA7fDgUOBA7eDt8O+gwEDgUOBA76DPkM3Q7cDjAP3g7dDjAPOQ01DjYONQ45DTgNNQ44DTQONQ4VDzYODw81DjQONQ4PDxUP+gsVABQA+gv5CzcN+Qv6CxMAEgD5CxMA+As2DTcN+Qv4CzcN+Av5CxIA+AsSABEA9wv4CxEA+Av3CzYN9AsOAA0A9gs0DTUNDwD2CxAA9wv2CzUN9gv3CxAAWQ4SD1oOEg9ZDlgOfQ1vDn4NPAxgAF8APAxsDW0Naw1cADkMag1rDTkMZwyRAJAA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",ah="data:image/png;base64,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";var ch=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer};var tn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ji=i=>i*i*(3-2*i),Ho=(i,e,t)=>i+(e-i)*t,lh=`
uniform float uT; uniform vec2 uRip; uniform float uRipA;
vec3 water(float y){
  vec3 c=mix(vec3(.560,.690,.655),vec3(.235,.400,.375),smoothstep(0.,-1.5,y));
  c=mix(c,vec3(.125,.275,.258),smoothstep(-1.2,-3.6,y));
  return mix(c,vec3(.070,.180,.172),smoothstep(-3.4,-8.,y));
}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float wave(vec2 p){
  float w=.050*sin(p.x*1.55+uT*.55)+.030*sin(p.x*2.7-uT*.42+p.y*.9)+.022*sin(p.y*2.1+uT*.5+p.x*.6);
  float d=length((p-uRip)*vec2(1.,.8));
  float r=length(p*vec2(.82,1.));w+=.030*sin(r*4.6-uT*2.4)*smoothstep(1.7,2.3,r)*exp(-(r-1.7)*.42);
  return w+uRipA*.16*exp(-d*d*.35)*cos(d*4.2-uT*3.4);
}`,Go=[[1.05,13.6,.55,-.12,1],[.2,13.6,.3,.1,1.35],[-2.3,11.4,-2.1,-.16,2],[-3,12.6,-2.9,.02,2.2],[-3.9,10.8,-3.7,.18,2.3],[-4.6,10.4,-4.4,-.12,2.3],[-2.7,13.4,-2.5,.12,2.1],[1.05,14.4,.42,-.12,1]];function Vp(i,e={}){let t=new Lo({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!e.keep});t.outputColorSpace=Ai,t.autoClear=!0;let n=new As,s=new Ft(32,1,.1,300),r={uT:{value:0},uRip:{value:new He(0,1)},uRipA:{value:0},uBeat:{value:0},uSel:{value:new it},uEmber:{value:0},uCam:{value:new L},uPR:{value:1},uCut:{value:1},uStr:{value:1},uLamp:{value:new L},uLampI:{value:0},uGlow:{value:0},uRes:{value:new He(1,1)}},o=(C,B,G={})=>new $t({uniforms:r,vertexShader:lh+C,fragmentShader:lh+B,...G}),a=new ht(new ws(150,48,32),o("varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",`varying vec3 p;void main(){vec3 d=normalize(p);
    float h=d.y;vec3 sky=mix(vec3(.965,.815,.705),vec3(.976,.925,.862),smoothstep(-.02,.17,h));
    float sun=length((d.xy-vec2(-.17,.10))*vec2(1.,1.));sky=mix(sky,vec3(.996,.965,.915),smoothstep(.085,.082,sun)*.85+.35*exp(-sun*sun*45.));
    float yy=cameraPosition.y+h*14.;vec3 w=water(min(yy,-.0));
    w+=vec3(.10,.12,.10)*exp(-pow(length((d.xy-vec2(-.12,.30))*vec2(1.3,1.)),2.)*9.)*smoothstep(-6.5,-.6,cameraPosition.y);
    float under=smoothstep(.12,-.12,cameraPosition.y);
    vec3 above=mix(mix(mix(vec3(.30,.48,.45),vec3(.56,.68,.645),smoothstep(-.42,-.05,h)),vec3(.940,.835,.745),smoothstep(-.05,-.012,h)),sky,smoothstep(-.012,.004,h));
    gl_FragColor=vec4(mix(above,w,under),1.);}`,{side:wt,depthWrite:!1,depthTest:!1}));a.renderOrder=-10,a.frustumCulled=!1,n.add(a);let c=new hn;n.add(c);let l=new Ds().load(ah,()=>{kt=!0});l.colorSpace=pn,l.anisotropy=8,r.uLine={value:l};let h=new Et;h.setAttribute("position",new gt(new Float32Array(ch(rh)),3)),h.setIndex(new gt(new Uint16Array(ch(oh)),1)),h.computeVertexNormals();let f=h.attributes.position,u=Array.from({length:25},()=>[]),m=9,g=-9;for(let C=0;C<f.count/2;C++){let B=f.getY(C);Math.abs(B)<.06&&(m=Math.min(m,f.getX(C)),g=Math.max(g,f.getX(C)))}for(let C=0;C<f.count/2;C++)if(Math.abs(f.getY(C))<.09){let B=(f.getX(C)-m)/(g-m);u[Math.max(0,Math.min(24,Math.round(B*24)))].push(f.getZ(C))}let x=u.map((C,B)=>B===0||B===24?0:C.length?C.reduce((G,ie)=>G+ie,0)/C.length:null);for(let C=1;C<24;C++)x[C]===null&&(x[C]=x[C-1]);let p=C=>{let B=Math.max(0,Math.min(23.999,(C-m)/(g-m)*24)),G=Math.floor(B);return(x[G]+(x[G+1]-x[G])*(B-G))*1.02},d="uniform float uBeat;vec3 beat(vec3 q,vec3 n){float k=smoothstep(-.2,.9,q.y)*(1.-smoothstep(1.6,3.1,q.y)*.75);return q+n*.050*uBeat*k+vec3(q.x,q.y*.6,q.z)*.022*uBeat;}",P=new ht(h,o(d+"varying vec3 n,w,o;void main(){o=position;vec3 q=beat(position,normal);n=normalize(mat3(modelMatrix)*normal);vec4 m=modelMatrix*vec4(q,1.);w=m.xyz;gl_Position=projectionMatrix*viewMatrix*m;}",`uniform sampler2D uLine;varying vec3 n,w,o;void main(){if(o.y<-.12)discard;vec3 N=normalize(n),L=normalize(vec3(-.55,.75,.6)),E=normalize(cameraPosition-w);
    vec2 uv=vec2((o.x*200.+655.)/1280.,1.-(725.-o.y*200.)/1280.);float d=texture2D(uLine,uv).r*smoothstep(.10,.20,o.y);float sd=smoothstep(.22,.55,abs(N.z));
    float ht=smoothstep(.12,.62,d)*.050*sd+n3(o*22.)*.0030+n3(o*48.)*.0014;
    vec3 sx=dFdx(w),sy=dFdy(w),r1=cross(sy,N),r2=cross(N,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(dFdx(ht)*r1+dFdy(ht)*r2);
    N=normalize(mix(N,normalize(abs(dt)*N-gr),step(1e-9,abs(dt))*.8));
    float l=dot(N,L);vec3 c=mix(vec3(.800,.560,.455),vec3(.894,.722,.630),smoothstep(-.35,.25,l));c=mix(c,vec3(.957,.835,.757),smoothstep(.45,.95,l)*.75);
    c+=vec3(.05,.035,.02)*pow(1.-max(dot(N,E),0.),2.);
    float a=max(fwidth(d),.015);
    c=mix(c,vec3(.690,.369,.275)*(.86+.34*smoothstep(-.1,.8,l)),smoothstep(.5-a,.5+a,d));c+=vec3(.30,.16,.07)*pow(1.-max(dot(N,E),0.),2.6)*smoothstep(-.9,.3,-N.x+N.y);c+=vec3(.16,.07,.03)*exp(-pow((w.y-.15)*1.6,2.));
    c=mix(c,vec3(.62,.70,.67),smoothstep(.02,-.18,w.y-wave(w.xz))*.55);
    gl_FragColor=vec4(c,1.);}`)),_=new ht(h,o(d+"varying vec3 w;varying float oy;void main(){oy=position.y;vec3 q=beat(position,normal);vec4 m=modelMatrix*vec4(q,1.);vec4 v=viewMatrix*m;vec3 nn=normalize(mat3(viewMatrix*modelMatrix)*normal);v.xyz+=nn*.050;w=m.xyz;gl_Position=projectionMatrix*v;}","varying vec3 w;varying float oy;void main(){if(oy<-.12)discard;gl_FragColor=vec4(mix(vec3(.690,.369,.275),vec3(.52,.42,.36),smoothstep(.02,-.18,w.y)),1.);}",{side:wt})),S=new hn;S.add(_,P),c.add(S);let y=(C,B,G)=>new L((C-655)/200,(735-B)/200,G/200),w={A:y(306,735,0),B:y(500,735,215),C:y(755,735,285),D:y(1024,735,0),L1:y(348,830,0),L2:y(395,880,0),L3:y(465,972,0),L4:y(505,1045,0),I1:y(742,800,292),I2:y(545,930,170),I0:y(752,765,290),I3:y(826,845,235),R1:y(976,852,0),R2:y(836,1012,0),K:y(658,1196,0)};w.A.x=m-.015,w.D.x=g+.015,w.B.z=p(w.B.x),w.C.z=p(w.C.x);let A=["A","B","C","D"],E=(C,B)=>{let G=[];for(let ie=1;ie<7;ie++){let $=Ho(C.x,B.x,ie/7);G.push(new L($,0,p($)))}return G},U=[[0,["B","C","I0","I1","I2","L3","L2"]],[1,["A","B","L2","L1"]],[2,["C","D","R1","I3","I0"]],[2,["I3","R1","R2"]],[3,["I0","I3","R2","K","I1"]],[3,["I1","K","I2"]],[1,["I2","K","L4","L3"]]],z=[],Q=[],N=[],I=new Map,F=(C=>()=>(C=C*16807%2147483647)/2147483647)(77),Z=(C,B,G,ie)=>{let $=B.clone().sub(C).cross(G.clone().sub(C)).normalize();for(let se of[C,B,G])z.push(se.x,se.y,se.z),Q.push($.x,$.y,$.z),N.push(ie)};for(let C of[1,-1])for(let[B,G]of U){let ie=[];G.forEach((me,Re)=>{ie.push(w[me].clone());let Me=A.indexOf(me),Fe=A.indexOf(G[(Re+1)%G.length]);Me>=0&&Fe===Me+1&&ie.push(...E(w[me],w[A[Fe]]))}),ie.forEach(me=>{me.z*=C});let $=0;ie.forEach((me,Re)=>{let Me=ie[(Re+1)%ie.length];$+=me.x*Me.y-Me.x*me.y}),($>0?1:-1)!==C&&ie.reverse();let se=ie.reduce((me,Re)=>me.add(Re),new L).divideScalar(ie.length);{let me=G.reduce((Re,Me)=>Re+w[Me].y,0)/G.length;se.y=me}let xe=new L((F()-.5)*.16,(F()-.5)*.16,C*(.09+F()*.07));se.add(xe),ie.forEach((me,Re)=>{let Me=ie[(Re+1)%ie.length];Z(me,Me,se,B);let Fe=[me,Me].map(nt=>nt.toArray().map(Ke=>Ke.toFixed(3)).join()).sort().join("|");I.set(Fe,[me,Me])})}let K=new Et;K.setAttribute("position",new At(z,3)),K.setAttribute("normal",new At(Q,3)),K.setAttribute("fid",new At(N,1));let H="uniform vec4 uSel;uniform float uEmber,uBeat,uStr;varying vec3 n,w,o;varying float f;",ee=H+"attribute float fid;varying vec3 oc;void main(){o=position;f=fid;n=normal;oc=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;vec3 q=position;q.xz*=1.+(uStr-1.)*.62*smoothstep(0.,-.75,q.y);vec4 m=modelMatrix*vec4(q,1.);w=m.xyz;gl_Position=projectionMatrix*viewMatrix*m;}",V=C=>H+`uniform vec3 uLamp;uniform float uLampI;varying vec3 oc;
  float crack(vec3 p){p*=vec3(1.5,.50*uStr,1.5);p+=.35*vec3(n3(p*3.1),n3(p*2.7+5.),0.);float a=n3(p*2.3+3.1),b=n3(p*1.4+9.7),e=n3(p*5.3+1.7);return smoothstep(.030,.0,abs(a-.5))*smoothstep(.42,.68,b)+.55*smoothstep(.040,.0,abs(e-.5))*smoothstep(.55,.75,b);}
  void main(){vec3 N=normalize(cross(dFdx(w),dFdy(w))),L=normalize(vec3(-.5,.8,.62)),E=normalize(cameraPosition-w);
    float l=dot(N,L)*.5+.5,dep=smoothstep(-.3,-8.,w.y),fr=pow(1.-abs(dot(N,E)),2.2);
    vec3 c=mix(vec3(.300,.460,.435),vec3(.800,.870,.840),smoothstep(.25,.98,l));c=mix(c,c*vec3(.62,.80,.78),dep);
    float a=${C?".62":"mix(.66,.92,smoothstep(.35,1.,l))"};
    vec3 dir=normalize(o-oc);float cr=0.,vg=0.;vec3 em=vec3(0.,-1.66,0.);
    ${C?"":"for(int i=0;i<6;i++){float k=float(i)*.15;vec3 p=o+dir*k;cr+=crack(p)*exp(-k*2.6)*(i==0?.45:.75);float d=length((p-em)*vec3(1.1,.85,1.));vg+=exp(-d*d*9.)*.135+exp(-d*d*1.7)*.070;}"}
    cr=clamp(cr,0.,1.);float ca=sin(w.x*3.1+uT*.5+sin(w.y*2.3-uT*.35)*1.4)*sin(w.y*2.7+w.x*1.1-uT*.42);c+=vec3(.09,.11,.095)*smoothstep(.5,.95,ca)*(1.-dep*.7);
    c+=vec3(.80,.90,.86)*fr*.42;a+=fr*.35;
    c+=vec3(.75,.86,.82)*cr*.30;a+=cr*.25;
    float s=f<.5?uSel.x:f<1.5?uSel.y:f<2.5?uSel.z:uSel.w;c=mix(c,vec3(.965,.780,.665)*(.78+.34*l)+cr*.25,s*.86);a=mix(a,.93,s);
    float ld=length(w-uLamp);float lg=exp(-ld*ld*.22)*uLampI;c+=vec3(.86,.44,.27)*lg*(.40+cr*.7);
    float e=uEmber*(1.+.20*uBeat);c=mix(c,vec3(.900,.470,.300),clamp(vg*e*1.55,0.,.96));c=mix(c,vec3(1.,.800,.600),clamp(smoothstep(.40,.88,vg)*e,0.,1.)*.85);c+=vec3(.75,.36,.20)*cr*vg*e*.7;a+=vg*e;
    float top=smoothstep(-.60,-.06,o.y);c=mix(c,mix(vec3(.62,.75,.71),vec3(.87,.92,.89),l),top*.55);a=mix(a,.985,top);gl_FragColor=vec4(c,clamp(a,0.,.985));}`,ne=new ht(K,o(ee,V(1),{side:wt,transparent:!0,depthWrite:!1})),ge=new ht(K,o(ee,V(0),{transparent:!0,depthWrite:!0}));ne.renderOrder=1,ge.renderOrder=2;let De=o("uniform float uEmber,uStr;varying vec3 o,w;void main(){vec3 q=position;o=q;vec4 m=modelMatrix*vec4(q,1.);m.xyz+=normalize(mat3(modelMatrix)*normal)*.0;w=m.xyz;vec4 v=viewMatrix*m;v.z+=.02;gl_Position=projectionMatrix*v;}","uniform float uEmber;varying vec3 o,w;void main(){vec3 c=mix(vec3(.330,.480,.455),vec3(.78,.87,.84),smoothstep(-.6,-3.2,w.y));float d=length((o-vec3(0.,-1.62,0.))*vec3(1.,.8,.6));c=mix(c,vec3(.98,.80,.68),uEmber*exp(-d*d*1.6));gl_FragColor=vec4(c,1.);}"),Le=[];for(let C=0;C<30;C++){let B=Ho(m,g,C/30),G=Ho(m,g,(C+1)/30),ie=p(B),$=p(G),se=-.012;Le.push(B,se,ie,G,se,$,B,se,-ie,G,se,$,G,se,-$,B,se,-ie)}let W=new ht(new Et().setAttribute("position",new At(Le,3)),o("void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}","void main(){gl_FragColor=vec4(.70,.80,.765,1.);}",{side:Lt})),fe=new hn;fe.add(ne,ge,W);let Ce=new Es(1,1,1,8,1),ye=[];for(let[C,B]of I.values()){if(C.y>-.02&&B.y>-.02)continue;let G=new ht(Ce,De);ye.push([G,C,B]),c.add(G)}c.add(fe);let pe=new L(0,1,0),be=new L,st=new L,Te=C=>{for(let[B,G,ie]of ye){for(let[se,xe]of[[be,G],[st,ie]]){let me=1+(C-1)*.62*v(-xe.y,0,.75);se.set(xe.x*me,xe.y>-.02?-.13:xe.y*C,xe.z*me)}B.position.copy(be).add(st).multiplyScalar(.5),st.sub(be);let $=st.length();B.scale.set(.027,$+.02,.027),B.quaternion.setFromUnitVectors(pe,st.divideScalar($))}},je=new Xt(1,1,190,130);{let C=je.attributes.position;for(let B=0;B<C.count;B++){let G=C.getX(B)*2,ie=C.getY(B)+.5,$=3.4-ie*(8+ie*ie*110),se=G*(16+Math.abs($)*1.7);C.setXYZ(B,se,0,$)}}let Xe=new ht(je,o("varying vec3 w;void main(){vec3 q=position;q.z+=16.*smoothstep(-.1,-.9,cameraPosition.y)*smoothstep(-1.,3.4,q.z);q.y=wave(q.xz)*exp(-max(0.,-q.z-6.)*.03);w=q;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",`varying vec3 w;void main(){vec2 p=w.xz;float e=.03;vec3 N=normalize(vec3(wave(p-vec2(e,0.))-wave(p+vec2(e,0.)),2.*e,wave(p-vec2(0.,e))-wave(p+vec2(0.,e))));
    vec3 E=normalize(cameraPosition-w);float far=smoothstep(4.,-70.,w.z);
    if(cameraPosition.y>wave(p)-.0&&gl_FrontFacing||cameraPosition.y>.12){
      float fr=pow(1.-max(dot(N,E),0.),3.);vec3 c=mix(vec3(.330,.500,.470),vec3(.900,.835,.760),clamp(fr*1.05,0.,1.));
      float cr=sin(p.y*2.6+sin(p.x*.9+uT*.25)*1.1+uT*.35)+.5*sin(p.x*1.7-p.y*1.1-uT*.3);c=mix(c,vec3(.965,.930,.880),smoothstep(1.05,1.12,cr)*.65*(1.-far));
      vec2 h=(p-vec2(0.,-.6))/vec2(2.1,2.8);float rf=exp(-dot(h,h)*1.5)*(.55+.12*sin(p.y*9.+uT));c=mix(c,vec3(.800,.620,.530),rf*.55);
      c=mix(c,vec3(.945,.830,.735),far*.88);
      gl_FragColor=vec4(c,mix(.90,1.,far));
    }else{float g=exp(-dot(p*.09,p*.09));float cr=sin(p.x*2.1+uT*.4+sin(p.y*1.3)*1.3)*sin(p.y*1.9-uT*.3);
      vec3 c=mix(vec3(.50,.63,.60),vec3(.84,.90,.86),smoothstep(.35,.9,cr)*.5);c=mix(c,mix(vec3(.300,.430,.405),vec3(.50,.63,.59),smoothstep(.35,.9,cr)*.5),smoothstep(-.3,-2.2,cameraPosition.y));gl_FragColor=vec4(c,mix(.85,.985,smoothstep(-.6,-1.8,cameraPosition.y))*smoothstep(-15.,-3.5,w.z));}}`,{side:Lt,transparent:!0,depthWrite:!1}));Xe.renderOrder=3,Xe.frustumCulled=!1,n.add(Xe);let ke=new Xt(1,1,260,1);{let C=ke.attributes.position;for(let B=0;B<C.count;B++)C.setXYZ(B,C.getX(B)*44,C.getY(B)-.5,3.4)}let pt=new ht(ke,o("varying vec3 w;varying float t;void main(){vec3 q=position;t=wave(vec2(q.x,3.4));q.y=mix(-14.,t+.025,q.y+1.);w=q;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",`uniform float uCut;varying vec3 w;varying float t;void main(){float d=t+.025-w.y;vec3 c=water(-d*1.05-.25);float a=mix(.34,.88,smoothstep(0.,6.,d));c+=vec3(.20,.20,.15)*exp(-d*2.2);
     float ln=smoothstep(.062,.050,d);c=mix(c,vec3(.447,.557,.537),ln);a=mix(a,1.,ln);c=mix(c,vec3(.90,.92,.89),smoothstep(.02,.0,abs(d-.12))*.35);
     gl_FragColor=vec4(c,a*uCut);}`,{transparent:!0,depthWrite:!1,side:Lt}));pt.renderOrder=5,pt.frustumCulled=!1,n.add(pt);let at=[];for(let C=0;C<7;C++){let B=new Xt(1,1,1,1),G=.35+F()*1.1,ie=-7+C*2.3+F(),$=-3-F()*5,se=1.6+F()*.7;B.attributes.position.array.set([ie,0,$,ie+G,0,$,ie+se*2.2,-8.5,$,ie+se*2.2+G*2.6,-8.5,$]);let xe=o("varying vec2 u;varying vec3 w;void main(){u=uv;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}","varying vec2 u;varying vec3 w;void main(){float a=smoothstep(0.,.35,u.x)*smoothstep(1.,.65,u.x)*u.y*u.y*(.62+.38*sin(uT*.22+w.z*7.));gl_FragColor=vec4(.93,.93,.87,a*.24*smoothstep(.1,-.5,cameraPosition.y));}",{transparent:!0,depthWrite:!1,side:Lt}),me=new ht(B,xe);me.renderOrder=-5,me.frustumCulled=!1,n.add(me),at.push(me)}let yt=420,tt=new Float32Array(yt*3),Nt=new Float32Array(yt);for(let C=0;C<yt;C++)tt.set([(F()-.5)*20,-F()*11,-6+F()*11],C*3),Nt[C]=.8+F()*F()*3.4;let mt=new Et;mt.setAttribute("position",new gt(tt,3)),mt.setAttribute("sz",new gt(Nt,1));let St=new Kn(mt,o("attribute float sz;uniform float uPR;varying float a;void main(){vec3 q=position;q.y=-mod(-q.y-uT*.05*sz,11.);q.x+=sin(uT*.16+q.y*1.3+sz*9.)*.18;vec4 v=viewMatrix*vec4(q,1.);a=smoothstep(0.,-.7,q.y)*smoothstep(-11.,-9.,q.y)*smoothstep(1.,3.,-v.z);gl_PointSize=uPR*sz*26./-v.z;gl_Position=projectionMatrix*v;}","varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.96,.93,.87,a*.55*smoothstep(.5,.12,d)*smoothstep(.15,-.4,cameraPosition.y));}",{transparent:!0,depthWrite:!1}));St.renderOrder=6,St.frustumCulled=!1,n.add(St);let Bt=46,bt=new Float32Array(Bt*3),b=new Float32Array(Bt);for(let C=0;C<Bt;C++)bt.set([(F()-.5)*7.5,-F()*9,-1+F()*4],C*3),b[C]=.5+F()*F()*1.7;let Tt=new Et;Tt.setAttribute("position",new gt(bt,3)),Tt.setAttribute("sz",new gt(b,1));let $e=new Kn(Tt,o("attribute float sz;uniform float uPR;varying float a;void main(){vec3 q=position;q.y=-mod(-q.y-uT*(.16+.10*sz),9.);q.x+=sin(uT*.9+sz*20.)*.05;vec4 v=viewMatrix*vec4(q,1.);a=smoothstep(-.1,-.6,q.y)*smoothstep(-9.,-7.5,q.y);gl_PointSize=uPR*sz*95./-v.z;gl_Position=projectionMatrix*v;}","varying float a;void main(){vec2 p=gl_PointCoord*2.-1.;float d=length(p);float r=smoothstep(.62,.88,d)*smoothstep(1.,.92,d)*.75+smoothstep(.22,.0,length(p-vec2(-.35,-.38)))*.9+.07*step(d,.95);gl_FragColor=vec4(.93,.97,.94,r*a*.8*smoothstep(.1,-.5,cameraPosition.y));}",{transparent:!0,depthWrite:!1}));$e.renderOrder=6,$e.frustumCulled=!1,n.add($e);let et=150,he=new Float32Array(et*3),ft=new Float32Array(et);for(let C=0;C<et;C++)he.set([(F()-.5)*2,F(),F()],C*3),ft[C]=.35+F()*F()*2.2;let Be=new Et;Be.setAttribute("position",new gt(he,3)),Be.setAttribute("sz",new gt(ft,1)),r.uAge={value:9};let ze=new Kn(Be,o("attribute float sz;uniform float uPR,uAge;varying float a;void main(){float t=uAge-position.z*.55;vec3 v=vec3(position.x*4.6+sin(t*5.+sz*30.)*.09,-3.4+position.y*2.6+t*(1.9+sz*.9),-4.5-position.z*3.);a=smoothstep(0.,.18,t)*smoothstep(2.4,1.1,t);gl_PointSize=uPR*sz*120./-v.z;gl_Position=projectionMatrix*vec4(v,1.);}","varying float a;void main(){vec2 p=gl_PointCoord*2.-1.;float d=length(p);float r=smoothstep(.55,.90,d)*smoothstep(1.,.93,d)*.8+smoothstep(.26,.0,length(p-vec2(-.34,-.38)))+.10*step(d,.95);gl_FragColor=vec4(.95,.98,.95,r*a);}",{transparent:!0,depthWrite:!1,depthTest:!1}));ze.renderOrder=9,ze.frustumCulled=!1,n.add(ze);let D=new ht(new Xt(2,2),o("varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,0.,1.);}","uniform float uAge,uDir;varying vec2 u;void main(){float t=uAge;float y=mix(-1.3,1.5,smoothstep(0.,.9,t))*uDir;float wv=y+.07*sin(u.x*4.+t*5.)+.035*sin(u.x*9.-t*7.);float d=(u.y-wv);float ln=exp(-d*d*900.)*.55+exp(-d*d*14.)*.12;float k=smoothstep(1.25,.75,t)*smoothstep(0.,.08,t);gl_FragColor=vec4(mix(vec3(.80,.92,.88),vec3(1.,.90,.78),step(uDir,0.)),ln*k);}",{transparent:!0,depthWrite:!1,depthTest:!1}));r.uDir={value:1},D.renderOrder=10,D.frustumCulled=!1,n.add(D);let M=(C,B)=>o("varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`uniform float uLampI,uGlow,uBeat;varying vec2 u;void main(){float d=length(u);${B}}`,{transparent:!0,depthWrite:!1,depthTest:!1,blending:Vi}),O=new ht(new Xt(1,1),M(0,"float g=pow(max(0.,1.-d),2.4)*uGlow*(1.+.25*uBeat);gl_FragColor=vec4(vec3(.92,.46,.28)*g*.60,1.);"));O.renderOrder=0,n.add(O);let te=new ht(new Xt(1,1),M(0,"float g=pow(max(0.,1.-d),3.2)*.42+exp(-d*d*260.)*1.1+exp(-d*d*60.)*.45;g*=uLampI*(1.+.22*uBeat);gl_FragColor=vec4(mix(vec3(.95,.52,.32),vec3(1.,.90,.76),exp(-d*d*120.))*g,1.);"));te.renderOrder=8,n.add(te);let J=22,ae=new Float32Array(J*3),ue=new Float32Array(J).map((C,B)=>B/J),Y=new Et;Y.setAttribute("position",new gt(ae,3)),Y.setAttribute("k",new gt(ue,1));let j=new Kn(Y,o("attribute float k;uniform float uPR;varying float a;void main(){a=1.-k;vec3 q=position;q.y+=sin(uT*1.3+k*19.)*.07*k;q.x+=cos(uT*1.1+k*23.)*.07*k;vec4 v=viewMatrix*vec4(q,1.);gl_PointSize=uPR*(3.+9.*a);gl_Position=projectionMatrix*v;}","uniform float uLampI;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.66,.45)*smoothstep(.5,.0,d)*a*.55*uLampI,1.);}",{transparent:!0,depthWrite:!1,depthTest:!1,blending:Vi}));j.renderOrder=8,j.frustumCulled=!1,n.add(j);let ce=(C,B)=>{q.set(C,B,.5).unproject(s).sub(s.position).normalize();let G=(2.6-s.position.z)/q.z;return T.copy(s.position).addScaledVector(q,G)},we=new L(0,0,2.6),T=new L,q=new L,re=.1,oe=0,Ae=0,de=!0,Pe=1,X=1,Ue=0,Ee=0,le=0,Oe=0,ct=0,jt=!0,Ct=!1,kt=!0,Os=!0,Qn=0,Bn=0,Kt=0,ni=0,On=0,ii=0,Ln=-1,Xi=-1,$i=.016,Nn=0,es=!1,Ei=9,nn=0,ts=0,si=[0,0,0,0],Zo=()=>{let C=i.clientWidth||1,B=i.clientHeight||1;if(C===Pe&&B===X)return;Pe=C,X=B;let G=Math.min(window.devicePixelRatio||1,e.pr||1.75);t.setPixelRatio(G),t.setSize(Pe,X,!1),r.uPR.value=G*X/900,s.aspect=Pe/X,kt=!0},ns=()=>{Zo();let C=Math.min(Go.length-2,Math.floor(Ee)),B=Ji(tn(Ee-C)),G=Go[C].map((Ge,lt)=>Ho(Ge,Go[C+1][lt],B)),ie=Pe<1e3,$=G[1]*(ie?1.42*tn(.6/(Pe/X),1,1.6):tn(1.5/(Pe/X),1,1.5));s.position.set(On*.35,G[0]+ii*.12,$),s.lookAt(0,G[2]*1+(G[0]-G[2])*0,0),ie?s.setViewOffset(Pe,X,0,X*(X<520?0:.165),Pe,X):s.setViewOffset(Pe,X,-Pe*.205,0,Pe,X),s.updateProjectionMatrix();let se=s.position.y,xe=es?se<.02:se<-.12;if(xe!==es&&(es=xe,!Ct&&!e.manual&&(Ei=0,r.uDir.value=xe?1:-1)),r.uAge.value=e.age!==void 0?e.age:Ei,ze.visible=r.uDir.value>0&&r.uAge.value<3.2,D.visible=r.uAge.value<1.4,r.uAge.value<1.6&&!Ct){let Ge=Math.sin(Math.min(1,r.uAge.value/1.6)*Math.PI);s.fov=32+5.5*Ge,s.rotation.z+=.022*Ge*Math.sin(r.uAge.value*5),s.updateProjectionMatrix(),s.updateMatrixWorld()}else s.fov!==32&&(s.fov=32,s.updateProjectionMatrix());r.uT.value=le,r.uStr.value=G[4];let me=le*.88%1,Re=Math.exp(-Math.pow((me-.12)/.055,2))+.55*Math.exp(-Math.pow((me-.34)/.075,2));r.uBeat.value=Ct?0:Re,ts+=(([0,.26,-.28,-.08][Ln]||0)-ts)*(e.manual?1:.05),c.rotation.y=G[3]+ts+Qn+On*.16;let Me=Ct?0:Math.sin(le*.5)*.05;c.position.y=Me,c.rotation.z=Ct?0:Math.sin(le*.37)*.014,fe.scale.y=G[4],Te(G[4]);let Fe=Math.max(.13*Ji(tn((Ee-1.4)/.6)),Ji(tn((Ee-4.1)/.8)));r.uEmber.value=Fe,r.uLampI.value=Ji(tn((Ee-.72)/.35))*(1-Ji(tn((Ee-6.25)/.5))),s.updateMatrixWorld();let nt=ce(tn(re,-.98,.96),tn(oe,-.95,.95));de||e.manual?(we.copy(nt),de=!1):we.lerp(nt,Ct?1:1-Math.exp(-$i*3.4));let Ke=Ct?0:1;te.position.set(we.x+Math.sin(le*.8)*.06*Ke,we.y+Math.sin(le*1.1)*.07*Ke,we.z),te.scale.setScalar(ie?2.6:3.6),te.quaternion.copy(s.quaternion),r.uLamp.value.copy(te.position);for(let Ge=J-1;Ge>0;Ge--)for(let lt=0;lt<3;lt++)ae[Ge*3+lt]+=(ae[Ge*3-3+lt]-ae[Ge*3+lt])*(e.manual?1:.42);ae.set([te.position.x,te.position.y,te.position.z]),Y.attributes.position.needsUpdate=!0,r.uGlow.value=Fe*v(Ee,3.6,4.8)*(1-.35*v(Ee,6.2,7)),O.position.set(0,-1.62*G[4]+Me,-.4),O.scale.setScalar(9),O.quaternion.copy(s.quaternion),r.uCut.value=v(s.position.y,-1.4,-.2)*(1-.42*v(Ee,6.4,7)),r.uRipA.value=nn,r.uSel.value.set(...si),S.visible=s.position.y>-6,t.render(n,s)},v=(C,B,G)=>Ji(tn((C-B)/(G-B))),R=C=>{ct=requestAnimationFrame(R);let B=Math.min(.05,(C-Oe)/1e3||.016);if(Oe=C,$i=Math.min(.4,(C-Nn)/1e3||.016),Nn=C,!Os)return;let G=Math.abs(Ee-3)<.55?Xi:-1;Ln=G;let ie=Math.abs(Ue-Ee)>8e-4||Math.abs(Kt-On)+Math.abs(ni-ii)>.002||Math.abs(Bn-Qn)>.001||nn>.004||si.some((se,xe)=>Math.abs(se-(xe===G?1:0))>.004);if(Ct&&!ie&&!kt&&i.clientWidth===Pe&&i.clientHeight===X)return;kt=!1,Ct||(le+=B,Ei+=B);let $=Ct?1:1-Math.exp(-B*4.2);Ee+=(Ue-Ee)*$,On+=(Kt-On)*(Ct?1:1-Math.exp(-B*2.5)),ii+=(ni-ii)*(Ct?1:1-Math.exp(-B*2.5)),Qn+=(Bn-Qn)*(1-Math.exp(-B*6)),e.held||(Bn*=Math.exp(-B*.75)),nn*=Math.exp(-B*.9),nn<.004&&(nn=0);for(let se=0;se<4;se++)si[se]+=((se===G?1:0)-si[se])*(1-Math.exp(-B*5));ns()},k=new IntersectionObserver(C=>{Os=C[0].isIntersecting});return k.observe(i),e.manual||(ct=requestAnimationFrame(R)),{lamp(C,B){re=C,oe=B,kt=!0},scroll(C){Ue=tn(C,0,Go.length-1),kt=!0},still(C){Ct=C,kt=!0},pointer(C,B){if(Ct)return;let G=Math.abs(C-Kt)*2;Kt=C,ni=B,Ue<1.6&&(r.uRip.value.set((C-(Pe<1e3?0:.42))*7,2.2),nn=Math.min(1,nn+G*.5))},tap(C,B){Ct||(r.uRip.value.set((C-(Pe<1e3?0:.42))*7,1.6),nn=1,kt=!0)},drag(C){Bn=tn(Bn+C,-.62,.62),kt=!0},select(C){Xi=C,kt=!0},frame(C,B,G=-1,ie=0){Ee=Ue=C,le=B,Ln=G;for(let $=0;$<4;$++)si[$]=$===G?1:0;Qn=Bn=ie,ns()},destroy(){cancelAnimationFrame(ct),k.disconnect(),t.dispose()}}}return ph(Yp);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
