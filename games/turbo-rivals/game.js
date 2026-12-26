(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var $u=0,Jl=1,Ju=2;var Kl=1,Fa=2,Zn=3,ai=0,Pt=1,an=2,pi=0,ss=1,lo=2,jl=3,Ql=4,Ku=5,Pi=100,ju=101,Qu=102,ef=103,tf=104,nf=200,sf=201,rf=202,of=203,aa=204,ca=205,af=206,cf=207,lf=208,hf=209,uf=210,ff=211,df=212,pf=213,mf=214,Oa=0,Ba=1,ka=2,rs=3,za=4,Va=5,Ha=6,Ga=7,Wa=0,gf=1,xf=2,mi=0,_f=1,vf=2,yf=3,Xa=4,Mf=5,bf=6,Sf=7;var eh=300,ps=301,ms=302,ir=303,qa=304,ho=306,ci=1e3,Ii=1001,la=1002,hn=1003,wf=1004;var uo=1005;var un=1006,Ya=1007;var $n=1008,th=1008,Tn=1009,nh=1010,ih=1011,sr=1012,Za=1013,Jn=1014,Gn=1015,Oi=1016,$a=1017,Ja=1018,rr=1020,sh=35902,rh=35899,oh=1021,ah=1022,Un=1023,qs=1026,or=1027,Ka=1028,ja=1029,ch=1030,Qa=1031;var ec=1033,fo=33776,po=33777,mo=33778,go=33779,tc=35840,nc=35841,ic=35842,sc=35843,rc=36196,oc=37492,ac=37496,cc=37808,lc=37809,hc=37810,uc=37811,fc=37812,dc=37813,pc=37814,mc=37815,gc=37816,xc=37817,_c=37818,vc=37819,yc=37820,Mc=37821,bc=36492,Sc=36494,wc=36495,Tc=36283,Ec=36284,Ac=36285,Cc=36286;var Br=2300,ha=2301,oa=2302,Bl=2400,kl=2401,zl=2402;var Tf=3200,Ef=3201;var Rc=0,Af=1,gi="",Ft="srgb",os="srgb-linear",kr="linear",ht="srgb";var ns=7680;var Vl=519,Cf=512,Rf=513,If=514,lh=515,Pf=516,Lf=517,Df=518,Uf=519,Hl=35044,Ic=35048;var hh="300 es",Vn=2e3,zr=2001;var li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=1234567,Ur=Math.PI/180,Ys=180/Math.PI;function gs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function uh(i,e){return(i%e+e)%e}function Op(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Bp(i,e,t){return i!==e?(t-i)/(e-i):0}function Nr(i,e,t){return(1-t)*i+t*e}function kp(i,e,t,n){return Nr(i,e,1-Math.exp(-t*n))}function zp(i,e=1){return e-Math.abs(uh(i,e*2)-e)}function Vp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Gp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Wp(i,e){return i+Math.random()*(e-i)}function Xp(i){return i*(.5-Math.random())}function qp(i){i!==void 0&&(bu=i);let e=bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yp(i){return i*Ur}function Zp(i){return i*Ys}function $p(i){return(i&i-1)===0&&i!==0}function Jp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ws(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var fh={DEG2RAD:Ur,RAD2DEG:Ys,generateUUID:gs,clamp:je,euclideanModulo:uh,mapLinear:Op,inverseLerp:Bp,lerp:Nr,damp:kp,pingpong:zp,smoothstep:Vp,smootherstep:Hp,randInt:Gp,randFloat:Wp,randFloatSpread:Xp,seededRandom:qp,degToRad:Yp,radToDeg:Zp,isPowerOfTwo:$p,ceilPowerOfTwo:Jp,floorPowerOfTwo:Kp,setQuaternionFromProperEuler:jp,normalize:rn,denormalize:Ws},we=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let S=Math.sqrt(v),w=Math.atan2(S,p*M);m=Math.sin(m*w)/S,a=Math.sin(a*w)/S}let _=a*M;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fl.copy(this).projectOnVector(e),this.sub(fl)}reflect(e){return this.sub(fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new k,Su=new Pn,Ke=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],v=s[4],_=s[7],S=s[2],w=s[5],E=s[8];return r[0]=o*x+a*M+c*S,r[3]=o*m+a*v+c*w,r[6]=o*p+a*_+c*E,r[1]=l*x+h*M+u*S,r[4]=l*m+h*v+u*w,r[7]=l*p+h*_+u*E,r[2]=f*x+d*M+g*S,r[5]=f*m+d*v+g*w,r[8]=f*p+d*_+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(dl.makeScale(e,t)),this}rotate(e){return this.premultiply(dl.makeRotation(-e)),this}translate(e,t){return this.premultiply(dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dl=new Ke;function dh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nf(){let i=Vr("canvas");return i.style.display="block",i}var wu={};function Zs(i){i in wu||(wu[i]=!0,console.warn(i))}function Ff(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Tu=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){let i={enabled:!0,workingColorSpace:os,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[os]:{primaries:e,whitePoint:n,transfer:kr,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var it=Qp();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ps,ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ps===void 0&&(Ps=Vr("canvas")),Ps.width=e.width,Ps.height=e.height;let s=Ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},em=0,$s=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pl(s[o].image)):r.push(pl(s[o]))}else r=pl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tm=0,ml=new k,on=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=un,o=$n,a=Un,c=Tn,l=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=gs(),this.name="",this.source=new $s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ml).x}get height(){return this.source.getSize(ml).y}get depth(){return this.source.getSize(ml).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case la:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case la:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=eh;on.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(d+1)/2,S=(p+1)/2,w=(h+f)/4,E=(u+x)/4,D=(g+m)/4;return v>_&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=E/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=D/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=E/r,s=D/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new on(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $s(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hr=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var da=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(e.matrixWorld),this.union(Bo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),ko.subVectors(this.max,Er),Ls.subVectors(e.a,Er),Ds.subVectors(e.b,Er),Us.subVectors(e.c,Er),Si.subVectors(Ds,Ls),wi.subVectors(Us,Ds),ji.subVectors(Ls,Us);let t=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-ji.z,ji.y,Si.z,0,-Si.x,wi.z,0,-wi.x,ji.z,0,-ji.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-ji.y,ji.x,0];return!gl(t,Ls,Ds,Us,ko)||(t=[1,0,0,0,1,0,0,0,1],!gl(t,Ls,Ds,Us,ko))?!1:(zo.crossVectors(Si,wi),t=[zo.x,zo.y,zo.z],gl(t,Ls,Ds,Us,ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ti=[new k,new k,new k,new k,new k,new k,new k,new k],Bn=new k,Bo=new Dn,Ls=new k,Ds=new k,Us=new k,Si=new k,wi=new k,ji=new k,Er=new k,ko=new k,zo=new k,Qi=new k;function gl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);let a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=e.dot(Qi),l=t.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var nm=new Dn,Ar=new k,xl=new k,Li=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);let t=Ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(xl)),this.expandByPoint(Ar.copy(e.center).sub(xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ni=new k,_l=new k,Vo=new k,Ti=new k,vl=new k,Ho=new k,yl=new k,pa=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){_l.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(_l);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Vo),a=Ti.dot(this.direction),c=-Ti.dot(Vo),l=Ti.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_l).addScaledVector(Vo,f),d}intersectSphere(e,t){ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,s,r){vl.subVectors(t,e),Ho.subVectors(n,e),yl.crossVectors(vl,Ho);let o=this.direction.dot(yl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,e);let c=a*this.direction.dot(Ho.crossVectors(Ti,Ho));if(c<0)return null;let l=a*this.direction.dot(vl.cross(Ti));if(l<0||c+l>o)return null;let h=-a*Ti.dot(yl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(im,e,sm)}lookAt(e,t,n){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ei.crossVectors(n,yn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ei.crossVectors(n,yn)),Ei.normalize(),Go.crossVectors(yn,Ei),s[0]=Ei.x,s[4]=Go.x,s[8]=yn.x,s[1]=Ei.y,s[5]=Go.y,s[9]=yn.y,s[2]=Ei.z,s[6]=Go.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],v=n[7],_=n[11],S=n[15],w=s[0],E=s[4],D=s[8],y=s[12],b=s[1],C=s[5],B=s[9],z=s[13],U=s[2],P=s[6],R=s[10],F=s[14],V=s[3],I=s[7],Y=s[11],te=s[15];return r[0]=o*w+a*b+c*U+l*V,r[4]=o*E+a*C+c*P+l*I,r[8]=o*D+a*B+c*R+l*Y,r[12]=o*y+a*z+c*F+l*te,r[1]=h*w+u*b+f*U+d*V,r[5]=h*E+u*C+f*P+d*I,r[9]=h*D+u*B+f*R+d*Y,r[13]=h*y+u*z+f*F+d*te,r[2]=g*w+x*b+m*U+p*V,r[6]=g*E+x*C+m*P+p*I,r[10]=g*D+x*B+m*R+p*Y,r[14]=g*y+x*z+m*F+p*te,r[3]=M*w+v*b+_*U+S*V,r[7]=M*E+v*C+_*P+S*I,r[11]=M*D+v*B+_*R+S*Y,r[15]=M*y+v*z+_*F+S*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,v=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,S=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,w=t*M+n*v+s*_+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=M*E,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*E,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*E,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*E,e[4]=v*E,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*E,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*E,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*E,e[8]=_*E,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*E,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*E,e[12]=S*E,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*E,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*E,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,M=c*l,v=c*h,_=c*u,S=n.x,w=n.y,E=n.z;return s[0]=(1-(x+p))*S,s[1]=(d+_)*S,s[2]=(g-v)*S,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+p))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+v)*E,s[9]=(m-M)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],kn.copy(this);let l=1/r,h=1/o,u=1/a;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,t.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Vn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Vn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===zr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Vn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Vn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===zr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ns=new k,kn=new tt,im=new k(0,0,0),sm=new k(1,1,1),Ei=new k,Go=new k,yn=new k,Au=new tt,Cu=new Pn,Jt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jt.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rm=0,Ru=new k,Fs=new Pn,ii=new tt,Wo=new k,Cr=new k,om=new k,am=new Pn,Iu=new k(1,0,0),Pu=new k(0,1,0),Lu=new k(0,0,1),Du={type:"added"},cm={type:"removed"},Os={type:"childadded",child:null},Ml={type:"childremoved",child:null},gt=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Jt,n=new Pn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new Ke}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(Iu,e)}rotateY(e){return this.rotateOnAxis(Pu,e)}rotateZ(e){return this.rotateOnAxis(Lu,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Iu,e)}translateY(e){return this.translateOnAxis(Pu,e)}translateZ(e){return this.translateOnAxis(Lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wo.copy(e):Wo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Cr,Wo,this.up):ii.lookAt(Wo,Cr,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(ii),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Du),Os.child=e,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cm),Ml.child=e,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Du),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,am,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};gt.DEFAULT_UP=new k(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new k,si=new k,bl=new k,ri=new k,Bs=new k,ks=new k,Uu=new k,Sl=new k,wl=new k,Tl=new k,El=new lt,Al=new lt,Cl=new lt,Ri=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zn.subVectors(e,t),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zn.subVectors(s,t),si.subVectors(n,t),bl.subVectors(e,t);let o=zn.dot(zn),a=zn.dot(si),c=zn.dot(bl),l=si.dot(si),h=si.dot(bl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ri.x),c.addScaledVector(o,ri.y),c.addScaledVector(a,ri.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return El.setScalar(0),Al.setScalar(0),Cl.setScalar(0),El.fromBufferAttribute(e,t),Al.fromBufferAttribute(e,n),Cl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(El,r.x),o.addScaledVector(Al,r.y),o.addScaledVector(Cl,r.z),o}static isFrontFacing(e,t,n,s){return zn.subVectors(n,t),si.subVectors(e,t),zn.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),zn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Bs.subVectors(s,n),ks.subVectors(r,n),Sl.subVectors(e,n);let c=Bs.dot(Sl),l=ks.dot(Sl);if(c<=0&&l<=0)return t.copy(n);wl.subVectors(e,s);let h=Bs.dot(wl),u=ks.dot(wl);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Bs,o);Tl.subVectors(e,r);let d=Bs.dot(Tl),g=ks.dot(Tl);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ks,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Uu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Uu,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Bs,o).addScaledVector(ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function Rl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=uh(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rl(o,r,e+1/3),this.g=Rl(o,r,e),this.b=Rl(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return it.workingToColorSpace($t.copy(this),e),Math.round(je($t.r*255,0,255))*65536+Math.round(je($t.g*255,0,255))*256+Math.round(je($t.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace($t.copy(this),t);let n=$t.r,s=$t.g,r=$t.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Ft){it.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,s=$t.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Xo);let n=Nr(Ai.h,Xo.h,t),s=Nr(Ai.s,Xo.s,t),r=Nr(Ai.l,Xo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Fe;Fe.NAMES=Of;var lm=0,hi=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=ss,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=ca,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==aa&&(n.blendSrc=this.blendSrc),this.blendDst!==ca&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Mt=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new k,qo=new we,hm=0,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hl,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qo.fromBufferAttribute(this,t),qo.applyMatrix3(e),this.setXY(t,qo.x,qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ws(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ws(t,this.array)),t}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ws(t,this.array)),t}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ws(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ws(t,this.array)),t}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),s=rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hl&&(e.usage=this.usage),e}};var Wr=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xr=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},um=0,In=new tt,Il=new gt,zs=new k,Mn=new Dn,Rr=new Dn,Ht=new k,It=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dh(e)?Xr:Wr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Il.lookAt(e),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(Mn.min,Rr.min),Mn.expandByPoint(Ht),Ht.addVectors(Mn.max,Rr.max),Mn.expandByPoint(Ht)):(Mn.expandByPoint(Rr.min),Mn.expandByPoint(Rr.max))}Mn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ht));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ht.fromBufferAttribute(a,l),c&&(zs.fromBufferAttribute(e,l),Ht.add(zs)),s=Math.max(s,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new k,c[D]=new k;let l=new k,h=new k,u=new k,f=new we,d=new we,g=new we,x=new k,m=new k;function p(D,y,b){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[D].add(x),a[y].add(x),a[b].add(x),c[D].add(m),c[y].add(m),c[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,y=M.length;D<y;++D){let b=M[D],C=b.start,B=b.count;for(let z=C,U=C+B;z<U;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let v=new k,_=new k,S=new k,w=new k;function E(D){S.fromBufferAttribute(s,D),w.copy(S);let y=a[D];v.copy(y),v.sub(S.multiplyScalar(S.dot(y))).normalize(),_.crossVectors(w,y);let C=_.dot(c[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,C)}for(let D=0,y=M.length;D<y;++D){let b=M[D],C=b.start,B=b.count;for(let z=C,U=C+B;z<U;z+=3)E(e.getX(z+0)),E(e.getX(z+1)),E(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new yt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nu=new tt,es=new pa,Yo=new Li,Fu=new k,Zo=new k,$o=new k,Jo=new k,Pl=new k,Ko=new k,Ou=new k,jo=new k,$e=class extends gt{constructor(e=new It,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ko.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Pl.fromBufferAttribute(u,e),o?Ko.addScaledVector(Pl,h):Ko.addScaledVector(Pl.sub(t),h))}t.add(Ko)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(Yo.containsPoint(es.origin)===!1&&(es.intersectSphere(Yo,Fu)===null||es.origin.distanceToSquared(Fu)>(e.far-e.near)**2))&&(Nu.copy(r).invert(),es.copy(e.ray).applyMatrix4(Nu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,S=v;_<S;_+=3){let w=a.getX(_),E=a.getX(_+1),D=a.getX(_+2);s=Qo(this,p,e,n,l,h,u,w,E,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=Qo(this,o,e,n,l,h,u,M,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,S=v;_<S;_+=3){let w=_,E=_+1,D=_+2;s=Qo(this,p,e,n,l,h,u,w,E,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=m,v=m+1,_=m+2;s=Qo(this,o,e,n,l,h,u,M,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function fm(i,e,t,n,s,r,o,a){let c;if(e.side===Pt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ai,a),c===null)return null;jo.copy(a),jo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(jo);return l<t.near||l>t.far?null:{distance:l,point:jo.clone(),object:i}}function Qo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Zo),i.getVertexPosition(c,$o),i.getVertexPosition(l,Jo);let h=fm(i,e,t,n,Zo,$o,Jo,Ou);if(h){let u=new k;Ri.getBarycoord(Ou,Zo,$o,Jo,u),s&&(h.uv=Ri.getInterpolatedAttribute(s,a,c,l,u,new we)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,a,c,l,u,new we)),o&&(h.normal=Ri.getInterpolatedAttribute(o,a,c,l,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new k,materialIndex:0};Ri.getNormal(Zo,$o,Jo,f.normal),h.face=f,h.barycoord=u}return h}var mt=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function g(x,m,p,M,v,_,S,w,E,D,y){let b=_/E,C=S/D,B=_/2,z=S/2,U=w/2,P=E+1,R=D+1,F=0,V=0,I=new k;for(let Y=0;Y<R;Y++){let te=Y*C-z;for(let W=0;W<P;W++){let ae=W*b-B;I[x]=ae*M,I[m]=te*v,I[p]=U,l.push(I.x,I.y,I.z),I[x]=0,I[m]=0,I[p]=w>0?1:-1,h.push(I.x,I.y,I.z),u.push(W/E),u.push(1-Y/D),F+=1}}for(let Y=0;Y<D;Y++)for(let te=0;te<E;te++){let W=f+te+P*Y,ae=f+te+P*(Y+1),Ae=f+(te+1)+P*(Y+1),X=f+(te+1)+P*Y;c.push(W,ae,X),c.push(ae,Ae,X),V+=6}a.addGroup(d,V,y),d+=V,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let n=xs(i[t]);for(let s in n)e[s]=n[s]}return e}function dm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ph(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Bf={clone:xs,merge:Kt},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bt=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qr=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new k,Bu=new we,ku=new we,Ot=class extends qr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Bu,ku),t.subVectors(ku,Bu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vs=-90,Hs=1,ma=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(Vs,Hs,e,t);s.layers=this.layers,this.add(s);let r=new Ot(Vs,Hs,e,t);r.layers=this.layers,this.add(r);let o=new Ot(Vs,Hs,e,t);o.layers=this.layers,this.add(o);let a=new Ot(Vs,Hs,e,t);a.layers=this.layers,this.add(a);let c=new Ot(Vs,Hs,e,t);c.layers=this.layers,this.add(c);let l=new Ot(Vs,Hs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yr=class extends on{constructor(e=[],t=ps,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ga=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Yr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mt(5,5,5),r=new Bt({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pt,blending:pi});r.uniforms.tEquirect.value=t;let o=new $e(s,r),a=t.minFilter;return t.minFilter===$n&&(t.minFilter=un),new ma(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},qt=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},gm={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},as=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var bn=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jt,this.environmentIntensity=1,this.environmentRotation=new Jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Di=class extends on{constructor(e=null,t=1,n=1,s,r,o,a,c,l=hn,h=hn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class extends yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gs=new tt,zu=new tt,ea=[],Vu=new Dn,xm=new tt,Ir=new $e,Pr=new Li,Hn=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),Vu.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Vu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),Pr.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),e.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),zu.multiplyMatrices(n,Gs),Ir.matrixWorld=zu,Ir.raycast(e,ea);for(let o=0,a=ea.length;o<a;o++){let c=ea[o];c.instanceId=r,c.object=this,t.push(c)}ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Di(new Float32Array(s*this.count),s,this.count,Ka,Gn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ll=new k,_m=new k,vm=new Ke,qn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ll.subVectors(n,t).cross(_m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ll),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vm.getNormalMatrix(e),s=this.coplanarPoint(Ll).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new Li,ym=new we(.5,.5),ta=new k,js=class{constructor(e=new qn,t=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],v=r[13],_=r[14],S=r[15];if(s[0].setComponents(l-o,d-h,p-g,S-M).normalize(),s[1].setComponents(l+o,d+h,p+g,S+M).normalize(),s[2].setComponents(l+a,d+u,p+x,S+v).normalize(),s[3].setComponents(l-a,d-u,p-x,S-v).normalize(),n)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,p-m,S-_).normalize();else if(s[4].setComponents(l-c,d-f,p-m,S-_).normalize(),t===Vn)s[5].setComponents(l+c,d+f,p+m,S+_).normalize();else if(t===zr)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=ym.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ta.x=s.normal.x>0?e.max.x:e.min.x,ta.y=s.normal.y>0?e.max.y:e.min.y,ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Yn=class extends on{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},cs=class extends on{constructor(e,t,n=Jn,s,r,o,a=hn,c=hn,l,h=qs,u=1){if(h!==qs&&h!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zr=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var fn=class i extends It{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(d,2));function M(){let _=new k,S=new k,w=0,E=(t-e)/n;for(let D=0;D<=r;D++){let y=[],b=D/r,C=b*(t-e)+e;for(let B=0;B<=s;B++){let z=B/s,U=z*c+a,P=Math.sin(U),R=Math.cos(U);S.x=C*P,S.y=-b*n+m,S.z=C*R,u.push(S.x,S.y,S.z),_.set(P,E,R).normalize(),f.push(_.x,_.y,_.z),d.push(z,1-b),y.push(g++)}x.push(y)}for(let D=0;D<s;D++)for(let y=0;y<r;y++){let b=x[y][D],C=x[y+1][D],B=x[y+1][D+1],z=x[y][D+1];(e>0||y!==0)&&(h.push(b,C,z),w+=3),(t>0||y!==r-1)&&(h.push(C,B,z),w+=3)}l.addGroup(p,w,0),p+=w}function v(_){let S=g,w=new we,E=new k,D=0,y=_===!0?e:t,b=_===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let C=g;for(let B=0;B<=s;B++){let U=B/s*c+a,P=Math.cos(U),R=Math.sin(U);E.x=y*R,E.y=m*b,E.z=y*P,u.push(E.x,E.y,E.z),f.push(0,b,0),w.x=P*.5+.5,w.y=R*.5*b+.5,d.push(w.x,w.y),g++}for(let B=0;B<s;B++){let z=S+B,U=C+B;_===!0?h.push(U,U+1,z):h.push(U+1,U,z),D+=3}l.addGroup(p,D,_===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ls=class i extends fn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qs=class i extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new k,_=new k,S=new k;for(let w=0;w<t.length;w+=3)d(t[w+0],v),d(t[w+1],_),d(t[w+2],S),c(v,_,S,M)}function c(M,v,_,S){let w=S+1,E=[];for(let D=0;D<=w;D++){E[D]=[];let y=M.clone().lerp(_,D/w),b=v.clone().lerp(_,D/w),C=w-D;for(let B=0;B<=C;B++)B===0&&D===w?E[D][B]=y:E[D][B]=y.clone().lerp(b,B/C)}for(let D=0;D<w;D++)for(let y=0;y<2*(w-D)-1;y++){let b=Math.floor(y/2);y%2===0?(f(E[D][b+1]),f(E[D+1][b]),f(E[D][b])):(f(E[D][b+1]),f(E[D+1][b+1]),f(E[D+1][b]))}}function l(M){let v=new k;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let M=new k;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let _=m(M)/2/Math.PI+.5,S=p(M)/Math.PI+.5;o.push(_,1-S)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let v=o[M+0],_=o[M+2],S=o[M+4],w=Math.max(v,_,S),E=Math.min(v,_,S);w>.9&&E<.1&&(v<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,v){let _=M*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let M=new k,v=new k,_=new k,S=new k,w=new we,E=new we,D=new we;for(let y=0,b=0;y<r.length;y+=9,b+=6){M.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),w.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),D.set(o[b+4],o[b+5]),S.copy(M).add(v).add(_).divideScalar(3);let C=m(S);x(w,b+0,M,C),x(E,b+2,v,C),x(D,b+4,_,C)}}function x(M,v,_,S){S<0&&M.x===1&&(o[v]=M.x-1),_.x===0&&_.z===0&&(o[v]=S/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},$r=class i extends Qs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new we:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,c=new tt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(je(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(je(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},er=class extends Sn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new we){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xa=class extends er{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var na=new k,Dl=new mh,Ul=new mh,Nl=new mh,_a=class extends Sn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(na.subVectors(s[0],s[1]).add(s[0]),l=na);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(na.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=na),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Dl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Ul.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Nl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ul.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Nl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Dl.calc(c),Ul.calc(c),Nl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Mm(i,e){let t=1-i;return t*t*e}function bm(i,e){return 2*(1-i)*i*e}function Sm(i,e){return i*i*e}function Fr(i,e,t,n){return Mm(i,e)+bm(i,t)+Sm(i,n)}function wm(i,e){let t=1-i;return t*t*t*e}function Tm(i,e){let t=1-i;return 3*t*t*i*e}function Em(i,e){return 3*(1-i)*i*i*e}function Am(i,e){return i*i*i*e}function Or(i,e,t,n,s){return wm(i,e)+Tm(i,t)+Em(i,n)+Am(i,s)}var Jr=class extends Sn{constructor(e=new we,t=new we,n=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(e,s.x,r.x,o.x,a.x),Or(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends Sn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(e,s.x,r.x,o.x,a.x),Or(e,s.y,r.y,o.y,a.y),Or(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kr=class extends Sn{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Sn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jr=class extends Sn{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Fr(e,s.x,r.x,o.x),Fr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends Sn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Fr(e,s.x,r.x,o.x),Fr(e,s.y,r.y,o.y),Fr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qr=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Hu(a,c.x,l.x,h.x,u.x),Hu(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},Gl=Object.freeze({__proto__:null,ArcCurve:xa,CatmullRomCurve3:_a,CubicBezierCurve:Jr,CubicBezierCurve3:va,EllipseCurve:er,LineCurve:Kr,LineCurve3:ya,QuadraticBezierCurve:jr,QuadraticBezierCurve3:Ma,SplineCurve:Qr}),ba=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Gl[s.type]().fromJSON(s))}return this}},eo=class extends ba{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Kr(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new jr(this.currentPoint.clone(),new we(e,t),new we(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Jr(this.currentPoint.clone(),new we(e,t),new we(n,s),new we(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Qr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new er(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ui=class extends eo{constructor(e){super(e),this.uuid=gs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new eo().fromJSON(s))}return this}};function Cm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=kf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Dm(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return to(r,o,t,a,c,l,0),o}function kf(i,e,t,n,s){let r;if(s===Wm(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Gu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Gu(o/n|0,i[o],i[o+1],r);return r&&tr(r,r.next)&&(io(r),r=r.next),r}function hs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(tr(t,t.next)||Tt(t.prev,t,t.next)===0)){if(io(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function to(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Bm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Im(i,n,s,r):Rm(i)){e.push(c.i,i.i,l.i),io(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Pm(hs(i),e),to(i,e,t,n,s,r,2)):o===2&&Lm(i,e,t,n,s,r):to(hs(i),e,t,n,s,r,1);break}}}function Rm(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Dr(s,a,r,c,o,l,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Im(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Tt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),p=Wl(d,g,e,t,n),M=Wl(x,m,e,t,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Dr(a,h,c,u,l,f,v.x,v.y)&&Tt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Dr(a,h,c,u,l,f,_.x,_.y)&&Tt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Dr(a,h,c,u,l,f,v.x,v.y)&&Tt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Dr(a,h,c,u,l,f,_.x,_.y)&&Tt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Pm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!tr(n,s)&&Vf(n,t,t.next,s)&&no(n,s)&&no(s,n)&&(e.push(n.i,t.i,s.i),io(t),io(t.next),t=i=s),t=t.next}while(t!==i);return hs(t)}function Lm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vm(o,a)){let c=Hf(o,a);o=hs(o,o.next),c=hs(c,c.next),to(o,e,t,n,s,r,0),to(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Dm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=kf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(zm(l))}s.sort(Um);for(let r=0;r<s.length;r++)t=Nm(s[r],t);return t}function Um(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Nm(i,e){let t=Fm(i,e);if(!t)return e;let n=Hf(t,i);return hs(n,n.next),hs(t,t.next)}function Fm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(tr(i,t))return t;do{if(tr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&zf(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);no(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Om(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Om(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function Bm(i,e,t,n){let s=i;do s.z===0&&(s.z=Wl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,km(s)}function km(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Wl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function zm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function zf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Dr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&zf(i,e,t,n,s,r,o,a)}function Vm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Hm(i,e)&&(no(i,e)&&no(e,i)&&Gm(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||tr(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function tr(i,e){return i.x===e.x&&i.y===e.y}function Vf(i,e,t,n){let s=sa(Tt(i,e,t)),r=sa(Tt(i,e,n)),o=sa(Tt(t,n,i)),a=sa(Tt(t,n,e));return!!(s!==r&&o!==a||s===0&&ia(i,t,e)||r===0&&ia(i,n,e)||o===0&&ia(t,i,n)||a===0&&ia(t,e,n))}function ia(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function sa(i){return i>0?1:i<0?-1:0}function Hm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Vf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function no(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function Gm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Hf(i,e){let t=Xl(i.i,i.x,i.y),n=Xl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gu(i,e,t,n){let s=Xl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function io(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wm(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ql=class{static triangulate(e,t,n=2){return Cm(e,t,n)}},is=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Wu(e),Xu(n,e);let o=e.length;t.forEach(Wu);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Xu(n,t[c]);let a=ql.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Wu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var us=class i extends It{constructor(e=new Ui([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Xm,v,_=!1,S,w,E,D;p&&(v=p.getSpacedPoints(h),_=!0,f=!1,S=p.computeFrenetFrames(h,!1),w=new k,E=new k,D=new k),f||(m=0,d=0,g=0,x=0);let y=a.extractPoints(l),b=y.shape,C=y.holes;if(!is.isClockWise(b)){b=b.reverse();for(let fe=0,q=C.length;fe<q;fe++){let Q=C[fe];is.isClockWise(Q)&&(C[fe]=Q.reverse())}}function z(fe){let Q=10000000000000001e-36,oe=fe[0];for(let ye=1;ye<=fe.length;ye++){let ue=ye%fe.length,Se=fe[ue],ze=Se.x-oe.x,He=Se.y-oe.y,L=ze*ze+He*He,T=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(oe.x),Math.abs(oe.y)),K=Q*T*T;if(L<=K){fe.splice(ue,1),ye--;continue}oe=Se}}z(b),C.forEach(z);let U=C.length,P=b;for(let fe=0;fe<U;fe++){let q=C[fe];b=b.concat(q)}function R(fe,q,Q){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),fe.clone().addScaledVector(q,Q)}let F=b.length;function V(fe,q,Q){let oe,ye,ue,Se=fe.x-q.x,ze=fe.y-q.y,He=Q.x-fe.x,L=Q.y-fe.y,T=Se*Se+ze*ze,K=Se*L-ze*He;if(Math.abs(K)>Number.EPSILON){let se=Math.sqrt(T),_e=Math.sqrt(He*He+L*L),N=q.x-ze/se,ce=q.y+Se/se,ee=Q.x-L/_e,de=Q.y+He/_e,me=((ee-N)*L-(de-ce)*He)/(Se*L-ze*He);oe=N+Se*me-fe.x,ye=ce+ze*me-fe.y;let Z=oe*oe+ye*ye;if(Z<=2)return new we(oe,ye);ue=Math.sqrt(Z/2)}else{let se=!1;Se>Number.EPSILON?He>Number.EPSILON&&(se=!0):Se<-Number.EPSILON?He<-Number.EPSILON&&(se=!0):Math.sign(ze)===Math.sign(L)&&(se=!0),se?(oe=-ze,ye=Se,ue=Math.sqrt(T)):(oe=Se,ye=ze,ue=Math.sqrt(T/2))}return new we(oe/ue,ye/ue)}let I=[];for(let fe=0,q=P.length,Q=q-1,oe=fe+1;fe<q;fe++,Q++,oe++)Q===q&&(Q=0),oe===q&&(oe=0),I[fe]=V(P[fe],P[Q],P[oe]);let Y=[],te,W=I.concat();for(let fe=0,q=U;fe<q;fe++){let Q=C[fe];te=[];for(let oe=0,ye=Q.length,ue=ye-1,Se=oe+1;oe<ye;oe++,ue++,Se++)ue===ye&&(ue=0),Se===ye&&(Se=0),te[oe]=V(Q[oe],Q[ue],Q[Se]);Y.push(te),W=W.concat(te)}let ae;if(m===0)ae=is.triangulateShape(P,C);else{let fe=[],q=[];for(let Q=0;Q<m;Q++){let oe=Q/m,ye=d*Math.cos(oe*Math.PI/2),ue=g*Math.sin(oe*Math.PI/2)+x;for(let Se=0,ze=P.length;Se<ze;Se++){let He=R(P[Se],I[Se],ue);xe(He.x,He.y,-ye),oe===0&&fe.push(He)}for(let Se=0,ze=U;Se<ze;Se++){let He=C[Se];te=Y[Se];let L=[];for(let T=0,K=He.length;T<K;T++){let se=R(He[T],te[T],ue);xe(se.x,se.y,-ye),oe===0&&L.push(se)}oe===0&&q.push(L)}}ae=is.triangulateShape(fe,q)}let Ae=ae.length,X=g+x;for(let fe=0;fe<F;fe++){let q=f?R(b[fe],W[fe],X):b[fe];_?(E.copy(S.normals[0]).multiplyScalar(q.x),w.copy(S.binormals[0]).multiplyScalar(q.y),D.copy(v[0]).add(E).add(w),xe(D.x,D.y,D.z)):xe(q.x,q.y,0)}for(let fe=1;fe<=h;fe++)for(let q=0;q<F;q++){let Q=f?R(b[q],W[q],X):b[q];_?(E.copy(S.normals[fe]).multiplyScalar(Q.x),w.copy(S.binormals[fe]).multiplyScalar(Q.y),D.copy(v[fe]).add(E).add(w),xe(D.x,D.y,D.z)):xe(Q.x,Q.y,u/h*fe)}for(let fe=m-1;fe>=0;fe--){let q=fe/m,Q=d*Math.cos(q*Math.PI/2),oe=g*Math.sin(q*Math.PI/2)+x;for(let ye=0,ue=P.length;ye<ue;ye++){let Se=R(P[ye],I[ye],oe);xe(Se.x,Se.y,u+Q)}for(let ye=0,ue=C.length;ye<ue;ye++){let Se=C[ye];te=Y[ye];for(let ze=0,He=Se.length;ze<He;ze++){let L=R(Se[ze],te[ze],oe);_?xe(L.x,L.y+v[h-1].y,v[h-1].x+Q):xe(L.x,L.y,u+Q)}}}H(),$();function H(){let fe=s.length/3;if(f){let q=0,Q=F*q;for(let oe=0;oe<Ae;oe++){let ye=ae[oe];ve(ye[2]+Q,ye[1]+Q,ye[0]+Q)}q=h+m*2,Q=F*q;for(let oe=0;oe<Ae;oe++){let ye=ae[oe];ve(ye[0]+Q,ye[1]+Q,ye[2]+Q)}}else{for(let q=0;q<Ae;q++){let Q=ae[q];ve(Q[2],Q[1],Q[0])}for(let q=0;q<Ae;q++){let Q=ae[q];ve(Q[0]+F*h,Q[1]+F*h,Q[2]+F*h)}}n.addGroup(fe,s.length/3-fe,0)}function $(){let fe=s.length/3,q=0;he(P,q),q+=P.length;for(let Q=0,oe=C.length;Q<oe;Q++){let ye=C[Q];he(ye,q),q+=ye.length}n.addGroup(fe,s.length/3-fe,1)}function he(fe,q){let Q=fe.length;for(;--Q>=0;){let oe=Q,ye=Q-1;ye<0&&(ye=fe.length-1);for(let ue=0,Se=h+m*2;ue<Se;ue++){let ze=F*ue,He=F*(ue+1),L=q+oe+ze,T=q+ye+ze,K=q+ye+He,se=q+oe+He;Ie(L,T,K,se)}}}function xe(fe,q,Q){c.push(fe),c.push(q),c.push(Q)}function ve(fe,q,Q){Oe(fe),Oe(q),Oe(Q);let oe=s.length/3,ye=M.generateTopUV(n,s,oe-3,oe-2,oe-1);O(ye[0]),O(ye[1]),O(ye[2])}function Ie(fe,q,Q,oe){Oe(fe),Oe(q),Oe(oe),Oe(q),Oe(Q),Oe(oe);let ye=s.length/3,ue=M.generateSideWallUV(n,s,ye-6,ye-3,ye-2,ye-1);O(ue[0]),O(ue[1]),O(ue[3]),O(ue[1]),O(ue[2]),O(ue[3])}function Oe(fe){s.push(c[fe*3+0]),s.push(c[fe*3+1]),s.push(c[fe*3+2])}function O(fe){r.push(fe.x),r.push(fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return qm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Gl[s.type]().fromJSON(s)),new i(n,e.options)}},Xm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new we(r,o),new we(a,c),new we(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new we(o,1-c),new we(l,1-u),new we(f,1-g),new we(x,1-p)]:[new we(a,1-c),new we(h,1-u),new we(d,1-g),new we(m,1-p)]}};function qm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var so=class i extends Qs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},fs=class i extends It{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=je(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new k,f=new we,d=new k,g=new k,x=new k,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let M=0;M<=t;M++){let v=n+M*h*s,_=Math.sin(v),S=Math.cos(v);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*_,u.y=e[w].y,u.z=e[w].x*S,o.push(u.x,u.y,u.z),f.x=M/t,f.y=w/(e.length-1),a.push(f.x,f.y);let E=c[3*w+0]*_,D=c[3*w+1],y=c[3*w+0]*S;l.push(E,D,y)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let _=v+M*e.length,S=_,w=_+e.length,E=_+e.length+1,D=_+1;r.push(S,w,D),r.push(E,D,w)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},ro=class i extends Qs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Gt=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*f-o;for(let v=0;v<l;v++){let _=v*u-r;g.push(_,-M,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let v=M+l*p,_=M+l*(p+1),S=M+1+l*(p+1),w=M+1+l*p;d.push(v,_,w),d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Wt=class i extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new k,f=new k,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],v=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let w=S/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+_,1-v),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let v=h[p][M+1],_=h[p][M],S=h[p+1][M],w=h[p+1][M+1];(p!==0||o>0)&&d.push(v,_,w),(p!==n-1||c<Math.PI)&&d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yt=class i extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new k,u=new k,f=new k;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Et=class extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oo=class extends Et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ui=class extends hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sa=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wa=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ra(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ym(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ta=class extends ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case kl:r=e,a=2*t-n;break;case zl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kl:o=e,c=2*n-t;break;case zl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,M=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+M*o[l+S]+v*o[c+S]+_*o[u+S];return r}},Ea=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Aa=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ra(t,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ra(e.times,Array),values:ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ta(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Br:t=this.InterpolantFactoryMethodDiscrete;break;case ha:t=this.InterpolantFactoryMethodLinear;break;case oa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return ha;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Ym(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=ha;var Ni=class extends wn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Br;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Ca.prototype.ValueTypeName="color";var Ra=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Ra.prototype.ValueTypeName="number";var Ia=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Pn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ao=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends wn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Br;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Pa.prototype.ValueTypeName="vector";var La=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gf=new La,Da=class{constructor(e){this.manager=e!==void 0?e:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Da.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},fi=class extends nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fl=new tt,qu=new k,Yu=new k,Ua=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(qu),Yu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yu),t.updateMatrixWorld(),Fl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Zu=new tt,Lr=new k,Ol=new k,Yl=class extends Ua{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new we(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Lr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Lr),Ol.copy(n.position),Ol.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ol),n.updateMatrixWorld(),s.makeTranslation(-Lr.x,-Lr.y,-Lr.z),Zu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zu,n.coordinateSystem,n.reversedDepth)}},co=class extends nr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},di=class extends qr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zl=class extends Ua{constructor(){super(new di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dn=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Zl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Na=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var gh="\\[\\]\\.:\\/",Zm=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",$m="[^"+gh.replace("\\.","")+"]",Jm=/((?:WC+[\/:])*)/.source.replace("WC",xh),Km=/(WCOD+)?/.source.replace("WCOD",$m),jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),Qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),e0=new RegExp("^"+Jm+Km+jm+Qm+"$"),t0=["material","materials","bones","map"],$l=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zm,"")}static parseTrackName(e){let t=e0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);t0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=$l;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yv=new Float32Array(1);function _h(i,e,t,n){let s=n0(n);switch(t){case oh:return i*e;case Ka:return i*e/s.components*s.byteLength;case ja:return i*e/s.components*s.byteLength;case ch:return i*e*2/s.components*s.byteLength;case Qa:return i*e*2/s.components*s.byteLength;case ah:return i*e*3/s.components*s.byteLength;case Un:return i*e*4/s.components*s.byteLength;case ec:return i*e*4/s.components*s.byteLength;case fo:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mo:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(e,8)/4;case tc:case ic:return Math.max(i,8)*Math.max(e,8)/2;case rc:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bc:case Sc:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tc:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ac:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function n0(i){switch(i){case Tn:case nh:return{byteLength:1,components:1};case sr:case ih:case Oi:return{byteLength:2,components:1};case $a:case Ja:return{byteLength:2,components:4};case Jn:case Za:case Gn:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function l0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var h0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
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
#endif`,f0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g0=`#ifdef USE_AOMAP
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
#endif`,x0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S0=`#ifdef USE_IRIDESCENCE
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
#endif`,w0=`#ifdef USE_BUMPMAP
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,D0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,U0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,N0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K0=`#ifdef USE_GRADIENTMAP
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
}`,j0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tg=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,ng=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ag=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,cg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`#ifdef USE_MORPHTARGETS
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
#endif`,Eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Zg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,s1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h1=`uniform sampler2D t2D;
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`#include <common>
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
}`,g1=`#if DEPTH_PACKING == 3200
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
}`,x1=`#define DISTANCE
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
}`,_1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`uniform float scale;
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
}`,b1=`uniform vec3 diffuse;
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
}`,S1=`#include <common>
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
}`,w1=`uniform vec3 diffuse;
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
}`,T1=`#define LAMBERT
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
}`,E1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,A1=`#define MATCAP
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
}`,C1=`#define MATCAP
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
}`,R1=`#define NORMAL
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
}`,I1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,P1=`#define PHONG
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
}`,L1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,D1=`#define STANDARD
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
}`,U1=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,N1=`#define TOON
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
}`,F1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,O1=`uniform float size;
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
}`,B1=`uniform vec3 diffuse;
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
}`,k1=`#include <common>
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
}`,z1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,V1=`uniform float rotation;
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
}`,H1=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:h0,alphahash_pars_fragment:u0,alphamap_fragment:f0,alphamap_pars_fragment:d0,alphatest_fragment:p0,alphatest_pars_fragment:m0,aomap_fragment:g0,aomap_pars_fragment:x0,batching_pars_vertex:_0,batching_vertex:v0,begin_vertex:y0,beginnormal_vertex:M0,bsdfs:b0,iridescence_fragment:S0,bumpmap_pars_fragment:w0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:A0,clipping_planes_vertex:C0,color_fragment:R0,color_pars_fragment:I0,color_pars_vertex:P0,color_vertex:L0,common:D0,cube_uv_reflection_fragment:U0,defaultnormal_vertex:N0,displacementmap_pars_vertex:F0,displacementmap_vertex:O0,emissivemap_fragment:B0,emissivemap_pars_fragment:k0,colorspace_fragment:z0,colorspace_pars_fragment:V0,envmap_fragment:H0,envmap_common_pars_fragment:G0,envmap_pars_fragment:W0,envmap_pars_vertex:X0,envmap_physical_pars_fragment:ng,envmap_vertex:q0,fog_vertex:Y0,fog_pars_vertex:Z0,fog_fragment:$0,fog_pars_fragment:J0,gradientmap_pars_fragment:K0,lightmap_pars_fragment:j0,lights_lambert_fragment:Q0,lights_lambert_pars_fragment:eg,lights_pars_begin:tg,lights_toon_fragment:ig,lights_toon_pars_fragment:sg,lights_phong_fragment:rg,lights_phong_pars_fragment:og,lights_physical_fragment:ag,lights_physical_pars_fragment:cg,lights_fragment_begin:lg,lights_fragment_maps:hg,lights_fragment_end:ug,logdepthbuf_fragment:fg,logdepthbuf_pars_fragment:dg,logdepthbuf_pars_vertex:pg,logdepthbuf_vertex:mg,map_fragment:gg,map_pars_fragment:xg,map_particle_fragment:_g,map_particle_pars_fragment:vg,metalnessmap_fragment:yg,metalnessmap_pars_fragment:Mg,morphinstance_vertex:bg,morphcolor_vertex:Sg,morphnormal_vertex:wg,morphtarget_pars_vertex:Tg,morphtarget_vertex:Eg,normal_fragment_begin:Ag,normal_fragment_maps:Cg,normal_pars_fragment:Rg,normal_pars_vertex:Ig,normal_vertex:Pg,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Ug,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:Fg,opaque_fragment:Og,packing:Bg,premultiplied_alpha_fragment:kg,project_vertex:zg,dithering_fragment:Vg,dithering_pars_fragment:Hg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Wg,shadowmap_pars_fragment:Xg,shadowmap_pars_vertex:qg,shadowmap_vertex:Yg,shadowmask_pars_fragment:Zg,skinbase_vertex:$g,skinning_pars_vertex:Jg,skinning_vertex:Kg,skinnormal_vertex:jg,specularmap_fragment:Qg,specularmap_pars_fragment:e1,tonemapping_fragment:t1,tonemapping_pars_fragment:n1,transmission_fragment:i1,transmission_pars_fragment:s1,uv_pars_fragment:r1,uv_pars_vertex:o1,uv_vertex:a1,worldpos_vertex:c1,background_vert:l1,background_frag:h1,backgroundCube_vert:u1,backgroundCube_frag:f1,cube_vert:d1,cube_frag:p1,depth_vert:m1,depth_frag:g1,distanceRGBA_vert:x1,distanceRGBA_frag:_1,equirect_vert:v1,equirect_frag:y1,linedashed_vert:M1,linedashed_frag:b1,meshbasic_vert:S1,meshbasic_frag:w1,meshlambert_vert:T1,meshlambert_frag:E1,meshmatcap_vert:A1,meshmatcap_frag:C1,meshnormal_vert:R1,meshnormal_frag:I1,meshphong_vert:P1,meshphong_frag:L1,meshphysical_vert:D1,meshphysical_frag:U1,meshtoon_vert:N1,meshtoon_frag:F1,points_vert:O1,points_frag:B1,shadow_vert:k1,shadow_frag:z1,sprite_vert:V1,sprite_frag:H1},Pe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Kn={basic:{uniforms:Kt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Kt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Kt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Kt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Kt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Kt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Kt([Pe.points,Pe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Kt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Kt([Pe.common,Pe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Kt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Kt([Pe.sprite,Pe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Kt([Pe.common,Pe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Kt([Pe.lights,Pe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Kn.physical={uniforms:Kt([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Pc={r:0,b:0,g:0},_s=new Jt,G1=new tt;function W1(i,e,t,n,s,r,o){let a=new Fe(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,S=g(v);S===null?p(a,c):S&&S.isColor&&(p(S,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let S=g(_);S&&(S.isCubeTexture||S.mapping===ho)?(h===void 0&&(h=new $e(new mt(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:xs(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Pt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_s.copy(_.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(_s)),h.material.toneMapped=it.getTransfer(S.colorSpace)!==ht,(u!==S||f!==S.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new $e(new Gt(2,2),new Bt({name:"BackgroundMaterial",uniforms:xs(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=it.getTransfer(S.colorSpace)!==ht,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(Pc,ph(i)),n.buffers.color.setClear(Pc.r,Pc.g,Pc.b,_,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:M}}function X1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,C,B,z,U){let P=!1,R=u(z,B,C);r!==R&&(r=R,l(r.object)),P=d(b,z,B,U),P&&g(b,z,B,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,_(b,C,B,z),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,C,B){let z=B.wireframe===!0,U=n[b.id];U===void 0&&(U={},n[b.id]=U);let P=U[C.id];P===void 0&&(P={},U[C.id]=P);let R=P[z];return R===void 0&&(R=f(c()),P[z]=R),R}function f(b){let C=[],B=[],z=[];for(let U=0;U<t;U++)C[U]=0,B[U]=0,z[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:z,object:b,attributes:{},index:null}}function d(b,C,B,z){let U=r.attributes,P=C.attributes,R=0,F=B.getAttributes();for(let V in F)if(F[V].location>=0){let Y=U[V],te=P[V];if(te===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(te=b.instanceColor)),Y===void 0||Y.attribute!==te||te&&Y.data!==te.data)return!0;R++}return r.attributesNum!==R||r.index!==z}function g(b,C,B,z){let U={},P=C.attributes,R=0,F=B.getAttributes();for(let V in F)if(F[V].location>=0){let Y=P[V];Y===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor));let te={};te.attribute=Y,Y&&Y.data&&(te.data=Y.data),U[V]=te,R++}r.attributes=U,r.attributesNum=R,r.index=z}function x(){let b=r.newAttributes;for(let C=0,B=b.length;C<B;C++)b[C]=0}function m(b){p(b,0)}function p(b,C){let B=r.newAttributes,z=r.enabledAttributes,U=r.attributeDivisors;B[b]=1,z[b]===0&&(i.enableVertexAttribArray(b),z[b]=1),U[b]!==C&&(i.vertexAttribDivisor(b,C),U[b]=C)}function M(){let b=r.newAttributes,C=r.enabledAttributes;for(let B=0,z=C.length;B<z;B++)C[B]!==b[B]&&(i.disableVertexAttribArray(B),C[B]=0)}function v(b,C,B,z,U,P,R){R===!0?i.vertexAttribIPointer(b,C,B,U,P):i.vertexAttribPointer(b,C,B,z,U,P)}function _(b,C,B,z){x();let U=z.attributes,P=B.getAttributes(),R=C.defaultAttributeValues;for(let F in P){let V=P[F];if(V.location>=0){let I=U[F];if(I===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(I=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(I=b.instanceColor)),I!==void 0){let Y=I.normalized,te=I.itemSize,W=e.get(I);if(W===void 0)continue;let ae=W.buffer,Ae=W.type,X=W.bytesPerElement,H=Ae===i.INT||Ae===i.UNSIGNED_INT||I.gpuType===Za;if(I.isInterleavedBufferAttribute){let $=I.data,he=$.stride,xe=I.offset;if($.isInstancedInterleavedBuffer){for(let ve=0;ve<V.locationSize;ve++)p(V.location+ve,$.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ve=0;ve<V.locationSize;ve++)m(V.location+ve);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let ve=0;ve<V.locationSize;ve++)v(V.location+ve,te/V.locationSize,Ae,Y,he*X,(xe+te/V.locationSize*ve)*X,H)}else{if(I.isInstancedBufferAttribute){for(let $=0;$<V.locationSize;$++)p(V.location+$,I.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let $=0;$<V.locationSize;$++)m(V.location+$);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let $=0;$<V.locationSize;$++)v(V.location+$,te/V.locationSize,Ae,Y,te*X,te/V.locationSize*$*X,H)}}else if(R!==void 0){let Y=R[F];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(V.location,Y);break;case 3:i.vertexAttrib3fv(V.location,Y);break;case 4:i.vertexAttrib4fv(V.location,Y);break;default:i.vertexAttrib1fv(V.location,Y)}}}}M()}function S(){D();for(let b in n){let C=n[b];for(let B in C){let z=C[B];for(let U in z)h(z[U].object),delete z[U];delete C[B]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let B in C){let z=C[B];for(let U in z)h(z[U].object),delete z[U];delete C[B]}delete n[b.id]}function E(b){for(let C in n){let B=n[C];if(B[b.id]===void 0)continue;let z=B[b.id];for(let U in z)h(z[U].object),delete z[U];delete B[b.id]}}function D(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:y,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function q1(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Y1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Un&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let D=E===Oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Tn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Gn&&!D)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:S,maxSamples:w}}function Z1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new qn,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,v=M*4,_=p.clippingState||null;c.value=_,_=h(g,f,v,d);for(let S=0;S!==v;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function $1(i){let e=new WeakMap;function t(o,a){return a===ir?o.mapping=ps:a===qa&&(o.mapping=ms),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ir||a===qa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ga(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var cr=4,Wf=[.125,.215,.35,.446,.526,.582],Ms=20,vh=new di,Xf=new Fe,yh=null,Mh=0,bh=0,Sh=!1,ys=(1+Math.sqrt(5))/2,ar=1/ys,qf=[new k(-ys,ar,0),new k(ys,ar,0),new k(-ar,0,ys),new k(ar,0,ys),new k(0,ys,-ar),new k(0,ys,ar),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],J1=new k,hr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=J1}=r;yh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yh,Mh,bh),this._renderer.xr.enabled=Sh,e.scissorTest=!1,Lc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ps||e.mapping===ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:Oi,format:Un,colorSpace:os,depthBuffer:!1},s=Yf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K1(r)),this._blurMaterial=j1(r,e,t)}return s}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,vh)}_sceneToCubeUV(e,t,n,s,r){let c=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Xf),u.toneMapping=mi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Mt({name:"PMREM.Background",side:Pt,depthWrite:!1,depthTest:!1}),m=new $e(new mt,x),p=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(Xf),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let S=this._cubeSize;Lc(s,_*S,v>2?S:0,S,S),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ps||e.mapping===ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Lc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,vh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qf[(s-r-1)%qf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ms-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ms;m>Ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ms}`);let p=[],M=0;for(let E=0;E<Ms;++E){let D=E/x,y=Math.exp(-D*D/2);p.push(y),E===0?M+=y:E<m&&(M+=2*y)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let _=this._sizeLods[s],S=3*_*(s>v-cr?s-v+cr:0),w=4*(this._cubeSize-_);Lc(t,S,w,3*_,2*_),c.setRenderTarget(t),c.render(u,vh)}};function K1(i){let e=[],t=[],n=[],s=i,r=i-cr+1+Wf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-cr?c=Wf[o-i+cr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,D=w>2?0:-1,y=[E,D,0,E+2/3,D,0,E+2/3,D+1,0,E,D,0,E+2/3,D+1,0,E,D+1,0];M.set(y,x*g*w),v.set(f,m*g*w);let b=[w,w,w,w,w,w];_.set(b,p*g*w)}let S=new It;S.setAttribute("position",new yt(M,x)),S.setAttribute("uv",new yt(v,m)),S.setAttribute("faceIndex",new yt(_,p)),e.push(S),s>cr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Yf(i,e,t){let n=new Ln(i,e,t);return n.texture.mapping=ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function j1(i,e,t){let n=new Float32Array(Ms),s=new k(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Zf(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function $f(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Dh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Q1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ir||c===qa,h=c===ps||c===ms;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new hr(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new hr(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ex(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function tx(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let v=0,_=M.length;v<_;v+=3){let S=M[v+0],w=M[v+1],E=M[v+2];f.push(S,w,w,E,E,S)}}else if(g!==void 0){let M=g.array;x=g.version;for(let v=0,_=M.length/3-1;v<_;v+=3){let S=v+0,w=v+1,E=v+2;f.push(S,w,w,E,E,S)}}else return;let m=new(dh(f)?Xr:Wr)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function nx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*x[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ix(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sx(i,e,t){let n=new WeakMap,s=new lt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let y=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*S*4*u),E=new Hr(w,_,S,u);E.type=Gn,E.needsUpdate=!0;let D=v*4;for(let b=0;b<u;b++){let C=m[b],B=p[b],z=M[b],U=_*S*4*b;for(let P=0;P<C.count;P++){let R=P*D;d===!0&&(s.fromBufferAttribute(C,P),w[U+R+0]=s.x,w[U+R+1]=s.y,w[U+R+2]=s.z,w[U+R+3]=0),g===!0&&(s.fromBufferAttribute(B,P),w[U+R+4]=s.x,w[U+R+5]=s.y,w[U+R+6]=s.z,w[U+R+7]=0),x===!0&&(s.fromBufferAttribute(z,P),w[U+R+8]=s.x,w[U+R+9]=s.y,w[U+R+10]=s.z,w[U+R+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new we(_,S)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function rx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var pd=new on,Jf=new cs(1,1),md=new Hr,gd=new da,xd=new Yr,Kf=[],jf=[],Qf=new Float32Array(16),ed=new Float32Array(9),td=new Float32Array(4);function ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Nc(i,e){let t=jf[e];t===void 0&&(t=new Int32Array(e),jf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;td.set(n),i.uniformMatrix2fv(this.addr,!1,td),zt(t,n)}}function ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;ed.set(n),i.uniformMatrix3fv(this.addr,!1,ed),zt(t,n)}}function fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;Qf.set(n),i.uniformMatrix4fv(this.addr,!1,Qf),zt(t,n)}}function dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function xx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function Mx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jf.compareFunction=lh,r=Jf):r=pd,t.setTexture2D(e||r,s)}function bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gd,s)}function Sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||xd,s)}function wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||md,s)}function Tx(i){switch(i){case 5126:return ox;case 35664:return ax;case 35665:return cx;case 35666:return lx;case 35674:return hx;case 35675:return ux;case 35676:return fx;case 5124:case 35670:return dx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return _x;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return wx}}function Ex(i,e){i.uniform1fv(this.addr,e)}function Ax(i,e){let t=ur(e,this.size,2);i.uniform2fv(this.addr,t)}function Cx(i,e){let t=ur(e,this.size,3);i.uniform3fv(this.addr,t)}function Rx(i,e){let t=ur(e,this.size,4);i.uniform4fv(this.addr,t)}function Ix(i,e){let t=ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Px(i,e){let t=ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lx(i,e){let t=ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dx(i,e){i.uniform1iv(this.addr,e)}function Ux(i,e){i.uniform2iv(this.addr,e)}function Nx(i,e){i.uniform3iv(this.addr,e)}function Fx(i,e){i.uniform4iv(this.addr,e)}function Ox(i,e){i.uniform1uiv(this.addr,e)}function Bx(i,e){i.uniform2uiv(this.addr,e)}function kx(i,e){i.uniform3uiv(this.addr,e)}function zx(i,e){i.uniform4uiv(this.addr,e)}function Vx(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||pd,r[o])}function Hx(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gd,r[o])}function Gx(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||xd,r[o])}function Wx(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||md,r[o])}function Xx(i){switch(i){case 5126:return Ex;case 35664:return Ax;case 35665:return Cx;case 35666:return Rx;case 35674:return Ix;case 35675:return Px;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Ux;case 35668:case 35672:return Nx;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return kx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Wx}}var Th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tx(t.type)}},Eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xx(t.type)}},Ah=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},wh=/(\w+)(\])?(\[|\.)?/g;function nd(i,e){i.seq.push(e),i.map[e.id]=e}function qx(i,e,t){let n=i.name,s=n.length;for(wh.lastIndex=0;;){let r=wh.exec(n),o=wh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){nd(t,l===void 0?new Th(a,i,e):new Eh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Ah(a),nd(t,u)),t=u}}}var lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);qx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function id(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Yx=37297,Zx=0;function $x(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var sd=new Ke;function Jx(i){it._getMatrix(sd,it.workingColorSpace,i);let e=`mat3( ${sd.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case kr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$x(i.getShaderSource(e),a)}else return r}function Kx(i,e){let t=Jx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jx(i,e){let t;switch(e){case _f:t="Linear";break;case vf:t="Reinhard";break;case yf:t="Cineon";break;case Xa:t="ACESFilmic";break;case bf:t="AgX";break;case Sf:t="Neutral";break;case Mf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dc=new k;function Qx(){it.getLuminanceCoefficients(Dc);let i=Dc.x.toFixed(4),e=Dc.y.toFixed(4),t=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function t_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function n_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function xo(i){return i!==""}function od(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ad(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(i){return i.replace(i_,r_)}var s_=new Map;function r_(i,e){let t=Je[e];if(t===void 0){let n=s_.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ch(t)}var o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(i){return i.replace(o_,a_)}function a_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ld(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function c_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fa?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function l_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ps:case ms:e="ENVMAP_TYPE_CUBE";break;case ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function h_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ms:e="ENVMAP_MODE_REFRACTION";break}return e}function u_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wa:e="ENVMAP_BLENDING_MULTIPLY";break;case gf:e="ENVMAP_BLENDING_MIX";break;case xf:e="ENVMAP_BLENDING_ADD";break}return e}function f_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function d_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=c_(t),l=l_(t),h=h_(t),u=u_(t),f=f_(t),d=e_(t),g=t_(r),x=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xo).join(`
`),p.length>0&&(p+=`
`)):(m=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),p=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?Je.tonemapping_pars_fragment:"",t.toneMapping!==mi?jx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Kx("linearToOutputTexel",t.outputColorSpace),Qx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),o=Ch(o),o=od(o,t),o=ad(o,t),a=Ch(a),a=od(a,t),a=ad(a,t),o=cd(o),a=cd(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+m+o,_=M+p+a,S=id(s,s.VERTEX_SHADER,v),w=id(s,s.FRAGMENT_SHADER,_);s.attachShader(x,S),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(C){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(w)||"",P=B.trim(),R=z.trim(),F=U.trim(),V=!0,I=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,w);else{let Y=rd(s,S,"vertex"),te=rd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+Y+`
`+te)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(R===""||F==="")&&(I=!1);I&&(C.diagnostics={runnable:V,programLog:P,vertexShader:{log:R,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(S),s.deleteShader(w),D=new lr(s,x),y=n_(s,x)}let D;this.getUniforms=function(){return D===void 0&&E(this),D};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Yx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var p_=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ih(e),t.set(e,n)),n}},Ih=class{constructor(e){this.id=p_++,this.code=e,this.usedTimes=0}};function m_(i,e,t,n,s,r,o){let a=new Gr,c=new Rh,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,b,C,B,z){let U=B.fog,P=z.geometry,R=y.isMeshStandardMaterial?B.environment:null,F=(y.isMeshStandardMaterial?t:e).get(y.envMap||R),V=F&&F.mapping===ho?F.image.height:null,I=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let Y=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,te=Y!==void 0?Y.length:0,W=0;P.morphAttributes.position!==void 0&&(W=1),P.morphAttributes.normal!==void 0&&(W=2),P.morphAttributes.color!==void 0&&(W=3);let ae,Ae,X,H;if(I){let nt=Kn[I];ae=nt.vertexShader,Ae=nt.fragmentShader}else ae=y.vertexShader,Ae=y.fragmentShader,c.update(y),X=c.getVertexShaderID(y),H=c.getFragmentShaderID(y);let $=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),xe=z.isInstancedMesh===!0,ve=z.isBatchedMesh===!0,Ie=!!y.map,Oe=!!y.matcap,O=!!F,fe=!!y.aoMap,q=!!y.lightMap,Q=!!y.bumpMap,oe=!!y.normalMap,ye=!!y.displacementMap,ue=!!y.emissiveMap,Se=!!y.metalnessMap,ze=!!y.roughnessMap,He=y.anisotropy>0,L=y.clearcoat>0,T=y.dispersion>0,K=y.iridescence>0,se=y.sheen>0,_e=y.transmission>0,N=He&&!!y.anisotropyMap,ce=L&&!!y.clearcoatMap,ee=L&&!!y.clearcoatNormalMap,de=L&&!!y.clearcoatRoughnessMap,me=K&&!!y.iridescenceMap,Z=K&&!!y.iridescenceThicknessMap,le=se&&!!y.sheenColorMap,Ce=se&&!!y.sheenRoughnessMap,De=!!y.specularMap,Me=!!y.specularColorMap,ke=!!y.specularIntensityMap,G=_e&&!!y.transmissionMap,ge=_e&&!!y.thicknessMap,Te=!!y.gradientMap,Re=!!y.alphaMap,be=y.alphaTest>0,pe=!!y.alphaHash,Ne=!!y.extensions,qe=mi;y.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(qe=i.toneMapping);let at={shaderID:I,shaderType:y.type,shaderName:y.name,vertexShader:ae,fragmentShader:Ae,defines:y.defines,customVertexShaderID:X,customFragmentShaderID:H,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:ve,batchingColor:ve&&z._colorsTexture!==null,instancing:xe,instancingColor:xe&&z.instanceColor!==null,instancingMorph:xe&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:os,alphaToCoverage:!!y.alphaToCoverage,map:Ie,matcap:Oe,envMap:O,envMapMode:O&&F.mapping,envMapCubeUVHeight:V,aoMap:fe,lightMap:q,bumpMap:Q,normalMap:oe,displacementMap:f&&ye,emissiveMap:ue,normalMapObjectSpace:oe&&y.normalMapType===Af,normalMapTangentSpace:oe&&y.normalMapType===Rc,metalnessMap:Se,roughnessMap:ze,anisotropy:He,anisotropyMap:N,clearcoat:L,clearcoatMap:ce,clearcoatNormalMap:ee,clearcoatRoughnessMap:de,dispersion:T,iridescence:K,iridescenceMap:me,iridescenceThicknessMap:Z,sheen:se,sheenColorMap:le,sheenRoughnessMap:Ce,specularMap:De,specularColorMap:Me,specularIntensityMap:ke,transmission:_e,transmissionMap:G,thicknessMap:ge,gradientMap:Te,opaque:y.transparent===!1&&y.blending===ss&&y.alphaToCoverage===!1,alphaMap:Re,alphaTest:be,alphaHash:pe,combine:y.combine,mapUv:Ie&&x(y.map.channel),aoMapUv:fe&&x(y.aoMap.channel),lightMapUv:q&&x(y.lightMap.channel),bumpMapUv:Q&&x(y.bumpMap.channel),normalMapUv:oe&&x(y.normalMap.channel),displacementMapUv:ye&&x(y.displacementMap.channel),emissiveMapUv:ue&&x(y.emissiveMap.channel),metalnessMapUv:Se&&x(y.metalnessMap.channel),roughnessMapUv:ze&&x(y.roughnessMap.channel),anisotropyMapUv:N&&x(y.anisotropyMap.channel),clearcoatMapUv:ce&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:le&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&x(y.sheenRoughnessMap.channel),specularMapUv:De&&x(y.specularMap.channel),specularColorMapUv:Me&&x(y.specularColorMap.channel),specularIntensityMapUv:ke&&x(y.specularIntensityMap.channel),transmissionMapUv:G&&x(y.transmissionMap.channel),thicknessMapUv:ge&&x(y.thicknessMap.channel),alphaMapUv:Re&&x(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(oe||He),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!P.attributes.uv&&(Ie||Re),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:z.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:W,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:Ie&&y.map.isVideoTexture===!0&&it.getTransfer(y.map.colorSpace)===ht,decodeVideoTextureEmissive:ue&&y.emissiveMap.isVideoTexture===!0&&it.getTransfer(y.emissiveMap.colorSpace)===ht,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===an,flipSided:y.side===Pt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ne&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&y.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function p(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)b.push(C),b.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(M(b,y),v(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function M(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function v(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let b=g[y.type],C;if(b){let B=Kn[b];C=Bf.clone(B.uniforms)}else C=y.uniforms;return C}function S(y,b){let C;for(let B=0,z=h.length;B<z;B++){let U=h[B];if(U.cacheKey===b){C=U,++C.usedTimes;break}}return C===void 0&&(C=new d_(i,b,y,r),h.push(C)),C}function w(y){if(--y.usedTimes===0){let b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function E(y){c.remove(y)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:D}}function g_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function x_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function hd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ud(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||x_),n.length>1&&n.sort(f||hd),s.length>1&&s.sort(f||hd)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function __(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ud,i.set(n,[o])):s>=r.length?(o=new ud,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function v_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Fe};break;case"SpotLight":t={position:new k,direction:new k,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function y_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var M_=0;function b_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function S_(i){let e=new v_,t=y_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new tt,o=new tt;function a(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,M=0,v=0,_=0,S=0,w=0,E=0;l.sort(b_);for(let y=0,b=l.length;y<b;y++){let C=l[y],B=C.color,z=C.intensity,U=C.distance,P=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=B.r*z,u+=B.g*z,f+=B.b*z;else if(C.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(C.sh.coefficients[R],z);E++}else if(C.isDirectionalLight){let R=e.get(C);if(R.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let F=C.shadow,V=t.get(C);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=C.shadow.matrix,M++}n.directional[d]=R,d++}else if(C.isSpotLight){let R=e.get(C);R.position.setFromMatrixPosition(C.matrixWorld),R.color.copy(B).multiplyScalar(z),R.distance=U,R.coneCos=Math.cos(C.angle),R.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),R.decay=C.decay,n.spot[x]=R;let F=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,F.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[x]=F.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=P,_++}x++}else if(C.isRectAreaLight){let R=e.get(C);R.color.copy(B).multiplyScalar(z),R.halfWidth.set(C.width*.5,0,0),R.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=R,m++}else if(C.isPointLight){let R=e.get(C);if(R.color.copy(C.color).multiplyScalar(C.intensity),R.distance=C.distance,R.decay=C.decay,C.castShadow){let F=C.shadow,V=t.get(C);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,V.shadowCameraNear=F.camera.near,V.shadowCameraFar=F.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=R,g++}else if(C.isHemisphereLight){let R=e.get(C);R.skyColor.copy(C.color).multiplyScalar(z),R.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[p]=R,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==v||D.numSpotShadows!==_||D.numSpotMaps!==S||D.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,D.directionalLength=d,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=v,D.numSpotShadows=_,D.numSpotMaps=S,D.numLightProbes=E,n.version=M_++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let v=l[p];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function fd(i){let e=new S_(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function w_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new fd(i),e.set(s,[a])):r>=o.length?(a=new fd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function A_(i,e,t){let n=new js,s=new we,r=new we,o=new lt,a=new Sa({depthPacking:Ef}),c=new wa,l={},h=t.maxTextureSize,u={[ai]:Pt,[Pt]:ai,[an]:an},f=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:T_,fragmentShader:E_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new It;g.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $e(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl;let p=this.type;this.render=function(w,E,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let y=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),B=i.state;B.setBlending(pi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let z=p!==Zn&&this.type===Zn,U=p===Zn&&this.type!==Zn;for(let P=0,R=w.length;P<R;P++){let F=w[P],V=F.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let I=V.getFrameExtents();if(s.multiply(I),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/I.x),s.x=r.x*I.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/I.y),s.y=r.y*I.y,V.mapSize.y=r.y)),V.map===null||z===!0||U===!0){let te=this.type!==Zn?{minFilter:hn,magFilter:hn}:{};V.map!==null&&V.map.dispose(),V.map=new Ln(s.x,s.y,te),V.map.texture.name=F.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let Y=V.getViewportCount();for(let te=0;te<Y;te++){let W=V.getViewport(te);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),B.viewport(o),V.updateMatrices(F,te),n=V.getFrustum(),_(E,D,V.camera,F,this.type)}V.isPointLightShadow!==!0&&this.type===Zn&&M(V,D),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,b,C)};function M(w,E){let D=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ln(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,D,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,D,d,x,null)}function v(w,E,D,y){let b=null,C=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)b=C;else if(b=D.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let B=b.uuid,z=E.uuid,U=l[B];U===void 0&&(U={},l[B]=U);let P=U[z];P===void 0&&(P=b.clone(),U[z]=P,E.addEventListener("dispose",S)),b=P}if(b.visible=E.visible,b.wireframe=E.wireframe,y===Zn?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let B=i.properties.get(b);B.light=D}return b}function _(w,E,D,y,b){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Zn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let z=e.update(w),U=w.material;if(Array.isArray(U)){let P=z.groups;for(let R=0,F=P.length;R<F;R++){let V=P[R],I=U[V.materialIndex];if(I&&I.visible){let Y=v(w,I,y,b);w.onBeforeShadow(i,w,E,D,z,Y,V),i.renderBufferDirect(D,null,z,Y,w,V),w.onAfterShadow(i,w,E,D,z,Y,V)}}}else if(U.visible){let P=v(w,U,y,b);w.onBeforeShadow(i,w,E,D,z,P,null),i.renderBufferDirect(D,null,z,P,w,null),w.onAfterShadow(i,w,E,D,z,P,null)}}let B=w.children;for(let z=0,U=B.length;z<U;z++)_(B[z],E,D,y,b)}function S(w){w.target.removeEventListener("dispose",S);for(let D in l){let y=l[D],b=w.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}var C_={[Oa]:Ba,[ka]:Ha,[za]:Ga,[rs]:Va,[Ba]:Oa,[Ha]:ka,[Ga]:za,[Va]:rs};function R_(i,e){function t(){let G=!1,ge=new lt,Te=null,Re=new lt(0,0,0,0);return{setMask:function(be){Te!==be&&!G&&(i.colorMask(be,be,be,be),Te=be)},setLocked:function(be){G=be},setClear:function(be,pe,Ne,qe,at){at===!0&&(be*=qe,pe*=qe,Ne*=qe),ge.set(be,pe,Ne,qe),Re.equals(ge)===!1&&(i.clearColor(be,pe,Ne,qe),Re.copy(ge))},reset:function(){G=!1,Te=null,Re.set(-1,0,0,0)}}}function n(){let G=!1,ge=!1,Te=null,Re=null,be=null;return{setReversed:function(pe){if(ge!==pe){let Ne=e.get("EXT_clip_control");pe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ge=pe;let qe=be;be=null,this.setClear(qe)}},getReversed:function(){return ge},setTest:function(pe){pe?$(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(pe){Te!==pe&&!G&&(i.depthMask(pe),Te=pe)},setFunc:function(pe){if(ge&&(pe=C_[pe]),Re!==pe){switch(pe){case Oa:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case ka:i.depthFunc(i.LESS);break;case rs:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=pe}},setLocked:function(pe){G=pe},setClear:function(pe){be!==pe&&(ge&&(pe=1-pe),i.clearDepth(pe),be=pe)},reset:function(){G=!1,Te=null,Re=null,be=null,ge=!1}}}function s(){let G=!1,ge=null,Te=null,Re=null,be=null,pe=null,Ne=null,qe=null,at=null;return{setTest:function(nt){G||(nt?$(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(nt){ge!==nt&&!G&&(i.stencilMask(nt),ge=nt)},setFunc:function(nt,xn,Xn){(Te!==nt||Re!==xn||be!==Xn)&&(i.stencilFunc(nt,xn,Xn),Te=nt,Re=xn,be=Xn)},setOp:function(nt,xn,Xn){(pe!==nt||Ne!==xn||qe!==Xn)&&(i.stencilOp(nt,xn,Xn),pe=nt,Ne=xn,qe=Xn)},setLocked:function(nt){G=nt},setClear:function(nt){at!==nt&&(i.clearStencil(nt),at=nt)},reset:function(){G=!1,ge=null,Te=null,Re=null,be=null,pe=null,Ne=null,qe=null,at=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,v=null,_=null,S=null,w=null,E=new Fe(0,0,0),D=0,y=!1,b=null,C=null,B=null,z=null,U=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,F=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(V)[1]),R=F>=1):V.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),R=F>=2);let I=null,Y={},te=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),ae=new lt().fromArray(te),Ae=new lt().fromArray(W);function X(G,ge,Te,Re){let be=new Uint8Array(4),pe=i.createTexture();i.bindTexture(G,pe),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<Te;Ne++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(ge+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return pe}let H={};H[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(rs),Q(!1),oe(Jl),$(i.CULL_FACE),fe(pi);function $(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function he(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function xe(G,ge){return u[G]!==ge?(i.bindFramebuffer(G,ge),u[G]=ge,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function ve(G,ge){let Te=d,Re=!1;if(G){Te=f.get(ge),Te===void 0&&(Te=[],f.set(ge,Te));let be=G.textures;if(Te.length!==be.length||Te[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Ne=be.length;pe<Ne;pe++)Te[pe]=i.COLOR_ATTACHMENT0+pe;Te.length=be.length,Re=!0}}else Te[0]!==i.BACK&&(Te[0]=i.BACK,Re=!0);Re&&i.drawBuffers(Te)}function Ie(G){return g!==G?(i.useProgram(G),g=G,!0):!1}let Oe={[Pi]:i.FUNC_ADD,[ju]:i.FUNC_SUBTRACT,[Qu]:i.FUNC_REVERSE_SUBTRACT};Oe[ef]=i.MIN,Oe[tf]=i.MAX;let O={[nf]:i.ZERO,[sf]:i.ONE,[rf]:i.SRC_COLOR,[aa]:i.SRC_ALPHA,[uf]:i.SRC_ALPHA_SATURATE,[lf]:i.DST_COLOR,[af]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[ca]:i.ONE_MINUS_SRC_ALPHA,[hf]:i.ONE_MINUS_DST_COLOR,[cf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[df]:i.ONE_MINUS_CONSTANT_COLOR,[pf]:i.CONSTANT_ALPHA,[mf]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(G,ge,Te,Re,be,pe,Ne,qe,at,nt){if(G===pi){x===!0&&(he(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),G!==Ku){if(G!==m||nt!==y){if((p!==Pi||_!==Pi)&&(i.blendEquation(i.FUNC_ADD),p=Pi,_=Pi),nt)switch(G){case ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lo:i.blendFunc(i.ONE,i.ONE);break;case jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}M=null,v=null,S=null,w=null,E.set(0,0,0),D=0,m=G,y=nt}return}be=be||ge,pe=pe||Te,Ne=Ne||Re,(ge!==p||be!==_)&&(i.blendEquationSeparate(Oe[ge],Oe[be]),p=ge,_=be),(Te!==M||Re!==v||pe!==S||Ne!==w)&&(i.blendFuncSeparate(O[Te],O[Re],O[pe],O[Ne]),M=Te,v=Re,S=pe,w=Ne),(qe.equals(E)===!1||at!==D)&&(i.blendColor(qe.r,qe.g,qe.b,at),E.copy(qe),D=at),m=G,y=!1}function q(G,ge){G.side===an?he(i.CULL_FACE):$(i.CULL_FACE);let Te=G.side===Pt;ge&&(Te=!Te),Q(Te),G.blending===ss&&G.transparent===!1?fe(pi):fe(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Re=G.stencilWrite;a.setTest(Re),Re&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ue(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(G){b!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),b=G)}function oe(G){G!==$u?($(i.CULL_FACE),G!==C&&(G===Jl?i.cullFace(i.BACK):G===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),C=G}function ye(G){G!==B&&(R&&i.lineWidth(G),B=G)}function ue(G,ge,Te){G?($(i.POLYGON_OFFSET_FILL),(z!==ge||U!==Te)&&(i.polygonOffset(ge,Te),z=ge,U=Te)):he(i.POLYGON_OFFSET_FILL)}function Se(G){G?$(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function ze(G){G===void 0&&(G=i.TEXTURE0+P-1),I!==G&&(i.activeTexture(G),I=G)}function He(G,ge,Te){Te===void 0&&(I===null?Te=i.TEXTURE0+P-1:Te=I);let Re=Y[Te];Re===void 0&&(Re={type:void 0,texture:void 0},Y[Te]=Re),(Re.type!==G||Re.texture!==ge)&&(I!==Te&&(i.activeTexture(Te),I=Te),i.bindTexture(G,ge||H[G]),Re.type=G,Re.texture=ge)}function L(){let G=Y[I];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function se(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function N(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ce(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(G){ae.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),ae.copy(G))}function Ce(G){Ae.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Ae.copy(G))}function De(G,ge){let Te=l.get(ge);Te===void 0&&(Te=new WeakMap,l.set(ge,Te));let Re=Te.get(G);Re===void 0&&(Re=i.getUniformBlockIndex(ge,G.name),Te.set(G,Re))}function Me(G,ge){let Re=l.get(ge).get(G);c.get(ge)!==Re&&(i.uniformBlockBinding(ge,Re,G.__bindingPointIndex),c.set(ge,Re))}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},I=null,Y={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,v=null,_=null,S=null,w=null,E=new Fe(0,0,0),D=0,y=!1,b=null,C=null,B=null,z=null,U=null,ae.set(0,0,i.canvas.width,i.canvas.height),Ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:he,bindFramebuffer:xe,drawBuffers:ve,useProgram:Ie,setBlending:fe,setMaterial:q,setFlipSided:Q,setCullFace:oe,setLineWidth:ye,setPolygonOffset:ue,setScissorTest:Se,activeTexture:ze,bindTexture:He,unbindTexture:L,compressedTexImage2D:T,compressedTexImage3D:K,texImage2D:me,texImage3D:Z,updateUBOMapping:De,uniformBlockBinding:Me,texStorage2D:ee,texStorage3D:de,texSubImage2D:se,texSubImage3D:_e,compressedTexSubImage2D:N,compressedTexSubImage3D:ce,scissor:le,viewport:Ce,reset:ke}}function I_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new we,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return d?new OffscreenCanvas(L,T):Vr("canvas")}function x(L,T,K){let se=1,_e=He(L);if((_e.width>K||_e.height>K)&&(se=K/Math.max(_e.width,_e.height)),se<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let N=Math.floor(se*_e.width),ce=Math.floor(se*_e.height);u===void 0&&(u=g(N,ce));let ee=T?g(N,ce):u;return ee.width=N,ee.height=ce,ee.getContext("2d").drawImage(L,0,0,N,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+N+"x"+ce+")."),ee}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,T,K,se,_e=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let N=T;if(T===i.RED&&(K===i.FLOAT&&(N=i.R32F),K===i.HALF_FLOAT&&(N=i.R16F),K===i.UNSIGNED_BYTE&&(N=i.R8)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(N=i.R8UI),K===i.UNSIGNED_SHORT&&(N=i.R16UI),K===i.UNSIGNED_INT&&(N=i.R32UI),K===i.BYTE&&(N=i.R8I),K===i.SHORT&&(N=i.R16I),K===i.INT&&(N=i.R32I)),T===i.RG&&(K===i.FLOAT&&(N=i.RG32F),K===i.HALF_FLOAT&&(N=i.RG16F),K===i.UNSIGNED_BYTE&&(N=i.RG8)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(N=i.RG8UI),K===i.UNSIGNED_SHORT&&(N=i.RG16UI),K===i.UNSIGNED_INT&&(N=i.RG32UI),K===i.BYTE&&(N=i.RG8I),K===i.SHORT&&(N=i.RG16I),K===i.INT&&(N=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(N=i.RGB8UI),K===i.UNSIGNED_SHORT&&(N=i.RGB16UI),K===i.UNSIGNED_INT&&(N=i.RGB32UI),K===i.BYTE&&(N=i.RGB8I),K===i.SHORT&&(N=i.RGB16I),K===i.INT&&(N=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(N=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(N=i.RGBA16UI),K===i.UNSIGNED_INT&&(N=i.RGBA32UI),K===i.BYTE&&(N=i.RGBA8I),K===i.SHORT&&(N=i.RGBA16I),K===i.INT&&(N=i.RGBA32I)),T===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(N=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(N=i.R11F_G11F_B10F)),T===i.RGBA){let ce=_e?kr:it.getTransfer(se);K===i.FLOAT&&(N=i.RGBA32F),K===i.HALF_FLOAT&&(N=i.RGBA16F),K===i.UNSIGNED_BYTE&&(N=ce===ht?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return(N===i.R16F||N===i.R32F||N===i.RG16F||N===i.RG32F||N===i.RGBA16F||N===i.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function _(L,T){let K;return L?T===null||T===Jn||T===rr?K=i.DEPTH24_STENCIL8:T===Gn?K=i.DEPTH32F_STENCIL8:T===sr&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Jn||T===rr?K=i.DEPTH_COMPONENT24:T===Gn?K=i.DEPTH_COMPONENT32F:T===sr&&(K=i.DEPTH_COMPONENT16),K}function S(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==hn&&L.minFilter!==un?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function w(L){let T=L.target;T.removeEventListener("dispose",w),D(T),T.isVideoTexture&&h.delete(T)}function E(L){let T=L.target;T.removeEventListener("dispose",E),b(T)}function D(L){let T=n.get(L);if(T.__webglInit===void 0)return;let K=L.source,se=f.get(K);if(se){let _e=se[T.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&y(L),Object.keys(se).length===0&&f.delete(K)}n.remove(L)}function y(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let K=L.source,se=f.get(K);delete se[T.__cacheKey],o.memory.textures--}function b(L){let T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let _e=0;_e<T.__webglFramebuffer[se].length;_e++)i.deleteFramebuffer(T.__webglFramebuffer[se][_e]);else i.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)i.deleteFramebuffer(T.__webglFramebuffer[se]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let K=L.textures;for(let se=0,_e=K.length;se<_e;se++){let N=n.get(K[se]);N.__webglTexture&&(i.deleteTexture(N.__webglTexture),o.memory.textures--),n.remove(K[se])}n.remove(L)}let C=0;function B(){C=0}function z(){let L=C;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function U(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function P(L,T){let K=n.get(L);if(L.isVideoTexture&&Se(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){let se=L.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(K,L,T);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function R(L,T){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){H(K,L,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function F(L,T){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){H(K,L,T);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function V(L,T){let K=n.get(L);if(L.version>0&&K.__version!==L.version){$(K,L,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}let I={[ci]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[la]:i.MIRRORED_REPEAT},Y={[hn]:i.NEAREST,[wf]:i.NEAREST_MIPMAP_NEAREST,[uo]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[Ya]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},te={[Cf]:i.NEVER,[Uf]:i.ALWAYS,[Rf]:i.LESS,[lh]:i.LEQUAL,[If]:i.EQUAL,[Df]:i.GEQUAL,[Pf]:i.GREATER,[Lf]:i.NOTEQUAL};function W(L,T){if(T.type===Gn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===un||T.magFilter===Ya||T.magFilter===uo||T.magFilter===$n||T.minFilter===un||T.minFilter===Ya||T.minFilter===uo||T.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,I[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,I[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,I[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Y[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Y[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,te[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===hn||T.minFilter!==uo&&T.minFilter!==$n||T.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ae(L,T){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",w));let se=T.source,_e=f.get(se);_e===void 0&&(_e={},f.set(se,_e));let N=U(T);if(N!==L.__cacheKey){_e[N]===void 0&&(_e[N]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),_e[N].usedTimes++;let ce=_e[L.__cacheKey];ce!==void 0&&(_e[L.__cacheKey].usedTimes--,ce.usedTimes===0&&y(T)),L.__cacheKey=N,L.__webglTexture=_e[N].texture}return K}function Ae(L,T,K){return Math.floor(Math.floor(L/K)/T)}function X(L,T,K,se){let N=L.updateRanges;if(N.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,K,se,T.data);else{N.sort((Z,le)=>Z.start-le.start);let ce=0;for(let Z=1;Z<N.length;Z++){let le=N[ce],Ce=N[Z],De=le.start+le.count,Me=Ae(Ce.start,T.width,4),ke=Ae(le.start,T.width,4);Ce.start<=De+1&&Me===ke&&Ae(Ce.start+Ce.count-1,T.width,4)===Me?le.count=Math.max(le.count,Ce.start+Ce.count-le.start):(++ce,N[ce]=Ce)}N.length=ce+1;let ee=i.getParameter(i.UNPACK_ROW_LENGTH),de=i.getParameter(i.UNPACK_SKIP_PIXELS),me=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Z=0,le=N.length;Z<le;Z++){let Ce=N[Z],De=Math.floor(Ce.start/4),Me=Math.ceil(Ce.count/4),ke=De%T.width,G=Math.floor(De/T.width),ge=Me,Te=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,ke,G,ge,Te,K,se,T.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ee),i.pixelStorei(i.UNPACK_SKIP_PIXELS,de),i.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function H(L,T,K){let se=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=i.TEXTURE_3D);let _e=ae(L,T),N=T.source;t.bindTexture(se,L.__webglTexture,i.TEXTURE0+K);let ce=n.get(N);if(N.version!==ce.__version||_e===!0){t.activeTexture(i.TEXTURE0+K);let ee=it.getPrimaries(it.workingColorSpace),de=T.colorSpace===gi?null:it.getPrimaries(T.colorSpace),me=T.colorSpace===gi||ee===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Z=x(T.image,!1,s.maxTextureSize);Z=ze(T,Z);let le=r.convert(T.format,T.colorSpace),Ce=r.convert(T.type),De=v(T.internalFormat,le,Ce,T.colorSpace,T.isVideoTexture);W(se,T);let Me,ke=T.mipmaps,G=T.isVideoTexture!==!0,ge=ce.__version===void 0||_e===!0,Te=N.dataReady,Re=S(T,Z);if(T.isDepthTexture)De=_(T.format===or,T.type),ge&&(G?t.texStorage2D(i.TEXTURE_2D,1,De,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,De,Z.width,Z.height,0,le,Ce,null));else if(T.isDataTexture)if(ke.length>0){G&&ge&&t.texStorage2D(i.TEXTURE_2D,Re,De,ke[0].width,ke[0].height);for(let be=0,pe=ke.length;be<pe;be++)Me=ke[be],G?Te&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,Me.width,Me.height,le,Ce,Me.data):t.texImage2D(i.TEXTURE_2D,be,De,Me.width,Me.height,0,le,Ce,Me.data);T.generateMipmaps=!1}else G?(ge&&t.texStorage2D(i.TEXTURE_2D,Re,De,Z.width,Z.height),Te&&X(T,Z,le,Ce)):t.texImage2D(i.TEXTURE_2D,0,De,Z.width,Z.height,0,le,Ce,Z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){G&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,De,ke[0].width,ke[0].height,Z.depth);for(let be=0,pe=ke.length;be<pe;be++)if(Me=ke[be],T.format!==Un)if(le!==null)if(G){if(Te)if(T.layerUpdates.size>0){let Ne=_h(Me.width,Me.height,T.format,T.type);for(let qe of T.layerUpdates){let at=Me.data.subarray(qe*Ne/Me.data.BYTES_PER_ELEMENT,(qe+1)*Ne/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,qe,Me.width,Me.height,1,le,at)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,Me.width,Me.height,Z.depth,le,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,De,Me.width,Me.height,Z.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,Me.width,Me.height,Z.depth,le,Ce,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,De,Me.width,Me.height,Z.depth,0,le,Ce,Me.data)}else{G&&ge&&t.texStorage2D(i.TEXTURE_2D,Re,De,ke[0].width,ke[0].height);for(let be=0,pe=ke.length;be<pe;be++)Me=ke[be],T.format!==Un?le!==null?G?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,Me.width,Me.height,le,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,be,De,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Te&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,Me.width,Me.height,le,Ce,Me.data):t.texImage2D(i.TEXTURE_2D,be,De,Me.width,Me.height,0,le,Ce,Me.data)}else if(T.isDataArrayTexture)if(G){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,De,Z.width,Z.height,Z.depth),Te)if(T.layerUpdates.size>0){let be=_h(Z.width,Z.height,T.format,T.type);for(let pe of T.layerUpdates){let Ne=Z.data.subarray(pe*be/Z.data.BYTES_PER_ELEMENT,(pe+1)*be/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,Z.width,Z.height,1,le,Ce,Ne)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,le,Ce,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,Z.width,Z.height,Z.depth,0,le,Ce,Z.data);else if(T.isData3DTexture)G?(ge&&t.texStorage3D(i.TEXTURE_3D,Re,De,Z.width,Z.height,Z.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,le,Ce,Z.data)):t.texImage3D(i.TEXTURE_3D,0,De,Z.width,Z.height,Z.depth,0,le,Ce,Z.data);else if(T.isFramebufferTexture){if(ge)if(G)t.texStorage2D(i.TEXTURE_2D,Re,De,Z.width,Z.height);else{let be=Z.width,pe=Z.height;for(let Ne=0;Ne<Re;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,De,be,pe,0,le,Ce,null),be>>=1,pe>>=1}}else if(ke.length>0){if(G&&ge){let be=He(ke[0]);t.texStorage2D(i.TEXTURE_2D,Re,De,be.width,be.height)}for(let be=0,pe=ke.length;be<pe;be++)Me=ke[be],G?Te&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,le,Ce,Me):t.texImage2D(i.TEXTURE_2D,be,De,le,Ce,Me);T.generateMipmaps=!1}else if(G){if(ge){let be=He(Z);t.texStorage2D(i.TEXTURE_2D,Re,De,be.width,be.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,Ce,Z)}else t.texImage2D(i.TEXTURE_2D,0,De,le,Ce,Z);m(T)&&p(se),ce.__version=N.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function $(L,T,K){if(T.image.length!==6)return;let se=ae(L,T),_e=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+K);let N=n.get(_e);if(_e.version!==N.__version||se===!0){t.activeTexture(i.TEXTURE0+K);let ce=it.getPrimaries(it.workingColorSpace),ee=T.colorSpace===gi?null:it.getPrimaries(T.colorSpace),de=T.colorSpace===gi||ce===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let me=T.isCompressedTexture||T.image[0].isCompressedTexture,Z=T.image[0]&&T.image[0].isDataTexture,le=[];for(let pe=0;pe<6;pe++)!me&&!Z?le[pe]=x(T.image[pe],!0,s.maxCubemapSize):le[pe]=Z?T.image[pe].image:T.image[pe],le[pe]=ze(T,le[pe]);let Ce=le[0],De=r.convert(T.format,T.colorSpace),Me=r.convert(T.type),ke=v(T.internalFormat,De,Me,T.colorSpace),G=T.isVideoTexture!==!0,ge=N.__version===void 0||se===!0,Te=_e.dataReady,Re=S(T,Ce);W(i.TEXTURE_CUBE_MAP,T);let be;if(me){G&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,ke,Ce.width,Ce.height);for(let pe=0;pe<6;pe++){be=le[pe].mipmaps;for(let Ne=0;Ne<be.length;Ne++){let qe=be[Ne];T.format!==Un?De!==null?G?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,0,0,qe.width,qe.height,De,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,ke,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,0,0,qe.width,qe.height,De,Me,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,ke,qe.width,qe.height,0,De,Me,qe.data)}}}else{if(be=T.mipmaps,G&&ge){be.length>0&&Re++;let pe=He(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,ke,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Z){G?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,le[pe].width,le[pe].height,De,Me,le[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ke,le[pe].width,le[pe].height,0,De,Me,le[pe].data);for(let Ne=0;Ne<be.length;Ne++){let at=be[Ne].image[pe].image;G?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,0,0,at.width,at.height,De,Me,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,ke,at.width,at.height,0,De,Me,at.data)}}else{G?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,De,Me,le[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ke,De,Me,le[pe]);for(let Ne=0;Ne<be.length;Ne++){let qe=be[Ne];G?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,0,0,De,Me,qe.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,ke,De,Me,qe.image[pe])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),N.__version=_e.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function he(L,T,K,se,_e,N){let ce=r.convert(K.format,K.colorSpace),ee=r.convert(K.type),de=v(K.internalFormat,ce,ee,K.colorSpace),me=n.get(T),Z=n.get(K);if(Z.__renderTarget=T,!me.__hasExternalTextures){let le=Math.max(1,T.width>>N),Ce=Math.max(1,T.height>>N);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,N,de,le,Ce,T.depth,0,ce,ee,null):t.texImage2D(_e,N,de,le,Ce,0,ce,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),ue(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,_e,Z.__webglTexture,0,ye(T)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,_e,Z.__webglTexture,N),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(L,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let se=T.depthTexture,_e=se&&se.isDepthTexture?se.type:null,N=_(T.stencilBuffer,_e),ce=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=ye(T);ue(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,N,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,N,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,N,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,L)}else{let se=T.textures;for(let _e=0;_e<se.length;_e++){let N=se[_e],ce=r.convert(N.format,N.colorSpace),ee=r.convert(N.type),de=v(N.internalFormat,ce,ee,N.colorSpace),me=ye(T);K&&ue(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,de,T.width,T.height):ue(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,de,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,de,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(T.depthTexture);se.__renderTarget=T,(!se.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),P(T.depthTexture,0);let _e=se.__webglTexture,N=ye(T);if(T.depthTexture.format===qs)ue(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0);else if(T.depthTexture.format===or)ue(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Ie(L){let T=n.get(L),K=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let se=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){let _e=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",_e)};se.addEventListener("dispose",_e),T.__depthDisposeCallback=_e}T.__boundDepthTexture=se}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let se=L.texture.mipmaps;se&&se.length>0?ve(T.__webglFramebuffer[0],L):ve(T.__webglFramebuffer,L)}else if(K){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=i.createRenderbuffer(),xe(T.__webglDepthbuffer[se],L,!1);else{let _e=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=T.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,N)}}else{let se=L.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),xe(T.__webglDepthbuffer,L,!1);else{let _e=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,N)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(L,T,K){let se=n.get(L);T!==void 0&&he(se.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ie(L)}function O(L){let T=L.texture,K=n.get(L),se=n.get(T);L.addEventListener("dispose",E);let _e=L.textures,N=L.isWebGLCubeRenderTarget===!0,ce=_e.length>1;if(ce||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=T.version,o.memory.textures++),N){K.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer[ee]=[];for(let de=0;de<T.mipmaps.length;de++)K.__webglFramebuffer[ee][de]=i.createFramebuffer()}else K.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer=[];for(let ee=0;ee<T.mipmaps.length;ee++)K.__webglFramebuffer[ee]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(ce)for(let ee=0,de=_e.length;ee<de;ee++){let me=n.get(_e[ee]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ue(L)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ee=0;ee<_e.length;ee++){let de=_e[ee];K.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ee]);let me=r.convert(de.format,de.colorSpace),Z=r.convert(de.type),le=v(de.internalFormat,me,Z,de.colorSpace,L.isXRRenderTarget===!0),Ce=ye(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,le,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,K.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(K.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(N){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),W(i.TEXTURE_CUBE_MAP,T);for(let ee=0;ee<6;ee++)if(T.mipmaps&&T.mipmaps.length>0)for(let de=0;de<T.mipmaps.length;de++)he(K.__webglFramebuffer[ee][de],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,de);else he(K.__webglFramebuffer[ee],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let ee=0,de=_e.length;ee<de;ee++){let me=_e[ee],Z=n.get(me),le=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(le=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Z.__webglTexture),W(le,me),he(K.__webglFramebuffer,L,me,i.COLOR_ATTACHMENT0+ee,le,0),m(me)&&p(le)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ee=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,se.__webglTexture),W(ee,T),T.mipmaps&&T.mipmaps.length>0)for(let de=0;de<T.mipmaps.length;de++)he(K.__webglFramebuffer[de],L,T,i.COLOR_ATTACHMENT0,ee,de);else he(K.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,ee,0);m(T)&&p(ee),t.unbindTexture()}L.depthBuffer&&Ie(L)}function fe(L){let T=L.textures;for(let K=0,se=T.length;K<se;K++){let _e=T[K];if(m(_e)){let N=M(L),ce=n.get(_e).__webglTexture;t.bindTexture(N,ce),p(N),t.unbindTexture()}}}let q=[],Q=[];function oe(L){if(L.samples>0){if(ue(L)===!1){let T=L.textures,K=L.width,se=L.height,_e=i.COLOR_BUFFER_BIT,N=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(L),ee=T.length>1;if(ee)for(let me=0;me<T.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer);let de=L.texture.mipmaps;de&&de.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let me=0;me<T.length;me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[me]);let Z=n.get(T[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Z,0)}i.blitFramebuffer(0,0,K,se,0,0,K,se,_e,i.NEAREST),c===!0&&(q.length=0,Q.length=0,q.push(i.COLOR_ATTACHMENT0+me),L.depthBuffer&&L.resolveDepthBuffer===!1&&(q.push(N),Q.push(N),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let me=0;me<T.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ce.__webglColorRenderbuffer[me]);let Z=n.get(T[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ye(L){return Math.min(s.maxSamples,L.samples)}function ue(L){let T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Se(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function ze(L,T){let K=L.colorSpace,se=L.format,_e=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==os&&K!==gi&&(it.getTransfer(K)===ht?(se!==Un||_e!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),T}function He(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=B,this.setTexture2D=P,this.setTexture2DArray=R,this.setTexture3D=F,this.setTextureCube=V,this.rebindTextures=Oe,this.setupRenderTarget=O,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ue}function P_(i,e){function t(n,s=gi){let r,o=it.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nh)return i.BYTE;if(n===ih)return i.SHORT;if(n===sr)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Oi)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===ah)return i.RGB;if(n===Un)return i.RGBA;if(n===qs)return i.DEPTH_COMPONENT;if(n===or)return i.DEPTH_STENCIL;if(n===Ka)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===ch)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===ec)return i.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===oc||n===ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===oc)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===Sc||n===wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bc)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Ec||n===Ac||n===Cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var L_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D_=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bt({vertexShader:L_,fragmentShader:D_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends li{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Ph,p={},M=t.getContextAttributes(),v=null,_=null,S=[],w=[],E=new we,D=null,y=new Ot;y.viewport=new lt;let b=new Ot;b.viewport=new lt;let C=[y,b],B=new Na,z=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let $=S[H];return $===void 0&&($=new Js,S[H]=$),$.getTargetRaySpace()},this.getControllerGrip=function(H){let $=S[H];return $===void 0&&($=new Js,S[H]=$),$.getGripSpace()},this.getHand=function(H){let $=S[H];return $===void 0&&($=new Js,S[H]=$),$.getHandSpace()};function P(H){let $=w.indexOf(H.inputSource);if($===-1)return;let he=S[$];he!==void 0&&(he.update(H.inputSource,H.frame,l||o),he.dispatchEvent({type:H.type,data:H.inputSource}))}function R(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",F);for(let H=0;H<S.length;H++){let $=w[H];$!==null&&(w[H]=null,S[H].disconnect($))}z=null,U=null,m.reset();for(let H in p)delete p[H];e.setRenderTarget(v),d=null,f=null,u=null,s=null,_=null,X.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",R),s.addEventListener("inputsourceschange",F),M.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,xe=null,ve=null;M.depth&&(ve=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=M.stencil?or:qs,xe=M.stencil?rr:Jn);let Ie={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ie),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Ln(f.textureWidth,f.textureHeight,{format:Un,type:Tn,depthTexture:new cs(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let he={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ln(d.framebufferWidth,d.framebufferHeight,{format:Un,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),X.setContext(s),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(H){for(let $=0;$<H.removed.length;$++){let he=H.removed[$],xe=w.indexOf(he);xe>=0&&(w[xe]=null,S[xe].disconnect(he))}for(let $=0;$<H.added.length;$++){let he=H.added[$],xe=w.indexOf(he);if(xe===-1){for(let Ie=0;Ie<S.length;Ie++)if(Ie>=w.length){w.push(he),xe=Ie;break}else if(w[Ie]===null){w[Ie]=he,xe=Ie;break}if(xe===-1)break}let ve=S[xe];ve&&ve.connect(he)}}let V=new k,I=new k;function Y(H,$,he){V.setFromMatrixPosition($.matrixWorld),I.setFromMatrixPosition(he.matrixWorld);let xe=V.distanceTo(I),ve=$.projectionMatrix.elements,Ie=he.projectionMatrix.elements,Oe=ve[14]/(ve[10]-1),O=ve[14]/(ve[10]+1),fe=(ve[9]+1)/ve[5],q=(ve[9]-1)/ve[5],Q=(ve[8]-1)/ve[0],oe=(Ie[8]+1)/Ie[0],ye=Oe*Q,ue=Oe*oe,Se=xe/(-Q+oe),ze=Se*-Q;if($.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(ze),H.translateZ(Se),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ve[10]===-1)H.projectionMatrix.copy($.projectionMatrix),H.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let He=Oe+Se,L=O+Se,T=ye-ze,K=ue+(xe-ze),se=fe*O/L*He,_e=q*O/L*He;H.projectionMatrix.makePerspective(T,K,se,_e,He,L),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function te(H,$){$===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices($.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let $=H.near,he=H.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(he=m.depthFar)),B.near=b.near=y.near=$,B.far=b.far=y.far=he,(z!==B.near||U!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),z=B.near,U=B.far),B.layers.mask=H.layers.mask|6,y.layers.mask=B.layers.mask&3,b.layers.mask=B.layers.mask&5;let xe=H.parent,ve=B.cameras;te(B,xe);for(let Ie=0;Ie<ve.length;Ie++)te(ve[Ie],xe);ve.length===2?Y(B,y,b):B.projectionMatrix.copy(y.projectionMatrix),W(H,B,xe)};function W(H,$,he){he===null?H.matrix.copy($.matrixWorld):(H.matrix.copy(he.matrixWorld),H.matrix.invert(),H.matrix.multiply($.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy($.projectionMatrix),H.projectionMatrixInverse.copy($.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ys*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(H){return p[H]};let ae=null;function Ae(H,$){if(h=$.getViewerPose(l||o),g=$,h!==null){let he=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let xe=!1;he.length!==B.cameras.length&&(B.cameras.length=0,xe=!0);for(let O=0;O<he.length;O++){let fe=he[O],q=null;if(d!==null)q=d.getViewport(fe);else{let oe=u.getViewSubImage(f,fe);q=oe.viewport,O===0&&(e.setRenderTargetTextures(_,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(_))}let Q=C[O];Q===void 0&&(Q=new Ot,Q.layers.enable(O),Q.viewport=new lt,C[O]=Q),Q.matrix.fromArray(fe.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(fe.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(q.x,q.y,q.width,q.height),O===0&&(B.matrix.copy(Q.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),xe===!0&&B.cameras.push(Q)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let O=u.getDepthInformation(he[0]);O&&O.isValid&&O.texture&&m.init(O,s.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let O=0;O<he.length;O++){let fe=he[O].camera;if(fe){let q=p[fe];q||(q=new Zr,p[fe]=q);let Q=u.getCameraImage(fe);q.sourceTexture=Q}}}}for(let he=0;he<S.length;he++){let xe=w[he],ve=S[he];xe!==null&&ve!==void 0&&ve.update(xe,$,l||o)}ae&&ae(H,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let X=new dd;X.setAnimationLoop(Ae),this.setAnimationLoop=function(H){ae=H},this.dispose=function(){}}},vs=new Jt,U_=new tt;function N_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ph(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Pt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Pt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),v=M.envMap,_=M.envMapRotation;v&&(m.envMap.value=v,vs.copy(_),vs.x*=-1,vs.y*=-1,vs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),m.envMapRotation.value.setFromMatrix4(U_.makeRotationFromEuler(vs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){let _=v.program;n.uniformBlockBinding(M,_)}function l(M,v){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));let S=v.program;n.updateUBOMapping(M,S);let w=e.render.frame;r[M.id]!==w&&(f(M),r[M.id]=w)}function h(M){let v=u();M.__bindingPointIndex=v;let _=i.createBuffer(),S=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let v=s[M.id],_=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,E=_.length;w<E;w++){let D=Array.isArray(_[w])?_[w]:[_[w]];for(let y=0,b=D.length;y<b;y++){let C=D[y];if(d(C,w,y,S)===!0){let B=C.__offset,z=Array.isArray(C.value)?C.value:[C.value],U=0;for(let P=0;P<z.length;P++){let R=z[P],F=x(R);typeof R=="number"||typeof R=="boolean"?(C.__data[0]=R,i.bufferSubData(i.UNIFORM_BUFFER,B+U,C.__data)):R.isMatrix3?(C.__data[0]=R.elements[0],C.__data[1]=R.elements[1],C.__data[2]=R.elements[2],C.__data[3]=0,C.__data[4]=R.elements[3],C.__data[5]=R.elements[4],C.__data[6]=R.elements[5],C.__data[7]=0,C.__data[8]=R.elements[6],C.__data[9]=R.elements[7],C.__data[10]=R.elements[8],C.__data[11]=0):(R.toArray(C.__data,U),U+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,v,_,S){let w=M.value,E=v+"_"+_;if(S[E]===void 0)return typeof w=="number"||typeof w=="boolean"?S[E]=w:S[E]=w.clone(),!0;{let D=S[E];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return S[E]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function g(M){let v=M.uniforms,_=0,S=16;for(let E=0,D=v.length;E<D;E++){let y=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,C=y.length;b<C;b++){let B=y[b],z=Array.isArray(B.value)?B.value:[B.value];for(let U=0,P=z.length;U<P;U++){let R=z[U],F=x(R),V=_%S,I=V%F.boundary,Y=V+I;_+=I,Y!==0&&S-Y<F.storage&&(_+=S-Y),B.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=F.storage}}}let w=_%S;return w>0&&(_+=S-w),M.__size=_,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Uc=class{constructor(e={}){let{canvas:t=Nf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=Ft;let w=0,E=0,D=null,y=-1,b=null,C=new lt,B=new lt,z=null,U=new Fe(0),P=0,R=t.width,F=t.height,V=1,I=null,Y=null,te=new lt(0,0,R,F),W=new lt(0,0,R,F),ae=!1,Ae=new js,X=!1,H=!1,$=new tt,he=new k,xe=new lt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Oe(){return D===null?V:1}let O=n;function fe(A,J){return t.getContext(A,J)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){let J="webgl2";if(O=fe(J,A),O===null)throw fe(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let q,Q,oe,ye,ue,Se,ze,He,L,T,K,se,_e,N,ce,ee,de,me,Z,le,Ce,De,Me,ke;function G(){q=new ex(O),q.init(),De=new P_(O,q),Q=new Y1(O,q,e,De),oe=new R_(O,q),Q.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),ye=new ix(O),ue=new g_,Se=new I_(O,q,oe,ue,Q,De,ye),ze=new $1(_),He=new Q1(_),L=new l0(O),Me=new X1(O,L),T=new tx(O,L,ye,Me),K=new rx(O,T,L,ye),Z=new sx(O,Q,Se),ee=new Z1(ue),se=new m_(_,ze,He,q,Q,Me,ee),_e=new N_(_,ue),N=new __,ce=new w_(q),me=new W1(_,ze,He,oe,K,d,c),de=new A_(_,K,Q),ke=new F_(O,ye,Q,oe),le=new q1(O,q,ye),Ce=new nx(O,q,ye),ye.programs=se.programs,_.capabilities=Q,_.extensions=q,_.properties=ue,_.renderLists=N,_.shadowMap=de,_.state=oe,_.info=ye}G();let ge=new Lh(_,O);this.xr=ge,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=q.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=q.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(A){A!==void 0&&(V=A,this.setSize(R,F,!1))},this.getSize=function(A){return A.set(R,F)},this.setSize=function(A,J,ne=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=A,F=J,t.width=Math.floor(A*V),t.height=Math.floor(J*V),ne===!0&&(t.style.width=A+"px",t.style.height=J+"px"),this.setViewport(0,0,A,J)},this.getDrawingBufferSize=function(A){return A.set(R*V,F*V).floor()},this.setDrawingBufferSize=function(A,J,ne){R=A,F=J,V=ne,t.width=Math.floor(A*ne),t.height=Math.floor(J*ne),this.setViewport(0,0,A,J)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(te)},this.setViewport=function(A,J,ne,ie){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,J,ne,ie),oe.viewport(C.copy(te).multiplyScalar(V).round())},this.getScissor=function(A){return A.copy(W)},this.setScissor=function(A,J,ne,ie){A.isVector4?W.set(A.x,A.y,A.z,A.w):W.set(A,J,ne,ie),oe.scissor(B.copy(W).multiplyScalar(V).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(A){oe.setScissorTest(ae=A)},this.setOpaqueSort=function(A){I=A},this.setTransparentSort=function(A){Y=A},this.getClearColor=function(A){return A.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(A=!0,J=!0,ne=!0){let ie=0;if(A){let j=!1;if(D!==null){let Ee=D.texture.format;j=Ee===ec||Ee===Qa||Ee===ja}if(j){let Ee=D.texture.type,Ue=Ee===Tn||Ee===Jn||Ee===sr||Ee===rr||Ee===$a||Ee===Ja,Ve=me.getClearColor(),Be=me.getClearAlpha(),Ye=Ve.r,Ze=Ve.g,Ge=Ve.b;Ue?(g[0]=Ye,g[1]=Ze,g[2]=Ge,g[3]=Be,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=Ye,x[1]=Ze,x[2]=Ge,x[3]=Be,O.clearBufferiv(O.COLOR,0,x))}else ie|=O.COLOR_BUFFER_BIT}J&&(ie|=O.DEPTH_BUFFER_BIT),ne&&(ie|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",be,!1),me.dispose(),N.dispose(),ce.dispose(),ue.dispose(),ze.dispose(),He.dispose(),K.dispose(),Me.dispose(),ke.dispose(),se.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Xn),ge.removeEventListener("sessionend",gu),Ji.stop()};function Te(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let A=ye.autoReset,J=de.enabled,ne=de.autoUpdate,ie=de.needsUpdate,j=de.type;G(),ye.autoReset=A,de.enabled=J,de.autoUpdate=ne,de.needsUpdate=ie,de.type=j}function be(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function pe(A){let J=A.target;J.removeEventListener("dispose",pe),Ne(J)}function Ne(A){qe(A),ue.remove(A)}function qe(A){let J=ue.get(A).programs;J!==void 0&&(J.forEach(function(ne){se.releaseProgram(ne)}),A.isShaderMaterial&&se.releaseShaderCache(A))}this.renderBufferDirect=function(A,J,ne,ie,j,Ee){J===null&&(J=ve);let Ue=j.isMesh&&j.matrixWorld.determinant()<0,Ve=Pp(A,J,ne,ie,j);oe.setMaterial(ie,Ue);let Be=ne.index,Ye=1;if(ie.wireframe===!0){if(Be=T.getWireframeAttribute(ne),Be===void 0)return;Ye=2}let Ze=ne.drawRange,Ge=ne.attributes.position,et=Ze.start*Ye,ft=(Ze.start+Ze.count)*Ye;Ee!==null&&(et=Math.max(et,Ee.start*Ye),ft=Math.min(ft,(Ee.start+Ee.count)*Ye)),Be!==null?(et=Math.max(et,0),ft=Math.min(ft,Be.count)):Ge!=null&&(et=Math.max(et,0),ft=Math.min(ft,Ge.count));let Ct=ft-et;if(Ct<0||Ct===1/0)return;Me.setup(j,ie,Ve,ne,Be);let _t,pt=le;if(Be!==null&&(_t=L.get(Be),pt=Ce,pt.setIndex(_t)),j.isMesh)ie.wireframe===!0?(oe.setLineWidth(ie.wireframeLinewidth*Oe()),pt.setMode(O.LINES)):pt.setMode(O.TRIANGLES);else if(j.isLine){let We=ie.linewidth;We===void 0&&(We=1),oe.setLineWidth(We*Oe()),j.isLineSegments?pt.setMode(O.LINES):j.isLineLoop?pt.setMode(O.LINE_LOOP):pt.setMode(O.LINE_STRIP)}else j.isPoints?pt.setMode(O.POINTS):j.isSprite&&pt.setMode(O.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Zs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))pt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let We=j._multiDrawStarts,St=j._multiDrawCounts,rt=j._multiDrawCount,_n=Be?L.get(Be).bytesPerElement:1,Is=ue.get(ie).currentProgram.getUniforms();for(let vn=0;vn<rt;vn++)Is.setValue(O,"_gl_DrawID",vn),pt.render(We[vn]/_n,St[vn])}else if(j.isInstancedMesh)pt.renderInstances(et,Ct,j.count);else if(ne.isInstancedBufferGeometry){let We=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,St=Math.min(ne.instanceCount,We);pt.renderInstances(et,Ct,St)}else pt.render(et,Ct)};function at(A,J,ne){A.transparent===!0&&A.side===an&&A.forceSinglePass===!1?(A.side=Pt,A.needsUpdate=!0,Oo(A,J,ne),A.side=ai,A.needsUpdate=!0,Oo(A,J,ne),A.side=an):Oo(A,J,ne)}this.compile=function(A,J,ne=null){ne===null&&(ne=A),p=ce.get(ne),p.init(J),v.push(p),ne.traverseVisible(function(j){j.isLight&&j.layers.test(J.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),A!==ne&&A.traverseVisible(function(j){j.isLight&&j.layers.test(J.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let ie=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ee=j.material;if(Ee)if(Array.isArray(Ee))for(let Ue=0;Ue<Ee.length;Ue++){let Ve=Ee[Ue];at(Ve,ne,j),ie.add(Ve)}else at(Ee,ne,j),ie.add(Ee)}),p=v.pop(),ie},this.compileAsync=function(A,J,ne=null){let ie=this.compile(A,J,ne);return new Promise(j=>{function Ee(){if(ie.forEach(function(Ue){ue.get(Ue).currentProgram.isReady()&&ie.delete(Ue)}),ie.size===0){j(A);return}setTimeout(Ee,10)}q.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let nt=null;function xn(A){nt&&nt(A)}function Xn(){Ji.stop()}function gu(){Ji.start()}let Ji=new dd;Ji.setAnimationLoop(xn),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(A){nt=A,ge.setAnimationLoop(A),A===null?Ji.stop():Ji.start()},ge.addEventListener("sessionstart",Xn),ge.addEventListener("sessionend",gu),this.render=function(A,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(J),J=ge.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,J,D),p=ce.get(A,v.length),p.init(J),v.push(p),$.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Ae.setFromProjectionMatrix($,Vn,J.reversedDepth),H=this.localClippingEnabled,X=ee.init(this.clippingPlanes,H),m=N.get(A,M.length),m.init(),M.push(m),ge.enabled===!0&&ge.isPresenting===!0){let Ee=_.xr.getDepthSensingMesh();Ee!==null&&hl(Ee,J,-1/0,_.sortObjects)}hl(A,J,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(I,Y),Ie=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Ie&&me.addToRenderList(m,A),this.info.render.frame++,X===!0&&ee.beginShadows();let ne=p.state.shadowsArray;de.render(ne,A,J),X===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=m.opaque,j=m.transmissive;if(p.setupLights(),J.isArrayCamera){let Ee=J.cameras;if(j.length>0)for(let Ue=0,Ve=Ee.length;Ue<Ve;Ue++){let Be=Ee[Ue];_u(ie,j,A,Be)}Ie&&me.render(A);for(let Ue=0,Ve=Ee.length;Ue<Ve;Ue++){let Be=Ee[Ue];xu(m,A,Be,Be.viewport)}}else j.length>0&&_u(ie,j,A,J),Ie&&me.render(A),xu(m,A,J);D!==null&&E===0&&(Se.updateMultisampleRenderTarget(D),Se.updateRenderTargetMipmap(D)),A.isScene===!0&&A.onAfterRender(_,A,J),Me.resetDefaultState(),y=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],X===!0&&ee.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function hl(A,J,ne,ie){if(A.visible===!1)return;if(A.layers.test(J.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(J);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ae.intersectsSprite(A)){ie&&xe.setFromMatrixPosition(A.matrixWorld).applyMatrix4($);let Ue=K.update(A),Ve=A.material;Ve.visible&&m.push(A,Ue,Ve,ne,xe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ae.intersectsObject(A))){let Ue=K.update(A),Ve=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),xe.copy(A.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),xe.copy(Ue.boundingSphere.center)),xe.applyMatrix4(A.matrixWorld).applyMatrix4($)),Array.isArray(Ve)){let Be=Ue.groups;for(let Ye=0,Ze=Be.length;Ye<Ze;Ye++){let Ge=Be[Ye],et=Ve[Ge.materialIndex];et&&et.visible&&m.push(A,Ue,et,ne,xe.z,Ge)}}else Ve.visible&&m.push(A,Ue,Ve,ne,xe.z,null)}}let Ee=A.children;for(let Ue=0,Ve=Ee.length;Ue<Ve;Ue++)hl(Ee[Ue],J,ne,ie)}function xu(A,J,ne,ie){let j=A.opaque,Ee=A.transmissive,Ue=A.transparent;p.setupLightsView(ne),X===!0&&ee.setGlobalState(_.clippingPlanes,ne),ie&&oe.viewport(C.copy(ie)),j.length>0&&Fo(j,J,ne),Ee.length>0&&Fo(Ee,J,ne),Ue.length>0&&Fo(Ue,J,ne),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function _u(A,J,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new Ln(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?Oi:Tn,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let Ee=p.state.transmissionRenderTarget[ie.id],Ue=ie.viewport||C;Ee.setSize(Ue.z*_.transmissionResolutionScale,Ue.w*_.transmissionResolutionScale);let Ve=_.getRenderTarget(),Be=_.getActiveCubeFace(),Ye=_.getActiveMipmapLevel();_.setRenderTarget(Ee),_.getClearColor(U),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear(),Ie&&me.render(ne);let Ze=_.toneMapping;_.toneMapping=mi;let Ge=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),X===!0&&ee.setGlobalState(_.clippingPlanes,ie),Fo(A,ne,ie),Se.updateMultisampleRenderTarget(Ee),Se.updateRenderTargetMipmap(Ee),q.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ft=0,Ct=J.length;ft<Ct;ft++){let _t=J[ft],pt=_t.object,We=_t.geometry,St=_t.material,rt=_t.group;if(St.side===an&&pt.layers.test(ie.layers)){let _n=St.side;St.side=Pt,St.needsUpdate=!0,vu(pt,ne,ie,We,St,rt),St.side=_n,St.needsUpdate=!0,et=!0}}et===!0&&(Se.updateMultisampleRenderTarget(Ee),Se.updateRenderTargetMipmap(Ee))}_.setRenderTarget(Ve,Be,Ye),_.setClearColor(U,P),Ge!==void 0&&(ie.viewport=Ge),_.toneMapping=Ze}function Fo(A,J,ne){let ie=J.isScene===!0?J.overrideMaterial:null;for(let j=0,Ee=A.length;j<Ee;j++){let Ue=A[j],Ve=Ue.object,Be=Ue.geometry,Ye=Ue.group,Ze=Ue.material;Ze.allowOverride===!0&&ie!==null&&(Ze=ie),Ve.layers.test(ne.layers)&&vu(Ve,J,ne,Be,Ze,Ye)}}function vu(A,J,ne,ie,j,Ee){A.onBeforeRender(_,J,ne,ie,j,Ee),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(_,J,ne,ie,A,Ee),j.transparent===!0&&j.side===an&&j.forceSinglePass===!1?(j.side=Pt,j.needsUpdate=!0,_.renderBufferDirect(ne,J,ie,j,A,Ee),j.side=ai,j.needsUpdate=!0,_.renderBufferDirect(ne,J,ie,j,A,Ee),j.side=an):_.renderBufferDirect(ne,J,ie,j,A,Ee),A.onAfterRender(_,J,ne,ie,j,Ee)}function Oo(A,J,ne){J.isScene!==!0&&(J=ve);let ie=ue.get(A),j=p.state.lights,Ee=p.state.shadowsArray,Ue=j.state.version,Ve=se.getParameters(A,j.state,Ee,J,ne),Be=se.getProgramCacheKey(Ve),Ye=ie.programs;ie.environment=A.isMeshStandardMaterial?J.environment:null,ie.fog=J.fog,ie.envMap=(A.isMeshStandardMaterial?He:ze).get(A.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&A.envMap===null?J.environmentRotation:A.envMapRotation,Ye===void 0&&(A.addEventListener("dispose",pe),Ye=new Map,ie.programs=Ye);let Ze=Ye.get(Be);if(Ze!==void 0){if(ie.currentProgram===Ze&&ie.lightsStateVersion===Ue)return Mu(A,Ve),Ze}else Ve.uniforms=se.getUniforms(A),A.onBeforeCompile(Ve,_),Ze=se.acquireProgram(Ve,Be),Ye.set(Be,Ze),ie.uniforms=Ve.uniforms;let Ge=ie.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=ee.uniform),Mu(A,Ve),ie.needsLights=Dp(A),ie.lightsStateVersion=Ue,ie.needsLights&&(Ge.ambientLightColor.value=j.state.ambient,Ge.lightProbe.value=j.state.probe,Ge.directionalLights.value=j.state.directional,Ge.directionalLightShadows.value=j.state.directionalShadow,Ge.spotLights.value=j.state.spot,Ge.spotLightShadows.value=j.state.spotShadow,Ge.rectAreaLights.value=j.state.rectArea,Ge.ltc_1.value=j.state.rectAreaLTC1,Ge.ltc_2.value=j.state.rectAreaLTC2,Ge.pointLights.value=j.state.point,Ge.pointLightShadows.value=j.state.pointShadow,Ge.hemisphereLights.value=j.state.hemi,Ge.directionalShadowMap.value=j.state.directionalShadowMap,Ge.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ge.spotShadowMap.value=j.state.spotShadowMap,Ge.spotLightMatrix.value=j.state.spotLightMatrix,Ge.spotLightMap.value=j.state.spotLightMap,Ge.pointShadowMap.value=j.state.pointShadowMap,Ge.pointShadowMatrix.value=j.state.pointShadowMatrix),ie.currentProgram=Ze,ie.uniformsList=null,Ze}function yu(A){if(A.uniformsList===null){let J=A.currentProgram.getUniforms();A.uniformsList=lr.seqWithValue(J.seq,A.uniforms)}return A.uniformsList}function Mu(A,J){let ne=ue.get(A);ne.outputColorSpace=J.outputColorSpace,ne.batching=J.batching,ne.batchingColor=J.batchingColor,ne.instancing=J.instancing,ne.instancingColor=J.instancingColor,ne.instancingMorph=J.instancingMorph,ne.skinning=J.skinning,ne.morphTargets=J.morphTargets,ne.morphNormals=J.morphNormals,ne.morphColors=J.morphColors,ne.morphTargetsCount=J.morphTargetsCount,ne.numClippingPlanes=J.numClippingPlanes,ne.numIntersection=J.numClipIntersection,ne.vertexAlphas=J.vertexAlphas,ne.vertexTangents=J.vertexTangents,ne.toneMapping=J.toneMapping}function Pp(A,J,ne,ie,j){J.isScene!==!0&&(J=ve),Se.resetTextureUnits();let Ee=J.fog,Ue=ie.isMeshStandardMaterial?J.environment:null,Ve=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:os,Be=(ie.isMeshStandardMaterial?He:ze).get(ie.envMap||Ue),Ye=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Ze=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ge=!!ne.morphAttributes.position,et=!!ne.morphAttributes.normal,ft=!!ne.morphAttributes.color,Ct=mi;ie.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ct=_.toneMapping);let _t=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,pt=_t!==void 0?_t.length:0,We=ue.get(ie),St=p.state.lights;if(X===!0&&(H===!0||A!==b)){let sn=A===b&&ie.id===y;ee.setState(ie,A,sn)}let rt=!1;ie.version===We.__version?(We.needsLights&&We.lightsStateVersion!==St.state.version||We.outputColorSpace!==Ve||j.isBatchedMesh&&We.batching===!1||!j.isBatchedMesh&&We.batching===!0||j.isBatchedMesh&&We.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&We.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&We.instancing===!1||!j.isInstancedMesh&&We.instancing===!0||j.isSkinnedMesh&&We.skinning===!1||!j.isSkinnedMesh&&We.skinning===!0||j.isInstancedMesh&&We.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&We.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&We.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&We.instancingMorph===!1&&j.morphTexture!==null||We.envMap!==Be||ie.fog===!0&&We.fog!==Ee||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ee.numPlanes||We.numIntersection!==ee.numIntersection)||We.vertexAlphas!==Ye||We.vertexTangents!==Ze||We.morphTargets!==Ge||We.morphNormals!==et||We.morphColors!==ft||We.toneMapping!==Ct||We.morphTargetsCount!==pt)&&(rt=!0):(rt=!0,We.__version=ie.version);let _n=We.currentProgram;rt===!0&&(_n=Oo(ie,J,j));let Is=!1,vn=!1,Tr=!1,wt=_n.getUniforms(),Cn=We.uniforms;if(oe.useProgram(_n.program)&&(Is=!0,vn=!0,Tr=!0),ie.id!==y&&(y=ie.id,vn=!0),Is||b!==A){oe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),wt.setValue(O,"projectionMatrix",A.projectionMatrix),wt.setValue(O,"viewMatrix",A.matrixWorldInverse);let ln=wt.map.cameraPosition;ln!==void 0&&ln.setValue(O,he.setFromMatrixPosition(A.matrixWorld)),Q.logarithmicDepthBuffer&&wt.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&wt.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,vn=!0,Tr=!0)}if(j.isSkinnedMesh){wt.setOptional(O,j,"bindMatrix"),wt.setOptional(O,j,"bindMatrixInverse");let sn=j.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),wt.setValue(O,"boneTexture",sn.boneTexture,Se))}j.isBatchedMesh&&(wt.setOptional(O,j,"batchingTexture"),wt.setValue(O,"batchingTexture",j._matricesTexture,Se),wt.setOptional(O,j,"batchingIdTexture"),wt.setValue(O,"batchingIdTexture",j._indirectTexture,Se),wt.setOptional(O,j,"batchingColorTexture"),j._colorsTexture!==null&&wt.setValue(O,"batchingColorTexture",j._colorsTexture,Se));let Rn=ne.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&Z.update(j,ne,_n),(vn||We.receiveShadow!==j.receiveShadow)&&(We.receiveShadow=j.receiveShadow,wt.setValue(O,"receiveShadow",j.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Cn.envMap.value=Be,Cn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&J.environment!==null&&(Cn.envMapIntensity.value=J.environmentIntensity),vn&&(wt.setValue(O,"toneMappingExposure",_.toneMappingExposure),We.needsLights&&Lp(Cn,Tr),Ee&&ie.fog===!0&&_e.refreshFogUniforms(Cn,Ee),_e.refreshMaterialUniforms(Cn,ie,V,F,p.state.transmissionRenderTarget[A.id]),lr.upload(O,yu(We),Cn,Se)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(lr.upload(O,yu(We),Cn,Se),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&wt.setValue(O,"center",j.center),wt.setValue(O,"modelViewMatrix",j.modelViewMatrix),wt.setValue(O,"normalMatrix",j.normalMatrix),wt.setValue(O,"modelMatrix",j.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let sn=ie.uniformsGroups;for(let ln=0,ul=sn.length;ln<ul;ln++){let Ki=sn[ln];ke.update(Ki,_n),ke.bind(Ki,_n)}}return _n}function Lp(A,J){A.ambientLightColor.needsUpdate=J,A.lightProbe.needsUpdate=J,A.directionalLights.needsUpdate=J,A.directionalLightShadows.needsUpdate=J,A.pointLights.needsUpdate=J,A.pointLightShadows.needsUpdate=J,A.spotLights.needsUpdate=J,A.spotLightShadows.needsUpdate=J,A.rectAreaLights.needsUpdate=J,A.hemisphereLights.needsUpdate=J}function Dp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,J,ne){let ie=ue.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),ue.get(A.texture).__webglTexture=J,ue.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ne,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,J){let ne=ue.get(A);ne.__webglFramebuffer=J,ne.__useDefaultFramebuffer=J===void 0};let Up=O.createFramebuffer();this.setRenderTarget=function(A,J=0,ne=0){D=A,w=J,E=ne;let ie=!0,j=null,Ee=!1,Ue=!1;if(A){let Be=ue.get(A);if(Be.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(O.FRAMEBUFFER,null),ie=!1;else if(Be.__webglFramebuffer===void 0)Se.setupRenderTarget(A);else if(Be.__hasExternalTextures)Se.rebindTextures(A,ue.get(A.texture).__webglTexture,ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ge=A.depthTexture;if(Be.__boundDepthTexture!==Ge){if(Ge!==null&&ue.has(Ge)&&(A.width!==Ge.image.width||A.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(A)}}let Ye=A.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ue=!0);let Ze=ue.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ze[J])?j=Ze[J][ne]:j=Ze[J],Ee=!0):A.samples>0&&Se.useMultisampledRTT(A)===!1?j=ue.get(A).__webglMultisampledFramebuffer:Array.isArray(Ze)?j=Ze[ne]:j=Ze,C.copy(A.viewport),B.copy(A.scissor),z=A.scissorTest}else C.copy(te).multiplyScalar(V).floor(),B.copy(W).multiplyScalar(V).floor(),z=ae;if(ne!==0&&(j=Up),oe.bindFramebuffer(O.FRAMEBUFFER,j)&&ie&&oe.drawBuffers(A,j),oe.viewport(C),oe.scissor(B),oe.setScissorTest(z),Ee){let Be=ue.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+J,Be.__webglTexture,ne)}else if(Ue){let Be=J;for(let Ye=0;Ye<A.textures.length;Ye++){let Ze=ue.get(A.textures[Ye]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ye,Ze.__webglTexture,ne,Be)}}else if(A!==null&&ne!==0){let Be=ue.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Be.__webglTexture,ne)}y=-1},this.readRenderTargetPixels=function(A,J,ne,ie,j,Ee,Ue,Ve=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be){oe.bindFramebuffer(O.FRAMEBUFFER,Be);try{let Ye=A.textures[Ve],Ze=Ye.format,Ge=Ye.type;if(!Q.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=A.width-ie&&ne>=0&&ne<=A.height-j&&(A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ve),O.readPixels(J,ne,ie,j,De.convert(Ze),De.convert(Ge),Ee))}finally{let Ye=D!==null?ue.get(D).__webglFramebuffer:null;oe.bindFramebuffer(O.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(A,J,ne,ie,j,Ee,Ue,Ve=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be)if(J>=0&&J<=A.width-ie&&ne>=0&&ne<=A.height-j){oe.bindFramebuffer(O.FRAMEBUFFER,Be);let Ye=A.textures[Ve],Ze=Ye.format,Ge=Ye.type;if(!Q.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,et),O.bufferData(O.PIXEL_PACK_BUFFER,Ee.byteLength,O.STREAM_READ),A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ve),O.readPixels(J,ne,ie,j,De.convert(Ze),De.convert(Ge),0);let ft=D!==null?ue.get(D).__webglFramebuffer:null;oe.bindFramebuffer(O.FRAMEBUFFER,ft);let Ct=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ff(O,Ct,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,et),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ee),O.deleteBuffer(et),O.deleteSync(Ct),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,J=null,ne=0){let ie=Math.pow(2,-ne),j=Math.floor(A.image.width*ie),Ee=Math.floor(A.image.height*ie),Ue=J!==null?J.x:0,Ve=J!==null?J.y:0;Se.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,ne,0,0,Ue,Ve,j,Ee),oe.unbindTexture()};let Np=O.createFramebuffer(),Fp=O.createFramebuffer();this.copyTextureToTexture=function(A,J,ne=null,ie=null,j=0,Ee=null){Ee===null&&(j!==0?(Zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=j,j=0):Ee=0);let Ue,Ve,Be,Ye,Ze,Ge,et,ft,Ct,_t=A.isCompressedTexture?A.mipmaps[Ee]:A.image;if(ne!==null)Ue=ne.max.x-ne.min.x,Ve=ne.max.y-ne.min.y,Be=ne.isBox3?ne.max.z-ne.min.z:1,Ye=ne.min.x,Ze=ne.min.y,Ge=ne.isBox3?ne.min.z:0;else{let Rn=Math.pow(2,-j);Ue=Math.floor(_t.width*Rn),Ve=Math.floor(_t.height*Rn),A.isDataArrayTexture?Be=_t.depth:A.isData3DTexture?Be=Math.floor(_t.depth*Rn):Be=1,Ye=0,Ze=0,Ge=0}ie!==null?(et=ie.x,ft=ie.y,Ct=ie.z):(et=0,ft=0,Ct=0);let pt=De.convert(J.format),We=De.convert(J.type),St;J.isData3DTexture?(Se.setTexture3D(J,0),St=O.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Se.setTexture2DArray(J,0),St=O.TEXTURE_2D_ARRAY):(Se.setTexture2D(J,0),St=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,J.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,J.unpackAlignment);let rt=O.getParameter(O.UNPACK_ROW_LENGTH),_n=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Is=O.getParameter(O.UNPACK_SKIP_PIXELS),vn=O.getParameter(O.UNPACK_SKIP_ROWS),Tr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,_t.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_t.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ye),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ze),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ge);let wt=A.isDataArrayTexture||A.isData3DTexture,Cn=J.isDataArrayTexture||J.isData3DTexture;if(A.isDepthTexture){let Rn=ue.get(A),sn=ue.get(J),ln=ue.get(Rn.__renderTarget),ul=ue.get(sn.__renderTarget);oe.bindFramebuffer(O.READ_FRAMEBUFFER,ln.__webglFramebuffer),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,ul.__webglFramebuffer);for(let Ki=0;Ki<Be;Ki++)wt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.get(A).__webglTexture,j,Ge+Ki),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.get(J).__webglTexture,Ee,Ct+Ki)),O.blitFramebuffer(Ye,Ze,Ue,Ve,et,ft,Ue,Ve,O.DEPTH_BUFFER_BIT,O.NEAREST);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||ue.has(A)){let Rn=ue.get(A),sn=ue.get(J);oe.bindFramebuffer(O.READ_FRAMEBUFFER,Np),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Fp);for(let ln=0;ln<Be;ln++)wt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rn.__webglTexture,j,Ge+ln):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rn.__webglTexture,j),Cn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,sn.__webglTexture,Ee,Ct+ln):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,sn.__webglTexture,Ee),j!==0?O.blitFramebuffer(Ye,Ze,Ue,Ve,et,ft,Ue,Ve,O.COLOR_BUFFER_BIT,O.NEAREST):Cn?O.copyTexSubImage3D(St,Ee,et,ft,Ct+ln,Ye,Ze,Ue,Ve):O.copyTexSubImage2D(St,Ee,et,ft,Ye,Ze,Ue,Ve);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Cn?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(St,Ee,et,ft,Ct,Ue,Ve,Be,pt,We,_t.data):J.isCompressedArrayTexture?O.compressedTexSubImage3D(St,Ee,et,ft,Ct,Ue,Ve,Be,pt,_t.data):O.texSubImage3D(St,Ee,et,ft,Ct,Ue,Ve,Be,pt,We,_t):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ee,et,ft,Ue,Ve,pt,We,_t.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ee,et,ft,_t.width,_t.height,pt,_t.data):O.texSubImage2D(O.TEXTURE_2D,Ee,et,ft,Ue,Ve,pt,We,_t);O.pixelStorei(O.UNPACK_ROW_LENGTH,rt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_n),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Is),O.pixelStorei(O.UNPACK_SKIP_ROWS,vn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Tr),Ee===0&&J.generateMipmaps&&O.generateMipmap(St),oe.unbindTexture()},this.initRenderTarget=function(A){ue.get(A).__webglFramebuffer===void 0&&Se.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Se.setTextureCube(A,0):A.isData3DTexture?Se.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Se.setTexture2DArray(A,0):Se.setTexture2D(A,0),oe.unbindTexture()},this.resetState=function(){w=0,E=0,D=null,oe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var _o=new k;function Nn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;_o.copy(e),_o[n]=0,_o.normalize();let l=.5*o/(o+a),h=1-_o.angleTo(i)/c;return Math.sign(_o[t])===1?h*l:a/(o+a)+l+l*(1-h)}var fr=class i extends mt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new k,l=new k,h=new k(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new k,m=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[M+0]=Nn(x,l,"z","y",r,n),d[M+1]=1-Nn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[M+0]=1-Nn(x,l,"z","y",r,n),d[M+1]=1-Nn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[M+0]=1-Nn(x,l,"x","z",r,e),d[M+1]=Nn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[M+0]=1-Nn(x,l,"x","z",r,e),d[M+1]=1-Nn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[M+0]=1-Nn(x,l,"x","y",r,e),d[M+1]=1-Nn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[M+0]=Nn(x,l,"x","y",r,e),d[M+1]=1-Nn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function dr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new It,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=_d(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=_d(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function _d(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new yt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Qt=[["Pip","Fox","A fearless rookie who loves late braking and big air.","#00bbbe","#ff781e","#fff3d5"],["Brix","Bear","Calm on the grid. Ferocious in a crowd.","#ffbc13","#925437","#ffc985"],["Nova","Axolotl","The slipstream scientist. Always testing a theory.","#aa4aff","#ff92b9","#ffdad8"],["Scout","Hare","Cuts corners and takes the wildest route home.","#e8495b","#d4c7b8","#fffbe4"],["Duke","Bulldog","A gentleman on the podium, a menace on the inside line.","#3384df","#d78c54","#fbe2af"],["Suki","Cat","Purrs through the hairpins without touching the brakes.","#fa4e87","#444064","#fff1da"],["Volt","Robot","Calculates the odds. Ignores them completely.","#ffee32","#bbd3e3","#eefeff"],["Gus","Frog","Never met a ramp he could resist.","#ff7b2b","#89cf38","#ecffc7"],["Flick","Penguin","Ice specialist with a taste for long drifts.","#4c69ff","#202843","#fffcec"],["Mochi","Panda","Sleeps through qualifying. Wakes up on the final lap.","#ef4658","#fff3eb","#ffffff"],["Zig","Alien","Came for the trophies, stayed for the shortcuts.","#51ebc3","#b29aff","#ffd9f0"],["Tango","Tiger","A crowd favorite who races on instinct alone.","#248594","#ff9933","#fff6db"],["Pearl","Mouse","Fearless in the gaps between bigger karts.","#ff5599","#a8b9d2","#e2ebf4"],["Rook","Raccoon","Steals the lead one power box at a time.","#ed692b","#8a858e","#fff2d9"],["Finn","Shark","Circles the pack until the perfect moment to strike.","#3ce5ff","#5188be","#dafaff"],["Ember","Dragon","Turns every starting light into a firework show.","#faa82c","#e54130","#ffbb71"]].map(([i,e,t,n,s,r])=>({name:i,species:e,bio:t,color:n,fur:s,muzzle:r})),Wn=[["Comet 01","Formula","#fa351c","#fff3d2",.75,.67,.44,.77,.72,.78,.58,.71],["Mudcat","Monster","#ffc00e","#353034",.47,.77,.99,.46,.92,.36,.97,.84],["Lumen","Hover","#7737e6","#5dfaff",.76,.75,.32,.82,.47,.9,.68,.49],["Canyon","Buggy","#1bbe94","#ffdd67",.63,.57,.69,.75,.87,.65,.91,.76],["Viceroy","Vintage","#1764d3","#fde7ac",.57,.74,.68,.63,.74,.69,.55,.82],["Raptor","Supercar","#ed367f","#262140",.56,.95,.6,.51,.62,.81,.47,.69],["Volta","Electric","#fffbea","#20ced7",.96,.54,.33,.88,.65,.73,.5,.67],["Firefly","Sprint","#ff7020","#ffdf2c",.86,.59,.24,.95,.56,.85,.53,.57],["Polaris","Formula","#3459ef","#33efff",.67,.87,.39,.69,.58,.87,.57,.61],["Boulder","Monster","#ed474d","#ffc322",.54,.73,.93,.44,.98,.49,.87,.94],["Orbit","Hover","#49e1a9","#d040ff",.8,.68,.27,.79,.39,.99,.79,.46],["Sandstorm","Buggy","#f19818","#242f47",.68,.58,.76,.68,.97,.61,.96,.71],["Bonbon","Vintage","#fd8dbe","#fffad4",.81,.55,.57,.85,.76,.63,.67,.89],["Nightshift","Supercar","#323447","#ff872a",.5,.99,.65,.5,.77,.79,.38,.74],["Riptide","Electric","#129fda","#fffce1",.91,.65,.41,.86,.68,.66,.61,.79],["Wildfire","Sprint","#8724cb","#ffbc2e",.9,.63,.29,.89,.55,.95,.41,.52]].map(([i,e,t,n,s,r,o,a,c,l,h,u])=>({name:i,type:e,color:t,accent:n,accel:s,speed:r,weight:o,handling:a,traction:c,drift:l,suspension:h,stability:u})),Xe="#161b2b",Fc="#1c1e28",jt="#aab6cb",Bi="#fff5da",_i="#ffba26",O_=["#ff7927","#17dfff","#cb57ff","#9bff2b"],ut=Math.PI/2,Oc=2*Math.PI,Rt=[-1,1],pn=(...i)=>new k(...i),Uh=new Map;function Nh(i,e){return Uh.has(i)||Uh.set(i,e()),Uh.get(i)}function B_(i,e,t,n,s){let r=new mt(i,e,t,s,s,s),o=r.attributes.position,a=r.attributes.normal,c=pn(i,e,t).multiplyScalar(.5).addScalar(-n),l=c.clone().negate(),h=pn(),u=pn();for(let f=0;f<o.count;f++)h.fromBufferAttribute(o,f),u.copy(h).clamp(l,c),h.sub(u).normalize(),a.setXYZ(f,h.x,h.y,h.z),h.multiplyScalar(n).add(u),o.setXYZ(f,h.x,h.y,h.z);return r}function vd(i,e){let t=0,n=0;for(let[x]of i)t+=x.attributes.position.count,n+=x.index?.count??x.attributes.position.count;let s=new Float32Array(t*3),r=new Float32Array(t*3),o=new Float32Array(t*3),a=t>65535?new Uint32Array(n):new Uint16Array(n),c=new Ke,l=pn(),h=pn(),u=0,f=0;for(let[x,m,p]of i){let{position:M,normal:v,color:_}=x.attributes;c.getNormalMatrix(m);for(let S=0;S<M.count;S++){let w=(u+S)*3;if(l.fromBufferAttribute(M,S).applyMatrix4(m).toArray(s,w),h.fromBufferAttribute(v,S).applyNormalMatrix(c).toArray(r,w),_)o[w]=_.array[S*3],o[w+1]=_.array[S*3+1],o[w+2]=_.array[S*3+2];else{let E=.86+.14*h.y;o[w]=p.r*E,o[w+1]=p.g*E,o[w+2]=p.b*(E*.8+.2)}}if(x.index)for(let S of x.index.array)a[f++]=u+S;else for(let S=0;S<M.count;S++)a[f++]=u+S;u+=M.count}let d=new It;for(let[x,m]of[["position",s],["normal",r],["color",o]])d.setAttribute(x,new yt(m,3));d.setIndex(new yt(a,1));let g=new $e(d,e);return g.castShadow=!0,g.receiveShadow=!0,g}function k_(i){let e=i===2?new oo({vertexColors:!0,metalness:.21,roughness:.29,clearcoat:1,clearcoatRoughness:.19}):new Et({vertexColors:!0,metalness:.12,roughness:.42}),t=new Et({vertexColors:!0,roughness:.66});return t.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      #if NUM_DIR_LIGHTS > 0
        vec3 lightDir=directionalLights[0].direction;
        float wrap=clamp(.33-.67*dot(normal,lightDir),.0,1.);
        float edge=pow(max(0.,1.-dot(normal,normalize(vViewPosition))),2.);
        outgoingLight+=diffuseColor.rgb*vec3(.48,.225,.12)*wrap*(.24+edge);
      #endif
      #include <opaque_fragment>
    `)},{paint:e,fur:t,metal:new Et({vertexColors:!0,roughness:.26,metalness:.68}),glow:new Mt({vertexColors:!0,toneMapped:!1})}}function vi(i,e,t=0,n=0,s=0){let r=new qt;return r.name=e,r.position.set(t,n,s),i.add(r),r}function yi(i,e,t){let n=new Map,s=(f,d,g,x,m,p,M=[],v="paint")=>{let _=t[e?e===1&&v==="metal"?"paint":v:"paint"];n.has(_)||n.set(_,[]);let S=M.isQuaternion?M:new Pn().setFromEuler(new Jt(...M));n.get(_).push([f,new tt().compose(pn(g,x,m),S,pn(...p)),new Fe(d)])},r=(f,d,g,x,m,p,M,v=0,_,S)=>{if(v>0&&e>0){let w=Math.min(v,m*.48,p*.48,M*.48);s(B_(m,p,M,w,e===2?4:2),f,d,g,x,[1,1,1],_,S)}else s(Nh("box",()=>new mt),f,d,g,x,[m,p,M],_,S)},o=(f,d,g,x,m,p,M,v,_="fur",S=0)=>{let w=S||[7,12,26][e];s(Nh("s"+w,()=>new Wt(1,w,Math.ceil(w*.66))),f,d,g,x,[m,p,M],v,_)},a=(f,d,g,x,m,p,M,v="metal",_=1,S=[7,12,24][e])=>{s(Nh("c"+S+":"+_,()=>new fn(1,_,1,S)),f,d,g,x,[m,p,m],M,v)};return{add:s,bx:r,ball:o,cyl:a,rod:(f,d,g,x,m,p=1,M)=>{let v=pn(...g).sub(pn(...d)),_=v.clone().multiplyScalar(.5).add(pn(...d));a(f,..._,x,v.length(),new Pn().setFromUnitVectors(pn(0,1,0),v.normalize()),m,p,M)},ring:(f,d,g,x,m,p,M,v="metal",_=Oc)=>{let S=[8,14,32][e];s(new Yt(m,p,e===2?8:5,S,_),f,d,g,x,[1,1,1],M,v)},loft:(f,d,g="paint",x=[7,12,24][e])=>{let m=[],p=[];for(let v=0;v<d.length;v++){let[_,S,w,E=0,D=0]=d[v];for(let y=0;y<x;y++){let b=y*Oc/x;if(m.push(E+S*Math.cos(b),_,D+w*Math.sin(b)),v){let C=(v-1)*x+y,B=(v-1)*x+(y+1)%x;p.push(C,C+x,B,B,C+x,B+x)}}}for(let v=1;v<x-1;v++){let _=(d.length-1)*x;p.push(0,v,v+1,_,_+v+1,_+v)}let M=new It;M.setAttribute("position",new st(m,3)).setIndex(p),M.computeVertexNormals(),s(M,f,0,0,0,[1,1,1],[],g)},done:()=>{for(let[f,d]of n)i.add(vd(d,f))}}}function Fh(i,e,t,n,s,r){let o=pn(0,1,0).applyEuler(new Jt(...r)),a=pn(1,0,0).applyEuler(new Jt(...r));function c(h,u,f,d){let g=pn(...n).addScaledVector(a,h*s).addScaledVector(o,u*s);i.bx(t,...g,f*s,d*s,.007,0,r)}let l=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"];for(let h=0;h<2;h++){let u=String(e).padStart(2,"0")[h],f=l[u],d=(h-.5)*.71;if(u==="1"){c(d,0,.228,1),c(d-.095,.398,.31,.204);continue}for(let g of f)"adg".includes(g)?c(d,g==="a"?.4:g==="d"?-.4:0,.51,.2):c(d+("bc".includes(g)?.204:-.204),"bf".includes(g)?.21:-.21,.198,.49)}}function z_(i,e,t,n,s){let r=e%8===1,o=e%8===3,a=e%8===2,c=[];for(let l of[!1,!0])for(let h of Rt){let u=l?.91:-.93,f=h*(r?.82:.85),d=r?.535:o?.45:l?.43:.374,g=r?.52:o?.43:l?.46:.374,x=t.wheels||0,m=["#d5dfef",_i,"#45fdff","#ff5c32"][x],p=vi(i,"wheel",f,a?.42:d,u),M=yi(p,n,s),{cyl:v,ring:_,bx:S}=M,w=[0,0,ut],E=[0,ut,0],D=h*g*.5,y=[8,14,36][n];if(n===2){let b=[[.52,-.48],[.76,-.5],[.89,-.48],[.975,-.41],[1,-.31],[1,.31],[.975,.41],[.89,.48],[.74,.5],[.52,.48],[.52,-.48]].map(([C,B])=>new we(C*d,B*g));M.add(new fs(b,y),Fc,0,0,0,[1,1,1],w,"fur");for(let C of[-.22,.22])_("#0a101b",g*C,0,0,d-.002,.004,E,"fur")}else v(Fc,0,0,0,d,g,w,"fur",1,y);if(v(Xe,D*.85,0,0,d*.61,g*.18+.02,w,"metal"),v(m,D*1.012,0,0,d*.46,.018,w,a?"glow":"metal"),n){_(m,D,0,0,d*.548,.018,E,a||x===2?"glow":"metal"),v(Xe,D*1.05,0,0,d*.43,.014,w);let b=x===1?8:x===3?4:5;for(let C=0;C<b;C++){let B=C*Oc/b;S(m,D*1.085,Math.cos(B)*d*.32,Math.sin(B)*d*.32,.044,d*.39,d*.116,.008,[B,0,0],x===2?"glow":"metal")}if(v(Xe,D*1.12,0,0,d*.192,.041,w,"metal",1,6),v(x===2?m:_i,D*1.26,0,0,d*.107,.022,w,"paint",1,6),n===2){_("#41404d",D,0,0,d*.66,.004,E,"fur");for(let C of[0,Math.PI]){_(Bi,D*1.015,0,0,d*.79,.014,[C,ut,0,"XYZ"],"fur",.94);for(let B=0;B<3;B++){let z=C+.22*B+.2;S(Bi,D*1.017,d*.785*Math.cos(z),d*.785*Math.sin(z),.006,.057,.045,0,[z+.28,0,0],"fur")}}}if(r||o||x===3)for(let C=0;C<y;C+=n===2?2:1){let B=C*Oc/y;S("#282b37",0,.995*d*Math.cos(B),.995*d*Math.sin(B),g*.85,.047,.078,.01,[B,.13,0],"fur")}}a&&(p.rotation.z=h*1.15),c.push({tire:p,z:u,r:d,side:h,hover:a}),M.done()}return c}function V_(i,e,t,n,s){let{accent:r,color:o}=Wn[e],a=t.paint||o,c=yi(i,n,s),{bx:l,ball:h,cyl:u,rod:f,ring:d,loft:g}=c,x=e%8,m=e>7,p=x===3,M=x===1,v=x===2,_=x===4,S=new Fe(a),E=S.r*.3+S.g*.57+S.b*.13>.57?Xe:Bi,D=x===6||v,y=D?r:"#fff9d3",b=O_[t.exhaust||0];l(Xe,0,.235,0,1.27,.17,2.36,.09),l(a,0,.445,0,1.2,.37,2.24,.16),l(Fc,0,.72,.25,.85,.43,.88,.18,void 0,"fur"),l(Xe,0,.93,.52,.83,.75,.25,.115,[-.19,0,0],"fur"),l(r,0,1.12,.63,.72,.12,.18,.044,[-.19,0,0]),l(Xe,0,.72,-.48,.84,.16,.24,.065);for(let I of Rt){if(n)for(let Y of[-.93,.91])f(jt,[I*.32,.58,Y+.23],[I*.8,.34,Y],.05),f(Xe,[I*.38,.26,Y-.22],[I*.86,.36,Y],.055);if(l(a,I*.525,.65,.035,.147,.24,1.16,.061),l(r,I*.532,.755,.035,.125,.042,1.05,.019),l(a,I*.725,.44,0,.535,.48,.965,.119),l(Xe,I*.74,.455,-.433,.4,.3,.13,.044),l(Xe,I*.74,.226,0,.547,.07,1.01,.026),n){l(r,I*.996,.34,-.012,.012,.084,.73,.004,[.09,0,0]);for(let Y=-1;Y<2;Y++)l(jt,I*.74,.45+Y*.053,-.504,.29,.017,.014,0,[],"metal");for(let Y=-1;Y<2;Y++)l(Xe,I*.749,.683,Y*.075+.1,.222,.016,.041,.006);Fh(c,e+1,E,[I*.996,.532,0],.176,[0,I*ut,0])}}let C=-.318;l(a,0,.461,-.976,.695,.462,1.105,.116,[C,0,0]);let B=(I,Y)=>[I*Math.cos(C)-Y*Math.sin(C)+.461,I*Math.sin(C)+Y*Math.cos(C)-.976],z=t.decal||0;if(n){let[I,Y]=B(.236,-.031);if(z===0||z===1)for(let ae of Rt)l(z?E:r,ae*(z?.196:.255),I,Y,z?.076:.046,.013,.96,.005,[C,0,0]);else if(z===2)for(let ae of Rt)for(let Ae=0;Ae<12;Ae++)l(E,ae*(.219+.066*(Ae%2)),...B(.236,Ae*.07-.416),.07,.01,.07,0,[C,0,0]);else for(let ae of Rt)for(let Ae=0;Ae<3;Ae++)l(_i,.225*ae,...B(.236,Ae*.238-.28),.071,.012,.27,0,[C,.42*ae,0,"XYZ"]);let[te,W]=B(.25,-.119);Fh(c,e+1,E,[0,te,W],z===1?.22:.3,[C-ut,0,Math.PI]),l(Xe,0,...B(.246,.248),.226,.017,.074,.004,[C,0,0]);for(let ae=-1;ae<2;ae++)l(ae===0?r:Bi,ae*.063,...B(.26,.248),.042,.014,.051,0,[C,.3,0]);for(let ae of Rt)for(let Ae=0;Ae<3;Ae++)l(Xe,ae*.348,.514-Ae*.021,-.76-Ae*.082,.012,.136,.045,.004,[.32,0,0])}l(Xe,0,.181,-1.437,1.85,.102,.31,.044),l(a,0,.248,-1.428,1.78,.118,.255,.049,[-.13,0,0]),l(Xe,0,.383,1.062,1.262,.425,.387,.065),l(Xe,0,.175,1.108,1.394,.12,.474,.05),l(a,0,.686,.95,1.04,.355,.569,.112);for(let I of Rt){if(l(a,I*.862,.291,-1.436,.085,.228,.355,.039),l(r,I*.599,.26,-1.555,.284,.047,.021,.007),n){l(jt,I*.539,.363,1.268,.027,.285,.065,.005,[],"metal");for(let Y=0;Y<3;Y++)l(jt,I*.091*Y+I*.083,.376,1.261,.049,.238,.035,.01,[],"metal")}u(jt,I*.369,.418,1.31,.153,.313,[ut,0,0]),u(Xe,I*.369,.418,1.446,.123,.068,[ut,0,0],"fur"),u(b,I*.369,.418,1.482,.069,.009,[ut,0,0],"glow"),n&&d("#565969",I*.369,.418,1.416,.152,.015)}if(![1,3,4,6].includes(x)){let I=e===8?1.33:1.139,Y=x===5?1.76:1.592;l(a,0,I,1.212,Y,.12,.438,.049,[-.178,0,0]),l(Xe,0,I-.124,1.184,Y*.98,.062,.349,.029,[.04,0,0]),l(r,0,I+.013,1.434,Y*.94,.051,.022,.008);for(let te of Rt)if(l(Xe,te*.407,.885,1.139,.083,I-.557,.213,.024,[.252,0,0]),l(a,te*Y*.493,I-.005,1.198,.068,.326,.548,.032,[-.17,0,0]),l(r,te*(Y*.5+.024),I-.018,1.198,.021,.071,.436,.007,[-.17,0,0]),n)for(let W=0;W<3;W++)l(r,te*(.51+W*.066),I+.062,1.212,.034,.016,.335,0,[-.178,te*.195,0])}if(x===0)for(let I of Rt)l(Xe,I*.515,.337,-1.413,.598,.061,.211,.028,[-.23,0,0]),l(r,I*.515,.37,-1.408,.399,.021,.089,.008,[-.23,0,0]),n&&(f(Xe,[I*.512,.64,-.362],[I*.722,.846,-.424],.023),l(a,I*.749,.857,-.414,.228,.127,.134,.057,[0,I*.155,0]),l(jt,I*.75,.853,-.362,.185,.086,.032,.015,[0,I*.155,0],"metal")),m&&(l(r,I*.394,.665,-.798,.106,.18,.72,.04,[-.291,0,I*.41]),l(a,I*.591,1.011,.599,.076,.631,.344,.035,[.318,0,I*.12]));if(M||p){l(a,0,.514,-.947,1.12,.467,.927,.083),l(Xe,0,.525,-1.39,1.11,.332,.21,.058),l(jt,0,.288,-1.532,1.65,.175,.156,.052,[],"metal");for(let I of Rt)l(a,I*.776,.588,-.001,.349,.578,.724,.057),u(y,I*.402,.554,-1.487,.106,.115,[ut,0,0],"glow"),f(Xe,[I*.498,.624,.463],[I*.55,1.287,.913],.061),f(Xe,[I*.51,1.287,.913],[I*.457,.576,1.273],.056),f(jt,[I*.463,.282,-1.542],[I*.291,.726,-1.474],.032),m&&(u(jt,I*.523,1.125,1.097,.072,.791),u(Xe,I*.523,1.524,1.097,.056,.011));if(f(Xe,[-.577,1.287,.913],[.577,1.287,.913],.062),M){l(r,0,.747,-.931,.52,.089,.431,.042);for(let I=-2;I<=2;I++)l(jt,I*.095,.52,-1.501,.048,.217,.047,.009,[],"metal")}else{u(Fc,0,1.028,1.264,.413,.229,[ut,0,0],"fur"),u(r,0,1.028,1.393,.231,.05,[ut,0,0]);for(let I=-2;I<=2;I++)u(y,I*.2,1.316,.965,.071,.075,[ut,0,0],"glow")}}if(_){for(let I of Rt){for(let Y of[-.926,.926])h(a,I*.839,.662,Y,.277,.242,.477,void 0,"paint"),l(r,I*.839,.739,Y,.059,.059,.915,.028);u(jt,I*.474,.627,-1.129,.183,.427,[ut,0,0]),u(y,I*.474,.627,-1.354,.154,.065,[ut,0,0],"glow"),l(a,I*.418,.614,1.154,.117,m?.57:.867,.427,.052,[.377,0,0])}l(jt,0,.408,-1.498,1.405,.102,.126,.045,[],"metal"),l(Xe,0,.588,-1.407,.444,.453,.215,.098);for(let I=-2;I<=2;I++)l(jt,I*.073,.588,-1.523,.03,.337,.031,.013,[],"metal");m&&h(r,0,.823,1.082,.564,.292,.31)}if(D||x===5)for(let I of Rt){let Y=m?.711:.823;l(a,I*.649,.692,-.917,.622,.243,1.091,.114,[-.318,0,0]),l(Xe,I*.649,.579,-1.385,.533,.157,.096,.036,[0,0,I*.144]),l(y,I*.649,.579,-1.436,.463,.055,.021,.009,[0,0,I*.144],"glow"),l(a,I*.75,.785,Y,.494,.288,1.075,.12,[.163,0,0]),l(r,I*.968,.826,.828,.067,.141,.983,.027,[.165,0,0]),v&&(l(r,I*.76,.347,0,.53,.073,2.024,.033,[],"glow"),u(Xe,I*.769,.682,1.036,.211,.834,[ut,0,0]),d(r,I*.769,.682,1.459,.175,.047,[],"glow")),m&&l(a,I*.826,.884,.933,.067,.65,.555,.03,[.413,0,I*.29])}if(x===7){for(let I of Rt){for(let Y=0;Y<(m?3:2);Y++){let te=.026+Y*.139;f(jt,[I*.671,.634,te],[I*.754,.904,te+.064],.058),u(Xe,I*.754,.905,te+.064,.048,.017,[.212,0,0])}l(r,I*.699,.654,-.667,.229,.089,.92,.043,[.034,I*.449,0])}u(r,0,.522,-1.364,.239,.216,[ut,0,0]),u(Xe,0,.522,-1.484,.18,.055,[ut,0,0])}c.done();let P=vi(i,"stop lights"),R=yi(P,n,s);for(let I of Rt)R.bx("#ff2711",I*.318,.719,1.244,.32,.109,.048,.022,[],"glow");R.done();let F=vi(i,"exhaust",0,.418,1.47),V=yi(F,n,s);for(let I of Rt)V.cyl(b,I*.369,0,.382,.022,.76,[ut,0,0],"glow",6,8),V.cyl("#fff3c0",I*.369,0,.168,.039,.35,[ut,0,0],"glow",4,8);return V.done(),{lamp:P,flames:F}}function H_(i,e,t,n,s){let{fur:r,muzzle:o,color:a}=Qt[e],c=[a,"#22273a","#fffaf2","#ffb523"][t.outfit||0],l=t.outfit===2?a:Bi,h=vi(i,"driver",0,.658,.039),u=yi(h,n,s);u.ball(c,0,.267,.022,.331,.38,.279),u.bx(Xe,0,.285,-.229,.052,.344,.055,.019),u.ring(Xe,0,.522,0,.252,.057,[ut,0,0],"fur");for(let y of Rt)u.ball(Xe,y*.19,.088,-.28,.136,.122,.309),u.rod(l,[y*.17,.384,-.179],[y*.178,.126,-.211],.036,"fur");u.done();let f=[];for(let y of Rt){let b=vi(h,"arm",y*.267,.375,-.032),C=yi(b,n,s);C.rod(c,[0,0,0],[y*.14,-.166,-.176],.111,"fur"),C.ball(c,y*.134,-.147,-.168,.111,.11,.111),C.rod(l,[y*.139,-.165,-.172],[y*.069,-.048,-.35],.096,"fur",1.1),C.rod(Xe,[y*.102,-.082,-.301],[y*.079,-.04,-.365],.102,"fur"),C.ball(l,y*.049,-.005,-.404,.123,.121,.127),C.ball(l,-y*.029,.027,-.391,.067,.068,.079),n&&C.ball(c,y*.134,.015,-.429,.046,.071,.078),C.done(),f.push(b)}let d=vi(i,"steering",0,1.012,-.418),g=yi(d,n,s);g.ring(Xe,0,0,0,.302,.043,[],"fur"),g.bx(jt,0,0,0,.584,.068,.046,.023,[],"metal"),g.cyl(Xe,0,0,0,.116,.141,[ut,0,0]),g.cyl(_i,0,0,-.08,.071,.027,[ut,0,0],"paint"),g.bx(_i,0,.3,0,.058,.093,.095,.026),g.done();let x=vi(h,"helmet",0,.922,-.01),m=yi(x,n,s),{ball:p,bx:M,cyl:v,ring:_,rod:S,loft:w}=m;p(Xe,0,.006,.024,.57,.546,.573,[],"fur"),p(c,0,.053,.082,.602,.574,.591,[],"paint");for(let y of Rt)v(Xe,y*.537,-.042,-.009,.205,.122,[0,0,ut]),v(c,y*.587,-.042,-.009,.174,.091,[0,0,ut],"paint"),v(l,y*.635,-.042,-.009,.109,.017,[0,0,ut]),n&&v(_i,y*.651,-.042,-.009,.069,.027,[0,0,ut],"paint",1,6);if(n){for(let y of Rt)m.add(new Yt(1,.032,6,30,3.92),l,y*.083,.054,.083,[.571,.557,.76],[-.637,ut,0],"paint");v(Xe,0,.04,.666,.161,.045,[ut,0,0]),v(_i,0,.04,.694,.129,.021,[ut,0,0],"paint"),Fh(m,e+1,Xe,[0,.04,.714],.124,[0,0,0])}p(r,0,-.021,-.157,.512,.479,.486,[],"fur"),p(o,0,-.236,-.331,.449,.254,.339);for(let y of Rt){if(p(o,y*.245,-.189,-.397,.227,.151,.19,[0,0,y*.225]),e===0||e===5||e===11||e===13){let b=e===5,C=b?.85:1;w(r,[[.289,.188,.132,y*.316,-.108],[.419,.202,.137,y*.37,-.11],[.557,.15,.111,y*.433,-.087],[.709*C,.092,.084,y*.487,-.051]],"fur"),w(b?r:Xe,[[.707*C,.093,.084,y*.487,-.051],[.79*C,.058,.055,y*.524,-.029],[.838*C,.018,.021,y*.539,-.017]],"fur"),w(o,[[.387,.136,.044,y*.375,-.211],[.54,.102,.046,y*.423,-.187],[.757*C,.007,.018,y*.514,-.114]],"fur"),n&&p("#ff9278",y*.429,.529*C,-.222,.053,.112*C,.018,[.408,.012,-y*.42]),e===0&&(S(o,[y*.34,-.243,-.404],[y*.56,-.102,-.39],.011,"fur",11),S(o,[y*.321,-.254,-.417],[y*.507,-.245,-.415],.009,"fur",10))}if(e===4&&(p("#824126",y*.466,.211,-.25,.118,.232,.109,[.394,0,y*.474]),p(o,y*.128,-.226,-.608,.141,.131,.097),S(Bi,[y*.112,-.304,-.688],[y*.118,-.223,-.709],.007,"fur",5)),[1,9,12].includes(e)){let b=e===12?.266:.184;p(e===9?Xe:r,y*.441,.409,-.046,b,b,.117),p(e===9?"#835656":"#ff9787",y*.441,.416,-.127,b*.66,b*.71,.052)}if(e===3&&(p(r,y*.317,.633,-.039,.134,.417,.112,[.419,0,-y*.23]),p("#ff94ab",y*.317,.655,-.135,.076,.316,.064,[.419,0,-y*.23])),e===2)for(let b=0;b<3;b++)S("#e7397b",[y*.461,.084,-.129],[y*(.794-b*.081),.017+b*.259,-.094],.048,"fur",1.7),p("#ff83a9",y*(.794-b*.081),.017+b*.259,-.094,.09,.074,.088);if((e===9||e===13)&&p(Xe,y*.215,.008,-.519,.215,.207,.106,[0,y*-.33,y*.436]),e===11)for(let b=0;b<3;b++)p(Xe,y*.394,.22-b*.102,-.395,.112,.022,.065,[.12,y*.39,-y*.13]);e===7&&p(r,y*.221,.324,-.473,.213,.209,.188),e===10&&(S(r,[y*.241,.395,0],[y*.343,.742,0],.027,"fur"),p("#94ff88",y*.343,.742,0,.102,.101,.102,[],"glow")),e===15&&(w(_i,[[.359,.172,.117,y*.357,-.029],[.609,.116,.091,y*.438,-.027],[.869,.012,.009,y*.468,.156]],"paint"),S(Bi,[y*.143,-.292,-.667],[y*.147,-.178,-.678],.009,"fur",5))}e===14&&w(r,[[.45,.108,.334,0,.127],[.706,.078,.193,0,.241],[.895,.021,.039,0,.368]],"fur"),e===6&&(M(Xe,0,.01,-.601,.855,.416,.17,.078),S(jt,[0,.46,0],[0,.823,0],.024),p(_i,0,.834,0,.094,.096,.095,[],"glow"));let E=vi(x,"eyes"),D=yi(E,n,s);for(let y of Rt){let b=e===7?.322:.038,C=e===7?-.609:e===6?-.696:-.582;e!==6&&D.ball("#fffdf2",y*.197,b,C,.135,.182,.075,[.019,-y*.317,-y*.074]),D.ball(e===6?"#36f4ed":Xe,y*.18,b,C-.052,.091,.134,.044,[.019,-y*.288,-y*.071],e===6?"glow":"fur"),n&&(D.ball(e===0?"#12626c":"#985326",y*.18,b-.024,C-.073,.077,.095,.023,[.019,-y*.288,0]),D.ball("#151325",y*.173,b+.006,C-.084,.062,.097,.024),D.ball("#ffffff",y*.18-.025,b+.059,C-.111,.029,.036,.012,[],"glow",9),D.ball("#ffffff",y*.18+.029,b-.023,C-.111,.013,.014,.009,[],"glow",7)),[6,7].includes(e)||p(Xe,y*.198,.227,-.553,.137,.041,.035,[0,-y*.375,y*.241])}if(D.done(),e===8)p("#ffb221",0,-.148,-.657,.161,.087,.133),p("#fa8621",0,-.207,-.643,.14,.058,.124);else if([2,6,7,10,14].includes(e)){if(p(Xe,0,-.244,-.655,.178,.061,.024),p("#ef7390",0,-.261,-.674,.126,.029,.012),e===14)for(let y=-2;y<=2;y++)S(Bi,[y*.053,-.195,-.682],[y*.053,-.256,-.683],.004,"fur",6,4)}else{p(Xe,0,-.234,-.654,.115,.067,.031),p("#f76a78",0,-.253,-.678,.069,.031,.012);for(let y of Rt)if(p(o,y*.078,-.172,-.645,.142,.088,.092),n)for(let b=0;b<3;b++)p("#ac6134",y*(.125+b*.024),-.153-b%2*.032,-.731+b*.01,.011,.011,.01,[],"fur",7);p(e===12?"#ff6376":Xe,0,-.107,-.716,.102,.07,.072,[],"paint")}return m.done(),{head:x,body:h,hands:f,steering:d,gaze:E}}function ki(i,e,t={},n=1){let s=new qt,r=k_(n);s.name=Qt[i].name+" / "+Wn[e].name;let o=vi(s,"sprung chassis"),a=z_(s,e,t,n,r),{lamp:c,flames:l}=V_(o,e,t,n,r),h=H_(o,i,t,n,r),u=e%8===1?.156:e%8===3?.06:e%8===2?.094:0;if(o.position.y=u,c.scale.y=.94,l.visible=!1,n)s.userData.rig={...h,frame:o,tires:a,lamp:c,flames:l,id:i,vehicle:e,ride:u,spin:0,victory:t.victory||0},n===1&&r.metal.dispose();else{let f=[];s.updateMatrixWorld(),s.traverseVisible(g=>{g.isMesh&&f.push([g.geometry,g.matrixWorld])});let d=vd(f,r.paint);s.traverse(g=>g.geometry?.dispose()),s.clear().add(d);for(let g of["metal","fur","glow"])r[g].dispose()}return s}function pr(i,{time:e=0,dt:t=0,speed:n=0,steer:s=0,drift:r=0,brake:o=!1,air:a=!1,boost:c=!1,hit:l=!1,look:h=0,win:u=!1,power:f=!1,compression:d=0,accel:g=0,lowgrav:x=!1}={}){let m=i.userData.rig;if(!m)return;let{frame:p,body:M,head:v,hands:_,steering:S,gaze:w,lamp:E,flames:D,id:y,ride:b,victory:C}=m,B=e+y*.489,z=Math.sin(B*8.45),U=f?Math.sin(B*12+y):0,P=s*.082+r*.112,R=Math.sin(B*(1.8+.053*y)),F=l?Math.sin(B*37)*.18:0;m.lift=(m.lift||0)+((x?1:0)-(m.lift||0))*(1-Math.exp(-t*8));let V=m.vehicle%8===2;p.position.y=b+m.lift*.31-d*.089+Math.min(Math.abs(n),30)*4e-4*Math.sin(e*31)+(V?R*.052:0),p.rotation.set(g*.042+F,0,P*.453),M.position.y=.658+R*.009+(u?.074*(z+1):0),M.rotation.set(.024*R+(l?.21:0)+U*.099,u&&C===2?.27*z:0,-P+F+(u&&C===2?.196*z:0)),v.rotation.set(.035*R+(a?.146:0)+(l?.31:0),-.567*h-.266*s+.043*R+U*.125,-.49*P+F-.038*Math.cos(B*1.83)+(u?.154*z:0)),w.scale.y=1-.923*Math.pow(Math.max(0,Math.cos(B*1.777+.63)),640),S.rotation.set(-.467,0,-s*.614),_.forEach((I,Y)=>{let te=Y?1:-1,W=u&&(C>=2||Y===1),ae=f&&Y===y%2;I.rotation.set(W?1.53+z*(C===0?.076:.384):ae?.931+.33*U:-te*s*.334,0,W?te*(C===1?.8*z:.164):ae?.527*te*Math.cos(B*(4+y*.5)):0)}),E.scale.y=o?1.02:.942,E.position.y=o?-.012:.042,E.scale.x=o?1:.8,E.children[0].material.color.setScalar(o?5:.58),D.visible=!!c,D.scale.z=1+.24*Math.sin(e*68),m.spin+=n*t;for(let{tire:I,z:Y,r:te,side:W,hover:ae}of m.tires)I.position.y=m.lift*.16+(ae?.445+R*.046:te-(a?.057:0)),I.rotation.set(-m.spin/te,Y<0?-s*.408:0,ae?W*1.15:P*.152+W*m.lift*1.3,"YZX")}function zi(i){let e=new Set;i.traverse(t=>{if(t.isMesh){t.geometry.dispose();for(let n of Array.isArray(t.material)?t.material:[t.material])e.add(n)}}),e.forEach(t=>t.dispose()),i.clear(),delete i.userData.rig}var G_=[16758047,11325174,15041602],Oh=1582681,Bc=16774615,W_=Math.PI/2,X_=Math.PI*2;function yd(i,e,t){let n=new bn,s=new di(-1,1,1,-1,.1,90);s.position.set(0,7.57,25),s.lookAt(0,3.32,0);let r=new dn(16773596,2.64);r.position.set(-4,9,6),r.castShadow=!0,Object.assign(r.shadow.camera,{top:8,bottom:-5,left:-7,right:7,near:.1,far:30}),r.shadow.camera.updateProjectionMatrix(),r.shadow.mapSize.setScalar(1024),r.shadow.bias=-34e-5,r.shadow.normalBias=.014;let o=new dn(16772860,3.81);o.position.set(4,4,-4),n.add(r,o,new fi(16777211,12761599,1.95));let a={phase:{value:0},aspect:{value:1},span:{value:10}},c=new $e(new Gt(2,2),new Bt({uniforms:a,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.99,1.);}",fragmentShader:`
    varying vec2 v;
    uniform float phase,aspect,span;
    void main(){
      vec2 d=(v-vec2(.73,.56))*vec2(aspect,1.);
      float theta=atan(d.y,d.x),r=length(d);
      float beam=smoothstep(.05,.12,sin(17.*theta+phase*.42));
      vec3 dusk=mix(vec3(.11,.09,.48),vec3(.16,.35,.99),v.y);
      vec3 col=mix(vec3(.15,.99,1.),dusk,smoothstep(.05,.65,r));
      col+=beam*.072*(1.-smoothstep(.0,.74,r));
      float y=v.y-(.5-3.40/span);
      float floorLine=1.-smoothstep(-.01,.01,y);
      vec2 tile=vec2((d.x+.23*d.y)*12.,v.y*30.);
      float check=mod(floor(tile.x)+floor(tile.y),2.);
      col=mix(col,mix(vec3(.065,.068,.282),vec3(.136,.159,.534),clamp(1.+y*5.,0.,1.))+check*.045,floorLine);
      col+=vec3(.366,.718,1.)*exp(-120.*abs(y));
      col*=1.-.74*exp(-abs(y)*span*3.2)*(1.-smoothstep(4.46,5.47,abs(d.x*span)));
      gl_FragColor=vec4(col,1.);
    }`}));c.frustumCulled=!1,c.renderOrder=-100,n.add(c);let l=[],h=[];function u(S,w,E,D,y,b=0,C=0,B=0){S.index&&(S=S.toNonIndexed()),S.rotateX(b).rotateZ(B).rotateY(C).translate(E,D,y);let z=new Fe(w),U=new Float32Array(S.attributes.position.count*3);for(let P=0;P<U.length;P+=3)z.toArray(U,P);S.setAttribute("color",new yt(U,3)),l.push(S)}function f(S,w,E,D,y,b,C,B=0,z=0){u(B?new fr(y,b,C,2,B):new mt(y,b,C),S,w,E,D,0,0,z)}function d(){let S=new $e(dr(l),new Et({vertexColors:!0,metalness:.245,roughness:.31}));return S.receiveShadow=!0,l.forEach(w=>w.dispose()),l.length=0,n.add(S),S}for(let S=0;S<3;S++){let z=function(R,F,V,I,Y=0){f(Oh,w+R*B,C+F*B,E+1.964,V*B,I*B,.127,.03,Y)},w=[0,-3.22,3.22][S],E=S===0?.326:0,D=[2.67,1.98,1.57][S],y=G_[S],b=S===0?3.37:2.96;f(Oh,w,(D-.25)/2,E,b-.03,D-.25,3.648,.085),f(y,w,D-.105,E,b,.21,3.69,.086),f(y,w,D/2-.025,E+1.8,b-.15,D-.52,.204,.102),f(y,w,.112,E,b,.198,3.684,.06);for(let R=0;R<12;R++)f(R%2?Oh:Bc,w+(R-5.5)*b/12,.156,E+1.849,b/12,.172,.022);let C=D/2-.014,B=S===0?1.25:S===1?1:.82;if(S===0)z(.02,0,.244,.954),z(-.095,.29,.446,.22,.55),z(.014,-.398,.522,.174);else{for(let R of[-1,0,1])z(0,.385*R,.663,.212);for(let R of[-1,1])z(S===2?.225:R*.225,R*.196,.214,.463)}for(let R of[-1,1])for(let F=0;F<5;F++)u(new Wt(.1,8,6).scale(.676*B,1.56*B,.448),Bc,w+R*B*(.59+.221*Math.sin(F*.54)),C+B*(-.374+F*.17),E+1.926,0,0,R*(.863-.207*F));let U=e[S],P=ki(U.driver,U.vehicle,U.id===0?t:{victory:S===0?3:1},S===0?2:1);P.position.set(w,D+.017,E),P.rotation.y=Math.PI+[.075,.219,-.219][S],P.scale.setScalar(S===0?1.1:.926),n.add(P),h.push(P)}d();let g=16759834;u(new fs([[.014,-.48],[.39,-.48],[.394,-.413],[.242,-.36],[.084,-.31],[.085,-.186],[.285,-.125],[.466,.13],[.512,.427],[.456,.43],[.41,.16],[.257,-.062],[.008,-.109]].map(([S,w])=>new we(S,w)),32),g,0,0,0),u(new Yt(.486,.044,8,32),Bc,0,.421,0,W_);for(let S of[-1,1])u(new Yt(.222,.049,8,22),g,S*.489,.135,0);function x(S,w,E,D,y){let b=new Ui;for(let C=0;C<10;C++){let B=C*X_/10,z=D*(C%2?.487:1);b[C?"lineTo":"moveTo"](Math.sin(B)*z,Math.cos(B)*z)}u(new us(b,{depth:.043,bevelSize:.018,bevelThickness:.018,bevelSegments:1}),S?g:Bc,S,w,E,0,0,y)}x(0,.175,.484,.166,.03);for(let S of[-1,1])x(S*1.184,.008,0,.228,-S*.262),x(S*1.697,-.172,0,.108,-S*.522);let m=d(),p=[7733247,16771668,16732009,16777215,7995209,16744652],M=new Hn(new mt(.068,.154,.008),new Mt({toneMapped:!1}),354),v=Array.from({length:M.count},(S,w)=>(M.setColorAt(w,new Fe(p[w%p.length])),[Math.random(),Math.random(),Math.random(),Math.random()])),_=new gt;return M.frustumCulled=!1,n.add(M),{draw(S,w,E){let{width:D,height:y}=i.domElement,b=D/y,C=Math.max(8.31,19.42/b),B=C*b;s.left=-B*.73,s.right=B*.27,s.top=C/2,s.bottom=-C/2,s.updateProjectionMatrix();let z=E.reduced?.218:S;a.phase.value=z,a.aspect.value=b,a.span.value=C,m.position.set(0,6.326+Math.sin(z*2.61)*.097,0),m.rotation.y=.298*Math.sin(z*1.635),m.rotation.z=.039*Math.cos(z*2.34),h.forEach((U,P)=>{pr(U,{dt:w,time:z+P*.427,win:!0,steer:.12*Math.sin(z*2.1+P),look:.28*Math.cos(z+2*P)});let R=U.userData.rig;R.hands.forEach((F,V)=>{if(!V&&R.victory<2)return;let I=V?1:-1,Y=R.victory===1?.35*Math.sin(9*z+P):.11*Math.sin(6*z+P);F.rotation.set(F.rotation.x,0,-I*(.925+Y),"ZXY")})}),M.count=E.quality===0?132:v.length;for(let U=0;U<M.count;U++){let[P,R,F,V]=v[U];_.position.set((P-.66)*B+.42*Math.sin(z*2+P*111),3.4+C*(.53-(R+z*(1.56+V*1.4)/C)%1),F*9-7),_.rotation.set(V*27+z*3.542,P*12+z*4.33,R*6+z*2.17),_.scale.setScalar(.69+.56*V),_.updateMatrix(),M.setMatrixAt(U,_.matrix)}M.instanceMatrix.needsUpdate=!0,i.setRenderTarget(null),i.render(n,s)},dispose(){h.forEach(zi),n.traverse(S=>{S.isMesh&&(S.geometry.dispose(),S.material.dispose())}),M.dispose(),r.shadow.dispose(),n.clear()}}}var kc=class extends bn{constructor(){super();let e=new mt;e.deleteAttribute("uv");let t=new Et({side:Pt}),n=new Et,s=new co(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new $e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Hn(e,n,6),a=new gt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new $e(e,mr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new $e(e,mr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new $e(e,mr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new $e(e,mr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new $e(e,mr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new $e(e,mr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function mr(i){return new ui({color:0,emissive:16777215,emissiveIntensity:i})}function Md(i){let e=new bn,t=new Ot(34,1,.08,220),n=new kc,s=new hr(i),r=s.fromScene(n,.04);s.dispose(),n.dispose(),e.environment=r.texture,e.environmentIntensity=.62,e.fog=new as(9887743,.025);let o=new $e(new Wt(150,36,22),new Bt({side:Pt,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p;
    void main(){vec3 n=normalize(p);float h=max(.0,n.y);
    vec3 color=mix(vec3(.76,.97,1.),vec3(.045,.72,.985),smoothstep(-.04,.14,h));
    color=mix(color,vec3(.09,.34,.93),smoothstep(.10,.41,h));
    float g=distance(n,normalize(vec3(.52,.27,-1.)));
    color+=vec3(1.,.82,.5)*(.8*exp(-g*14.)+.9*exp(-g*100.));gl_FragColor=vec4(color,1.);}`}));e.add(o);let a=new dn(16773325,2.55);a.position.set(-4,7,3.5),a.castShadow=!0,Object.assign(a.shadow.camera,{left:-3.8,right:3.8,top:3.8,bottom:-3.8,near:.5,far:18}),a.shadow.camera.updateProjectionMatrix(),a.shadow.mapSize.setScalar(1024),a.shadow.bias=-35e-5,a.shadow.normalBias=.013;let c=new dn(16775382,3.1);c.position.set(5,3,-5),e.add(new fi(16776191,11575760,1.18),a,c);let l=11821;function h(){return l=l*16807%2147483647,l/2147483647}let u=new mt,f=new Wt(1,12,8),d=new so(1,1),g=[];function x(X,H,$,he,xe,ve,Ie,Oe,O=0,fe=0,q=0){let Q=X.index?X.toNonIndexed():X.clone();Q.deleteAttribute("uv");let oe=new Fe(H),ye=new Float32Array(Q.attributes.position.count*3);for(let ue=0;ue<ye.length;ue+=3)oe.toArray(ye,ue);Q.setAttribute("color",new yt(ye,3)),Q.scale(ve,Ie,Oe).rotateX(O).rotateZ(q).rotateY(fe).translate($,he,xe),g.push(Q)}let m=(...X)=>x(u,...X),p=(...X)=>x(f,...X),M=document.createElement("canvas");M.width=M.height=512;let v=M.getContext("2d"),_=v.createImageData(512,512);for(let X=0;X<_.data.length;X+=4){let H=(h()-.5)*19+(h()-.5)*8;_.data.set([87+H,96+H,121+H,255],X)}v.putImageData(_,0,0);let S=new Yn(M);S.colorSpace=Ft,S.wrapS=S.wrapT=ci,S.repeat.set(7,7),S.anisotropy=4;let w=new $e(new Gt(48,48),new Et({map:S,roughness:.87}));w.rotation.x=-Math.PI/2,w.receiveShadow=!0,e.add(w);function E(X,H,$,he,xe,ve=.27){m(X,H,.004,$,he,.008,xe,0,ve)}for(let X=-12;X<=12;X++)E(X%2?15808054:16777215,X*.97,-2.72-X*.27,1.02,.76),E(15858431,X*2,-2.17-X*.55,2.03,.07),E(1690589,X*2,-3.5-X*.55,2.04,.81);for(let X=-1;X<=1;X++){let H=X*4.3,$=1.59-X*1.19;E(16775663,H,$,3.31,.085);for(let he of[-1,1])E(16775663,H+he*1.58-.065,$-he*.44-.26,.09,.58)}for(let X=0;X<3;X++)for(let H=-16;H<=16;H++)(H+X)%2===0&&E(14805237,H*.38,2.35+X*.4-H*.105,.39,.39);m(51145,0,-.24,-26,120,.3,45);for(let X=0;X<140;X++)m(X%3?5762543:16449535,h()*45-30,-.08,-5-h()*13,.5+h()*2,.015,.07);for(let X=0;X<28;X++){let H=h()*102-72,$=-49-h()*25,he=1+h()*3;x(d,2259612,H,0,$,5+h()*10,he,7),x(d,4503938,H,he*.58,$,6,he*.55,6)}for(let X=0;X<26;X++){let H=h()*56-38,$=-24-h()*13,he=h()*3.1+1.5;if(!(H>-11&&H<3)){m(16775658,H,he/2,$,1.6,he,2);for(let xe=.4;xe<he;xe+=.65)m(2660552,H,xe,$+1.04,1.42,.36,.08);m(X%2?2409690:16737627,H,he,$,1.68,.15,2.1)}}for(let X=0;X<28;X++){let H=h()*180-123,$=h()*6+1.25,he=-47-h()*35,xe=h()*2+1;for(let ve=-2;ve<=2;ve++)p(16777215,H+ve*xe*1.7,$+h()*.9,he,xe*2.3,xe*(1.6-Math.abs(ve)*.45),xe*1.4)}for(let X=-29;X<16;X+=2){let H=-5.15-X*.26;m(3425908,X,.27,H,2.08,.55,.4,0,.255),m(15137535,X,.6,H,2.08,.09,.42,0,.255),m(1294041,X,.04,H,2.08,.09,.42,0,.255);for(let $=-1;$<2;$++)for(let he of[-1,1])m(X%4===1?16767777:5763327,X+$*.42,.3+he*.1,H+.225-$*.11,.14,.267,.032,0,.255,.67*he)}function D(X,H,$){let he=(h()-.5)*.43;for(let xe=0;xe<10;xe++)m(xe%2?10970169:13204291,X+he*$*xe*.1,$*(xe+.5)*.1,H,$*.045,$*.108,$*.041,0,.32,-he);X+=he*$;for(let xe=0;xe<13;xe++){let ve=2.4*xe,Ie=$*(.24+h()*.24),Oe=xe%3*.12;for(let O=0;O<5;O++){let fe=(O+.5)/5,q=$+Ie*(.28*Math.sin(fe*3.4)+Oe*fe),Q=(.32-.23*fe)*Ie;x(d,[2666572,5491249,955986,10147888][xe%4],X+Math.sin(ve)*fe*Ie,q,H+Math.cos(ve)*fe*Ie,Q*.55,.044*Ie,Ie*.164,-.75*Math.cos(fe*3.4)-Oe,ve)}}}for(let[X,H,$]of[[3.4,-7.85,3.75],[6.9,-10,6.3],[-6.5,-7.2,3.75],[-10,-6,4.6],[-8,-8,2.7],[-14,-7,5],[2.7,-12,2.9]])D(X,H,$);for(let X of[-10,-7,-4,3.1,5.7,8.3]){let H=-6.35-X*.245;m(15923967,X,1.62,H,.04,3.25,.04),m(X>0?15874112:899308,X+.31,2.39,H,.58,1.69,.035,0,-.24);for(let $=0;$<3;$++)m(16772817,X+.31,1.94+$*.22,H+.034,.56,.11,.026,0,-.24,.29);for(let $=0;$<4;$++)for(let he=0;he<3;he++)($+he)%2===0&&m(16777215,X+.098+$*.141,2.84+he*.15,H-.021+$*.034,.144,.15,.025,0,-.24)}for(let X=0;X<95;X++){let H=h()*26-14;x(d,X%2?7132467:3782969,H,.44,-6.8-H*.26-h(),.57,.3+h()*.4,.6)}let y=new qt;y.position.set(-6.8,2.95,-25),e.add(y);let b=new Mt({color:16775141});for(let X of[2.76,2.45])y.add(new $e(new Yt(X,.048,6,60),b));for(let X=0;X<14;X++){let H=X*Math.PI/7,$=new $e(new mt(.04,5.5,.04),b);$.rotation.z=H,y.add($);let he=new $e(new Wt(.236,8,6),new Et({color:[16072777,16756250,48879][X%3]}));he.position.set(2.74*Math.cos(H),2.74*Math.sin(H),.05),y.add(he)}for(let X of[-1,1])m(15593471,-6.8+X*.48,1.35,-24.8,.13,3.53,.13,0,0,X*.32);let C=new $e(dr(g),new ui({vertexColors:!0}));e.add(C);for(let X of g)X.dispose();let B=document.createElement("canvas");B.width=B.height=128;let z=B.getContext("2d"),U=z.createRadialGradient(64,64,12,64,64,64);U.addColorStop(0,"rgba(9,13,36,.87)"),U.addColorStop(.66,"rgba(10,12,29,.62)"),U.addColorStop(1,"rgba(12,10,40,0)"),z.fillStyle=U,z.fillRect(0,0,128,128);let P=new $e(new Gt(3.65,4.64),new Mt({map:new Yn(B),depthWrite:!1,transparent:!0}));P.rotation.x=-Math.PI/2,P.position.y=.013;let R=new qt;R.add(P),e.add(R);let F,V,I,Y="",te=0,W=0,ae=0;function Ae(X,H,$){let he=X+"_"+H+JSON.stringify($);Y!==he&&(Y=he,F&&(R.remove(F),zi(F)),F=ki(X,H,$,2),V=X,I=H,R.add(F),F.position.y=.02,te=ae,W=0)}return{select:Ae,rotate(X){W+=X*.012},draw(X,H,$,he){if(!F)return;X<ae&&(te=X-.9),ae=X;let xe=innerWidth/innerHeight,ve=xe<1.02,Ie=$==="garage",Oe=$==="results",O=Ie?.47:.55;t.aspect=xe,t.fov=32;let fe=Math.max(6.58,4.07/((ve?.88:O)*xe*.573));t.position.set(0,1.12+fe*.113,fe),t.lookAt(0,1.12,0);let q=ve?.5:Ie?.705:Oe?.735:.682,Q=ve?Ie?.213:xe<.75?.433:.39:Ie?.47:Oe?.45:.482;t.setViewOffset(innerWidth,innerHeight,(.5-q)*innerWidth,(.5-Q)*innerHeight,innerWidth,innerHeight),t.updateProjectionMatrix();let oe=he.reduced?0:1;R.rotation.y=2.35+W+oe*(Math.sin(X*.45)*.115-.48*Math.exp(-9*(X-te))),y.rotation.z=X*.098*oe,pr(F,{time:X,dt:H,speed:0,steer:.18,drift:0,brake:!1,air:!1,boost:!1,hit:!1,look:-.91+Math.sin(X*.76)*.13,win:Oe,power:!1,compression:0,accel:0}),i.setRenderTarget(null),i.render(e,t)}}}var dt=(i,e,t)=>Math.min(Math.max(i,e),t),en=i=>dt(i,0,1),En=(i,e,t,n)=>e+(i-e)*Math.exp(-t*n),bd=(i,e)=>i-e*Math.floor(i/e),tn=(i,e)=>i-e*Math.round(i/e),zc=["asphalt","dirt","snow","asphalt","asphalt","wood","asphalt","asphalt","asphalt"],Bh={asphalt:[1,0],dirt:[.82,.015],snow:[.78,.019],wood:[.96,.006],water:[.68,.07],grass:[.66,.18],sand:[.62,.28],mud:[.55,.28],ice:[.3,.002],oil:[.2,.03]},vo=class{constructor(e,t){this.span=e/Math.ceil(e/t),this.cells=Array.from({length:Math.round(e/this.span)},()=>[])}at(e){return this.cells[bd(Math.floor(e/this.span),this.cells.length)]}add(e,t){let n=Math.floor((e.s-t)/this.span),s=Math.floor((e.s+t)/this.span);for(let r=n;r<=s;r++)this.cells[bd(r,this.cells.length)].push(e)}clear(){for(let e of this.cells)e.length=0}};function Sd(i){let e=(i+2)*9677,t=()=>(e=e*48271%2147483647)/2147483647,n=[.51,.4,.86,.48,.69,.97,.84,.19,.83,.28,.54,.39,.63,.78,.91,.32][i],s=t()*.75+.2,r=t()*.8+.15,o=n*.62+t()*.38,a=i===8?.99:n*.69+t()*.31,c=i===13?.99:n*.55+t()*.45,l=n*.53+t()*.47,h=n*.67+t()*.33,u=t()*.85+.12,f=.24-n*.13+t()*.06;return{skill:n,aggression:s,risk:r,corner:o,driftSkill:a,drift:!1,tactics:c,pass:l,consistency:h,defense:u,reaction:f,bias:(t()-.5)*6,target:0,think:0,mistake:0,err:0,input:{throttle:0,brake:0,steer:0,drift:!1,use:!1,recover:!1}}}function q_(i,e,t,n){if(e.power<0||e.roll>0)return!1;let s=e.ai;if(i.random()>.23+s.tactics*.66)return!1;let r=Math.min(t,n);if(i.random()<.055)return!0;switch(e.power){case 0:case 13:return!e.boost&&!e.air;case 1:return t<85;case 2:return n<12||t<6;case 3:case 7:case 11:return n<28;case 4:return!e.shield;case 5:case 9:case 10:return r<15;case 8:case 12:return t<27||n<20;case 14:return!e.air&&e.s>0;default:return!0}}function Y_(i,e){let t=e.ai,n=t.input,s=Math.max(e.speed,14),r=s*(1.18+.85*t.skill),o=i.track.length,a=i.track.sample(e.s+s*.28).curve,c=i.track.sample(e.s+s*.91).curve,l=i.track.sample(e.s+s*1.63).curve,h=dt((a*.46+c*.91-l*.36)*250*t.corner,-6.3,6.3)+t.bias*.52,u=[],f=1/0,d=1/0,g=0;if(i.options.mode!=="time"&&i.options.mode!=="free")for(let v of i.racers){if(v===e||v.finished||v.eliminated||v.phantom||e.phantom)continue;let _=tn(v.s-e.s,o);if(_>0?f=Math.min(f,_):d=Math.min(d,-_),_<-19||_>31)continue;if(_<-3){v.speed>s&&u.push([v.x,.94,3,3*t.defense]);continue}let S=s-v.speed,w=Math.max(0,_-3.1)/Math.max(3,S);w<1.65?(u.push([v.x+v.vx*Math.min(.43,w),dt(w*1.2,.35,1),3.3,-(5+t.pass*10)*(1.73-w)*(1.14-t.aggression*.29)]),w<.44&&S>4&&Math.abs(v.x-e.x)<2.1&&(g=en(.97-t.aggression*.58))):_>7&&_<26&&S<3&&u.push([v.x,1,2.6,t.skill*3.5])}for(let v of i.track.features){if(!v.open||v.disabled>0||v.bump)continue;let _=tn(v.s-e.s,o);if(_<-v.len*.5||_>r+v.len*.5)continue;let S=0;switch(v.type){case"boost":S=7.5*t.skill+2;break;case"shortcut":S=5+t.skill*6+t.risk*2;break;case"platform":S=3*t.risk;break;case"ramp":S=(e.driver===7?6:3)*t.risk;break;case"boxes":e.power<0&&i.options.mode!=="time"&&(S=2+t.tactics*3);break;case"hazard":S=-(11+t.skill*10);break;case"patch":S=-(4+t.corner*5);break}if(!S)continue;let w=Math.max(0,_/s);u.push([v.x+(v.dx||0)*Math.min(.77,w),dt(w*1.5,.33,1),v.w/2+(S<0?2:.8),S*en(1.25-.42*w)])}for(let v of i.items){let _=tn(v.s-e.s,o);v.owner!==e.id&&_>0&&_<r&&!e.shield&&u.push([v.x,dt(_/s*1.3,.42,1),v.w/2+1.4,-12*t.tactics])}let x=0,m=-1/0;for(let v=-8;v<=8;v++){let _=-Math.abs(v-h)*.45-Math.abs(v-e.x)*.16-Math.abs(v-t.target)*.16;for(let S of u){let w=e.x+(v-e.x)*S[1];_+=en(1.42-Math.abs(w-S[0])/S[2]*1.42)*S[3]}_>m&&(m=_,x=v)}t.target=x,t.brake=g,n.use=!n.use&&q_(i,e,f,d),i.time>t.mistake&&(t.err=0,i.random()<.04*(1-t.consistency)&&(t.err=(i.random()>.5?1:-1)*(3+i.random()*4),t.mistake=i.time+.48));let p=a*s;t.turn=Math.sign(p),e.drift?t.drift=p*e.drift>.095&&e.charge<2.98&&Math.abs(e.x)<8.5&&!e.hit:t.drift=Math.abs(p)>.27&&p*c>0&&Math.abs(t.target-e.x)<7&&i.random()<t.driftSkill*[.014,.073,.55][i.options.difficulty]&&!e.hit;let M=en(Math.max(Math.abs(a),Math.abs(c))*s-.3);t.cruise=dt([.31,.49,.78][i.options.difficulty]+.19*t.skill-M*(.23-.19*t.corner)-(t.err?.19:0),.19,1),t.think=t.reaction*(.84+i.random()*.28)}function wd(i,e,t){let n=e.ai,s=n.input;n.think-=t,n.think<=0&&Y_(i,e);let r=Math.max(13,e.speed),a=i.track.sample(e.s+r*n.reaction).curve*r*r*.093*(e.drift?1.3:1),c=dt(n.target+n.err,-9,9);Math.abs(e.x)>9&&(c*=.53);let l=(e.drift?.73:1)*(.4+.18*e.stats.handling)*r;return s.steer=dt(((c-e.x)*2.86-e.vx*.26+a-e.drift*r*.095)/l,-1,1),s.drift=n.drift&&!e.flight,!e.drift&&n.drift&&s.steer*n.turn<.18&&(s.steer=.2*n.turn),e.flight&&e.airTime>.11&&e.airTime<.2&&n.risk+n.skill>.91&&(s.drift=!0),s.throttle=i.time<n.launch?0:e.speed<7||Math.abs(e.x)>9.6?1:n.cruise,s.brake=e.speed>10&&!e.hit?n.brake:0,s}var Z_=[7,2,5,13,18,6,5,15,4,3,6,15,2,1,1],$_=[13,8,7,2,3,5,7,1,7,9,4,1,11,14,11];function Td(i,e){let t=(e.place-1)/15,n=o=>Z_[o]*(1-t)+$_[o]*t,s=0;for(let o=0;o<15;o++)s+=n(o);let r=i.random()*s;for(let o=0;o<15;o++)if((r-=n(o))<=0)return o;return 0}function yo(i,e){return e.phantom>0?!0:e.shield<=0?!1:(e.shield=0,i.emit("shield",e),!0)}function jn(i,e,t,n,s){(e.boost<.1||t>e.boostPower)&&i.emit("boost",e,s),e.boostPower=Math.max(e.boostPower,t),e.boost=Math.max(e.boost,n)}function J_(i,e){let{track:t,racers:n}=i,s=Math.min(22,Math.ceil(e.s/t.length)*t.length-e.s-1);for(let r=s;r>6;r-=2){let o=e.s+r,a=dt(e.x,-8,8);if(!n.some(c=>c!==e&&!c.eliminated&&Math.abs(tn(o-c.s,t.length))<5&&Math.abs(a-c.x)<3.4)&&!i.sectors.at(o).some(c=>Math.abs(a-c.x)<c.w/2+1.25&&Math.abs(tn(o-c.s,t.length))<c.len/2+2&&["hazard","ramp","break"].includes(c.type))){e.s=o,e.x=a,e.phantom=Math.max(e.phantom,.36);return}}jn(i,e,2,1.4,"portal")}function K_(i,e,t){let n=i.pool.pop()||{};Object.assign(n,{s:e.s-4.5,x:e.x,power:t,owner:e.id,life:t===3?7:12,w:t===11?2.6:t===3?5.6:4.1,len:t===11?3:t===3?10:6}),i.items.push(n)}function Ed(i,e){if(e.roll>0||e.power<0||e.eliminated||e.finished||i.time<0)return;let t=e.power;switch(e.power=-1,e.activation=.8,e.active=t,i.emit("power",e,t),t){case 0:jn(i,e,2,2.25,"turbo");break;case 1:{let n=null,s=1/0;for(let r of i.racers){if(e===r||r.finished||r.eliminated||r.phantom)continue;let o=tn(r.s-e.s,i.track.length),a=Math.hypot(o,r.x-e.x)+(o<0?32:0);a<s&&(n=r,s=a)}n&&!yo(i,n)&&(n.bubble=2.25,n.vy=Math.max(n.vy,7),n.air=!0,n.hit=.36);break}case 2:case 8:case 12:{let n=t===2?18:t===8?48:30;e.pulse=.65;for(let s of i.racers){if(s===e||s.finished||s.eliminated||s.phantom)continue;let r=tn(s.s-e.s,i.track.length),o=s.x-e.x,a=Math.max(.1,Math.hypot(r,o));if(!(a>n||yo(i,s)))if(t===2){let c=(1-a/n)*21/s.mass;s.vx+=o/a*c,s.speed+=r/a*c,s.hit=.33}else t===8?s.storm=4.3:s.slow=2.15}break}case 3:case 7:case 11:K_(i,e,t);break;case 4:e.shield=16;break;case 5:e.phantom=5.7;break;case 6:e.magnet=6.5;break;case 9:e.giant=6.2,e.mini=0;break;case 10:e.mini=7.4,e.giant=0;break;case 13:e.rocket=3.1,jn(i,e,3,3.1,"rocket");break;case 14:J_(i,e);break}}function Ad(i,e,t){if(t.owner===e.id||t.life<=0||e.air||e.phantom||Math.abs(e.x-t.x)>t.w/2+.72||Math.abs(tn(t.s-e.s,i.track.length))>t.len/2+.5||(t.life=0,yo(i,e)))return;let n=t.power===11;n?e.spin=.8:e.slip=t.power===3?2:1.45,e.vx+=(e.x>t.x?1:-1)*(n?6:10)/e.mass,e.hit=.4,i.emit("hit",e,8)}function Cd(i,e){let t=e.x,n=105;for(let s of i.track.features){if(!s.open||!["boost","shortcut","platform"].includes(s.type))continue;let r=tn(s.s-e.s,i.track.length);r>0&&r<n&&(n=r,t=s.x)}return dt((t-e.x)*4,-19,19)*en((105-n)/40)}var j_=["roll","shield","giant","mini","slow","storm","slip","hit","spin","rocket","boost","bubble","pulse","activation","magnet","phantom","recenter","pad","hazardLock","jumpLock","recoverLock"];function Rd(i){return(1.04+.46*Math.abs(Math.sin(i.yaw)))*i.size}function Vc(i,e,t){t<2.4||(e.hit<.1&&i.emit("hit",e,t),t>5.5&&(e.charge=0),e.hit=Math.max(e.hit,Math.min(.42,t*.021)))}function Id(i,e){let t=i.track.half-Rd(e);if(Math.abs(e.x)<t)return;let n=Math.sign(e.x),s=Math.abs(e.x)-t;e.x=n*t;let r=n*e.vx;if(r<=0)return;let o=r*(1.35-e.stats.stability*.15);e.vx-=n*o,e.x+=e.vx*Math.min(1/120,s/r),e.speed-=dt(e.speed,-.043*o,.043*o),Vc(i,e,o)}function Q_(i,e,t,n,s){let r=t.x-e.x,o=e.size+t.size;if(Math.abs(n)>o*1.64+1.7||Math.abs(r)>o*1.6+.6||Math.abs(t.y-e.y)>.96*o)return;let a=Math.sin(e.yaw),c=Math.cos(e.yaw),l=Math.sin(t.yaw),h=Math.cos(t.yaw),u=a*l+c*h,f=e.size*.58,d=t.size*.58,g=o*1.024,x=s?r-(t.prevX-e.prevX):0,m=s?t.s-t.prevS-(e.s-e.prevS):0,p,M,v,_=1;for(let P=0;P<8;P++){let R=r-x*_,F=n-m*_,V=R*a+F*c,I=R*l+F*h,Y=dt((V-u*I)/Math.max(1e-7,1-u*u),-f,f),te=dt(Y*u-I,-d,d);Y=dt(V+te*u,-f,f),p=R+l*te-a*Y,M=F+h*te-c*Y;let W=Math.sqrt(p*p+M*M);W<.001?(p=R<0?-1:1,M=0):(p/=W,M/=W);let ae=-(p*x+M*m);if(W-g<=1e-5){if(v=g-W+ae*_,v<=0)return;break}if(ae*_<W-g||P===7)return;_-=(W-g)/ae}let S=1/e.mass,w=1/t.mass,E=Math.min(1.4,v)/(S+w);e.x-=p*E*S,e.s-=M*E*S,t.x+=p*E*w,t.s+=M*E*w;let D=t.vx-e.vx,y=t.speed-e.speed,b=-(D*p+y*M);if(b<=0)return;let C=1.3*b/(S+w),B=dt((y*p-D*M)/(S+w),-C*.078,C*.078),z=C*p+B*M,U=C*M-B*p;e.vx-=z*S,e.speed-=U*S,t.vx+=z*w,t.speed+=U*w,Vc(i,e,C*S),Vc(i,t,C*w)}function Pd(i){if(i.options.mode==="time"||i.options.mode==="free")return;let e=i.grid,t=i.track.length;for(let n=0;n<2;n++){e.clear();for(let s of i.racers)if(!(s.finished||s.eliminated||s.phantom)){for(let r of e.at(s.s))Q_(i,r,s,tn(s.s-r.s,t),n===0&&s.prevX!=null&&r.prevX!=null);e.add(s,7)}for(let s of i.racers)!s.eliminated&&!s.finished&&Id(i,s)}}function ev(i,e,t,n,s){if(t.bump||e.hazardLock||e.phantom||e.y>1.55||Math.abs(n)>t.len/2+1||Math.abs(e.x-t.x)>t.w*.5+s||((!e.ai||!i.solo)&&(t.bump=.7),yo(i,e)))return;let r=Math.sign(e.x-t.x)||Math.sign(t.dx)||1,o=.73*r,a=.683*Math.sign(n||-1),c=Math.max(0,-((e.vx-t.dx)*o+e.speed*a))*1.38/(1+e.mass/.65);if(e.vx+=o*c,e.speed+=a*c,c>1.25)switch(i.track.index){case 1:e.vx+=r*2.1;break;case 2:e.slip=Math.max(e.slip,.79);break;case 3:Mo(i,e,7.3,!1);break;case 4:e.vx+=t.dx*.52;break;case 5:i.emit("splash",e);break;case 6:e.storm=1.6;break;case 7:e.vx+=r*3;break;case 8:Mo(i,e,5.9,!1);break}e.hazardLock=.75,Vc(i,e,c)}function Mo(i,e,t,n){e.air=!0,e.airTime=0,e.vy=t,e.jumpLock=.26,e.flight=!n,e.trick=0,e.trickClock=0,e.trickDuration=0,e.compression=-.42,n||i.emit("jump",e)}function tv(i,e,t){let n=i.track,s=Rd(e),r=e.surface;e.surface=Math.abs(e.x)>9.12?"grass":zc[n.index],e.lowgrav=!1,e.belt=e.conveyor=0;let o=null,a=0,c=!1;for(let l of i.sectors.at(e.s)){if(!l.open||l.disabled>0)continue;let h=tn(e.s-l.s,n.length),u=Math.abs(h),f=Math.abs(l.x-e.x);if(!(f>l.w/2+s||u>l.len/2+1.4)){if(l.type==="hazard"){ev(i,e,l,h,s);continue}if(l.type==="boxes"){e.power<0&&e.y<2.6&&i.options.mode!=="time"&&(!i.solo||!e.ai)&&!e.finished&&f<l.w/2+.65&&(e.power=Td(i,e),e.roll=.72,l.disabled=2.8,i.emit("collect",e));continue}if(l.type==="break"){e.y<1.4&&!e.phantom&&!e.finished&&(!i.solo||!e.ai)&&(l.disabled=7,i.emit("break",e,l));continue}if(!(f>l.w/2||u>l.len/2)){if(l.type==="lowgrav"){e.lowgrav=!0;continue}if(!e.air)switch(l.type){case"boost":e.pad<=0&&e.speed>0&&(jn(i,e,1.6,1.14,"pad"),e.pad=.85);break;case"patch":e.surface=l.surface,e.surface==="water"&&r!==e.surface&&i.emit("splash",e);break;case"shortcut":o=l,e.surface="asphalt";break;case"platform":if(l.spin&&Math.hypot(h,f)>l.w/2)break;e.belt=l.dx-(l.spin||0)*h,e.conveyor=(l.spin||0)*(e.x-l.x),a=.109,c=!0,!e.platform&&e.speed>0&&(n.index===8&&Mo(i,e,7.8,!1),jn(i,e,1,.67,"platform"));break;case"ramp":a=.65*(.5+h/l.len),h+e.speed*t*1.8>=l.len/2-.5&&e.speed>8&&!e.jumpLock&&(e.y=a,Mo(i,e,5.3+.079*e.speed,!1));break}}}}e.air||(e.y=o?.collapse?Math.max(a,.18):a),o&&!e.shortcut&&e.speed>0&&i.emit("shortcut",e),e.shortcut=o,e.platform=c;for(let l of i.items)Ad(i,e,l)}function nv(i,e,t,n,s,r,o){if(n&&e.air&&e.flight&&!e.trickDuration&&e.vy>-3&&!e.bubble?(e.trickDuration=e.lowgrav?.67:.45,e.trickDir=Math.sign(t.steer)||1,i.emit("trick",e)):n&&!e.air&&!e.jumpLock&&!e.bubble&&!e.spin&&Mo(i,e,2.85,!0),t.drift&&e.speed>9&&!e.bubble&&!e.spin&&!e.recenter&&!e.flight){!e.drift&&Math.abs(t.steer)>.16&&(e.drift=Math.sign(t.steer));let a=e.drift*s;if(e.drift&&!e.air){let c=Math.floor(e.charge),h=a>.07&&a<1.8&&e.steer*e.drift>-.4&&Math.abs(e.x)<9.2&&!e.hit?(1.12+e.stats.drift*.77)*Math.sqrt(r)*en(.55+a):-1.42;e.charge=dt(e.charge+h*o,0,3),Math.floor(e.charge)>c&&i.emit("drift",e,c+1)}}else if(e.drift){let a=Math.floor(e.charge);!t.drift&&a&&!e.hit&&!e.spin&&Math.abs(e.x)<9.2&&Math.abs(e.vx)<16&&jn(i,e,a,.25+.43*a,"drift"),e.drift=0,e.charge=0}}function iv(i,e,t){if(e.air&&(e.airTime+=t,e.trickDuration&&(e.trickClock+=t,e.trick=en(e.trickClock/e.trickDuration)),e.vy-=(e.lowgrav?11:20.6)*t,e.y+=e.vy*t,e.y<=0)){if(e.y=0,e.bubble>0){e.vy=7;return}(e.flight||e.vy<-5)&&i.emit("land",e,-e.vy),e.trick>=.96&&!e.hit&&!e.bubble&&jn(i,e,1.7,1,"trick"),e.springV=-e.vy*(2.7-e.stats.suspension),e.air=!1,e.flight=!1,e.trick=e.vy=e.trickDuration=0}e.springV-=(e.compression*240+e.springV*(12+6*e.stats.suspension))*t,e.compression=dt(e.compression+e.springV*t,-1,1)}function Ld(i,e,t,n){for(let C of j_)e[C]>0&&(e[C]=Math.max(0,e[C]-n));e.boost||(e.boostPower=0),e.activation||(e.active=-1),t.use&&!e.wasUse&&Ed(i,e),t.recover&&!e.wasRecover&&!e.recoverLock&&(e.recenter=1.18,e.recoverLock=3,i.emit("recover",e)),e.wasUse=t.use,e.wasRecover=t.recover,e.size=En(e.size,e.giant?1.52:e.mini?.63:1,9,n),e.mass=(.62+e.stats.weight*.76)*e.size**2,tv(i,e,n);let s=i.track.sample(e.s),r=dt(s.curve,-.05,.05);e.rain=e.storm?1:i.weather;let[o,a]=Bh[e.surface]||Bh.asphalt,c=(e.slip?.14:o)*(.77+e.stats.traction*.36)*(1-.16*e.rain),l=r*e.speed;nv(i,e,t,t.drift&&!e.wasDrift,l,c,n),e.wasDrift=t.drift;let h=e.recenter?dt(-.24*e.x-.08*e.vx,-1,1):t.steer||0;e.steer=En(e.steer,h,Math.abs(h)<.05?18:10,n);let u=e.boostPower,f=e.top*(1+.15*u+.062*e.draft+(e.shortcut?.18:0)+(e.magnet?.07:0)),d=(12+e.stats.accel*9)*i.scale,g=en(t.throttle||0);e.brake=en(t.brake||0),e.recenter&&e.speed<4&&(g=1,e.brake=0);let x=e.speed>0,m=(e.air?0:a+(e.drift?.025:0)+.015*Math.abs(e.steer))+(e.slow?.65:0)+(e.bubble?.72:0)+(e.spin?.9:0),p=g*d*(e.air?.54:.84+.16*c);e.brake>.05&&(p-=e.brake*(x?27:8)*(.42+.58*c),x&&(p-=g*d)),e.air||(p-=s.slope*9.81),u&&e.brake<.12&&(p+=(6+6*u)*en((f-e.speed)/6)),p-=d*(e.speed*Math.abs(e.speed))/(x?f*f:240)*(e.air?.54:1),p-=e.speed*(m+(g<.05&&!e.brake?.11:0)),Math.abs(e.speed)<.3&&g<.05&&!e.brake&&!u?e.speed=0:e.speed=dt(e.speed+p*n,-15,88),e.accel=En(e.accel,dt(p/19,-1,1),10,n);let M=e.speed,v=(.4+.18*e.stats.handling)*(e.mini?1.24:e.giant?.88:1),_=e.steer*v;e.drift&&(_=_*.73+e.drift*.095);let S=(6.6+3.8*e.stats.stability)*c*(e.drift?.79:1),w=dt(M*_,-22,22)+e.belt;e.magnet&&(w+=Cd(i,e));let E=-s.bank*9.81,D=r*M*M*(e.lowgrav?.5:.79),y=e.storm?Math.sin(i.time*6+e.id)*36:0;(e.spin||e.bubble)&&(w*=.2);let b=e.air&&e.flight?2.65:S;e.vx+=dt((w-e.vx)*b+E-D+y,-155,155)*n,e.vx=dt(e.vx,-30,30),e.x+=e.vx*n,e.s+=(M+e.conveyor)*n/Math.max(.63,1-r*e.x),e.yaw=En(e.yaw,_*.58+dt(e.vx/(Math.abs(M)+8),-.66,.66)*.42+e.drift*.26,10,n),iv(i,e,n),Id(i,e)}function sv(i,e,t){let{mode:n,players:s}=i.options,r=n==="time"||n==="free",o=r?t:t<s?13+t:t-s>=13?t:t-s,a=t<s?null:Sd(e.driver);return a&&(a.launch=a.reaction*(1+i.random()),i.random()<a.skill*(i.options.difficulty*.23)&&(a.launch=-.37)),{...e,id:t,ai:a,place:o+1,lap:1,gate:1,eliminated:!1,finished:!1,finishTime:0,x:r&&!t?0:(o%4-1.5)*4.7,s:r?-3-t*5:-3-6*Math.floor(o/4)-.6*(o%4),y:0,vx:0,vy:0,speed:0,yaw:0,steer:0,brake:0,accel:0,compression:0,springV:0,look:0,top:i.scale*(32+9*e.stats.speed),mass:.62+e.stats.weight*.76,size:1,air:!1,airTime:0,flight:!1,jumpLock:0,trick:0,trickDir:1,trickDuration:0,surface:zc[i.track.index],belt:0,lowgrav:!1,platform:!1,shortcut:null,rain:0,drift:0,charge:0,draft:0,hit:0,boost:0,boostPower:0,launch:-4,startBoost:!1,power:-1,roll:0,active:-1,activation:0,giant:0,mini:0,phantom:0,shield:0,slip:0,slow:0,storm:0,spin:0,rocket:0,bubble:0,pulse:0,magnet:0,hazardLock:0,pad:0,recenter:0,recoverLock:0}}function rv(i,e,t){let n=0,s=11,r=0;if(i.options.mode!=="time"&&i.options.mode!=="free")for(let o of i.racers){if(o===e||o.finished||o.eliminated)continue;let a=tn(o.s-e.s,i.track.length);if(a<-6||a>24)continue;let c=o.x-e.x;o.speed>15&&a>3&&Math.abs(c)<2.1&&(n=1);let l=Math.abs(a)+Math.abs(c);l<s&&Math.abs(c)>1.4&&(s=l,r=Math.sign(c))}e.draft=En(e.draft,n,n?2:4,t),e.draft<.002&&(e.draft=0),e.look=En(e.look,r,6,t)}function kh(i,e){return i.eliminated||e.eliminated?i.eliminated&&e.eliminated?e.finishTime-i.finishTime:i.eliminated?1:-1:i.finished||e.finished?i.finished&&e.finished?i.finishTime-e.finishTime:i.finished?-1:1:e.s-i.s}var ov={steer:0,brake:0,throttle:0},Dd=[.08,.01,.32,.04,0,.04,.42,.06,.04],bo=class{constructor(e,t,n={}){this.track=e,this.options={players:1,mode:"single",difficulty:1,speed:150,laps:3,...n},this.solo=n.mode==="time"||n.mode==="free",this.emit=n.emit||(()=>{}),this.seed=n.seed??(Math.random()*2147483646|0)+1,this.scale={100:.83,150:1,200:1.19}[this.options.speed],this.time=-3,this.lap=1,this.done=!1,this.alive=16,this.nextElim=14,this.weather=Dd[e.index],this.items=[],this.pool=[],this.grid=new vo(e.length,18),this.sectors=new vo(e.length,16);for(let s of e.features)s.startX??(s.startX=s.x),s.t=s.s*.057,s.angle=0,s.x=s.startX,s.disabled=s.dx=s.bump=0,s.open=!s.lap||s.lap<=1,this.sectors.add(s,s.len/2+3);this.racers=t.map((s,r)=>sv(this,s,r)),this.order=this.racers.slice().sort(kh),this.live=!1,this.counted=!1,this.order.forEach((s,r)=>s.place=r+1)}random(){return this.seed=this.seed*48271%2147483647,this.seed/2147483647}environment(e){let{index:t,features:n,mirror:s}=this.track,o=[0,1,2,5,6].includes(t)?.46*(1-Math.cos(this.time*.093+t+this.lap-1)):0;this.weather=En(this.weather,en(Dd[t]+o),.6,e);for(let a of n)if(a.open=!a.lap||this.lap>=a.lap,a.collapse&&a.collapse(this,e),a.disabled&&(a.disabled=Math.max(0,a.disabled-e)),a.bump&&(a.bump=Math.max(0,a.bump-e)),a.type==="platform"||a.type==="hazard"){let c=(a.type==="platform"?.71:1.06)+this.lap%4*.069;a.t=(a.t??a.s*.057)+e*c;let l=(s?-1:1)*(a.type==="platform"?5.6:7.1);a.spin&&(a.angle+=e*a.spin),a.x=a.startX+l*Math.sin(a.t),a.dx=l*c*Math.cos(a.t)}for(let a=this.items.length-1;a>=0;a--)this.items[a].life-=e,this.items[a].life<=0&&this.pool.push(this.items.splice(a,1)[0])}results(e){let{mode:t,laps:n,players:s}=this.options;for(let r of this.racers)r.finished||r.eliminated||r.s<this.track.length*r.gate/8||r.gate++%8||(t!=="free"&&t!=="elim"&&r.lap>=n?(r.finished=!0,r.finishTime=this.time-e*en((r.s-r.lap*this.track.length)/Math.max(.01,r.s-r.prevS)),this.order.sort(kh),r.place=this.order.indexOf(r)+1,this.emit("finish",r)):(r.lap++,(!this.solo||!r.ai)&&(this.lap=Math.max(this.lap,r.lap)),this.emit("lap",r,r.lap)));this.order.sort(kh);for(let r=0;r<this.order.length;r++)this.order[r].place=r+1;if(t==="elim"&&this.time>=this.nextElim){let r=this.order[--this.alive];if(r.eliminated=!0,r.finishTime=this.time,this.emit("eliminate",r),this.nextElim+=8,this.alive===1){let o=this.order[0];o.finished=!0,o.finishTime=this.time,this.emit("finish",o)}}if(t!=="free"){this.done=!0;for(let r=0;r<s;r++)!this.racers[r].finished&&!this.racers[r].eliminated&&(this.done=!1)}}step(e,t=[]){if(!this.done){if(e>1/120+1e-8){let n=Math.ceil(e*120);for(let s=0;s<n;s++)this.step(e/n,t);return}if(this.counted||(this.emit("start",this.racers[0]),this.counted=!0),this.time+=e,this.environment(e),!this.live){for(let n of this.racers){let s=n.ai?this.time>=n.ai.launch:t[n.id]?.throttle>.25;s&&!n.rev&&(n.launch=this.time),n.rev=s}if(this.time<-1e-8)return;this.time=0,this.live=!0,this.emit("go",this.racers[0]);for(let n of this.racers)n.rev&&n.launch>=-.85&&n.launch<=-.15&&(n.startBoost=!0,jn(this,n,1.6,1.28,"start"));return}for(let n of this.racers)if(!n.eliminated){if(n.prevS=n.s,n.prevX=n.x,n.finished){n.speed=En(n.speed,0,1.75,e),n.s+=n.speed*e,n.x=En(n.x,0,.85,e),n.y=En(n.y,0,9,e),n.yaw=En(n.yaw,0,6,e),n.boost=n.hit=n.spin=n.drift=n.trick=n.air=0;continue}rv(this,n,e),Ld(this,n,n.ai?wd(this,n,e):t[n.id]||ov,e)}Pd(this),this.results(e)}}};function Ud(i){if(!i.done||i.solo||i.racers.every(s=>s.finished||s.eliminated))return i.order;let e=i.track.features.map(s=>({...s})),t=new bo({...i.track,features:e},i.racers,{...i.options,emit:null,seed:i.seed});for(let s of["time","alive","lap","nextElim","weather","seed","counted","live"])t[s]=i[s];e.forEach((s,r)=>Object.assign(s,i.track.features[r])),t.items=i.items.map(s=>({...s})),t.racers=i.racers.map(s=>({...s,ai:s.ai?{...s.ai,input:{...s.ai.input}}:null})),t.order=i.order.map(s=>t.racers[s.id]);let n=28800;for(;!t.racers.every(s=>s.finished||s.eliminated)&&n-- >0;)t.done=!1,t.step(1/120);i.alive=t.alive;for(let s of t.order){let r=i.racers[s.id];r.place=s.place,r.finishTime=s.finishTime,r.finished=s.finished,r.eliminated=s.eliminated,i.order[s.place-1]=r}return i.order}var Nd=[["Neon Overdrive","#39fff8","asphalt","Skyline express","water",[[0,0,9],[0,-93,9],[0,-175,12],[93,-185,20],[140,-116,14],[200,-88,18],[260,-134,22],[343,-104,22],[354,-23,17],[272,20,10],[294,98,5],[362,149,4],[307,220,7],[203,205,14],[143,151,16],[74,198,12],[-3,177,9],[0,83,9]]],["Jurassic Jungle","#b6ef54","dirt","Canopy run","mud",[[0,0,4],[0,-85,4],[-68,-132,5],[-60,-222,13],[15,-268,16],[101,-207,9],[124,-117,2],[227,-109,9],[278,-47,11],[220,19,21],[254,107,28],[171,182,18],[112,98,7],[33,132,11],[0,70,6]]],["Frostbite Summit","#79dfff","snow","Glacier pass","ice",[[0,0,5],[0,-84,5],[65,-177,9],[144,-154,20],[137,-48,30],[210,2,38],[267,-45,43],[241,-141,36],[308,-211,28],[394,-146,19],[386,-46,18],[313,26,9],[354,108,5],[271,166,3],[188,138,4],[143,67,10],[66,108,8],[0,84,5]]],["Magma Mayhem","#ff6034","asphalt","Caldera crossing","dirt",[[0,0,11],[0,-96,10],[72,-125,11],[124,-190,5],[207,-237,4],[265,-185,9],[235,-95,12],[321,-28,17],[365,34,24],[290,122,27],[229,93,21],[198,12,16],[126,-33,5],[87,34,3],[144,99,7],[108,185,14],[14,163,12],[0,94,11]]],["Cosmic Circuit","#c498ff","asphalt","Orbital drift","ice",[[0,0,16],[0,-88,16],[-72,-161,14],[-7,-239,3],[72,-217,2],[126,-152,10],[220,-220,26],[305,-167,28],[265,-65,23],[211,-16,15],[122,-76,3],[77,-14,3],[126,61,6],[184,123,18],[112,220,34],[18,197,23],[-4,85,16]]],["Paradise Pier","#ffbf38","wood","Seaside splash","sand",[[0,0,5],[0,-86,5],[57,-166,5],[161,-196,5],[237,-139,2],[210,-58,0],[148,-32,4],[139,45,15],[241,74,21],[304,129,17],[297,213,7],[212,240,4],[145,183,4],[72,188,8],[-31,236,19],[-90,166,17],[-73,89,8],[0,66,5]]],["Phantom Manor","#90ffca","asphalt","Moonlit gardens","water",[[0,0,5],[0,-92,5],[15,-166,8],[89,-166,14],[157,-106,13],[227,-184,12],[313,-183,6],[314,-85,4],[244,-43,3],[246,47,4],[307,110,7],[270,201,9],[177,190,6],[143,95,7],[94,65,14],[-22,140,12],[-42,44,5]]],["Clockwork Kingdom","#ffce63","asphalt","Brassworks","oil",[[0,0,8],[0,-86,8],[-15,-171,10],[74,-190,21],[162,-183,28],[178,-90,20],[106,-42,8],[121,32,3],[190,66,10],[256,5,19],[344,16,18],[373,99,11],[290,145,7],[245,232,14],[155,238,17],[101,157,11],[0,170,8],[0,75,8]]],["Candy Catastrophe","#ff71b9","asphalt","Sugar rush","mud",[[0,0,6],[0,-92,6],[64,-137,9],[98,-234,12],[175,-273,9],[250,-216,13],[193,-102,23],[255,-48,24],[349,-76,13],[373,32,6],[309,98,4],[242,50,3],[162,19,8],[119,97,14],[42,138,10],[-7,76,6]]]],An=Nd.map(([i,e,t,n])=>({name:i,color:e,surface:t,tag:n}));function av(i,e){if(this.slot===2)return;let t=i.racers,n=i.track.length,s=i.lap;i.time<=0&&(this.deck=this.lap===1?1:0);let r=l=>!l.eliminated&&!l.finished&&(!i.solo||!l.ai),o=this.deckTarget??this.deck;i.time<=0&&(o=this.deck);let a=(s-1)*n+this.s-130;t.some(l=>r(l)&&l.s>=a)&&(o=this.lap===2?+(s>=2):+(s!==2)),(this.deck===1||this.deck===0)&&o!==this.deck&&t.some(l=>{if(!r(l))return!1;let h=l.s-this.s,u=h-Math.round(h/n)*n;return Math.abs(u)<this.len*.5+3+Math.max(8,-Math.sign(u)*l.speed*.9)})&&(o=this.deck),this.deckTarget=o;let c=e/(o?1.35:1.15);this.deck=o?Math.min(1,this.deck+c):Math.max(0,this.deck-c),this.open=this.deck===1}function Hc(i,e=!1){let[,,,,t,n]=Nd[i],s=e?-1:1,r=n.length,o=[],a=0;for(let x=0;x<=r*200;x++){let m=Math.floor(x/200),p=x/200-m,M=n[(m+r-1)%r],v=n[m%r],_=n[(m+1)%r],S=n[(m+2)%r],w=b=>((1-p)**3*M[b]+(4-6*p*p+3*p**3)*v[b]+(1+3*p+3*p*p-3*p**3)*_[b]+p**3*S[b])/6,E=s*w(0),D=w(2),y=w(1);x&&(a+=Math.hypot(E-o[x-1].x,y-o[x-1].z)),o.push({x:E,y:D,z:y,length:a})}let c=Math.ceil(a*2),l=a/c,h=[];for(let x=0,m=1;x<c;x++){let p=x*l;for(;o[m].length<p;)m++;let M=o[m-1],v=o[m],_=(p-M.length)/(v.length-M.length);h.push({x:M.x+(v.x-M.x)*_,y:M.y+(v.y-M.y)*_,z:M.z+(v.z-M.z)*_})}for(let x=0;x<c;x++){let m=h[(x+c-3)%c],p=h[(x+3)%c],M=h[x],v=1/Math.hypot(p.x-m.x,p.z-m.z);M.dx=(p.x-m.x)*v,M.dz=(p.z-m.z)*v,M.slope=(p.y-m.y)*v}for(let x=0;x<c;x++){let m=h[(x+c-6)%c],p=h[(x+6)%c],M=h[x];M.curve=(m.dx*p.dz-p.dx*m.dz)/(12*l),M.bank=-Math.tanh(M.curve*23)*(i===4?.28:.095)}function u(x){let m=x%a/l;m<0&&(m+=c);let p=Math.floor(m)%c,M=m-Math.floor(m),v=h[p],_=h[(p+1)%c];return{x:v.x+(_.x-v.x)*M,y:v.y+(_.y-v.y)*M,z:v.z+(_.z-v.z)*M,dx:v.dx+(_.dx-v.dx)*M,dz:v.dz+(_.dz-v.dz)*M,slope:v.slope+(_.slope-v.slope)*M,curve:v.curve+(_.curve-v.curve)*M,bank:v.bank+(_.bank-v.bank)*M}}let f=[];function d(x,m,p,M,v,_){f.push({type:x,s:(m+a)%a,x:p,w:M,len:v,..._})}let g=a/3;for(let x=0;x<3;x++){let m=x*g,p=s*((i+x)%2?-1:1),M=0,v=0;for(let E=m+g*.37;E<m+g*.68;E+=2){let D=0;for(let y=-32;y<=32;y+=2)D+=u(E+y).curve;Math.abs(D)>Math.abs(M)&&(M=D,v=E)}let _=Math.sign(M),S=x===1?2:1;d("shortcut",v,_*7.35,5.5,66,{lap:S,open:S===1,deck:+(S===1),slot:x,collapse:av});for(let E=-2;E<=2;E++)d("boxes",m+54,E*3.95,2.5,2.5);d("boost",m+g*.245,p*4.5,5.5,8),d("break",m+g*.25,-p*5.8,1.65,1.65,{skin:x}),d("patch",v+10,-_*4.4,8,25,{surface:t}),d("hazard",m+g*.79,0,3,3,{lap:x===2?2:1,open:x!==2}),d("ramp",m+g*.875,p*4.25,6,6);let w=i===4||i===7;d("platform",m+g*.93,0,w?9:7,w?9:11,{spin:w?p*(i===4?1.55:1.13):0,angle:0}),d("break",m+g*.88,-p*6,1.6,1.6,{skin:(x+1)%3}),i===4&&d("lowgrav",m+g*.795,0,22,g*.3)}return{index:i,mirror:e,length:a,half:11,sample:u,features:f,...An[i]}}var cv={play:"M5 3L21 12 5 21Z",next:"M6 4l8 8-8 8 3 2 10-10L9 2Z",go:"M1 5h5l5 7-5 7H1l5-7Zm10 0h5l5 7-5 7h-5l5-7Z",trophy:"M5 2H19V4H23V7Q23 13 17 13Q16 15 13 16V19H18V22H6V19H11V16Q8 15 7 13Q1 13 1 7V4H5ZM5 6H3Q3 10 6 11ZM19 6L18 11Q21 10 21 6Z",gear:"M10 1H14L15 4 17 5 20 4 22 8 20 11V13L22 16 20 20 17 19 15 20 14 23H10L9 20 7 19 4 20 2 16 4 13V11L2 8 4 4 7 5 9 4ZM12 7.4A4.6 4.6 0 1 0 12.001 7.4Z",garage:"M22 3C24 9 20 14 14 12L6 21Q3 24 1 21Q0 19 3 16L11 9C9 3 14 0 19 1L14.6 5.5 17.9 8.2ZM4 18A1.2 1.2 0 1 0 4.01 18Z",back:"M10 3 1 12 10 21 13 18 9 14H23V10H9L13 6Z",sound:"M1 9H6L12 3V21L6 15H1ZM14 9L16 7Q21 12 16 17L14 15Q17 12 14 9ZM17 5L19 3Q28 12 19 21L17 19Q24 12 17 5Z",mute:"M1 9H6L12 3V21L6 15H1ZM14 9 16 7 19 10 22 7 24 9 21 12 24 15 22 17 19 14 16 17 14 15 17 12Z",full:"M2 2H10V5H5V10H2ZM22 2V10H19V5H14V2ZM2 22V14H5V19H10V22ZM22 22H14V19H19V14H22Z",star:"M12 1 15.3 8 23 9 17 14.5 19 22 12 18 5 22 7 14.5 1 9 8.6 8Z",bolt:"M9 2H21L13.5 10H20L4 23 9 14H3Z",lock:"M5 10V8A7 7 0 0 1 19 8V10H21V22H3V10ZM8 10H16V8A4 4 0 0 0 8 8Z",timer:"M9 1H15V3H9ZM12 4A9.5 9.5 0 1 0 12.01 4ZM12 7A6.5 6.5 0 1 1 11.99 7ZM11 8H13V14H11Z",pause:"M5 3H10V21H5ZM14 3H19V21H14Z",split:"M1 3H10V21H1ZM14 3H23V21H14Z",flag:"M2 2H5V23H2ZM6 2H22V14H6ZM6 2V6H10V2ZM14 2V6H18V2ZM10 6V10H14V6ZM18 6V10H22V6ZM6 10V14H10V10ZM14 10V14H18V10Z",cross:"M5 2 12 9 19 2 22 5 15 12 22 19 19 22 12 15 5 22 2 19 9 12 2 5Z",mirror:"M2 16 9 3V21H2ZM22 16 15 3V21H22Z",check:"M1 13 4 10 10 15 20 4 23 7 10 21Z",wheel:"M12 1A11 11 0 1 0 12.01 1ZM4 10Q5 4 12 4T20 10ZM4 13Q10 13 10 20Q5 19 4 13ZM14 20Q14 13 20 13Q19 19 14 20Z"};function bt(i){return'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="'+cv[i]+'"/></svg>'}var zh='<i class="coin">'+bt("bolt")+"</i>";function Fd(){let i={T:[86,"M0 0H86V24H58V84H28V24H0Z"],U:[87,"M0 0H29V60H56V0H86V66L68 84H18L0 67Z"],R:[86,"M0 0H70L86 15V45L70 58L89 84H54L38 59H29V84H0ZM29 21V39H55V21Z"],B:[87,"M0 0H70L85 13V34L76 41L87 50V70L71 84H0ZM29 19V33H55V19ZM29 50V65H56V50Z"],O:[89,"M0 17L18 0H72L89 17V67L72 84H18L0 67ZM30 23V61H59V23Z"],I:[31,"M0 0H31V84H0Z"],V:[97,"M0 0H32L49 52L66 0H98L67 84H29Z"],A:[98,"M0 84L32 0H68L101 84H69L65 71H35L31 84ZM42 51H59L50 23Z"],L:[74,"M0 0H31V60H74V84H0Z"],S:[86,"M0 16L17 0H85V22H29V32H70L85 45V68L69 84H0V62H56V52H16L0 39Z"]};function e(n,s,r,o,a){let c="";for(let h of n){let[u,f]=i[h];c+='<path fill-rule="evenodd" transform="translate('+s+' 0)" d="'+f+'"/>',s+=u+4}let l=(h,u,f)=>'<g transform="translate(0 '+h+')" stroke-linejoin="round" stroke="'+u+'" stroke-width="'+f+'" fill="'+u+'">'+c+"</g>";return'<g transform="translate(0 '+r+") scale("+o+')">'+l(12,"#071731",16)+l(6,"#204486",9)+l(0,"#071731",11)+'<g fill="url(#'+a+')">'+c+"</g></g>"}let t="";for(let n=0;n<8;n++)for(let s=0;s<5;s++){let r=(o,a)=>[517+o*20+a*4,33+a*18+9*Math.sin(o*.81)+o*1.4].join(",");t+='<polygon fill="'+((n+s)%2?"#f6fdff":"#0b2142")+'" points="'+[r(n,s),r(n+1,s),r(n+1,s+1),r(n,s+1)].join(" ")+'"/>'}return`<svg viewBox="0 0 620 272" role="img" aria-label="Turbo Rivals" class="logo">
 <defs><linearGradient id="white" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".57" stop-color="#fff"/><stop offset=".6" stop-color="#cde6ff"/><stop offset="1" stop-color="#fff"/></linearGradient>
 <linearGradient id="gold" x2="0" y2="1"><stop stop-color="#fff98f"/><stop offset=".15" stop-color="#fff137"/><stop offset=".58" stop-color="#ffd20b"/><stop offset=".6" stop-color="#ffb817"/><stop offset="1" stop-color="#ff7900"/></linearGradient></defs>
 <g transform="rotate(-6 310 135)"><g transform="translate(0,16) skewX(-16)">
 ${t}<path fill="#f43738" stroke="#081a39" stroke-width="10" d="M85 92L620 89 555 121 627 122 569 149 602 149 535 212 93 231 159 208 70 205 130 182 39 182 128 155 67 154 170 121Z"/>
 <path fill="#fff" d="M64 83H170V95H97ZM546 154L601 148 575 163H551Z"/>
 ${e("TURBO",130,9,1,"white")}${e("RIVALS",91,103,1.07,"gold")}
 </g></g></svg>`}var Vh=[{throttle:"KeyW",brake:"KeyS",left:"KeyA",right:"KeyD",drift:"Space",use:"KeyE",camera:"KeyC",recover:"KeyR"},{throttle:"ArrowUp",brake:"ArrowDown",left:"ArrowLeft",right:"ArrowRight",drift:"ShiftRight",use:"Slash",camera:"Period",recover:"Comma"}],lv={quality:2,fps:!1,sensitivity:1,shake:.35,vibration:!0,auto:!1,highContrast:!1,reduced:!1,music:.48,sound:.68,mute:!1,camera:0,blur:!1},Od="turborivals.v1";function Bd(){let i={};try{i=JSON.parse(localStorage.getItem(Od))||{}}catch{}return{xp:0,coins:500,races:0,wins:0,podiums:0,distance:0,drifts:0,powers:0,records:{},cups:[],driver:0,vehicle:0,driver2:1,vehicle2:1,drivers:[0,1,2,3,4,5,6,7],vehicles:[0,1,2,3,4,5,6,7],custom:{paint:null,wheels:0,decal:0,exhaust:0,outfit:0,victory:0},keys:Vh.map(e=>({...e})),track:0,speed:150,difficulty:1,laps:3,...i,settings:{...lv,...i.settings}}}function Vi(i){try{return localStorage.setItem(Od,JSON.stringify(i)),!0}catch{return!1}}var Hh=i=>1+Math.floor(i.xp/500),Gh=[["On the grid","Finish a race",i=>i.races>0],["Front runner","Win a race",i=>i.wins>0],["Sideways","Release 10 drift boosts",i=>i.drifts>=10],["Fully charged","Use 20 powers",i=>i.powers>=20],["Touring club","Drive 25 km",i=>i.distance>=25e3],["Timekeeper","Set a time trial record",i=>Object.keys(i.records).some(e=>e.startsWith("time-"))],["Collector","Own 12 vehicles",i=>i.vehicles.length>=12],["Cup holder","Win a series",i=>i.cups.some(e=>e.place===1)]];function kd(i,e){function t(r,o){r===o&&(o=(r+1)%16);let a=Qt.map((c,l)=>l).filter(c=>c!==r&&(!e||c!==o));for(let c=a.length-1;c>0;c--){let l=Math.floor(Math.random()*(c+1));[a[l],a[c]]=[a[c],a[l]]}return[r,...e?[o]:[],...a]}let n=t(i.driver,i.driver2);return t(i.vehicle,i.vehicle2).map((r,o)=>({vehicle:r,driver:n[o],stats:Wn[r]}))}function zd(i,e){return{round:0,tracks:Array.from({length:i==="gp"?4:i==="champ"?9:1},(n,s)=>(e+s)%9),points:new Array(16).fill(0),wins:new Array(16).fill(0)}}function So(i,e,t){return[i==="time"?"time":i==="mirror"?"mirror":"race",e,t.speed,t.laps].join("-")}function Vd(i,e,t,n,s){let{mode:r}=e.options,o=e.track.index,a=e.racers[0],c=r!=="time"&&r!=="free",l=a.finished||a.eliminated,h=Gh.filter(w=>!w[2](i)),u=l?60+15*a.lap+(c?(16-a.place)*5:25):0,f=l?40+(c?(16-a.place)*6:32):0;i.distance+=Math.max(0,a.s),i.drifts+=s.drifts,i.powers+=s.powers,l&&i.races++,c&&a.place===1&&i.wins++,c&&a.place<=3&&i.podiums++;let d=!1,g=!0,x=So(r,o,i),m=i.records[x];if(a.finished&&r!=="elim"&&(!i.records[x]||i.records[x]>a.finishTime)&&(i.records[x]=a.finishTime,d=!0,r==="time"))try{localStorage.setItem("ghost-"+x,JSON.stringify({time:a.finishTime,driver:a.driver,vehicle:a.vehicle,frames:n}))}catch{g=!1}let p=null,M=0,v=!1;if(t.tracks.length>1){for(let[w,E]of e.order.entries())t.points[E.id]+=[25,20,16,13,11,10,9,8,7,6,5,4,3,2,1,0][w],w||t.wins[E.id]++;p=e.order.slice().sort((w,E)=>t.points[E.id]-t.points[w.id]||t.wins[E.id]-t.wins[w.id]||w.place-E.place),M=p.indexOf(a)+1,t.round===t.tracks.length-1&&(i.cups.unshift({mode:r,place:M,points:t.points[0],start:t.tracks[0]}),v=M===1,M<=3&&(f+=300-50*M,u+=350-50*M))}let _=h.filter(w=>w[2](i)).map(w=>w[0]);f+=_.length*50,i.coins+=f,i.xp+=u;let S=Vi(i);return{xp:u,coins:f,pb:d,previous:m,ghostSaved:g,saved:S,ranking:p,place:M,champion:v,unlocks:_}}function Hd(i,e){try{let t=JSON.parse(localStorage.getItem("ghost-"+i));if(t?.time===e.records[i]&&t.frames?.length)return t}catch{}}var bs=i=>String(Math.floor(i)).padStart(2,"0"),Hi=i=>i>=0?bs(i/60)+":"+bs(i%60)+"."+bs(i*100%100):"--:--.--",Ss=i=>i+(["st","nd","rd"][i-1]||"th");var qd=[["single","Single Race","flag","Pick a track and beat 15 rivals."],["gp","Grand Prix","trophy","Four races with cumulative points."],["time","Time Trial","timer","Chase your personal best ghost."],["elim","Elimination","cross","Last place drops out every 8 seconds."],["mirror","Mirror Mode","mirror","Take on a reversed layout."],["champ","Championship","star","One title across all nine circuits."],["free","Free Drive","wheel","Practice without a finish line."],["split","Split Screen","split","Two players race on the same device."]],Wh=["Chase","Close","Wide","Cockpit","Cinematic"],hv=["Chromebook","Low","Medium","High","Ultra"],uv=["Rookie","Pro","Expert"],Gd={throttle:"Accelerate",brake:"Brake / Reverse",left:"Steer left",right:"Steer right",drift:"Drift / Hop / Trick",use:"Use power",camera:"Camera",recover:"Recover"},Wc=i=>i.replace(/^Key|^Digit/,"").replace("Arrow","").replace("ShiftRight","R Shift").replace("ShiftLeft","L Shift").replace("Slash","/").replace("Comma",",").replace("Period","."),Yd=[null,"#ef2a2f","#ff8d11","#fdd826","#acf338","#05c8af","#3f68fc","#ac55ff","#ff73be","#f4f9ff","#25314e"],Wd={wheels:["Stock","Gold","Neon","Rally"],decal:["Factory","Twin stripe","Checker","Lightning"],outfit:["Team","Midnight","Snow","Gold"],exhaust:["Flame","Ice","Plasma","Lime"],victory:["Salute","Wave","Dance","Fist pump"]},xt=(i,e,t="",n="",s="")=>`<button data-a="${i}" class="${t}" ${s?'style="'+s+'"':""} ${n?'aria-label="'+n+'"':""}>${e}</button>`,wo=(i,e,t="go",n="")=>xt(i,e+bt(t),"primary "+n),Xh=(i,e,t)=>xt(i,e,t?"tab active":"tab"),gr=(i,e,t)=>`<div class="cycle"><span>${e}</span>${xt(i+":-1",bt("next"),"arrow prev","Previous "+e)}<b>${t}</b>${xt(i+":1",bt("next"),"arrow","Next "+e)}</div>`;function Zd(i){return`<div class="status"><div class="level"><i>${bt("star")}</i><div>LV. ${bs(Hh(i))}<div class="xp"><span style="width:${i.xp%500/5}%"></span></div></div></div><div class="funds">${zh} ${i.coins.toLocaleString("en-US")}</div></div>`}var To=(i,e,t="")=>`<div class="heading">${xt("back",bt("back"),"round","Back")}<h1>${e}</h1><span>${t}</span>${Zd(i)}</div>`,fv=(i,e)=>`<div class="switch">${xt(i+":-1",bt("next"),"round prev","Previous")}<div>${e}</div>${xt(i+":1",bt("next"),"round","Next")}</div>`;function dv(i){return`<div class="main"><div class="top">${Zd(i)}${xt("mute",bt(i.settings.mute?"mute":"sound"),"round","Toggle sound")}${xt("full",bt("full"),"round","Fullscreen")}</div>
 ${Fd()}
 <nav>${[["play","Race","play"],["garage","Garage","garage"],["career","Career","trophy"],["settings","Settings","gear"]].map(([e,t,n],s)=>xt(e,"<span>"+bt(n)+t+"</span>"+bt("go"),"menu "+(s?"":"yellow"))).join("")}</nav>
 <div class="hero">${fv("pair","<strong>"+Qt[i.driver].name+"</strong><em>"+Wn[i.vehicle].name+"</em>")}</div>
 <div class="guide"><kbd>\u2191</kbd><kbd>\u2193</kbd> Navigate <kbd>Enter</kbd> Select</div></div>`}var Xd=An.map((i,e)=>{let t=Hc(e),n=[];for(let h=0;h<t.length;h+=5)n.push(t.sample(h));let s=n.map(h=>h.x),r=n.map(h=>h.z),o=Math.min(...s),a=Math.min(...r),c=Math.max(...s)-o,l=Math.max(...r)-a;return{shape:`<svg class="route" viewBox="${o-40} ${a-40} ${c+80} ${l+80}"><path d="M${n.map(h=>Math.round(h.x)+","+Math.round(h.z)).join(" ")}Z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="21"/><circle cx="${n[0].x}" cy="${n[0].z}" r="26" fill="white"/></svg>`,len:(t.length/1e3).toFixed(2)}}),pv=i=>{let{p:e,mode:t}=i,n=t==="split",s=t==="gp"||t==="champ",r=e.records[So(t,e.track,e)];return To(e,qd.find(o=>o[0]===t)[1],s?"Pick the opening circuit":"")+`<section class="setup"><div class="tracks">${An.map((o,a)=>xt("track:"+a,"<small>"+bs(a+1)+"</small>"+Xd[a].shape+"<b>"+o.name+"</b><em>"+Xd[a].len+" km</em>",(e.track===a?"active ":"")+"track","","--t:"+o.color)).join("")}</div>
 <div class="config panel"><h2>${An[e.track].name}</h2>
 <div class="tag">${s?t==="gp"?"4 rounds":"9 rounds":An[e.track].tag}${r&&!["elim","free"].includes(t)?" \xB7 Best "+Hi(r):""}</div>
 ${gr("speed","Speed",e.speed+" CC")}${t!=="time"&&t!=="free"?gr("difficulty","Rivals",uv[e.difficulty]):""}
 ${["elim","free"].includes(t)?"":gr("laps","Laps",e.laps)}
 ${xt("garage","<small>"+(n?"P1":"Driver")+"</small>"+Qt[e.driver].name+" / "+Wn[e.vehicle].name+bt("garage"),"loadout")}
 ${n?xt("garage2","<small>P2</small>"+Qt[e.driver2].name+" / "+Wn[e.vehicle2].name+bt("garage"),"loadout"):""}
 <div class="spacer"></div>
 ${n?"<p>P2 uses arrow keys, right Shift and / or a gamepad.</p>":""}
 ${s&&e.series?.[t]?xt("continue","Resume round "+(e.series[t].series.round+1)+" \xB7 "+An[e.series[t].series.tracks[e.series[t].series.round]].name,"tab"):""}
 ${wo("start",t==="free"?"Start driving":s&&e.series?.[t]?"New series":"Start race")}</div></section>`};function mv(i){let{p:e,preview:t,ride:n,garageTab:s,player:r}=i,o=Wn[n],a=Qt[t],c=s===0?Qt:Wn,l=s===0?t:n,h=s===0?e.drivers:e.vehicles,u=r?"2":"",f=r?"":"2",d=i.from==="setup"&&i.mode==="split",g=d&&(e["driver"+f]===t||e["vehicle"+f]===n),x=e.drivers.includes(t)?e.vehicles.includes(n)?"":"vehicle":"driver";return To(e,"Garage",d?"Player "+(r+1):"")+`<div class="garagewrap"><section class="panel garage"><div class="tabs">${(r?["Drivers","Karts"]:["Drivers","Karts","Style"]).map((m,p)=>Xh("gt:"+p,m,s===p)).join("")}</div>
 <div class="scroll">
 ${s!==2?`<div class="picks">${c.map((m,p)=>xt("pick:"+p,'<i style="background:'+m.color+'"></i>'+m.name+(h.includes(p)?"":bt("lock")),p===l?"active":"")).join("")}</div>
 <h2>${s===0?a.name+" <small>"+a.species+"</small>":o.name+" <small>"+o.type+"</small>"}</h2>
 ${s===0?"<p>"+a.bio+"</p>":'<div class="stats">'+["speed","accel","handling","traction","weight","drift","suspension","stability"].map(m=>"<div>"+m+'<i><span style="width:'+o[m]*100+'%"></span></i></div>').join("")+"</div>"}`:`<h3>Paint</h3><div class="paint">${Yd.map((m,p)=>xt("paint:"+p,'<i style="background:'+(m||o.color)+'">'+(m?"":bt("wheel"))+"</i>",e.custom.paint===m?"active":"",m||"Stock")).join("")}</div>
 ${Object.keys(Wd).map(m=>gr("custom:"+m,m,Wd[m][e.custom[m]])).join("")}<p>Style changes save automatically for Player 1.</p>`}
 </div>
 ${x?wo("buy:"+x,"Unlock "+x+" \xB7 "+(x==="driver"?250:350),"lock"):g?"<p>Choose a different driver and kart from the other player.</p>":wo("equip","Select","check")}
 </section>
 <div class="garagelabel"><strong>${a.name}</strong> ${o.name} <small>Drag to rotate</small></div></div>`}var $d=i=>Yd[i],Gc=(i,e,t,n=1)=>`<label>${e}<input type="range" aria-label="${e}" data-s="${i}" min="${n===1?0:.4}" max="${n}" step=".05" value="${t}"><b>${Math.round(t*100)}%</b></label>`,ws=(i,e,t)=>xt("toggle:"+e,t+"<b>"+(i[e]?"On":"Off")+"</b>","toggle");function gv(i){let{p:e,tab:t}=i,n=e.settings;return To(e,"Settings")+`<section class="panel settings"><div class="tabs">${["Display","Controls","Audio & access"].map((s,r)=>Xh("tab:"+r,s,t===r)).join("")}</div>
 <div class="scroll">${t===0?gr("quality","Graphics",hv[n.quality])+gr("camera","Camera",Wh[n.camera])+ws(n,"fps","Show FPS")+ws(n,"blur","Speed blur \xB7 High / Ultra")+Gc("shake","Camera shake",n.shake)+"<p>Resolution adapts during a race. Chromebook uses simplified lighting and fewer particles. High and Ultra add dynamic shadows and screen effects.</p>":t===1?`<div class="binds"><div>Action</div><div>Player 1</div><div>Player 2</div><div>Gamepad</div>
 ${Object.keys(Gd).map((s,r)=>"<span>"+Gd[s]+"</span>"+[0,1].map(o=>xt("key:"+o+":"+s,i.capture===o+":"+s?"Press key":Wc(e.keys[o][s]))).join("")+"<span>"+["RT / A","LT / B","Stick","Stick","RB / X","LB / Y","View","D-pad \u2191"][r]+"</span>").join("")}</div>
 ${Gc("sensitivity","Steering sensitivity",n.sensitivity,1.6)}${ws(n,"vibration","Controller vibration")}
 ${xt("resetkeys","Reset bindings","tab")}<p>Escape / Start pauses the race. Hold drift while turning and release for a boost. Tap drift in midair for a trick. For a launch boost, accelerate just after 1.</p>`:Gc("music","Music",n.music)+Gc("sound","Effects",n.sound)+ws(n,"mute","Mute all")+ws(n,"auto","Auto accelerate")+ws(n,"reduced","Reduce motion")+ws(n,"highContrast","High contrast HUD")}
 </div></section>`}function xv(i){let e=i.p;return To(e,"Career","Level "+Hh(e)+" \xB7 "+e.xp+" XP")+`<section class="panel settings"><div class="tabs">${["Statistics","Achievements","Records","Trophies"].map((t,n)=>Xh("tab:"+n,t,i.tab===n)).join("")}</div>
 <div class="scroll">${['<div class="careergrid">'+["Races","Wins","Podiums","Distance","Drift boosts","Powers used","Drivers","Karts"].map((t,n)=>"<div><small>"+t+"</small><h2>"+[e.races,e.wins,e.podiums,(e.distance/1e3).toFixed(1)+" km",e.drifts,e.powers,e.drivers.length+" / 16",e.vehicles.length+" / 16"][n]+"</h2></div>").join("")+"</div>",Gh.map(([t,n,s])=>'<div class="row">'+bt(s(e)?"trophy":"lock")+"<b>"+t+"</b><span>"+n+"</span></div>").join(""),Object.entries(e.records).map(([t,n])=>{let[s,r,o,a]=t.split("-");return'<div class="row"><b>'+An[r].name+"</b><span>"+s+" \xB7 "+o+" cc \xB7 "+a+" laps</span>"+Hi(n)+"</div>"}).join("")||"<p>Finish a circuit to set your first record.</p>",e.cups.map(t=>'<div class="row">'+bt("trophy")+"<b>"+Ss(t.place)+" \xB7 "+(t.mode==="gp"?"Grand Prix":"Championship")+"</b><span>"+An[t.start].name+"</span>"+t.points+" pts</div>").join("")||"<p>Complete a Grand Prix or Championship to see your standings.</p>"][i.tab]}</div></section>`}function _v(i){let{p:e,reward:t,race:n,series:s,mode:r}=i,o=n.racers[0],a=s.round+1<s.tracks.length,c=i.standings&&t.ranking,l=c?Ss(t.place)+" overall":o.eliminated?Ss(o.place)+" \xB7 Out":r==="time"?t.pb?"New record":"Time trial":Ss(o.place)+" place";return`<div class="finish panel"><div class="eyebrow">${n.track.name} ${t.ranking?" \xB7 Round "+(s.round+1)+" / "+s.tracks.length:""}</div>
 <h1>${l}</h1>
 <div class="rewards"><span>+${t.xp} XP</span>${zh} +${t.coins} ${t.ranking?xt("standings",c?"Race results":"Series points","tab"):""}</div>
 ${t.unlocks.length?"<p>Achievement \xB7 "+t.unlocks.join(", ")+"</p>":""}
 ${t.champion?"<h2>Series champion!</h2>":""}
 <div class="scroll">${r==="time"?'<div class="careergrid"><div><small>Race time</small><h2>'+Hi(o.finishTime)+"</h2></div><div><small>Previous best</small><h2>"+Hi(t.previous)+"</h2></div></div><br><p>"+(t.pb?t.ghostSaved?"Your fastest run is now the ghost for this circuit, speed and lap count.":"Your best time improved, but there was no space to save the ghost.":"You finished "+(o.finishTime-t.previous).toFixed(2)+" seconds behind your best.")+"</p>":(c||n.order).map((h,u)=>'<div class="row '+(h.id<n.options.players?"me":"")+'">'+bs(u+1)+' <i style="background:'+Qt[h.driver].color+'"></i><b>'+Qt[h.driver].name+(h.id<n.options.players?r==="split"?" \xB7 P"+(h.id+1):" \xB7 You":"")+"</b><span>"+Wn[h.vehicle].name+"</span>"+(c?s.points[h.id]+" pts":h.eliminated?"Out":h.finishTime?Hi(h.finishTime):Math.floor(h.s)+" m")+"</div>").join("")}</div>
 <div class="tabs">${xt("home","Home","tab")}${xt("replay","Replay","tab")}${wo(a?"next":"retry",a?"Next race":"Race again")}</div>
 ${t.saved&&t.ghostSaved?"":"<p>Storage full or unavailable. This result may only last this session.</p>"}</div>`}function Jd(i){let e=i.p;switch(i.screen){case"home":return dv(e);case"play":return To(e,"Race mode")+`<section class="modes">${qd.map(([t,n,s,r])=>xt("mode:"+t,bt(s)+"<b>"+n+"</b><span>"+r+"</span>"+bt("next"),"mode")).join("")}</section>`;case"setup":return pv(i);case"garage":return mv(i);case"settings":return gv(i);case"career":return xv(i);case"loading":return'<div class="loading">'+An[i.active].name+"<i></i></div>";case"pause":return`<section class="panel pause"><h1>Paused</h1><p>${i.race.track.name}</p>${wo("resume","Resume","play")}${xt("restart","Restart race","tab")}${xt("home","Leave race","tab")}<p>Hold drift through a corner. Release when the sparks light up for a speed boost.</p></section>`;case"results":return _v(i);case"replay":return'<div class="movie">'+xt("back",bt("back")+" Replay","tab")+"<b>"+i.race.track.name+"</b></div>"}return""}var{min:xr,max:$h,abs:qh,sin:Yh}=Math,Eo=i=>$h(0,xr(1,i)),Kd=[2450,1210,650,164,390,810,330,2020,1470],vv={asphalt:710,dirt:267,snow:1190,wood:353,mud:195,water:1768,ice:1430,sand:492,grass:542,oil:463},jd=[48,33,79,44,39,56,95,62,51,36,83,41,45,52,91,66],yv=[494,219,625,552,280,567,389,327,451,302,694,374,752,344,179,235],Zh=[["triangle",122,690,.33,330,1],["sine",408,1700,.142,1620,3],["sine",416,42,.58,138,1],["triangle",2260,970,.19,6040,4],["sine",654,1008,.46,1600,2],["sine",641,169,.63,837,1],["triangle",110,613,.108,286,4],["sawtooth",191,81,.16,486,2],["triangle",174,31,.66,89,1],["sawtooth",71,219,.31,194,2],["sine",684,1841,.22,2773,2],["square",259,189,.079,650,3],["sine",1127,197,.302,325,2],["sawtooth",136,684,.53,427,1],["triangle",1589,196,.24,1517,3]],Ts=(i,e,t,n=.039)=>i.setTargetAtTime(e,t.currentTime,n),Xc=class{constructor(e){this.settings=e,this.track=-1,this.paused=!1,this.channel=null,this.active=0}unlock(){if(!this.ctx){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return;try{this.ctx=new e({latencyHint:"interactive"})}catch{return}let t=this.ctx,n=t.createDynamicsCompressor();n.threshold.value=-13,n.knee.value=11,n.ratio.value=6,n.attack.value=.006,n.release.value=.18,n.connect(t.destination),this.master=t.createGain(),this.master.connect(n),this.noise=t.createBuffer(1,2*t.sampleRate,t.sampleRate);let s=this.noise.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.music=new Audio,this.music.loop=!0,this.music.preload="auto",this.refresh(),this.track>=0&&this.start(this.track)}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!this.paused&&this.track>=0&&this.music.paused&&this.music.volume>0&&this.play()}play(){this.music&&!this.paused&&this.track>=0&&this.music.volume>0&&this.music.play()?.catch(()=>{})}refresh(){if(!this.ctx)return;let{mute:e,sound:t,music:n}=this.settings;Ts(this.master.gain,e?0:Eo(t),this.ctx,.013),this.music.volume=e?0:.69*Eo(n),this.music.volume?this.music.paused&&this.play():this.music.pause()}pause(e){this.paused=e,this.channel&&Ts(this.channel.gain,e?0:1,this.ctx,.014),e?this.music?.pause():this.play()}stop(){if(this.track=-1,this.paused=!1,this.race=null,this.music&&(this.music.pause(),this.music.readyState&&(this.music.currentTime=0)),this.channel){let e=this.ctx.currentTime;Ts(this.channel.gain,0,this.ctx,.012);for(let t of this.loops)t.stop(e+.087);this.channel=null,this.loops=null}}start(e){if(this.stop(),this.track=e,!this.ctx)return;let t=this.ctx;this.music.src=globalThis.turboRivalsMusic?.[e]||"assets/track"+e+".mp3",this.play(),this.channel=t.createGain(),this.channel.connect(this.master),this.loops=[],this.rev=0,this.shift=0,this.ambienceTime=3;let n=(s,r=1,o=!1)=>{let a=s==="noise",c=a?t.createBufferSource():t.createOscillator();a?(c.buffer=this.noise,c.loop=!0):c.type=s;let l=t.createBiquadFilter();l.type=a?"bandpass":"lowpass",l.Q.value=r;let h=t.createGain();h.gain.value=0,c.connect(l).connect(h);let u=o&&t.createStereoPanner?t.createStereoPanner():null;return u?h.connect(u).connect(this.channel):h.connect(this.channel),this.loops.push(c),a?c.start(0,Math.random()*2):c.start(),(f,d,g=2300,x=0)=>{a||Ts(c.frequency,f,t),Ts(l.frequency,a?f:g,t,.078),Ts(h.gain,d,t,.069),u&&Ts(u.pan,x,t,.09)}};this.bass=n("triangle"),this.motor=n("sawtooth",.4),this.whine=n("sine"),this.road=n("noise",.44),this.skid=n("noise",8),this.wind=n("noise",.55),this.air=n("noise",.87),this.opponent=n("sawtooth",.45,!0)}update(e,t,n){if(this.race=t,!this.channel||this.paused||this.ctx.state!=="running"||this.settings.mute)return;let s=t.racers[0],r=qh(s.speed),o=xr(1.6,r/s.top),a=s.eliminated?0:Eo(n?.[0]?.throttle??s.rev??0),c=s.vehicle,l=c%8===2||c%8===6,h=l?0:xr(4,Math.floor(o*5));h!==this.shift&&h>this.shift&&this.sound("noise",142,82,.083,.109),this.shift=h;let u=s.air||!t.live?a*.84:.15*a+o*(l?1:1.86)-h*.198+.025*Yh(t.time*22);this.rev+=($h(0,u)-this.rev)*(1-Math.exp(-e*9));let f=jd[c]*(1+this.rev*1.79+(s.boost?.18:0)),d=(s.eliminated?0:1)*(.48+a*.41+xr(o,.9)*.24);this.bass(f,.112*d),this.motor(f*2.006,d*(l?.024:.071),266+this.rev*450+175*a),this.whine(f*(l?2.69:3.037),d*(l?.039:.013),1250);let g=s.air?0:Eo(o*1.94);this.road((vv[s.surface]||580)*(.57+.55*o),g*(s.surface==="asphalt"?.029:.064)),this.skid(739+87*Yh(23*t.time)+o*367,.117*g*Eo((s.drift?.64:0)+s.brake*.38+qh(s.vx)*.019+(s.slip?.45:0))),this.wind(393+o*504,.061*o+(s.boost?.085:0)+(s.storm?.114:0)),this.air(Kd[this.track]*(1+.135*Yh(.51*t.time)),.026+.068*t.weather);let x=24,m=0,p=71,M=t.track.length;for(let v of t.racers){if(v===s||v.eliminated||v.phantom)continue;let _=v.s-s.s-Math.round((v.s-s.s)/M)*M,S=Math.hypot(_,v.x-s.x);S>=x||(x=S,m=(v.x-s.x)/$h(1,S),p=jd[v.vehicle]*(1+qh(v.speed)*.038)*2*(1+Math.sign(_)*(s.speed-v.speed)*.0028))}this.opponent(p,.052*((24-x)/24)**2,627,m),(this.ambienceTime-=e)<=0&&(this.ambienceTime=5+Math.random()*7,this.track===1||this.track===5?(this.sound("sine",2240,3330,.19,.014),this.sound("sine",2130,2720,.118,.011,.228)):this.track===6||this.track===3?this.sound("noise",122,41,1.4,.16):this.track===7?this.sound("noise",419,167,.291,.07):this.sound("noise",Kd[this.track],493,.89,.036))}sound(e,t,n,s,r,o=0,a=!1){let c=this.ctx;if(!c||this.settings.mute||!this.settings.sound||this.active>=38||!a&&(!this.channel||this.paused))return;let l=e==="noise",h=l?c.createBufferSource():c.createOscillator(),u=c.currentTime+o,f=h;l?(h.buffer=this.noise,f=c.createBiquadFilter(),f.type="bandpass",f.Q.value=.75,h.connect(f)):h.type=e,f.frequency.setValueAtTime(t,u),f.frequency.exponentialRampToValueAtTime(n,u+s);let d=c.createGain();d.gain.setValueAtTime(0,u),d.gain.linearRampToValueAtTime(r,u+xr(s*.15,.032)),d.gain.exponentialRampToValueAtTime(1e-4,u+s),f.connect(d).connect(a?this.master:this.channel),this.active++,h.onended=()=>{h.disconnect(),f.disconnect(),d.disconnect(),this.active--},h.start(u),h.stop(u+s+.01)}click(){this.sound("sine",935,555,.083,.105,0,!0),this.sound("noise",3750,1410,.05,.063,0,!0)}countdown(e){let t=e?555:992;this.sound("triangle",t,t*(e?.98:1.11),e?.24:.47,.232),this.sound("sine",t*2,t*2,e?.13:.284,.082)}cheer(){this.sound("noise",579,1081,1.72,.197),this.sound("noise",1951,940,1.12,.12,.071);for(let e=0;e<4;e++)this.sound("sine",1205+e*147,2185-e*57,.37,.016,.058*e)}voice(e,t){let n=yv[e.driver],s=e.driver===6?"square":e.driver%3===0?"triangle":"sine",r=.31+.02*(e.driver%6);this.sound(s,n*(t?.81:1.23),n*(t?1.56:.41),r,.086),this.sound("sine",n*1.99,n*(t?2.77:1.15),r*.71,.038,.023),t&&this.sound(s,n*1.61,n*1.135,r*.71,.055,r*.48)}event(e,t,n){if(!(!this.channel||!t||this.paused||this.settings.mute)){if(t.ai){let s=this.race?.racers[0];if(!s||Math.hypot(s.x-t.x,s.s-t.s)>14||this.active>14)return;(e==="hit"||e==="break")&&this.sound("noise",470,100,.182,.076),e==="power"&&this.sound("triangle",Zh[n][1],Zh[n][2],.21,.022);return}switch(e){case"collect":for(let s=0;s<5;s++)this.sound("sine",682+s*133,1320+s*77,.092,.086,s*.103);this.sound("sine",921,1849,.181,.12,.671);break;case"power":{let[s,r,o,a,c,l]=Zh[n];this.sound("noise",c,c*.5,a+.18,.16);for(let h=0;h<l;h++)this.sound(s,r*(1+h*.064),o,a,.133,h*a*.54);(n===0||n===9||n===13)&&this.voice(t,!0);break}case"go":case"lap":case"finish":this.cheer(),e==="finish"&&this.voice(t,t.place<=3);break;case"boost":this.sound("noise",380,2050,.66,.174),this.sound("sine",143,319,.271,.091);break;case"hit":this.sound("noise",941,111,.239,.239),this.sound("triangle",134,47,.227,xr(.235,.047+n*.018)),n>5&&this.voice(t,!1);break;case"shield":this.sound("triangle",1321,831,.29,.146);break;case"break":for(let s=0;s<4;s++)this.sound("noise",1570+s*450,411,.187,.18,s*.043);break;case"land":this.sound("sine",126,37,.172,.162),this.sound("noise",365,147,.185,.165),this.sound("triangle",97,155,.128,.061,.072);break;case"jump":this.sound("noise",130,1137,.324,.168);break;case"trick":this.voice(t,!0);break;case"drift":this.sound("triangle",389+137*n,748+265*n,.183,.112);break;case"splash":this.sound("noise",1922,263,.513,.317);break;case"shortcut":this.sound("sine",587,1717,.298,.112);break;case"recover":this.sound("sine",283,831,.333,.095);break;case"eliminate":this.voice(t,!1);break}}}};var Jh={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",KeyW:"up",KeyS:"down",KeyA:"left",KeyD:"right"},Mv=new Set(["Enter","NumpadEnter","Space"]),Qd=i=>Math.max(-1,Math.min(1,i));function Kh(i=0){let e=Math.abs(i);return e<=.14?0:Math.sign(i)*Math.min(1,(e-.14)/.86)}function qc(i,e){let t=i?.buttons?.[e];return typeof t=="number"?t:t?.value??+!!t?.pressed}function bv(){try{return[...navigator.getGamepads()].filter(i=>i&&i.connected!==!1)}catch{return[]}}var Sv=()=>({throttle:0,brake:0,steer:0,drift:!1,use:!1,recover:!1}),Yc=class{constructor(e,t,n=()=>{}){this.p=e,this.action=t,this.unlock=n,this.screen="home",this.players=1,this.capturing=!1,this.held=new Set,this.taps=new Set,this.touch=new Set,this.history=new Map,this.assigned=[],this.down=s=>this.key(s),this.up=s=>this.held.delete(s.code),this.blur=()=>this.clear(),window.addEventListener("keydown",this.down),window.addEventListener("keyup",this.up),window.addEventListener("blur",this.blur),window.addEventListener("pointerdown",n)}clear(){this.held.clear(),this.touch.clear(),this.taps.clear();for(let e of this.history.values())e.next=1/0}destroy(){this.clear(),window.removeEventListener("keydown",this.down),window.removeEventListener("keyup",this.up),window.removeEventListener("blur",this.blur),window.removeEventListener("pointerdown",this.unlock)}key(e){let t=e.code,n=this.held.has("ControlLeft")||this.held.has("ControlRight");if(!(e.defaultPrevented||!t||e.isComposing||e.metaKey||e.altKey||e.ctrlKey&&!n&&!t.startsWith("Control"))){if(e.repeat||this.unlock(),this.capturing||t==="Escape"){e.preventDefault(),e.repeat||this.action(t==="Escape"?"back":"bind:"+t);return}if(!(e.target?.type==="range"&&t.startsWith("Arrow"))){if(this.screen==="race"||this.screen==="intro")for(let s=0;s<this.players;s++){let r=this.p.keys[s];if(Object.values(r).includes(t)&&!(this.screen==="intro"&&t!==r.throttle)){if(e.preventDefault(),e.repeat)return;t===r.camera?this.action("camera:"+s):(this.held.add(t),(t===r.drift||t===r.use||t===r.recover)&&this.taps.add(t));return}}this.screen!=="race"&&(Jh[t]||Mv.has(t))&&(e.preventDefault(),this.screen!=="loading"&&(!e.repeat||Jh[t])&&this.action(Jh[t]||"enter"))}}}poll(e,t,n){let s=e.index,r=this.history.get(s)||{bits:0,direction:null,next:0},o=0;for(let m=0;m<16;m++)(qc(e,m)>.5||e.buttons[m]?.pressed)&&(o|=1<<m);let a=o&~r.bits,c=m=>a&1<<m,l=m=>o&1<<m,h=Kh(e.axes?.[0]),u=Kh(e.axes?.[1]),f=l(12)?"up":l(13)?"down":l(14)?"left":l(15)?"right":Math.max(Math.abs(h),Math.abs(u))<.5?null:Math.abs(h)>Math.abs(u)?h>0?"right":"left":u>0?"down":"up",d=f!==r.direction;(a||f&&d)&&this.unlock();let g=d?n+365:r.next,x;return c(9)?x="back":this.capturing?c(1)&&(x="back"):this.screen==="race"?c(8)&&t>=0&&(x="camera:"+t):this.screen!=="loading"&&(c(1)?x="back":c(0)?x="enter":f&&(d||n>=r.next)&&(x=f,d||(g=n+130))),this.history.set(s,{bits:o,direction:f,next:g}),x}frame(e,t,n=1){(this.screen==="race"||this.screen==="intro")&&e!=="race"&&e!=="intro"&&this.clear(),this.screen=e,this.players=n,this.capturing=!!t;let s=bv(),r=performance.now();this.assigned=n===2&&s.length===1?[null,s[0]]:s.slice(0,n);let o;for(let c of s){let l=this.poll(c,this.assigned.indexOf(c),r);(!o||l==="back")&&(o=l)}for(let c of this.history.keys())s.some(l=>l.index===c)||this.history.delete(c);o&&this.action(o);let a=[];for(let c=0;c<n;c++){if(this.screen!=="race"||this.capturing){a.push(Sv());continue}let l=this.assigned[c],h=this.p.keys[c],u=M=>this.held.has(h[M])||this.taps.has(h[M])||c===0&&this.touch.has(M),f=M=>qc(l,M)>.5||!!l?.buttons?.[M]?.pressed,d=u("brake")||f(1)?1:qc(l,6),g=this.p.settings.auto&&d<.05,x=u("throttle")||f(0)||g?1:qc(l,7),m=Number(u("right")||f(15))-Number(u("left")||f(14)),p=Qd((m||Kh(l?.axes?.[0]))*this.p.settings.sensitivity);a.push({throttle:x,brake:d,steer:p,drift:u("drift")||f(5)||f(2),use:u("use")||f(4)||f(3),recover:u("recover")||f(12)})}return this.taps.clear(),a}rumble(e,t,n){if(!this.p.settings.vibration)return;let s=this.assigned[e],r=s?.vibrationActuator||s?.hapticActuators?.[0];if(!r)return;let o=Math.max(0,Qd(t)),a=Math.max(0,Math.round(n));try{(r.playEffect?r.playEffect("dual-rumble",{startDelay:0,duration:a,strongMagnitude:o,weakMagnitude:o*.68}):r.pulse?.(o,a))?.catch?.(()=>{})}catch{}}};var Zc=[[1248851,16740501,16756693,7427251,3683416,1446968,16722324,1187925,0,.0048],[1082351,16775360,16772249,10937784,13996371,6435365,16737296,47264,1,.007],[1476063,16767449,16764821,12639743,14348287,2320049,16073529,4307191,1,.0048],[1641787,16741395,16749900,10175812,5653334,2694459,16729600,16727296,0,.0069],[132124,4268952,16745454,3484017,5853064,1512514,16726254,1380925,0,.0038],[96746,16772283,16771211,11592698,13074513,353178,16726111,50138,1,.0047],[396842,7905233,9485294,5724312,5722749,2496566,10974463,1394803,0,.009],[6304686,16761978,16756806,14064510,9597052,2699853,16751128,6768470,1,.005],[7364084,16760805,16771007,16758233,14913456,7484756,15815317,10176043,1,.006]];function wv(i,e){let t=new Uint8Array(131072),n=new Fe,s=new Fe(i[1]),r=new Fe(i[0]),o=new Fe(i[2]);for(let c=0;c<256;c++)for(let l=0;l<128;l++){let h=Math.sin((l/127-.5)*Math.PI),u=(l*256+c)*4;n.copy(s).lerp(r,Math.sqrt(Math.abs(h))),h<.02?n.multiplyScalar(.19):e&&h<.12+.23*Math.cos(Math.floor(c/3)*31.7)&&n.set(c%7?1379892:c%2?16726203:2220031),Math.hypot(c-30,l-75)<4&&n.copy(o),n.convertLinearToSRGB(),t[u]=255*n.r,t[u+1]=255*n.g,t[u+2]=255*n.b,t[u+3]=255}let a=new Di(t,256,128);return a.colorSpace=Ft,a.mapping=ir,a.needsUpdate=!0,a}function ep(i,e,t,n,s){let r=t.index,o=Zc[r],a=!!o[8],c=r===0;i.background=new Fe(o[3]),i.fog=new as(o[3],o[9]*(n<2?1.3:1)),i.environment=n>0?wv(o,c):null,i.environmentIntensity=a?.48:.74;let l=new fi(a?14941439:13688063,r===3?16737082:o[1],a?1.6:1.48),h=new dn(a?16772824:16766961,a?2.45:1.95);h.castShadow=n>=3,h.shadow.mapSize.setScalar(n===4?2048:1024),Object.assign(h.shadow.camera,{top:39,bottom:-39,left:-39,right:39,near:2,far:180}),h.shadow.bias=-25e-5,h.shadow.normalBias=.032,h.shadow.camera.updateProjectionMatrix();let u=new dn(a?11784191:5689343,a?.45:1);u.position.set(-1,.35,-1),e.add(l,h,h.target,u);let f=new $e(new Wt(1,32,16),new Bt({side:Pt,depthWrite:!1,defines:{DETAILED_SKY:n>=3?1:0,WORLD_ID:r},uniforms:{zen:{value:new Fe(o[0])},hor:{value:new Fe(o[1])},star:{value:new Fe(o[2])},timer:s,day:{value:+a}},vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
      }`,fragmentShader:`
      varying vec3 ray;
      uniform vec3 zen,hor,star;
      uniform float day,timer;
      float noise(vec2 uv){vec3 v=fract(vec3(uv.xyx)*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
      void main(){
        vec3 r=normalize(ray);
        float h=max(0.,r.y);
        float sun=max(dot(r,normalize(vec3(.32,.28,-1.))),0.);
        vec3 c=mix(hor,zen,pow(smoothstep(.0,.68,h),.38));
        c+=star*(pow(sun,10.)*.24+pow(sun,110.)*.4+smoothstep(.988,.99,sun));
        if(day<.5){
          vec2 grid=vec2(atan(r.x,r.z),asin(r.y))*180.;
          float s=noise(floor(grid));
          if(s>.969)c+=vec3(1.-smoothstep(.0,.16,length(fract(grid)-.5)))*(.7+.4*sin(timer*1.4+s*800.))*smoothstep(.06,.28,h);
        }else{
          vec2 uv=r.xz/max(.08,h)*vec2(1.,3.)+timer*.014;
          float band=sin(uv.y+.6*sin(uv.x*2.))+sin(uv.x+uv.y*.7)+.3*cos(uv.y*4.);
          c=mix(c,vec3(1.),.56*smoothstep(.5,1.6,band)*smoothstep(.055,.3,h));
        }
        #if DETAILED_SKY
          vec2 polar=vec2(r.x-.297,r.y-.257);
          float angle=atan(polar.y,polar.x);
          float rays=.55+.24*cos(17.*angle+timer*.18)+.19*sin(36.*angle-timer*.14);
          c+=star*pow(sun,13.)*rays*.31;
          #if WORLD_ID==4 || WORLD_ID==2
            float phi=atan(r.x,r.z);
            float arc=.28+.055*cos(phi*5.+timer*.28)+.032*cos(phi*11.-timer*.16);
            float curtain=exp(-abs(r.y-arc)*18.)*(.78+.22*sin(phi*131.-timer*.42));
            c+=mix(vec3(.05,.55,.35),vec3(.31,.12,.69),.5+.5*cos(phi*6.))*curtain;
          #endif
        #endif
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));if(f.frustumCulled=!1,f.renderOrder=500,e.add(f),r!==4){let d=new $e(new Gt(1150,1150,n>1?96:12,n>1?96:12),new Et({color:o[7],metalness:.22,roughness:.21,emissive:o[7],emissiveIntensity:r===3?.8:.18}));d.rotation.x=-Math.PI/2,d.position.set(140,-3.3,0),d.material.customProgramCacheKey=()=>`sea-${r}-${n}`,d.material.onBeforeCompile=g=>{g.uniforms.oceanTime=s,g.vertexShader=`uniform float oceanTime;varying vec2 ocean;
`+g.vertexShader.replace("#include <begin_vertex>",`
        vec3 transformed=position;
        ocean=position.xy;
        transformed.z+=.3*sin(position.x*.15+oceanTime*.6)+.17*sin(position.y*.08+oceanTime);
      `),g.fragmentShader=`uniform float oceanTime; varying vec2 ocean;
`+g.fragmentShader.replace("#include <normal_fragment_maps>",`
        float a=sin(ocean.x*1.4+oceanTime+sin(ocean.y*2.7))+sin(ocean.y*2.5-oceanTime+sin(ocean.x*1.5));
        normal=normalize(normal+mat3(viewMatrix)*vec3(.15*a,0.,.12*sin(ocean.x+ocean.y+oceanTime)));
        diffuseColor.rgb+=vec3(.24)*smoothstep(1.75,2.,a);
        ${n>=3?`
          vec2 flow=vec2(.7*ocean.x+.33*ocean.y,.89*ocean.y-.4*ocean.x);
          float cap=sin(flow.y-.46*oceanTime+sin(1.37*flow.x+oceanTime*.64));
          cap+=.48*sin(3.4*flow.x+4.2*flow.y-oceanTime*.93)+.38*a;
          float grazing=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),4.);
          ${r===3?`
            diffuseColor.rgb=mix(vec3(.21,.025,.018),vec3(1.,.4,.012),smoothstep(-.72,1.2,cap));
            totalEmissiveRadiance*=.38+.76*smoothstep(-.56,.72,cap);
          `:`
            diffuseColor.rgb+=vec3(.56,.77,.9)*smoothstep(1.39,1.57,cap);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.48,.72),.35*grazing);
          `}
        `:""}
      `)},e.add(d)}return(d,g)=>{let x=h.target.position;g.getWorldDirection(x).multiplyScalar(14).add(g.position),h.position.set(x.x+46,x.y+76,x.z+30),r===6&&(l.intensity=d%16<.16||d%16>.32&&d%16<.4?5.8:1.3)}}function tp(i,e,t){let n=i.index,s=n===0,r=256,o=new Uint8Array(r*r*4);for(let h=0;h<r;h++)for(let u=0;u<r;u++){let f=4*(h+u*r),d=t(),g=n===5,x=[0,4,6,7,8].includes(n),m=g&&u%16===0||x&&(h%64===0||u%64===0);o[f]=m?25:135+d*54+(g?28*Math.sin(u*.8+h*.04):0),o[f+1]=m?246:(s?74:150)+d*70,o[f+2]=s||n===4?196:36,o[f+3]=255}let a=new Di(o,r,r);a.wrapS=a.wrapT=ci,a.magFilter=un,a.minFilter=th,a.generateMipmaps=!0,a.anisotropy=e>=3?8:2,a.needsUpdate=!0;let c=null;if(e>=3){let h=new Uint8Array(o.length),u=(f,d)=>o[4*((f&255)+((d&255)<<8))];for(let f=0;f<r;f++)for(let d=0;d<r;d++){let g=(d*r+f)*4,x=u(f-1,d)-u(f+1,d),m=u(f,d-1)-u(f,d+1),p=127/Math.hypot(x,m,186);h[g]=128+x*p,h[g+1]=128+m*p,h[g+2]=128+186*p,h[g+3]=255}c=new Di(h,r,r),c.wrapS=c.wrapT=ci,c.magFilter=un,c.minFilter=$n,c.generateMipmaps=!0,c.anisotropy=a.anisotropy,c.needsUpdate=!0}let l=new Et({color:Zc[n][4],roughness:1,metalness:e<2?.1:.45,roughnessMap:a,metalnessMap:a,bumpMap:e===2?a:null,bumpScale:.024,normalMap:c,normalScale:new we(.56,.56),displacementMap:e>=3?a:null,displacementScale:.018,displacementBias:-.012});return l.customProgramCacheKey=()=>`road-${n}-${e}`,l.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <color_fragment>",`
      vec2 st=vRoughnessMapUv;
      ${e===4?`
        // Occlusion search in the tangent frame defined by the road ribbon.
        vec3 dir=normalize(vViewPosition);
        vec3 N=normalize(vNormal);
        vec3 dp1=dFdx(-vViewPosition),dp2=dFdy(-vViewPosition);
        vec3 t=normalize(cross(dp2,N)*dFdx(st.x)+cross(N,dp1)*dFdy(st.x));
        vec3 b=normalize(cross(dp2,N)*dFdx(st.y)+cross(N,dp1)*dFdy(st.y));
        vec2 stepUV=vec2(dot(dir,t),dot(dir,b))*.00045/max(.13,abs(dot(N,dir)));
        float depth=0.;
        for (int k=0;k<7;k++) {
          if(depth > 1.-texture2D(roughnessMap,st).r)break;
          depth+=1./7.; st-=stepUV;
        }
      `:""}
      float h=texture2D(roughnessMap,st).r;
      float edge=abs(st.x-1.375);
      diffuseColor.rgb*=.52+h*.8-.32*smoothstep(1.23,1.375,edge);
      ${s?"diffuseColor.rgb+=mix(vec3(.01,.28,.48),vec3(.51,.015,.25),step(1.375,st.x))*pow(edge*.72,4.)*(.61+.37*sin(st.y*3.14+h*6.));":""}
    `)},l}function np(i){let e=new Mt;return e.onBeforeCompile=t=>{t.uniforms.pulse=i,t.vertexShader=`varying vec2 gridUV;
`+t.vertexShader.replace("#include <begin_vertex>",`
      vec3 transformed=position;
      gridUV=uv*vec2(length(instanceMatrix[0].xyz)*.6,length(instanceMatrix[1].xyz)*.5);
    `),t.fragmentShader=`uniform float pulse; varying vec2 gridUV;
`+t.fragmentShader.replace("#include <color_fragment>",`
      vec2 g=fract(gridUV);
      vec2 i=floor(gridUV);
      float r=fract(sin(dot(i,vec2(52.13,9.234)))*427.78);
      float win=smoothstep(.1,.19,g.x)*smoothstep(.9,.81,g.x)*smoothstep(.19,.28,g.y)*smoothstep(.71,.62,g.y);
      vec3 lamp=mix(vColor.rgb,vec3(1.,.63,.3),step(.9,r));
      diffuseColor.rgb=vec3(.018,.012,.071)+vColor.rgb*.026+win*lamp*(.08+step(.68,r)*.86)*(.86+.14*sin(pulse+i.y));
    `)},e}var cn=Math.PI*2,Ao=Math.PI/2,{abs:_r,sin:ct,cos:nn,max:jh,floor:Tv}=Math,Qe=16775654,Xi=1052198,Vt=16763433,mn=16524368,Gi=16729788,Wi=3013375,ot=[-1,1];function Ev({track:i,L:e,id:t,q:n,rim:s,accent:r,glow:o,night:a,rand:c,pick:l,at:h,place:u,box:f,tub:d,ball:g,cone:x,rock:m,ring:p,gear:M,animate:v,tunnelAt:_,tunnelLength:S}){let w=[Wi,Gi,Vt,Qe,mn,6619030],E=[];for(let U=0;U<e;U+=4)E.push(i.sample(U));let D=(U,P,R)=>!E.some(F=>(U-F.x)**2+(P-F.z)**2<(12+R)**2);function y(U,P){h(U,P*14,.08),f(0,-2,0,4,4,9,s);let R=n>=3?3:1;for(let F=0;F<R;F++){let V=P*F*1.45;F&&f(V,-1+F*.55,0,1.53,2+F*1.01,9,s);for(let I=-3;I<=3;I++){let Y=I*.47+U*.13+F*.75;v((te,W,ae,Ae)=>{let X=Ae.some(H=>_r((H.s+e)%e-U)<24);te.position.set(V,F*1.05+_r(ct(7*W+Y))*(X?.69:.13),I*1.21),te.rotation.x=.14*ct(W*5+Y)},()=>{let te=l(w);d(0,.62,0,.72,1.34,.72,te),m(0,1.53,0,.89,.93,.89,Qe),f(-P*.4,1.51,0,.2,.34,.55,Xi);for(let W of ot)f(0,1.2,W*.47,.16,.81,.16,te,"solid",0,0,W*.51);F===R-1&&n>=2&&!(I%3)&&(f(0,2.15,.55,.07,1.69,.07,Qe),f(0,2.86,.17,.061,.64,.84,te,"lit"),f(0,2.9,.17,.075,.1,.84,Qe,"lit"))})}}}for(let U=0;U<5;U++)for(let P of ot)y(9+U*10,P);function b(U,P,R,F){u(U,-7,P);let V=l([12413183,3264255,16223710,16763289,4625919]);f(0,F/2,0,R,F,R,V,"city"),f(0,F-1,0,R+.34,.74,R+.34,V,"lit");for(let I of ot)f(R*.496*I,F/2,R*.498,.43,F,.44,V,"lit");c()<.55&&(f(0,F+R*.19,0,R*.7,R*.4,R*.7,Xi),f(0,F+R*.39,0,R*.74,.36,R*.74,V,"lit"),d(0,F+R*.62,0,.33,R*.65,.33,s),g(0,F+R*.94,0,.92,.92,.92,mn,"lit"))}function C(U,P,R,F){u(U,-5,P);let V=[0,4617292,7443645,3746112,0,4627058,3483736,8865588,15827871][t];if(t===8||t===5){m(0,0,0,R,F*1.6,R,V),m(0,F*.59,0,R*.68,F*.5,R*.68,t===8?16772593:2477980);return}x(0,F*.5,0,R,F,R,V);let I=[0,7719490,Qe,16736779,0,10672484,7693500,Vt,16772068][t];if(x(0,F*.81,0,R*.48,F*.43,R*.48,I,t===3?"lit":"solid"),t===3){d(0,F*.89,0,R*.22,F*.13,R*.22,mn,"lit");for(let Y=0;Y<6;Y++){let te=Y*cn/6;f(ct(te)*R*.21,F*.64,nn(te)*R*.21,2,F*.58,3,16736779,"lit",0,te,-Math.atan(R*.48/F))}}}if(t===0){for(let U=-8;U<16;U++)for(let P=-13;P<13;P++){let R=U*38+c()*7,F=P*38+c()*7;c()<(n<2?.61:.41)||D(R,F,21)&&b(R,F,13+c()*16,22+c()**2*146)}for(let U=0;U<e;U+=49)for(let P of ot)h(U,P*12.6),d(0,3,0,.32,8,.32,s),f(-P*1.43,7,0,3.52,.37,.52,s),f(-P*1.83,6.79,0,2.59,.16,.51,Qe,"lit"),n>=3&&x(-P*1.83,3.64,0,6.8,6.38,6.8,P<0?Wi:Gi,"shaft"),P>0&&(h(U+19,P*14.7,5),v((R,F)=>{R.rotation.y=ct(F+U)*.9,R.position.y=ct(F*2+U)*.48},()=>{p(0,0,0,5.6,U%2?Gi:Wi,"lit"),p(0,0,0,5,Qe,"lit");for(let R=-1;R<2;R++)for(let F of ot)f(-1+R*1.03,F*.48,0,1.44,.39,.1,U%2?Gi:Wi,"lit",-F*.81)}));for(let U=0;U<6;U++){h(U*e/6+92,0,14+U%3*3),f(0,0,0,130,1.52,7,s,"solid",.034,.3);for(let P of ot)f(0,.57,3.64*P,130,.27,.3,P<0?Wi:Gi,"lit",.034,.3);v((P,R)=>{P.position.x=(R*17+U*21)%80-40,P.position.z=-P.position.x*.31},()=>{f(0,1.8,0,4.3,1.54,2.25,r),f(0,2.72,0,2.9,.66,1.99,Qe,"lit")})}}else if(t!==4)for(let U=0;U<34;U++){let P=U*cn/34;C(145+nn(P)*460,ct(P)*460,122+116*c(),50+c()*(t===2?202:123))}function B(U,P,R,F){h(U,P,R);let V=(F?9:5)+c()*6;d(0,V*.42,0,.81,V*1.15,.81,9588519),h(U,P,R+V),v((I,Y,te,W)=>{let ae=W.some(Ae=>_r(Ae.s%e-U)<9&&_r(P-Ae.x)<9);I.rotation.z=ct(U+Y*1.8)*.072+(ae?Math.sign(P)*-.23:0)},()=>{for(let I=0;I<6;I++){let Y=I*cn/6;m(2.1*nn(Y),I%2,-2.1*ct(Y),6.6,1.4,2.16,[8371991,3843879,961129][I%3],"solid",I%2?.25:-.23,Y)}if(n>1)for(let I of ot)g(I*.54,-.43,0,1.18,1.18,1.18,12605979)})}function z(U,P,R){h(U,P*21,-2);let F=12+c()*15;d(0,F/2-4,0,10,F+8,10,R),d(0,F,0,11,2,11,r),x(0,F+6,0,12,13,12,s),g(0,F+12.2,0,1.52,1.52,1.52,Vt,"lit");for(let V=0;V<8;V++){let I=V*cn/8;f(ct(I)*4.84,F-4,nn(I)*4.84,1.26,2.76,.26,Vt,"lit",0,I)}}if(t!==0)for(let U=0;U<e/(n===0?16:10);U++)for(let P of ot){let R=U*(n===0?16:10)+c()*4,F=(16.8+c()*5.24)*P,V=i.sample(R);if(!D(V.x-F*V.dz,V.z+F*V.dx,4.5))continue;h(R,F,-.7);let I=5+c()*8;if(t===1||t===5){if(m(0,-6,0,11,13,13,t===1?7056423:16768897),(U%3||t===1)&&B(R,F,0,t===5),t===1&&U%5===0){h(R,F,0);for(let Y=0;Y<5;Y++)f(0,Y*2.14,0,4.85-Y*.63,2,4.85-Y*.63,9733200);f(0,10,0,5.2,.68,5.2,13218145)}}else if(t===2){m(0,-3,0,11,9,13,Qe),d(0,2,0,.74,6,.74,6501955);for(let Y=0;Y<3;Y++){let te=7.3-Y*1.43;x(0,3+Y*I*.29,0,te,I*.64,te,1594484),x(0,3.55+Y*I*.29,0,te*.95,I*.58,te*.95,Qe)}}else if(t===3)for(let Y=0;Y<3;Y++){let te=I*(.5+c())-4;d(0,te-11,Y*3-3,5,22,5,4273229),d(0,te-.48,Y*3-3,5.11,.51,5.11,16730880,"lit")}else if(t===4){let Y=c()*21-10;v((te,W)=>{te.rotation.x=W*.14+R,te.position.y=Y+ct(R+W)*1.89},()=>{m(0,0,0,I*.64,I*.84,I*.8,l([5386835,6772384,3226733])),f(0,0,I*.31,I*.28,I*.17,I*.14,o,"lit",R)})}else if(t===6)U%4===0?z(R,P,4470103):(m(0,-3,0,11,9,13,3221071),x(0,I/2,0,4,I,4,2366795),U%3===0&&(h(R,14*P,4),v((Y,te)=>{Y.position.y=ct(te*2+R)*1.44,Y.rotation.z=.26*nn(te*3+R)},()=>{g(0,0,0,3.27,4,3,o,"lit"),x(0,-1.2,0,3.81,2.6,3.2,o,"lit");for(let Y of ot)g(Y*.65,.17,1.32,.44,.92,.44,Xi)})));else if(t===7)U%3===0?z(R,P,13011016):(d(0,0,0,4,27,4,7880747),d(0,11,0,5,2,5,Vt),U%3===1&&(h(R,F,8),v((Y,te)=>{Y.rotation.z=P*te*.47,Y.rotation.y=-P*.76},()=>M(0,0,I))));else if(t===8){m(0,-4.8,0,10,13,13,16770298),d(0,I*.5,0,.59,I,.59,Qe);let Y=l(w);if(g(0,I,0,6.7,6.8,6.7,Y),p(0,I,0,7.02,Qe),n>0)for(let te=0;te<5;te++)f(0,I,te*.15+2.41,5-te*.51,.48,.73,Qe,"solid",te*.92)}}if(t===1)for(let U of ot){for(let P of[69,492,836]){h(P,U*16,0),m(U*5,5,0,16,38,17,3176791);for(let R=0;R<9;R++)f(-U*1.6,7,R*1.13-4,2.68,25,1.26,R%2?7265533:3067104),v((F,V)=>{F.position.y=17-(12*V+R*7)%21},()=>g(-U*3,0,R*1.13-4,.74,3.48,.71,Qe))}for(let P of[116,668,1020]){h(P,U*21,1);let R=U<0?3579780:14254888;g(0,5,0,11,9,17,R);for(let F of ot)for(let V of ot)d(F*3,2,V*4,2.45,8,2.53,R);for(let F=0;F<6;F++)x(0,9-F*.1,F*2-4,1.25,1.82,2.26,r);v((F,V)=>{F.rotation.z=U*(.35+.17*ct(V+P))},()=>{d(0,10,5,3,17,3,R),g(-U*1.4,18,5,6.6,4.42,4.65,R),g(-U*2,18.45,7.12,1.1,1.43,.74,Qe),g(-U*2.24,18.45,7.4,.51,.74,.38,Xi)})}}else if(t===2)for(let U=0;U<5;U++){h(106+U*e/5,0,18);for(let P of ot)d(P*22,-8,0,1.5,22,1.5,s);f(0,0,0,64,.18,.22,Xi);for(let P=0;P<4;P++)v((R,F)=>{R.position.x=(F*5+P*14)%56-28},()=>{f(0,-1,0,.24,2,.25,Xi),f(0,-4,0,4,4,3.61,mn),f(0,-3.46,0,4.1,1.74,3.7,3167383)})}else if(t===3)for(let U=0;U<9;U++)h(41+U*e/9,14.9*(U%2?1:-1)),v((P,R)=>{P.scale.y=.5+jh(0,ct(U+R*1.72))*2.89},()=>{x(0,3,0,5,8,5,16725760,"lit"),x(0,2,1.16,3.7,6,3.7,Vt,"lit")});else if(t===4)for(let U=0;U<5;U++){let F=function(V,I){let Y=I%2?Gi:Wi;v(te=>{te.rotation.set(1.19,.42,P)},()=>p(0,0,0,V,Y,"lit"))},P=U*cn/5;u(132+nn(P)*362,80+c()*94,ct(P)*371,P+Ao);let R=70+c()*65;g(0,0,0,R,R,R,l(w));for(let V=0;V<3;V++)F(R*(1.6+V*.12),V)}else if(t===5){for(let U of[79,573,946]){h(U,-31,19);for(let P of ot)f(0,-12,P*4.5,1.36,28,1.6,s,"solid",0,0,P*.34);v((P,R)=>{P.rotation.y=.88,P.rotation.z=R*.22},()=>{p(0,0,0,38,mn),p(0,0,0,33,Qe);for(let P=0;P<12;P++){let R=P*cn/12;f(0,0,0,.45,36,.45,Vt,"solid",-R),g(18*ct(R),18*nn(R),0,4,4,4,l(w))}})}for(let U=0;U<132;U++){let P=U*e/132,R=12+ct(U*.4)*7;h(P,26,R,!0),d(0,-15,0,.91,30,.91,1266844);for(let F of ot)f(F*1.66,0,0,1.05,1.22,16,F<0?mn:Vt,"solid",0,0,nn(U*.4)*.26)}for(let U=0;U<6;U++)u(0,0,0),v((P,R)=>{let F=(R*14+U*3.68)%e;ip(P,i.sample(F),26,13.38+ct(F*52.8/e)*7,!1),P.rotation.x=nn(F*52.8/e)*.26},()=>{f(0,0,0,4.6,1.64,3.5,U%2?Wi:mn);for(let P of ot)g(P,1.05,0,1.3,1.45,1.3,Qe)});for(let U=0;U<48;U++)h(_+c()*S,(U%2?1:-1)*13.6,3+c()*8),v((P,R)=>{P.position.z=ct(U+R)*2.5,P.rotation.y=.21*ct(U+R*7)},()=>{g(0,0,0,1.64,1.47,3.72,U%3?Vt:mn),x(0,0,-1.8,1.49,1.28,.94,Qe,"solid",0,0,Ao)})}else if(t===7||t===8)for(let U=0;U<4;U++){h(85+U*e/4,0,17);for(let P of ot)f(P*12,-9,0,1.66,19,2,s);if(f(0,0,0,31,2,2,s),t===7){d(0,0,0,18,3.01,18,Qe,"solid",0,0,Ao),p(0,0,1.54,19,Vt);for(let P=0;P<12;P++)f(ct(P*cn/12)*7.2,nn(P*cn/12)*7.2,1.55,.44,1.18,.41,s,"solid",-P*cn/12);for(let P=1;P<=2;P++)v((R,F)=>{R.rotation.z=-F*.44/P**3},()=>f(0,4-P,P+1,.52,8-P*1.4,.5,s))}else for(let P of ot)v((R,F)=>{R.position.x=P*6,R.rotation.z=P*F*.88},()=>{for(let R=0;R<7;R++){let F=R*cn/7;g(ct(F)*5,nn(F)*5,0,5,5,5,R%2?Qe:mn)}g(0,0,0,9,9,5,Gi)})}}function ip(i,e,t,n,s){i.position.set(e.x-t*e.dz,e.y+n+t*e.bank,e.z+t*e.dx),i.rotation.set(s?Math.atan(e.slope):0,Math.atan2(-e.dx,-e.dz),s?Math.atan(e.bank):0,"YXZ"),i.updateMatrix()}function sp(i,e,t=2){let n=e.index,s=Zc[n],r=e.length,o=t,a=s[5],c=s[6],l=e.color,h=!s[8],u={value:0},f=new qt,d=new Set,g=new Set,x=new Set;i.add(f);let m=ep(i,f,e,o,u);i.environment&&d.add(i.environment);let p=921321+n*129,M=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,v=N=>N[Tv(M()*N.length)],_=tp(e,o,M),S={solid:o<2?new ui:new Et({roughness:.72,metalness:.06}),lit:new Mt,glass:new Mt({transparent:!0,opacity:.21,depthWrite:!1,side:an}),city:np(u)};o>=3&&[1,5].includes(n)&&(S.solid.onBeforeCompile=N=>{N.fragmentShader=N.fragmentShader.replace("#include <opaque_fragment>",`
      #if NUM_DIR_LIGHTS > 0
       float green=smoothstep(.03,.14,diffuseColor.g-max(diffuseColor.r,diffuseColor.b)*.9);
       float transmittance=max(0.,-dot(normal,directionalLights[0].direction));
       outgoingLight+=vec3(.69,.98,.18)*green*transmittance*.21;
      #endif
      #include <opaque_fragment>
    `)}),S.shaft=new Mt({transparent:!0,depthWrite:!1,blending:lo,opacity:.18,fog:!1}),S.shaft.onBeforeCompile=N=>{N.vertexShader=`varying float attenuation;
`+N.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position; attenuation=position.y+.5;"),N.fragmentShader=`varying float attenuation;
`+N.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a*=attenuation*attenuation;`)};let w={box:new mt,rock:new $r(.5),ball:new Wt(.5,o>2?14:9,o>2?9:6),tub:new fn(.5,.5,1,10),cone:new fn(.04,.5,1,9),hoop:new Yt(.47,.03,6,32)},E=new Map,D=[],y=new gt,b=new gt,C=new tt,B=null;function z(N,ce=0,ee=0,de=!1){ip(b,e.sample(N),ce,ee,de)}function U(N,ce,ee,de=0){b.position.set(N,ce,ee),b.rotation.set(0,de,0),b.updateMatrix()}function P(N,ce){let ee=b.matrix.clone();B={tick:N,base:ee,parts:[],node:new gt},D.push(B),ce(),B=null}function R(N,ce,ee,de,me,Z,le,Ce,De="solid",Me=0,ke=0,G=0){let ge=N+De;E.has(ge)||E.set(ge,{kind:N,m:De,list:[]});let Te=E.get(ge);y.position.set(ce,ee,de),y.scale.set(me,Z,le),y.rotation.set(G,ke,Me,"YXZ"),y.updateMatrix();let Re=y.matrix.clone();B&&B.parts.push({batch:Te,idx:Te.list.length,local:Re.clone()}),Re.premultiply(b.matrix),Te.list.push({matrix:Re,c:Ce,padding:Math.hypot(me,Z,le)*.58+(B?n===5?690:44:0)})}let F=(...N)=>R("box",...N),V=(...N)=>R("ball",...N),I=(...N)=>R("rock",...N),Y=(...N)=>R("tub",...N),te=(...N)=>R("cone",...N),W=(N,ce,ee,de,me,Z="solid",le=0)=>R("hoop",N,ce,ee,de,de,de,me,Z,0,le);function ae(N,ce,ee,de,me,Z=0,le=r,Ce=1.45){let De=[],Me=[],ke=[],G=Math.ceil(le/Ce);for(let Re=0;Re<=G;Re++){let be=Re/G,pe=Z+le*be,Ne=e.sample(pe);for(let at=0;at<2;at++){let nt=at?ce:N,xn=at?de:ee;De.push(Ne.x-Ne.dz*nt,Ne.y+Ne.bank*nt+(typeof xn=="function"?xn(be):xn),Ne.z+Ne.dx*nt),Me.push((nt+11)/8,pe*Math.round(r/8)/r)}let qe=Re*2;Re&&ke.push(qe-2,qe-1,qe,qe,qe-1,qe+1)}let ge=new It;ge.setAttribute("position",new st(De,3)),ge.setAttribute("uv",new st(Me,2)),ge.setIndex(ke),ge.computeVertexNormals();let Te=new $e(ge,me);return Te.receiveShadow=!0,f.add(Te),Te}let Ae=(N,ce=!0)=>ce?new Mt({color:N,side:an}):new Et({color:N,side:an}),X=Ae(Qe),H=Ae(l),$=Ae(c),he=Ae(a,!1);ae(-11,11,0,0,_);for(let N of ot)ae(9.5*N,9.7*N,.014,.014,X),ae(9.85*N,11*N,.019,.019,he),ae(11*N,11*N,-1.95,.87,he),ae(11*N,11.55*N,.87,.87,he),ae(11.55*N,11.55*N,.87,-1.9,he),ae(10.976*N,10.976*N,.51,.68,N<0?H:$),ae(10.976*N,10.976*N,.09,.19,X),ae(11.58*N,11.58*N,-.72,-.52,H);let xe=Math.round(r/4.6),ve=r/xe;for(let N=0;N<xe;N++){let ce=N*ve,ee=e.sample(ce);for(let de of ot){if(z(ce,10.37*de,.03,!0),F(0,0,0,1,.057,2.65*(1-de*10.37*ee.curve),N%2?Qe:c,h?"lit":"solid"),N%3===0&&F(.93*de,.49,0,.67,1.17,.36,a),N%3===0&&n!==1&&n!==2&&(z(ce,3.55*de,.02,!0),F(0,0,0,.118,.022,2.78,n===0?10000346:Qe,"lit")),N%3===0&&ee.curve*de<-.009){z(ce,11.54*de,1.82);let me=-de*.88;F(0,0,0,3.8,1.86,.2,a,"solid",0,me);for(let Z of ot)for(let le of ot)F(Z*.78*nn(me)+.16*ct(me),le*.364,.16*nn(me)-Z*.78*ct(me),.99,.34,.1,le<0?Vt:Qe,"lit",de*le*.73,me)}N%6===0&&n!==4&&(z(ce,de*8,-8),Y(0,-16,0,2.65,45,2.65,a))}}for(let N=0;N<22;N++)for(let ce=0;ce<2;ce++)z(ce-.5,N-10.5,.043,!0),F(0,0,0,1.009,.028,1.01,(N+ce)%2?Xi:Qe,"lit");z(0);for(let N of ot){F(N*12,3,0,1.7,11,2,a),F(N*11.49,3,1.03,.24,11,.18,l,"lit"),F(N*10,6,0,4.87,.78,1.35,a,"solid",N*.63);for(let ce=0;ce<5;ce++)F(N*(8.9+ce*.72),7,1.09,.37,2.38,.2,ce%2?c:Qe,"lit",-.22);for(let ce=0;ce<3;ce++)F(N*(5+ce*.85),5.06,.78,.51,.51,.47,l,"lit")}F(0,7,0,26,3,2,a),F(0,8.55,0,26,.16,2,l,"lit"),F(0,5.43,0,19,.17,2,c,"lit");let Ie=document.createElement("canvas");Ie.width=1024,Ie.height=192;let Oe=Ie.getContext("2d");Oe.font="italic 1000 132px Arial Black, Arial",Oe.textAlign="center",Oe.fillStyle="#fff",Oe.fillText("TURBO",261,143,474),Oe.fillStyle=l,Oe.fillText("RIVALS",746,143,470);let O=new Yn(Ie);O.colorSpace=Ft;let fe=new $e(new Gt(16,3),new Mt({map:O,transparent:!0}));fe.position.set(0,7,1.04).applyMatrix4(b.matrix),fe.quaternion.copy(b.quaternion),f.add(fe);function q(N,ce,ee,de,me,Z){z(N,ce,ee,!0);for(let le of ot)F(le*me*.205,0,0,me*.49,.06,.43,Z,"lit",0,-de*le*.57)}for(let N of e.features){let{s:ce,x:ee,w:de,len:me}=N;if(N.type!=="boxes")if(z(ce,ee,0,!0),N.type==="shortcut"){let Z=[32662,9127716,2013677,8863811,2073764,1475953,2129785,11231251,10052300][n],le=Math.sign(ee);for(let Ce=0;Ce<33;Ce++){let De=2*Ce-32,Me=2*(1-e.sample(ce+De).curve*ee);z(ce+De,ee,.09,!0),P(ke=>{let G=Math.min(1,jh(0,(1-N.deck)*2.15-Ce*.035)),ge=jh(0,(G-.7)/.3);ke.visible=G<1,ke.position.set(le*G*9,-ge*ge*4,0),ke.rotation.z=-le*ge*1.42},()=>{F(0,0,0,de,.18,Me*.975,Ce%2?Z:new Fe(Z).multiplyScalar(.81));for(let ke of ot)F(ke*de*.465,.094,0,.21,.048,Me,l,"lit");if(Ce%3===1)for(let ke of ot)F(ke*.78,.134,0,2.03,.047,.4,Qe,"lit",0,-ke*.57)})}for(let Ce=-31;Ce<33;Ce+=14){z(ce+Ce,Math.sign(ee)*11.8,1.32);for(let De of[!0,!1])P((Me,ke)=>{Me.visible=De===N.open,Me.scale.y=1+.18*ct(ke*7-Ce)},()=>{for(let Me=0;Me<3;Me++)F(0,.43*Me,0,.81,.29,.64,Me===1?Qe:De?l:mn,"lit")})}}else if(N.type==="boost"||N.type==="ramp"){let Z=N.type==="boost"?()=>.05:le=>.05+.65*le;ae(ee-de/2,ee+de/2,Z,Z,N.type==="boost"?$:he,ce-me/2,me);for(let le of ot)ae(ee+le*de*.45,ee+le*de*.5,Ce=>Z(Ce)+.022,Ce=>Z(Ce)+.022,X,ce-me/2,me);for(let le=0;le<3;le++)q(ce+(le-1)*me*.29,ee,Z(.5+(le-1)*.29)+.09,1,de*.83,le===1?Vt:Qe)}else if(N.type==="patch"){let Z=[3377884,7485719,4837119,12146482,7693308,16767868,5407906,4469860,9580856][n];ae(ee-de/2,ee+de/2,.039,.039,new Et({color:Z,roughness:.13}),ce-me/2,me);for(let le=0;le<14;le++)z(ce+(M()-.5)*(me-2),ee+(M()-.5)*(de-2),.07,!0),V(0,0,0,M()*1.6+.5,.03,M()*2.6+.6,new Fe(Z).multiplyScalar(1+M()),"lit")}else if(N.type==="lowgrav")for(let Z=0;Z<me;Z+=7)z(ce-me/2+Z,0,5,!0),W(0,0,0,29,Z%2?Wi:Gi,"lit");else N.type==="platform"?P(Z=>{Z.position.x=N.x-ee,Z.rotation.y=N.angle||0},()=>{if(N.spin){Y(0,-.14,0,de,.5,de,a),Y(0,.117,0,de*.31,.07,de*.31,c,"lit");for(let Z=0;Z<12;Z++){let le=Z*cn/12;F(ct(le)*3,.138,nn(le)*3,1,.042,2.33,Z%2?l:Qe,"lit",0,le+.21)}return}F(0,-.11,0,de,.41,me,n===8?Qe:a);for(let Z of ot){F(Z*(de/2-.14),.114,0,.28,.06,me,Vt,"lit");for(let le=-2;le<=2;le++)F(Z*1.14,.114,le*1.89,2.67,.08,.55,le%2?Qe:l,"lit",0,-Z*.47)}}):N.type==="break"?P(Z=>{Z.visible=!(N.disabled>0)},()=>{if(N.skin===0){F(0,.8,0,1.5,1.5,1.5,12675634);for(let Z of ot)F(Z*.71,.8,0,.2,1.62,1.62,Vt),F(0,.8,.81,1.91,.17,.15,Qe,"solid",Z*.785)}else if(N.skin===1){for(let Z of ot)F(Z*.63,.7,0,.17,1.4,.31,a);F(0,1,0,1.9,.85,.19,c);for(let Z=-1;Z<=1;Z++)F(Z*.56,1,.12,.29,.85,.1,Qe,"lit",-.42)}else Y(0,.66,0,.22,1.32,.22,a),I(0,1.28,0,1.52,1.52,1.52,c),W(0,1.28,0,1.58,Vt,"lit")}):N.type==="hazard"&&P((Z,le)=>{Z.visible=N.open,Z.position.set(N.x-ee,1.18+ct(le*4)*.12+(N.bump>0?ct(N.bump/.7*Math.PI)*4:0),0),[2,4,7,8].includes(n)&&(Z.rotation.z=ct(le*2)*2),n===3&&(Z.scale.y=.87+.37*ct(le*6))},()=>{if(n===0){F(0,0,0,2.84,2,.62,Xi);for(let Z of ot)F(0,0,.34,2,.42,.09,mn,"lit",Z*.76),F(Z*1.33,0,.34,.17,2,.09,mn,"lit")}else if(n===1){Y(0,4,0,.31,8,.31,2248755),I(0,0,0,2.67,2.2,2.67,9978654);for(let Z=0;Z<7;Z++)te(1.17*ct(Z*cn/7),1.17*nn(Z*cn/7),0,.67,1.08,.7,Qe,"solid",-Z*cn/7)}else if(n===3)for(let Z=-1;Z<=1;Z++)te(Z*.79,.55,0,1.6,3.67-_r(Z),1.31,Z?16736260:Vt,"lit");else if(n===5)te(0,.11,0,2.66,2.6,2.66,mn),Y(0,-.16,0,1.87,.48,1.87,Qe),V(0,1.37,0,.76,.76,.76,Vt,"lit");else if(n===6){F(0,-.35,0,2.86,.87,1.69,7873618),F(0,.29,-.64,2.92,1.86,.62,10237028);for(let Z of ot)F(Z*1.25,0,0,.45,1.27,1.78,10237028)}else if(n===7)Q(0,0,2.71);else if(I(0,0,0,2.72,2.69,2.74,n===2?Qe:n===4?8736707:mn),n===8)for(let Z=0;Z<3;Z++)W(0,0,0,2.97,Qe,"solid",Z*1.04)})}function Q(N,ce,ee){W(N,ce,0,ee,Vt),W(N,ce,0,ee*.78,11820070);for(let de=0;de<12;de++){let me=de*cn/12;F(N+.482*ee*ct(me),ce+.482*ee*nn(me),0,.157*ee,.16*ee,.162*ee,Vt,"solid",-me),de%4===0&&F(N,ce,0,.08*ee,.96*ee,.1*ee,14252843,"solid",-me/2)}V(N,ce,0,ee*.28,ee*.28,ee*.28,a)}let oe=[.424,.31,.407,.528,.75,.334,.364,.272,.66][n]*r,ye=[95,50,90,75,125,110,72,66,63][n];e.tunnel={start:oe,length:ye};let Se=n===4||n===5?new Mt({color:40957,transparent:!0,opacity:.38,side:an,depthWrite:!1}):he,ze=N=>[11.89*Math.sin(N),1+10*Math.cos(N)];for(let N=0;N<16;N++){let[ce,ee]=ze(-Ao+N*Math.PI/16),[de,me]=ze(-Ao+(N+1)*Math.PI/16);ae(ce,de,ee,me,Se,oe,ye,2.5)}for(let N=0;N<ye;N+=8){z(oe+N,0,0,!0);for(let ce=-5;ce<=5;ce++){let ee=ce*Math.PI/11,[de,me]=ze(ee);F(de,me,0,3.87,.65,.67,_r(ce)%3?N%16?c:l:Qe,"lit",-ee)}}Ev({track:e,L:r,id:n,q:o,rim:a,accent:c,glow:l,night:h,rand:M,pick:v,at:z,place:U,box:F,tub:Y,ball:V,cone:te,rock:I,ring:W,gear:Q,animate:P,tunnelAt:oe,tunnelLength:ye});for(let N of E.values()){let{list:ce,kind:ee,m:de}=N,me=N.mesh=new Hn(w[ee],S[de],ce.length),Z=new Fe;ce.forEach((le,Ce)=>{me.setMatrixAt(Ce,le.matrix),me.setColorAt(Ce,Z.set(le.c))}),me.castShadow=de==="solid"&&o>=3,me.receiveShadow=de==="solid"&&o>=3,me.computeBoundingSphere(),me.boundingSphere.radius+=32,f.add(me),N.index=new Int32Array(ce.length)}f.traverse(N=>{N.geometry&&x.add(N.geometry),N.material&&g.add(N.material)});for(let N of g)for(let ce of Object.values(N))ce?.isTexture&&d.add(ce);let L=new k(1/0,1/0,1/0),T=new k,K=new k,se;function _e(N,ce){N.getWorldDirection(K);let ee=ce?e.sample(ce.s):null;if(L.distanceToSquared(N.position)<225&&K.dot(T)>.966&&(!ee||se&&Math.hypot(ee.x-se.x,ee.z-se.z)<15))return;L.copy(N.position),T.copy(K),se=ee;let de=1.72/i.fog.density,me=new Fe;for(let Z of E.values()){let{mesh:le,list:Ce,index:De}=Z,Me=0;for(let ke=0;ke<Ce.length;ke++){let G=Ce[ke],ge=G.matrix.elements,Te=ge[12]-L.x,Re=ge[14]-L.z,be=Te*Te+Re*Re,pe=de+G.padding;if(De[ke]=-1,!(ee&&(ge[12]-ee.x)**2+(ge[14]-ee.z)**2<pe*pe)){if(be>pe*pe||Te*T.x+Re*T.z<-48-G.padding)continue}le.setMatrixAt(Me,G.matrix),le.setColorAt(Me,me.set(G.c)),De[ke]=Me++}le.count=Me,le.instanceMatrix.needsUpdate=!0,le.instanceColor.needsUpdate=!0}}return{update(N,ce,ee,de,me){u.value=N,m(N,me),_e(me,de[1]&&!de[1].ai?de[1]:null);for(let Z of D){if(Z.parts.length&&!Z.parts.some(Ce=>Ce.batch.index[Ce.idx]>=0))continue;let le=Z.node;Z.tick(le,N,ee,de),le.updateMatrix(),le.visible||le.matrix.makeScale(0,0,0),le.matrix.premultiply(Z.base);for(let Ce of Z.parts){let De=Ce.batch.mesh,Me=Ce.batch.index[Ce.idx];Me<0||(De.setMatrixAt(Me,C.multiplyMatrices(le.matrix,Ce.local)),Ce.batch.dirty=!0)}}for(let Z of E.values())Z.dirty&&(Z.mesh.instanceMatrix.needsUpdate=!0)},dispose(){f.removeFromParent(),f.traverse(N=>{N.isInstancedMesh&&N.dispose(),N.shadow?.dispose()});for(let N of[g,x,d])for(let ce of N)ce.dispose();i.environment=null,i.fog=null,i.background=null,i.environmentIntensity=1}}}var up=Math.PI*2,Mi=Math.PI/2,{sin:Fn,cos:vr,random:Ut,abs:rp,min:Qh,max:Av}=Math,Es=[16755748,16679406,11701247,7731967,1441769,12950527,16733275,6639011,10795263,16738860,9498427,16600737,16768338,16724809,5486591],op=[16742704,2616319,14511615,12320565],ap=[12766424,2598399,16745763,13980671],cp=[16010601,16768058,5829631,9495602,15434495],Cv=[9030399,9096754,16121343,16750391,12165373,11665407,9614079,16762435,16746410],lp={grass:9155143,sand:16764021,snow:15071999,water:7654143,dirt:14656879,mud:10837304,ice:9562879},hp=i=>i[Math.floor(Ut()*i.length)],Nt=16777215,As=16764970,eu=2760799;function Rv(i){let e=[],t=Es[i],n=[-1,1];function s(h,u,f=0,d=0,g=0,x=0,m=0,p=0){h.index&&(h=h.toNonIndexed());let M=new Fe(u),v=h.attributes.position,_=h.attributes.normal;h.rotateX(x).rotateZ(p).rotateY(m).translate(f,d,g);let S=new Float32Array(3*v.count);for(let w=0;w<v.count;w++){let E=.81+.19*_.getY(w);S.set([M.r*E,M.g*E,M.b*E],3*w)}h.setAttribute("color",new yt(S,3)),e.push(h)}let r=(h,u,f,d,g)=>s(new Wt(g,12,8),h,u,f,d),o=(h,u,f,d,g,x,m,p=0)=>s(new mt(g,x,m),h,u,f,d,0,0,p),a=(h,u,f,d=0,g=0,x=0)=>s(new Yt(u,f,5,22),h,0,0,0,d,g,x),c=(h,u,f)=>s(new ro(f),h,0,u);if(i===-1||i===11){s(new fr(1.65,1.65,1.65,1,.19),i===-1?1438718:16744895);let h=new Ui;h.moveTo(.085,.548);for(let[u,f]of[[-.361,-.014],[-.079,-.014],[-.177,-.533],[.382,.123],[.076,.123],[.231,.548]])h.lineTo(u,f);for(let u=0;u<4;u++){let f=Mi*u;s(new mt(1.289,1.289,.04),i===-1?5387256:11219301,.824*Fn(f),0,.824*vr(f),0,f),s(new us(h,{depth:.04,bevelThickness:.015,bevelSize:.012,bevelSegments:1}),As,.856*Fn(f),0,.856*vr(f),0,f,i===11?Math.PI:0)}for(let u of n)for(let f of n)for(let d of n)o(Nt,u*.704,f*.704,d*.704,.243,.243,.243)}else switch(i){case 0:for(let h of n)for(let u of n)o(u<0?t:As,h*.251,u*.27,0,.681,.231,.289,-h*.66);break;case 1:r(t,0,0,0,.54),r(Nt,.24,.19,.38,.14),r(Nt,-.29,.39,-.28,.083);break;case 2:a(t,.68,.076,Mi),a(Nt,.581,.055,1,.5),c(As,0,.357);break;case 3:c(t,0,.623);for(let h=0;h<3;h++)o(Nt,0,0,0,.111,1.471,.136,h*up/3);break;case 4:s(new fn(.635,.635,.212,6),t,0,0,0,Mi),a(Nt,.381,.071),c(Nt,0,.251);break;case 5:r(t,0,.148,0,.521);for(let h=-1;h<2;h++)r(t,h*.325,-.259,0,.2);for(let h of n)r(eu,h*.21,.16,.456,.09);break;case 6:s(new Yt(.417,.172,7,16,Math.PI),t);for(let h of n)o(t,h*.416,-.148,0,.312,.317,.32),o(Nt,h*.416,-.392,0,.312,.214,.32);break;case 7:r(eu,0,-.16,0,.494),s(new ls(.442,.75,12),t,0,.395),r(Nt,.261,-.098,.349,.123);break;case 8:for(let h=-1;h<2;h++)r(t,h*.381,h?0:.217,0,.376);o(As,0,-.437,0,.174,.544,.149,-.457);break;case 9:case 10:{let h=i===9?1:-1;s(new ls(.5,.593,5),t,0,h*.411,0,h<0?Math.PI:0),o(Nt,0,-h*.196,0,.281,i===9?.733:.491,.259),a(t,.487,.064,Mi);break}case 12:a(t,.573,.093),s(new fn(.553,.553,.092,16),eu,0,0,0,Mi),o(Nt,0,.16,0,.088,.397,.222),o(Nt,.147,0,0,.313,.099,.222);break;case 13:s(new fn(.238,.238,.714,8),Nt),s(new ls(.29,.42,8),t,0,.567);for(let h of n)o(t,h*.261,-.262,0,.19,.403,.112,h*.35);c(As,-.532,.211);break;case 14:a(t,.628,.104),a(Nt,.462,.066),a(11750397,.265,.054);break}let l=dr(e);return e.forEach(h=>h.dispose()),l}function fp(i,e,t,n=2,s={}){let r=new qt,o=t.index,a=n,c=[],l=[96,155,300,520,850][a],h=new gt,u=new Fe,f=t.features.filter(W=>W.type==="boxes"&&e.options.mode!=="time"),d=[],g=[],x=[],m=l*2,p=0,M=0,v=0;i.add(r);function _(W,ae,Ae={}){let X=new Hn(W,new Mt({toneMapped:!1,...Ae}),ae);return X.count=0,X.frustumCulled=!1,X.instanceMatrix.setUsage(Ic),X.setColorAt(0,u.setHex(Nt)),X.instanceColor.setUsage(Ic),c.push(X),r.add(X),X}function S(W,ae,Ae,X,H,$,he=$,xe=$,ve=0,Ie=0,Oe=0){let O=W.count;O>=W.instanceMatrix.count||(h.position.set(Ae,X,H),h.scale.set($,he,xe),h.rotation.set(ve,Ie,Oe,"YXZ"),h.updateMatrix(),W.setMatrixAt(O,h.matrix),W.setColorAt(O,u.setHex(ae)),W.count++)}let w=Array.from({length:16},(W,ae)=>_(Rv(ae-1),36,{vertexColors:!0})),E={transparent:!0,opacity:.19,depthWrite:!1},D=_(new Wt(1,16,10),32,E),y=_(new Yt(1,.022,5,48),72,{...E,opacity:.69}),b=_(new fn(.5,.5,.025,15),32,{...E,opacity:.85}),C=_(new mt,m,{...E,opacity:.44}),B=_(new mt,l),z=_(new mt,l,{...E,opacity:.64}),U=Array.from({length:l},()=>[Ut()*52,Ut()*25,Ut()*52,Ut(),hp(cp)]);function P(W,ae=W.x,Ae=0){let X=t.sample(W.s+Ae);return{x:X.x-ae*X.dz,y:X.y+X.bank*ae+(W.y||0),z:X.z+ae*X.dx,ax:Math.atan(X.slope),ay:Math.atan2(-X.dx,-X.dz),az:Math.atan(X.bank)}}function R(W,ae,Ae,X,H,$,he,xe,ve=1,Ie=0){let Oe=p++%l,O=x[Oe]??(x[Oe]={});Object.assign(O,{x:W.x,y:W.y+Ie,z:W.z,vx:$,vy:he,vz:xe,life:X,duration:X,gravity:H,color:ae,size:Ae,ratio:ve})}function F(W,ae,Ae){if(!ae||ae.eliminated)return;let X=W==="break",H=W==="finish",$={break:t.index===8?16421325:13596997,collect:5307135,splash:7004159,hit:As,shield:8847335,power:Es[Ae],trick:16777089,finish:As,drift:ap[Ae],land:lp[ae.surface]||12365209,boost:op[ae.id?0:s.exhaust||0]}[W];if($===void 0)return;let he=P(X?Ae:ae),xe=(4+a*3)*(H?7:X?2:1);for(let ve=0;ve<xe;ve++){let Ie=Ut()*up,Oe=(X?7:11)*Ut()+1,O=H?hp(cp):ve%4?$:Nt;R(he,O,X?.18+Ut()*.19:H?.135:.104,(X?1:H?2:.7)*(.53+Ut()*.52),H?10:16,Oe*vr(Ie),Ut()*(H?13:X?8:5),Oe*Fn(Ie),X?1.5:H?.31:1.87,H?2:.55)}}function V(W,ae,Ae,X){let H=W.id*2+(Ae===1?1:0),$=d[H];if($){let he=ae.x-$.x,xe=ae.z-$.z,ve=ae.y-$.y,Ie=Math.hypot(he,xe);if(Ie<.547)return;if(Ie<4.6){let Oe=M++%m,O=g[Oe]??(g[Oe]={});Object.assign(O,{x:ae.x-he*.5,y:ae.y-ve*.5+.054,z:ae.z-xe*.5,c:W.surface==="snow"?8168392:1513521,l:Ie+.11,ax:Math.atan2(ve,Ie),ay:Math.atan2(-he,-xe),az:ae.az,born:X,width:W.size*.269})}}d[H]=ae}function I(W,ae,Ae){let X=P(W),{x:H,y:$,z:he,ax:xe,ay:ve,az:Ie}=X,Oe=W.size,O=$+Oe;if(W.shield||W.bubble||W.slow){let ue=W.bubble?Es[1]:W.shield?Es[4]:Es[12],Se=Oe*1.99;W.slow||S(D,ue,H,O,he,Se),S(y,ue,H,O,he,Se,Se,Se,Mi+Fn(ae*4)*.35,ve+ae*2)}if(W.pulse){let ue=(W.active===2?18:W.active===8?48:30)*(1.01-W.pulse/.65);S(y,Es[W.active]||Nt,H,O,he,ue,ue,1,Mi+xe,ve,Ie)}let fe=W.activation?W.active:W.storm?8:W.magnet?6:W.slow?12:W.rocket?13:-1;if(fe>=0){let ue=W.activation?Qh(1,.21+W.activation*4):.8;S(w[fe+1],Nt,H,$+2.67*Oe+.715+Fn(ae*7)*.19,he,ue,ue,ue,.11,ve+.57*Fn(4*ae),.18*vr(ae*5+fe))}if(W.storm&&Ut()<Ae*53)for(let ue=0;ue<2;ue++)R(X,7454463,.036,.321,1,1,-9,0,7,2+Ut());let q=W.drift||W.slip||W.spin||W.brake>.71||W.surface==="snow",Q=lp[W.surface],oe=ap[Math.floor(W.charge)],ye=op[W.id?W.id%4:s.exhaust||0];for(let ue of[-1,1]){let Se=P(W,W.x+Oe*(ue*.862*vr(W.yaw)-Fn(W.yaw)),Oe*(-.94*vr(W.yaw)-ue*.862*Fn(W.yaw)));if(q&&!W.air&&rp(W.speed)>4?V(W,Se,ue,v):d[W.id*2+(ue===1?1:0)]=null,!W.air&&rp(W.speed)>4&&(Q||q)&&Ut()<Ae*(W.id?9:24)*(1+a*.38)){let ze=W.drift?oe:Q||13093342;R(Se,ze,W.charge>=1?.062:.102,.28+Ut()*.22,9,(Ut()-.5)*5,1+Ut()*2.6,(Ut()-.5)*5,W.charge>=1?3.9:1.2,.118)}if(Ut()<Ae*(W.boost?40:W.id?1:4)){let ze=P(W,W.x+Oe*(ue*.369-1.55*Fn(W.yaw)),-1.55*Oe);R(ze,W.boost?ye:11252155,W.boost?.116:.069,.297,0,0,Ut()*.9,0,W.boost?2.7:1,.421*Oe)}(W.draft>.58||W.lowgrav||W.phantom)&&Ut()<Ae*27&&S(y,W.phantom?Es[5]:10350591,H+ue*1.27*Oe,O,he,.109,.743,1,Mi,ve)}}function Y(W,ae,Ae,X=null,H=e.racers,$=e.items){v+=ae;for(let q of c)q.count=0;let he=Ae.position,xe=n>1?150:92,ve=q=>Math.hypot(q.x-he.x,q.z-he.z)<xe||X&&Math.hypot(q.x-X.x,q.z-X.z)<xe;for(let q of f){if(q.disabled)continue;let Q=P(q);if(!ve(Q))continue;let oe=Q.y+1.41+.17*Fn(W*2.8+q.x*.43);S(w[0],Nt,Q.x,oe,Q.z,1,1,1,.14,Q.ay+W*1.46,.14*Fn(W+q.x)),S(y,5303039,Q.x,Q.y+.095,Q.z,1.09,1.09,1,Mi+Q.ax,Q.ay,Q.az)}for(let q of $){let{x:Q,y:oe,z:ye,ax:ue,ay:Se,az:ze}=P(q);if(q.power===11)S(w[12],Nt,Q,oe+1.281,ye,1,1,1,-.14,W*1.39,.13);else{let He=q.power===3;S(b,He?7795199:2232387,Q,oe+.102,ye,q.w,1,q.len,ue,Se,ze),S(b,He?14417919:7944581,Q,oe+.123,ye,q.w*.6,1,q.len*.45,ue,Se,ze)}}for(let q of H)q.eliminated||q.ai&&!ve(P(q))||I(q,W,ae);for(let q of g){let Q=Qh(1,(4.2-v+q.born)/1.6);Q>0&&ve(q)&&S(C,q.c,q.x,q.y,q.z,q.width*Q,.009,q.l,q.ax,q.ay,q.az)}for(let q of x){if(q.life<=0)continue;q.life-=ae,q.vy-=q.gravity*ae,q.x+=ae*q.vx,q.y+=ae*q.vy,q.z+=ae*q.vz;let Q=q.size*Qh(1,Av(0,q.life/q.duration*2));S(B,q.color,q.x,q.y,q.z,Q,Q*q.ratio,Q,W*10+q.vx,q.life*12,q.vz*2)}let Ie=o===0||o===6,Oe=o===3||o===7||o===5,O=Math.floor(l*(.21+.75*e.weather)),fe=(q,Q)=>q-Q*Math.round(q/Q);for(let q=0;q<O;q++){let[Q,oe,ye,ue,Se]=U[q],ze=X&&q%2?X:he,He=Ie?.022:.034+ue*.041,L=ze.x+fe(Q+W*(.9+ue)-ze.x,52),T=ze.y+fe(oe+W*(Ie?-21:Oe?3+ue:-1.67-ue)-ze.y,25),K=ze.z+fe(ye+Fn(ue*100+W)-ze.z,52);S(z,o===8?Se:Cv[o],L,T,K,He,Ie?.532:o===1||o===8?He*2.47:He,He,Ie?.122:W,ue*10,Ie?.123:oe+W)}for(let q of c)q.visible=q.count>0,q.visible&&(q.instanceMatrix.needsUpdate=!0,q.instanceColor.needsUpdate=!0)}function te(){for(let W of c)W.dispose(),W.geometry.dispose(),W.material.dispose();i.remove(r)}return{update:Y,event:F,dispose:te,reset(){x.length=g.length=d.length=p=M=0}}}var tu=new tt,Co=class i{constructor(e){e=e||{},this.zNear=e.webGL===!0?-1:0,this.vertices={near:[new k,new k,new k,new k],far:[new k,new k,new k,new k]},e.projectionMatrix!==void 0&&this.setFromProjectionMatrix(e.projectionMatrix,e.maxFar||1e4)}setFromProjectionMatrix(e,t){let n=this.zNear,s=e.elements[11]===0;return tu.copy(e).invert(),this.vertices.near[0].set(1,1,n),this.vertices.near[1].set(1,-1,n),this.vertices.near[2].set(-1,-1,n),this.vertices.near[3].set(-1,1,n),this.vertices.near.forEach(function(r){r.applyMatrix4(tu)}),this.vertices.far[0].set(1,1,1),this.vertices.far[1].set(1,-1,1),this.vertices.far[2].set(-1,-1,1),this.vertices.far[3].set(-1,1,1),this.vertices.far.forEach(function(r){r.applyMatrix4(tu);let o=Math.abs(r.z);s?r.z*=Math.min(t/o,1):r.multiplyScalar(Math.min(t/o,1))}),this.vertices}split(e,t){for(;e.length>t.length;)t.push(new i);t.length=e.length;for(let n=0;n<e.length;n++){let s=t[n];if(n===0)for(let r=0;r<4;r++)s.vertices.near[r].copy(this.vertices.near[r]);else for(let r=0;r<4;r++)s.vertices.near[r].lerpVectors(this.vertices.near[r],this.vertices.far[r],e[n-1]);if(n===e.length-1)for(let r=0;r<4;r++)s.vertices.far[r].copy(this.vertices.far[r]);else for(let r=0;r<4;r++)s.vertices.far[r].lerpVectors(this.vertices.near[r],this.vertices.far[r],e[n])}}toSpace(e,t){for(let n=0;n<4;n++)t.vertices.near[n].copy(this.vertices.near[n]).applyMatrix4(e),t.vertices.far[n].copy(this.vertices.far[n]).applyMatrix4(e)}};var yr={lights_fragment_begin:`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		// Iridescence F0 approximation
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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

  		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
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

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && defined( USE_CSM ) && defined( CSM_CASCADES )

	DirectionalLight directionalLight;
	float linearDepth = (vViewPosition.z) / (shadowFar - cameraNear);
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#if defined( USE_SHADOWMAP ) && defined( CSM_FADE )
		vec2 cascade;
		float cascadeCenter;
		float closestEdge;
		float margin;
		float csmx;
		float csmy;

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
				// NOTE: Depth gets larger away from the camera.
				// cascade.x is closer, cascade.y is further
				cascade = CSM_cascades[ i ];
				cascadeCenter = ( cascade.x + cascade.y ) / 2.0;
				closestEdge = linearDepth < cascadeCenter ? cascade.x : cascade.y;
				margin = 0.25 * pow( closestEdge, 2.0 );
				csmx = cascade.x - margin / 2.0;
				csmy = cascade.y + margin / 2.0;
				if( linearDepth >= csmx && ( linearDepth < csmy || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 ) ) {

					float dist = min( linearDepth - csmx, csmy - linearDepth );
					float ratio = clamp( dist / margin, 0.0, 1.0 );

					vec3 prevColor = directLight.color;
					directionalLightShadow = directionalLightShadows[ i ];
					directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

					bool shouldFadeLastCascade = UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth > cascadeCenter;
					directLight.color = mix( prevColor, directLight.color, shouldFadeLastCascade ? ratio : 1.0 );

					ReflectedLight prevLight = reflectedLight;
					RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

					bool shouldBlend = UNROLLED_LOOP_INDEX != CSM_CASCADES - 1 || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth < cascadeCenter;
					float blendRatio = shouldBlend ? ratio : 1.0;

					reflectedLight.directDiffuse = mix( prevLight.directDiffuse, reflectedLight.directDiffuse, blendRatio );
					reflectedLight.directSpecular = mix( prevLight.directSpecular, reflectedLight.directSpecular, blendRatio );
					reflectedLight.indirectDiffuse = mix( prevLight.indirectDiffuse, reflectedLight.indirectDiffuse, blendRatio );
					reflectedLight.indirectSpecular = mix( prevLight.indirectSpecular, reflectedLight.indirectSpecular, blendRatio );

				}
			#endif

		}
		#pragma unroll_loop_end
	#elif defined (USE_SHADOWMAP)

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )

				directionalLightShadow = directionalLightShadows[ i ];
				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y) directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && (linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1)) RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

			#endif

		}
		#pragma unroll_loop_end

	#elif ( NUM_DIR_LIGHT_SHADOWS > 0 )
		// note: no loop here - all CSM lights are in fact one light only
		getDirectionalLightInfo( directionalLights[0], directLight );
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	#endif

	#if ( NUM_DIR_LIGHTS > NUM_DIR_LIGHT_SHADOWS)
		// compute the lights not casting shadows (if any)

		#pragma unroll_loop_start
		for ( int i = NUM_DIR_LIGHT_SHADOWS; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];

			getDirectionalLightInfo( directionalLight, directLight );

			RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

		}
		#pragma unroll_loop_end

	#endif

#endif


#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( USE_CSM ) && !defined( CSM_CASCADES )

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

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`,lights_pars_begin:`
#if defined( USE_CSM ) && defined( CSM_CASCADES )
uniform vec2 CSM_cascades[CSM_CASCADES];
uniform float cameraNear;
uniform float shadowFar;
#endif
	`+Je.lights_pars_begin};var dp=new tt,nu=new Co({webGL:!0}),bi=new k,Ro=new Dn,iu=[],su=[],ru=new tt,pp=new tt,Iv=new k(0,1,0),$c=class{constructor(e){this.camera=e.camera,this.parent=e.parent,this.cascades=e.cascades||3,this.maxFar=e.maxFar||1e5,this.mode=e.mode||"practical",this.shadowMapSize=e.shadowMapSize||2048,this.shadowBias=e.shadowBias||1e-6,this.lightDirection=e.lightDirection||new k(1,-1,1).normalize(),this.lightIntensity=e.lightIntensity||3,this.lightNear=e.lightNear||1,this.lightFar=e.lightFar||2e3,this.lightMargin=e.lightMargin||200,this.customSplitsCallback=e.customSplitsCallback,this.fade=!1,this.mainFrustum=new Co({webGL:!0}),this.frustums=[],this.breaks=[],this.lights=[],this.shaders=new Map,this._createLights(),this.updateFrustums(),this._injectInclude()}_createLights(){for(let e=0;e<this.cascades;e++){let t=new dn(16777215,this.lightIntensity);t.castShadow=!0,t.shadow.mapSize.width=this.shadowMapSize,t.shadow.mapSize.height=this.shadowMapSize,t.shadow.camera.near=this.lightNear,t.shadow.camera.far=this.lightFar,t.shadow.bias=this.shadowBias,this.parent.add(t),this.parent.add(t.target),this.lights.push(t)}}_initCascades(){let e=this.camera;e.updateProjectionMatrix(),this.mainFrustum.setFromProjectionMatrix(e.projectionMatrix,this.maxFar),this.mainFrustum.split(this.breaks,this.frustums)}_updateShadowBounds(){let e=this.frustums;for(let t=0;t<e.length;t++){let s=this.lights[t].shadow.camera,r=this.frustums[t],o=r.vertices.near,a=r.vertices.far,c=a[0],l;c.distanceTo(a[2])>c.distanceTo(o[2])?l=a[2]:l=o[2];let h=c.distanceTo(l);if(this.fade){let u=this.camera,f=Math.max(u.far,this.maxFar),d=r.vertices.far[0].z/(f-u.near),g=.25*Math.pow(d,2)*(f-u.near);h+=g}s.left=-h/2,s.right=h/2,s.top=h/2,s.bottom=-h/2,s.updateProjectionMatrix()}}_getBreaks(){let e=this.camera,t=Math.min(e.far,this.maxFar);switch(this.breaks.length=0,this.mode){case"uniform":n(this.cascades,e.near,t,this.breaks);break;case"logarithmic":s(this.cascades,e.near,t,this.breaks);break;case"practical":r(this.cascades,e.near,t,.5,this.breaks);break;case"custom":this.customSplitsCallback===void 0&&console.error("CSM: Custom split scheme callback not defined."),this.customSplitsCallback(this.cascades,e.near,t,this.breaks);break}function n(o,a,c,l){for(let h=1;h<o;h++)l.push((a+(c-a)*h/o)/c);l.push(1)}function s(o,a,c,l){for(let h=1;h<o;h++)l.push(a*(c/a)**(h/o)/c);l.push(1)}function r(o,a,c,l,h){iu.length=0,su.length=0,s(o,a,c,su),n(o,a,c,iu);for(let u=1;u<o;u++)h.push(fh.lerp(iu[u-1],su[u-1],l));h.push(1)}}update(){let e=this.camera,t=this.frustums;ru.lookAt(new k,this.lightDirection,Iv),pp.copy(ru).invert();for(let n=0;n<t.length;n++){let s=this.lights[n],r=s.shadow.camera,o=(r.right-r.left)/this.shadowMapSize,a=(r.top-r.bottom)/this.shadowMapSize;dp.multiplyMatrices(pp,e.matrixWorld),t[n].toSpace(dp,nu);let c=nu.vertices.near,l=nu.vertices.far;Ro.makeEmpty();for(let h=0;h<4;h++)Ro.expandByPoint(c[h]),Ro.expandByPoint(l[h]);Ro.getCenter(bi),bi.z=Ro.max.z+this.lightMargin,bi.x=Math.floor(bi.x/o)*o,bi.y=Math.floor(bi.y/a)*a,bi.applyMatrix4(ru),s.position.copy(bi),s.target.position.copy(bi),s.target.position.x+=this.lightDirection.x,s.target.position.y+=this.lightDirection.y,s.target.position.z+=this.lightDirection.z}}_injectInclude(){Je.lights_fragment_begin=yr.lights_fragment_begin,Je.lights_pars_begin=yr.lights_pars_begin}setupMaterial(e){e.defines=e.defines||{},e.defines.USE_CSM=1,e.defines.CSM_CASCADES=this.cascades,this.fade&&(e.defines.CSM_FADE="");let t=[],n=this,s=this.shaders;e.onBeforeCompile=function(r){let o=Math.min(n.camera.far,n.maxFar);n._getExtendedBreaks(t),r.uniforms.CSM_cascades={value:t},r.uniforms.cameraNear={value:n.camera.near},r.uniforms.shadowFar={value:o},s.set(e,r)},s.set(e,null)}_updateUniforms(){let e=Math.min(this.camera.far,this.maxFar);this.shaders.forEach(function(n,s){if(n!==null){let r=n.uniforms;this._getExtendedBreaks(r.CSM_cascades.value),r.cameraNear.value=this.camera.near,r.shadowFar.value=e}!this.fade&&"CSM_FADE"in s.defines?(delete s.defines.CSM_FADE,s.needsUpdate=!0):this.fade&&!("CSM_FADE"in s.defines)&&(s.defines.CSM_FADE="",s.needsUpdate=!0)},this)}_getExtendedBreaks(e){for(;e.length<this.breaks.length;)e.push(new we);e.length=this.breaks.length;for(let t=0;t<this.cascades;t++){let n=this.breaks[t],s=this.breaks[t-1]||0;e[t].x=s,e[t].y=n}}updateFrustums(){this._getBreaks(),this._initCascades(),this._updateShadowBounds(),this._updateUniforms()}remove(){for(let e=0;e<this.lights.length;e++)this.parent.remove(this.lights[e].target),this.parent.remove(this.lights[e])}dispose(){let e=this.shaders;e.forEach(function(t,n){delete n.onBeforeCompile,delete n.defines.USE_CSM,delete n.defines.CSM_CASCADES,delete n.defines.CSM_FADE,t!==null&&(delete t.uniforms.CSM_cascades,delete t.uniforms.cameraNear,delete t.uniforms.shadowFar),n.needsUpdate=!0}),e.clear()}};var ou=class extends $c{_injectInclude(){}};function mp(i,e){let t,n=new Set;if(i.traverse(a=>{if(a.isDirectionalLight&&a.castShadow&&(t=a),!!a.material)for(let c of Array.isArray(a.material)?a.material:[a.material])(c.isMeshStandardMaterial||c.isMeshLambertMaterial)&&n.add(c)}),!t)return;t.visible=!1;let s=new ou({parent:i,camera:e,cascades:2,maxFar:105,mode:"practical",shadowMapSize:1536,shadowBias:-21e-5,lightMargin:92,lightFar:370,lightNear:.5,lightIntensity:t.intensity,lightDirection:new k(-46,-76,-30).normalize()});for(let a of s.lights)a.color.copy(t.color),a.shadow.normalBias=.023;s.fade=!0;for(let a of n){let c=a.onBeforeCompile,l=a.customProgramCacheKey();s.setupMaterial(a);let h=a.onBeforeCompile;a.customProgramCacheKey=()=>l+"-cascade",a.onBeforeCompile=function(u,f){c.call(this,u,f),h.call(this,u,f),u.fragmentShader=u.fragmentShader.replace("#include <lights_pars_begin>",yr.lights_pars_begin).replace("#include <lights_fragment_begin>",yr.lights_fragment_begin)}}let r,o;return{update(){(r!==e.fov||o!==e.aspect)&&(r=e.fov,o=e.aspect,s.updateFrustums()),s.update()},dispose(){s.remove();for(let a of s.lights)a.shadow.dispose();s.dispose()}}}function gp(i,e,t){if(e<3)return null;let n=i.getContext(),s=!!n.getExtension("EXT_color_buffer_float"),r=new Ln(8,8,{type:s?Oi:Tn,samples:Math.min(e===4?4:2,n.getParameter(n.MAX_SAMPLES))});r.depthTexture=new cs(8,8,Jn);let o=new bn,a=new di(-1,1,1,-1,0,1),c={source:{value:r.texture},zField:{value:r.depthTexture},px:{value:new we},proj:{value:null},inv:{value:null},motion:{value:0},reflectivity:{value:[.32,.03,.28,.05,.28,.1,.23,.16,.17][t.index]}},l=new Bt({uniforms:c,depthTest:!1,depthWrite:!1,defines:{SAMPLES:e===4?12:7,REFLECT:e===4?1:0},vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 varying vec2 coord;
 uniform sampler2D source,zField;
 uniform vec2 px;
 uniform mat4 inv,proj;
 uniform float motion,reflectivity;
 vec3 viewAt(vec2 p){
   vec4 q=inv*vec4(vec3(p,texture2D(zField,p).r)*2.-1.,1.);
   return q.xyz/q.w;
 }
 void main(){
   vec2 v=coord;vec3 c=texture2D(source,v).rgb;
   vec3 eye=viewAt(v);
   vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
   float occ=0.;vec3 glow=vec3(0.);
   float phi=6.283185*fract(dot(mod(floor(gl_FragCoord.xy),4.),vec2(.25,.0625)));
   vec2 axis=vec2(cos(phi),sin(phi));
   for(int i=0;i<SAMPLES;i++){
     axis=mat2(-.7374,-.6755,.6755,-.7374)*axis;
     float r=(float(i)+.5)/float(SAMPLES);
     vec3 d=viewAt(v+axis*px*r*clamp(182./(-eye.z),3.,42.))-eye;
     float len=length(d);
     occ+=max(0.,dot(n,d)/(len+.001)-.12)*(1.-smoothstep(.1,2.2,len));
     vec3 q=texture2D(source,v+axis*px*(1.4+14.*r*r)).rgb;
     glow+=min(q,vec3(3.))*smoothstep(.68,1.45,max(max(q.r,q.g),q.b))*(1.-.6*r);
   }
   if(eye.z> -90.) c*=1.-min(.4,occ*1.12/float(SAMPLES));
   #if REFLECT == 1
    if(n.y>.69 && eye.z> -52. && v.y<.62){
      vec3 dir=reflect(normalize(eye),n);
      float last=-1.;
      for(int j=1;j<=17;j++){
        vec3 ray=eye+n*.047+dir*(float(j*j)*.073+.09);
        vec4 q=proj*vec4(ray,1.);
        vec2 s=q.xy/q.w*.5+.5;
        if(any(lessThan(s,vec2(0.)))||any(greaterThan(s,vec2(1.))))break;
        float gap=viewAt(s).z-ray.z;
        if(gap>0. && last<0. && gap<1.55){
          vec3 light=texture2D(source,s).rgb;
          float edge=1.-smoothstep(.37,.5,max(abs(s.x-.5),abs(s.y-.5)));
          c=mix(c,light,edge*reflectivity*(.6+.4*abs(dir.z))*(1.-float(j)/22.));break;
        }
        last=gap;
      }
    }
   #endif
   c+=glow*.23/float(SAMPLES);
   vec2 radial=v-.5;
   if(motion>.01){
     vec3 blur=vec3(0.);
     for(int i=1;i<=5;i++)blur+=texture2D(source,v-radial*motion*.014*float(i)).rgb;
     c=mix(c,blur*.2,smoothstep(.15,.65,length(radial))*.68);
   }
   gl_FragColor=vec4(c*(1.04-dot(radial,radial)*.22),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`}),h=new $e(new Gt(2,2),l);return o.add(h),{render(u,f,d,g,x,m,p){r.setSize(d,g),c.px.value.set(1/d,1/g),c.proj.value=f.projectionMatrix,c.inv.value=f.projectionMatrixInverse,c.motion.value=p,i.setRenderTarget(r),i.setScissorTest(!1),i.render(u,f),i.setRenderTarget(null),i.setViewport(x,m,d,g),i.setScissor(x,m,d,g),i.setScissorTest(!0),i.render(o,a)},dispose(){r.dispose(),h.geometry.dispose(),l.dispose()}}}var{sin:Io,cos:xp,abs:cu,atan2:Pv,PI:Kc,min:Po,max:Mr}=Math,jc=(i,e,t)=>Po(t,Mr(e,i)),Qc=(i,e,t)=>new k(i.x-e*i.dz,i.y+t+i.bank*e,i.z+e*i.dx);function au(i,e,t,n,s){i.position.copy(Qc(e,t,n)),i.rotation.set(Math.atan(e.slope),Pv(-e.dx,-e.dz),Math.atan(e.bank),"YXZ"),i.rotateY(-s)}function Lv(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,6,32,32,32);return t.addColorStop(0,"#0b081be0"),t.addColorStop(.6,"#110c209c"),t.addColorStop(1,"#15122000"),e.fillStyle=t,e.fillRect(0,0,64,64),new Mt({transparent:!0,depthWrite:!1,map:new Yn(i)})}function Jc(i,e){i.userData.alpha!==e&&(i.userData.alpha=e,i.traverse(t=>{if(t.isMesh)for(let n of Array.isArray(t.material)?t.material:[t.material])n.transparent!==e<1&&(n.transparent=e<1,n.needsUpdate=!0),n.opacity=e,n.depthWrite=e>.6}))}function Dv(i,e,t,n,s,r,o,a,c){let l=e.sample(t.s),h=t.y||0,u=t.size||1,f=jc(cu(t.speed)/48,0,1.35),d=o>0,g=n===4||d||a,x=c.reduced?0:c.shake*(t.hit*.38+(t.boost?.06:.005)*f),m=n===1?5.2:n===2?9.8:7.45,p=n===1?2.87:n===2?5.65:4.18,M=(m+f*.64)*u,v=-t.yaw*1.45,_=p*u,S=(n===2?70:n===1?59:58)+(c.reduced?2:f*7+(t.boost?6:0)),w=5.5;if(g){let P=d?(1-o)*2.91+3.39:a?2.27+Io(s)*.49:Kc*.75+Io(s*.42)*1.54,R=d?8.3+o*4:6.9;M=xp(P)*R,v=Io(P)*R,_=d?4+o*1.65:2.05+1.5*(.5+.5*xp(s*.7)),S=46,w=0}let E=n===3&&!g;E&&(M=-.12*u,v=0,_=1.49*u,S=78+f*5,w=12);let D=e.sample(t.s-M),y=jc(t.x+v,-10,10),b=Qc(D,y,_+h*(E?1:.76)),C=e.sample(t.s+w),B=Qc(C,t.x+(E?t.yaw*6:0),h*(g||E?1:.74)+(g?1.12:E?1.28:1.15)*u);if(g&&(b.y=Mr(b.y,l.y+h+1.2)),!g&&!E){b.y=Mr(b.y,l.y+h+1.65);let P=e.sample(t.s-M*.47);b.y=Mr(b.y,2*(P.y+P.bank*t.x+.45)-B.y)}let z=((t.s-M)%e.length+e.length)%e.length,U=e.tunnel;if(U&&z>U.start-3&&z<U.start+U.length+3){let P=D.y+D.bank*y+.53+9.62*Math.sqrt(Mr(.02,1-(y/11.8)**2));b.y=Po(b.y,P-.22)}return Po(z,e.length-z)<5&&(b.y=Po(b.y,D.y+4.79)),i.userData.mode!==n||d||a||r===0||i.position.distanceToSquared(b)>120?i.position.copy(b):i.position.lerp(b,1-Math.exp(-r*(E?48:21))),i.userData.mode=n,i.position.y+=Io(s*91)*x,i.fov+=(S-i.fov)*(r?1-Math.exp(-r*10):1),i.updateProjectionMatrix(),i.lookAt(B),g||i.rotateZ(.54*Math.atan(l.bank)-t.steer*.018*f+x*Io(s*55)*.05),i.updateMatrixWorld(),E}function _p(i,e,t,n,s){let r=t.quality,o=new bn,a=e.track,c=sp(o,a,r),l=fp(o,e,a,r,n),h=gp(i,r,a),u=Array.from({length:e.options.players},()=>new Ot(60,1,.095,540)),f=Lv(),d=new Gt(3.48,4.28);d.rotateX(-Kc/2);let g=e.racers.map(_=>{let S=!_.ai||r>1?ki(_.driver,_.vehicle,_.id===0?n:{},_.ai?1:r===4?2:1):null,w=_.ai?ki(_.driver,_.vehicle,{},0):null,E=new $e(d,f);for(let D of[S,w,E])D&&o.add(D);return{near:S,far:w,shadow:E}}),x;s&&(x=ki(s.driver,s.vehicle,{},0),Jc(x,.31),o.add(x));let m=r===4&&u.length===1&&i.capabilities.maxTextures>=16?mp(o,u[0]):null,p=new k,M=e.options.mode==="time"||e.options.mode==="free";function v(_,S,w,E=0,D=!1,y=null){let b=y||e.racers,C=b[0],B=i.domElement.width,z=i.domElement.height,U=!y&&u.length===2,P=U?2:1,R=B,F=U?Math.floor(z/2):z;for(let V=0;V<P;V++){let I=u[V];I.aspect=R/F,I.userData.cockpit=Dv(I,a,b[V],y?4:w[V],_,S,E,D,t)}c.update(_,S,C,b,u[0]),m?.update(),l.update(_,S,u[0],U?u[1].position:null,b,y?y.items:e.items);for(let V=0;V<g.length;V++){let I=b[V],{near:Y,far:te,shadow:W}=g[V],ae=a.sample(I.s);if(Y&&(Y.visible=!1),te&&(te.visible=!1),W.visible=!1,I.ai&&(I.eliminated||I.finished&&!y))continue;let Ae=Qc(ae,I.x,I.y),X=u[0].position.distanceTo(Ae);if(U&&(X=Po(X,u[1].position.distanceTo(Ae))),X>[65,85,115,150,210][r])continue;let H=Y&&(!I.ai||X<[0,0,14,27,38][r])?Y:te;H.visible=!0;let $=I.phantom?.39:I.ai&&M?.16:1;Jc(H,$),H.scale.setScalar(I.size),au(H,ae,I.x,I.y+.044,I.yaw+(I.spin||0)*Kc*2/.8+(I.trick||0)*Kc*2*I.trickDir),I.air&&H.rotateX(jc((I.vy||0)*.025,-.25,.25)),pr(H,{...I,time:_,dt:S,power:I.activation>0,win:I.finished&&I.place<=3}),X<65&&$>.5&&(W.visible=!0,au(W,ae,I.x,.05,I.yaw),W.scale.setScalar(I.size/(1+.24*I.y)))}if(x){let V=Mr(0,e.time*10),I=Math.floor(V),Y=s.frames[I],te=s.frames[I+1];if(x.visible=!!(Y&&te&&!y),x.visible){let[W,ae,Ae,X]=Y.map((H,$)=>(H+(te[$]-H)*(V-I))/100);au(x,a.sample(W),ae,Ae+.05,X)}}for(let V=0;V<P;V++){let I=u[V],Y=U&&!V?F:0,te=[];for(let W=0;W<g.length;W++){let ae=g[W],Ae=ae.near?.visible?ae.near:ae.far;if(Ae?.visible){if(W===V){Ae.userData.rig&&(Ae.userData.rig.body.visible=!I.userData.cockpit);continue}p.copy(Ae.position),p.y+=1.2,p.applyMatrix4(I.matrixWorldInverse),p.z>-6&&cu(p.x)<1.52&&cu(p.y)<2.18&&(te.push([Ae,Ae.userData.alpha]),Jc(Ae,.2))}}h?h.render(o,I,R,F,0,Y,t.blur&&!t.reduced?jc((b[V].speed-26)/26,0,1):0):(i.setViewport(0,Y,R,F),i.setScissor(0,Y,R,F),i.setScissorTest(U),i.render(o,I)),g[V].near?.userData.rig&&(g[V].near.userData.rig.body.visible=!0);for(let[W,ae]of te)Jc(W,ae)}i.setScissorTest(!1),i.setViewport(0,0,B,z)}return{draw:v,reset:l.reset,event:l.event,dispose(){m?.dispose();for(let{near:_,far:S}of g)_&&zi(_),S&&zi(S);x&&zi(x),c.dispose(),l.dispose(),h?.dispose(),f.map.dispose(),f.dispose(),d.dispose(),o.clear()}}}var lu=["Turbo Burst","Bubble Trap","Gravity Pulse","Frost Orb","Energy Shield","Phantom Mode","Magnet Surge","Oil Slick","Storm Cloud","Giant Mode","Mini Mode","Decoy Crate","Time Warp","Rocket Dash","Portal Shift"],Uv=["\xBB","\u25C9","\u2739","\u2744","\u2B21","\u25CC","\u2229","\u25CF","\u03DF","\u25B2","\u25BC","?","\u25F7","\u27A4","\u25CE"],Nv=["#ffb932","#fea9ec","#b79aff","#8ff8ff","#42fff3","#d4bcff","#ff6f72","#b688ff","#879fff","#ff7934","#b5ff60","#ff7bc9","#ffe672","#ff5761","#67baff"],Fv='<div class="touch">'+["left","right","drift","use","brake","throttle"].map((i,e)=>'<button data-touch="'+i+'">'+["\u25C0","\u25B6","Drift","Power","Brake","Gas"][e]+"</button>").join("")+"</div>",Ov=i=>["free","elim"].includes(i);function Bv(i){let e=new Path2D,t=[];for(let u=0;u<i.length;u+=4)t.push(i.sample(u));let n=t.map(u=>u.x),s=t.map(u=>u.z),r=Math.min(...n),o=Math.min(...s),a=Math.max(...n)-r,c=Math.max(...s)-o,l=209/Math.max(a,c),h=u=>[128+(u.x-r-a*.5)*l,128+(u.z-o-c*.5)*l];for(let u of t)e.lineTo(...h(u));return e.closePath(),{path:e,project:h}}function kv(i,e,t,n){i.clearRect(0,0,256,256),i.lineJoin="round",i.lineWidth=22,i.strokeStyle="#07142cc7",i.stroke(t.path),i.lineWidth=10,i.strokeStyle="#f3faff",i.stroke(t.path);let[s,r]=t.project(e.track.sample(0));i.fillStyle="#ff596a",i.fillRect(s-9,r-4,18,8);for(let o=15;o>=-1;o--){if(o===n)continue;let a=e.racers[o===-1?n:o];if(a.eliminated)continue;let c=e.track.sample(a.s),[l,h]=t.project({x:c.x-c.dz*a.x,z:c.z+c.dx*a.x});i.beginPath(),i.arc(l,h,o===-1?11:6.6,0,Math.PI*2),i.fillStyle=o===-1?"#ffdf13":a.ai?Qt[a.driver].color:"#66f6ff",i.strokeStyle="#061534",i.lineWidth=3.5,i.stroke(),i.fill()}}function vp(i,e,t){let{players:n,mode:s,laps:r}=e.options,o=Bv(e.track),a=n===2?" split":"";i.className="race"+(t.settings.highContrast?" contrast":""),i.innerHTML=Array.from({length:n},(f,d)=>`
  <div class="hud${a}" style="top:${50*d}%">
   <div class="rank"><strong></strong><b></b><small></small></div>
   <div class="raceclock"><span></span><b></b></div>
   <div class="power"><div></div><strong></strong><kbd>${Wc(t.keys[d].use)}</kbd></div>
   <canvas width="256" height="256"></canvas>
   <div class="speed"><strong></strong> <em>km/h</em><div><i></i></div><b></b></div>
   <div class="warning"></div><div class="nearby"></div><div class="callout"></div>
   <div class="count"></div><div class="tip"></div>
  </div>`).join("")+'<button data-a="back" aria-label="Pause" class="round pausebtn">'+bt("pause")+"</button>"+(n===1?Fv:"");let c=Array.from(i.querySelectorAll(".hud"),(f,d)=>({get:x=>f.querySelector("."+x),ctx:f.querySelector("canvas").getContext("2d"),end:-3,mapTime:-5,prev:null}));function l(f,d,g=1.15){let x=c[f];x&&(x.end=e.time+g,x.get("callout").textContent=d)}function h(f,d){f.textContent!==String(d)&&(f.textContent=d)}function u(){let f=e.time;for(let[d,g]of c.entries()){let{get:x}=g,m=e.racers[d],p=m.roll?Math.floor(performance.now()/62)%15:m.power;h(x("rank strong"),s==="time"?"TT":s==="free"?"\u221E":m.place),h(x("rank b"),e.solo?"":" / 16"),h(x("rank small"),(n>1?"P"+(d+1)+"  \xB7  ":"")+(s==="elim"?e.alive+" LEFT":"LAP "+m.lap+(Ov(s)?"":" / "+r))),h(x("raceclock span"),Hi(Math.max(f,0))),h(x("raceclock b"),s==="elim"?"Cut in "+Math.ceil(e.nextElim-f)+"s":e.track.name),h(x("speed strong"),Math.round(Math.abs(m.speed)*3.6)),h(x("speed b"),m.drift?"Drift "+Math.floor(m.charge):m.boost?"Boost":m.draft>.38?"Slipstream":m.lowgrav?"Low gravity":m.shortcut?"Shortcut":"");let M=x("speed i");M.style.width=(m.drift?m.charge/3:Math.min(1,m.speed/m.top))*100+"%",M.style.backgroundColor=m.drift?["#ecf4ff","#2abaff","#ff8a28","#d774ff"][Math.floor(m.charge)]:m.boost?"#ffe24d":"#4bf4ff",x("power").hidden=s==="time",h(x("power div"),Uv[p]||"?"),h(x("power strong"),lu[p]||"Power"),x("power").style.color=Nv[p]||"#d4e8ff",x("power").classList.toggle("rolling",!!m.roll);let v=f<0?String(Math.ceil(-f)):f<.82?"GO!":"";if(g.prev!==v){g.prev=v;let E=x("count");h(E,v),E.style.color=f<0?"white":"#ffde13",t.settings.reduced||E.animate([{transform:"translate(-50%,-50%) scale(1.4)"},{transform:"translate(-50%,-50%) scale(1)"}],{duration:300})}h(x("tip"),f<0?f<-1?"Press "+Wc(t.keys[d].throttle)+" just after 1 for a launch boost":"Accelerate!":""),f>g.end&&h(x("callout"),""),h(x("warning"),m.finished?s==="time"?"Finished!":Ss(m.place)+" place!":m.eliminated?"Eliminated":m.speed<-3?"Wrong way":m.slow?"Time warp":m.bubble?"Bubble trap":m.storm?"Storm":m.slip?"Slipping!":m.shield?"Shield active":m.phantom?"Phantom":m.magnet?"Magnet surge":"");let _="",S="";if(!e.solo&&f>0)for(let E of e.racers){let D=(m.s-E.s)%e.track.length;D<0&&(D+=e.track.length),!(E===m||E.eliminated||E.finished||D>8)&&(E.x<m.x?_="\u25C0 "+Qt[E.driver].name:S=Qt[E.driver].name+" \u25B6")}let w=_+"|"+S;w!==g.last&&(g.last=w,x("nearby").innerHTML="<b>"+_+"</b><b>"+S+"</b>"),f-g.mapTime>.045&&(kv(g.ctx,e,o,d),g.mapTime=f)}}return{update:u,prompt:l}}var Uo=i=>document.querySelector(i),Lt=Uo("#ui"),sl=Uo("#screen"),Le=Bd(),Xt=Le.settings,re={p:Le,screen:"home",player:0,mode:"single",tab:0,capture:"",active:0},gn=new Xc(Xt),Yi=new Yc(Le,mu,()=>gn.unlock()),Sp=sl.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!Sp)throw Lt.innerHTML='<div class="panel"><h2>WebGL 2 required</h2><p>Enable hardware acceleration and open Turbo Rivals in a current browser.</p></div>',Error("WebGL 2 required");var Zi=new Uc({canvas:sl,context:Sp,antialias:!0,alpha:!1});Zi.shadowMap.type=Fa;Zi.toneMapping=Xa;Zi.toneMappingExposure=1.04;var rl=Md(Zi),wr=null,Cs=1,Lo=0,el=0,yp,ei,On,tl=0,No=performance.now(),br=0,Sr=0,nl=0,ol,al=-1,Qn=[],fu=[],il=0,wp="",Rs=null,$i=null,cl=!0,Mp=()=>new Promise(i=>requestAnimationFrame(i)),qi=(i,e)=>(i%e+e)%e;function du(){let i=Xt.quality,e=!!ei&&!["home","results"].includes(re.screen),t=e?[460800,8e5,142e4,225e4,385e4][i]:i===0?86e4:31e5,n=Math.min(devicePixelRatio||1,Math.sqrt(t/(innerWidth*innerHeight)))*(e?Cs:1),s=Math.max(2,Math.floor(innerWidth*n/2)*2),r=Math.max(2,Math.floor(innerHeight*n/2)*2);(s!==sl.width||r!==sl.height)&&Zi.setSize(s,r,!1),Zi.shadowMap.enabled=i>=(e?3:1),cl=!0}function Do(i){clearTimeout(yp),Uo("#message").textContent=i,yp=setTimeout(()=>Uo("#message").textContent="",2200)}function At(i=re.screen){if(re.screen=i,Yi.screen=i,Yi.capturing=!!re.capture,document.body.classList.toggle("reduced",Xt.reduced),Lt.className=i==="garage"?"garagepage":i,i==="race"?(On=vp(Lt,re.race,Le),On.update()):i==="intro"?(Lt.className="race",Lt.innerHTML='<div class="intro"><div class="eyebrow">'+(re.series.tracks.length>1?"Round "+(re.series.round+1)+" / "+re.series.tracks.length+" \xB7 ":"")+An[re.active].tag+" \xB7 "+Le.speed+" CC</div><h1>"+An[re.active].name+'</h1><button class="tab" data-a="enter">Skip \u203A</button></div>'):Lt.innerHTML=Jd(re),(i==="home"||i==="results")&&rl.select(Le.driver,Le.vehicle,Le.custom),i==="results"){let e=Lt.querySelector(".me");if(e&&e.scrollIntoView({block:"nearest"}),re.mode!=="time"&&innerWidth>innerHeight){wr?.dispose();let t=(re.standings&&re.reward.ranking||re.race.order).slice(0,3);wr=yd(Zi,t,Le.custom)}}i==="garage"&&rl.select(re.preview,re.ride,re.player?{}:Le.custom),$i=null,cl=!0,du()}function zv(i){let e=Array.from(Lt.querySelectorAll("button,input")).filter(s=>s.offsetWidth);if(!e.length)return;let t=$i||e.find(s=>s===document.activeElement),n;if(!t)n=Lt.querySelector(".yellow,.primary,.mode,.tab.active")||e[0],re.screen==="home"&&i==="down"&&(n=Lt.querySelector('[data-a="garage"]'));else{let s=h=>{let u=h.getBoundingClientRect();return[u.x+u.width/2,u.y+u.height/2]},[r,o]=s(t),a=i==="up"||i==="down",c=i==="up"||i==="left"?-1:1;if(t.type==="range"&&!a){t.value=+t.value+.05*c,t.dispatchEvent(new Event("input",{bubbles:!0}));return}let l=1/0;for(let h of e){let[u,f]=s(h),d=(a?f-o:u-r)*c,g=Math.abs(a?u-r:f-o);if(d<3)continue;let x=d+g*1.85;x<l&&(l=x,n=h)}n||(n=e[qi(e.indexOf(t)+c,e.length)])}Tp(n)}function Tp(i){$i?.classList.remove("padfocus"),$i=i,i&&(i.classList.add("padfocus"),i.focus({preventScroll:!0}),i.scrollIntoView({block:"nearest",inline:"nearest"}))}function Ep(){wr?.dispose(),wr=null,gn.stop(),ei?.dispose(),ei=null,On=null,Yi.clear(),tl=0,Qn=[],fu=[],re.race=null}function uu(){re.mode==="free"&&re.race&&(Le.distance+=Math.max(0,re.race.racers[0].s),Vi(Le)),Ep(),re.series=null,At("home")}function Vv(){re.mode==="split"&&Ap(),re.series=zd(re.mode,Le.track),re.roster=kd(Le,re.mode==="split"),ll()}function Ap(){Le.driver===Le.driver2&&(Le.driver2=Le.drivers.find(i=>i!==Le.driver)),Le.vehicle===Le.vehicle2&&(Le.vehicle2=Le.vehicles.find(i=>i!==Le.vehicle))}async function ll(){Ep(),re.active=re.series.tracks[re.series.round],At("loading"),await Mp(),await Mp();try{let i=Hc(re.active,re.mode==="mirror");re.race=new bo(i,re.roster,{mode:re.mode,players:re.mode==="split"?2:1,difficulty:Le.difficulty,speed:Le.speed,laps:Le.laps,emit:Hv});let e=re.mode==="time"?Hd(So(re.mode,re.active,Le),Le):null;Cs=1,re.cams=[Xt.camera,Xt.camera],ei=_p(Zi,re.race,Xt,Le.custom,e),al=-1,nl=0,br=0,ol={drifts:0,powers:0},Sr=Xt.reduced?0:2.45,At("intro"),ei.draw(0,0,re.cams,1),No=performance.now(),Lo=el=0}catch(i){console.error(i),uu(),Do("Could not load the race. Try a lower graphics preset.")}}function Cp(){Sr=0,At("race"),gn.start(re.active),al=3,gn.countdown(3)}function bp(){gn.pause(!1),At(wp),No=performance.now()}function pu(){!["race","intro"].includes(re.screen)||re.race.done||(wp=re.screen,gn.pause(!0),Yi.clear(),At("pause"))}function Hv(i,e,t){ei?.event(i,e,t),gn.event(i,e,t),!(e.ai||!On)&&((i==="hit"||i==="land"||i==="boost")&&Yi.rumble(e.id,i==="land"?.24:i==="boost"?.38:.65,i==="boost"?180:112),i==="boost"&&(On.prompt(e.id,{pad:"Boost pad",trick:"Landing boost",start:"Perfect start",drift:"Drift boost"}[t]||"Turbo!"),!e.id&&t==="drift"&&ol.drifts++),i==="power"&&(e.id||ol.powers++,On.prompt(e.id,lu[t])),i==="trick"&&On.prompt(e.id,"Air trick!"),i==="lap"&&On.prompt(e.id,t===Le.laps&&!["free","elim"].includes(re.mode)?"Final lap!":"Lap "+t),i==="recover"&&On.prompt(e.id,"Recovering"),i==="shield"&&On.prompt(e.id,"Blocked!"))}function Gv(){if(gn.stop(),Ud(re.race),re.reward=Vd(Le,re.race,re.series,fu,ol),re.series.tracks.length>1){let i=re.series.round+1<re.series.tracks.length;Le.series??(Le.series={}),Le.series[re.mode]=i?{series:{...re.series,round:re.series.round+1},roster:re.roster,speed:Le.speed,difficulty:Le.difficulty,laps:Le.laps}:null,re.reward.saved=Vi(Le)}re.standings=!!re.reward.ranking,At("results")}function Wv(){ll()}function mu(i){if(!i||re.screen==="loading")return;let[e,t,n]=i.split(":"),s=Number(t);if(re.capture){if(e==="bind"){let[c,l]=re.capture.split(":"),h=Le.keys[c][l];for(let u of Le.keys)for(let f in u)u[f]===t&&(u[f]=h);Le.keys[c][l]=t,Vi(Le)}else if(e!=="back")return;re.capture="",At();return}if(re.screen==="race"||re.screen==="intro"){e==="back"&&pu(),re.screen==="intro"&&e==="enter"&&Cp(),re.screen==="race"&&e==="camera"&&(re.cams[s]=qi(re.cams[s]+1,5),On.prompt(s,Wh[re.cams[s]]));return}if(re.screen==="replay"){["back","enter"].includes(e)&&At("results");return}if(["up","down","left","right"].includes(e)){if(re.screen==="home"&&(e==="left"||e==="right")){mu("pair:"+(e==="left"?-1:1));return}zv(e);return}if(e==="enter"){let c=$i||Lt.querySelector("button:focus")||Lt.querySelector(".yellow,.primary,.mode,.tab.active");c?.type!=="range"&&c?.click();return}let r=$i?.dataset.a,o=Lt.querySelector(".scroll")?.scrollTop||0;switch(gn.click(),e){case"back":return re.screen==="pause"?bp():re.screen==="results"?uu():re.screen==="garage"?At(re.from):re.screen==="setup"?At("play"):re.screen!=="home"?At("home"):void 0;case"full":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>Do("Fullscreen is unavailable here"));return;case"mute":Xt.mute=!Xt.mute,gn.refresh();break;case"pair":{let c=Le.drivers.filter(h=>Le.vehicles.includes(h)).sort((h,u)=>h-u),l=c[qi(c.indexOf(Le.driver)+s,c.length)];Le.driver=Le.vehicle=l;break}case"play":return At("play");case"career":case"settings":return re.tab=0,At(e);case"tab":return re.tab=s,At();case"mode":return re.mode=t,t==="split"&&Ap(),At("setup");case"track":Le.track=s;break;case"laps":Le.laps=1+qi(Le.laps-1+s,9);break;case"difficulty":Le.difficulty=qi(Le.difficulty+s,3);break;case"speed":Le.speed=100+qi((Le.speed-100)/50+s,3)*50;break;case"garage":case"garage2":return re.player=+(e==="garage2"),re.from=re.screen,re.preview=re.player?Le.driver2:Le.driver,re.ride=re.player?Le.vehicle2:Le.vehicle,re.garageTab=0,At("garage");case"gt":return re.garageTab=s,At();case"pick":re.garageTab===0?re.preview=s:re.ride=s;break;case"equip":return Le["driver"+(re.player?"2":"")]=re.preview,Le["vehicle"+(re.player?"2":"")]=re.ride,Vi(Le),At(re.from);case"buy":{let c=t==="driver"?250:350;if(Le.coins<c){Do("Earn "+(c-Le.coins)+" more coins by racing");return}Le.coins-=c,Le[t+"s"].push(t==="driver"?re.preview:re.ride),Do("Unlocked!");break}case"paint":Le.custom.paint=$d(s);break;case"custom":Le.custom[t]=qi(Le.custom[t]+Number(n),4);break;case"quality":case"camera":Xt[e]=qi(Xt[e]+s,5);break;case"toggle":Xt[t]=!Xt[t],gn.refresh();break;case"key":re.capture=t+":"+n;break;case"resetkeys":Le.keys=Vh.map(c=>({...c}));break;case"home":return uu();case"continue":{let c=Le.series[re.mode];return re.series=structuredClone(c.series),re.roster=c.roster,Object.assign(Le,{speed:c.speed,difficulty:c.difficulty,laps:c.laps,driver:re.roster[0].driver,vehicle:re.roster[0].vehicle,track:re.series.tracks[0]}),ll()}case"start":case"retry":return Vv();case"restart":return Wv();case"resume":return bp();case"next":return re.series.round++,ll();case"standings":re.standings=!re.standings;break;case"replay":return ei.reset(),il=0,At("replay");default:return}Vi(Le)||Do("Local storage unavailable"),At();let a=Lt.querySelector(".scroll");a&&(a.scrollTop=o),r&&Tp(Lt.querySelector('[data-a="'+i+'"]'))}Lt.addEventListener("click",i=>{let e=i.target.closest("[data-a]");e&&mu(e.dataset.a)});Lt.addEventListener("input",i=>{i.target.dataset.s&&(Xt[i.target.dataset.s]=Number(i.target.value),i.target.nextElementSibling.textContent=Math.round(i.target.value*100)+"%",gn.refresh(),Vi(Le))});Lt.addEventListener("pointerdown",i=>{let e=i.target.closest("[data-touch]");if(e){Yi.touch.add(e.dataset.touch),e.classList.add("active"),e.setPointerCapture(i.pointerId);return}if(i.target.closest("button,input")){$i?.classList.remove("padfocus"),$i=null;return}["garage","home"].includes(re.screen)&&!i.target.closest(".panel")&&(innerWidth<innerHeight||i.clientX>.4*innerWidth)&&(Rs={x:i.clientX,id:i.pointerId},Lt.setPointerCapture(i.pointerId))});Lt.addEventListener("pointermove",i=>{Rs&&Rs.id===i.pointerId&&(rl.rotate(i.clientX-Rs.x),Rs.x=i.clientX)});for(let i of["pointerup","pointercancel","lostpointercapture"])Lt.addEventListener(i,e=>{let t=e.target.closest("[data-touch]");t&&(Yi.touch.delete(t.dataset.touch),t.classList.remove("active")),Rs?.id===e.pointerId&&(Rs=null)});addEventListener("blur",pu);addEventListener("resize",du);document.addEventListener("visibilitychange",()=>{document.hidden&&pu(),No=performance.now()});var Rp=["s","x","y","yaw","speed","size","steer","drift","boost","look","compression","trick","trickDir","spin","hit","brake","vy","activation","phantom","charge","shield","bubble","slow","storm","rocket","pulse","magnet","slip","draft"],hu=0;function Xv(){let i=re.race,e=i.racers[0];if(!i.live||(Qn.length||(hu=0),i.time+1e-4<hu))return;hu+=.1,re.mode==="time"&&fu.push([e.s,e.x,e.y,e.yaw].map(n=>Math.round(n*100)));let t=i.racers.map(n=>{let s={id:n.id,ai:n.ai,driver:n.driver,vehicle:n.vehicle,air:n.air,surface:n.surface,active:n.active,lowgrav:n.lowgrav,eliminated:n.eliminated,finished:n.finished};for(let r of Rp)s[r]=n[r];return s});t.items=i.items.map(n=>({...n})),t.features=i.track.features.map(n=>[n.disabled,n.open,n.x,n.bump,n.deck,n.angle]),Qn.push(t),Qn.length>240&&Qn.shift()}function qv(i){il+=i*.84;let e=il*10,t=Math.floor(e);if(t>=Qn.length-1){At("results");return}let n=Qn[t].map((s,r)=>{let o={...s},a=Qn[t+1][r];for(let c of Rp)o[c]+=(a[c]-s[c])*(e-t);return o});n.items=Qn[t].items;for(let[s,r]of re.race.track.features.entries())[r.disabled,r.open,r.x,r.bump,r.deck,r.angle]=Qn[t].features[s];ei.draw(il,i,re.cams,0,!1,n)}function Ip(i){let e=(i-No)*.001,t=Math.min(.25,Math.max(.001,e));No=i;let n=Yi.frame(re.screen,!!re.capture,re.mode==="split"?2:1);if(br+=t,el++,Lo+=e,Lo>=1.1){let s=el/Lo;if(Uo("#fps").textContent=Xt.fps?Math.round(s)+" FPS":"",re.screen==="race"&&re.race.time>0){let r=Cs;s<41&&(r=Math.max(.68,Cs-.08)),s>56&&(r=Math.min(1,Cs+.04)),r!==Cs&&(Cs=r,du())}Lo=el=0}if(re.screen==="race"){let s=re.race;for(tl+=Math.min(1,Math.max(0,e));tl>=1/120&&!s.done;)s.step(1/120,n),Xv(),tl-=1/120;let r=Math.ceil(-s.time);r>=0&&r!==al&&(gn.countdown(r),al=r),gn.update(t,s,n),On.update(),s.done&&(nl+=t),ei.draw(br,t,re.cams,0,s.done&&nl>.55),nl>(Xt.reduced?.72:2.55)&&Gv()}else re.screen==="intro"?(Sr=Math.max(0,Sr-t),ei.draw(br,t,re.cams,Sr/2.45),Sr||Cp()):re.screen==="replay"?qv(t):re.screen!=="pause"&&re.screen!=="loading"&&(cl||["home","garage","results"].includes(re.screen))&&(re.screen==="results"&&wr&&innerWidth>innerHeight?wr.draw(br,t,Xt):rl.draw(br,t,re.screen,Xt),cl=!1);requestAnimationFrame(Ip)}At("home");requestAnimationFrame(Ip);})();
