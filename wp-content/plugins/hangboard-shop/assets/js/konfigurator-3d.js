var Di={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ni={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ff=0,oh=1,Of=2;var ro=1,ka=2,Hr=3,Fn=0,Be=1,ln=2,er=0,Wr=1,ah=2,ch=3,lh=4,Bf=5;var nr=100,zf=101,kf=102,Vf=103,Gf=104,Hf=200,Wf=201,Xf=202,qf=203,hh=204,uh=205,Yf=206,Zf=207,$f=208,Jf=209,Kf=210,jf=211,Qf=212,td=213,ed=214,ua=0,fa=1,da=2,Ir=3,pa=4,ma=5,ga=6,_a=7,Va=0,nd=1,id=2,Qn=0,fh=1,dh=2,ph=3,so=4,mh=5,gh=6,_h=7;var xh=300,ir=301,Xr=302,Ga=303,Ha=304,Lr=1e3,Zn=1001,xa=1002,Ye=1003,rd=1004;var oo=1005;var on=1006,Wa=1007;var mi=1008;var hn=1009,yh=1010,vh=1011,qr=1012,Xa=1013,On=1014,En=1015,Bn=1016,qa=1017,Ya=1018,rr=1020,Sh=35902,Mh=35899,bh=1021,Th=1022,zn=1023,di=1026,gi=1027,Za=1028,$a=1029,Ui=1030,Ja=1031;var Ka=1033,ao=33776,co=33777,lo=33778,ho=33779,ja=35840,Qa=35841,tc=35842,ec=35843,nc=36196,ic=37492,rc=37496,sc=37488,oc=37489,uo=37490,ac=37491,cc=37808,lc=37809,hc=37810,uc=37811,fc=37812,dc=37813,pc=37814,mc=37815,gc=37816,_c=37817,xc=37818,yc=37819,vc=37820,Sc=37821,Mc=36492,bc=36494,Tc=36495,wc=36283,Ac=36284,fo=36285,Ec=36286;var Cs=2300,ya=2301,la=2302,$l=2303,Jl=2400,Kl=2401,jl=2402;var sd=3200;var po=0,od=1,kn="",sn="srgb",Ps="srgb-linear",Is="linear",ge="srgb";var ha=7680;var ad=519,cd=512,ld=513,hd=514,wh=515,ud=516,fd=517,Ah=518,Eh=519,dd=35044;var Rh="300 es",wn=2e3,Dr=2001;function Vm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pd(){let i=Ls("canvas");return i.style.display="block",i}var of={},Nr=null;function Ch(...i){let t="THREE."+i.shift();Nr?Nr("log",t,...i):console.log(t,...i)}function md(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=md(i);let t="THREE."+i.shift();if(Nr)Nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=md(i);let t="THREE."+i.shift();if(Nr)Nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ji(...i){let t=i.join(" ");t in of||(of[t]=!0,Ot(...i))}function gd(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var _d={[ua]:ua,[da]:ga,[pa]:pa,[Ir]:ma,[fa]:fa,[ga]:da,[_a]:_a,[ma]:Ir},Nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],af=1234567,Es=Math.PI/180,Ur=180/Math.PI;function Yr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function Ph(i,t){return(i%t+t)%t}function Hm(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Wm(i,t,e){return i!==t?(e-i)/(t-i):0}function Rs(i,t,e){return(1-e)*i+e*t}function Xm(i,t,e,n){return Rs(i,t,1-Math.exp(-e*n))}function qm(i,t=1){return t-Math.abs(Ph(i,t*2)-t)}function Ym(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Zm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $m(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Jm(i,t){return i+Math.random()*(t-i)}function Km(i){return i*(.5-Math.random())}function jm(i){i!==void 0&&(af=i);let t=af+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qm(i){return i*Es}function tg(i){return i*Ur}function eg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ng(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ih(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ig(i,t,e,n,r){let s=Math.cos,o=Math.sin,a=s(e/2),h=o(e/2),u=s((t+n)/2),d=o((t+n)/2),m=s((t-n)/2),p=o((t-n)/2),g=s((n-t)/2),x=o((n-t)/2);switch(r){case"XYX":i.set(a*d,h*m,h*p,a*u);break;case"YZY":i.set(h*p,a*d,h*m,a*u);break;case"ZXZ":i.set(h*m,h*p,a*d,a*u);break;case"XZX":i.set(a*d,h*x,h*g,a*u);break;case"YXY":i.set(h*g,a*d,h*x,a*u);break;case"ZYZ":i.set(h*x,h*g,a*d,a*u);break;default:Ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Lh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xd(i,t){if(t.constructor===Float32Array)return i;let e=Lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yd(i,t){if(t.constructor===Float32Array)return i;let e=Lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Dh={DEG2RAD:Es,RAD2DEG:Ur,generateUUID:Yr,clamp:Yt,euclideanModulo:Ph,mapLinear:Hm,inverseLerp:Wm,lerp:Rs,damp:Xm,pingpong:qm,smoothstep:Ym,smootherstep:Zm,randInt:$m,randFloat:Jm,randFloatSpread:Km,seededRandom:jm,degToRad:Qm,radToDeg:tg,isPowerOfTwo:eg,ceilPowerOfTwo:ng,floorPowerOfTwo:Ih,setQuaternionFromProperEuler:ig,normalize:yd,denormalize:xd},Bh=class Bh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bh.prototype.isVector2=!0;var wt=Bh,gn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let h=n[r+0],u=n[r+1],d=n[r+2],m=n[r+3],p=s[o+0],g=s[o+1],x=s[o+2],T=s[o+3];if(m!==T||h!==p||u!==g||d!==x){let _=h*p+u*g+d*x+m*T;_<0&&(p=-p,g=-g,x=-x,T=-T,_=-_);let y=1-a;if(_<.9995){let S=Math.acos(_),f=Math.sin(S);y=Math.sin(y*S)/f,a=Math.sin(a*S)/f,h=h*y+p*a,u=u*y+g*a,d=d*y+x*a,m=m*y+T*a}else{h=h*y+p*a,u=u*y+g*a,d=d*y+x*a,m=m*y+T*a;let S=1/Math.sqrt(h*h+u*u+d*d+m*m);h*=S,u*=S,d*=S,m*=S}}t[e]=h,t[e+1]=u,t[e+2]=d,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],h=n[r+1],u=n[r+2],d=n[r+3],m=s[o],p=s[o+1],g=s[o+2],x=s[o+3];return t[e]=a*x+d*m+h*g-u*p,t[e+1]=h*x+d*p+u*m-a*g,t[e+2]=u*x+d*g+a*p-h*m,t[e+3]=d*x-a*m-h*p-u*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,h=Math.sin,u=a(n/2),d=a(r/2),m=a(s/2),p=h(n/2),g=h(r/2),x=h(s/2);switch(o){case"XYZ":this._x=p*d*m+u*g*x,this._y=u*g*m-p*d*x,this._z=u*d*x+p*g*m,this._w=u*d*m-p*g*x;break;case"YXZ":this._x=p*d*m+u*g*x,this._y=u*g*m-p*d*x,this._z=u*d*x-p*g*m,this._w=u*d*m+p*g*x;break;case"ZXY":this._x=p*d*m-u*g*x,this._y=u*g*m+p*d*x,this._z=u*d*x+p*g*m,this._w=u*d*m-p*g*x;break;case"ZYX":this._x=p*d*m-u*g*x,this._y=u*g*m+p*d*x,this._z=u*d*x-p*g*m,this._w=u*d*m+p*g*x;break;case"YZX":this._x=p*d*m+u*g*x,this._y=u*g*m+p*d*x,this._z=u*d*x-p*g*m,this._w=u*d*m-p*g*x;break;case"XZY":this._x=p*d*m-u*g*x,this._y=u*g*m-p*d*x,this._z=u*d*x+p*g*m,this._w=u*d*m+p*g*x;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],h=e[9],u=e[2],d=e[6],m=e[10],p=n+a+m;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(d-h)*g,this._y=(s-u)*g,this._z=(o-r)*g}else if(n>a&&n>m){let g=2*Math.sqrt(1+n-a-m);this._w=(d-h)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+u)/g}else if(a>m){let g=2*Math.sqrt(1+a-n-m);this._w=(s-u)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(h+d)/g}else{let g=2*Math.sqrt(1+m-n-a);this._w=(o-r)/g,this._x=(s+u)/g,this._y=(h+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,h=e._y,u=e._z,d=e._w;return this._x=n*d+o*a+r*u-s*h,this._y=r*d+o*h+s*a-n*u,this._z=s*d+o*u+n*h-r*a,this._w=o*d-n*a-r*h-s*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let h=1-e;if(a<.9995){let u=Math.acos(a),d=Math.sin(u);h=Math.sin(h*u)/d,e=Math.sin(e*u)/d,this._x=this._x*h+n*e,this._y=this._y*h+r*e,this._z=this._z*h+s*e,this._w=this._w*h+o*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+r*e,this._z=this._z*h+s*e,this._w=this._w*h+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zh=class zh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,h=t.w,u=2*(o*r-a*n),d=2*(a*e-s*r),m=2*(s*n-o*e);return this.x=e+h*u+o*m-a*d,this.y=n+h*d+a*u-s*m,this.z=r+h*m+s*d-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,h=e.z;return this.x=r*h-s*a,this.y=s*o-n*h,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rl.copy(this).projectOnVector(t),this.sub(Rl)}reflect(t){return this.sub(Rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zh.prototype.isVector3=!0;var N=zh,Rl=new N,cf=new gn,kh=class kh{constructor(t,e,n,r,s,o,a,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,h,u)}set(t,e,n,r,s,o,a,h,u){let d=this.elements;return d[0]=t,d[1]=r,d[2]=a,d[3]=e,d[4]=s,d[5]=h,d[6]=n,d[7]=o,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],h=n[6],u=n[1],d=n[4],m=n[7],p=n[2],g=n[5],x=n[8],T=r[0],_=r[3],y=r[6],S=r[1],f=r[4],c=r[7],v=r[2],l=r[5],M=r[8];return s[0]=o*T+a*S+h*v,s[3]=o*_+a*f+h*l,s[6]=o*y+a*c+h*M,s[1]=u*T+d*S+m*v,s[4]=u*_+d*f+m*l,s[7]=u*y+d*c+m*M,s[2]=p*T+g*S+x*v,s[5]=p*_+g*f+x*l,s[8]=p*y+g*c+x*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],h=t[6],u=t[7],d=t[8];return e*o*d-e*a*u-n*s*d+n*a*h+r*s*u-r*o*h}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],h=t[6],u=t[7],d=t[8],m=d*o-a*u,p=a*h-d*s,g=u*s-o*h,x=e*m+n*p+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/x;return t[0]=m*T,t[1]=(r*u-d*n)*T,t[2]=(a*n-r*o)*T,t[3]=p*T,t[4]=(d*e-r*h)*T,t[5]=(r*s-a*e)*T,t[6]=g*T,t[7]=(n*h-u*e)*T,t[8]=(o*e-n*s)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let h=Math.cos(s),u=Math.sin(s);return this.set(n*h,n*u,-n*(h*o+u*a)+o+t,-r*u,r*h,-r*(-u*o+h*a)+a+e,0,0,1),this}scale(t,e){return Ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cl.makeScale(t,e)),this}rotate(t){return Ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cl.makeRotation(-t)),this}translate(t,e){return Ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kh.prototype.isMatrix3=!0;var Ht=kh,Cl=new Ht,lf=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rg(){let i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ge&&(r.r=fi(r.r),r.g=fi(r.g),r.b=fi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(r.r=Pr(r.r),r.g=Pr(r.g),r.b=Pr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===kn?Is:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:t,whitePoint:n,transfer:Is,toXYZ:lf,fromXYZ:hf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:lf,fromXYZ:hf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var ae=rg();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pr,va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{pr===void 0&&(pr=Ls("canvas")),pr.width=t.width,pr.height=t.height;let r=pr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=pr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ls("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=fi(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sg=0,Fr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Pl(r[o].image)):s.push(Pl(r[o]))}else s=Pl(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Pl(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var og=0,Il=new N,an=class i extends Nn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zn,r=Zn,s=on,o=mi,a=zn,h=hn,u=i.DEFAULT_ANISOTROPY,d=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Yr(),this.name="",this.source=new Fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=h,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lr:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lr:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=xh;an.DEFAULT_ANISOTROPY=1;var Vh=class Vh{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,h=t.elements,u=h[0],d=h[4],m=h[8],p=h[1],g=h[5],x=h[9],T=h[2],_=h[6],y=h[10];if(Math.abs(d-p)<.01&&Math.abs(m-T)<.01&&Math.abs(x-_)<.01){if(Math.abs(d+p)<.1&&Math.abs(m+T)<.1&&Math.abs(x+_)<.1&&Math.abs(u+g+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let f=(u+1)/2,c=(g+1)/2,v=(y+1)/2,l=(d+p)/4,M=(m+T)/4,b=(x+_)/4;return f>c&&f>v?f<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(f),r=l/n,s=M/n):c>v?c<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(c),n=l/r,s=b/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=M/s,r=b/s),this.set(n,r,s,e),this}let S=Math.sqrt((_-x)*(_-x)+(m-T)*(m-T)+(p-d)*(p-d));return Math.abs(S)<.001&&(S=1),this.x=(_-x)/S,this.y=(m-T)/S,this.z=(p-d)/S,this.w=Math.acos((u+g+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vh.prototype.isVector4=!0;var fe=Vh,Sa=class extends Nn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new an({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Fr(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Sa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ds=class extends an{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ma=class extends an{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var za=class za{constructor(t,e,n,r,s,o,a,h,u,d,m,p,g,x,T,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,h,u,d,m,p,g,x,T,_)}set(t,e,n,r,s,o,a,h,u,d,m,p,g,x,T,_){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=r,y[1]=s,y[5]=o,y[9]=a,y[13]=h,y[2]=u,y[6]=d,y[10]=m,y[14]=p,y[3]=g,y[7]=x,y[11]=T,y[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new za().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/mr.setFromMatrixColumn(t,0).length(),s=1/mr.setFromMatrixColumn(t,1).length(),o=1/mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(r),u=Math.sin(r),d=Math.cos(s),m=Math.sin(s);if(t.order==="XYZ"){let p=o*d,g=o*m,x=a*d,T=a*m;e[0]=h*d,e[4]=-h*m,e[8]=u,e[1]=g+x*u,e[5]=p-T*u,e[9]=-a*h,e[2]=T-p*u,e[6]=x+g*u,e[10]=o*h}else if(t.order==="YXZ"){let p=h*d,g=h*m,x=u*d,T=u*m;e[0]=p+T*a,e[4]=x*a-g,e[8]=o*u,e[1]=o*m,e[5]=o*d,e[9]=-a,e[2]=g*a-x,e[6]=T+p*a,e[10]=o*h}else if(t.order==="ZXY"){let p=h*d,g=h*m,x=u*d,T=u*m;e[0]=p-T*a,e[4]=-o*m,e[8]=x+g*a,e[1]=g+x*a,e[5]=o*d,e[9]=T-p*a,e[2]=-o*u,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){let p=o*d,g=o*m,x=a*d,T=a*m;e[0]=h*d,e[4]=x*u-g,e[8]=p*u+T,e[1]=h*m,e[5]=T*u+p,e[9]=g*u-x,e[2]=-u,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){let p=o*h,g=o*u,x=a*h,T=a*u;e[0]=h*d,e[4]=T-p*m,e[8]=x*m+g,e[1]=m,e[5]=o*d,e[9]=-a*d,e[2]=-u*d,e[6]=g*m+x,e[10]=p-T*m}else if(t.order==="XZY"){let p=o*h,g=o*u,x=a*h,T=a*u;e[0]=h*d,e[4]=-m,e[8]=u*d,e[1]=p*m+T,e[5]=o*d,e[9]=g*m-x,e[2]=x*m-g,e[6]=a*d,e[10]=T*m+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ag,t,cg)}lookAt(t,e,n){let r=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),bi.crossVectors(n,pn),bi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),bi.crossVectors(n,pn)),bi.normalize(),zo.crossVectors(pn,bi),r[0]=bi.x,r[4]=zo.x,r[8]=pn.x,r[1]=bi.y,r[5]=zo.y,r[9]=pn.y,r[2]=bi.z,r[6]=zo.z,r[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],h=n[8],u=n[12],d=n[1],m=n[5],p=n[9],g=n[13],x=n[2],T=n[6],_=n[10],y=n[14],S=n[3],f=n[7],c=n[11],v=n[15],l=r[0],M=r[4],b=r[8],A=r[12],w=r[1],E=r[5],R=r[9],C=r[13],L=r[2],U=r[6],B=r[10],O=r[14],H=r[3],k=r[7],Z=r[11],Y=r[15];return s[0]=o*l+a*w+h*L+u*H,s[4]=o*M+a*E+h*U+u*k,s[8]=o*b+a*R+h*B+u*Z,s[12]=o*A+a*C+h*O+u*Y,s[1]=d*l+m*w+p*L+g*H,s[5]=d*M+m*E+p*U+g*k,s[9]=d*b+m*R+p*B+g*Z,s[13]=d*A+m*C+p*O+g*Y,s[2]=x*l+T*w+_*L+y*H,s[6]=x*M+T*E+_*U+y*k,s[10]=x*b+T*R+_*B+y*Z,s[14]=x*A+T*C+_*O+y*Y,s[3]=S*l+f*w+c*L+v*H,s[7]=S*M+f*E+c*U+v*k,s[11]=S*b+f*R+c*B+v*Z,s[15]=S*A+f*C+c*O+v*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],h=t[9],u=t[13],d=t[2],m=t[6],p=t[10],g=t[14],x=t[3],T=t[7],_=t[11],y=t[15],S=h*g-u*p,f=a*g-u*m,c=a*p-h*m,v=o*g-u*d,l=o*p-h*d,M=o*m-a*d;return e*(T*S-_*f+y*c)-n*(x*S-_*v+y*l)+r*(x*f-T*v+y*M)-s*(x*c-T*l+_*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],a=t[9],h=t[2],u=t[6],d=t[10];return e*(o*d-a*u)-n*(s*d-a*h)+r*(s*u-o*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],h=t[6],u=t[7],d=t[8],m=t[9],p=t[10],g=t[11],x=t[12],T=t[13],_=t[14],y=t[15],S=e*a-n*o,f=e*h-r*o,c=e*u-s*o,v=n*h-r*a,l=n*u-s*a,M=r*u-s*h,b=d*T-m*x,A=d*_-p*x,w=d*y-g*x,E=m*_-p*T,R=m*y-g*T,C=p*y-g*_,L=S*C-f*R+c*E+v*w-l*A+M*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return t[0]=(a*C-h*R+u*E)*U,t[1]=(r*R-n*C-s*E)*U,t[2]=(T*M-_*l+y*v)*U,t[3]=(p*l-m*M-g*v)*U,t[4]=(h*w-o*C-u*A)*U,t[5]=(e*C-r*w+s*A)*U,t[6]=(_*c-x*M-y*f)*U,t[7]=(d*M-p*c+g*f)*U,t[8]=(o*R-a*w+u*b)*U,t[9]=(n*w-e*R-s*b)*U,t[10]=(x*l-T*c+y*S)*U,t[11]=(m*c-d*l-g*S)*U,t[12]=(a*A-o*E-h*b)*U,t[13]=(e*E-n*A+r*b)*U,t[14]=(T*f-x*v-_*S)*U,t[15]=(d*v-m*f+p*S)*U,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,h=t.z,u=s*o,d=s*a;return this.set(u*o+n,u*a-r*h,u*h+r*a,0,u*a+r*h,d*a+n,d*h-r*o,0,u*h-r*a,d*h+r*o,s*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,h=e._w,u=s+s,d=o+o,m=a+a,p=s*u,g=s*d,x=s*m,T=o*d,_=o*m,y=a*m,S=h*u,f=h*d,c=h*m,v=n.x,l=n.y,M=n.z;return r[0]=(1-(T+y))*v,r[1]=(g+c)*v,r[2]=(x-f)*v,r[3]=0,r[4]=(g-c)*l,r[5]=(1-(p+y))*l,r[6]=(_+S)*l,r[7]=0,r[8]=(x+f)*M,r[9]=(_-S)*M,r[10]=(1-(p+T))*M,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=mr.set(r[0],r[1],r[2]).length(),a=mr.set(r[4],r[5],r[6]).length(),h=mr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),In.copy(this);let u=1/o,d=1/a,m=1/h;return In.elements[0]*=u,In.elements[1]*=u,In.elements[2]*=u,In.elements[4]*=d,In.elements[5]*=d,In.elements[6]*=d,In.elements[8]*=m,In.elements[9]*=m,In.elements[10]*=m,e.setFromRotationMatrix(In),n.x=o,n.y=a,n.z=h,this}makePerspective(t,e,n,r,s,o,a=wn,h=!1){let u=this.elements,d=2*s/(e-t),m=2*s/(n-r),p=(e+t)/(e-t),g=(n+r)/(n-r),x,T;if(h)x=s/(o-s),T=o*s/(o-s);else if(a===wn)x=-(o+s)/(o-s),T=-2*o*s/(o-s);else if(a===Dr)x=-o/(o-s),T=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=d,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=m,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=T,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=wn,h=!1){let u=this.elements,d=2/(e-t),m=2/(n-r),p=-(e+t)/(e-t),g=-(n+r)/(n-r),x,T;if(h)x=1/(o-s),T=o/(o-s);else if(a===wn)x=-2/(o-s),T=-(o+s)/(o-s);else if(a===Dr)x=-1/(o-s),T=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=d,u[4]=0,u[8]=0,u[12]=p,u[1]=0,u[5]=m,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=x,u[14]=T,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};za.prototype.isMatrix4=!0;var Bt=za,mr=new N,In=new Bt,ag=new N(0,0,0),cg=new N(1,1,1),bi=new N,zo=new N,pn=new N,uf=new Bt,ff=new gn,$n=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],h=r[1],u=r[5],d=r[9],m=r[2],p=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Yt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,g),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ff.setFromEuler(this),this.setFromQuaternion(ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lg=0,df=new N,gr=new gn,oi=new Bt,ko=new N,vs=new N,hg=new N,ug=new gn,pf=new N(1,0,0),mf=new N(0,1,0),gf=new N(0,0,1),_f={type:"added"},fg={type:"removed"},_r={type:"childadded",child:null},Ll={type:"childremoved",child:null},Ze=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new $n,n=new gn,r=new N(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Ht}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(pf,t)}rotateY(t){return this.rotateOnAxis(mf,t)}rotateZ(t){return this.rotateOnAxis(gf,t)}translateOnAxis(t,e){return df.copy(t).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pf,t)}translateY(t){return this.translateOnAxis(mf,t)}translateZ(t){return this.translateOnAxis(gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ko.copy(t):ko.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(vs,ko,this.up):oi.lookAt(ko,vs,this.up),this.quaternion.setFromRotationMatrix(oi),r&&(oi.extractRotation(r.matrixWorld),gr.setFromRotationMatrix(oi),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_f),_r.child=t,this.dispatchEvent(_r),_r.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fg),Ll.child=t,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_f),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,hg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,ug,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let u=0,d=h.length;u<d;u++){let m=h[u];s(t.shapes,m)}else s(t.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,u=this.material.length;h<u;h++)a.push(s(t.materials,this.material[h]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];r.animations.push(s(t.animations,h))}}if(e){let a=o(t.geometries),h=o(t.materials),u=o(t.textures),d=o(t.images),m=o(t.shapes),p=o(t.skeletons),g=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){let h=[];for(let u in a){let d=a[u];delete d.metadata,h.push(d)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ze.DEFAULT_UP=new N(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},dg={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let T of t.hand.values()){let _=e.getJointPose(T,n),y=this._getHandJoint(u,T);_!==null&&(y.matrix.fromArray(_.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=_.radius),y.visible=_!==null}let d=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],p=d.position.distanceTo(m.position),g=.02,x=.005;u.inputState.pinching&&p>g+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&p<=g-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dg)))}return a!==null&&(a.visible=r!==null),h!==null&&(h.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function Dl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ae.workingColorSpace){if(t=Ph(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Dl(o,s,t+1/3),this.g=Dl(o,s,t),this.b=Dl(o,s,t-1/3)}return ae.colorSpaceToWorking(this,r),this}setStyle(t,e=sn){function n(s){s!==void 0&&parseFloat(s)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=vd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return ae.workingToColorSpace(Qe.copy(this),t),Math.round(Yt(Qe.r*255,0,255))*65536+Math.round(Yt(Qe.g*255,0,255))*256+Math.round(Yt(Qe.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,r=Qe.g,s=Qe.b,o=Math.max(n,r,s),a=Math.min(n,r,s),h,u,d=(a+o)/2;if(a===o)h=0,u=0;else{let m=o-a;switch(u=d<=.5?m/(o+a):m/(2-o-a),o){case n:h=(r-s)/m+(r<s?6:0);break;case r:h=(s-n)/m+2;break;case s:h=(n-r)/m+4;break}h/=6}return t.h=h,t.s=u,t.l=d,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=sn){ae.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,r=Qe.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(Vo);let n=Rs(Ti.h,Vo.h,e),r=Rs(Ti.s,Vo.s,e),s=Rs(Ti.l,Vo.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new qt;qt.NAMES=vd;var Ki=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ln=new N,ai=new N,Nl=new N,ci=new N,xr=new N,yr=new N,xf=new N,Ul=new N,Fl=new N,Ol=new N,Bl=new fe,zl=new fe,kl=new fe,Me=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Ln.subVectors(t,e),r.cross(Ln);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Ln.subVectors(r,e),ai.subVectors(n,e),Nl.subVectors(t,e);let o=Ln.dot(Ln),a=Ln.dot(ai),h=Ln.dot(Nl),u=ai.dot(ai),d=ai.dot(Nl),m=o*u-a*a;if(m===0)return s.set(0,0,0),null;let p=1/m,g=(u*h-a*d)*p,x=(o*d-a*h)*p;return s.set(1-g-x,x,g)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,r,s,o,a,h){return this.getBarycoord(t,e,n,r,ci)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,ci.x),h.addScaledVector(o,ci.y),h.addScaledVector(a,ci.z),h)}static getInterpolatedAttribute(t,e,n,r,s,o){return Bl.setScalar(0),zl.setScalar(0),kl.setScalar(0),Bl.fromBufferAttribute(t,e),zl.fromBufferAttribute(t,n),kl.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Bl,s.x),o.addScaledVector(zl,s.y),o.addScaledVector(kl,s.z),o}static isFrontFacing(t,e,n,r){return Ln.subVectors(n,e),ai.subVectors(t,e),Ln.cross(ai).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Ln.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;xr.subVectors(r,n),yr.subVectors(s,n),Ul.subVectors(t,n);let h=xr.dot(Ul),u=yr.dot(Ul);if(h<=0&&u<=0)return e.copy(n);Fl.subVectors(t,r);let d=xr.dot(Fl),m=yr.dot(Fl);if(d>=0&&m<=d)return e.copy(r);let p=h*m-d*u;if(p<=0&&h>=0&&d<=0&&h-d>0)return o=h/(h-d),e.copy(n).addScaledVector(xr,o);Ol.subVectors(t,s);let g=xr.dot(Ol),x=yr.dot(Ol);if(x>=0&&g<=x)return e.copy(s);let T=g*u-h*x;if(T<=0&&u>=0&&x<=0)return a=u/(u-x),e.copy(n).addScaledVector(yr,a);let _=d*x-g*m;if(_<=0&&m-d>=0&&g-x>=0)return xf.subVectors(s,r),a=(m-d)/(m-d+(g-x)),e.copy(r).addScaledVector(xf,a);let y=1/(_+T+p);return o=T*y,a=p*y,e.copy(n).addScaledVector(xr,o).addScaledVector(yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ae=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(s,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Go.copy(n.boundingBox)),Go.applyMatrix4(t.matrixWorld),this.union(Go)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ss),Ho.subVectors(this.max,Ss),vr.subVectors(t.a,Ss),Sr.subVectors(t.b,Ss),Mr.subVectors(t.c,Ss),wi.subVectors(Sr,vr),Ai.subVectors(Mr,Sr),qi.subVectors(vr,Mr);let e=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-qi.z,qi.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,qi.z,0,-qi.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-qi.y,qi.x,0];return!Vl(e,vr,Sr,Mr,Ho)||(e=[1,0,0,0,1,0,0,0,1],!Vl(e,vr,Sr,Mr,Ho))?!1:(Wo.crossVectors(wi,Ai),e=[Wo.x,Wo.y,Wo.z],Vl(e,vr,Sr,Mr,Ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new N,new N,new N,new N,new N,new N,new N,new N],Dn=new N,Go=new Ae,vr=new N,Sr=new N,Mr=new N,wi=new N,Ai=new N,qi=new N,Ss=new N,Ho=new N,Wo=new N,Yi=new N;function Vl(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Yi.fromArray(i,s);let a=r.x*Math.abs(Yi.x)+r.y*Math.abs(Yi.y)+r.z*Math.abs(Yi.z),h=t.dot(Yi),u=e.dot(Yi),d=n.dot(Yi);if(Math.max(-Math.max(h,u,d),Math.min(h,u,d))>a)return!1}return!0}var Oe=new N,Xo=new wt,pg=0,Xe=class extends Nn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dd,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?Lh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xo.fromBufferAttribute(this,e),Xo.applyMatrix3(t),this.setXY(e,Xo.x,Xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yd(t,this.array)}};var Us=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fs=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qe=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},mg=new Ae,Ms=new N,Gl=new N,Ri=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mg.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);let e=Ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ms,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(Gl)),this.expandByPoint(Ms.copy(t.center).sub(Gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gg=0,Tn=new Bt,Hl=new Ze,br=new N,mn=new Ae,bs=new Ae,We=new N,Un=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vm(t)?Fs:Us)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ht().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return Hl.lookAt(t),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ae);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];bs.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(mn.min,bs.min),mn.expandByPoint(We),We.addVectors(mn.max,bs.max),mn.expandByPoint(We)):(mn.expandByPoint(bs.min),mn.expandByPoint(bs.max))}mn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)We.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(We));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],h=this.morphTargetsRelative;for(let u=0,d=a.count;u<d;u++)We.fromBufferAttribute(a,u),h&&(br.fromBufferAttribute(t,u),We.add(br)),r=Math.max(r,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],h=[],u=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new N,h[A]=new N;let d=new N,m=new N,p=new N,g=new wt,x=new wt,T=new wt,_=new N,y=new N;function S(A,w,E){u[A]=u[w]=u[E]=1,d.fromBufferAttribute(n,A),m.fromBufferAttribute(n,w),p.fromBufferAttribute(n,E),g.fromBufferAttribute(s,A),x.fromBufferAttribute(s,w),T.fromBufferAttribute(s,E),m.sub(d),p.sub(d),x.sub(g),T.sub(g);let R=1/(x.x*T.y-T.x*x.y);isFinite(R)&&(_.copy(m).multiplyScalar(T.y).addScaledVector(p,-x.y).multiplyScalar(R),y.copy(p).multiplyScalar(x.x).addScaledVector(m,-T.x).multiplyScalar(R),a[A].add(_),a[w].add(_),a[E].add(_),h[A].add(y),h[w].add(y),h[E].add(y))}let f=this.groups;f.length===0&&(f=[{start:0,count:t.count}]);for(let A=0,w=f.length;A<w;++A){let E=f[A],R=E.start,C=E.count;for(let L=R,U=R+C;L<U;L+=3)S(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let c=new N,v=new N,l=new N,M=new N;function b(A){l.fromBufferAttribute(r,A),M.copy(l);let w=a[A];c.copy(w),c.sub(l.multiplyScalar(l.dot(w))).normalize(),v.crossVectors(M,w);let R=v.dot(h[A])<0?-1:1;o.setXYZW(A,c.x,c.y,c.z,R)}for(let A=0,w=n.count;A<w;++A)u[A]&&b(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let r=new N,s=new N,o=new N,a=new N,h=new N,u=new N,d=new N,m=new N;if(t)for(let p=0,g=t.count;p<g;p+=3){let x=t.getX(p+0),T=t.getX(p+1),_=t.getX(p+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,T),o.fromBufferAttribute(e,_),d.subVectors(o,s),m.subVectors(r,s),d.cross(m),a.fromBufferAttribute(n,x),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,_),a.add(d),h.add(d),u.add(d),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(T,h.x,h.y,h.z),n.setXYZ(_,u.x,u.y,u.z)}else for(let p=0,g=e.count;p<g;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),d.subVectors(o,s),m.subVectors(r,s),d.cross(m),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,h){let u=a.array,d=a.itemSize,m=a.normalized,p=new u.constructor(h.length*d),g=0,x=0;for(let T=0,_=h.length;T<_;T++){a.isInterleavedBufferAttribute?g=h[T]*a.data.stride+a.offset:g=h[T]*d;for(let y=0;y<d;y++)p[x++]=u[g++]}return new Xe(p,d,m)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let h=r[a],u=t(h,n);e.setAttribute(a,u)}let s=this.morphAttributes;for(let a in s){let h=[],u=s[a];for(let d=0,m=u.length;d<m;d++){let p=u[d],g=t(p,n);h.push(g)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let u=n[h];t.data.attributes[h]=u.toJSON(t.data)}let r={},s=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],d=[];for(let m=0,p=u.length;m<p;m++){let g=u[m];d.push(g.toJSON(t.data))}d.length>0&&(r[h]=d,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let u in r){let d=r[u];this.setAttribute(u,d.clone(e))}let s=t.morphAttributes;for(let u in s){let d=[],m=s[u];for(let p=0,g=m.length;p<g;p++)d.push(m[p].clone(e));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,d=o.length;u<d;u++){let m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wl=new N,_g=new N,xg=new Ht,De=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Wl.subVectors(n,e).cross(_g.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Wl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xg.getNormalMatrix(t),r=this.coplanarPoint(Wl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yg=0,Jn=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=Wr,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=uh,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let h=s[a];delete h.metadata,o.push(h)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new De().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hi=new N,Xl=new N,qo=new N,Yo=new N,An=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Xl.copy(t).add(e).multiplyScalar(.5),qo.copy(e).sub(t).normalize(),Yo.copy(this.origin).sub(Xl);let s=t.distanceTo(e)*.5,o=-this.direction.dot(qo),a=Yo.dot(this.direction),h=-Yo.dot(qo),u=Yo.lengthSq(),d=Math.abs(1-o*o),m,p,g,x;if(d>0)if(m=o*h-a,p=o*a-h,x=s*d,m>=0)if(p>=-x)if(p<=x){let T=1/d;m*=T,p*=T,g=m*(m+o*p+2*a)+p*(o*m+p+2*h)+u}else p=s,m=Math.max(0,-(o*p+a)),g=-m*m+p*(p+2*h)+u;else p=-s,m=Math.max(0,-(o*p+a)),g=-m*m+p*(p+2*h)+u;else p<=-x?(m=Math.max(0,-(-o*s+a)),p=m>0?-s:Math.min(Math.max(-s,-h),s),g=-m*m+p*(p+2*h)+u):p<=x?(m=0,p=Math.min(Math.max(-s,-h),s),g=p*(p+2*h)+u):(m=Math.max(0,-(o*s+a)),p=m>0?s:Math.min(Math.max(-s,-h),s),g=-m*m+p*(p+2*h)+u);else p=o>0?-s:s,m=Math.max(0,-(o*p+a)),g=-m*m+p*(p+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(Xl).addScaledVector(qo,p),g}intersectSphere(t,e){if(t.radius<0)return null;hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),r=hi.dot(hi)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,h,u=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,p=this.origin;return u>=0?(n=(t.min.x-p.x)*u,r=(t.max.x-p.x)*u):(n=(t.max.x-p.x)*u,r=(t.min.x-p.x)*u),d>=0?(s=(t.min.y-p.y)*d,o=(t.max.y-p.y)*d):(s=(t.max.y-p.y)*d,o=(t.min.y-p.y)*d),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),m>=0?(a=(t.min.z-p.z)*m,h=(t.max.z-p.z)*m):(a=(t.max.z-p.z)*m,h=(t.min.z-p.z)*m),n>h||a>r)||((a>n||n!==n)&&(n=a),(h<r||r!==r)&&(r=h),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,a=this.direction,h=a.x,u=a.y,d=a.z,m=t.x-o.x,p=t.y-o.y,g=t.z-o.z,x=e.x-o.x,T=e.y-o.y,_=e.z-o.z,y=n.x-o.x,S=n.y-o.y,f=n.z-o.z,c=Math.abs(h),v=Math.abs(u),l=Math.abs(d),M,b,A,w,E,R,C,L,U,B,O,H;if(c>=v&&c>=l?(A=h,R=m,U=x,H=y,h>=0?(M=u,b=d,w=p,E=g,C=T,L=_,B=S,O=f):(M=d,b=u,w=g,E=p,C=_,L=T,B=f,O=S)):v>=l?(A=u,R=p,U=T,H=S,u>=0?(M=d,b=h,w=g,E=m,C=_,L=x,B=f,O=y):(M=h,b=d,w=m,E=g,C=x,L=_,B=y,O=f)):(A=d,R=g,U=_,H=f,d>=0?(M=h,b=u,w=m,E=p,C=x,L=T,B=y,O=S):(M=u,b=h,w=p,E=m,C=T,L=x,B=S,O=y)),A===0)return null;let k=M/A,Z=b/A,Y=1/A,nt=w-k*R,ht=E-Z*R,G=C-k*U,Q=L-Z*U,ct=B-k*H,ot=O-Z*H,it=ct*Q-ot*G,rt=nt*ot-ht*ct,bt=G*ht-Q*nt;if(r){if(it<0||rt<0||bt<0)return null}else if((it<0||rt<0||bt<0)&&(it>0||rt>0||bt>0))return null;let ut=it+rt+bt;if(ut===0)return null;let Lt=Y*(it*R+rt*U+bt*H);return(ut>0?Lt<0:Lt>0)?null:this.at(Lt/ut,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ba=class extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yf=new Bt,Zi=new An,Zo=new Ri,vf=new N,$o=new N,Jo=new N,Ko=new N,ql=new N,jo=new N,Sf=new N,Qo=new N,Re=class extends Ze{constructor(t=new Un,e=new ba){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){jo.set(0,0,0);for(let h=0,u=s.length;h<u;h++){let d=a[h],m=s[h];d!==0&&(ql.fromBufferAttribute(m,t),o?jo.addScaledVector(ql,d):jo.addScaledVector(ql.sub(e),d))}e.add(jo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zi.copy(t.ray).recast(t.near),!(Zo.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Zo,vf)===null||Zi.origin.distanceToSquared(vf)>(t.far-t.near)**2))&&(yf.copy(s).invert(),Zi.copy(t.ray).applyMatrix4(yf),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,h=s.attributes.position,u=s.attributes.uv,d=s.attributes.uv1,m=s.attributes.normal,p=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,T=p.length;x<T;x++){let _=p[x],y=o[_.materialIndex],S=Math.max(_.start,g.start),f=Math.min(a.count,Math.min(_.start+_.count,g.start+g.count));for(let c=S,v=f;c<v;c+=3){let l=a.getX(c),M=a.getX(c+1),b=a.getX(c+2);r=ta(this,y,t,n,u,d,m,l,M,b),r&&(r.faceIndex=Math.floor(c/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{let x=Math.max(0,g.start),T=Math.min(a.count,g.start+g.count);for(let _=x,y=T;_<y;_+=3){let S=a.getX(_),f=a.getX(_+1),c=a.getX(_+2);r=ta(this,o,t,n,u,d,m,S,f,c),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}else if(h!==void 0)if(Array.isArray(o))for(let x=0,T=p.length;x<T;x++){let _=p[x],y=o[_.materialIndex],S=Math.max(_.start,g.start),f=Math.min(h.count,Math.min(_.start+_.count,g.start+g.count));for(let c=S,v=f;c<v;c+=3){let l=c,M=c+1,b=c+2;r=ta(this,y,t,n,u,d,m,l,M,b),r&&(r.faceIndex=Math.floor(c/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{let x=Math.max(0,g.start),T=Math.min(h.count,g.start+g.count);for(let _=x,y=T;_<y;_+=3){let S=_,f=_+1,c=_+2;r=ta(this,o,t,n,u,d,m,S,f,c),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}}};function vg(i,t,e,n,r,s,o,a){let h;if(t.side===Be?h=n.intersectTriangle(o,s,r,!0,a):h=n.intersectTriangle(r,s,o,t.side===Fn,a),h===null)return null;Qo.copy(a),Qo.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Qo);return u<e.near||u>e.far?null:{distance:u,point:Qo.clone(),object:i}}function ta(i,t,e,n,r,s,o,a,h,u){i.getVertexPosition(a,$o),i.getVertexPosition(h,Jo),i.getVertexPosition(u,Ko);let d=vg(i,t,e,n,$o,Jo,Ko,Sf);if(d){let m=new N;Me.getBarycoord(Sf,$o,Jo,Ko,m),r&&(d.uv=Me.getInterpolatedAttribute(r,a,h,u,m,new wt)),s&&(d.uv1=Me.getInterpolatedAttribute(s,a,h,u,m,new wt)),o&&(d.normal=Me.getInterpolatedAttribute(o,a,h,u,m,new N),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a,b:h,c:u,normal:new N,materialIndex:0};Me.getNormal($o,Jo,Ko,p.normal),d.face=p,d.barycoord=m}return d}var Os=class extends an{constructor(t=null,e=1,n=1,r,s,o,a,h,u=Ye,d=Ye,m,p){super(null,o,a,h,u,d,r,s,m,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bs=class extends Xe{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new Bt,Mf=new Bt,ea=[],bf=new Ae,Sg=new Bt,Ts=new Re,ws=new Ri,zs=class extends Re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Sg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ae),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),bf.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(bf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),ws.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),t.ray.intersectsSphere(ws)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Tr),Mf.multiplyMatrices(n,Tr),Ts.matrixWorld=Mf,Ts.raycast(t,ea);for(let o=0,a=ea.length;o<a;o++){let h=ea[o];h.instanceId=s,h.object=this,e.push(h)}ea.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Os(new Float32Array(r*this.count),r,this.count,Za,En));let s=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let a=this.geometry.morphTargetsRelative?1:1-o,h=r*t;return s[h]=a,s.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$i=new Ri,Mg=new wt(.5,.5),na=new N,Ci=class{constructor(t=new De,e=new De,n=new De,r=new De,s=new De,o=new De){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],h=s[2],u=s[3],d=s[4],m=s[5],p=s[6],g=s[7],x=s[8],T=s[9],_=s[10],y=s[11],S=s[12],f=s[13],c=s[14],v=s[15];if(r[0].setComponents(u-o,g-d,y-x,v-S).normalize(),r[1].setComponents(u+o,g+d,y+x,v+S).normalize(),r[2].setComponents(u+a,g+m,y+T,v+f).normalize(),r[3].setComponents(u-a,g-m,y-T,v-f).normalize(),n)r[4].setComponents(h,p,_,c).normalize(),r[5].setComponents(u-h,g-p,y-_,v-c).normalize();else if(r[4].setComponents(u-h,g-p,y-_,v-c).normalize(),e===wn)r[5].setComponents(u+h,g+p,y+_,v+c).normalize();else if(e===Dr)r[5].setComponents(h,p,_,c).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);let e=Mg.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(na.x=r.normal.x>0?t.max.x:t.min.x,na.y=r.normal.y>0?t.max.y:t.min.y,na.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tf=new Bt,Ta=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Tf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ci),n[r].setFromProjectionMatrix(Tf,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Ci),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ks=class extends an{constructor(t=[],e=ir,n,r,s,o,a,h,u,d){super(t,e,n,r,s,o,a,h,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vs=class extends an{constructor(t,e,n,r,s,o,a,h,u){super(t,e,n,r,s,o,a,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends an{constructor(t,e,n=On,r,s,o,a=Ye,h=Ye,u,d=di,m=1){if(d!==di&&d!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:m};super(p,r,s,o,a,h,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gs=class extends pi{constructor(t,e=On,n=ir,r,s,o=Ye,a=Ye,h,u=di){let d={width:t,height:t,depth:1},m=[d,d,d,d,d,d];super(t,t,e,n,r,s,o,a,h,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Hs=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Kn=class i extends Un{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let h=[],u=[],d=[],m=[],p=0,g=0;x("z","y","x",-1,-1,n,e,t,o,s,0),x("z","y","x",1,-1,n,e,-t,o,s,1),x("x","z","y",1,1,t,n,e,r,o,2),x("x","z","y",1,-1,t,n,-e,r,o,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(h),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(m,2));function x(T,_,y,S,f,c,v,l,M,b,A){let w=c/M,E=v/b,R=c/2,C=v/2,L=l/2,U=M+1,B=b+1,O=0,H=0,k=new N;for(let Z=0;Z<B;Z++){let Y=Z*E-C;for(let nt=0;nt<U;nt++){let ht=nt*w-R;k[T]=ht*S,k[_]=Y*f,k[y]=L,u.push(k.x,k.y,k.z),k[T]=0,k[_]=0,k[y]=l>0?1:-1,d.push(k.x,k.y,k.z),m.push(nt/M),m.push(1-Z/b),O+=1}}for(let Z=0;Z<b;Z++)for(let Y=0;Y<M;Y++){let nt=p+Y+U*Z,ht=p+Y+U*(Z+1),G=p+(Y+1)+U*(Z+1),Q=p+(Y+1)+U*Z;h.push(nt,ht,Q),h.push(ht,G,Q),H+=6}a.addGroup(g,H,A),g+=H,p+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function bg(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=Sd(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,h,u;if(n&&(s=Rg(i,t,s,e)),i.length>80*e){a=i[0],h=i[1];let d=a,m=h;for(let p=e;p<r;p+=e){let g=i[p],x=i[p+1];g<a&&(a=g),x<h&&(h=x),g>d&&(d=g),x>m&&(m=x)}u=Math.max(d-a,m-h),u=u!==0?32767/u:0}return Ws(s,o,e,a,h,u,0),o}function Sd(i,t,e,n,r){let s;if(r===zg(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=wf(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=wf(o/n|0,i[o],i[o+1],s);return s&&Br(s,s.next)&&(qs(s),s=s.next),s}function ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Br(e,e.next)||Pe(e.prev,e,e.next)===0)){if(qs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ws(i,t,e,n,r,s,o){if(!i)return;!o&&s&&Dg(i,n,r,s);let a=i;for(;i.prev!==i.next;){let h=i.prev,u=i.next;if(s?wg(i,n,r,s):Tg(i)){t.push(h.i,i.i,u.i),qs(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=Ag(ji(i),t),Ws(i,t,e,n,r,s,2)):o===2&&Eg(i,t,e,n,r,s):Ws(ji(i),t,e,n,r,s,1);break}}}function Tg(i){let t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,a=t.y,h=e.y,u=n.y,d=Math.min(r,s,o),m=Math.min(a,h,u),p=Math.max(r,s,o),g=Math.max(a,h,u),x=n.next;for(;x!==t;){if(x.x>=d&&x.x<=p&&x.y>=m&&x.y<=g&&As(r,a,s,h,o,u,x.x,x.y)&&Pe(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function wg(i,t,e,n){let r=i.prev,s=i,o=i.next;if(Pe(r,s,o)>=0)return!1;let a=r.x,h=s.x,u=o.x,d=r.y,m=s.y,p=o.y,g=Math.min(a,h,u),x=Math.min(d,m,p),T=Math.max(a,h,u),_=Math.max(d,m,p),y=Ql(g,x,t,e,n),S=Ql(T,_,t,e,n),f=i.prevZ,c=i.nextZ;for(;f&&f.z>=y&&c&&c.z<=S;){if(f.x>=g&&f.x<=T&&f.y>=x&&f.y<=_&&f!==r&&f!==o&&As(a,d,h,m,u,p,f.x,f.y)&&Pe(f.prev,f,f.next)>=0||(f=f.prevZ,c.x>=g&&c.x<=T&&c.y>=x&&c.y<=_&&c!==r&&c!==o&&As(a,d,h,m,u,p,c.x,c.y)&&Pe(c.prev,c,c.next)>=0))return!1;c=c.nextZ}for(;f&&f.z>=y;){if(f.x>=g&&f.x<=T&&f.y>=x&&f.y<=_&&f!==r&&f!==o&&As(a,d,h,m,u,p,f.x,f.y)&&Pe(f.prev,f,f.next)>=0)return!1;f=f.prevZ}for(;c&&c.z<=S;){if(c.x>=g&&c.x<=T&&c.y>=x&&c.y<=_&&c!==r&&c!==o&&As(a,d,h,m,u,p,c.x,c.y)&&Pe(c.prev,c,c.next)>=0)return!1;c=c.nextZ}return!0}function Ag(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Br(n,r)&&bd(n,e,e.next,r)&&Xs(n,r)&&Xs(r,n)&&(t.push(n.i,e.i,r.i),qs(e),qs(e.next),e=i=r),e=e.next}while(e!==i);return ji(e)}function Eg(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fg(o,a)){let h=Td(o,a);o=ji(o,o.next),h=ji(h,h.next),Ws(o,t,e,n,r,s,0),Ws(h,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Rg(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,h=s<o-1?t[s+1]*n:i.length,u=Sd(i,a,h,n,!1);u===u.next&&(u.steiner=!0),r.push(Ug(u))}r.sort(Cg);for(let s=0;s<r.length;s++)e=Pg(r[s],e);return e}function Cg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Pg(i,t){let e=Ig(i,t);if(!e)return t;let n=Td(e,i);return ji(n,n.next),ji(e,e.next)}function Ig(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(Br(i,e))return e;do{if(Br(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let m=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>s&&(s=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,h=o.x,u=o.y,d=1/0;e=o;do{if(n>=e.x&&e.x>=h&&n!==e.x&&Md(r<u?n:s,r,h,u,r<u?s:n,r,e.x,e.y)){let m=Math.abs(r-e.y)/(n-e.x);Xs(e,i)&&(m<d||m===d&&(e.x>o.x||e.x===o.x&&Lg(o,e)))&&(o=e,d=m)}e=e.next}while(e!==a);return o}function Lg(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function Dg(i,t,e,n){let r=i;do r.z===0&&(r.z=Ql(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Ng(r)}function Ng(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let u=0;u<e&&(a++,o=o.nextZ,!!o);u++);let h=e;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,h--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Ql(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ug(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Md(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function As(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&Md(i,t,e,n,r,s,o,a)}function Fg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Og(i,t)&&(Xs(i,t)&&Xs(t,i)&&Bg(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||Br(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Br(i,t){return i.x===t.x&&i.y===t.y}function bd(i,t,e,n){let r=ra(Pe(i,t,e)),s=ra(Pe(i,t,n)),o=ra(Pe(e,n,i)),a=ra(Pe(e,n,t));return!!(r!==s&&o!==a||r===0&&ia(i,e,t)||s===0&&ia(i,n,t)||o===0&&ia(e,i,n)||a===0&&ia(e,t,n))}function ia(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ra(i){return i>0?1:i<0?-1:0}function Og(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&bd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Xs(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function Bg(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Td(i,t){let e=th(i.i,i.x,i.y),n=th(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function wf(i,t,e,n){let r=th(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function th(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zg(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var eh=class{static triangulate(t,e,n=2){return bg(t,e,n)}},zr=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Af(t),Ef(n,t);let o=t.length;e.forEach(Af);for(let h=0;h<e.length;h++)r.push(o),o+=e[h].length,Ef(n,e[h]);let a=eh.triangulate(n,r);for(let h=0;h<a.length;h+=3)s.push(a.slice(h,h+3));return s}};function Af(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ef(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Qi=class i extends Un{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),h=Math.floor(r),u=a+1,d=h+1,m=t/a,p=e/h,g=[],x=[],T=[],_=[];for(let y=0;y<d;y++){let S=y*p-o;for(let f=0;f<u;f++){let c=f*m-s;x.push(c,-S,0),T.push(0,0,1),_.push(f/a),_.push(1-y/h)}}for(let y=0;y<h;y++)for(let S=0;S<a;S++){let f=S+u*y,c=S+u*(y+1),v=S+1+u*(y+1),l=S+1+u*y;g.push(f,c,l),g.push(c,v,l)}this.setIndex(g),this.setAttribute("position",new qe(x,3)),this.setAttribute("normal",new qe(T,3)),this.setAttribute("uv",new qe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ys=class extends Jn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function sr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Rf(r))r.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Rf(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=sr(i[e]);for(let r in n)t[r]=n[r]}return t}function Rf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var wd={clone:sr,merge:en},Vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=kg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(r.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new N().fromArray(r.value);break;case"v4":this.uniforms[n].value=new fe().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Bt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wa=class extends jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tr=class extends Jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zs=class extends tr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var $s=class extends Jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Va,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Aa=class extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ra=class extends Pi{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],h=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kl:s=t,a=2*e-n;break;case jl:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Kl:o=t,h=2*n-e;break;case jl:o=1,h=n+r[1]-r[0];break;default:o=t-1,h=e}let u=(n-e)*.5,d=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(h-n),this._offsetPrev=s*d,this._offsetNext=o*d}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,u=h-a,d=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,g=this._weightNext,x=(n-e)/(r-e),T=x*x,_=T*x,y=-p*_+2*p*T-p*x,S=(1+p)*_+(-1.5-2*p)*T+(-.5+p)*x+1,f=(-1-g)*_+(1.5+g)*T+.5*x,c=g*_-g*T;for(let v=0;v!==a;++v)s[v]=y*o[d+v]+S*o[u+v]+f*o[h+v]+c*o[m+v];return s}},Ca=class extends Pi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,u=h-a,d=(n-e)/(r-e),m=1-d;for(let p=0;p!==a;++p)s[p]=o[u+p]*m+o[h+p]*d;return s}},Pa=class extends Pi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Ia=class extends Pi{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,u=h-a,d=this.inTangents,m=this.outTangents;if(!d||!m){let x=(n-e)/(r-e),T=1-x;for(let _=0;_!==a;++_)s[_]=o[u+_]*T+o[h+_]*x;return s}let p=a*2,g=t-1;for(let x=0;x!==a;++x){let T=o[u+x],_=o[h+x],y=g*p+x*2,S=m[y],f=m[y+1],c=t*p+x*2,v=d[c],l=d[c+1],M=Wg(n,e,S,v,r);s[x]=Ad(M,T,f,l,_)}return s}};function Ad(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function Hg(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function Wg(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let a=Ad(s,t,e,n,r)-i;if(Math.abs(a)<1e-10)break;let h=Hg(s,t,e,n,r);if(Math.abs(h)<1e-10)break;s=Math.max(0,Math.min(1,s-a/h))}return s}var xn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wr(e,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wr(t.times,Array),values:wr(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),sa(t.settings)&&(n.settings={inTangents:wr(t.settings.inTangents,Array),outTangents:wr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ia(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Cs:e=this.InterpolantFactoryMethodDiscrete;break;case ya:e=this.InterpolantFactoryMethodLinear;break;case la:e=this.InterpolantFactoryMethodSmooth;break;case $l:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return la;case this.InterpolantFactoryMethodBezier:return $l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;sa(this.settings)&&(Cf(this.settings.inTangents,t),Cf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;sa(this.settings)&&(Pf(this.settings.inTangents,t),Pf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){Xt("KeyframeTrack: Time is not a valid number.",this,a,h),t=!1;break}if(o!==null&&o>h){Xt("KeyframeTrack: Out of order keys.",this,a,h,o),t=!1;break}o=h}if(r!==void 0&&Gm(r))for(let a=0,h=r.length;a!==h;++a){let u=r[a];if(isNaN(u)){Xt("KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===la,s=t.length-1,o=1;for(let a=1;a<s;++a){let h=!1,u=t[a],d=t[a+1];if(u!==d&&(a!==1||u!==t[0]))if(r)h=!0;else{let m=a*n,p=m-n,g=m+n;for(let x=0;x!==n;++x){let T=e[m+x];if(T!==e[p+x]||T!==e[g+x]){h=!0;break}}}if(h){if(a!==o){t[o]=t[a];let m=a*n,p=o*n;for(let g=0;g!==n;++g)e[p+g]=e[m+g]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,h=o*n,u=0;u!==n;++u)e[h+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,sa(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Cf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Pf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=ya;var Ii=class extends xn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Cs;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends xn{constructor(t,e,n,r){super(t,e,n,r)}};La.prototype.ValueTypeName="color";var Da=class extends xn{constructor(t,e,n,r){super(t,e,n,r)}};Da.prototype.ValueTypeName="number";var Na=class extends Pi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-e)/(r-e),u=t*a;for(let d=u+a;u!==d;u+=4)gn.slerpFlat(s,0,o,u-a,o,u,h);return s}},Js=class extends xn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}};Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends xn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Cs;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends xn{constructor(t,e,n,r){super(t,e,n,r)}};Ua.prototype.ValueTypeName="vector";var Fa=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,a),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),h?h(d):d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,m){return u.push(d,m),this},this.removeHandler=function(d){let m=u.indexOf(d);return m!==-1&&u.splice(m,2),this},this.getHandler=function(d){for(let m=0,p=u.length;m<p;m+=2){let g=u[m],x=u[m+1];if(g.global&&(g.lastIndex=0),g.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ed=new Fa,Oa=class{constructor(t){this.manager=t!==void 0?t:Ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ks=class extends kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yl=new Bt,If=new N,Lf=new N,js=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;If.setFromMatrixPosition(t.matrixWorld),e.position.copy(If),Lf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Yl,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,h=r?r.x/s.x:0,u=r?r.y/s.y:0;t.coordinateSystem===Dr||t.reversedDepth?e.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),e.multiply(Yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oa=new N,aa=new gn,Yn=new N,Qs=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oa,aa,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,aa,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(oa,aa,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,aa,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ei=new N,Df=new wt,Nf=new wt,tn=class extends Qs{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Df,Nf),e.subVectors(Nf,Df)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Es*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/h,e-=o.offsetY*n/u,r*=o.width/h,n*=o.height/u}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var nh=class extends js{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},to=class extends kr{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new nh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},eo=class extends Qs{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,h=r-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=d*this.view.offsetY,h=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ih=class extends js{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ar=-90,Er=1,Vr=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new tn(Ar,Er,t,e);r.layers=this.layers,this.add(r);let s=new tn(Ar,Er,t,e);s.layers=this.layers,this.add(s);let o=new tn(Ar,Er,t,e);o.layers=this.layers,this.add(o);let a=new tn(Ar,Er,t,e);a.layers=this.layers,this.add(a);let h=new tn(Ar,Er,t,e);h.layers=this.layers,this.add(h);let u=new tn(Ar,Er,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,h]=e;for(let u of e)this.remove(u);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,h,u,d]=this.children,m=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(m,p,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ba=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uh="\\[\\]\\.:\\/",Xg=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",qg="[^"+Uh.replace("\\.","")+"]",Yg=/((?:WC+[\/:])*)/.source.replace("WC",Fh),Zg=/(WCOD+)?/.source.replace("WCOD",qg),$g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),Kg=new RegExp("^"+Yg+Zg+$g+Jg+"$"),jg=["material","materials","bones","map"],rh=class{constructor(t,e,n){let r=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(t){let e=Kg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);jg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let h=n(a.children);if(h)return h}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[r];if(o===void 0){let u=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=rh;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oM=new Float32Array(1);var Gr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Yt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Gh=class Gh{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};Gh.prototype.isMatrix2=!0;var sh=Gh;var Uf=new N,ca=new N,Rr=new N,Cr=new N,Zl=new N,Qg=new N,t0=new N,ye=class{constructor(t=new N,e=new N){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Uf.subVectors(t,this.start),ca.subVectors(this.end,this.start);let n=ca.dot(ca);if(n===0)return 0;let s=ca.dot(Uf)/n;return e&&(s=Yt(s,0,1)),s}closestPointToPoint(t,e,n){let r=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(t,e=Qg,n=t0){let r=10000000000000001e-32,s,o,a=this.start,h=t.start,u=this.end,d=t.end;Rr.subVectors(u,a),Cr.subVectors(d,h),Zl.subVectors(a,h);let m=Rr.dot(Rr),p=Cr.dot(Cr),g=Cr.dot(Zl);if(m<=r&&p<=r)return e.copy(a),n.copy(h),e.distanceToSquared(n);if(m<=r)s=0,o=g/p,o=Yt(o,0,1);else{let x=Rr.dot(Zl);if(p<=r)o=0,s=Yt(-x/m,0,1);else{let T=Rr.dot(Cr),_=m*p-T*T;_!==0?s=Yt((T*g-x*p)/_,0,1):s=0,o=(T*s+g)/p,o<0?(o=0,s=Yt(-x/m,0,1)):o>1&&(o=1,s=Yt((T-x)/m,0,1))}}return e.copy(a).addScaledVector(Rr,s),n.copy(h).addScaledVector(Cr,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var io=class extends Nn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Oh(i,t,e,n){let r=e0(n);switch(e){case bh:return i*t;case Za:return i*t/r.components*r.byteLength;case $a:return i*t/r.components*r.byteLength;case Ui:return i*t*2/r.components*r.byteLength;case Ja:return i*t*2/r.components*r.byteLength;case Th:return i*t*3/r.components*r.byteLength;case zn:return i*t*4/r.components*r.byteLength;case Ka:return i*t*4/r.components*r.byteLength;case ao:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:case ec:return Math.max(i,16)*Math.max(t,8)/4;case ja:case tc:return Math.max(i,8)*Math.max(t,8)/2;case nc:case ic:case sc:case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rc:case uo:case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mc:case bc:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fo:case Ec:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function e0(i){switch(i){case hn:case yh:return{byteLength:1,components:1};case qr:case vh:case Bn:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case On:case Xa:case En:return{byteLength:4,components:1};case Sh:case Mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function $d(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function n0(i){let t=new WeakMap;function e(a,h){let u=a.array,d=a.usage,m=u.byteLength,p=i.createBuffer();i.bindBuffer(h,p),i.bufferData(h,u,d),a.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array!="undefined"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:m}}function n(a,h,u){let d=h.array,m=h.updateRanges;if(i.bindBuffer(u,a),m.length===0)i.bufferSubData(u,0,d);else{m.sort((g,x)=>g.start-x.start);let p=0;for(let g=1;g<m.length;g++){let x=m[p],T=m[g];T.start<=x.start+x.count+1?x.count=Math.max(x.count,T.start+T.count-x.start):(++p,m[p]=T)}m.length=p+1;for(let g=0,x=m.length;g<x;g++){let T=m[g];i.bufferSubData(u,T.start*d.BYTES_PER_ELEMENT,d,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=t.get(a);h&&(i.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=t.get(a);if(u===void 0)t.set(a,e(a,h));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,h),u.version=a.version}}return{get:r,remove:s,update:o}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r0=`#ifdef USE_ALPHAHASH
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
#endif`,s0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l0=`#ifdef USE_AOMAP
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
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A0=`#define PI 3.141592653589793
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
} // validated`,E0=`vec3 transformedNormal = objectNormal;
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
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",D0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H0=`#ifdef USE_GRADIENTMAP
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
}`,W0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z0=`#ifdef USE_ENVMAP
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
#endif`,$0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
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
#endif`,t_=`uniform sampler2D dfgLUT;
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
}`,e_=`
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
#endif`,n_=`#if defined( RE_IndirectDiffuse )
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,s_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f_=`#if defined( USE_POINTS_UV )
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
#endif`,d_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g_=`#if defined( USE_MORPHCOLORS )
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
#endif`,__=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`#ifdef USE_MORPHTARGETS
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
#endif`,y_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,w_=`#ifdef USE_NORMALMAP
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
#endif`,A_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V_=`float getShadowMask() {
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
}`,G_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,W_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J_=`#ifdef USE_TRANSMISSION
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
#endif`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform float backgroundBlurriness;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`#include <common>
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
}`,lx=`#if DEPTH_PACKING == 3200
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
}`,hx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,_x=`uniform vec3 diffuse;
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
}`,xx=`#define LAMBERT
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
}`,yx=`#define LAMBERT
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
}`,vx=`#define MATCAP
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
}`,Sx=`#define MATCAP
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
}`,Mx=`#define NORMAL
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
}`,bx=`#define NORMAL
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
}`,Tx=`#define PHONG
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
}`,wx=`#define PHONG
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
}`,Ax=`#define STANDARD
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
}`,Ex=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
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
}`,Px=`uniform float size;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Dx=`uniform vec3 color;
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
}`,Nx=`uniform float rotation;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:i0,alphahash_pars_fragment:r0,alphamap_fragment:s0,alphamap_pars_fragment:o0,alphatest_fragment:a0,alphatest_pars_fragment:c0,aomap_fragment:l0,aomap_pars_fragment:h0,batching_pars_vertex:u0,batching_vertex:f0,begin_vertex:d0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:_0,clipping_planes_fragment:x0,clipping_planes_pars_fragment:y0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:S0,color_fragment:M0,color_pars_fragment:b0,color_pars_vertex:T0,color_vertex:w0,common:A0,defaultnormal_vertex:E0,displacementmap_pars_vertex:R0,displacementmap_vertex:C0,emissivemap_fragment:P0,emissivemap_pars_fragment:I0,colorspace_fragment:L0,colorspace_pars_fragment:D0,envmap_fragment:N0,envmap_common_pars_fragment:U0,envmap_pars_fragment:F0,envmap_pars_vertex:O0,envmap_physical_pars_fragment:Z0,envmap_vertex:B0,fog_vertex:z0,fog_pars_vertex:k0,fog_fragment:V0,fog_pars_fragment:G0,gradientmap_pars_fragment:H0,lightmap_pars_fragment:W0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:Y0,lights_toon_fragment:$0,lights_toon_pars_fragment:J0,lights_phong_fragment:K0,lights_phong_pars_fragment:j0,lights_physical_fragment:Q0,lights_physical_pars_fragment:t_,lights_fragment_begin:e_,lights_fragment_maps:n_,lights_fragment_end:i_,lightprobes_pars_fragment:r_,logdepthbuf_fragment:s_,logdepthbuf_pars_fragment:o_,logdepthbuf_pars_vertex:a_,logdepthbuf_vertex:c_,map_fragment:l_,map_pars_fragment:h_,map_particle_fragment:u_,map_particle_pars_fragment:f_,metalnessmap_fragment:d_,metalnessmap_pars_fragment:p_,morphinstance_vertex:m_,morphcolor_vertex:g_,morphnormal_vertex:__,morphtarget_pars_vertex:x_,morphtarget_vertex:y_,normal_fragment_begin:v_,normal_fragment_maps:S_,normal_pars_fragment:M_,normal_pars_vertex:b_,normal_vertex:T_,normalmap_pars_fragment:w_,clearcoat_normal_fragment_begin:A_,clearcoat_normal_fragment_maps:E_,clearcoat_pars_fragment:R_,iridescence_pars_fragment:C_,opaque_fragment:P_,packing:I_,premultiplied_alpha_fragment:L_,project_vertex:D_,dithering_fragment:N_,dithering_pars_fragment:U_,roughnessmap_fragment:F_,roughnessmap_pars_fragment:O_,shadowmap_pars_fragment:B_,shadowmap_pars_vertex:z_,shadowmap_vertex:k_,shadowmask_pars_fragment:V_,skinbase_vertex:G_,skinning_pars_vertex:H_,skinning_vertex:W_,skinnormal_vertex:X_,specularmap_fragment:q_,specularmap_pars_fragment:Y_,tonemapping_fragment:Z_,tonemapping_pars_fragment:$_,transmission_fragment:J_,transmission_pars_fragment:K_,uv_pars_fragment:j_,uv_pars_vertex:Q_,uv_vertex:tx,worldpos_vertex:ex,background_vert:nx,background_frag:ix,backgroundCube_vert:rx,backgroundCube_frag:sx,cube_vert:ox,cube_frag:ax,depth_vert:cx,depth_frag:lx,distance_vert:hx,distance_frag:ux,equirect_vert:fx,equirect_frag:dx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:_x,meshlambert_vert:xx,meshlambert_frag:yx,meshmatcap_vert:vx,meshmatcap_frag:Sx,meshnormal_vert:Mx,meshnormal_frag:bx,meshphong_vert:Tx,meshphong_frag:wx,meshphysical_vert:Ax,meshphysical_frag:Ex,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Px,points_frag:Ix,shadow_vert:Lx,shadow_frag:Dx,sprite_vert:Nx,sprite_frag:Ux},St={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},ei={basic:{uniforms:en([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:en([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:en([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:en([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:en([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new qt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:en([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:en([St.points,St.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:en([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:en([St.common,St.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:en([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:en([St.sprite,St.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:en([St.common,St.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:en([St.lights,St.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};ei.physical={uniforms:en([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Rc={r:0,b:0,g:0},Fx=new Bt,Jd=new Ht;Jd.set(-1,0,0,0,1,0,0,0,1);function Ox(i,t,e,n,r,s){let o=new qt(0),a=r===!0?0:1,h,u,d=null,m=0,p=null;function g(S){let f=S.isScene===!0?S.background:null;if(f&&f.isTexture){let c=S.backgroundBlurriness>0;f=t.get(f,c)}return f}function x(S){let f=!1,c=g(S);c===null?_(o,a):c&&c.isColor&&(_(c,1),f=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||f)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(S,f){let c=g(f);c&&c.isCubeTexture?(u===void 0&&(u=new Re(new Kn(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:sr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(v,l,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=c,u.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(f.backgroundRotation)).transpose(),c.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Jd),u.material.toneMapped=ae.getTransfer(c.colorSpace)!==ge,(d!==c||m!==c.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=c,m=c.version,p=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):c&&c.isTexture&&(h===void 0&&(h=new Re(new Qi(2,2),new jn({name:"BackgroundMaterial",uniforms:sr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=c,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=ae.getTransfer(c.colorSpace)!==ge,c.matrixAutoUpdate===!0&&c.updateMatrix(),h.material.uniforms.uvTransform.value.copy(c.matrix),(d!==c||m!==c.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=c,m=c.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function _(S,f){S.getRGB(Rc,Nh(i)),e.buffers.color.setClear(Rc.r,Rc.g,Rc.b,f,s)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,f=1){o.set(S),a=f,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,_(o,a)},render:x,addToRenderList:T,dispose:y}}function Bx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(E,R,C,L,U){let B=!1,O=m(E,L,C,R);s!==O&&(s=O,u(s.object)),B=g(E,L,C,U),B&&x(E,L,C,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,c(E,R,C,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function h(){return i.createVertexArray()}function u(E){return i.bindVertexArray(E)}function d(E){return i.deleteVertexArray(E)}function m(E,R,C,L){let U=L.wireframe===!0,B=n[R.id];B===void 0&&(B={},n[R.id]=B);let O=E.isInstancedMesh===!0?E.id:0,H=B[O];H===void 0&&(H={},B[O]=H);let k=H[C.id];k===void 0&&(k={},H[C.id]=k);let Z=k[U];return Z===void 0&&(Z=p(h()),k[U]=Z),Z}function p(E){let R=[],C=[],L=[];for(let U=0;U<e;U++)R[U]=0,C[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:L,object:E,attributes:{},index:null}}function g(E,R,C,L){let U=s.attributes,B=R.attributes,O=0,H=C.getAttributes();for(let k in H)if(H[k].location>=0){let Y=U[k],nt=B[k];if(nt===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(nt=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(nt=E.instanceColor)),Y===void 0||Y.attribute!==nt||nt&&Y.data!==nt.data)return!0;O++}return s.attributesNum!==O||s.index!==L}function x(E,R,C,L){let U={},B=R.attributes,O=0,H=C.getAttributes();for(let k in H)if(H[k].location>=0){let Y=B[k];Y===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(Y=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(Y=E.instanceColor));let nt={};nt.attribute=Y,Y&&Y.data&&(nt.data=Y.data),U[k]=nt,O++}s.attributes=U,s.attributesNum=O,s.index=L}function T(){let E=s.newAttributes;for(let R=0,C=E.length;R<C;R++)E[R]=0}function _(E){y(E,0)}function y(E,R){let C=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;C[E]=1,L[E]===0&&(i.enableVertexAttribArray(E),L[E]=1),U[E]!==R&&(i.vertexAttribDivisor(E,R),U[E]=R)}function S(){let E=s.newAttributes,R=s.enabledAttributes;for(let C=0,L=R.length;C<L;C++)R[C]!==E[C]&&(i.disableVertexAttribArray(C),R[C]=0)}function f(E,R,C,L,U,B,O){O===!0?i.vertexAttribIPointer(E,R,C,U,B):i.vertexAttribPointer(E,R,C,L,U,B)}function c(E,R,C,L){T();let U=L.attributes,B=C.getAttributes(),O=R.defaultAttributeValues;for(let H in B){let k=B[H];if(k.location>=0){let Z=U[H];if(Z===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor)),Z!==void 0){let Y=Z.normalized,nt=Z.itemSize,ht=t.get(Z);if(ht===void 0)continue;let G=ht.buffer,Q=ht.type,ct=ht.bytesPerElement,ot=Q===i.INT||Q===i.UNSIGNED_INT||Z.gpuType===Xa;if(Z.isInterleavedBufferAttribute){let it=Z.data,rt=it.isInterleavedBuffer===!0?it.stride:it.itemSize,bt=Z.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let ut=0;ut<k.locationSize;ut++)y(k.location+ut,it.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let ut=0;ut<k.locationSize;ut++)_(k.location+ut);i.bindBuffer(i.ARRAY_BUFFER,G);for(let ut=0;ut<k.locationSize;ut++)f(k.location+ut,nt/k.locationSize,Q,Y,rt*ct,(bt+nt/k.locationSize*ut)*ct,ot)}else{if(Z.isInstancedBufferAttribute){for(let it=0;it<k.locationSize;it++)y(k.location+it,Z.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let it=0;it<k.locationSize;it++)_(k.location+it);i.bindBuffer(i.ARRAY_BUFFER,G);for(let it=0;it<k.locationSize;it++)f(k.location+it,nt/k.locationSize,Q,Y,nt*ct,nt/k.locationSize*it*ct,ot)}}else if(O!==void 0){let Y=O[H];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(k.location,Y);break;case 3:i.vertexAttrib3fv(k.location,Y);break;case 4:i.vertexAttrib4fv(k.location,Y);break;default:i.vertexAttrib1fv(k.location,Y)}}}}S()}function v(){A();for(let E in n){let R=n[E];for(let C in R){let L=R[C];for(let U in L){let B=L[U];for(let O in B)d(B[O].object),delete B[O];delete L[U]}}delete n[E]}}function l(E){if(n[E.id]===void 0)return;let R=n[E.id];for(let C in R){let L=R[C];for(let U in L){let B=L[U];for(let O in B)d(B[O].object),delete B[O];delete L[U]}}delete n[E.id]}function M(E){for(let R in n){let C=n[R];for(let L in C){let U=C[L];if(U[E.id]===void 0)continue;let B=U[E.id];for(let O in B)d(B[O].object),delete B[O];delete U[E.id]}}}function b(E){for(let R in n){let C=n[R],L=E.isInstancedMesh===!0?E.id:0,U=C[L];if(U!==void 0){for(let B in U){let O=U[B];for(let H in O)d(O[H].object),delete O[H];delete U[B]}delete C[L],Object.keys(C).length===0&&delete n[R]}}}function A(){w(),o=!0,s!==r&&(s=r,u(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:v,releaseStatesOfGeometry:l,releaseStatesOfObject:b,releaseStatesOfProgram:M,initAttributes:T,enableAttribute:_,disableUnusedAttributes:S}}function zx(i,t,e){let n;function r(h){n=h}function s(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function o(h,u,d){d!==0&&(i.drawArraysInstanced(n,h,u,d),e.update(u,n,d))}function a(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];e.update(p,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function kx(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(M){return!(M!==zn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let b=M===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==hn&&M!==En&&!b&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",d=h(u);d!==u&&(Ot("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),c=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),l=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:x,maxTextureSize:T,maxCubemapSize:_,maxAttributes:y,maxVertexUniforms:S,maxVaryings:f,maxFragmentUniforms:c,maxSamples:v,samples:l}}function Vx(i){let t=this,e=null,n=0,r=!1,s=!1,o=new De,a=new Ht,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let g=m.length!==0||p||n!==0||r;return r=p,n=m.length,g},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,p){e=d(m,p,0)},this.setState=function(m,p,g){let x=m.clippingPlanes,T=m.clipIntersection,_=m.clipShadows,y=i.get(m);if(!r||x===null||x.length===0||s&&!_)s?d(null):u();else{let S=s?0:n,f=S*4,c=y.clippingState||null;h.value=c,c=d(x,p,f,g);for(let v=0;v!==f;++v)c[v]=e[v];y.clippingState=c,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=S}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(m,p,g,x){let T=m!==null?m.length:0,_=null;if(T!==0){if(_=h.value,x!==!0||_===null){let y=g+T*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(_===null||_.length<y)&&(_=new Float32Array(y));for(let f=0,c=g;f!==T;++f,c+=4)o.copy(m[f]).applyMatrix4(S,a),o.normal.toArray(_,c),_[c+3]=o.constant}h.value=_,h.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,_}}var _o=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ks(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Kn(5,5,5),s=new jn({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:er});s.uniforms.tEquirect.value=e;let o=new Re(r,s),a=e.minFilter;return e.minFilter===mi&&(e.minFilter=on),new Vr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},Rd=256,Gx=3,Hx=20,Kd=256,jd=16,Wx=3,Xx=new N,qx=new qt,$r=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vr(1,10,null),this._boxMesh=new Re(new Kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=Xx}=s,h=this._renderer;this._setSize(o);let u=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let m=h.autoClear,p=h.autoClearColor,g=h.autoClearDepth,x=h.autoClearStencil,T=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,T===null&&(t.background=h.getClearColor(qx));let _=new Vr(n,r,d);return _.position.copy(a),_.update(h,t),h.autoClear=m,h.autoClearColor=p,h.autoClearDepth=g,h.autoClearStencil=x,t.background=T,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rd,Ih(t))}_fromTexture(t,e){t.mapping===ir||t.mapping===Xr?this._setSize(t.image.length===0?Rd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Cd(t,!1,!1),n=Math.log2(t)-Gx;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ir||t.mapping===Xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yx(),this._integrationMaterial=Zx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/jd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Wx)s.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let h=a>0?Math.log2(e)+.5*Math.log2(6/(Kd*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=h,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$x());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(s,0,n)}};function Cd(i,t,e){return new _o(i,{minFilter:mi,generateMipmaps:t,type:Bn,colorSpace:Ps,depthBuffer:e})}function xo(i,t,e){return new jn({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:Be,blending:er,depthTest:!1,depthWrite:!1})}function Yx(){return xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kd}u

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
	`)}function Zx(){return xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jd}},`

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
	`)}function $x(){return xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hx}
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
	`)}function Pd(){return xo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Id(){return xo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jx(i){let t=new WeakMap,e=new WeakMap,n=null;function r(p,g=!1){return p==null?null:g?o(p):s(p)}function s(p){if(p&&p.isTexture){let g=p.mapping;if(g===Ga||g===Ha)if(t.has(p)){let x=t.get(p).texture;return a(x,p.mapping)}else{let x=p.image;if(x&&x.height>0){let T=new _o(x.height);return T.fromEquirectangularTexture(i,p),t.set(p,T),p.addEventListener("dispose",u),a(T.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,x=g===Ga||g===Ha,T=g===ir||g===Xr;if(x||T){let _=e.get(p),y=_!==void 0?_.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==y)return n===null&&(n=new $r(i)),_=x?n.fromEquirectangular(p,_):n.fromCubemap(p,_),_.texture.pmremVersion=p.pmremVersion,e.set(p,_),_.texture;if(_!==void 0)return _.texture;{let S=p.image;return x&&S&&S.height>0||T&&S&&h(S)?(n===null&&(n=new $r(i)),_=x?n.fromEquirectangular(p):n.fromCubemap(p),_.texture.pmremVersion=p.pmremVersion,e.set(p,_),p.addEventListener("dispose",d),_.texture):null}}}return p}function a(p,g){return g===Ga?p.mapping=ir:g===Ha&&(p.mapping=Xr),p}function h(p){let g=0,x=6;for(let T=0;T<x;T++)p[T]!==void 0&&g++;return g===x}function u(p){let g=p.target;g.removeEventListener("dispose",u);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function d(p){let g=p.target;g.removeEventListener("dispose",d);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:m}}function Kx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Ji("WebGLRenderer: "+n+" extension not supported."),r}}}function jx(i,t,e,n){let r={},s=new WeakMap,o=new FinalizationRegistry(x=>delete r[x]);function a(x){h(x.target)}function h(x){x.index!==null&&t.remove(x.index);for(let _ in x.attributes)t.remove(x.attributes[_]);x.removeEventListener("dispose",a),delete r[x.id],o.unregister(x);let T=s.get(x);T&&(t.remove(T),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function u(x,T){return r[T.id]!==void 0||(T.addEventListener("dispose",a),r[T.id]=new WeakRef(T),o.register(T,T.id,T),e.memory.geometries++),T}function d(x){let T=x.attributes;for(let _ in T)t.update(T[_],i.ARRAY_BUFFER)}function m(x){let T=x.index,_=x.attributes.position,y=0;if(_===void 0)return;let S=T!==null?T.array.length:_.array.length/3-1,f=_.count>=65535?Fs:Us,c=new f(Math.ceil(S/3)*6,1),v=c.array;if(T!==null){let M=T.array;y=T.version;for(let b=0,A=0;b<S;b+=3){let w=M[b+0],E=M[b+1],R=M[b+2];v[A++]=w,v[A++]=E,v[A++]=E,v[A++]=R,v[A++]=R,v[A++]=w}}else{y=_.version;for(let M=0,b=0;M<S;M+=3){let A=M+0,w=M+1,E=M+2;v[b++]=A,v[b++]=w,v[b++]=w,v[b++]=E,v[b++]=E,v[b++]=A}}c.version=y;let l=s.get(x);l&&t.remove(l),s.set(x,c)}function p(x){let T=s.get(x);if(T){let _=x.index;_!==null&&T.version<_.version&&m(x)}else m(x);return s.get(x)}function g(){for(let x in r){let T=r[x].deref();T!==void 0&&h(T)}}return{get:u,update:d,getWireframeAttribute:p,dispose:g}}function Qx(i,t,e){let n;function r(m){n=m}let s,o;function a(m){s=m.type,o=m.bytesPerElement}function h(m,p){i.drawElements(n,p,s,m*o),e.update(p,n,1)}function u(m,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,m*o,g),e.update(p,n,g))}function d(m,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,m,0,g);let T=0;for(let _=0;_<g;_++)T+=p[_];e.update(T,n,1)}this.setMode=r,this.setIndex=a,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function ty(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:Xt("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function ey(i,t,e){let n=new WeakMap,r=new fe;function s(o,a,h){let u=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=d!==void 0?d.length:0,p=n.get(a);if(p===void 0||p.count!==m){let A=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,T=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],f=0;g===!0&&(f=1),x===!0&&(f=2),T===!0&&(f=3);let c=a.attributes.position.count*f,v=1;c>t.maxTextureSize&&(v=Math.ceil(c/t.maxTextureSize),c=t.maxTextureSize);let l=new Float32Array(c*v*4*m),M=new Ds(l,c,v,m);M.type=En,M.needsUpdate=!0;let b=f*4;for(let w=0;w<m;w++){let E=_[w],R=y[w],C=S[w],L=c*v*4*w;for(let U=0;U<E.count;U++){let B=U*b;g===!0&&(r.fromBufferAttribute(E,U),l[L+B+0]=r.x,l[L+B+1]=r.y,l[L+B+2]=r.z,l[L+B+3]=0),x===!0&&(r.fromBufferAttribute(R,U),l[L+B+4]=r.x,l[L+B+5]=r.y,l[L+B+6]=r.z,l[L+B+7]=0),T===!0&&(r.fromBufferAttribute(C,U),l[L+B+8]=r.x,l[L+B+9]=r.y,l[L+B+10]=r.z,l[L+B+11]=C.itemSize===4?r.w:1)}}p={count:m,texture:M,size:new wt(c,v)},n.set(a,p),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let T=0;T<u.length;T++)g+=u[T];let x=a.morphTargetsRelative?1:1-g;h.getUniforms().setValue(i,"morphTargetBaseInfluence",x),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function ny(i,t,e,n,r){let s=new WeakMap;function o(u){let d=r.render.frame,m=u.geometry,p=t.get(u,m);if(s.get(p)!==d&&(t.update(p),s.set(p,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),s.get(u)!==d&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,d))),u.isSkinnedMesh){let g=u.skeleton;s.get(g)!==d&&(g.update(),s.set(g,d))}return p}function a(){s=new WeakMap}function h(u){let d=u.target;d.removeEventListener("dispose",h),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:a}}var iy={[fh]:"LINEAR_TONE_MAPPING",[dh]:"REINHARD_TONE_MAPPING",[ph]:"CINEON_TONE_MAPPING",[so]:"ACES_FILMIC_TONE_MAPPING",[gh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[mh]:"CUSTOM_TONE_MAPPING"};function ry(i,t,e,n,r,s){let o=new _n(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,h=null,u=null,d=new Un;d.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new qe([0,2,0,0,2,0],2));let m=new wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Re(d,m),g=new eo(-1,1,1,-1,0,1),x=null,T=null,_=!1,y,S=null,f=[],c=!1;this.setSize=function(v,l){o.setSize(v,l),a!==null&&a.setSize(v,l),h!==null&&h.setSize(v,l);for(let M=0;M<f.length;M++){let b=f[M];b.setSize&&b.setSize(v,l)}},this.setEffects=function(v){f=v,c=f.length>0&&f[0].isRenderPass===!0;let l=o.width,M=o.height;f.length>0&&a===null&&(a=new _n(l,M,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),h=new _n(l,M,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&f.some(A=>A.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&u===null&&(u=new pi(l,M),s===!0&&(u.format=gi,u.type=rr)),o.dispose(),o.depthTexture=b?u:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let A=0;A<f.length;A++){let w=f[A];w.setSize&&w.setSize(l,M),b&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(u)}},this.begin=function(v,l){if(_||v.toneMapping===Qn&&f.length===0)return!1;if(S=l,l!==null){let M=l.width,b=l.height;(o.width!==M||o.height!==b)&&this.setSize(M,b)}return c===!1&&v.setRenderTarget(o),y=v.toneMapping,v.toneMapping=Qn,!0},this.hasRenderPass=function(){return c},this.end=function(v,l){v.toneMapping=y,_=!0;let M=o,b=a;for(let A=0;A<f.length;A++){let w=f[A];w.enabled!==!1&&(w.render(v,b,M,l),w.needsSwap!==!1&&(M=b,b=b===a?h:a))}if(x!==v.outputColorSpace||T!==v.toneMapping){x=v.outputColorSpace,T=v.toneMapping,m.defines={},ae.getTransfer(x)===ge&&(m.defines.SRGB_TRANSFER="");let A=iy[T];A&&(m.defines[A]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=M.texture,v.setRenderTarget(S),v.render(p,g),S=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),d.dispose(),m.dispose()}}var Qd=new an,tp=new pi(1,1),ep=new Gs(1),np=new Ds,ip=new Ma,rp=new ks,Ld=[],Dd=[],Nd=new Float32Array(16),Ud=new Float32Array(9),Fd=new Float32Array(4);function Jr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Ld[r];if(s===void 0&&(s=new Float32Array(r),Ld[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lc(i,t){let e=Dd[t];e===void 0&&(e=new Int32Array(t),Dd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function ly(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Fd.set(n),i.uniformMatrix2fv(this.addr,!1,Fd),ke(e,n)}}function hy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Ud.set(n),i.uniformMatrix3fv(this.addr,!1,Ud),ke(e,n)}}function uy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Nd.set(n),i.uniformMatrix4fv(this.addr,!1,Nd),ke(e,n)}}function fy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function gy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function Dc(i){return i.version===0&&(i.compareFunction=Eh,i.needsUpdate=!0),i}function vy(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Dc(tp):s=Qd,e.setTexture2D(t||s,r)}function Sy(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||ip,r)}function My(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Dc(ep):s=rp,e.setTextureCube(t||s,r)}function by(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||np,r)}function Ty(i){switch(i){case 5126:return sy;case 35664:return oy;case 35665:return ay;case 35666:return cy;case 35674:return ly;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return fy;case 35667:case 35671:return dy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return _y;case 36295:return xy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return My;case 36289:case 36303:case 36311:case 36292:return by}}function wy(i,t){i.uniform1fv(this.addr,t)}function Ay(i,t){let e=Jr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ey(i,t){let e=Jr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ry(i,t){let e=Jr(t,this.size,4);i.uniform4fv(this.addr,e)}function Cy(i,t){let e=Jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Py(i,t){let e=Jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Iy(i,t){let e=Jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ly(i,t){i.uniform1iv(this.addr,t)}function Dy(i,t){i.uniform2iv(this.addr,t)}function Ny(i,t){i.uniform3iv(this.addr,t)}function Uy(i,t){i.uniform4iv(this.addr,t)}function Fy(i,t){i.uniform1uiv(this.addr,t)}function Oy(i,t){i.uniform2uiv(this.addr,t)}function By(i,t){i.uniform3uiv(this.addr,t)}function zy(i,t){i.uniform4uiv(this.addr,t)}function ky(i,t,e){let n=this.cache,r=t.length,s=Lc(e,r);ze(n,s)||(i.uniform1iv(this.addr,s),ke(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Dc(tp):o=Qd;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function Vy(i,t,e){let n=this.cache,r=t.length,s=Lc(e,r);ze(n,s)||(i.uniform1iv(this.addr,s),ke(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||ip,s[o])}function Gy(i,t,e){let n=this.cache,r=t.length,s=Lc(e,r);ze(n,s)||(i.uniform1iv(this.addr,s),ke(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Dc(ep):o=rp;for(let a=0;a!==r;++a)e.setTextureCube(t[a]||o,s[a])}function Hy(i,t,e){let n=this.cache,r=t.length,s=Lc(e,r);ze(n,s)||(i.uniform1iv(this.addr,s),ke(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||np,s[o])}function Wy(i){switch(i){case 5126:return wy;case 35664:return Ay;case 35665:return Ey;case 35666:return Ry;case 35674:return Cy;case 35675:return Py;case 35676:return Iy;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return Ny;case 35669:case 35673:return Uy;case 5125:return Fy;case 36294:return Oy;case 36295:return By;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return Hy}}var Xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ty(e.type)}},qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wy(e.type)}},Yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function Od(i,t){i.seq.push(t),i.map[t.id]=t}function Xy(i,t,e){let n=i.name,r=n.length;for(Hh.lastIndex=0;;){let s=Hh.exec(n),o=Hh.lastIndex,a=s[1],h=s[2]==="]",u=s[3];if(h&&(a=a|0),u===void 0||u==="["&&o+2===r){Od(e,u===void 0?new Xh(a,i,t):new qh(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new Yh(a),Od(e,m)),e=m}}}var Zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),h=t.getUniformLocation(e,a.name);Xy(a,h,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],h=n[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function Bd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var qy=37297,Yy=0;function Zy(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var zd=new Ht;function $y(i){ae._getMatrix(zd,ae.workingColorSpace,i);let t=`mat3( ${zd.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Is:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Zy(i.getShaderSource(t),a)}else return s}function Jy(i,t){let e=$y(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ky={[fh]:"Linear",[dh]:"Reinhard",[ph]:"Cineon",[so]:"ACESFilmic",[gh]:"AgX",[_h]:"Neutral",[mh]:"Custom"};function jy(i,t){let e=Ky[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cc=new N;function Qy(){ae.getLuminanceCoefficients(Cc);let i=Cc.x.toFixed(4),t=Cc.y.toFixed(4),e=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function ev(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function go(i){return i!==""}function Vd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(i){return i.replace(iv,rv)}function rv(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zh(e)}var sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(i){return i.replace(sv,ov)}function ov(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var av={[ro]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function cv(i){return av[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lv={[Xr]:"ENVMAP_MODE_REFRACTION"};function hv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uv={[Va]:"ENVMAP_BLENDING_MULTIPLY",[nd]:"ENVMAP_BLENDING_MIX",[id]:"ENVMAP_BLENDING_ADD"};function fv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uv[i.combine]||"ENVMAP_BLENDING_NONE"}function dv(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,h=cv(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=hv(e),m=fv(e),p=tv(e),g=ev(s),x=r.createProgram(),T,_,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(go).join(`
`),T.length>0&&(T+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(go).join(`
`),_.length>0&&(_+=`
`)):(T=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),_=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Qn?jy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Jy("linearToOutputTexel",e.outputColorSpace),Qy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(go).join(`
`)),o=Zh(o),o=Vd(o,e),o=Gd(o,e),a=Zh(a),a=Vd(a,e),a=Gd(a,e),o=Hd(o),a=Hd(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,T=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,_=["#define varying in",e.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let S=y+T+o,f=y+_+a,c=Bd(r,r.VERTEX_SHADER,S),v=Bd(r,r.FRAGMENT_SHADER,f);r.attachShader(x,c),r.attachShader(x,v),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function l(w){if(i.debug.checkShaderErrors){let E=r.getProgramInfoLog(x)||"",R=r.getShaderInfoLog(c)||"",C=r.getShaderInfoLog(v)||"",L=E.trim(),U=R.trim(),B=C.trim(),O=!0,H=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,c,v);else{let k=kd(r,c,"vertex"),Z=kd(r,v,"fragment");Xt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+k+`
`+Z)}else L!==""?Ot("WebGLProgram: Program Info Log:",L):(U===""||B==="")&&(H=!1);H&&(w.diagnostics={runnable:O,programLog:L,vertexShader:{log:U,prefix:T},fragmentShader:{log:B,prefix:_}})}r.deleteShader(c),r.deleteShader(v),M=new Zr(r,x),b=nv(r,x)}let M;this.getUniforms=function(){return M===void 0&&l(this),M};let b;this.getAttributes=function(){return b===void 0&&l(this),b};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(x,qy)),A},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=c,this.fragmentShader=v,this}var pv=0,$h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jh(t),e.set(t,n)),n}},Jh=class{constructor(t){this.id=pv++,this.code=t,this.usedTimes=0}};function mv(i){return i===Ui||i===uo||i===fo}function gv(i,t,e,n,r,s){let o=new Ns,a=new $h,h=new Set,u=[],d=new Map,m=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return h.add(M),M===0?"uv":`uv${M}`}function x(M,b,A,w,E,R){let C=w.fog,L=E.geometry,U=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?w.environment:null,B=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,O=t.get(M.envMap||U,B),H=p[M.type],k=n.precision;M.precision!==null&&(k=n.getMaxPrecision(M.precision),k!==M.precision&&Ot("WebGLProgram.getParameters:",M.precision,"not supported, using",k,"instead."));let Z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Y=Z!==void 0?Z.length:0,nt=0;L.morphAttributes.position!==void 0&&(nt=1),L.morphAttributes.normal!==void 0&&(nt=2),L.morphAttributes.color!==void 0&&(nt=3);let ht,G,Q,ct;if(H){let vt=ei[H];ht=vt.vertexShader,G=vt.fragmentShader}else{ht=M.vertexShader,G=M.fragmentShader;let vt=a.getVertexShaderStage(M),xe=a.getFragmentShaderStage(M);a.update(M,vt,xe),Q=vt.id,ct=xe.id}let ot=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),rt=E.isInstancedMesh===!0,bt=E.isBatchedMesh===!0,ut=!!M.map,Lt=!!M.matcap,Ct=!!O,Tt=Ct&&O.isPMREMTexture===!0,Ft=!!M.aoMap,Dt=!!M.lightMap,Gt=!!M.bumpMap&&M.wireframe===!1,le=!!M.normalMap,Qt=!!M.displacementMap,zt=!!M.emissiveMap,te=!!M.metalnessMap,ee=!!M.roughnessMap,ne=M.anisotropy>0,V=M.clearcoat>0,ie=M.diffuseRoughness>0,kt=M.dispersion>0,Vt=M.retroreflectivity>0,st=M.iridescence>0,Zt=M.sheen>0,Ut=M.transmission>0,Wt=ne&&!!M.anisotropyMap,D=V&&!!M.clearcoatMap,P=V&&!!M.clearcoatNormalMap,X=V&&!!M.clearcoatRoughnessMap,at=ie&&!!M.diffuseRoughnessMap,et=st&&!!M.iridescenceMap,dt=st&&!!M.iridescenceThicknessMap,xt=Zt&&!!M.sheenColorMap,K=Zt&&!!M.sheenRoughnessMap,j=!!M.specularMap,mt=!!M.specularColorMap,F=!!M.specularIntensityMap,tt=Ut&&!!M.transmissionMap,J=Ut&&!!M.thicknessMap,gt=!!M.gradientMap,ft=!!M.alphaMap,pt=M.alphaTest>0,It=!!M.alphaHash,Kt=!!M.extensions,lt=Qn;M.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Nt=Tt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Jt={shaderID:H,shaderType:M.type,shaderName:M.name,vertexShader:ht,fragmentShader:G,defines:M.defines,customVertexShaderID:Q,customFragmentShaderID:ct,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:k,batching:bt,batchingColor:bt&&E._colorsTexture!==null,instancing:rt,instancingColor:rt&&E.instanceColor!==null,instancingMorph:rt&&E.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:ut,matcap:Lt,envMap:Ct,envMapMode:Ct&&O.mapping,envMapPMREM:Tt,envMapMaxLod:Tt?Nt.length-1:null,envMapSize:Tt?Nt[0].width:null,aoMap:Ft,lightMap:Dt,bumpMap:Gt,normalMap:le,displacementMap:Qt,emissiveMap:zt,normalMapObjectSpace:le&&M.normalMapType===od,normalMapTangentSpace:le&&M.normalMapType===po,packedNormalMap:le&&M.normalMapType===po&&mv(M.normalMap.format),metalnessMap:te,roughnessMap:ee,anisotropy:ne,anisotropyMap:Wt,clearcoat:V,clearcoatMap:D,clearcoatNormalMap:P,clearcoatRoughnessMap:X,diffuseRoughness:ie,diffuseRoughnessMap:at,dispersion:kt,retroreflection:Vt,iridescence:st,iridescenceMap:et,iridescenceThicknessMap:dt,sheen:Zt,sheenColorMap:xt,sheenRoughnessMap:K,specularMap:j,specularColorMap:mt,specularIntensityMap:F,transmission:Ut,transmissionMap:tt,thicknessMap:J,gradientMap:gt,opaque:M.transparent===!1&&M.blending===Wr&&M.alphaToCoverage===!1,alphaMap:ft,alphaTest:pt,alphaHash:It,combine:M.combine,mapUv:ut&&g(M.map.channel),aoMapUv:Ft&&g(M.aoMap.channel),lightMapUv:Dt&&g(M.lightMap.channel),bumpMapUv:Gt&&g(M.bumpMap.channel),normalMapUv:le&&g(M.normalMap.channel),displacementMapUv:Qt&&g(M.displacementMap.channel),emissiveMapUv:zt&&g(M.emissiveMap.channel),metalnessMapUv:te&&g(M.metalnessMap.channel),roughnessMapUv:ee&&g(M.roughnessMap.channel),anisotropyMapUv:Wt&&g(M.anisotropyMap.channel),clearcoatMapUv:D&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:P&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&g(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&g(M.diffuseRoughnessMap.channel),iridescenceMapUv:et&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:K&&g(M.sheenRoughnessMap.channel),specularMapUv:j&&g(M.specularMap.channel),specularColorMapUv:mt&&g(M.specularColorMap.channel),specularIntensityMapUv:F&&g(M.specularIntensityMap.channel),transmissionMapUv:tt&&g(M.transmissionMap.channel),thicknessMapUv:J&&g(M.thicknessMap.channel),alphaMapUv:ft&&g(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(le||ne),vertexNormals:!!L.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!L.attributes.uv&&(ut||ft),fog:!!C,useFog:M.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||L.attributes.normal===void 0&&le===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:it,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:nt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:R.filter(vt=>vt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:ut&&M.map.isVideoTexture===!0&&ae.getTransfer(M.map.colorSpace)===ge,decodeVideoTextureEmissive:zt&&M.emissiveMap.isVideoTexture===!0&&ae.getTransfer(M.emissiveMap.colorSpace)===ge,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ln,flipSided:M.side===Be,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Kt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&M.extensions.multiDraw===!0||bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Jt.vertexUv1s=h.has(1),Jt.vertexUv2s=h.has(2),Jt.vertexUv3s=h.has(3),h.clear(),Jt}function T(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)b.push(A),b.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(_(b,M),y(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function _(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapPMREM),M.push(b.envMapMaxLod),M.push(b.envMapSize),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.diffuseRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.numSunLights),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numSunLightShadows),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.numLightProbeGrids),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function S(M){let b=p[M.type],A;if(b){let w=ei[b];A=wd.clone(w.uniforms)}else A=M.uniforms;return A}function f(M,b){let A=d.get(b);return A!==void 0?++A.usedTimes:(A=new dv(i,b,M,r),u.push(A),d.set(b,A)),A}function c(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),d.delete(M.cacheKey),M.destroy()}}function v(M){a.remove(M)}function l(){a.dispose()}return{getParameters:x,getProgramCacheKey:T,getUniforms:S,acquireProgram:f,releaseProgram:c,releaseShaderCache:v,programs:u,dispose:l}}function _v(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,h){i.get(o)[a]=h}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function xv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qd(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function a(p,g,x,T,_,y){let S=i[t];return S===void 0?(S={id:p.id,object:p,geometry:g,material:x,materialVariant:o(p),groupOrder:T,renderOrder:p.renderOrder,z:_,group:y},i[t]=S):(S.id=p.id,S.object=p,S.geometry=g,S.material=x,S.materialVariant=o(p),S.groupOrder=T,S.renderOrder=p.renderOrder,S.z=_,S.group=y),t++,S}function h(p,g,x,T,_,y,S){S.reversedDepth===!0&&(_=-_);let f=a(p,g,x,T,_,y);x.transmission>0?n.push(f):x.transparent===!0?r.push(f):e.push(f)}function u(p,g,x,T,_,y){let S=a(p,g,x,T,_,y);x.transmission>0?n.unshift(S):x.transparent===!0?r.unshift(S):e.unshift(S)}function d(p,g){e.length>1&&e.sort(p||xv),n.length>1&&n.sort(g||Xd),r.length>1&&r.sort(g||Xd)}function m(){for(let p=t,g=i.length;p<g;p++){let x=i[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:h,unshift:u,finish:m,sort:d}}function yv(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new qd,i.set(n,[o])):r>=s.length?(o=new qd,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function vv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new qt};break;case"SpotLight":e={position:new N,direction:new N,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Sv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Mv=0;function bv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Tv(i){let t=new vv,e=Sv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new N);let r=new N,s=new Bt,o=new Bt;function a(u){let d=0,m=0,p=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let g=0,x=0,T=0,_=0,y=0,S=0,f=0,c=0,v=0,l=0,M=0,b=0,A=0,w=0;u.sort(bv);for(let R=0,C=u.length;R<C;R++){let L=u[R],U=L.color,B=L.intensity,O=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ui?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=U.r*B,m+=U.g*B,p+=U.b*B;else if(L.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(L.sh.coefficients[k],B);w++}else if(L.isSunLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,Y=e.get(L);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[x]=Y,n.sunShadowMap[x]=H;let nt=Z.getViewportCount();for(let ht=0;ht<nt;ht++)n.sunShadowMatrix[T+ht]=Z.getMatrix(ht),n.sunShadowCascade[T+ht]=Z._cascadeData[ht];T+=nt,x++}n.sun[g]=k,g++}else if(L.isDirectionalLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,Y=e.get(L);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,n.directionalShadow[_]=Y,n.directionalShadowMap[_]=H,n.directionalShadowMatrix[_]=L.shadow.matrix,v++}n.directional[_]=k,_++}else if(L.isSpotLight){let k=t.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(U).multiplyScalar(B),k.distance=O,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,n.spot[S]=k;let Z=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,Z.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[S]=Z.matrix,L.castShadow){let Y=e.get(L);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,n.spotShadow[S]=Y,n.spotShadowMap[S]=H,M++}S++}else if(L.isRectAreaLight){let k=t.get(L);k.color.copy(U).multiplyScalar(B),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),n.rectArea[f]=k,f++}else if(L.isPointLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){let Z=L.shadow,Y=e.get(L);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,Y.shadowCameraNear=Z.camera.near,Y.shadowCameraFar=Z.camera.far,n.pointShadow[y]=Y,n.pointShadowMap[y]=H,n.pointShadowMatrix[y]=L.shadow.matrix,l++}n.point[y]=k,y++}else if(L.isHemisphereLight){let k=t.get(L);k.skyColor.copy(L.color).multiplyScalar(B),k.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[c]=k,c++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=m,n.ambient[2]=p;let E=n.hash;(E.sunLength!==g||E.directionalLength!==_||E.pointLength!==y||E.spotLength!==S||E.rectAreaLength!==f||E.hemiLength!==c||E.numSunShadows!==x||E.numDirectionalShadows!==v||E.numPointShadows!==l||E.numSpotShadows!==M||E.numSpotMaps!==b||E.numLightProbes!==w)&&(n.sun.length=g,n.directional.length=_,n.spot.length=S,n.rectArea.length=f,n.point.length=y,n.hemi.length=c,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=l,n.pointShadowMap.length=l,n.pointShadowMatrix.length=l,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+b-A,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,E.sunLength=g,E.directionalLength=_,E.pointLength=y,E.spotLength=S,E.rectAreaLength=f,E.hemiLength=c,E.numSunShadows=x,E.numDirectionalShadows=v,E.numPointShadows=l,E.numSpotShadows=M,E.numSpotMaps=b,E.numLightProbes=w,n.version=Mv++)}function h(u,d){let m=0,p=0,g=0,x=0,T=0,_=0,y=d.matrixWorldInverse;for(let S=0,f=u.length;S<f;S++){let c=u[S];if(c.isSunLight){let v=n.sun[m];v.direction.setFromMatrixPosition(c.matrixWorld),v.direction.transformDirection(y),m++}else if(c.isDirectionalLight){let v=n.directional[p];v.direction.setFromMatrixPosition(c.matrixWorld),r.setFromMatrixPosition(c.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(y),p++}else if(c.isSpotLight){let v=n.spot[x];v.position.setFromMatrixPosition(c.matrixWorld),v.position.applyMatrix4(y),v.direction.setFromMatrixPosition(c.matrixWorld),r.setFromMatrixPosition(c.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(y),x++}else if(c.isRectAreaLight){let v=n.rectArea[T];v.position.setFromMatrixPosition(c.matrixWorld),v.position.applyMatrix4(y),o.identity(),s.copy(c.matrixWorld),s.premultiply(y),o.extractRotation(s),v.halfWidth.set(c.width*.5,0,0),v.halfHeight.set(0,c.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),T++}else if(c.isPointLight){let v=n.point[g];v.position.setFromMatrixPosition(c.matrixWorld),v.position.applyMatrix4(y),g++}else if(c.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(c.matrixWorld),v.direction.transformDirection(y),_++}}}return{setup:a,setupView:h,state:n}}function Yd(i){let t=new Tv(i),e=[],n=[],r=[];function s(m){d.camera=m,e.length=0,n.length=0,r.length=0}function o(m){m.isLightProbeGrid?r.push(m):e.push(m)}function a(m){n.push(m)}function h(){t.setup(e),r.sort((m,p)=>m.priority-p.priority||m.id-p.id)}function u(m){t.setupView(e,m)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:h,setupLightsView:u,pushLight:o,pushShadow:a}}function wv(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Yd(i),t.set(r,[a])):s>=o.length?(a=new Yd(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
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
}`,Rv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Cv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Zd=new Bt,mo=new N,Wh=new N;function Pv(i,t,e){let n=new Ci,r=new wt,s=new wt,o=new fe,a=new Aa,h=new Ea,u={},d=e.maxTextureSize,m={[Fn]:Be,[Be]:Fn,[ln]:ln},p=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Av,fragmentShader:Ev}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let x=new Un;x.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Re(x,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let y=this.type;this.render=function(l,M,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||l.length===0)return;this.type===ka&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ro);let A=i.getRenderTarget(),w=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),R=i.state;R.setBlending(er),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=y!==this.type;C&&M.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=l.length;L<U;L++){let B=l[L],O=B.shadow;if(O===void 0){Ot("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let H=O.getFrameExtents();r.multiply(H),s.copy(O.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/H.x),r.x=s.x*H.x,O.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/H.y),r.y=s.y*H.y,O.mapSize.y=s.y));let k=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=k,O.map===null||C===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Hr){if(B.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new _n(r.x,r.y,{format:Ui,type:Bn,minFilter:on,magFilter:on,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new pi(r.x,r.y,En),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=di,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ye,O.map.depthTexture.magFilter=Ye}else B.isPointLight?(O.map=new _o(r.x),O.map.depthTexture=new Gs(r.x,On)):(O.map=new _n(r.x,r.y),O.map.depthTexture=new pi(r.x,r.y,On)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=di,this.type===ro?(O.map.depthTexture.compareFunction=k?Ah:wh,O.map.depthTexture.minFilter=on,O.map.depthTexture.magFilter=on):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ye,O.map.depthTexture.magFilter=Ye);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let Z=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,b);let Y=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let nt=0;nt<Z;nt++){let ht=O.getCamera(nt);if(B.isPointLight){let G=O.camera,Q=O.matrix,ct=B.distance||G.far;ct!==G.far&&(G.far=ct,G.updateProjectionMatrix()),mo.setFromMatrixPosition(B.matrixWorld),G.position.copy(mo),Wh.copy(G.position),Wh.add(Rv[nt]),G.up.copy(Cv[nt]),G.lookAt(Wh),G.updateMatrixWorld(),Q.makeTranslation(-mo.x,-mo.y,-mo.z),Zd.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Zd,G.coordinateSystem,G.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(O.map),i.clear());let G=O.getViewport(nt);o.set(s.x*G.x,s.y*G.y,s.x*G.z,s.y*G.w),R.viewport(o)}n=O.getFrustum(nt),c(M,b,ht,B,Y,this.type)}O.isPointLightShadow!==!0&&this.type===Hr&&S(O,b),O.needsUpdate=!1}y=this.type,_.needsUpdate=!1,i.setRenderTarget(A,w,E)};function S(l,M){let b=t.update(T);p.defines.VSM_SAMPLES!==l.blurSamples&&(p.defines.VSM_SAMPLES=l.blurSamples,g.defines.VSM_SAMPLES=l.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),l.mapPass===null?l.mapPass=new _n(r.x,r.y,{format:Ui,type:Bn}):(l.mapPass.width!==l.map.width||l.mapPass.height!==l.map.height)&&l.mapPass.setSize(l.map.width,l.map.height),p.uniforms.shadow_pass.value=l.map.depthTexture,p.uniforms.resolution.value.set(l.map.width,l.map.height),p.uniforms.radius.value=l.radius,i.setRenderTarget(l.mapPass),i.clear(),i.renderBufferDirect(M,null,b,p,T,null),g.uniforms.shadow_pass.value=l.mapPass.texture,g.uniforms.resolution.value.set(l.map.width,l.map.height),g.uniforms.radius.value=l.radius,i.setRenderTarget(l.map),i.clear(),i.renderBufferDirect(M,null,b,g,T,null)}function f(l,M,b,A){let w=null,E=b.isPointLight===!0?l.customDistanceMaterial:l.customDepthMaterial;if(E!==void 0)w=E;else if(w=b.isPointLight===!0?h:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let R=w.uuid,C=M.uuid,L=u[R];L===void 0&&(L={},u[R]=L);let U=L[C];U===void 0&&(U=w.clone(),L[C]=U,M.addEventListener("dispose",v)),w=U}if(w.visible=M.visible,w.wireframe=M.wireframe,A===Hr?w.side=M.shadowSide!==null?M.shadowSide:M.side:w.side=M.shadowSide!==null?M.shadowSide:m[M.side],w.alphaMap=M.alphaMap,w.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,w.map=M.map,w.clipShadows=M.clipShadows,w.clippingPlanes=M.clippingPlanes,w.clipIntersection=M.clipIntersection,w.displacementMap=M.displacementMap,w.displacementScale=M.displacementScale,w.displacementBias=M.displacementBias,w.wireframeLinewidth=M.wireframeLinewidth,w.linewidth=M.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=i.properties.get(w);R.light=b}return w}function c(l,M,b,A,w,E){if(l.visible===!1)return;if(l.layers.test(w)&&(l.isMesh||l.isLine||l.isPoints)&&(l.castShadow||l.receiveShadow&&E===Hr)&&(!l.frustumCulled||l.intersectsFrustum(n))){l.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,l.matrixWorld);let L=t.update(l),U=l.material;if(Array.isArray(U)){let B=L.groups;for(let O=0,H=B.length;O<H;O++){let k=B[O],Z=U[k.materialIndex];if(Z&&Z.visible){let Y=f(l,Z,A,E);l.onBeforeShadow(i,l,M,b,L,Y,k),i.renderBufferDirect(b,null,L,Y,l,k),l.onAfterShadow(i,l,M,b,L,Y,k)}}}else if(U.visible){let B=f(l,U,A,E);l.onBeforeShadow(i,l,M,b,L,B,null),i.renderBufferDirect(b,null,L,B,l,null),l.onAfterShadow(i,l,M,b,L,B,null)}}let C=l.children;for(let L=0,U=C.length;L<U;L++)c(C[L],M,b,A,w,E)}function v(l){l.target.removeEventListener("dispose",v);for(let b in u){let A=u[b],w=l.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function Iv(i,t){function e(){let F=!1,tt=new fe,J=null,gt=new fe(0,0,0,0);return{setMask:function(ft){J!==ft&&!F&&(i.colorMask(ft,ft,ft,ft),J=ft)},setLocked:function(ft){F=ft},setClear:function(ft,pt,It,Kt,lt){lt===!0&&(ft*=Kt,pt*=Kt,It*=Kt),tt.set(ft,pt,It,Kt),gt.equals(tt)===!1&&(i.clearColor(ft,pt,It,Kt),gt.copy(tt))},reset:function(){F=!1,J=null,gt.set(-1,0,0,0)}}}function n(){let F=!1,tt=!1,J=null,gt=null,ft=null;return{setReversed:function(pt){if(tt!==pt){let It=t.get("EXT_clip_control");pt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),tt=pt;let Kt=ft;ft=null,this.setClear(Kt)}},getReversed:function(){return tt},setTest:function(pt){pt?it(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(pt){J!==pt&&!F&&(i.depthMask(pt),J=pt)},setFunc:function(pt){if(tt&&(pt=_d[pt]),gt!==pt){switch(pt){case ua:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case da:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case pa:i.depthFunc(i.EQUAL);break;case ma:i.depthFunc(i.GEQUAL);break;case ga:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=pt}},setLocked:function(pt){F=pt},setClear:function(pt){ft!==pt&&(ft=pt,tt&&(pt=1-pt),i.clearDepth(pt))},reset:function(){F=!1,J=null,gt=null,ft=null,tt=!1}}}function r(){let F=!1,tt=null,J=null,gt=null,ft=null,pt=null,It=null,Kt=null,lt=null;return{setTest:function(Nt){F||(Nt?it(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(Nt){tt!==Nt&&!F&&(i.stencilMask(Nt),tt=Nt)},setFunc:function(Nt,Jt,vt){(J!==Nt||gt!==Jt||ft!==vt)&&(i.stencilFunc(Nt,Jt,vt),J=Nt,gt=Jt,ft=vt)},setOp:function(Nt,Jt,vt){(pt!==Nt||It!==Jt||Kt!==vt)&&(i.stencilOp(Nt,Jt,vt),pt=Nt,It=Jt,Kt=vt)},setLocked:function(Nt){F=Nt},setClear:function(Nt){lt!==Nt&&(i.clearStencil(Nt),lt=Nt)},reset:function(){F=!1,tt=null,J=null,gt=null,ft=null,pt=null,It=null,Kt=null,lt=null}}}let s=new e,o=new n,a=new r,h={},u=new WeakMap,d={},m={},p={},g=new WeakMap,x=[],T=null,_=!1,y=null,S=null,f=null,c=null,v=null,l=null,M=null,b=new qt(0,0,0),A=0,w=!1,E=null,R=null,C=null,L=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,H=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=H>=2);let Z=null,Y={},nt=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),G=new fe().fromArray(nt),Q=new fe().fromArray(ht);function ct(F,tt,J,gt){let ft=new Uint8Array(4),pt=i.createTexture();i.bindTexture(F,pt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<J;It++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(tt+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return pt}let ot={};ot[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(i.DEPTH_TEST),o.setFunc(Ir),Gt(!1),le(oh),it(i.CULL_FACE),Ft(er);function it(F){d[F]!==!0&&(i.enable(F),d[F]=!0)}function rt(F){d[F]!==!1&&(i.disable(F),d[F]=!1)}function bt(F,tt){return p[F]!==tt?(i.bindFramebuffer(F,tt),p[F]=tt,F===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=tt),F===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function ut(F,tt){let J=x,gt=!1;if(F){J=g.get(tt),J===void 0&&(J=[],g.set(tt,J));let ft=F.textures;if(J.length!==ft.length||J[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,It=ft.length;pt<It;pt++)J[pt]=i.COLOR_ATTACHMENT0+pt;J.length=ft.length,gt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,gt=!0);gt&&i.drawBuffers(J)}function Lt(F){return T!==F?(i.useProgram(F),T=F,!0):!1}let Ct={[nr]:i.FUNC_ADD,[zf]:i.FUNC_SUBTRACT,[kf]:i.FUNC_REVERSE_SUBTRACT};Ct[Vf]=i.MIN,Ct[Gf]=i.MAX;let Tt={[Hf]:i.ZERO,[Wf]:i.ONE,[Xf]:i.SRC_COLOR,[hh]:i.SRC_ALPHA,[Kf]:i.SRC_ALPHA_SATURATE,[$f]:i.DST_COLOR,[Yf]:i.DST_ALPHA,[qf]:i.ONE_MINUS_SRC_COLOR,[uh]:i.ONE_MINUS_SRC_ALPHA,[Jf]:i.ONE_MINUS_DST_COLOR,[Zf]:i.ONE_MINUS_DST_ALPHA,[jf]:i.CONSTANT_COLOR,[Qf]:i.ONE_MINUS_CONSTANT_COLOR,[td]:i.CONSTANT_ALPHA,[ed]:i.ONE_MINUS_CONSTANT_ALPHA};function Ft(F,tt,J,gt,ft,pt,It,Kt,lt,Nt){if(F===er){_===!0&&(rt(i.BLEND),_=!1);return}if(_===!1&&(it(i.BLEND),_=!0),F!==Bf){if(F!==y||Nt!==w){if((S!==nr||v!==nr)&&(i.blendEquation(i.FUNC_ADD),S=nr,v=nr),Nt)switch(F){case Wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ah:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",F);break}else switch(F){case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ah:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ch:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lh:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",F);break}f=null,c=null,l=null,M=null,b.set(0,0,0),A=0,y=F,w=Nt}return}ft=ft||tt,pt=pt||J,It=It||gt,(tt!==S||ft!==v)&&(i.blendEquationSeparate(Ct[tt],Ct[ft]),S=tt,v=ft),(J!==f||gt!==c||pt!==l||It!==M)&&(i.blendFuncSeparate(Tt[J],Tt[gt],Tt[pt],Tt[It]),f=J,c=gt,l=pt,M=It),(Kt.equals(b)===!1||lt!==A)&&(i.blendColor(Kt.r,Kt.g,Kt.b,lt),b.copy(Kt),A=lt),y=F,w=!1}function Dt(F,tt){F.side===ln?rt(i.CULL_FACE):it(i.CULL_FACE);let J=F.side===Be;tt&&(J=!J),Gt(J),F.blending===Wr&&F.transparent===!1?Ft(er):Ft(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let gt=F.stencilWrite;a.setTest(gt),gt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),zt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(F){E!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),E=F)}function le(F){F!==Ff?(it(i.CULL_FACE),F!==R&&(F===oh?i.cullFace(i.BACK):F===Of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),R=F}function Qt(F){F!==C&&(O&&i.lineWidth(F),C=F)}function zt(F,tt,J){F?(it(i.POLYGON_OFFSET_FILL),(L!==tt||U!==J)&&(L=tt,U=J,o.getReversed()&&(tt=-tt,J=-J),i.polygonOffset(tt,J))):rt(i.POLYGON_OFFSET_FILL)}function te(F){F?it(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function ee(F){F===void 0&&(F=i.TEXTURE0+B-1),Z!==F&&(i.activeTexture(F),Z=F)}function ne(F,tt,J){J===void 0&&(Z===null?J=i.TEXTURE0+B-1:J=Z);let gt=Y[J];gt===void 0&&(gt={type:void 0,texture:void 0},Y[J]=gt),(gt.type!==F||gt.texture!==tt)&&(Z!==J&&(i.activeTexture(J),Z=J),i.bindTexture(F,tt||ot[F]),gt.type=F,gt.texture=tt)}function V(){let F=Y[Z];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ie(){try{i.compressedTexImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function kt(){try{i.compressedTexImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Vt(){try{i.texSubImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function st(){try{i.texSubImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Zt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Wt(){try{i.texStorage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function D(){try{i.texStorage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function P(){try{i.texImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function X(){try{i.texImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function at(F){return m[F]!==void 0?m[F]:i.getParameter(F)}function et(F,tt){m[F]!==tt&&(i.pixelStorei(F,tt),m[F]=tt)}function dt(F){G.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),G.copy(F))}function xt(F){Q.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Q.copy(F))}function K(F,tt){let J=u.get(tt);J===void 0&&(J=new WeakMap,u.set(tt,J));let gt=J.get(F);gt===void 0&&(gt=i.getUniformBlockIndex(tt,F.name),i.uniformBlockBinding(tt,gt,gt),J.set(F,gt))}function j(F,tt,J){let ft=u.get(tt).get(F);h[ft]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,J),h[ft]=J)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},m={},Z=null,Y={},p={},h={},g=new WeakMap,x=[],T=null,_=!1,y=null,S=null,f=null,c=null,v=null,l=null,M=null,b=new qt(0,0,0),A=0,w=!1,E=null,R=null,C=null,L=null,U=null,G.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:it,disable:rt,bindFramebuffer:bt,drawBuffers:ut,useProgram:Lt,setBlending:Ft,setMaterial:Dt,setFlipSided:Gt,setCullFace:le,setLineWidth:Qt,setPolygonOffset:zt,setScissorTest:te,activeTexture:ee,bindTexture:ne,unbindTexture:V,compressedTexImage2D:ie,compressedTexImage3D:kt,texImage2D:P,texImage3D:X,pixelStorei:et,getParameter:at,updateUBOMapping:K,uniformBlockBinding:j,texStorage2D:Wt,texStorage3D:D,texSubImage2D:Vt,texSubImage3D:st,compressedTexSubImage2D:Zt,compressedTexSubImage3D:Ut,scissor:dt,viewport:xt,reset:mt}}function Lv(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new wt,d=new WeakMap,m=new Set,p,g=new WeakMap,x=new Set,T=new FinalizationRegistry(D=>x.delete(D)),_=!1;try{_=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(D,P){return _?new OffscreenCanvas(D,P):Ls("canvas")}function S(D,P,X){let at=1,et=Wt(D);if((et.width>X||et.height>X)&&(at=X/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&D instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&D instanceof ImageBitmap||typeof VideoFrame!="undefined"&&D instanceof VideoFrame){let dt=Math.floor(at*et.width),xt=Math.floor(at*et.height);p===void 0&&(p=y(dt,xt));let K=P?y(dt,xt):p;return K.width=dt,K.height=xt,K.getContext("2d").drawImage(D,0,0,dt,xt),Ot("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+dt+"x"+xt+")."),K}else return"data"in D&&Ot("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),D;return D}function f(D){return D.generateMipmaps}function c(D){i.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function l(D,P,X,at,et,dt=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let xt;at&&(xt=t.get("EXT_texture_norm16"),xt||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=P;if(P===i.RED&&(X===i.FLOAT&&(K=i.R32F),X===i.HALF_FLOAT&&(K=i.R16F),X===i.UNSIGNED_BYTE&&(K=i.R8),X===i.UNSIGNED_SHORT&&xt&&(K=xt.R16_EXT),X===i.SHORT&&xt&&(K=xt.R16_SNORM_EXT)),P===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.R8UI),X===i.UNSIGNED_SHORT&&(K=i.R16UI),X===i.UNSIGNED_INT&&(K=i.R32UI),X===i.BYTE&&(K=i.R8I),X===i.SHORT&&(K=i.R16I),X===i.INT&&(K=i.R32I)),P===i.RG&&(X===i.FLOAT&&(K=i.RG32F),X===i.HALF_FLOAT&&(K=i.RG16F),X===i.UNSIGNED_BYTE&&(K=i.RG8),X===i.UNSIGNED_SHORT&&xt&&(K=xt.RG16_EXT),X===i.SHORT&&xt&&(K=xt.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.RG8UI),X===i.UNSIGNED_SHORT&&(K=i.RG16UI),X===i.UNSIGNED_INT&&(K=i.RG32UI),X===i.BYTE&&(K=i.RG8I),X===i.SHORT&&(K=i.RG16I),X===i.INT&&(K=i.RG32I)),P===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.RGB8UI),X===i.UNSIGNED_SHORT&&(K=i.RGB16UI),X===i.UNSIGNED_INT&&(K=i.RGB32UI),X===i.BYTE&&(K=i.RGB8I),X===i.SHORT&&(K=i.RGB16I),X===i.INT&&(K=i.RGB32I)),P===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),X===i.UNSIGNED_INT&&(K=i.RGBA32UI),X===i.BYTE&&(K=i.RGBA8I),X===i.SHORT&&(K=i.RGBA16I),X===i.INT&&(K=i.RGBA32I)),P===i.RGB&&(X===i.UNSIGNED_SHORT&&xt&&(K=xt.RGB16_EXT),X===i.SHORT&&xt&&(K=xt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),P===i.RGBA){let j=dt?Is:ae.getTransfer(et);X===i.FLOAT&&(K=i.RGBA32F),X===i.HALF_FLOAT&&(K=i.RGBA16F),X===i.UNSIGNED_BYTE&&(K=j===ge?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&xt&&(K=xt.RGBA16_EXT),X===i.SHORT&&xt&&(K=xt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(D,P){let X;return D?P===null||P===On||P===rr?X=i.DEPTH24_STENCIL8:P===En?X=i.DEPTH32F_STENCIL8:P===qr&&(X=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===On||P===rr?X=i.DEPTH_COMPONENT24:P===En?X=i.DEPTH_COMPONENT32F:P===qr&&(X=i.DEPTH_COMPONENT16),X}function b(D,P){return f(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ye&&D.minFilter!==on?Math.log2(Math.max(P.width,P.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?P.mipmaps.length:1}function A(D){let P=new WeakRef(D);n.get(D).__ref=P,x.add(P),T.register(D,P,P)}function w(D){let P=n.get(D).__ref;P!==void 0&&(x.delete(P),T.unregister(P))}function E(D){C(D.target)}function R(D){L(D.target)}function C(D){D.removeEventListener("dispose",E),w(D),B(D),D.isVideoTexture&&d.delete(D),D.isHTMLTexture&&m.delete(D)}function L(D){D.removeEventListener("dispose",R),w(D),H(D)}function U(){for(let D of x){let P=D.deref();P!==void 0&&(P.isRenderTarget===!0?L(P):C(P))}x.clear(),m.clear()}function B(D){let P=n.get(D);if(P.__webglInit===void 0)return;let X=D.source,at=g.get(X);if(at){let et=at[P.__cacheKey];et.usedTimes--,et.usedTimes===0&&O(D),Object.keys(at).length===0&&g.delete(X)}n.remove(D)}function O(D){let P=n.get(D);i.deleteTexture(P.__webglTexture);let X=D.source,at=g.get(X);delete at[P.__cacheKey],o.memory.textures--}function H(D){let P=n.get(D);P.__depthDisposeCallback&&P.__depthDisposeCallback();let X=D.depthTexture;if(X&&X.renderTarget===D&&C(X),D.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(P.__webglFramebuffer[et]))for(let dt=0;dt<P.__webglFramebuffer[et].length;dt++)i.deleteFramebuffer(P.__webglFramebuffer[et][dt]);else i.deleteFramebuffer(P.__webglFramebuffer[et]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[et])}else{if(Array.isArray(P.__webglFramebuffer))for(let et=0;et<P.__webglFramebuffer.length;et++)i.deleteFramebuffer(P.__webglFramebuffer[et]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let et=0;et<P.__webglColorRenderbuffer.length;et++)P.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[et]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let at=D.textures;for(let et=0,dt=at.length;et<dt;et++){let xt=n.get(at[et]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(at[et])}n.remove(D)}let k=0;function Z(){k=0}function Y(){return k}function nt(D){k=D}function ht(){let D=k;return D>=r.maxTextures&&Ot("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,D}function G(D){let P=[];return P.push(D.wrapS),P.push(D.wrapT),P.push(D.wrapR||0),P.push(D.magFilter),P.push(D.minFilter),P.push(D.anisotropy),P.push(D.internalFormat),P.push(D.format),P.push(D.type),P.push(D.generateMipmaps),P.push(D.mipmapsAutoUpdate),P.push(D.premultiplyAlpha),P.push(D.flipY),P.push(D.unpackAlignment),P.push(D.colorSpace),P.join()}function Q(D,P){let X=n.get(D);if(D.isVideoTexture&&Zt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){let at=D.image;if(at===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(X,D,P);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+P)}function ct(D,P){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){Dt(X,D,P);return}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+P)}function ot(D,P){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){Dt(X,D,P);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+P)}function it(D,P){let X=n.get(D);if(D.version>0&&X.__version!==D.version){Gt(X,D,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+P)}let rt={[Lr]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},bt={[Ye]:i.NEAREST,[rd]:i.NEAREST_MIPMAP_NEAREST,[oo]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[Wa]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},ut={[cd]:i.NEVER,[Eh]:i.ALWAYS,[ld]:i.LESS,[wh]:i.LEQUAL,[hd]:i.EQUAL,[Ah]:i.GEQUAL,[ud]:i.GREATER,[fd]:i.NOTEQUAL};function Lt(D,P){if(P.type===En&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===on||P.magFilter===Wa||P.magFilter===oo||P.magFilter===mi||P.minFilter===on||P.minFilter===Wa||P.minFilter===oo||P.minFilter===mi)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,rt[P.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,rt[P.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,rt[P.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,bt[P.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,bt[P.minFilter]),P.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ut[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Ye||P.minFilter!==oo&&P.minFilter!==mi||P.type===En&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Ct(D,P){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,P.addEventListener("dispose",E),A(P));let at=P.source,et=g.get(at);et===void 0&&(et={},g.set(at,et));let dt=G(P);if(dt!==D.__cacheKey){et[dt]===void 0&&(et[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),et[dt].usedTimes++;let xt=et[D.__cacheKey];xt!==void 0&&(et[D.__cacheKey].usedTimes--,xt.usedTimes===0&&O(P)),D.__cacheKey=dt,D.__webglTexture=et[dt].texture}return X}function Tt(D,P,X){return Math.floor(Math.floor(D/X)/P)}function Ft(D,P,X,at){let dt=D.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,X,at,P.data);else{dt.sort((F,tt)=>F.start-tt.start);let xt=0;for(let F=1;F<dt.length;F++){let tt=dt[xt],J=dt[F],gt=tt.start+tt.count,ft=Tt(J.start,P.width,4),pt=Tt(tt.start,P.width,4);J.start<=gt+1&&ft===pt&&Tt(J.start+J.count-1,P.width,4)===ft?tt.count=Math.max(tt.count,J.start+J.count-tt.start):(++xt,dt[xt]=J)}dt.length=xt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let F=0,tt=dt.length;F<tt;F++){let J=dt[F],gt=Math.floor(J.start/4),ft=Math.ceil(J.count/4),pt=gt%P.width,It=Math.floor(gt/P.width),Kt=ft,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,pt,It,Kt,lt,X,at,P.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function Dt(D,P,X){let at=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(at=i.TEXTURE_3D);let et=Ct(D,P),dt=P.source;e.bindTexture(at,D.__webglTexture,i.TEXTURE0+X);let xt=n.get(dt);if(dt.version!==xt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap!="undefined"&&P.image instanceof ImageBitmap)===!1){let lt=ae.getPrimaries(ae.workingColorSpace),Nt=P.colorSpace===kn?null:ae.getPrimaries(P.colorSpace),Jt=P.colorSpace===kn||lt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let j=S(P.image,!1,r.maxTextureSize);j=Ut(P,j);let mt=s.convert(P.format,P.colorSpace),F=s.convert(P.type),tt=l(P.internalFormat,mt,F,P.normalized,P.colorSpace,P.isVideoTexture);Lt(at,P);let J,gt=P.mipmaps,ft=P.isVideoTexture!==!0,pt=xt.__version===void 0||et===!0,It=dt.dataReady,Kt=b(P,j);if(P.isDepthTexture)tt=M(P.format===gi,P.type),pt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,tt,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,tt,j.width,j.height,0,mt,F,null));else if(P.isDataTexture)if(gt.length>0){ft&&pt&&e.texStorage2D(i.TEXTURE_2D,Kt,tt,gt[0].width,gt[0].height);for(let lt=0,Nt=gt.length;lt<Nt;lt++)J=gt[lt],ft?It&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,mt,F,J.data):e.texImage2D(i.TEXTURE_2D,lt,tt,J.width,J.height,0,mt,F,J.data);P.generateMipmaps=!1}else ft?(pt&&e.texStorage2D(i.TEXTURE_2D,Kt,tt,j.width,j.height),It&&Ft(P,j,mt,F)):e.texImage2D(i.TEXTURE_2D,0,tt,j.width,j.height,0,mt,F,j.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ft&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,tt,gt[0].width,gt[0].height,j.depth);for(let lt=0,Nt=gt.length;lt<Nt;lt++)if(J=gt[lt],P.format!==zn)if(mt!==null)if(ft){if(It)if(P.layerUpdates.size>0){let Jt=Oh(J.width,J.height,P.format,P.type);for(let vt of P.layerUpdates){let xe=J.data.subarray(vt*Jt/J.data.BYTES_PER_ELEMENT,(vt+1)*Jt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,vt,J.width,J.height,1,mt,xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,j.depth,mt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,tt,J.width,J.height,j.depth,0,J.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,j.depth,mt,F,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,tt,J.width,J.height,j.depth,0,mt,F,J.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{ft&&pt&&e.texStorage2D(i.TEXTURE_2D,Kt,tt,gt[0].width,gt[0].height);for(let lt=0,Nt=gt.length;lt<Nt;lt++)J=gt[lt],P.format!==zn?mt!==null?ft?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,mt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,tt,J.width,J.height,0,J.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?It&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,mt,F,J.data):e.texImage2D(i.TEXTURE_2D,lt,tt,J.width,J.height,0,mt,F,J.data)}else if(P.isDataArrayTexture)if(ft){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,tt,j.width,j.height,j.depth),It)if(P.layerUpdates.size>0){let lt=Oh(j.width,j.height,P.format,P.type);for(let Nt of P.layerUpdates){let Jt=j.data.subarray(Nt*lt/j.data.BYTES_PER_ELEMENT,(Nt+1)*lt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Nt,j.width,j.height,1,mt,F,Jt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,mt,F,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,j.width,j.height,j.depth,0,mt,F,j.data);else if(P.isData3DTexture)ft?(pt&&e.texStorage3D(i.TEXTURE_3D,Kt,tt,j.width,j.height,j.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,mt,F,j.data)):e.texImage3D(i.TEXTURE_3D,0,tt,j.width,j.height,j.depth,0,mt,F,j.data);else if(P.isFramebufferTexture){if(pt)if(ft)e.texStorage2D(i.TEXTURE_2D,Kt,tt,j.width,j.height);else{let lt=j.width,Nt=j.height;for(let Jt=0;Jt<Kt;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,tt,lt,Nt,0,mt,F,null),lt>>=1,Nt>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in i){let lt=i.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),j.parentNode!==lt){lt.appendChild(j),m.add(P),lt.onpaint=Nt=>{let Jt=Nt.changedElements;for(let vt of m)Jt.includes(vt.image)&&(vt.needsUpdate=!0)},lt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let Jt=i.RGBA,vt=i.RGBA,xe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Jt,vt,xe,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(ft&&pt){let lt=Wt(gt[0]);e.texStorage2D(i.TEXTURE_2D,Kt,tt,lt.width,lt.height)}for(let lt=0,Nt=gt.length;lt<Nt;lt++)J=gt[lt],ft?It&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,mt,F,J):e.texImage2D(i.TEXTURE_2D,lt,tt,mt,F,J);P.generateMipmaps=!1}else if(ft){if(pt){let lt=Wt(j);e.texStorage2D(i.TEXTURE_2D,Kt,tt,lt.width,lt.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,F,j)}else e.texImage2D(i.TEXTURE_2D,0,tt,mt,F,j);f(P)&&P.mipmapsAutoUpdate===!0&&c(at),xt.__version=dt.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function Gt(D,P,X){if(P.image.length!==6)return;let at=Ct(D,P),et=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+X);let dt=n.get(et);if(et.version!==dt.__version||at===!0){e.activeTexture(i.TEXTURE0+X);let xt=ae.getPrimaries(ae.workingColorSpace),K=P.colorSpace===kn?null:ae.getPrimaries(P.colorSpace),j=P.colorSpace===kn||xt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let mt=P.isCompressedTexture||P.image[0].isCompressedTexture,F=P.image[0]&&P.image[0].isDataTexture,tt=[];for(let vt=0;vt<6;vt++)!mt&&!F?tt[vt]=S(P.image[vt],!0,r.maxCubemapSize):tt[vt]=F?P.image[vt].image:P.image[vt],tt[vt]=Ut(P,tt[vt]);let J=tt[0],gt=s.convert(P.format,P.colorSpace),ft=s.convert(P.type),pt=l(P.internalFormat,gt,ft,P.normalized,P.colorSpace),It=P.isVideoTexture!==!0,Kt=dt.__version===void 0||at===!0,lt=et.dataReady,Nt=b(P,J);Lt(i.TEXTURE_CUBE_MAP,P);let Jt;if(P.isDepthTexture){if(pt=M(P.format===gi,P.type),Kt)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,J.width,J.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,J.width,J.height,0,gt,ft,null)}else if(mt){It&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,pt,J.width,J.height);for(let vt=0;vt<6;vt++){Jt=tt[vt].mipmaps;for(let xe=0;xe<Jt.length;xe++){let Ge=Jt[xe];P.format!==zn?gt!==null?It?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,xe,0,0,Ge.width,Ge.height,gt,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,xe,pt,Ge.width,Ge.height,0,Ge.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,xe,0,0,Ge.width,Ge.height,gt,ft,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,xe,pt,Ge.width,Ge.height,0,gt,ft,Ge.data)}}}else{if(Jt=P.mipmaps,It&&Kt){Jt.length>0&&Nt++;let vt=Wt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,pt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(F){It?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,tt[vt].width,tt[vt].height,gt,ft,tt[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,tt[vt].width,tt[vt].height,0,gt,ft,tt[vt].data);for(let xe=0;xe<Jt.length;xe++){let Si=Jt[xe].image[vt].image;It?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,xe+1,0,0,Si.width,Si.height,gt,ft,Si.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,xe+1,pt,Si.width,Si.height,0,gt,ft,Si.data)}}else{It?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,gt,ft,tt[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,gt,ft,tt[vt]);for(let xe=0;xe<Jt.length;xe++){let Ge=Jt[xe];It?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,xe+1,0,0,gt,ft,Ge.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,xe+1,pt,gt,ft,Ge.image[vt])}}}f(P)&&P.mipmapsAutoUpdate===!0&&c(i.TEXTURE_CUBE_MAP),dt.__version=et.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function le(D,P,X,at,et,dt){let xt=s.convert(X.format,X.colorSpace),K=s.convert(X.type),j=l(X.internalFormat,xt,K,X.normalized,X.colorSpace),mt=n.get(P),F=n.get(X);if(F.__renderTarget=P,!mt.__hasExternalTextures){let tt=Math.max(1,P.width>>dt),J=Math.max(1,P.height>>dt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,dt,j,tt,J,P.depth,0,xt,K,null):e.texImage2D(et,dt,j,tt,J,0,xt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),st(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,et,F.__webglTexture,0,Vt(P)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,et,F.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(D,P,X){if(i.bindRenderbuffer(i.RENDERBUFFER,D),P.depthBuffer){let at=P.depthTexture,et=at&&at.isDepthTexture?at.type:null,dt=M(P.stencilBuffer,et),xt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;st(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(P),dt,P.width,P.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(P),dt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,dt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,D)}else{let at=P.textures;for(let et=0;et<at.length;et++){let dt=at[et],xt=s.convert(dt.format,dt.colorSpace),K=s.convert(dt.type),j=l(dt.internalFormat,xt,K,dt.normalized,dt.colorSpace);st(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(P),j,P.width,P.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(P),j,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,j,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(D,P,X){let at=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(P.depthTexture);et.__renderTarget=P;let dt=at?P.depthTexture.image[0]:P.depthTexture.image;(!et.__webglTexture||dt.width!==P.width||dt.height!==P.height)&&(dt.width=P.width,dt.height=P.height,P.depthTexture.needsUpdate=!0),at?it(P.depthTexture,0):Q(P.depthTexture,0);let xt=et.__webglTexture,K=Vt(P),j=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,mt=P.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===di)st(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,j,xt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,mt,j,xt,0);else if(P.depthTexture.format===gi)st(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,j,xt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,mt,j,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(D){let P=n.get(D),X=D.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==D.depthTexture){let at=D.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),at){let et=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),P.__depthDisposeCallback=et}P.__boundDepthTexture=at}if(D.depthTexture&&!P.__autoAllocateDepthBuffer)if(X)for(let at=0;at<6;at++)zt(P.__webglFramebuffer[at],D,at);else D.texture.mipmaps.length>0?zt(P.__webglFramebuffer[0],D,0):zt(P.__webglFramebuffer,D,0);else if(X){P.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[at]),P.__webglDepthbuffer[at]===void 0)P.__webglDepthbuffer[at]=i.createRenderbuffer(),Qt(P.__webglDepthbuffer[at],D,!1);else{let et=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=P.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,dt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),Qt(P.__webglDepthbuffer,D,!1);else{let et=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(D,P,X){let at=n.get(D);P!==void 0&&le(at.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&te(D)}function ne(D){let P=D.texture,X=n.get(D),at=n.get(P);D.addEventListener("dispose",R),A(D);let et=D.textures,dt=D.isWebGLCubeRenderTarget===!0,xt=et.length>1;if(xt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=P.version,o.memory.textures++),dt){X.__webglFramebuffer=[];for(let K=0;K<6;K++)if(P.mipmaps.length>0){X.__webglFramebuffer[K]=[];for(let j=0;j<P.mipmaps.length;j++)X.__webglFramebuffer[K][j]=i.createFramebuffer()}else X.__webglFramebuffer[K]=i.createFramebuffer()}else{if(P.mipmaps.length>0){X.__webglFramebuffer=[];for(let K=0;K<P.mipmaps.length;K++)X.__webglFramebuffer[K]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(xt)for(let K=0,j=et.length;K<j;K++){let mt=n.get(et[K]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&st(D)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let K=0;K<et.length;K++){let j=et[K];X.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[K]);let mt=s.convert(j.format,j.colorSpace),F=s.convert(j.type),tt=l(j.internalFormat,mt,F,j.normalized,j.colorSpace,D.isXRRenderTarget===!0),J=Vt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,tt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,X.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(X.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,P);for(let K=0;K<6;K++)if(P.mipmaps.length>0)for(let j=0;j<P.mipmaps.length;j++)le(X.__webglFramebuffer[K][j],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else le(X.__webglFramebuffer[K],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);f(P)?c(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let K=0,j=et.length;K<j;K++){let mt=et[K],F=n.get(mt),tt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(tt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,F.__webglTexture),Lt(tt,mt),le(X.__webglFramebuffer,D,mt,i.COLOR_ATTACHMENT0+K,tt,0),f(mt)&&c(tt)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(K=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,at.__webglTexture),Lt(K,P),P.mipmaps.length>0)for(let j=0;j<P.mipmaps.length;j++)le(X.__webglFramebuffer[j],D,P,i.COLOR_ATTACHMENT0,K,j);else le(X.__webglFramebuffer,D,P,i.COLOR_ATTACHMENT0,K,0);f(P)?c(K):P.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&te(D)}function V(D){let P=D.textures;for(let X=0,at=P.length;X<at;X++){let et=P[X];if(f(et)&&et.mipmapsAutoUpdate===!0){let dt=v(D),xt=n.get(et).__webglTexture;e.bindTexture(dt,xt),c(dt),e.unbindTexture()}}}let ie=[];function kt(D){if(D.samples>0){if(st(D)===!1){let P=D.textures,X=D.width,at=D.height,et=i.COLOR_BUFFER_BIT,dt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(D),K=P.length>1;if(K)for(let mt=0;mt<P.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let mt=0;mt<P.length;mt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let F=n.get(P[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,X,at,0,0,X,at,et,i.NEAREST),h===!0&&(ie.length=0,ie.push(i.COLOR_ATTACHMENT0+mt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ie.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let mt=0;mt<P.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let F=n.get(P[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&h){let P=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Vt(D){return Math.min(r.maxSamples,D.samples)}function st(D){let P=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Zt(D){let P=o.render.frame;d.get(D)!==P&&(d.set(D,P),D.update())}function Ut(D,P){let X=D.colorSpace,at=D.format,et=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==Ps&&X!==kn&&(ae.getTransfer(X)===ge?(at!==zn||et!==hn)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",X)),P}function Wt(D){return typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame!="undefined"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=ht,this.resetTextureUnits=Z,this.getTextureUnits=Y,this.setTextureUnits=nt,this.setTexture2D=Q,this.setTexture2DArray=ct,this.setTexture3D=ot,this.setTextureCube=it,this.rebindTextures=ee,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=le,this.useMultisampledRTT=st,this.dispose=U}function Dv(i,t){function e(n,r=kn){let s,o=ae.getTransfer(r);if(n===hn)return i.UNSIGNED_BYTE;if(n===qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yh)return i.BYTE;if(n===vh)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===bh)return i.ALPHA;if(n===Th)return i.RGB;if(n===zn)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===Za)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===Ka)return i.RGBA_INTEGER;if(n===ao||n===co||n===lo||n===ho)if(o===ge)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ao)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ao)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===Qa||n===tc||n===ec)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ja)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ec)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===rc||n===sc||n===oc||n===uo||n===ac)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===nc||n===ic)return o===ge?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===rc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===sc)return s.COMPRESSED_R11_EAC;if(n===oc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===uo)return s.COMPRESSED_RG11_EAC;if(n===ac)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===_c||n===xc||n===yc||n===vc||n===Sc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===cc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===bc||n===Tc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Mc)return o===ge?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Ac||n===fo||n===Ec)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===wc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ec)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Hs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new jn({vertexShader:Nv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new Qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends Nn{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",h=1,u=null,d=null,m=null,p=null,g=null,x=null,T=typeof XRWebGLBinding!="undefined",_=new Kh,y={},S=e.getContextAttributes(),f=null,c=null,v=[],l=[],M=new wt,b=null,A=null,w=new tn;w.viewport=new fe;let E=new tn;E.viewport=new fe;let R=[w,E],C=new Ba,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Q=v[G];return Q===void 0&&(Q=new Or,v[G]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(G){let Q=v[G];return Q===void 0&&(Q=new Or,v[G]=Q),Q.getGripSpace()},this.getHand=function(G){let Q=v[G];return Q===void 0&&(Q=new Or,v[G]=Q),Q.getHandSpace()};function B(G){let Q=l.indexOf(G.inputSource);if(Q===-1)return;let ct=v[Q];ct!==void 0&&(ct.update(G.inputSource,G.frame,u||o),ct.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",H);for(let G=0;G<v.length;G++){let Q=l[G];Q!==null&&(l[G]=null,v[G].disconnect(Q))}L=null,U=null,_.reset();for(let G in y)delete y[G];if(t.setRenderTarget(f),g=null,p=null,m=null,r=null,c=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(M.width,M.height,!1),A!==null){let G=A.camera;G.fov=A.fov,G.zoom=A.zoom,G.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(G){u=G},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return m===null&&T&&(m=new XRWebGLBinding(r,e)),m},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(f=t.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",O),r.addEventListener("inputsourceschange",H),S.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(M),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,ot=null,it=null;S.depth&&(it=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=S.stencil?gi:di,ot=S.stencil?rr:On);let rt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:s};m=this.getBinding(),p=m.createProjectionLayer(rt),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),c=new _n(p.textureWidth,p.textureHeight,{format:zn,type:hn,depthTexture:new pi(p.textureWidth,p.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ct={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,e,ct),r.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),c=new _n(g.framebufferWidth,g.framebufferHeight,{format:zn,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}c.isXRRenderTarget=!0,this.setFoveation(h),u=null,o=await r.requestReferenceSpace(a),ht.setContext(r),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(G){for(let Q=0;Q<G.removed.length;Q++){let ct=G.removed[Q],ot=l.indexOf(ct);ot>=0&&(l[ot]=null,v[ot].disconnect(ct))}for(let Q=0;Q<G.added.length;Q++){let ct=G.added[Q],ot=l.indexOf(ct);if(ot===-1){for(let rt=0;rt<v.length;rt++)if(rt>=l.length){l.push(ct),ot=rt;break}else if(l[rt]===null){l[rt]=ct,ot=rt;break}if(ot===-1)break}let it=v[ot];it&&it.connect(ct)}}function k(G,Q){Q===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Q.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let Q=G.near,ct=G.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(ct=_.depthFar)),C.near=E.near=w.near=Q,C.far=E.far=w.far=ct,(L!==C.near||U!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,U=C.far),C.layers.mask=G.layers.mask|6,w.layers.mask=C.layers.mask&-5,E.layers.mask=C.layers.mask&-3;let ot=G.parent,it=C.cameras;k(C,ot);for(let rt=0;rt<it.length;rt++)k(it[rt],ot);C.projectionMatrix.copy(w.projectionMatrix),C.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&G.isPerspectiveCamera&&(A={camera:G,fov:G.fov,zoom:G.zoom}),Z(G,C,ot)};function Z(G,Q,ct){ct===null?G.matrix.copy(Q.matrixWorld):(G.matrix.copy(ct.matrixWorld),G.matrix.invert(),G.matrix.multiply(Q.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Q.projectionMatrix),G.projectionMatrixInverse.copy(Q.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ur*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&g===null))return h},this.setFoveation=function(G){h=G,p!==null&&(p.fixedFoveation=G),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(C)},this.getCameraTexture=function(G){return y[G]};let Y=null;function nt(G,Q){if(d=Q.getViewerPose(u||o),x=Q,d!==null){let ct=d.views;g!==null&&(t.setRenderTargetFramebuffer(c,g.framebuffer),t.setRenderTarget(c));let ot=!1;ct.length!==C.cameras.length&&(C.cameras.length=0,ot=!0);for(let ut=0;ut<ct.length;ut++){let Lt=ct[ut],Ct=null;if(g!==null)Ct=g.getViewport(Lt);else{let Ft=m.getViewSubImage(p,Lt);Ct=Ft.viewport,ut===0&&(t.setRenderTargetTextures(c,Ft.colorTexture,Ft.depthStencilTexture),t.setRenderTarget(c))}let Tt=R[ut];Tt===void 0&&(Tt=new tn,Tt.layers.enable(ut),Tt.viewport=new fe,R[ut]=Tt),Tt.matrix.fromArray(Lt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(Lt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),ut===0&&(C.matrix.copy(Tt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ot===!0&&C.cameras.push(Tt)}let it=r.enabledFeatures;if(it&&it.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){m=n.getBinding();let ut=m.getDepthInformation(ct[0]);ut&&ut.isValid&&ut.texture&&_.init(ut,r.renderState)}if(it&&it.includes("camera-access")&&T){t.state.unbindTexture(),m=n.getBinding();for(let ut=0;ut<ct.length;ut++){let Lt=ct[ut].camera;if(Lt){let Ct=y[Lt];Ct||(Ct=new Hs,y[Lt]=Ct);let Tt=m.getCameraImage(Lt);Ct.sourceTexture=Tt}}}}for(let ct=0;ct<v.length;ct++){let ot=l[ct],it=v[ct];ot!==null&&it!==void 0&&it.update(ot,Q,u||o)}Y&&Y(G,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),x=null}let ht=new $d;ht.setAnimationLoop(nt),this.setAnimationLoop=function(G){Y=G},this.dispose=function(){}}},Fv=new Bt,sp=new Ht;sp.set(-1,0,0,0,1,0,0,0,1);function Ov(i,t){function e(_,y){_.matrixAutoUpdate===!0&&_.updateMatrix(),y.value.copy(_.matrix)}function n(_,y){y.color.getRGB(_.fogColor.value,Nh(i)),y.isFog?(_.fogNear.value=y.near,_.fogFar.value=y.far):y.isFogExp2&&(_.fogDensity.value=y.density)}function r(_,y,S,f,c){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?s(_,y):y.isMeshLambertMaterial?(s(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(s(_,y),m(_,y)):y.isMeshPhongMaterial?(s(_,y),d(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(s(_,y),p(_,y),y.isMeshPhysicalMaterial&&g(_,y,c)):y.isMeshMatcapMaterial?(s(_,y),x(_,y)):y.isMeshDepthMaterial?s(_,y):y.isMeshDistanceMaterial?(s(_,y),T(_,y)):y.isMeshNormalMaterial?s(_,y):y.isLineBasicMaterial?(o(_,y),y.isLineDashedMaterial&&a(_,y)):y.isPointsMaterial?h(_,y,S,f):y.isSpriteMaterial?u(_,y):y.isShadowMaterial?(_.color.value.copy(y.color),_.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(_,y){_.opacity.value=y.opacity,y.color&&_.diffuse.value.copy(y.color),y.emissive&&_.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(_.map.value=y.map,e(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,e(y.alphaMap,_.alphaMapTransform)),y.bumpMap&&(_.bumpMap.value=y.bumpMap,e(y.bumpMap,_.bumpMapTransform),_.bumpScale.value=y.bumpScale,y.side===Be&&(_.bumpScale.value*=-1)),y.normalMap&&(_.normalMap.value=y.normalMap,e(y.normalMap,_.normalMapTransform),_.normalScale.value.copy(y.normalScale),y.side===Be&&_.normalScale.value.negate()),y.displacementMap&&(_.displacementMap.value=y.displacementMap,e(y.displacementMap,_.displacementMapTransform),_.displacementScale.value=y.displacementScale,_.displacementBias.value=y.displacementBias),y.emissiveMap&&(_.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,_.emissiveMapTransform)),y.specularMap&&(_.specularMap.value=y.specularMap,e(y.specularMap,_.specularMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest);let S=t.get(y),f=S.envMap,c=S.envMapRotation;f&&(_.envMap.value=f,_.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(c)).transpose(),f.isCubeTexture&&f.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(sp),_.reflectivity.value=y.reflectivity,_.ior.value=y.ior,_.refractionRatio.value=y.refractionRatio),y.lightMap&&(_.lightMap.value=y.lightMap,_.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,_.lightMapTransform)),y.aoMap&&(_.aoMap.value=y.aoMap,_.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,_.aoMapTransform))}function o(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,y.map&&(_.map.value=y.map,e(y.map,_.mapTransform))}function a(_,y){_.dashSize.value=y.dashSize,_.totalSize.value=y.dashSize+y.gapSize,_.scale.value=y.scale}function h(_,y,S,f){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.size.value=y.size*S,_.scale.value=f*.5,y.map&&(_.map.value=y.map,e(y.map,_.uvTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,e(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function u(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.rotation.value=y.rotation,y.map&&(_.map.value=y.map,e(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,e(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function d(_,y){_.specular.value.copy(y.specular),_.shininess.value=Math.max(y.shininess,1e-4)}function m(_,y){y.gradientMap&&(_.gradientMap.value=y.gradientMap)}function p(_,y){_.metalness.value=y.metalness,y.metalnessMap&&(_.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,_.metalnessMapTransform)),_.roughness.value=y.roughness,y.roughnessMap&&(_.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,_.roughnessMapTransform)),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)}function g(_,y,S){_.ior.value=y.ior,y.diffuseRoughness>0&&(_.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),y.sheen>0&&(_.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),_.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(_.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,_.sheenColorMapTransform)),y.sheenRoughnessMap&&(_.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,_.sheenRoughnessMapTransform))),y.clearcoat>0&&(_.clearcoat.value=y.clearcoat,_.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(_.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,_.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(_.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Be&&_.clearcoatNormalScale.value.negate())),y.dispersion>0&&(_.dispersion.value=y.dispersion),y.retroreflectivity>0&&(_.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(_.iridescence.value=y.iridescence,_.iridescenceIOR.value=y.iridescenceIOR,_.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(_.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,_.iridescenceMapTransform)),y.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),y.transmission>0&&(_.transmission.value=y.transmission,_.transmissionSamplerMap.value=S.texture,_.transmissionSamplerSize.value.set(S.width,S.height),y.transmissionMap&&(_.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,_.transmissionMapTransform)),_.thickness.value=y.thickness,y.thicknessMap&&(_.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=y.attenuationDistance,_.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(_.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(_.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=y.specularIntensity,_.specularColor.value.copy(y.specularColor),y.specularColorMap&&(_.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,_.specularColorMapTransform)),y.specularIntensityMap&&(_.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,y){y.matcap&&(_.matcap.value=y.matcap)}function T(_,y){let S=t.get(y).light;_.referencePosition.value.setFromMatrixPosition(S.matrixWorld),_.nearDistance.value=S.shadow.camera.near,_.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Bv(i,t,e,n){let r={},s={};function o(S,f){let c=f.program;n.uniformBlockBinding(S,c,r[S.id])}function a(S,f){let c=r[S.id];c===void 0&&(x(S),c=h(S),r[S.id]=c,S.addEventListener("dispose",_));let v=f.program;n.updateUBOMapping(S,v);let l=t.render.frame;s[S.id]!==l&&(u(S),s[S.id]=l)}function h(S){let f=i.createBuffer(),c=S.__size,v=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,f),i.bufferData(i.UNIFORM_BUFFER,c,v),i.bindBuffer(i.UNIFORM_BUFFER,null),f}function u(S){let f=r[S.id],c=S.uniforms,v=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,f);for(let l=0,M=c.length;l<M;l++){let b=c[l];if(Array.isArray(b))for(let A=0,w=b.length;A<w;A++)d(b[A],l,A,v);else d(b,l,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,f,c,v){if(p(S,f,c,v)===!0){let l=S.__offset,M=S.value;if(Array.isArray(M)){let b=0;for(let A=0;A<M.length;A++){let w=M[A],E=T(w,!0);m(w,S.__data,b),b+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else m(M,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,l,S.__data)}}function m(S,f,c){typeof S=="number"||typeof S=="boolean"?f[c]=S:S.isMatrix3?(f[c]=S.elements[0],f[c+1]=S.elements[1],f[c+2]=S.elements[2],f[c+3]=0,f[c+4]=S.elements[3],f[c+5]=S.elements[4],f[c+6]=S.elements[5],f[c+7]=0,f[c+8]=S.elements[6],f[c+9]=S.elements[7],f[c+10]=S.elements[8],f[c+11]=0):ArrayBuffer.isView(S)?f.set(S.subarray(0,f.length-c),c):S.toArray(f,c)}function p(S,f,c,v){let l=S.value,M=f+"_"+c;if(Array.isArray(l)){v[M]===void 0&&(v[M]=[]);let b=v[M],A=!1;for(let w=0;w<l.length;w++)g(l[w],b,w)===!0&&(A=!0);return A}return g(l,v,M)}function g(S,f,c){if(f[c]===void 0)return typeof S=="number"||typeof S=="boolean"?f[c]=S:ArrayBuffer.isView(S)?f[c]=S.slice():f[c]=S.clone(),!0;{let v=f[c];if(typeof S=="number"||typeof S=="boolean"){if(v!==S)return f[c]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(v.equals(S)===!1)return v.copy(S),!0}}return!1}function x(S){let f=S.uniforms,c=0,v=16;for(let M=0,b=f.length;M<b;M++){let A=Array.isArray(f[M])?f[M]:[f[M]];for(let w=0,E=A.length;w<E;w++){let R=A[w],C=Array.isArray(R.value)?R.value:[R.value],L=Array.isArray(f[M])||Array.isArray(R.value),U=c;for(let O=0,H=C.length;O<H;O++){let k=C[O],Z=T(k,L),Y=c%v,nt=Y%Z.boundary,ht=Y+nt;c+=nt,ht!==0&&v-ht<Z.storage&&(c+=v-ht),O===0&&(U=c),c+=Z.storage}let B=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new B((c-U)/Float32Array.BYTES_PER_ELEMENT),R.__offset=U}}let l=c%v;return l>0&&(c+=v-l),S.__size=c,S.__cache={},this}function T(S,f){let c={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(c.boundary=4,c.storage=4):S.isVector2?(c.boundary=8,c.storage=8):S.isVector3||S.isColor?(c.boundary=16,c.storage=12):S.isVector4?(c.boundary=16,c.storage=16):S.isMatrix3?(c.boundary=16,c.storage=48):S.isMatrix4?(c.boundary=16,c.storage=64):S.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(c.boundary=16,c.storage=S.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",S),f===!0&&(c.boundary=16,c.storage=Math.ceil(c.storage/16)*16),c}function _(S){let f=S.target;f.removeEventListener("dispose",_),i.deleteBuffer(r[f.id]),delete r[f.id],delete s[f.id]}function y(){for(let S in r)i.deleteBuffer(r[S]);r={},s={}}return{bind:o,update:a,dispose:y}}var zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function kv(){return ti===null&&(ti=new Os(zv,16,16,Ui,Bn),ti.name="DFG_LUT",ti.minFilter=on,ti.magFilter=on,ti.wrapS=Zn,ti.wrapT=Zn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var Pc=class{constructor(t={}){let{canvas:e=pd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:g=hn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let T=g,_=new Set([Ka,Ja,$a]),y=new Set([hn,On,qr,rr,qa,Ya]),S=new Uint32Array(4),f=new Int32Array(4),c={textures:[],min:[],max:[],resolution:[]},v=null,l=null,M=[],b=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,E=!1,R=null,C=null,L=null,U=null;this._outputColorSpace=sn;let B=0,O=0,H=null,k=-1,Z=null,Y=new fe,nt=new fe,ht=null,G=new qt(0),Q=0,ct=e.width,ot=e.height,it=1,rt=null,bt=null,ut=new fe(0,0,ct,ot),Lt=new fe(0,0,ct,ot),Ct=!1,Tt=new Ci,Ft=new Ta,Dt=!1,Gt=!1,le=new Bt,Qt=new N,zt=new fe,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function ne(){return H===null?it:1}let V=n;function ie(I,z){return e.getContext(I,z)}let kt,Vt,st,Zt,Ut,Wt,D,P,X,at,et,dt,xt,K,j,mt,F,tt,J,gt,ft,pt,It;try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),V===null){let z="webgl2";if(V=ie(z,I),V===null)throw ie(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(I){throw e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Xt("WebGLRenderer: "+I.message),I}function Kt(){kt=new Kx(V),kt.init(),ft=new Dv(V,kt),Vt=new kx(V,kt,t,ft),st=new Iv(V,kt),Vt.reversedDepthBuffer&&p&&st.buffers.depth.setReversed(!0),C=V.createFramebuffer(),L=V.createFramebuffer(),U=V.createFramebuffer(),Zt=new ty(V),Ut=new _v,Wt=new Lv(V,kt,st,Ut,Vt,ft,Zt),D=new Jx(w),P=new n0(V),pt=new Bx(V,P),X=new jx(V,P,Zt,pt),at=new ny(V,X,P,pt,Zt),tt=new ey(V,Vt,Wt),j=new Vx(Ut),et=new gv(w,D,kt,Vt,pt,j),dt=new Ov(w,Ut),xt=new yv,K=new wv(kt),F=new Ox(w,D,st,at,x,h),mt=new Pv(w,at,Vt),It=new Bv(V,Zt,Vt,st),J=new zx(V,kt,Zt),gt=new Qx(V,kt,Zt),Zt.programs=et.programs,w.capabilities=Vt,w.extensions=kt,w.properties=Ut,w.renderLists=xt,w.shadowMap=mt,w.state=st,w.info=Zt}T!==hn&&(A=new ry(T,e.width,e.height,a,r,s));let lt=new jh(w,V);this.xr=lt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let I=kt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=kt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(I){I!==void 0&&(it=I,this.setSize(ct,ot,!1))},this.getSize=function(I){return I.set(ct,ot)},this.setSize=function(I,z,$=!0){if(lt.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=I,ot=z,e.width=Math.floor(I*it),e.height=Math.floor(z*it),$===!0&&(e.style.width=I+"px",e.style.height=z+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,I,z)},this.getDrawingBufferSize=function(I){return I.set(ct*it,ot*it).floor()},this.setDrawingBufferSize=function(I,z,$){ct=I,ot=z,it=$,e.width=Math.floor(I*$),e.height=Math.floor(z*$),this.setViewport(0,0,I,z)},this.setEffects=function(I){if(T===hn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let z=0;z<I.length;z++)if(I[z].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(Y)},this.getViewport=function(I){return I.copy(ut)},this.setViewport=function(I,z,$,W){I.isVector4?ut.set(I.x,I.y,I.z,I.w):ut.set(I,z,$,W),st.viewport(Y.copy(ut).multiplyScalar(ne()).round())},this.getScissor=function(I){return I.copy(Lt)},this.setScissor=function(I,z,$,W){I.isVector4?Lt.set(I.x,I.y,I.z,I.w):Lt.set(I,z,$,W),st.scissor(nt.copy(Lt).multiplyScalar(ne()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(I){st.setScissorTest(Ct=I)},this.setOpaqueSort=function(I){rt=I},this.setTransparentSort=function(I){bt=I},this.getClearColor=function(I){return I.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(I=!0,z=!0,$=!0){let W=0;if(I){let q=!1;if(H!==null){let yt=H.texture.format;q=_.has(yt)}if(q){let yt=H.texture.type,At=y.has(yt),_t=F.getClearColor(),Mt=F.getClearAlpha(),Pt=_t.r,$t=_t.g,se=_t.b;At?(S[0]=Pt,S[1]=$t,S[2]=se,S[3]=Mt,V.clearBufferuiv(V.COLOR,0,S)):(f[0]=Pt,f[1]=$t,f[2]=se,f[3]=Mt,V.clearBufferiv(V.COLOR,0,f))}else W|=V.COLOR_BUFFER_BIT}z&&(W|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&V.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),F.dispose(),xt.dispose(),K.dispose(),Wt.dispose(),Ut.dispose(),D.dispose(),at.dispose(),X.dispose(),pt.dispose(),It.dispose(),et.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",$u),lt.removeEventListener("sessionend",Ju),Hi.stop()};function Nt(I){I.preventDefault(),Ch("WebGLRenderer: Context Lost."),E=!0}function Jt(){Ch("WebGLRenderer: Context Restored."),E=!1;let I=Zt.autoReset,z=mt.enabled,$=mt.autoUpdate,W=mt.needsUpdate,q=mt.type;Kt(),Zt.autoReset=I,mt.enabled=z,mt.autoUpdate=$,mt.needsUpdate=W,mt.type=q}function vt(I){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function xe(I){let z=I.target;z.removeEventListener("dispose",xe),Ge(z)}function Ge(I){Si(I),Ut.remove(I)}function Si(I){let z=Ut.get(I).programs;z!==void 0&&(z.forEach(function($){et.releaseProgram($)}),I.isShaderMaterial&&et.releaseShaderCache(I))}this.renderBufferDirect=function(I,z,$,W,q,yt){z===null&&(z=te);let At=q.isMesh&&q.matrixWorld.determinantAffine()<0,_t=Bm(I,z,$,W,q);st.setMaterial(W,At);let Mt=$.index,Pt=1;if(W.wireframe===!0){if(Mt=X.getWireframeAttribute($),Mt===void 0)return;Pt=2}let $t=$.drawRange,se=$.attributes.position,Et=$t.start*Pt,oe=($t.start+$t.count)*Pt;yt!==null&&(Et=Math.max(Et,yt.start*Pt),oe=Math.min(oe,(yt.start+yt.count)*Pt)),Mt!==null?(Et=Math.max(Et,0),oe=Math.min(oe,Mt.count)):se!=null&&(Et=Math.max(Et,0),oe=Math.min(oe,se.count));let Fe=oe-Et;if(Fe<0||Fe===1/0)return;pt.setup(q,W,_t,$,Mt);let we,Se=J;if(Mt!==null&&(we=P.get(Mt),Se=gt,Se.setIndex(we)),q.isMesh)W.wireframe===!0?(st.setLineWidth(W.wireframeLinewidth*ne()),Se.setMode(V.LINES)):Se.setMode(V.TRIANGLES);else if(q.isLine){let Je=W.linewidth;Je===void 0&&(Je=1),st.setLineWidth(Je*ne()),q.isLineSegments?Se.setMode(V.LINES):q.isLineLoop?Se.setMode(V.LINE_LOOP):Se.setMode(V.LINE_STRIP)}else q.isPoints?Se.setMode(V.POINTS):q.isSprite&&Se.setMode(V.TRIANGLES);if(q.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))Se.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Je=q._multiDrawStarts,Rt=q._multiDrawCounts,rn=q._multiDrawCount,ue=Mt?P.get(Mt).bytesPerElement:1,Wi=Ut.get(W).currentProgram.getUniforms();for(let Ke=0;Ke<rn;Ke++)Wi.setValue(V,"_gl_DrawID",Ke),Se.render(Je[Ke]/ue,Rt[Ke])}else if(q.isInstancedMesh)Se.renderInstances(Et,Fe,q.count);else if($.isInstancedBufferGeometry){let Je=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Rt=Math.min($.instanceCount,Je);Se.renderInstances(Et,Fe,Rt)}else Se.render(Et,Fe)};function Zu(I,z,$,W){R!==null&&I.isNodeMaterial&&R.setObject(W,I),Dt===!0&&j.setState(I,$,!1),I.transparent===!0&&I.side===ln&&I.forceSinglePass===!1?(I.side=Be,I.needsUpdate=!0,ys(I,z,W),I.side=Fn,I.needsUpdate=!0,ys(I,z,W),I.side=ln):ys(I,z,W)}this.compile=function(I,z,$=null){$===null&&($=I),R!==null&&R.renderStart(I,z,$),l=K.get($),l.init(z),b.push(l),$.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(l.pushLight(q),q.castShadow&&l.pushShadow(q))}),I!==$&&I.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(l.pushLight(q),q.castShadow&&l.pushShadow(q))}),l.setupLights(),R!==null&&R.updateLights(l.state.lightsArray),Gt=this.localClippingEnabled,Dt=j.init(this.clippingPlanes,Gt),Dt===!0&&j.setGlobalState(this.clippingPlanes,z),R!==null&&mt.render(l.state.shadowsArray,$,z);let W=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let yt=q.material;if(yt)if(Array.isArray(yt))for(let At=0;At<yt.length;At++){let _t=yt[At];Zu(_t,$,z,q),W.add(_t)}else Zu(yt,$,z,q),W.add(yt)}),l=b.pop(),R!==null&&R.renderEnd(),W},this.compileAsync=function(I,z,$=null){let W=this.compile(I,z,$);return new Promise(q=>{function yt(){if(W.forEach(function(At){let Mt=Ut.get(At).currentProgram;(Mt===void 0||Mt.isReady())&&W.delete(At)}),W.size===0){q(I);return}setTimeout(yt,10)}kt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Al=null;function Fm(I){Al&&Al(I)}function $u(){Hi.stop()}function Ju(){Hi.start()}let Hi=new $d;Hi.setAnimationLoop(Fm),typeof self!="undefined"&&Hi.setContext(self),this.setAnimationLoop=function(I){Al=I,lt.setAnimationLoop(I),I===null?Hi.stop():Hi.start()},lt.addEventListener("sessionstart",$u),lt.addEventListener("sessionend",Ju),this.render=function(I,z){if(z!==void 0&&z.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;R!==null&&R.renderStart(I,z);let $=lt.enabled===!0&&lt.isPresenting===!0,W=A!==null&&(H===null||$)&&A.begin(w,H);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(z),z=lt.getCamera()),I.isScene===!0&&I.onBeforeRender(w,I,z,H),l=K.get(I,b.length),l.init(z),l.state.textureUnits=Wt.getTextureUnits(),b.push(l),le.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ft.setFromArrayCamera(z):Tt.setFromProjectionMatrix(le,wn,z.reversedDepth),Gt=this.localClippingEnabled,Dt=j.init(this.clippingPlanes,Gt),v=xt.get(I,M.length),v.init(),M.push(v),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let At=w.xr.getDepthSensingMesh();At!==null&&El(At,z,-1/0,w.sortObjects)}El(I,z,0,w.sortObjects),v.finish(),R!==null&&R.updateLights(l.state.lightsArray),w.sortObjects===!0&&v.sort(rt,bt),ee=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,ee&&F.addToRenderList(v,I),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&j.beginShadows();let q=l.state.shadowsArray;if(mt.render(q,I,z),Dt===!0&&j.endShadows(),(W&&A.hasRenderPass())===!1){let At=v.opaque,_t=v.transmissive;if(l.setupLights(),z.isArrayCamera){let Mt=z.cameras;if(_t.length>0)for(let Pt=0,$t=Mt.length;Pt<$t;Pt++){let se=Mt[Pt];ju(At,_t,I,se)}ee&&F.render(I);for(let Pt=0,$t=Mt.length;Pt<$t;Pt++){let se=Mt[Pt];Ku(v,I,se,se.viewport)}}else _t.length>0&&ju(At,_t,I,z),ee&&F.render(I),Ku(v,I,z)}H!==null&&O===0&&(Wt.updateMultisampleRenderTarget(H),Wt.updateRenderTargetMipmap(H)),W&&A.end(w),I.isScene===!0&&I.onAfterRender(w,I,z),pt.resetDefaultState(),k=-1,Z=null,b.pop(),b.length>0?(l=b[b.length-1],Wt.setTextureUnits(l.state.textureUnits),Dt===!0&&j.setGlobalState(w.clippingPlanes,l.state.camera)):l=null,M.pop(),M.length>0?v=M[M.length-1]:v=null,R!==null&&R.renderEnd()};function El(I,z,$,W){if(I.visible===!1)return;if(I.layers.test(z.layers)){if(I.isGroup)$=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(z);else if(I.isLight)l.pushLight(I),I.castShadow&&l.pushShadow(I);else if(I.isSprite){let At=z.isArrayCamera?Ft:Tt;if(!I.frustumCulled||I.intersectsFrustum(At)){W&&zt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(le);let _t=at.update(I),Mt=I.material;Mt.visible&&v.push(I,_t,Mt,$,zt.z,null,z)}}else if(I.isMesh||I.isLine||I.isPoints){let At=z.isArrayCamera?Ft:Tt;if(!I.frustumCulled||I.intersectsFrustum(At)){let _t=at.update(I),Mt=I.material;if(W&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),zt.copy(I.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),zt.copy(_t.boundingSphere.center)),zt.applyMatrix4(I.matrixWorld).applyMatrix4(le)),Array.isArray(Mt)){let Pt=_t.groups;for(let $t=0,se=Pt.length;$t<se;$t++){let Et=Pt[$t],oe=Mt[Et.materialIndex];oe&&oe.visible&&v.push(I,_t,oe,$,zt.z,Et,z)}}else Mt.visible&&v.push(I,_t,Mt,$,zt.z,null,z)}}}let yt=I.children;for(let At=0,_t=yt.length;At<_t;At++)El(yt[At],z,$,W)}function Ku(I,z,$,W){let{opaque:q,transmissive:yt,transparent:At}=I;l.setupLightsView($),Dt===!0&&j.setGlobalState(w.clippingPlanes,$),W&&st.viewport(Y.copy(W)),q.length>0&&Oo(q,z,$),yt.length>0&&Oo(yt,z,$),At.length>0&&Oo(At,z,$),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function ju(I,z,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(l.state.transmissionRenderTarget[W.id]===void 0){let Et=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");l.state.transmissionRenderTarget[W.id]=new _n(1,1,{generateMipmaps:!0,type:Et?Bn:hn,minFilter:mi,samples:Math.max(4,Vt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let yt=l.state.transmissionRenderTarget[W.id],At=W.viewport||Y;yt.setSize(At.z*w.transmissionResolutionScale,At.w*w.transmissionResolutionScale);let _t=w.getRenderTarget(),Mt=w.getActiveCubeFace(),Pt=w.getActiveMipmapLevel();w.setRenderTarget(yt),w.getClearColor(G),Q=w.getClearAlpha(),Q<1&&w.setClearColor(16777215,.5),w.clear(),ee&&F.render($);let $t=w.toneMapping;w.toneMapping=Qn;let se=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),l.setupLightsView(W),Dt===!0&&j.setGlobalState(w.clippingPlanes,W),Oo(I,$,W),Wt.updateMultisampleRenderTarget(yt),Wt.updateRenderTargetMipmap(yt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let oe=0,Fe=z.length;oe<Fe;oe++){let we=z[oe],{object:Se,geometry:Je,material:Rt,group:rn}=we;if(Rt.side===ln&&Se.layers.test(W.layers)){let ue=Rt.side;Rt.side=Be,Rt.needsUpdate=!0,Qu(Se,$,W,Je,Rt,rn),Rt.side=ue,Rt.needsUpdate=!0,Et=!0}}Et===!0&&(Wt.updateMultisampleRenderTarget(yt),Wt.updateRenderTargetMipmap(yt))}w.setRenderTarget(_t,Mt,Pt),w.setClearColor(G,Q),se!==void 0&&(W.viewport=se),w.toneMapping=$t}function Oo(I,z,$){let W=z.isScene===!0?z.overrideMaterial:null;for(let q=0,yt=I.length;q<yt;q++){let At=I[q],{object:_t,geometry:Mt,group:Pt}=At,$t=At.material;$t.allowOverride===!0&&W!==null&&($t=W),_t.layers.test($.layers)&&Qu(_t,z,$,Mt,$t,Pt)}}function Qu(I,z,$,W,q,yt){R!==null&&q.isNodeMaterial&&R.setObject(I,q),I.onBeforeRender(w,z,$,W,q,yt),I.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(w,z,$,W,I,yt),q.transparent===!0&&q.side===ln&&q.forceSinglePass===!1?(q.side=Be,q.needsUpdate=!0,w.renderBufferDirect($,z,W,q,I,yt),q.side=Fn,q.needsUpdate=!0,w.renderBufferDirect($,z,W,q,I,yt),q.side=ln):w.renderBufferDirect($,z,W,q,I,yt),I.onAfterRender(w,z,$,W,q,yt)}function tf(I){let z=0;for(let $ of I)$.texture!==null&&z++;return z}function ys(I,z,$){z.isScene!==!0&&(z=te);let W=Ut.get(I),q=l.state.lights,yt=l.state.shadowsArray,At=q.state.version,_t=et.getParameters(I,q.state,yt,z,$,l.state.lightProbeGridArray),Mt=et.getProgramCacheKey(_t),Pt=W.programs;W.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let $t=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;W.envMap=D.get(I.envMap||W.environment,$t),W.envMapRotation=W.environment!==null&&I.envMap===null?z.environmentRotation:I.envMapRotation,Pt===void 0&&(I.addEventListener("dispose",xe),Pt=new Map,W.programs=Pt,W.programVariants=new Map);let se=Pt.get(Mt);if(se!==void 0){if(W.currentProgram===se&&W.lightsStateVersion===At)return nf(I,_t),se}else _t.uniforms=et.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,$,_t),I.onBeforeCompile(_t,w),se=et.acquireProgram(_t,Mt),Pt.set(Mt,se),W.uniforms=_t.uniforms;let Et=W.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Et.clippingPlanes=j.uniform),nf(I,_t),W.needsLights=km(I),W.lightsStateVersion=At,W.needsLights&&(Et.ambientLightColor.value=q.state.ambient,Et.lightProbe.value=q.state.probe,Et.sunLights.value=q.state.sun,Et.sunLightShadows.value=q.state.sunShadow,Et.directionalLights.value=q.state.directional,Et.directionalLightShadows.value=q.state.directionalShadow,Et.spotLights.value=q.state.spot,Et.spotLightShadows.value=q.state.spotShadow,Et.rectAreaLights.value=q.state.rectArea,Et.ltc_1.value=q.state.rectAreaLTC1,Et.ltc_2.value=q.state.rectAreaLTC2,Et.pointLights.value=q.state.point,Et.pointLightShadows.value=q.state.pointShadow,Et.hemisphereLights.value=q.state.hemi,Et.sunShadowMatrix.value=q.state.sunShadowMatrix,Et.sunShadowCascade.value=q.state.sunShadowCascade,Et.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Et.spotLightMatrix.value=q.state.spotLightMatrix,Et.spotLightMap.value=q.state.spotLightMap,Et.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=tf(l.state.lightProbeGridArray),W.currentProgram=se,W.uniformsList=null,se}function Om(I,z,$,W,q){let yt=Ut.get(I),At=yt.currentProgram.id+","+W+","+q,_t=yt.programVariants.get(At);return _t===void 0?(_t=ys(I,z,$),yt.programVariants.set(At,_t)):(yt.currentProgram=_t,yt.uniformsList=null,yt.outputColorSpace=W,yt.toneMapping=q),_t}function ef(I){if(I.uniformsList===null){let z=I.currentProgram.getUniforms();I.uniformsList=Zr.seqWithValue(z.seq,I.uniforms)}return I.uniformsList}function nf(I,z){let $=Ut.get(I);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Bm(I,z,$,W,q){z.isScene!==!0&&(z=te),Wt.resetTextureUnits();let yt=z.fog,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,_t=H===null?w.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ae.workingColorSpace,Mt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Pt=D.get(W.envMap||At,Mt),$t=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,se=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Et=!!$.morphAttributes.position,oe=!!$.morphAttributes.normal,Fe=!!$.morphAttributes.color,we=Qn;W.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(we=w.toneMapping);let Se=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Je=Se!==void 0?Se.length:0,Rt=Ut.get(W),rn=l.state.lights;if(Dt===!0&&(Gt===!0||I!==Z)){let Ce=I===Z&&W.id===k;j.setState(W,I,Ce)}let ue=!1,Wi=!1;W.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==rn.state.version||q.isBatchedMesh&&Rt.batching===!1||!q.isBatchedMesh&&Rt.batching===!0||q.isBatchedMesh&&Rt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Rt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Rt.instancing===!1||!q.isInstancedMesh&&Rt.instancing===!0||q.isSkinnedMesh&&Rt.skinning===!1||!q.isSkinnedMesh&&Rt.skinning===!0||q.isInstancedMesh&&Rt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Rt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Rt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Rt.instancingMorph===!1&&q.morphTexture!==null||Rt.envMap!==Pt||W.fog===!0&&Rt.fog!==yt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==j.numPlanes||Rt.numIntersection!==j.numIntersection)||Rt.vertexAlphas!==$t||Rt.vertexTangents!==se||Rt.morphTargets!==Et||Rt.morphNormals!==oe||Rt.morphColors!==Fe||Rt.morphTargetsCount!==Je||Rt.numLightProbeGrids!==tf(l.state.lightProbeGridArray)?ue=!0:(Rt.outputColorSpace!==_t||Rt.toneMapping!==we)&&(Wi=!0):(ue=!0,Rt.__version=W.version);let Ke=Rt.currentProgram;(ue===!0||Wi===!0)&&(Ke=Wi===!0?Om(W,z,q,_t,we):ys(W,z,q),R&&W.isNodeMaterial&&R.onUpdateProgram(W,Ke,Rt));let Bo=!1,Mi=!1,Xi=!1,he=Ke.getUniforms(),$e=Rt.uniforms;if(st.useProgram(Ke.program)&&(Bo=!0,Mi=!0,Xi=!0),W.id!==k&&(k=W.id,Mi=!0),Bo||Z!==I){st.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),he.setValue(V,"projectionMatrix",I.projectionMatrix),he.setValue(V,"viewMatrix",I.matrixWorldInverse);let He=he.map.cameraPosition;He!==void 0&&He.setValue(V,Qt.setFromMatrixPosition(I.matrixWorld)),Vt.logarithmicDepthBuffer&&he.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),Z!==I&&(Z=I,Mi=!0,Xi=!0)}if(Rt.needsLights&&(rn.state.sunShadowMap.length>0&&he.setValue(V,"sunShadowMap",rn.state.sunShadowMap,Wt),rn.state.directionalShadowMap.length>0&&he.setValue(V,"directionalShadowMap",rn.state.directionalShadowMap,Wt),rn.state.spotShadowMap.length>0&&he.setValue(V,"spotShadowMap",rn.state.spotShadowMap,Wt),rn.state.pointShadowMap.length>0&&he.setValue(V,"pointShadowMap",rn.state.pointShadowMap,Wt)),q.isSkinnedMesh){he.setOptional(V,q,"bindMatrix"),he.setOptional(V,q,"bindMatrixInverse");let Ce=q.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),he.setValue(V,"boneTexture",Ce.boneTexture,Wt))}q.isBatchedMesh&&(he.setOptional(V,q,"batchingTexture"),he.setValue(V,"batchingTexture",q._matricesTexture,Wt),he.setOptional(V,q,"batchingIdTexture"),he.setValue(V,"batchingIdTexture",q._indirectTexture,Wt),he.setOptional(V,q,"batchingColorTexture"),q._colorsTexture!==null&&he.setValue(V,"batchingColorTexture",q._colorsTexture,Wt));let Pn=$.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&tt.update(q,$,Ke),(Mi||Rt.receiveShadow!==q.receiveShadow)&&(Rt.receiveShadow=q.receiveShadow,he.setValue(V,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&($e.envMapIntensity.value=z.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=kv()),Mi){if(he.setValue(V,"toneMappingExposure",w.toneMappingExposure),Rt.needsLights&&zm($e,Xi),yt&&W.fog===!0&&dt.refreshFogUniforms($e,yt),dt.refreshMaterialUniforms($e,W,it,ot,l.state.transmissionRenderTarget[I.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Ce=c,He=0;for(let si of l.state.lightProbeGridArray)si.texture!==null&&(Ce.textures[He]=si.texture,Ce.min[He]=si.boundingBox.min,Ce.max[He]=si.boundingBox.max,Ce.resolution[He]=si.resolution,He++);for(let si in Ce)Ce[si].length=He;$e.probesSH.value=Ce.textures,$e.probesMin.value=Ce.min,$e.probesMax.value=Ce.max,$e.probesResolution.value=Ce.resolution}Zr.upload(V,ef(Rt),$e,Wt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Zr.upload(V,ef(Rt),$e,Wt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(V,"center",q.center),he.setValue(V,"modelViewMatrix",q.modelViewMatrix),he.setValue(V,"normalMatrix",q.normalMatrix),he.setValue(V,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ce=W.uniformsGroups;for(let He=0,si=Ce.length;He<si;He++){let sf=Ce[He];It.update(sf,Ke),It.bind(sf,Ke)}}return Ke}function zm(I,z){I.ambientLightColor.needsUpdate=z,I.lightProbe.needsUpdate=z,I.sunLights.needsUpdate=z,I.sunLightShadows.needsUpdate=z,I.directionalLights.needsUpdate=z,I.directionalLightShadows.needsUpdate=z,I.pointLights.needsUpdate=z,I.pointLightShadows.needsUpdate=z,I.spotLights.needsUpdate=z,I.spotLightShadows.needsUpdate=z,I.rectAreaLights.needsUpdate=z,I.hemisphereLights.needsUpdate=z}function km(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(I,z,$){let W=Ut.get(I);W.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ut.get(I.texture).__webglTexture=z,Ut.get(I.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,z){let $=Ut.get(I);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(I,z=0,$=0){H=I,B=z,O=$;let W=null,q=!1,yt=!1;if(I){let _t=Ut.get(I);if(_t.__useDefaultFramebuffer!==void 0){st.bindFramebuffer(V.FRAMEBUFFER,_t.__webglFramebuffer),Y.copy(I.viewport),nt.copy(I.scissor),ht=I.scissorTest,st.viewport(Y),st.scissor(nt),st.setScissorTest(ht),k=-1;return}else if(_t.__webglFramebuffer===void 0)Wt.setupRenderTarget(I);else if(_t.__hasExternalTextures)Wt.rebindTextures(I,Ut.get(I.texture).__webglTexture,Ut.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let $t=I.depthTexture;if(_t.__boundDepthTexture!==$t){if($t!==null&&Ut.has($t)&&(I.width!==$t.image.width||I.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(I)}}let Mt=I.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(yt=!0);let Pt=Ut.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Pt[z])?W=Pt[z][$]:W=Pt[z],q=!0):I.samples>0&&Wt.useMultisampledRTT(I)===!1?W=Ut.get(I).__webglMultisampledFramebuffer:Array.isArray(Pt)?W=Pt[$]:W=Pt,Y.copy(I.viewport),nt.copy(I.scissor),ht=I.scissorTest}else Y.copy(ut).multiplyScalar(it).floor(),nt.copy(Lt).multiplyScalar(it).floor(),ht=Ct;if($!==0&&(W=C),st.bindFramebuffer(V.FRAMEBUFFER,W)&&st.drawBuffers(I,W),st.viewport(Y),st.scissor(nt),st.setScissorTest(ht),q){let _t=Ut.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,_t.__webglTexture,$)}else if(yt){let _t=z;for(let Mt=0;Mt<I.textures.length;Mt++){let Pt=Ut.get(I.textures[Mt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Mt,Pt.__webglTexture,$,_t)}}else if(I!==null&&$!==0){let _t=Ut.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_t.__webglTexture,$)}k=-1};function rf(I){let z=Ut.get(I);return(z.__readFormat!==I.format||z.__readType!==I.type)&&(z.__readFormat=I.format,z.__readType=I.type,z.__formatReadable=Vt.textureFormatReadable(I.format),z.__typeReadable=Vt.textureTypeReadable(I.type)),z}this.readRenderTargetPixels=function(I,z,$,W,q,yt,At,_t=0){if(!(I&&I.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ut.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&At!==void 0&&(Mt=Mt[At],Array.isArray(Mt)&&(Mt=Mt[0])),Mt){st.bindFramebuffer(V.FRAMEBUFFER,Mt);try{let Pt=I.textures[_t],$t=Pt.format,se=Pt.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+_t);let Et=rf(Pt);if(Et.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=I.width-W&&$>=0&&$<=I.height-q&&V.readPixels(z,$,W,q,ft.convert($t),ft.convert(se),yt)}finally{let Pt=H!==null?Ut.get(H).__webglFramebuffer:null;st.bindFramebuffer(V.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(I,z,$,W,q,yt,At,_t=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ut.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&At!==void 0&&(Mt=Mt[At],Array.isArray(Mt)&&(Mt=Mt[0])),Mt)if(z>=0&&z<=I.width-W&&$>=0&&$<=I.height-q){st.bindFramebuffer(V.FRAMEBUFFER,Mt);let Pt=I.textures[_t],$t=Pt.format,se=Pt.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+_t);let Et=rf(Pt);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,oe),V.bufferData(V.PIXEL_PACK_BUFFER,yt.byteLength,V.STREAM_READ),V.readPixels(z,$,W,q,ft.convert($t),ft.convert(se),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Fe=H!==null?Ut.get(H).__webglFramebuffer:null;st.bindFramebuffer(V.FRAMEBUFFER,Fe);let we=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await gd(V,we,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,oe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,yt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(oe),V.deleteSync(we),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,z=null,$=0){let W=Math.pow(2,-$),q=Math.floor(I.image.width*W),yt=Math.floor(I.image.height*W),At=z!==null?z.x:0,_t=z!==null?z.y:0;Wt.setTexture2D(I,0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,At,_t,q,yt),st.unbindTexture()},this.copyTextureToTexture=function(I,z,$=null,W=null,q=0,yt=0){let At,_t,Mt,Pt,$t,se,Et,oe,Fe,we=I.isCompressedTexture?I.mipmaps[yt]:I.image;if($!==null)At=$.max.x-$.min.x,_t=$.max.y-$.min.y,Mt=$.isBox3?$.max.z-$.min.z:1,Pt=$.min.x,$t=$.min.y,se=$.isBox3?$.min.z:0;else{let he=Math.pow(2,-q);At=Math.floor(we.width*he),_t=Math.floor(we.height*he),I.isDataArrayTexture?Mt=we.depth:I.isData3DTexture?Mt=Math.floor(we.depth*he):Mt=1,Pt=0,$t=0,se=0}W!==null?(Et=W.x,oe=W.y,Fe=W.z):(Et=0,oe=0,Fe=0);let Se=ft.convert(z.format),Je=ft.convert(z.type),Rt;z.isData3DTexture?(Wt.setTexture3D(z,0),Rt=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Wt.setTexture2DArray(z,0),Rt=V.TEXTURE_2D_ARRAY):(Wt.setTexture2D(z,0),Rt=V.TEXTURE_2D),st.activeTexture(V.TEXTURE0),st.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),st.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),st.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);let rn=st.getParameter(V.UNPACK_ROW_LENGTH),ue=st.getParameter(V.UNPACK_IMAGE_HEIGHT),Wi=st.getParameter(V.UNPACK_SKIP_PIXELS),Ke=st.getParameter(V.UNPACK_SKIP_ROWS),Bo=st.getParameter(V.UNPACK_SKIP_IMAGES);st.pixelStorei(V.UNPACK_ROW_LENGTH,we.width),st.pixelStorei(V.UNPACK_IMAGE_HEIGHT,we.height),st.pixelStorei(V.UNPACK_SKIP_PIXELS,Pt),st.pixelStorei(V.UNPACK_SKIP_ROWS,$t),st.pixelStorei(V.UNPACK_SKIP_IMAGES,se);let Mi=I.isDataArrayTexture||I.isData3DTexture,Xi=z.isDataArrayTexture||z.isData3DTexture;if(I.isDepthTexture){let he=Ut.get(I),$e=Ut.get(z),Pn=Ut.get(he.__renderTarget),Ce=Ut.get($e.__renderTarget);st.bindFramebuffer(V.READ_FRAMEBUFFER,Pn.__webglFramebuffer),st.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let He=0;He<Mt;He++)Mi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ut.get(I).__webglTexture,q,se+He),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ut.get(z).__webglTexture,yt,Fe+He)),V.blitFramebuffer(Pt,$t,Pt+At,$t+_t,Et,oe,Et+At,oe+_t,V.DEPTH_BUFFER_BIT,V.NEAREST);st.bindFramebuffer(V.READ_FRAMEBUFFER,null),st.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||Ut.has(I)){let he=Ut.get(I),$e=Ut.get(z);st.bindFramebuffer(V.READ_FRAMEBUFFER,L),st.bindFramebuffer(V.DRAW_FRAMEBUFFER,U);for(let Pn=0;Pn<Mt;Pn++)Mi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,he.__webglTexture,q,se+Pn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,he.__webglTexture,q),Xi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,$e.__webglTexture,yt,Fe+Pn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,$e.__webglTexture,yt),q!==0?V.blitFramebuffer(Pt,$t,Pt+At,$t+_t,Et,oe,Et+At,oe+_t,V.COLOR_BUFFER_BIT,V.NEAREST):Xi?V.copyTexSubImage3D(Rt,yt,Et,oe,Fe+Pn,Pt,$t,At,_t):V.copyTexSubImage2D(Rt,yt,Et,oe,Pt,$t,At,_t);st.bindFramebuffer(V.READ_FRAMEBUFFER,null),st.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Xi?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(Rt,yt,Et,oe,Fe,At,_t,Mt,Se,Je,we.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(Rt,yt,Et,oe,Fe,At,_t,Mt,Se,we.data):V.texSubImage3D(Rt,yt,Et,oe,Fe,At,_t,Mt,Se,Je,we):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,yt,Et,oe,At,_t,Se,Je,we.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,yt,Et,oe,we.width,we.height,Se,we.data):V.texSubImage2D(V.TEXTURE_2D,yt,Et,oe,At,_t,Se,Je,we);st.pixelStorei(V.UNPACK_ROW_LENGTH,rn),st.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ue),st.pixelStorei(V.UNPACK_SKIP_PIXELS,Wi),st.pixelStorei(V.UNPACK_SKIP_ROWS,Ke),st.pixelStorei(V.UNPACK_SKIP_IMAGES,Bo),yt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&V.generateMipmap(Rt),st.unbindTexture()},this.initRenderTarget=function(I){Ut.get(I).__webglFramebuffer===void 0&&Wt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Wt.setTextureCube(I,0):I.isData3DTexture?Wt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Wt.setTexture2DArray(I,0):Wt.setTexture2D(I,0),st.unbindTexture()},this.resetState=function(){B=0,O=0,H=null,st.reset(),pt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var yo=new N;function Rn(i,t,e,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),h=Math.PI/4;yo.copy(t),yo[n]=0,yo.normalize();let u=.5*o/(o+a),d=1-yo.angleTo(i)/h;return Math.sign(yo[e])===1?d*u:a/(o+a)+u+u*(1-d)}var Nc=class i extends Kn{constructor(t=1,e=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let h=new N,u=new N,d=new N(t,e,n).divideScalar(2).subScalar(s),m=this.attributes.position.array,p=this.attributes.normal.array,g=this.attributes.uv.array,x=m.length/6,T=new N,_=.5/o;for(let y=0,S=0;y<m.length;y+=3,S+=2)switch(h.fromArray(m,y),u.copy(h),u.x-=Math.sign(u.x)*_,u.y-=Math.sign(u.y)*_,u.z-=Math.sign(u.z)*_,u.normalize(),m[y+0]=d.x*Math.sign(h.x)+u.x*s,m[y+1]=d.y*Math.sign(h.y)+u.y*s,m[y+2]=d.z*Math.sign(h.z)+u.z*s,p[y+0]=u.x,p[y+1]=u.y,p[y+2]=u.z,Math.floor(y/x)){case 0:T.set(1,0,0),g[S+0]=Rn(T,u,"z","y",s,n),g[S+1]=1-Rn(T,u,"y","z",s,e);break;case 1:T.set(-1,0,0),g[S+0]=1-Rn(T,u,"z","y",s,n),g[S+1]=1-Rn(T,u,"y","z",s,e);break;case 2:T.set(0,1,0),g[S+0]=1-Rn(T,u,"x","z",s,t),g[S+1]=Rn(T,u,"z","x",s,n);break;case 3:T.set(0,-1,0),g[S+0]=1-Rn(T,u,"x","z",s,t),g[S+1]=1-Rn(T,u,"z","x",s,n);break;case 4:T.set(0,0,1),g[S+0]=1-Rn(T,u,"x","y",s,t),g[S+1]=1-Rn(T,u,"y","x",s,e);break;case 5:T.set(0,0,-1),g[S+0]=Rn(T,u,"x","y",s,t),g[S+1]=1-Rn(T,u,"y","x",s,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Kr=Math.pow(2,-24),vo=Symbol("SKIP_GENERATION"),Uc={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[vo]:!1};function be(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function So(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let r=i[n+3]-i[n];r>e&&(e=r,t=n)}return t}function Qh(i,t,e){for(let n=0;n<3;n++){let r=t[i+2*n],s=t[i+2*n+1],o=r-s,a=r+s;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function Fc(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}function ce(i,t){return t[i+15]===65535}function _e(i,t){return t[i+6]}function ve(i,t){return t[i+14]}function de(i){return i+8}function pe(i,t){let e=t[i+6];return i+e*8}function jr(i,t){return t[i+7]}function Oc(i,t,e,n,r){let s=1/0,o=1/0,a=1/0,h=-1/0,u=-1/0,d=-1/0,m=1/0,p=1/0,g=1/0,x=-1/0,T=-1/0,_=-1/0,y=i.offset||0;for(let S=(t-y)*6,f=(t+e-y)*6;S<f;S+=6){let c=i[S+0],v=i[S+1],l=c-v,M=c+v;l<s&&(s=l),M>h&&(h=M),c<m&&(m=c),c>x&&(x=c);let b=i[S+2],A=i[S+3],w=b-A,E=b+A;w<o&&(o=w),E>u&&(u=E),b<p&&(p=b),b>T&&(T=b);let R=i[S+4],C=i[S+5],L=R-C,U=R+C;L<a&&(a=L),U>d&&(d=U),R<g&&(g=R),R>_&&(_=R)}n[0]=s,n[1]=o,n[2]=a,n[3]=h,n[4]=u,n[5]=d,r[0]=m,r[1]=p,r[2]=g,r[3]=x,r[4]=T,r[5]=_}var ii=8,eu=8,tu=new Int32Array(ii),ni=new Float32Array(ii*6),Qr=new Float32Array(ii*6),Vn=new Float32Array(6),Bc=new Float32Array(6),Fi=new Int32Array(eu),ap=new Float32Array(eu*6);function Hv(i,t,e,n){for(let r=0;r<3;r++){let s=t[i+2*r],o=t[i+2*r+1],a=s-o,h=s+o;a<e[n+r]&&(e[n+r]=a),h>e[n+r+3]&&(e[n+r+3]=h)}}function cp(i,t){let e=i[t+3]-i[t],n=i[t+4]-i[t+1],r=i[t+5]-i[t+2];return 2*(e*n+n*r+r*e)}function lp(i,t,e,n,r,s){let o=-1,a=0;if(s===0)o=So(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(s===1)o=So(i),o!==-1&&(a=Wv(e,n,r,o));else if(s===2){let h=Fc(i),u=1.25*r,d=e.offset||0,m=(n-d)*6,p=(n+r-d)*6;for(let g=0;g<3;g++){let x=t[g],y=(t[g+3]-x)/ii;if(r<eu){for(let S=0;S<r;S++){let f=m+S*6,c=e[f+2*g],v=S;for(;v>0&&e[Fi[v-1]+2*g]>c;)Fi[v]=Fi[v-1],v--;Fi[v]=f}for(let S=0;S<3;S++)Vn[S]=1/0,Vn[S+3]=-1/0,Bc[S]=1/0,Bc[S+3]=-1/0;for(let S=r-1;S>=0;S--)Qh(Fi[S],e,Bc),ap.set(Bc,S*6);for(let S=0;S<r-1;S++){Qh(Fi[S],e,Vn);let f=e[Fi[S+1]+2*g];if(e[Fi[S]+2*g]===f)continue;let c=S+1,v=r-c,l=Fc(Vn)/h,M=cp(ap,c*6)/h,b=1+1.25*(l*c+M*v);b<u&&(o=g,u=b,a=f)}}else{for(let c=0;c<ii;c++){tu[c]=0;for(let v=0;v<3;v++)ni[c*6+v]=1/0,ni[c*6+v+3]=-1/0}for(let c=m;c<p;c+=6){let M=~~((e[c+2*g]-x)/y);M>=ii&&(M=ii-1),tu[M]++,Hv(c,e,ni,M*6)}let S=(ii-1)*6;for(let c=0;c<6;c++)Qr[S+c]=ni[S+c];for(let c=ii-2;c>=0;c--){let v=c*6,l=v+6;for(let M=0;M<3;M++)Qr[v+M]=Math.min(ni[v+M],Qr[l+M]),Qr[v+M+3]=Math.max(ni[v+M+3],Qr[l+M+3])}let f=0;for(let c=0;c<ii-1;c++){let v=c*6,l=tu[c];if(l!==0)for(let E=0;E<3;E++)f===0?(Vn[E]=ni[v+E],Vn[E+3]=ni[v+E+3]):(Vn[E]=Math.min(Vn[E],ni[v+E]),Vn[E+3]=Math.max(Vn[E+3],ni[v+E+3]));f+=l;let M=0,b=0;f!==0&&(M=Fc(Vn)/h);let A=r-f;A!==0&&(b=cp(Qr,v+6)/h);let w=1+1.25*(M*f+b*A);w<u&&(o=g,u=w,a=x+y+c*y)}}}}else console.warn(`BVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function Wv(i,t,e,n){let r=0,s=i.offset;for(let o=t,a=t+e;o<a;o++)r+=i[(o-s)*6+n*2];return r/e}function hp(i,t,e,n,r,s){let o=n,a=n+r-1,h=s.pos,u=s.axis*2,d=e.offset||0;for(;;){for(;o<=a&&e[(o-d)*6+u]<h;)o++;for(;o<=a&&e[(a-d)*6+u]>=h;)a--;if(o<a){for(let m=0;m<t;m++){let p=i[o*t+m];i[o*t+m]=i[a*t+m],i[a*t+m]=p}for(let m=0;m<6;m++){let p=o-d,g=a-d,x=e[p*6+m];e[p*6+m]=e[g*6+m],e[g*6+m]=x}o++,a--}else return o}}var Xv=Math.pow(2,32),ts=new Float32Array(6),zc=new Float32Array(6);function qv(i,t,e,n,r,s){let{maxDepth:o,verbose:a,targetLeafSize:h,_strictLeafSize:u=1/0,strategy:d,onProgress:m,useSharedArrayBuffer:p=!1}=r,g=i.primitiveBuffer,x=i.primitiveBufferStride,T=p?SharedArrayBuffer:ArrayBuffer,_=new T(32*Math.max(1,2*Math.ceil(n)-1)),y=new Float32Array(_),S=new Uint32Array(_),f=new Uint16Array(_),c=0,v=!1;return Oc(t,e,n,ts,zc),b(e,n,0),_.slice(0,c*32);function l(A){m&&m((A-s.offset)/s.count)}function M(A,w,E){let R=A*2;S[A+6]=w,f[R+14]=E,f[R+15]=65535,l(w+E)}function b(A,w,E){let R=c++,C=R*8;y.set(ts,C),!v&&E>=o&&(v=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let L=w>u;if(w<=h&&!L||E>=o){M(C,A,w);return}let U=lp(ts,zc,t,A,w,d),B=U.axis===-1?-1:hp(g,x,t,A,w,U);if(U.axis===-1||B===A||B===A+w){if(!L){M(C,A,w);return}U.axis=Math.max(0,So(ts)),B=A+Math.max(1,Math.floor(w/2))}S[C+7]=U.axis;let O=B-A;Oc(t,A,O,ts,zc),b(A,O,E+1);let H=c-R;if(H>Xv)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");S[C+6]=H;let k=w-O;Oc(t,B,k,ts,zc),b(B,k,E+1)}}function up(i,t){let e=i.getRootRanges(t.range),n=e[0],r=e[e.length-1],s={offset:n.offset,count:r.offset+r.count-n.offset},o=new Float32Array(6*s.count);o.offset=s.offset,i.computePrimitiveBounds(s.offset,s.count,o),i._roots=e.map(a=>qv(i,o,a.offset,a.count,t,s))}var Oi=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var nu=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},re=new nu;var Bi,ns,es=[],kc=new Oi(()=>new Ae);function fp(i,t,e,n,r,s){Bi=kc.getPrimitive(),ns=kc.getPrimitive(),es.push(Bi,ns),re.setBuffer(i._roots[t]);let o=iu(0,i.geometry,e,n,r,s);re.clearBuffer(),kc.releasePrimitive(Bi),kc.releasePrimitive(ns),es.pop(),es.pop();let a=es.length;return a>0&&(ns=es[a-1],Bi=es[a-2]),o}function iu(i,t,e,n,r=null,s=0,o=0){let{float32Array:a,uint16Array:h,uint32Array:u}=re,d=i*2;if(ce(d,h)){let p=_e(i,u),g=ve(d,h);return be(i,a,Bi),n(p,g,!1,o,s+i/8,Bi)}else{let w=function(R){let{uint16Array:C,uint32Array:L}=re,U=R*2;for(;!ce(U,C);)R=de(R),U=R*2;return _e(R,L)},E=function(R){let{uint16Array:C,uint32Array:L}=re,U=R*2;for(;!ce(U,C);)R=pe(R,L),U=R*2;return _e(R,L)+ve(U,C)},p=de(i),g=pe(i,u),x=p,T=g,_,y,S,f;if(r&&(S=Bi,f=ns,be(x,a,S),be(T,a,f),_=r(S),y=r(f),y<_)){x=g,T=p;let R=_;_=y,y=R,S=f}S||(S=Bi,be(x,a,S));let c=ce(x*2,h),v=e(S,c,_,o+1,s+x/8),l;if(v===2){let R=w(x),L=E(x)-R;l=n(R,L,!0,o+1,s+x/8,S)}else l=v&&iu(x,t,e,n,r,s,o+1);if(l)return!0;f=ns,be(T,a,f);let M=ce(T*2,h),b=e(f,M,y,o+1,s+T/8),A;if(b===2){let R=w(T),L=E(T)-R;A=n(R,L,!0,o+1,s+T/8,f)}else A=b&&iu(T,t,e,n,r,s,o+1);return!!A}}var Mo=new re.constructor,Vc=new re.constructor,zi=new Oi(()=>new Ae),is=new Ae,rs=new Ae,su=new Ae,ou=new Ae,au=!1;function dp(i,t,e,n){if(au)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");au=!0;let r=i._roots,s=t._roots,o,a=0,h=0,u=new Bt().copy(e).invert();for(let d=0,m=r.length;d<m;d++){Mo.setBuffer(r[d]),h=0;let p=zi.getPrimitive();be(0,Mo.float32Array,p),p.applyMatrix4(u);for(let g=0,x=s.length;g<x&&(Vc.setBuffer(s[g]),o=Gn(0,0,e,u,n,a,h,0,0,p),Vc.clearBuffer(),h+=s[g].byteLength/32,!o);g++);if(zi.releasePrimitive(p),Mo.clearBuffer(),a+=r[d].byteLength/32,o)break}return au=!1,o}function Gn(i,t,e,n,r,s=0,o=0,a=0,h=0,u=null,d=!1){let m,p;d?(m=Vc,p=Mo):(m=Mo,p=Vc);let g=m.float32Array,x=m.uint32Array,T=m.uint16Array,_=p.float32Array,y=p.uint32Array,S=p.uint16Array,f=i*2,c=t*2,v=ce(f,T),l=ce(c,S),M=!1;if(l&&v)d?M=r(_e(t,y),ve(t*2,S),_e(i,x),ve(i*2,T),h,o+t/8,a,s+i/8):M=r(_e(i,x),ve(i*2,T),_e(t,y),ve(t*2,S),a,s+i/8,h,o+t/8);else if(l){let b=zi.getPrimitive();be(t,_,b),b.applyMatrix4(e);let A=de(i),w=pe(i,x);be(A,g,is),be(w,g,rs);let E=b.intersectsBox(is),R=b.intersectsBox(rs);M=E&&Gn(t,A,n,e,r,o,s,h,a+1,b,!d)||R&&Gn(t,w,n,e,r,o,s,h,a+1,b,!d),zi.releasePrimitive(b)}else{let b=de(t),A=pe(t,y);be(b,_,su),be(A,_,ou);let w=u.intersectsBox(su),E=u.intersectsBox(ou);if(w&&E)M=Gn(i,b,e,n,r,s,o,a,h+1,u,d)||Gn(i,A,e,n,r,s,o,a,h+1,u,d);else if(w)if(v)M=Gn(i,b,e,n,r,s,o,a,h+1,u,d);else{let R=zi.getPrimitive();R.copy(su).applyMatrix4(e);let C=de(i),L=pe(i,x);be(C,g,is),be(L,g,rs);let U=R.intersectsBox(is),B=R.intersectsBox(rs);M=U&&Gn(b,C,n,e,r,o,s,h,a+1,R,!d)||B&&Gn(b,L,n,e,r,o,s,h,a+1,R,!d),zi.releasePrimitive(R)}else if(E)if(v)M=Gn(i,A,e,n,r,s,o,a,h+1,u,d);else{let R=zi.getPrimitive();R.copy(ou).applyMatrix4(e);let C=de(i),L=pe(i,x);be(C,g,is),be(L,g,rs);let U=R.intersectsBox(is),B=R.intersectsBox(rs);M=U&&Gn(A,C,n,e,r,o,s,h,a+1,R,!d)||B&&Gn(A,L,n,e,r,o,s,h,a+1,R,!d),zi.releasePrimitive(R)}}return M}var Gc=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(s,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=i=s._roots[o],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=s=>{let o=s*2;for(;!ce(o,e);)s=de(s),o=s*2;return _e(s,t)},this.getRangeEnd=s=>{let o=s*2;for(;!ce(o,e);)s=pe(s,t),o=s*2;return _e(s,t)+ve(o,e)};let r=(s,o,a)=>{let h=o*2,u=ce(h,e);if(!s(a,u,o)&&!u){let m=de(o),p=pe(o,t);r(s,m,a+1),r(s,p,a+1)}};this.traverseBuffer=s=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{r(s,0,0)}finally{n=!1}},this.traverse=s=>{this.traverseBuffer((o,a,h)=>{if(a){let u=h*2,d=t[h+6],m=e[u+14];return s(o,a,new Float32Array(i,h*4,6),d,m)}else{let u=jr(h,t);return s(o,a,new Float32Array(i,h*4,6),u)}})}}};var pp=new Ae,ss=new Float32Array(6),Hc=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...Uc,...t},"maxLeafSize"in t&&(console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'),t={...t,targetLeafSize:t.maxLeafSize}),up(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,r){let s=1/0,o=1/0,a=1/0,h=-1/0,u=-1/0,d=-1/0;for(let m=t,p=t+e;m<p;m++){this.writePrimitiveBounds(m,ss,0);let[g,x,T,_,y,S]=ss;g<s&&(s=g),_>h&&(h=_),x<o&&(o=x),y>u&&(u=y),T<a&&(a=T),S>d&&(d=S)}return n[r+0]=s,n[r+1]=o,n[r+2]=a,n[r+3]=h,n[r+4]=u,n[r+5]=d,n}computePrimitiveBounds(t,e,n){let r=n.offset||0;for(let s=t,o=t+e;s<o;s++){this.writePrimitiveBounds(s,ss,0);let[a,h,u,d,m,p]=ss,g=(a+d)/2,x=(h+m)/2,T=(u+p)/2,_=(d-a)/2,y=(m-h)/2,S=(p-u)/2,f=(s-r)*6;n[f+0]=g,n[f+1]=_+(Math.abs(g)+_)*Kr,n[f+2]=x,n[f+3]=y+(Math.abs(x)+y)*Kr,n[f+4]=T,n[f+5]=S+(Math.abs(T)+S)*Kr}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e)for(let n=0,r=e.length;n<r;n++)e[n]+=t;else{let n=this._roots;for(let r=0;r<n.length;r++){let s=n[r],o=new Uint32Array(s),a=new Uint16Array(s),h=s.byteLength/32;for(let u=0;u<h;u++){let d=8*u,m=2*d;ce(m,a)&&(o[d+6]+=t)}}}}traverse(t,e=0){Gc.setBVH(this,e),Gc.traverse(t),Gc.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let r=t[e],s=new Uint32Array(r),o=new Uint16Array(r),a=new Float32Array(r),h=r.byteLength/32;for(let u=h-1;u>=0;u--){let d=u*8,m=d*2;if(ce(m,o)){let g=_e(d,s),x=ve(m,o);this.writePrimitiveRangeBounds(g,x,ss,0),a.set(ss,d)}else{let g=de(d),x=pe(d,s);for(let T=0;T<3;T++){let _=a[g+T],y=a[g+T+3],S=a[x+T],f=a[x+T+3];a[d+T]=_<S?_:S,a[d+T+3]=y>f?y:f}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{be(0,new Float32Array(n),pp),t.union(pp)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:s,scratchPrimitive:o,iterate:a}=t;if(r&&s){let m=r;r=(p,g,x,T,_)=>m(p,g,x,T,_)?!0:a(p,g,this,s,x,T,o)}else r||(s?r=(m,p,g,x)=>a(m,p,this,s,g,x,o):r=(m,p,g)=>g);let h=!1,u=0,d=this._roots;for(let m=0,p=d.length;m<p;m++){let g=d[m];if(h=fp(this,m,n,r,e,u),h)break;u+=g.byteLength/32}return h}bvhcast(t,e,n){let{intersectsRanges:r}=n;return dp(this,t,e,r)}};function mp(){return typeof SharedArrayBuffer!="undefined"}function cu(i){return i.index?i.index.count:i.attributes.position.count}function ki(i){return cu(i)/3}function Zv(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function gp(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=Zv(e,n);i.setIndex(new Xe(r,1));for(let s=0;s<e;s++)r[s]=s}}function $v(i,t,e){let n=cu(i)/e,r=t||i.drawRange,s=r.start/e,o=(r.start+r.count)/e,a=Math.max(0,s),h=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(h)}}function Jv(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function lu(i,t,e){let n=$v(i,t,e),r=Jv(i,e);if(!r.length)return[n];let s=[],o=n.offset,a=n.offset+n.count,h=cu(i)/e,u=[];for(let p of r){let{offset:g,count:x}=p,T=g,_=isFinite(x)?x:h-g,y=g+_;T<a&&y>o&&(u.push({pos:Math.max(o,T),isStart:!0}),u.push({pos:Math.min(a,y),isStart:!1}))}u.sort((p,g)=>p.pos!==g.pos?p.pos-g.pos:p.type==="end"?-1:1);let d=0,m=null;for(let p of u){let g=p.pos;d!==0&&g!==m&&s.push({offset:m,count:g-m}),d+=p.isStart?1:-1,m=g}return s}function Kv(i,t){let e=i[i.length-1],n=e.offset+e.count>2**16,r=i.reduce((u,d)=>u+d.count,0),s=n?4:2,o=t?new SharedArrayBuffer(r*s):new ArrayBuffer(r*s),a=n?new Uint32Array(o):new Uint16Array(o),h=0;for(let u=0;u<i.length;u++){let{offset:d,count:m}=i[u];for(let p=0;p<m;p++)a[h+p]=d+p;h+=m}return a}var Wc=class extends Hc{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!mp())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...Uc,...e},e[vo]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let r=lu(e,t.range,n),s=Kv(r,t.useSharedArrayBuffer);this._indirectBuffer=s}else gp(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new Ae))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:lu(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var vn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,r=-1/0;for(let s=0,o=t.length;s<o;s++){let h=t[s][e];n=h<n?h:n,r=h>r?h:r}this.min=n,this.max=r}setFromPoints(t,e){let n=1/0,r=-1/0;for(let s=0,o=e.length;s<o;s++){let a=e[s],h=t.dot(a);n=h<n?h:n,r=h>r?h:r}this.min=n,this.max=r}isSeparated(t){return this.min>t.max||t.min>this.max}};vn.prototype.setFromBox=(function(){let i=new N;return function(e,n){let r=n.min,s=n.max,o=1/0,a=-1/0;for(let h=0;h<=1;h++)for(let u=0;u<=1;u++)for(let d=0;d<=1;d++){i.x=r.x*h+s.x*(1-h),i.y=r.y*u+s.y*(1-u),i.z=r.z*d+s.z*(1-d);let m=e.dot(i);o=Math.min(m,o),a=Math.max(m,a)}this.min=o,this.max=a}})();var jv=(function(){let i=new N,t=new N,e=new N;return function(r,s,o){let a=r.start,h=i,u=s.start,d=t;e.subVectors(a,u),i.subVectors(r.end,r.start),t.subVectors(s.end,s.start);let m=e.dot(d),p=d.dot(h),g=d.dot(d),x=e.dot(h),_=h.dot(h)*g-p*p,y,S;_!==0?y=(m*p-x*g)/_:y=0,S=(m+y*p)/g,o.x=y,o.y=S}})(),bo=(function(){let i=new wt,t=new N,e=new N;return function(r,s,o,a){jv(r,s,i);let h=i.x,u=i.y;if(h>=0&&h<=1&&u>=0&&u<=1){r.at(h,o),s.at(u,a);return}else if(h>=0&&h<=1){u<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else if(u>=0&&u<=1){h<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let d;h<0?d=r.start:d=r.end;let m;u<0?m=s.start:m=s.end;let p=t,g=e;if(r.closestPointToPoint(m,!0,t),s.closestPointToPoint(d,!0,e),p.distanceToSquared(m)<=g.distanceToSquared(d)){o.copy(p),a.copy(m);return}else{o.copy(d),a.copy(g);return}}}})(),_p=(function(){let i=new N,t=new N,e=new De,n=new ye;return function(s,o){let{radius:a,center:h}=s,{a:u,b:d,c:m}=o;if(n.start=u,n.end=d,n.closestPointToPoint(h,!0,i).distanceTo(h)<=a||(n.start=u,n.end=m,n.closestPointToPoint(h,!0,i).distanceTo(h)<=a)||(n.start=d,n.end=m,n.closestPointToPoint(h,!0,i).distanceTo(h)<=a))return!0;let T=o.getPlane(e);if(Math.abs(T.distanceToPoint(h))<=a){let y=T.projectPoint(h,t);if(o.containsPoint(y))return!0}return!1}})();var Qv=["x","y","z"],_i=1e-15,xp=_i*_i;function Cn(i){return Math.abs(i)<_i}var Ie=class extends Me{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new N),this.satBounds=new Array(4).fill().map(()=>new vn),this.points=[this.a,this.b,this.c],this.plane=new De,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new ye,this.needsUpdate=!0}intersectsSphere(t){return _p(t,this)}update(){let t=this.a,e=this.b,n=this.c,r=this.points,s=this.satAxes,o=this.satBounds,a=s[0],h=o[0];this.getNormal(a),h.setFromPoints(a,r);let u=s[1],d=o[1];u.subVectors(t,e),d.setFromPoints(u,r);let m=s[2],p=o[2];m.subVectors(e,n),p.setFromPoints(m,r);let g=s[3],x=o[3];g.subVectors(n,t),x.setFromPoints(g,r);let T=u.length(),_=m.length(),y=g.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,T<_i?_<_i||y<_i?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):_<_i?y<_i?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):y<_i&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};Ie.prototype.closestPointToSegment=(function(){let i=new N,t=new N,e=new ye;return function(r,s=null,o=null){this.needsUpdate&&this.update();let{start:a,end:h}=r,u=this.points,d,m=1/0,p=this.plane.distanceToPoint(a),g=this.plane.distanceToPoint(h);if(p*g<0&&this.plane.intersectLine(r,i)!==null&&this.containsPoint(i))return s&&s.copy(i),o&&o.copy(i),0;for(let x=0;x<3;x++){let T=(x+1)%3;e.start.copy(u[x]),e.end.copy(u[T]),bo(e,r,i,t),d=i.distanceToSquared(t),d<m&&(m=d,s&&s.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),d=a.distanceToSquared(i),d<m&&(m=d,s&&s.copy(i),o&&o.copy(a)),this.closestPointToPoint(h,i),d=h.distanceToSquared(i),d<m&&(m=d,s&&s.copy(i),o&&o.copy(h)),Math.sqrt(m)}})();Ie.prototype.intersectsTriangle=(function(){let i=new Ie,t=new vn,e=new vn,n=new N,r=new N,s=new N,o=new N,a=new ye,h=new ye,u=new N,d=new wt,m=new wt;function p(f,c,v,l){let M=n;!f.isDegenerateIntoPoint&&!f.isDegenerateIntoSegment?M.copy(f.plane.normal):M.copy(c.plane.normal);let b=f.satBounds,A=f.satAxes;for(let R=1;R<4;R++){let C=b[R],L=A[R];if(t.setFromPoints(L,c.points),C.isSeparated(t)||(o.copy(M).cross(L),t.setFromPoints(o,f.points),e.setFromPoints(o,c.points),t.isSeparated(e)))return!1}let w=c.satBounds,E=c.satAxes;for(let R=1;R<4;R++){let C=w[R],L=E[R];if(t.setFromPoints(L,f.points),C.isSeparated(t)||(o.crossVectors(M,L),t.setFromPoints(o,f.points),e.setFromPoints(o,c.points),t.isSeparated(e)))return!1}return v&&(l||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),v.start.set(0,0,0),v.end.set(0,0,0)),!0}function g(f,c,v,l,M,b,A,w,E,R,C){let L=A/(A-w);R.x=l+(M-l)*L,C.start.subVectors(c,f).multiplyScalar(L).add(f),L=A/(A-E),R.y=l+(b-l)*L,C.end.subVectors(v,f).multiplyScalar(L).add(f)}function x(f,c,v,l,M,b,A,w,E,R,C){if(M>0)g(f.c,f.a,f.b,l,c,v,E,A,w,R,C);else if(b>0)g(f.b,f.a,f.c,v,c,l,w,A,E,R,C);else if(w*E>0||A!=0)g(f.a,f.b,f.c,c,v,l,A,w,E,R,C);else if(w!=0)g(f.b,f.a,f.c,v,c,l,w,A,E,R,C);else if(E!=0)g(f.c,f.a,f.b,l,c,v,E,A,w,R,C);else return!0;return!1}function T(f,c,v,l){let M=c.degenerateSegment,b=f.plane.distanceToPoint(M.start),A=f.plane.distanceToPoint(M.end);return Cn(b)?Cn(A)?p(f,c,v,l):(v&&(v.start.copy(M.start),v.end.copy(M.start)),f.containsPoint(M.start)):Cn(A)?(v&&(v.start.copy(M.end),v.end.copy(M.end)),f.containsPoint(M.end)):f.plane.intersectLine(M,n)!=null?(v&&(v.start.copy(n),v.end.copy(n)),f.containsPoint(n)):!1}function _(f,c,v){let l=c.a;return Cn(f.plane.distanceToPoint(l))&&f.containsPoint(l)?(v&&(v.start.copy(l),v.end.copy(l)),!0):!1}function y(f,c,v){let l=f.degenerateSegment,M=c.a;return l.closestPointToPoint(M,!0,n),M.distanceToSquared(n)<xp?(v&&(v.start.copy(M),v.end.copy(M)),!0):!1}function S(f,c,v,l){if(f.isDegenerateIntoSegment)if(c.isDegenerateIntoSegment){let M=f.degenerateSegment,b=c.degenerateSegment,A=r,w=s;M.delta(A),b.delta(w);let E=n.subVectors(b.start,M.start),R=A.x*w.y-A.y*w.x;if(Cn(R))return!1;let C=(E.x*w.y-E.y*w.x)/R,L=-(A.x*E.y-A.y*E.x)/R;if(C<0||C>1||L<0||L>1)return!1;let U=M.start.z+A.z*C,B=b.start.z+w.z*L;return Cn(U-B)?(v&&(v.start.copy(M.start).addScaledVector(A,C),v.end.copy(M.start).addScaledVector(A,C)),!0):!1}else return c.isDegenerateIntoPoint?y(f,c,v):T(c,f,v,l);else{if(f.isDegenerateIntoPoint)return c.isDegenerateIntoPoint?c.a.distanceToSquared(f.a)<xp?(v&&(v.start.copy(f.a),v.end.copy(f.a)),!0):!1:c.isDegenerateIntoSegment?y(c,f,v):_(c,f,v);if(c.isDegenerateIntoPoint)return _(f,c,v);if(c.isDegenerateIntoSegment)return T(f,c,v,l)}}return function(c,v=null,l=!1){this.needsUpdate&&this.update(),c.isExtendedTriangle?c.needsUpdate&&c.update():(i.copy(c),i.update(),c=i);let M=S(this,c,v,l);if(M!==void 0)return M;let b=this.plane,A=c.plane,w=A.distanceToPoint(this.a),E=A.distanceToPoint(this.b),R=A.distanceToPoint(this.c);Cn(w)&&(w=0),Cn(E)&&(E=0),Cn(R)&&(R=0);let C=w*E,L=w*R;if(C>0&&L>0)return!1;let U=b.distanceToPoint(c.a),B=b.distanceToPoint(c.b),O=b.distanceToPoint(c.c);Cn(U)&&(U=0),Cn(B)&&(B=0),Cn(O)&&(O=0);let H=U*B,k=U*O;if(H>0&&k>0)return!1;r.copy(b.normal),s.copy(A.normal);let Z=r.cross(s),Y=0,nt=Math.abs(Z.x),ht=Math.abs(Z.y);ht>nt&&(nt=ht,Y=1),Math.abs(Z.z)>nt&&(Y=2);let Q=Qv[Y],ct=this.a[Q],ot=this.b[Q],it=this.c[Q],rt=c.a[Q],bt=c.b[Q],ut=c.c[Q];if(x(this,ct,ot,it,C,L,w,E,R,d,a))return p(this,c,v,l);if(x(c,rt,bt,ut,H,k,U,B,O,m,h))return p(this,c,v,l);if(d.y<d.x){let Lt=d.y;d.y=d.x,d.x=Lt,u.copy(a.start),a.start.copy(a.end),a.end.copy(u)}if(m.y<m.x){let Lt=m.y;m.y=m.x,m.x=Lt,u.copy(h.start),h.start.copy(h.end),h.end.copy(u)}return d.y<m.x||m.y<d.x?!1:(v&&(m.x>d.x?v.start.copy(h.start):v.start.copy(a.start),m.y<d.y?v.end.copy(h.end):v.end.copy(a.end)),!0)}})();Ie.prototype.distanceToPoint=(function(){let i=new N;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Ie.prototype.distanceToTriangle=(function(){let i=new N,t=new N,e=["a","b","c"],n=new ye,r=new ye;return function(o,a=null,h=null){let u=a||h?n:null;if(this.intersectsTriangle(o,u,!0))return(a||h)&&(a&&u.getCenter(a),h&&u.getCenter(h)),0;let d=1/0;for(let m=0;m<3;m++){let p,g=e[m],x=o[g];this.closestPointToPoint(x,i),p=x.distanceToSquared(i),p<d&&(d=p,a&&a.copy(i),h&&h.copy(x));let T=this[g];o.closestPointToPoint(T,i),p=T.distanceToSquared(i),p<d&&(d=p,a&&a.copy(T),h&&h.copy(i))}for(let m=0;m<3;m++){let p=e[m],g=e[(m+1)%3];n.set(this[p],this[g]);for(let x=0;x<3;x++){let T=e[x],_=e[(x+1)%3];r.set(o[T],o[_]),bo(n,r,i,t);let y=i.distanceToSquared(t);y<d&&(d=y,a&&a.copy(i),h&&h.copy(t))}}return Math.sqrt(d)}})();var Le=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new N,this.max=new N,this.matrix=new Bt,this.invMatrix=new Bt,this.points=new Array(8).fill().map(()=>new N),this.satAxes=new Array(3).fill().map(()=>new N),this.satBounds=new Array(3).fill().map(()=>new vn),this.alignedSatBounds=new Array(3).fill().map(()=>new vn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};Le.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,r=this.points;for(let u=0;u<=1;u++)for(let d=0;d<=1;d++)for(let m=0;m<=1;m++){let p=1*u|2*d|4*m,g=r[p];g.x=u?n.x:e.x,g.y=d?n.y:e.y,g.z=m?n.z:e.z,g.applyMatrix4(t)}let s=this.satBounds,o=this.satAxes,a=r[0];for(let u=0;u<3;u++){let d=o[u],m=s[u],p=1<<u,g=r[p];d.subVectors(a,g),m.setFromPoints(d,r)}let h=this.alignedSatBounds;h[0].setFromPointsField(r,"x"),h[1].setFromPointsField(r,"y"),h[2].setFromPointsField(r,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Le.prototype.intersectsBox=(function(){let i=new vn;return function(e){this.needsUpdate&&this.update();let n=e.min,r=e.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=r.x,a[0].isSeparated(i)||(i.min=n.y,i.max=r.y,a[1].isSeparated(i))||(i.min=n.z,i.max=r.z,a[2].isSeparated(i)))return!1;for(let h=0;h<3;h++){let u=o[h],d=s[h];if(i.setFromBox(u,e),d.isSeparated(i))return!1}return!0}})();Le.prototype.intersectsTriangle=(function(){let i=new Ie,t=new Array(3),e=new vn,n=new vn,r=new N;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,h=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let p=0;p<3;p++){let g=a[p],x=h[p];if(e.setFromPoints(x,t),g.isSeparated(e))return!1}let u=o.satBounds,d=o.satAxes,m=this.points;for(let p=0;p<3;p++){let g=u[p],x=d[p];if(e.setFromPoints(x,m),g.isSeparated(e))return!1}for(let p=0;p<3;p++){let g=h[p];for(let x=0;x<4;x++){let T=d[x];if(r.crossVectors(g,T),e.setFromPoints(r,t),n.setFromPoints(r,m),e.isSeparated(n))return!1}}return!0}})();Le.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Le.prototype.distanceToPoint=(function(){let i=new N;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Le.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new ye),e=new Array(12).fill().map(()=>new ye),n=new N,r=new N;return function(o,a=0,h=null,u=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(h||u)&&(o.getCenter(r),this.closestPointToPoint(r,n),o.closestPointToPoint(n,r),h&&h.copy(n),u&&u.copy(r)),0;let d=a*a,m=o.min,p=o.max,g=this.points,x=1/0;for(let _=0;_<8;_++){let y=g[_];r.copy(y).clamp(m,p);let S=y.distanceToSquared(r);if(S<x&&(x=S,h&&h.copy(y),u&&u.copy(r),S<d))return Math.sqrt(S)}let T=0;for(let _=0;_<3;_++)for(let y=0;y<=1;y++)for(let S=0;S<=1;S++){let f=(_+1)%3,c=(_+2)%3,v=y<<f|S<<c,l=1<<_|y<<f|S<<c,M=g[v],b=g[l];t[T].set(M,b);let w=i[_],E=i[f],R=i[c],C=e[T],L=C.start,U=C.end;L[w]=m[w],L[E]=y?m[E]:p[E],L[R]=S?m[R]:p[R],U[w]=p[w],U[E]=y?m[E]:p[E],U[R]=S?m[R]:p[R],T++}for(let _=0;_<=1;_++)for(let y=0;y<=1;y++)for(let S=0;S<=1;S++){r.x=_?p.x:m.x,r.y=y?p.y:m.y,r.z=S?p.z:m.z,this.closestPointToPoint(r,n);let f=r.distanceToSquared(n);if(f<x&&(x=f,h&&h.copy(n),u&&u.copy(r),f<d))return Math.sqrt(f)}for(let _=0;_<12;_++){let y=t[_];for(let S=0;S<12;S++){let f=e[S];bo(y,f,n,r);let c=n.distanceToSquared(r);if(c<x&&(x=c,h&&h.copy(n),u&&u.copy(r),c<d))return Math.sqrt(c)}}return Math.sqrt(x)}})();var hu=class extends Oi{constructor(){super(()=>new Ie)}},cn=new hu;var To=new N,uu=new N;function yp(i,t,e={},n=0,r=1/0){let s=n*n,o=r*r,a=1/0,h=null;if(i.shapecast({boundsTraverseOrder:d=>(To.copy(t).clamp(d.min,d.max),To.distanceToSquared(t)),intersectsBounds:(d,m,p)=>p<a&&p<o,intersectsTriangle:(d,m)=>{d.closestPointToPoint(t,To);let p=t.distanceToSquared(To);return p<a&&(uu.copy(To),a=p,h=m),p<s}}),a===1/0)return null;let u=Math.sqrt(a);return e.point?e.point.copy(uu):e.point=uu.clone(),e.distance=u,e.faceIndex=h,e}var Xc=parseInt("187")>=169,tS=parseInt("187")<=161,or=new N,ar=new N,cr=new N,qc=new wt,Yc=new wt,Zc=new wt,vp=new N,Sp=new N,Mp=new N,wo=new N;function eS(i,t,e,n,r,s,o,a){let h;if(s===Be?h=i.intersectTriangle(n,e,t,!0,r):h=i.intersectTriangle(t,e,n,s!==ln,r),h===null)return null;let u=i.origin.distanceTo(r);return u<o||u>a?null:{distance:u,point:r.clone()}}function bp(i,t,e,n,r,s,o,a,h,u,d){or.fromBufferAttribute(t,s),ar.fromBufferAttribute(t,o),cr.fromBufferAttribute(t,a);let m=eS(i,or,ar,cr,wo,h,u,d);if(m){if(n){qc.fromBufferAttribute(n,s),Yc.fromBufferAttribute(n,o),Zc.fromBufferAttribute(n,a),m.uv=new wt;let g=Me.getInterpolation(wo,or,ar,cr,qc,Yc,Zc,m.uv);Xc||(m.uv=g)}if(r){qc.fromBufferAttribute(r,s),Yc.fromBufferAttribute(r,o),Zc.fromBufferAttribute(r,a),m.uv1=new wt;let g=Me.getInterpolation(wo,or,ar,cr,qc,Yc,Zc,m.uv1);Xc||(m.uv1=g),tS&&(m.uv2=m.uv1)}if(e){vp.fromBufferAttribute(e,s),Sp.fromBufferAttribute(e,o),Mp.fromBufferAttribute(e,a),m.normal=new N;let g=Me.getInterpolation(wo,or,ar,cr,vp,Sp,Mp,m.normal);m.normal.dot(i.direction)>0&&m.normal.multiplyScalar(-1),Xc||(m.normal=g)}let p={a:s,b:o,c:a,normal:new N,materialIndex:0};if(Me.getNormal(or,ar,cr,p.normal),m.face=p,m.faceIndex=s,Xc){let g=new N;Me.getBarycoord(wo,or,ar,cr,g),m.barycoord=g}}return m}function Tp(i){return i&&i.isMaterial?i.side:i}function os(i,t,e,n,r,s,o){let a=n*3,h=a+0,u=a+1,d=a+2,{index:m,groups:p}=i;i.index&&(h=m.getX(h),u=m.getX(u),d=m.getX(d));let{position:g,normal:x,uv:T,uv1:_}=i.attributes;if(Array.isArray(t)){let y=n*3;for(let S=0,f=p.length;S<f;S++){let{start:c,count:v,materialIndex:l}=p[S];if(y>=c&&y<c+v){let M=Tp(t[l]),b=bp(e,g,x,T,_,h,u,d,M,s,o);if(b)if(b.faceIndex=n,b.face.materialIndex=l,r)r.push(b);else return b}}}else{let y=Tp(t),S=bp(e,g,x,T,_,h,u,d,y,s,o);if(S)if(S.faceIndex=n,S.face.materialIndex=0,r)r.push(S);else return S}return null}function Te(i,t,e,n){let r=i.a,s=i.b,o=i.c,a=t,h=t+1,u=t+2;e&&(a=e.getX(a),h=e.getX(h),u=e.getX(u)),r.x=n.getX(a),r.y=n.getY(a),r.z=n.getZ(a),s.x=n.getX(h),s.y=n.getY(h),s.z=n.getZ(h),o.x=n.getX(u),o.y=n.getY(u),o.z=n.getZ(u)}function wp(i,t,e,n,r,s,o,a){let{geometry:h,_indirectBuffer:u}=i;for(let d=n,m=n+r;d<m;d++)os(h,t,e,d,s,o,a)}function Ap(i,t,e,n,r,s,o){let{geometry:a,_indirectBuffer:h}=i,u=1/0,d=null;for(let m=n,p=n+r;m<p;m++){let g;g=os(a,t,e,m,null,s,o),g&&g.distance<u&&(d=g,u=g.distance)}return d}function Ep(i,t,e,n,r,s,o){let{geometry:a}=e,{index:h}=a,u=a.attributes.position;for(let d=i,m=t+i;d<m;d++){let p;if(p=d,Te(o,p*3,h,u),o.needsUpdate=!0,n(o,p,r,s))return!0}return!1}function Rp(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,r=e.attributes.position,s,o,a,h,u=0,d=i._roots;for(let p=0,g=d.length;p<g;p++)s=d[p],o=new Uint32Array(s),a=new Uint16Array(s),h=new Float32Array(s),m(0,u),u+=s.byteLength;function m(p,g,x=!1){let T=p*2;if(ce(T,a)){let _=_e(p,o),y=ve(T,a),S=1/0,f=1/0,c=1/0,v=-1/0,l=-1/0,M=-1/0;for(let b=3*_,A=3*(_+y);b<A;b++){let w=n[b],E=r.getX(w),R=r.getY(w),C=r.getZ(w);E<S&&(S=E),E>v&&(v=E),R<f&&(f=R),R>l&&(l=R),C<c&&(c=C),C>M&&(M=C)}return h[p+0]!==S||h[p+1]!==f||h[p+2]!==c||h[p+3]!==v||h[p+4]!==l||h[p+5]!==M?(h[p+0]=S,h[p+1]=f,h[p+2]=c,h[p+3]=v,h[p+4]=l,h[p+5]=M,!0):!1}else{let _=de(p),y=pe(p,o),S=x,f=!1,c=!1;if(t){if(!S){let w=_/8+g/32,E=y/8+g/32;f=t.has(w),c=t.has(E),S=!f&&!c}}else f=!0,c=!0;let v=S||f,l=S||c,M=!1;v&&(M=m(_,g,S));let b=!1;l&&(b=m(y,g,S));let A=M||b;if(A)for(let w=0;w<3;w++){let E=_+w,R=y+w,C=h[E],L=h[E+3],U=h[R],B=h[R+3];h[p+w]=C<U?C:U,h[p+w+3]=L>B?L:B}return A}}}function nn(i,t,e,n,r){let s,o,a,h,u,d,m=1/e.direction.x,p=1/e.direction.y,g=1/e.direction.z,x=e.origin.x,T=e.origin.y,_=e.origin.z,y=t[i],S=t[i+3],f=t[i+1],c=t[i+3+1],v=t[i+2],l=t[i+3+2];return m>=0?(s=(y-x)*m,o=(S-x)*m):(s=(S-x)*m,o=(y-x)*m),p>=0?(a=(f-T)*p,h=(c-T)*p):(a=(c-T)*p,h=(f-T)*p),s>h||a>o||((a>s||isNaN(s))&&(s=a),(h<o||isNaN(o))&&(o=h),g>=0?(u=(v-_)*g,d=(l-_)*g):(u=(l-_)*g,d=(v-_)*g),s>d||u>o)?!1:((u>s||s!==s)&&(s=u),(d<o||o!==o)&&(o=d),s<=r&&o>=n)}function Cp(i,t,e,n,r,s,o,a){let{geometry:h,_indirectBuffer:u}=i;for(let d=n,m=n+r;d<m;d++){let p=u?u[d]:d;os(h,t,e,p,s,o,a)}}function Pp(i,t,e,n,r,s,o){let{geometry:a,_indirectBuffer:h}=i,u=1/0,d=null;for(let m=n,p=n+r;m<p;m++){let g;g=os(a,t,e,h?h[m]:m,null,s,o),g&&g.distance<u&&(d=g,u=g.distance)}return d}function Ip(i,t,e,n,r,s,o){let{geometry:a}=e,{index:h}=a,u=a.attributes.position;for(let d=i,m=t+i;d<m;d++){let p;if(p=e.resolveTriangleIndex(d),Te(o,p*3,h,u),o.needsUpdate=!0,n(o,p,r,s))return!0}return!1}function Lp(i,t,e,n,r,s,o){re.setBuffer(i._roots[t]),nn(0,re.float32Array,n,s,o)&&fu(0,i,e,n,r,s,o),re.clearBuffer()}function fu(i,t,e,n,r,s,o){let{float32Array:a,uint16Array:h,uint32Array:u}=re,d=i*2;if(ce(d,h)){let p=_e(i,u),g=ve(d,h);wp(t,e,n,p,g,r,s,o)}else{let p=de(i);nn(p,a,n,s,o)&&fu(p,t,e,n,r,s,o);let g=pe(i,u);nn(g,a,n,s,o)&&fu(g,t,e,n,r,s,o)}}var nS=["x","y","z"];function Dp(i,t,e,n,r,s){re.setBuffer(i._roots[t]);let o=null;return nn(0,re.float32Array,n,r,s)&&(o=du(0,i,e,n,r,s)),re.clearBuffer(),o}function du(i,t,e,n,r,s){let{float32Array:o,uint16Array:a,uint32Array:h}=re,u=i*2;if(ce(u,a)){let m=_e(i,h),p=ve(u,a);return Ap(t,e,n,m,p,r,s)}else{let m=jr(i,h),p=nS[m],x=n.direction[p]>=0,T,_;x?(T=de(i),_=pe(i,h)):(T=pe(i,h),_=de(i));let S=nn(T,o,n,r,s)?du(T,t,e,n,r,s):null;if(S){let v=S.point[p];if(x?v<=o[_+m]:v>=o[_+m+3])return S}let c=nn(_,o,n,r,s)?du(_,t,e,n,r,s):null;return S&&c?S.distance<=c.distance?S:c:S||c||null}}var $c=new Ae,as=new Ie,cs=new Ie,Ao=new Bt,Np=new Le,Jc=new Le;function Up(i,t,e,n){re.setBuffer(i._roots[t]);let r=pu(0,i,e,n);return re.clearBuffer(),r}function pu(i,t,e,n,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=re,h=i*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),Np.set(e.boundingBox.min,e.boundingBox.max,n),r=Np),ce(h,o)){let d=t.geometry,m=d.index,p=d.attributes.position,g=e.index,x=e.attributes.position,T=_e(i,a),_=ve(h,o);if(Ao.copy(n).invert(),e.boundsTree)return be(i,s,Jc),Jc.matrix.copy(Ao),Jc.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:S=>Jc.intersectsBox(S),intersectsTriangle:S=>{S.a.applyMatrix4(n),S.b.applyMatrix4(n),S.c.applyMatrix4(n),S.needsUpdate=!0;for(let f=T*3,c=(_+T)*3;f<c;f+=3)if(Te(cs,f,m,p),cs.needsUpdate=!0,S.intersectsTriangle(cs))return!0;return!1}});{let y=ki(e);for(let S=T*3,f=(_+T)*3;S<f;S+=3){Te(as,S,m,p),as.a.applyMatrix4(Ao),as.b.applyMatrix4(Ao),as.c.applyMatrix4(Ao),as.needsUpdate=!0;for(let c=0,v=y*3;c<v;c+=3)if(Te(cs,c,g,x),cs.needsUpdate=!0,as.intersectsTriangle(cs))return!0}}}else{let d=de(i),m=pe(i,a);return be(d,s,$c),!!(r.intersectsBox($c)&&pu(d,t,e,n,r)||(be(m,s,$c),r.intersectsBox($c)&&pu(m,t,e,n,r)))}}var Kc=new Bt,mu=new Le,Eo=new Le,iS=new N,rS=new N,sS=new N,oS=new N;function Fp(i,t,e,n={},r={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),mu.set(t.boundingBox.min,t.boundingBox.max,e),mu.needsUpdate=!0;let a=i.geometry,h=a.attributes.position,u=a.index,d=t.attributes.position,m=t.index,p=cn.getPrimitive(),g=cn.getPrimitive(),x=iS,T=rS,_=null,y=null;r&&(_=sS,y=oS);let S=1/0,f=null,c=null;return Kc.copy(e).invert(),Eo.matrix.copy(Kc),i.shapecast({boundsTraverseOrder:v=>mu.distanceToBox(v),intersectsBounds:(v,l,M)=>M<S&&M<o?(l&&(Eo.min.copy(v.min),Eo.max.copy(v.max),Eo.needsUpdate=!0),!0):!1,intersectsRange:(v,l)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:b=>Eo.distanceToBox(b),intersectsBounds:(b,A,w)=>w<S&&w<o,intersectsRange:(b,A)=>{for(let w=b,E=b+A;w<E;w++){Te(g,3*w,m,d),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let R=v,C=v+l;R<C;R++){Te(p,3*R,u,h),p.needsUpdate=!0;let L=p.distanceToTriangle(g,x,_);if(L<S&&(T.copy(x),y&&y.copy(_),S=L,f=R,c=w),L<s)return!0}}}});{let M=ki(t);for(let b=0,A=M;b<A;b++){Te(g,3*b,m,d),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let w=v,E=v+l;w<E;w++){Te(p,3*w,u,h),p.needsUpdate=!0;let R=p.distanceToTriangle(g,x,_);if(R<S&&(T.copy(x),y&&y.copy(_),S=R,f=w,c=b),R<s)return!0}}}}}),cn.releasePrimitive(p),cn.releasePrimitive(g),S===1/0?null:(n.point?n.point.copy(T):n.point=T.clone(),n.distance=S,n.faceIndex=f,r&&(r.point?r.point.copy(y):r.point=y.clone(),r.point.applyMatrix4(Kc),T.applyMatrix4(Kc),r.distance=T.sub(r.point).length(),r.faceIndex=c),n)}function Op(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,r=e.attributes.position,s,o,a,h,u=0,d=i._roots;for(let p=0,g=d.length;p<g;p++)s=d[p],o=new Uint32Array(s),a=new Uint16Array(s),h=new Float32Array(s),m(0,u),u+=s.byteLength;function m(p,g,x=!1){let T=p*2;if(ce(T,a)){let _=_e(p,o),y=ve(T,a),S=1/0,f=1/0,c=1/0,v=-1/0,l=-1/0,M=-1/0;for(let b=_,A=_+y;b<A;b++){let w=3*i.resolveTriangleIndex(b);for(let E=0;E<3;E++){let R=w+E;R=n?n[R]:R;let C=r.getX(R),L=r.getY(R),U=r.getZ(R);C<S&&(S=C),C>v&&(v=C),L<f&&(f=L),L>l&&(l=L),U<c&&(c=U),U>M&&(M=U)}}return h[p+0]!==S||h[p+1]!==f||h[p+2]!==c||h[p+3]!==v||h[p+4]!==l||h[p+5]!==M?(h[p+0]=S,h[p+1]=f,h[p+2]=c,h[p+3]=v,h[p+4]=l,h[p+5]=M,!0):!1}else{let _=de(p),y=pe(p,o),S=x,f=!1,c=!1;if(t){if(!S){let w=_/8+g/32,E=y/8+g/32;f=t.has(w),c=t.has(E),S=!f&&!c}}else f=!0,c=!0;let v=S||f,l=S||c,M=!1;v&&(M=m(_,g,S));let b=!1;l&&(b=m(y,g,S));let A=M||b;if(A)for(let w=0;w<3;w++){let E=_+w,R=y+w,C=h[E],L=h[E+3],U=h[R],B=h[R+3];h[p+w]=C<U?C:U,h[p+w+3]=L>B?L:B}return A}}}function Bp(i,t,e,n,r,s,o){re.setBuffer(i._roots[t]),nn(0,re.float32Array,n,s,o)&&gu(0,i,e,n,r,s,o),re.clearBuffer()}function gu(i,t,e,n,r,s,o){let{float32Array:a,uint16Array:h,uint32Array:u}=re,d=i*2;if(ce(d,h)){let p=_e(i,u),g=ve(d,h);Cp(t,e,n,p,g,r,s,o)}else{let p=de(i);nn(p,a,n,s,o)&&gu(p,t,e,n,r,s,o);let g=pe(i,u);nn(g,a,n,s,o)&&gu(g,t,e,n,r,s,o)}}var aS=["x","y","z"];function zp(i,t,e,n,r,s){re.setBuffer(i._roots[t]);let o=null;return nn(0,re.float32Array,n,r,s)&&(o=_u(0,i,e,n,r,s)),re.clearBuffer(),o}function _u(i,t,e,n,r,s){let{float32Array:o,uint16Array:a,uint32Array:h}=re,u=i*2;if(ce(u,a)){let m=_e(i,h),p=ve(u,a);return Pp(t,e,n,m,p,r,s)}else{let m=jr(i,h),p=aS[m],x=n.direction[p]>=0,T,_;x?(T=de(i),_=pe(i,h)):(T=pe(i,h),_=de(i));let S=nn(T,o,n,r,s)?_u(T,t,e,n,r,s):null;if(S){let v=S.point[p];if(x?v<=o[_+m]:v>=o[_+m+3])return S}let c=nn(_,o,n,r,s)?_u(_,t,e,n,r,s):null;return S&&c?S.distance<=c.distance?S:c:S||c||null}}var jc=new Ae,ls=new Ie,hs=new Ie,Ro=new Bt,kp=new Le,Qc=new Le;function Vp(i,t,e,n){re.setBuffer(i._roots[t]);let r=xu(0,i,e,n);return re.clearBuffer(),r}function xu(i,t,e,n,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=re,h=i*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),kp.set(e.boundingBox.min,e.boundingBox.max,n),r=kp),ce(h,o)){let d=t.geometry,m=d.index,p=d.attributes.position,g=e.index,x=e.attributes.position,T=_e(i,a),_=ve(h,o);if(Ro.copy(n).invert(),e.boundsTree)return be(i,s,Qc),Qc.matrix.copy(Ro),Qc.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:S=>Qc.intersectsBox(S),intersectsTriangle:S=>{S.a.applyMatrix4(n),S.b.applyMatrix4(n),S.c.applyMatrix4(n),S.needsUpdate=!0;for(let f=T,c=_+T;f<c;f++)if(Te(hs,3*t.resolveTriangleIndex(f),m,p),hs.needsUpdate=!0,S.intersectsTriangle(hs))return!0;return!1}});{let y=ki(e);for(let S=T,f=_+T;S<f;S++){let c=t.resolveTriangleIndex(S);Te(ls,3*c,m,p),ls.a.applyMatrix4(Ro),ls.b.applyMatrix4(Ro),ls.c.applyMatrix4(Ro),ls.needsUpdate=!0;for(let v=0,l=y*3;v<l;v+=3)if(Te(hs,v,g,x),hs.needsUpdate=!0,ls.intersectsTriangle(hs))return!0}}}else{let d=de(i),m=pe(i,a);return be(d,s,jc),!!(r.intersectsBox(jc)&&xu(d,t,e,n,r)||(be(m,s,jc),r.intersectsBox(jc)&&xu(m,t,e,n,r)))}}var tl=new Bt,yu=new Le,Co=new Le,cS=new N,lS=new N,hS=new N,uS=new N;function Gp(i,t,e,n={},r={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),yu.set(t.boundingBox.min,t.boundingBox.max,e),yu.needsUpdate=!0;let a=i.geometry,h=a.attributes.position,u=a.index,d=t.attributes.position,m=t.index,p=cn.getPrimitive(),g=cn.getPrimitive(),x=cS,T=lS,_=null,y=null;r&&(_=hS,y=uS);let S=1/0,f=null,c=null;return tl.copy(e).invert(),Co.matrix.copy(tl),i.shapecast({boundsTraverseOrder:v=>yu.distanceToBox(v),intersectsBounds:(v,l,M)=>M<S&&M<o?(l&&(Co.min.copy(v.min),Co.max.copy(v.max),Co.needsUpdate=!0),!0):!1,intersectsRange:(v,l)=>{if(t.boundsTree){let M=t.boundsTree;return M.shapecast({boundsTraverseOrder:b=>Co.distanceToBox(b),intersectsBounds:(b,A,w)=>w<S&&w<o,intersectsRange:(b,A)=>{for(let w=b,E=b+A;w<E;w++){let R=M.resolveTriangleIndex(w);Te(g,3*R,m,d),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let C=v,L=v+l;C<L;C++){let U=i.resolveTriangleIndex(C);Te(p,3*U,u,h),p.needsUpdate=!0;let B=p.distanceToTriangle(g,x,_);if(B<S&&(T.copy(x),y&&y.copy(_),S=B,f=C,c=w),B<s)return!0}}}})}else{let M=ki(t);for(let b=0,A=M;b<A;b++){Te(g,3*b,m,d),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let w=v,E=v+l;w<E;w++){let R=i.resolveTriangleIndex(w);Te(p,3*R,u,h),p.needsUpdate=!0;let C=p.distanceToTriangle(g,x,_);if(C<S&&(T.copy(x),y&&y.copy(_),S=C,f=w,c=b),C<s)return!0}}}}}),cn.releasePrimitive(p),cn.releasePrimitive(g),S===1/0?null:(n.point?n.point.copy(T):n.point=T.clone(),n.distance=S,n.faceIndex=f,r&&(r.point?r.point.copy(y):r.point=y.clone(),r.point.applyMatrix4(tl),T.applyMatrix4(tl),r.distance=T.sub(r.point).length(),r.faceIndex=c),n)}function vu(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}var el=new Le,nl=new An,Hp=new N,Wp=new Bt,Xp=new N,Su=["getX","getY","getZ"],il=class i extends Wc{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,r=t._roots,s=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=r.map(h=>h.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=s?s.slice():null):(a.roots=r,a.index=o?o.array:null,a.indirectBuffer=s),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:r,roots:s,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),h(s));let a=new i(e,{...n,[vo]:!0});if(a._roots=s,a._indirectBuffer=o||null,n.setIndex){let u=e.getIndex();if(u===null){let d=new Xe(t.index,1,!1);e.setIndex(d)}else u.array!==r&&(u.array.set(r),u.needsUpdate=!0)}return a;function h(u){for(let d=0;d<u.length;d++){let m=u[d],p=new Uint32Array(m),g=new Uint16Array(m);for(let x=0,T=m.byteLength/32;x<T;x++){let _=8*x,y=2*_;ce(y,g)||(p[_+6]=p[_+6]/8-x)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(t,e={}){e.maxLeafTris&&(console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'),e={...e,targetLeafSize:e.maxLeafTris}),super(t,e)}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let r=this.geometry,s=this._indirectBuffer,o=r.attributes.position,a=r.index?r.index.array:null,u=(s?s[t]:t)*3,d=u+0,m=u+1,p=u+2;a&&(d=a[d],m=a[m],p=a[p]);for(let g=0;g<3;g++){let x=o[Su[g]](d),T=o[Su[g]](m),_=o[Su[g]](p),y=x;T<y&&(y=T),_<y&&(y=_);let S=x;T>S&&(S=T),_>S&&(S=_),e[n+g]=y,e[n+g+3]=S}return e}computePrimitiveBounds(t,e,n){let r=this.geometry,s=this._indirectBuffer,o=r.attributes.position,a=r.index?r.index.array:null,h=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let u=o.array,d=o.offset||0,m=3;o.isInterleavedBufferAttribute&&(m=o.data.stride);let p=["getX","getY","getZ"],g=n.offset;for(let x=t,T=t+e;x<T;x++){let y=(s?s[x]:x)*3,S=(x-g)*6,f=y+0,c=y+1,v=y+2;a&&(f=a[f],c=a[c],v=a[v]),h||(f=f*m+d,c=c*m+d,v=v*m+d);for(let l=0;l<3;l++){let M,b,A;h?(M=o[p[l]](f),b=o[p[l]](c),A=o[p[l]](v)):(M=u[f+l],b=u[c+l],A=u[v+l]);let w=M;b<w&&(w=b),A<w&&(w=A);let E=M;b>E&&(E=b),A>E&&(E=A);let R=(E-w)/2,C=l*2;n[S+C+0]=w+R,n[S+C+1]=R+(Math.abs(w)+R)*Kr}}return n}raycastObject3D(t,e,n=[]){let{material:r}=t;if(r===void 0)return;Wp.copy(t.matrixWorld).invert(),nl.copy(e.ray).applyMatrix4(Wp),Xp.setFromMatrixScale(t.matrixWorld),Hp.copy(nl.direction).multiply(Xp);let s=Hp.length(),o=e.near/s,a=e.far/s;if(e.firstHitOnly===!0){let h=this.raycastFirst(nl,r,o,a);h=vu(h,t,e),h&&n.push(h)}else{let h=this.raycast(nl,r,o,a);for(let u=0,d=h.length;u<d;u++){let m=vu(h[u],t,e);m&&n.push(m)}}return n}refit(t=null){return(this.indirect?Op:Rp)(this,t)}raycast(t,e=Fn,n=0,r=1/0){let s=this._roots,o=[],a=this.indirect?Bp:Lp;for(let h=0,u=s.length;h<u;h++)a(this,h,e,t,o,n,r);return o}raycastFirst(t,e=Fn,n=0,r=1/0){let s=this._roots,o=null,a=this.indirect?zp:Dp;for(let h=0,u=s.length;h<u;h++){let d=a(this,h,e,t,n,r);d!=null&&(o==null||d.distance<o.distance)&&(o=d)}return o}intersectsGeometry(t,e){let n=!1,r=this._roots,s=this.indirect?Vp:Up;for(let o=0,a=r.length;o<a&&(n=s(this,o,t,e),!n);o++);return n}shapecast(t){let e=cn.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?Ip:Ep});return cn.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:r,intersectsTriangles:s}=n,o=cn.getPrimitive(),a=this.geometry.index,h=this.geometry.attributes.position,u=this.indirect?x=>{let T=this.resolveTriangleIndex(x);Te(o,T*3,a,h)}:x=>{Te(o,x*3,a,h)},d=cn.getPrimitive(),m=t.geometry.index,p=t.geometry.attributes.position,g=t.indirect?x=>{let T=t.resolveTriangleIndex(x);Te(d,T*3,m,p)}:x=>{Te(d,x*3,m,p)};if(s){if(!(t instanceof i))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let x=(T,_,y,S,f,c,v,l)=>{for(let M=y,b=y+S;M<b;M++){g(M),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let A=T,w=T+_;A<w;A++)if(u(A),o.needsUpdate=!0,s(o,d,A,M,f,c,v,l))return!0}return!1};if(r){let T=r;r=function(_,y,S,f,c,v,l,M){return T(_,y,S,f,c,v,l,M)?!0:x(_,y,S,f,c,v,l,M)}}else r=x}return super.bvhcast(t,e,{intersectsRanges:r})}intersectsBox(t,e){return el.set(t.min,t.max,e),el.needsUpdate=!0,this.shapecast({intersectsBounds:n=>el.intersectsBox(n),intersectsTriangle:n=>el.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},r={},s=0,o=1/0){return(this.indirect?Gp:Fp)(this,t,e,n,r,s,o)}closestPointToPoint(t,e={},n=0,r=1/0){return yp(this,t,e,n,r)}};var qp=Math.pow(10,-Math.log10(1e-6)),fS=5e-7*qp;function Hn(i){return~~(i*qp+fS)}function Yp(i){return`${Hn(i.x)},${Hn(i.y)}`}function Mu(i){return`${Hn(i.x)},${Hn(i.y)},${Hn(i.z)}`}function Zp(i){return`${Hn(i.x)},${Hn(i.y)},${Hn(i.z)},${Hn(i.w)}`}function $p(i,t,e){e.direction.subVectors(t,i).normalize();let n=i.dot(e.direction);return e.origin.copy(i).addScaledVector(e.direction,-n),e}function rl(){return typeof SharedArrayBuffer!="undefined"}function Jp(i){if(i.buffer instanceof SharedArrayBuffer)return i;let t=i.constructor,e=i.buffer,n=new SharedArrayBuffer(e.byteLength),r=new Uint8Array(e);return new Uint8Array(n).set(r,0),new t(n)}function dS(i){return i.index?i.index.count:i.attributes.position.count}function us(i){return dS(i)/3}var pS=1e-8,mS=new N;function jp(i){return~~(i/3)}function Qp(i){return i%3}function Kp(i,t){return i.start-t.start}function bu(i,t){return mS.subVectors(t,i.origin).dot(i.direction)}function tm(i,t,e,n=pS){i.sort(Kp),t.sort(Kp);for(let a=0;a<i.length;a++){let h=i[a];for(let u=0;u<t.length;u++){let d=t[u];if(!(d.start>h.end)){if(h.end<d.start||d.end<h.start)continue;if(h.start<=d.start&&h.end>=d.end)s(d.end,h.end)||i.splice(a+1,0,{start:d.end,end:h.end,index:h.index}),h.end=d.start,d.start=0,d.end=0;else if(h.start>=d.start&&h.end<=d.end)s(h.end,d.end)||t.splice(u+1,0,{start:h.end,end:d.end,index:d.index}),d.end=h.start,h.start=0,h.end=0;else if(h.start<=d.start&&h.end<=d.end){let m=h.end;h.end=d.start,d.start=m}else if(h.start>=d.start&&h.end>=d.end){let m=d.end;d.end=h.start,h.start=m}else throw new Error}if(e.has(h.index)||e.set(h.index,[]),e.has(d.index)||e.set(d.index,[]),e.get(h.index).push(d.index),e.get(d.index).push(h.index),o(d)&&(t.splice(u,1),u--),o(h)){i.splice(a,1),a--;break}}}r(i),r(t);function r(a){for(let h=0;h<a.length;h++)o(a[h])&&(a.splice(h,1),h--)}function s(a,h){return Math.abs(h-a)<n}function o(a){return Math.abs(a.end-a.start)<n}}var sl=class{constructor(){this._rays=[]}addRay(t){this._rays.push(t)}findClosestRay(t){let e=this._rays,n=t.clone();n.direction.multiplyScalar(-1);let r=1/0,s=null;for(let h=0,u=e.length;h<u;h++){let d=e[h];if(o(d,t)&&o(d,n))continue;let m=a(d,t),p=a(d,n),g=Math.min(m,p);g<r&&(r=g,s=d)}return s;function o(h,u){let d=h.origin.distanceTo(u.origin)>1e-5;return h.direction.angleTo(u.direction)>1e-4||d}function a(h,u){let d=h.origin.distanceTo(u.origin),m=h.direction.angleTo(u.direction);return d/1e-5+m/1e-4}}};var Tu=new N,wu=new N,ol=new An;function em(i,t,e){let n=i.attributes,r=i.index,s=n.position,o=new Map,a=new Map,h=Array.from(t),u=new sl;for(let d=0,m=h.length;d<m;d++){let p=h[d],g=jp(p),x=Qp(p),T=3*g+x,_=3*g+(x+1)%3;r&&(T=r.getX(T),_=r.getX(_)),Tu.fromBufferAttribute(s,T),wu.fromBufferAttribute(s,_),$p(Tu,wu,ol);let y,S=u.findClosestRay(ol);S===null&&(S=ol.clone(),u.addRay(S)),a.has(S)||a.set(S,{forward:[],reverse:[],ray:S}),y=a.get(S);let f=bu(S,Tu),c=bu(S,wu);f>c&&([f,c]=[c,f]),ol.direction.dot(S.direction)<0?y.reverse.push({start:f,end:c,index:p}):y.forward.push({start:f,end:c,index:p})}return a.forEach(({forward:d,reverse:m},p)=>{tm(d,m,o,e),d.length===0&&m.length===0&&a.delete(p)}),{disjointConnectivityMap:o,fragmentMap:a}}var gS=new wt,Au=new N,_S=new fe,Eu=["","",""],al=class{constructor(){this.data=null,this.disjointConnections=null,this.unmatchedDisjointEdges=null,this.unmatchedEdges=-1,this.matchedEdges=-1,this.useDrawRange=!0,this.useAllAttributes=!1,this.matchDisjointEdges=!1,this.degenerateEpsilon=1e-8}getSiblingTriangleIndex(t,e){let n=this.data[t*3+e];return n===-1?-1:~~(n/3)}getSiblingEdgeIndex(t,e){let n=this.data[t*3+e];return n===-1?-1:n%3}getDisjointSiblingTriangleIndices(t,e){let n=t*3+e,r=this.disjointConnections.get(n);return r?r.map(s=>~~(s/3)):[]}getDisjointSiblingEdgeIndices(t,e){let n=t*3+e,r=this.disjointConnections.get(n);return r?r.map(s=>s%3):[]}isFullyConnected(){return this.unmatchedEdges===0}updateFrom(t){let{useAllAttributes:e,useDrawRange:n,matchDisjointEdges:r,degenerateEpsilon:s}=this,o=e?f:S,a=new Map,{attributes:h}=t,u=e?Object.keys(h):null,d=t.index,m=h.position,p=us(t),g=p,x=0;n&&(x=t.drawRange.start,t.drawRange.count!==1/0&&(p=~~(t.drawRange.count/3)));let T=this.data;(!T||T.length<3*g)&&(T=new Int32Array(3*g)),T.fill(-1);let _=0,y=new Set;for(let c=x,v=p*3+x;c<v;c+=3){let l=c;for(let M=0;M<3;M++){let b=l+M;d&&(b=d.getX(b)),Eu[M]=o(b)}for(let M=0;M<3;M++){let b=(M+1)%3,A=Eu[M],w=Eu[b],E=`${w}_${A}`;if(a.has(E)){let R=l+M,C=a.get(E);T[R]=C,T[C]=R,a.delete(E),_+=2,y.delete(C)}else{let R=`${A}_${w}`,C=l+M;a.set(R,C),y.add(C)}}}if(r){let{fragmentMap:c,disjointConnectivityMap:v}=em(t,y,s);y.clear(),c.forEach(({forward:l,reverse:M})=>{l.forEach(({index:b})=>y.add(b)),M.forEach(({index:b})=>y.add(b))}),this.unmatchedDisjointEdges=c,this.disjointConnections=v,_=p*3-y.size}this.matchedEdges=_,this.unmatchedEdges=y.size,this.data=T;function S(c){return Au.fromBufferAttribute(m,c),Mu(Au)}function f(c){let v="";for(let l=0,M=u.length;l<M;l++){let b=h[u[l]],A;switch(b.itemSize){case 1:A=Hn(b.getX(c));break;case 2:A=Yp(gS.fromBufferAttribute(b,c));break;case 3:A=Mu(Au.fromBufferAttribute(b,c));break;case 4:A=Zp(_S.fromBufferAttribute(b,c));break}v!==""&&(v+="|"),v+=A}return v}}};var xi=class extends Re{constructor(...t){super(...t),this.isBrush=!0,this._previousMatrix=new Bt,this._previousMatrix.elements.fill(0),this._halfEdges=null,this._boundsTree=null,this._groupIndices=null,this._hash=null}markUpdated(){this._previousMatrix.copy(this.matrix)}isDirty(){let{matrix:t,_previousMatrix:e}=this,n=t.elements,r=e.elements;for(let s=0;s<16;s++)if(n[s]!==r[s])return!0;return!1}prepareGeometry(){let t=this.geometry,e=t.attributes,n=rl(),r=t.index,s=t.attributes.position,o=r?`${r.uuid}_${r.count}_${r.version}`:"-1_-1_-1",a=`${s.uuid}_${s.count}_${s.version}`,h=`${t.uuid}_${o}_${a}`;if(this._hash===h)return;if(this._hash=h,n)for(let p in e){let g=e[p];if(g.isInterleavedBufferAttribute)throw new Error("Brush: InterleavedBufferAttributes are not supported.");g.array=Jp(g.array)}t.boundsTree=new il(t,{maxLeafSize:3,indirect:!0,useSharedArrayBuffer:n}),t.halfEdges||(t.halfEdges=new al),t.halfEdges.updateFrom(t);let u=us(t);(!t.groupIndices||t.groupIndices.length!==u)&&(t.groupIndices=new Uint16Array(u));let d=t.groupIndices,m=t.groups;for(let p=0,g=m.length;p<g;p++){let{start:x,count:T}=m[p];for(let _=x/3,y=(x+T)/3;_<y;_++)d[_]=p}}disposeCacheData(){let{geometry:t}=this;t.halfEdges=null,t.boundsTree=null,t.groupIndices=null}};var xS=Object.getOwnPropertyNames,Sn=(i,t)=>function(){return t||(0,i[xS(i)[0]])((t={exports:{}}).exports,t),t.exports},cl=Sn({"node_modules/binary-search-bounds/search-bounds.js"(i,t){"use strict";function e(h,u,d,m,p){for(var g=p+1;m<=p;){var x=m+p>>>1,T=h[x],_=d!==void 0?d(T,u):T-u;_>=0?(g=x,p=x-1):m=x+1}return g}function n(h,u,d,m,p){for(var g=p+1;m<=p;){var x=m+p>>>1,T=h[x],_=d!==void 0?d(T,u):T-u;_>0?(g=x,p=x-1):m=x+1}return g}function r(h,u,d,m,p){for(var g=m-1;m<=p;){var x=m+p>>>1,T=h[x],_=d!==void 0?d(T,u):T-u;_<0?(g=x,m=x+1):p=x-1}return g}function s(h,u,d,m,p){for(var g=m-1;m<=p;){var x=m+p>>>1,T=h[x],_=d!==void 0?d(T,u):T-u;_<=0?(g=x,m=x+1):p=x-1}return g}function o(h,u,d,m,p){for(;m<=p;){var g=m+p>>>1,x=h[g],T=d!==void 0?d(x,u):x-u;if(T===0)return g;T<=0?m=g+1:p=g-1}return-1}function a(h,u,d,m,p,g){return typeof d=="function"?g(h,u,d,m===void 0?0:m|0,p===void 0?h.length-1:p|0):g(h,u,void 0,d===void 0?0:d|0,m===void 0?h.length-1:m|0)}t.exports={ge:function(h,u,d,m,p){return a(h,u,d,m,p,e)},gt:function(h,u,d,m,p){return a(h,u,d,m,p,n)},lt:function(h,u,d,m,p){return a(h,u,d,m,p,r)},le:function(h,u,d,m,p){return a(h,u,d,m,p,s)},eq:function(h,u,d,m,p){return a(h,u,d,m,p,o)}}}}),Ru=Sn({"node_modules/two-product/two-product.js"(i,t){"use strict";t.exports=n;var e=+(Math.pow(2,27)+1);function n(r,s,o){var a=r*s,h=e*r,u=h-r,d=h-u,m=r-d,p=e*s,g=p-s,x=p-g,T=s-x,_=a-d*x,y=_-m*x,S=y-d*T,f=m*T-S;return o?(o[0]=f,o[1]=a,o):[f,a]}}}),nm=Sn({"node_modules/robust-sum/robust-sum.js"(i,t){"use strict";t.exports=n;function e(r,s){var o=r+s,a=o-r,h=o-a,u=s-a,d=r-h,m=d+u;return m?[m,o]:[o]}function n(r,s){var o=r.length|0,a=s.length|0;if(o===1&&a===1)return e(r[0],s[0]);var h=o+a,u=new Array(h),d=0,m=0,p=0,g=Math.abs,x=r[m],T=g(x),_=s[p],y=g(_),S,f;T<y?(f=x,m+=1,m<o&&(x=r[m],T=g(x))):(f=_,p+=1,p<a&&(_=s[p],y=g(_))),m<o&&T<y||p>=a?(S=x,m+=1,m<o&&(x=r[m],T=g(x))):(S=_,p+=1,p<a&&(_=s[p],y=g(_)));for(var c=S+f,v=c-S,l=f-v,M=l,b=c,A,w,E,R,C;m<o&&p<a;)T<y?(S=x,m+=1,m<o&&(x=r[m],T=g(x))):(S=_,p+=1,p<a&&(_=s[p],y=g(_))),f=M,c=S+f,v=c-S,l=f-v,l&&(u[d++]=l),A=b+c,w=A-b,E=A-w,R=c-w,C=b-E,M=C+R,b=A;for(;m<o;)S=x,f=M,c=S+f,v=c-S,l=f-v,l&&(u[d++]=l),A=b+c,w=A-b,E=A-w,R=c-w,C=b-E,M=C+R,b=A,m+=1,m<o&&(x=r[m]);for(;p<a;)S=_,f=M,c=S+f,v=c-S,l=f-v,l&&(u[d++]=l),A=b+c,w=A-b,E=A-w,R=c-w,C=b-E,M=C+R,b=A,p+=1,p<a&&(_=s[p]);return M&&(u[d++]=M),b&&(u[d++]=b),d||(u[d++]=0),u.length=d,u}}}),yS=Sn({"node_modules/two-sum/two-sum.js"(i,t){"use strict";t.exports=e;function e(n,r,s){var o=n+r,a=o-n,h=o-a,u=r-a,d=n-h;return s?(s[0]=d+u,s[1]=o,s):[d+u,o]}}}),im=Sn({"node_modules/robust-scale/robust-scale.js"(i,t){"use strict";var e=Ru(),n=yS();t.exports=r;function r(s,o){var a=s.length;if(a===1){var h=e(s[0],o);return h[0]?h:[h[1]]}var u=new Array(2*a),d=[.1,.1],m=[.1,.1],p=0;e(s[0],o,d),d[0]&&(u[p++]=d[0]);for(var g=1;g<a;++g){e(s[g],o,m);var x=d[1];n(x,m[0],d),d[0]&&(u[p++]=d[0]);var T=m[1],_=d[1],y=T+_,S=y-T,f=_-S;d[1]=y,f&&(u[p++]=f)}return d[1]&&(u[p++]=d[1]),p===0&&(u[p++]=0),u.length=p,u}}}),rm=Sn({"node_modules/robust-subtract/robust-diff.js"(i,t){"use strict";t.exports=n;function e(r,s){var o=r+s,a=o-r,h=o-a,u=s-a,d=r-h,m=d+u;return m?[m,o]:[o]}function n(r,s){var o=r.length|0,a=s.length|0;if(o===1&&a===1)return e(r[0],-s[0]);var h=o+a,u=new Array(h),d=0,m=0,p=0,g=Math.abs,x=r[m],T=g(x),_=-s[p],y=g(_),S,f;T<y?(f=x,m+=1,m<o&&(x=r[m],T=g(x))):(f=_,p+=1,p<a&&(_=-s[p],y=g(_))),m<o&&T<y||p>=a?(S=x,m+=1,m<o&&(x=r[m],T=g(x))):(S=_,p+=1,p<a&&(_=-s[p],y=g(_)));for(var c=S+f,v=c-S,l=f-v,M=l,b=c,A,w,E,R,C;m<o&&p<a;)T<y?(S=x,m+=1,m<o&&(x=r[m],T=g(x))):(S=_,p+=1,p<a&&(_=-s[p],y=g(_))),f=M,c=S+f,v=c-S,l=f-v,l&&(u[d++]=l),A=b+c,w=A-b,E=A-w,R=c-w,C=b-E,M=C+R,b=A;for(;m<o;)S=x,f=M,c=S+f,v=c-S,l=f-v,l&&(u[d++]=l),A=b+c,w=A-b,E=A-w,R=c-w,C=b-E,M=C+R,b=A,m+=1,m<o&&(x=r[m]);for(;p<a;)S=_,f=M,c=S+f,v=c-S,l=f-v,l&&(u[d++]=l),A=b+c,w=A-b,E=A-w,R=c-w,C=b-E,M=C+R,b=A,p+=1,p<a&&(_=-s[p]);return M&&(u[d++]=M),b&&(u[d++]=b),d||(u[d++]=0),u.length=d,u}}}),vS=Sn({"node_modules/robust-orientation/orientation.js"(i,t){"use strict";var e=Ru(),n=nm(),r=im(),s=rm(),o=5,a=11102230246251565e-32,h=(3+16*a)*a,u=(7+56*a)*a;function d(c,v,l,M){return function(A,w,E){var R=c(c(v(w[1],E[0]),v(-E[1],w[0])),c(v(A[1],w[0]),v(-w[1],A[0]))),C=c(v(A[1],E[0]),v(-E[1],A[0])),L=M(R,C);return L[L.length-1]}}function m(c,v,l,M){return function(A,w,E,R){var C=c(c(l(c(v(E[1],R[0]),v(-R[1],E[0])),w[2]),c(l(c(v(w[1],R[0]),v(-R[1],w[0])),-E[2]),l(c(v(w[1],E[0]),v(-E[1],w[0])),R[2]))),c(l(c(v(w[1],R[0]),v(-R[1],w[0])),A[2]),c(l(c(v(A[1],R[0]),v(-R[1],A[0])),-w[2]),l(c(v(A[1],w[0]),v(-w[1],A[0])),R[2])))),L=c(c(l(c(v(E[1],R[0]),v(-R[1],E[0])),A[2]),c(l(c(v(A[1],R[0]),v(-R[1],A[0])),-E[2]),l(c(v(A[1],E[0]),v(-E[1],A[0])),R[2]))),c(l(c(v(w[1],E[0]),v(-E[1],w[0])),A[2]),c(l(c(v(A[1],E[0]),v(-E[1],A[0])),-w[2]),l(c(v(A[1],w[0]),v(-w[1],A[0])),E[2])))),U=M(C,L);return U[U.length-1]}}function p(c,v,l,M){return function(A,w,E,R,C){var L=c(c(c(l(c(l(c(v(R[1],C[0]),v(-C[1],R[0])),E[2]),c(l(c(v(E[1],C[0]),v(-C[1],E[0])),-R[2]),l(c(v(E[1],R[0]),v(-R[1],E[0])),C[2]))),w[3]),c(l(c(l(c(v(R[1],C[0]),v(-C[1],R[0])),w[2]),c(l(c(v(w[1],C[0]),v(-C[1],w[0])),-R[2]),l(c(v(w[1],R[0]),v(-R[1],w[0])),C[2]))),-E[3]),l(c(l(c(v(E[1],C[0]),v(-C[1],E[0])),w[2]),c(l(c(v(w[1],C[0]),v(-C[1],w[0])),-E[2]),l(c(v(w[1],E[0]),v(-E[1],w[0])),C[2]))),R[3]))),c(l(c(l(c(v(E[1],R[0]),v(-R[1],E[0])),w[2]),c(l(c(v(w[1],R[0]),v(-R[1],w[0])),-E[2]),l(c(v(w[1],E[0]),v(-E[1],w[0])),R[2]))),-C[3]),c(l(c(l(c(v(R[1],C[0]),v(-C[1],R[0])),w[2]),c(l(c(v(w[1],C[0]),v(-C[1],w[0])),-R[2]),l(c(v(w[1],R[0]),v(-R[1],w[0])),C[2]))),A[3]),l(c(l(c(v(R[1],C[0]),v(-C[1],R[0])),A[2]),c(l(c(v(A[1],C[0]),v(-C[1],A[0])),-R[2]),l(c(v(A[1],R[0]),v(-R[1],A[0])),C[2]))),-w[3])))),c(c(l(c(l(c(v(w[1],C[0]),v(-C[1],w[0])),A[2]),c(l(c(v(A[1],C[0]),v(-C[1],A[0])),-w[2]),l(c(v(A[1],w[0]),v(-w[1],A[0])),C[2]))),R[3]),c(l(c(l(c(v(w[1],R[0]),v(-R[1],w[0])),A[2]),c(l(c(v(A[1],R[0]),v(-R[1],A[0])),-w[2]),l(c(v(A[1],w[0]),v(-w[1],A[0])),R[2]))),-C[3]),l(c(l(c(v(E[1],R[0]),v(-R[1],E[0])),w[2]),c(l(c(v(w[1],R[0]),v(-R[1],w[0])),-E[2]),l(c(v(w[1],E[0]),v(-E[1],w[0])),R[2]))),A[3]))),c(l(c(l(c(v(E[1],R[0]),v(-R[1],E[0])),A[2]),c(l(c(v(A[1],R[0]),v(-R[1],A[0])),-E[2]),l(c(v(A[1],E[0]),v(-E[1],A[0])),R[2]))),-w[3]),c(l(c(l(c(v(w[1],R[0]),v(-R[1],w[0])),A[2]),c(l(c(v(A[1],R[0]),v(-R[1],A[0])),-w[2]),l(c(v(A[1],w[0]),v(-w[1],A[0])),R[2]))),E[3]),l(c(l(c(v(w[1],E[0]),v(-E[1],w[0])),A[2]),c(l(c(v(A[1],E[0]),v(-E[1],A[0])),-w[2]),l(c(v(A[1],w[0]),v(-w[1],A[0])),E[2]))),-R[3]))))),U=c(c(c(l(c(l(c(v(R[1],C[0]),v(-C[1],R[0])),E[2]),c(l(c(v(E[1],C[0]),v(-C[1],E[0])),-R[2]),l(c(v(E[1],R[0]),v(-R[1],E[0])),C[2]))),A[3]),l(c(l(c(v(R[1],C[0]),v(-C[1],R[0])),A[2]),c(l(c(v(A[1],C[0]),v(-C[1],A[0])),-R[2]),l(c(v(A[1],R[0]),v(-R[1],A[0])),C[2]))),-E[3])),c(l(c(l(c(v(E[1],C[0]),v(-C[1],E[0])),A[2]),c(l(c(v(A[1],C[0]),v(-C[1],A[0])),-E[2]),l(c(v(A[1],E[0]),v(-E[1],A[0])),C[2]))),R[3]),l(c(l(c(v(E[1],R[0]),v(-R[1],E[0])),A[2]),c(l(c(v(A[1],R[0]),v(-R[1],A[0])),-E[2]),l(c(v(A[1],E[0]),v(-E[1],A[0])),R[2]))),-C[3]))),c(c(l(c(l(c(v(E[1],C[0]),v(-C[1],E[0])),w[2]),c(l(c(v(w[1],C[0]),v(-C[1],w[0])),-E[2]),l(c(v(w[1],E[0]),v(-E[1],w[0])),C[2]))),A[3]),l(c(l(c(v(E[1],C[0]),v(-C[1],E[0])),A[2]),c(l(c(v(A[1],C[0]),v(-C[1],A[0])),-E[2]),l(c(v(A[1],E[0]),v(-E[1],A[0])),C[2]))),-w[3])),c(l(c(l(c(v(w[1],C[0]),v(-C[1],w[0])),A[2]),c(l(c(v(A[1],C[0]),v(-C[1],A[0])),-w[2]),l(c(v(A[1],w[0]),v(-w[1],A[0])),C[2]))),E[3]),l(c(l(c(v(w[1],E[0]),v(-E[1],w[0])),A[2]),c(l(c(v(A[1],E[0]),v(-E[1],A[0])),-w[2]),l(c(v(A[1],w[0]),v(-w[1],A[0])),E[2]))),-C[3])))),B=M(L,U);return B[B.length-1]}}function g(c){var v=c===3?d:c===4?m:p;return v(n,e,r,s)}var x=g(3),T=g(4),_=[function(){return 0},function(){return 0},function(v,l){return l[0]-v[0]},function(v,l,M){var b=(v[1]-M[1])*(l[0]-M[0]),A=(v[0]-M[0])*(l[1]-M[1]),w=b-A,E;if(b>0){if(A<=0)return w;E=b+A}else if(b<0){if(A>=0)return w;E=-(b+A)}else return w;var R=h*E;return w>=R||w<=-R?w:x(v,l,M)},function(v,l,M,b){var A=v[0]-b[0],w=l[0]-b[0],E=M[0]-b[0],R=v[1]-b[1],C=l[1]-b[1],L=M[1]-b[1],U=v[2]-b[2],B=l[2]-b[2],O=M[2]-b[2],H=w*L,k=E*C,Z=E*R,Y=A*L,nt=A*C,ht=w*R,G=U*(H-k)+B*(Z-Y)+O*(nt-ht),Q=(Math.abs(H)+Math.abs(k))*Math.abs(U)+(Math.abs(Z)+Math.abs(Y))*Math.abs(B)+(Math.abs(nt)+Math.abs(ht))*Math.abs(O),ct=u*Q;return G>ct||-G>ct?G:T(v,l,M,b)}];function y(c){var v=_[c.length];return v||(v=_[c.length]=g(c.length)),v.apply(void 0,c)}function S(c,v,l,M,b,A,w){return function(R,C,L,U,B){switch(arguments.length){case 0:case 1:return 0;case 2:return M(R,C);case 3:return b(R,C,L);case 4:return A(R,C,L,U);case 5:return w(R,C,L,U,B)}for(var O=new Array(arguments.length),H=0;H<arguments.length;++H)O[H]=arguments[H];return c(O)}}function f(){for(;_.length<=o;)_.push(g(_.length));t.exports=S.apply(void 0,[y].concat(_));for(var c=0;c<=o;++c)t.exports[c]=_[c]}f()}}),SS=Sn({"node_modules/cdt2d/lib/monotone.js"(i,t){"use strict";var e=cl(),n=vS()[3],r=0,s=1,o=2;t.exports=T;function a(_,y,S,f,c){this.a=_,this.b=y,this.idx=S,this.lowerIds=f,this.upperIds=c}function h(_,y,S,f){this.a=_,this.b=y,this.type=S,this.idx=f}function u(_,y){var S=_.a[0]-y.a[0]||_.a[1]-y.a[1]||_.type-y.type;return S||_.type!==r&&(S=n(_.a,_.b,y.b),S)?S:_.idx-y.idx}function d(_,y){return n(_.a,_.b,y)}function m(_,y,S,f,c){for(var v=e.lt(y,f,d),l=e.gt(y,f,d),M=v;M<l;++M){for(var b=y[M],A=b.lowerIds,E=A.length;E>1&&n(S[A[E-2]],S[A[E-1]],f)>0;)_.push([A[E-1],A[E-2],c]),E-=1;A.length=E,A.push(c);for(var w=b.upperIds,E=w.length;E>1&&n(S[w[E-2]],S[w[E-1]],f)<0;)_.push([w[E-2],w[E-1],c]),E-=1;w.length=E,w.push(c)}}function p(_,y){var S;return _.a[0]<y.a[0]?S=n(_.a,_.b,y.a):S=n(y.b,y.a,_.a),S||(y.b[0]<_.b[0]?S=n(_.a,_.b,y.b):S=n(y.b,y.a,_.b),S||_.idx-y.idx)}function g(_,y,S){var f=e.le(_,S,p),c=_[f],v=c.upperIds,l=v[v.length-1];c.upperIds=[l],_.splice(f+1,0,new a(S.a,S.b,S.idx,[l],v))}function x(_,y,S){var f=S.a;S.a=S.b,S.b=f;var c=e.eq(_,S,p),v=_[c],l=_[c-1];l.upperIds=v.upperIds,_.splice(c,1)}function T(_,y){for(var S=_.length,f=y.length,c=[],v=0;v<S;++v)c.push(new h(_[v],null,r,v));for(var v=0;v<f;++v){var l=y[v],M=_[l[0]],b=_[l[1]];M[0]<b[0]?c.push(new h(M,b,o,v),new h(b,M,s,v)):M[0]>b[0]&&c.push(new h(b,M,o,v),new h(M,b,s,v))}c.sort(u);for(var A=c[0].a[0]-(1+Math.abs(c[0].a[0]))*Math.pow(2,-52),w=[new a([A,1],[A,0],-1,[],[],[],[])],E=[],v=0,R=c.length;v<R;++v){var C=c[v],L=C.type;L===r?m(E,w,_,C.a,C.idx):L===o?g(w,_,C):x(w,_,C)}return E}}}),MS=Sn({"node_modules/cdt2d/lib/triangulation.js"(i,t){"use strict";var e=cl();t.exports=o;function n(a,h){this.stars=a,this.edges=h}var r=n.prototype;function s(a,h,u){for(var d=1,m=a.length;d<m;d+=2)if(a[d-1]===h&&a[d]===u){a[d-1]=a[m-2],a[d]=a[m-1],a.length=m-2;return}}r.isConstraint=(function(){var a=[0,0];function h(u,d){return u[0]-d[0]||u[1]-d[1]}return function(u,d){return a[0]=Math.min(u,d),a[1]=Math.max(u,d),e.eq(this.edges,a,h)>=0}})(),r.removeTriangle=function(a,h,u){var d=this.stars;s(d[a],h,u),s(d[h],u,a),s(d[u],a,h)},r.addTriangle=function(a,h,u){var d=this.stars;d[a].push(h,u),d[h].push(u,a),d[u].push(a,h)},r.opposite=function(a,h){for(var u=this.stars[h],d=1,m=u.length;d<m;d+=2)if(u[d]===a)return u[d-1];return-1},r.flip=function(a,h){var u=this.opposite(a,h),d=this.opposite(h,a);this.removeTriangle(a,h,u),this.removeTriangle(h,a,d),this.addTriangle(a,d,u),this.addTriangle(h,u,d)},r.edges=function(){for(var a=this.stars,h=[],u=0,d=a.length;u<d;++u)for(var m=a[u],p=0,g=m.length;p<g;p+=2)h.push([m[p],m[p+1]]);return h},r.cells=function(){for(var a=this.stars,h=[],u=0,d=a.length;u<d;++u)for(var m=a[u],p=0,g=m.length;p<g;p+=2){var x=m[p],T=m[p+1];u<Math.min(x,T)&&h.push([u,x,T])}return h};function o(a,h){for(var u=new Array(a),d=0;d<a;++d)u[d]=[];return new n(u,h)}}}),bS=Sn({"node_modules/robust-in-sphere/in-sphere.js"(i,t){"use strict";var e=Ru(),n=nm(),r=rm(),s=im(),o=6;function a(f){var c=f===3?m:f===4?p:f===5?g:x;return c(n,r,e,s)}function h(){return 0}function u(){return 0}function d(){return 0}function m(f,c,v,l){function M(b,A,w){var E=v(b[0],b[0]),R=l(E,A[0]),C=l(E,w[0]),L=v(A[0],A[0]),U=l(L,b[0]),B=l(L,w[0]),O=v(w[0],w[0]),H=l(O,b[0]),k=l(O,A[0]),Z=f(c(k,B),c(U,R)),Y=c(H,C),nt=c(Z,Y);return nt[nt.length-1]}return M}function p(f,c,v,l){function M(b,A,w,E){var R=f(v(b[0],b[0]),v(b[1],b[1])),C=l(R,A[0]),L=l(R,w[0]),U=l(R,E[0]),B=f(v(A[0],A[0]),v(A[1],A[1])),O=l(B,b[0]),H=l(B,w[0]),k=l(B,E[0]),Z=f(v(w[0],w[0]),v(w[1],w[1])),Y=l(Z,b[0]),nt=l(Z,A[0]),ht=l(Z,E[0]),G=f(v(E[0],E[0]),v(E[1],E[1])),Q=l(G,b[0]),ct=l(G,A[0]),ot=l(G,w[0]),it=f(f(l(c(ot,ht),A[1]),f(l(c(ct,k),-w[1]),l(c(nt,H),E[1]))),f(l(c(ct,k),b[1]),f(l(c(Q,U),-A[1]),l(c(O,C),E[1])))),rt=f(f(l(c(ot,ht),b[1]),f(l(c(Q,U),-w[1]),l(c(Y,L),E[1]))),f(l(c(nt,H),b[1]),f(l(c(Y,L),-A[1]),l(c(O,C),w[1])))),bt=c(it,rt);return bt[bt.length-1]}return M}function g(f,c,v,l){function M(b,A,w,E,R){var C=f(v(b[0],b[0]),f(v(b[1],b[1]),v(b[2],b[2]))),L=l(C,A[0]),U=l(C,w[0]),B=l(C,E[0]),O=l(C,R[0]),H=f(v(A[0],A[0]),f(v(A[1],A[1]),v(A[2],A[2]))),k=l(H,b[0]),Z=l(H,w[0]),Y=l(H,E[0]),nt=l(H,R[0]),ht=f(v(w[0],w[0]),f(v(w[1],w[1]),v(w[2],w[2]))),G=l(ht,b[0]),Q=l(ht,A[0]),ct=l(ht,E[0]),ot=l(ht,R[0]),it=f(v(E[0],E[0]),f(v(E[1],E[1]),v(E[2],E[2]))),rt=l(it,b[0]),bt=l(it,A[0]),ut=l(it,w[0]),Lt=l(it,R[0]),Ct=f(v(R[0],R[0]),f(v(R[1],R[1]),v(R[2],R[2]))),Tt=l(Ct,b[0]),Ft=l(Ct,A[0]),Dt=l(Ct,w[0]),Gt=l(Ct,E[0]),le=f(f(f(l(f(l(c(Gt,Lt),w[1]),f(l(c(Dt,ot),-E[1]),l(c(ut,ct),R[1]))),A[2]),f(l(f(l(c(Gt,Lt),A[1]),f(l(c(Ft,nt),-E[1]),l(c(bt,Y),R[1]))),-w[2]),l(f(l(c(Dt,ot),A[1]),f(l(c(Ft,nt),-w[1]),l(c(Q,Z),R[1]))),E[2]))),f(l(f(l(c(ut,ct),A[1]),f(l(c(bt,Y),-w[1]),l(c(Q,Z),E[1]))),-R[2]),f(l(f(l(c(Gt,Lt),A[1]),f(l(c(Ft,nt),-E[1]),l(c(bt,Y),R[1]))),b[2]),l(f(l(c(Gt,Lt),b[1]),f(l(c(Tt,O),-E[1]),l(c(rt,B),R[1]))),-A[2])))),f(f(l(f(l(c(Ft,nt),b[1]),f(l(c(Tt,O),-A[1]),l(c(k,L),R[1]))),E[2]),f(l(f(l(c(bt,Y),b[1]),f(l(c(rt,B),-A[1]),l(c(k,L),E[1]))),-R[2]),l(f(l(c(ut,ct),A[1]),f(l(c(bt,Y),-w[1]),l(c(Q,Z),E[1]))),b[2]))),f(l(f(l(c(ut,ct),b[1]),f(l(c(rt,B),-w[1]),l(c(G,U),E[1]))),-A[2]),f(l(f(l(c(bt,Y),b[1]),f(l(c(rt,B),-A[1]),l(c(k,L),E[1]))),w[2]),l(f(l(c(Q,Z),b[1]),f(l(c(G,U),-A[1]),l(c(k,L),w[1]))),-E[2]))))),Qt=f(f(f(l(f(l(c(Gt,Lt),w[1]),f(l(c(Dt,ot),-E[1]),l(c(ut,ct),R[1]))),b[2]),l(f(l(c(Gt,Lt),b[1]),f(l(c(Tt,O),-E[1]),l(c(rt,B),R[1]))),-w[2])),f(l(f(l(c(Dt,ot),b[1]),f(l(c(Tt,O),-w[1]),l(c(G,U),R[1]))),E[2]),l(f(l(c(ut,ct),b[1]),f(l(c(rt,B),-w[1]),l(c(G,U),E[1]))),-R[2]))),f(f(l(f(l(c(Dt,ot),A[1]),f(l(c(Ft,nt),-w[1]),l(c(Q,Z),R[1]))),b[2]),l(f(l(c(Dt,ot),b[1]),f(l(c(Tt,O),-w[1]),l(c(G,U),R[1]))),-A[2])),f(l(f(l(c(Ft,nt),b[1]),f(l(c(Tt,O),-A[1]),l(c(k,L),R[1]))),w[2]),l(f(l(c(Q,Z),b[1]),f(l(c(G,U),-A[1]),l(c(k,L),w[1]))),-R[2])))),zt=c(le,Qt);return zt[zt.length-1]}return M}function x(f,c,v,l){function M(b,A,w,E,R,C){var L=f(f(v(b[0],b[0]),v(b[1],b[1])),f(v(b[2],b[2]),v(b[3],b[3]))),U=l(L,A[0]),B=l(L,w[0]),O=l(L,E[0]),H=l(L,R[0]),k=l(L,C[0]),Z=f(f(v(A[0],A[0]),v(A[1],A[1])),f(v(A[2],A[2]),v(A[3],A[3]))),Y=l(Z,b[0]),nt=l(Z,w[0]),ht=l(Z,E[0]),G=l(Z,R[0]),Q=l(Z,C[0]),ct=f(f(v(w[0],w[0]),v(w[1],w[1])),f(v(w[2],w[2]),v(w[3],w[3]))),ot=l(ct,b[0]),it=l(ct,A[0]),rt=l(ct,E[0]),bt=l(ct,R[0]),ut=l(ct,C[0]),Lt=f(f(v(E[0],E[0]),v(E[1],E[1])),f(v(E[2],E[2]),v(E[3],E[3]))),Ct=l(Lt,b[0]),Tt=l(Lt,A[0]),Ft=l(Lt,w[0]),Dt=l(Lt,R[0]),Gt=l(Lt,C[0]),le=f(f(v(R[0],R[0]),v(R[1],R[1])),f(v(R[2],R[2]),v(R[3],R[3]))),Qt=l(le,b[0]),zt=l(le,A[0]),te=l(le,w[0]),ee=l(le,E[0]),ne=l(le,C[0]),V=f(f(v(C[0],C[0]),v(C[1],C[1])),f(v(C[2],C[2]),v(C[3],C[3]))),ie=l(V,b[0]),kt=l(V,A[0]),Vt=l(V,w[0]),st=l(V,E[0]),Zt=l(V,R[0]),Ut=f(f(f(l(f(f(l(f(l(c(Zt,ne),E[1]),f(l(c(st,Gt),-R[1]),l(c(ee,Dt),C[1]))),w[2]),l(f(l(c(Zt,ne),w[1]),f(l(c(Vt,ut),-R[1]),l(c(te,bt),C[1]))),-E[2])),f(l(f(l(c(st,Gt),w[1]),f(l(c(Vt,ut),-E[1]),l(c(Ft,rt),C[1]))),R[2]),l(f(l(c(ee,Dt),w[1]),f(l(c(te,bt),-E[1]),l(c(Ft,rt),R[1]))),-C[2]))),A[3]),f(l(f(f(l(f(l(c(Zt,ne),E[1]),f(l(c(st,Gt),-R[1]),l(c(ee,Dt),C[1]))),A[2]),l(f(l(c(Zt,ne),A[1]),f(l(c(kt,Q),-R[1]),l(c(zt,G),C[1]))),-E[2])),f(l(f(l(c(st,Gt),A[1]),f(l(c(kt,Q),-E[1]),l(c(Tt,ht),C[1]))),R[2]),l(f(l(c(ee,Dt),A[1]),f(l(c(zt,G),-E[1]),l(c(Tt,ht),R[1]))),-C[2]))),-w[3]),l(f(f(l(f(l(c(Zt,ne),w[1]),f(l(c(Vt,ut),-R[1]),l(c(te,bt),C[1]))),A[2]),l(f(l(c(Zt,ne),A[1]),f(l(c(kt,Q),-R[1]),l(c(zt,G),C[1]))),-w[2])),f(l(f(l(c(Vt,ut),A[1]),f(l(c(kt,Q),-w[1]),l(c(it,nt),C[1]))),R[2]),l(f(l(c(te,bt),A[1]),f(l(c(zt,G),-w[1]),l(c(it,nt),R[1]))),-C[2]))),E[3]))),f(f(l(f(f(l(f(l(c(st,Gt),w[1]),f(l(c(Vt,ut),-E[1]),l(c(Ft,rt),C[1]))),A[2]),l(f(l(c(st,Gt),A[1]),f(l(c(kt,Q),-E[1]),l(c(Tt,ht),C[1]))),-w[2])),f(l(f(l(c(Vt,ut),A[1]),f(l(c(kt,Q),-w[1]),l(c(it,nt),C[1]))),E[2]),l(f(l(c(Ft,rt),A[1]),f(l(c(Tt,ht),-w[1]),l(c(it,nt),E[1]))),-C[2]))),-R[3]),l(f(f(l(f(l(c(ee,Dt),w[1]),f(l(c(te,bt),-E[1]),l(c(Ft,rt),R[1]))),A[2]),l(f(l(c(ee,Dt),A[1]),f(l(c(zt,G),-E[1]),l(c(Tt,ht),R[1]))),-w[2])),f(l(f(l(c(te,bt),A[1]),f(l(c(zt,G),-w[1]),l(c(it,nt),R[1]))),E[2]),l(f(l(c(Ft,rt),A[1]),f(l(c(Tt,ht),-w[1]),l(c(it,nt),E[1]))),-R[2]))),C[3])),f(l(f(f(l(f(l(c(Zt,ne),E[1]),f(l(c(st,Gt),-R[1]),l(c(ee,Dt),C[1]))),A[2]),l(f(l(c(Zt,ne),A[1]),f(l(c(kt,Q),-R[1]),l(c(zt,G),C[1]))),-E[2])),f(l(f(l(c(st,Gt),A[1]),f(l(c(kt,Q),-E[1]),l(c(Tt,ht),C[1]))),R[2]),l(f(l(c(ee,Dt),A[1]),f(l(c(zt,G),-E[1]),l(c(Tt,ht),R[1]))),-C[2]))),b[3]),l(f(f(l(f(l(c(Zt,ne),E[1]),f(l(c(st,Gt),-R[1]),l(c(ee,Dt),C[1]))),b[2]),l(f(l(c(Zt,ne),b[1]),f(l(c(ie,k),-R[1]),l(c(Qt,H),C[1]))),-E[2])),f(l(f(l(c(st,Gt),b[1]),f(l(c(ie,k),-E[1]),l(c(Ct,O),C[1]))),R[2]),l(f(l(c(ee,Dt),b[1]),f(l(c(Qt,H),-E[1]),l(c(Ct,O),R[1]))),-C[2]))),-A[3])))),f(f(f(l(f(f(l(f(l(c(Zt,ne),A[1]),f(l(c(kt,Q),-R[1]),l(c(zt,G),C[1]))),b[2]),l(f(l(c(Zt,ne),b[1]),f(l(c(ie,k),-R[1]),l(c(Qt,H),C[1]))),-A[2])),f(l(f(l(c(kt,Q),b[1]),f(l(c(ie,k),-A[1]),l(c(Y,U),C[1]))),R[2]),l(f(l(c(zt,G),b[1]),f(l(c(Qt,H),-A[1]),l(c(Y,U),R[1]))),-C[2]))),E[3]),l(f(f(l(f(l(c(st,Gt),A[1]),f(l(c(kt,Q),-E[1]),l(c(Tt,ht),C[1]))),b[2]),l(f(l(c(st,Gt),b[1]),f(l(c(ie,k),-E[1]),l(c(Ct,O),C[1]))),-A[2])),f(l(f(l(c(kt,Q),b[1]),f(l(c(ie,k),-A[1]),l(c(Y,U),C[1]))),E[2]),l(f(l(c(Tt,ht),b[1]),f(l(c(Ct,O),-A[1]),l(c(Y,U),E[1]))),-C[2]))),-R[3])),f(l(f(f(l(f(l(c(ee,Dt),A[1]),f(l(c(zt,G),-E[1]),l(c(Tt,ht),R[1]))),b[2]),l(f(l(c(ee,Dt),b[1]),f(l(c(Qt,H),-E[1]),l(c(Ct,O),R[1]))),-A[2])),f(l(f(l(c(zt,G),b[1]),f(l(c(Qt,H),-A[1]),l(c(Y,U),R[1]))),E[2]),l(f(l(c(Tt,ht),b[1]),f(l(c(Ct,O),-A[1]),l(c(Y,U),E[1]))),-R[2]))),C[3]),l(f(f(l(f(l(c(st,Gt),w[1]),f(l(c(Vt,ut),-E[1]),l(c(Ft,rt),C[1]))),A[2]),l(f(l(c(st,Gt),A[1]),f(l(c(kt,Q),-E[1]),l(c(Tt,ht),C[1]))),-w[2])),f(l(f(l(c(Vt,ut),A[1]),f(l(c(kt,Q),-w[1]),l(c(it,nt),C[1]))),E[2]),l(f(l(c(Ft,rt),A[1]),f(l(c(Tt,ht),-w[1]),l(c(it,nt),E[1]))),-C[2]))),b[3]))),f(f(l(f(f(l(f(l(c(st,Gt),w[1]),f(l(c(Vt,ut),-E[1]),l(c(Ft,rt),C[1]))),b[2]),l(f(l(c(st,Gt),b[1]),f(l(c(ie,k),-E[1]),l(c(Ct,O),C[1]))),-w[2])),f(l(f(l(c(Vt,ut),b[1]),f(l(c(ie,k),-w[1]),l(c(ot,B),C[1]))),E[2]),l(f(l(c(Ft,rt),b[1]),f(l(c(Ct,O),-w[1]),l(c(ot,B),E[1]))),-C[2]))),-A[3]),l(f(f(l(f(l(c(st,Gt),A[1]),f(l(c(kt,Q),-E[1]),l(c(Tt,ht),C[1]))),b[2]),l(f(l(c(st,Gt),b[1]),f(l(c(ie,k),-E[1]),l(c(Ct,O),C[1]))),-A[2])),f(l(f(l(c(kt,Q),b[1]),f(l(c(ie,k),-A[1]),l(c(Y,U),C[1]))),E[2]),l(f(l(c(Tt,ht),b[1]),f(l(c(Ct,O),-A[1]),l(c(Y,U),E[1]))),-C[2]))),w[3])),f(l(f(f(l(f(l(c(Vt,ut),A[1]),f(l(c(kt,Q),-w[1]),l(c(it,nt),C[1]))),b[2]),l(f(l(c(Vt,ut),b[1]),f(l(c(ie,k),-w[1]),l(c(ot,B),C[1]))),-A[2])),f(l(f(l(c(kt,Q),b[1]),f(l(c(ie,k),-A[1]),l(c(Y,U),C[1]))),w[2]),l(f(l(c(it,nt),b[1]),f(l(c(ot,B),-A[1]),l(c(Y,U),w[1]))),-C[2]))),-E[3]),l(f(f(l(f(l(c(Ft,rt),A[1]),f(l(c(Tt,ht),-w[1]),l(c(it,nt),E[1]))),b[2]),l(f(l(c(Ft,rt),b[1]),f(l(c(Ct,O),-w[1]),l(c(ot,B),E[1]))),-A[2])),f(l(f(l(c(Tt,ht),b[1]),f(l(c(Ct,O),-A[1]),l(c(Y,U),E[1]))),w[2]),l(f(l(c(it,nt),b[1]),f(l(c(ot,B),-A[1]),l(c(Y,U),w[1]))),-E[2]))),C[3]))))),Wt=f(f(f(l(f(f(l(f(l(c(Zt,ne),E[1]),f(l(c(st,Gt),-R[1]),l(c(ee,Dt),C[1]))),w[2]),l(f(l(c(Zt,ne),w[1]),f(l(c(Vt,ut),-R[1]),l(c(te,bt),C[1]))),-E[2])),f(l(f(l(c(st,Gt),w[1]),f(l(c(Vt,ut),-E[1]),l(c(Ft,rt),C[1]))),R[2]),l(f(l(c(ee,Dt),w[1]),f(l(c(te,bt),-E[1]),l(c(Ft,rt),R[1]))),-C[2]))),b[3]),f(l(f(f(l(f(l(c(Zt,ne),E[1]),f(l(c(st,Gt),-R[1]),l(c(ee,Dt),C[1]))),b[2]),l(f(l(c(Zt,ne),b[1]),f(l(c(ie,k),-R[1]),l(c(Qt,H),C[1]))),-E[2])),f(l(f(l(c(st,Gt),b[1]),f(l(c(ie,k),-E[1]),l(c(Ct,O),C[1]))),R[2]),l(f(l(c(ee,Dt),b[1]),f(l(c(Qt,H),-E[1]),l(c(Ct,O),R[1]))),-C[2]))),-w[3]),l(f(f(l(f(l(c(Zt,ne),w[1]),f(l(c(Vt,ut),-R[1]),l(c(te,bt),C[1]))),b[2]),l(f(l(c(Zt,ne),b[1]),f(l(c(ie,k),-R[1]),l(c(Qt,H),C[1]))),-w[2])),f(l(f(l(c(Vt,ut),b[1]),f(l(c(ie,k),-w[1]),l(c(ot,B),C[1]))),R[2]),l(f(l(c(te,bt),b[1]),f(l(c(Qt,H),-w[1]),l(c(ot,B),R[1]))),-C[2]))),E[3]))),f(f(l(f(f(l(f(l(c(st,Gt),w[1]),f(l(c(Vt,ut),-E[1]),l(c(Ft,rt),C[1]))),b[2]),l(f(l(c(st,Gt),b[1]),f(l(c(ie,k),-E[1]),l(c(Ct,O),C[1]))),-w[2])),f(l(f(l(c(Vt,ut),b[1]),f(l(c(ie,k),-w[1]),l(c(ot,B),C[1]))),E[2]),l(f(l(c(Ft,rt),b[1]),f(l(c(Ct,O),-w[1]),l(c(ot,B),E[1]))),-C[2]))),-R[3]),l(f(f(l(f(l(c(ee,Dt),w[1]),f(l(c(te,bt),-E[1]),l(c(Ft,rt),R[1]))),b[2]),l(f(l(c(ee,Dt),b[1]),f(l(c(Qt,H),-E[1]),l(c(Ct,O),R[1]))),-w[2])),f(l(f(l(c(te,bt),b[1]),f(l(c(Qt,H),-w[1]),l(c(ot,B),R[1]))),E[2]),l(f(l(c(Ft,rt),b[1]),f(l(c(Ct,O),-w[1]),l(c(ot,B),E[1]))),-R[2]))),C[3])),f(l(f(f(l(f(l(c(Zt,ne),w[1]),f(l(c(Vt,ut),-R[1]),l(c(te,bt),C[1]))),A[2]),l(f(l(c(Zt,ne),A[1]),f(l(c(kt,Q),-R[1]),l(c(zt,G),C[1]))),-w[2])),f(l(f(l(c(Vt,ut),A[1]),f(l(c(kt,Q),-w[1]),l(c(it,nt),C[1]))),R[2]),l(f(l(c(te,bt),A[1]),f(l(c(zt,G),-w[1]),l(c(it,nt),R[1]))),-C[2]))),b[3]),l(f(f(l(f(l(c(Zt,ne),w[1]),f(l(c(Vt,ut),-R[1]),l(c(te,bt),C[1]))),b[2]),l(f(l(c(Zt,ne),b[1]),f(l(c(ie,k),-R[1]),l(c(Qt,H),C[1]))),-w[2])),f(l(f(l(c(Vt,ut),b[1]),f(l(c(ie,k),-w[1]),l(c(ot,B),C[1]))),R[2]),l(f(l(c(te,bt),b[1]),f(l(c(Qt,H),-w[1]),l(c(ot,B),R[1]))),-C[2]))),-A[3])))),f(f(f(l(f(f(l(f(l(c(Zt,ne),A[1]),f(l(c(kt,Q),-R[1]),l(c(zt,G),C[1]))),b[2]),l(f(l(c(Zt,ne),b[1]),f(l(c(ie,k),-R[1]),l(c(Qt,H),C[1]))),-A[2])),f(l(f(l(c(kt,Q),b[1]),f(l(c(ie,k),-A[1]),l(c(Y,U),C[1]))),R[2]),l(f(l(c(zt,G),b[1]),f(l(c(Qt,H),-A[1]),l(c(Y,U),R[1]))),-C[2]))),w[3]),l(f(f(l(f(l(c(Vt,ut),A[1]),f(l(c(kt,Q),-w[1]),l(c(it,nt),C[1]))),b[2]),l(f(l(c(Vt,ut),b[1]),f(l(c(ie,k),-w[1]),l(c(ot,B),C[1]))),-A[2])),f(l(f(l(c(kt,Q),b[1]),f(l(c(ie,k),-A[1]),l(c(Y,U),C[1]))),w[2]),l(f(l(c(it,nt),b[1]),f(l(c(ot,B),-A[1]),l(c(Y,U),w[1]))),-C[2]))),-R[3])),f(l(f(f(l(f(l(c(te,bt),A[1]),f(l(c(zt,G),-w[1]),l(c(it,nt),R[1]))),b[2]),l(f(l(c(te,bt),b[1]),f(l(c(Qt,H),-w[1]),l(c(ot,B),R[1]))),-A[2])),f(l(f(l(c(zt,G),b[1]),f(l(c(Qt,H),-A[1]),l(c(Y,U),R[1]))),w[2]),l(f(l(c(it,nt),b[1]),f(l(c(ot,B),-A[1]),l(c(Y,U),w[1]))),-R[2]))),C[3]),l(f(f(l(f(l(c(ee,Dt),w[1]),f(l(c(te,bt),-E[1]),l(c(Ft,rt),R[1]))),A[2]),l(f(l(c(ee,Dt),A[1]),f(l(c(zt,G),-E[1]),l(c(Tt,ht),R[1]))),-w[2])),f(l(f(l(c(te,bt),A[1]),f(l(c(zt,G),-w[1]),l(c(it,nt),R[1]))),E[2]),l(f(l(c(Ft,rt),A[1]),f(l(c(Tt,ht),-w[1]),l(c(it,nt),E[1]))),-R[2]))),b[3]))),f(f(l(f(f(l(f(l(c(ee,Dt),w[1]),f(l(c(te,bt),-E[1]),l(c(Ft,rt),R[1]))),b[2]),l(f(l(c(ee,Dt),b[1]),f(l(c(Qt,H),-E[1]),l(c(Ct,O),R[1]))),-w[2])),f(l(f(l(c(te,bt),b[1]),f(l(c(Qt,H),-w[1]),l(c(ot,B),R[1]))),E[2]),l(f(l(c(Ft,rt),b[1]),f(l(c(Ct,O),-w[1]),l(c(ot,B),E[1]))),-R[2]))),-A[3]),l(f(f(l(f(l(c(ee,Dt),A[1]),f(l(c(zt,G),-E[1]),l(c(Tt,ht),R[1]))),b[2]),l(f(l(c(ee,Dt),b[1]),f(l(c(Qt,H),-E[1]),l(c(Ct,O),R[1]))),-A[2])),f(l(f(l(c(zt,G),b[1]),f(l(c(Qt,H),-A[1]),l(c(Y,U),R[1]))),E[2]),l(f(l(c(Tt,ht),b[1]),f(l(c(Ct,O),-A[1]),l(c(Y,U),E[1]))),-R[2]))),w[3])),f(l(f(f(l(f(l(c(te,bt),A[1]),f(l(c(zt,G),-w[1]),l(c(it,nt),R[1]))),b[2]),l(f(l(c(te,bt),b[1]),f(l(c(Qt,H),-w[1]),l(c(ot,B),R[1]))),-A[2])),f(l(f(l(c(zt,G),b[1]),f(l(c(Qt,H),-A[1]),l(c(Y,U),R[1]))),w[2]),l(f(l(c(it,nt),b[1]),f(l(c(ot,B),-A[1]),l(c(Y,U),w[1]))),-R[2]))),-E[3]),l(f(f(l(f(l(c(Ft,rt),A[1]),f(l(c(Tt,ht),-w[1]),l(c(it,nt),E[1]))),b[2]),l(f(l(c(Ft,rt),b[1]),f(l(c(Ct,O),-w[1]),l(c(ot,B),E[1]))),-A[2])),f(l(f(l(c(Tt,ht),b[1]),f(l(c(Ct,O),-A[1]),l(c(Y,U),E[1]))),w[2]),l(f(l(c(it,nt),b[1]),f(l(c(ot,B),-A[1]),l(c(Y,U),w[1]))),-E[2]))),R[3]))))),D=c(Ut,Wt);return D[D.length-1]}return M}var T=[h,u,d];function _(f){var c=T[f.length];return c||(c=T[f.length]=a(f.length)),c.apply(void 0,f)}function y(f,c,v,l,M,b,A,w){function E(R,C,L,U,B,O){switch(arguments.length){case 0:case 1:return 0;case 2:return l(R,C);case 3:return M(R,C,L);case 4:return b(R,C,L,U);case 5:return A(R,C,L,U,B);case 6:return w(R,C,L,U,B,O)}for(var H=new Array(arguments.length),k=0;k<arguments.length;++k)H[k]=arguments[k];return f(H)}return E}function S(){for(;T.length<=o;)T.push(a(T.length));t.exports=y.apply(void 0,[_].concat(T));for(var f=0;f<=o;++f)t.exports[f]=T[f]}S()}}),TS=Sn({"node_modules/cdt2d/lib/delaunay.js"(i,t){"use strict";var e=bS()[4],n=cl();t.exports=s;function r(o,a,h,u,d,m){var p=a.opposite(u,d);if(!(p<0)){if(d<u){var g=u;u=d,d=g,g=m,m=p,p=g}a.isConstraint(u,d)||e(o[u],o[d],o[m],o[p])<0&&h.push(u,d)}}function s(o,a){for(var h=[],u=o.length,d=a.stars,m=0;m<u;++m)for(var p=d[m],g=1;g<p.length;g+=2){var x=p[g];if(!(x<m)&&!a.isConstraint(m,x)){for(var T=p[g-1],_=-1,y=1;y<p.length;y+=2)if(p[y-1]===x){_=p[y];break}_<0||e(o[m],o[x],o[T],o[_])<0&&h.push(m,x)}}for(;h.length>0;){for(var x=h.pop(),m=h.pop(),T=-1,_=-1,p=d[m],S=1;S<p.length;S+=2){var f=p[S-1],c=p[S];f===x?_=c:c===x&&(T=f)}T<0||_<0||e(o[m],o[x],o[T],o[_])>=0||(a.flip(m,x),r(o,a,h,T,m,_),r(o,a,h,m,_,T),r(o,a,h,_,x,T),r(o,a,h,x,T,_))}}}}),wS=Sn({"node_modules/cdt2d/lib/filter.js"(i,t){"use strict";var e=cl();t.exports=h;function n(u,d,m,p,g,x,T){this.cells=u,this.neighbor=d,this.flags=p,this.constraint=m,this.active=g,this.next=x,this.boundary=T}var r=n.prototype;function s(u,d){return u[0]-d[0]||u[1]-d[1]||u[2]-d[2]}r.locate=(function(){var u=[0,0,0];return function(d,m,p){var g=d,x=m,T=p;return m<p?m<d&&(g=m,x=p,T=d):p<d&&(g=p,x=d,T=m),g<0?-1:(u[0]=g,u[1]=x,u[2]=T,e.eq(this.cells,u,s))}})();function o(u,d){for(var m=u.cells(),p=m.length,g=0;g<p;++g){var x=m[g],T=x[0],_=x[1],y=x[2];_<y?_<T&&(x[0]=_,x[1]=y,x[2]=T):y<T&&(x[0]=y,x[1]=T,x[2]=_)}m.sort(s);for(var S=new Array(p),g=0;g<S.length;++g)S[g]=0;var f=[],c=[],v=new Array(3*p),l=new Array(3*p),M=null;d&&(M=[]);for(var b=new n(m,v,l,S,f,c,M),g=0;g<p;++g)for(var x=m[g],A=0;A<3;++A){var T=x[A],_=x[(A+1)%3],w=v[3*g+A]=b.locate(_,T,u.opposite(_,T)),E=l[3*g+A]=u.isConstraint(T,_);w<0&&(E?c.push(g):(f.push(g),S[g]=1),d&&M.push([_,T,-1]))}return b}function a(u,d,m){for(var p=0,g=0;g<u.length;++g)d[g]===m&&(u[p++]=u[g]);return u.length=p,u}function h(u,d,m){var p=o(u,m);if(d===0)return m?p.cells.concat(p.boundary):p.cells;for(var g=1,x=p.active,T=p.next,_=p.flags,y=p.cells,S=p.constraint,f=p.neighbor;x.length>0||T.length>0;){for(;x.length>0;){var c=x.pop();if(_[c]!==-g){_[c]=g;for(var v=y[c],l=0;l<3;++l){var M=f[3*c+l];M>=0&&_[M]===0&&(S[3*c+l]?T.push(M):(x.push(M),_[M]=g))}}}var b=T;T=x,x=b,T.length=0,g=-g}var A=a(y,_,d);return m?A.concat(p.boundary):A}}}),AS=Sn({"node_modules/cdt2d/cdt2d.js"(i,t){var e=SS(),n=MS(),r=TS(),s=wS();t.exports=d;function o(m){return[Math.min(m[0],m[1]),Math.max(m[0],m[1])]}function a(m,p){return m[0]-p[0]||m[1]-p[1]}function h(m){return m.map(o).sort(a)}function u(m,p,g){return p in m?m[p]:g}function d(m,p,g){Array.isArray(p)?(g=g||{},p=p||[]):(g=p||{},p=[]);var x=!!u(g,"delaunay",!0),T=!!u(g,"interior",!0),_=!!u(g,"exterior",!0),y=!!u(g,"infinity",!1);if(!T&&!_||m.length===0)return[];var S=e(m,p);if(x||T!==_||y){for(var f=n(m.length,h(p)),c=0;c<S.length;++c){var v=S[c];f.addTriangle(v[0],v[1],v[2])}return x&&r(m,f),_?T?y?s(f,0,y):f.cells():s(f,1,y):s(f,-1)}else return S}}}),sm=AS();var Mn=class{constructor(t){this.createFn=t,this._pool=[],this._index=0}getInstance(){return this._index>=this._pool.length&&this._pool.push(this.createFn()),this._pool[this._index++]}clear(){this._index=0}reset(){this._pool.length=0,this._index=0}};var om=1e-16,ES=1e-16,lr=new N,am=new N,cm=new Mn(()=>({param:0,index:0})),RS=new Mn(()=>new N);function CS(i,t,e,n){cm.clear(),t.length=0,e.length=0;for(let u=0,d=i.length;u<d;u++){let m=i[u];h(m.start),h(m.end)}for(let u=0,d=i.length;u<d;u++){let m=i[u];for(let p=u+1;p<d;p++){let g=i[p];m.distanceSqToLine3(g,lr,am)<om*n&&h(am)}}let r=[];for(let u=0,d=i.length;u<d;u++){r.length=0;let m=i[u];for(let p=0,g=t.length;p<g;p++){let x=t[p],T=m.closestPointToPointParameter(x,!0);if(m.at(T,lr),x.distanceToSquared(lr)<om*n){let _=cm.getInstance();_.param=T,_.index=p,r.push(_)}}r.sort(a);for(let p=0,g=r.length-1;p<g;p++){let x=r[p].index,T=r[p+1].index;x!==T&&e.push([x,T])}}let s=new Set,o=0;for(let u=0,d=e.length;u<d;u++){let m=e[u],p=Math.min(m[0],m[1]),g=Math.max(m[0],m[1]),x=p+","+g;s.has(x)||(s.add(x),e[o++]=m)}e.length=o;function a(u,d){return u.param-d.param}function h(u){for(let d=0;d<t.length;d++){let m=t[d];if(u===m||u.distanceToSquared(m)<ES*n)return d}return t.push(RS.getInstance().copy(u)),t.length-1}}var Po=class{constructor(){this.trianglePool=new Mn(()=>new Ie),this.linePool=new Mn(()=>new ye),this.triangles=[],this.triangleIndices=[],this.constrainedEdges=[],this.triangleConnectivity=[],this.normal=new N,this.projOrigin=new N,this.projU=new N,this.projV=new N,this.baseTri=new Ie,this.baseIndices=new Array(3)}initialize(t,e=null,n=null,r=null){this.reset();let{normal:s,baseTri:o,projU:a,projV:h,projOrigin:u,constrainedEdges:d,linePool:m,baseIndices:p}=this;t.getNormal(s),o.copy(t),o.update(),p[0]=e,p[1]=n,p[2]=r,d.length=0;let g=m.getInstance();g.start.copy(o.a),g.end.copy(o.b);let x=m.getInstance();x.start.copy(o.b),x.end.copy(o.c);let T=m.getInstance();T.start.copy(o.c),T.end.copy(o.a),d.push(g,x,T),u.copy(o.a),a.subVectors(o.b,o.a).normalize(),h.crossVectors(s,a).normalize()}addConstraintEdge(t){let{constrainedEdges:e,linePool:n}=this,r=n.getInstance().copy(t);e.push(r)}_to2D(t,e){let{projOrigin:n,projU:r,projV:s}=this;return lr.subVectors(t,n),e.set(lr.dot(r),lr.dot(s),0)}_from2D(t,e,n){let{projOrigin:r,projU:s,projV:o}=this;return n.copy(r).addScaledVector(s,t).addScaledVector(o,e),n}triangulate(){let{triangles:t,trianglePool:e,triangleConnectivity:n,triangleIndices:r,linePool:s,baseTri:o,constrainedEdges:a,baseIndices:h}=this;t.length=0,e.clear();let u=[];for(let y=0,S=a.length;y<S;y++){let f=a[y],c=s.getInstance();this._to2D(f.start,c.start),this._to2D(f.end,c.end),u.push(c)}let d=0;for(let y=0;y<3;y++){let S=this._to2D(o.points[y],lr);d=Math.max(d,Math.abs(S.x),Math.abs(S.y))}let m=[],p=[];CS(u,m,p,d);let g=[];for(let y=0,S=m.length;y<S;y++){let f=m[y];g.push([f.x,f.y])}let x=sm(g,p,{exterior:!1}),T=new Map;for(let y=0,S=p.length;y<S;y++){let f=p[y];T.set(`${f[0]}_${f[1]}`,-1),T.set(`${f[1]}_${f[0]}`,-1)}let _=`${h[0]}_${h[1]}_${h[2]}_`;for(let y=0,S=x.length;y<S;y++){let f=x[y],[c,v,l]=f,M=e.getInstance();this._from2D(g[c][0],g[c][1],M.a),this._from2D(g[v][0],g[v][1],M.b),this._from2D(g[l][0],g[l][1],M.c),t.push(M);let b=[];n.push(b);let A=[];r.push(A);for(let w=0;w<3;w++){let E=f[w];A.push(E<3?h[E]:_+E);let R=f[(w+1)%3],C=`${E}_${R}`;if(T.has(C)){let L=T.get(C);L!==-1&&(b.push(L),n[L].push(y))}else{let L=`${R}_${E}`;T.set(L,y)}}}}reset(){this.trianglePool.clear(),this.linePool.clear(),this.triangles.length=0,this.triangleIndices.length=0,this.triangleConnectivity.length=0,this.constrainedEdges.length=0}};var PS=1e-14,Cu=new N,lm=new N,hm=new N;function Wn(i,t=PS){Cu.subVectors(i.b,i.a),lm.subVectors(i.c,i.a),hm.subVectors(i.b,i.c);let e=Cu.angleTo(lm),n=Cu.angleTo(hm),r=Math.PI-e-n;return Math.abs(e)<t||Math.abs(n)<t||Math.abs(r)<t||i.a.distanceToSquared(i.b)<t||i.a.distanceToSquared(i.c)<t||i.b.distanceToSquared(i.c)<t}var Pu=1e-10,Io=1e-10,yi=new ye,Ue=new ye,vi=new N,um=new N,fm=new N,ll=new De,Iu=new Ie,Lo=class{constructor(){this.trianglePool=new Mn(()=>new Me),this.triangles=[],this.normal=new N}initialize(t){this.reset();let{triangles:e,trianglePool:n,normal:r}=this;if(Array.isArray(t))for(let s=0,o=t.length;s<o;s++){let a=t[s];if(s===0)a.getNormal(r);else if(Math.abs(1-a.getNormal(vi).dot(r))>Pu)throw new Error("Triangle Splitter: Cannot initialize with triangles that have different normals.");let h=n.getInstance();h.copy(a),e.push(h)}else{t.getNormal(r);let s=n.getInstance();s.copy(t),e.push(s)}}splitByTriangle(t,e){let{triangles:n}=this;if(e){for(let s=0,o=n.length;s<o;s++){let a=n[s];a.coplanarCount=0}let r=[t.a,t.b,t.c];for(let s=0;s<3;s++){let o=(s+1)%3,a=r[s],h=r[o];t.getNormal(um).normalize(),vi.subVectors(h,a).normalize(),fm.crossVectors(um,vi),ll.setFromNormalAndCoplanarPoint(fm,a),this.splitByPlane(ll,t)}}else t.getPlane(ll),this.splitByPlane(ll,t)}splitByPlane(t,e){let{triangles:n,trianglePool:r}=this;Iu.copy(e),Iu.needsUpdate=!0;for(let s=0,o=n.length;s<o;s++){let a=n[s];if(!Iu.intersectsTriangle(a,yi,!0))continue;let{a:h,b:u,c:d}=a,m=0,p=-1,g=!1,x=[],T=[],_=[h,u,d];for(let y=0;y<3;y++){let S=(y+1)%3;yi.start.copy(_[y]),yi.end.copy(_[S]);let f=t.distanceToPoint(yi.start),c=t.distanceToPoint(yi.end);if(Math.abs(f)<Io&&Math.abs(c)<Io){g=!0;break}if(f>0?x.push(y):T.push(y),Math.abs(f)<Io)continue;let v=!!t.intersectLine(yi,vi);!v&&Math.abs(c)<Io&&(vi.copy(yi.end),v=!0),v&&!(vi.distanceTo(yi.start)<Pu)&&(vi.distanceTo(yi.end)<Pu&&(p=y),m===0?Ue.start.copy(vi):Ue.end.copy(vi),m++)}if(!g&&m===2&&Ue.distance()>Io)if(p!==-1){p=(p+1)%3;let y=0;y===p&&(y=(y+1)%3);let S=y+1;S===p&&(S=(S+1)%3);let f=r.getInstance();f.a.copy(_[S]),f.b.copy(Ue.end),f.c.copy(Ue.start),Wn(f)||n.push(f),a.a.copy(_[y]),a.b.copy(Ue.start),a.c.copy(Ue.end),Wn(a)&&(n.splice(s,1),s--,o--)}else{let y=x.length>=2?T[0]:x[0];if(y===0){let l=Ue.start;Ue.start=Ue.end,Ue.end=l}let S=(y+1)%3,f=(y+2)%3,c=r.getInstance(),v=r.getInstance();_[S].distanceToSquared(Ue.start)<_[f].distanceToSquared(Ue.end)?(c.a.copy(_[S]),c.b.copy(Ue.start),c.c.copy(Ue.end),v.a.copy(_[S]),v.b.copy(_[f]),v.c.copy(Ue.start)):(c.a.copy(_[f]),c.b.copy(Ue.start),c.c.copy(Ue.end),v.a.copy(_[S]),v.b.copy(_[f]),v.c.copy(Ue.end)),a.a.copy(_[y]),a.b.copy(Ue.end),a.c.copy(Ue.start),Wn(c)||n.push(c),Wn(v)||n.push(v),Wn(a)&&(n.splice(s,1),s--,o--)}else m===3&&console.warn("TriangleClipper: Coplanar clip not handled")}}reset(){this.triangles.length=0,this.trianglePool.clear()}};var Do=class{constructor(){this.coplanarSet=new Map,this.intersectionSet=new Map,this.edgeSet=new Map,this.ids=[]}add(t,e,n=!1){let{intersectionSet:r,coplanarSet:s,ids:o}=this;r.has(t)||(r.set(t,[]),o.push(t)),r.get(t).push(e),n&&(s.has(t)||s.set(t,new Set),s.get(t).add(e))}addIntersectionEdge(t,e){let{edgeSet:n}=this;n.has(t)||n.set(t,new Set),n.get(t).add(e)}getIntersectionEdges(t){return this.edgeSet.get(t)||null}};var Lu=1e-10,IS=1e-15,LS=1e-10,DS=1e-10,dm=new ye,fs=new ye,pm=new N,mm=new N,gm=new N,Du=new De,ds=new N,hl=new N;function xm(i,t){i.getNormal(ds),t.getNormal(hl);let e=ds.dot(hl);if(Math.abs(1-Math.abs(e))>=LS)return!1;let n=ds.dot(i.a),r=ds.dot(t.a);return Math.abs(n-r)<DS}function _m(i,t,e,n){let r=0,s=1;i.delta(pm);let o=[t.a,t.b,t.c];for(let a=0;a<3;a++){let h=o[a],u=o[(a+1)%3];mm.subVectors(u,h),gm.crossVectors(e,mm),Du.setFromNormalAndCoplanarPoint(gm,h);let d=Du.distanceToPoint(i.start),m=Du.normal.dot(pm);if(Math.abs(m)<IS){if(d<-Lu)return null;continue}let p=-d/m;if(m>0?r=Math.max(r,p):s=Math.min(s,p),r>s+Lu)return null}return s-r<Lu?null:(i.at(r,n.start),i.at(s,n.end),n)}function Nu(i,t,e){let n=0;i.getNormal(ds),t.getNormal(hl);let r=[t.a,t.b,t.c];for(let o=0;o<3;o++){fs.start.copy(r[o]),fs.end.copy(r[(o+1)%3]);let a=_m(fs,i,ds,dm);a!==null&&(n>=e.length&&e.push(new ye),e[n].copy(a),n++)}let s=[i.a,i.b,i.c];for(let o=0;o<3;o++){fs.start.copy(s[o]),fs.end.copy(s[(o+1)%3]);let a=_m(fs,t,hl,dm);a!==null&&(n>=e.length&&e.push(new ye),e[n].copy(a),n++)}return n}var ps=new An,ym=new Bt,ul=new ye,Uu=[],fl=new Mn(()=>new ye),ms=-1,gs=1,No=-2,Uo=2,_s=0,hr=1,pl=2,dl=null;function Ou(i){dl=i}function Bu(i,t,e=null){i.getMidpoint(ps.origin),i.getNormal(ps.direction),e&&(ps.origin.applyMatrix4(e),ps.direction.transformDirection(e));let n=t.raycastFirst(ps,ln);return!!(n&&ps.direction.dot(n.face.normal)>0)?ms:gs}function vm(i,t){let e=new Do,n=new Do;return fl.clear(),ym.copy(i.matrixWorld).invert().multiply(t.matrixWorld),i.geometry.boundsTree.bvhcast(t.geometry.boundsTree,ym,{intersectsTriangles(r,s,o,a){if(!Wn(r)&&!Wn(s)){let u=(xm(r,s)?Nu(r,s,Uu):0)>2;if(u||r.intersectsTriangle(s,ul,!0)){let m=i.geometry.boundsTree.resolveTriangleIndex(o),p=t.geometry.boundsTree.resolveTriangleIndex(a);if(e.add(m,p,u),n.add(p,m,u),u){let g=Nu(r,s,Uu);for(let x=0;x<g;x++){let T=fl.getInstance().copy(Uu[x]);e.addIntersectionEdge(m,T),n.addIntersectionEdge(p,T)}}else{let g=fl.getInstance().copy(ul),x=fl.getInstance().copy(ul);e.addIntersectionEdge(m,g),n.addIntersectionEdge(p,x)}dl&&(dl.addEdge(ul),dl.addIntersectingTriangles(o,r,a,s))}}return!1}}),{aIntersections:e,bIntersections:n}}function zu(i,t,e=!1){switch(i){case 0:if(t===gs||t===Uo&&!e)return hr;break;case 1:if(e){if(t===ms)return _s}else if(t===gs||t===No)return hr;break;case 2:if(e){if(t===gs||t===No)return hr}else if(t===ms)return _s;break;case 4:if(t===ms)return _s;if(t===gs)return hr;break;case 3:if(t===ms||t===Uo&&!e)return hr;break;case 5:if(!e&&(t===gs||t===No))return hr;break;case 6:if(!e&&(t===ms||t===Uo))return hr;break;default:throw new Error(`Unrecognized CSG operation enum "${i}".`)}return pl}var ku=class{constructor(t){this.triangle=new Me().copy(t),this.intersects={}}addTriangle(t,e){this.intersects[t]=new Me().copy(e)}getIntersectArray(){let t=[],{intersects:e}=this;for(let n in e)t.push(e[n]);return t}},ml=class{constructor(){this.data={}}addTriangleIntersection(t,e,n,r){let{data:s}=this;s[t]||(s[t]=new ku(e)),s[t].addTriangle(n,r)}getTrianglesAsArray(t=null){let{data:e}=this,n=[];if(t!==null)t in e&&n.push(e[t].triangle);else for(let r in e)n.push(e[r].triangle);return n}getTriangleIndices(){return Object.keys(this.data).map(t=>parseInt(t))}getIntersectionIndices(t){let{data:e}=this;return e[t]?Object.keys(e[t].intersects).map(n=>parseInt(n)):[]}getIntersectionsAsArray(t=null,e=null){let{data:n}=this,r=new Set,s=[],o=a=>{if(n[a])if(e!==null)n[a].intersects[e]&&s.push(n[a].intersects[e]);else{let h=n[a].intersects;for(let u in h)r.has(u)||(r.add(u),s.push(h[u]))}};if(t!==null)o(t);else for(let a in n)o(a);return s}reset(){this.data={}}},gl=class{constructor(){this.enabled=!1,this.triangleIntersectsA=new ml,this.triangleIntersectsB=new ml,this.intersectionEdges=[]}addIntersectingTriangles(t,e,n,r){let{triangleIntersectsA:s,triangleIntersectsB:o}=this;s.addTriangleIntersection(t,e,n,r),o.addTriangleIntersection(n,r,t,e)}addEdge(t){this.intersectionEdges.push(t.clone())}reset(){this.triangleIntersectsA.reset(),this.triangleIntersectsB.reset(),this.intersectionEdges=[]}init(){this.enabled&&(this.reset(),Ou(this))}complete(){this.enabled&&Ou(null)}};var bn=new Bt,ur=new Bt,un=new Bt,Gi=new Ht,Xn=new Me,fr=new Me,qn=new Me,Vi=new Me,dr=[],ri=[],_l=new Set,Sm=new N,Mm=new N,bm=new Mn(()=>new Me),Tm=new N,xl=[];function Em(i,t,e,n,r,s={}){let{useGroups:o=!0}=s,{aIntersections:a,bIntersections:h}=vm(i,t),u=[],d=null,m;return m=o?0:-1,Am(i,t,a,e,!1,r,m),wm(i,t,a,e,!1,n,r,m),e.findIndex(g=>g!==6&&g!==5)!==-1&&(r.forEach(g=>g.clearIndexMap()),m=o?i.geometry.groups.length||1:-1,Am(t,i,h,e,!0,r,m),wm(t,i,h,e,!0,n,r,m)),r.forEach(g=>g.clearIndexMap()),dr.length=0,{groups:u,materials:d}}function wm(i,t,e,n,r,s,o,a=0){bn.copy(t.matrixWorld).invert().multiply(i.matrixWorld),ur.copy(bn).invert(),r?un.copy(bn):un.identity();let h=un.determinant()<0;Gi.getNormalMatrix(un).multiplyScalar(h?-1:1);let u=i.geometry.groupIndices,d=i.geometry.index,m=i.geometry.attributes.position,p=t.geometry.boundsTree,g=t.geometry.index,x=t.geometry.attributes.position,T=e.ids;for(let _=0,y=T.length;_<y;_++){let S=T[_],f=a===-1?0:u[S]+a,c=3*S,v=c+0,l=c+1,M=c+2;d&&(v=d.getX(v),l=d.getX(l),M=d.getX(M)),Xn.a.fromBufferAttribute(m,v),Xn.b.fromBufferAttribute(m,l),Xn.c.fromBufferAttribute(m,M),r&&(Xn.a.applyMatrix4(bn),Xn.b.applyMatrix4(bn),Xn.c.applyMatrix4(bn)),s.reset(),s.initialize(Xn,v,l,M),xl.length=0,bm.clear(),Xn.getNormal(Mm);let b=e.coplanarSet.get(S);if(b)for(let R of b){let C=3*R,L=C+0,U=C+1,B=C+2;g&&(L=g.getX(L),U=g.getX(U),B=g.getX(B));let O=bm.getInstance();O.a.fromBufferAttribute(x,L),O.b.fromBufferAttribute(x,U),O.c.fromBufferAttribute(x,B),r||(O.a.applyMatrix4(ur),O.b.applyMatrix4(ur),O.c.applyMatrix4(ur)),xl.push(O)}if(s.addConstraintEdge){let R=e.getIntersectionEdges(S);if(R)for(let C of R)s.addConstraintEdge(C);s.triangulate()}else{let C=e.intersectionSet.get(S);for(let L=0,U=C.length;L<U;L++){let B=C[L],O=b&&b.has(B),H=3*B,k=H+0,Z=H+1,Y=H+2;g&&(k=g.getX(k),Z=g.getX(Z),Y=g.getX(Y)),fr.a.fromBufferAttribute(x,k),fr.b.fromBufferAttribute(x,Z),fr.c.fromBufferAttribute(x,Y),r||(fr.a.applyMatrix4(ur),fr.b.applyMatrix4(ur),fr.c.applyMatrix4(ur)),s.splitByTriangle(fr,O)}}let{triangles:A,triangleIndices:w=[],triangleConnectivity:E=[]}=s;for(let R=0,C=o.length;R<C;R++)o[R].initInterpolatedAttributeData(i.geometry,un,Gi,v,l,M);_l.clear();for(let R=0,C=A.length;R<C;R++){if(_l.has(R))continue;let L=A[R],U=r?null:bn,B=null;L.getMidpoint(Sm);for(let O=0,H=xl.length;O<H;O++){let k=xl[O];if(k.containsPoint(Sm)){k.getNormal(Tm),B=Mm.dot(Tm)>0?Uo:No;break}}B===null&&(B=Bu(L,p,U)),dr.length=0,ri.length=0;for(let O=0,H=n.length;O<H;O++){let k=zu(n[O],B,r);k!==pl&&(dr.push(k),ri.push(o[O]))}if(ri.length!==0){let O=[R];for(;O.length>0;){let H=O.pop();if(_l.has(H))continue;_l.add(H);let k=w[H],Z=null,Y=null,nt=null;k&&(Z=k[0],Y=k[1],nt=k[2]);let ht=A[H];Xn.getBarycoord(ht.a,Vi.a),Xn.getBarycoord(ht.b,Vi.b),Xn.getBarycoord(ht.c,Vi.c);for(let G=0,Q=ri.length;G<Q;G++){let ct=ri[G],it=dr[G]===_s,rt=h!==it;ct.appendInterpolatedAttributeData(f,Vi.a,Z,rt),rt?(ct.appendInterpolatedAttributeData(f,Vi.c,nt,rt),ct.appendInterpolatedAttributeData(f,Vi.b,Y,rt)):(ct.appendInterpolatedAttributeData(f,Vi.b,Y,rt),ct.appendInterpolatedAttributeData(f,Vi.c,nt,rt))}}}}}return T.length}function Am(i,t,e,n,r,s,o=0){bn.copy(t.matrixWorld).invert().multiply(i.matrixWorld),r?un.copy(bn):un.identity();let a=un.determinant()<0;Gi.getNormalMatrix(un).multiplyScalar(a?-1:1);let h=t.geometry.boundsTree,u=i.geometry.groupIndices,d=i.geometry.index,p=i.geometry.attributes.position,g=[],x=i.geometry.halfEdges,T=new Set(e.ids),_=us(i.geometry);for(let y=0;y<_&&T.size!==_;y++){if(T.has(y))continue;T.add(y),g.push(y);let S=3*y,f=S+0,c=S+1,v=S+2;d&&(f=d.getX(f),c=d.getX(c),v=d.getX(v)),qn.a.fromBufferAttribute(p,f),qn.b.fromBufferAttribute(p,c),qn.c.fromBufferAttribute(p,v),r&&(qn.a.applyMatrix4(bn),qn.b.applyMatrix4(bn),qn.c.applyMatrix4(bn));let l=Bu(qn,h,r?null:bn);dr.length=0,ri.length=0;for(let M=0,b=n.length;M<b;M++){let A=zu(n[M],l,r);A!==pl&&(dr.push(A),ri.push(s[M]))}for(;g.length>0;){let M=g.pop();for(let b=0;b<3;b++){let A=x.getSiblingTriangleIndex(M,b);A!==-1&&!T.has(A)&&(g.push(A),T.add(A))}if(ri.length!==0){let b=3*M,A=b+0,w=b+1,E=b+2;d&&(A=d.getX(A),w=d.getX(w),E=d.getX(E));let R=o===-1?0:u[M]+o;if(qn.a.fromBufferAttribute(p,A),qn.b.fromBufferAttribute(p,w),qn.c.fromBufferAttribute(p,E),!Wn(qn))for(let C=0,L=ri.length;C<L;C++){let U=ri[C],H=dr[C]===_s!==a;U.appendIndexFromGeometry(i.geometry,un,Gi,R,A,H),H?(U.appendIndexFromGeometry(i.geometry,un,Gi,R,E,H),U.appendIndexFromGeometry(i.geometry,un,Gi,R,w,H)):(U.appendIndexFromGeometry(i.geometry,un,Gi,R,w,H),U.appendIndexFromGeometry(i.geometry,un,Gi,R,E,H))}}}}}function FS(i){return i=~~i,i+4-i%4}var yl=class{constructor(t,e=500){this.expansionFactor=1.5,this.type=t,this.length=0,this.array=null,this.setSize(e)}setType(t){if(t===this.type)return;if(this.length!==0)throw new Error("TypeBackedArray: Cannot change the type while there is used data in the buffer.");let e=this.array.buffer;this.array=new t(e),this.type=t}setSize(t){if(this.array&&t===this.array.length)return;let e=this.type,n=rl()?SharedArrayBuffer:ArrayBuffer,r=new e(new n(FS(t*e.BYTES_PER_ELEMENT)));this.array&&r.set(this.array,0),this.array=r}expand(){let{array:t,expansionFactor:e}=this;this.setSize(t.length*e)}push(...t){let{array:e,length:n}=this;n+t.length>e.length&&(this.expand(),e=this.array);for(let r=0,s=t.length;r<s;r++)e[n+r]=t[r];this.length+=t.length}clear(){this.length=0}};var fn=new N,Vu=new N,Gu=new N,Hu=new N,vl=new fe,OS=new fe,BS=new fe,zS=new fe;function kS(i,t,e,n,r,s=!1,o=!1){return r.set(0,0,0,0).addScaledVector(i,n.x).addScaledVector(t,n.y).addScaledVector(e,n.z),s&&r.normalize(),o&&r.multiplyScalar(-1),r}function Rm(i,t,e){switch(t){case 1:e.push(i.x);break;case 2:e.push(i.x,i.y);break;case 3:e.push(i.x,i.y,i.z);break;case 4:e.push(i.x,i.y,i.z,i.w);break}}var Fo=class extends yl{get count(){return this.length/this.itemSize}constructor(...t){super(...t),this.itemSize=1,this.normalized=!1}},Sl=class{constructor(){this.attributeData={},this.groupIndices=[],this.forwardIndexMap=new Map,this.invertedIndexMap=new Map,this.interpolatedFields={}}initFromGeometry(t,e){this.clear();let{attributeData:n}=this,r=t.attributes;for(let s=0,o=e.length;s<o;s++){let a=e[s],h=r[a],u=h.array.constructor;n[a]||(n[a]=new Fo(u)),n[a].setType(u),n[a].itemSize=h.itemSize,n[a].normalized=h.normalized}for(let s in n.attributes)e.includes(s)||n.delete(s)}initInterpolatedAttributeData(t,e,n,r,s,o){let{attributeData:a,interpolatedFields:h}=this,{attributes:u}=t;for(let d in a){let m=u[d];if(!m)throw new Error(`CSG Operations: Attribute ${d} not available on geometry.`);let p,g,x;if(d==="position"?(p=Vu.fromBufferAttribute(m,r).applyMatrix4(e),g=Gu.fromBufferAttribute(m,s).applyMatrix4(e),x=Hu.fromBufferAttribute(m,o).applyMatrix4(e)):d==="normal"?(p=Vu.fromBufferAttribute(m,r).applyNormalMatrix(n),g=Gu.fromBufferAttribute(m,s).applyNormalMatrix(n),x=Hu.fromBufferAttribute(m,o).applyNormalMatrix(n)):d==="tangent"?(p=Vu.fromBufferAttribute(m,r).transformDirection(e),g=Gu.fromBufferAttribute(m,s).transformDirection(e),x=Hu.fromBufferAttribute(m,o).transformDirection(e)):(p=OS.fromBufferAttribute(m,r),g=BS.fromBufferAttribute(m,s),x=zS.fromBufferAttribute(m,o)),!h[d])h[d]=[p.clone(),g.clone(),x.clone()];else{let T=h[d];T[0].copy(p),T[1].copy(g),T[2].copy(x)}}}appendInterpolatedAttributeData(t,e,n=null,r=!1){let{groupIndices:s,attributeData:o,interpolatedFields:a,forwardIndexMap:h,invertedIndexMap:u}=this;for(;s.length<=t;)s.push(new Fo(Uint32Array));let d=r?u:h,m=s[t];if(n!==null&&d.has(n))m.push(d.get(n));else{d.set(n,o.position.count),m.push(o.position.count);for(let p in a){let g=o[p],x=p==="normal"||p==="tangent",T=r&&x,_=g.itemSize,[y,S,f]=a[p];kS(y,S,f,e,vl,x,T),Rm(vl,_,g)}}}appendIndexFromGeometry(t,e,n,r,s,o=!1){let{groupIndices:a,attributeData:h,forwardIndexMap:u,invertedIndexMap:d}=this;for(;a.length<=r;)a.push(new Fo(Uint32Array));let m=o?d:u,p=a[r];if(s!==null&&m.has(s))p.push(m.get(s));else{m.set(s,h.position.count),p.push(h.position.count);let{attributes:g}=t;for(let x in h){let T=h[x],_=g[x];if(!_)throw new Error(`CSG Operations: Attribute ${x} not available on geometry.`);let y=_.itemSize;x==="position"?(fn.fromBufferAttribute(_,s).applyMatrix4(e),T.push(fn.x,fn.y,fn.z)):x==="normal"?(fn.fromBufferAttribute(_,s).applyNormalMatrix(n),o&&fn.multiplyScalar(-1),T.push(fn.x,fn.y,fn.z)):x==="tangent"?(fn.fromBufferAttribute(_,s).transformDirection(e),o&&fn.multiplyScalar(-1),T.push(fn.x,fn.y,fn.z)):(vl.fromBufferAttribute(_,s),Rm(vl,y,T))}}}buildGeometry(t,e){let n=!1,{groupIndices:r,attributeData:s}=this,{attributes:o,index:a}=t;for(let d in s){let m=s[d],{type:p,itemSize:g,normalized:x,length:T,count:_}=m,y=m.array.buffer,S=o[d];(!S||S.count<_||S.array.type!==p)&&(S=new Xe(new p(T),g,x),t.setAttribute(d,S),n=!0),S.array.set(new p(y,0,T),0),S.needsUpdate=!0}let h=r.reduce((d,m)=>m.count+d,0);(!t.index||a.count<h||a.array.type!==Uint32Array)&&(t.setIndex(new Xe(new Uint32Array(h),1)),n=!0),t.clearGroups();let u=0;for(let d=0,m=Math.min(e.length,r.length);d<m;d++){let{index:p,materialIndex:g}=e[d],{count:x}=r[p],T=r[p].array.buffer;x!==0&&(t.index.array.set(new Uint32Array(T,0,x),u),t.addGroup(u,x,g),u+=x)}t.setDrawRange(0,u),t.boundsTree=null,t.boundingBox=null,t.boundingSphere=null,n&&t.dispose()}clearIndexMap(){this.forwardIndexMap.clear(),this.invertedIndexMap.clear()}clear(){let{groupIndices:t,attributeData:e}=this;this.interpolatedFields={};for(let n in e)e[n].clear();t.forEach(n=>{n.clear()}),this.clearIndexMap()}};function Cm(i,t){for(let e in i.attributes)t.includes(e)||(i.deleteAttribute(e),i.dispose());return i}function Pm(i,t){let e=[];for(let n=0,r=i.length;n<r;n++){let s=i[n],o=t[s.materialIndex];e.push({...s,materialIndex:t.indexOf(o)})}return e}function Im(i,t){let e=[],n=new Map;for(let r=0,s=i.length;r<s;r++){let o=i[r];n.has(o.materialIndex)||(n.set(o.materialIndex,e.length),e.push(t[o.materialIndex])),o.materialIndex=n.get(o.materialIndex)}return e}function Lm(i){for(let t=0;t<i.length-1;t++){let e=i[t],n=i[t+1];if(e.materialIndex===n.materialIndex){let r=e.start,s=n.start+n.count;n.start=r,n.count=s-r,i.splice(t,1),t--}}}function Wu(i,t){let e=t;return Array.isArray(t)||(e=[],i.forEach(n=>{e[n.materialIndex]=t})),e}var Ml=class{get useCDTClipping(){return this.triangleSplitter instanceof Po}set useCDTClipping(t){t!==this.useCDTClipping&&(this.triangleSplitter=t?new Po:new Lo)}constructor(){this.triangleSplitter=new Lo,this.geometryBuilders=[],this.attributes=["position","uv","normal"],this.useGroups=!0,this.consolidateGroups=!0,this.removeUnusedMaterials=!0,this.debug=new gl}getGroupRanges(t){return!this.useGroups||t.groups.length===0?[{start:0,count:1/0,materialIndex:0}]:t.groups.map(n=>({...n}))}evaluate(t,e,n,r=new xi){let s=!0;if(Array.isArray(n)||(n=[n]),Array.isArray(r)||(r=[r],s=!1),r.length!==n.length)throw new Error("Evaluator: operations and target array passed as different sizes.");t.prepareGeometry(),e.prepareGeometry();let{triangleSplitter:o,geometryBuilders:a,attributes:h,useGroups:u,consolidateGroups:d,removeUnusedMaterials:m,debug:p}=this;for(;a.length<r.length;)a.push(new Sl);r.forEach((f,c)=>{a[c].initFromGeometry(t.geometry,h),Cm(f.geometry,h)}),p.init(),Em(t,e,n,o,a,{useGroups:u}),p.complete();let g=this.getGroupRanges(t.geometry),x=Wu(g,t.material),T=this.getGroupRanges(e.geometry),_=Wu(T,e.material);T.forEach(f=>f.materialIndex+=x.length);let y=[...x,..._],S=[...g,...T].map((f,c)=>({...f,index:c}));return u?u&&d&&(S=Pm(S,y),S.sort((f,c)=>f.materialIndex-c.materialIndex)):S=[{start:0,count:1/0,index:0,materialIndex:0}],r.forEach((f,c)=>{let v=f.geometry;a[c].buildGeometry(v,S),t.matrixWorld.decompose(f.position,f.quaternion,f.scale),f.updateMatrix(),f.matrixWorld.copy(t.matrixWorld),u?(f.material=y,d&&Lm(v.groups),m&&(f.material=Im(v.groups,y))):f.material=y[0]}),s?r:r[0]}evaluateHierarchy(t,e=new xi){t.updateMatrixWorld(!0);let n=(s,o)=>{let a=s.children;for(let h=0,u=a.length;h<u;h++){let d=a[h];d.isOperationGroup?n(d,o):o(d)}},r=s=>{let o=s.children,a=!1;for(let u=0,d=o.length;u<d;u++){let m=o[u];a=r(m)||a}let h=s.isDirty();if(h&&s.markUpdated(),a&&!s.isOperationGroup){let u;return n(s,d=>{u?u=this.evaluate(u,d,d.operation):u=this.evaluate(s,d,d.operation)}),s._cachedGeometry=u.geometry,s._cachedMaterials=u.material,!0}else return a||h};return r(t),e.geometry=t._cachedGeometry,e.material=t._cachedMaterials,e}reset(){this.triangleSplitter.reset()}};var Dm={type:"change"},qu={type:"start"},Um={type:"end"},bl=new An,Nm=new De,GS=Math.cos(70*Dh.DEG2RAD),Ve=new N,dn=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xu=1e-6,Tl=class extends io{constructor(t,e=null){super(t,e),this.state=me.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Di.ROTATE,MIDDLE:Di.DOLLY,RIGHT:Di.PAN},this.touches={ONE:Ni.ROTATE,TWO:Ni.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new gn,this._lastTargetPosition=new N,this._quat=new gn().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Gr,this._sphericalDelta=new Gr,this._scale=1,this._panOffset=new N,this._rotateStart=new wt,this._rotateEnd=new wt,this._rotateDelta=new wt,this._panStart=new wt,this._panEnd=new wt,this._panDelta=new wt,this._dollyStart=new wt,this._dollyEnd=new wt,this._dollyDelta=new wt,this._dollyDirection=new N,this._mouse=new wt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=WS.bind(this),this._onPointerDown=HS.bind(this),this._onPointerUp=XS.bind(this),this._onContextMenu=jS.bind(this),this._onMouseWheel=ZS.bind(this),this._onKeyDown=$S.bind(this),this._onTouchStart=JS.bind(this),this._onTouchMove=KS.bind(this),this._onMouseDown=qS.bind(this),this._onMouseMove=YS.bind(this),this._interceptControlDown=QS.bind(this),this._interceptControlUp=tM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=me.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Dm),this.update(),this.state=me.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ve.copy(e).sub(this.target),Ve.applyQuaternion(this._quat),this._spherical.setFromVector3(Ve),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=dn:n>Math.PI&&(n-=dn),r<-Math.PI?r+=dn:r>Math.PI&&(r-=dn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Ve.setFromSpherical(this._spherical),Ve.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ve),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ve.length();o=this._clampDistance(a*this._scale);let h=a-o;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),s=!!h}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=h!==this.object.zoom;let u=new N(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(a),this.object.updateMatrixWorld(),o=Ve.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(bl.origin.copy(this.object.position),bl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bl.direction))<GS?this.object.lookAt(this.target):(Nm.setFromNormalAndCoplanarPoint(this.object.up,this.target),bl.intersectPlane(Nm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Xu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xu||this._lastTargetPosition.distanceToSquared(this.target)>Xu?(this.dispatchEvent(Dm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?dn/60*this.autoRotateSpeed*t:dn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ve.setFromMatrixColumn(e,0),Ve.multiplyScalar(-t),this._panOffset.add(Ve)}_panUp(t,e){this.screenSpacePanning===!0?Ve.setFromMatrixColumn(e,1):(Ve.setFromMatrixColumn(e,0),Ve.crossVectors(this.object.up,Ve)),Ve.multiplyScalar(t),this._panOffset.add(Ve)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Ve.copy(r).sub(this.target);let s=Ve.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,o=n.width,a=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new wt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function HS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function WS(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function XS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Um),this.state=me.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function qS(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Di.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=me.DOLLY;break;case Di.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}break;case Di.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(qu)}function YS(i){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ZS(i){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(i.preventDefault(),this.dispatchEvent(qu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Um))}function $S(i){this.enabled!==!1&&this._handleKeyDown(i)}function JS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ni.ROTATE:if(this.enableRotate===!1){this.state=me.NONE;break}this._handleTouchStartRotate(i),this.state=me.TOUCH_ROTATE;break;case Ni.PAN:if(this.enablePan===!1){this.state=me.NONE;break}this._handleTouchStartPan(i),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case Ni.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=me.TOUCH_DOLLY_PAN;break;case Ni.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(qu)}function KS(i){switch(this._trackPointer(i),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=me.NONE}}function jS(i){this.enabled!==!1&&i.preventDefault()}function QS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function tM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var wl=class extends Ki{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Kn;t.deleteAttribute("uv");let e=new tr({side:Be}),n=new tr,r=new to(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Re(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new zs(t,n,6),a=new Ze;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let h=new Re(t,xs(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let u=new Re(t,xs(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let d=new Re(t,xs(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let m=new Re(t,xs(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let p=new Re(t,xs(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let g=new Re(t,xs(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function xs(i){return new $s({color:0,emissive:16777215,emissiveIntensity:i})}function eM(i){let n=document.createElement("canvas");n.width=2048,n.height=512;let r=document.createElement("canvas");r.width=2048,r.height=512;let s=n.getContext("2d"),o=r.getContext("2d"),a=new qt(i),h=11,u=()=>(h=h*16807%2147483647)/2147483647;o.fillStyle="#808080",o.fillRect(0,0,2048,512);let d=4,m=512/d;for(let x=0;x<d;x++){let T=x*m,_=a.clone().offsetHSL((u()-.5)*.016,(u()-.5)*.08+.03,(u()-.5)*.09-.02);s.fillStyle="#"+_.getHexString(),s.fillRect(0,T,2048,m);for(let S=0;S<7;S++){let f=T+u()*m,c=8+u()*30,v=s.createLinearGradient(0,f,0,f+c),l=.04+u()*.07;v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(.5,u()<.55?`rgba(110,62,22,${l})`:`rgba(255,244,222,${l})`),v.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=v,s.fillRect(0,f,2048,c)}let y=10+Math.floor(u()*10);for(let S=0;S<y;S++){let f=T+2+u()*(m-4),c=.8+u()*4,v=.001+u()*.004,l=u()*6,M=u()<.18,b=u()*2048,A=120+u()*300,w=6+u()*14,E=.035+u()*.09,R=.8+u()*2.2,C=L=>{L.beginPath();for(let U=0;U<=2048;U+=6){let B=f+Math.sin(U*v+l)*c+Math.sin(U*v*3.7+l*2)*c*.2;if(M){let O=(U-b)/A;B-=Math.exp(-O*O*4)*w}B=Math.max(T+1,Math.min(T+m-1,B)),U?L.lineTo(U,B):L.moveTo(U,B)}};s.strokeStyle=`rgba(${86+u()*40},${48+u()*25},${18+u()*15},${E})`,s.lineWidth=R,C(s),s.stroke(),o.strokeStyle=`rgba(0,0,0,${E*.9})`,o.lineWidth=R*1.4,C(o),o.stroke()}for(let S=0;S<1400;S++){let f=u()*2048,c=T+u()*m,v=2+u()*7;s.fillStyle=`rgba(120,62,30,${.05+u()*.12})`,s.fillRect(f,c,v*.6,1.4),o.fillStyle="rgba(0,0,0,0.25)",o.fillRect(f,c,v,1)}s.fillStyle="rgba(60,36,16,0.22)",s.fillRect(0,T,2048,1.2),o.fillStyle="rgba(0,0,0,0.5)",o.fillRect(0,T,2048,1.5)}let p=(x,T)=>{let _=new Vs(x);return _.wrapS=_.wrapT=Lr,_.repeat.set(1/700,1/175),_.colorSpace=T?sn:kn,_.anisotropy=8,_},g=p(n,!0);return g.relief=p(r,!1),g}function nM(i,t,e,n,r,s,o){let a=r+s,h=i-s,u=t-s,d=e+s,m=n+s,p=[],g=[[d-a,u+a,-Math.PI/2],[d-a,m-a,0],[h+a,m-a,Math.PI/2],[h+a,u+a,Math.PI]];for(let[x,T,_]of g)for(let y=0;y<=o;y++){let S=_+y/o*Math.PI/2;p.push([x+Math.cos(S)*a,T+Math.sin(S)*a])}return p}function iM(i,t,e,n,r,s,o,a,h=0){let m=[];m.push([s,0],[o-a,0]);for(let S=1;S<=7;S++){let f=S/7*Math.PI/2;m.push([o-a+Math.sin(f)*a,a-Math.cos(f)*a])}m.push([o+4,a]);let p=(S,f)=>{let c=t+Math.max(0,o-S)*h,v=Math.max(.3,Math.min(r,(n-c)/2-.01));return nM(i,c,e,n,v,f,6)},g=[],x=[],T=28;m.forEach(([S,f])=>p(S,f).forEach(([c,v])=>g.push(c,v,S)));for(let S=0;S<m.length-1;S++)for(let f=0;f<T;f++){let c=S*T+f,v=S*T+(f+1)%T,l=(S+1)*T+(f+1)%T,M=(S+1)*T+f;x.push(c,v,l,c,l,M)}let _=(S,f)=>{let c=g.length/3,v=p(m[S][0],m[S][1]);v.forEach(([l,M])=>g.push(l,M,m[S][0])),zr.triangulateShape(v.map(([l,M])=>new wt(l,M)),[]).forEach(([l,M,b])=>{(v[M][0]-v[l][0])*(v[b][1]-v[l][1])-(v[M][1]-v[l][1])*(v[b][0]-v[l][0])>0===f?x.push(c+l,c+M,c+b):x.push(c+l,c+b,c+M)})};_(0,!1),_(m.length-1,!0);let y=new Un;return y.setAttribute("position",new qe(g,3)),y.setIndex(x),y.computeVertexNormals(),y}function rM(i,t,e,n,r){let s,o=!r;if(r){let g=r.tiefe*r.tan;s=[[e+5,t-g],[e+5,t+5],[e-r.tiefe,t+5],[e-r.tiefe,t],[e,t-g]]}else{let g=[[e+5,t-n],[e+5,t+5],[e-n,t+5]],x=[];for(let T=0;T<=24;T++){let _=Math.PI/2-T/24*Math.PI/2;x.push([e-n+Math.cos(_)*n,t-n+Math.sin(_)*n])}s=g.concat(x)}let a=[-10,i+10],h=[],u=[],d=[],m=s.length;for(let g=0;g<m;g++){let[x,T]=s[g],[_,y]=s[(g+1)%m],S=o&&g>=3&&g<m-1,f=y-T,c=-(_-x),v=Math.hypot(f,c)||1,l=(b,A)=>S?(()=>{let w=e-n-b,E=t-n-A,R=Math.hypot(w,E)||1;return[0,E/R,w/R]})():[0,c/v,f/v],M=h.length/3;for(let b of a)for(let[A,w]of[[x,T],[_,y]])h.push(b,w,A),u.push(...l(A,w));d.push(M,M+3,M+1,M,M+2,M+3)}[0,1].forEach(g=>{let x=h.length/3;s.forEach(([T,_])=>{h.push(a[g],_,T),u.push(g?1:-1,0,0)}),zr.triangulateShape(s.map(([T,_])=>new wt(T,_)),[]).forEach(([T,_,y])=>{(s[_][0]-s[T][0])*(s[y][1]-s[T][1])-(s[_][1]-s[T][1])*(s[y][0]-s[T][0])>0!==!!g?d.push(x+T,x+_,x+y):d.push(x+T,x+y,x+_)})});let p=new Un;return p.setAttribute("position",new qe(h,3)),p.setAttribute("normal",new qe(u,3)),p.setIndex(d),p}function sM(i,t,e){let n=i.attributes.position,r=i.attributes.normal,s=[],o=[];for(let a=0;a<n.count;a++){let h=n.getX(a),u=n.getY(a),d=n.getZ(a),m=Math.abs(r.getX(a)),p=Math.abs(r.getY(a)),g=Math.abs(r.getZ(a));g>=m&&g>=p?s.push(h,u):p>=m?s.push(h,37+d*.9):s.push(d*2.2+300,u);let x=1,T=t-d;T>.6&&e.some(_=>h>_[0]-1&&h<_[2]+1&&u>_[1]-1&&u<_[3]+1)&&(x=Math.max(.52,1-T*.022)),o.push(x,x*.985,x*.97)}i.setAttribute("uv",new qe(s,2)),i.setAttribute("color",new qe(o,3))}var Yu=i=>[i.x-i.breite/2,i.y-i.hoehe/2,i.x+i.breite/2,i.y+i.hoehe/2];function JR(i){let t=new Pc({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.toneMapping=so,t.toneMappingExposure=.95,t.shadowMap.enabled=!0,t.shadowMap.type=ka,i.appendChild(t.domElement);let e=new Ki,n=new $r(t);e.environment=n.fromScene(new wl,.04).texture,e.environmentIntensity=.55;let r=new tn(28,16/9,5,2e4);e.add(new Ks(16774890,7035464,.55));let s=new no(16773598,2.1);s.position.set(-600,1100,1300),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.radius=6,s.shadow.bias=-4e-4,e.add(s),e.add(s.target);let o=new Re(new Qi(6e3,3e3),new Ys({opacity:.16}));o.receiveShadow=!0,e.add(o);let a=new ui;e.add(a);let h=new Tl(r,t.domElement);h.enableDamping=!0,h.dampingFactor=.08,h.minPolarAngle=.35,h.maxPolarAngle=Math.PI-.35,h.minAzimuthAngle=-1.25,h.maxAzimuthAngle=1.25,h.enablePan=!1;let u={},d={},m=600,p=!0,g=!1;function x(l){if(!d[l]){let M=u[l]||(u[l]=eM(l));d[l]=new Zs({map:M,bumpMap:M.relief,bumpScale:.3,vertexColors:!0,color:new qt(1,.9,.8),roughness:.6,metalness:0,clearcoat:.15,clearcoatRoughness:.6,envMapIntensity:.6})}return d[l]}function T(){t.render(e,r)}function _(){let l=h.update();T(),l||g?requestAnimationFrame(_):y=!1}let y=!1;function S(){y||(y=!0,requestAnimationFrame(_))}h.addEventListener("start",()=>{g=!0,S()}),h.addEventListener("end",()=>{g=!1,S()}),h.addEventListener("change",S);function f(){let l=i.clientWidth,M=i.clientHeight;!l||!M||(t.setSize(l,M,!1),r.aspect=l/M,r.updateProjectionMatrix(),S())}window.ResizeObserver&&new ResizeObserver(f).observe(i);function c(l,M){for(;a.children.length;)a.children.pop().geometry.dispose();let b=l.brett,A=b.laenge_x,w=b.hoehe_y,E=b.dicke_z,R=l.kante&&M.werkzeuge[l.kante]&&/^(radius|v)$/.test(M.werkzeuge[l.kante].typ)?l.kante:M.griffkante_werkzeug,C=M.werkzeuge[R],L=rt=>Math.tan(rt*(Math.PI/180)),U=C.typ==="v"?{tiefe:Math.min(l.fase_tiefe||15,E-1),tan:L(C.winkel/2)}:null,B=U?U.tiefe*U.tan:C.radius,O=l.griffkante&&(U?U.tiefe<E:B<E),H=O?w-B:w,k=[];for(let rt of l.elemente){let bt=Yu(rt);bt[0]<.5||bt[2]>A-.5||bt[1]<.5||bt[3]>H-.5||k.some(ut=>{let Lt=Yu(ut);return Math.max(Lt[0]-bt[2],bt[0]-Lt[2],Lt[1]-bt[3],bt[1]-Lt[3])<.5})||k.push(rt)}let Z=new Nc(A,w,E,4,Math.min(3,E/4));Z.translate(A/2,w/2,E/2),Z.deleteAttribute("uv");let Y=new Ml;Y.attributes=["position","normal"],Y.useGroups=!1;let nt=new xi(Z);if(nt.updateMatrixWorld(),O){let rt=new xi(rM(A,w,E,B,U));rt.updateMatrixWorld(),nt=Y.evaluate(nt,rt,1)}let ht=[];for(let rt of k){let[bt,ut,Lt,Ct]=Yu(rt),Tt=Math.max(.5,Math.min(rt.eckradius,(Lt-bt)/2-.01,(Ct-ut)/2-.01)),Ft=Math.min(rt.tiefe,E-1),Dt=M.werkzeuge[M.taschenrand_werkzeug],Gt=Dt&&Dt.typ==="radius"?Dt.radius:.5,le=Math.max(.5,Math.min(Gt,Ft-.5,(Lt-bt)/2-.5,(Ct-ut)/2-.5));ht.push([bt,ut,Lt,Ct]);let Qt=rt.sloper>0&&rt.sloper<60?L(rt.sloper):0,zt=new xi(iM(bt,ut,Lt,Ct,Tt,E-Ft,E,le,Qt));zt.updateMatrixWorld(),nt=Y.evaluate(nt,zt,1)}let G=nt.geometry;sM(G,E,ht);let Q=(M.materialien||[]).filter(rt=>rt.name===b.material)[0],ct=new Re(G,x(Q?Q.farbe:"#d9b68a"));ct.castShadow=!0,ct.receiveShadow=!0,a.add(ct),a.position.set(-A/2,-w/2,-E/2),o.position.set(0,0,-E/2-.5),s.target.position.set(0,0,0);let ot=Math.max(A,w*2.4);s.shadow.camera.left=-ot,s.shadow.camera.right=ot,s.shadow.camera.top=ot,s.shadow.camera.bottom=-ot,s.shadow.camera.near=10,s.shadow.camera.far=5e3,s.shadow.camera.updateProjectionMatrix();let it=Math.abs(ot-m)/m>.15;if(m=ot,p||it){let rt=ot*1.55;r.position.copy(new N(-.32,.26,1).normalize().multiplyScalar(rt)),h.target.set(0,0,0),h.minDistance=ot*.5,h.maxDistance=ot*3.2,p=!1}f(),S()}function v(){return T(),t.domElement.toDataURL("image/png")}return{aktualisiere:c,foto:v,renderer:t,camera:r,controls:h,render:()=>{h.update(),T()}}}export{JR as erstelle,eM as holzTextur,rM as kantenKoerper,iM as taschenKoerper};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
