(()=>{var Tu=0,Lc=1,Eu=2;var Dc=1,wo=2,ei=3,_i=0,kt=1,Vt=2,wi=0,us=1,sa=2,Uc=3,Nc=4,Au=5,Wi=100,Cu=101,Ru=102,Iu=103,Pu=104,Lu=200,Du=201,Uu=202,Nu=203,io=204,so=205,Fu=206,Ou=207,Bu=208,zu=209,ku=210,Vu=211,Hu=212,Gu=213,Wu=214,To=0,ur=1,Eo=2,ds=3,Ao=4,Co=5,Ro=6,Io=7,Fc=0,Xu=1,qu=2,Ti=0,Yu=1,Zu=2,Ju=3,$u=4,Ku=5,ju=6,Qu=7,Mc="attached",ed="detached",Oc=300,Ms=301,Ss=302,Po=303,Lo=304,ra=306,vi=1e3,Gi=1001,ro=1002,fn=1003,td=1004;var aa=1005;var Ft=1006,Do=1007;var Ji=1008,Bc=1008,$t=1009,zc=1010,kc=1011,dr=1012,Uo=1013,ti=1014,Wn=1015,$i=1016,No=1017,Fo=1018,fr=1020,Vc=35902,Hc=35899,Gc=1021,Wc=1022,on=1023,er=1026,pr=1027,oa=1028,Oo=1029,Xc=1030,Bo=1031;var zo=1033,la=33776,ca=33777,ha=33778,ua=33779,ko=35840,Vo=35841,Ho=35842,Go=35843,Wo=36196,Xo=37492,qo=37496,Yo=37808,Zo=37809,Jo=37810,$o=37811,Ko=37812,jo=37813,Qo=37814,el=37815,tl=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,dl=36285,fl=36286;var zr=2300,ao=2301,no=2302,Sc=2400,bc=2401,wc=2402;var nd=3200,id=3201;var qc=0,sd=1,Ei="",sn="srgb",fs="srgb-linear",kr="linear",ot="srgb";var hs=7680;var Tc=519,rd=512,ad=513,od=514,Yc=515,ld=516,cd=517,hd=518,ud=519,Ec=35044,Zc=35048;var Jc="300 es",Gn=2e3,Vr=2001;var yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$h=1234567,Or=Math.PI/180,ps=180/Math.PI;function bs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function $c(i,e){return(i%e+e)%e}function ep(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function tp(i,e,t){return i!==e?(t-i)/(e-i):0}function Br(i,e,t){return(1-t)*i+t*e}function np(i,e,t,n){return Br(i,e,1-Math.exp(-t*n))}function ip(i,e=1){return e-Math.abs($c(i,e*2)-e)}function sp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function rp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ap(i,e){return i+Math.floor(Math.random()*(e-i+1))}function op(i,e){return i+Math.random()*(e-i)}function lp(i){return i*(.5-Math.random())}function cp(i){i!==void 0&&($h=i);let e=$h+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hp(i){return i*Or}function up(i){return i*ps}function dp(i){return(i&i-1)===0&&i!==0}function fp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function pp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function js(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function nn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ki={DEG2RAD:Or,RAD2DEG:ps,generateUUID:bs,clamp:$e,euclideanModulo:$c,mapLinear:ep,inverseLerp:tp,lerp:Br,damp:np,pingpong:ip,smoothstep:sp,smootherstep:rp,randInt:ap,randFloat:op,randFloatSpread:lp,seededRandom:cp,degToRad:hp,radToDeg:up,isPowerOfTwo:dp,ceilPowerOfTwo:fp,floorPowerOfTwo:pp,setQuaternionFromProperEuler:mp,normalize:nn,denormalize:js},je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==h||c!==f||u!==g){let m=1-o,p=l*h+c*f+u*g+d*x,b=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let L=Math.sqrt(T),F=Math.atan2(L,p*b);m=Math.sin(m*F)/L,o=Math.sin(o*F)/L}let M=o*b;if(l=l*m+h*M,c=c*m+f*M,u=u*m+g*M,d=d*m+x*M,m===1-o){let L=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=L,c*=L,u*=L,d*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $l.copy(this).projectOnVector(e),this.sub($l)}reflect(e){return this.sub($l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new z,Kh=new Dn,We=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],b=s[1],T=s[4],M=s[7],L=s[2],F=s[5],O=s[8];return r[0]=a*x+o*b+l*L,r[3]=a*m+o*T+l*F,r[6]=a*p+o*M+l*O,r[1]=c*x+u*b+d*L,r[4]=c*m+u*T+d*F,r[7]=c*p+u*M+d*O,r[2]=h*x+f*b+g*L,r[5]=h*m+f*T+g*F,r[8]=h*p+f*M+g*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Kl.makeScale(e,t)),this}rotate(e){return this.premultiply(Kl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new We;function Kc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dd(){let i=Hr("canvas");return i.style.display="block",i}var jh={};function tr(i){i in jh||(jh[i]=!0,console.warn(i))}function fd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Qh=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gp(){let i={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fs]:{primaries:e,whitePoint:n,transfer:kr,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var tt=gp();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,oo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ks===void 0&&(ks=Hr("canvas")),ks.width=e.width,ks.height=e.height;let s=ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xi(t[n]/255)*255):t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xp=0,nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jl(s[a].image)):r.push(jl(s[a]))}else r=jl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _p=0,Ql=new z,rn=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=Ft,a=Ji,o=on,l=$t,c=i.DEFAULT_ANISOTROPY,u=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=bs(),this.name="",this.source=new nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vi:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vi:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Oc;rn.DEFAULT_ANISOTROPY=1;var Ke=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(f+1)/2,L=(p+1)/2,F=(u+h)/4,O=(d+x)/4,V=(g+m)/4;return T>M&&T>L?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=F/n,r=O/n):M>L?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=F/s,r=V/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=O/r,s=V/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-x)/b,this.z=(h-u)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lo=class extends yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new rn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends lo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gr=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ir=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Na.copy(n.boundingBox)),Na.applyMatrix4(e.matrixWorld),this.union(Na)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),Fa.subVectors(this.max,Lr),Vs.subVectors(e.a,Lr),Hs.subVectors(e.b,Lr),Gs.subVectors(e.c,Lr),Fi.subVectors(Hs,Vs),Oi.subVectors(Gs,Hs),as.subVectors(Vs,Gs);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-as.z,as.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,as.z,0,-as.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-as.y,as.x,0];return!ec(t,Vs,Hs,Gs,Fa)||(t=[1,0,0,0,1,0,0,0,1],!ec(t,Vs,Hs,Gs,Fa))?!1:(Oa.crossVectors(Fi,Oi),t=[Oa.x,Oa.y,Oa.z],ec(t,Vs,Hs,Gs,Fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new z,new z,new z,new z,new z,new z,new z,new z],kn=new z,Na=new Mi,Vs=new z,Hs=new z,Gs=new z,Fi=new z,Oi=new z,as=new z,Lr=new z,Fa=new z,Oa=new z,os=new z;function ec(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){os.fromArray(i,r);let o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=e.dot(os),c=t.dot(os),u=n.dot(os);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var vp=new Mi,Dr=new z,tc=new z,Si=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(tc)),this.expandByPoint(Dr.copy(e.center).sub(tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fi=new z,nc=new z,Ba=new z,Bi=new z,ic=new z,za=new z,sc=new z,sr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nc.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(nc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ba),o=Bi.dot(this.direction),l=-Bi.dot(Ba),c=Bi.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(nc).addScaledVector(Ba,h),f}intersectSphere(e,t){fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,r){ic.subVectors(t,e),za.subVectors(n,e),sc.crossVectors(ic,za);let a=this.direction.dot(sc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bi.subVectors(this.origin,e);let l=o*this.direction.dot(za.crossVectors(Bi,za));if(l<0)return null;let c=o*this.direction.dot(ic.cross(Bi));if(c<0||l+c>a)return null;let u=-o*Bi.dot(sc);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class i{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,g,x,m)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),a=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,x=c*d;t[0]=h+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,x=c*d;t[0]=h-x*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,x=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-x*d}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yp,e,Mp)}lookAt(e,t,n){let s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),zi.crossVectors(n,Mn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),zi.crossVectors(n,Mn)),zi.normalize(),ka.crossVectors(Mn,zi),s[0]=zi.x,s[4]=ka.x,s[8]=Mn.x,s[1]=zi.y,s[5]=ka.y,s[9]=Mn.y,s[2]=zi.z,s[6]=ka.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],T=n[7],M=n[11],L=n[15],F=s[0],O=s[4],V=s[8],S=s[12],v=s[1],D=s[5],X=s[9],P=s[13],N=s[2],ne=s[6],$=s[10],oe=s[14],J=s[3],ue=s[7],de=s[11],Ee=s[15];return r[0]=a*F+o*v+l*N+c*J,r[4]=a*O+o*D+l*ne+c*ue,r[8]=a*V+o*X+l*$+c*de,r[12]=a*S+o*P+l*oe+c*Ee,r[1]=u*F+d*v+h*N+f*J,r[5]=u*O+d*D+h*ne+f*ue,r[9]=u*V+d*X+h*$+f*de,r[13]=u*S+d*P+h*oe+f*Ee,r[2]=g*F+x*v+m*N+p*J,r[6]=g*O+x*D+m*ne+p*ue,r[10]=g*V+x*X+m*$+p*de,r[14]=g*S+x*P+m*oe+p*Ee,r[3]=b*F+T*v+M*N+L*J,r[7]=b*O+T*D+M*ne+L*ue,r[11]=b*V+T*X+M*$+L*de,r[15]=b*S+T*P+M*oe+L*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*d-s*c*d-r*o*h+n*c*h+s*o*f-n*l*f)+x*(+t*l*f-t*c*h+r*a*h-s*a*f+s*c*u-r*l*u)+m*(+t*c*d-t*o*f-r*a*d+n*a*f+r*o*u-n*c*u)+p*(-s*o*u-t*l*d+t*o*h+s*a*d-n*a*h+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=d*m*c-x*h*c+x*l*f-o*m*f-d*l*p+o*h*p,T=g*h*c-u*m*c-g*l*f+a*m*f+u*l*p-a*h*p,M=u*x*c-g*d*c+g*o*f-a*x*f-u*o*p+a*d*p,L=g*d*l-u*x*l-g*o*h+a*x*h+u*o*m-a*d*m,F=t*b+n*T+s*M+r*L;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return e[0]=b*O,e[1]=(x*h*r-d*m*r-x*s*f+n*m*f+d*s*p-n*h*p)*O,e[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*O,e[3]=(d*l*r-o*h*r-d*s*c+n*h*c+o*s*f-n*l*f)*O,e[4]=T*O,e[5]=(u*m*r-g*h*r+g*s*f-t*m*f-u*s*p+t*h*p)*O,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*O,e[7]=(a*h*r-u*l*r+u*s*c-t*h*c-a*s*f+t*l*f)*O,e[8]=M*O,e[9]=(g*d*r-u*x*r-g*n*f+t*x*f+u*n*p-t*d*p)*O,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*p+t*o*p)*O,e[11]=(u*o*r-a*d*r-u*n*c+t*d*c+a*n*f-t*o*f)*O,e[12]=L*O,e[13]=(u*x*s-g*d*s+g*n*h-t*x*h-u*n*m+t*d*m)*O,e[14]=(g*o*s-a*x*s-g*n*l+t*x*l+a*n*m-t*o*m)*O,e[15]=(a*d*s-u*o*s+u*n*l-t*d*l-a*n*h+t*o*h)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,x=a*u,m=a*d,p=o*d,b=l*c,T=l*u,M=l*d,L=n.x,F=n.y,O=n.z;return s[0]=(1-(x+p))*L,s[1]=(f+M)*L,s[2]=(g-T)*L,s[3]=0,s[4]=(f-M)*F,s[5]=(1-(h+p))*F,s[6]=(m+b)*F,s[7]=0,s[8]=(g+T)*O,s[9]=(m-b)*O,s[10]=(1-(h+x))*O,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ws.set(s[0],s[1],s[2]).length(),a=Ws.set(s[4],s[5],s[6]).length(),o=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Vn.copy(this);let c=1/r,u=1/a,d=1/o;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=d,Vn.elements[9]*=d,Vn.elements[10]*=d,t.setFromRotationMatrix(Vn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Gn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Gn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Vr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Gn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Gn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Vr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ws=new z,Vn=new Ze,yp=new z(0,0,0),Mp=new z(1,1,1),zi=new z,ka=new z,Mn=new z,tu=new Ze,nu=new Dn,an=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nu.setFromEuler(this),this.setFromQuaternion(nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sp=0,iu=new z,Xs=new Dn,pi=new Ze,Va=new z,Ur=new z,bp=new z,wp=new Dn,su=new z(1,0,0),ru=new z(0,1,0),au=new z(0,0,1),ou={type:"added"},Tp={type:"removed"},qs={type:"childadded",child:null},rc={type:"childremoved",child:null},Et=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new an,n=new Dn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new We}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(su,e)}rotateY(e){return this.rotateOnAxis(ru,e)}rotateZ(e){return this.rotateOnAxis(au,e)}translateOnAxis(e,t){return iu.copy(e).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(su,e)}translateY(e){return this.translateOnAxis(ru,e)}translateZ(e){return this.translateOnAxis(au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Va.copy(e):Va.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Ur,Va,this.up):pi.lookAt(Va,Ur,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(pi),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ou),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tp),rc.child=e,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ou),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,bp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Et.DEFAULT_UP=new z(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new z,mi=new z,ac=new z,gi=new z,Ys=new z,Zs=new z,lu=new z,oc=new z,lc=new z,cc=new z,hc=new Ke,uc=new Ke,dc=new Ke,Hi=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),mi.subVectors(n,t),ac.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(mi),l=Hn.dot(ac),c=mi.dot(mi),u=mi.dot(ac),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return hc.setScalar(0),uc.setScalar(0),dc.setScalar(0),hc.fromBufferAttribute(e,t),uc.fromBufferAttribute(e,n),dc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hc,r.x),a.addScaledVector(uc,r.y),a.addScaledVector(dc,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),mi.subVectors(e,t),Hn.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Hn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ys.subVectors(s,n),Zs.subVectors(r,n),oc.subVectors(e,n);let l=Ys.dot(oc),c=Zs.dot(oc);if(l<=0&&c<=0)return t.copy(n);lc.subVectors(e,s);let u=Ys.dot(lc),d=Zs.dot(lc);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Ys,a);cc.subVectors(e,r);let f=Ys.dot(cc),g=Zs.dot(cc);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Zs,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return lu.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(lu,o);let p=1/(m+x+h);return a=x*p,o=h*p,t.copy(n).addScaledVector(Ys,a).addScaledVector(Zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function fc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=$c(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fc(a,r,e+1/3),this.g=fc(a,r,e),this.b=fc(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=pd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return tt.workingToColorSpace(Zt.copy(this),e),Math.round($e(Zt.r*255,0,255))*65536+Math.round($e(Zt.g*255,0,255))*256+Math.round($e(Zt.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=sn){tt.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,s=Zt.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Ha);let n=Br(ki.h,Ha.h,t),s=Br(ki.s,Ha.s,t),r=Br(ki.l,Ha.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Ge;Ge.NAMES=pd;var Ep=0,bi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=us,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=so,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==io&&(n.blendSrc=this.blendSrc),this.blendDst!==so&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bn=class extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tt=new z,Ga=new je,Ap=0,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ap++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ec,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=js(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=js(t,this.array)),t}setX(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=js(t,this.array)),t}setY(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=js(t,this.array)),t}setW(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array),s=nn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ec&&(e.usage=this.usage),e}};var ms=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xr=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cp=0,Ln=new Ze,pc=new Et,Js=new z,Sn=new Mi,Nr=new Mi,Ut=new z,Ot=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kc(e)?Xr:ms)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return pc.lookAt(e),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(Sn.min,Nr.min),Sn.expandByPoint(Ut),Ut.addVectors(Sn.max,Nr.max),Sn.expandByPoint(Ut)):(Sn.expandByPoint(Nr.min),Sn.expandByPoint(Nr.max))}Sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ut));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ut.fromBufferAttribute(o,c),l&&(Js.fromBufferAttribute(e,c),Ut.add(Js)),s=Math.max(s,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let V=0;V<n.count;V++)o[V]=new z,l[V]=new z;let c=new z,u=new z,d=new z,h=new je,f=new je,g=new je,x=new z,m=new z;function p(V,S,v){c.fromBufferAttribute(n,V),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,v),h.fromBufferAttribute(r,V),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),u.sub(c),d.sub(c),f.sub(h),g.sub(h);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(D),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(D),o[V].add(x),o[S].add(x),o[v].add(x),l[V].add(m),l[S].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let V=0,S=b.length;V<S;++V){let v=b[V],D=v.start,X=v.count;for(let P=D,N=D+X;P<N;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let T=new z,M=new z,L=new z,F=new z;function O(V){L.fromBufferAttribute(s,V),F.copy(L);let S=o[V];T.copy(S),T.sub(L.multiplyScalar(L.dot(S))).normalize(),M.crossVectors(F,S);let D=M.dot(l[V])<0?-1:1;a.setXYZW(V,T.x,T.y,T.z,D)}for(let V=0,S=b.length;V<S;++V){let v=b[V],D=v.start,X=v.count;for(let P=D,N=D+X;P<N;P+=3)O(e.getX(P+0)),O(e.getX(P+1)),O(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,d=new z;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new Ct(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cu=new Ze,ls=new sr,Wa=new Si,hu=new z,Xa=new z,qa=new z,Ya=new z,mc=new z,Za=new z,uu=new z,Ja=new z,bt=class extends Et{constructor(e=new Ot,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Za.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(mc.fromBufferAttribute(d,e),a?Za.addScaledVector(mc,u):Za.addScaledVector(mc.sub(t),u))}t.add(Za)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(r),ls.copy(e.ray).recast(e.near),!(Wa.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Wa,hu)===null||ls.origin.distanceToSquared(hu)>(e.far-e.near)**2))&&(cu.copy(r).invert(),ls.copy(e.ray).applyMatrix4(cu),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,L=T;M<L;M+=3){let F=o.getX(M),O=o.getX(M+1),V=o.getX(M+2);s=$a(this,p,e,n,c,u,d,F,O,V),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);s=$a(this,a,e,n,c,u,d,b,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,L=T;M<L;M+=3){let F=M,O=M+1,V=M+2;s=$a(this,p,e,n,c,u,d,F,O,V),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=m,T=m+1,M=m+2;s=$a(this,a,e,n,c,u,d,b,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Rp(i,e,t,n,s,r,a,o){let l;if(e.side===kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===_i,o),l===null)return null;Ja.copy(o),Ja.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ja);return c<t.near||c>t.far?null:{distance:c,point:Ja.clone(),object:i}}function $a(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Xa),i.getVertexPosition(l,qa),i.getVertexPosition(c,Ya);let u=Rp(i,e,t,n,Xa,qa,Ya,uu);if(u){let d=new z;Hi.getBarycoord(uu,Xa,qa,Ya,d),s&&(u.uv=Hi.getInterpolatedAttribute(s,o,l,c,d,new je)),r&&(u.uv1=Hi.getInterpolatedAttribute(r,o,l,c,d,new je)),a&&(u.normal=Hi.getInterpolatedAttribute(a,o,l,c,d,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};Hi.getNormal(Xa,qa,Ya,h.normal),u.face=h,u.barycoord=d}return u}var Qn=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(d,2));function g(x,m,p,b,T,M,L,F,O,V,S){let v=M/O,D=L/V,X=M/2,P=L/2,N=F/2,ne=O+1,$=V+1,oe=0,J=0,ue=new z;for(let de=0;de<$;de++){let Ee=de*D-P;for(let Re=0;Re<ne;Re++){let Qe=Re*v-X;ue[x]=Qe*b,ue[m]=Ee*T,ue[p]=N,c.push(ue.x,ue.y,ue.z),ue[x]=0,ue[m]=0,ue[p]=F>0?1:-1,u.push(ue.x,ue.y,ue.z),d.push(Re/O),d.push(1-de/V),oe+=1}}for(let de=0;de<V;de++)for(let Ee=0;Ee<O;Ee++){let Re=h+Ee+ne*de,Qe=h+Ee+ne*(de+1),et=h+(Ee+1)+ne*(de+1),He=h+(Ee+1)+ne*de;l.push(Re,Qe,He),l.push(Qe,et,He),J+=6}o.addGroup(f,J,S),f+=J,h+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ws(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let n=ws(i[t]);for(let s in n)e[s]=n[s]}return e}function Ip(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var md={clone:ws,merge:Kt},Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=Ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qr=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new z,du=new je,fu=new je,Nt=class extends qr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,du,fu),t.subVectors(fu,du)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Or*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$s=-90,Ks=1,co=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt($s,Ks,e,t);s.layers=this.layers,this.add(s);let r=new Nt($s,Ks,e,t);r.layers=this.layers,this.add(r);let a=new Nt($s,Ks,e,t);a.layers=this.layers,this.add(a);let o=new Nt($s,Ks,e,t);o.layers=this.layers,this.add(o);let l=new Nt($s,Ks,e,t);l.layers=this.layers,this.add(l);let c=new Nt($s,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yr=class extends rn{constructor(e=[],t=Ms,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ho=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Yr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qn(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:wi});r.uniforms.tEquirect.value=t;let a=new bt(s,r),o=t.minFilter;return t.minFilter===Ji&&(t.minFilter=Ft),new co(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},dn=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dp={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ar=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var pu=new z,mu=new Ke,gu=new Ke,Up=new z,xu=new Ze,Ka=new z,gc=new Si,_u=new Ze,xc=new sr,Jr=class extends bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mc,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ka),this.boundingBox.expandByPoint(Ka)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Si),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ka),this.boundingSphere.expandByPoint(Ka)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gc.copy(this.boundingSphere),gc.applyMatrix4(s),e.ray.intersectsSphere(gc)!==!1&&(_u.copy(s).invert(),xc.copy(e.ray).applyMatrix4(_u),!(this.boundingBox!==null&&xc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ke,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Mc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ed?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;mu.fromBufferAttribute(s.attributes.skinIndex,e),gu.fromBufferAttribute(s.attributes.skinWeight,e),pu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=gu.getComponent(r);if(a!==0){let o=mu.getComponent(r);xu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Up.copy(pu).applyMatrix4(xu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},or=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xi=class extends rn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=fn,u=fn,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vu=new Ze,Np=new Ze,$r=class i{constructor(e=[],t=[]){this.uuid=bs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Np;vu.multiplyMatrices(o,t[r]),vu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Xi(t,e,e,on,Wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new or),this.bones.push(a),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}};var _c=new z,Fp=new z,Op=new We,jn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_c.subVectors(n,t).cross(Fp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_c),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Op.getNormalMatrix(e),s=this.coplanarPoint(_c).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new Si,Bp=new je(.5,.5),ja=new z,lr=class{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],b=r[12],T=r[13],M=r[14],L=r[15];if(s[0].setComponents(c-a,f-u,p-g,L-b).normalize(),s[1].setComponents(c+a,f+u,p+g,L+b).normalize(),s[2].setComponents(c+o,f+d,p+x,L+T).normalize(),s[3].setComponents(c-o,f-d,p-x,L-T).normalize(),n)s[4].setComponents(l,h,m,M).normalize(),s[5].setComponents(c-l,f-h,p-m,L-M).normalize();else if(s[4].setComponents(c-l,f-h,p-m,L-M).normalize(),t===Gn)s[5].setComponents(c+l,f+h,p+m,L+M).normalize();else if(t===Vr)s[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){cs.center.set(0,0,0);let t=Bp.distanceTo(e.center);return cs.radius=.7071067811865476+t,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ja.x=s.normal.x>0?e.max.x:e.min.x,ja.y=s.normal.y>0?e.max.y:e.min.y,ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var cr=class extends bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yu=new Ze,Ac=new sr,Qa=new Si,eo=new z,gs=class extends Et{constructor(e=new Ot,t=new cr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,e.ray.intersectsSphere(Qa)===!1)return;yu.copy(s).invert(),Ac.copy(e.ray).applyMatrix4(yu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,x=f;g<x;g++){let m=c.getX(g);eo.fromBufferAttribute(d,m),Mu(eo,m,l,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,x=f;g<x;g++)eo.fromBufferAttribute(d,g),Mu(eo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mu(i,e,t,n,s,r,a){let o=Ac.distanceSqToPoint(i);if(o<t){let l=new z;Ac.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Kr=class extends rn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xs=class extends rn{constructor(e,t,n=ti,s,r,a,o=fn,l=fn,c,u=er,d=1){if(u!==er&&u!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jr=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var _s=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let b=p*h-a;for(let T=0;T<c;T++){let M=T*d-r;g.push(M,-b,0),x.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let T=b+c*p,M=b+c*(p+1),L=b+1+c*(p+1),F=b+1+c*p;f.push(T,M,F),f.push(M,L,F)}this.setIndex(f),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Un=class extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var uo=class extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fo=class extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function to(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},po=class extends vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bc:r=e,o=2*t-n;break;case wc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bc:a=e,l=2*n-t;break;case wc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,b=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,T=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let L=0;L!==o;++L)r[L]=p*a[u+L]+b*a[c+L]+T*a[l+L]+M*a[d+L];return r}},mo=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},go=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=to(t,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:to(e.times,Array),values:to(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new po(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zr:t=this.InterpolantFactoryMethodDiscrete;break;case ao:t=this.InterpolantFactoryMethodLinear;break;case no:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return no}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&zp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===no,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[h+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=ao;var qi=class extends wn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=zr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};xo.prototype.ValueTypeName="color";var _o=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};_o.prototype.ValueTypeName="number";var vo=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qr=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends wn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=zr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};yo.prototype.ValueTypeName="vector";var Mo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gd=new Mo,So=class{constructor(e){this.manager=e!==void 0?e:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};So.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ea=class extends ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vc=new Ze,Su=new z,bu=new z,ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=$t,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Su.setFromMatrixPosition(e.matrixWorld),t.position.copy(Su),bu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bu),t.updateMatrixWorld(),vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cc=class extends ta{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ps*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},na=class extends ys{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Cc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},wu=new Ze,Fr=new z,yc=new z,Rc=class extends ta{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new je(4,2),this._viewportCount=6,this._viewports=[new Ke(2,1,1,1),new Ke(0,1,1,1),new Ke(3,1,1,1),new Ke(1,1,1,1),new Ke(3,0,1,1),new Ke(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fr),yc.copy(n.position),yc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(yc),n.updateMatrixWorld(),s.makeTranslation(-Fr.x,-Fr.y,-Fr.z),wu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wu,n.coordinateSystem,n.reversedDepth)}},Zi=class extends ys{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ia=class extends qr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ic=class extends ta{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hr=class extends ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Ic}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bo=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Qc="\\[\\]\\.:\\/",kp=new RegExp("["+Qc+"]","g"),eh="[^"+Qc+"]",Vp="[^"+Qc.replace("\\.","")+"]",Hp=/((?:WC+[\/:])*)/.source.replace("WC",eh),Gp=/(WCOD+)?/.source.replace("WCOD",Vp),Wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),Xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),qp=new RegExp("^"+Hp+Gp+Wp+Xp+"$"),Yp=["material","materials","bones","map"],Pc=class{constructor(e,t,n){let s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kp,"")}static parseTrackName(e){let t=qp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Pc;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uv=new Float32Array(1);function th(i,e,t,n){let s=Zp(n);switch(t){case Gc:return i*e;case oa:return i*e/s.components*s.byteLength;case Oo:return i*e/s.components*s.byteLength;case Xc:return i*e*2/s.components*s.byteLength;case Bo:return i*e*2/s.components*s.byteLength;case Wc:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case zo:return i*e*4/s.components*s.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vo:case Go:return Math.max(i,16)*Math.max(e,8)/4;case ko:case Ho:return Math.max(i,8)*Math.max(e,8)/2;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dl:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zp(i){switch(i){case $t:case zc:return{byteLength:1,components:1};case dr:case kc:case $i:return{byteLength:2,components:1};case No:case Fo:return{byteLength:2,components:4};case ti:case Uo:case Wn:return{byteLength:4,components:1};case Vc:case Hc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function kd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $p(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,im=`#ifdef USE_AOMAP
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
#endif`,sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rm=`#ifdef USE_BATCHING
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
#endif`,am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hm=`#ifdef USE_IRIDESCENCE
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
#endif`,um=`#ifdef USE_BUMPMAP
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ym=`#define PI 3.141592653589793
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
} // validated`,Mm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sm=`vec3 transformedNormal = objectNormal;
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
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Am="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bm=`#ifdef USE_GRADIENTMAP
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
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zm=`PhysicalMaterial material;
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
#endif`,Jm=`struct PhysicalMaterial {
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
}`,$m=`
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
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
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N0=`float getShadowMask() {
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
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,B0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,k0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K0=`uniform sampler2D t2D;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,sg=`#define DISTANCE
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
}`,rg=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,pg=`#define MATCAP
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
}`,mg=`#define MATCAP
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
}`,gg=`#define NORMAL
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
}`,xg=`#define NORMAL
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
}`,_g=`#define PHONG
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
}`,vg=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,Sg=`#define TOON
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
}`,bg=`#define TOON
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
}`,wg=`uniform float size;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Ag=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Kp,alphahash_pars_fragment:jp,alphamap_fragment:Qp,alphamap_pars_fragment:em,alphatest_fragment:tm,alphatest_pars_fragment:nm,aomap_fragment:im,aomap_pars_fragment:sm,batching_pars_vertex:rm,batching_vertex:am,begin_vertex:om,beginnormal_vertex:lm,bsdfs:cm,iridescence_fragment:hm,bumpmap_pars_fragment:um,clipping_planes_fragment:dm,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:pm,clipping_planes_vertex:mm,color_fragment:gm,color_pars_fragment:xm,color_pars_vertex:_m,color_vertex:vm,common:ym,cube_uv_reflection_fragment:Mm,defaultnormal_vertex:Sm,displacementmap_pars_vertex:bm,displacementmap_vertex:wm,emissivemap_fragment:Tm,emissivemap_pars_fragment:Em,colorspace_fragment:Am,colorspace_pars_fragment:Cm,envmap_fragment:Rm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Pm,envmap_pars_vertex:Lm,envmap_physical_pars_fragment:Gm,envmap_vertex:Dm,fog_vertex:Um,fog_pars_vertex:Nm,fog_fragment:Fm,fog_pars_fragment:Om,gradientmap_pars_fragment:Bm,lightmap_pars_fragment:zm,lights_lambert_fragment:km,lights_lambert_pars_fragment:Vm,lights_pars_begin:Hm,lights_toon_fragment:Wm,lights_toon_pars_fragment:Xm,lights_phong_fragment:qm,lights_phong_pars_fragment:Ym,lights_physical_fragment:Zm,lights_physical_pars_fragment:Jm,lights_fragment_begin:$m,lights_fragment_maps:Km,lights_fragment_end:jm,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:e0,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:n0,map_fragment:i0,map_pars_fragment:s0,map_particle_fragment:r0,map_particle_pars_fragment:a0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:l0,morphinstance_vertex:c0,morphcolor_vertex:h0,morphnormal_vertex:u0,morphtarget_pars_vertex:d0,morphtarget_vertex:f0,normal_fragment_begin:p0,normal_fragment_maps:m0,normal_pars_fragment:g0,normal_pars_vertex:x0,normal_vertex:_0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:M0,clearcoat_pars_fragment:S0,iridescence_pars_fragment:b0,opaque_fragment:w0,packing:T0,premultiplied_alpha_fragment:E0,project_vertex:A0,dithering_fragment:C0,dithering_pars_fragment:R0,roughnessmap_fragment:I0,roughnessmap_pars_fragment:P0,shadowmap_pars_fragment:L0,shadowmap_pars_vertex:D0,shadowmap_vertex:U0,shadowmask_pars_fragment:N0,skinbase_vertex:F0,skinning_pars_vertex:O0,skinning_vertex:B0,skinnormal_vertex:z0,specularmap_fragment:k0,specularmap_pars_fragment:V0,tonemapping_fragment:H0,tonemapping_pars_fragment:G0,transmission_fragment:W0,transmission_pars_fragment:X0,uv_pars_fragment:q0,uv_pars_vertex:Y0,uv_vertex:Z0,worldpos_vertex:J0,background_vert:$0,background_frag:K0,backgroundCube_vert:j0,backgroundCube_frag:Q0,cube_vert:eg,cube_frag:tg,depth_vert:ng,depth_frag:ig,distanceRGBA_vert:sg,distanceRGBA_frag:rg,equirect_vert:ag,equirect_frag:og,linedashed_vert:lg,linedashed_frag:cg,meshbasic_vert:hg,meshbasic_frag:ug,meshlambert_vert:dg,meshlambert_frag:fg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:xg,meshphong_vert:_g,meshphong_frag:vg,meshphysical_vert:yg,meshphysical_frag:Mg,meshtoon_vert:Sg,meshtoon_frag:bg,points_vert:wg,points_frag:Tg,shadow_vert:Eg,shadow_frag:Ag,sprite_vert:Cg,sprite_frag:Rg},ve={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},ni={basic:{uniforms:Kt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Kt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Kt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Kt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Kt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Kt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Kt([ve.points,ve.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Kt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Kt([ve.common,ve.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Kt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Kt([ve.sprite,ve.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Kt([ve.common,ve.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Kt([ve.lights,ve.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};ni.physical={uniforms:Kt([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var pl={r:0,b:0,g:0},Ts=new an,Ig=new Ze;function Pg(i,e,t,n,s,r,a){let o=new Ge(0),l=r===!0?0:1,c,u,d=null,h=0,f=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?t:e).get(M)),M}function x(T){let M=!1,L=g(T);L===null?p(o,l):L&&L.isColor&&(p(L,1),M=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,a):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,M){let L=g(M);L&&(L.isCubeTexture||L.mapping===ra)?(u===void 0&&(u=new bt(new Qn(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:ws(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(F,O,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ts.copy(M.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),u.material.uniforms.envMap.value=L,u.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(Ts)),u.material.toneMapped=tt.getTransfer(L.colorSpace)!==ot,(d!==L||h!==L.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=L,h=L.version,f=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new bt(new _s(2,2),new Jt({name:"BackgroundMaterial",uniforms:ws(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=tt.getTransfer(L.colorSpace)!==ot,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(d!==L||h!==L.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=L,h=L.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,M){T.getRGB(pl,jc(i)),n.buffers.color.setClear(pl.r,pl.g,pl.b,M,a)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(o,l)},render:x,addToRenderList:m,dispose:b}}function Lg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(v,D,X,P,N){let ne=!1,$=d(P,X,D);r!==$&&(r=$,c(r.object)),ne=f(v,P,X,N),ne&&g(v,P,X,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,M(v,D,X,P),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function d(v,D,X){let P=X.wireframe===!0,N=n[v.id];N===void 0&&(N={},n[v.id]=N);let ne=N[D.id];ne===void 0&&(ne={},N[D.id]=ne);let $=ne[P];return $===void 0&&($=h(l()),ne[P]=$),$}function h(v){let D=[],X=[],P=[];for(let N=0;N<t;N++)D[N]=0,X[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:X,attributeDivisors:P,object:v,attributes:{},index:null}}function f(v,D,X,P){let N=r.attributes,ne=D.attributes,$=0,oe=X.getAttributes();for(let J in oe)if(oe[J].location>=0){let de=N[J],Ee=ne[J];if(Ee===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(Ee=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(Ee=v.instanceColor)),de===void 0||de.attribute!==Ee||Ee&&de.data!==Ee.data)return!0;$++}return r.attributesNum!==$||r.index!==P}function g(v,D,X,P){let N={},ne=D.attributes,$=0,oe=X.getAttributes();for(let J in oe)if(oe[J].location>=0){let de=ne[J];de===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(de=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(de=v.instanceColor));let Ee={};Ee.attribute=de,de&&de.data&&(Ee.data=de.data),N[J]=Ee,$++}r.attributes=N,r.attributesNum=$,r.index=P}function x(){let v=r.newAttributes;for(let D=0,X=v.length;D<X;D++)v[D]=0}function m(v){p(v,0)}function p(v,D){let X=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;X[v]=1,P[v]===0&&(i.enableVertexAttribArray(v),P[v]=1),N[v]!==D&&(i.vertexAttribDivisor(v,D),N[v]=D)}function b(){let v=r.newAttributes,D=r.enabledAttributes;for(let X=0,P=D.length;X<P;X++)D[X]!==v[X]&&(i.disableVertexAttribArray(X),D[X]=0)}function T(v,D,X,P,N,ne,$){$===!0?i.vertexAttribIPointer(v,D,X,N,ne):i.vertexAttribPointer(v,D,X,P,N,ne)}function M(v,D,X,P){x();let N=P.attributes,ne=X.getAttributes(),$=D.defaultAttributeValues;for(let oe in ne){let J=ne[oe];if(J.location>=0){let ue=N[oe];if(ue===void 0&&(oe==="instanceMatrix"&&v.instanceMatrix&&(ue=v.instanceMatrix),oe==="instanceColor"&&v.instanceColor&&(ue=v.instanceColor)),ue!==void 0){let de=ue.normalized,Ee=ue.itemSize,Re=e.get(ue);if(Re===void 0)continue;let Qe=Re.buffer,et=Re.type,He=Re.bytesPerElement,te=et===i.INT||et===i.UNSIGNED_INT||ue.gpuType===Uo;if(ue.isInterleavedBufferAttribute){let re=ue.data,we=re.stride,Ie=ue.offset;if(re.isInstancedInterleavedBuffer){for(let Ce=0;Ce<J.locationSize;Ce++)p(J.location+Ce,re.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ce=0;Ce<J.locationSize;Ce++)m(J.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let Ce=0;Ce<J.locationSize;Ce++)T(J.location+Ce,Ee/J.locationSize,et,de,we*He,(Ie+Ee/J.locationSize*Ce)*He,te)}else{if(ue.isInstancedBufferAttribute){for(let re=0;re<J.locationSize;re++)p(J.location+re,ue.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let re=0;re<J.locationSize;re++)m(J.location+re);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let re=0;re<J.locationSize;re++)T(J.location+re,Ee/J.locationSize,et,de,Ee*He,Ee/J.locationSize*re*He,te)}}else if($!==void 0){let de=$[oe];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(J.location,de);break;case 3:i.vertexAttrib3fv(J.location,de);break;case 4:i.vertexAttrib4fv(J.location,de);break;default:i.vertexAttrib1fv(J.location,de)}}}}b()}function L(){V();for(let v in n){let D=n[v];for(let X in D){let P=D[X];for(let N in P)u(P[N].object),delete P[N];delete D[X]}delete n[v]}}function F(v){if(n[v.id]===void 0)return;let D=n[v.id];for(let X in D){let P=D[X];for(let N in P)u(P[N].object),delete P[N];delete D[X]}delete n[v.id]}function O(v){for(let D in n){let X=n[D];if(X[v.id]===void 0)continue;let P=X[v.id];for(let N in P)u(P[N].object),delete P[N];delete X[v.id]}}function V(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:V,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:F,releaseStatesOfProgram:O,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Dg(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,n,1)}function l(c,u,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*h[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ug(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let O=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(O){return!(O!==on&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(O){let V=O===$i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==$t&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Wn&&!V)}function l(O){if(O==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,F=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:L,maxSamples:F}}function Ng(i){let e=this,t=null,n=0,s=!1,r=!1,a=new jn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let b=r?0:n,T=b*4,M=p.clippingState||null;l.value=M,M=u(g,h,T,f);for(let L=0;L!==T;++L)M[L]=t[L];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,M=f;T!==x;++T,M+=4)a.copy(d[T]).applyMatrix4(b,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Fg(i){let e=new WeakMap;function t(a,o){return o===Po?a.mapping=Ms:o===Lo&&(a.mapping=Ss),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Po||o===Lo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ho(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var gr=4,xd=[.125,.215,.35,.446,.526,.582],Cs=20,nh=new ia,_d=new Ge,ih=null,sh=0,rh=0,ah=!1,As=(1+Math.sqrt(5))/2,mr=1/As,vd=[new z(-As,mr,0),new z(As,mr,0),new z(-mr,0,As),new z(mr,0,As),new z(0,As,-mr),new z(0,As,mr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Og=new z,xl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Og}=r;ih=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ih,sh,rh),this._renderer.xr.enabled=ah,e.scissorTest=!1,ml(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ms||e.mapping===Ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ih=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ft,minFilter:Ft,generateMipmaps:!1,type:$i,format:on,colorSpace:fs,depthBuffer:!1},s=yd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bg(r)),this._blurMaterial=zg(r,e,t)}return s}_compileMaterial(e){let t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,nh)}_sceneToCubeUV(e,t,n,s,r){let l=new Nt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(_d),d.toneMapping=Ti,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new bn({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),m=new bt(new Qn,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(_d),p=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[T],r.y,r.z)):M===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[T]));let L=this._cubeSize;ml(s,M*L,T>2?L:0,L,L),d.setRenderTarget(s),p&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ms||e.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Md());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new bt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ml(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,nh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=vd[(s-r-1)%vd.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new bt(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Cs-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Cs;m>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Cs}`);let p=[],b=0;for(let O=0;O<Cs;++O){let V=O/x,S=Math.exp(-V*V/2);p.push(S),O===0?b+=S:O<m&&(b+=2*S)}for(let O=0;O<p.length;O++)p[O]=p[O]/b;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:T}=this;h.dTheta.value=g,h.mipInt.value=T-n;let M=this._sizeLods[s],L=3*M*(s>T-gr?s-T+gr:0),F=4*(this._cubeSize-M);ml(t,L,F,3*M,2*M),l.setRenderTarget(t),l.render(d,nh)}};function Bg(i){let e=[],t=[],n=[],s=i,r=i-gr+1+xd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-gr?l=xd[a-i+gr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*f),T=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let F=0;F<f;F++){let O=F%3*2/3-1,V=F>2?0:-1,S=[O,V,0,O+2/3,V,0,O+2/3,V+1,0,O,V,0,O+2/3,V+1,0,O,V+1,0];b.set(S,x*g*F),T.set(h,m*g*F);let v=[F,F,F,F,F,F];M.set(v,p*g*F)}let L=new Ot;L.setAttribute("position",new Ct(b,x)),L.setAttribute("uv",new Ct(T,m)),L.setAttribute("faceIndex",new Ct(M,p)),e.push(L),s>gr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yd(i,e,t){let n=new pn(i,e,t);return n.texture.mapping=ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ml(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function zg(i,e,t){let n=new Float32Array(Cs),s=new z(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gh(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Md(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gh(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Sd(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function gh(){return`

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
	`}function kg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Po||l===Lo,u=l===Ms||l===Ss;if(c||u){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new xl(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new xl(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Vg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Hg(i,e,t,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let f in h)e.update(h[f],i.ARRAY_BUFFER)}function c(d){let h=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let T=0,M=b.length;T<M;T+=3){let L=b[T+0],F=b[T+1],O=b[T+2];h.push(L,F,F,O,O,L)}}else if(g!==void 0){let b=g.array;x=g.version;for(let T=0,M=b.length/3-1;T<M;T+=3){let L=T+0,F=T+1,O=T+2;h.push(L,F,F,O,O,L)}}else return;let m=new(Kc(h)?Xr:ms)(h,1);m.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Gg(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*a,g),t.update(f,n,g))}function u(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(h,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*x[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Wg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Xg(i,e,t){let n=new WeakMap,s=new Ke;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let S=function(){O.dispose(),n.delete(o),o.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let M=o.attributes.position.count*T,L=1;M>e.maxTextureSize&&(L=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let F=new Float32Array(M*L*4*d),O=new Gr(F,M,L,d);O.type=Wn,O.needsUpdate=!0;let V=T*4;for(let v=0;v<d;v++){let D=m[v],X=p[v],P=b[v],N=M*L*4*v;for(let ne=0;ne<D.count;ne++){let $=ne*V;f===!0&&(s.fromBufferAttribute(D,ne),F[N+$+0]=s.x,F[N+$+1]=s.y,F[N+$+2]=s.z,F[N+$+3]=0),g===!0&&(s.fromBufferAttribute(X,ne),F[N+$+4]=s.x,F[N+$+5]=s.y,F[N+$+6]=s.z,F[N+$+7]=0),x===!0&&(s.fromBufferAttribute(P,ne),F[N+$+8]=s.x,F[N+$+9]=s.y,F[N+$+10]=s.z,F[N+$+11]=P.itemSize===4?s.w:1)}}h={count:d,texture:O,size:new je(M,L)},n.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function qg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Vd=new rn,bd=new xs(1,1),Hd=new Gr,Gd=new ir,Wd=new Yr,wd=[],Td=[],Ed=new Float32Array(16),Ad=new Float32Array(9),Cd=new Float32Array(4);function _r(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wd[s];if(r===void 0&&(r=new Float32Array(s),wd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vl(i,e){let t=Td[e];t===void 0&&(t=new Int32Array(e),Td[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function Kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;Cd.set(n),i.uniformMatrix2fv(this.addr,!1,Cd),It(t,n)}}function jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;Ad.set(n),i.uniformMatrix3fv(this.addr,!1,Ad),It(t,n)}}function Qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),It(t,n)}}function ex(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function sx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function lx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bd.compareFunction=Yc,r=bd):r=Vd,t.setTexture2D(e||r,s)}function cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gd,s)}function hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Wd,s)}function ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hd,s)}function dx(i){switch(i){case 5126:return Yg;case 35664:return Zg;case 35665:return Jg;case 35666:return $g;case 35674:return Kg;case 35675:return jg;case 35676:return Qg;case 5124:case 35670:return ex;case 35667:case 35671:return tx;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ax;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}function fx(i,e){i.uniform1fv(this.addr,e)}function px(i,e){let t=_r(e,this.size,2);i.uniform2fv(this.addr,t)}function mx(i,e){let t=_r(e,this.size,3);i.uniform3fv(this.addr,t)}function gx(i,e){let t=_r(e,this.size,4);i.uniform4fv(this.addr,t)}function xx(i,e){let t=_r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _x(i,e){let t=_r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vx(i,e){let t=_r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yx(i,e){i.uniform1iv(this.addr,e)}function Mx(i,e){i.uniform2iv(this.addr,e)}function Sx(i,e){i.uniform3iv(this.addr,e)}function bx(i,e){i.uniform4iv(this.addr,e)}function wx(i,e){i.uniform1uiv(this.addr,e)}function Tx(i,e){i.uniform2uiv(this.addr,e)}function Ex(i,e){i.uniform3uiv(this.addr,e)}function Ax(i,e){i.uniform4uiv(this.addr,e)}function Cx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Vd,r[a])}function Rx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Gd,r[a])}function Ix(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Wd,r[a])}function Px(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hd,r[a])}function Lx(i){switch(i){case 5126:return fx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return _x;case 35676:return vx;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return Sx;case 35669:case 35673:return bx;case 5125:return wx;case 36294:return Tx;case 36295:return Ex;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Px}}var lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dx(t.type)}},ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lx(t.type)}},hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},oh=/(\w+)(\])?(\[|\.)?/g;function Rd(i,e){i.seq.push(e),i.map[e.id]=e}function Dx(i,e,t){let n=i.name,s=n.length;for(oh.lastIndex=0;;){let r=oh.exec(n),a=oh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rd(t,c===void 0?new lh(o,i,e):new ch(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new hh(o),Rd(t,d)),t=d}}}var xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Dx(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Id(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ux=37297,Nx=0;function Fx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Pd=new We;function Ox(i){tt._getMatrix(Pd,tt.workingColorSpace,i);let e=`mat3( ${Pd.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case kr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ld(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Fx(i.getShaderSource(e),o)}else return r}function Bx(i,e){let t=Ox(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function zx(i,e){let t;switch(e){case Yu:t="Linear";break;case Zu:t="Reinhard";break;case Ju:t="Cineon";break;case $u:t="ACESFilmic";break;case ju:t="AgX";break;case Qu:t="Neutral";break;case Ku:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gl=new z;function kx(){tt.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),e=gl.y.toFixed(4),t=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function Hx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function da(i){return i!==""}function Dd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ud(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(i){return i.replace(Wx,qx)}var Xx=new Map;function qx(i,e){let t=Ye[e];if(t===void 0){let n=Xx.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return uh(t)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(Yx,Zx)}function Zx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Jx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===wo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function $x(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case Ss:e="ENVMAP_TYPE_CUBE";break;case ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Kx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ss&&(e="ENVMAP_MODE_REFRACTION"),e}function jx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fc:e="ENVMAP_BLENDING_MULTIPLY";break;case Xu:e="ENVMAP_BLENDING_MIX";break;case qu:e="ENVMAP_BLENDING_ADD";break}return e}function Qx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function e_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Jx(t),c=$x(t),u=Kx(t),d=jx(t),h=Qx(t),f=Vx(t),g=Hx(r),x=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(da).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(da).join(`
`),p.length>0&&(p+=`
`)):(m=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),p=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Ti?zx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Bx("linearToOutputTexel",t.outputColorSpace),kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),a=uh(a),a=Dd(a,t),a=Ud(a,t),o=uh(o),o=Dd(o,t),o=Ud(o,t),a=Nd(a),o=Nd(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=b+m+a,M=b+p+o,L=Id(s,s.VERTEX_SHADER,T),F=Id(s,s.FRAGMENT_SHADER,M);s.attachShader(x,L),s.attachShader(x,F),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function O(D){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(L)||"",N=s.getShaderInfoLog(F)||"",ne=X.trim(),$=P.trim(),oe=N.trim(),J=!0,ue=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,L,F);else{let de=Ld(s,L,"vertex"),Ee=Ld(s,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+ne+`
`+de+`
`+Ee)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):($===""||oe==="")&&(ue=!1);ue&&(D.diagnostics={runnable:J,programLog:ne,vertexShader:{log:$,prefix:m},fragmentShader:{log:oe,prefix:p}})}s.deleteShader(L),s.deleteShader(F),V=new xr(s,x),S=Gx(s,x)}let V;this.getUniforms=function(){return V===void 0&&O(this),V};let S;this.getAttributes=function(){return S===void 0&&O(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Ux)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=F,this}var t_=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fh(e),t.set(e,n)),n}},fh=class{constructor(e){this.id=t_++,this.code=e,this.usedTimes=0}};function n_(i,e,t,n,s,r,a){let o=new Wr,l=new dh,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,D,X,P){let N=X.fog,ne=P.geometry,$=S.isMeshStandardMaterial?X.environment:null,oe=(S.isMeshStandardMaterial?t:e).get(S.envMap||$),J=oe&&oe.mapping===ra?oe.image.height:null,ue=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let de=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Ee=de!==void 0?de.length:0,Re=0;ne.morphAttributes.position!==void 0&&(Re=1),ne.morphAttributes.normal!==void 0&&(Re=2),ne.morphAttributes.color!==void 0&&(Re=3);let Qe,et,He,te;if(ue){let nt=ni[ue];Qe=nt.vertexShader,et=nt.fragmentShader}else Qe=S.vertexShader,et=S.fragmentShader,l.update(S),He=l.getVertexShaderID(S),te=l.getFragmentShaderID(S);let re=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Ie=P.isInstancedMesh===!0,Ce=P.isBatchedMesh===!0,ze=!!S.map,ht=!!S.matcap,U=!!oe,ge=!!S.aoMap,_e=!!S.lightMap,pe=!!S.bumpMap,Se=!!S.normalMap,Oe=!!S.displacementMap,ye=!!S.emissiveMap,xe=!!S.metalnessMap,Le=!!S.roughnessMap,lt=S.anisotropy>0,A=S.clearcoat>0,_=S.dispersion>0,q=S.iridescence>0,E=S.sheen>0,I=S.transmission>0,w=lt&&!!S.anisotropyMap,C=A&&!!S.clearcoatMap,B=A&&!!S.clearcoatNormalMap,ee=A&&!!S.clearcoatRoughnessMap,Z=q&&!!S.iridescenceMap,k=q&&!!S.iridescenceThicknessMap,ie=E&&!!S.sheenColorMap,he=E&&!!S.sheenRoughnessMap,G=!!S.specularMap,Y=!!S.specularColorMap,le=!!S.specularIntensityMap,R=I&&!!S.transmissionMap,se=I&&!!S.thicknessMap,ce=!!S.gradientMap,me=!!S.alphaMap,ae=S.alphaTest>0,Q=!!S.alphaHash,be=!!S.extensions,De=Ti;S.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(De=i.toneMapping);let rt={shaderID:ue,shaderType:S.type,shaderName:S.name,vertexShader:Qe,fragmentShader:et,defines:S.defines,customVertexShaderID:He,customFragmentShaderID:te,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ce,batchingColor:Ce&&P._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&P.instanceColor!==null,instancingMorph:Ie&&P.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:fs,alphaToCoverage:!!S.alphaToCoverage,map:ze,matcap:ht,envMap:U,envMapMode:U&&oe.mapping,envMapCubeUVHeight:J,aoMap:ge,lightMap:_e,bumpMap:pe,normalMap:Se,displacementMap:h&&Oe,emissiveMap:ye,normalMapObjectSpace:Se&&S.normalMapType===sd,normalMapTangentSpace:Se&&S.normalMapType===qc,metalnessMap:xe,roughnessMap:Le,anisotropy:lt,anisotropyMap:w,clearcoat:A,clearcoatMap:C,clearcoatNormalMap:B,clearcoatRoughnessMap:ee,dispersion:_,iridescence:q,iridescenceMap:Z,iridescenceThicknessMap:k,sheen:E,sheenColorMap:ie,sheenRoughnessMap:he,specularMap:G,specularColorMap:Y,specularIntensityMap:le,transmission:I,transmissionMap:R,thicknessMap:se,gradientMap:ce,opaque:S.transparent===!1&&S.blending===us&&S.alphaToCoverage===!1,alphaMap:me,alphaTest:ae,alphaHash:Q,combine:S.combine,mapUv:ze&&x(S.map.channel),aoMapUv:ge&&x(S.aoMap.channel),lightMapUv:_e&&x(S.lightMap.channel),bumpMapUv:pe&&x(S.bumpMap.channel),normalMapUv:Se&&x(S.normalMap.channel),displacementMapUv:Oe&&x(S.displacementMap.channel),emissiveMapUv:ye&&x(S.emissiveMap.channel),metalnessMapUv:xe&&x(S.metalnessMap.channel),roughnessMapUv:Le&&x(S.roughnessMap.channel),anisotropyMapUv:w&&x(S.anisotropyMap.channel),clearcoatMapUv:C&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:B&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:k&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:he&&x(S.sheenRoughnessMap.channel),specularMapUv:G&&x(S.specularMap.channel),specularColorMapUv:Y&&x(S.specularColorMap.channel),specularIntensityMapUv:le&&x(S.specularIntensityMap.channel),transmissionMapUv:R&&x(S.transmissionMap.channel),thicknessMapUv:se&&x(S.thicknessMap.channel),alphaMapUv:me&&x(S.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(Se||lt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!ne.attributes.uv&&(ze||me),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:P.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Re,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:ze&&S.map.isVideoTexture===!0&&tt.getTransfer(S.map.colorSpace)===ot,decodeVideoTextureEmissive:ye&&S.emissiveMap.isVideoTexture===!0&&tt.getTransfer(S.emissiveMap.colorSpace)===ot,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Vt,flipSided:S.side===kt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:be&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&S.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt}function p(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)v.push(D),v.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(b(v,S),T(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function b(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function T(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){let v=g[S.type],D;if(v){let X=ni[v];D=md.clone(X.uniforms)}else D=S.uniforms;return D}function L(S,v){let D;for(let X=0,P=u.length;X<P;X++){let N=u[X];if(N.cacheKey===v){D=N,++D.usedTimes;break}}return D===void 0&&(D=new e_(i,v,S,r),u.push(D)),D}function F(S){if(--S.usedTimes===0){let v=u.indexOf(S);u[v]=u[u.length-1],u.pop(),S.destroy()}}function O(S){l.remove(S)}function V(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:L,releaseProgram:F,releaseShaderCache:O,programs:u,dispose:V}}function i_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function s_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Od(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,h,f,g,x,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),e++,p}function o(d,h,f,g,x,m){let p=a(d,h,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,h,f,g,x,m){let p=a(d,h,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,h){t.length>1&&t.sort(d||s_),n.length>1&&n.sort(h||Od),s.length>1&&s.sort(h||Od)}function u(){for(let d=e,h=i.length;d<h;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function r_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Bd,i.set(n,[a])):s>=r.length?(a=new Bd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function a_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ge};break;case"SpotLight":t={position:new z,direction:new z,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function o_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var l_=0;function c_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function h_(i){let e=new a_,t=o_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new Ze,a=new Ze;function o(c){let u=0,d=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,b=0,T=0,M=0,L=0,F=0,O=0;c.sort(c_);for(let S=0,v=c.length;S<v;S++){let D=c[S],X=D.color,P=D.intensity,N=D.distance,ne=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=X.r*P,d+=X.g*P,h+=X.b*P;else if(D.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(D.sh.coefficients[$],P);O++}else if(D.isDirectionalLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let oe=D.shadow,J=t.get(D);J.shadowIntensity=oe.intensity,J.shadowBias=oe.bias,J.shadowNormalBias=oe.normalBias,J.shadowRadius=oe.radius,J.shadowMapSize=oe.mapSize,n.directionalShadow[f]=J,n.directionalShadowMap[f]=ne,n.directionalShadowMatrix[f]=D.shadow.matrix,b++}n.directional[f]=$,f++}else if(D.isSpotLight){let $=e.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(X).multiplyScalar(P),$.distance=N,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,n.spot[x]=$;let oe=D.shadow;if(D.map&&(n.spotLightMap[L]=D.map,L++,oe.updateMatrices(D),D.castShadow&&F++),n.spotLightMatrix[x]=oe.matrix,D.castShadow){let J=t.get(D);J.shadowIntensity=oe.intensity,J.shadowBias=oe.bias,J.shadowNormalBias=oe.normalBias,J.shadowRadius=oe.radius,J.shadowMapSize=oe.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=ne,M++}x++}else if(D.isRectAreaLight){let $=e.get(D);$.color.copy(X).multiplyScalar(P),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=$,m++}else if(D.isPointLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){let oe=D.shadow,J=t.get(D);J.shadowIntensity=oe.intensity,J.shadowBias=oe.bias,J.shadowNormalBias=oe.normalBias,J.shadowRadius=oe.radius,J.shadowMapSize=oe.mapSize,J.shadowCameraNear=oe.camera.near,J.shadowCameraFar=oe.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=ne,n.pointShadowMatrix[g]=D.shadow.matrix,T++}n.point[g]=$,g++}else if(D.isHemisphereLight){let $=e.get(D);$.skyColor.copy(D.color).multiplyScalar(P),$.groundColor.copy(D.groundColor).multiplyScalar(P),n.hemi[p]=$,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let V=n.hash;(V.directionalLength!==f||V.pointLength!==g||V.spotLength!==x||V.rectAreaLength!==m||V.hemiLength!==p||V.numDirectionalShadows!==b||V.numPointShadows!==T||V.numSpotShadows!==M||V.numSpotMaps!==L||V.numLightProbes!==O)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=M+L-F,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=O,V.directionalLength=f,V.pointLength=g,V.spotLength=x,V.rectAreaLength=m,V.hemiLength=p,V.numDirectionalShadows=b,V.numPointShadows=T,V.numSpotShadows=M,V.numSpotMaps=L,V.numLightProbes=O,n.version=l_++)}function l(c,u){let d=0,h=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let T=c[p];if(T.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(T.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(T.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){let M=n.point[h];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),h++}else if(T.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function zd(i){let e=new h_(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function u_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new zd(i),e.set(s,[o])):r>=a.length?(o=new zd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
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
}`;function p_(i,e,t){let n=new lr,s=new je,r=new je,a=new Ke,o=new uo({depthPacking:id}),l=new fo,c={},u=t.maxTextureSize,d={[_i]:kt,[kt]:_i,[Vt]:Vt},h=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:d_,fragmentShader:f_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new bt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dc;let p=this.type;this.render=function(F,O,V){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||F.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),X=i.state;X.setBlending(wi),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let P=p!==ei&&this.type===ei,N=p===ei&&this.type!==ei;for(let ne=0,$=F.length;ne<$;ne++){let oe=F[ne],J=oe.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ue=J.getFrameExtents();if(s.multiply(ue),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ue.x),s.x=r.x*ue.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ue.y),s.y=r.y*ue.y,J.mapSize.y=r.y)),J.map===null||P===!0||N===!0){let Ee=this.type!==ei?{minFilter:fn,magFilter:fn}:{};J.map!==null&&J.map.dispose(),J.map=new pn(s.x,s.y,Ee),J.map.texture.name=oe.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let de=J.getViewportCount();for(let Ee=0;Ee<de;Ee++){let Re=J.getViewport(Ee);a.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),X.viewport(a),J.updateMatrices(oe,Ee),n=J.getFrustum(),M(O,V,J.camera,oe,this.type)}J.isPointLightShadow!==!0&&this.type===ei&&b(J,V),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,D)};function b(F,O){let V=e.update(x);h.defines.VSM_SAMPLES!==F.blurSamples&&(h.defines.VSM_SAMPLES=F.blurSamples,f.defines.VSM_SAMPLES=F.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new pn(s.x,s.y)),h.uniforms.shadow_pass.value=F.map.texture,h.uniforms.resolution.value=F.mapSize,h.uniforms.radius.value=F.radius,i.setRenderTarget(F.mapPass),i.clear(),i.renderBufferDirect(O,null,V,h,x,null),f.uniforms.shadow_pass.value=F.mapPass.texture,f.uniforms.resolution.value=F.mapSize,f.uniforms.radius.value=F.radius,i.setRenderTarget(F.map),i.clear(),i.renderBufferDirect(O,null,V,f,x,null)}function T(F,O,V,S){let v=null,D=V.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(D!==void 0)v=D;else if(v=V.isPointLight===!0?l:o,i.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){let X=v.uuid,P=O.uuid,N=c[X];N===void 0&&(N={},c[X]=N);let ne=N[P];ne===void 0&&(ne=v.clone(),N[P]=ne,O.addEventListener("dispose",L)),v=ne}if(v.visible=O.visible,v.wireframe=O.wireframe,S===ei?v.side=O.shadowSide!==null?O.shadowSide:O.side:v.side=O.shadowSide!==null?O.shadowSide:d[O.side],v.alphaMap=O.alphaMap,v.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,v.map=O.map,v.clipShadows=O.clipShadows,v.clippingPlanes=O.clippingPlanes,v.clipIntersection=O.clipIntersection,v.displacementMap=O.displacementMap,v.displacementScale=O.displacementScale,v.displacementBias=O.displacementBias,v.wireframeLinewidth=O.wireframeLinewidth,v.linewidth=O.linewidth,V.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let X=i.properties.get(v);X.light=V}return v}function M(F,O,V,S,v){if(F.visible===!1)return;if(F.layers.test(O.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&v===ei)&&(!F.frustumCulled||n.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,F.matrixWorld);let P=e.update(F),N=F.material;if(Array.isArray(N)){let ne=P.groups;for(let $=0,oe=ne.length;$<oe;$++){let J=ne[$],ue=N[J.materialIndex];if(ue&&ue.visible){let de=T(F,ue,S,v);F.onBeforeShadow(i,F,O,V,P,de,J),i.renderBufferDirect(V,null,P,de,F,J),F.onAfterShadow(i,F,O,V,P,de,J)}}}else if(N.visible){let ne=T(F,N,S,v);F.onBeforeShadow(i,F,O,V,P,ne,null),i.renderBufferDirect(V,null,P,ne,F,null),F.onAfterShadow(i,F,O,V,P,ne,null)}}let X=F.children;for(let P=0,N=X.length;P<N;P++)M(X[P],O,V,S,v)}function L(F){F.target.removeEventListener("dispose",L);for(let V in c){let S=c[V],v=F.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var m_={[To]:ur,[Eo]:Ro,[Ao]:Io,[ds]:Co,[ur]:To,[Ro]:Eo,[Io]:Ao,[Co]:ds};function g_(i,e){function t(){let R=!1,se=new Ke,ce=null,me=new Ke(0,0,0,0);return{setMask:function(ae){ce!==ae&&!R&&(i.colorMask(ae,ae,ae,ae),ce=ae)},setLocked:function(ae){R=ae},setClear:function(ae,Q,be,De,rt){rt===!0&&(ae*=De,Q*=De,be*=De),se.set(ae,Q,be,De),me.equals(se)===!1&&(i.clearColor(ae,Q,be,De),me.copy(se))},reset:function(){R=!1,ce=null,me.set(-1,0,0,0)}}}function n(){let R=!1,se=!1,ce=null,me=null,ae=null;return{setReversed:function(Q){if(se!==Q){let be=e.get("EXT_clip_control");Q?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),se=Q;let De=ae;ae=null,this.setClear(De)}},getReversed:function(){return se},setTest:function(Q){Q?re(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(Q){ce!==Q&&!R&&(i.depthMask(Q),ce=Q)},setFunc:function(Q){if(se&&(Q=m_[Q]),me!==Q){switch(Q){case To:i.depthFunc(i.NEVER);break;case ur:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=Q}},setLocked:function(Q){R=Q},setClear:function(Q){ae!==Q&&(se&&(Q=1-Q),i.clearDepth(Q),ae=Q)},reset:function(){R=!1,ce=null,me=null,ae=null,se=!1}}}function s(){let R=!1,se=null,ce=null,me=null,ae=null,Q=null,be=null,De=null,rt=null;return{setTest:function(nt){R||(nt?re(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(nt){se!==nt&&!R&&(i.stencilMask(nt),se=nt)},setFunc:function(nt,ui,Kn){(ce!==nt||me!==ui||ae!==Kn)&&(i.stencilFunc(nt,ui,Kn),ce=nt,me=ui,ae=Kn)},setOp:function(nt,ui,Kn){(Q!==nt||be!==ui||De!==Kn)&&(i.stencilOp(nt,ui,Kn),Q=nt,be=ui,De=Kn)},setLocked:function(nt){R=nt},setClear:function(nt){rt!==nt&&(i.clearStencil(nt),rt=nt)},reset:function(){R=!1,se=null,ce=null,me=null,ae=null,Q=null,be=null,De=null,rt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,T=null,M=null,L=null,F=null,O=new Ge(0,0,0),V=0,S=!1,v=null,D=null,X=null,P=null,N=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,oe=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(J)[1]),$=oe>=1):J.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),$=oe>=2);let ue=null,de={},Ee=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),Qe=new Ke().fromArray(Ee),et=new Ke().fromArray(Re);function He(R,se,ce,me){let ae=new Uint8Array(4),Q=i.createTexture();i.bindTexture(R,Q),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<ce;be++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(se+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return Q}let te={};te[i.TEXTURE_2D]=He(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=He(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=He(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=He(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(ds),pe(!1),Se(Lc),re(i.CULL_FACE),ge(wi);function re(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}function we(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}function Ie(R,se){return d[R]!==se?(i.bindFramebuffer(R,se),d[R]=se,R===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=se),R===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Ce(R,se){let ce=f,me=!1;if(R){ce=h.get(se),ce===void 0&&(ce=[],h.set(se,ce));let ae=R.textures;if(ce.length!==ae.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,be=ae.length;Q<be;Q++)ce[Q]=i.COLOR_ATTACHMENT0+Q;ce.length=ae.length,me=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,me=!0);me&&i.drawBuffers(ce)}function ze(R){return g!==R?(i.useProgram(R),g=R,!0):!1}let ht={[Wi]:i.FUNC_ADD,[Cu]:i.FUNC_SUBTRACT,[Ru]:i.FUNC_REVERSE_SUBTRACT};ht[Iu]=i.MIN,ht[Pu]=i.MAX;let U={[Lu]:i.ZERO,[Du]:i.ONE,[Uu]:i.SRC_COLOR,[io]:i.SRC_ALPHA,[ku]:i.SRC_ALPHA_SATURATE,[Bu]:i.DST_COLOR,[Fu]:i.DST_ALPHA,[Nu]:i.ONE_MINUS_SRC_COLOR,[so]:i.ONE_MINUS_SRC_ALPHA,[zu]:i.ONE_MINUS_DST_COLOR,[Ou]:i.ONE_MINUS_DST_ALPHA,[Vu]:i.CONSTANT_COLOR,[Hu]:i.ONE_MINUS_CONSTANT_COLOR,[Gu]:i.CONSTANT_ALPHA,[Wu]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(R,se,ce,me,ae,Q,be,De,rt,nt){if(R===wi){x===!0&&(we(i.BLEND),x=!1);return}if(x===!1&&(re(i.BLEND),x=!0),R!==Au){if(R!==m||nt!==S){if((p!==Wi||M!==Wi)&&(i.blendEquation(i.FUNC_ADD),p=Wi,M=Wi),nt)switch(R){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sa:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}b=null,T=null,L=null,F=null,O.set(0,0,0),V=0,m=R,S=nt}return}ae=ae||se,Q=Q||ce,be=be||me,(se!==p||ae!==M)&&(i.blendEquationSeparate(ht[se],ht[ae]),p=se,M=ae),(ce!==b||me!==T||Q!==L||be!==F)&&(i.blendFuncSeparate(U[ce],U[me],U[Q],U[be]),b=ce,T=me,L=Q,F=be),(De.equals(O)===!1||rt!==V)&&(i.blendColor(De.r,De.g,De.b,rt),O.copy(De),V=rt),m=R,S=!1}function _e(R,se){R.side===Vt?we(i.CULL_FACE):re(i.CULL_FACE);let ce=R.side===kt;se&&(ce=!ce),pe(ce),R.blending===us&&R.transparent===!1?ge(wi):ge(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let me=R.stencilWrite;o.setTest(me),me&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ye(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(R){v!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),v=R)}function Se(R){R!==Tu?(re(i.CULL_FACE),R!==D&&(R===Lc?i.cullFace(i.BACK):R===Eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),D=R}function Oe(R){R!==X&&($&&i.lineWidth(R),X=R)}function ye(R,se,ce){R?(re(i.POLYGON_OFFSET_FILL),(P!==se||N!==ce)&&(i.polygonOffset(se,ce),P=se,N=ce)):we(i.POLYGON_OFFSET_FILL)}function xe(R){R?re(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function Le(R){R===void 0&&(R=i.TEXTURE0+ne-1),ue!==R&&(i.activeTexture(R),ue=R)}function lt(R,se,ce){ce===void 0&&(ue===null?ce=i.TEXTURE0+ne-1:ce=ue);let me=de[ce];me===void 0&&(me={type:void 0,texture:void 0},de[ce]=me),(me.type!==R||me.texture!==se)&&(ue!==ce&&(i.activeTexture(ce),ue=ce),i.bindTexture(R,se||te[R]),me.type=R,me.texture=se)}function A(){let R=de[ue];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function E(){try{i.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function I(){try{i.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function w(){try{i.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function C(){try{i.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function B(){try{i.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ee(){try{i.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Z(){try{i.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function k(){try{i.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ie(R){Qe.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Qe.copy(R))}function he(R){et.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),et.copy(R))}function G(R,se){let ce=c.get(se);ce===void 0&&(ce=new WeakMap,c.set(se,ce));let me=ce.get(R);me===void 0&&(me=i.getUniformBlockIndex(se,R.name),ce.set(R,me))}function Y(R,se){let me=c.get(se).get(R);l.get(se)!==me&&(i.uniformBlockBinding(se,me,R.__bindingPointIndex),l.set(se,me))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ue=null,de={},d={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,T=null,M=null,L=null,F=null,O=new Ge(0,0,0),V=0,S=!1,v=null,D=null,X=null,P=null,N=null,Qe.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:we,bindFramebuffer:Ie,drawBuffers:Ce,useProgram:ze,setBlending:ge,setMaterial:_e,setFlipSided:pe,setCullFace:Se,setLineWidth:Oe,setPolygonOffset:ye,setScissorTest:xe,activeTexture:Le,bindTexture:lt,unbindTexture:A,compressedTexImage2D:_,compressedTexImage3D:q,texImage2D:Z,texImage3D:k,updateUBOMapping:G,uniformBlockBinding:Y,texStorage2D:B,texStorage3D:ee,texSubImage2D:E,texSubImage3D:I,compressedTexSubImage2D:w,compressedTexSubImage3D:C,scissor:ie,viewport:he,reset:le}}function x_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,_){return f?new OffscreenCanvas(A,_):Hr("canvas")}function x(A,_,q){let E=1,I=lt(A);if((I.width>q||I.height>q)&&(E=q/Math.max(I.width,I.height)),E<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let w=Math.floor(E*I.width),C=Math.floor(E*I.height);d===void 0&&(d=g(w,C));let B=_?g(w,C):d;return B.width=w,B.height=C,B.getContext("2d").drawImage(A,0,0,w,C),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+w+"x"+C+")."),B}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,_,q,E,I=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let w=_;if(_===i.RED&&(q===i.FLOAT&&(w=i.R32F),q===i.HALF_FLOAT&&(w=i.R16F),q===i.UNSIGNED_BYTE&&(w=i.R8)),_===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(w=i.R8UI),q===i.UNSIGNED_SHORT&&(w=i.R16UI),q===i.UNSIGNED_INT&&(w=i.R32UI),q===i.BYTE&&(w=i.R8I),q===i.SHORT&&(w=i.R16I),q===i.INT&&(w=i.R32I)),_===i.RG&&(q===i.FLOAT&&(w=i.RG32F),q===i.HALF_FLOAT&&(w=i.RG16F),q===i.UNSIGNED_BYTE&&(w=i.RG8)),_===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(w=i.RG8UI),q===i.UNSIGNED_SHORT&&(w=i.RG16UI),q===i.UNSIGNED_INT&&(w=i.RG32UI),q===i.BYTE&&(w=i.RG8I),q===i.SHORT&&(w=i.RG16I),q===i.INT&&(w=i.RG32I)),_===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(w=i.RGB8UI),q===i.UNSIGNED_SHORT&&(w=i.RGB16UI),q===i.UNSIGNED_INT&&(w=i.RGB32UI),q===i.BYTE&&(w=i.RGB8I),q===i.SHORT&&(w=i.RGB16I),q===i.INT&&(w=i.RGB32I)),_===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(w=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(w=i.RGBA16UI),q===i.UNSIGNED_INT&&(w=i.RGBA32UI),q===i.BYTE&&(w=i.RGBA8I),q===i.SHORT&&(w=i.RGBA16I),q===i.INT&&(w=i.RGBA32I)),_===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(w=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(w=i.R11F_G11F_B10F)),_===i.RGBA){let C=I?kr:tt.getTransfer(E);q===i.FLOAT&&(w=i.RGBA32F),q===i.HALF_FLOAT&&(w=i.RGBA16F),q===i.UNSIGNED_BYTE&&(w=C===ot?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(w=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(w=i.RGB5_A1)}return(w===i.R16F||w===i.R32F||w===i.RG16F||w===i.RG32F||w===i.RGBA16F||w===i.RGBA32F)&&e.get("EXT_color_buffer_float"),w}function M(A,_){let q;return A?_===null||_===ti||_===fr?q=i.DEPTH24_STENCIL8:_===Wn?q=i.DEPTH32F_STENCIL8:_===dr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ti||_===fr?q=i.DEPTH_COMPONENT24:_===Wn?q=i.DEPTH_COMPONENT32F:_===dr&&(q=i.DEPTH_COMPONENT16),q}function L(A,_){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==fn&&A.minFilter!==Ft?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function F(A){let _=A.target;_.removeEventListener("dispose",F),V(_),_.isVideoTexture&&u.delete(_)}function O(A){let _=A.target;_.removeEventListener("dispose",O),v(_)}function V(A){let _=n.get(A);if(_.__webglInit===void 0)return;let q=A.source,E=h.get(q);if(E){let I=E[_.__cacheKey];I.usedTimes--,I.usedTimes===0&&S(A),Object.keys(E).length===0&&h.delete(q)}n.remove(A)}function S(A){let _=n.get(A);i.deleteTexture(_.__webglTexture);let q=A.source,E=h.get(q);delete E[_.__cacheKey],a.memory.textures--}function v(A){let _=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(_.__webglFramebuffer[E]))for(let I=0;I<_.__webglFramebuffer[E].length;I++)i.deleteFramebuffer(_.__webglFramebuffer[E][I]);else i.deleteFramebuffer(_.__webglFramebuffer[E]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[E])}else{if(Array.isArray(_.__webglFramebuffer))for(let E=0;E<_.__webglFramebuffer.length;E++)i.deleteFramebuffer(_.__webglFramebuffer[E]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let E=0;E<_.__webglColorRenderbuffer.length;E++)_.__webglColorRenderbuffer[E]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[E]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let q=A.textures;for(let E=0,I=q.length;E<I;E++){let w=n.get(q[E]);w.__webglTexture&&(i.deleteTexture(w.__webglTexture),a.memory.textures--),n.remove(q[E])}n.remove(A)}let D=0;function X(){D=0}function P(){let A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function N(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function ne(A,_){let q=n.get(A);if(A.isVideoTexture&&xe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&q.__version!==A.version){let E=A.image;if(E===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(E.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(q,A,_);return}}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+_)}function $(A,_){let q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){te(q,A,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+_)}function oe(A,_){let q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){te(q,A,_);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+_)}function J(A,_){let q=n.get(A);if(A.version>0&&q.__version!==A.version){re(q,A,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+_)}let ue={[vi]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},de={[fn]:i.NEAREST,[td]:i.NEAREST_MIPMAP_NEAREST,[aa]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[Do]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},Ee={[rd]:i.NEVER,[ud]:i.ALWAYS,[ad]:i.LESS,[Yc]:i.LEQUAL,[od]:i.EQUAL,[hd]:i.GEQUAL,[ld]:i.GREATER,[cd]:i.NOTEQUAL};function Re(A,_){if(_.type===Wn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Ft||_.magFilter===Do||_.magFilter===aa||_.magFilter===Ji||_.minFilter===Ft||_.minFilter===Do||_.minFilter===aa||_.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ue[_.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ue[_.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ue[_.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,de[_.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,de[_.minFilter]),_.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ee[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===fn||_.minFilter!==aa&&_.minFilter!==Ji||_.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Qe(A,_){let q=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",F));let E=_.source,I=h.get(E);I===void 0&&(I={},h.set(E,I));let w=N(_);if(w!==A.__cacheKey){I[w]===void 0&&(I[w]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),I[w].usedTimes++;let C=I[A.__cacheKey];C!==void 0&&(I[A.__cacheKey].usedTimes--,C.usedTimes===0&&S(_)),A.__cacheKey=w,A.__webglTexture=I[w].texture}return q}function et(A,_,q){return Math.floor(Math.floor(A/q)/_)}function He(A,_,q,E){let w=A.updateRanges;if(w.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,q,E,_.data);else{w.sort((k,ie)=>k.start-ie.start);let C=0;for(let k=1;k<w.length;k++){let ie=w[C],he=w[k],G=ie.start+ie.count,Y=et(he.start,_.width,4),le=et(ie.start,_.width,4);he.start<=G+1&&Y===le&&et(he.start+he.count-1,_.width,4)===Y?ie.count=Math.max(ie.count,he.start+he.count-ie.start):(++C,w[C]=he)}w.length=C+1;let B=i.getParameter(i.UNPACK_ROW_LENGTH),ee=i.getParameter(i.UNPACK_SKIP_PIXELS),Z=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let k=0,ie=w.length;k<ie;k++){let he=w[k],G=Math.floor(he.start/4),Y=Math.ceil(he.count/4),le=G%_.width,R=Math.floor(G/_.width),se=Y,ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,le),i.pixelStorei(i.UNPACK_SKIP_ROWS,R),t.texSubImage2D(i.TEXTURE_2D,0,le,R,se,ce,q,E,_.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,B),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z)}}function te(A,_,q){let E=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(E=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(E=i.TEXTURE_3D);let I=Qe(A,_),w=_.source;t.bindTexture(E,A.__webglTexture,i.TEXTURE0+q);let C=n.get(w);if(w.version!==C.__version||I===!0){t.activeTexture(i.TEXTURE0+q);let B=tt.getPrimaries(tt.workingColorSpace),ee=_.colorSpace===Ei?null:tt.getPrimaries(_.colorSpace),Z=_.colorSpace===Ei||B===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let k=x(_.image,!1,s.maxTextureSize);k=Le(_,k);let ie=r.convert(_.format,_.colorSpace),he=r.convert(_.type),G=T(_.internalFormat,ie,he,_.colorSpace,_.isVideoTexture);Re(E,_);let Y,le=_.mipmaps,R=_.isVideoTexture!==!0,se=C.__version===void 0||I===!0,ce=w.dataReady,me=L(_,k);if(_.isDepthTexture)G=M(_.format===pr,_.type),se&&(R?t.texStorage2D(i.TEXTURE_2D,1,G,k.width,k.height):t.texImage2D(i.TEXTURE_2D,0,G,k.width,k.height,0,ie,he,null));else if(_.isDataTexture)if(le.length>0){R&&se&&t.texStorage2D(i.TEXTURE_2D,me,G,le[0].width,le[0].height);for(let ae=0,Q=le.length;ae<Q;ae++)Y=le[ae],R?ce&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,ie,he,Y.data):t.texImage2D(i.TEXTURE_2D,ae,G,Y.width,Y.height,0,ie,he,Y.data);_.generateMipmaps=!1}else R?(se&&t.texStorage2D(i.TEXTURE_2D,me,G,k.width,k.height),ce&&He(_,k,ie,he)):t.texImage2D(i.TEXTURE_2D,0,G,k.width,k.height,0,ie,he,k.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){R&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,G,le[0].width,le[0].height,k.depth);for(let ae=0,Q=le.length;ae<Q;ae++)if(Y=le[ae],_.format!==on)if(ie!==null)if(R){if(ce)if(_.layerUpdates.size>0){let be=th(Y.width,Y.height,_.format,_.type);for(let De of _.layerUpdates){let rt=Y.data.subarray(De*be/Y.data.BYTES_PER_ELEMENT,(De+1)*be/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,De,Y.width,Y.height,1,ie,rt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,k.depth,ie,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,G,Y.width,Y.height,k.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,k.depth,ie,he,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,G,Y.width,Y.height,k.depth,0,ie,he,Y.data)}else{R&&se&&t.texStorage2D(i.TEXTURE_2D,me,G,le[0].width,le[0].height);for(let ae=0,Q=le.length;ae<Q;ae++)Y=le[ae],_.format!==on?ie!==null?R?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,ie,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,G,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?ce&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,ie,he,Y.data):t.texImage2D(i.TEXTURE_2D,ae,G,Y.width,Y.height,0,ie,he,Y.data)}else if(_.isDataArrayTexture)if(R){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,G,k.width,k.height,k.depth),ce)if(_.layerUpdates.size>0){let ae=th(k.width,k.height,_.format,_.type);for(let Q of _.layerUpdates){let be=k.data.subarray(Q*ae/k.data.BYTES_PER_ELEMENT,(Q+1)*ae/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,k.width,k.height,1,ie,he,be)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,ie,he,k.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,G,k.width,k.height,k.depth,0,ie,he,k.data);else if(_.isData3DTexture)R?(se&&t.texStorage3D(i.TEXTURE_3D,me,G,k.width,k.height,k.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,ie,he,k.data)):t.texImage3D(i.TEXTURE_3D,0,G,k.width,k.height,k.depth,0,ie,he,k.data);else if(_.isFramebufferTexture){if(se)if(R)t.texStorage2D(i.TEXTURE_2D,me,G,k.width,k.height);else{let ae=k.width,Q=k.height;for(let be=0;be<me;be++)t.texImage2D(i.TEXTURE_2D,be,G,ae,Q,0,ie,he,null),ae>>=1,Q>>=1}}else if(le.length>0){if(R&&se){let ae=lt(le[0]);t.texStorage2D(i.TEXTURE_2D,me,G,ae.width,ae.height)}for(let ae=0,Q=le.length;ae<Q;ae++)Y=le[ae],R?ce&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ie,he,Y):t.texImage2D(i.TEXTURE_2D,ae,G,ie,he,Y);_.generateMipmaps=!1}else if(R){if(se){let ae=lt(k);t.texStorage2D(i.TEXTURE_2D,me,G,ae.width,ae.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,he,k)}else t.texImage2D(i.TEXTURE_2D,0,G,ie,he,k);m(_)&&p(E),C.__version=w.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function re(A,_,q){if(_.image.length!==6)return;let E=Qe(A,_),I=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+q);let w=n.get(I);if(I.version!==w.__version||E===!0){t.activeTexture(i.TEXTURE0+q);let C=tt.getPrimaries(tt.workingColorSpace),B=_.colorSpace===Ei?null:tt.getPrimaries(_.colorSpace),ee=_.colorSpace===Ei||C===B?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Z=_.isCompressedTexture||_.image[0].isCompressedTexture,k=_.image[0]&&_.image[0].isDataTexture,ie=[];for(let Q=0;Q<6;Q++)!Z&&!k?ie[Q]=x(_.image[Q],!0,s.maxCubemapSize):ie[Q]=k?_.image[Q].image:_.image[Q],ie[Q]=Le(_,ie[Q]);let he=ie[0],G=r.convert(_.format,_.colorSpace),Y=r.convert(_.type),le=T(_.internalFormat,G,Y,_.colorSpace),R=_.isVideoTexture!==!0,se=w.__version===void 0||E===!0,ce=I.dataReady,me=L(_,he);Re(i.TEXTURE_CUBE_MAP,_);let ae;if(Z){R&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,le,he.width,he.height);for(let Q=0;Q<6;Q++){ae=ie[Q].mipmaps;for(let be=0;be<ae.length;be++){let De=ae[be];_.format!==on?G!==null?R?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,0,0,De.width,De.height,G,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,le,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,0,0,De.width,De.height,G,Y,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,le,De.width,De.height,0,G,Y,De.data)}}}else{if(ae=_.mipmaps,R&&se){ae.length>0&&me++;let Q=lt(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,le,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(k){R?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ie[Q].width,ie[Q].height,G,Y,ie[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,le,ie[Q].width,ie[Q].height,0,G,Y,ie[Q].data);for(let be=0;be<ae.length;be++){let rt=ae[be].image[Q].image;R?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,0,0,rt.width,rt.height,G,Y,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,le,rt.width,rt.height,0,G,Y,rt.data)}}else{R?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,G,Y,ie[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,le,G,Y,ie[Q]);for(let be=0;be<ae.length;be++){let De=ae[be];R?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,0,0,G,Y,De.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,le,G,Y,De.image[Q])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),w.__version=I.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function we(A,_,q,E,I,w){let C=r.convert(q.format,q.colorSpace),B=r.convert(q.type),ee=T(q.internalFormat,C,B,q.colorSpace),Z=n.get(_),k=n.get(q);if(k.__renderTarget=_,!Z.__hasExternalTextures){let ie=Math.max(1,_.width>>w),he=Math.max(1,_.height>>w);I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?t.texImage3D(I,w,ee,ie,he,_.depth,0,C,B,null):t.texImage2D(I,w,ee,ie,he,0,C,B,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ye(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,E,I,k.__webglTexture,0,Oe(_)):(I===i.TEXTURE_2D||I>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,E,I,k.__webglTexture,w),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(A,_,q){if(i.bindRenderbuffer(i.RENDERBUFFER,A),_.depthBuffer){let E=_.depthTexture,I=E&&E.isDepthTexture?E.type:null,w=M(_.stencilBuffer,I),C=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=Oe(_);ye(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,B,w,_.width,_.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,B,w,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,w,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,C,i.RENDERBUFFER,A)}else{let E=_.textures;for(let I=0;I<E.length;I++){let w=E[I],C=r.convert(w.format,w.colorSpace),B=r.convert(w.type),ee=T(w.internalFormat,C,B,w.colorSpace),Z=Oe(_);q&&ye(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,ee,_.width,_.height):ye(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z,ee,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ee,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(A,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let E=n.get(_.depthTexture);E.__renderTarget=_,(!E.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),ne(_.depthTexture,0);let I=E.__webglTexture,w=Oe(_);if(_.depthTexture.format===er)ye(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,I,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,I,0);else if(_.depthTexture.format===pr)ye(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,I,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,I,0);else throw new Error("Unknown depthTexture format")}function ze(A){let _=n.get(A),q=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let E=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),E){let I=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,E.removeEventListener("dispose",I)};E.addEventListener("dispose",I),_.__depthDisposeCallback=I}_.__boundDepthTexture=E}if(A.depthTexture&&!_.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let E=A.texture.mipmaps;E&&E.length>0?Ce(_.__webglFramebuffer[0],A):Ce(_.__webglFramebuffer,A)}else if(q){_.__webglDepthbuffer=[];for(let E=0;E<6;E++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[E]),_.__webglDepthbuffer[E]===void 0)_.__webglDepthbuffer[E]=i.createRenderbuffer(),Ie(_.__webglDepthbuffer[E],A,!1);else{let I=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,w=_.__webglDepthbuffer[E];i.bindRenderbuffer(i.RENDERBUFFER,w),i.framebufferRenderbuffer(i.FRAMEBUFFER,I,i.RENDERBUFFER,w)}}else{let E=A.texture.mipmaps;if(E&&E.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ie(_.__webglDepthbuffer,A,!1);else{let I=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,w=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,w),i.framebufferRenderbuffer(i.FRAMEBUFFER,I,i.RENDERBUFFER,w)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(A,_,q){let E=n.get(A);_!==void 0&&we(E.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ze(A)}function U(A){let _=A.texture,q=n.get(A),E=n.get(_);A.addEventListener("dispose",O);let I=A.textures,w=A.isWebGLCubeRenderTarget===!0,C=I.length>1;if(C||(E.__webglTexture===void 0&&(E.__webglTexture=i.createTexture()),E.__version=_.version,a.memory.textures++),w){q.__webglFramebuffer=[];for(let B=0;B<6;B++)if(_.mipmaps&&_.mipmaps.length>0){q.__webglFramebuffer[B]=[];for(let ee=0;ee<_.mipmaps.length;ee++)q.__webglFramebuffer[B][ee]=i.createFramebuffer()}else q.__webglFramebuffer[B]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){q.__webglFramebuffer=[];for(let B=0;B<_.mipmaps.length;B++)q.__webglFramebuffer[B]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(C)for(let B=0,ee=I.length;B<ee;B++){let Z=n.get(I[B]);Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ye(A)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let B=0;B<I.length;B++){let ee=I[B];q.__webglColorRenderbuffer[B]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[B]);let Z=r.convert(ee.format,ee.colorSpace),k=r.convert(ee.type),ie=T(ee.internalFormat,Z,k,ee.colorSpace,A.isXRRenderTarget===!0),he=Oe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,ie,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.RENDERBUFFER,q.__webglColorRenderbuffer[B])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(q.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(w){t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture),Re(i.TEXTURE_CUBE_MAP,_);for(let B=0;B<6;B++)if(_.mipmaps&&_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)we(q.__webglFramebuffer[B][ee],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+B,ee);else we(q.__webglFramebuffer[B],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);m(_)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(C){for(let B=0,ee=I.length;B<ee;B++){let Z=I[B],k=n.get(Z),ie=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ie=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,k.__webglTexture),Re(ie,Z),we(q.__webglFramebuffer,A,Z,i.COLOR_ATTACHMENT0+B,ie,0),m(Z)&&p(ie)}t.unbindTexture()}else{let B=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(B=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,E.__webglTexture),Re(B,_),_.mipmaps&&_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)we(q.__webglFramebuffer[ee],A,_,i.COLOR_ATTACHMENT0,B,ee);else we(q.__webglFramebuffer,A,_,i.COLOR_ATTACHMENT0,B,0);m(_)&&p(B),t.unbindTexture()}A.depthBuffer&&ze(A)}function ge(A){let _=A.textures;for(let q=0,E=_.length;q<E;q++){let I=_[q];if(m(I)){let w=b(A),C=n.get(I).__webglTexture;t.bindTexture(w,C),p(w),t.unbindTexture()}}}let _e=[],pe=[];function Se(A){if(A.samples>0){if(ye(A)===!1){let _=A.textures,q=A.width,E=A.height,I=i.COLOR_BUFFER_BIT,w=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,C=n.get(A),B=_.length>1;if(B)for(let Z=0;Z<_.length;Z++)t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,C.__webglMultisampledFramebuffer);let ee=A.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,C.__webglFramebuffer);for(let Z=0;Z<_.length;Z++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(I|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(I|=i.STENCIL_BUFFER_BIT)),B){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,C.__webglColorRenderbuffer[Z]);let k=n.get(_[Z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,q,E,0,0,q,E,I,i.NEAREST),l===!0&&(_e.length=0,pe.length=0,_e.push(i.COLOR_ATTACHMENT0+Z),A.depthBuffer&&A.resolveDepthBuffer===!1&&(_e.push(w),pe.push(w),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),B)for(let Z=0;Z<_.length;Z++){t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,C.__webglColorRenderbuffer[Z]);let k=n.get(_[Z]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,C.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let _=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Oe(A){return Math.min(s.maxSamples,A.samples)}function ye(A){let _=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function xe(A){let _=a.render.frame;u.get(A)!==_&&(u.set(A,_),A.update())}function Le(A,_){let q=A.colorSpace,E=A.format,I=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||q!==fs&&q!==Ei&&(tt.getTransfer(q)===ot?(E!==on||I!==$t)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),_}function lt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=X,this.setTexture2D=ne,this.setTexture2DArray=$,this.setTexture3D=oe,this.setTextureCube=J,this.rebindTextures=ht,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ye}function __(i,e){function t(n,s=Ei){let r,a=tt.getTransfer(s);if(n===$t)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zc)return i.BYTE;if(n===kc)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Uo)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===$i)return i.HALF_FLOAT;if(n===Gc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===on)return i.RGBA;if(n===er)return i.DEPTH_COMPONENT;if(n===pr)return i.DEPTH_STENCIL;if(n===oa)return i.RED;if(n===Oo)return i.RED_INTEGER;if(n===Xc)return i.RG;if(n===Bo)return i.RG_INTEGER;if(n===zo)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Vo||n===Ho||n===Go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Xo||n===qo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===Xo)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yo||n===Zo||n===Jo||n===$o||n===Ko||n===jo||n===Qo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$o)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===dl||n===fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var v_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new jr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jt({vertexShader:v_,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new _s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends yi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new ph,p={},b=t.getContextAttributes(),T=null,M=null,L=[],F=[],O=new je,V=null,S=new Nt;S.viewport=new Ke;let v=new Nt;v.viewport=new Ke;let D=[S,v],X=new bo,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let re=L[te];return re===void 0&&(re=new rr,L[te]=re),re.getTargetRaySpace()},this.getControllerGrip=function(te){let re=L[te];return re===void 0&&(re=new rr,L[te]=re),re.getGripSpace()},this.getHand=function(te){let re=L[te];return re===void 0&&(re=new rr,L[te]=re),re.getHandSpace()};function ne(te){let re=F.indexOf(te.inputSource);if(re===-1)return;let we=L[re];we!==void 0&&(we.update(te.inputSource,te.frame,c||a),we.dispatchEvent({type:te.type,data:te.inputSource}))}function $(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",oe);for(let te=0;te<L.length;te++){let re=F[te];re!==null&&(F[te]=null,L[te].disconnect(re))}P=null,N=null,m.reset();for(let te in p)delete p[te];e.setRenderTarget(T),f=null,h=null,d=null,s=null,M=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(V),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",$),s.addEventListener("inputsourceschange",oe),b.xrCompatible!==!0&&await t.makeXRCompatible(),V=e.getPixelRatio(),e.getSize(O),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ie=null,Ce=null;b.depth&&(Ce=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=b.stencil?pr:er,Ie=b.stencil?fr:ti);let ze={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ze),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new pn(h.textureWidth,h.textureHeight,{format:on,type:$t,depthTexture:new xs(h.textureWidth,h.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let we={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new pn(f.framebufferWidth,f.framebufferHeight,{format:on,type:$t,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(te){for(let re=0;re<te.removed.length;re++){let we=te.removed[re],Ie=F.indexOf(we);Ie>=0&&(F[Ie]=null,L[Ie].disconnect(we))}for(let re=0;re<te.added.length;re++){let we=te.added[re],Ie=F.indexOf(we);if(Ie===-1){for(let ze=0;ze<L.length;ze++)if(ze>=F.length){F.push(we),Ie=ze;break}else if(F[ze]===null){F[ze]=we,Ie=ze;break}if(Ie===-1)break}let Ce=L[Ie];Ce&&Ce.connect(we)}}let J=new z,ue=new z;function de(te,re,we){J.setFromMatrixPosition(re.matrixWorld),ue.setFromMatrixPosition(we.matrixWorld);let Ie=J.distanceTo(ue),Ce=re.projectionMatrix.elements,ze=we.projectionMatrix.elements,ht=Ce[14]/(Ce[10]-1),U=Ce[14]/(Ce[10]+1),ge=(Ce[9]+1)/Ce[5],_e=(Ce[9]-1)/Ce[5],pe=(Ce[8]-1)/Ce[0],Se=(ze[8]+1)/ze[0],Oe=ht*pe,ye=ht*Se,xe=Ie/(-pe+Se),Le=xe*-pe;if(re.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Le),te.translateZ(xe),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Ce[10]===-1)te.projectionMatrix.copy(re.projectionMatrix),te.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let lt=ht+xe,A=U+xe,_=Oe-Le,q=ye+(Ie-Le),E=ge*U/A*lt,I=_e*U/A*lt;te.projectionMatrix.makePerspective(_,q,E,I,lt,A),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function Ee(te,re){re===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(re.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let re=te.near,we=te.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(we=m.depthFar)),X.near=v.near=S.near=re,X.far=v.far=S.far=we,(P!==X.near||N!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),P=X.near,N=X.far),X.layers.mask=te.layers.mask|6,S.layers.mask=X.layers.mask&3,v.layers.mask=X.layers.mask&5;let Ie=te.parent,Ce=X.cameras;Ee(X,Ie);for(let ze=0;ze<Ce.length;ze++)Ee(Ce[ze],Ie);Ce.length===2?de(X,S,v):X.projectionMatrix.copy(S.projectionMatrix),Re(te,X,Ie)};function Re(te,re,we){we===null?te.matrix.copy(re.matrixWorld):(te.matrix.copy(we.matrixWorld),te.matrix.invert(),te.matrix.multiply(re.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(re.projectionMatrix),te.projectionMatrixInverse.copy(re.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=ps*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(te){l=te,h!==null&&(h.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(te){return p[te]};let Qe=null;function et(te,re){if(u=re.getViewerPose(c||a),g=re,u!==null){let we=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ie=!1;we.length!==X.cameras.length&&(X.cameras.length=0,Ie=!0);for(let U=0;U<we.length;U++){let ge=we[U],_e=null;if(f!==null)_e=f.getViewport(ge);else{let Se=d.getViewSubImage(h,ge);_e=Se.viewport,U===0&&(e.setRenderTargetTextures(M,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(M))}let pe=D[U];pe===void 0&&(pe=new Nt,pe.layers.enable(U),pe.viewport=new Ke,D[U]=pe),pe.matrix.fromArray(ge.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(ge.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(_e.x,_e.y,_e.width,_e.height),U===0&&(X.matrix.copy(pe.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ie===!0&&X.cameras.push(pe)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let U=d.getDepthInformation(we[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(Ce&&Ce.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let U=0;U<we.length;U++){let ge=we[U].camera;if(ge){let _e=p[ge];_e||(_e=new jr,p[ge]=_e);let pe=d.getCameraImage(ge);_e.sourceTexture=pe}}}}for(let we=0;we<L.length;we++){let Ie=F[we],Ce=L[we];Ie!==null&&Ce!==void 0&&Ce.update(Ie,re,c||a)}Qe&&Qe(te,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let He=new kd;He.setAnimationLoop(et),this.setAnimationLoop=function(te){Qe=te},this.dispose=function(){}}},Es=new an,M_=new Ze;function S_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,jc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,T,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),T=b.envMap,M=b.envMapRotation;T&&(m.envMap.value=T,Es.copy(M),Es.x*=-1,Es.y*=-1,Es.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),m.envMapRotation.value.setFromMatrix4(M_.makeRotationFromEuler(Es)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function b_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,T){let M=T.program;n.uniformBlockBinding(b,M)}function c(b,T){let M=s[b.id];M===void 0&&(g(b),M=u(b),s[b.id]=M,b.addEventListener("dispose",m));let L=T.program;n.updateUBOMapping(b,L);let F=e.render.frame;r[b.id]!==F&&(h(b),r[b.id]=F)}function u(b){let T=d();b.__bindingPointIndex=T;let M=i.createBuffer(),L=b.__size,F=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,L,F),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,M),M}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let T=s[b.id],M=b.uniforms,L=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let F=0,O=M.length;F<O;F++){let V=Array.isArray(M[F])?M[F]:[M[F]];for(let S=0,v=V.length;S<v;S++){let D=V[S];if(f(D,F,S,L)===!0){let X=D.__offset,P=Array.isArray(D.value)?D.value:[D.value],N=0;for(let ne=0;ne<P.length;ne++){let $=P[ne],oe=x($);typeof $=="number"||typeof $=="boolean"?(D.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,X+N,D.__data)):$.isMatrix3?(D.__data[0]=$.elements[0],D.__data[1]=$.elements[1],D.__data[2]=$.elements[2],D.__data[3]=0,D.__data[4]=$.elements[3],D.__data[5]=$.elements[4],D.__data[6]=$.elements[5],D.__data[7]=0,D.__data[8]=$.elements[6],D.__data[9]=$.elements[7],D.__data[10]=$.elements[8],D.__data[11]=0):($.toArray(D.__data,N),N+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,T,M,L){let F=b.value,O=T+"_"+M;if(L[O]===void 0)return typeof F=="number"||typeof F=="boolean"?L[O]=F:L[O]=F.clone(),!0;{let V=L[O];if(typeof F=="number"||typeof F=="boolean"){if(V!==F)return L[O]=F,!0}else if(V.equals(F)===!1)return V.copy(F),!0}return!1}function g(b){let T=b.uniforms,M=0,L=16;for(let O=0,V=T.length;O<V;O++){let S=Array.isArray(T[O])?T[O]:[T[O]];for(let v=0,D=S.length;v<D;v++){let X=S[v],P=Array.isArray(X.value)?X.value:[X.value];for(let N=0,ne=P.length;N<ne;N++){let $=P[N],oe=x($),J=M%L,ue=J%oe.boundary,de=J+ue;M+=ue,de!==0&&L-de<oe.storage&&(M+=L-de),X.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=M,M+=oe.storage}}}let F=M%L;return F>0&&(M+=L-F),b.__size=M,b.__cache={},this}function x(b){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function m(b){let T=b.target;T.removeEventListener("dispose",m);let M=a.indexOf(T.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var _l=class{constructor(e={}){let{canvas:t=dd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,L=!1;this._outputColorSpace=sn;let F=0,O=0,V=null,S=-1,v=null,D=new Ke,X=new Ke,P=null,N=new Ge(0),ne=0,$=t.width,oe=t.height,J=1,ue=null,de=null,Ee=new Ke(0,0,$,oe),Re=new Ke(0,0,$,oe),Qe=!1,et=new lr,He=!1,te=!1,re=new Ze,we=new z,Ie=new Ke,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function ht(){return V===null?J:1}let U=n;function ge(y,H){return t.getContext(y,H)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",ae,!1),U===null){let H="webgl2";if(U=ge(H,y),U===null)throw ge(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let _e,pe,Se,Oe,ye,xe,Le,lt,A,_,q,E,I,w,C,B,ee,Z,k,ie,he,G,Y,le;function R(){_e=new Vg(U),_e.init(),G=new __(U,_e),pe=new Ug(U,_e,e,G),Se=new g_(U,_e),pe.reversedDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),Oe=new Wg(U),ye=new i_,xe=new x_(U,_e,Se,ye,pe,G,Oe),Le=new Fg(M),lt=new kg(M),A=new $p(U),Y=new Lg(U,A),_=new Hg(U,A,Oe,Y),q=new qg(U,_,A,Oe),k=new Xg(U,pe,xe),B=new Ng(ye),E=new n_(M,Le,lt,_e,pe,Y,B),I=new S_(M,ye),w=new r_,C=new u_(_e),Z=new Pg(M,Le,lt,Se,q,f,l),ee=new p_(M,q,pe),le=new b_(U,Oe,pe,Se),ie=new Dg(U,_e,Oe),he=new Gg(U,_e,Oe),Oe.programs=E.programs,M.capabilities=pe,M.extensions=_e,M.properties=ye,M.renderLists=w,M.shadowMap=ee,M.state=Se,M.info=Oe}R();let se=new mh(M,U);this.xr=se,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let y=_e.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=_e.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(y){y!==void 0&&(J=y,this.setSize($,oe,!1))},this.getSize=function(y){return y.set($,oe)},this.setSize=function(y,H,K=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=y,oe=H,t.width=Math.floor(y*J),t.height=Math.floor(H*J),K===!0&&(t.style.width=y+"px",t.style.height=H+"px"),this.setViewport(0,0,y,H)},this.getDrawingBufferSize=function(y){return y.set($*J,oe*J).floor()},this.setDrawingBufferSize=function(y,H,K){$=y,oe=H,J=K,t.width=Math.floor(y*K),t.height=Math.floor(H*K),this.setViewport(0,0,y,H)},this.getCurrentViewport=function(y){return y.copy(D)},this.getViewport=function(y){return y.copy(Ee)},this.setViewport=function(y,H,K,j){y.isVector4?Ee.set(y.x,y.y,y.z,y.w):Ee.set(y,H,K,j),Se.viewport(D.copy(Ee).multiplyScalar(J).round())},this.getScissor=function(y){return y.copy(Re)},this.setScissor=function(y,H,K,j){y.isVector4?Re.set(y.x,y.y,y.z,y.w):Re.set(y,H,K,j),Se.scissor(X.copy(Re).multiplyScalar(J).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(y){Se.setScissorTest(Qe=y)},this.setOpaqueSort=function(y){ue=y},this.setTransparentSort=function(y){de=y},this.getClearColor=function(y){return y.copy(Z.getClearColor())},this.setClearColor=function(){Z.setClearColor(...arguments)},this.getClearAlpha=function(){return Z.getClearAlpha()},this.setClearAlpha=function(){Z.setClearAlpha(...arguments)},this.clear=function(y=!0,H=!0,K=!0){let j=0;if(y){let W=!1;if(V!==null){let fe=V.texture.format;W=fe===zo||fe===Bo||fe===Oo}if(W){let fe=V.texture.type,Me=fe===$t||fe===ti||fe===dr||fe===fr||fe===No||fe===Fo,Ae=Z.getClearColor(),Te=Z.getClearAlpha(),Ne=Ae.r,ke=Ae.g,Pe=Ae.b;Me?(g[0]=Ne,g[1]=ke,g[2]=Pe,g[3]=Te,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Ne,x[1]=ke,x[2]=Pe,x[3]=Te,U.clearBufferiv(U.COLOR,0,x))}else j|=U.COLOR_BUFFER_BIT}H&&(j|=U.DEPTH_BUFFER_BIT),K&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Z.dispose(),w.dispose(),C.dispose(),ye.dispose(),Le.dispose(),lt.dispose(),q.dispose(),Y.dispose(),le.dispose(),E.dispose(),se.dispose(),se.removeEventListener("sessionstart",Kn),se.removeEventListener("sessionend",Wh),ss.stop()};function ce(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let y=Oe.autoReset,H=ee.enabled,K=ee.autoUpdate,j=ee.needsUpdate,W=ee.type;R(),Oe.autoReset=y,ee.enabled=H,ee.autoUpdate=K,ee.needsUpdate=j,ee.type=W}function ae(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Q(y){let H=y.target;H.removeEventListener("dispose",Q),be(H)}function be(y){De(y),ye.remove(y)}function De(y){let H=ye.get(y).programs;H!==void 0&&(H.forEach(function(K){E.releaseProgram(K)}),y.isShaderMaterial&&E.releaseShaderCache(y))}this.renderBufferDirect=function(y,H,K,j,W,fe){H===null&&(H=Ce);let Me=W.isMesh&&W.matrixWorld.determinant()<0,Ae=Zf(y,H,K,j,W);Se.setMaterial(j,Me);let Te=K.index,Ne=1;if(j.wireframe===!0){if(Te=_.getWireframeAttribute(K),Te===void 0)return;Ne=2}let ke=K.drawRange,Pe=K.attributes.position,Je=ke.start*Ne,ct=(ke.start+ke.count)*Ne;fe!==null&&(Je=Math.max(Je,fe.start*Ne),ct=Math.min(ct,(fe.start+fe.count)*Ne)),Te!==null?(Je=Math.max(Je,0),ct=Math.min(ct,Te.count)):Pe!=null&&(Je=Math.max(Je,0),ct=Math.min(ct,Pe.count));let Mt=ct-Je;if(Mt<0||Mt===1/0)return;Y.setup(W,j,Ae,K,Te);let pt,ut=ie;if(Te!==null&&(pt=A.get(Te),ut=he,ut.setIndex(pt)),W.isMesh)j.wireframe===!0?(Se.setLineWidth(j.wireframeLinewidth*ht()),ut.setMode(U.LINES)):ut.setMode(U.TRIANGLES);else if(W.isLine){let Ue=j.linewidth;Ue===void 0&&(Ue=1),Se.setLineWidth(Ue*ht()),W.isLineSegments?ut.setMode(U.LINES):W.isLineLoop?ut.setMode(U.LINE_LOOP):ut.setMode(U.LINE_STRIP)}else W.isPoints?ut.setMode(U.POINTS):W.isSprite&&ut.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))ut.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ue=W._multiDrawStarts,xt=W._multiDrawCounts,it=W._multiDrawCount,vn=Te?A.get(Te).bytesPerElement:1,zs=ye.get(j).currentProgram.getUniforms();for(let yn=0;yn<it;yn++)zs.setValue(U,"_gl_DrawID",yn),ut.render(Ue[yn]/vn,xt[yn])}else if(W.isInstancedMesh)ut.renderInstances(Je,Mt,W.count);else if(K.isInstancedBufferGeometry){let Ue=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,xt=Math.min(K.instanceCount,Ue);ut.renderInstances(Je,Mt,xt)}else ut.render(Je,Mt)};function rt(y,H,K){y.transparent===!0&&y.side===Vt&&y.forceSinglePass===!1?(y.side=kt,y.needsUpdate=!0,Ua(y,H,K),y.side=_i,y.needsUpdate=!0,Ua(y,H,K),y.side=Vt):Ua(y,H,K)}this.compile=function(y,H,K=null){K===null&&(K=y),p=C.get(K),p.init(H),T.push(p),K.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),y!==K&&y.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let j=new Set;return y.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let fe=W.material;if(fe)if(Array.isArray(fe))for(let Me=0;Me<fe.length;Me++){let Ae=fe[Me];rt(Ae,K,W),j.add(Ae)}else rt(fe,K,W),j.add(fe)}),p=T.pop(),j},this.compileAsync=function(y,H,K=null){let j=this.compile(y,H,K);return new Promise(W=>{function fe(){if(j.forEach(function(Me){ye.get(Me).currentProgram.isReady()&&j.delete(Me)}),j.size===0){W(y);return}setTimeout(fe,10)}_e.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let nt=null;function ui(y){nt&&nt(y)}function Kn(){ss.stop()}function Wh(){ss.start()}let ss=new kd;ss.setAnimationLoop(ui),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(y){nt=y,se.setAnimationLoop(y),y===null?ss.stop():ss.start()},se.addEventListener("sessionstart",Kn),se.addEventListener("sessionend",Wh),this.render=function(y,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(H),H=se.getCamera()),y.isScene===!0&&y.onBeforeRender(M,y,H,V),p=C.get(y,T.length),p.init(H),T.push(p),re.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),et.setFromProjectionMatrix(re,Gn,H.reversedDepth),te=this.localClippingEnabled,He=B.init(this.clippingPlanes,te),m=w.get(y,b.length),m.init(),b.push(m),se.enabled===!0&&se.isPresenting===!0){let fe=M.xr.getDepthSensingMesh();fe!==null&&Zl(fe,H,-1/0,M.sortObjects)}Zl(y,H,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ue,de),ze=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ze&&Z.addToRenderList(m,y),this.info.render.frame++,He===!0&&B.beginShadows();let K=p.state.shadowsArray;ee.render(K,y,H),He===!0&&B.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,W=m.transmissive;if(p.setupLights(),H.isArrayCamera){let fe=H.cameras;if(W.length>0)for(let Me=0,Ae=fe.length;Me<Ae;Me++){let Te=fe[Me];qh(j,W,y,Te)}ze&&Z.render(y);for(let Me=0,Ae=fe.length;Me<Ae;Me++){let Te=fe[Me];Xh(m,y,Te,Te.viewport)}}else W.length>0&&qh(j,W,y,H),ze&&Z.render(y),Xh(m,y,H);V!==null&&O===0&&(xe.updateMultisampleRenderTarget(V),xe.updateRenderTargetMipmap(V)),y.isScene===!0&&y.onAfterRender(M,y,H),Y.resetDefaultState(),S=-1,v=null,T.pop(),T.length>0?(p=T[T.length-1],He===!0&&B.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Zl(y,H,K,j){if(y.visible===!1)return;if(y.layers.test(H.layers)){if(y.isGroup)K=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(H);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||et.intersectsSprite(y)){j&&Ie.setFromMatrixPosition(y.matrixWorld).applyMatrix4(re);let Me=q.update(y),Ae=y.material;Ae.visible&&m.push(y,Me,Ae,K,Ie.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||et.intersectsObject(y))){let Me=q.update(y),Ae=y.material;if(j&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ie.copy(y.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ie.copy(Me.boundingSphere.center)),Ie.applyMatrix4(y.matrixWorld).applyMatrix4(re)),Array.isArray(Ae)){let Te=Me.groups;for(let Ne=0,ke=Te.length;Ne<ke;Ne++){let Pe=Te[Ne],Je=Ae[Pe.materialIndex];Je&&Je.visible&&m.push(y,Me,Je,K,Ie.z,Pe)}}else Ae.visible&&m.push(y,Me,Ae,K,Ie.z,null)}}let fe=y.children;for(let Me=0,Ae=fe.length;Me<Ae;Me++)Zl(fe[Me],H,K,j)}function Xh(y,H,K,j){let W=y.opaque,fe=y.transmissive,Me=y.transparent;p.setupLightsView(K),He===!0&&B.setGlobalState(M.clippingPlanes,K),j&&Se.viewport(D.copy(j)),W.length>0&&Da(W,H,K),fe.length>0&&Da(fe,H,K),Me.length>0&&Da(Me,H,K),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function qh(y,H,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new pn(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?$i:$t,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let fe=p.state.transmissionRenderTarget[j.id],Me=j.viewport||D;fe.setSize(Me.z*M.transmissionResolutionScale,Me.w*M.transmissionResolutionScale);let Ae=M.getRenderTarget(),Te=M.getActiveCubeFace(),Ne=M.getActiveMipmapLevel();M.setRenderTarget(fe),M.getClearColor(N),ne=M.getClearAlpha(),ne<1&&M.setClearColor(16777215,.5),M.clear(),ze&&Z.render(K);let ke=M.toneMapping;M.toneMapping=Ti;let Pe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),He===!0&&B.setGlobalState(M.clippingPlanes,j),Da(y,K,j),xe.updateMultisampleRenderTarget(fe),xe.updateRenderTargetMipmap(fe),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ct=0,Mt=H.length;ct<Mt;ct++){let pt=H[ct],ut=pt.object,Ue=pt.geometry,xt=pt.material,it=pt.group;if(xt.side===Vt&&ut.layers.test(j.layers)){let vn=xt.side;xt.side=kt,xt.needsUpdate=!0,Yh(ut,K,j,Ue,xt,it),xt.side=vn,xt.needsUpdate=!0,Je=!0}}Je===!0&&(xe.updateMultisampleRenderTarget(fe),xe.updateRenderTargetMipmap(fe))}M.setRenderTarget(Ae,Te,Ne),M.setClearColor(N,ne),Pe!==void 0&&(j.viewport=Pe),M.toneMapping=ke}function Da(y,H,K){let j=H.isScene===!0?H.overrideMaterial:null;for(let W=0,fe=y.length;W<fe;W++){let Me=y[W],Ae=Me.object,Te=Me.geometry,Ne=Me.group,ke=Me.material;ke.allowOverride===!0&&j!==null&&(ke=j),Ae.layers.test(K.layers)&&Yh(Ae,H,K,Te,ke,Ne)}}function Yh(y,H,K,j,W,fe){y.onBeforeRender(M,H,K,j,W,fe),y.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),W.onBeforeRender(M,H,K,j,y,fe),W.transparent===!0&&W.side===Vt&&W.forceSinglePass===!1?(W.side=kt,W.needsUpdate=!0,M.renderBufferDirect(K,H,j,W,y,fe),W.side=_i,W.needsUpdate=!0,M.renderBufferDirect(K,H,j,W,y,fe),W.side=Vt):M.renderBufferDirect(K,H,j,W,y,fe),y.onAfterRender(M,H,K,j,W,fe)}function Ua(y,H,K){H.isScene!==!0&&(H=Ce);let j=ye.get(y),W=p.state.lights,fe=p.state.shadowsArray,Me=W.state.version,Ae=E.getParameters(y,W.state,fe,H,K),Te=E.getProgramCacheKey(Ae),Ne=j.programs;j.environment=y.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(y.isMeshStandardMaterial?lt:Le).get(y.envMap||j.environment),j.envMapRotation=j.environment!==null&&y.envMap===null?H.environmentRotation:y.envMapRotation,Ne===void 0&&(y.addEventListener("dispose",Q),Ne=new Map,j.programs=Ne);let ke=Ne.get(Te);if(ke!==void 0){if(j.currentProgram===ke&&j.lightsStateVersion===Me)return Jh(y,Ae),ke}else Ae.uniforms=E.getUniforms(y),y.onBeforeCompile(Ae,M),ke=E.acquireProgram(Ae,Te),Ne.set(Te,ke),j.uniforms=Ae.uniforms;let Pe=j.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Pe.clippingPlanes=B.uniform),Jh(y,Ae),j.needsLights=$f(y),j.lightsStateVersion=Me,j.needsLights&&(Pe.ambientLightColor.value=W.state.ambient,Pe.lightProbe.value=W.state.probe,Pe.directionalLights.value=W.state.directional,Pe.directionalLightShadows.value=W.state.directionalShadow,Pe.spotLights.value=W.state.spot,Pe.spotLightShadows.value=W.state.spotShadow,Pe.rectAreaLights.value=W.state.rectArea,Pe.ltc_1.value=W.state.rectAreaLTC1,Pe.ltc_2.value=W.state.rectAreaLTC2,Pe.pointLights.value=W.state.point,Pe.pointLightShadows.value=W.state.pointShadow,Pe.hemisphereLights.value=W.state.hemi,Pe.directionalShadowMap.value=W.state.directionalShadowMap,Pe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pe.spotShadowMap.value=W.state.spotShadowMap,Pe.spotLightMatrix.value=W.state.spotLightMatrix,Pe.spotLightMap.value=W.state.spotLightMap,Pe.pointShadowMap.value=W.state.pointShadowMap,Pe.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=ke,j.uniformsList=null,ke}function Zh(y){if(y.uniformsList===null){let H=y.currentProgram.getUniforms();y.uniformsList=xr.seqWithValue(H.seq,y.uniforms)}return y.uniformsList}function Jh(y,H){let K=ye.get(y);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function Zf(y,H,K,j,W){H.isScene!==!0&&(H=Ce),xe.resetTextureUnits();let fe=H.fog,Me=j.isMeshStandardMaterial?H.environment:null,Ae=V===null?M.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:fs,Te=(j.isMeshStandardMaterial?lt:Le).get(j.envMap||Me),Ne=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ke=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Pe=!!K.morphAttributes.position,Je=!!K.morphAttributes.normal,ct=!!K.morphAttributes.color,Mt=Ti;j.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Mt=M.toneMapping);let pt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ut=pt!==void 0?pt.length:0,Ue=ye.get(j),xt=p.state.lights;if(He===!0&&(te===!0||y!==v)){let tn=y===v&&j.id===S;B.setState(j,y,tn)}let it=!1;j.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==xt.state.version||Ue.outputColorSpace!==Ae||W.isBatchedMesh&&Ue.batching===!1||!W.isBatchedMesh&&Ue.batching===!0||W.isBatchedMesh&&Ue.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ue.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ue.instancing===!1||!W.isInstancedMesh&&Ue.instancing===!0||W.isSkinnedMesh&&Ue.skinning===!1||!W.isSkinnedMesh&&Ue.skinning===!0||W.isInstancedMesh&&Ue.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ue.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ue.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ue.instancingMorph===!1&&W.morphTexture!==null||Ue.envMap!==Te||j.fog===!0&&Ue.fog!==fe||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==B.numPlanes||Ue.numIntersection!==B.numIntersection)||Ue.vertexAlphas!==Ne||Ue.vertexTangents!==ke||Ue.morphTargets!==Pe||Ue.morphNormals!==Je||Ue.morphColors!==ct||Ue.toneMapping!==Mt||Ue.morphTargetsCount!==ut)&&(it=!0):(it=!0,Ue.__version=j.version);let vn=Ue.currentProgram;it===!0&&(vn=Ua(j,H,W));let zs=!1,yn=!1,Pr=!1,_t=vn.getUniforms(),In=Ue.uniforms;if(Se.useProgram(vn.program)&&(zs=!0,yn=!0,Pr=!0),j.id!==S&&(S=j.id,yn=!0),zs||v!==y){Se.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),_t.setValue(U,"projectionMatrix",y.projectionMatrix),_t.setValue(U,"viewMatrix",y.matrixWorldInverse);let un=_t.map.cameraPosition;un!==void 0&&un.setValue(U,we.setFromMatrixPosition(y.matrixWorld)),pe.logarithmicDepthBuffer&&_t.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&_t.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),v!==y&&(v=y,yn=!0,Pr=!0)}if(W.isSkinnedMesh){_t.setOptional(U,W,"bindMatrix"),_t.setOptional(U,W,"bindMatrixInverse");let tn=W.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),_t.setValue(U,"boneTexture",tn.boneTexture,xe))}W.isBatchedMesh&&(_t.setOptional(U,W,"batchingTexture"),_t.setValue(U,"batchingTexture",W._matricesTexture,xe),_t.setOptional(U,W,"batchingIdTexture"),_t.setValue(U,"batchingIdTexture",W._indirectTexture,xe),_t.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&_t.setValue(U,"batchingColorTexture",W._colorsTexture,xe));let Pn=K.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&k.update(W,K,vn),(yn||Ue.receiveShadow!==W.receiveShadow)&&(Ue.receiveShadow=W.receiveShadow,_t.setValue(U,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(In.envMap.value=Te,In.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(In.envMapIntensity.value=H.environmentIntensity),yn&&(_t.setValue(U,"toneMappingExposure",M.toneMappingExposure),Ue.needsLights&&Jf(In,Pr),fe&&j.fog===!0&&I.refreshFogUniforms(In,fe),I.refreshMaterialUniforms(In,j,J,oe,p.state.transmissionRenderTarget[y.id]),xr.upload(U,Zh(Ue),In,xe)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(xr.upload(U,Zh(Ue),In,xe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&_t.setValue(U,"center",W.center),_t.setValue(U,"modelViewMatrix",W.modelViewMatrix),_t.setValue(U,"normalMatrix",W.normalMatrix),_t.setValue(U,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let tn=j.uniformsGroups;for(let un=0,Jl=tn.length;un<Jl;un++){let rs=tn[un];le.update(rs,vn),le.bind(rs,vn)}}return vn}function Jf(y,H){y.ambientLightColor.needsUpdate=H,y.lightProbe.needsUpdate=H,y.directionalLights.needsUpdate=H,y.directionalLightShadows.needsUpdate=H,y.pointLights.needsUpdate=H,y.pointLightShadows.needsUpdate=H,y.spotLights.needsUpdate=H,y.spotLightShadows.needsUpdate=H,y.rectAreaLights.needsUpdate=H,y.hemisphereLights.needsUpdate=H}function $f(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(y,H,K){let j=ye.get(y);j.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ye.get(y.texture).__webglTexture=H,ye.get(y.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,H){let K=ye.get(y);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0};let Kf=U.createFramebuffer();this.setRenderTarget=function(y,H=0,K=0){V=y,F=H,O=K;let j=!0,W=null,fe=!1,Me=!1;if(y){let Te=ye.get(y);if(Te.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(Te.__webglFramebuffer===void 0)xe.setupRenderTarget(y);else if(Te.__hasExternalTextures)xe.rebindTextures(y,ye.get(y.texture).__webglTexture,ye.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Pe=y.depthTexture;if(Te.__boundDepthTexture!==Pe){if(Pe!==null&&ye.has(Pe)&&(y.width!==Pe.image.width||y.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(y)}}let Ne=y.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Me=!0);let ke=ye.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(ke[H])?W=ke[H][K]:W=ke[H],fe=!0):y.samples>0&&xe.useMultisampledRTT(y)===!1?W=ye.get(y).__webglMultisampledFramebuffer:Array.isArray(ke)?W=ke[K]:W=ke,D.copy(y.viewport),X.copy(y.scissor),P=y.scissorTest}else D.copy(Ee).multiplyScalar(J).floor(),X.copy(Re).multiplyScalar(J).floor(),P=Qe;if(K!==0&&(W=Kf),Se.bindFramebuffer(U.FRAMEBUFFER,W)&&j&&Se.drawBuffers(y,W),Se.viewport(D),Se.scissor(X),Se.setScissorTest(P),fe){let Te=ye.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Te.__webglTexture,K)}else if(Me){let Te=H;for(let Ne=0;Ne<y.textures.length;Ne++){let ke=ye.get(y.textures[Ne]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ne,ke.__webglTexture,K,Te)}}else if(y!==null&&K!==0){let Te=ye.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Te.__webglTexture,K)}S=-1},this.readRenderTargetPixels=function(y,H,K,j,W,fe,Me,Ae=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ye.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te){Se.bindFramebuffer(U.FRAMEBUFFER,Te);try{let Ne=y.textures[Ae],ke=Ne.format,Pe=Ne.type;if(!pe.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=y.width-j&&K>=0&&K<=y.height-W&&(y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ae),U.readPixels(H,K,j,W,G.convert(ke),G.convert(Pe),fe))}finally{let Ne=V!==null?ye.get(V).__webglFramebuffer:null;Se.bindFramebuffer(U.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(y,H,K,j,W,fe,Me,Ae=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ye.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te)if(H>=0&&H<=y.width-j&&K>=0&&K<=y.height-W){Se.bindFramebuffer(U.FRAMEBUFFER,Te);let Ne=y.textures[Ae],ke=Ne.format,Pe=Ne.type;if(!pe.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Je),U.bufferData(U.PIXEL_PACK_BUFFER,fe.byteLength,U.STREAM_READ),y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ae),U.readPixels(H,K,j,W,G.convert(ke),G.convert(Pe),0);let ct=V!==null?ye.get(V).__webglFramebuffer:null;Se.bindFramebuffer(U.FRAMEBUFFER,ct);let Mt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await fd(U,Mt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Je),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,fe),U.deleteBuffer(Je),U.deleteSync(Mt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,H=null,K=0){let j=Math.pow(2,-K),W=Math.floor(y.image.width*j),fe=Math.floor(y.image.height*j),Me=H!==null?H.x:0,Ae=H!==null?H.y:0;xe.setTexture2D(y,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Me,Ae,W,fe),Se.unbindTexture()};let jf=U.createFramebuffer(),Qf=U.createFramebuffer();this.copyTextureToTexture=function(y,H,K=null,j=null,W=0,fe=null){fe===null&&(W!==0?(tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=W,W=0):fe=0);let Me,Ae,Te,Ne,ke,Pe,Je,ct,Mt,pt=y.isCompressedTexture?y.mipmaps[fe]:y.image;if(K!==null)Me=K.max.x-K.min.x,Ae=K.max.y-K.min.y,Te=K.isBox3?K.max.z-K.min.z:1,Ne=K.min.x,ke=K.min.y,Pe=K.isBox3?K.min.z:0;else{let Pn=Math.pow(2,-W);Me=Math.floor(pt.width*Pn),Ae=Math.floor(pt.height*Pn),y.isDataArrayTexture?Te=pt.depth:y.isData3DTexture?Te=Math.floor(pt.depth*Pn):Te=1,Ne=0,ke=0,Pe=0}j!==null?(Je=j.x,ct=j.y,Mt=j.z):(Je=0,ct=0,Mt=0);let ut=G.convert(H.format),Ue=G.convert(H.type),xt;H.isData3DTexture?(xe.setTexture3D(H,0),xt=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(xe.setTexture2DArray(H,0),xt=U.TEXTURE_2D_ARRAY):(xe.setTexture2D(H,0),xt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let it=U.getParameter(U.UNPACK_ROW_LENGTH),vn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),zs=U.getParameter(U.UNPACK_SKIP_PIXELS),yn=U.getParameter(U.UNPACK_SKIP_ROWS),Pr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,pt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ne),U.pixelStorei(U.UNPACK_SKIP_ROWS,ke),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Pe);let _t=y.isDataArrayTexture||y.isData3DTexture,In=H.isDataArrayTexture||H.isData3DTexture;if(y.isDepthTexture){let Pn=ye.get(y),tn=ye.get(H),un=ye.get(Pn.__renderTarget),Jl=ye.get(tn.__renderTarget);Se.bindFramebuffer(U.READ_FRAMEBUFFER,un.__webglFramebuffer),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,Jl.__webglFramebuffer);for(let rs=0;rs<Te;rs++)_t&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ye.get(y).__webglTexture,W,Pe+rs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ye.get(H).__webglTexture,fe,Mt+rs)),U.blitFramebuffer(Ne,ke,Me,Ae,Je,ct,Me,Ae,U.DEPTH_BUFFER_BIT,U.NEAREST);Se.bindFramebuffer(U.READ_FRAMEBUFFER,null),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||y.isRenderTargetTexture||ye.has(y)){let Pn=ye.get(y),tn=ye.get(H);Se.bindFramebuffer(U.READ_FRAMEBUFFER,jf),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qf);for(let un=0;un<Te;un++)_t?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pn.__webglTexture,W,Pe+un):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pn.__webglTexture,W),In?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,tn.__webglTexture,fe,Mt+un):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,tn.__webglTexture,fe),W!==0?U.blitFramebuffer(Ne,ke,Me,Ae,Je,ct,Me,Ae,U.COLOR_BUFFER_BIT,U.NEAREST):In?U.copyTexSubImage3D(xt,fe,Je,ct,Mt+un,Ne,ke,Me,Ae):U.copyTexSubImage2D(xt,fe,Je,ct,Ne,ke,Me,Ae);Se.bindFramebuffer(U.READ_FRAMEBUFFER,null),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else In?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(xt,fe,Je,ct,Mt,Me,Ae,Te,ut,Ue,pt.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(xt,fe,Je,ct,Mt,Me,Ae,Te,ut,pt.data):U.texSubImage3D(xt,fe,Je,ct,Mt,Me,Ae,Te,ut,Ue,pt):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,fe,Je,ct,Me,Ae,ut,Ue,pt.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,fe,Je,ct,pt.width,pt.height,ut,pt.data):U.texSubImage2D(U.TEXTURE_2D,fe,Je,ct,Me,Ae,ut,Ue,pt);U.pixelStorei(U.UNPACK_ROW_LENGTH,it),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,zs),U.pixelStorei(U.UNPACK_SKIP_ROWS,yn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Pr),fe===0&&H.generateMipmaps&&U.generateMipmap(xt),Se.unbindTexture()},this.initRenderTarget=function(y){ye.get(y).__webglFramebuffer===void 0&&xe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?xe.setTextureCube(y,0):y.isData3DTexture?xe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?xe.setTexture2DArray(y,0):xe.setTexture2D(y,0),Se.unbindTexture()},this.resetState=function(){F=0,O=0,V=null,Se.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Xd=`
varying vec2 uv0;
void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}
`,yl=`
uniform float now, seaState, night, flash;
uniform vec3 sun, strike, haze;
uniform sampler2D noiseTex, skyTex;
uniform vec2 res;
float sat(float v){return clamp(v,0.,1.);}
float sq(float v){return v*v;}
float hash(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float noise(vec2 p){return texture2D(noiseTex,p).r;}
vec3 sky(vec3 d){
 vec2 u=vec2(atan(d.z,d.x)*.159154943+.5,sqrt(sat(d.y)));
 vec3 c=texture2D(skyTex,u).rgb;
 float halo=pow(sat(dot(strike,d)),24.);
 return mix(haze,c,smoothstep(-.12,.025,d.y))+flash*(.27+1.4*halo)*vec3(.68,.86,1.);
}
`,qd=yl+`
precision highp sampler3D;
uniform sampler3D cloud;
uniform float bakeTime;
varying vec2 uv0;
float n(vec3 p){return texture(cloud,p).r;}
float cover(vec3 p){
 float h=sat(p.y);
 p.x+=bakeTime*.012;p.z+=bakeTime*.007;
 vec3 q=p*vec3(.031,.078,.031);
 float large=n(q*.27);
 q.y+=.12*large;
 float shape=.50*n(q*.66)+.24*n(q*1.51)+.16*n(q*3.72)+.10*n(q*7.0);
 float plume=( .54*shape+.46*large+.14*seaState-.494)*6.0;
 return max(0.,plume)*smoothstep(0.,.24,h)*(1.-smoothstep(.57,1.,h));
}
void main(){
 float a=(uv0.x-.5)*6.2831853,y=uv0.y*uv0.y;
 vec3 d=vec3(cos(a)*sqrt(1.-y*y),y,sin(a)*sqrt(1.-y*y));
 float cosSun=max(0.,dot(d,sun)), light=1.-.58*seaState;
 float day=mix(1.,.054,night);
 vec3 zenith=mix(vec3(.075,.195,.285),vec3(.014,.036,.063),seaState);
 vec3 base=mix(vec3(.57,.76,.82)*light,zenith,smoothstep(0.,.72,d.y));
 base+=vec3(1.4,1.25,.98)*pow(cosSun,16.)*light+vec3(2.,1.85,1.33)*pow(cosSun,260.)*light;
 base+=vec3(10.,9.,7.)*smoothstep(.99982,.99997,cosSun);
 float tr=1.,stepSize=1./float(CLOUD_STEPS);
 vec3 sum=vec3(0.);
 float scatter=pow(cosSun,10.);
 float jitter=hash(gl_FragCoord.xy)*.17+.415;
 for(int i=0;i<CLOUD_STEPS;i++){
  float h=(float(i)+jitter)*stepSize;
  vec3 p=d*((.61+h)/max(.024,y));p.y=h;
  float den=cover(p);
  if(den>.004){
   float shadow=cover(p+sun*.38)+.72*cover(p+sun*.83);
   float l=exp(-shadow*2.7);
   float weight=1.-exp(-den*stepSize*9./max(.23,y));
   vec3 cold=vec3(.014,.031,.052)+vec3(.063,.11,.16)*(.2+.85*h)*exp(-shadow*.8);
   vec3 edge=(vec3(.59,.72,.82)+scatter*vec3(1.3,1.17,.99))*l*(1.-.32*seaState);
   sum+=tr*weight*(cold+edge)*light;
   tr*=1.-weight;
   if(tr<.006)break;
  }
 }
 vec3 col=(sum+tr*base)*day*mix(vec3(1.),vec3(.52,.71,1.),night);
 float horizon=exp(-y*(8.+3.*seaState));
 col=mix(col,haze*(1.+pow(cosSun,8.)*.8),horizon);
 gl_FragColor=vec4(col,1.);
}`,Yd=`
varying vec3 ray;
void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}
`,Zd=yl+`
varying vec3 ray;
uniform float seed;
float bolt(vec2 p,float phase,float scale){
 float y=p.y;
 float k=noise(vec2(y*.109,phase))*.082+noise(vec2(y*.49,phase+.31))*.023+noise(vec2(y*2.,phase+.68))*.009;
 float x=abs(p.x+(k-.057)*scale-.13*y);
 return ((1.-smoothstep(.00014,.002,x))*8.+exp(-x*86.)*.83+exp(-x*410.)*2.)*smoothstep(.01,.069,y)*(1.-smoothstep(.24,.41,y));
}
void main(){
 vec3 d=normalize(ray);
 vec3 c=sky(d);
 if(flash>.04&&dot(d,strike)>.68){
  vec2 v=vec2(dot(d,normalize(vec3(-strike.z,0.,strike.x))),d.y);
  float b=bolt(v,seed,1.)+.24*bolt(vec2(v.x-(.24-v.y)*.44,v.y),seed*.4,.7)*(1.-smoothstep(.16,.25,v.y));
  c+=flash*b*vec3(.77,.87,1.);
 }
 gl_FragColor=vec4(c,1.);
}`,Jd=`
uniform sampler2D wakeMap;
uniform vec4 wakeUV;
vec2 tank(vec2 p){
 return (p-wakeUV.xy)*wakeUV.z+.5+.5/vec2(textureSize(wakeMap,0));
}
float coast(vec2 p){
 return 1.-smoothstep(.32,.48,length(p-.5));
}
`,$d=Jd+`
attribute vec2 ring;
uniform vec4 waves[16];
uniform float chop,now;
uniform vec3 boat;
float waveHeight(vec2 uv){
 vec2 h=texture2D(wakeMap,uv).rg;
 return (mix(h.x,h.y,wakeUV.w)*255.-128.)/144.;
}
void wakeSurface(inout vec3 pos,inout vec3 dx,inout vec3 dz){
 vec2 uv=tank(pos.xz);
 float amount=coast(uv);
 if(amount<=0.)return;
 float stepUV=1./float(textureSize(wakeMap,0).x);
 vec2 e=vec2(stepUV,0.);
 vec2 slope=vec2(waveHeight(uv+e)-waveHeight(uv-e),waveHeight(uv+e.yx)-waveHeight(uv-e.yx));
 slope*=amount*.5*wakeUV.z/stepUV;
 pos.y+=waveHeight(uv)*amount;
 dx.y+=dot(dx.xz,slope);
 dz.y+=dot(dz.xz,slope);
}
varying vec3 world,norm;
varying float comp,crest;
void main(){
 // Keep the fine grid close to the hull. Each octave samples a fixed
 // world lattice. Crossing a cell only swaps coincident boundary strips.
 vec2 offset=cameraPosition.xz-boat.xz;
 vec2 center=boat.xz+offset*min(.34,6./max(1.,length(offset)));
 float stride=ring.x;
 vec2 local=center/stride;
 vec2 cell=floor(local)+position.xz;
 // Give every 2x2 block one morph weight to avoid aligning three
 // unconnected samples on a sliver triangle in steep water.
 vec2 d=abs((cell-mod(cell,2.))-local);
 float blend=smoothstep(.58,.91,max(d.x,d.y)/ring.y);
 if(blend>.999)blend=1.;
 // The outer rows land exactly on the next octave's even vertices.
 // Both rings use the same diagonal and the same filtered wave spectrum.
 vec2 grid=(cell-mod(cell,2.)*blend)*stride;
 vec2 delta=abs(grid-center);
 float footprint=max(delta.x,delta.y)*(1.43/ring.y)*smoothstep(13.,38.,distance(grid,boat.xz));
 vec3 pos=vec3(grid.x,0.,grid.y);
 vec3 dx=vec3(1.,0.,0.),dz=vec3(0.,0.,1.);
 float vertical=0.;
 for(int i=0;i<16;i++){
  vec4 w=waves[i];
  float phase=dot(w.xy,grid)-w.z*now+float(i)*2.39996323;
  float k=length(w.xy);
  // Suppress under-sampled harmonics before the grid's Nyquist limit.
  w.w*=1.-smoothstep(1.08,2.73,footprint*k);
  vec2 a=w.xy*(chop*w.w/k);
  float c=cos(phase),s=sin(phase);
  pos.xz-=a*s;pos.y+=w.w*c;
  vec3 dp=vec3(-a.x*c,-w.w*s,-a.y*c);
  dx+=dp*w.x;dz+=dp*w.y;
  vertical+=w.z*w.w*s;
 }
 comp=1.-(dx.x*dz.z-dx.z*dz.x);
 wakeSurface(pos,dx,dz);
 norm=normalize(cross(dz,dx));crest=vertical;world=pos;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,Kd=yl+Jd+`
uniform sampler2D dryTex,depthTex;
uniform vec3 boat, look, lamp, lampDir, threat;
uniform float wake, beam, boatLen, lampOn, monster, fog, nearZ,farZ;
uniform int tracing;
uniform bool relief;
uniform mat4 vp,invVP;
varying vec3 world,norm;
varying float comp,crest;
float viewDepth(float z){return nearZ*farZ/(farZ-z*(farZ-nearZ));}
vec3 unproject(vec2 uv,float z){
 vec4 p=invVP*vec4(uv*2.-1.,z*2.-1.,1.);return p.xyz/p.w;
}
float swell(vec2 p){
 vec2 w=vec2(.0024,-.0043)*now;
 vec2 q=vec2(p.x*.74+p.y*.6,p.y*.74-p.x*.6);
 return .49*noise(p*.0037+w)+.28*noise(q*.0081-w*1.7)+.15*noise(p*.017-w*.42)+.08*noise(q*.041+w*.22);
}
vec3 traceRay(vec3 origin,vec3 d,vec3 miss,float stride,out vec2 hit,out float distanceHit){
 hit=vec2(-1.);distanceHit=220.;
 vec3 dir=mat3(viewMatrix)*d;
 float z=-(viewMatrix*vec4(origin,1.)).z;
 float l=stride*(.72+.43*hash(gl_FragCoord.xy));
 float last=0.;
 for(int i=0;i<18;i++){
  vec4 q=vp*vec4(origin+d*l,1.);
  if(q.w<=.01)break;
  vec2 p=q.xy/q.w*.5+.5;
  if(min(min(p.x,p.y),min(1.-p.x,1.-p.y))<.002)break;
  float diff=z-dir.z*l-viewDepth(texture2D(depthTex,p).r);
  if(diff>0.&&diff<max(.49,l*.37)){
   for(int j=0;j<3;j++){
    float mid=(last+l)*.5;
    vec4 b=vp*vec4(origin+d*mid,1.);
    vec2 uv=b.xy/b.w*.5+.5;
    if(z-dir.z*mid>viewDepth(texture2D(depthTex,uv).r)){l=mid;p=uv;}else last=mid;
   }
   hit=p;distanceHit=l;
   vec2 border=min(p,1.-p);
   return mix(miss,texture2D(dryTex,p).rgb,smoothstep(.003,.055,min(border.x,border.y)));
  }
  last=l;l=l*1.38+stride;
 }
 return miss;
}
vec3 shadePath(vec2 uv,vec3 incident,vec3 bounce){
 float z=texture2D(depthTex,uv).r;
 vec3 p=unproject(uv,z);
 vec2 ex=vec2(1./res.x,0.),ey=vec2(0.,1./res.y);
 vec3 x=unproject(uv+ex,texture2D(depthTex,uv+ex).r)-p;
 vec3 y=unproject(uv+ey,texture2D(depthTex,uv+ey).r)-p;
 vec3 n=normalize(cross(x,y));if(dot(n,incident)>0.)n=-n;
 float phi=6.283185*hash(gl_FragCoord.xy+19.);
 float k=hash(gl_FragCoord.yx+71.);
 vec3 t=normalize(cross(n,abs(n.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.)));
 vec3 d=normalize(sqrt(k)*(cos(phi)*t+sin(phi)*cross(n,t))+n*sqrt(1.-k));
 vec2 h;float len;
 vec3 indirect=traceRay(p+n*.12,d,sky(d),.25,h,len);
 return bounce*(.94+.26*min(indirect,vec3(1.65)));
}
void main(){
 vec2 uv=gl_FragCoord.xy/res;
 vec3 V=normalize(cameraPosition-world);
 float dist=length(cameraPosition-world);
 vec2 xz=world.xz;
 vec2 detail=xz+norm.xz*1.12;
 // At grazing angles a single fragment can span several metres of sea.
 // Filter small ripples there while leaving the geometric swell intact.
 float span=length(fwidth(xz));
 float fade=(1.-smoothstep(42.,232.,dist))*(1.-smoothstep(.32,2.36,span));
 if(relief&&dist<75.){
  vec2 stepUV=V.xz/max(.24,V.y)*.023*(.3+seaState)*fade*(1.-smoothstep(42.,75.,dist));
  for(int i=0;i<5;i++){
   float amount=clamp(swell(detail)*5.-float(i),0.,1.);
   detail-=stepUV*amount;
  }
 }
 float h=swell(detail);
 float dx=swell(detail+vec2(.13,0.))-h, dz=swell(detail+vec2(0.,.13))-h;
 vec3 N=normalize(norm+vec3(-dx,0.,-dz)*(.55+seaState*.72)*(1.41*fade));
 if(dot(N,V)<.02)N=normalize(N+V*(.035-dot(N,V)));
 float cosV=sat(dot(N,V)),F=.021+.979*pow(1.-cosV,5.);
 vec3 R=reflect(-V,N);R.y=max(.012,abs(R.y));
 vec3 env=sky(R);
 float day=1.-night*.93;
 vec3 light=vec3(.86,.97,1.)*day*(1.04-.64*seaState)+vec3(.63,.78,1.)*flash;
 float facing=sat(dot(N,sun));
 float exponent=mix(750.,114.,seaState);
 float spread=1.+min(4.,.084*exponent*dot(fwidth(N),fwidth(N)))*(1.-fade);
 float glint=pow(sat(dot(R,sun)),exponent/spread)/spread;
 vec3 spec=env*(.72+.12*fade)+glint*light*(1.-seaState)*2.5;
 if(tracing>0&&dist<110.&&R.y<.98){
  vec2 hit;float len;
  if(tracing>1){
   vec2 xi=vec2(hash(gl_FragCoord.xy*.6),hash(gl_FragCoord.yx*1.2))-.5;
   R=normalize(R+vec3(xi.x,0.,xi.y)*.018);
  }
  vec3 reflection=traceRay(world+N*.08,R,spec,.24,hit,len);
  if(hit.x>=0.&&tracing==2&&len<52.)reflection=shadePath(hit,R,reflection);
  spec=mix(spec,reflection,1.-smoothstep(76.,110.,dist));
 }
 // Thin crests transmit more backlight. Darker absorption down the trough.
 float trans=pow(sat(dot(-V,sun)*.55+.49),3.);
 float thin=smoothstep(.07,.54,comp+.06*world.y+.018*crest);
 vec3 deep=vec3(.0021,.024,.036)*(1.-.46*seaState);
 vec3 body=deep+vec3(.004,.064,.071)*(.2+.8*facing);
 body+=vec3(.025,.34,.32)*thin*(.26+trans*1.75);
 body*=light;
 vec3 below=body;
 float sceneZ=viewDepth(texture2D(depthTex,uv).r);
 float gap=max(0.,sceneZ-1./gl_FragCoord.w);
 if(dist<145.&&(gap<94.||monster>.01||distance(boat.xz,xz)<boatLen)){
  vec2 q=uv+N.xz*.017*sat(gap);
  float thick=viewDepth(texture2D(depthTex,q).r)-1./gl_FragCoord.w;
  if(thick<0.){q=uv;thick=gap;}
  vec3 refracted=texture2D(dryTex,q).rgb;
  if(tracing>0&&(gap<35.||distance(world,threat)<38.)){
   vec2 hit;float len;
   vec3 ray=refract(-V,N,.7502);
   vec3 c=traceRay(world-N*.075,ray,body,.21,hit,len);
   if(hit.x>0.){refracted=c;thick=len;}
  }
  if(thick<70.)below=mix(body,refracted,exp(-vec3(.23,.102,.087)*max(0.,thick))*.92);
 }
 vec3 color=mix(below,spec,F);
 vec2 rel=xz-boat.xz;
 vec2 side=vec2(-look.z,look.x);
 float off=abs(dot(side,rel)),z=-dot(rel,look.xz);
 float keel=length(vec2(off/beam,z/boatLen)*2.);
 float contact=exp(-max(0.,keel-.95)*4.7)*exp(-abs(world.y-boat.y)*.33);
 color*=1.-.62*contact;
 // A shaped, moving beam hits the surface and brightens spray.
 vec3 lr=world-lamp;float ld=length(lr);
 float hotspot=lampOn*smoothstep(.94,.999,dot(normalize(lr),lampDir))*exp(-ld*.061)*(.47+.62*night)*(.52+.77*facing);
 color+=vec3(.61,.79,.76)*hotspot*(.13+.32*abs(N.y));
 color+=vec3(.99,.57,.25)*contact*.062*(.35+.65*night)*h;
 // Residual bubbles are carried by the water. A small amount of hull
 // aeration connects the displaced wave smoothly to the moving waterline.
 float bowWidth=beam*(.46-.36*smoothstep(.025,.5,-z/boatLen));
 float shoulder=exp(-sq((off-bowWidth)/(.14*beam)));
 float spray=shoulder*(1.-smoothstep(.26,.55,abs(z/boatLen)))*(.19+.41*wake)*exp(-abs(world.y-boat.y)*.66);
 vec2 churn=tank(xz+norm.xz*.42+vec2(h-.5,dx-dz)*1.14);
 vec2 bubbles=texture2D(wakeMap,churn).ba;
 float trail=mix(bubbles.x,bubbles.y,wakeUV.w)*coast(churn);
 vec2 ridges=texture2D(wakeMap,tank(xz)).rg;
 float breaker=(mix(ridges.x,ridges.y,wakeUV.w)*255.-128.)/144.;
 float froth=smoothstep(.023,.134,abs(breaker))*coast(churn);
 float moving=length(world.xz-threat.xz);
 float breach=monster*exp(-abs(moving-6.)*.22);
 // An approaching body blocks diffuse skylight below the ripples.
 float shadow=(1.-smoothstep(2.,18.,moving+h*2.))*(1.-smoothstep(1.,22.,world.y-threat.y));
 color*=1.-.55*shadow*(1.-F);
 vec2 uvF=detail*.006+vec2(-.005,.002)*now;
 float f=noise(uvF+h*.007)*.46+noise(uvF*2.8)*.31+noise(uvF*9.1)*.15+noise(uvF*18.)*.08;
 float peak=comp+.072*crest+.21*(h-.5)*fade+.11*seaState*mix(.5,noise(xz*.012+now*.004),fade);
 float foam=smoothstep(.22,.59,peak+.084*seaState)+spray+breach+.56*froth;
 float bubbleNoise=.65*(f-.5)+.35*(h-.5);
 // Keep translucent, aerated water between the breaking white caps.
 float wash=(.22+.78*smoothstep(.08,.87,trail+2.45*bubbleNoise))*smoothstep(0.,.56,trail);
 float cover=smoothstep(.16,.66,foam+(f-.54)*2.07*fade)*sat(foam*1.7);
 cover+=wash*(1.-cover);
 color=mix(color,vec3(.045,.26,.285)*light,(.52*sqrt(trail)+.14*froth)*(1.-F));
 color=mix(color,(light+hotspot*vec3(.91,1.,.91))*vec3(.65,.79,.84)*(.34+.84*f)*(.63+.46*facing),cover);
 if(!gl_FrontFacing)color=mix(vec3(.004,.043,.052)*day,below,.47);
 vec3 mist=haze+flash*vec3(.201,.26,.34);
 color=mix(mist,color,exp(-dist*fog));
 gl_FragColor=vec4(max(color,vec3(0.)),1.);
}`,jd=yl+`
uniform sampler2D frameTex;
uniform float lens, rain, wash, expScale, immersion;
uniform bool bloom;
varying vec2 uv0;
vec3 drops(vec2 p, float scale,float bias){
 p*=scale;
 vec2 key=floor(p);
 float f=hash(key+31.7),t=now*(.089+f*.085)+f*13.;
 vec2 offset=vec2((hash(key)-.5)*.57,(f-.5)*.46+.25*pow(fract(t),6.));
 float r=mix(.065,.247,f)*smoothstep(0.,.08,fract(t))*(1.-smoothstep(.6,1.,fract(t)));
 // Keep the refracting rim inside each lens cell as drops slide off.
 vec2 bound=vec2(.489,.497)-r*vec2(1.,1./.84);
 vec2 q=fract(p)-.5+clamp(offset,-bound,bound);
 q.x+=sin(q.y*24.+f*34.)*.007;
 q.y*=.84;
 float k=1.-smoothstep(.74,1.,length(q)/max(.001,r));
 k*=step(hash(key+7.),bias);
 return vec3((q/max(.002,r))*k,k);
}
float streak(vec2 p,float z){
 p=vec2(p.x+p.y*.23,p.y);
 p=p*vec2(175.,8.)*z+vec2(now*.4,now*15.*z);
 float k=hash(floor(p));
 vec2 uv=fract(p);
 return (1.-smoothstep(.016,.12,abs(uv.x-.5)))*sin(uv.y*3.14159)*step(.78,k)*k;
}
vec3 filmic(vec3 x){
 x=max(vec3(0.),x);
 return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);
}
void main(){
 vec2 p=uv0-.5,pix=1./res,uv=uv0;
 vec2 v=p*vec2(res.x/res.y,1.);
 float drop=0.,rim=0.;
 if(lens>0.&&(rain+wash)>.02){
  float density=lens*sat(.49*rain+.73*wash);
  vec3 d=drops(v,12.,density*.46)+drops(v+.293,26.,density*.75)+drops(v+.672,49.,.33*density);
  drop=d.z;rim=pow(sat(length(d.xy)),3.);
  uv-=d.xy*.012;
  uv+=vec2(noise(v*.06+now*.009),noise(v*.075-now*.012))*.006*wash;
 }
 if(immersion>.0)uv+=.005*immersion*sin(uv.yx*54.+now);
 vec3 col=texture2D(frameTex,uv).rgb;
 // Edge-aware subpixel resolve for thin rails and bright wavelets.
 vec3 lo=texture2D(frameTex,uv-pix*.6).rgb;
 vec3 hi=texture2D(frameTex,uv+pix*.6).rgb;
 vec3 left=texture2D(frameTex,uv+pix*vec2(-.6,.6)).rgb;
 vec3 right=texture2D(frameTex,uv+pix*vec2(.6,-.6)).rgb;
 vec3 avg=(lo+hi+left+right)*.25;
 float edge=length(col-avg)/(.12+length(avg));
 col=mix(col,avg,.44*smoothstep(.06,.6,edge));
 if(bloom){
  vec3 glow=vec3(0.);
  for(int i=0;i<8;i++){
   float a=2.39996323*float(i);
   vec3 sampleCol=texture2D(frameTex,uv+pix*vec2(cos(a),sin(a))*(2.+1.67*float(i))).rgb;
   glow+=max(vec3(0.),min(vec3(3.),sampleCol-.68));
   if(drop>.1)col=mix(col,sampleCol,.036);
  }
  col+=glow*.043;
 }
 col=col*(1.-.12*drop)+(.054*rim+.017*max(0.,drop-rim))*vec3(.74,.89,1.)*(1.-.78*night+flash);
 if(rain>.03){
  float water=streak(v,1.2)*.048+streak(v+.413,.61)*.038;
  col+=rain*water*vec3(.63,.79,.94)*(1.-.78*night+flash);
 }
 col=mix(col,col*vec3(.25,.64,.72)+vec3(.001,.022,.032)*(1.-.82*night),immersion);
 float vin=1.-.77*dot(p,p);
 col=filmic(col*expScale*vin);
 col=mix(vec3(dot(col,vec3(.212,.715,.073))),col,1.015);
 col+=vec3(.001,.002,.003)+.003*(hash(gl_FragCoord.xy+mod(now*39.,13.))-.5);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`,Qd=`
uniform sampler2D dryTex,depthTex;
varying vec2 uv0;
void main(){gl_FragDepth=texture2D(depthTex,uv0).r;gl_FragColor=texture2D(dryTex,uv0);}
`;var ji=1/90,si=9.81,T_=2*Math.PI,E_=2.39996323,Ht=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ef=i=>Number.isFinite(i)?Ht(i,-1,1):0;function Ai(i,e,t){let n=Ht((t-i)/(e-i));return n*n*(3-2*n)}var rf=[[158,-12,.26,2.24],[121,14,.21,2.2],[92,20,.2,1.66],[78,-34,.14,1.55],[65,41,.13,1.34],[49,-9,.11,1],[40,63,.08,.817],[34,-56,.065,.68],[26,5,.05,.59],[21,90,.045,.45],[17,-21,.035,.335],[13.4,48,.026,.26],[10,-42,.022,.18],[7.5,9,.015,.125],[5.6,80,.011,.098],[4.1,-18,.008,.064]];function af(i=.5){let e=rf.map(([t,n])=>{let s=T_/t,r=n*Math.PI/180;return new Ke(s*Math.sin(r),s*Math.cos(r),Math.sqrt(si*s),0)});return Is({waves:e,chop:0,storm:-1},i)}function Is(i,e){let t=Ht(e);if(i.storm===t)return i;i.storm=t;let n=0,s=0,r=0;for(let o=0;o<16;o++){let l=i.waves[o],c=rf[o];l.w=c[2]+(c[3]-c[2])*t;let u=l.w/Math.hypot(l.x,l.y);n+=u*l.x*l.x,s+=u*l.x*l.y,r+=u*l.y*l.y}let a=(n+r+Math.hypot(n-r,2*s))*.5;return i.chop=Math.min(.96,.945/a),i}function of(){return{height:0,normal:new z,velocity:new z,compression:0,u:0,v:0,ay:0}}function ri(i,e,t,n,s=of()){let r=i.waves,a=i.chop,o=e,l=t;Number.isFinite(s.x)&&Math.abs(e-s.x)+Math.abs(t-s.z)<2&&Math.abs(n-s.t)<.1&&(o+=s.u-s.x,l+=s.v-s.z);for(let c=0;c<7;c++){let u=1,d=0,h=1,f=o-e,g=l-t,x=0,m=0,p=0,b=0,T=0,M=0,L=0;for(let O=0;O<16;O++){let V=r[O],S=V.x,v=V.y,D=V.z,X=S*o+v*l-D*n+O*E_,P=V.w*Math.sin(X),N=V.w*Math.cos(X),ne=a*si/(D*D),$=ne*P,oe=ne*N,J=oe*D;f-=S*$,g-=v*$,x+=N,u-=S*S*oe,d-=S*v*oe,h-=v*v*oe,m-=S*P,p-=v*P,b+=S*J,T+=D*P,M+=v*J,L-=D*D*N}let F=u*h-d*d;if(f*f+g*g<1e-11||c===6)return s.height=x,(s.normal??(s.normal=new z)).set(d*p-h*m,F,d*m-u*p).normalize(),(s.velocity??(s.velocity=new z)).set(b,T,M),s.compression=1-F,s.ay=L,s.x=e,s.z=t,s.t=n,s.u=o,s.v=l,s;o-=(h*f-d*g)/F,l-=(u*g-d*f)/F}}var Sl=[{length:12.8,beam:4.1,draft:1.05,freeboard:1.22,maxSpeed:14.8,thrust:3.68,lift:.21,yaw:.48,rollRadius:.38,reserve:2.46,response:1.75},{length:19.6,beam:6.1,draft:1.65,freeboard:2.03,maxSpeed:7.45,thrust:1.55,lift:.045,yaw:.3,rollRadius:.41,reserve:2.22,response:1.08},{length:8.6,beam:3,draft:.55,freeboard:.39,maxSpeed:21.4,thrust:5.52,lift:.33,yaw:.73,rollRadius:.365,reserve:2.87,response:2.6}];function A_(i){let e=[];for(let[t,n,s]of[[-.43,.132,.61],[-.25,.22,.88],[0,.296,1],[.25,.22,.98],[.43,.132,.88]])for(let r of[-1,0,1])e.push({x:i.beam*r*.395*s,z:i.length*t,weight:n*(r?.31:.38),water:of(),last:1});return e}function lf(i=0){let e=Sl[i]||Sl[0];return{index:i,p:new z,v:new z,q:new Dn,w:new z,throttle:0,rudder:0,speed:0,roll:0,pitch:0,slam:0,impact:0,wet:0,wake:0,surge:0,bow:0,immersion:0,air:!1,capsize:!1,inverted:0,impactDelay:.65,length:e.length,beam:e.beam,draft:e.draft,maxSpeed:e.maxSpeed,probes:A_(e)}}var C_=new z(1,0,0),vh=new z(0,1,0),cf=new z(0,0,-1),Gt=new z,mn=new z,wt=new z,tf=new z,R_=new Ze;function yh(i){Gt.copy(C_).applyQuaternion(i.q),mn.copy(vh).applyQuaternion(i.q),wt.copy(cf).applyQuaternion(i.q)}function hf(i){yh(i),i.speed=wt.dot(i.v),i.roll=Math.atan2(-Gt.y,mn.y),i.pitch=Math.asin(Ht(wt.y,-1,1))}function bl(i,e,t=0){yh(i),wt.y=0,wt.lengthSq()<1e-6&&wt.copy(cf),wt.normalize(),Gt.crossVectors(wt,vh).normalize();let n=0,s=0,r=0,a=0,o=0;i.v.set(0,0,0);for(let l of i.probes){let{x:c,z:u,weight:d,water:h}=l;ri(e,i.p.x+Gt.x*c-wt.x*u,i.p.z+Gt.z*c-wt.z*u,t,h),n+=d*h.height,s+=d*c*h.height,r+=d*u*h.height,a+=d*c*c,o+=d*u*u,i.v.addScaledVector(h.velocity,d),l.last=1}return mn.copy(vh).addScaledVector(Gt,-s/a).addScaledVector(wt,r/o).normalize(),Gt.crossVectors(wt,mn).normalize(),tf.crossVectors(Gt,mn).normalize(),i.q.setFromRotationMatrix(R_.makeBasis(Gt,mn,tf)),i.p.y=n,i.w.set(0,0,0),i.air=i.capsize=!1,i.inverted=i.slam=i.impact=i.wet=i.wake=i.surge=i.bow=i.immersion=0,i.impactDelay=.65,hf(i),i}function uf(i,e,t=0){return i.throttle=i.rudder=0,bl(i,e,t)}var ii=new z,Rs=new z,vr=new z,pa=new z,nf=new z,fa=new z,Ml=new z,df=new z,sf=new z,I_=new Dn;function _h(i,e){pa.add(i),vr.add(df.crossVectors(e,i))}function P_(i,e,t,n,s){let r=Sl[i.index]||Sl[0],a=r.length,o=r.beam,l=r.draft;yh(i),i.throttle+=((i.capsize?0:ef(e.throttle))-i.throttle)*(1-Math.exp(-r.response*s)),i.rudder+=((i.capsize?0:ef(e.steer))-i.rudder)*(1-Math.exp(-5.6*s)),pa.set(0,-si,0),vr.set(0,0,0),Ml.set(0,0,0);let c=0,u=0,d=0,h=0,f=0,g=0,x=0,m=1.18*Math.sqrt(si/l),p=Ai(.12,.82,mn.y),b=r.lift*Ht(i.speed/r.maxSpeed)**2*p;for(let Qe of i.probes){let{x:et,z:He,weight:te,water:re}=Qe;ii.copy(Gt).multiplyScalar(et).addScaledVector(wt,-He),ri(t,i.p.x+ii.x,i.p.z+ii.z,n,re);let we=re.height-i.p.y-ii.y,Ie=Ht(1+we/l,0,r.reserve),Ce=Qe.last;if(Qe.last=Ie,Ie<=0)continue;let ze=Ai(0,.7,Ie);c+=te*ze,Ml.addScaledVector(re.velocity,te*ze),He>a*.38&&(d+=te*ze/.132),He<-a*.38&&(h+=te*ze/.132),fa.crossVectors(i.w,ii).add(i.v).sub(re.velocity);let ht=-fa.dot(re.normal),U=(1-Ai(.03,.77,Ce))*Ai(0,.26,Ie),ge=Ai(.23,.62,re.compression),_e=Ht(ht-1.7,0,12),pe=U*_e*_e*(.76+.55*ge)/l;x+=te*ze*_e*_e*(1-He/a)*(.014+.032*U)/l,f=Math.max(f,Ai(3.4,12,ht)*Math.max(U,ge*.39)),u+=te*Ai(.6*r.freeboard,1.45*r.freeboard,we),g+=te*ge*Ht(ht/6);let Se=si*b*ze*(1-He/a),Oe=si*Ie+Ht(re.ay,-si,si)*.28*ze+Se,ye=m*ze*Ht(ht,-7,11),xe=te*Ht(Oe+ye+pe,-.1*si*ze,7.6*si);Rs.copy(re.normal).multiplyScalar(xe*(.64+.13*ge)),Rs.y=xe,_h(Rs,ii)}c>.001&&Ml.divideScalar(c),i.air=c<.014,fa.subVectors(i.v,Ml);let T=fa.dot(wt),M=fa.dot(Gt),L=Ht(Math.abs(T)/r.maxSpeed,0,1.5),F=Ai(.03,.81,d)*p;i.immersion=F,i.bow=Ai(.03,.81,h)*p,i.surge=T;let O=i.throttle*(i.throttle<0?.53:1),V=r.thrust*O*F,v=-(r.thrust*(.18+.82*L)*T/r.maxSpeed)*c*(T<0?1.58:1)-x*Ht(T/12,-1.5,1.5),D=-M*(.64+Math.min(Math.abs(M),7)*.32+1.42*L)*c;Rs.copy(Gt).multiplyScalar(D).addScaledVector(wt,v),_h(Rs,ii.copy(mn).multiplyScalar(-.31*l));let X=Ht(.72*T/r.maxSpeed+.28*O,-1,1),P=-i.rudder*X*F*r.yaw*a*.48;Rs.copy(wt).multiplyScalar(V).addScaledVector(Gt,P),ii.copy(wt).multiplyScalar(-.405*a).addScaledVector(mn,-.65*l),_h(Rs,ii),pa.x+=t.storm*t.storm*.126-.007*i.v.x,pa.z+=t.storm*t.storm*.25-.007*i.v.z;let N=a*a*.073+l*l*.11,ne=a*a*.079+o*o*.078,$=(o*r.rollRadius)**2,oe=i.w.dot(Gt),J=i.w.dot(mn),ue=i.w.dot(wt);sf.copy(Gt).multiplyScalar(oe*N).addScaledVector(mn,J*ne).addScaledVector(wt,ue*$),vr.sub(df.crossVectors(i.w,sf));let de=.25+.4*c;nf.copy(Gt).multiplyScalar(vr.dot(Gt)/N-oe*de).addScaledVector(mn,vr.dot(mn)/ne-J*(.08+c*(.86+1.22*L))).addScaledVector(wt,vr.dot(wt)/$-ue*(de+.16)),i.w.addScaledVector(nf,s).clampLength(0,4);let Ee=i.w.length();Ee>1e-7&&i.q.premultiply(I_.setFromAxisAngle(ii.copy(i.w).divideScalar(Ee),Ee*s)).normalize(),i.v.addScaledVector(pa,s),i.p.addScaledVector(i.v,s),hf(i),i.inverted=mn.y<-.08?i.inverted+s:Math.max(0,i.inverted-2*s),i.inverted>=1.1&&(i.capsize=!0),i.impactDelay=Math.max(0,i.impactDelay-s);let Re=Ht(Math.max(f,g*.91));!i.impactDelay&&Re>.11&&(i.impact=Re,i.impactDelay=.6),i.slam=Math.max(Re,i.slam*Math.exp(-3.7*s)),i.wet=Math.max(Ht(u*3.5+g+.52*Re),i.wet*Math.exp(-1.63*s)),i.wake+=(Ht((.77*L+.23*Math.abs(O))*c)-i.wake)*(1-Math.exp(-3.9*s))}function ff(i,e,t,n,s=ji){if(i.impact=0,!(s>0))return i;let r=Math.max(1,Math.ceil(s/ji-1e-10)),a=s/r;for(let o=0;o<r;o++)P_(i,e,t,n+o*a,a);return i}var st=352,Tn=.46,wl=1/30,yr=st*st,ma=i=>Math.min(1,Math.max(0,i)),pf=()=>({h:new Float32Array(yr),v:new Float32Array(yr),f:new Float32Array(yr)}),Mh=()=>({x:0,z:0,fx:0,fz:-1,speed:0,drive:0,power:0,bow:0,stern:0,slam:0});function L_(i,e){let{x:t,y:n,z:s,w:r}=e.q,a=-2*(r*n+t*s),o=2*(t*t+n*n)-1,l=1/Math.max(1e-4,Math.hypot(a,o));i.x=e.p.x,i.z=e.p.z,i.fx=a*l,i.fz=o*l,i.speed=e.surge,i.power=e.air?0:e.wake,i.drive=e.throttle,i.bow=e.bow,i.stern=e.immersion,i.slam=e.slam}var Tl=class{constructor(){this.a=pf(),this.b=pf(),this.bytes=new Uint8ClampedArray(yr*4),this.empty=new Uint32Array(this.bytes.buffer),this.tex=new Xi(new Uint8Array(this.bytes.buffer),st,st,on,$t),this.tex.magFilter=this.tex.minFilter=Ft,this.uv=new Ke(0,0,1/(st*Tn),0),this.last=Mh(),this.next=Mh(),this.p=Mh(),this.sponge=new Float32Array(yr);for(let e=0;e<st;e++)for(let t=0;t<st;t++){let n=Math.min(e,t,st-1-t,st-1-e);this.sponge[e*st+t]=1-.38*ma(1-n/36)**2}this.reset()}reset(){for(let e of[this.a,this.b])e.h.fill(0),e.v.fill(0),e.f.fill(0);this.empty.fill(new Uint32Array(new Uint8Array([128,128,0,0]).buffer)[0]),this.uv.w=0,this.time=NaN,this.lastT=NaN,this.live=!1,this.tex.needsUpdate=!0}push(e,t,n,s,r){let{h:a,v:o,f:l}=this.b,c=this.bytes,u=e/Tn-this.cx+st/2,d=t/Tn-this.cz+st/2,h=n/Tn,f=1/(h*h),g=Math.max(1,Math.floor(u-h)),x=Math.min(st-2,Math.ceil(u+h)),m=Math.min(st-2,Math.ceil(d+h));for(let p=Math.max(1,Math.floor(d-h));p<=m;p++)for(let b=g;b<=x;b++){let T=((b-u)**2+(p-d)**2)*f;if(T>=1)continue;let M=p*st+b,L=1-T,F=s*L*L*(1-4*T);o[M]+=F,a[M]+=F,l[M]+=(1-l[M])*r*L*L,c[4*M+1]=128+a[M]*144,c[4*M+3]=l[M]*255}}emit(e,t,n){let s=t.beam,r=t.length,a=ma(Math.abs(e.speed)/t.maxSpeed),l=e.power*ma(Math.abs(e.speed)*.54),c=Math.abs(e.drive)*e.stern,u=.3+.7*a,d=Math.min(1.72,(t.maxSpeed/14.8)**1.5*(4.1/s)**1.4),h=e.bow*(l*u+.22*e.slam),f=e.stern*l*u,g=.88+.12*Math.sin(8.9*n+Math.sin(n*5.4)),x=-e.fz,m=e.fx;for(let p of[-1,1]){let b=e.x+p*x*s*.255,T=e.z+p*m*s*.255;this.push(b+e.fx*r*.32,T+e.fz*r*.32,s*.54,.073*h*d,.202*h),this.push(b-e.fx*r*.39,T-e.fz*r*.39,s*.45,-.041*f*d,.118*f);let M=p*s*(.148+.025*Math.sin(7*n+p)),L=.32*c+.075*f;this.push(e.x-e.fx*r*.477+x*M,e.z-e.fz*r*.477+m*M,s*.34,.017*L*d*Math.sin(15*n+p),L*g)}}tick(e,t,n){let s=Math.round(e.x/Tn),r=Math.round(e.z/Tn),a=s-this.cx,o=r-this.cz,l=o*st+a,c=Math.max(1,1-a),u=Math.min(st-1,st-1-a),d=Math.max(1,1-o),h=Math.min(st-1,st-1-o);this.cx=s,this.cz=r,this.uv.x=s*Tn,this.uv.y=r*Tn;let{h:f,v:g,f:x}=this.a,{h:m,v:p,f:b}=this.b,T=this.bytes,M=this.sponge,F=(Math.max(3.45,Math.min(6.1,t.maxSpeed*.325))*wl/Tn)**2;if(a||o){let V=this.empty[0],S=(v,D)=>{m.fill(0,v,D),p.fill(0,v,D),b.fill(0,v,D),this.empty.fill(V,v,D)};if(o<0&&S(0,d*st),o>0&&S(h*st,yr),a)for(let v=d;v<h;v++){let D=v*st;a<0?S(D,D+c):S(D+u,D+st)}}for(let V=d;V<h;V++){let S=V*st+u;for(let v=V*st+c;v<S;v++){let D=v+l,X=f[D],P=x[D],N=M[v],ne=f[D-1]+f[D+1]+f[D-st]+f[D+st]-4*X,$=g[D-1]+g[D+1]+g[D-st]+g[D+st]-4*g[D],oe=(.978*g[D]+.047*$+F*ne)*N,J=(X+oe)*N,ue=x[D-1]+x[D+1]+x[D-st]+x[D+st]-4*P,de=Math.max(0,-ne-.024)*.36+Math.max(0,Math.abs(J)-.06)*.105,Ee=Math.min(1,(P+.067*ue+de*(1-P))*.982)*N;m[v]=J,p[v]=oe,b[v]=Ee;let Re=4*v;T[Re]=128+144*X,T[Re+1]=128+144*J,T[Re+2]=255*P,T[Re+3]=255*Ee}}this.emit(e,t,n);let O=this.a;this.a=this.b,this.b=O}update(e,t){let n=this.p,s=this.last,r=this.next;if(L_(r,e),this.live&&(t<this.lastT-1e-5||t-this.lastT>.45||Math.hypot(r.x-s.x,r.z-s.z)>28)&&this.reset(),!this.live){if(r.power<.014&&Math.abs(r.drive)<.025&&r.slam<.05)return;this.live=!0,this.time=this.lastT=t,this.cx=Math.round(r.x/Tn),this.cz=Math.round(r.z/Tn),this.uv.x=this.cx*Tn,this.uv.y=this.cz*Tn,Object.assign(s,r)}let a=!1;for(;this.time+wl<=t+1e-9;){this.time+=wl;let o=ma((this.time-this.lastT)/Math.max(1e-7,t-this.lastT));for(let l in n)n[l]=s[l]+(r[l]-s[l])*o;this.tick(n,e,this.time),a=!0}a&&(this.tex.needsUpdate=!0),this.uv.w=ma((t-this.time)/wl),this.lastT=t,Object.assign(s,r)}};var jt=z,mf=Ki.clamp;function gf(i){let e=31181,t=i?64:256,n=new Uint8Array(i?t*t*t:t*t);for(let r=0;r<n.length;r++)e=Math.imul(e,1664525)+1013904223>>>0,n[r]=e>>>24;let s=i?new ir(n,t,t,t):new Xi(n,t,t);return s.format=oa,s.type=$t,s.minFilter=i?Ft:Bc,s.magFilter=Ft,s.generateMipmaps=!i,s.wrapS=s.wrapT=s.wrapR=vi,s.needsUpdate=!0,s}function D_(i){let e=[26,38,54,76][i],t=[.34375,.234375,.171875,.1171875][i],n=2*e+1,s=9,r=n*n+(s-1)*(n*n-(e-1)*(e-1)),a=new Float32Array(r*3),o=new Float32Array(r*2),l=new(r>65535?Uint32Array:Uint16Array)(6*e*e*(4+3*(s-1))),c=new Uint32Array(n*n),u=0,d=0;for(let f=0;f<s;f++){let g=f?e/2:0;for(let x=-e;x<=e;x++)for(let m=-e;m<=e;m++){if(Math.abs(m)<g&&Math.abs(x)<g)continue;let p=(x+e)*n+m+e;if(c[p]=u,a[3*u]=m,a[3*u+2]=x,o[2*u]=t*(1<<f),o[2*u+1]=e,u++,m===-e||x===-e||m>-g&&m<=g&&x>-g&&x<=g)continue;let b=c[p-n-1],T=c[p-n],M=c[p-1],L=c[p];l[d++]=b,l[d++]=M,l[d++]=T,l[d++]=T,l[d++]=M,l[d++]=L}}let h=new Ot;return h.setAttribute("position",new Ct(a,3)),h.setAttribute("ring",new Ct(o,2)),h.setIndex(new Ct(l,1)),h}var Sh=class{constructor(e){this.capacity=1350,this.i=0;let t=this.list=Array.from({length:this.capacity},()=>({p:new jt,v:new jt,life:0})),n=new Ot;this.pos=new vt(new Float32Array(t.length*3),3),this.size=new vt(new Float32Array(t.length),1),this.alpha=new vt(new Float32Array(t.length),1),n.setAttribute("position",this.pos),n.setAttribute("radius",this.size),n.setAttribute("fade",this.alpha);let s=new Jt({transparent:!0,depthWrite:!1,uniforms:{span:{value:720},tone:{value:new Ge}},vertexShader:`attribute float radius,fade; varying float alpha; uniform float span;
   void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(radius*span/max(1.,-p.z),1.,104.);alpha=fade;}`,fragmentShader:"varying float alpha;uniform vec3 tone;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(d>1.)discard;gl_FragColor=vec4(tone,alpha*(1.-d)*(1.-d));}"});this.cloud=new gs(n,s),this.cloud.frustumCulled=!1,e.add(this.cloud)}burst(e,t,n,s){for(let r=0;r<s;r++){let a=this.list[this.i++%this.capacity],o=Math.random();a.p.copy(e),a.p.x+=(Math.random()-.5)*.85,a.p.z+=(Math.random()-.5)*.85,a.v.set((Math.random()-.5)*5,Math.random()*4,(Math.random()-.5)*5).multiplyScalar(n).add(t),a.size=o<.37?.045+o*.12:.12+o*.67,a.life=a.max=(.24+Math.random()*.73)*n}}spindrift(e,t,n,s,r){if(t.storm<.47||!r||s<=0)return;let a=e.getWorldDirection(new jt),o=new jt,l=new jt;a.y=0,a.normalize();let c=Math.min(46,s*r*780)*t.storm,u={};for(let d=0;d<c;d++){let h=5+Math.random()*53,f=(Math.random()-.5)*h*1.8,g=e.position.x+a.x*h-a.z*f,x=e.position.z+a.z*h+a.x*f;ri(t,g,x,n,u),!(u.compression+.06*u.velocity.y<.39)&&(l.set(g,u.height+.1,x),o.copy(u.velocity).multiplyScalar(.72),o.x+=1.9*t.storm,o.z+=4*t.storm,this.burst(l,o,.93,4))}}update(e,t,n,s){let r=e.wake,a=(.45+.32*s)*Math.min(2,t*60);if(r>.06||e.slam>.1)for(let l of[-1,1]){let c=new jt(l*e.beam*.345,.02,-e.length*.31).applyQuaternion(e.q).add(e.p),u=new jt(l*(1+r*3.2),1+e.slam*4,1+r*2).applyQuaternion(e.q).addScaledVector(e.v,.43);e.bow>0&&this.burst(c,u,.55+r*.4+e.slam,Math.round((r*10+e.slam*26)*a*e.bow)),r>.14&&e.immersion>0&&(c.set(l*e.beam*.28,-.12,e.length*.48).applyQuaternion(e.q).add(e.p),this.burst(c,u.multiplyScalar(.37),.72,Math.round(r*6*a*e.immersion)))}let o=0;for(let l of this.list){if(l.life-=t,l.life<=0)continue;l.v.y-=t*9.81,l.v.x+=t*1.32,l.p.addScaledVector(l.v,t);let c=l.life/l.max;this.pos.setXYZ(o,l.p.x,l.p.y,l.p.z),this.size.setX(o,l.size*(1.53-c)),this.alpha.setX(o++,c*(l.size>.2?.45:.93))}this.cloud.geometry.setDrawRange(0,o),this.cloud.visible=!!o,this.pos.needsUpdate=this.size.needsUpdate=this.alpha.needsUpdate=!0,this.cloud.material.uniforms.span.value=n.res.y,this.cloud.material.uniforms.tone.value.setRGB(.54,.77,.82).multiplyScalar((1-.92*n.night)*(.96-.44*n.seaState)+n.flash*.87)}},El=class{constructor(e){this.r=new _l({canvas:e,powerPreference:"high-performance",antialias:!1,alpha:!1});let t=this.r;this.r.autoClear=!1,t.shadowMap.type=wo,this.scene=new ar,this.scene.fog=new Zr(7508122,.006),this.cam=new Nt(57,1,.11,1980),this.overlay=new ar;let n=this.front=new hr(16775134,2.25);n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.normalBias=.034,n.shadow.bias=-26e-5,Object.assign(n.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:125}),this.fill=new ea(12838399,3957868,1.34),this.rim=new hr(8900607,1.04),this.rim.position.set(-45,16,32),this.lamp=new na(16773831,1060,92,.305,.74,1.55),this.scene.add(n,n.target,this.rim,this.fill,this.lamp,this.lamp.target);let r={type:t.extensions.has("EXT_color_buffer_float")?$i:$t,minFilter:Ft,magFilter:Ft};this.dry=new pn(8,8,{...r,depthTexture:new xs(8,8,ti)}),this.wet=new pn(8,8,r),this.skyRT=new pn(768,224,{...r,depthBuffer:!1,wrapS:vi}),this.wash=new Tl;let a=this.v={nearZ:this.cam.near,farZ:this.cam.far,res:new je,waves:null,chop:.8,seaState:0,now:0,bakeTime:0,lampOn:0,sun:new jt(.4,.26,-.54).normalize(),strike:new jt(-.22,.17,-.93).normalize(),haze:new jt,fog:.006,boat:new jt,look:new jt,lamp:new jt,lampDir:new jt,wake:0,boatLen:13,beam:4,threat:new jt,monster:0,wakeMap:this.wash.tex,wakeUV:this.wash.uv,flash:0,seed:0,night:0,skyTex:this.skyRT.texture,cloud:gf(!0),noiseTex:gf(!1),vp:new Ze,invVP:new Ze,dryTex:this.dry.texture,depthTex:this.dry.depthTexture,frameTex:this.wet.texture,relief:!0,tracing:1,rain:0,wash:0,lens:1,expScale:1,immersion:0,bloom:!0},o=this.uniforms=Object.fromEntries(Object.keys(a).map(u=>[u,{value:a[u]}]));this.plane=new _s(2,2);let l=(u,d={})=>{let h=new bt(this.plane,new Jt({vertexShader:Xd,fragmentShader:u,uniforms:o,depthWrite:!1,depthTest:!1,...d}));return h.frustumCulled=!1,h};this.bake=l(qd,{defines:{CLOUD_STEPS:12}}),this.copy=l(Qd,{depthTest:!0,depthFunc:ur,depthWrite:!0}),this.finish=l(jd);let c=new bt(new Qn(1,1,1),new Jt({vertexShader:Yd,fragmentShader:Zd,uniforms:o,side:kt,depthWrite:!1}));c.renderOrder=-1,c.frustumCulled=!1,this.scene.add(c),this.surface=new bt(new Ot,new Jt({vertexShader:$d,fragmentShader:Kd,uniforms:o,side:Vt})),this.surface.frustumCulled=!1,this.overlay.add(this.surface),this.mist=new Sh(this.overlay),this.lastSky=-100,this.prevStorm=-1,this.setup(2,1)}setup(e,t){let n=Math.max(1,Math.round(innerWidth*t)),s=Math.max(1,Math.round(innerHeight*t));this.cam.aspect=innerWidth/innerHeight,this.cam.updateProjectionMatrix(),this.r.setSize(n,s,!1),this.v.res.set(n,s),this.dry.setSize(n,s),this.wet.setSize(n,s),e!==this.quality&&(this.quality=e,this.surface.geometry.dispose(),this.surface.geometry=D_(e),this.r.shadowMap.enabled=e>=2,this.skyRT.setSize([448,640,896,1280][e],[126,184,260,368][e]),this.bake.material.defines.CLOUD_STEPS=[7,10,14,20][e],this.bake.material.needsUpdate=!0,this.lastSky=-1e3)}reset(){this.wash.reset();for(let e of this.mist.list)e.life=0;this.lastSky=-10,this.v.wash=0}draw(e,t,n,s,r,a,o=null){let{cam:l,r:c,v:u}=this;u.now=n,u.waves=t.waves,u.chop=t.chop,u.seaState=t.storm,u.night=r.night,u.flash=r.flash,u.rain=r.rain,u.seed=r.seed,u.strike.copy(r.strike),u.tracing=a.tracing,u.relief=a.relief,u.bloom=a.bloom,u.lens=a.drops?1:0,u.expScale=a.exposure,u.fog=.0026+.0044*t.storm+.004*r.rain,u.boat.copy(e.p),u.beam=e.beam,u.boatLen=e.length,u.wake=e.air?0:e.wake,u.look.set(0,0,-1).applyQuaternion(e.q),u.look.y=0,u.look.normalize(),u.lamp.copy(r.lamp),u.lampDir.copy(r.lampDir),u.lampOn=r.lit?1:0,u.threat.copy(o?.p||new jt(1e4,0,1e4)),u.monster=o?mf(1-Math.abs(u.threat.y)*.12,0,1):0,this.wash.update(e,n);let d=ri(t,l.position.x,l.position.z,n);u.immersion=mf((d.height+.24-l.position.y)*2.8,0,1),u.wash=Math.max(u.wash-s*.36,u.immersion,e.wet*.8,e.slam*.6);let h=1-.93*r.night,f=h*(1-.58*t.storm);u.haze.set(.39-.16*t.storm,.585-.29*t.storm,.635-.27*t.storm).multiplyScalar(f),u.haze.x*=1-.52*r.night,u.haze.y*=1-.3*r.night,this.scene.fog.color.setRGB(u.haze.x,u.haze.y,u.haze.z),this.scene.fog.density=u.fog*.84,this.front.position.copy(e.p).addScaledVector(u.sun,58),this.front.target.position.copy(e.p),this.front.intensity=(2.77-1.96*t.storm)*h+u.flash*3.65,this.fill.intensity=(1.62-.88*t.storm)*h+u.flash*1.89,this.rim.intensity=.84*h+.13,this.lamp.visible=!!r.lit,this.lamp.position.copy(u.lamp),this.lamp.target.position.copy(u.lamp).addScaledVector(u.lampDir,40),this.mist.spindrift(l,t,n,s,this.quality),this.mist.update(e,s,u,this.quality),l.updateMatrixWorld(),u.vp.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),u.invVP.copy(u.vp).invert();for(let g in u)this.uniforms[g].value=u[g];(Math.abs(n-this.lastSky)>[.53,.36,.26,.21][this.quality]||Math.abs(t.storm-this.prevStorm)>.1||Math.abs((this.lastNight??-2)-r.night)>.025)&&(this.lastNight=r.night,this.prevStorm=t.storm,this.lastSky=n,this.uniforms.bakeTime.value=n,c.setRenderTarget(this.skyRT),c.clear(),c.render(this.bake,l)),c.setRenderTarget(this.dry),c.clear(),c.render(this.scene,l),c.setRenderTarget(this.wet),c.clear(),c.render(this.copy,l),c.render(this.overlay,l),c.setRenderTarget(null),c.clear(),c.render(this.finish,l)}};var ga=new z;function Nn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ga.copy(e),ga[n]=0,ga.normalize();let c=.5*a/(a+o),u=1-ga.angleTo(i)/l;return Math.sign(ga[t])===1?u*c:o/(a+o)+c+c*(1-u)}var Al=class i extends Qn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,c=new z,u=new z(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,x=new z,m=.5/a;for(let p=0,b=0;p<d.length;p+=3,b+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=u.x*Math.sign(l.x)+c.x*r,d[p+1]=u.y*Math.sign(l.y)+c.y*r,d[p+2]=u.z*Math.sign(l.z)+c.z*r,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[b+0]=Nn(x,c,"z","y",r,n),f[b+1]=1-Nn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[b+0]=1-Nn(x,c,"z","y",r,n),f[b+1]=1-Nn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[b+0]=1-Nn(x,c,"x","z",r,e),f[b+1]=Nn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[b+0]=1-Nn(x,c,"x","z",r,e),f[b+1]=1-Nn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[b+0]=1-Nn(x,c,"x","y",r,e),f[b+1]=1-Nn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[b+0]=Nn(x,c,"x","y",r,e),f[b+1]=1-Nn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var{abs:wh,min:bh,max:Mr,sin:Bt,cos:En,PI:Wt,pow:Cl,sqrt:BM,floor:U_}=Math,Ri=2*Wt,zt=(...i)=>new z(...i),xa=(i,e,t)=>i+(e-i)*t,Ci=(i,e,t)=>i.map((n,s)=>xa(n,e[s],t)),Pt=15001053,Xe=8754331,Xn=12765902,dt=4608602,N_=7503230,qn=1251613,qe=527632,Rl=1519946;var Yn=10323811,Sr=12396832,Qi=15751948,xf=16756811;var F_=[["KESTREL","SAR  07",12.8,4.1,1.05,1.22,1389129,16670990,[.54,3.03,-.61],[0,4.06,-2.98]],["CORMORANT","F V   416",19.6,6.1,1.65,2.03,1655391,15197654,[.71,4.22,-2.12],[0,5.21,-4.91]],["SKUA","R I B   03",8.6,3,.55,.39,1845294,3423041,[.29,1.89,.74],[0,2.85,-.93]]];function Pl(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Kr(n);return s.wrapS=s.wrapT=vi,s.anisotropy=4,s.colorSpace=sn,s}function O_(i,e,t,n,s){let r=i.getImageData(0,0,e,t);for(let a=0;a<r.data.length;a+=4){let o=1-s*n();r.data[a]*=o,r.data[a+1]*=o,r.data[a+2]*=o}i.putImageData(r,0,0)}function B_(i,e){let t=e>1?512:256;return Pl(t,t,(n,s,r)=>{n.fillStyle="#fff",n.fillRect(0,0,s,r),n.scale(s/512,r/512);for(let a=0;a<4e3;a++){n.fillStyle=a%9?"#09273118":"#8b421d28";let o=i()*512,l=i()*512;n.fillRect(o,l,.27+i()*1.81,i()**8*41+2)}for(let a=0;a<180;a++){let o=i()*512,l=i()*512,c=i()*22+4,u=n.createRadialGradient(o,l,1,o,l,c);u.addColorStop(0,a%4?"#42261017":"#1519231e"),u.addColorStop(1,"#27242100"),n.fillStyle=u,n.fillRect(o-c,l-c,2*c,2*c)}O_(n,s,r,i,.116)})}function z_(i,e,t,n){return Pl(1024,1024,s=>{s.textAlign="center",s.textBaseline="middle";function r(a,o,l,c,u,d){d&&(s.fillStyle=d,s.fillRect(0,a*128,1024,128)),s.font=l+" "+c+"px Arial",s.fillStyle=u,s.fillText(o,512,a*128+71,979)}r(0,i,"bold",119,"#fffce5"),r(1,e,"bold",124,"#fffce5"),r(2,n?"NORTH SEA":"RESCUE","900",102,"#18212b","#eae6d7"),r(3,"\u26A0   KEEP CLEAR","bold",90,"#1f2221","#ffcc42");for(let a=-1;a<17;a++){s.fillStyle=a%2?"#e7a536":"#222526";let o=a*64;s.beginPath(),s.moveTo(o,512),s.lineTo(o+65,512),s.lineTo(o+11,640),s.lineTo(o-54,640),s.fill()}r(5,"DIESEL    \u2022    FUEL","bold",81,"#dedbd2","#202e36"),r(6,i+"    /    "+e,"bold",80,"#f6f4dc","#162333"),r(7,"EMERGENCY   STOP","bold",82,"#fff7c3","#b72c21");for(let a=0;a<2400;a++)s.clearRect(t()*1024,t()*1024,1+t()*5,t()*2)})}function k_(){return Pl(1024,512,i=>{i.fillStyle="#06161c",i.fillRect(0,0,1024,512),i.lineWidth=2,i.strokeStyle="#3a7168",i.font="bold 20px monospace",i.fillStyle="#81f5ce",i.fillText("RANGE  240 m",22,33),i.fillText("HEAD UP",357,33),i.fillText("SONAR",24,478),i.fillText("AUTO",418,478);for(let e=1;e<5;e++)i.beginPath(),i.arc(256,248,e*48,0,Ri),i.stroke();for(let e=0;e<36;e++){let t=e*Ri/36,n=r=>256+r*En(t),s=r=>248+r*Bt(t);i.beginPath(),i.moveTo(n(e%3?176:4),s(e%3?176:4)),i.lineTo(n(195),s(195)),i.stroke()}i.strokeStyle="#97fbe5",i.lineWidth=4,i.beginPath(),i.moveTo(256,248),i.lineTo(256,56),i.stroke();for(let e=0;e<3;e++){let n=24+e*150;i.fillStyle="#183138",i.fillRect(523,n,479,122),i.fillStyle="#9cd5e4",i.font="bold 27px monospace",i.fillText(["ENGINE","24V BUS","OIL"][e],538,n+43),i.font="bold 41px monospace",i.fillStyle="#fae291",i.fillText(["READY","25.6 V","NORMAL"][e],812,n+49);for(let s=0;s<29;s++)i.fillStyle=s<[16,24,18][e]?"#74dec8":"#316368",i.fillRect(539+s*15.4,n+78,11,21)}})}var Il=class{constructor(e){this.m=e,this.bins={},this.rgb=new Ge}tri(e,t,n,s,r,a){var c;let o=(c=this.bins)[e]??(c[e]={pos:[],uv:[],colors:[]}),l=this.rgb.set(t);o.pos.push(...n,...s,...r);for(let u=0;u<3;u++)o.colors.push(l.r,l.g,l.b);if(a){o.uv.push(...a);return}for(let u of[n,s,r])o.uv.push((u[0]+u[2]*.82)/2.65,(u[1]+u[2]*.24)/2.15)}quad(e,t,n,s,r,a,o){let l=o?.[0],c=o?.[1],u=o?.[2],d=o?.[3];this.tri(e,t,n,s,r,o?[l,c,u,c,u,d]:null),this.tri(e,t,n,r,a,o?[l,c,u,d,l,d]:null)}box(e,t,n,s,r,a,o,l="p",c=0,u=0,d=0,h=0){let f=new an(c,u,d),g=zt(t,n,s);if(h){let m=new Al(r,a,o,1,h),p=m.attributes.position,b=T=>zt().fromBufferAttribute(p,T).applyEuler(f).add(g).toArray();for(let T=0;T<p.count;T+=3)this.tri(l,e,b(T),b(T+1),b(T+2));m.dispose();return}let x=Array.from({length:8},(m,p)=>zt((p&1?.5:-.5)*r,(p&2?.5:-.5)*a,(p&4?.5:-.5)*o).applyEuler(f).add(g).toArray());for(let m of[[0,2,3,1],[4,5,7,6],[0,4,6,2],[1,3,7,5],[0,1,5,4],[2,6,7,3]])this.quad(l,e,...m.map(p=>x[p]))}tube(e,t,n,s,r="m",a=8,o=s,l=!0){let c=zt(...n).sub(zt(...t)).normalize(),u=zt(0,wh(c.y)>.8?0:1,wh(c.y)>.8?1:0).cross(c).normalize(),d=c.clone().cross(u),h=(x,m,p)=>zt(...x).addScaledVector(u,p*En(Ri*m/a)).addScaledVector(d,p*Bt(Ri*m/a)).toArray(),f=h(t,0,s),g=h(n,0,o);for(let x=1;x<=a;x++){let m=h(t,x,s),p=h(n,x,o);this.quad(r,e,f,m,p,g),l&&(this.tri(r,e,t,m,f),this.tri(r,e,n,g,p)),f=m,g=p}}cable(e,t,n,s,r=.013,a="r",o=9){let l=t;for(let c=1;c<=o;c++){let u=c/o,d=Ci(t,n,u);d[1]-=s*u*(1-u)*4,this.tube(e,l,d,r,a,5,r,!1),l=d}}ring(e,t,n,s,r,a,o=[0,0,0],l="r",c=24,u=!1){let d=new an(...o),h=(f,g)=>zt(En(f)*(r+a*En(g)),Bt(f)*(r+a*En(g)),a*Bt(g)).applyEuler(d).add(zt(t,n,s)).toArray();for(let f=0;f<c;f++){let g=f*Ri/c,x=(f+1)*Ri/c;for(let m=0;m<6;m++){let p=m*Wt/3,b=p+Wt/3;this.quad(l,u&&f%(c/4)===0?Pt:e,h(g,p),h(x,p),h(x,b),h(g,b))}}}tag(e,t,n,s,r,a,o=0,l=0,c="tag"){let u=new an(l,o,0),d=(h,f)=>zt(h*r,f*a,0).applyEuler(u).add(zt(t,n,s)).toArray();this.quad(c,16777215,d(-.5,-.5),d(.5,-.5),d(.5,.5),d(-.5,.5),c==="tag"?[.005,1-(e+.965)/8,.995,1-(e+.035)/8]:e===0?[.008,.012,.487,.989]:[.51,.018,.997,.989])}emit(e){for(let[t,n]of Object.entries(this.bins)){let s=new Ot;s.setAttribute("position",new vt(n.pos,3)),s.setAttribute("uv",new vt(n.uv,2)),s.setAttribute("color",new vt(n.colors,3)),s.computeVertexNormals();let r=new bt(s,this.m[t]);r.castShadow=["r","p","m"].includes(t),r.receiveShadow=r.castShadow,e.add(r)}this.bins={}}};function _f(i=0,e=2){let t=Math.max(0,Math.min(2,i|0)),n=t===1,s=t===2,r=e>0,a=e>=2,[o,l,c,u,d,h,f,g,x,m]=F_[t],p=zt(...x),b=new dn,T=[],M=10171+t*37,L=()=>(M=Math.imul(M,1664525)+1013904223>>>0)/4294967296,F=B_(L,e),O=z_(o,l,L,n),V=k_(),S=Pl(128,128,E=>{let I=E.createRadialGradient(64,64,0,64,64,63);for(let[w,C]of[[0,"ef"],[.43,"9a"],[.74,"32"],[1,"00"]])I.addColorStop(w,"#ffffff"+C);E.fillStyle=I,E.fillRect(0,0,128,128)}),v={side:Vt,vertexColors:!0},D={p:new Un({...v,roughness:.355,metalness:.28,map:F,bumpMap:a?F:null,bumpScale:.004}),r:new Un({...v,roughness:.765,metalness:.05,map:F}),m:new Un({...v,roughness:.291,metalness:.63}),g:new Un({...v,roughness:.087,metalness:.18,transparent:!0,opacity:.26,envMapIntensity:1.7,depthWrite:!1}),tag:new Un({...v,map:O,roughness:.49,alphaTest:.48,polygonOffset:!0,polygonOffsetFactor:-1}),display:new bn({...v,map:V,toneMapped:!1}),on:new bn({...v,toneMapped:!1}),nav:new bn({...v,toneMapped:!1}),warm:new Un({...v,roughness:.62,emissive:16759415,emissiveIntensity:.037}),contact:new bn({...v,map:S,transparent:!0,depthWrite:!1,opacity:.89}),glare:new bn({...v,blending:sa,map:S,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.43})},X=new Il(D),P=X.box.bind(X),N=X.tube.bind(X),ne=X.ring.bind(X),$=X.tag.bind(X),oe=X.cable.bind(X);function J(E,I,w){let C=new dn,B=new Il(D);C.position.set(...E),I(B),B.emit(C),b.add(C),T.push((...ee)=>w(C,...ee))}let ue=-c/2,de=c/2,Ee=E=>Cl(Mr(0,1-E/(n?.48:.431)),2.4),Re=E=>h+Ee(E)*(n?.92:s?.39:.579)+Cl(Mr(0,E-.73)/.27,2)*(n?.08:s?0:.046),Qe=E=>u*.5*(1-.95*Cl(Mr(0,1-E/(s?.333:.413)),2.38)-.09*Cl(E,8))*(s?.777:1),et=(E,I=1,w=0,C=0)=>[I*(Qe(E)-C),Re(E)+w,xa(ue,de,E)],He=E=>Re((E-ue)/c);function te(E,I,w,C,B=He(I)+.013){X.quad("contact",198924,[E-w,B,I-C],[E+w,B,I-C],[E+w,B,I+C],[E-w,B,I+C],[0,0,1,1])}function re(E,I,w,C,B,ee){X.quad("glare",ee,[E-C,I-B,w],[E+C,I-B,w],[E+C,I+B,w],[E-C,I+B,w],[0,0,1,1])}let we=a?42:28;for(let E of[-1,1]){let I=B=>{let ee=Re(B),Z=Qe(B)*E,k=xa(ue,de,B),ie=Ee(B);return[[0,-d+.44*ie,k+ie*.97],[Z*.657,-d*.75+.58*ie,k+ie*.84],[Z*.842,-d*.31,k+ie*.65],[Z*.915,.035,k+ie*.461],[Z*.935,.116,k+ie*.384],[Z*.974,ee*.66,k+ie*.191],[Z*.994,ee-.061,k+ie*.023],[Z,ee,k],[Z*.996,ee+.062,k],[Z*.961,ee+.062,k],[Z*.961,ee,k],[0,ee,k]]},w=[4265232,6824223,8661536,n?Pt:9451298,f,f,qn,Pt,dt,dt,n?5332322:4279376],C=I(0);for(let B=1;B<=we;B++){let ee=B/we,Z=I(ee);for(let k=0;k<C.length-1;k++)X.quad(k===10?"r":"p",w[k],C[k],Z[k],Z[k+1],C[k+1]);if(!s){for(let k of[2,5,6])N(k===6?qn:k===5?1319730:5318176,C[k],Z[k],k===6?.077:.018,"r",6,void 0,!1);!n&&ee>.275&&ee<.36&&X.quad("p",15000538,[C[4][0]+E*.017,...C[4].slice(1)],[Z[4][0]+E*.017,...Z[4].slice(1)],[Z[6][0]+E*.03,Z[6][1],Z[6][2]-.489],[C[6][0]+E*.03,C[6][1],C[6][2]-.489]),ee>.42&&ee<.76&&B%2===0&&P(qe,Z[6][0],Z[6][1]-.16,Z[6][2],.061,.077,.221,"r")}if(B===1||B===we){let k=B===1?C:Z;for(let ie=0;ie<7;ie++){let he=k[ie],G=k[ie+1];X.quad("p",w[ie],he,G,[0,G[1],G[2]],[0,he[1],he[2]])}}C=Z}}function Ie(E,I,w){P(dt,E,I+.027,w,.164,.044,.403,"m");for(let C of[-1,1])N(Xe,[E,I+.038,w+C*.107],[E,I+.173,w+C*.107],.044);N(Xn,[E,I+.182,w-.247],[E,I+.182,w+.247],.037)}function Ce(E,I,w,C,B=.145,ee=.83){let Z=(k,ie=0)=>[E+C*(.165+ie),I+k,w+.17*k];oe(Yn,[E,I+.658,w],Z(.123),.031,.014),N(qe,Z(.134),Z(0),B*.47,"r",10,B),N(2107696,Z(0),Z(-ee),B,"r",12),N(qe,Z(-ee),Z(-ee-.085),B,"r",10,B*.41);for(let k of[-.08,-ee+.081])N(10267305,Z(k),Z(k-.048),B+.004,"r",12)}function ze(E,I,w,C,B){let ee=Math.ceil(c*(I-E)/C),Z;for(let k=0;k<=ee;k++){let ie=et(xa(E,I,k/ee),w,.03,.074),he=G=>[ie[0],ie[1]+G,ie[2]];if(N(Xe,he(0),he(B),.023,"m",6),N(dt,he(0),he(.079),.048,"m",6),Z)for(let G of[B*.474,B])N(G===B?Xn:Xe,Z(G),he(G),G===B?.028:.017,"m",6);Z=he}}function ht(E,I,w,C,B){te(E,w,C*.949,B*.837),P(qe,E,I+.023,w,C+.08,.039,B+.08,"r"),P(N_,E,I+.071,w,C,.114,B,"m",0,0,0,.034),P(3820626,E,I+.134,w,C-.083,.015,B-.083,"p");for(let ee of[-1,1])P(Xe,E+ee*C*.295,I+.157,w+B*.448,.136,.035,.072,"m");if(r){P(Xn,E,I+.151,w-.34*B,.277,.039,.052,"m");for(let ee=0;ee<9;ee++)P(dt,E,I+.146,w+(ee-4)*B*.058,C*.741,.013,.019,"m")}}function U(E,I,w,C=0){ne(15750160,E,I,w,.309,.087,[0,C,0],"r",24,!0),ne(Yn,E,I,w,.437,.014,[0,C,0],"r",24);for(let B=0;B<4;B++){let ee=Wt*(.25+B*.5),Z=k=>[E+En(C)*k*En(ee),I+k*Bt(ee),w-Bt(C)*k*En(ee)];N(Pt,Z(.371),Z(.439),.022,"r")}}if(s){for(let E of[-1,1]){let I=B=>[E*bh(1.168,Qe(B)*1.042),Re(B)-.073,xa(ue+.227,de-.124,B)],w=I(0);for(let B=1;B<=21;B++){let ee=B/21,Z=I(ee),k=.312;N(B===5||B===16?Qi:2568246,w,Z,k,"r",14);let ie=Ci(w,Z,.9);B%3===1&&N(qe,ie,Z,k+.014,"r",14);let he=[w[0]+E*.29,w[1],w[2]],G=[Z[0]+E*.29,Z[1],Z[2]];if(N(qe,he,G,.045,"r",6),B%2===0&&B>3){let Y=Ci(w,Z,.16),le=Ci(w,Z,.82);Y[1]+=k,le[1]+=k,oe(qn,Y,le,-.072,.025,"r",6)}w=Z}N(qe,w,[w[0],w[1],de+.309],.319,"r",14,.082);let C=E*.4;P(1844781,C,.178,de+.15,.534,1.026,.389,"m",.126),P(1712681,C,.525,de+.247,.654,.819,.782,"p",-.098,0,0,.129),P(Qi,C,.663,de+.629,.532,.068,.026),P(qn,C,.764,de+.56,.428,.15,.162,"r",-.15,0,0,.042),N(dt,[C,-.375,de+.167],[C,-.374,de+.56],.101);for(let B=0;B<3;B++){let ee=Ri*B/3;P(Xe,C+.151*En(ee),-.374+.151*Bt(ee),de+.532,.21,.14,.043,"m",.39,0,ee+.47)}}P(qe,0,.437,de-.11,1.719,.37,.193,"r"),P(Qi,0,.362,ue+.188,.48,.243,.184,"p",.436),ht(0,He(-2.41),-2.41,1.218,1.416),ht(0,He(3.1),3.1,1.371,.95),$(6,0,.518,de-.012,1.232,.166);for(let E of[-1,1]){let I=E*.327,w=1.128;te(I,w,.555,.513),N(dt,[I,h,w],[I,.783,w],.096,"m"),P(qe,I,.821,w,.596,.159,.589,"r",0,0,0,.068),P(2898241,I,1.078,w+.262,.597,.631,.148,"r",.144,0,0,.063),P(Qi,I,1.183,w+.365,.571,.054,.017,"r",.144);for(let C of[-1,1])N(Xn,[I+C*.231,.912,w+.375],[I+C*.231,1.072,w+.578],.022);N(Xn,[I-.231,1.072,w+.578],[I+.231,1.072,w+.578],.022)}te(0,-.28,1.416,1.087)}else{for(let C of[-1,1]){if(ze(.018,.627,C,1.08,.765),ze(.694,.996,C,1.043,n?.816:.714),r){for(let k of[.173,.453,.619,.805,.949])Ie(...et(k,C,.061,.196));for(let k of n?[.337,.556,.714,.826,.941]:[.353,.623,.859])Ce(...et(k,C,-.096,-.027),C,n?.183:.139,n?1.151:.711)}let B=-.054*c;if($(0,C*(u*.49+.02),h*.464,B,u*.502,.337,C*Wt/2,-.061),$(1,C*(u*.497+.029),h*.829,B,u*.303,.157,C*Wt/2,-.061),n)for(let k=0;k<5;k++){let ie=-2.74+k*1.096;N(Xe,[C*(u*.486),1.389,ie],[C*(u*.499),1.389,ie],.179,"m",14),N(qe,[C*(u*.498),1.389,ie],[C*(u*.504),1.389,ie],.139,"r",14)}let ee=et(.214,C,.073,.291);if(r)for(let k=0;k<5;k++)ne(Yn,ee[0],ee[1]+k*.021,ee[2],.126+k*.02,.021,[Wt/2,0,0],"r",14);let Z=et(.996,C,.043,.071);for(let k of[.364,.719])N(Xn,[Z[0],Z[1]+k,Z[2]],[C*.461,Z[1]+k,Z[2]],.024);for(let k of[.476,1.125])N(Xe,[C*k,Z[1],Z[2]],[C*k,Z[1]+.761,Z[2]],.027);N(Xe,[C*.384,h-.806,de+.104],[C*.384,h+.322,de+.104],.026),n||$(1,C*1.093,h*.655,de+.012,.882,.143)}for(let C=0;C<6;C++)N(Xe,[-.382,h+.293-C*.207,de+.104],[.382,h+.293-C*.207,de+.104],.02);let E=ue+c*.114,I=He(E);P(dt,0,I+.091,E,.938,.241,.671,"m",0,0,0,.058),N(qe,[-.454,I+.289,E],[.454,I+.289,E],.181,"r",14);for(let C of[-1,1])N(Xe,[C*.327,I+.302,E],[C*.389,I+.302,E],.244,"m",16),P(Xe,C*.138,Re(0)+.046,ue+.156,.048,.191,.561,"m"),N(Xe,[C*.106,Re(0)+.385,ue+.204],et(.018,C,.762,.076),.028);if(r){for(let C=-6;C<=6;C++)N(Yn,[C*.047-.019,I+.302,E],[C*.047+.021,I+.302,E],.196,"r",12);oe(Yn,[0,I+.468,E],[0,Re(0)+.152,ue-.012],.037,.039)}P(dt,0,Re(0)-.061,ue-.046,.088,.811,.115,"m"),N(dt,[-.345,Re(0)-.412,ue-.074],[.345,Re(0)-.412,ue-.074],.052);let w=n?-6.37:-3.838;ht(0,He(w),w,n?1.918:1.232,n?1.61:1.243);for(let C of[-1,1])for(let B=0;B<5;B++){let ee=2.713+B*.658;P(2832190,C*.413,He(ee)+.014,ee,.072,.009,.453,"r")}}let ge=m[1]-(s?.319:.423),_e=n?-4.537:-2.624,pe=n?.534:1.677,Se=(_e+pe)/2,Oe=n?2.032:1.487,ye=p.y-.616,xe=s?.417:n?-.298:.941,Le=ge+(n?3.584:s?.737:2.419);if(s){if(P(g,0,.811,-.291,1.257,.929,.977,"p",0,0,0,.129),P(Qi,0,1.183,-.298,1.269,.129,.981,"p",0,0,0,.044),$(2,0,.927,-.792,1.065,.283,Wt),X.quad("g",11390426,[-.621,1.316,-.771],[.621,1.316,-.771],[.621,2.126,-.493],[-.621,2.126,-.493]),P(1911086,0,ge,-.026,1.741,.137,1.693,"p",0,0,0,.045),P(16769193,0,ge-.078,.689,.54,.03,.097,"on"),r){let E=new Zi(16764298,2.12,4.69,2);E.position.set(0,ge-.271,.809),b.add(E),T.push((I,w,C,B)=>{E.intensity=B?2.12:0})}for(let E of[-1,1])N(Xe,[E*.7,h,-.781],[E*.7,ge,-.503],.044),N(Xe,[E*.7,h,1.42],[E*.7,ge,.644],.041),N(Xe,[E*.7,1.019,1.221],[E*.7,1.456,-.645],.026),P(Qi,.749*E,ge-.042,.061,.093,.114,1.427),P(E>0?3210374:16721189,.798*E,ge+.082,.038,.095,.083,.156,"nav")}else{let I=function(G,Y,le,R="p",se=!1){for(let ce=0;ce<8;ce++){let me=(ce+1)%8;X.quad(R,le,G[ce],G[me],Y[me],Y[ce]),se&&X.tri(R,le,[0,Y[0][1],Se],Y[ce],Y[me])}},E=(G,Y,le,R,se=.346)=>[[-G+se,R,Y],[G-se,R,Y],[G,R,Y+se],[G,R,le-se],[G-se,R,le],[-G+se,R,le],[-G,R,le-se],[-G,R,Y+se]],w=E(Oe+.126,_e-.077,pe+.09,h-.053),C=E(Oe,_e+.102,pe,ye),B=E(Oe-.042,_e-.103,pe-.092,ge-.218),ee=E(Oe+.054,_e-.166,pe-.013,ge-.211),Z=E(Oe+.074,_e-.199,pe+.017,ge-.053);if(I(w,E(Oe+.12,_e-.071,pe+.084,h+.216),n?11347996:12074249),I(E(Oe+.12,_e-.071,pe+.084,h+.216),C,g),I(B,ee,qn),I(ee,Z,n?Rl:g),I(Z,E(Oe+.07,_e-.204,pe+.015,ge+.013),15855328,"p",!0),P(3357762,0,ge-.106,Se,2*Oe-.05,.079,pe-_e-.103,"warm"),P(3356218,0,h+.102,Se,2*Oe,.173,pe-_e,"r"),te(0,Se,Oe*1.541,(pe-_e)*.745),r){for(let G=0;G<6;G++){let Y=_e+.176+G*(pe-_e-.261)/6;P(2107699,0,ge-.157,Y,2*Oe-.134,.046,.043,"m")}for(let G of[-1,1]){let Y=G*(Oe-.378);N(7370088,[Y,ge-.251,_e+.155],[Y,ge-.251,pe-.348],.019);for(let le of[_e+.156,pe-.348,Se])N(Xe,[Y,ge-.251,le],[Y,ge-.147,le],.02)}P(2107440,0,ge-.194,_e+.394,1.647,.133,.448,"r"),P(qe,0,ge-.207,_e+.619,1.508,.091,.025,"r");for(let G=-7;G<=7;G++){let Y=G*.091;P(G%3?6187629:6904649,Y,ge-.211,_e+.646,.053,.052,.016,"r"),P(G===4?15907393:5479307,Y,ge-.192,_e+.658,.021,.009,.016,"nav")}}let k=[n?5:3,1,n?4:3,1,3,1,n?4:3,1];for(let G=0;G<8;G++){let Y=(G+1)%8,le=k[G];N(qe,C[G],C[Y],.066,"r",6),N(qe,B[G],B[Y],.061,"r",6);for(let R=0;R<le;R++){let se=De=>G!==0?De/le:(n?[0,.18,.36,.554,.879,1]:[0,.277,.516,1])[De],ce=Ci(C[G],C[Y],se(R)),me=Ci(C[G],C[Y],se(R+1)),ae=Ci(B[G],B[Y],se(R+1)),Q=Ci(B[G],B[Y],se(R));X.quad("g",8432573,ce,me,ae,Q),N(qe,ce,Q,R===0?.105:.067,"r",8);let be=zt(...me).sub(zt(...ce)).cross(zt(0,1,0)).normalize().multiplyScalar(-.041);if(N(g,zt(...ce).add(be).toArray(),zt(...Q).add(be).toArray(),R===0?.089:.045,"p",7),G===0&&r){let De=Ci(Q,ae,.515);De[2]-=.073,J(De,rt=>{rt.tube(qe,[0,0,0],[0,-.526,.106],.016,"r",5),rt.tube(qn,[0,-.262,.037],[0,-.734,.139],.023,"r",5)},(rt,nt)=>{rt.rotation.z=(G===0&&se(R+1)-se(R)>.312?.594:.351)*(-1+2*Mr(0,Bt(nt*2.27))**2)})}}}P(dt,0,ge-.136,_e-.204,2*Oe-.37,.074,.221,"m",-.045),P(qe,0,ge-.117,_e-.322,2*Oe-.365,.059,.042,"r");for(let G of[-1,1]){let Y=Oe*G,le=pe-.868,R=(Q,be,De)=>[Y+G*Q,be,De];P(g,Y+G*.09,h+.787,le,.16,1.487,.947,"p",0,0,0,.069),P(qn,Y+G*.18,h+.903,le,.036,1.522,.814,"r"),P(g,Y+G*.201,h+.911,le,.034,1.453,.758,"p"),P(qe,Y+G*.224,h+1.36,le,.023,.47,.566,"r"),P(3097407,Y+G*.24,h+1.36,le,.015,.405,.51,"m"),N(Xn,R(.265,h+.745,le-.262),R(.265,h+.745,le-.083),.028);for(let Q of[.317,.87,1.47])N(Xe,R(.245,h+Q,le+.39),R(.245,h+Q+.119,le+.39),.033);N(Xn,R(.251,h+.489,le-.534),R(.251,h+1.675,le-.534),.022);for(let Q of[.489,1.675])N(Xn,R(.056,h+Q,le-.534),R(.251,h+Q,le-.534),.022);let se=(_e+le-.09)*.5,ce=n?2.16:1.846;if(P(15591896,Y+G*.085,ye-.467,se,.079,.471,ce),$(2,Y+G*.128,ye-.467,se,ce-.093,.362,G*Wt/2),r)for(let Q=0;Q<4;Q++)P(dt,Y+G*.124,h+.325+Q*.058,se+.271,.045,.033,.624,"m");N(Xe,R(-.014,ge+.151,_e+.481),R(-.014,ge+.151,pe-.385),.028);for(let Q of[_e+.481,Se,pe-.385])N(Xe,R(-.014,ge+.151,Q),R(-.014,ge,Q),.027);let me=G>0?4980645:16724e3;if(P(qe,Y+G*.055,ge+.086,_e+.47,.243,.136,.448,"r"),P(me,Y+G*.11,ge+.191,_e+.423,.141,.114,.235,"nav",0,0,0,.029),P(qn,Y+G*.085,ge+.263,_e+.483,.194,.035,.372,"r"),P(2171945,.673*G,ge+.108,_e+.239,.649,.167,.173,"r",-.183),P(16775647,.673*G,ge+.108,_e+.149,.571,.119,.025,"on",-.183),re(.673*G,ge+.108,_e+.105,.462,.307,11193575),r)for(let Q=-2;Q<=2;Q++)P(dt,.673*G+Q*.104,ge+.105,_e+.129,.012,.122,.018,"m",-.183);let ae=[G*.908,ge+.217,-.589];N(Xn,ae,[ae[0],ae[1],-.986],.048,"m",10,.108),N(qe,[ae[0],ae[1],-.986],[ae[0],ae[1],-.99],.089,"r",10),N(Xe,ae,[ae[0],ge,-.589],.041),n||(P(qe,G*1.608,h+.203,-.631,.285,.155,1.13,"r"),$(4,G*1.754,h+.206,-.631,1.029,.081,G*Wt/2))}P(16179652,0,ge-.258,Se,.372,.037,1.145,"on"),P(1910573,0,ye-.641,pe+.107,1.05,1.264,.128,"r"),P(g,0,ye-.64,pe+.189,.984,1.169,.076),P(qe,0,ye-.329,pe+.236,.644,.385,.042,"r"),P(4346452,0,ye-.329,pe+.264,.595,.34,.022,"m"),P(dt,.351,ye-.638,pe+.256,.22,.049,.076,"m"),$(6,0,ye-.91,pe+.238,.84,.135),U(-.874,ye-.421,pe+.218);let ie=.849;P(qn,ie,h+.477,pe+.16,.472,.681,.234,"r"),N(Sr,[ie,h+.233,pe+.229],[ie,h+.778,pe+.229],.144,"p",12),N(Xe,[ie,h+.722,pe+.229],[ie,h+.89,pe+.229],.049),P(qe,ie+.084,h+.886,pe+.229,.186,.048,.055,"r");for(let G of[-1,1])P(dt,G*.909,ge-.094,pe+.056,.58,.226,.171,"m",.129),P(16768925,G*.909,ge-.116,pe+.152,.468,.133,.036,"on",.129),re(G*.909,ge-.116,pe+.199,.547,.386,16764551);$(6,0,ge-.124,pe+.146,1.153,.142);let he=n?-2.283:-.381;P(dt,0,ge+.092,he,1.133,.154,.463,"m"),N(Pt,[-.636,ge+.316,he],[.636,ge+.316,he],.296,"p",16);for(let G of[-1,1])N(12894637,[G*.631,ge+.316,he],[G*.71,ge+.316,he],.297,"p",16,.207),N(dt,[G*.414,ge+.316,he],[G*.474,ge+.316,he],.308,"r",16);if($(3,0,ge+.329,he+.298,.673,.123),r){let G=new Zi(16759153,2.721,4.25,2);G.position.set(0,ge-.393,Se-.246),b.add(G)}if(a){let G=new Zi(16764558,5.361,5.856,2);G.position.set(0,ge-.52,pe+.836),b.add(G),T.push((Y,le,R,se)=>{G.intensity=se?5.361:0})}}{let E=p.x,I=p.y-.51,w=p.z-(s?1:1.148);if(s)P(2502452,0,I-.192,w,1.169,.136,.645,"r",0,0,0,.057);else{P(2240052,0,(I+h)/2-.155,w-.172,Oe*1.83,I-h-.253,1.016,"r",0,0,0,.078),P(2503994,0,I-.257,w-.098,Oe*1.872,.214,.929,"r",0,0,0,.062),P(qe,0,I-.123,w-.344,Oe*1.8,.062,.277,"r");for(let Y of[-1,1]){let le=Y*.597;P(2238507,le,h+.791,p.z+.262,.596,.135,.57,"r",0,0,0,.066),P(1516331,le,h+1.124,p.z+.541,.617,.747,.19,"r",.087,0,0,.079),N(Xe,[le,h+.122,p.z+.249],[le,h+.735,p.z+.249],.076)}P(qe,-.937,I-.002,w,.482,.304,.236,"r",-.217,0,0,.036),P(9153404,-.973,I+.089,w+.123,.23,.082,.014,"nav",-.217);for(let Y=0;Y<6;Y++)N(Y===0?Sr:Xe,[-1.072+Y*.055,I+.013,w+.126],[-1.072+Y*.055,I+.013,w+.16],.016,"p");for(let Y=0;Y<5;Y++)for(let le=0;le<2;le++)P(qe,-1.123+Y*.093,I-.126,w+.182+le*.098,.057,.045,.084,"r",-.157),P(Y%2?15705176:8116654,-1.123+Y*.093,I-.102,w+.151+le*.098,.029,.007,.013,"nav")}let C=.538,B=w+.088;P(1385513,E,I+.009,B,C,.334,.182,"r",-.257,0,0,.036);for(let Y of[-1,1]){let le=E+Y*.113,R=I+.045,se=B+.104,ce=.086;N(Xn,[le,R,se-.026],[le,R,se],ce+.011,"m",22),N(1123112,[le,R,se],[le,R,se+.006],ce,"r",22);for(let me=0;me<=16;me++){let ae=-.762+me*(Wt+1.524)/16,Q=be=>[le+be*En(ae),R+be*Bt(ae),se+.009];N(me<3?16736826:me%2?6657942:12906441,Q(me%2?.065:.056),Q(.076),me%2?.0019:.0031,"nav",4)}J([le,R,se+.011],me=>{me.tube(16738357,[0,0,0],[.061,0,0],.004,"nav",4,.0014),me.tube(Pt,[0,0,0],[0,0,.004],.007,"nav",8)},(me,ae,Q,be)=>{me.rotation.z=3.75-wh(be)*(Y<0?4.2:3.59)-.015*Bt(ae*4)})}let ee=E-(s?.506:.547),Z=I+.048,k=w+.014;P(qe,ee,Z,k,.451,.407,.113,"r",-.18,0,0,.023),$(0,ee,Z+.011,k+.066,.362,.328,0,-.18,"display");for(let Y=0;Y<4;Y++)P(Y===1?6079883:Xe,ee-.121+Y*.083,Z-.16,k+.092,.051,.016,.018,"nav");if(!s){let Y=ee-.46;P(qe,Y,Z-.021,k,.413,.365,.103,"r",-.151,0,0,.018),$(1,Y,Z,k+.064,.373,.28,0,-.148,"display")}let ie=[E,I-.175,w+(s?.357:.463)],he=s?.163:.207;N(Xe,[E,I-.143,w+.119],ie,.07,"m",12),J(ie,Y=>{Y.ring(1382680,0,0,0,he,.022,[0,0,0],"r",32);for(let le=0;le<5;le++){let R=le*Ri/5;Y.tube(Xe,[0,0,-.035],[he*En(R),he*Bt(R),0],.014,"m",6)}Y.tube(dt,[0,0,-.059],[0,0,.014],.063,"m",12),Y.tube(11903358,[0,0,.015],[0,0,.018],.043,"m",12),Y.tube(qe,[0,he,0],[0,he,.089],.019,"r",8,.031)},(Y,le,R,se,ce,me)=>{Y.rotation.x=-.417,Y.rotation.z=-me*2.64+Bt(le*1.27)*.014});let G=s?E+.294:E+.467;P(dt,G,I-.035,w+.24,.171,.237,.302,"m",0,0,0,.028),J([G,I+.073,w+.225],Y=>{Y.tube(Xe,[0,0,0],[0,.219,0],.018,"m"),Y.tube(qe,[-.064,.202,0],[.062,.202,0],.035,"r",10),Y.tube(Sr,[.063,.202,0],[.072,.202,0],.022,"p",10)},(Y,le,R,se)=>{Y.rotation.x=-se*.627}),s||$(7,G,I+.025,w+.395,.166,.045)}let lt=ge+.023;if(N(Pt,[0,lt,xe],[0,Le,xe],n?.137:.101,"p",10,.05),!s){let E=n?1.467:1.088;for(let w of[-1,1])N(Xe,[w*.637,lt,xe+.252],[0,Le-.263,xe],.047),N(Pt,[w*.583,lt,xe-.136],[w*.133,Le-.859,xe],.049,"p"),N(Pt,[0,Le-.892,xe],[w*E,Le-.892,xe],.049,"p"),N(Xe,[w*E,Le-.892,xe],[0,Le-1.446,xe],.027),N(Pt,[w*E,Le-.892,xe],[w*E,Le+.66+.119*w,xe],.028,"p",5,.009),N(qe,[w*E,Le-.892,xe],[w*E,Le-.565,xe],.041,"r"),N(qe,[w*.613,Le-.882,xe],[w*.613,Le-.679,xe],.077,"r",10),N(w>0?4784035:16725040,[w*.613,Le-.675,xe],[w*.613,Le-.588,xe],.059,"nav",10),oe(qe,[w*.084,Le-.163,xe],[w*(Oe-.132),lt,_e+.457],.129,.012,"r",8),oe(qe,[w*E,Le-.89,xe],[w*(Oe-.159),lt,pe-.145],.073,.015,"r",8),r&&(N(Xe,[w*.265,Le-1.447,xe+.029],[w*.477,lt,xe+.061],.018),N(Xe,[w*.208,Le-.52,xe],[w*.197,Le+.94,xe],.014));let I=Le-1.364;P(Pt,0,I,xe-.285,.398,.143,.759),N(dt,[0,I+.022,xe-.459],[0,I+.183,xe-.459],.16,"m",14),J([0,I+.213,xe-.459],w=>{w.box(Pt,0,0,0,1.24,.113,.173,"p",0,0,0,.019),w.box(Rl,0,0,.09,.589,.059,.013,"p")},(w,C)=>{w.rotation.y=C*1.718}),N(Xe,[0,Le,xe],[0,Le+.843,xe],.018),J([0,Le+.623,xe],w=>{for(let C=0;C<5;C++){let B=(ee,Z)=>[.068*Bt(ee*1.293),Z-.009*ee,.144*ee];w.quad("r",C<2?Pt:Sr,B(C,0),B(C+1,0),B(C+1,-.326),B(C,-.326))}},(w,C)=>{w.rotation.y=.16+.181*Bt(3.84*C),w.rotation.x=.092*Bt(C*6.7)})}N(qe,[0,Le-.103,xe],[0,Le+.049,xe],.096,"r"),N(16771522,[0,Le+.051,xe],[0,Le+.159,xe],.079,"nav",12),N(dt,[0,Le+.159,xe],[0,Le+.189,xe],.084,"m");{let[E,I,w]=m,C=s?.129:.197;N(dt,[E,ge-.025,w+.261],[E,I-.074,w+.261],C*.59,"m",12);for(let B of[-1,1])N(Xe,[E+B*(C+.021),I-.204,w+.193],[E+B*(C+.021),I,w+.193],.031);N(Pt,[E,I,w+.384],[E,I,w+.058],C,"p",16),N(qn,[E,I,w+.094],[E,I,w+.019],C+.017,"r",18),N(Xe,[E,I,w+.018],[E,I,w+.007],C,"m",18),N(16774617,[E,I,w+.006],[E,I,w],C*.863,"on",18),re(E,I,w-.046,.587,.587,16772829)}if(n){let I=h+4.594,w=2.476;if(a){let C=new Zi(16757878,7.124,6.46,2);C.position.set(.188,I-1.645,7.647-.829),b.add(C),T.push((B,ee,Z,k)=>{C.intensity=k?7.124:0})}P(Pt,0,I,7.647,5.168,.239,.274,"p"),P(Sr,0,I+.154,7.647,5.16,.075,.276),$(6,0,I,7.647+.141,1.934,.18);for(let C of[-1,1]){let B=[w*C,I,7.647],ee=[C*2.79,h,7.647-.747];N(Pt,ee,B,.124,"p",10),N(Pt,[C*2.841,h,7.647+1.21],B,.102,"p",10),N(Sr,[w*C,I-.239,7.647],[w*C,I+.423,7.647],.138,"p"),N(Pt,[C*1.357,I,7.647],[C*2.538,I-1.27,7.647],.056,"p"),N(Xe,[C*2.786,h+.249,1.548],[C*3.867,h+4.07,3.744],.064),N(dt,[C*2.756,h+.236,3.757],[C*3.867,h+4.07,3.744],.047),oe(qe,[C*3.867,h+4.07,3.744],[C*.017,Le-.059,xe],.236,.023),oe(Yn,[C*3.867,h+4.07,3.744],B,.348,.026),oe(qe,B,[C*.02,Le-.469,xe],.416,.021,"r",16);for(let he of[-.064,.064]){let G=C*1.616+he;oe(Yn,[G,I-.26,7.647],[G,h+.772,4.981],.059,.022),N(Yn,[G,I-.217,7.647+.198],[G,h+1.096,7.647+.497],.021,"r")}ne(dt,C*1.61,I-.219,7.647,.17,.048,[0,Wt/2,0],"m",12),ne(xf,C*1.61,h+1.02,7.647+.522,.141,.043,[0,Wt/2,0],"p",12);let Z=h+.761,k=4.829,ie=C*1.256;P(dt,ie,h+.211,k,1.781,.354,1.47,"m"),te(ie,k,1.482,1.245);for(let he of[-1,1])P(Rl,ie+he*.755,h+.49,k,.146,.995,.834,"p"),N(12468765,[ie+he*.569,Z,k],[ie+he*.641,Z,k],.693,"p",20);N(4219990,[ie-.567,Z,k],[ie+.567,Z,k],.532,"r",16);for(let he=0;he<(r?18:9);he++){let G=he/(r?18:9),Y=ie-.56+G*1.12;N(he%4?4808007:7372639,[Y,Z,k],[Y+.04,Z,k],.554+L()*.023,"r",12)}for(let he=0;he<4;he++){let G=1.618+he*.834;P(he%2?Rl:6913415,C*1.681,h+.277,G,1.226,.539,.773,"p",0,0,0,.038),P(qe,C*1.681,h+.556,G,1.11,.011,.651,"r"),P(5338747,C*1.681,h+.477,G,1.259,.068,.821),$(4,C*2.303,h+.269,G,.573,.129,C*Wt/2)}for(let he of[.396,.49,.573,.683,.79,.93]){let G=et(he,C,.151,-.115);ne(qn,...G,.339,.105,[0,Wt/2,0],"r",18),oe(Yn,[G[0]-.187*C,G[1]+.654,G[2]],G,.051,.023)}P(dt,w*C,I-.211,7.647+.192,.429,.223,.174,"m",.427),P(16771780,w*C,I-.243,7.647+.279,.36,.145,.024,"on",.427)}for(let C=0;C<20;C++){let B=-2.036+C%10*.449,ee=8.664+U_(C/10)*.447;N(C%3?Qi:xf,[B,h+.158,ee],[B,h+.428,ee],.213,"r",8,.176),N(Yn,[B,h+.436,ee],[B+.039,h+.547,ee],.051,"r")}ht(0,h+.059,6.317,1.845,.841)}else if(!s){ht(0,h+.011,3.589,1.411,1.451);for(let E of[-1,1]){let I=1.289*E,w=3.467;te(I,w,.699,1.543),P(3359052,I,h+.318,w,.714,.594,1.917,"p",0,0,0,.057),P(14278871,I,h+.64,w,.736,.082,1.964,"p",0,0,0,.029);for(let B of[-1,1])P(qe,I+B*.217,h+.547,w+.967,.077,.113,.026,"r"),P(Xe,I+B*.217,h+.556,w+.982,.044,.062,.018,"m");$(E>0?5:3,I,h+.338,w+.967,.553,.093);let C=1.579*E;N(Xe,[C,h,5.508],[C,h+2.143,5.508],.06),N(Xe,[C,h+.116,4.687],[C,h+2.063,5.508],.041),N(Xe,[C,h+1.512,5.508],[E*.908,h+2.151,5.508],.036),oe(qe,[E*.099,Le-.474,xe],[C,h+2.119,5.508],.131,.012),ne(2106406,I,h+.728,w,.245,.054,[Wt/2,0,0],"r",16),E<0?U(C,h+1.04,5.661):(N(Qi,[C,h+.138,5.736],[C,h+1.329,5.736],.102,"p",12),N(Pt,[C,h+.941,5.736],[C,h+1.109,5.736],.109,"p",12))}N(Xe,[-1.581,h+2.138,5.508],[1.581,h+2.138,5.508],.061),N(dt,[0,h,5.428],[0,h+.691,5.428],.112,"m",12),N(Xe,[-.328,h+.587,5.428],[.328,h+.587,5.428],.061),P(qe,0,h+2.147,5.532,1.433,.195,.111,"r"),$(6,0,h+2.147,5.594,1.379,.172);for(let E=0;E<6;E++)ne(Yn,0,h+.12+E*.056,5.423,.179,.019,[Wt/2,0,0],"r",18)}X.emit(b),b.name=o,b.userData.helm=p,b.userData.searchlight=zt(...m);let A=0,_=-10,q;return b.userData.scan=(E,I,w,C)=>{if(Math.abs(E-_)<.1)return;_=E;let B=V.image.getContext("2d");q||(q=document.createElement("canvas"),q.width=512,q.height=512,q.getContext("2d").drawImage(V.image,0,0)),B.drawImage(q,0,0);let ee=E*1.5;if(B.fillStyle="#50f8ad2b",B.beginPath(),B.moveTo(256,248),B.arc(256,248,192,ee-.48,ee),B.fill(),I){let Z=I.p.clone().sub(w.p),k=256+.8*(Z.x*En(C)+Z.z*Bt(C)),ie=248+.8*(Z.z*En(C)-Z.x*Bt(C));Math.hypot(k-256,ie-248)<192&&(B.beginPath(),B.arc(k,ie,14+Bt(E*9)*3,0,Ri),B.fillStyle="#ff5736",B.fill(),B.fillStyle="#ffba74",B.font="bold 27px monospace",B.fillText("ECHO "+Math.round(Z.length())+" m",150,480))}V.needsUpdate=!0},b.userData.update=(E=0,I=1/60,w=0,C=!0,B=0)=>{A+=(Mr(-1,bh(1,w||0))-A)*(1-Math.exp(-I*5.4));for(let ee of T)ee(E,I,A,C,Mr(-1,bh(1,B||0)));D.on.color.setScalar(C?1:.033),D.glare.opacity=C?.43:0},b.userData.dispose=()=>{b.traverse(E=>E.geometry?.dispose());for(let E of Object.values(D))E.dispose();F.dispose(),O.dispose(),V.dispose(),S.dispose(),b.removeFromParent()},b.userData.update(),b}var Qt=z,Ps=2*Math.PI,{sin:Be,cos:ft,abs:Ul,min:V_,max:ya,sqrt:VM}=Math,Fn=Ki.clamp,_a=Ki.lerp,An=i=>(i=Fn(i,0,1),i*i*(3-2*i)),Cn=i=>new Ge(i),Lt=(i,e,t)=>new Qt(ft(i)*e,Be(i)*e,t),wr=i=>i.isVector3?i:new Qt(...i),Nl=i=>i-Math.floor(i),Zn=i=>Nl(Be(93.63*i+23.123)*24324.433),yf=(i,e)=>Cn(i).multiplyScalar(e),Ii=1119520,Mf=14207907,Ll=5174509,Dl=16756297,Th=15430655,Eh=["Riftjaw","Bell Widow","The Hollow"];function H_(i){i.vertexShader=`varying vec3 hidePoint;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 hidePoint=position;`),i.fragmentShader=`
 varying vec3 hidePoint;
 vec4 stipple(vec4 p){
  p=fract(p*.1031);
  p+=dot(p,p.wzxy+33.33);
  return fract((p.xxyz+p.yzzw)*p.zywx);
 }
 float tissueNoise(vec3 p){
  vec3 grid=floor(p);
  vec3 u=fract(p); u=u*u*(3.-2.*u);
  vec4 corners=dot(grid,vec3(1.,317.,1537.))+vec4(0.,1.,317.,318.);
  vec4 z=mix(stipple(corners),stipple(corners+1537.),u.z);
  return mix(mix(z.x,z.y,u.x),mix(z.z,z.w,u.x),u.y);
 }
 `+i.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec3 skinScale=hidePoint*vec3(1.3,1.6,1.);
 float flow=tissueNoise(skinScale*.71);
 float pigment=tissueNoise(skinScale*2.15+flow*1.83);
 float freckles=tissueNoise(skinScale*9.3+pigment);
 float ridges=abs(sin(9.*hidePoint.y+4.*hidePoint.z+flow*12.+pigment*3.));
 float pores=tissueNoise(skinScale*28.33);
 float tone=.46+flow*.33+pigment*.42+freckles*.21+pores*.17;
 tone*=1.-.36*smoothstep(.65,.87,pigment*.72+.28*freckles);
 diffuseColor.rgb*=mix(tone,1.,smoothstep(.34,.61,diffuseColor.g));
 diffuseColor.rgb+=vec3(.063,.082,.071)*smoothstep(.69,.83,.40*flow+.26*pigment+.34*freckles)*ridges;
 `).replace("#include <roughnessmap_fragment>",`
 #include <roughnessmap_fragment>
 roughnessFactor=clamp(.25+.23*pigment+.08*pores,.22,.57);
 `).replace("#include <normal_fragment_maps>",`
 #include <normal_fragment_maps>
 float bumps=.19*freckles+.13*pores+.09*ridges+.27*pigment;
 vec2 bruise=vec2(dFdx(bumps),dFdy(bumps));
 normal=normalize(normal-vec3(bruise*.77,0.));
 `)}var Ls=class{constructor(e){this.q=e,this.positions=[],this.colors=[],this.uv=[],this.faces=[[],[]]}grid(e,t,n,s,r=!1,a=!0){let o=this.faces[+r],l=this.positions.length/3,c=e+(a?0:1);for(let u=0;u<=t;u++)for(let d=0;d<c;d++){let h=d/e,f=u/t,g=Ps*h,x=n(g,f,d,u),m=typeof s=="function"?s(g,f,d,u):s,p=Cn(m);this.positions.push(x.x,x.y,x.z);let b=r?1.5:.86+.24*Zn(l+u*c+d);if(this.colors.push(p.r*b,p.g*b,p.b*b),this.uv.push(h,f),u<t&&d<e){let T=l+u*c,M=T+d,L=T+(d+1)%c;o.push(M,L,M+c,L,L+c,M+c)}}}egg(e,t,n,s=!1,r=9,a=6,o=0){let l=wr(e),c=ft(o),u=Be(o);this.grid(r,a,(d,h)=>{let f=Be(Math.PI*h),g=t[0]*ft(d)*f,x=t[1]*Be(d)*f;return new Qt(l.x+c*g-u*x,l.y+u*g+c*x,l.z-t[2]*ft(Math.PI*h))},n,s)}tube(e,t,n,s=6,r=!1){let a=e.map(wr),o=a.length-1,l=new Qt(0,1,0),c=a.map((u,d)=>{let h=a[V_(o,d+1)].clone().sub(a[ya(0,d-1)]).normalize();Ul(l.dot(h))>.97&&(l=new Qt(1,0,0)),Ul(l.dot(h))>.97&&(l=new Qt(0,0,1));let f=new Qt().crossVectors(l,h).normalize();return l=new Qt().crossVectors(h,f).normalize(),[f,l]});this.grid(s,o,(u,d,h,f)=>{let g=t[f]??t[0];return a[f].clone().addScaledVector(c[f][0],g*ft(u)).addScaledVector(c[f][1],g*Be(u))},n,r)}hull(e,t,n,s=0,r=.02){this.grid(t,e.length-1,(a,o,l,c)=>{let[u,d,h,f=0]=e[c],g=1+r*(Be(s*a+o*3)+.35*Be(a*11+o*19));return new Qt(d*g*ft(a),h*g*Be(a)+f,u)},n)}fin(e,t,n=Ii){let s=e.map(wr),r=s[0],a=s.at(-1);this.grid(s.length-1,3,(o,l,c)=>r.clone().lerp(a,c/(s.length-1)).lerp(s[c],l),(o,l,c)=>Cn(t).lerp(Cn(n),l*.7+c%2*.16),!1,!1),this.tube(s,s.map((o,l)=>l===s.length-1?.035:.09),n,5)}fang(e,t,n,s=Mf){let r=wr(e),a=wr(t);this.tube([r,r.clone().lerp(a,.53).add(new Qt(0,0,-n*.74)),a],[n,n*.65,.008],(o,l)=>Cn(s).lerp(Cn(16774374),l),this.q<2?5:7)}build(e=0,t=1){let n=new Ot,s=new dn,r=[];n.setAttribute("position",new vt(this.positions,3)),n.setAttribute("color",new vt(this.colors,3)),n.setAttribute("uv",new vt(this.uv,2)),n.setIndex(this.faces[0].concat(this.faces[1])),n.addGroup(0,this.faces[0].length,0),this.faces[1].length&&n.addGroup(this.faces[0].length,this.faces[1].length,1),n.computeVertexNormals();let a=new Un({vertexColors:!0,roughness:.34,metalness:.08,side:Vt});this.q>0&&(a.onBeforeCompile=H_);let o=new bn({vertexColors:!0,side:Vt,toneMapped:!1}),l=e?new Jr(n,[a,o]):new bt(n,[a,o]);if(s.add(l),e){let c=[],u=[],d=e/t;for(let h=0;h<=t;h++){let f=new or;h&&(f.position.z=d),(h?r[h-1]:l).add(f),r.push(f)}for(let h=2;h<this.positions.length;h+=3){let f=Fn(this.positions[h]/d,0,t-1e-4);c.push(Math.floor(f),Math.ceil(f),0,0),u.push(1-Nl(f),Nl(f),0,0)}n.setAttribute("skinIndex",new ms(c,4)),n.setAttribute("skinWeight",new vt(u,4)),l.bind(new $r(r)),l.frustumCulled=!1}return{group:s,spine:r,mesh:l}}};function G_(i){let e=new Ls(i),t=new Ls(i),n=2507856,s=6064005,r=6569808,a=(d,h)=>Cn(n).lerp(Cn(8558225),Fn(-Be(d)*1.5-.3,0,1)).multiplyScalar(.82+.17*ft(48*h+8*Be(d))+.07*Be(79*h-d*9));e.hull([[-1.1,.18,.2],[-.8,2.8,1.7],[.5,3.8,2.9],[2,4.2,3.75],[3.5,4.35,4.05],[6,4.37,4.13],[8,4.16,4],[10,3.87,3.7],[12,3.55,3.5],[14,3.32,3.13],[16,3,2.87],[18,2.74,2.54],[20,2.35,2.31],[22,2,1.98],[24,1.77,1.72],[26,1.41,1.44],[28,1.15,1.26],[30,.95,1.18],[32,.8,1.04],[34,.57,.78],[36,.05,.06]],32+i*8,a,12,.033),e.hull([[-5.8,.12,.1,1.24],[-5.55,1.65,.58,1.3],[-5,2.42,.83,1.34],[-4,2.94,1.2,1.47],[-2,3.52,1.6,1.7],[0,3.83,1.89,1.77],[2,4.08,2.06,1.87],[4,3.8,2,1.53]],36,a,8),e.egg([0,.4,-2.6],[3.05,.46,2.9],r,!1,22),e.egg([0,0,-.36],[2.95,2.28,1.1],2428706,!1,22),t.hull([[-5.9,.12,.1,-1.1],[-5.5,1.6,.65,-1.15],[-4.6,2.38,.86,-1.23],[-3.4,2.86,1,-1.36],[-1.5,3.25,1.24,-1.57],[0,3.55,1.45,-1.73],[2.2,3,1.12,-1.4],[3.7,.05,.07,-1.1]],28,a,8),t.egg([0,-.48,-2.6],[2.94,.33,2.86],r,!1,22),t.egg([0,-.26,-2.4],[1.65,.36,2.45],7423316,!1,20);for(let d of[-1,1]){for(let h=0;h<(i?2:1);h++)for(let f=0;f<14;f++){let g=.047+f*.123,x=d*(2.77-.42*h)*Be(g),m=-1.2-(4-.47*h)*ft(g),p=(f%4===2?1.65:.7+.53*Zn(f))*(h?.62:1);e.fang([x,.61,m],[x*.91,.15-p,m+.29],.21-.055*h),t.fang([x*.94,-.6,m+.15],[x*.83,-.15+p*.82,m+.54],.19-.045*h)}e.egg([2.45*d,1.91,-4.03],[.84,.47,.46],Ii,!1,13,8,d*.31),e.egg([2.44*d,1.92,-4.31],[.5,.245,.26],Ll,!0,14,7,d*.31),e.egg([2.44*d,1.93,-4.55],[.068,.221,.04],Ii,!1,7),e.tube([[d*1.64,2.04,-4.7],[d*2.62,2.42,-4.04],[d*3.34,2.79,-2],[d*3.52,3.36,1],[d*3,3.54,4]],[.11,.32,.48,.46,.09],s,8),e.tube([[d*.11,1.1,-5.58],[d*1.65,.9,-5.2],[d*2.61,.84,-4.16],[d*3.31,.6,-2.43],[d*3.64,.28,-.65],[d*3.92,.84,1.1]],[.13,.28,.31,.28,.34,.14],n,8);for(let h=0;h<6;h++){let f=1.34+h*.05,g=d*(.43+.234*h),x=-5.63+.047*h;e.egg([g,f,x],[.119,.075,.097],h===4?Ll:Ii,h===4,6,4)}for(let h=0;h<4;h++){let f=-1.36+h*.71,g=2.53+h*.24;e.fang([d*3,g,f],[d*(3.76+.25*h),g+.84,f+2.92],.49,s),t.fang([d*(2.37+h*.22),-1.4,f-2.4],[d*(3.05+h*.31),-2.26,f-.61],.26,s)}t.tube([[d*1.41,-1.18,-5.14],[d*2.17,-1.54,-4.77],[d*2.68,-2.5,-4.26],[d*2.5,-3.11,-3.7],[d*2.7,-3.72,-2.5]],[.16,.13,.084,.06,.01],s),e.tube([[d*.71,1.94,-4.89],[d*1.16,2.9,-2.14],[d*1.68,3.45,.15],[d*1.72,3.73,4],[d*1.48,3.84,6.3]],[.07,.33,.36,.48,.13],n,7);for(let h=0;h<4;h++){let f=2+h*1.19,g=4+.11*h;e.tube([[3.1*d,2.45,f],[g*d,.93,f+.73],[(g+.17)*d,-.42,f+.67],[3.44*d,-2.13,f]],[.18,.3,.27,.1],Ii),e.tube([[(g+.12)*d,.93,f+.42],[(g+.35)*d,-.42,f+.43],[3.68*d,-1.82,f]],[.058,.117,.025],Ll,5,!0)}e.fin([[3*d,0,4],[6*d,.03,5],[9*d,.42,7.3],[13*d,1.2,12.8],[9*d,.1,10.9],[8*d,-.2,12],[6*d,-.6,10.7],[3*d,-.8,11]],1982026,s);for(let h=0;h<23;h++){let f=7+h*1.14,g=4.39-(f-7)*.15;e.egg([d*g,.62*Be(f*.69),f],[.13,.116,.2],Ll,!0,6,4)}}e.fin([[0,3.49,4],[0,6,6.5],[0,8.1,9],[0,10.3,13.6],[0,7.4,12.4],[0,5.9,12.9],[0,4.9,13.8],[0,2.2,16]],1585986,s);for(let d=0;d<9;d++){let h=14+d*1.97,f=3.32-d*.28;e.fin([[0,f-.52,h],[0,f+1.92-d*.125,h+2.6],[0,f-.53,h+2.25]],n,s)}for(let d of[1,-1])e.fin([[0,0,28],[0,d*2.4,31],[0,d*6.5,35],[0,d*7.1,38.2],[0,d*2.9,35.5],[0,0,36]],n,s);let{group:o,spine:l}=e.build(36,14),c=t.build().group,u=new dn;return u.position.z=1.9,c.position.z=-1.9,u.add(c),o.add(u),{group:o,animate(d,h){u.rotation.x=-.19-.36*h-.066*Be(2.31*d);for(let f=1;f<l.length;f++){let g=d*2.1-f*.53;l[f].rotation.y=(.062+.017*f)*Be(g),l[f].rotation.x=.055*ft(g*.83)}}}}function W_(i){let e=new Ls(i),t=5649481,n=11824723,s=new dn,r=[];e.grid(36+i*8,18,(o,l)=>{let c=(5.15-.9*l)*Math.pow(Be(l*Math.PI),.53)*(1+.062*ft(o*10+l*2.1));return new Qt(ft(o)*c,12.8*l-4.3,-c*Be(o)+l*l*2)},(o,l)=>yf(t,1+.32*ft(o*10+l*2.1)+.27*Be(l*23))),e.egg([0,1.72,-3.32],[3.25,2.58,1.64],Ii,!1,26,13),e.egg([0,1.64,-4.01],[2.15,1.79,1.32],Dl,!0,26,14),e.egg([0,1.68,-4.43],[.79,1.76,1.13],1445658,!1,20,12),e.egg([.29,2.42,-5.41],[.24,.17,.08],16774364,!0);for(let o of[-1,1]){e.tube([[0,3.41,-4.04],[1.43*o,3.82,-3.84],[2.89*o,3.33,-3.14],[4.31*o,1.42,-1.76],[4.18*o,-1,-.82]],[.15,.6,.65,.59,.17],t,11);for(let l=0;l<3;l++)e.egg([o*(2.3+l*.52),-.32+l*.51,-3.61+l*.25],[.37,.34,.4],Dl,!0),e.fang([o*(2.1+l*.62),-.8,-3.29+l*.24],[o*(1.21+l*.61),-2.7-l*.4,-4.75],.33,n)}for(let o=0;o<10;o++){let l=o*Ps/10,c=[];for(let d=0;d<11;d++){let h=.56+d*.042,f=(5.18-.9*h)*Math.pow(Be(h*Math.PI),.53);c.push([ft(l)*f,12.8*h-4.3,f*Be(l)+h*h*2])}e.tube(c,[.37,.37,.34,.34,.3,.28,.25,.21,.18,.14,.08],t,7);for(let d=1;d<9;d++){let h=wr(c[d]).add(new Qt(ft(l),0,Be(l)).multiplyScalar(.31-.012*d));e.egg(h,[.102,.121,.105],Dl,!0,6,4)}let u=l+.2;e.fang([ft(u)*3.6,4.3,Be(u)*3.6+1],[ft(u)*4.6,6.6+.44*Be(l*3),Be(u)*4.6+1.8],.48,t)}let a=e.build().group;s.add(a);for(let o=0;o<8;o++){let l=new Ls(i),c=17+6*Zn(o+6),u=1.23+Zn(12+o)*.35,d=g=>u*(1-g)**1.14+.037;l.grid(9+i*2,24,(g,x)=>new Qt(d(x)*ft(g),d(x)*Be(g),c*x),(g,x)=>Cn(t).lerp(Cn(n),.42+.38*Be(g)+.15*ft(x*84)));for(let g=1;g<(i?17:11);g++){let x=g/(i?18:12),m=d(x),p=x*c;for(let b of[-1,1])l.egg([b*m*.36,m*.89,p],[m*.23,m*.19,m*.31],n,!1,6,4),l.egg([b*m*.36,m*1.03,p],[m*.15,m*.083,m*.2],g%4===0?Dl:Ii,g%4===0,6,4)}let h=(o+.5)*Ps/8,f=l.build(c,13);f.group.position.set(2.34*Be(h),-1.9,2.34*ft(h)),f.group.rotation.y=h,r.push(f),s.add(f.group)}return{group:s,animate(o,l){a.scale.set(1+.052*Be(o*1.85),1-.043*Be(o*1.85),1+.04*Be(o*1.85));for(let c=0;c<r.length;c++){let u=r[c],d=o*1.58+c*1.8;for(let h=0;h<u.spine.length;h++){let f=u.spine[h],g=h/13;f.rotation.x=h===0?.36+.28*ft(d):-.052-.26*Be(d-g*5.2)-g*.14-l*.058,f.rotation.y=.135*ft(d*.72-g*4.7)+.055*(c%2?1:-1)+g*.128}}}}}function X_(i){let e=new Ls(i),t=3287619,n=9930387,s=6171721,r=56+i*12;e.hull([[4,.1,.1],[3.55,2.7,2.7],[2,4.3,4.3],[.3,5,5],[-1.8,5.7,5.7],[-3.8,6.62,6.62],[-4.35,7.33,7.33],[-4,8.15,8.15],[-2,9.11,9.11],[.4,9.7,9.7],[3,10,10],[6,9.85,9.85],[9,9.15,9.15],[13,8.4,8.4],[17,7,7],[21,6,6],[25,4,4],[29,2.8,2.8],[33,1.7,1.7],[40,.08,.08]],r,(l,c)=>Cn(c<.29?s:t).multiplyScalar(.87+.25*ft(14*l+c*6)+.17*Be(c*32)),14,.048),e.egg([0,0,2.75],[3.5,3.5,.7],1314596,!1,24),e.egg([0,0,1.95],[1.5,1.5,.16],Th,!0,22),e.egg([0,0,1.81],[.83,.83,.2],Ii,!1,18);for(let l=0;l<4;l++){let c=[54,47,37,29][l],u=7.38-1.18*l,d=-4+1.83*l;e.grid(c,8,(h,f)=>{let g=f*Ps;return Lt(h,u+.43*ft(g)+.12*ft(h*14),d+.38*Be(g)+.071*Be(h*17))},h=>yf(s,.54+.35*Be(17*h)));for(let h=0;h<c;h++){let f=Ps*h/c+.064*l+.023*Zn(h),g=u+.12*ft(f*14),x=d,m=(h%3===0?2.53:1.38+.73*Zn(h+l))*(1-l*.114);e.fang(Lt(f,g,x),Lt(f+.076*Zn(h+l),g-m,x-.96+.55*l-.31*Zn(h)),.34-.041*l,l%2?n:Mf)}}for(let l=0;l<14;l++){let c=Ps*(l+.5)/14,u=l%2===0?1.25:0;e.tube([Lt(c,7.36,-4.42),Lt(c,8.65,-3.43),Lt(c,10.38,0),Lt(c,11,3.3),Lt(c,10.75,6),Lt(c,10,9.2),Lt(c,8.4,14)],[.18,.64,.76,1,.7,.48,.04],5786469,8),e.tube([Lt(c,9.39,-1.8),Lt(c+.053,11.1,-4.53),Lt(c+.12,12.81+u*.45,-6.12),Lt(c+.17,13.64+u,-6.56-u)],[1.22,.89,.49,.04],(d,h)=>Cn(t).lerp(Cn(n),h),9),e.fang(Lt(c,10.1,4.2),Lt(c-.11,15+u,11+u),.96,t),e.egg(Lt(c,8.15,-3.87),[.61,.46,.64],Ii,!1,9,6,c),e.egg(Lt(c,8.16,-4.32),[.41,.193,.32],Th,!0,9,6,c);for(let d=0;d<8;d++){let h=1.8*d+1.3,f=10.4-ya(0,h-5)*.209;e.egg(Lt(c+.156,f,h),[.15,.17,.38],Th,!0,7,5)}}let{group:a,spine:o}=e.build(40,10);return{group:a,animate(l,c){a.scale.setScalar(1+Be(l*2.7)*.021+c*.085);for(let u=1;u<o.length;u++)o[u].rotation.y=.016*u*ft(l*1.5-u*.65),o[u].rotation.x=.012*u*Be(l*1.7-u*.54)}}}function q_(i){let e=[72,130,225,320][i],t=new Float32Array(e*3),n=new Ot,s=new Ct(t,3).setUsage(Zc);n.setAttribute("position",s);let r=new cr({color:11591645,size:.205,transparent:!0,depthWrite:!1,opacity:.75}),a=new gs(n,r);a.frustumCulled=!1,a.visible=!1;let o=Array.from({length:e},(l,c)=>({u:Zn(c*3),angle:Zn(c*3+1)*Ps,force:.34+.66*Zn(c*3+2)}));return{cloud:a,update(l,c,u,d){if(a.visible=l.foam>.05,!a.visible)return;let h=[4.1,4.8,9.4][l.index];a.position.set(l.p.x,u,l.p.z);for(let f=0;f<e;f++){let{u:g,angle:x,force:m}=o[f],p=Nl(c*(.64+.36*m)+g),b=h*(.69+.48*m)+p*(2+m*5),T=(1.3+d*7.1)*m*l.foam;t[3*f]=b*ft(x),t[3*f+1]=4*T*p*(1-p),t[3*f+2]=b*Be(x)}s.needsUpdate=!0,r.opacity=.6*l.foam}}}var Y_=[5.5,7.2,10.5],Z_=[.24,.36,.58],va=[3.1,3.6,6.5],J_=[G_,W_,X_],Sf=i=>(i.y=0,i),br=(i,e)=>Sf(e.clone().sub(i)),vf=i=>Math.atan2(-i.x,-i.z),Ma=class{constructor(e,t=2){this.scene=e,this.quality=Fn(t|0,0,3),this.models=[],this.spray=q_(this.quality),e.add(this.spray.cloud),this.enabled=!0,this.throttle=null,this.lights=!1,this.risk=0,this.wait=25,this.active=null,this.events=[]}clear(){this.active&&this.active.group.removeFromParent(),this.active=null,this.spray.cloud.visible=!1,this.risk=0,this.events.length=0,this.wait=25}dispose(){this.clear(),this.spray.cloud.removeFromParent(),this.spray.cloud.geometry.dispose(),this.spray.cloud.material.dispose();for(let e of this.models)e?.group.traverse(t=>{if(t.geometry?.dispose(),t.skeleton?.dispose(),t.material)for(let n of[t.material].flat())n.dispose()});this.models=[]}spawn(e,t,n,s,r=!1){var g;this.active&&this.active.group.removeFromParent(),this.spray.cloud.visible=!1;let a=Fn(e|0,0,2),o=(g=this.models)[a]??(g[a]=J_[a](this.quality)),{group:l}=o,c=l.position,u=Sf(new Qt(0,0,-1).applyQuaternion(n.q)).normalize();u.lengthSq()<.01&&u.set(0,0,-1);let d=new Qt(-u.z,0,u.x),h=Fn(n.v.dot(u),0,22);c.copy(n.p),r||c.addScaledVector(u,78+h*4.7+a*8).addScaledVector(d,(Math.random()<.5?-1:1)*(15+Math.random()*12)),c.y=ri(s,c.x,c.z,t).height+(r?va[a]:-14-a*4);let f=r?new Qt(0,0,-1):br(c,n.p).normalize();return l.rotation.set(0,vf(f),0,"YXZ"),this.active={index:a,name:Eh[a],group:l,p:c,q:l.quaternion,model:o,dir:f,phase:r?"preview":"warning",preview:r,born:t,phaseAt:t,noticed:!1,quiet:0,forcedNoise:!1,hit:!1,foam:0,oldBoat:n.p.clone(),surface:c.y-(r?va[a]:-14-a*4)},o.animate(t,r?.7:0),this.scene.add(l),this.active}emit(e,t=0){let n=this.active;this.events.push({type:e,damage:t,index:n.index,name:n.name,p:n.p.clone()})}change(e,t){let n=this.active;n.phase=e,n.phaseAt=t,e==="dive"?(n.diveHeight=n.p.y-n.surface,n.divePitch=n.group.rotation.x,n.hit||this.emit("escape")):this.emit(e)}update(e,t,n,s){this.events.length=0;let r=Fn(Ul(this.throttle??n.throttle??0),0,1),a=Fn(Math.hypot(n.v.x,n.v.z)/14,0,1),o=Fn(.72*r+.17*a+(this.lights?.29:0)+.055*(s.storm||0),0,1);if(this.risk+=(o-this.risk)*(1-Math.exp(-t*1.24)),!this.active&&this.enabled){this.wait=ya(0,this.wait-t);let M=1/210+this.risk**1.6/78;if(this.wait===0&&Math.random()<1-Math.exp(-t*M)){let L=Math.random();this.spawn(L<.82?0:L<.97?1:2,e,n,s)}}let l=this.active;if(!l)return this.events;let{index:c,p:u,group:d,dir:h}=l,f=e-l.born;if(l.preview)return u.y=l.surface+va[c]+.19*Be(f*1.17),d.rotation.x=.03*Be(f*.61),d.rotation.z=c===2?.22*Be(f*.62):.03*Be(f*.77),l.model.animate(e,.67+.32*Be(f*1.36)),this.events;l.noticed||(l.noticed=!0,this.emit("warning"));let g=u.clone(),x=e-l.phaseAt,m=0,p=0,b=0,T=0;if(l.phase==="warning"||l.phase==="breach"){let M=br(u,n.p),L=M.length();h.lerp(M.normalize(),1-Math.exp(-t*3.8)).normalize();let F=Fn((L-(l.phase==="warning"?62:47+c*4))*.65,0,11);u.addScaledVector(h,t*F)}if(l.phase==="warning"&&(l.forcedNoise||(l.forcedNoise=r>.34||this.lights),l.quiet=r<.15&&!this.lights?l.quiet+t:0,T=_a(-14-c*4,-3.9-c*1.2,An(x/3.7)),b=.14,l.foam=.25*An((x-.8)/2.7),l.forcedNoise&&l.quiet>1.8?this.change("dive",e):x>3.75&&this.change("breach",e)),l.phase==="breach"){x=e-l.phaseAt;let M=An(x/.99);p=Be(Math.PI*Fn(x/1.86,0,1)),T=_a(-3.9-c*1.2,va[c],M)+(2.1+c*.62)*p,b=(c===1?.09:.39)*p+.12,m=An(x/.57),l.foam=.29+.71*An(x/.48),x>2.27&&(h.copy(br(u,n.p)).normalize(),l.speed=[19.3,17.5,22.8][c],l.previousRange=br(u,n.p).length(),this.change("attack",e))}if(l.phase==="attack"){x=e-l.phaseAt,u.addScaledVector(h,l.speed*t),T=_a(va[c],c===2?2.2:1.12,An(x/1.4))+.35*Be(x*4),b=.12-.16*An(x/1.3),m=1,l.foam=1;let M=[4.1,4.7,4.8][c],L=br(l.oldBoat,g).addScaledVector(h,M),F=br(n.p,u).addScaledVector(h,M),O=F.clone().sub(L),V=Fn(-L.dot(O)/ya(1e-6,O.lengthSq()),0,1),S=F.length(),v=L.addScaledVector(O,V).length();!l.hit&&v<=Y_[c]+.42*(n.beam||4)&&Ul(n.p.y-u.y)<10+4*c&&(l.hit=!0,l.hitAt=e,p=1,this.emit("hit",Z_[c])),(F.dot(h)>2+2*c||x>5.8||x>1&&S>l.previousRange+.01)&&this.change("dive",e),l.previousRange=S}if(l.phase==="dive"){x=e-l.phaseAt;let M=An(x/3.9);if(u.addScaledVector(h,t*(l.speed||8)*.8),b=_a(l.divePitch,-.82,An(x/1.9)),T=_a(l.diveHeight,-36-c*5,M),l.foam*=Math.exp(-t*1.36),m=1-An(x/.61),x>4.6)return l.group.removeFromParent(),this.active=null,this.spray.cloud.visible=!1,this.wait=30,this.events}if(l.hit){let M=An((e-l.hitAt)/.21);m*=1-M,b-=.19*M*(1-An((e-l.hitAt-.1)/.46)),p=ya(p,1-An((e-l.hitAt)/.57))}return l.surface=ri(s,u.x,u.z,e).height,u.y=l.surface+T,d.rotation.set(b,vf(h),c===2?.28*Be(f*.88)+m*.22:.055*Be(f*1.72),"YXZ"),l.model.animate(e,m),this.spray.update(l,e,l.surface,p),l.oldBoat.copy(n.p),this.events}};var yt=(i,e)=>i+Math.random()*(e-i),Pi=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),ln=(i,e,t,n=.06)=>i.setTargetAtTime(e,t,n);function Er(i,e,t=0){let n=i.createGain();return n.gain.value=t,n.connect(e),n}function Tf(i,e,t){let n=i.createStereoPanner();return n.pan.value=Pi(t,-1,1),n.connect(e),n}function Ef(i,e,t,n){let s=i.createBiquadFilter();return s.type="bandpass",s.frequency.value=t,s.Q.value=n,s.connect(e),s}function bf(i,e){let t=i.sampleRate,n=i.createBuffer(1,t*7,t),s=n.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=yt(-1,1)*(e?.16:1);if(e){let r=Array.from({length:64},()=>{let a=yt(940,6100),o=yt(122,530),l=new Float32Array(Math.min(.04,6/o)*t);for(let c=0;c<l.length;c++){let u=c/t;l[c]=Math.exp(-o*u)*(Math.sin(6.283*u*a*(1+3.2*u))+yt(-.7,.7))}return l});for(let a=0;a<3100;a++){let o=r[Math.floor(yt(0,r.length))],l=Math.floor(yt(0,s.length-o.length)),c=yt(.035,.34);for(let u=0;u<o.length;u++)s[l+u]+=c*o[u]}}return n}function Tr(i,e,t,n,s,r){let a=Er(i,Tf(i,t,r)),o=Ef(i,a,n,s),l=i.createBufferSource();return l.buffer=e,l.loop=!0,l.playbackRate.value=yt(.91,1.06),l.connect(o),l.start(0,yt(0,e.duration)),{level:a.gain,freq:o.frequency}}function Ah(i,e){let t=Float32Array.from([0,...e]);return i.createPeriodicWave(new Float32Array(t.length),t)}var wf=[[34,73,[1,.55,.26,.53,.14,.12,.21,.095,.048,.079]],[26,43,[1,.71,.87,.24,.44,.26,.17,.11,.084,.12,.094,.038]],[57,141,[1,.19,.58,.09,.29,.11,.22,.095,.14,.045,.053]]],Fl=class{constructor(){this.lastImpact=-10,this.lastCreak=-10,this.lastClick=-1,this.lastRoll=0,this.next=0,this.engineIndex=-1,this.volume=0}unlock(){if(!this.failed)try{this.ctx||this.init(),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{this.failed=!0}}init(){let e=this.ctx=new AudioContext({latencyHint:"interactive"}),t=e.createDynamicsCompressor();t.threshold.value=-13,t.ratio.value=5,t.attack.value=.004,t.release.value=.28,t.connect(e.destination),this.main=Er(e,t,this.volume*.84),this.white=bf(e,!1);let n=bf(e,!0);this.sides=[-.78,.78].map(s=>({swell:Tr(e,this.white,this.main,139,.62,s),wind:Tr(e,this.white,this.main,482,1.2,s),hiss:Tr(e,this.white,this.main,1540,.83,s),rain:Tr(e,n,this.main,3810,.49,s)})),this.whistle=Tr(e,this.white,this.main,921,17,-.24),this.prop=Tr(e,this.white,this.main,206,.72,.15),this.rumble=Er(e,this.main),this.engineWaves=wf.map(([,,s])=>Ah(e,s)),this.banks=[1,.43].map(s=>{let r=e.createOscillator();return r.connect(Er(e,this.rumble,s)),r.start(),r}),this.hornWave=Ah(e,[1,.72,.27,.32,.18,.07,.12,.045]),this.growl=Ah(e,[1,.44,.36,.25,.21,.36,.13,.14,.05,.03,.043,.015])}voice(e,t,n,s,r=0,a=0,o=null,l=.008,c=.9,u=0){if(!this.ctx||this.failed||this.volume<=0||!(s>0))return;let d=this.ctx,h=d.currentTime+Math.max(0,a),f=Tf(d,this.main,r),g=Er(d,f),x=o==="noise",m=x?d.createBufferSource():d.createOscillator(),p=m,b,T;x?(p=Ef(d,g,e,c),m.buffer=this.white,m.loop=!0,m.connect(p)):(o&&m.setPeriodicWave(o),m.connect(g)),p.frequency.setValueAtTime(e,h),p.frequency.exponentialRampToValueAtTime(t,h+n),u&&(b=d.createOscillator(),b.frequency.value=yt(3.4,8.4),T=Er(d,p.frequency,u),b.connect(T),b.start(h),b.stop(h+n)),g.gain.setValueAtTime(0,h),g.gain.linearRampToValueAtTime(s,h+Math.min(l,n*.63)),g.gain.exponentialRampToValueAtTime(5e-5,h+n),m.onended=()=>{m.disconnect(),p.disconnect(),g.disconnect(),f.disconnect(),b?.disconnect(),T?.disconnect()},x?m.start(h,yt(0,this.white.duration)):m.start(h),m.stop(h+n+.003)}wash(e,t,n,s,r=0,a=0,o=.01,l=.72){this.voice(e,t,n,s,r,a,"noise",o,l)}thunder(e=0){if(!this.ctx||this.failed)return;let t=yt(-.78,.78),n=Pi(e,0,20),s=1/(1+n*.13);this.wash(1780*s+120,162,.68,.81*s,t,n,.008),this.wash(264,62,3.2,1.62*s,t,n+.04,.075,.53),this.voice(68,28,2.1,.39*s,t,n+.09,null,.045);for(let r=0;r<6;r++){let a=n+yt(.1,.33)+r*.42;this.wash(yt(92,198),42,yt(2.1,4.3),1.8*s/(1+r*.34),yt(-.87,.87),a,yt(.15,.37),.43)}}event(e,t=0){if(!this.ctx||this.failed)return;let n=this.ctx.currentTime,s=yt(-.56,.56),r=[111,81,179][t]||112;switch(e){case"horn":this.voice(r,r*.98,1.57,.32,0,0,this.hornWave,.114,.9,.65),this.voice(r*1.013,r*.995,1.9,.16,-.44,.042,this.hornWave,.116),this.wash(490,241,1.42,.19,.08,0,.11);break;case"warning":this.voice(93,58,3.8,.23,s,0,this.growl,.67,.8,4.1),this.voice(166,73,2.8,.095,s,.27,this.growl,.51,.8,6),this.wash(318,102,3.8,.39,s,.13,.65,1.8);break;case"breach":this.wash(186,49,2.9,1.3,s,0,.27),this.wash(720,3190,2.3,.68,-s,.16,.27),this.wash(2480,635,2.6,.64,s,.46,.19),this.voice(61,117,1.83,.31,s,0,this.growl,.32,.9,4.7);for(let a=0;a<8;a++){let o=.21+.071*a+yt(0,.016);this.voice(yt(510,733),yt(153,219),.14,.089,s,o,this.growl,.009),this.wash(1680,765,.13,.19,s,o)}break;case"attack":this.voice(185,45,1.63,.38,s,0,this.growl,.079,.91,8),this.wash(570,118,1.22,1.03,s,.04,.105),this.wash(1200,2850,.82,.42,-s,.19);break;case"hit":this.voice(135,36,.82,.47,s),this.wash(1770,80,.74,.81,s),this.voice(304,168,.45,.105,-s,.1,this.hornWave,.012,.9,11);break;case"escape":this.wash(1790,336,1.83,.41,-s,.08,.2),this.voice(92,36,2.1,.19,s,.06,this.growl,.21,.94,2);break;case"flare":this.wash(780,2590,.24,.82,-.14),this.wash(4210,1950,1.57,.47,.33,.03,.057),this.voice(192,73,.22,.23);break;case"click":if(n-this.lastClick<.048)break;this.lastClick=n,this.wash(3710,922,.076,.23),this.voice(471,292,.061,.12);break}}update(e,t,n,s=1){if(this.volume=Pi(s),!this.ctx||this.failed)return;let r=this.ctx.currentTime;if(r<this.next)return;this.next=r+.025,ln(this.main.gain,this.volume*.84,r,.016);let a=Pi(t.storm||0),o=Pi(t.rain||0),l=Pi(t.night||0),c=e?.roll||0,u=e?.slam||0,d=e?.wet||0,h=Math.abs(e?.throttle||0),f=e?.wake||0,g=Pi(Math.abs(e?.speed||0)/(e?.maxSpeed||15)),x=Pi(Math.abs(e?.w?.length()||0)*1.45+Math.abs(c)*.62),m=.66+.19*Math.sin(r*.58)+.1*Math.sin(r*1.73)+.06*Math.cos(r*2.6);for(let O=0;O<2;O++){let{swell:V,wind:S,hiss:v,rain:D}=this.sides[O],X=.54+.31*Math.sin(r*1.26+.53*O)+.15*Math.sin(r*2.91-O),P=Pi((.18+m*.82)*a+.24*g);ln(V.freq,107+125*X+43*a,r,.26),ln(V.level,.145+(.12+.34*a)*X+.35*d,r,.21),ln(S.freq,314+474*P+82*O,r,.31),ln(S.level,.034+.205*P+.074*l,r,.22),ln(v.freq,1060+690*g+841*d,r,.12),ln(v.level,.017+.068*a*X+.08*f+.165*d,r,.14),ln(D.level,o*(.32+.24*m),r,.18)}ln(this.whistle.freq,561+205*m+165*g+35*Math.sin(r*3.6),r,.23),ln(this.whistle.level,Math.pow(m*a,2)*.47,r,.13);let p=e?.index||0;p!==this.engineIndex&&(this.banks.forEach(O=>O.setPeriodicWave(this.engineWaves[p])),this.engineIndex=p);let[b,T]=wf[p],M=h*.79+g*.21,L=b+T*M*(e?.air?1.14:1)+.4*Math.sin(r*21);ln(this.banks[0].frequency,L,r,.104),ln(this.banks[1].frequency,L*1.499,r,.106),ln(this.rumble.gain,e&&!e.capsize?.066+.102*M:0,r,.098),ln(this.prop.level,.21*f,r,.13),ln(this.prop.freq,136+237*g,r);let F=Math.max(e?.impact||0,u);if(F>.145&&r-this.lastImpact>.55&&(this.lastImpact=r,this.voice(109,42,.58,.35*F),this.wash(318,94,.92,.86*F,c),this.wash(2370,578,1.25,.63*F,-c,.039,.074)),x>.15&&r-this.lastCreak>2.2&&(c>0!=this.lastRoll>0||x>.8)){this.lastCreak=r;let O=yt(157,246),V=c<0?-.51:.51;this.voice(O,O*yt(.55,.83),.83,.074*x,V,0,this.hornWave,.125,.88,6.1),this.wash(452,201,1.05,.23*x,V,0,.13,8.2)}this.lastRoll=c}};var Xt=i=>document.getElementById(i),Ns=Xt("sea"),wa=Xt("menu"),$_=Xt("shade"),Nh=Xt("instruments"),{clamp:xn,lerp:ba}=Ki,Af=Math.PI/180,Fs=["Kestrel","Cormorant","Skua"],K_=["Rescue launch","Steel trawler","Rigid inflatable"],Fh=1852,Nf=1.5*Fh,Vl=(i,e=2)=>String(i).padStart(e,"0"),Oh=i=>Vl(Math.floor(i/60))+"\u2032 "+Vl(Math.floor(i%60))+"\u2033",j_={logo:"M3 16Q7.5 12 12 16T21 16M3 20Q7.5 16 12 20T21 20M7 12L12 2L17 12L12 10Z",arrow:"M3 12H21M14 5L21 12L14 19",back:"M21 12H3M10 5L3 12L10 19",next:"M9 5L16 12L9 19",go:"M12 2A10 10 0 1 1 11.99 2M7 17L10 10L17 7L14 14Z",waves:"M2 6Q7 2 12 6T22 6M2 12Q7 8 12 12T22 12M2 18Q7 14 12 18T22 18",book:"M12 6Q8 3 2 4V19Q8 18 12 21Q16 18 22 19V4Q16 3 12 6V21",sound:"M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18",mute:"M3 9H7L12 5V19L7 15H3ZM16 9L22 15M22 9L16 15",x:"M5 5L19 19M19 5L5 19",settings:"M2 6H5M10 6H22M2 17H14M19 17H22M10 6A2.5 2.5 0 1 1 5 6A2.5 2.5 0 1 1 10 6M19 17A2.5 2.5 0 1 1 14 17A2.5 2.5 0 1 1 19 17",full:"M3 9V3H9M15 3H21V9M3 15V21H9M21 15V21H15",key:"M2 5H22V19H2ZM6 9H6.1M10 9H10.1M14 9H14.1M18 9H18.1M6 12H6.1M10 12H10.1M14 12H14.1M18 12H18.1M8 15H16",boat:"M2 12L12 8L22 12L19 18M5 18L2 12M6 10V5H18V10M12 5V2M12 9V15M2 20Q7 16 12 20T22 20",pause:"M8 5V19M16 5V19",cam:"M3 7H7L9 4H15L17 7H21V20H3ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13",sun:"M16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6.5 6.5M17.5 17.5L19 19M5 19L6.5 17.5M17.5 6.5L19 5"},gn=i=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+j_[i]+'"/></svg>',Di=(i,e,t,n="")=>'<button data-do="'+i+'" class="'+e+'"'+(n?' aria-label="'+n+'" title="'+n+'"':"")+">"+t+"</button>",es=(i,e,t,n="")=>Di(i,"command",gn(e)+"<span>"+t+(n?"<small>"+n+"</small>":"")+"</span>"+gn("next")),is=(i,e,t="")=>Di(i,"primary",(t?gn(t):"")+e+gn("arrow")),Cf=(i,e,t)=>Di(i,"bare",gn(e),t),Li=i=>"<kbd>"+i+"</kbd>",Hl={quality:2,scale:0,tracing:1,drops:!0,relief:!0,bloom:!0,exposure:1.12,flashes:!matchMedia("(prefers-reduced-motion: reduce)").matches,volume:.62,muted:!1,ship:0,weather:0,light:0,wild:!0},Ve={...Hl},Ff="cw-v1";try{let i=JSON.parse(localStorage.getItem(Ff));for(let e in Hl)typeof i?.[e]==typeof Hl[e]&&(Ve[e]=i[e])}catch{}function Ph(){try{localStorage.setItem(Ff,JSON.stringify(Ve))}catch{}}var $n;try{$n=new El(Ns)}catch(i){throw wa.innerHTML='<div class="panel"><h2>Cold Wake</h2><p>This ocean needs WebGL 2. Enable hardware acceleration or try a different browser.</p><a class="bare" href="../../">Return to Gamez</a></div>',i}var On=$n.cam,St=af(.65),Ui=new Fl,Jn={flash:0,strike:new z,seed:14,rain:.22,night:0,lamp:new z,lampDir:new z,lit:!0,storm:.65},gt=new Ma($n.scene,Ve.quality),Fe,qt,hi=!0,at="dock",ns="",Gl=0,cn=61,At=0,Us=0,zn=1,Rn=0,Cr=0,Ta=0,Rr=0,Ea=1,Ni=0,ai,ts=0,Lh=10,Dh=-5,Aa=0,Uh=!1,Ds=1,Ca=0,Wl=-2,Ol=0,Ch=0,Rh=0,li=!1,Ia=!0,Os=new Set,kl=!1,Bh=()=>at==="cross"||at==="free",_n=()=>Bh()&&!ns,Q_=()=>_n()||at==="dock",Of=()=>St.storm>.73?"Thunderstorm":St.storm>.45?"Rough seas":St.storm>.2?"Long swell":"Light swell",Bf=()=>(Math.sqrt(St.waves.reduce((i,e)=>i+e.w*e.w*.5,0))*4).toFixed(1)+" m";function zf(){qt?.userData.dispose(),qt=_f(Ve.ship,Ve.quality),$n.scene.add(qt)}function Ra(){$n.setup(Ve.quality,Ve.scale||Math.min(Ds,Math.sqrt(215e4/(innerWidth*innerHeight)))),Ia=!0}function Xl(){Ea=1,Cr=Ta=0,ai=null,kl=!0}var kf=["throttle","rudder","speed","surge","immersion","bow","wake","wet","slam","pitch"],en,oi,zh=0;function Vf(){en.time=cn,en.p.copy(Fe.p),en.q.copy(Fe.q),en.v.copy(Fe.v),en.w.copy(Fe.w),en.roll=Fe.roll;for(let i of kf)en[i]=Fe[i]}function Hf(){Us=0;let i=()=>Object.assign(Object.create(Fe),{p:Fe.p.clone(),q:Fe.q.clone(),v:Fe.v.clone(),w:Fe.w.clone()});en=i(),oi=i(),Vf(),Gf()}function Gf(){let i=xn(Us/ji,0,1);zh=ba(en.time,cn,i),oi.p.lerpVectors(en.p,Fe.p,i),oi.q.slerpQuaternions(en.q,Fe.q,i),oi.v.lerpVectors(en.v,Fe.v,i),oi.w.lerpVectors(en.w,Fe.w,i);let e=Fe.roll-en.roll;oi.roll=en.roll+Math.atan2(Math.sin(e),Math.cos(e))*i;for(let t of kf)Number.isFinite(Fe[t])&&(oi[t]=ba(en[t]??Fe[t],Fe[t],i))}function kh(){Fe=lf(Ve.ship),(!qt||qt.userData.boatIndex!==Ve.ship)&&(zf(),qt.userData.boatIndex=Ve.ship),qt.visible=!0,bl(Fe,St,cn),Hf(),gt.clear(),$n.reset(),Xl()}function hn(i,e="",t=3){Xt("message").innerHTML="<em>"+i+"</em>"+e,ts=At+t,Xt("message").hidden=li||!_n()}function Vh(i,e,t="dim"){ns=i,wa.innerHTML=e,$_.className=t,Nh.hidden=!_n()||li,Xt("message").hidden=!_n()||li||At>=ts,Os.clear(),ai=null,Ia=!0}function Hh(){at="dock",cn=61,Us=0,hi=!0,li=!1,At=0,ts=0,Is(St,.65),kh(),ql()}function ql(){if(at!=="dock"){Hh();return}ns==="guide"&&(gt.clear(),qt.visible=!0,Is(St,.65),$n.reset()),Vh("home",'<div class="top"><div class="brand">'+gn("logo")+'<span>North Atlantic<small>63\xB0 08\u2032 N &nbsp; 28\xB0 42\u2032 W</small></span></div><div class="navline">'+Cf("sound",Ve.muted?"mute":"sound",Ve.muted?"Unmute":"Mute")+Di("settings","bare",gn("settings")+"<span>Settings</span>","Settings")+Cf("full","full","Fullscreen")+'</div></div><div class="splash"><div class="eyebrow">Deep ocean survival</div><h1>Cold Wake</h1><div class="commands">'+is("cross","Start crossing","go")+es("sail","waves","Free sail")+es("guide","book","Field guide")+'</div></div><div class="pin"><div class="micro">Vessel &nbsp;0'+(Ve.ship+1)+" / 03</div><strong>"+Fs[Ve.ship].toUpperCase()+"</strong>"+Di("ships","","Change vessel &nbsp;"+gn("next"))+'</div><div class="bottom"><a href="../../">'+gn("back")+' Gamez</a><div class="weather"><i class="dot"></i>'+Of()+" &nbsp; / &nbsp; "+Bf()+" swell</div>"+Di("controls","bare",gn("key")+" Controls")+"</div>","")}function Bs(i,e,t,n=""){Vh(i,'<section class="panel '+n+'" data-panel="'+i+'" aria-label="'+e+'"><div class="head"><h2>'+e+"</h2>"+Di("back","back",gn("x"),"Back")+"</div>"+t+"</section>",n==="left"?"":"dim")}var ci=(i,e)=>'<div class="setting"><span>'+i+"</span><b>"+e+"</b></div>",Wf=(i,e)=>'<div class="actions">'+[0,1,2].map(t=>Di(e+t,t===i?"active":"","0"+(t+1))).join("")+"</div>";function Rf(){Bs("ships","Vessels",Wf(Ve.ship,"ship")+"<h3>"+K_[Ve.ship]+"</h3><h2>"+Fs[Ve.ship]+"</h2><p>"+["A quick, steady launch built to cut across the swell. A good first boat.","A heavy displacement hull with a slow turn and the most protection in a storm.","Light enough to clear a crest. Ease off before landing or risk a capsize."][Ve.ship]+"</p>"+ci("Length",Fe.length+" m")+ci("Beam",Fe.beam+" m")+ci("Draft",Fe.draft+" m")+ci("Design speed",Math.round(Fe.maxSpeed*1.944)+" kt")+is("home","Take the "+Fs[Ve.ship]),"left")}function If(i){Gl=i,qt.visible=!1,Is(St,.28),$n.reset(),gt.spawn(Gl,cn,Fe,St,!0),Bs("guide","Field guide",Wf(i,"beast")+"<h3>"+["Frequent &nbsp; / &nbsp; 82%","Uncommon &nbsp; / &nbsp; 15%","Rare &nbsp; / &nbsp; 3%"][i]+" of sightings</h3><h2>"+Eh[i]+"</h2><p>"+["A serrated ridge is the first thing you see. It tracks the pressure of a running propeller.","A pale bell breaks the surface. When the arms spread, turn hard across its path.","Watch the water ahead. What looks like a dark patch between two swells may be an open mouth."][i]+"</p><h3>Survival</h3><p>Cut power and lights at the first warning. If it surfaces, wait for the charge and turn hard.</p>"+is("back","Close log"),"left")}function Ir(i,e,t,n=t.map((s,r)=>r)){return'<label class="setting"><span>'+e+'</span><select data-setting="'+i+'">'+t.map((s,r)=>'<option value="'+n[r]+'"'+(Ve[i]===n[r]?" selected":"")+">"+s+"</option>").join("")+"</select></label>"}var Ar=(i,e)=>Ir(i,e,["Off","On"],[!1,!0]),Pf=(i,e,t,n)=>'<label class="setting"><span>'+e+'</span><input data-setting="'+i+'" type="range" min="'+t+'" max="'+n+'" value="'+Ve[i]+'" step=".01"></label>';function ev(){Bs("settings","Settings",Ir("quality","Ocean detail",["Low","Medium","High","Ultra"])+Ir("scale","Resolution",["Adaptive","50%","70%","85%","100%","125%"],[0,.5,.7,.85,1,1.25])+Ir("tracing","Reflections",["Sky only","Ray tracing","Path tracing"])+Ar("relief","Parallax waves")+Ar("bloom","Bloom")+Ar("drops","Lens droplets")+Ar("flashes","Lightning flashes")+Pf("exposure","Exposure",.55,1.8)+Pf("volume","Sound level",0,1)+Ar("muted","Mute audio")+"<p>Ray tracing reflects visible objects. Path tracing samples a second bounce in screen space and costs more GPU time.</p>"+is("back","Done"))}function tv(){Bs("sail","Free sail","<p>Explore open water with no finish line. Recover from a capsize and change the weather at any time.</p>"+Ir("weather","Sea state",["Changing","Light swell","Rough seas","Thunderstorm"])+Ir("light","Sky",["Daylight","Twilight","Midnight","Day to night"])+Ar("wild","Creatures")+ci("Vessel",Fs[Ve.ship])+is("free",at==="free"?"Apply & resume":"Cast off","go"))}function nv(){Bs("controls","Controls",[["Throttle up / down","W / S"],["Steer port / starboard","A / D"],["Cut throttle","X"],["Searchlight","F"],["Chase / helm / overhead","C"],["Look around / zoom","Drag / wheel"],["Recenter view","Double click"],["Horn","Space"],["Recover after capsize","R"],["Hide instruments","H"],["Pause / settings","Esc"]].map(([i,e])=>ci(i,Li(e))).join("")+"<p>The throttle holds its setting. Head north to complete the crossing. Idle with lights off to repair the hull.</p>"+is("back","Got it"))}function Pa(){Bs("pause","Paused",ci(Fs[Ve.ship]+"  /  "+(at==="free"?"Free sail":"Crossing"),Oh(At))+is("resume","Resume")+(at==="free"?es("sail","waves","Conditions"):"")+es("settings","settings","Settings")+es("controls","key","Controls")+es("full","full","Fullscreen")+es("dock","back","End voyage"))}function Xf(){Bh()?ns==="pause"?Yl():Pa():ql()}function Yl(){Vh("","","clear"),Wl=-2,Ca=performance.now()}function qf(){return at==="free"&&Ve.weather?[0,.06,.56,1][Ve.weather]:xn(.46+.36*Math.sin(At*.038-.68)+.15*Math.sin(At*.079-2)+.09*Math.sin(At*.011+1.2),.09,1)}function Lf(i){at=i,cn=32+Math.random()*70,Us=0,At=0,zn=1,Ni=0,hi=!1,li=!1,Rn=0,Aa=0,Uh=!1,Is(St,qf()),kh(),Lh=4+Math.random()*7,Dh=-8,Wl=-1,gt.enabled=at==="cross"||Ve.wild,Yl(),hn(at==="cross"?"Crossing":"Free sail",at==="cross"?"Sail 1.5 NM north. Hold W to open the throttle.":"Hold W to open the throttle. Pause to change conditions.",7)}function iv(i){let e=i?"Crossing complete":Fe.capsize?"Capsized":"Hull lost";Bs("finish",e,"<p>"+(i?"You reached the northern line.":"The sea has claimed the "+Fs[Ve.ship]+".")+"</p>"+ci("Northward progress",xn(-Fe.p.z/Fh,0,1.5).toFixed(2)+" NM")+ci("Time at sea",Oh(At))+ci("Hull",Math.round(xn(zn,0,1)*100)+"%")+is("cross","Try another crossing")+es("dock","back","Main menu"))}function sv(i){if(Ui.unlock(),Ui.event("click"),i.startsWith("ship")&&i!=="ships"){Ve.ship=+i.at(-1),Ph(),cn=61,kh(),Rf();return}if(i.startsWith("beast")){If(+i.at(-1));return}switch(i){case"back":Xf();break;case"home":ql();break;case"dock":Hh();break;case"pause":Pa();break;case"resume":Yl();break;case"cross":Lf(i);break;case"free":at==="free"?(Ve.wild||gt.clear(),gt.enabled=Ve.wild,Yl(),hn("Forecast","Conditions will shift over the next few seconds.")):Lf(i);break;case"controls":nv();break;case"settings":ev();break;case"sail":tv();break;case"ships":Rf();break;case"guide":If(0);break;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{});break;case"sound":Ve.muted=!Ve.muted,Ph(),ql();break}}wa.addEventListener("click",i=>{let e=i.target.closest("button[data-do]");e&&sv(e.dataset.do)});wa.addEventListener("input",i=>{let e=i.target,t=e.dataset.setting;t&&(Ve[t]=typeof Hl[t]=="boolean"?e.value==="true":+e.value,t==="volume"&&(Ve.muted=!1,wa.querySelector('[data-setting="muted"]').value="false"),t==="quality"&&(zf(),qt.userData.boatIndex=Ve.ship,gt.active||(gt.dispose(),gt=new Ma($n.scene,Ve.quality),gt.enabled=at==="cross"||Ve.wild)),(t==="quality"||t==="scale")&&(Ds=1,Ra()),at==="free"&&(t==="weather"||t==="wild")&&(gt.enabled=at==="cross"||Ve.wild,gt.enabled||gt.clear()),Ph(),Ia=!0)});function Gh(i){switch(i){case"Escape":Pa();break;case"KeyX":Rn=0,hn("Engine","Throttle at idle.",1.45);break;case"KeyF":hi=!hi,hn("Searchlight",hi?"On":"Off",1.25);break;case"KeyC":Ni=(Ni+1)%3,Xl(),hn("Camera",["Chase","Helm","Overhead"][Ni],1.4);break;case"KeyH":li=!li,Nh.hidden=li,Xt("message").hidden=li||ts<=At;break;case"KeyR":if(!Fe.capsize){hn("Recovery","Available after a capsize in Free sail.");break}Rn=0,uf(Fe,St,cn),Hf(),$n.reset(),Xl(),hn("Recovered","Engine at idle.");break;case"Space":Ui.event("horn");break}}addEventListener("keydown",i=>{if(i.code==="Escape"&&ns){i.repeat||Xf();return}_n()&&(i.ctrlKey||i.metaKey||i.altKey||((i.code==="Space"||i.code.startsWith("Arrow"))&&i.preventDefault(),Os.add(i.code),i.repeat||Gh(i.code)))});addEventListener("keyup",i=>Os.delete(i.code));addEventListener("blur",()=>{_n()&&Pa(),Os.clear()});document.addEventListener("visibilitychange",()=>{document.hidden&&_n()&&Pa(),Ca=performance.now(),Ui.ctx&&(document.hidden?Ui.ctx.suspend():Ui.ctx.resume()).catch(()=>{})});addEventListener("resize",Ra);Ns.addEventListener("pointerdown",i=>{_n()&&(Ns.setPointerCapture(i.pointerId),ai={x:i.clientX,y:i.clientY,orb:Cr,el:Ta,id:i.pointerId})});Ns.addEventListener("pointermove",i=>{!ai||i.pointerId!==ai.id||(Cr=ai.orb+(i.clientX-ai.x)*.005,Ta=xn(ai.el+(i.clientY-ai.y)*.003,-.55,.85))});Ns.addEventListener("lostpointercapture",()=>ai=null);Ns.addEventListener("dblclick",Xl);Ns.addEventListener("wheel",i=>{_n()&&(Ea=xn(Ea*Math.exp(i.deltaY*77e-5),.67,1.85))});var La=document.createElement("div");La.className="touch";La.innerHTML=[["KeyA","\u25C0"],["KeyD","\u25B6"],["KeyC",gn("cam")],["KeyF",gn("sun")],["KeyX","Idle"],["Escape",gn("pause")],["KeyS","\u2212"],["KeyW","+"]].map(([i,e])=>Di(i,"",e)).join("");Nh.append(La);La.addEventListener("pointerdown",i=>{let e=i.target.closest("button");!e||!_n()||(e.setPointerCapture(i.pointerId),Os.add(e.dataset.do),Gh(e.dataset.do))});La.addEventListener("lostpointercapture",i=>Os.delete(i.target.dataset.do));var Df=Array.from({length:25},()=>{let i=document.createElement("i");return Xt("ribbon").append(i),i}),Uf=(i,e=!1)=>'<div class="gauge"><i style="width:'+xn(i*100,0,100)+"%;"+(e?"background:#ff9752":"")+'"></i></div>',Bl=(...i)=>Number(i.some(e=>Os.has(e)));function rv(i){if(li||At-Wl<.074)return;Wl=At,Xt("message").hidden=ts<=At;let e=(Rr/Af+360)%360;for(let r=0;r<Df.length;r++){let a=(Math.floor(e/5)+r-12)*5,o=(a+360)%360,l=Df[r];l.style.left=50+(a-e)/1.15+"%",l.className=a%15===0?"big":"",l.dataset.t=o%45===0?["N","NE","E","SE","S","SW","W","NW"][o/45]:o}Xt("heading").textContent=Vl(Math.round(e)%360,3)+"\xB0",Xt("watch").innerHTML="<small>"+Of()+"</small><strong>"+Bf()+"</strong><small>"+Oh(At)+"</small>",Xt("objective").innerHTML=at==="cross"?"<small>North &nbsp; 000\xB0</small><strong>"+Math.max(0,(Nf+i.p.z)/Fh).toFixed(2)+" NM</strong><small>To crossing</small>":"<small>Free sail</small><strong>"+Fs[Ve.ship]+"</strong><small>"+["Chase","Helm","Overhead"][Ni]+"</small>",Xt("speed").innerHTML="<b>"+(i.speed*1.944).toFixed(1)+"</b> KT"+Uf(Math.abs(Rn),Rn<0)+"<span>"+(Rn<0?"ASTERN":"THROTTLE")+" "+Math.round(Math.abs(Rn)*100)+"%</span>";let t=Math.round(gt.risk*100),n=gt.active,s=n?Math.round((Math.atan2(n.p.x-i.p.x,i.p.z-n.p.z)/Af+360)%360)%360:0;Xt("monitor").innerHTML=(n?"<small><em>Echo "+Vl(s,3)+"\xB0 &nbsp; "+Math.round(n.p.distanceTo(i.p))+" m</em></small>":"")+"<small>Light &nbsp; "+(hi?"<em>ON</em>":"OFF")+"</small>"+(gt.enabled?"<small>Signature &nbsp; "+t+"%</small>":"")+Uf(zn,zn<.45)+"HULL "+Math.round(zn*100)+"%",Xt("help").innerHTML=At<25?Li("W S")+" Power &nbsp; "+Li("A D")+" Steer &nbsp; "+Li("X")+" Idle<br>"+Li("F")+" Light &nbsp; "+Li("C")+" View &nbsp; "+Li("Esc")+" Pause":Li("Esc")+" Menu &nbsp; "+Li("H")+" Hide"}function av(i){gt.throttle=Math.min(Math.abs(Rn),Math.abs(oi.throttle)),gt.lights=hi;for(let e of gt.update(zh,i,oi,St))Ui.event(e.type,e.index),e.type==="warning"&&hn("Contact","Cut throttle [X] and extinguish the searchlight [F].",3.8),e.type==="breach"&&hn(e.name,"Brace for a charge.",2.3),e.type==="attack"&&hn("Charge","Hard turn now!",2.2),e.type==="escape"&&hn("Clear","Contact lost."),e.type==="hit"&&(at==="cross"&&(zn-=e.damage),Fe.w.z+=.6,Fe.v.y+=2.7,Aa=1,hn("Impact",at==="cross"?"Hull damage \u2212"+Math.round(100*e.damage)+"%":"Contact at the hull."))}function ov(i){let e=Bl("KeyW","ArrowUp")-Bl("KeyS","ArrowDown"),t=Bl("KeyD","ArrowRight")-Bl("KeyA","ArrowLeft"),n=xn(qf()-St.storm,-.073*i,.073*i);Is(St,St.storm+n),Fe.capsize||(Rn=xn(Rn+i*e*.72,-1,1)),Us+=i,!Uh&&St.storm>.51&&Rn>.7&&!gt.active&&At>ts&&(Uh=!0,hn("Heavy seas","Ease off with S before the next crest. The throttle holds its setting.",4));let s=Fe.capsize;for(;Us>=ji;)Vf(),ff(Fe,{throttle:Rn,steer:t},St,cn),cn+=ji,Us-=ji,At+=ji,Fe.impact>.48&&at==="cross"&&(zn-=(Fe.impact-.48)*[.031,.017,.042][Fe.index],Fe.impact>.88&&At>ts&&hn("Hard landing","Ease the throttle to protect the hull.",2.3));Gf(),Aa=Math.max(0,Aa-i),av(i),zn>0&&!hi&&Math.abs(Fe.throttle)<.08&&!gt.active&&(zn=Math.min(1,zn+.006*i)),at==="cross"&&(Fe.capsize||zn<=0||Fe.p.z<=-Nf)?iv(!Fe.capsize&&zn>0):Fe.capsize&&(Rn=0,(!s||ts<=At)&&hn("Capsized","Press R or tap here to right your boat.",12))}Xt("message").onclick=()=>{_n()&&Fe.capsize&&Gh("KeyR")};function lv(i,e){let t=Jn.storm=St.storm;if(Jn.rain=xn((t-.49)*2.08,0,1),Jn.night=at==="dock"?0:at==="cross"?xn((e-58)/175,0,1):[0,.71,1,.5-.5*Math.cos(e*.01745)][Ve.light],_n()&&t>.72&&e>Lh){let s=Rr+(Math.random()-.5)*1.5;Jn.strike.set(Math.sin(s),.18,-Math.cos(s)).normalize(),Dh=e,Lh=e+6+Math.random()*17,Jn.seed=Math.random()*350,Ui.thunder(.6+Math.random()*3.2)}let n=e-Dh;Jn.flash=Ve.flashes&&at!=="dock"?Math.exp(-n*7.2)*.87:0,Jn.lit=hi&&qt.visible,Jn.lamp.copy(qt.userData.searchlight).applyQuaternion(i.q).add(i.p),Jn.lampDir.set(0,-.216,-1).normalize().applyQuaternion(i.q)}var Bn=new z,Dt=new z,Ih=new z,Sa=0,zl=0;function cv(i,e,t){Ih.set(0,0,-1).applyQuaternion(e.q),Rr=Math.atan2(Ih.x,-Ih.z),On.up.set(0,1,0);let n=e.length,s=innerWidth/innerHeight<1,r=50;if(at==="dock")if(ns==="guide"){let a=gt.active.p;Bn.set(...[[13,5,-19],[9,4,-26],[13,5,-35]][Gl]).multiplyScalar(1.18).add(a),Dt.copy(a),Dt.z+=Gl===1?0:2;let o=new z().subVectors(Dt,Bn).cross(On.up).normalize();s?(Bn.sub(Dt).multiplyScalar(1.9).add(Dt),Dt.y-=Bn.distanceTo(Dt)*.23):Dt.addScaledVector(o,-Bn.distanceTo(Dt)*.29)}else{let a=n/12.8;Bn.set(10,4.75,-14).multiplyScalar(a*(s?1.32:1.075)).add(e.p),Dt.set(s?0:3.9,2.05,s?0:3.15).multiplyScalar(a).add(e.p),s&&(Dt.y-=a*5.75),r=s?63:44}else if(Ni===1){On.position.copy(qt.userData.helm).applyQuaternion(e.q).add(e.p),On.up.applyQuaternion(e.q);let a=-.138-Ta;Dt.set(Math.sin(Cr)*Math.cos(a),Math.sin(a),-Math.cos(Cr)*Math.cos(a)).applyQuaternion(e.q).add(On.position),On.lookAt(Dt),r=xn(77*Ea,48,98)}else{let a=Rr-zl;zl=kl?Rr:zl+Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-i*5.6));let o=zl+Cr,l=Ni===2,c=n*(l?3.55:1.57)*Ea*(s?1.42:1),u=xn((l?1.4:.327)+Ta,.075,1.53);Bn.set(-Math.sin(o)*Math.cos(u),Math.sin(u),Math.cos(o)*Math.cos(u)).multiplyScalar(c).add(e.p),Dt.set(Math.sin(o)*.39,l?0:.144,-Math.cos(o)*.39).multiplyScalar(n).add(e.p),r=l?53:50+Math.min(Math.abs(e.speed)*.34,7)}if(at==="dock"||Ni!==1){let a=-1e5;for(let o=.35;o<=1.01;o+=.13){let l=ri(St,ba(Dt.x,Bn.x,o),ba(Dt.z,Bn.z,o),t).height;a=Math.max(a,Dt.y+(l+.8-Dt.y)/o)}Sa=kl?Bn.y:ba(Sa,Bn.y,1-Math.exp(-i*(at==="dock"?4:3.1))),Sa=Math.max(Sa,a),On.position.copy(Bn),On.position.y=Sa+Aa*.22*Math.sin(t*43),On.lookAt(Dt)}On.fov!==r&&(On.fov=r,On.updateProjectionMatrix()),kl=!1}function hv(i){at==="dock"&&(cn+=i*(ns==="guide"?1:.44),bl(Fe,St,cn),ns==="guide"&&gt.update(cn,i,Fe,St));let e=at==="dock"?Fe:oi,t=at==="dock"?cn:zh;qt.position.copy(e.p),qt.quaternion.copy(e.q),qt.userData.update(t,i,e.throttle,hi,e.rudder),cv(i,e,t),lv(e,Math.max(0,At+(t-cn))),Ni===1&&Bh()&&qt.userData.scan(t,gt.active,e,Rr),_n()&&rv(e),$n.draw(e,St,t,i,Jn,Ve,gt.active),Ia=!1}function Yf(i){requestAnimationFrame(Yf);let e=(i-Ca)/1e3;if(document.hidden||e<=0)return;Ca=i;let t=xn(e,0,.12),n=!Q_();if(!n&&!Ve.scale&&e<1&&(Ol+=e,Ch++,Ol>1.55)){let s=Ch/Ol;s<38&&Ds>.5&&(Ds=Math.max(.5,Ds-.125),Ra(),Rh=i),s>57&&Ds<1&&i-Rh>6e3&&(Ds+=.0625,Ra(),Rh=i),Ol=Ch=0}_n()&&ov(t),(!n||Ia)&&hv(n?0:t),Ui.update(Fe,Jn,t,Ve.muted?0:Ve.volume*(n?.17:1))}Ra();Hh();Ca=performance.now();requestAnimationFrame(Yf);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
