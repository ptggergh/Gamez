(()=>{var Iu=0,Bc=1,Pu=2;var zc=1,Ra=2,ni=3,xi=0,hn=1,qt=2,wi=0,us=1,Zi=2,Vc=3,Hc=4,Lu=5,zi=100,Du=101,Uu=102,Nu=103,Fu=104,Ou=200,ku=201,Bu=202,zu=203,Qo=204,ea=205,Vu=206,Hu=207,Gu=208,Wu=209,Xu=210,qu=211,Yu=212,Zu=213,Ju=214,Ia=0,Pa=1,La=2,ds=3,Da=4,Ua=5,Na=6,Fa=7,Gc=0,$u=1,Ku=2,Ti=0,ju=1,Qu=2,ed=3,Oa=4,td=5,nd=6,id=7;var Wc=300,Ss=301,ws=302,cr=303,ka=304,ao=306,Vi=1e3,ki=1001,ta=1002,gn=1003,sd=1004;var lo=1005;var an=1006,Ba=1007;var Bn=1008;var un=1009,Xc=1010,qc=1011,hr=1012,za=1013,Ji=1014,Zn=1015,ii=1016,Va=1017,Ha=1018,ur=1020,Yc=35902,Zc=35899,Jc=1021,$c=1022,zn=1023,ir=1026,dr=1027,Ga=1028,Wa=1029,Kc=1030,Xa=1031;var qa=1033,co=33776,ho=33777,uo=33778,fo=33779,Ya=35840,Za=35841,Ja=35842,$a=35843,Ka=36196,ja=37492,Qa=37496,el=37808,tl=37809,nl=37810,il=37811,sl=37812,rl=37813,ol=37814,al=37815,ll=37816,cl=37817,hl=37818,ul=37819,dl=37820,fl=37821,pl=36492,ml=36494,gl=36495,xl=36283,vl=36284,_l=36285,yl=36286;var Or=2300,na=2301,jo=2302,Ic=2400,Pc=2401,Lc=2402;var rd=3200,od=3201;var jc=0,ad=1,Ei="",Ct="srgb",fs="srgb-linear",kr="linear",dt="srgb";var hs=7680;var Dc=519,ld=512,cd=513,hd=514,Qc=515,ud=516,dd=517,fd=518,pd=519,ia=35044;var eh="300 es",Wn=2e3,Br=2001;var vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tc=Math.PI/180,zr=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function ap(i,e){return(i%e+e)%e}function nc(i,e,t){return(1-t)*i+t*e}function jn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_i=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,T=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let R=Math.sqrt(y),C=Math.atan2(R,p*T);m=Math.sin(m*C)/R,a=Math.sin(a*C)/R}let v=a*T;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(iu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(iu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ic.copy(this).projectOnVector(e),this.sub(ic)}reflect(e){return this.sub(ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new B,iu=new _i,Je=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],T=s[1],y=s[4],v=s[7],R=s[2],C=s[5],D=s[8];return r[0]=o*x+a*T+l*R,r[3]=o*m+a*y+l*C,r[6]=o*p+a*v+l*D,r[1]=c*x+h*T+u*R,r[4]=c*m+h*y+u*C,r[7]=c*p+h*v+u*D,r[2]=d*x+f*T+g*R,r[5]=d*m+f*y+g*C,r[8]=d*p+f*v+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(sc.makeScale(e,t)),this}rotate(e){return this.premultiply(sc.makeRotation(-e)),this}translate(e,t){return this.premultiply(sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sc=new Je;function th(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function md(){let i=Vr("canvas");return i.style.display="block",i}var su={};function sr(i){i in su||(su[i]=!0,console.warn(i))}function gd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ru=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){let i={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fs]:{primaries:e,whitePoint:n,transfer:kr,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var st=lp();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,sa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bs===void 0&&(Bs=Vr("canvas")),Bs.width=e.width,Bs.height=e.height;let s=Bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cp=0,rr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(rc(s[o].image)):r.push(rc(s[o]))}else r=rc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hp=0,oc=new B,ln=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ki,s=ki,r=an,o=Bn,a=zn,l=un,c=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Bi(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oc).x}get height(){return this.source.getSize(oc).y}get depth(){return this.source.getSize(oc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Wc;ln.DEFAULT_ANISOTROPY=1;var ot=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(f+1)/2,R=(p+1)/2,C=(h+d)/4,D=(u+x)/4,U=(g+m)/4;return y>v&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=D/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=C/s,r=U/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=D/r,s=U/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-x)/T,this.z=(d-h)/T,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new ln(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hr=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oa=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tr),Co.subVectors(this.max,Tr),zs.subVectors(e.a,Tr),Vs.subVectors(e.b,Tr),Hs.subVectors(e.c,Tr),Li.subVectors(Vs,zs),Di.subVectors(Hs,Vs),os.subVectors(zs,Hs);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-os.z,os.y,Li.z,0,-Li.x,Di.z,0,-Di.x,os.z,0,-os.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-os.y,os.x,0];return!ac(t,zs,Vs,Hs,Co)||(t=[1,0,0,0,1,0,0,0,1],!ac(t,zs,Vs,Hs,Co))?!1:(Ro.crossVectors(Li,Di),t=[Ro.x,Ro.y,Ro.z],ac(t,zs,Vs,Hs,Co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new B,new B,new B,new B,new B,new B,new B,new B],Vn=new B,Ao=new vn,zs=new B,Vs=new B,Hs=new B,Li=new B,Di=new B,os=new B,Tr=new B,Co=new B,Ro=new B,as=new B;function ac(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){as.fromArray(i,r);let a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=e.dot(as),c=t.dot(as),h=n.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var up=new vn,Er=new B,lc=new B,yi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):up.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);let t=Er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(lc)),this.expandByPoint(Er.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ui=new B,cc=new B,Io=new B,Ui=new B,hc=new B,Po=new B,uc=new B,Gr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){cc.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),Ui.copy(this.origin).sub(cc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Io),a=Ui.dot(this.direction),l=-Ui.dot(Io),c=Ui.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cc).addScaledVector(Io,d),f}intersectSphere(e,t){ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,r){hc.subVectors(t,e),Po.subVectors(n,e),uc.crossVectors(hc,Po);let o=this.direction.dot(uc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,e);let l=a*this.direction.dot(Po.crossVectors(Ui,Po));if(l<0)return null;let c=a*this.direction.dot(hc.cross(Ui));if(c<0||l+c>o)return null;let h=-a*Ui.dot(uc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dp,e,fp)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ni.crossVectors(n,Tn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ni.crossVectors(n,Tn)),Ni.normalize(),Lo.crossVectors(Tn,Ni),s[0]=Ni.x,s[4]=Lo.x,s[8]=Tn.x,s[1]=Ni.y,s[5]=Lo.y,s[9]=Tn.y,s[2]=Ni.z,s[6]=Lo.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],T=n[3],y=n[7],v=n[11],R=n[15],C=s[0],D=s[4],U=s[8],M=s[12],_=s[1],I=s[5],L=s[9],G=s[13],W=s[2],J=s[6],N=s[10],Q=s[14],X=s[3],ie=s[7],se=s[11],re=s[15];return r[0]=o*C+a*_+l*W+c*X,r[4]=o*D+a*I+l*J+c*ie,r[8]=o*U+a*L+l*N+c*se,r[12]=o*M+a*G+l*Q+c*re,r[1]=h*C+u*_+d*W+f*X,r[5]=h*D+u*I+d*J+f*ie,r[9]=h*U+u*L+d*N+f*se,r[13]=h*M+u*G+d*Q+f*re,r[2]=g*C+x*_+m*W+p*X,r[6]=g*D+x*I+m*J+p*ie,r[10]=g*U+x*L+m*N+p*se,r[14]=g*M+x*G+m*Q+p*re,r[3]=T*C+y*_+v*W+R*X,r[7]=T*D+y*I+v*J+R*ie,r[11]=T*U+y*L+v*N+R*se,r[15]=T*M+y*G+v*Q+R*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],T=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,y=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,R=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,C=t*T+n*y+s*v+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return e[0]=T*D,e[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*D,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*D,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*D,e[4]=y*D,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*D,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*D,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*D,e[8]=v*D,e[9]=(g*u*r-h*x*r-g*n*f+t*x*f+h*n*p-t*u*p)*D,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*D,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*D,e[12]=R*D,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*m+t*u*m)*D,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*D,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,T=l*c,y=l*h,v=l*u,R=n.x,C=n.y,D=n.z;return s[0]=(1-(x+p))*R,s[1]=(f+v)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(f-v)*C,s[5]=(1-(d+p))*C,s[6]=(m+T)*C,s[7]=0,s[8]=(g+y)*D,s[9]=(m-T)*D,s[10]=(1-(d+x))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Gs.set(s[0],s[1],s[2]).length(),o=Gs.set(s[4],s[5],s[6]).length(),a=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Hn.copy(this);let c=1/r,h=1/o,u=1/a;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,t.setFromRotationMatrix(Hn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Wn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Wn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Br)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Wn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Wn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Br)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gs=new B,Hn=new tt,dp=new B(0,0,0),fp=new B(1,1,1),Ni=new B,Lo=new B,Tn=new B,au=new tt,lu=new _i,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lu.setFromEuler(this),this.setFromQuaternion(lu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pp=0,cu=new B,Ws=new _i,di=new tt,Do=new B,Ar=new B,mp=new B,gp=new _i,hu=new B(1,0,0),uu=new B(0,1,0),du=new B(0,0,1),fu={type:"added"},xp={type:"removed"},Xs={type:"childadded",child:null},dc={type:"childremoved",child:null},Lt=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Xn,n=new _i,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new Je}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(hu,e)}rotateY(e){return this.rotateOnAxis(uu,e)}rotateZ(e){return this.rotateOnAxis(du,e)}translateOnAxis(e,t){return cu.copy(e).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hu,e)}translateY(e){return this.translateOnAxis(uu,e)}translateZ(e){return this.translateOnAxis(du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Do.copy(e):Do.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Ar,Do,this.up):di.lookAt(Do,Ar,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(di),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fu),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xp),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fu),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,mp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,gp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Lt.DEFAULT_UP=new B(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new B,fi=new B,fc=new B,pi=new B,qs=new B,Ys=new B,pu=new B,pc=new B,mc=new B,gc=new B,xc=new ot,vc=new ot,_c=new ot,mi=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Gn.subVectors(s,t),fi.subVectors(n,t),fc.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(fi),l=Gn.dot(fc),c=fi.dot(fi),h=fi.dot(fc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(o,pi.y),l.addScaledVector(a,pi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return xc.setScalar(0),vc.setScalar(0),_c.setScalar(0),xc.fromBufferAttribute(e,t),vc.fromBufferAttribute(e,n),_c.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(xc,r.x),o.addScaledVector(vc,r.y),o.addScaledVector(_c,r.z),o}static isFrontFacing(e,t,n,s){return Gn.subVectors(n,t),fi.subVectors(e,t),Gn.cross(fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Gn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Ys.subVectors(r,n),pc.subVectors(e,n);let l=qs.dot(pc),c=Ys.dot(pc);if(l<=0&&c<=0)return t.copy(n);mc.subVectors(e,s);let h=qs.dot(mc),u=Ys.dot(mc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(qs,o);gc.subVectors(e,r);let f=qs.dot(gc),g=Ys.dot(gc);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ys,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return pu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(pu,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function yc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=ap(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=yc(o,r,e+1/3),this.g=yc(o,r,e),this.b=yc(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=xd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return st.workingToColorSpace(Qt.copy(this),e),Math.round(je(Qt.r*255,0,255))*65536+Math.round(je(Qt.g*255,0,255))*256+Math.round(je(Qt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,s=Qt.g,r=Qt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Ct){st.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,s=Qt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(Uo);let n=nc(Fi.h,Uo.h,t),s=nc(Fi.s,Uo.s,t),r=nc(Fi.l,Uo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Ge;Ge.NAMES=xd;var vp=0,Qn=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=us,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=ea,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qo&&(n.blendSrc=this.blendSrc),this.blendDst!==ea&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xt=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new B,No=new Le,_p=0,Ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_p++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ia,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ia&&(e.usage=this.usage),e}};var Xr=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qr=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},yp=0,Fn=new tt,bc=new Lt,Zs=new B,En=new vn,Cr=new vn,Wt=new B,Dt=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(th(e)?qr:Xr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return bc.lookAt(e),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(En.min,Cr.min),En.expandByPoint(Wt),Wt.addVectors(En.max,Cr.max),En.expandByPoint(Wt)):(En.expandByPoint(Cr.min),En.expandByPoint(Cr.max))}En.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Wt.fromBufferAttribute(a,c),l&&(Zs.fromBufferAttribute(e,c),Wt.add(Zs)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new B,l[U]=new B;let c=new B,h=new B,u=new B,d=new Le,f=new Le,g=new Le,x=new B,m=new B;function p(U,M,_){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[U].add(x),a[M].add(x),a[_].add(x),l[U].add(m),l[M].add(m),l[_].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let U=0,M=T.length;U<M;++U){let _=T[U],I=_.start,L=_.count;for(let G=I,W=I+L;G<W;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let y=new B,v=new B,R=new B,C=new B;function D(U){R.fromBufferAttribute(s,U),C.copy(R);let M=a[U];y.copy(M),y.sub(R.multiplyScalar(R.dot(M))).normalize(),v.crossVectors(C,M);let I=v.dot(l[U])<0?-1:1;o.setXYZW(U,y.x,y.y,y.z,I)}for(let U=0,M=T.length;U<M;++U){let _=T[U],I=_.start,L=_.count;for(let G=I,W=I+L;G<W;G+=3)D(e.getX(G+0)),D(e.getX(G+1)),D(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ft(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mu=new tt,ls=new Gr,Fo=new yi,gu=new B,Oo=new B,ko=new B,Bo=new B,Mc=new B,zo=new B,xu=new B,Vo=new B,ft=class extends Lt{constructor(e=new Dt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Mc.fromBufferAttribute(u,e),o?zo.addScaledVector(Mc,h):zo.addScaledVector(Mc.sub(t),h))}t.add(zo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),ls.copy(e.ray).recast(e.near),!(Fo.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Fo,gu)===null||ls.origin.distanceToSquared(gu)>(e.far-e.near)**2))&&(mu.copy(r).invert(),ls.copy(e.ray).applyMatrix4(mu),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=T,R=y;v<R;v+=3){let C=a.getX(v),D=a.getX(v+1),U=a.getX(v+2);s=Ho(this,p,e,n,c,h,u,C,D,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let T=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=Ho(this,o,e,n,c,h,u,T,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=T,R=y;v<R;v+=3){let C=v,D=v+1,U=v+2;s=Ho(this,p,e,n,c,h,u,C,D,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let T=m,y=m+1,v=m+2;s=Ho(this,o,e,n,c,h,u,T,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function bp(i,e,t,n,s,r,o,a){let l;if(e.side===hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===xi,a),l===null)return null;Vo.copy(a),Vo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vo);return c<t.near||c>t.far?null:{distance:c,point:Vo.clone(),object:i}}function Ho(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Oo),i.getVertexPosition(l,ko),i.getVertexPosition(c,Bo);let h=bp(i,e,t,n,Oo,ko,Bo,xu);if(h){let u=new B;mi.getBarycoord(xu,Oo,ko,Bo,u),s&&(h.uv=mi.getInterpolatedAttribute(s,a,l,c,u,new Le)),r&&(h.uv1=mi.getInterpolatedAttribute(r,a,l,c,u,new Le)),o&&(h.normal=mi.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};mi.getNormal(Oo,ko,Bo,d.normal),h.face=d,h.barycoord=u}return h}var _n=class i extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function g(x,m,p,T,y,v,R,C,D,U,M){let _=v/D,I=R/U,L=v/2,G=R/2,W=C/2,J=D+1,N=U+1,Q=0,X=0,ie=new B;for(let se=0;se<N;se++){let re=se*I-G;for(let we=0;we<J;we++){let Pe=we*_-L;ie[x]=Pe*T,ie[m]=re*y,ie[p]=W,c.push(ie.x,ie.y,ie.z),ie[x]=0,ie[m]=0,ie[p]=C>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(we/D),u.push(1-se/U),Q+=1}}for(let se=0;se<U;se++)for(let re=0;re<D;re++){let we=d+re+J*se,Pe=d+re+J*(se+1),xe=d+(re+1)+J*(se+1),Y=d+(re+1)+J*se;l.push(we,Pe,Y),l.push(Pe,xe,Y),X+=6}a.addGroup(f,X,M),f+=X,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ts(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=Ts(i[t]);for(let s in n)e[s]=n[s]}return e}function Mp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var bl={clone:Ts,merge:en},Sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sp,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=Mp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Yr=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new B,vu=new Le,_u=new Le,Rt=class extends Yr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,vu,_u),t.subVectors(_u,vu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Js=-90,$s=1,aa=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rt(Js,$s,e,t);s.layers=this.layers,this.add(s);let r=new Rt(Js,$s,e,t);r.layers=this.layers,this.add(r);let o=new Rt(Js,$s,e,t);o.layers=this.layers,this.add(o);let a=new Rt(Js,$s,e,t);a.layers=this.layers,this.add(a);let l=new Rt(Js,$s,e,t);l.layers=this.layers,this.add(l);let c=new Rt(Js,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Zr=class extends ln{constructor(e=[],t=Ss,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},la=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:wi});r.uniforms.tEquirect.value=t;let o=new ft(s,r),a=t.minFilter;return t.minFilter===Bn&&(t.minFilter=an),new aa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Nt=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tp={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ps=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ei=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ca=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ia,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new B,Jr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ar=class extends Qn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ks,Rr=new B,js=new B,Qs=new B,er=new Le,Ir=new Le,vd=new tt,Go=new B,Pr=new B,Wo=new B,yu=new Le,Sc=new Le,bu=new Le,$r=class extends Lt{constructor(e=new ar){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new Dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ca(t,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new Jr(n,3,0,!1)),Ks.setAttribute("uv",new Jr(n,2,3,!1))}this.geometry=Ks,this.material=e,this.center=new Le(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),vd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Xo(Go.set(-.5,-.5,0),Qs,o,js,s,r),Xo(Pr.set(.5,-.5,0),Qs,o,js,s,r),Xo(Wo.set(.5,.5,0),Qs,o,js,s,r),yu.set(0,0),Sc.set(1,0),bu.set(1,1);let a=e.ray.intersectTriangle(Go,Pr,Wo,!1,Rr);if(a===null&&(Xo(Pr.set(-.5,.5,0),Qs,o,js,s,r),Sc.set(0,1),a=e.ray.intersectTriangle(Go,Wo,Pr,!1,Rr),a===null))return;let l=e.ray.origin.distanceTo(Rr);l<e.near||l>e.far||t.push({distance:l,point:Rr.clone(),uv:mi.getInterpolation(Rr,Go,Pr,Wo,yu,Sc,bu,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Xo(i,e,t,n,s,r){er.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ir.x=r*er.x-s*er.y,Ir.y=s*er.x+r*er.y):Ir.copy(er),i.copy(e),i.x+=Ir.x,i.y+=Ir.y,i.applyMatrix4(vd)}var Hi=class extends ln{constructor(e=null,t=1,n=1,s,r,o,a,l,c=gn,h=gn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new tt,Mu=new tt,qo=[],Su=new vn,Ep=new tt,Lr=new ft,Dr=new yi,ms=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ep)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Su.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(Su)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Dr.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),e.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),Mu.multiplyMatrices(n,tr),Lr.matrixWorld=Mu,Lr.raycast(e,qo);for(let o=0,a=qo.length;o<a;o++){let l=qo[o];l.instanceId=r,l.object=this,t.push(l)}qo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hi(new Float32Array(s*this.count),s,this.count,Ga,Zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wc=new B,Ap=new B,Cp=new Je,On=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wc.subVectors(n,t).cross(Ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cp.getNormalMatrix(e),s=this.coplanarPoint(wc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new yi,Rp=new Le(.5,.5),Yo=new B,Gi=class{constructor(e=new On,t=new On,n=new On,s=new On,r=new On,o=new On){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],T=r[12],y=r[13],v=r[14],R=r[15];if(s[0].setComponents(c-o,f-h,p-g,R-T).normalize(),s[1].setComponents(c+o,f+h,p+g,R+T).normalize(),s[2].setComponents(c+a,f+u,p+x,R+y).normalize(),s[3].setComponents(c-a,f-u,p-x,R-y).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,p-m,R-v).normalize();else if(s[4].setComponents(c-l,f-d,p-m,R-v).normalize(),t===Wn)s[5].setComponents(c+l,f+d,p+m,R+v).normalize();else if(t===Br)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){cs.center.set(0,0,0);let t=Rp.distanceTo(e.center);return cs.radius=.7071067811865476+t,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yo.x=s.normal.x>0?e.max.x:e.min.x,Yo.y=s.normal.y>0?e.max.y:e.min.y,Yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wi=class extends Qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wu=new tt,Uc=new Gr,Zo=new yi,Jo=new B,gs=class extends Lt{constructor(e=new Dt,t=new Wi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;wu.copy(s).invert(),Uc.copy(e.ray).applyMatrix4(wu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Jo.fromBufferAttribute(u,m),Tu(Jo,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Jo.fromBufferAttribute(u,g),Tu(Jo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tu(i,e,t,n,s,r,o){let a=Uc.distanceSqToPoint(i);if(a<t){let l=new B;Uc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qn=class extends ln{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xs=class extends ln{constructor(e,t,n=Ji,s,r,o,a=gn,l=gn,c,h=ir,u=1){if(h!==ir&&h!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jr=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Qr=class i extends Dt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new B,h=new Le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(a,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bi=class i extends Dt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;T(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function T(){let v=new B,R=new B,C=0,D=(t-e)/n;for(let U=0;U<=r;U++){let M=[],_=U/r,I=_*(t-e)+e;for(let L=0;L<=s;L++){let G=L/s,W=G*l+a,J=Math.sin(W),N=Math.cos(W);R.x=I*J,R.y=-_*n+m,R.z=I*N,u.push(R.x,R.y,R.z),v.set(J,D,N).normalize(),d.push(v.x,v.y,v.z),f.push(G,1-_),M.push(g++)}x.push(M)}for(let U=0;U<s;U++)for(let M=0;M<r;M++){let _=x[M][U],I=x[M+1][U],L=x[M+1][U+1],G=x[M][U+1];(e>0||M!==0)&&(h.push(_,I,G),C+=3),(t>0||M!==r-1)&&(h.push(I,L,G),C+=3)}c.addGroup(p,C,0),p+=C}function y(v){let R=g,C=new Le,D=new B,U=0,M=v===!0?e:t,_=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;let I=g;for(let L=0;L<=s;L++){let W=L/s*l+a,J=Math.cos(W),N=Math.sin(W);D.x=M*N,D.y=m*_,D.z=M*J,u.push(D.x,D.y,D.z),d.push(0,_,0),C.x=J*.5+.5,C.y=N*.5*_+.5,f.push(C.x,C.y),g++}for(let L=0;L<s;L++){let G=R+L,W=I+L;v===!0?h.push(W,W+1,G):h.push(W+1,W,G),U+=3}c.addGroup(p,U,v===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var eo=class i extends Dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let y=new B,v=new B,R=new B;for(let C=0;C<t.length;C+=3)f(t[C+0],y),f(t[C+1],v),f(t[C+2],R),l(y,v,R,T)}function l(T,y,v,R){let C=R+1,D=[];for(let U=0;U<=C;U++){D[U]=[];let M=T.clone().lerp(v,U/C),_=y.clone().lerp(v,U/C),I=C-U;for(let L=0;L<=I;L++)L===0&&U===C?D[U][L]=M:D[U][L]=M.clone().lerp(_,L/I)}for(let U=0;U<C;U++)for(let M=0;M<2*(C-U)-1;M++){let _=Math.floor(M/2);M%2===0?(d(D[U][_+1]),d(D[U+1][_]),d(D[U][_])):(d(D[U][_+1]),d(D[U+1][_+1]),d(D[U+1][_]))}}function c(T){let y=new B;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(T),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let T=new B;for(let y=0;y<r.length;y+=3){T.x=r[y+0],T.y=r[y+1],T.z=r[y+2];let v=m(T)/2/Math.PI+.5,R=p(T)/Math.PI+.5;o.push(v,1-R)}g(),u()}function u(){for(let T=0;T<o.length;T+=6){let y=o[T+0],v=o[T+2],R=o[T+4],C=Math.max(y,v,R),D=Math.min(y,v,R);C>.9&&D<.1&&(y<.2&&(o[T+0]+=1),v<.2&&(o[T+2]+=1),R<.2&&(o[T+4]+=1))}}function d(T){r.push(T.x,T.y,T.z)}function f(T,y){let v=T*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){let T=new B,y=new B,v=new B,R=new B,C=new Le,D=new Le,U=new Le;for(let M=0,_=0;M<r.length;M+=9,_+=6){T.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),C.set(o[_+0],o[_+1]),D.set(o[_+2],o[_+3]),U.set(o[_+4],o[_+5]),R.copy(T).add(y).add(v).divideScalar(3);let I=m(R);x(C,_+0,T,I),x(D,_+2,y,I),x(U,_+4,v,I)}}function x(T,y,v,R){R<0&&T.x===1&&(o[y]=T.x-1),v.x===0&&v.z===0&&(o[y]=R/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Le:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],o=[],a=new B,l=new tt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(je(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},to=class extends kn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ha=class extends to{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var $o=new B,Tc=new ih,Ec=new ih,Ac=new ih,ti=class extends kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:($o.subVectors(s[0],s[1]).add(s[0]),c=$o);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($o.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$o),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Tc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Ec.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Ac.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ec.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ac.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Tc.calc(l),Ec.calc(l),Ac.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Eu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Ip(i,e){let t=1-i;return t*t*e}function Pp(i,e){return 2*(1-i)*i*e}function Lp(i,e){return i*i*e}function Nr(i,e,t,n){return Ip(i,e)+Pp(i,t)+Lp(i,n)}function Dp(i,e){let t=1-i;return t*t*t*e}function Up(i,e){let t=1-i;return 3*t*t*i*e}function Np(i,e){return 3*(1-i)*i*i*e}function Fp(i,e){return i*i*i*e}function Fr(i,e,t,n,s){return Dp(i,e)+Up(i,t)+Np(i,n)+Fp(i,s)}var ua=class extends kn{constructor(e=new Le,t=new Le,n=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(e,s.x,r.x,o.x,a.x),Fr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},da=class extends kn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(e,s.x,r.x,o.x,a.x),Fr(e,s.y,r.y,o.y,a.y),Fr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fa=class extends kn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends kn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends kn{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends kn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y),Nr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Eu(a,l.x,c.x,h.x,u.x),Eu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},Op=Object.freeze({__proto__:null,ArcCurve:ha,CatmullRomCurve3:ti,CubicBezierCurve:ua,CubicBezierCurve3:da,EllipseCurve:to,LineCurve:fa,LineCurve3:pa,QuadraticBezierCurve:ma,QuadraticBezierCurve3:no,SplineCurve:ga});var lr=class i extends eo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var io=class i extends eo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},It=class i extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let T=p*d-o;for(let y=0;y<c;y++){let v=y*u-r;g.push(v,-T,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){let y=T+c*p,v=T+c*(p+1),R=T+1+c*(p+1),C=T+1+c*p;f.push(y,v,C),f.push(v,R,C)}this.setIndex(f),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var vs=class i extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,d=new B,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let T=[],y=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){let C=R/t;u.x=-e*Math.cos(s+C*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+C*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(C+v,1-y),T.push(c++)}h.push(T)}for(let p=0;p<n;p++)for(let T=0;T<t;T++){let y=h[p][T+1],v=h[p][T],R=h[p+1][T],C=h[p+1][T+1];(p!==0||o>0)&&f.push(y,v,C),(p!==n-1||l<Math.PI)&&f.push(v,R,C)}this.setIndex(f),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var so=class i extends Dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new B,u=new B,d=new B;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,T=(s+1)*f+g;o.push(x,m,T),o.push(m,p,T)}this.setIndex(o),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Mi=class i extends Dt{constructor(e=new no(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new Le,h=new B,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),T(),p()}function m(y){h=e.getPointAt(y/t,h);let v=o.normals[y],R=o.binormals[y];for(let C=0;C<=s;C++){let D=C/s*Math.PI*2,U=Math.sin(D),M=-Math.cos(D);l.x=M*v.x+U*R.x,l.y=M*v.y+U*R.y,l.z=M*v.z+U*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let R=(s+1)*(y-1)+(v-1),C=(s+1)*y+(v-1),D=(s+1)*y+v,U=(s+1)*(y-1)+v;g.push(R,C,U),g.push(C,D,U)}}function T(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)c.x=y/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Op[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Bt=class extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jc,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var xa=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},va=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ko(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function kp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _s=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_a=class extends _s{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pc:r=e,a=2*t-n;break;case Lc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:o=e,l=2*n-t;break;case Lc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,T=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+T*o[c+R]+y*o[l+R]+v*o[u+R];return r}},ya=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ba=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},An=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ko(t,this.TimeBufferType),this.values=Ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ko(e.times,Array),values:Ko(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _a(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Or:t=this.InterpolantFactoryMethodDiscrete;break;case na:t=this.InterpolantFactoryMethodLinear;break;case jo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return jo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&kp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=na;var Xi=class extends An{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Or;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Ma.prototype.ValueTypeName="color";var Sa=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Sa.prototype.ValueTypeName="number";var wa=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)_i.slerpFlat(r,0,o,c-a,o,c,l);return r}},ro=class extends An{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends An{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Or;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Ta.prototype.ValueTypeName="vector";var Ea=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},_d=new Ea,Aa=class{constructor(e){this.manager=e!==void 0?e:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Aa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Si=class extends ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Cc=new tt,Au=new B,Cu=new B,oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Au.setFromMatrixPosition(e.matrixWorld),t.position.copy(Au),Cu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cu),t.updateMatrixWorld(),Cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Nc=class extends oo{constructor(){super(new Rt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=zr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},bs=class extends ys{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Nc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ru=new tt,Ur=new B,Rc=new B,Fc=class extends oo{constructor(){super(new Rt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ur.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ur),Rc.copy(n.position),Rc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Rc),n.updateMatrixWorld(),s.makeTranslation(-Ur.x,-Ur.y,-Ur.z),Ru.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ru,n.coordinateSystem,n.reversedDepth)}},Yn=class extends ys{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ms=class extends Yr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oc=class extends oo{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yi=class extends ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Oc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ca=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var sh="\\[\\]\\.:\\/",Bp=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",zp="[^"+sh.replace("\\.","")+"]",Vp=/((?:WC+[\/:])*)/.source.replace("WC",rh),Hp=/(WCOD+)?/.source.replace("WCOD",zp),Gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),Wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),Xp=new RegExp("^"+Vp+Hp+Gp+Wp+"$"),qp=["material","materials","bones","map"],kc=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bp,"")}static parseTrackName(e){let t=Xp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=kc;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vv=new Float32Array(1);function oh(i,e,t,n){let s=Yp(n);switch(t){case Jc:return i*e;case Ga:return i*e/s.components*s.byteLength;case Wa:return i*e/s.components*s.byteLength;case Kc:return i*e*2/s.components*s.byteLength;case Xa:return i*e*2/s.components*s.byteLength;case $c:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case qa:return i*e*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:case $a:return Math.max(i,16)*Math.max(e,8)/4;case Ya:case Ja:return Math.max(i,8)*Math.max(e,8)/2;case Ka:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pl:case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xl:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _l:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yp(i){switch(i){case un:case Xc:return{byteLength:1,components:1};case hr:case qc:case ii:return{byteLength:2,components:1};case Va:case Ha:return{byteLength:2,components:4};case Ji:case za:case Zn:return{byteLength:4,components:1};case Yc:case Zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Gd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Jp(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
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
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cm=`#ifdef USE_IRIDESCENCE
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
#endif`,hm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_m=`#define PI 3.141592653589793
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
} // validated`,ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Om=`#ifdef USE_GRADIENTMAP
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
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vm=`uniform bool receiveShadow;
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
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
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
#endif`,Zm=`struct PhysicalMaterial {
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
}`,Jm=`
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r0=`#if defined( USE_POINTS_UV )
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
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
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
#endif`,d0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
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
#endif`,_0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U0=`float getShadowMask() {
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
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,B0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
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
}`,ag=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,dg=`#define LAMBERT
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
}`,fg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,_g=`#define STANDARD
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
}`,yg=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,Mg=`#define TOON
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
}`,Sg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Eg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:$p,alphahash_pars_fragment:Kp,alphamap_fragment:jp,alphamap_pars_fragment:Qp,alphatest_fragment:em,alphatest_pars_fragment:tm,aomap_fragment:nm,aomap_pars_fragment:im,batching_pars_vertex:sm,batching_vertex:rm,begin_vertex:om,beginnormal_vertex:am,bsdfs:lm,iridescence_fragment:cm,bumpmap_pars_fragment:hm,clipping_planes_fragment:um,clipping_planes_pars_fragment:dm,clipping_planes_pars_vertex:fm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:xm,color_vertex:vm,common:_m,cube_uv_reflection_fragment:ym,defaultnormal_vertex:bm,displacementmap_pars_vertex:Mm,displacementmap_vertex:Sm,emissivemap_fragment:wm,emissivemap_pars_fragment:Tm,colorspace_fragment:Em,colorspace_pars_fragment:Am,envmap_fragment:Cm,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Im,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Hm,envmap_vertex:Lm,fog_vertex:Dm,fog_pars_vertex:Um,fog_fragment:Nm,fog_pars_fragment:Fm,gradientmap_pars_fragment:Om,lightmap_pars_fragment:km,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:zm,lights_pars_begin:Vm,lights_toon_fragment:Gm,lights_toon_pars_fragment:Wm,lights_phong_fragment:Xm,lights_phong_pars_fragment:qm,lights_physical_fragment:Ym,lights_physical_pars_fragment:Zm,lights_fragment_begin:Jm,lights_fragment_maps:$m,lights_fragment_end:Km,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:e0,logdepthbuf_vertex:t0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:s0,map_particle_pars_fragment:r0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:a0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:h0,morphtarget_pars_vertex:u0,morphtarget_vertex:d0,normal_fragment_begin:f0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:x0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:_0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:M0,opaque_fragment:S0,packing:w0,premultiplied_alpha_fragment:T0,project_vertex:E0,dithering_fragment:A0,dithering_pars_fragment:C0,roughnessmap_fragment:R0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:L0,shadowmap_vertex:D0,shadowmask_pars_fragment:U0,skinbase_vertex:N0,skinning_pars_vertex:F0,skinning_vertex:O0,skinnormal_vertex:k0,specularmap_fragment:B0,specularmap_pars_fragment:z0,tonemapping_fragment:V0,tonemapping_pars_fragment:H0,transmission_fragment:G0,transmission_pars_fragment:W0,uv_pars_fragment:X0,uv_pars_vertex:q0,uv_vertex:Y0,worldpos_vertex:Z0,background_vert:J0,background_frag:$0,backgroundCube_vert:K0,backgroundCube_frag:j0,cube_vert:Q0,cube_frag:eg,depth_vert:tg,depth_frag:ng,distanceRGBA_vert:ig,distanceRGBA_frag:sg,equirect_vert:rg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:hg,meshlambert_vert:ug,meshlambert_frag:dg,meshmatcap_vert:fg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:xg,meshphong_frag:vg,meshphysical_vert:_g,meshphysical_frag:yg,meshtoon_vert:bg,meshtoon_frag:Mg,points_vert:Sg,points_frag:wg,shadow_vert:Tg,shadow_frag:Eg,sprite_vert:Ag,sprite_frag:Cg},Ce={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},si={basic:{uniforms:en([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:en([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:en([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:en([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:en([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:en([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:en([Ce.points,Ce.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:en([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:en([Ce.common,Ce.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:en([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:en([Ce.sprite,Ce.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:en([Ce.common,Ce.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:en([Ce.lights,Ce.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};si.physical={uniforms:en([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Ml={r:0,b:0,g:0},Es=new Xn,Rg=new tt;function Ig(i,e,t,n,s,r,o){let a=new Ge(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,R=g(y);R===null?p(a,l):R&&R.isColor&&(p(R,1),v=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let R=g(v);R&&(R.isCubeTexture||R.mapping===ao)?(h===void 0&&(h=new ft(new _n(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Ts(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,D,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Es.copy(v.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(Es)),h.material.toneMapped=st.getTransfer(R.colorSpace)!==dt,(u!==R||d!==R.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new ft(new It(2,2),new cn({name:"BackgroundMaterial",uniforms:Ts(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=st.getTransfer(R.colorSpace)!==dt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(Ml,nh(i)),n.buffers.color.setClear(Ml.r,Ml.g,Ml.b,v,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:T}}function Pg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(_,I,L,G,W){let J=!1,N=u(G,L,I);r!==N&&(r=N,c(r.object)),J=f(_,G,L,W),J&&g(_,G,L,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(_,I,L,G),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,I,L){let G=L.wireframe===!0,W=n[_.id];W===void 0&&(W={},n[_.id]=W);let J=W[I.id];J===void 0&&(J={},W[I.id]=J);let N=J[G];return N===void 0&&(N=d(l()),J[G]=N),N}function d(_){let I=[],L=[],G=[];for(let W=0;W<t;W++)I[W]=0,L[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:G,object:_,attributes:{},index:null}}function f(_,I,L,G){let W=r.attributes,J=I.attributes,N=0,Q=L.getAttributes();for(let X in Q)if(Q[X].location>=0){let se=W[X],re=J[X];if(re===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(re=_.instanceColor)),se===void 0||se.attribute!==re||re&&se.data!==re.data)return!0;N++}return r.attributesNum!==N||r.index!==G}function g(_,I,L,G){let W={},J=I.attributes,N=0,Q=L.getAttributes();for(let X in Q)if(Q[X].location>=0){let se=J[X];se===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(se=_.instanceColor));let re={};re.attribute=se,se&&se.data&&(re.data=se.data),W[X]=re,N++}r.attributes=W,r.attributesNum=N,r.index=G}function x(){let _=r.newAttributes;for(let I=0,L=_.length;I<L;I++)_[I]=0}function m(_){p(_,0)}function p(_,I){let L=r.newAttributes,G=r.enabledAttributes,W=r.attributeDivisors;L[_]=1,G[_]===0&&(i.enableVertexAttribArray(_),G[_]=1),W[_]!==I&&(i.vertexAttribDivisor(_,I),W[_]=I)}function T(){let _=r.newAttributes,I=r.enabledAttributes;for(let L=0,G=I.length;L<G;L++)I[L]!==_[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function y(_,I,L,G,W,J,N){N===!0?i.vertexAttribIPointer(_,I,L,W,J):i.vertexAttribPointer(_,I,L,G,W,J)}function v(_,I,L,G){x();let W=G.attributes,J=L.getAttributes(),N=I.defaultAttributeValues;for(let Q in J){let X=J[Q];if(X.location>=0){let ie=W[Q];if(ie===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(ie=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(ie=_.instanceColor)),ie!==void 0){let se=ie.normalized,re=ie.itemSize,we=e.get(ie);if(we===void 0)continue;let Pe=we.buffer,xe=we.type,Y=we.bytesPerElement,F=xe===i.INT||xe===i.UNSIGNED_INT||ie.gpuType===za;if(ie.isInterleavedBufferAttribute){let k=ie.data,w=k.stride,P=ie.offset;if(k.isInstancedInterleavedBuffer){for(let z=0;z<X.locationSize;z++)p(X.location+z,k.meshPerAttribute);_.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let z=0;z<X.locationSize;z++)m(X.location+z);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let z=0;z<X.locationSize;z++)y(X.location+z,re/X.locationSize,xe,se,w*Y,(P+re/X.locationSize*z)*Y,F)}else{if(ie.isInstancedBufferAttribute){for(let k=0;k<X.locationSize;k++)p(X.location+k,ie.meshPerAttribute);_.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let k=0;k<X.locationSize;k++)m(X.location+k);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let k=0;k<X.locationSize;k++)y(X.location+k,re/X.locationSize,xe,se,re*Y,re/X.locationSize*k*Y,F)}}else if(N!==void 0){let se=N[Q];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(X.location,se);break;case 3:i.vertexAttrib3fv(X.location,se);break;case 4:i.vertexAttrib4fv(X.location,se);break;default:i.vertexAttrib1fv(X.location,se)}}}}T()}function R(){U();for(let _ in n){let I=n[_];for(let L in I){let G=I[L];for(let W in G)h(G[W].object),delete G[W];delete I[L]}delete n[_]}}function C(_){if(n[_.id]===void 0)return;let I=n[_.id];for(let L in I){let G=I[L];for(let W in G)h(G[W].object),delete G[W];delete I[L]}delete n[_.id]}function D(_){for(let I in n){let L=n[I];if(L[_.id]===void 0)continue;let G=L[_.id];for(let W in G)h(G[W].object),delete G[W];delete L[_.id]}}function U(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function Lg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Dg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==zn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let U=D===ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==un&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Zn&&!U)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:R,maxSamples:C}}function Ug(i){let e=this,t=null,n=0,s=!1,r=!1,o=new On,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,y=T*4,v=p.clippingState||null;l.value=v,v=h(g,d,y,f);for(let R=0;R!==y;++R)v[R]=t[R];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(T,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Ng(i){let e=new WeakMap;function t(o,a){return a===cr?o.mapping=Ss:a===ka&&(o.mapping=ws),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===cr||a===ka)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new la(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var pr=4,yd=[.125,.215,.35,.446,.526,.582],Rs=20,ah=new Ms,bd=new Ge,lh=null,ch=0,hh=0,uh=!1,Cs=(1+Math.sqrt(5))/2,fr=1/Cs,Md=[new B(-Cs,fr,0),new B(Cs,fr,0),new B(-fr,0,Cs),new B(fr,0,Cs),new B(0,Cs,-fr),new B(0,Cs,fr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Fg=new B,Tl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Fg}=r;lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lh,ch,hh),this._renderer.xr.enabled=uh,e.scissorTest=!1,Sl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ss||e.mapping===ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:ii,format:zn,colorSpace:fs,depthBuffer:!1},s=Sd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(r)),this._blurMaterial=kg(r,e,t)}return s}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,ah)}_sceneToCubeUV(e,t,n,s,r){let l=new Rt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(bd),u.toneMapping=Ti,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Xt({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),m=new ft(new _n,x),p=!1,T=e.background;T?T.isColor&&(x.color.copy(T),e.background=null,p=!0):(x.color.copy(bd),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let R=this._cubeSize;Sl(s,v*R,y>2?R:0,R,R),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ss||e.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Sl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ah)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Md[(s-r-1)%Md.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ft(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Rs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Rs;m>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Rs}`);let p=[],T=0;for(let D=0;D<Rs;++D){let U=D/x,M=Math.exp(-U*U/2);p.push(M),D===0?T+=M:D<m&&(T+=2*M)}for(let D=0;D<p.length;D++)p[D]=p[D]/T;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let v=this._sizeLods[s],R=3*v*(s>y-pr?s-y+pr:0),C=4*(this._cubeSize-v);Sl(t,R,C,3*v,2*v),l.setRenderTarget(t),l.render(u,ah)}};function Og(i){let e=[],t=[],n=[],s=i,r=i-pr+1+yd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-pr?l=yd[o-i+pr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,T=new Float32Array(x*g*f),y=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let C=0;C<f;C++){let D=C%3*2/3-1,U=C>2?0:-1,M=[D,U,0,D+2/3,U,0,D+2/3,U+1,0,D,U,0,D+2/3,U+1,0,D,U+1,0];T.set(M,x*g*C),y.set(d,m*g*C);let _=[C,C,C,C,C,C];v.set(_,p*g*C)}let R=new Dt;R.setAttribute("position",new Ft(T,x)),R.setAttribute("uv",new Ft(y,m)),R.setAttribute("faceIndex",new Ft(v,p)),e.push(R),s>pr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sd(i,e,t){let n=new xn(i,e,t);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function kg(i,e,t){let n=new Float32Array(Rs),s=new B(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bh(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function wd(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bh(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Td(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function bh(){return`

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
	`}function Bg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===cr||l===ka,h=l===Ss||l===ws;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Tl(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Tl(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function zg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Vg(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let T=f.array;x=f.version;for(let y=0,v=T.length;y<v;y+=3){let R=T[y+0],C=T[y+1],D=T[y+2];d.push(R,C,C,D,D,R)}}else if(g!==void 0){let T=g.array;x=g.version;for(let y=0,v=T.length/3-1;y<v;y+=3){let R=y+0,C=y+1,D=y+2;d.push(R,C,C,D,D,R)}}else return;let m=new(th(d)?qr:Xr)(d,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Hg(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let T=0;T<g;T++)p+=f[T]*x[T];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Wg(i,e,t){let n=new WeakMap,s=new ot;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let C=new Float32Array(v*R*4*u),D=new Hr(C,v,R,u);D.type=Zn,D.needsUpdate=!0;let U=y*4;for(let _=0;_<u;_++){let I=m[_],L=p[_],G=T[_],W=v*R*4*_;for(let J=0;J<I.count;J++){let N=J*U;f===!0&&(s.fromBufferAttribute(I,J),C[W+N+0]=s.x,C[W+N+1]=s.y,C[W+N+2]=s.z,C[W+N+3]=0),g===!0&&(s.fromBufferAttribute(L,J),C[W+N+4]=s.x,C[W+N+5]=s.y,C[W+N+6]=s.z,C[W+N+7]=0),x===!0&&(s.fromBufferAttribute(G,J),C[W+N+8]=s.x,C[W+N+9]=s.y,C[W+N+10]=s.z,C[W+N+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:D,size:new Le(v,R)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Xg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Wd=new ln,Ed=new xs(1,1),Xd=new Hr,qd=new oa,Yd=new Zr,Ad=[],Cd=[],Rd=new Float32Array(16),Id=new Float32Array(9),Pd=new Float32Array(4);function gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Al(i,e){let t=Cd[e];t===void 0&&(t=new Int32Array(e),Cd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function $g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;Pd.set(n),i.uniformMatrix2fv(this.addr,!1,Pd),Vt(t,n)}}function Kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;Id.set(n),i.uniformMatrix3fv(this.addr,!1,Id),Vt(t,n)}}function jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;Rd.set(n),i.uniformMatrix4fv(this.addr,!1,Rd),Vt(t,n)}}function Qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function ix(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function ax(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ed.compareFunction=Qc,r=Ed):r=Wd,t.setTexture2D(e||r,s)}function lx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qd,s)}function cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Yd,s)}function hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xd,s)}function ux(i){switch(i){case 5126:return qg;case 35664:return Yg;case 35665:return Zg;case 35666:return Jg;case 35674:return $g;case 35675:return Kg;case 35676:return jg;case 5124:case 35670:return Qg;case 35667:case 35671:return ex;case 35668:case 35672:return tx;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return sx;case 36295:return rx;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return hx}}function dx(i,e){i.uniform1fv(this.addr,e)}function fx(i,e){let t=gr(e,this.size,2);i.uniform2fv(this.addr,t)}function px(i,e){let t=gr(e,this.size,3);i.uniform3fv(this.addr,t)}function mx(i,e){let t=gr(e,this.size,4);i.uniform4fv(this.addr,t)}function gx(i,e){let t=gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xx(i,e){let t=gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vx(i,e){let t=gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _x(i,e){i.uniform1iv(this.addr,e)}function yx(i,e){i.uniform2iv(this.addr,e)}function bx(i,e){i.uniform3iv(this.addr,e)}function Mx(i,e){i.uniform4iv(this.addr,e)}function Sx(i,e){i.uniform1uiv(this.addr,e)}function wx(i,e){i.uniform2uiv(this.addr,e)}function Tx(i,e){i.uniform3uiv(this.addr,e)}function Ex(i,e){i.uniform4uiv(this.addr,e)}function Ax(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Wd,r[o])}function Cx(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||qd,r[o])}function Rx(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Yd,r[o])}function Ix(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Xd,r[o])}function Px(i){switch(i){case 5126:return dx;case 35664:return fx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return xx;case 35676:return vx;case 5124:case 35670:return _x;case 35667:case 35671:return yx;case 35668:case 35672:return bx;case 35669:case 35673:return Mx;case 5125:return Sx;case 36294:return wx;case 36295:return Tx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Ix}}var fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ux(t.type)}},ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Px(t.type)}},mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;function Ld(i,e){i.seq.push(e),i.map[e.id]=e}function Lx(i,e,t){let n=i.name,s=n.length;for(dh.lastIndex=0;;){let r=dh.exec(n),o=dh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ld(t,c===void 0?new fh(a,i,e):new ph(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new mh(a),Ld(t,u)),t=u}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Lx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Dd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Dx=37297,Ux=0;function Nx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ud=new Je;function Fx(i){st._getMatrix(Ud,st.workingColorSpace,i);let e=`mat3( ${Ud.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case kr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Nd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Nx(i.getShaderSource(e),a)}else return r}function Ox(i,e){let t=Fx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function kx(i,e){let t;switch(e){case ju:t="Linear";break;case Qu:t="Reinhard";break;case ed:t="Cineon";break;case Oa:t="ACESFilmic";break;case nd:t="AgX";break;case id:t="Neutral";break;case td:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wl=new B;function Bx(){st.getLuminanceCoefficients(wl);let i=wl.x.toFixed(4),e=wl.y.toFixed(4),t=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function Vx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function po(i){return i!==""}function Fd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(i){return i.replace(Gx,Xx)}var Wx=new Map;function Xx(i,e){let t=Ke[e];if(t===void 0){let n=Wx.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return gh(t)}var qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(i){return i.replace(qx,Yx)}function Yx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Zx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ra?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function Jx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case ws:e="ENVMAP_TYPE_CUBE";break;case ao:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $x(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ws:e="ENVMAP_MODE_REFRACTION";break}return e}function Kx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gc:e="ENVMAP_BLENDING_MULTIPLY";break;case $u:e="ENVMAP_BLENDING_MIX";break;case Ku:e="ENVMAP_BLENDING_ADD";break}return e}function jx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Qx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Zx(t),c=Jx(t),h=$x(t),u=Kx(t),d=jx(t),f=zx(t),g=Vx(r),x=s.createProgram(),m,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(po).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(po).join(`
`),p.length>0&&(p+=`
`)):(m=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),p=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Ti?kx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Ox("linearToOutputTexel",t.outputColorSpace),Bx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(po).join(`
`)),o=gh(o),o=Fd(o,t),o=Od(o,t),a=gh(a),a=Fd(a,t),a=Od(a,t),o=kd(o),a=kd(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=T+m+o,v=T+p+a,R=Dd(s,s.VERTEX_SHADER,y),C=Dd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,R),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(I){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(R)||"",W=s.getShaderInfoLog(C)||"",J=L.trim(),N=G.trim(),Q=W.trim(),X=!0,ie=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,C);else{let se=Nd(s,R,"vertex"),re=Nd(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+J+`
`+se+`
`+re)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(N===""||Q==="")&&(ie=!1);ie&&(I.diagnostics={runnable:X,programLog:J,vertexShader:{log:N,prefix:m},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(R),s.deleteShader(C),U=new mr(s,x),M=Hx(s,x)}let U;this.getUniforms=function(){return U===void 0&&D(this),U};let M;this.getAttributes=function(){return M===void 0&&D(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,Dx)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ux++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=C,this}var e1=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vh(e),t.set(e,n)),n}},vh=class{constructor(e){this.id=e1++,this.code=e,this.usedTimes=0}};function t1(i,e,t,n,s,r,o){let a=new Wr,l=new xh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,_,I,L,G){let W=L.fog,J=G.geometry,N=M.isMeshStandardMaterial?L.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||N),X=Q&&Q.mapping===ao?Q.image.height:null,ie=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let se=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,re=se!==void 0?se.length:0,we=0;J.morphAttributes.position!==void 0&&(we=1),J.morphAttributes.normal!==void 0&&(we=2),J.morphAttributes.color!==void 0&&(we=3);let Pe,xe,Y,F;if(ie){let ht=si[ie];Pe=ht.vertexShader,xe=ht.fragmentShader}else Pe=M.vertexShader,xe=M.fragmentShader,l.update(M),Y=l.getVertexShaderID(M),F=l.getFragmentShaderID(M);let k=i.getRenderTarget(),w=i.state.buffers.depth.getReversed(),P=G.isInstancedMesh===!0,z=G.isBatchedMesh===!0,K=!!M.map,V=!!M.matcap,S=!!Q,de=!!M.aoMap,fe=!!M.lightMap,O=!!M.bumpMap,q=!!M.normalMap,ce=!!M.displacementMap,H=!!M.emissiveMap,te=!!M.metalnessMap,he=!!M.roughnessMap,pe=M.anisotropy>0,A=M.clearcoat>0,b=M.dispersion>0,$=M.iridescence>0,le=M.sheen>0,ue=M.transmission>0,ne=pe&&!!M.anisotropyMap,Re=A&&!!M.clearcoatMap,_e=A&&!!M.clearcoatNormalMap,De=A&&!!M.clearcoatRoughnessMap,be=$&&!!M.iridescenceMap,me=$&&!!M.iridescenceThicknessMap,Ae=le&&!!M.sheenColorMap,Ve=le&&!!M.sheenRoughnessMap,Oe=!!M.specularMap,Te=!!M.specularColorMap,qe=!!M.specularIntensityMap,Z=ue&&!!M.transmissionMap,Me=ue&&!!M.thicknessMap,Ee=!!M.gradientMap,Fe=!!M.alphaMap,ye=M.alphaTest>0,ge=!!M.alphaHash,Be=!!M.extensions,Ze=Ti;M.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ze=i.toneMapping);let xt={shaderID:ie,shaderType:M.type,shaderName:M.name,vertexShader:Pe,fragmentShader:xe,defines:M.defines,customVertexShaderID:Y,customFragmentShaderID:F,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:z,batchingColor:z&&G._colorsTexture!==null,instancing:P,instancingColor:P&&G.instanceColor!==null,instancingMorph:P&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:fs,alphaToCoverage:!!M.alphaToCoverage,map:K,matcap:V,envMap:S,envMapMode:S&&Q.mapping,envMapCubeUVHeight:X,aoMap:de,lightMap:fe,bumpMap:O,normalMap:q,displacementMap:d&&ce,emissiveMap:H,normalMapObjectSpace:q&&M.normalMapType===ad,normalMapTangentSpace:q&&M.normalMapType===jc,metalnessMap:te,roughnessMap:he,anisotropy:pe,anisotropyMap:ne,clearcoat:A,clearcoatMap:Re,clearcoatNormalMap:_e,clearcoatRoughnessMap:De,dispersion:b,iridescence:$,iridescenceMap:be,iridescenceThicknessMap:me,sheen:le,sheenColorMap:Ae,sheenRoughnessMap:Ve,specularMap:Oe,specularColorMap:Te,specularIntensityMap:qe,transmission:ue,transmissionMap:Z,thicknessMap:Me,gradientMap:Ee,opaque:M.transparent===!1&&M.blending===us&&M.alphaToCoverage===!1,alphaMap:Fe,alphaTest:ye,alphaHash:ge,combine:M.combine,mapUv:K&&x(M.map.channel),aoMapUv:de&&x(M.aoMap.channel),lightMapUv:fe&&x(M.lightMap.channel),bumpMapUv:O&&x(M.bumpMap.channel),normalMapUv:q&&x(M.normalMap.channel),displacementMapUv:ce&&x(M.displacementMap.channel),emissiveMapUv:H&&x(M.emissiveMap.channel),metalnessMapUv:te&&x(M.metalnessMap.channel),roughnessMapUv:he&&x(M.roughnessMap.channel),anisotropyMapUv:ne&&x(M.anisotropyMap.channel),clearcoatMapUv:Re&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:_e&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&x(M.sheenRoughnessMap.channel),specularMapUv:Oe&&x(M.specularMap.channel),specularColorMapUv:Te&&x(M.specularColorMap.channel),specularIntensityMapUv:qe&&x(M.specularIntensityMap.channel),transmissionMapUv:Z&&x(M.transmissionMap.channel),thicknessMapUv:Me&&x(M.thicknessMap.channel),alphaMapUv:Fe&&x(M.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(q||pe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!J.attributes.uv&&(K||Fe),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:w,skinning:G.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:we,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:K&&M.map.isVideoTexture===!0&&st.getTransfer(M.map.colorSpace)===dt,decodeVideoTextureEmissive:H&&M.emissiveMap.isVideoTexture===!0&&st.getTransfer(M.emissiveMap.colorSpace)===dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qt,flipSided:M.side===hn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Be&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&M.extensions.multiDraw===!0||z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return xt.vertexUv1s=c.has(1),xt.vertexUv2s=c.has(2),xt.vertexUv3s=c.has(3),c.clear(),xt}function p(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)_.push(I),_.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(T(_,M),y(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function T(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function y(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let _=g[M.type],I;if(_){let L=si[_];I=bl.clone(L.uniforms)}else I=M.uniforms;return I}function R(M,_){let I;for(let L=0,G=h.length;L<G;L++){let W=h[L];if(W.cacheKey===_){I=W,++I.usedTimes;break}}return I===void 0&&(I=new Qx(i,_,M,r),h.push(I)),I}function C(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function D(M){l.remove(M)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:C,releaseShaderCache:D,programs:h,dispose:U}}function n1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function i1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function zd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||i1),n.length>1&&n.sort(d||zd),s.length>1&&s.sort(d||zd)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function s1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Vd,i.set(n,[o])):s>=r.length?(o=new Vd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function r1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Ge};break;case"SpotLight":t={position:new B,direction:new B,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function o1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var a1=0;function l1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function c1(i){let e=new r1,t=o1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new tt,o=new tt;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,T=0,y=0,v=0,R=0,C=0,D=0;c.sort(l1);for(let M=0,_=c.length;M<_;M++){let I=c[M],L=I.color,G=I.intensity,W=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=L.r*G,u+=L.g*G,d+=L.b*G;else if(I.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(I.sh.coefficients[N],G);D++}else if(I.isDirectionalLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,X=t.get(I);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=I.shadow.matrix,T++}n.directional[f]=N,f++}else if(I.isSpotLight){let N=e.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(L).multiplyScalar(G),N.distance=W,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,n.spot[x]=N;let Q=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,Q.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[x]=Q.matrix,I.castShadow){let X=t.get(I);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=J,v++}x++}else if(I.isRectAreaLight){let N=e.get(I);N.color.copy(L).multiplyScalar(G),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=N,m++}else if(I.isPointLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){let Q=I.shadow,X=t.get(I);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,X.shadowCameraNear=Q.camera.near,X.shadowCameraFar=Q.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=N,g++}else if(I.isHemisphereLight){let N=e.get(I);N.skyColor.copy(I.color).multiplyScalar(G),N.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==f||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==T||U.numPointShadows!==y||U.numSpotShadows!==v||U.numSpotMaps!==R||U.numLightProbes!==D)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=D,U.directionalLength=f,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=T,U.numPointShadows=y,U.numSpotShadows=v,U.numSpotMaps=R,U.numLightProbes=D,n.version=a1++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let y=c[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Hd(i){let e=new c1(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function h1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Hd(i),e.set(s,[a])):r>=o.length?(a=new Hd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var u1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d1=`uniform sampler2D shadow_pass;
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
}`;function f1(i,e,t){let n=new Gi,s=new Le,r=new Le,o=new ot,a=new xa({depthPacking:od}),l=new va,c={},h=t.maxTextureSize,u={[xi]:hn,[hn]:xi,[qt]:qt},d=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:u1,fragmentShader:d1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Dt;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zc;let p=this.type;this.render=function(C,D,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(wi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let G=p!==ni&&this.type===ni,W=p===ni&&this.type!==ni;for(let J=0,N=C.length;J<N;J++){let Q=C[J],X=Q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ie=X.getFrameExtents();if(s.multiply(ie),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,X.mapSize.y=r.y)),X.map===null||G===!0||W===!0){let re=this.type!==ni?{minFilter:gn,magFilter:gn}:{};X.map!==null&&X.map.dispose(),X.map=new xn(s.x,s.y,re),X.map.texture.name=Q.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let se=X.getViewportCount();for(let re=0;re<se;re++){let we=X.getViewport(re);o.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),L.viewport(o),X.updateMatrices(Q,re),n=X.getFrustum(),v(D,U,X.camera,Q,this.type)}X.isPointLightShadow!==!0&&this.type===ni&&T(X,U),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,_,I)};function T(C,D){let U=e.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new xn(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(D,null,U,d,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(D,null,U,f,x,null)}function y(C,D,U,M){let _=null,I=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)_=I;else if(_=U.isPointLight===!0?l:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let L=_.uuid,G=D.uuid,W=c[L];W===void 0&&(W={},c[L]=W);let J=W[G];J===void 0&&(J=_.clone(),W[G]=J,D.addEventListener("dispose",R)),_=J}if(_.visible=D.visible,_.wireframe=D.wireframe,M===ni?_.side=D.shadowSide!==null?D.shadowSide:D.side:_.side=D.shadowSide!==null?D.shadowSide:u[D.side],_.alphaMap=D.alphaMap,_.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,_.map=D.map,_.clipShadows=D.clipShadows,_.clippingPlanes=D.clippingPlanes,_.clipIntersection=D.clipIntersection,_.displacementMap=D.displacementMap,_.displacementScale=D.displacementScale,_.displacementBias=D.displacementBias,_.wireframeLinewidth=D.wireframeLinewidth,_.linewidth=D.linewidth,U.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=i.properties.get(_);L.light=U}return _}function v(C,D,U,M,_){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===ni)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);let G=e.update(C),W=C.material;if(Array.isArray(W)){let J=G.groups;for(let N=0,Q=J.length;N<Q;N++){let X=J[N],ie=W[X.materialIndex];if(ie&&ie.visible){let se=y(C,ie,M,_);C.onBeforeShadow(i,C,D,U,G,se,X),i.renderBufferDirect(U,null,G,se,C,X),C.onAfterShadow(i,C,D,U,G,se,X)}}}else if(W.visible){let J=y(C,W,M,_);C.onBeforeShadow(i,C,D,U,G,J,null),i.renderBufferDirect(U,null,G,J,C,null),C.onAfterShadow(i,C,D,U,G,J,null)}}let L=C.children;for(let G=0,W=L.length;G<W;G++)v(L[G],D,U,M,_)}function R(C){C.target.removeEventListener("dispose",R);for(let U in c){let M=c[U],_=C.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var p1={[Ia]:Pa,[La]:Na,[Da]:Fa,[ds]:Ua,[Pa]:Ia,[Na]:La,[Fa]:Da,[Ua]:ds};function m1(i,e){function t(){let Z=!1,Me=new ot,Ee=null,Fe=new ot(0,0,0,0);return{setMask:function(ye){Ee!==ye&&!Z&&(i.colorMask(ye,ye,ye,ye),Ee=ye)},setLocked:function(ye){Z=ye},setClear:function(ye,ge,Be,Ze,xt){xt===!0&&(ye*=Ze,ge*=Ze,Be*=Ze),Me.set(ye,ge,Be,Ze),Fe.equals(Me)===!1&&(i.clearColor(ye,ge,Be,Ze),Fe.copy(Me))},reset:function(){Z=!1,Ee=null,Fe.set(-1,0,0,0)}}}function n(){let Z=!1,Me=!1,Ee=null,Fe=null,ye=null;return{setReversed:function(ge){if(Me!==ge){let Be=e.get("EXT_clip_control");ge?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),Me=ge;let Ze=ye;ye=null,this.setClear(Ze)}},getReversed:function(){return Me},setTest:function(ge){ge?k(i.DEPTH_TEST):w(i.DEPTH_TEST)},setMask:function(ge){Ee!==ge&&!Z&&(i.depthMask(ge),Ee=ge)},setFunc:function(ge){if(Me&&(ge=p1[ge]),Fe!==ge){switch(ge){case Ia:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=ge}},setLocked:function(ge){Z=ge},setClear:function(ge){ye!==ge&&(Me&&(ge=1-ge),i.clearDepth(ge),ye=ge)},reset:function(){Z=!1,Ee=null,Fe=null,ye=null,Me=!1}}}function s(){let Z=!1,Me=null,Ee=null,Fe=null,ye=null,ge=null,Be=null,Ze=null,xt=null;return{setTest:function(ht){Z||(ht?k(i.STENCIL_TEST):w(i.STENCIL_TEST))},setMask:function(ht){Me!==ht&&!Z&&(i.stencilMask(ht),Me=ht)},setFunc:function(ht,ci,Kn){(Ee!==ht||Fe!==ci||ye!==Kn)&&(i.stencilFunc(ht,ci,Kn),Ee=ht,Fe=ci,ye=Kn)},setOp:function(ht,ci,Kn){(ge!==ht||Be!==ci||Ze!==Kn)&&(i.stencilOp(ht,ci,Kn),ge=ht,Be=ci,Ze=Kn)},setLocked:function(ht){Z=ht},setClear:function(ht){xt!==ht&&(i.clearStencil(ht),xt=ht)},reset:function(){Z=!1,Me=null,Ee=null,Fe=null,ye=null,ge=null,Be=null,Ze=null,xt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,T=null,y=null,v=null,R=null,C=null,D=new Ge(0,0,0),U=0,M=!1,_=null,I=null,L=null,G=null,W=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Q=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),N=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),N=Q>=2);let ie=null,se={},re=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),Pe=new ot().fromArray(re),xe=new ot().fromArray(we);function Y(Z,Me,Ee,Fe){let ye=new Uint8Array(4),ge=i.createTexture();i.bindTexture(Z,ge),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<Ee;Be++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(Me+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return ge}let F={};F[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(i.DEPTH_TEST),o.setFunc(ds),O(!1),q(Bc),k(i.CULL_FACE),de(wi);function k(Z){h[Z]!==!0&&(i.enable(Z),h[Z]=!0)}function w(Z){h[Z]!==!1&&(i.disable(Z),h[Z]=!1)}function P(Z,Me){return u[Z]!==Me?(i.bindFramebuffer(Z,Me),u[Z]=Me,Z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Me),Z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function z(Z,Me){let Ee=f,Fe=!1;if(Z){Ee=d.get(Me),Ee===void 0&&(Ee=[],d.set(Me,Ee));let ye=Z.textures;if(Ee.length!==ye.length||Ee[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Be=ye.length;ge<Be;ge++)Ee[ge]=i.COLOR_ATTACHMENT0+ge;Ee.length=ye.length,Fe=!0}}else Ee[0]!==i.BACK&&(Ee[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Ee)}function K(Z){return g!==Z?(i.useProgram(Z),g=Z,!0):!1}let V={[zi]:i.FUNC_ADD,[Du]:i.FUNC_SUBTRACT,[Uu]:i.FUNC_REVERSE_SUBTRACT};V[Nu]=i.MIN,V[Fu]=i.MAX;let S={[Ou]:i.ZERO,[ku]:i.ONE,[Bu]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[Xu]:i.SRC_ALPHA_SATURATE,[Gu]:i.DST_COLOR,[Vu]:i.DST_ALPHA,[zu]:i.ONE_MINUS_SRC_COLOR,[ea]:i.ONE_MINUS_SRC_ALPHA,[Wu]:i.ONE_MINUS_DST_COLOR,[Hu]:i.ONE_MINUS_DST_ALPHA,[qu]:i.CONSTANT_COLOR,[Yu]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Ju]:i.ONE_MINUS_CONSTANT_ALPHA};function de(Z,Me,Ee,Fe,ye,ge,Be,Ze,xt,ht){if(Z===wi){x===!0&&(w(i.BLEND),x=!1);return}if(x===!1&&(k(i.BLEND),x=!0),Z!==Lu){if(Z!==m||ht!==M){if((p!==zi||v!==zi)&&(i.blendEquation(i.FUNC_ADD),p=zi,v=zi),ht)switch(Z){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zi:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}T=null,y=null,R=null,C=null,D.set(0,0,0),U=0,m=Z,M=ht}return}ye=ye||Me,ge=ge||Ee,Be=Be||Fe,(Me!==p||ye!==v)&&(i.blendEquationSeparate(V[Me],V[ye]),p=Me,v=ye),(Ee!==T||Fe!==y||ge!==R||Be!==C)&&(i.blendFuncSeparate(S[Ee],S[Fe],S[ge],S[Be]),T=Ee,y=Fe,R=ge,C=Be),(Ze.equals(D)===!1||xt!==U)&&(i.blendColor(Ze.r,Ze.g,Ze.b,xt),D.copy(Ze),U=xt),m=Z,M=!1}function fe(Z,Me){Z.side===qt?w(i.CULL_FACE):k(i.CULL_FACE);let Ee=Z.side===hn;Me&&(Ee=!Ee),O(Ee),Z.blending===us&&Z.transparent===!1?de(wi):de(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let Fe=Z.stencilWrite;a.setTest(Fe),Fe&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),H(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):w(i.SAMPLE_ALPHA_TO_COVERAGE)}function O(Z){_!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),_=Z)}function q(Z){Z!==Iu?(k(i.CULL_FACE),Z!==I&&(Z===Bc?i.cullFace(i.BACK):Z===Pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):w(i.CULL_FACE),I=Z}function ce(Z){Z!==L&&(N&&i.lineWidth(Z),L=Z)}function H(Z,Me,Ee){Z?(k(i.POLYGON_OFFSET_FILL),(G!==Me||W!==Ee)&&(i.polygonOffset(Me,Ee),G=Me,W=Ee)):w(i.POLYGON_OFFSET_FILL)}function te(Z){Z?k(i.SCISSOR_TEST):w(i.SCISSOR_TEST)}function he(Z){Z===void 0&&(Z=i.TEXTURE0+J-1),ie!==Z&&(i.activeTexture(Z),ie=Z)}function pe(Z,Me,Ee){Ee===void 0&&(ie===null?Ee=i.TEXTURE0+J-1:Ee=ie);let Fe=se[Ee];Fe===void 0&&(Fe={type:void 0,texture:void 0},se[Ee]=Fe),(Fe.type!==Z||Fe.texture!==Me)&&(ie!==Ee&&(i.activeTexture(Ee),ie=Ee),i.bindTexture(Z,Me||F[Z]),Fe.type=Z,Fe.texture=Me)}function A(){let Z=se[ie];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function le(){try{i.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ue(){try{i.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function _e(){try{i.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function De(){try{i.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function be(){try{i.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function me(){try{i.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ae(Z){Pe.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),Pe.copy(Z))}function Ve(Z){xe.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),xe.copy(Z))}function Oe(Z,Me){let Ee=c.get(Me);Ee===void 0&&(Ee=new WeakMap,c.set(Me,Ee));let Fe=Ee.get(Z);Fe===void 0&&(Fe=i.getUniformBlockIndex(Me,Z.name),Ee.set(Z,Fe))}function Te(Z,Me){let Fe=c.get(Me).get(Z);l.get(Me)!==Fe&&(i.uniformBlockBinding(Me,Fe,Z.__bindingPointIndex),l.set(Me,Fe))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ie=null,se={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,T=null,y=null,v=null,R=null,C=null,D=new Ge(0,0,0),U=0,M=!1,_=null,I=null,L=null,G=null,W=null,Pe.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:w,bindFramebuffer:P,drawBuffers:z,useProgram:K,setBlending:de,setMaterial:fe,setFlipSided:O,setCullFace:q,setLineWidth:ce,setPolygonOffset:H,setScissorTest:te,activeTexture:he,bindTexture:pe,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:$,texImage2D:be,texImage3D:me,updateUBOMapping:Oe,uniformBlockBinding:Te,texStorage2D:_e,texStorage3D:De,texSubImage2D:le,texSubImage3D:ue,compressedTexSubImage2D:ne,compressedTexSubImage3D:Re,scissor:Ae,viewport:Ve,reset:qe}}function g1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return f?new OffscreenCanvas(A,b):Vr("canvas")}function x(A,b,$){let le=1,ue=pe(A);if((ue.width>$||ue.height>$)&&(le=$/Math.max(ue.width,ue.height)),le<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ne=Math.floor(le*ue.width),Re=Math.floor(le*ue.height);u===void 0&&(u=g(ne,Re));let _e=b?g(ne,Re):u;return _e.width=ne,_e.height=Re,_e.getContext("2d").drawImage(A,0,0,ne,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ne+"x"+Re+")."),_e}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,b,$,le,ue=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ne=b;if(b===i.RED&&($===i.FLOAT&&(ne=i.R32F),$===i.HALF_FLOAT&&(ne=i.R16F),$===i.UNSIGNED_BYTE&&(ne=i.R8)),b===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.R8UI),$===i.UNSIGNED_SHORT&&(ne=i.R16UI),$===i.UNSIGNED_INT&&(ne=i.R32UI),$===i.BYTE&&(ne=i.R8I),$===i.SHORT&&(ne=i.R16I),$===i.INT&&(ne=i.R32I)),b===i.RG&&($===i.FLOAT&&(ne=i.RG32F),$===i.HALF_FLOAT&&(ne=i.RG16F),$===i.UNSIGNED_BYTE&&(ne=i.RG8)),b===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.RG8UI),$===i.UNSIGNED_SHORT&&(ne=i.RG16UI),$===i.UNSIGNED_INT&&(ne=i.RG32UI),$===i.BYTE&&(ne=i.RG8I),$===i.SHORT&&(ne=i.RG16I),$===i.INT&&(ne=i.RG32I)),b===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),$===i.UNSIGNED_INT&&(ne=i.RGB32UI),$===i.BYTE&&(ne=i.RGB8I),$===i.SHORT&&(ne=i.RGB16I),$===i.INT&&(ne=i.RGB32I)),b===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),$===i.UNSIGNED_INT&&(ne=i.RGBA32UI),$===i.BYTE&&(ne=i.RGBA8I),$===i.SHORT&&(ne=i.RGBA16I),$===i.INT&&(ne=i.RGBA32I)),b===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),b===i.RGBA){let Re=ue?kr:st.getTransfer(le);$===i.FLOAT&&(ne=i.RGBA32F),$===i.HALF_FLOAT&&(ne=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ne=Re===dt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(A,b){let $;return A?b===null||b===Ji||b===ur?$=i.DEPTH24_STENCIL8:b===Zn?$=i.DEPTH32F_STENCIL8:b===hr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ji||b===ur?$=i.DEPTH_COMPONENT24:b===Zn?$=i.DEPTH_COMPONENT32F:b===hr&&($=i.DEPTH_COMPONENT16),$}function R(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==gn&&A.minFilter!==an?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function C(A){let b=A.target;b.removeEventListener("dispose",C),U(b),b.isVideoTexture&&h.delete(b)}function D(A){let b=A.target;b.removeEventListener("dispose",D),_(b)}function U(A){let b=n.get(A);if(b.__webglInit===void 0)return;let $=A.source,le=d.get($);if(le){let ue=le[b.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&M(A),Object.keys(le).length===0&&d.delete($)}n.remove(A)}function M(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let $=A.source,le=d.get($);delete le[b.__cacheKey],o.memory.textures--}function _(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(b.__webglFramebuffer[le]))for(let ue=0;ue<b.__webglFramebuffer[le].length;ue++)i.deleteFramebuffer(b.__webglFramebuffer[le][ue]);else i.deleteFramebuffer(b.__webglFramebuffer[le]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[le])}else{if(Array.isArray(b.__webglFramebuffer))for(let le=0;le<b.__webglFramebuffer.length;le++)i.deleteFramebuffer(b.__webglFramebuffer[le]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let le=0;le<b.__webglColorRenderbuffer.length;le++)b.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[le]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let $=A.textures;for(let le=0,ue=$.length;le<ue;le++){let ne=n.get($[le]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove($[le])}n.remove(A)}let I=0;function L(){I=0}function G(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function W(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function J(A,b){let $=n.get(A);if(A.isVideoTexture&&te(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&$.__version!==A.version){let le=A.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F($,A,b);return}}else A.isExternalTexture&&($.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+b)}function N(A,b){let $=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&$.__version!==A.version){F($,A,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+b)}function Q(A,b){let $=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&$.__version!==A.version){F($,A,b);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+b)}function X(A,b){let $=n.get(A);if(A.version>0&&$.__version!==A.version){k($,A,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+b)}let ie={[Vi]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},se={[gn]:i.NEAREST,[sd]:i.NEAREST_MIPMAP_NEAREST,[lo]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},re={[ld]:i.NEVER,[pd]:i.ALWAYS,[cd]:i.LESS,[Qc]:i.LEQUAL,[hd]:i.EQUAL,[fd]:i.GEQUAL,[ud]:i.GREATER,[dd]:i.NOTEQUAL};function we(A,b){if(b.type===Zn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===an||b.magFilter===Ba||b.magFilter===lo||b.magFilter===Bn||b.minFilter===an||b.minFilter===Ba||b.minFilter===lo||b.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ie[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ie[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ie[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,se[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,se[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,re[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===gn||b.minFilter!==lo&&b.minFilter!==Bn||b.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Pe(A,b){let $=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",C));let le=b.source,ue=d.get(le);ue===void 0&&(ue={},d.set(le,ue));let ne=W(b);if(ne!==A.__cacheKey){ue[ne]===void 0&&(ue[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ue[ne].usedTimes++;let Re=ue[A.__cacheKey];Re!==void 0&&(ue[A.__cacheKey].usedTimes--,Re.usedTimes===0&&M(b)),A.__cacheKey=ne,A.__webglTexture=ue[ne].texture}return $}function xe(A,b,$){return Math.floor(Math.floor(A/$)/b)}function Y(A,b,$,le){let ne=A.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,$,le,b.data);else{ne.sort((me,Ae)=>me.start-Ae.start);let Re=0;for(let me=1;me<ne.length;me++){let Ae=ne[Re],Ve=ne[me],Oe=Ae.start+Ae.count,Te=xe(Ve.start,b.width,4),qe=xe(Ae.start,b.width,4);Ve.start<=Oe+1&&Te===qe&&xe(Ve.start+Ve.count-1,b.width,4)===Te?Ae.count=Math.max(Ae.count,Ve.start+Ve.count-Ae.start):(++Re,ne[Re]=Ve)}ne.length=Re+1;let _e=i.getParameter(i.UNPACK_ROW_LENGTH),De=i.getParameter(i.UNPACK_SKIP_PIXELS),be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let me=0,Ae=ne.length;me<Ae;me++){let Ve=ne[me],Oe=Math.floor(Ve.start/4),Te=Math.ceil(Ve.count/4),qe=Oe%b.width,Z=Math.floor(Oe/b.width),Me=Te,Ee=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(i.TEXTURE_2D,0,qe,Z,Me,Ee,$,le,b.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_e),i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function F(A,b,$){let le=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(le=i.TEXTURE_3D);let ue=Pe(A,b),ne=b.source;t.bindTexture(le,A.__webglTexture,i.TEXTURE0+$);let Re=n.get(ne);if(ne.version!==Re.__version||ue===!0){t.activeTexture(i.TEXTURE0+$);let _e=st.getPrimaries(st.workingColorSpace),De=b.colorSpace===Ei?null:st.getPrimaries(b.colorSpace),be=b.colorSpace===Ei||_e===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let me=x(b.image,!1,s.maxTextureSize);me=he(b,me);let Ae=r.convert(b.format,b.colorSpace),Ve=r.convert(b.type),Oe=y(b.internalFormat,Ae,Ve,b.colorSpace,b.isVideoTexture);we(le,b);let Te,qe=b.mipmaps,Z=b.isVideoTexture!==!0,Me=Re.__version===void 0||ue===!0,Ee=ne.dataReady,Fe=R(b,me);if(b.isDepthTexture)Oe=v(b.format===dr,b.type),Me&&(Z?t.texStorage2D(i.TEXTURE_2D,1,Oe,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,Oe,me.width,me.height,0,Ae,Ve,null));else if(b.isDataTexture)if(qe.length>0){Z&&Me&&t.texStorage2D(i.TEXTURE_2D,Fe,Oe,qe[0].width,qe[0].height);for(let ye=0,ge=qe.length;ye<ge;ye++)Te=qe[ye],Z?Ee&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Te.width,Te.height,Ae,Ve,Te.data):t.texImage2D(i.TEXTURE_2D,ye,Oe,Te.width,Te.height,0,Ae,Ve,Te.data);b.generateMipmaps=!1}else Z?(Me&&t.texStorage2D(i.TEXTURE_2D,Fe,Oe,me.width,me.height),Ee&&Y(b,me,Ae,Ve)):t.texImage2D(i.TEXTURE_2D,0,Oe,me.width,me.height,0,Ae,Ve,me.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Z&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Oe,qe[0].width,qe[0].height,me.depth);for(let ye=0,ge=qe.length;ye<ge;ye++)if(Te=qe[ye],b.format!==zn)if(Ae!==null)if(Z){if(Ee)if(b.layerUpdates.size>0){let Be=oh(Te.width,Te.height,b.format,b.type);for(let Ze of b.layerUpdates){let xt=Te.data.subarray(Ze*Be/Te.data.BYTES_PER_ELEMENT,(Ze+1)*Be/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Ze,Te.width,Te.height,1,Ae,xt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Te.width,Te.height,me.depth,Ae,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,Oe,Te.width,Te.height,me.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Te.width,Te.height,me.depth,Ae,Ve,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,Oe,Te.width,Te.height,me.depth,0,Ae,Ve,Te.data)}else{Z&&Me&&t.texStorage2D(i.TEXTURE_2D,Fe,Oe,qe[0].width,qe[0].height);for(let ye=0,ge=qe.length;ye<ge;ye++)Te=qe[ye],b.format!==zn?Ae!==null?Z?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,Te.width,Te.height,Ae,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,Oe,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?Ee&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Te.width,Te.height,Ae,Ve,Te.data):t.texImage2D(i.TEXTURE_2D,ye,Oe,Te.width,Te.height,0,Ae,Ve,Te.data)}else if(b.isDataArrayTexture)if(Z){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Oe,me.width,me.height,me.depth),Ee)if(b.layerUpdates.size>0){let ye=oh(me.width,me.height,b.format,b.type);for(let ge of b.layerUpdates){let Be=me.data.subarray(ge*ye/me.data.BYTES_PER_ELEMENT,(ge+1)*ye/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,me.width,me.height,1,Ae,Ve,Be)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ae,Ve,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,me.width,me.height,me.depth,0,Ae,Ve,me.data);else if(b.isData3DTexture)Z?(Me&&t.texStorage3D(i.TEXTURE_3D,Fe,Oe,me.width,me.height,me.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ae,Ve,me.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,me.width,me.height,me.depth,0,Ae,Ve,me.data);else if(b.isFramebufferTexture){if(Me)if(Z)t.texStorage2D(i.TEXTURE_2D,Fe,Oe,me.width,me.height);else{let ye=me.width,ge=me.height;for(let Be=0;Be<Fe;Be++)t.texImage2D(i.TEXTURE_2D,Be,Oe,ye,ge,0,Ae,Ve,null),ye>>=1,ge>>=1}}else if(qe.length>0){if(Z&&Me){let ye=pe(qe[0]);t.texStorage2D(i.TEXTURE_2D,Fe,Oe,ye.width,ye.height)}for(let ye=0,ge=qe.length;ye<ge;ye++)Te=qe[ye],Z?Ee&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Ae,Ve,Te):t.texImage2D(i.TEXTURE_2D,ye,Oe,Ae,Ve,Te);b.generateMipmaps=!1}else if(Z){if(Me){let ye=pe(me);t.texStorage2D(i.TEXTURE_2D,Fe,Oe,ye.width,ye.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Ve,me)}else t.texImage2D(i.TEXTURE_2D,0,Oe,Ae,Ve,me);m(b)&&p(le),Re.__version=ne.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function k(A,b,$){if(b.image.length!==6)return;let le=Pe(A,b),ue=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+$);let ne=n.get(ue);if(ue.version!==ne.__version||le===!0){t.activeTexture(i.TEXTURE0+$);let Re=st.getPrimaries(st.workingColorSpace),_e=b.colorSpace===Ei?null:st.getPrimaries(b.colorSpace),De=b.colorSpace===Ei||Re===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let be=b.isCompressedTexture||b.image[0].isCompressedTexture,me=b.image[0]&&b.image[0].isDataTexture,Ae=[];for(let ge=0;ge<6;ge++)!be&&!me?Ae[ge]=x(b.image[ge],!0,s.maxCubemapSize):Ae[ge]=me?b.image[ge].image:b.image[ge],Ae[ge]=he(b,Ae[ge]);let Ve=Ae[0],Oe=r.convert(b.format,b.colorSpace),Te=r.convert(b.type),qe=y(b.internalFormat,Oe,Te,b.colorSpace),Z=b.isVideoTexture!==!0,Me=ne.__version===void 0||le===!0,Ee=ue.dataReady,Fe=R(b,Ve);we(i.TEXTURE_CUBE_MAP,b);let ye;if(be){Z&&Me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,qe,Ve.width,Ve.height);for(let ge=0;ge<6;ge++){ye=Ae[ge].mipmaps;for(let Be=0;Be<ye.length;Be++){let Ze=ye[Be];b.format!==zn?Oe!==null?Z?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,0,0,Ze.width,Ze.height,Oe,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,qe,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,0,0,Ze.width,Ze.height,Oe,Te,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,qe,Ze.width,Ze.height,0,Oe,Te,Ze.data)}}}else{if(ye=b.mipmaps,Z&&Me){ye.length>0&&Fe++;let ge=pe(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,qe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(me){Z?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ae[ge].width,Ae[ge].height,Oe,Te,Ae[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,qe,Ae[ge].width,Ae[ge].height,0,Oe,Te,Ae[ge].data);for(let Be=0;Be<ye.length;Be++){let xt=ye[Be].image[ge].image;Z?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,0,0,xt.width,xt.height,Oe,Te,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,qe,xt.width,xt.height,0,Oe,Te,xt.data)}}else{Z?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Oe,Te,Ae[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,qe,Oe,Te,Ae[ge]);for(let Be=0;Be<ye.length;Be++){let Ze=ye[Be];Z?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,0,0,Oe,Te,Ze.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,qe,Oe,Te,Ze.image[ge])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),ne.__version=ue.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function w(A,b,$,le,ue,ne){let Re=r.convert($.format,$.colorSpace),_e=r.convert($.type),De=y($.internalFormat,Re,_e,$.colorSpace),be=n.get(b),me=n.get($);if(me.__renderTarget=b,!be.__hasExternalTextures){let Ae=Math.max(1,b.width>>ne),Ve=Math.max(1,b.height>>ne);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ne,De,Ae,Ve,b.depth,0,Re,_e,null):t.texImage2D(ue,ne,De,Ae,Ve,0,Re,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),H(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,ue,me.__webglTexture,0,ce(b)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,ue,me.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function P(A,b,$){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let le=b.depthTexture,ue=le&&le.isDepthTexture?le.type:null,ne=v(b.stencilBuffer,ue),Re=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=ce(b);H(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,ne,b.width,b.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,ne,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ne,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,A)}else{let le=b.textures;for(let ue=0;ue<le.length;ue++){let ne=le[ue],Re=r.convert(ne.format,ne.colorSpace),_e=r.convert(ne.type),De=y(ne.internalFormat,Re,_e,ne.colorSpace),be=ce(b);$&&H(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,De,b.width,b.height):H(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,De,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,De,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function z(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(b.depthTexture);le.__renderTarget=b,(!le.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),J(b.depthTexture,0);let ue=le.__webglTexture,ne=ce(b);if(b.depthTexture.format===ir)H(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(b.depthTexture.format===dr)H(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function K(A){let b=n.get(A),$=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let le=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),le){let ue=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,le.removeEventListener("dispose",ue)};le.addEventListener("dispose",ue),b.__depthDisposeCallback=ue}b.__boundDepthTexture=le}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let le=A.texture.mipmaps;le&&le.length>0?z(b.__webglFramebuffer[0],A):z(b.__webglFramebuffer,A)}else if($){b.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[le]),b.__webglDepthbuffer[le]===void 0)b.__webglDepthbuffer[le]=i.createRenderbuffer(),P(b.__webglDepthbuffer[le],A,!1);else{let ue=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=b.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ne)}}else{let le=A.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),P(b.__webglDepthbuffer,A,!1);else{let ue=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function V(A,b,$){let le=n.get(A);b!==void 0&&w(le.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&K(A)}function S(A){let b=A.texture,$=n.get(A),le=n.get(b);A.addEventListener("dispose",D);let ue=A.textures,ne=A.isWebGLCubeRenderTarget===!0,Re=ue.length>1;if(Re||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=b.version,o.memory.textures++),ne){$.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(b.mipmaps&&b.mipmaps.length>0){$.__webglFramebuffer[_e]=[];for(let De=0;De<b.mipmaps.length;De++)$.__webglFramebuffer[_e][De]=i.createFramebuffer()}else $.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){$.__webglFramebuffer=[];for(let _e=0;_e<b.mipmaps.length;_e++)$.__webglFramebuffer[_e]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Re)for(let _e=0,De=ue.length;_e<De;_e++){let be=n.get(ue[_e]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&H(A)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let _e=0;_e<ue.length;_e++){let De=ue[_e];$.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[_e]);let be=r.convert(De.format,De.colorSpace),me=r.convert(De.type),Ae=y(De.internalFormat,be,me,De.colorSpace,A.isXRRenderTarget===!0),Ve=ce(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Ae,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,$.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),P($.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),we(i.TEXTURE_CUBE_MAP,b);for(let _e=0;_e<6;_e++)if(b.mipmaps&&b.mipmaps.length>0)for(let De=0;De<b.mipmaps.length;De++)w($.__webglFramebuffer[_e][De],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,De);else w($.__webglFramebuffer[_e],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let _e=0,De=ue.length;_e<De;_e++){let be=ue[_e],me=n.get(be),Ae=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Ae=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,me.__webglTexture),we(Ae,be),w($.__webglFramebuffer,A,be,i.COLOR_ATTACHMENT0+_e,Ae,0),m(be)&&p(Ae)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_e=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,le.__webglTexture),we(_e,b),b.mipmaps&&b.mipmaps.length>0)for(let De=0;De<b.mipmaps.length;De++)w($.__webglFramebuffer[De],A,b,i.COLOR_ATTACHMENT0,_e,De);else w($.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,_e,0);m(b)&&p(_e),t.unbindTexture()}A.depthBuffer&&K(A)}function de(A){let b=A.textures;for(let $=0,le=b.length;$<le;$++){let ue=b[$];if(m(ue)){let ne=T(A),Re=n.get(ue).__webglTexture;t.bindTexture(ne,Re),p(ne),t.unbindTexture()}}}let fe=[],O=[];function q(A){if(A.samples>0){if(H(A)===!1){let b=A.textures,$=A.width,le=A.height,ue=i.COLOR_BUFFER_BIT,ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(A),_e=b.length>1;if(_e)for(let be=0;be<b.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let De=A.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let be=0;be<b.length;be++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);let me=n.get(b[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,$,le,0,0,$,le,ue,i.NEAREST),l===!0&&(fe.length=0,O.length=0,fe.push(i.COLOR_ATTACHMENT0+be),A.depthBuffer&&A.resolveDepthBuffer===!1&&(fe.push(ne),O.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let be=0;be<b.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);let me=n.get(b[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ce(A){return Math.min(s.maxSamples,A.samples)}function H(A){let b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function te(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function he(A,b){let $=A.colorSpace,le=A.format,ue=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||$!==fs&&$!==Ei&&(st.getTransfer($)===dt?(le!==zn||ue!==un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),b}function pe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=L,this.setTexture2D=J,this.setTexture2DArray=N,this.setTexture3D=Q,this.setTextureCube=X,this.rebindTextures=V,this.setupRenderTarget=S,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=w,this.useMultisampledRTT=H}function x1(i,e){function t(n,s=Ei){let r,o=st.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xc)return i.BYTE;if(n===qc)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===Jc)return i.ALPHA;if(n===$c)return i.RGB;if(n===zn)return i.RGBA;if(n===ir)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===Ga)return i.RED;if(n===Wa)return i.RED_INTEGER;if(n===Kc)return i.RG;if(n===Xa)return i.RG_INTEGER;if(n===qa)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===Ja||n===$a)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===ja||n===Qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ka||n===ja)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pl||n===ml||n===gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pl)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===vl||n===_l||n===yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var v1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_1=`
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

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new jr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cn({vertexShader:v1,fragmentShader:_1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new It(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new _h,p={},T=t.getContextAttributes(),y=null,v=null,R=[],C=[],D=new Le,U=null,M=new Rt;M.viewport=new ot;let _=new Rt;_.viewport=new ot;let I=[M,_],L=new Ca,G=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let k=R[F];return k===void 0&&(k=new or,R[F]=k),k.getTargetRaySpace()},this.getControllerGrip=function(F){let k=R[F];return k===void 0&&(k=new or,R[F]=k),k.getGripSpace()},this.getHand=function(F){let k=R[F];return k===void 0&&(k=new or,R[F]=k),k.getHandSpace()};function J(F){let k=C.indexOf(F.inputSource);if(k===-1)return;let w=R[k];w!==void 0&&(w.update(F.inputSource,F.frame,c||o),w.dispatchEvent({type:F.type,data:F.inputSource}))}function N(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Q);for(let F=0;F<R.length;F++){let k=C[F];k!==null&&(C[F]=null,R[F].disconnect(k))}G=null,W=null,m.reset();for(let F in p)delete p[F];e.setRenderTarget(y),f=null,d=null,u=null,s=null,v=null,Y.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Q),T.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(D),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let w=null,P=null,z=null;T.depth&&(z=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,w=T.stencil?dr:ir,P=T.stencil?ur:Ji);let K={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(K),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new xn(d.textureWidth,d.textureHeight,{format:zn,type:un,depthTexture:new xs(d.textureWidth,d.textureHeight,P,void 0,void 0,void 0,void 0,void 0,void 0,w),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let w={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,w),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new xn(f.framebufferWidth,f.framebufferHeight,{format:zn,type:un,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(F){for(let k=0;k<F.removed.length;k++){let w=F.removed[k],P=C.indexOf(w);P>=0&&(C[P]=null,R[P].disconnect(w))}for(let k=0;k<F.added.length;k++){let w=F.added[k],P=C.indexOf(w);if(P===-1){for(let K=0;K<R.length;K++)if(K>=C.length){C.push(w),P=K;break}else if(C[K]===null){C[K]=w,P=K;break}if(P===-1)break}let z=R[P];z&&z.connect(w)}}let X=new B,ie=new B;function se(F,k,w){X.setFromMatrixPosition(k.matrixWorld),ie.setFromMatrixPosition(w.matrixWorld);let P=X.distanceTo(ie),z=k.projectionMatrix.elements,K=w.projectionMatrix.elements,V=z[14]/(z[10]-1),S=z[14]/(z[10]+1),de=(z[9]+1)/z[5],fe=(z[9]-1)/z[5],O=(z[8]-1)/z[0],q=(K[8]+1)/K[0],ce=V*O,H=V*q,te=P/(-O+q),he=te*-O;if(k.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(he),F.translateZ(te),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),z[10]===-1)F.projectionMatrix.copy(k.projectionMatrix),F.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let pe=V+te,A=S+te,b=ce-he,$=H+(P-he),le=de*S/A*pe,ue=fe*S/A*pe;F.projectionMatrix.makePerspective(b,$,le,ue,pe,A),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function re(F,k){k===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(k.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let k=F.near,w=F.far;m.texture!==null&&(m.depthNear>0&&(k=m.depthNear),m.depthFar>0&&(w=m.depthFar)),L.near=_.near=M.near=k,L.far=_.far=M.far=w,(G!==L.near||W!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),G=L.near,W=L.far),L.layers.mask=F.layers.mask|6,M.layers.mask=L.layers.mask&3,_.layers.mask=L.layers.mask&5;let P=F.parent,z=L.cameras;re(L,P);for(let K=0;K<z.length;K++)re(z[K],P);z.length===2?se(L,M,_):L.projectionMatrix.copy(M.projectionMatrix),we(F,L,P)};function we(F,k,w){w===null?F.matrix.copy(k.matrixWorld):(F.matrix.copy(w.matrixWorld),F.matrix.invert(),F.matrix.multiply(k.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(k.projectionMatrix),F.projectionMatrixInverse.copy(k.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=zr*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(F){l=F,d!==null&&(d.fixedFoveation=F),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=F)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(F){return p[F]};let Pe=null;function xe(F,k){if(h=k.getViewerPose(c||o),g=k,h!==null){let w=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let P=!1;w.length!==L.cameras.length&&(L.cameras.length=0,P=!0);for(let S=0;S<w.length;S++){let de=w[S],fe=null;if(f!==null)fe=f.getViewport(de);else{let q=u.getViewSubImage(d,de);fe=q.viewport,S===0&&(e.setRenderTargetTextures(v,q.colorTexture,q.depthStencilTexture),e.setRenderTarget(v))}let O=I[S];O===void 0&&(O=new Rt,O.layers.enable(S),O.viewport=new ot,I[S]=O),O.matrix.fromArray(de.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(de.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(fe.x,fe.y,fe.width,fe.height),S===0&&(L.matrix.copy(O.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),P===!0&&L.cameras.push(O)}let z=s.enabledFeatures;if(z&&z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let S=u.getDepthInformation(w[0]);S&&S.isValid&&S.texture&&m.init(S,s.renderState)}if(z&&z.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let S=0;S<w.length;S++){let de=w[S].camera;if(de){let fe=p[de];fe||(fe=new jr,p[de]=fe);let O=u.getCameraImage(de);fe.sourceTexture=O}}}}for(let w=0;w<R.length;w++){let P=C[w],z=R[w];P!==null&&z!==void 0&&z.update(P,k,c||o)}Pe&&Pe(F,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),g=null}let Y=new Gd;Y.setAnimationLoop(xe),this.setAnimationLoop=function(F){Pe=F},this.dispose=function(){}}},As=new Xn,y1=new tt;function b1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,nh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,T,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=e.get(p),y=T.envMap,v=T.envMapRotation;y&&(m.envMap.value=y,As.copy(v),As.x*=-1,As.y*=-1,As.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),m.envMapRotation.value.setFromMatrix4(y1.makeRotationFromEuler(As)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let T=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function M1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,y){let v=y.program;n.uniformBlockBinding(T,v)}function c(T,y){let v=s[T.id];v===void 0&&(g(T),v=h(T),s[T.id]=v,T.addEventListener("dispose",m));let R=y.program;n.updateUBOMapping(T,R);let C=e.render.frame;r[T.id]!==C&&(d(T),r[T.id]=C)}function h(T){let y=u();T.__bindingPointIndex=y;let v=i.createBuffer(),R=T.__size,C=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let y=s[T.id],v=T.uniforms,R=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,D=v.length;C<D;C++){let U=Array.isArray(v[C])?v[C]:[v[C]];for(let M=0,_=U.length;M<_;M++){let I=U[M];if(f(I,C,M,R)===!0){let L=I.__offset,G=Array.isArray(I.value)?I.value:[I.value],W=0;for(let J=0;J<G.length;J++){let N=G[J],Q=x(N);typeof N=="number"||typeof N=="boolean"?(I.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,L+W,I.__data)):N.isMatrix3?(I.__data[0]=N.elements[0],I.__data[1]=N.elements[1],I.__data[2]=N.elements[2],I.__data[3]=0,I.__data[4]=N.elements[3],I.__data[5]=N.elements[4],I.__data[6]=N.elements[5],I.__data[7]=0,I.__data[8]=N.elements[6],I.__data[9]=N.elements[7],I.__data[10]=N.elements[8],I.__data[11]=0):(N.toArray(I.__data,W),W+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,y,v,R){let C=T.value,D=y+"_"+v;if(R[D]===void 0)return typeof C=="number"||typeof C=="boolean"?R[D]=C:R[D]=C.clone(),!0;{let U=R[D];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return R[D]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function g(T){let y=T.uniforms,v=0,R=16;for(let D=0,U=y.length;D<U;D++){let M=Array.isArray(y[D])?y[D]:[y[D]];for(let _=0,I=M.length;_<I;_++){let L=M[_],G=Array.isArray(L.value)?L.value:[L.value];for(let W=0,J=G.length;W<J;W++){let N=G[W],Q=x(N),X=v%R,ie=X%Q.boundary,se=X+ie;v+=ie,se!==0&&R-se<Q.storage&&(v+=R-se),L.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=Q.storage}}}let C=v%R;return C>0&&(v+=R-C),T.__size=v,T.__cache={},this}function x(T){let y={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(y.boundary=4,y.storage=4):T.isVector2?(y.boundary=8,y.storage=8):T.isVector3||T.isColor?(y.boundary=16,y.storage=12):T.isVector4?(y.boundary=16,y.storage=16):T.isMatrix3?(y.boundary=48,y.storage=48):T.isMatrix4?(y.boundary=64,y.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),y}function m(T){let y=T.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var El=class{constructor(e={}){let{canvas:t=md(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,T=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,R=!1;this._outputColorSpace=Ct;let C=0,D=0,U=null,M=-1,_=null,I=new ot,L=new ot,G=null,W=new Ge(0),J=0,N=t.width,Q=t.height,X=1,ie=null,se=null,re=new ot(0,0,N,Q),we=new ot(0,0,N,Q),Pe=!1,xe=new Gi,Y=!1,F=!1,k=new tt,w=new B,P=new ot,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function V(){return U===null?X:1}let S=n;function de(E,j){return t.getContext(E,j)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),S===null){let j="webgl2";if(S=de(j,E),S===null)throw de(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let fe,O,q,ce,H,te,he,pe,A,b,$,le,ue,ne,Re,_e,De,be,me,Ae,Ve,Oe,Te,qe;function Z(){fe=new zg(S),fe.init(),Oe=new x1(S,fe),O=new Dg(S,fe,e,Oe),q=new m1(S,fe),O.reversedDepthBuffer&&d&&q.buffers.depth.setReversed(!0),ce=new Gg(S),H=new n1,te=new g1(S,fe,q,H,O,Oe,ce),he=new Ng(v),pe=new Bg(v),A=new Jp(S),Te=new Pg(S,A),b=new Vg(S,A,ce,Te),$=new Xg(S,b,A,ce),me=new Wg(S,O,te),_e=new Ug(H),le=new t1(v,he,pe,fe,O,Te,_e),ue=new b1(v,H),ne=new s1,Re=new h1(fe),be=new Ig(v,he,pe,q,$,f,l),De=new f1(v,$,O),qe=new M1(S,ce,O,q),Ae=new Lg(S,fe,ce),Ve=new Hg(S,fe,ce),ce.programs=le.programs,v.capabilities=O,v.extensions=fe,v.properties=H,v.renderLists=ne,v.shadowMap=De,v.state=q,v.info=ce}Z();let Me=new yh(v,S);this.xr=Me,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let E=fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(N,Q,!1))},this.getSize=function(E){return E.set(N,Q)},this.setSize=function(E,j,oe=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=E,Q=j,t.width=Math.floor(E*X),t.height=Math.floor(j*X),oe===!0&&(t.style.width=E+"px",t.style.height=j+"px"),this.setViewport(0,0,E,j)},this.getDrawingBufferSize=function(E){return E.set(N*X,Q*X).floor()},this.setDrawingBufferSize=function(E,j,oe){N=E,Q=j,X=oe,t.width=Math.floor(E*oe),t.height=Math.floor(j*oe),this.setViewport(0,0,E,j)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(re)},this.setViewport=function(E,j,oe,ae){E.isVector4?re.set(E.x,E.y,E.z,E.w):re.set(E,j,oe,ae),q.viewport(I.copy(re).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(we)},this.setScissor=function(E,j,oe,ae){E.isVector4?we.set(E.x,E.y,E.z,E.w):we.set(E,j,oe,ae),q.scissor(L.copy(we).multiplyScalar(X).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(E){q.setScissorTest(Pe=E)},this.setOpaqueSort=function(E){ie=E},this.setTransparentSort=function(E){se=E},this.getClearColor=function(E){return E.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(E=!0,j=!0,oe=!0){let ae=0;if(E){let ee=!1;if(U!==null){let Se=U.texture.format;ee=Se===qa||Se===Xa||Se===Wa}if(ee){let Se=U.texture.type,Ie=Se===un||Se===Ji||Se===hr||Se===ur||Se===Va||Se===Ha,ke=be.getClearColor(),Ue=be.getClearAlpha(),We=ke.r,Xe=ke.g,ze=ke.b;Ie?(g[0]=We,g[1]=Xe,g[2]=ze,g[3]=Ue,S.clearBufferuiv(S.COLOR,0,g)):(x[0]=We,x[1]=Xe,x[2]=ze,x[3]=Ue,S.clearBufferiv(S.COLOR,0,x))}else ae|=S.COLOR_BUFFER_BIT}j&&(ae|=S.DEPTH_BUFFER_BIT),oe&&(ae|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),be.dispose(),ne.dispose(),Re.dispose(),H.dispose(),he.dispose(),pe.dispose(),$.dispose(),Te.dispose(),qe.dispose(),le.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Kn),Me.removeEventListener("sessionend",Kh),ss.stop()};function Ee(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=ce.autoReset,j=De.enabled,oe=De.autoUpdate,ae=De.needsUpdate,ee=De.type;Z(),ce.autoReset=E,De.enabled=j,De.autoUpdate=oe,De.needsUpdate=ae,De.type=ee}function ye(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ge(E){let j=E.target;j.removeEventListener("dispose",ge),Be(j)}function Be(E){Ze(E),H.remove(E)}function Ze(E){let j=H.get(E).programs;j!==void 0&&(j.forEach(function(oe){le.releaseProgram(oe)}),E.isShaderMaterial&&le.releaseShaderCache(E))}this.renderBufferDirect=function(E,j,oe,ae,ee,Se){j===null&&(j=z);let Ie=ee.isMesh&&ee.matrixWorld.determinant()<0,ke=tp(E,j,oe,ae,ee);q.setMaterial(ae,Ie);let Ue=oe.index,We=1;if(ae.wireframe===!0){if(Ue=b.getWireframeAttribute(oe),Ue===void 0)return;We=2}let Xe=oe.drawRange,ze=oe.attributes.position,Qe=Xe.start*We,pt=(Xe.start+Xe.count)*We;Se!==null&&(Qe=Math.max(Qe,Se.start*We),pt=Math.min(pt,(Se.start+Se.count)*We)),Ue!==null?(Qe=Math.max(Qe,0),pt=Math.min(pt,Ue.count)):ze!=null&&(Qe=Math.max(Qe,0),pt=Math.min(pt,ze.count));let Pt=pt-Qe;if(Pt<0||Pt===1/0)return;Te.setup(ee,ae,ke,oe,Ue);let bt,gt=Ae;if(Ue!==null&&(bt=A.get(Ue),gt=Ve,gt.setIndex(bt)),ee.isMesh)ae.wireframe===!0?(q.setLineWidth(ae.wireframeLinewidth*V()),gt.setMode(S.LINES)):gt.setMode(S.TRIANGLES);else if(ee.isLine){let He=ae.linewidth;He===void 0&&(He=1),q.setLineWidth(He*V()),ee.isLineSegments?gt.setMode(S.LINES):ee.isLineLoop?gt.setMode(S.LINE_LOOP):gt.setMode(S.LINE_STRIP)}else ee.isPoints?gt.setMode(S.POINTS):ee.isSprite&&gt.setMode(S.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))gt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let He=ee._multiDrawStarts,Et=ee._multiDrawCounts,rt=ee._multiDrawCount,Sn=Ue?A.get(Ue).bytesPerElement:1,ks=H.get(ae).currentProgram.getUniforms();for(let wn=0;wn<rt;wn++)ks.setValue(S,"_gl_DrawID",wn),gt.render(He[wn]/Sn,Et[wn])}else if(ee.isInstancedMesh)gt.renderInstances(Qe,Pt,ee.count);else if(oe.isInstancedBufferGeometry){let He=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Et=Math.min(oe.instanceCount,He);gt.renderInstances(Qe,Pt,Et)}else gt.render(Qe,Pt)};function xt(E,j,oe){E.transparent===!0&&E.side===qt&&E.forceSinglePass===!1?(E.side=hn,E.needsUpdate=!0,Eo(E,j,oe),E.side=xi,E.needsUpdate=!0,Eo(E,j,oe),E.side=qt):Eo(E,j,oe)}this.compile=function(E,j,oe=null){oe===null&&(oe=E),p=Re.get(oe),p.init(j),y.push(p),oe.traverseVisible(function(ee){ee.isLight&&ee.layers.test(j.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),E!==oe&&E.traverseVisible(function(ee){ee.isLight&&ee.layers.test(j.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),p.setupLights();let ae=new Set;return E.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Se=ee.material;if(Se)if(Array.isArray(Se))for(let Ie=0;Ie<Se.length;Ie++){let ke=Se[Ie];xt(ke,oe,ee),ae.add(ke)}else xt(Se,oe,ee),ae.add(Se)}),p=y.pop(),ae},this.compileAsync=function(E,j,oe=null){let ae=this.compile(E,j,oe);return new Promise(ee=>{function Se(){if(ae.forEach(function(Ie){H.get(Ie).currentProgram.isReady()&&ae.delete(Ie)}),ae.size===0){ee(E);return}setTimeout(Se,10)}fe.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let ht=null;function ci(E){ht&&ht(E)}function Kn(){ss.stop()}function Kh(){ss.start()}let ss=new Gd;ss.setAnimationLoop(ci),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(E){ht=E,Me.setAnimationLoop(E),E===null?ss.stop():ss.start()},Me.addEventListener("sessionstart",Kn),Me.addEventListener("sessionend",Kh),this.render=function(E,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(j),j=Me.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,j,U),p=Re.get(E,y.length),p.init(j),y.push(p),k.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),xe.setFromProjectionMatrix(k,Wn,j.reversedDepth),F=this.localClippingEnabled,Y=_e.init(this.clippingPlanes,F),m=ne.get(E,T.length),m.init(),T.push(m),Me.enabled===!0&&Me.isPresenting===!0){let Se=v.xr.getDepthSensingMesh();Se!==null&&Ql(Se,j,-1/0,v.sortObjects)}Ql(E,j,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ie,se),K=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,K&&be.addToRenderList(m,E),this.info.render.frame++,Y===!0&&_e.beginShadows();let oe=p.state.shadowsArray;De.render(oe,E,j),Y===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=m.opaque,ee=m.transmissive;if(p.setupLights(),j.isArrayCamera){let Se=j.cameras;if(ee.length>0)for(let Ie=0,ke=Se.length;Ie<ke;Ie++){let Ue=Se[Ie];Qh(ae,ee,E,Ue)}K&&be.render(E);for(let Ie=0,ke=Se.length;Ie<ke;Ie++){let Ue=Se[Ie];jh(m,E,Ue,Ue.viewport)}}else ee.length>0&&Qh(ae,ee,E,j),K&&be.render(E),jh(m,E,j);U!==null&&D===0&&(te.updateMultisampleRenderTarget(U),te.updateRenderTargetMipmap(U)),E.isScene===!0&&E.onAfterRender(v,E,j),Te.resetDefaultState(),M=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],Y===!0&&_e.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Ql(E,j,oe,ae){if(E.visible===!1)return;if(E.layers.test(j.layers)){if(E.isGroup)oe=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(j);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||xe.intersectsSprite(E)){ae&&P.setFromMatrixPosition(E.matrixWorld).applyMatrix4(k);let Ie=$.update(E),ke=E.material;ke.visible&&m.push(E,Ie,ke,oe,P.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||xe.intersectsObject(E))){let Ie=$.update(E),ke=E.material;if(ae&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),P.copy(E.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),P.copy(Ie.boundingSphere.center)),P.applyMatrix4(E.matrixWorld).applyMatrix4(k)),Array.isArray(ke)){let Ue=Ie.groups;for(let We=0,Xe=Ue.length;We<Xe;We++){let ze=Ue[We],Qe=ke[ze.materialIndex];Qe&&Qe.visible&&m.push(E,Ie,Qe,oe,P.z,ze)}}else ke.visible&&m.push(E,Ie,ke,oe,P.z,null)}}let Se=E.children;for(let Ie=0,ke=Se.length;Ie<ke;Ie++)Ql(Se[Ie],j,oe,ae)}function jh(E,j,oe,ae){let ee=E.opaque,Se=E.transmissive,Ie=E.transparent;p.setupLightsView(oe),Y===!0&&_e.setGlobalState(v.clippingPlanes,oe),ae&&q.viewport(I.copy(ae)),ee.length>0&&To(ee,j,oe),Se.length>0&&To(Se,j,oe),Ie.length>0&&To(Ie,j,oe),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Qh(E,j,oe,ae){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ae.id]===void 0&&(p.state.transmissionRenderTarget[ae.id]=new xn(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?ii:un,minFilter:Bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let Se=p.state.transmissionRenderTarget[ae.id],Ie=ae.viewport||I;Se.setSize(Ie.z*v.transmissionResolutionScale,Ie.w*v.transmissionResolutionScale);let ke=v.getRenderTarget(),Ue=v.getActiveCubeFace(),We=v.getActiveMipmapLevel();v.setRenderTarget(Se),v.getClearColor(W),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),K&&be.render(oe);let Xe=v.toneMapping;v.toneMapping=Ti;let ze=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),p.setupLightsView(ae),Y===!0&&_e.setGlobalState(v.clippingPlanes,ae),To(E,oe,ae),te.updateMultisampleRenderTarget(Se),te.updateRenderTargetMipmap(Se),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let pt=0,Pt=j.length;pt<Pt;pt++){let bt=j[pt],gt=bt.object,He=bt.geometry,Et=bt.material,rt=bt.group;if(Et.side===qt&&gt.layers.test(ae.layers)){let Sn=Et.side;Et.side=hn,Et.needsUpdate=!0,eu(gt,oe,ae,He,Et,rt),Et.side=Sn,Et.needsUpdate=!0,Qe=!0}}Qe===!0&&(te.updateMultisampleRenderTarget(Se),te.updateRenderTargetMipmap(Se))}v.setRenderTarget(ke,Ue,We),v.setClearColor(W,J),ze!==void 0&&(ae.viewport=ze),v.toneMapping=Xe}function To(E,j,oe){let ae=j.isScene===!0?j.overrideMaterial:null;for(let ee=0,Se=E.length;ee<Se;ee++){let Ie=E[ee],ke=Ie.object,Ue=Ie.geometry,We=Ie.group,Xe=Ie.material;Xe.allowOverride===!0&&ae!==null&&(Xe=ae),ke.layers.test(oe.layers)&&eu(ke,j,oe,Ue,Xe,We)}}function eu(E,j,oe,ae,ee,Se){E.onBeforeRender(v,j,oe,ae,ee,Se),E.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ee.onBeforeRender(v,j,oe,ae,E,Se),ee.transparent===!0&&ee.side===qt&&ee.forceSinglePass===!1?(ee.side=hn,ee.needsUpdate=!0,v.renderBufferDirect(oe,j,ae,ee,E,Se),ee.side=xi,ee.needsUpdate=!0,v.renderBufferDirect(oe,j,ae,ee,E,Se),ee.side=qt):v.renderBufferDirect(oe,j,ae,ee,E,Se),E.onAfterRender(v,j,oe,ae,ee,Se)}function Eo(E,j,oe){j.isScene!==!0&&(j=z);let ae=H.get(E),ee=p.state.lights,Se=p.state.shadowsArray,Ie=ee.state.version,ke=le.getParameters(E,ee.state,Se,j,oe),Ue=le.getProgramCacheKey(ke),We=ae.programs;ae.environment=E.isMeshStandardMaterial?j.environment:null,ae.fog=j.fog,ae.envMap=(E.isMeshStandardMaterial?pe:he).get(E.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&E.envMap===null?j.environmentRotation:E.envMapRotation,We===void 0&&(E.addEventListener("dispose",ge),We=new Map,ae.programs=We);let Xe=We.get(Ue);if(Xe!==void 0){if(ae.currentProgram===Xe&&ae.lightsStateVersion===Ie)return nu(E,ke),Xe}else ke.uniforms=le.getUniforms(E),E.onBeforeCompile(ke,v),Xe=le.acquireProgram(ke,Ue),We.set(Ue,Xe),ae.uniforms=ke.uniforms;let ze=ae.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ze.clippingPlanes=_e.uniform),nu(E,ke),ae.needsLights=ip(E),ae.lightsStateVersion=Ie,ae.needsLights&&(ze.ambientLightColor.value=ee.state.ambient,ze.lightProbe.value=ee.state.probe,ze.directionalLights.value=ee.state.directional,ze.directionalLightShadows.value=ee.state.directionalShadow,ze.spotLights.value=ee.state.spot,ze.spotLightShadows.value=ee.state.spotShadow,ze.rectAreaLights.value=ee.state.rectArea,ze.ltc_1.value=ee.state.rectAreaLTC1,ze.ltc_2.value=ee.state.rectAreaLTC2,ze.pointLights.value=ee.state.point,ze.pointLightShadows.value=ee.state.pointShadow,ze.hemisphereLights.value=ee.state.hemi,ze.directionalShadowMap.value=ee.state.directionalShadowMap,ze.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,ze.spotShadowMap.value=ee.state.spotShadowMap,ze.spotLightMatrix.value=ee.state.spotLightMatrix,ze.spotLightMap.value=ee.state.spotLightMap,ze.pointShadowMap.value=ee.state.pointShadowMap,ze.pointShadowMatrix.value=ee.state.pointShadowMatrix),ae.currentProgram=Xe,ae.uniformsList=null,Xe}function tu(E){if(E.uniformsList===null){let j=E.currentProgram.getUniforms();E.uniformsList=mr.seqWithValue(j.seq,E.uniforms)}return E.uniformsList}function nu(E,j){let oe=H.get(E);oe.outputColorSpace=j.outputColorSpace,oe.batching=j.batching,oe.batchingColor=j.batchingColor,oe.instancing=j.instancing,oe.instancingColor=j.instancingColor,oe.instancingMorph=j.instancingMorph,oe.skinning=j.skinning,oe.morphTargets=j.morphTargets,oe.morphNormals=j.morphNormals,oe.morphColors=j.morphColors,oe.morphTargetsCount=j.morphTargetsCount,oe.numClippingPlanes=j.numClippingPlanes,oe.numIntersection=j.numClipIntersection,oe.vertexAlphas=j.vertexAlphas,oe.vertexTangents=j.vertexTangents,oe.toneMapping=j.toneMapping}function tp(E,j,oe,ae,ee){j.isScene!==!0&&(j=z),te.resetTextureUnits();let Se=j.fog,Ie=ae.isMeshStandardMaterial?j.environment:null,ke=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:fs,Ue=(ae.isMeshStandardMaterial?pe:he).get(ae.envMap||Ie),We=ae.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Xe=!!oe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),ze=!!oe.morphAttributes.position,Qe=!!oe.morphAttributes.normal,pt=!!oe.morphAttributes.color,Pt=Ti;ae.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Pt=v.toneMapping);let bt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,gt=bt!==void 0?bt.length:0,He=H.get(ae),Et=p.state.lights;if(Y===!0&&(F===!0||E!==_)){let rn=E===_&&ae.id===M;_e.setState(ae,E,rn)}let rt=!1;ae.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Et.state.version||He.outputColorSpace!==ke||ee.isBatchedMesh&&He.batching===!1||!ee.isBatchedMesh&&He.batching===!0||ee.isBatchedMesh&&He.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&He.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&He.instancing===!1||!ee.isInstancedMesh&&He.instancing===!0||ee.isSkinnedMesh&&He.skinning===!1||!ee.isSkinnedMesh&&He.skinning===!0||ee.isInstancedMesh&&He.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&He.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&He.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&He.instancingMorph===!1&&ee.morphTexture!==null||He.envMap!==Ue||ae.fog===!0&&He.fog!==Se||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==_e.numPlanes||He.numIntersection!==_e.numIntersection)||He.vertexAlphas!==We||He.vertexTangents!==Xe||He.morphTargets!==ze||He.morphNormals!==Qe||He.morphColors!==pt||He.toneMapping!==Pt||He.morphTargetsCount!==gt)&&(rt=!0):(rt=!0,He.__version=ae.version);let Sn=He.currentProgram;rt===!0&&(Sn=Eo(ae,j,ee));let ks=!1,wn=!1,wr=!1,At=Sn.getUniforms(),Un=He.uniforms;if(q.useProgram(Sn.program)&&(ks=!0,wn=!0,wr=!0),ae.id!==M&&(M=ae.id,wn=!0),ks||_!==E){q.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),At.setValue(S,"projectionMatrix",E.projectionMatrix),At.setValue(S,"viewMatrix",E.matrixWorldInverse);let mn=At.map.cameraPosition;mn!==void 0&&mn.setValue(S,w.setFromMatrixPosition(E.matrixWorld)),O.logarithmicDepthBuffer&&At.setValue(S,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&At.setValue(S,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,wn=!0,wr=!0)}if(ee.isSkinnedMesh){At.setOptional(S,ee,"bindMatrix"),At.setOptional(S,ee,"bindMatrixInverse");let rn=ee.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),At.setValue(S,"boneTexture",rn.boneTexture,te))}ee.isBatchedMesh&&(At.setOptional(S,ee,"batchingTexture"),At.setValue(S,"batchingTexture",ee._matricesTexture,te),At.setOptional(S,ee,"batchingIdTexture"),At.setValue(S,"batchingIdTexture",ee._indirectTexture,te),At.setOptional(S,ee,"batchingColorTexture"),ee._colorsTexture!==null&&At.setValue(S,"batchingColorTexture",ee._colorsTexture,te));let Nn=oe.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&me.update(ee,oe,Sn),(wn||He.receiveShadow!==ee.receiveShadow)&&(He.receiveShadow=ee.receiveShadow,At.setValue(S,"receiveShadow",ee.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Un.envMap.value=Ue,Un.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&j.environment!==null&&(Un.envMapIntensity.value=j.environmentIntensity),wn&&(At.setValue(S,"toneMappingExposure",v.toneMappingExposure),He.needsLights&&np(Un,wr),Se&&ae.fog===!0&&ue.refreshFogUniforms(Un,Se),ue.refreshMaterialUniforms(Un,ae,X,Q,p.state.transmissionRenderTarget[E.id]),mr.upload(S,tu(He),Un,te)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(mr.upload(S,tu(He),Un,te),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&At.setValue(S,"center",ee.center),At.setValue(S,"modelViewMatrix",ee.modelViewMatrix),At.setValue(S,"normalMatrix",ee.normalMatrix),At.setValue(S,"modelMatrix",ee.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let rn=ae.uniformsGroups;for(let mn=0,ec=rn.length;mn<ec;mn++){let rs=rn[mn];qe.update(rs,Sn),qe.bind(rs,Sn)}}return Sn}function np(E,j){E.ambientLightColor.needsUpdate=j,E.lightProbe.needsUpdate=j,E.directionalLights.needsUpdate=j,E.directionalLightShadows.needsUpdate=j,E.pointLights.needsUpdate=j,E.pointLightShadows.needsUpdate=j,E.spotLights.needsUpdate=j,E.spotLightShadows.needsUpdate=j,E.rectAreaLights.needsUpdate=j,E.hemisphereLights.needsUpdate=j}function ip(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,j,oe){let ae=H.get(E);ae.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),H.get(E.texture).__webglTexture=j,H.get(E.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:oe,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,j){let oe=H.get(E);oe.__webglFramebuffer=j,oe.__useDefaultFramebuffer=j===void 0};let sp=S.createFramebuffer();this.setRenderTarget=function(E,j=0,oe=0){U=E,C=j,D=oe;let ae=!0,ee=null,Se=!1,Ie=!1;if(E){let Ue=H.get(E);if(Ue.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(S.FRAMEBUFFER,null),ae=!1;else if(Ue.__webglFramebuffer===void 0)te.setupRenderTarget(E);else if(Ue.__hasExternalTextures)te.rebindTextures(E,H.get(E.texture).__webglTexture,H.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ze=E.depthTexture;if(Ue.__boundDepthTexture!==ze){if(ze!==null&&H.has(ze)&&(E.width!==ze.image.width||E.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(E)}}let We=E.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ie=!0);let Xe=H.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xe[j])?ee=Xe[j][oe]:ee=Xe[j],Se=!0):E.samples>0&&te.useMultisampledRTT(E)===!1?ee=H.get(E).__webglMultisampledFramebuffer:Array.isArray(Xe)?ee=Xe[oe]:ee=Xe,I.copy(E.viewport),L.copy(E.scissor),G=E.scissorTest}else I.copy(re).multiplyScalar(X).floor(),L.copy(we).multiplyScalar(X).floor(),G=Pe;if(oe!==0&&(ee=sp),q.bindFramebuffer(S.FRAMEBUFFER,ee)&&ae&&q.drawBuffers(E,ee),q.viewport(I),q.scissor(L),q.setScissorTest(G),Se){let Ue=H.get(E.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ue.__webglTexture,oe)}else if(Ie){let Ue=j;for(let We=0;We<E.textures.length;We++){let Xe=H.get(E.textures[We]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+We,Xe.__webglTexture,oe,Ue)}}else if(E!==null&&oe!==0){let Ue=H.get(E.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Ue.__webglTexture,oe)}M=-1},this.readRenderTargetPixels=function(E,j,oe,ae,ee,Se,Ie,ke=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=H.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ue=Ue[Ie]),Ue){q.bindFramebuffer(S.FRAMEBUFFER,Ue);try{let We=E.textures[ke],Xe=We.format,ze=We.type;if(!O.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=E.width-ae&&oe>=0&&oe<=E.height-ee&&(E.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+ke),S.readPixels(j,oe,ae,ee,Oe.convert(Xe),Oe.convert(ze),Se))}finally{let We=U!==null?H.get(U).__webglFramebuffer:null;q.bindFramebuffer(S.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(E,j,oe,ae,ee,Se,Ie,ke=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=H.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ue=Ue[Ie]),Ue)if(j>=0&&j<=E.width-ae&&oe>=0&&oe<=E.height-ee){q.bindFramebuffer(S.FRAMEBUFFER,Ue);let We=E.textures[ke],Xe=We.format,ze=We.type;if(!O.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,Qe),S.bufferData(S.PIXEL_PACK_BUFFER,Se.byteLength,S.STREAM_READ),E.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+ke),S.readPixels(j,oe,ae,ee,Oe.convert(Xe),Oe.convert(ze),0);let pt=U!==null?H.get(U).__webglFramebuffer:null;q.bindFramebuffer(S.FRAMEBUFFER,pt);let Pt=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await gd(S,Pt,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,Qe),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,Se),S.deleteBuffer(Qe),S.deleteSync(Pt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,j=null,oe=0){let ae=Math.pow(2,-oe),ee=Math.floor(E.image.width*ae),Se=Math.floor(E.image.height*ae),Ie=j!==null?j.x:0,ke=j!==null?j.y:0;te.setTexture2D(E,0),S.copyTexSubImage2D(S.TEXTURE_2D,oe,0,0,Ie,ke,ee,Se),q.unbindTexture()};let rp=S.createFramebuffer(),op=S.createFramebuffer();this.copyTextureToTexture=function(E,j,oe=null,ae=null,ee=0,Se=null){Se===null&&(ee!==0?(sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=ee,ee=0):Se=0);let Ie,ke,Ue,We,Xe,ze,Qe,pt,Pt,bt=E.isCompressedTexture?E.mipmaps[Se]:E.image;if(oe!==null)Ie=oe.max.x-oe.min.x,ke=oe.max.y-oe.min.y,Ue=oe.isBox3?oe.max.z-oe.min.z:1,We=oe.min.x,Xe=oe.min.y,ze=oe.isBox3?oe.min.z:0;else{let Nn=Math.pow(2,-ee);Ie=Math.floor(bt.width*Nn),ke=Math.floor(bt.height*Nn),E.isDataArrayTexture?Ue=bt.depth:E.isData3DTexture?Ue=Math.floor(bt.depth*Nn):Ue=1,We=0,Xe=0,ze=0}ae!==null?(Qe=ae.x,pt=ae.y,Pt=ae.z):(Qe=0,pt=0,Pt=0);let gt=Oe.convert(j.format),He=Oe.convert(j.type),Et;j.isData3DTexture?(te.setTexture3D(j,0),Et=S.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(te.setTexture2DArray(j,0),Et=S.TEXTURE_2D_ARRAY):(te.setTexture2D(j,0),Et=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,j.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,j.unpackAlignment);let rt=S.getParameter(S.UNPACK_ROW_LENGTH),Sn=S.getParameter(S.UNPACK_IMAGE_HEIGHT),ks=S.getParameter(S.UNPACK_SKIP_PIXELS),wn=S.getParameter(S.UNPACK_SKIP_ROWS),wr=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,bt.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,bt.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,We),S.pixelStorei(S.UNPACK_SKIP_ROWS,Xe),S.pixelStorei(S.UNPACK_SKIP_IMAGES,ze);let At=E.isDataArrayTexture||E.isData3DTexture,Un=j.isDataArrayTexture||j.isData3DTexture;if(E.isDepthTexture){let Nn=H.get(E),rn=H.get(j),mn=H.get(Nn.__renderTarget),ec=H.get(rn.__renderTarget);q.bindFramebuffer(S.READ_FRAMEBUFFER,mn.__webglFramebuffer),q.bindFramebuffer(S.DRAW_FRAMEBUFFER,ec.__webglFramebuffer);for(let rs=0;rs<Ue;rs++)At&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,H.get(E).__webglTexture,ee,ze+rs),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,H.get(j).__webglTexture,Se,Pt+rs)),S.blitFramebuffer(We,Xe,Ie,ke,Qe,pt,Ie,ke,S.DEPTH_BUFFER_BIT,S.NEAREST);q.bindFramebuffer(S.READ_FRAMEBUFFER,null),q.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(ee!==0||E.isRenderTargetTexture||H.has(E)){let Nn=H.get(E),rn=H.get(j);q.bindFramebuffer(S.READ_FRAMEBUFFER,rp),q.bindFramebuffer(S.DRAW_FRAMEBUFFER,op);for(let mn=0;mn<Ue;mn++)At?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Nn.__webglTexture,ee,ze+mn):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Nn.__webglTexture,ee),Un?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,rn.__webglTexture,Se,Pt+mn):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,rn.__webglTexture,Se),ee!==0?S.blitFramebuffer(We,Xe,Ie,ke,Qe,pt,Ie,ke,S.COLOR_BUFFER_BIT,S.NEAREST):Un?S.copyTexSubImage3D(Et,Se,Qe,pt,Pt+mn,We,Xe,Ie,ke):S.copyTexSubImage2D(Et,Se,Qe,pt,We,Xe,Ie,ke);q.bindFramebuffer(S.READ_FRAMEBUFFER,null),q.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else Un?E.isDataTexture||E.isData3DTexture?S.texSubImage3D(Et,Se,Qe,pt,Pt,Ie,ke,Ue,gt,He,bt.data):j.isCompressedArrayTexture?S.compressedTexSubImage3D(Et,Se,Qe,pt,Pt,Ie,ke,Ue,gt,bt.data):S.texSubImage3D(Et,Se,Qe,pt,Pt,Ie,ke,Ue,gt,He,bt):E.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,Se,Qe,pt,Ie,ke,gt,He,bt.data):E.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,Se,Qe,pt,bt.width,bt.height,gt,bt.data):S.texSubImage2D(S.TEXTURE_2D,Se,Qe,pt,Ie,ke,gt,He,bt);S.pixelStorei(S.UNPACK_ROW_LENGTH,rt),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Sn),S.pixelStorei(S.UNPACK_SKIP_PIXELS,ks),S.pixelStorei(S.UNPACK_SKIP_ROWS,wn),S.pixelStorei(S.UNPACK_SKIP_IMAGES,wr),Se===0&&j.generateMipmaps&&S.generateMipmap(Et),q.unbindTexture()},this.initRenderTarget=function(E){H.get(E).__webglFramebuffer===void 0&&te.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?te.setTextureCube(E,0):E.isData3DTexture?te.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?te.setTexture2DArray(E,0):te.setTexture2D(E,0),q.unbindTexture()},this.resetState=function(){C=0,D=0,U=null,q.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var oi=[["lobby","Reception",-11,0,3,8,1],["security","Security",3,0,11,8,1],["hallA","Administration",-2,-14,2,0,1],["electrical","Electrical",-11,-7,-2,0,1],["workshop","Workshop",2,-7,11,0,1],["break","Break Room",-11,-14,-2,-7,1],["office","Archive Office",2,-14,11,-7,1],["hallB","Broadcast Wing",-2,-30,2,-14,2],["receiver","Receiver",-11,-21,-2,-14,2],["studio","Studio A",2,-24,11,-14,2],["server","Server Room",-11,-30,-2,-21,2],["booth","Recording Booth",2,-30,11,-24,2],["lift","Service Lift",-2,-34,2,-30,3],["lower","Lower Lift",38,0,42,4,3],["hallC","Service Tunnel",38,-16,42,0,3],["observation","Observation",29,-8,38,0,3],["ward","Waiting Room",42,-9,51,0,3],["records","Public Records",29,-16,38,-8,3],["lab","Timing Lab",42,-16,51,-9,3],["hallD","Continuity",38,-25,42,-16,4],["copyA","Office A",29,-25,38,-16,4],["copyB","Office B",42,-25,51,-16,4],["vault","Restricted Archive",29,-34,40,-25,5],["splice","Splice Room",40,-34,51,-25,5],["master","Master Control",29,-44,51,-34,6]].map(([i,e,t,n,s,r,o])=>({id:i,name:e,x1:t,z1:n,x2:s,z2:r,chapter:o,cx:(t+s)/2,cz:(n+r)/2})),ri=Object.fromEntries(oi.map(i=>[i.id,i])),tn=[["lobby","security",3,4],["lobby","hallA",0,0,1,2.5],["hallA","electrical",-2,-3.6],["hallA","workshop",2,-3.6],["hallA","break",-2,-10.4],["hallA","office",2,-10.4],["hallA","hallB",0,-14,2,2.1],["hallB","receiver",-2,-17.7],["hallB","studio",2,-18.6],["hallB","server",-2,-25.5],["hallB","booth",2,-27],["hallB","lift",0,-30,3,1.9],["lower","hallC",40,0,1,1.9],["hallC","observation",38,-4.1],["hallC","ward",42,-4.1],["hallC","records",38,-12.4],["hallC","lab",42,-12.4],["hallC","hallD",40,-16,4,2.1],["hallD","copyA",38,-20.4],["hallD","copyB",42,-20.4],["hallD","vault",39,-25,5,1.56],["vault","splice",40,-30],["splice","master",45,-34,6,2.2]].map(([i,e,t,n,s=1,r=1.55])=>({id:e,a:i,b:e,x:t,z:n,axis:ri[i].x2===ri[e].x1||ri[i].x1===ri[e].x2?"z":"x",width:r,gate:s})),Yt=(i,e)=>oi.find(t=>i>=t.x1&&i<=t.x2&&e>=t.z1&&e<=t.z2),Mh=[null,[0,6.5,0],[0,-15.3,0],[40,-1,0],[40,-17,0],[39,-26.2,0],[45,-35.2,0]];var Is=.275,St=(i,e,t)=>Math.max(e,Math.min(t,i)),Sh=(i,e,t,n,s)=>i==="x"?{x1:e,x2:t,z1:n-.094,z2:n+.094,room:s}:{x1:n-.094,x2:n+.094,z1:e,z2:t,room:s},wh=[];for(let i of oi)for(let e of["x","z"]){let t=e==="x"?"z":"x";for(let n of[i[t+"1"],i[t+"2"]]){let s=i[e+"1"];for(let r of tn.filter(o=>o.axis===e&&o[t]===n&&(o.a===i.id||o.b===i.id)).sort((o,a)=>o[e]-a[e]))wh.push(Sh(e,s,r[e]-r.width/2+.039,n,i.id)),s=r[e]+r.width/2-.039;wh.push(Sh(e,s,i[e+"2"],n,i.id))}}function Cl(i,e=0){let t=i.axis,n=i[t]+i.width/2;return Sh(t,n-i.width*(1-e),n,i[t==="x"?"z":"x"],i.a)}function Rl(i,e,t,n=Is){if(i+n<=t.x1||i-n>=t.x2||e+n<=t.z1||e-n>=t.z2)return!1;let s=i-St(i,t.x1,t.x2),r=e-St(e,t.z1,t.z2);return s*s+r*r<n*n-1e-9}function S1(i,e){if(!Rl(i.x,i.z,e))return!1;let t=i.x-St(i.x,e.x1,e.x2),n=i.z-St(i.z,e.z1,e.z2),s=Math.hypot(t,n);if(s>1e-5)i.x+=t*(Is/s-1),i.z+=n*(Is/s-1);else{let r=[i.x-e.x1,e.x2-i.x,i.z-e.z1,e.z2-i.z],o=r.indexOf(Math.min(...r));o<2?i.x=o?e.x2+Is:e.x1-Is:i.z=o===3?e.z2+Is:e.z1-Is}return!0}function Th(i,e){let t=wh.concat(e);for(let n of tn)i[n.id]>=.995||t.push(Cl(n,i[n.id]));return t}function Eh(i,e){for(let t=0;t<4;t++){let n=!1;for(let s of e)n=S1(i,s)||n;if(!n)break}}function Zd(i,e,t,n,s,r){let o=e("right")-e("left"),a=e("back")-e("forward"),l=e("crouch"),c=e("sprint")&&!l,h=(l?1.25:c?t.speed:2.26)/Math.max(1,Math.hypot(o,a));i.yaw+=(e("panLeft")-e("panRight"))*n*1.94,i.pitch=St(i.pitch+(e("panUp")-e("panDown"))*n*1.25,-1.46,1.46);let u=1-Math.exp(-n*15),d=Math.cos(i.yaw),f=Math.sin(i.yaw);i.vx+=((d*o+f*a)*h-i.vx)*u,i.vz+=((d*a-f*o)*h-i.vz)*u;let g=i.x,x=i.z;i.x+=n*i.vx,i.z+=n*i.vz,Eh(i,s);let m=Math.hypot(g-i.x,x-i.z);i.phase+=m*(c?3.12:3.87),i.walk+=(Math.min(1,m/(n*2))*(l?.45:c?1.26:1)-i.walk)*u,i.height+=((l?1.02:1.58)-i.height)*n*10,i.phase>=Math.PI&&(i.phase-=Math.PI,i.side*=-1,r(i.side,c,l))}function Il([i,e,t=0]){return{x:i,z:e,yaw:t,pitch:-.06,vx:0,vz:0,height:1.58,walk:0,phase:0,side:1}}function Jd(i,e,t,n,s){let r=Yt(i.x,i.z);if(!r)return;let o=1/0,a;for(let l of t){let c=s[l.id];if(c?c.room!==r.id:l.id.startsWith("lift:")?r.id!==(l.id==="lift:up"?"lower":"lift"):l.id.split(":")[1]!==r.id)continue;let h=l.x-i.x,u=l.y-i.height,d=l.z-i.z,f=Math.hypot(h,u,d),g=h*e.x+u*e.y+d*e.z;if(g<=0||f>2.38+Math.min(.56,l.r||.2))continue;let x=Math.sqrt(Math.max(0,f*f-g*g)),m=Math.min(.56,l.r||.2)+.069*f+.059,p=x/m+f*.094;x<m&&p<o&&(o=p,a={o:l,info:c})}for(let l of tn){if(r.id!==l.a&&r.id!==l.b||l.id==="hallD"&&n.chapter<4)continue;let c=l.axis,h=c==="x"?"z":"x",u=l[h]-i[h],d=n.doors[l.id]||0;if(Math.abs(u)>2.43||Math.abs(e[h])<.14)continue;let f=u/e[h],g=i[c]+f*e[c]-l[c],x=i.height+e.y*f;f<0||f>2.78||x<-.2||x>2.55||Math.abs(g)>l.width*.5+.18||d>.65&&Math.abs(g)<l.width*.34||o<.9||(a={door:l,name:ri[r.id===l.a?l.b:l.a].name})}return a}function $d(i,e,t,n){let s=e.id,r=t.find(x=>x.id===s),o=ri[s.split(":")[1]];if(!r||!o)return!1;let a=(r.x2-r.x1)/2,l=(r.z2-r.z1)/2,c=(r.x1+r.x2)/2,h=(r.z1+r.z2)/2,u=Math.max(.1,Math.hypot(i.x-c,i.z)),d=(c-i.x)/u*.07,f=(h-i.z)/u*.07,g=0;for(;g<8;g++){let x=c+d,m=h+f;if(x-a<o.x1+.17||x+a>o.x2-.17||m-l<o.z1+.17||m+l>o.z2-.17||t.some(p=>p!==r&&p.x1<x+a+.02&&p.x2>x-a-.02&&p.z1<m+l+.02&&p.z2>m-l-.02)||tn.some(p=>Math.hypot(x-p.x,m-p.z)<1.62))break;c=x,h=m}return g===0?!1:(n.boxes[s]={x:c,z:h},!0)}var w1=`
 varying vec2 coord;
 uniform sampler2D frame,depthMap;
 uniform mat4 proj,unproj;
 uniform vec2 pixel,velocity;
 uniform float t,grain,signal,ca,luma,gammaValue,damage,tape,quality;
 float hash(vec2 p){
   vec3 h=fract(vec3(p.xyx)*vec3(.11369,.13787,.1099));
   h+=dot(h,h.yzx+19.19);
   return fract((h.x+h.y)*h.z);
 }
 vec3 viewPoint(vec2 uv){
   vec4 v=unproj*vec4(uv*2.-1.,texture2D(depthMap,uv).x*2.-1.,1.);
   return v.xyz/v.w;
 }
 float bounce(vec2 uv,vec3 p,vec3 normal){
   vec3 a=viewPoint(uv)-p;float len=length(a);
   return max(0.,dot(a,normal)/(len+.0001)-.095)*max(0.,1.-len*1.45);
 }
 // Short rays in view space. Only polished horizontal surfaces take a reflection.
 vec3 mirror(vec3 point,vec3 n){
   vec3 ray=reflect(normalize(point),n);
   for(int i=1;i<=14;i++){
     float dist=.045*float(i*i);
     vec3 a=point+.035*n+ray*dist;
     vec4 q=proj*vec4(a,1.);
     vec2 u=q.xy/q.w*.5+.5;
     if(q.w<=0.||max(abs(u.x-.5),abs(u.y-.5))>.49)break;
     float dz=viewPoint(u).z-a.z;
     if(dz>0.&&dz<.13+.14*dist)return min(texture2D(frame,u).rgb,vec3(2.))*smoothstep(0.,1.,dist)*(1.-dist*.09);
   }
   return vec3(0.);
 }
 void main(){
   vec2 p=coord-.5;
   float r=dot(p,p),clock=floor(t*27.);
   float row=floor(coord.y*510.);
   float jitter=hash(vec2(clock,row));
   float drift=fract(coord.y+.113*t);
   float bad=signal*(.18+.64*tape+damage*2.);
   vec2 uv=.5+p*(1.+signal*(.018+.048*tape)*(r-.53));
   float tear=exp(-abs(drift-.52)*113.)*(.18+damage*1.5);
   uv.x+=signal*(jitter-.5)*(.00051+.0016*tape+damage*.013)+bad*(.00026*sin(uv.y*50.+t)+tear*.008);
   uv.x+=bad*.003*jitter*(1.-smoothstep(.0,.022,uv.y));
   vec2 split=vec2((.52+2.*r+tape+.9*damage)*ca/1080.,0.);
   vec3 c=texture2D(frame,uv).rgb;
   c.r=texture2D(frame,uv+split).r;c.b=texture2D(frame,uv-split).b;
   if(quality>.5){
      vec3 eye=viewPoint(uv);
      vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
      float occ=0.;
      for(int i=0;i<8;i++){
        float angle=float(i)*2.39996+hash(floor(gl_FragCoord.xy))*.9;
        vec2 offset=vec2(cos(angle)*pixel.x/pixel.y,sin(angle))*(.019+.018*float(i))/max(-eye.z,.6);
        occ+=bounce(uv+offset,eye,n);
      }
      c*=1.-min(.44,occ*.13);
      if(quality>2.5&&n.y>.78&&eye.y<-.43&&eye.z<-.9)c+=mirror(eye,n)*(.055+quality*.006)*clamp(1.-dot(-normalize(eye),n),.18,.82);
      if(dot(velocity,velocity)>.0000001){
        c=.62*c+.095*(texture2D(frame,uv+velocity).rgb+texture2D(frame,uv-velocity).rgb+texture2D(frame,uv+velocity*.48).rgb+texture2D(frame,uv-velocity*.48).rgb);
      }
   }
   vec3 glow=vec3(0.);
   for(int j=0;j<8;j++){
     float a=float(j)*2.4;
     vec2 off=vec2(cos(a),sin(a))*(.001+.00041*float(j*j));
     glow+=clamp(texture2D(frame,uv+off).rgb-.65,0.,4.);
   }
   c+=.019*glow;
   c*=luma*(1.-.99*r)*vec3(1.0,1.018,.99);
   gl_FragColor=vec4(max(c,vec3(.0)),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   vec3 s=gl_FragColor.rgb;
   float level=dot(s,vec3(.3,.59,.11));
   s=mix(s,vec3(level),.06+tape*.38);
   s=pow(max(s,vec3(.0)),vec3(1./gammaValue));
   s+=vec3(.011,.015,.016)*(1.-level);
   s*=1.-signal*(.035+.063*tape)*(.5+.5*cos(gl_FragCoord.y*3.14159));
   vec2 px=gl_FragCoord.xy;
   float grit=hash(px+153.*clock)+hash(px.yx-45.*clock)-1.;
   s+=grit*(grain*.081+.034*tape+damage*.12)*(1.-.43*level);
   s+=signal*(jitter-.5)*(.012+.025*tape)+bad*tear*(.033+.095*grit);
   float dust=hash(vec2(floor(px.x/46.),row+clock*101.));
   s+=bad*step(.9984,dust)*grit*.6;
   gl_FragColor=vec4(s,1.);
 }`;function Kd(i){let e=new El({canvas:i,alpha:!1,antialias:!1,powerPreference:"high-performance",stencil:!1});e.toneMapping=Oa,e.toneMappingExposure=1.05,e.shadowMap.enabled=!0,e.shadowMap.type=Ra;let t=e.extensions.has("EXT_color_buffer_float"),n=new xn(2,2,{type:t?ii:un,depthTexture:new xs(2,2)}),s={};for(let g of"frame depthMap proj unproj pixel velocity t grain signal ca luma gammaValue damage tape quality".split(" "))s[g]={value:null};s.frame.value=n.texture,s.depthMap.value=n.depthTexture,s.pixel.value=new Le,s.velocity.value=new Le;let r=new ei,o=new Ms(-1,1,1,-1,0,1);r.add(new ft(new It(2,2),new cn({uniforms:s,fragmentShader:w1,vertexShader:"varying vec2 coord;void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1})));let a=1,l=.022,c=0,h=-1,u,d=1;function f(g,x,m,p,T,{tape:y=0,damage:v=0,adapt:R=1,moving:C=!1,fixed:D=!1}={}){let U=m.quality;if(U!==h){a=1,h=U;let G=t&&U>=3?Math.min(e.capabilities.maxSamples,4):0;G!==n.samples&&(n.dispose(),n.samples=G)}!D&&C&&(l+=.065*(Math.min(.16,T)-l),++c%56===0&&(a=St(a+(l>.035?-.11:l<.021?.055:0),.62,1)));let M=Math.min(devicePixelRatio,[1,1,1.2,1.5,2][U],[800,1100,1540,2020,2880][U]/innerWidth),_=Math.max(4,Math.round(innerWidth*M)),I=Math.max(4,Math.round(innerHeight*M));(i.width!==_||i.height!==I)&&e.setSize(_,I,!1),C&&(_=Math.round(_*a),I=Math.round(I*a)),n.setSize(_,I),s.pixel.value.set(1/_,1/I),s.proj.value=x.projectionMatrix,s.unproj.value=x.projectionMatrixInverse,d+=St(T*1.62,0,1)*(R-d);let L=s.velocity.value.set(0,0);C&&u&&L.set(St(x.rotation.y-u.y,-.1,.1),St(x.rotation.x-u.x,-.1,.1)).multiplyScalar(m.blur*.09),u=C?{y:x.rotation.y,x:x.rotation.x}:null;for(let[G,W]of Object.entries({t:p,grain:m.grain,signal:m.vhs,ca:m.ca,luma:m.brightness*(D?R:d),gammaValue:m.gamma,damage:m.reduced?v*.08:v,tape:y,quality:U}))s[G].value=W;e.setRenderTarget(n),e.render(g,x),e.setRenderTarget(null),e.render(r,o)}return{render:f,renderer:e}}var Tt=512;function T1(i){let e=new Float32Array(Tt*Tt);for(let n=0;n<e.length;n++)e[n]=i()-.5;function t(n,s,r,o=r){let a=n*r/Tt,l=s*o/Tt,c=a|0,h=l|0,u=a-c,d=l-h;u*=u*(3-2*u),d*=d*(3-2*d);let f=(c+1)%r,g=(h+1)%o*Tt,x=h*Tt;return(e[x+c]*(1-u)+e[x+f]*u)*(1-d)+(e[g+c]*(1-u)+e[g+f]*u)*d}return t}function jd(i){let e=T1(i),t=new Float32Array(Tt*Tt),n=new Float32Array(Tt*Tt),s=new Float32Array(Tt*Tt);for(let a=0,l=0;a<Tt;a++)for(let c=0;c<Tt;c++,l++){let h=e(c,a,512),u=e(c,a,128),d=e(c,a,32),f=e(c,a,8),g=e(c,a,4)*.65+f*.74+e(c,a,16)*.52+d*.42+e(c,a,64)*.35+u*.27+e(c,a,256)*.23+h*.15,x=e(c,a,16,2)*.36+e(c,a,128,4)*.19+e(c,a,256,16)*.13;t[l]=x,n[l]=g,s[l]=f*.11+d*.18+u*.21+h*.13}let r=a=>Math.max(0,Math.min(1,a));function o(a,l,c,h,u,d){let f=new Uint8ClampedArray(Tt*Tt*4),g=new Uint8ClampedArray(Tt*Tt*4);for(let T=0,y=0;T<Tt;T++)for(let v=0;v<Tt;v++,y++){let R=Tt-1-T+v*Tt,C=n[y],D=s[y],U=t[y],M=n[R],_=s[R],I=t[R],L=1+D+U*.37-.22*Math.abs(M),G=.5+D,W=0,J=0;if(a==="floor"){let N=Math.min(v%64,64-v%64,T%64,64-T%64),Q=r((1.1-N+_)*2),X=Math.floor(T/64)+Math.floor(v/64);W=r((C*.5+M*.9+U*.45+I*.5+.03)*3),L=.93+(X%2?.08:-.14)+e(v,T,8)*.18+D*.88+_*.39-U*.26+I*.17-Q*.51-W*.21,G=.5+D*.62+.12*_-.31*Q}else if(a==="metal")L=.78+.21*M+U+D*.58+_*.57,J=r((C+U-.12)*5)*.57,G=.46+J*.28+D*.55;else{let N=a==="ceiling",Q=N?M+C*.25:C+U*.36,X=N?.59:.392,ie=r((Q-X)*38),se=r(1-Math.abs(Q-X)*23);J=r((.43*M-U*.64+C*.55-.17)*3.22);let re=r((U*.91+M*.37+I*.21)*1.43);L-=ie*(.56+_*.54)+J*.16+re*.42,L+=se*.18-M*.067,N&&(L-=r(.14-Q)*.19),G=.63-.33*ie+se*.18+D*.83+_*.21}for(let N=0;N<3;N++){let Q=[.07,.01,-.09][N]*J;f[4*y+N]=l[N]*(L+Q)}f[4*y+3]=255,g[y*4]=255*G,g[4*y+1]=255*r(u+D-.21*W+.09*U+.13*J),g[4*y+2]=255*r(d+.17*W-.13*J),g[4*y+3]=255}function x(T,y=!1){let v=new Hi(new Uint8Array(T.buffer),Tt,Tt);return v.wrapS=v.wrapT=Vi,v.repeat.set(c,h),y&&(v.colorSpace=Ct),v.magFilter=an,v.minFilter=Bn,v.generateMipmaps=!0,v.anisotropy=4,v.needsUpdate=!0,v}let m=x(g),p=new Bt({map:x(f,!0),bumpMap:m,bumpScale:a==="floor"?.061:.11,roughness:1,roughnessMap:m,metalness:1,metalnessMap:m});return p.customProgramCacheKey=()=>"dioramaSurface_"+a,p.onBeforeCompile=T=>{T.vertexShader=`varying vec3 spot;
`+T.vertexShader.replace("#include <project_vertex>",`
      vec4 pt=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        pt=instanceMatrix*pt;
      #endif
      spot=(modelMatrix*pt).xyz;
      #include <project_vertex>`),T.fragmentShader=`varying vec3 spot;
`+T.fragmentShader.replace("#include <opaque_fragment>",`
      float r=max(.0,1.59-abs(spot.x));
      float contact=min(min(spot.y,2.98-spot.y),9.36+spot.z);
      float ambient=1.-.91*smoothstep(-4.4,-1.65,spot.z);
      ${a==="floor"||a==="ceiling"?`
        ambient*=.28+.72*smoothstep(-.03,.68,r);
        ambient*=.3+.7*smoothstep(.0,.43,9.37+spot.z);
      `:`
        ambient*=.24+.76*smoothstep(-.04,.43,contact);
      `}
      ${a==="floor"?`
       // Reflect the three luminous ceiling bars across the floor plane.
       // Rough vinyl breaks up the images into streaks on the damp patches.
       vec3 mirrorSource=reflect(normalize(spot-cameraPosition),vec3(0.,1.,0.));
       float m=abs(normal.x)*1.2+texture2D(roughnessMap,vRoughnessMapUv).g-.54;
       vec3 lit=vec3(.0);
       for(int k=0;k<3;k++){
          vec3 lamp=k==0?vec3(-1.45,2.17,-3.47):k==1?vec3(1.45,2.17,-3.66):vec3(0.,2.05,-9.13);
          vec3 v=spot+mirrorSource*(lamp.y/max(.04,mirrorSource.y));
          vec2 ray=k==2?v.zx-lamp.zx:v.xz-lamp.xz;
          float smear=abs(ray.x+normal.x*.11+normal.z*.14)+max(0.,abs(ray.y)-.71)*.22;
          float glint=.52*exp(-smear*19.)+.23*exp(-smear*4.4);
          lit+=glint*vec3(.56,.67,.57)*(1.-smoothstep(-.14,.27,m));
       }
       outgoingLight+=lit;
      `:""}
      outgoingLight*=ambient;
      #include <opaque_fragment>
    `)},p}return{wall:o("wall",[192,188,154],3.13,.62,.78,.055),lower:o("lower",[90,112,97],3.58,.41,.64,.048),back:o("back",[169,173,147],1,1,.84,.016),roof:o("ceiling",[171,168,138],1.12,3.44,.81,.018),floor:o("floor",[116,113,97],1,3,.55,.14),steel:o("metal",[89,91,80],.54,1,.55,.65)}}var{PI:Qd,sin:Zt,cos:$i}=Math;function yn(i,e=0,t=0,n=40){let s=[],r=[],o=[];for(let l=0;l<i.length;l++){let[c,h,u,d,f=1]=i[l];for(let g=0;g<n;g++){let x=2*Qd*g/n,m=e*f*(.44*Zt(11*x-c)+.48*$i(x*17+Zt(7*x)+1.6*c)+.24*Zt(26*x-c*3));if(s.push(Zt(x)*(h+m),c+(l?0:t)*(.51+.3*Zt(x*9)+.19*$i(x*21)),d+$i(x)*(u+m)),o.push(g/n,l/(i.length-1)),l){let p=l*n+g,T=l*n+(g+1)%n;r.push(p-n,T-n,p,T-n,T,p)}}}let a=new Dt;return a.setAttribute("position",new nt(s,3)),a.setAttribute("uv",new nt(o,2)),a.setIndex(r),a.computeVertexNormals(),a}var Ai=(i,e=.84)=>new Bt({color:i,side:qt,roughness:e});function Cn(i,e=0,t=0,n=0){let s=new Nt;return s.position.set(e,t,n),i.add(s),s}function Ot(i,e,t,n=0,s=0,r=0){let o=new ft(e,t);return o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function nn(i,e,t,n,s,r,o,a,l=0){let c=Ot(i,new vs(1,18,12),e,t,n,s);return c.scale.set(r,o,a),c.rotation.x=l,c}function xr(i,e,t,n){let s=new ti(t.map(r=>new B(...r)));return Ot(i,new Mi(s,12,n,5,!1),e)}function E1(i){let e=Ai(461063,.91),t=Ai(197639,.62),n=Ai(1118991,.86),s=new Xt({color:66051}),r=Cn(i,0,1.16),o=Cn(r),a=[];Ot(o,yn([[-.21,.118,.141,.043],[-.118,.137,.147,.012],[.02,.139,.145,-.027],[.24,.085,.088,-.065],[.41,.086,.089,-.068],[.6,.124,.122,-.023],[.71,.168,.147,.031],[.838,.201,.162,.108],[.903,.239,.151,.16],[.966,.226,.152,.19],[1.004,.163,.13,.209],[1.037,.095,.084,.238],[1.038,.01,.02,.25]],.008,.068),e),xr(o,n,[[0,.025,-.146],[0,.35,-.162],[0,.61,-.15],[0,.86,-.024],[0,1,.115]],.0046);let l=Cn(o,0,.947,.161);Ot(l,yn([[-.03,.07,.07,.03],[.046,.089,.123,.083],[.095,.074,.089,.141],[.163,.068,.077,.184]],.005),e);let c=Cn(l,0,.165,.235);Ot(c,yn([[-.199,.015,.018,.017],[-.17,.05,.067,.02],[-.109,.087,.089,.011],[-.04,.103,.105,.009],[.02,.115,.112,-.001],[.108,.113,.105,-.018],[.144,.083,.087,-.014],[.164,.03,.041,-.012],[.167,.001,.001,-.012]],.002),e),nn(c,s,0,-.035,.051,.094,.126,.079);for(let d of[-1,1])xr(c,t,[[d*.084,.077,.055],[d*.098,.016,.06],[d*.091,-.061,.054],[d*.037,-.165,.056]],.006);let h=new Xt({color:16775905});h.color.multiplyScalar(2.7);let u=[];for(let d of[-1,1]){let f=nn(c,h,.043*d,-.001,.129,.0091,.0096,.006);u.push(f);let g=Cn(o,.208*d,.91,.164+d*.043);Ot(g,yn([[-.548,.034,.043,.132],[-.506,.039,.043,.116],[-.295,.046,.044,.07],[-.16,.053,.054,.03],[-.053,.062,.061,.005],[.009,.079,.097,0],[.083,.057,.073,.017],[.102,.001,.001,.02]],.0045),e);let x=Cn(g,0,-.51,.119);Ot(x,yn([[-.467,.033,.033,.102],[-.423,.024,.024,.096],[-.295,.028,.025,.066],[-.148,.033,.033,.02],[-.027,.035,.036,0],[.034,.031,.03,0]],.004,.017),e),nn(x,t,0,-.507,.107,.027,.073,.037);for(let T=0;T<4;T++){let y=.089+T*.015,v=.658+.033*Zt(T*1.2);xr(x,t,[[0,-.54,y],[-d*.01,-.601,y+.01],[d*-.024,-v,y+.008],[-d*.051,-v-.019,y-.018]],.0059)}xr(x,t,[[0,-.49,.128],[-d*.013,-.543,.172],[-d*.042,-.577,.178]],.008);let m=Cn(r,d*.057,0,d*.044);Ot(m,yn([[-.571,.043,.055,.191],[-.53,.046,.068,.186],[-.475,.041,.053,.164],[-.228,.055,.068,.06],[-.099,.064,.078,.021],[.015,.047,.045,0]],.005),e);let p=Cn(m,0,-.56,.188);Ot(p,yn([[-.56,.043,.051,-.141],[-.44,.033,.036,-.124],[-.214,.043,.042,-.077],[-.126,.055,.054,-.041],[-.025,.046,.048,-.006],[.013,.036,.036,0]],.004),e),nn(p,t,0,-.559,-.076,.054,.043,.132,.076),nn(p,t,0,-.57,.016,.05,.03,.096),a.push({s:d,arm:g,elbow:x,leg:m,knee:p})}i.userData.motion=d=>{let f=.5+.5*Zt(d*1.41+Zt(d*.384)),g=Math.pow(Math.max(0,$i(.367*d+.85)),12);o.rotation.x=.089+f*.021,o.rotation.z=.017*Zt(.61*d),l.rotation.x=.08*f,c.rotation.set(.12+.054*Zt(d*.74)+g*.16,-.86+.076*$i(d*.55)+.24*g,.31+.09*Zt(d*.97)+g*.31,"YXZ");for(let x of a){let{s:m,arm:p,elbow:T,leg:y,knee:v}=x;p.rotation.x=m*-.094+.014+Zt(.75*d+m)*.043,T.rotation.x=-.064+m*.081+.049*$i(1.31*d+m),y.rotation.x=-m*.143,v.rotation.x=m*.227,y.position.y=m>0?-.053:0}for(let x of u)x.visible=Zt(.797*d+.5)<.9996}}function A1(i){let e=Ai(2436144,.83),n=Ot(i,yn([[.012,.783,.815,.176,2.5],[.018,.64,.712,.143,2.1],[.039,.497,.637,.11,1.7],[.09,.371,.514,.11,1.38],[.23,.314,.468,.113,1.1],[.399,.309,.46,.095,1.15],[.527,.297,.449,.091,1.05],[.583,.282,.377,.083,1.13],[.613,.27,.33,.06,1],[.79,.258,.27,.004,.8],[1.041,.237,.222,-.054,.67],[1.176,.219,.187,-.067,.63],[1.225,.185,.16,-.06,.5],[1.313,.146,.141,-.047,.24],[1.414,.129,.139,-.033,.16],[1.492,.122,.131,-.025,.11],[1.538,.093,.101,-.029,.06],[1.561,.06,.071,-.029,.02],[1.574,.019,.021,-.034,.01],[1.576,.001,.001,-.034,0]],.051,.015,112),e);e.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
       float edge=pow(max(.0,1.-abs(dot(normalize(vViewPosition),normal))),2.1);
       outgoingLight+=edge*vec3(.109,.137,.151)*.26;
       #include <opaque_fragment>
    `)},i.userData.motion=s=>{n.scale.y=.9985+Zt(s*.93)*.0015}}function C1(i){let e=Ai(4475976),t=Ai(9464405),n=Ai(2106923),s=Ai(1117708),r=Ai(12298898),o=Cn(i);Ot(o,yn([[.774,.202,.143,0],[.844,.2,.141,0],[.967,.161,.126,0],[1.218,.208,.144,0],[1.36,.225,.131,0],[1.445,.173,.101,0],[1.462,.069,.078,0]],.008),e),nn(o,t,0,1.475,0,.062,.086,.065),Ot(o,yn([[1.401,.102,.115,-.004],[1.49,.117,.115,-.022]],.007),e),Ot(o,yn([[.877,.2,.14,0],[.933,.191,.134,0]]),s),Ot(o,new _n(.067,.054,.013),r,0,.901,.143);let a=document.createElement("canvas");a.width=256,a.height=96;let l=a.getContext("2d");l.fillStyle="#aaa590",l.fillRect(0,0,256,96),l.fillStyle="#201910",l.font="bold 74px monospace",l.textAlign="center",l.fillText("0714",128,72);let c=new qn(a);c.colorSpace=Ct,Ot(o,new It(.253,.09),new Bt({map:c}),0,1.307,-.15).rotation.y=Qd,xr(o,s,[[0,1.43,.127],[0,1.35,.14],[0,1.079,.14],[0,.82,.147]],.008);let h=Cn(o,0,1.599,0);nn(h,t,0,0,0,.103,.139,.117),nn(h,s,0,.047,-.026,.113,.117,.122),nn(h,s,0,-.02,-.076,.087,.085,.041),nn(h,t,0,-.073,.031,.079,.074,.084),xr(h,s,[[-.126,0,-.006],[-.113,.109,-.007],[0,.17,0],[.113,.109,-.007],[.126,0,-.006]],.014),nn(h,t,0,-.026,.115,.019,.027,.017),Ot(o,new _n(.073,.108,.008),r,.108,1.203,.126);for(let d=0;d<3;d++)Ot(o,new _n(.055,.009,.009),s,.108,1.224-.021*d,.128);let u=[];for(let d of[-1,1]){let f=Cn(o,d*.21,1.329);Ot(f,yn([[-.323,.063,.066,.06],[-.26,.074,.072,.04],[-.213,.067,.071,.024],[-.05,.089,.093,.004],[.055,.081,.076,.002],[.09,.035,.06,0]],.006),e);let g=Cn(f,0,-.291,.05);Ot(g,yn([[-.24,.051,.051,.043],[-.19,.059,.063,.032],[-.15,.064,.062,.029],[-.068,.071,.069,.014],[.023,.065,.066,0]],.007),e),nn(g,t,0,-.286,.062,.038,.075,.049),f.rotation.z=d*.12,nn(h,s,d*.115,0,0,.031,.067,.058);let x=Cn(o,d*.091,.826);Ot(x,yn([[-.768,.079,.081,0],[-.652,.063,.069,0],[-.328,.085,.085,.042],[-.143,.089,.105,.005],[.045,.088,.106,0]],.006),n),nn(x,s,0,-.762,.045,.074,.063,.151),nn(h,t,d*.104,0,0,.021,.034,.021),nn(h,s,d*.045,.003,.102,.017,.009,.01),u.push({s:d,arm:f,leg:x,elbow:g})}i.userData.motion=(d,f=0,g=0,x=0)=>{o.position.y=Math.abs(Zt(7*d))*.027*f,h.rotation.y=.061*Zt(1.77*d)+x,h.rotation.x=.09+.052*$i(d*.87)+.25*g,o.rotation.y=.051*$i(7*d)*f+.09*g;for(let{arm:m,s:p,leg:T,elbow:y}of u){let v=p<0?g:0;m.rotation.x=p*.318*Zt(7*d)*f-.035-v*.48,y.rotation.x=-.103-v*.42,m.rotation.z=p*(.121-.27*v),T.rotation.x=-p*.367*Zt(7*d)*f}}}function Ps(i="shade"){let e=new Nt;return(i==="tech"?C1:i==="veil"?A1:E1)(e),ai(e,0),e}function ai(i,e,t=0,n=0,s=0){i.userData.motion(e,t,n,s)}function ef(i){i.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose())}),i.removeFromParent()}var{sin:vr,cos:mo,PI:Ah}=Math,$t=Ah*.5;function tf(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new qn(n);return s.colorSpace=Ct,s.anisotropy=4,s}function R1(){return tf(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);for(let[t,n]of[[0,1],[.12,.65],[.3,.26],[.66,.05],[1,0]])e.addColorStop(t,"rgba(255,255,255,"+n+")");i.fillStyle=e,i.fillRect(0,0,128,128)})}function nf(){let i=19671,e=()=>(i=i*16807%2147483647)/2147483647,t=new ei,n=new Rt(53,16/9,.053,20);t.background=new Ge(593422),t.fog=new ps(7898484,.056);let s=new _n,r=new It,o=new bi(.5,.5,1,12),a=new Map,l=new Lt;function c(w,P,z,K,V,S,de,fe,O=0,q=0,ce=0){let H=w.id+"/"+P.id;a.has(H)||a.set(H,{shape:w,mat:P,list:[]});let{list:te}=a.get(H);l.position.set(z,K,V),l.scale.set(S,de,fe),l.rotation.set(O,q,ce,"YXZ"),l.updateMatrix(),te.push(l.matrix.clone())}let h=(...w)=>c(s,...w),u=(...w)=>c(o,...w);function d(w,P,z,K,V,S,de=0,fe=0,O=0){let q=new ft(r,w);return q.rotation.set(de,fe,O,"YXZ"),q.position.set(P,z,K),q.scale.set(V,S,1),q.receiveShadow=!0,t.add(q),q}function f(w,P,z){let K=new ti(z.map(S=>new B(...S))),V=new ft(new Mi(K,24,P,5,!1),w);V.castShadow=!0,V.receiveShadow=!0,t.add(V)}let g=jd(e),x=(w,P=.9,z=.01)=>new Bt({color:w,roughness:P,metalness:z}),m=(w,P=1)=>new Xt({color:new Ge(w).multiplyScalar(P)}),p=m(15138805,2.8),T=m(14035999,1.55),y=x(593679),v=x(2106663),R=x(3161657,.55,.44),C=x(6569765,.91,.45),D=x(10524528),U=x(11117444,.37,.64),M=x(12169622),_=x(9275760),I=x(4802621),L=R1();function G(w,P,z,K,V,S,de=16775629){let fe=new $r(new ar({map:L,color:de,opacity:S,transparent:!0,depthWrite:!1,blending:Zi}));return fe.position.set(w,P,z),fe.scale.set(K,V,1),t.add(fe),fe}function W(w,P,z,K,V,S=.67,de=-$t,fe=0){return d(new Xt({map:L,color:198148,transparent:!0,depthWrite:!1,opacity:S}),w,P,z,K,V,de,fe)}d(g.floor,0,0,-4.66,3.2,9.6,-$t),d(g.roof,0,2.975,-4.66,3.2,9.6,$t),d(g.back,0,1.49,-9.35,3.2,3);for(let w of[-1,1]){d(g.wall,1.59*w,2.037,-4.67,9.4,1.89,0,-$t*w),d(g.lower,1.59*w,.55,-4.67,9.4,1.1,0,-$t*w),h(R,w*1.562,1.104,-4.67,.065,.036,9.39),h(v,w*1.56,.068,-4.67,.071,.127,9.39),h(I,w*1.57,2.93,-4.67,.046,.044,9.39);for(let z of[0,1,2]){u(z===2?C:R,w*(1.44-z*.078),2.82-z*.039,-4.67,.051,9.39,.051,$t);for(let K=-.4;K>-9.3;K-=1.45)u(v,w*(1.44-z*.078),2.82-z*.039,K,.069,.055,.069,$t),z||h(R,w*1.403,2.86,K,.031,.236,.05)}let P=new lr(1,0);for(let z=0;z<420;z++){let K=.14+e()*2.73,V=-.53-e()*8.7,S=e()*e(),de=.008+S*.076,fe=e()<.35?v:e()<.45?_:I;c(P,fe,w*1.586,K,V,.003+.004*e(),de*e(),de,e()*.8,0,.049*e()),e()<.13&&h(I,w*1.585,K-de,V,.006,de*4,.013,.06)}}for(let w=-.05;w>-9.4;w-=.62)h(I,0,2.963,w,3.2,.019,.014);for(let w=-1.58;w<1.59;w+=.635)h(_,w,2.956,-4.66,.018,.014,9.39);for(let[w,P]of[[.325,-2.22],[-.944,-4.076],[.322,-5.326],[.961,-5.944],[-.314,-6.57]]){h(y,w,2.942,P,.61,.036,.58);for(let z=0;z<4;z++)h(R,w+.11*z-.175,2.92,P,.054,.014,.55);w<0&&h(_,w,2.86,P,.52,.038,.47,.26,.058,-.14)}f(v,.008,[[.21,2.97,-2.23],[.14,2.65,-2.28],[.19,2.46,-2.24],[.23,2.49,-2.16],[.37,2.93,-2.23]]),f(y,.012,[[.7,2.97,-5.96],[.63,2.45,-5.88],[.66,2.43,-5.81],[.57,2.78,-5.75],[-.12,2.96,-5.36]]);for(let w=0;w<4;w++)f(w%2?R:y,.008,[[-1.56,2.75,-3.3],[-1.14,2.68,-3.62],[-.83,2.39+w*.07,-4.19],[-.74,2.84,-5.04],[-1.01,2.97,-5.6]]);for(let w of[-1,1]){h(R,w*.421,1.135,-9.284,.822,2.25,.125),h(v,w*.881,1.153,-9.248,.086,2.296,.159),h(g.steel,w*.409,1.619,-9.194,.45,.604,.074),h(y,w*.409,1.615,-9.15,.39,.55,.018);for(let P=-2;P<3;P++)h(U,w*.409+P*.071,1.615,-9.14,.004,.53,.004);h(v,w*.093,1.07,-9.182,.055,.272,.062),u(U,w*.1,1.07,-9.124,.02,.244,.02),h(R,w*.426,.213,-9.173,.758,.303,.084);for(let P=-4;P<5;P++)h(y,w*.426,.213+P*.025,-9.131,.68,.013,.003)}h(v,0,2.324,-9.26,1.84,.091,.18),h(m(12245970),0,.015,-9.223,1.71,.029,.024),G(0,.044,-9.11,2.5,.27,.5);let J=tf(512,512,w=>{w.fillStyle="#e5dfb9",w.fillRect(0,0,512,512),w.fillStyle="#893526",w.fillRect(12,12,488,136),w.textAlign="center",w.font="bold 88px Arial",w.fillStyle="#fff4dc",w.fillText("CAUTION",256,114),w.fillStyle="#161614",w.font="bold 70px Arial",w.fillText("LIVE FEED",256,237),w.fillText("AHEAD",256,319),w.font="bold 38px monospace",w.fillText("DO NOT ENTER",256,429);for(let P=0;P<5e4;P++)w.fillStyle="rgba(55,37,15,"+e()*.22+")",w.fillRect(e()*512,e()*512,1,e()*4)}),N=new Bt({map:J,roughness:.67});for(let w of[-1,1]){let P=w>0?-5.62:-5.22;h(v,w*1.536,1.155,P,.116,2.31,1.17),h(g.steel,w*1.458,1.116,P,.08,2.22,1.038);for(let z of[-1,1])h(R,w*1.424,1.154,P+z*.538,.098,2.296,.067),h(D,w*1.422,2.275,P,.09,.056,1.075);h(v,w*1.403,1.606,P,.053,.384,.435),d(N,w*1.372,1.61,P,.375,.346,0,-w*$t),h(v,w*1.392,1.032,P+.367,.079,.28,.074),u(U,w*1.329,1.087,P+.288,.028,.206,.028,$t),u(U,w*1.37,1.087,P+.368,.046,.12,.046,0,0,$t);for(let z=0;z<7;z++)h(y,w*1.412,.169+z*.035,P,.03,.022,.702);h(I,w*1.56,.162,P,.066,.134,1.496),W(w*1.48,.016,P,.59,2.37),u(U,w*1.518,1.445,P+.83,.037,2.886,.037),h(R,w*1.475,1.32,P+.83,.132,.272,.18),h(y,w*1.404,1.32,P+.83,.02,.201,.13),h(T,w*1.389,1.402,P+.83,.018,.013,.027);for(let z=0;z<3;z++)for(let K=0;K<4;K++)h(I,w*1.391,1.351-K*.033,P+.799+z*.033,.024,.023,.02);for(let z of[-8.22,-1.16])h(v,w*1.47,1.19,z,.256,2.38,.103),h(I,w*1.509,1.2,z-.54,.125,2.414,1.015),h(g.steel,w*1.431,1.196,z-.5,.093,2.384,.949)}let Q=x(3423280,.68,.48);h(Q,-1.382,1.19,-2.158,.023,2.375,.047),h(g.steel,-1.38,1.19,-2.196,.032,2.375,.052),u(Q,-1.374,1.19,-2.218,.026,2.375,.026);for(let w of[.31,1.94]){u(v,-1.363,w,-2.17,.044,.166,.044);for(let P=-2;P<=2;P++)u(Q,-1.363,w+P*.041,-2.17,.049,.034,.049)}h(g.steel,-1.374,1.12,-2.06,.044,.275,.136),u(v,-1.322,1.19,-2.066,.078,.119,.078,0,0,$t),u(Q,-1.268,1.19,-1.966,.034,.218,.034,$t);for(let w=0;w<4;w++)u(v,-1.362,1.12+(w<2?.114:-.114),-2.06+(w%2?.043:-.043),.016,.027,.016,0,0,$t);let X=new lr(1,0);for(let w=0;w<745;w++){let P=(e()>.5?1:-1)*1.5*(1-e()**3),z=-.61-e()*8.55,K=.011+e()**4*.09;c(X,[D,I,v,_][w%4],P,K*.096,z,K,K*.16,K*(.22+e()),e()*.22,Ah*e(),e()*.18),K>.068&&c(X,y,P,K*.02,z,K*1.11,.002,K*.821)}for(let w=0;w<17;w++){let P=w%2?1:-1,z=P*(.72+e()*.65),K=-1.33-e()*7.82,V=Ah*e();h(y,z,.003,K,.232,.005,.312,0,V),h(w%3?M:_,z,.008,K,.214,.004,.299,.051,V);for(let S=0;S<6;S++){let de=S*.014-.06;h(I,z+de*vr(V),.012-.049*de,K+de*mo(V),.16,.001,.002,.051,V)}}for(let w=0;w<4;w++){let P=w*.026;f(w===1?C:y,.01,[[-1.47,.433,-4.62],[-1.48,.027,-4.04],[-1.06,.018,-3.09+P],[-1.31,.018,-2.895+P],[-.453,.014,-2.768+P],[.291,.018,-2.989+P],[.938,.021,-2.816+P],[1.377,.016,-1.939-P],[1.512,.24,-1.293]])}let ie=[];function se(w,P){if(w){h(R,1.498*w,2.166,P,.148,.237,1.51),h(D,1.407*w,2.166,P,.041,.196,1.405);for(let K of[-1,1]){u(p,1.355*w,2.166+K*.054,P,.037,1.33,.037,$t);for(let V of[-1,1])h(v,1.345*w,2.166+K*.054,P+V*.68,.065,.06,.04);u(U,1.48*w,2.166,P+K*.731,.025,.166,.025,0,0,$t)}for(let K=-3;K<4;K++)G(1.33*w,2.17,P+K*.194,1.18,.88,.36);G(1.31*w,2.16,P,3.9,2.61,.29),W(1.579*w,2.112,P,3.69,1.13,.92,0,-w*$t)}else h(R,0,2.482,P,1.82,.189,.181),u(p,0,2.48,P+.109,.041,1.69,.041,0,0,$t),G(0,2.45,P+.126,3.24,.73,.71);let z=new Yn(w<0?16772295:15466471,w?4.2:7,6.5);z.position.set(w*1.153,w?2.12:2.29,w?P:P+.31),t.add(z),ie.push(z)}se(-1,-3.47),se(1,-3.66),se(0,-9.092);let re=new Si(13431037,8553837,.23);t.add(re);let we=new bs(14344142,26,9,.77,.86,2);we.position.set(-.21,2.6,-6.97),we.target.position.set(.35,0,-3.36),we.castShadow=!0,we.shadow.mapSize.setScalar(1024),we.shadow.normalBias=.016,we.shadow.bias=-18e-5,we.shadow.camera.near=.21,we.shadow.camera.far=10,t.add(we,we.target);for(let{shape:w,mat:P,list:z}of a.values()){let K=new ms(w,P,z.length);for(let V=0;V<z.length;V++)K.setMatrixAt(V,z[V]);K.castShadow=w===s||w===o,K.receiveShadow=!0,t.add(K)}let Pe=Ps("shade");Pe.position.set(-.19,.006,-4.43),Pe.rotation.y=1.19,t.add(Pe),W(-.193,.014,-4.43,1.57,1.086,.97),W(-.15,.016,-4.401,.72,.416,.95),W(-.053,.017,-2.71,1.04,6.36,.87).rotation.z=.061;let xe=new Float32Array(3*411),Y=new Float32Array(xe.length);for(let w=0;w<xe.length;w+=3){let P=.02+e()**2*.38;xe.set([e()*2.9-1.45,e()*2.84,-1.2-e()*7.8],w),Y.set([P,P,P*.83],w)}let F=new Dt;F.setAttribute("position",new Ft(xe,3)),F.setAttribute("color",new Ft(Y,3));let k=new gs(F,new Wi({size:.009,vertexColors:!0,transparent:!0,opacity:.55,depthWrite:!1,blending:Zi}));return t.add(k),{scene:t,camera:n,update(w,P,z=!1){let K=z?0:1;n.position.set(-.283+K*vr(w*.19)*.025,1.17+K*.009*vr(w*.38),.018),n.lookAt(.05,1.18+K*.006*mo(w*.59),-4.18),n.setViewOffset(P,1,P*(P<.91?-.105:-.185),0,P,1),n.updateProjectionMatrix(),ai(Pe,w);let V=K*((w+1.46)%13.16<.049||(w+1.19)%13.16<.095?.42:0);ie[0].intensity=2.6*(1-V+.012*vr(w*30)*K),ie[1].intensity=2.4*(1+.015*mo(3*w)*K),ie[2].intensity=4.3*(1+.05*mo(1.19*w)*K),k.position.set(.065*vr(w*.23),.077*mo(w*.53),.046*vr(w*.92))},dispose(){ef(Pe);let w=new Set;t.traverse(P=>{if(P.geometry&&w.add(P.geometry),P.material){w.add(P.material);for(let z of Object.values(P.material))z?.isTexture&&w.add(z)}P.isInstancedMesh&&w.add(P)}),w.add(we.shadow);for(let P of w)P.dispose();t.clear()}}}var sf=i=>globalThis.embedded?.[i]||"assets/"+i,rf=i=>new Audio(sf("tape"+i+".mp3"));function of(i){let e,t,n,s,r,o,a,l,c,h,u,d=0,f=new Audio(sf("afterimage.mp3"));f.loop=!0,f.volume=0;function g(M,_=1){let I=e.createGain();return I.gain.value=_,I.connect(M),I}function x(M,_){let I=e.createStereoPanner();return I.pan.value=_,I.connect(M),I}function m(){if(e){e.state==="suspended"&&e.resume().catch(()=>{});return}if(!window.AudioContext)return;e=new AudioContext;let M=g(e.destination,.78),_=e.createBuffer(2,Math.round(e.sampleRate*1.32),e.sampleRate);for(let W=0;W<2;W++){let J=_.getChannelData(W);for(let N=0;N<J.length;N++)J[N]=(Math.random()*2-1)*Math.pow(1-N/J.length,4)}let I=e.createConvolver();I.buffer=_,I.connect(M),s=g(I,.2),t=g(M,i.fx),t.connect(s),n=g(M,i.ambience),c=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let L=c.getChannelData(0);for(let W=0;W<L.length;W++)L[W]=Math.random()*2-1;let G=(W,J,N)=>{let Q=e.createBufferSource(),X=e.createBiquadFilter();Q.buffer=c,Q.loop=!0,X.type="lowpass",X.frequency.value=W,Q.connect(X);let ie=g(N,J);return X.connect(ie),Q.start(0,Math.random()),ie};r=G(350,.09,x(n,.38)),a=G(6400,0,x(n,-.19)),o=g(x(n,-.45),.008);for(let W of[46,60,120,120.34,241]){let J=e.createOscillator();J.frequency.value=W,J.connect(g(o,W>120?.36:1)),J.start()}f.play().catch(()=>{})}function p(M){if(!M||!h)return t;let _=M.x-h.x,I=M.z-h.z,L=Math.hypot(_,I),G=(_*Math.cos(h.yaw)-I*Math.sin(h.yaw))/Math.max(.5,L),W=g(x(t,St(G,-1,1)),1/(1+.11*L));if(M.blocked){let J=e.createBiquadFilter();return J.frequency.value=530,J.connect(W),J}return W}function T(M,_,I,L,G,W=0,J=!1,N=.008){if(!e)return;let Q=J?e.createBufferSource():e.createOscillator(),X=e.currentTime+W,ie=Q;J&&(Q.buffer=c,Q.loop=!0,ie=e.createBiquadFilter(),ie.type="lowpass",ie.Q.value=1.4,Q.connect(ie));let se=g(M,0);ie.connect(se),ie.frequency.setValueAtTime(_,X),ie.frequency.exponentialRampToValueAtTime(I,X+G),se.gain.setValueAtTime(0,X),se.gain.linearRampToValueAtTime(L,X+N),se.gain.exponentialRampToValueAtTime(2e-5,X+G),J?Q.start(X,Math.random()):Q.start(X),Q.stop(X+G+.005)}function y(M,_){if(!e)return;let I=p(_),L=(...G)=>T(I,...G);switch(M){case"phone":for(let G of[0,.43])for(let W=0;W<7;W++)L(1170,1140,.04,.102,G+W*.042),L(857,852,.041,.105,G+W*.042);break;case"creak":L(431,103,.034,1.7,0,!1,.23),L(540,800,.088,1.5,.02,!0,.13);break;case"door":case"motor":L(450,220,.19,.86,0,!0,.13),L(78,53,.107,.79),L(120,43,.16,.26,.53),L(2400,340,.14,.15,.54,!0);break;case"lift":L(69,39,.19,3.5,0,!1,.55),L(700,150,.25,3.3,.04,!0,.45);break;case"tape":L(1380,70,.26,.41,0,!0),L(143,74,.14,.19,.093),L(800,520,.11,.56,.11,!0),L(101,85,.14,.12,.45);break;case"static":L(4400,730,.093,.32,0,!0);break;case"relay":L(1160,151,.25,.19,0,!0),L(194,64,.14,.149,.04);break;case"beep":case"tone":L(M==="tone"?440:788,M==="tone"?440:788,.052,.215);break;case"ok":case"chime":L(682,680,.06,.75),L(1368,1365,.032,.5);break;case"fail":L(140,70,.14,.47),L(210,110,.046,.33);break;case"whisper":L(1900,3800,.06,1.36,0,!0,.39),L(780,650,.068,1.02,.49,!0,.16);break;default:L(2431,610,.16,.06,0,!0),L(350,281,.063,.075)}}function v(M,_,I,L=!1){if(!e)return;let G=u?.id||"",W=/hall|vault|workshop|electrical|lower|lift|records/.test(G),J=L?p({x:h.x+Math.sin(h.yaw)*3+1.3,z:h.z+Math.cos(h.yaw)*3,blocked:!0}):x(t,M*.16),N=(L?.45:_?1.1:I?.33:.8)*(.91+.23*Math.random()),Q=(W?176:124)+13*Math.random();T(J,Q,42,.106*N,.16),T(J,W?1800:790,210,.145*N,.19,.01,!0),T(J,W?2600:1400,390,.058*N,.145,.071,!0)}function R(){l&&(window.speechSynthesis?.cancel(),l=null)}function C(M){if(R(),!i.dialogue||!window.speechSynthesis||!M)return;let _=speechSynthesis.getVoices().filter(I=>I.localService&&I.lang.startsWith("en"));_.length&&(l=new SpeechSynthesisUtterance(M),l.voice=_.find(I=>/david|daniel|mark/i.test(I.name))||_[0],l.volume=i.dialogue*.8,l.rate=.86,l.pitch=.83,speechSynthesis.speak(l))}function D(M,_,I,L,G,W){if(!e)return;h=M,u=_;let J=L==="play",N=L==="tape",Q=W?i.music*.59:0;f.volume=St(f.volume+(Q-f.volume)*Math.min(1,G*1.5),0,1);let X=(ie,se)=>ie.gain.setTargetAtTime(se,e.currentTime,.19);X(t,i.fx),X(n,i.ambience*(J||N?1:.24)),X(s,_?.id.startsWith("hall")?.52:_?.id==="master"?.62:.19),X(r,N?.005:_?.id==="server"?.23:_?.id==="studio"?.017:.093),X(o,I&&!N?_?.id==="electrical"?.029:.011:.0015),X(a,N?.017:I?.0024:.0016)}function U(M){e&&(M?(R(),f.pause(),e.suspend().catch(()=>{})):(e.resume().catch(()=>{}),f.play().catch(()=>{})))}return{boot:m,sound:y,speak:C,stop:R,update:D,step:v,suspend:U}}function Ih(i=172981){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}var af=i=>Math.min(255,Math.max(0,i)),Rh=(i,e=i)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t};function Ch(i,e,t){let n=Rh(e),s=n.getContext("2d"),r=s.createImageData(e,e);for(let l=0;l<e*e;l++)r.data[l*4]=t()*255,r.data[l*4+3]=255;s.putImageData(r,0,0);let o=Rh(i),a=o.getContext("2d");return a.drawImage(n,0,0,i,i),a.getImageData(0,0,i,i).data}function I1(i,e){let t=Ih(i.charCodeAt(1)*8161+e),n=i==="plaster",s=i==="tile",r=i==="lino",o=i==="stone",a=i==="wood",l=i==="metal",c=i==="cloth",h=Rh(e),u=h.getContext("2d",{willReadFrequently:!0}),d=u.createImageData(e,e),f=d.data,g=Ch(e,8,t),x=Ch(e,47,t),m=Ch(e,133,t),p=s?5:r?7:1,T=Array.from({length:p*p},()=>t()-.5),y=n||o||s,v=0;for(let _=0;_<e;_++){v=.5*v+(t()-.5)*24;for(let I=0;I<e;I++){let L=4*(I+_*e),G=g[L]-126,W=x[L]-126,J=m[L]-126,N=t()-.5,Q=222+G*.1+W*.054+J*.09+N*27,X=0;if(a){let ie=_*.88+Math.sin(I*.028)*.72+W*.01+G*.027;Q+=v*1.1+8*Math.cos(ie)+12*Math.sin(ie*1.43)}else if(c)Q+=30*Math.sin(I*2.7)*Math.cos(_*2.8)+N*35;else if(l)Q+=.14*v-N*13;else if(s||r){let ie=I/e*p,se=_/e*p,re=Math.min(ie%1,se%1,1-ie%1,1-se%1);Q+=T[Math.floor(ie)+p*Math.floor(se)]*(r?24:11),s&&t()>.945&&(Q-=57),re<(s?.021:.008)&&(Q*=s?.41:.54),r&&(Q+=Math.sin(ie*58+G*.04+(_+2)*.11)*5),s&&G+W*.22>75&&(X=16+G*.14)}else if(n||o){Q+=J*.06+W*.07+N*14;let ie=W*.31+J*.38+G*.63+N*18;ie>64&&(X=ie>70?6:21,Q-=ie>70?62:18)}f[L]=Q-.4*X,f[L+1]=Q-X,f[L+2]=Q-1.74*X,f[L+3]=255}}u.putImageData(d,0,0),u.save(),u.scale(e/512,e/512);for(let _=0;_<(y?119:355);_++){let I=t()*512,L=t()*512,G=t()*6.28;u.lineWidth=.32+t()*.91,u.strokeStyle=t()>.2?"#2416082f":"#fff7d559",u.beginPath(),u.moveTo(I,L);let W=y&&_%14===0?19:1;for(let J=0;J<W;J++){let N=(y?5:19)*t();I+=Math.cos(G)*N,L+=Math.sin(G)*N,u.lineTo(I,L),G+=t()-.5}u.stroke()}if(y||r)for(let _=0;_<47;_++){let I=t()*500+6,L=t()*500+6,G=t()*46+4,W=t()*(n?103:44)+2;u.save(),u.translate(I,L),u.scale(G,W);let J=u.createRadialGradient(0,0,0,0,0,1);if(J.addColorStop(0,"#391f0642"),J.addColorStop(.84,"#49230016"),J.addColorStop(1,"#6b411300"),u.fillStyle=J,u.fillRect(-1,-1,2,2),u.restore(),n)for(let N=0;N<4;N++)u.fillStyle="#4a290914",u.fillRect(I+t()*8,L,.75+t(),W*t())}u.restore();let R=u.getImageData(0,0,e,e).data,C=new Uint8Array(R.length),D=new Uint8Array(R.length),U=(_,I)=>R[((_+e)%e+e*((I+e)%e))*4+1];for(let _=0;_<e;_++)for(let I=0;I<e;I++){let L=4*(I+_*e),G=R[L+1],W=U(I-1,_)-U(I+1,_),J=U(I,_-1)-U(I,_+1),N=127/Math.hypot(W,J,y?95:r?182:253);D[L]=128+W*N,D[L+1]=128-J*N,D[L+2]=128+(y?95:r?182:253)*N,D[L+3]=255,C[L]=G,C[L+1]=af((y?205:l?80:r?66:a?121:203)+(223-G)*.76+x[L]*.099),C[L+2]=l?af(G-60):0,C[L+3]=255}function M(_,I){let L=new Hi(_,e,e);return L.flipY=!0,L.generateMipmaps=!0,L.wrapS=L.wrapT=Vi,L.minFilter=Bn,L.magFilter=an,L.anisotropy=4,I&&(L.colorSpace=Ct),L.needsUpdate=!0,L}return{map:M(new Uint8Array(R.buffer),!0),normalMap:M(D),roughnessMap:M(C)}}function lf(i){let e={},t=[],n={plaster:3,tile:3,stone:3,lino:2.8,wood:1.25,cloth:.55,metal:.88};for(let[s,r]of Object.entries(n)){let o=i>=3&&["plaster","lino"].includes(s)?1024:i===0?256:512,a=I1(s,o);t.push(...Object.values(a));let l=e[s]=new Bt({vertexColors:!0,map:a.map,roughnessMap:a.roughnessMap,roughness:1,metalnessMap:s==="metal"?a.roughnessMap:null,metalness:s==="metal"?.73:0,normalMap:i>=1?a.normalMap:null,normalScale:new Le(.63,.63)});l.userData.size=r,i===4&&(s==="plaster"||s==="lino"||s==="stone")&&(l.customProgramCacheKey=()=>s+"-relief",l.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`
     vec2 surfaceUV=vMapUv;
     vec3 dPosX=dFdx(-vViewPosition),dPosY=dFdy(-vViewPosition),nFace=normalize(vNormal);
     vec3 tFace=normalize(cross(dPosY,nFace)*dFdx(surfaceUV.x)+cross(nFace,dPosX)*dFdy(surfaceUV.x));
     vec3 bFace=normalize(cross(dPosY,nFace)*dFdx(surfaceUV.y)+cross(nFace,dPosX)*dFdy(surfaceUV.y));
     vec3 dirView=normalize(vViewPosition);
     vec2 rayStep=vec2(dot(dirView,tFace),dot(dirView,bFace))*.00029/max(.18,abs(dot(dirView,nFace)));
     for(int k=0;k<7;k++){
       if(float(k)/7.>1.-texture2D(roughnessMap,surfaceUV).r)break;
       surfaceUV-=rayStep;
     }
     diffuseColor*=texture2D(map,surfaceUV);
    `)})}return e.solid=new Bt({vertexColors:!0,roughness:.62}),e.chrome=new Bt({vertexColors:!0,roughness:.23,metalness:.76}),e.lit=new Xt({vertexColors:!0}),e.glass=new Bt({vertexColors:!0,transparent:!0,opacity:.23,roughness:.13,metalness:.32,depthWrite:!1,side:qt}),{mats:e,textures:t}}var Ls=3.16,Ne=Math.PI/2,Ye=Math.PI,$e=2237216,Ht=13748136,Jt=10000784,at=5592653,bn=6702379,Ds=4740424,dn=12337194,fn=11833175;function cf(i){let e=Ih(),{mats:t,textures:n}=lf(i),s=new Map,r=new Set,o=[],a=[],l=[],c=F=>(r.add(F),F),h={b:c(new _n),p:c(new It),c:c(new bi(.5,.5,1,20)),s:c(new vs(.5,14,10)),l:c(new io(.5)),t:c(new so(.47,.03,6,26))},u,d,f=[];function g(F,k){d=F,u=k}function x(F,k){let w=u;u=F,k(),u=w}function m(F,k,w,P=0,z,K=0,V=0){let S=new Nt;return S.position.set(F,k,w),S.rotation.set(K,P,V,"YXZ"),u.add(S),z&&x(S,z),S}function p(F,k){return F.userData.dynamic=!0,l.push([d.id,k]),F}function T(F){let k=m(0,0,0,0,F);return k.userData.dynamic=!0,f.push({node:k,point:k.localToWorld(new B),id:d.id}),k}function y(F,k,w,P,z,K,V,S,de="solid",fe=0,O=0,q=0){let ce=typeof de=="string"?t[de]:de,H=ce;if(ce.vertexColors){let he=ce.id+":"+S;if(!s.has(he)){let pe=ce.clone();pe.vertexColors=!1,pe.color.set(S),s.set(he,pe)}H=s.get(he)}let te=new ft(F,H);return ce.vertexColors&&(te.userData.base=ce.id),te.position.set(k,w,P),te.scale.set(z,K,V),te.rotation.set(O,fe,q,"YXZ"),te.castShadow=i>=1&&!H.transparent&&H.isMeshStandardMaterial,te.receiveShadow=!0,u.add(te),te}let v=F=>(...k)=>y(h[F],...k),R=v("b"),C=v("c"),D=v("s"),U=v("l"),M=v("t");function _(F,k=.011,w=$e){let P=c(new Mi(new ti(F.map(z=>new B(...z))),F.length*3,k,5,!1));y(P,0,0,0,1,1,1,w)}function I(F,k,w){let P=document.createElement("canvas");P.width=F,P.height=k,w(P.getContext("2d"),F,k);let z=new qn(P);return z.colorSpace=Ct,z.anisotropy=4,n.push(z),z}function L(F,k=!1,w=!1){let P="print"+F.id+k+w;if(!s.has(P)){let z=k?new Xt({map:F}):new Bt({map:F,roughness:.64});w&&(z.transparent=!0,z.depthWrite=!1),s.set(P,z)}return s.get(P)}function G(F,k,w,P,z,K,V=0,S=0,de=0){let fe=y(h.p,F,k,w,P,z,1,16777215,K,V,S,de);return fe.castShadow=!1,fe}function W(F,k,w,P,z,K,V="#181b1a",S="#f2e7bc",de=!1,fe=0,O=0,q=0){let ce="sign"+F+V+S+de+(z/K).toFixed(1);if(!s.has(ce)){let H=I(Math.ceil(Math.max(160,104*z/K)),104,(te,he,pe)=>{te.fillStyle=V,te.fillRect(0,0,he,pe),te.font="bold 68px Arial",te.textAlign="center",te.fillStyle=S,te.fillText(F,he/2,77,he*.91)});s.set(ce,L(H,de))}return G(k,w,P,z,K,s.get(ce),O,fe,q)}function J(F,k,w,P){let z=u.localToWorld(new B(F,0,k)),K=u.matrixWorld.elements,V=(Math.abs(K[0])*w+Math.abs(K[8])*P)*.5,S=(Math.abs(K[2])*w+Math.abs(K[10])*P)*.5;return{x1:z.x-V,z1:z.z-S,x2:z.x+V,z2:z.z+S,room:d.id}}function N(F,k,w,P){let z=J(F,k,w,P);return o.push(z),z}function Q(F,k,w=0,P=0,z=0,K=.29){k.userData.dynamic=!0;let V=k.localToWorld(new B(w,P,z)),S={id:F,x:V.x,y:V.y,z:V.z,r:K,mesh:k};return a.push(S),S}function X(F,k,w=!1){return s.has("m"+F)||s.set("m"+F,w?new Xt(k):new Bt(k)),s.get("m"+F)}let ie=L(I(96,96,(F,k)=>{let w=F.createRadialGradient(48,48,0,48,48,48);w.addColorStop(0,"#080402f6"),w.addColorStop(.44,"#080402c7"),w.addColorStop(.73,"#08040248"),w.addColorStop(1,"#08040200"),F.fillStyle=w,F.fillRect(0,0,k,k)}),!0,!0);ie.fog=!1;function se(F,k,w,P,z,K=0,V=!1){return G(F,k,w,P,z,ie,K,V?0:-Ne)}function re(F,k,w,P,z,K,V,S=0,de=0){let fe=c(new It(P,z,Math.ceil(P/.62),Math.ceil(z/.55))),O=t[V],q=O.userData.size,ce=fe.attributes.uv,H=[],te=e(),he=e(),pe=new Ge(K),A=!de;for(let $=0;$<ce.count;$++){let le=ce.getX($),ue=ce.getY($),ne=Math.min(le*P,(1-le)*P,ue*z,(1-ue)*z),Re=.48+.52*(1-Math.exp(-6*ne)),De=(A?.79+.25*ue:.79+.21*Math.sin(ue*Ye)*Math.sin(le*Ye))*Re;H.push(pe.r*De*(A?1.035:1),pe.g*De,pe.b*De*.967),ce.setXY($,le*P/q+te,ue*z/q+he)}fe.setAttribute("color",new nt(H,3));let b=new ft(fe,O);return b.position.set(F,k,w),b.rotation.set(de,S,0,"YXZ"),b.receiveShadow=!0,u.add(b),b}function we(F,k,w,P){let z=F.x2-F.x1,K=F.z2-F.z1,V=c(new It(z,K,Math.ceil(z*9),Math.ceil(K*9))),S=new Ge(w),de=V.attributes.uv,fe=[],O=t[k].userData.size,q=o.filter(H=>H.room===F.id&&!H.id).map(H=>{let te=(H.x1+H.x2)/2,he=(H.z1+H.z2)/2,pe=P.reduce((A,b)=>(A.x-te)**2+(A.z-he)**2<(b.x-te)**2+(b.z-he)**2?A:b);return{...H,dx:(te-pe.x)*.146,dz:(he-pe.z)*.146}});for(let H=0;H<de.count;H++){let te=de.getX(H),he=de.getY(H),pe=F.x1+z*te,A=F.z2-K*he,b=Math.min(te*z,(1-te)*z,he*K,(1-he)*K),$=.94-.47*Math.exp(-5*b);for(let ne of q){let Re=Math.hypot(Math.max(ne.x1-pe,0,pe-ne.x2),Math.max(ne.z1-A,0,A-ne.z2));if(Re<1.7){let _e=Math.hypot(Math.max(ne.x1+ne.dx-pe,0,pe-ne.x2-ne.dx),Math.max(ne.z1+ne.dz-A,0,A-ne.z2-ne.dz));$*=(1-.72*Math.exp(-Re*7.4))*(1-.44*Math.exp(-_e*4))}}let le=.713;for(let ne of P)le+=.64*Math.exp(-((pe-ne.x)**2+(A-ne.z)**2)*.28);let ue=$*le;fe.push(S.r*ue,S.g*ue,S.b*ue),de.setXY(H,z*te/O,K*he/O)}V.setAttribute("color",new nt(fe,3));let ce=new ft(V,t[k]);ce.rotation.x=-Ne,ce.position.set(F.cx,0,F.cz),ce.receiveShadow=!0,u.add(ce)}let Pe=Object.fromEntries(Object.values(t).map(F=>[F.id,F]));function xe(F){let k=new Map,w=K=>{if(K.userData.dynamic&&K!==F){xe(K);return}if(!K.isMesh){for(let S of K.children.slice())w(S);return}if(!K.userData.base)return;let V=K.userData.base+":"+K.geometry.id;k.has(V)||k.set(V,[]),k.get(V).push(K)};w(F),F.updateWorldMatrix(!0,!0);let P=F.matrixWorld.clone().invert(),z=new tt;for(let K of k.values()){let V=K[0];if(K.length<2)continue;V.geometry.attributes.color||V.geometry.setAttribute("color",new nt(new Float32Array(V.geometry.attributes.position.count*3).fill(1),3));let S=new ms(V.geometry,Pe[V.userData.base],K.length);S.castShadow=V.castShadow,S.receiveShadow=!0,K.forEach((de,fe)=>{S.setMatrixAt(fe,z.multiplyMatrices(P,de.matrixWorld)),S.setColorAt(fe,de.material.color),de.removeFromParent()}),F.add(S)}}function Y(){for(let F of[r,Object.values(t),new Set(s.values()),n])for(let k of F)k.dispose?.()}return{q:i,rand:e,mats:t,textures:n,mk:c,solids:o,targets:a,events:l,details:f,begin:g,group:m,withParent:x,detail:T,animate:p,box:R,tube:C,ball:D,leaf:U,tor:M,mesh:y,cable:_,plane:G,canvas:I,decal:L,label:W,solid:N,bounds:J,target:Q,face:re,floor:we,mat:X,batch:xe,dispose:Y,contact:se}}var go=class i extends ft{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Rt;let n=this,s=t.color!==void 0?new Ge(t.color):new Ge(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new On,u=new B,d=new B,f=new B,g=new tt,x=new B(0,0,-1),m=new ot,p=new B,T=new B,y=new ot,v=new tt,R=this.camera,C=new xn(r,o,{samples:c,type:ii}),D=new cn({name:l.name!==void 0?l.name:"unspecified",uniforms:bl.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});D.uniforms.tDiffuse.value=C.texture,D.uniforms.color.value=s,D.uniforms.textureMatrix.value=v,this.material=D,this.onBeforeRender=function(U,M,_){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),g.extractRotation(_.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),T.subVectors(d,x),T.reflect(u).negate(),T.add(d),R.position.copy(p),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(u),R.lookAt(T),R.far=_.far,R.updateMatrixWorld(),R.projectionMatrix.copy(_.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(R.projectionMatrix),v.multiply(R.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(R.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let L=R.projectionMatrix;y.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],y.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],y.z=-1,y.w=(1+L.elements[10])/L.elements[14],m.multiplyScalar(2/m.dot(y)),L.elements[2]=m.x,L.elements[6]=m.y,L.elements[10]=m.z+1-a,L.elements[14]=m.w,n.visible=!1;let G=U.getRenderTarget(),W=U.xr.enabled,J=U.shadowMap.autoUpdate;U.xr.enabled=!1,U.shadowMap.autoUpdate=!1,U.setRenderTarget(C),U.state.buffers.depth.setMask(!0),U.autoClear===!1&&U.clear(),U.render(M,R),U.xr.enabled=W,U.shadowMap.autoUpdate=J,U.setRenderTarget(G);let N=_.viewport;N!==void 0&&U.state.viewport(N),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return C},this.dispose=function(){C.dispose(),n.material.dispose()}}};go.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Ri=[["dispatch","lobby","Duty telephone","phone"],["survey","lobby","River survey","photo"],["log","security","Night desk log","note"],["watch","security","Security multiplexer","monitor"],["drawer","workshop","Parts drawer","drawer"],["schematic","workshop","Plant service card","note"],["breaker","electrical","Distribution panel","breaker"],["memo","break","Staff circular","note"],["tin","break","Keepsake tin","object"],["induction","office","Induction VCR","deck"],["request","office","Workstation 0714","terminal"],["reel1","office","Intake cassette","tape"],["aerial","receiver","Return receiver","radio"],["drift","receiver","Engineering notebook","note"],["mixer","studio","Broadcast console","console"],["transmission","studio","Line monitor","monitor"],["caller","booth","Announcer\u2019s telephone","phone"],["score","booth","Transmission order","note"],["strip","server","Damaged cassette","tape"],["relay","server","Recovery terminal","terminal"],["charter","lower","Cabin inspection card","note"],["compare","observation","Comparison monitor","monitor"],["scope","observation","Watch print","photo"],["patient","ward","Admittance slip","note"],["time","ward","Stopped clock","clock"],["keepsake","ward","Enamel token","object"],["census","records","Index drawer","drawer"],["map","records","City plan","photo"],["sync","lab","Clock synchronizer","console"],["playback","lab","Reference deck","deck"],["redphone","hallD","Red telephone","phone"],["mirrorA","copyA","Return glass A","mirror"],["dialA","copyA","Radio A","radio"],["noteA","copyA","Kitchen receipt A","note"],["mirrorB","copyB","Return glass B","mirror"],["dialB","copyB","Radio B","radio"],["noteB","copyB","Kitchen receipt B","note"],["vault","vault","Archive selector","keypad"],["ledger","vault","Disposal ledger","note"],["reel8","vault","Reel with white leader","tape"],["splice","splice","Master splicer","deck"],["switchboard","splice","Line register","terminal"],["employee","master","Cassette 0714","tape"],["master","master","Master control","console"],["payphone","master","Private line","phone"]].map(([i,e,t,n])=>({id:i,room:e,label:t,kind:n})),Ki={id:"00",title:"Night induction",room:"office",shot:"desk",body:"This is Mara Bell, master control. Collect all nine recordings. File the intake under the date on the security log. Use the return channel, even if all you hear is breathing. A quiet line is still a caller."},yr=[["01","Please hold","office","desk","Good morning, Halden. This is the high water test for October twenty-seventh, nineteen eighty-seven. If you live on the East Bank, pick up your telephone now. We need to count how many of you can hear us."],["02","The return","studio","studio","Seven hundred and fourteen lines. I could hear a kitchen clock behind every single voice. Then the test went off the air. The river stayed on the tape. I can still hear it between the clicks."],["03","Basement inspection","ward","ward","Camera four. There\u2019s somebody in the waiting room again. I watched them get in the lift upstairs. According to the desk, they won\u2019t arrive for another eleven years. I\u2019ve left the door open."],["04","A second exposure","ward","watch","Hold that frame. Two drawers. Dark curtains. A radio. If you walk through the door, you\u2019ll swear it was always different. Write down the time before you turn away."],["05","Domestic service","hallD","loop","I put the receiver down and the corridor came back. Two copies of my office this time. Look for the number in the glass. The original has a red telephone, and just one clock."],["06","Exchange recording","copyA","copy","It\u2019s my own voice answering me. It knows I\u2019m about to test the other office. It says to go back to the version with the silver radio. Then it starts reciting my shopping list for tomorrow."],["07","Dry run","master","decision","On the first pass you choose the clean copy. On the second you open the transmitter. On the third you take the receiver off the hook. We keep cutting the tape. You keep finding more line."],["08","Certificate of destruction","vault","archive","We filed the quiet version as the master. In the morning there was no East Bank on the map. I went out to the bridge. It ended in a field. The recorder had kept every other version, every last door."],["09","Employee 0714","master","self","I left you the night shift so you could come looking for us. You\u2019ve just watched yourself come all this way. The rest is blank. Whatever you put here, that\u2019s what there will have been."]].map(([i,e,t,n,s])=>({id:i,title:e,room:t,shot:n,body:s,voice:s}));Ki.voice=Ki.body;var vo=[{title:"The morning bus",body:`The deck spits out a clean cassette. At six you leave your badge in the tray. The rain has stopped. A bus lets you on with the last of the schoolchildren. The driver knows your name.

You ask for East Bank, the stop outside your house. He reaches back without looking and gives you a book of old tickets. You know your mother\u2019s handwriting on the first one.

\u201CWhere do you keep getting these?\u201D he asks. \u201CHalden never had a river.\u201D`},{title:"Fringe reception",body:`Every window across town lights up in the same shade of blue. One by one, seven hundred and fourteen voices give their names and addresses over the emergency channel. The calls keep coming.

At sunrise a weather station three hundred miles inland receives your shift from beginning to end. By noon they have a return picture.

A technician opens a door in the weather station. You are on the other side, still holding down TRANSMIT.`},{title:"An answer for every house",body:`You take the private line. A woman asks if you can see the floodwater. The picture opens out into seven hundred and fourteen kitchens, each one a different morning.

Mara built a waiting room for every household that never answered the evacuation call. A master copy could save only one version. She kept the switchboard open so the others could answer for themselves.

You were the last line on hold. The kitchen clock behind your voice starts again. Someone at home says your name.

In an empty building the line counter rolls down to zero.`}],P1=Object.fromEntries(Ri.map(i=>[i.id,i])),Ph={survey:["Aerial photograph \u2022 Parcel 714","The river divides Halden in two. On the far bank somebody marked the roof of a little house in blue pencil. A row of houses on the west side has been cut away with a razor.",`EB 714    /    SURVEY COPY

27 OCT 1987
To the woman under the blue cross. Keep a line free for us. M.`],tin:["Lunch tin \u2022 M. Bell","A battered tin with a tea stain inside the lid. Under the lining you discover an envelope of long-distance telephone tokens, every one returned unused.",`EB 714    /    RELIEF FUND

Don\u2019t pay the exchange. The private line still connects when the town goes off the air.`],keepsake:["Enamel token \u2022 House key","A small oval tag on a broken chain. The paint on one edge has worn through. Your thumb fits the hollow perfectly.",`EB 714    /    HOUSEHOLD

Mara scratched a message beneath the number. \u201CTake all three proofs to Master Control. Answer the private line.\u201D`]},hf={log:["Night desk \u2022 Page 188",`27 OCT 1987  /  RIVER TEST
One witness reel was checked out by M. Bell, master control. Line mark EB. Nobody signed it back in.

27 OCT 1998  /  FINAL SHIFT
Worker 0714. Return the old reel under its original year. Power and intake complete the release for the Broadcast Wing.

The entries are written in the same ink. Both are still wet.`],schematic:["Workshop \u2022 Wiring card",`The night bus enters on the left and leaves at right. Turn the ceramic switches until a continuous path touches every brass contact. Leave the unused wire ends alone.

Only one good cartridge left in the parts drawer. Borrowed the others for the telephones.`],memo:["Kitchen notice \u2022 September 1998",`There is a lunch tin on the counter that belongs to a former member of staff. Could someone take it to her people? There\u2019s an address on the original city survey in Reception.

Six forwarding labels have been stuck over the word \u201Cformer\u201D.`],drift:["Field notebook \u2022 Receiver drift",`We lost the factory dial marks in the move. Use the carrier at 94.8 MHz.

EAST BANK   + 0.3 MHz
WEST BANK   \u2212 0.1 MHz

Save east before west. Adjust the phase until the two traces sit exactly on top of one another.

Strange thing. The east carrier is clearer with the antenna disconnected.`],score:["Studio A \u2022 Line sheet",`RIVER TEST  /  PRIVATE TAKE

1. Keep the announcer off all lines.
2. Send the incoming call to the recorder.
3. Feed the tape to the announcer\u2019s headphones only.
4. Put the alert tone on the public transmitter.

One source per destination. Listen for the second click after the signal clears.`],charter:["Inspection \u2022 Service lift",`Permit 16B. Two landings. Street level and roof access.

Someone scratched a third box into the metal. Through the scratches you can make out the words \u201CAwaiting replies\u201D. There is no button for the roof.`],scope:["Watch print \u2022 Camera 04",`A carbon copy of an exposure from the room across the tunnel. Written under it in fine capitals

DARK CURTAINS / TWO DRAWERS / RADIO
CLOCK / CHAIR / WINDOW

A shiny crescent in the corner of the frame is the back of your own head.`],patient:["Admittance slip \u2022 Patient 714",`The paper is a telephone bill.

SERVICE ADDRESS    EB / 714
LAST PAYMENT       OCT 1987
CALL DURATION      11 YEARS, 0 DAYS

The nurse has underlined the words \u201CDo not disturb\u201D. Something hard and enamelled rests beside the slip.`],census:["Index card \u2022 Clock offsets",`SOURCE runs twelve minutes behind the room clock. RETURN arrives seven minutes after the room clock. All exchanges are within the same hour.

Adjust ROOM first. The other two shafts still turn with it. The time in the Waiting Room is the reference.`],map:["City plan \u2022 1972 revision","A blue line wanders into Halden from the north, disappears beneath a neat strip of paper and resumes at the southern border. No river is listed in the key. The strip bears a 1998 copyright."],noteA:["Carbon receipt \u2022 Office A",`ONE KETTLE    /    3.95
BLACK TEA    /    0.65

One mug ring crosses the total. Someone pressed the carbon so hard you can read it through the desk.`],noteB:["Carbon receipt \u2022 Office B",`ONE KETTLE    /    3.95
BLACK TEA    /    0.65

You lift the receipt. The mug ring stays on the desk. It\u2019s the same crooked circle you remember from another shift.`],ledger:["Restricted Archive \u2022 Filing key",`An authorization key has four digits. First the two-digit frame number etched in the original office glass. Then the last digit after the decimal in each saved carrier, east before west.

Never reverse a frame when reading it in the glass.

A row of initials is crossed out. Every erasure is countersigned by operator 0714.`],switchboard:["Return register \u2022 M. Bell",`Two banks of recorded material pass through this station. Each reel is marked with a head and tail pulse. Join matching pulses from START to END, using every reel once. Read across both rows like a book.

There are two valid loops through the river check. Lay the inspection recording before the office call. It was the last day the town still had both banks.`]},_r=[[1,"dispatch","Answer the duty telephone in Reception.","The telephone is on the reception desk.","Listen to the overnight assignment before entering Administration."],[1,"drawer","Find a replacement cartridge in the Workshop.","Follow Administration from Reception.","Open the parts drawer in the Workshop opposite Electrical."],[1,"breaker","Restore the distribution panel in Electrical.","The wiring card in the Workshop explains the ceramic switches.","Turn the wire tiles to join the source and output through all brass contacts."],[1,"log","Check the original intake date in Security.","Security is beside Reception.","Find the night desk log. The old river test took place on 27 October 1987."],[1,"induction","Run the induction VCR in the Archive Office.","Walk past the Workshop to the Archive Office.","Look for the VCR at the back of the room."],[1,"reel1","Recover the intake cassette in the Archive Office.","Search beside your workstation.","Pick up the loose cassette marked EB."],[1,"request","Register the cassette at workstation 0714 in the Archive Office.","The year comes from the log. The bank is stamped on the tape.","Use 1987, east and return. The picture comes through on the other track."],[2,"drift","Read the field notebook in Receiver, off the Broadcast Wing.","The open passage leads past the Archive Office.","The handwritten sheet beside the radio gives both carrier offsets."],[2,"aerial","Tune both carriers at the Receiver radio.","Add each offset to the same reference frequency.","Store 95.1 east, then 94.7 west. Match phase by the two traces."],[2,"score","Retrieve the line sheet in the Recording Booth.","The room beyond Studio A contains the announcer\u2019s notes.","Find the cue sheet near the telephone."],[2,"mixer","Route the river test on the Studio A broadcast console.","Each destination accepts one signal.","Mute the microphone. Record the call, monitor the tape and send the tone to air."],[2,"transmission","Review the line monitor in Studio A.","A lamp on the other monitor came on as you finished the patch.","The line monitor has the second recording."],[2,"strip","Retrieve the damaged cassette in the Server Room.","Go toward the Service Lift, then turn into the Server Room.","Find the loose tape among the equipment."],[2,"relay","Restore the inspection footage at the Server Room terminal.","Match the end of each frame strip to the next one.","Use the cue-in and cue-out frames, beginning with leader."],[3,"scope","Take the Service Lift down. Find the watch print in Observation.","The inspection calls this floor the Waiting Room. It was never in the permit.","From the Lower Lift, Observation is the first door on the left. Read the camera print."],[3,"time","Inspect the stopped clock in the Waiting Room.","The Waiting Room is opposite Observation.","Count drawers and check the curtains and dresser before you leave. Inspect the clock."],[3,"compare","Compare the Waiting Room with camera 04 in Observation.","You need three changes between the print and the room you visited.","The curtains, the drawer count and the dresser appliance changed."],[3,"census","Find the clock offsets in Public Records.","Follow the Service Tunnel farther from the lift.","Open the index drawer. Note minus twelve and plus seven."],[3,"sync","Bring the three clocks into phase in the Timing Lab.","Use the Waiting Room time as the central reference.","Set room to 03:17 first. Then set source to 03:05 and return to 03:24."],[3,"playback","Play the reference deck in the Timing Lab.","The deck is receiving a feed from behind the far wall.","Operate the VCR in the Timing Lab to open Continuity."],[4,"redphone","Reassemble the call on the red telephone in Continuity.","A red phone is ringing beyond the Service Tunnel.","Rebuild the conversation by matching each question to its answer."],[4,"mirrorA","Read the origin mark in the glass of Office A.","The two offices branch off Continuity.","Check the reflection and remember the radio, telephone and clock count."],[4,"mirrorB","Read the origin mark in the glass of Office B.","Now compare the other copy of the same office.","The frame number is on the mirror. Look for different furniture."],[4,"origin","Use a radio in either office to isolate the original.","Recordings 05 and 06 describe the office Mara worked in.","Select the red phone, a single clock, the silver radio and frame 71."],[5,"ledger","Find the disposal ledger in the Restricted Archive.","A door has opened at the end of Continuity.","The filing key gives the order of the frame and carrier digits."],[5,"vault","Enter the authorization key at the Restricted Archive selector.","Remember the origin frame and the two recorded carrier frequencies.","Start with 71. East was 95.1, west was 94.7. Enter 7117."],[5,"reel8","Collect the white-leader cassette in the Restricted Archive.","The selector released a reel nearby.","Find the loose tape in the room with the keypad."],[5,"switchboard","Check the return register in the Splice Room.","The register counts calls the station failed to acknowledge.","Read the terminal in the room adjoining the archive."],[5,"splice","Join the eight recovered reels at the Splice Room deck.","From START to END, match letters on the reel ends.","Resolve the repeated contact by playing the inspection before the office call."],[6,"employee","Find the final cassette marked 0714 in Master Control.","Look beyond the newly released door.","Retrieve the tape with your employee number."],[6,"master","Select the master at the Master Control console.","A third route requires evidence from Reception, the Break Room and the Waiting Room.","Collect the survey, tin and enamel token, then answer the private line in Master Control."]],L1={2:"request",3:"relay",4:"playback",5:"origin",6:"splice"},xo={request:"01",transmission:"02",relay:"03",compare:"04",playback:"05",redphone:"06",origin:"07",reel8:"08",employee:"09"},Lh=["breaker","request","aerial","mixer","relay","compare","sync","redphone","origin","vault","splice","master"];function D1(){return{chapter:1,power:!1,tapes:[],secrets:[],history:{},done:{},hints:{},privateLine:!1}}function Ci(i,e){i.done[e]=!0,e==="breaker"&&(i.power=!0);for(let[n,s]of Object.entries(L1))s===e&&(i.chapter=Math.max(i.chapter,+n));let t=xo[e];t&&!i.tapes.includes(t)&&i.tapes.push(t)}function uf(i){let e=D1();for(let[t,n]of _r)t<i&&Ci(e,n);return e}var Ll=i=>_r.find(([,e])=>!i.done[e])||_r.at(-1);function $n(i){return Ll(i)[2]}function df(i,e=0){return Ll(i)[2+Math.max(0,Math.min(2,e))]}var Gt=(i,e,t)=>({type:"text",title:i,body:e,voice:t});function Pl(i){return{...i==="00"?Ki:yr.find(t=>t.id===i),type:"tape",tape:i}}function Dh(i,e){return Ci(i,e),xo[e]?Pl(xo[e]):Gt(...{breaker:["Mains online","The ceiling lights come on in a wave, beginning at the far end of the building. A printer in Security starts ticking.","Main supply restored. Night desk release required."],aerial:["Two carrier locks",`EAST 95.1 MHz  /  WEST 94.7 MHz

You hear what sounds like somebody pouring tea. The meter reads zero.`,"It\u2019s still hot. I made enough for two."],mixer:["Routing accepted","Public address carries a test tone. The other track carries the sound of somebody moving a chair. The line monitor has come on."],sync:["Reference acquired",`SOURCE 03:05  /  ROOM 03:17  /  RETURN 03:24

The VCR starts turning without a cassette in it. A strip of light appears under a blank wall in the Service Tunnel.`],vault:["Drawer release \u2022 7117","The selector has released the white-leader recording. A pencil rolls down the shelf, stops, and rolls back."],splice:["Master bus assembled","Eight reels threaded. The ninth position is occupied by your employee number. A door in the Splice Room opens.","Operator zero seven one four. Your shift is ready for review."]}[e])}function ff(i,e,t){return e!==Ll(i)[1]?Gt("Sequence interlock",$n(i)):e==="master"?![0,1,2].includes(t)||t===2&&(!i.privateLine||i.secrets.length!==3)?Gt("Private circuit closed","Three household proofs and a live private line required."):{type:"ending",ending:t,...vo[t]}:Lh.includes(e)?Dh(i,e):Gt("No input",$n(i))}function pf(i,e){let t=P1[e];if(!t)return Gt("No signal",$n(i));if(i.history[e]=(i.history[e]||0)+1,Ph[e]){i.secrets.includes(e)||i.secrets.push(e);let[n,s,r]=Ph[e];return{type:"inspect",id:e,title:n,body:s,back:r}}if(hf[e])return Ci(i,e),Gt(...hf[e]);if(e==="watch"){if(!i.power)return Gt("No power","The switch is on. The screen is cold.");let n=i.chapter>=3;return{...Gt("Camera 04 \u2022 Crossfeed",n?"A view from inside the wall of the Archive Office. You are leaning over the desk. Your hand has stopped halfway to the eject button.":"A white clock. Somebody knocks on the window, from inside the glass. The label says WAITING ROOM. There is no waiting room on the plan."),video:!0,room:n?"office":"ward",shot:n?"desk":"watch"}}if(e==="caller"){let n=i.done.mixer?"I can hear you playing the alert now. Did everybody go?":i.history.caller>1?"You called again. That means I didn\u2019t leave.":"Don\u2019t put me through to the street. I can hear my own windows rattling already.";return Gt("Incoming call \u2022 714",n,n)}if(e==="payphone"){let n=Object.keys(Ph).filter(r=>!i.secrets.includes(r)).map(r=>({survey:"Reception \u2022 River survey",tin:"Break Room \u2022 Keepsake tin",keepsake:"Waiting Room \u2022 Enamel token"})[r]);if(n.length)return Gt("Private exchange \u2022 Line 714",`Household proofs outstanding

`+n.join(`
`)+`

You can still go back through the lift.`,"One line left on hold. Please verify your address.");i.privateLine=!0;let s="Oh, thank goodness. Leave the line open. At the console, give every house its own answer.";return Gt("Private exchange \u2022 Return enabled",s,s)}if(e==="drawer")return Ci(i,e),Gt("Workshop \u2022 Cartridge 4A","You pocket the last good cartridge. A label inside the drawer reads NIGHT BUS. The distribution panel is across the hall in Electrical.");if(e==="time")return Ci(i,e),Gt("Stopped clock \u2022 03:17",`The second hand shivers against the same little scratch, over and over.

Your notes read WHITE CURTAINS / FOUR DRAWERS / LAMP. The chair, the window and the wall clock are still present.`);if(e==="mirrorA"||e==="mirrorB")return Ci(i,e),Gt("Origin glass \u2022 "+e.slice(-1),e==="mirrorA"?`ORIGIN  \u2022  FR 71
A silver radio, a red telephone and one clock. The chair is green.`:`ORIGIN  \u2022  FR 17
A black radio, a black telephone and two clocks. The chair is red.`);if((e==="dialA"||e==="dialB")&&(e="origin"),e==="dispatch"){let n=i.chapter>=4?"The call came from inside your kitchen. You can stop pretending to be an employee now.":i.done.dispatch?"The cartridge is in the Workshop. Your archive desk is through Administration.":"Final recovery order for operator zero seven one four. Nine cassettes. Restore mains before starting your shift. The spare cartridge is in the Workshop.";return Ci(i,e),Gt("Halden Municipal Television \u2022 Night duty",n+`

Collect the recordings and restore the master archive. Leave your identification in the return tray before you go home.`,n)}return i.done[e]?xo[e]?Pl(xo[e]):e==="induction"?Pl("00"):Lh.includes(e)?Dh(i,e):Gt(t.label,"Collected and logged at workstation 0714."):e!==Ll(i)[1]?Gt(i.power?"Sequence interlock":"Night supply disconnected",$n(i)):Lh.includes(e)?{type:"puzzle",puzzle:e,title:t.label,body:$n(i)}:e==="induction"?(Ci(i,e),Pl("00")):e==="reel1"||e==="strip"?(Ci(i,e),e==="reel1"?Gt("Intake cassette \u2022 EB","An East Bank return reel in a softened sleeve. The year has rubbed off. The original entry is in the Security log."):Gt("Damaged inspection tape","The splice has come loose in five places. The matching sections are still recoverable at the Server Room terminal.")):Dh(i,e)}var U1=Object.fromEntries(Ri.map(i=>[i.id,i])),Dl=15657422,N1=16761973,Ul=9961169;function mf(i){let{q:e,rand:t,box:n,tube:s,ball:r,tor:o,cable:a,mat:l,plane:c,label:h,decal:u,canvas:d,group:f,target:g,animate:x,solid:m,mk:p}=i,T=d(256,256,N=>{N.fillStyle="#e7d9b9",N.fillRect(0,0,256,256),N.translate(128,128),N.fillStyle="#231b17",N.textAlign="center",N.font="bold 28px Arial";for(let Q=0;Q<60;Q++)N.fillRect(-1,-122,Q%5?2:4,Q%5?5:12),N.rotate(Ye/30);for(let Q=1;Q<=12;Q++)N.fillText(Q,Math.sin(Q*Ye/6)*90,Math.cos(Q*Ye/6)*-90+10)});function y(N,Q,X,ie,se,re){let we=d(320,320,k=>{k.translate(160,160),k.fillStyle="#693b1e",k.beginPath(),k.arc(0,0,159,0,2*Ye),k.fill(),k.fillStyle="#c29858",k.beginPath(),k.arc(0,0,154,0,2*Ye),k.fill(),k.beginPath(),k.arc(0,0,143,0,2*Ye),k.clip(),k.rotate(ie),k.drawImage(T.image,-144,-144,288,288),k.strokeStyle="#27190f",k.lineWidth=8,k.beginPath(),k.moveTo(-62,-56),k.lineTo(0,0),k.lineTo(98,-51),k.stroke()}),Pe=u(we,!1,!0);Pe.side=qt,Pe.transparent=!1,Pe.alphaTest=.6,Pe.depthWrite=!0;let xe=p(new It(.61,.59,30,44)),Y=xe.attributes.position;for(let k=0;k<Y.count;k++){let w=Y.getX(k),P=Y.getY(k),z=Math.max(0,-P+.039),K=z/.334,V=se*Math.pow(K,1.78)*Math.exp(-138*(w-.047)**2);Y.setXYZ(k,w+.028*Math.sin(P*13),-.012*Math.cos(w*19)-z-V,.038-Math.max(0,P-.039)+.076*Math.sin(K*1.51)+.016*Math.sin(w*21+K*7))}xe.computeVertexNormals();let F=f(N,Q,X,0,()=>{i.mesh(xe,0,0,0,1,1,1,Dl,Pe),i.contact(0,-.027,-.087,.74,.542)});x(F,(k,w,P)=>{F.visible=P.chapter>=re})}let v=d(512,384,(N,Q,X)=>{N.fillStyle="#07130e",N.fillRect(0,0,Q,X);let ie=N.createRadialGradient(240,180,80,240,180,300);ie.addColorStop(0,"#3c695c"),ie.addColorStop(1,"#030904"),N.fillStyle=ie,N.fillRect(0,0,Q,X),N.strokeStyle="#739787",N.lineWidth=1.2,N.strokeRect(28,84,455,204),N.font="22px monospace",N.fillStyle="#bcffe1",N.fillText("MB / ARCHIVE",25,54),N.fillText("VTR 02",397,54),N.fillText("RETURN",30,344);for(let se=0;se<9;se++)N.fillStyle=se<6?"#9fd9b5":"#bd8c56",N.fillRect(308+se*19,325,16,19);N.beginPath(),N.strokeStyle="#d6ffdc",N.lineWidth=2.4;for(let se=28;se<482;se++)N.lineTo(se,193+Math.sin(se*.037)*Math.sin(se*.086)*t()*92);N.stroke();for(let se=0;se<384;se+=4)N.fillStyle="#080e0b5f",N.fillRect(0,se,512,1.2);for(let se=0;se<6600;se++)N.fillStyle=se%2?"#ffffff0c":"#00000023",N.fillRect(t()*512,t()*384,4,2)}),R=u(v,!0),C={value:0};R.onBeforeCompile=N=>{N.uniforms.monitorTime=C,N.fragmentShader=`uniform float monitorTime;
`+N.fragmentShader.replace("#include <map_fragment>",`
     vec2 coord=vMapUv;
     float roll=fract(monitorTime*.17+coord.x*.007);
     float edge=1.-smoothstep(0.,.028,abs(roll-coord.y));
     coord.x+=.012*edge*sin(coord.y*1550.);
     diffuseColor*=texture2D(map,coord);
     diffuseColor.rgb+=vec3(.04,.09,.07)*edge;
   `)};let D=l("led",{color:Ul},!0);function U(N,Q,X,ie=0,se=3,re=17,we="",Pe=!1){let xe=f(N,Q,X,ie,()=>{s(0,0,0,.58,.113,.58,3154974,"wood",0,Ne),o(0,0,.056,.561,.561,.6,fn,"chrome");let Y=p(new Qr(.257,40));i.mesh(Y,0,0,.059,1,1,1,Dl,u(T));let F=f(0,0,.064,0,()=>n(0,.069,0,.017,.153,.008,$e)),k=f(0,0,.072,0,()=>n(0,.103,0,.012,.209,.008,$e));if(F.rotation.z=-Ye*(se+re/60)/6,k.rotation.z=-Ye*re/30,s(0,0,.08,.031,.011,.031,dn,"metal",0,Ne),we==="time"){let w=f(0,0,.089,0,()=>n(0,.091,0,.005,.236,.006,dn));x(w,P=>{w.rotation.z=-2.74+.024*Math.sin(P*34)*Math.max(0,Math.sin(P*6.28))})}if(!we){let w=k.rotation.z;x(k,(P,z,K)=>{k.rotation.z=w-(K.chapter>=3?P*.044:0)-(K.event||0)*.52})}if(Pe){let w=f(0,-.141,0,0,()=>{r(.018,-.2,.031,.138,.614,.073,12099966,"wood"),r(-.096,-.16,.021,.052,.39,.051,6375469,"wood"),a([[.047,-.07,.058],[.038,-.29,.067],[.026,-.51,.053]],.009,3482908)});x(w,(P,z,K)=>{w.scale.y=K.chapter>1?.92+.12*Math.sin(P*.68+N):.07})}});we&&g(we,xe,0,0,.08,.36)}function M(N,Q,X,ie=0,se="VHS"){return f(N,Q,X,ie,()=>{n(0,.024,0,.307,.047,.177,1381141,"metal");for(let re of[-1,1])n(re*.095,.05,0,.068,.005,.095,at),s(re*.095,.054,0,.057,.004,.057,Ht),s(re*.095,.057,0,.027,.005,.027,$e);h(se,0,.051,0,.111,.069,"#d6c7a3","#3e221c",!1,-Ne),n(0,.019,.088,.292,.033,.009,3486251),h("MUNICIPAL   /   "+se,0,.021,.094,.26,.024,"#cabe9e","#19120b")})}function _(N,Q,X,ie=0,se=!1){return f(N,Q,X,ie,()=>{let re=se?13879729:3289904;n(0,.044,0,.433,.088,.423,$e),n(0,.318,0,.671,.517,.492,re,"metal"),n(0,.318,-.289,.47,.384,.193,re,"metal"),n(0,.331,.248,.585,.428,.045,$e);let we=p(new It(.543,.386,12,9)),Pe=we.attributes.position;for(let xe=0;xe<Pe.count;xe++)Pe.setZ(xe,.013-.137*Pe.getX(xe)**2-.24*Pe.getY(xe)**2);we.computeVertexNormals(),i.mesh(we,0,.331,.279,1,1,1,Dl,R);for(let xe=-7;xe<=7;xe++)n(xe*.031,.134,-.386,.011,.069,.008,$e);for(let xe=0;xe<4;xe++)n(.119+xe*.041,.096,.25,.029,.017,.018,at);if(r(.282,.096,.251,.012,.009,.01,Ul,"lit"),h("MB   509",-.196,.096,.253,.132,.038,"#161612","#ebe0b7"),se){n(0,.029,.434,.596,.051,.211,Ht);for(let xe=0;xe<4;xe++)for(let Y=0;Y<14;Y++)n((Y-6.5)*.038,.063,.362+.045*xe,.034,.019,.038,Y%6?Jt:at)}})}function I(N,Q,X,ie=0,se=Jt){f(N,Q,X,ie,()=>{n(0,.15,0,.642,.295,.201,se,"metal"),n(0,.151,.101,.605,.239,.009,$e);for(let re=0;re<10;re++)n(-.159,.052+re*.022,.111,.252,.006,.008,at,"metal");h("  88   94   99   105  ",.147,.202,.111,.26,.064,"#6e431d","#fdda99",!0);for(let re=0;re<3;re++)s(.067+re*.078,.108,.121,.063,.041,.063,re===2?Jt:at,"metal",0,Ne);s(-.26,.44,0,.008,.487,.008,Jt,"metal",0,0,.21)})}function L(N,Q,X,ie=0,se=$e){f(N,Q,X,ie,()=>{n(0,.048,0,.318,.09,.274,se,"metal"),f(0,.105,0,0,()=>{n(0,0,0,.293,.051,.243,se);for(let re=-1;re<2;re++)for(let we=0;we<4;we++)n(re*.033,.036,.002+we*.029,.029,.024,.024,Ht)},.31),n(0,.197,-.092,.342,.057,.065,se);for(let re of[-1,1])r(re*.146,.175,-.093,.113,.12,.105,se);a([[-.17,.16,-.087],[-.264,.1,-.03],[-.177,.02,.092],[-.226,.019,.137],[-.37,.02,.046],[-.22,.026,-.159],[-.14,.01,-.11]],.009)})}function G(N,Q,X,ie=0,se="",re=!1,we=!1){f(N,Q,X,ie,()=>{if(n(0,.004,0,.281,.008,.372,re?Dl:15194542),h(se,0,.009,-.132,.246,.045,re?"#e8dcc0":"#d8caa7","#352e28",!1,-Ne),re){let xe=d(240,248,(Y,F,k)=>{Y.fillStyle="#988e73",Y.fillRect(0,0,F,k);for(let w=0;w<96;w++)Y.fillStyle=w%2?"#574d40":"#cec29b",Y.fillRect(t()*240,60+t()*95,t()*31,t()*84);Y.strokeStyle="#e0d8bc",Y.lineWidth=6,Y.beginPath(),Y.moveTo(85,248),Y.bezierCurveTo(24,140,237,148,89,0),Y.stroke(),we&&(Y.fillStyle="#5d5146",Y.fillRect(43,107,30,23),Y.strokeStyle="#3f3329",Y.lineWidth=2,Y.strokeRect(43,107,30,23),Y.strokeStyle="#143d95",Y.lineWidth=4,Y.lineCap="round",Y.beginPath(),Y.moveTo(46,103),Y.lineTo(55,113),Y.lineTo(68,131),Y.moveTo(68,106),Y.lineTo(57,119),Y.lineTo(46,128),Y.stroke()),Y.strokeStyle="#312e23",Y.lineWidth=3,Y.strokeRect(8,8,224,232)});c(0,.01,.028,.246,.242,u(xe),0,-Ne)}else for(let xe=0;xe<12;xe++)n(0,.009,-.083+xe*.02,.114+t()*.117,.001,.005,5525057);we&&h("EB 714",0,-.002,0,.153,.065,"#b5a689","#7b2014",!1,Ne,0,Ye)})}function W(N,Q,X,ie=0){f(N,Q,X,ie,()=>{n(0,.148,0,.679,.283,.433,2435108,"metal"),n(0,.162,.225,.447,.111,.024,$e),h("IN  03:17:00",.159,.079,.224,.179,.044,"#050d0a","#6effa4",!0);for(let se=0;se<6;se++)n(se*.049-.269,.075,.231,.041,.036,.033,se?at:dn,"metal");for(let se=0;se<16;se++)n(-.25+se*.031,.293,0,.009,.003,.29,$e)})}function J(N,Q,X,ie,se=0){let{kind:re,label:we}=U1[N],Pe={deck:[.94,.674],radio:[.882,.341],object:[.275,.245],terminal:[.901,.79],monitor:[.934,.723],console:[1.72,.91],phone:[.478,.404],tape:[.42,.24]}[re];Pe&&i.contact(Q,X-.001,ie,...Pe,se);let xe=.13,Y=.29,F=0,k=f(Q,X,ie,se,()=>{if(re==="tape"&&(M(0,0,0,0,{reel1:"IN 01",employee:"0714",reel8:"08",strip:"ERR"}[N]),xe=.04),(re==="note"||re==="photo")&&(G(0,0,0,0,we,re==="photo",N==="survey"),xe=.024),re==="radio"&&I(0,0,0,0,N==="dialB"?$e:Jt),re==="phone"&&L(0,0,0,0,N==="redphone"?dn:$e),(re==="monitor"||re==="terminal")&&(_(0,0,0,0,re==="terminal"),xe=.312,Y=.43,F=.233),re==="deck"){W(0,0,0);let w=M(0,.131,.339,0,"VTR");x(w,(P,z,K)=>{w.position.z=.317-(K.inserted?.[N]||0)*.259}),F=.19,Y=.353}if(re==="object"){let w=N==="tin",P=w?.193:.133,z=w?.131:.029;s(0,z*.5,0,P,z,P,w?Jt:fn,"chrome"),s(0,z,0,P*1.05,.018,P*1.05,w?dn:Ds,"metal"),h("MB",0,z+.011,0,P*.63,P*.37,w?"#5e2219":"#243925","#edddac",!1,-Ne),h("EB 714",0,-.002,0,P*.81,P*.35,"#dfd0af","#6c2b1b",!1,Ne,0,Ye),xe=z*.5}if(re==="keypad"||re==="breaker"){let w=re==="breaker";if(n(0,0,0,w?1.18:.45,w?1.42:.69,.23,7764336,"metal"),n(0,0,.127,w?1.05:.362,w?1.305:.596,.025,$e,"metal"),w){for(let P=-2;P<=2;P++)for(let z=-1;z<=1;z++){n(P*.184,z*.314,.148,.122,.247,.059,Jt);let K=n(P*.184,z*.314,.196,.074,.074,.077,z?$e:dn,"metal");x(K,(V,S,de)=>{K.position.y=z*.314+(de.power?.051:-.051)}),n(P*.184,z*.314+.136,.157,.032,.011,.012,Ul,"lit")}h("DISTRIBUTION   /   SERVICE",0,.56,.148,.86,.092,"#3e2e0a","#e8bc5b")}else{for(let P=-1;P<=1;P++)for(let z=0;z<=3;z++)n(P*.088,.092-z*.084,.17,.067,.061,.057,Ht);h("LOCK",0,.201,.156,.312,.099,"#16100a","#e58a55",!0)}xe=0,Y=w?.67:.31,F=.167}if(re==="console"){n(0,.083,0,1.301,.163,.771,at,"metal");for(let w=-6;w<=6;w++){let P=w*.091;n(P,.167,.121,.012,.008,.326,$e),n(P,.186,.01+t()*.23,.064,.042,.039,w%3?Ht:dn);for(let z=0;z<3;z++)s(P,.184,-.119-z*.071,.047,.042,.047,z===1?at:$e);n(P,.174,-.319,.032,.01,.043,w%3?Ul:N1,"lit")}Y=.57,F=.092}if(re==="drawer"){let w=m(0,0,1.01,.666),P=w.x1,z=w.z2;n(0,.001,-.03,1.01,1.47,.615,6713444,"metal");for(let K=-2;K<=2;K++){let V=f(0,K*.284,.25,0,()=>{if(n(0,0,0,.962,.273,.083,Jt,"metal"),n(0,0,.092,.27,.051,.089,$e),h("INDEX   /   "+(K+3),0,.088,.043,.241,.059,K===1?"#ddc98d":"#a5977d","#311c0b"),K===1){n(0,-.114,-.212,.961,.033,.389,$e);for(let S=0;S<11;S++)n(0,-.047,-.097-S*.019,.832,.15,.017,S%2?Ht:bn)}});K===1&&x(V,(S,de,fe)=>{let O=.346*(fe.drawers?.[N]||0);V.position.z=.25+O,se===-Ne?w.x1=P-O:w.z2=z+O})}xe=.28,F=.31,Y=.5}if(re==="mirror"){if(n(0,0,0,1.36,1.77,.097,7359535,"wood"),e>=2){let P=[0,0,320,448,640][e],z=new go(p(new It(1.23,1.63)),{clipBias:.002,textureWidth:P,textureHeight:P,multisample:0,color:12901855});z.getRenderTarget().texture.type=un,f(0,0,.052).add(z)}let w=d(512,640,(P,z,K)=>{e>=2&&(P.globalAlpha=.325);let V=P.createLinearGradient(0,0,260,640);V.addColorStop(0,"#303939"),V.addColorStop(.5,"#8c9b99"),V.addColorStop(1,"#273530"),P.fillStyle=V,P.fillRect(0,0,z,K),P.globalAlpha=1;for(let S=0;S<2700;S++)P.fillStyle=t()>.5?"#dff8ff12":"#151e1910",P.fillRect(t()*z,t()*K,t()*6,t()*21);P.font="italic bold 43px Georgia",P.fillStyle="#0d1716",P.textAlign="center",P.shadowColor="#d4e2de",P.shadowBlur=13,P.fillText("ORIGIN  \u2022  FR "+(N==="mirrorA"?"71":"17"),256,340)});c(0,0,.059,1.226,1.63,u(w,!0,e>=2)),n(0,0,.067,1.234,1.636,.012,12639960,"glass"),xe=0,F=.088,Y=.62}});return g(N,k,0,xe,F,Y),k}return{prop:J,clock:U,foldedClock:y,crtSet:_,radio:I,phone:L,tape:M,osc:W,paper:G,tick(N){C.value=N}}}function gf(i,e,t){let{rand:n,q:s,box:r,tube:o,tor:a,ball:l,leaf:c,group:h,cable:u,mesh:d,mk:f,mat:g,plane:x,canvas:m,decal:p,label:T,solid:y,target:v,animate:R}=i,{prop:C,clock:D,paper:U,osc:M,crtSet:_,phone:I,radio:L,tape:G}=e,{id:W,cx:J,cz:N,x1:Q,x2:X,z1:ie,z2:se}=t;function re(O,q,ce,H,...te){return h(O,0,q,ce,()=>{y(0,0,H,.94),r(0,.74,0,H,.08,.94,9989443,"wood"),r(0,.53,-.364,H-.12,.42,.058,bn,"wood");for(let pe of[-1,1])r(pe*(H*.5-.096),.341,0,.12,.68,.817,6113591,"wood"),r(pe*(H*.5-.096),.052,0,.154,.104,.882,$e,"metal");let he=(H-.28)/Math.max(1,te.length);if(te.forEach((pe,A)=>{if(!pe)return;let b=(A-(te.length-1)*.5)*he;typeof pe=="function"?pe(b):C(pe,b,.782,["relay","switchboard","request"].includes(pe)?-.088:.03),(pe===de||pe===K||pe===V)&&i.contact(b,.781,0,pe===de?.405:.868,pe===de?.404:.725)}),!te.length)for(let pe=0;pe<4;pe++)U((n()-.5)*(H-.4),.782+.013*pe,(n()-.5)*.44,n()-.5,"ARCHIVE    /    MB");u([[H*.211,.78,-.34],[.2,.72,-.514],[-.371,.018,-.619],[-.778,.015,-.42],[-.74,.013,.238]])})}function we(O,q,ce=0,H=Ds){return h(O,0,q,ce,()=>{y(0,0,.527,.596),r(0,.44,0,.57,.081,.55,3681056,"wood"),r(0,.493,.012,.532,.054,.473,H,"cloth");for(let he of[-1,1])r(he*.231,.5,-.227,.041,.989,.057,bn,"wood"),r(he*.24,.221,.217,.046,.437,.055,bn,"wood"),r(he*.232,.21,0,.027,.032,.458,bn,"wood");for(let he=0;he<3;he++)r(0,.718+.111*he,-.224,.49,.063,.049,bn,"wood")})}function Pe(O,q,ce,H=1,te=4346695){h(O,0,q,ce,()=>{let he=H*.721+.27;y(0,0,he,.84),r(0,.21,0,he,.304,.813,te,"cloth"),r(0,.56,-.31,he,.93,.221,te,"cloth",0,-.1);for(let pe of[-1,1]){r(pe*(he*.5-.081),.478,0,.162,.414,.849,te,"cloth"),o(pe*(he*.5-.081),.66,0,.164,.834,.163,te,"cloth",0,Ne);for(let A of[-1,1])o(pe*(he*.5-.154),.065,A*.297,.083,.125,.074,at,"metal")}for(let pe=0;pe<H;pe++){let A=(pe-(H-1)/2)*.702;r(A,.388,.079,.687,.159,.677,te,"cloth"),l(A,.454,.079,.699,.075,.655,te,"cloth"),r(A,.731,-.193,.69,.602,.178,te,"cloth",0,-.09);for(let b of[-1,1])l(A+b*.164,.778,-.102,.035,.035,.014,2634539)}})}function xe(O,q,ce=0,H=!1,te=1.72){h(O,0,q,ce,()=>{y(0,0,te,.61);for(let he of[-1,1])for(let pe of[-1,1])r(he*(te*.5-.026),1.19,pe*.268,.044,2.36,.044,at,"metal");for(let he=0;he<6;he++)r(0,.125+he*.437,0,te,.04,.58,Jt,"metal");if(H){r(0,1.194,-.043,te-.09,2.13,.486,$e,"metal");for(let he=0;he<11;he++){let pe=.228+he*.19;r(0,pe,.242,te-.153,.17,.073,he%3?at:$e,"metal");for(let A=0;A<6;A++)r(-te*.22,pe+.057-A*.023,.283,te*.24,.008,.009,$e);for(let A=0;A<4;A++)r(te*.165+A*.047,pe,.283,.02,.014,.017,n()>.3?9757864:dn,"lit")}i.detail(()=>{for(let he=0;he<4;he++)u([[-.1,.24+he*.46,.3],[-.15,.128+he*.46,.394],[.095,.162+he*.46,.44],[.153,.65+he*.431,.301]],.012,he%2?$e:dn)})}else for(let he=0;he<5;he++){let pe=.059;for(;pe<te-.25;){let A=Math.min(te-pe-.045,.23+n()*.289),b=.175+n()*.159,$=.149+he*.437+b*.5,le=n()*.036;r(-te/2+pe+A*.5,$,le,A,b,.456,[10848610,11836018,8417874,12036748][he%4]),r(-te/2+pe+A*.5,$+b*.48,le,A+.012,.034,.471,6116165),r(-te/2+pe+A*.5,$,le+.231,.126,.073,.009,Ht),r(-te/2+pe+A*.5,$,le+.238,.077,.017,.004,$e),pe+=A+.017}}})}function Y(O,q){h(O,0,q,0,()=>{y(0,0,.414,.414),o(0,.24,0,.412,.471,.412,5848366,"metal"),o(0,.469,0,.467,.065,.467,6376503,"metal"),o(0,.503,0,.404,.016,.404,2694420);for(let ce=0;ce<19;ce++){let H=n()*Ye*2,te=.56+.69*n();o(.164*Math.sin(H),.435+te*.5,.164*Math.cos(H),.013,te,.013,5134632,"solid",H,.28),c(.358*Math.sin(H),.455+te,.358*Math.cos(H),.189,.706,.057,ce%3?2507556:4677683,"solid",H,.974)}})}function F(O,q,ce){o(O,q+.024,ce,.28,.045,.28,fn,"chrome"),o(O,q+.267,ce,.041,.471,.041,fn,"chrome");let H=f(new bi(.112,.199,.261,20));d(H,O,q+.46,ce,1,1,1,9794634,"cloth"),a(O,q+.332,ce,.416,.416,.23,fn,"metal",0,Ne)}function k(O,q){let ce="box:"+W,H=h(O,0,q,0,()=>{i.contact(0,.008,0,1.083,.889),r(0,.234,0,.598,.468,.521,11896923),r(0,.459,0,.611,.028,.533,12489829),r(0,.241,0,.105,.478,.535,9793864),T("RECORDS",.136,.198,.265,.237,.106,"#cec1a8","#31271b")}),te=y(O,q,.616,.54);te.id=ce;let he=v(ce,H,0,.26,0,.387);R(H,(pe,A,b)=>{let $=b.boxes?.[ce]||{x:O,z:q};H.position.x=he.x=$.x,H.position.z=he.z=$.z,te.x1=$.x-.308,te.x2=$.x+.308,te.z1=$.z-.27,te.z2=$.z+.27})}function w(O,q,ce){h(O,2.439,q,ce,()=>{r(0,0,0,.763,.763,.066,at,"metal"),o(0,0,.034,.677,.034,.677,$e,"metal",0,Ne);let H=h(0,0,.061,0,()=>{for(let te=0;te<4;te++)l(.165*Math.cos(te*Ne),.165*Math.sin(te*Ne),0,.287,.118,.044,Jt,"metal",0,0,te*Ne+.25)});R(H,(te,he,pe)=>{H.rotation.z=te*(pe.power?2.3:.16)}),a(0,0,.084,.702,.702,.535,at,"metal");for(let te=-3;te<=3;te++)r(0,te*.084,.093,.67,.013,.018,Jt)})}function P(O,q,ce=0){h(O,0,q,ce,()=>{y(0,0,.793,.628),r(0,.78,0,.79,1.56,.594,Ds,"metal");for(let H=0;H<4;H++)r(0,.224+H*.367,.304,.734,.344,.025,7501420,"metal"),r(0,.262+H*.367,.328,.223,.06,.021,Ht),r(0,.164+H*.367,.346,.236,.047,.059,at,"metal")})}function z(){let O=(q,ce)=>{let H=h(0,0,0,0,q);R(H,(te,he,pe)=>{H.visible=pe.shot==="watch"===ce})};h(50.836,1.733,-3.85,-Ne,()=>{r(0,0,-.027,3.72,2.436,.095,5464672),r(0,0,.041,3.518,2.244,.055,15268095,"lit"),r(0,0,.096,.095,2.26,.065,at),r(0,.236,.094,3.58,.077,.055,at),o(0,1.262,.212,.029,4,.026,at,"metal",0,0,Ne);for(let q of[!1,!0])O(()=>{let ce=g("drape"+q,{color:q?2894884:13621209,side:qt,transparent:!0,opacity:q?.94:.725,depthWrite:!1,roughness:.89,emissive:q?0:4214096,emissiveIntensity:.99});for(let H of[-1,1]){let te=f(new It(2.11,2.93,40,14)),he=te.attributes.position;for(let pe=0;pe<he.count;pe++){let A=he.getX(pe),b=he.getY(pe);he.setXYZ(pe,A*(1.03-b*.074),b+.031*Math.sin(A*14),.077*Math.sin(A*29+b*.44)+.066*Math.cos(A*11+b*.515))}te.computeVertexNormals(),d(te,H*.99,-.204,.284,1,1,1,Ht,ce)}},q)}),h(49.849,0,-6.561,-Ne,()=>{y(0,0,1.841,.76),r(0,.529,0,1.801,1.01,.715,4795419,"wood"),r(0,1.056,0,1.863,.079,.757,bn,"wood");for(let q=0;q<2;q++)O(()=>{let ce=q?2:4;for(let H=0;H<ce;H++){let te=.062+(H+.5)*.94/ce;r(0,te,.37,1.694,.913/ce,.041,7557173,"wood");for(let he of[-1,1])l(he*.46,te,.413,.071,.069,.071,fn,"chrome")}q?L(.27,1.095,0):F(.45,1.095,0)},!!q);C("patient",-.48,1.096,.128)}),we(49.75,-3.3,-Ne),D(50.836,2.12,-7.421,-Ne,3,17,"time"),re(46.5,-8.19,0,1.92,"keepsake",q=>{for(let ce=0;ce<4;ce++)r(q,.832+ce*.071,0,.456,.069,.348,ce%2?bn:Ds,"cloth")})}let K=O=>_(O,.782,0),V=O=>M(O,.782,0),S=O=>G(O,.781,0,.19),de=O=>F(O,.782,0);function fe(O,q,ce,H,te,he){let pe=H*.832+.154;for(let A=0;A<te;A++){let b=q+.631*A;r(O,b-.024,ce,pe,.043,.692,at,"metal");for(let $=0;$<H;$++)_(O+($-(H-1)*.5)*.832,b,ce)}for(let A=0;A<=H;A+=2){let b=O+(A-H*.5)*.832;r(b,(q+te*.635)/2,ce-.355,.056,q+te*.635,.076,$e,"metal"),r(b,q-.08,(ce+he)*.5,.058,.09,ce-he+.15,$e,"metal"),q>.9&&he<0&&r(b,(q-.08)/2,ce+.23,.053,q-.08,.055,at,"metal")}}switch(W){case"lobby":Pe(-3.716,.746,0,3,5728856),Pe(-5.964,1.111,.47),Y(-1.848,.427);for(let O=0;O<4;O++){let q=-5.154+O*.887;i.contact(q-.057,2.064,.089,.923,.925,0,!0),D(q,2.115,.117,0,10,9+O,"",!0)}e.foldedClock(-3.01,.504,1.154,-.61,.161,2),e.foldedClock(-4.406,.504,1.154,.419,.07,3);{let O=h(-3.72,.767,.79,.147,()=>{D(0,0,0,0,11,57)},-.463,-.481);R(O,(q,ce,H)=>{O.visible=H.chapter>=2})}h(1.843,0,2.753,-.24,()=>{y(0,0,1.825,1.05),r(0,.531,0,1.765,1.063,.992,7557947,"wood");for(let O=-11;O<=11;O++)r(.075*O,.503,.497,.062,.88,.039,6701350,"wood");r(0,.086,0,1.797,.171,1.056,4337953,"wood"),r(0,.983,0,1.827,.104,1.039,bn,"wood"),r(0,1.072,0,1.923,.087,1.073,11571816,"wood"),r(0,.731,.529,1.205,.271,.026,fn,"chrome"),T("RECEPTION",0,.731,.544,1.153,.225,"#3c2e20","#c9b182");for(let O of[-1,1])for(let q of[-1,1])l(O*.551,.731+q*.078,.546,.017,.017,.013,fn,"chrome");C("dispatch",-.486,1.117,.112,-.084),C("survey",.503,1.117,.065,.137),i.contact(0,1.116,.238,.348,.348),o(0,1.136,.238,.213,.044,.213,$e),o(0,1.158,.238,.216,.011,.216,fn,"chrome"),l(0,1.174,.238,.181,.114,.181,fn,"chrome"),o(0,1.246,.238,.033,.07,.033,at,"metal")}),re(-4.596,2.674,-.105,1.932,de,O=>{U(O,.783,.086,.13,"MUNICIPAL"),U(O+.138,.793,.105,-.31,"DAILY   TIMES"),o(O-.313,.898,-.024,.151,.229,.151,Ht),o(O-.313,1.013,-.024,.126,.003,.126,4205081),a(O-.392,.895,-.024,.131,.147,.251,Ht),i.contact(O-.313,.781,-.024,.219,.213)}).scale.y=.757;for(let O=0;O<4;O++)U(-7.02-.213*O,.003+.009*O,2.96+.14*O,O*.541,"ARCHIVE");h(-9.881,1.561,2.244,Ne,()=>T("MUNICIPAL    BROADCASTING",0,0,0,3.8,.352,"#34473d","#c0bb9a")),Pe(-10.23,3.24,Ne,2),Pe(-10.23,5.54,Ne,2),Y(-9.761,7.22),k(-7.247,5.348),P(-6.608,7.527,Ye),P(-5.74,7.527,Ye);break;case"security":re(7.515,1.112,0,4.923,K,"watch","log",de),fe(7.234,1.451,.914,4,1,.127),we(8.326,2.661,2.63),P(4.16,7.35,Ye),P(5,7.35,Ye),k(6.7,6.41),xe(10.386,3.48,-Ne,!0),w(10.877,6,-Ne);break;case"workshop":re(6.3,-6.014,0,5.2,V,"schematic",de,V),C("drawer",9.975,.748,-3.39,-Ne),xe(4.83,-.795,Ye),xe(6.7,-.795,Ye),k(8.631,-1.53);for(let O=0;O<8;O++)a(4+O*.628,1.995,-6.811,.471,.471,.549,O%2?dn:$e,"cloth");break;case"electrical":C("breaker",-10.718,1.469,-3.613,Ne);for(let O=-1;O<=1;O+=2)xe(-10.339,-3.581+2.133*O,Ne,!0),xe(-6.61,-3.526+2.68*O,O<0?0:Ye,!0,3.727),u([[-10.31,.063,-3.48],[-8,.02,-3.19+O*.689],[-6.7,.014,-4.19+O*.97],[-5,.046,-3.56+O*2.267]],.043);w(-5.86,-6.84,0);break;case"break":re(-6.9,-10.69,0,2.997,"memo",O=>I(O,.783,0),"tin"),we(-6.13,-9.62,Ye),we(-7.99,-11.763),Pe(-10.16,-10.154,Ne,3,6570302),D(-6.224,2.1,-13.803),re(-6.93,-13.218,0,4.4,de,O=>L(O,.78,0),V),Y(-3.59,-7.82);break;case"office":re(6.69,-12.32,0,4.529,"induction","request","reel1",de),T("RESTORATION    /    0714",6.59,2.184,-13.866,2.883,.281),we(8.33,-11.04,2.78),P(9.23,-13.426),P(10.12,-13.426),re(5.412,-8.151,Ye,3.427),Y(10.164,-7.923),D(10.847,2.04,-10.1,-Ne,3,17);break;case"receiver":re(-6.47,-19.412,0,4.965,V,"aerial","drift",K);for(let O=0;O<3;O++)xe(-10.26,-15.523-O*1.94,Ne,!0);re(-6.3,-14.891,Ye,3.736,V,K,V),k(-3.58,-14.878);break;case"studio":re(6.62,-19.678,0,5.642,V,"mixer","transmission",K),fe(6.62,1.714,-23.412,6,1,-23.888),y(6.62,-23.412,5.149,.713);for(let O=0;O<2;O++)we(5.08+O*2.75,-18.38,Ye),xe(4.62+O*3.64,-14.679,Ye,!0,2.15);for(let O=0;O<24;O++)r(10.77,1.513,-23.413+O*.38,.186,2.644,.32,4273971,"cloth");T("ON   AIR",6.52,2.71,-23.77,1.48,.331,"#841d14","#ffd7a1",!0);break;case"booth":re(6.86,-27,0,3.51,"caller",O=>{o(O,.794,0,.277,.023,.277,$e),o(O,1.041,0,.029,.511,.029,at,"metal"),l(O,1.31,0,.132,.241,.161,$e,"cloth")},"score"),we(6.53,-25.977,Ye);for(let O=0;O<11;O++)r(2.849+O*.703,1.468,-29.748,.635,2.24,.21,6310715,"cloth");w(10.824,-26.9,-Ne);break;case"server":for(let O=0;O<3;O++)for(let q=0;q<2;q++)xe(-9.412+q*3.05,-28.85+O*1.952,Ne,!0);re(-6.251,-21.911,Ye,4.293,"relay","strip",V),k(-3.875,-28.661);break;case"lift":case"lower":{for(let ce of[-1,1])r(J+1.849*ce,1.515,N,.092,2.91,3.784,at,"metal"),r(J+1.734*ce,.974,N,.121,.092,3.65,Jt,"chrome");let O=W==="lift"?"lift:down":"lift:up",q=h(J,1.363,W==="lift"?ie+.15:se-.15,W==="lift"?0:Ye,()=>{r(0,0,0,.488,.748,.146,Jt,"metal"),T(W==="lift"?"B4":"G",0,.151,.079,.291,.169,"#150b04","#f59d51",!0),o(0,-.117,.094,.134,.049,.134,fn,"chrome",0,Ne)});v(O,q,0,-.09,.118,.37),W==="lower"&&re(38.807,2.437,Ne,1.397,"charter");break}case"observation":re(33.517,-5.819,0,4.211,K,"compare","scope",K),we(34.629,-4.496,2.67);for(let O=0;O<4;O++)xe(29.673,-6.821+O*1.671,Ne,!0,1.42);P(31.988,-.54,Ye),P(33,-.54,Ye),w(35.324,-.124,Ye);break;case"ward":z();break;case"records":for(let O=0;O<3;O++)for(let q=0;q<3;q++)P(30.481+q*.89,-14.925+O*2.478);C("census",33.302,.749,-12.456),re(35.452,-14.828,0,2.563,"map",de),k(35.539,-9.571);break;case"lab":re(46.811,-14.381,0,4.913,"sync","playback",V);for(let O=0;O<5;O++)D(44.942+O*.929,2.041,-15.876,0,3+O,17+O*7);re(46.887,-9.984,Ye,4.426,V,K,V),xe(50.277,-12.074,-Ne,!0);break;case"copyA":case"copyB":{let O=W==="copyB",q=O?"B":"A";re(J,N-.763,0,3.821,ce=>I(ce,.781,0,0,O?$e:dn),"note"+q,"dial"+q),we(J+.388,N+.439,Ye,O?9644058:Ds),C("mirror"+q,J,1.616,ie+.149),D(J-1.638,1.953,ie+.136),O&&D(J+1.638,1.953,ie+.136),Pe(J,N+3.673,Ye,3),P(J+2.9,ie+.63),Y(J-2.822,N+3.356);break}case"vault":C("vault",34.432,1.42,-33.768);for(let O=0;O<4;O++)for(let q=0;q<2;q++)xe(29.724+q*2.72,-32.74+O*1.959,Ne);re(35.834,-26.742,Ye,3.671,"ledger","reel8",S),xe(37.49,-33.215),k(36.37,-31.441);break;case"splice":re(45.79,-29.547,0,4.851,V,"splice","switchboard",de);for(let O=0;O<4;O++)xe(50.326,-32.827+O*2.091,-Ne,O%2);we(44.813,-28.111,Ye),re(43.009,-25.988,Ye,4.32,V,O=>L(O,.782,0),V);break;case"master":re(40,-38.842,0,6.983,K,"employee","master","payphone",K);for(let O of[-1,1]){for(let q=0;q<5;q++)xe(40+9.727*O,-42.877+q*1.96,-Ne*O,!0);for(let q=0;q<3;q++)xe(40+6.557*O,-42.877+q*1.96,-Ne*O,!0);for(let q=0;q<3;q++)a(40+O*(3.984+q*2),.177,-35.336,1.331,1.331,1.331,$e,"cloth",0,Ne)}fe(40,.635,-43.27,8,3,-43.879),y(40,-43.27,6.82,.714),T("MASTER   TRANSMISSION",40,2.846,-43.684,3.679,.244,"#420c08","#ffb582",!0);break;default:W==="hallD"&&re(38.744,-17.631,Ne,1.568,"redphone");for(let O=0;O<3;O++){o(J-1.674+O*.164,2.849,N,.096,se-ie,.096,O===1?bn:at,"metal",0,Ne);for(let q=ie+.981;q<se;q+=3.12)o(J-1.674+O*.164,2.849,q,.123,.18,.123,$e,"metal",0,Ne)}for(let O=0;O<16;O++){let q=J+(n()>.5?1:-1)*(1.32+n()*.251);r(q,.004,ie+n()*(se-ie),.104+n()*.23,.006,.189,n()>.6?Ht:Jt,"cloth",n()*Ye)}for(let O=0;O<2;O++)w(X-.129,ie+(O?se-ie-1.179:1.243),-Ne)}}function xf(i,e=2){let t=cf(e),n=mf(t),{q:s,box:r,mesh:o,tube:a,ball:l,face:c,group:h,animate:u,solid:d,target:f,label:g,mat:x,floor:m,batch:p,plane:T,rand:y,canvas:v,decal:R}=t,C=new Nt,D={},U={},M={};i.add(C);let _=new Si(9674396,5983043,.36);C.add(_);let I=new ps(2042668,.042);i.fog=I,i.background=new Ge(1052172);let L=Array.from({length:[3,4,5,6,7][s]},()=>{let V=new Yn(16777215,0,9,2);return C.add(V),V}),G=new Yi(13224362,.059);if(G.position.set(.22,1,.34),C.add(G),s>=1){let V=v(384,192,S=>{S.fillStyle="#13120f",S.fillRect(0,0,384,192),S.fillStyle="#353631",S.fillRect(0,0,384,110);for(let de=0;de<6;de++)S.fillStyle=de%2?"#282c2d":"#56554b",S.fillRect(9+de*64,43,41,66),S.fillStyle="#f7f1d7",S.fillRect(9+de*64,34,48,5);S.fillStyle="#a3bcc7",S.fillRect(295,64,17,41)});V.mapping=cr,i.environment=V,i.environmentIntensity=.34}let W=R(v(128,128,(V,S)=>{let de=V.createRadialGradient(64,64,1,64,64,64);de.addColorStop(0,"#fffaebcc"),de.addColorStop(.21,"#ffffcc53"),de.addColorStop(1,"#ffeeb600"),V.fillStyle=de,V.fillRect(0,0,S,S)}),!0,!0);W.blending=Zi;let J=x("puddles",{color:8752781,metalness:.47,roughness:.146,opacity:.39,transparent:!0,depthWrite:!1});function N(V,S,de,fe){if(V<.009)return;let O=fe?1.066:.175;if(c(0,(Ls+O)*.5,.079,V,Ls-O,S,"plaster"),fe&&(c(0,.533,.081,V,1.067,de.chapter>=3?6511688:5858900,"plaster"),r(0,1.067,.089,V,.056,.062,bn,"wood")),r(0,.086,.078,V,.173,.089,de.chapter>=3?at:4536105,"wood"),r(0,Ls-.037,.074,V,.071,.054,at),de.id.startsWith("hall")&&de.chapter>=3)for(let q=0;q<V*9;q++){let ce=(y()-.5)*(V-.23),H=y()*.234;r(ce,y()*2.97,.085,.032+y()*.139,H,.004,y()>.47?4208680:2630686,"stone",0,0,y()*.697)}}function Q(V){let{x1:S,z1:de,x2:fe,z2:O,cx:q,cz:ce,id:H}=V,te=fe-S,he=O-de,pe=H.startsWith("hall"),A=H==="lower"||H==="lift",b={lobby:12365968,booth:9071188,studio:7829353,ward:8030599,master:4738634,server:7765625,lab:9608596}[H]||(V.chapter>=3?9800564:11512466);c(q,Ls,ce,te,he,H==="master"?5526608:9999496,"tile",0,Ne);let $=!A&&V.chapter<4&&H!=="ward",le=[[q,de,0,te],[fe,ce,-Ne,he],[q,O,Ye,te],[S,ce,Ne,he]];for(let[ue,ne,Re,_e]of le){let De=tn.filter(be=>(be.a===H||be.b===H)&&(Re===0||Re===Ye?be.axis==="x"&&be.z===ne:be.axis==="z"&&be.x===ue)).map(be=>({...be,k:(be.x-ue)*Math.cos(Re)-(be.z-ne)*Math.sin(Re)})).sort((be,me)=>be.k-me.k);h(ue,0,ne,Re,()=>{let be=-_e/2;for(let me of De){let Ae=me.k-me.width*.5,Ve=me.k+me.width*.5;h((Ae+be)*.5,0,0,0,()=>N(Ae-be,b,V,$));let Oe=h(me.k,0,0,0,()=>{let Te=ri[me.a===H?me.b:me.a].name.toUpperCase();c(0,2.75,.081,me.width,Ls-2.34,b,"plaster");for(let Z of[-1,1])r(Z*me.width*.5,1.176,.081,.097,2.352,.148,at,"metal");r(0,2.35,.081,me.width+.114,.107,.146,at,"metal"),g(Te,0,2.569,.112,Math.min(1.643,.471+Te.length*.068),.194,"#232823","#ebdfbe",!0),r(0,.009,.108,me.width,.012,.159,9865056,"lit");let qe=x("pin"+me.id,{color:dn},!0);r(-me.width*.5,1.475,.159,.036,.109,.013,Ht,qe),M[me.id]=qe});if(me.id==="hallD"){let Te=h(me.k,0,0,0,()=>N(me.width,b,V,$));u(Oe,(qe,Z,Me)=>{Oe.visible=Me.chapter>=4,Te.visible=!Oe.visible}),Te.userData.dynamic=!0}be=Ve}h((be+_e*.5)*.5,0,0,0,()=>N(_e*.5-be,b,V,$))})}if(!A){let ue=0,ne=q,Re=de+.152;if(pe)ne=S+.17,Re=O-1.259,ue=Ne;else if(H==="lobby")ne=1.665,Re=.154;else{let be=tn.find(me=>me.b===H);be.axis==="z"?(ne=be.x===V.x1?be.x+.165:be.x-.165,ue=ne<q?Ne:-Ne,Re=be.z+(ne<q?-1:1)*(be.width*.5+.336)):(Re=be.z===O?O-.165:de+.165,ue=Re>ce?Ye:0,ne=be.x+(be.x>q?-1:1)*(be.width*.5+.361))}let _e="switch:"+H,De=h(ne,1.441,Re,ue,()=>{r(0,0,0,.149,.212,.046,Ht);let be=r(0,0,.038,.057,.089,.053,$e);u(be,(me,Ae,Ve)=>{be.rotation.x=Ve.switches?.[H]===!1?.471:-.471}),l(0,.077,.026,.013,.013,.009,16565101,"lit"),g(V.name.toUpperCase(),0,.289,.032,Math.min(1.17,.276+V.name.length*.049),.111)});f(_e,De,0,0,.031,.167)}}function X(V,S,de,fe=0){let O=V.id,q=U[O],ce=q.glass,H=["lobby","break","copyA","copyB","booth"].includes(O),te=H?16769969:O==="ward"?14151167:O==="master"?16373675:O==="hallD"||O==="hallC"?16773589:15397855,he=fe===0?O.startsWith("hall")?Ne:0:fe<0?Ne:-Ne;h(S,fe?2.19:Ls-.079,de,he,()=>{r(0,0,0,1.52,.119,.398,6513244,"metal"),r(0,-.056,0,1.432,.035,.347,11907997);for(let A of[-1,1]){a(0,-.126,.098*A,.053,1.329,.053,Ht,ce,0,0,Ne);for(let b of[-1,1])r(b*.695,-.107,A*.098,.066,.102,.077,5590083)}let pe=T(0,-.168,0,2.619,1.28,W,0,-Ne);u(pe,(A,b,$)=>{pe.visible=$.switches?.[O]!==!1})},fe?-Ne:0),q.lights.push({x:S-fe*.276,y:fe?2.18:2.773,z:de,tone:te,strength:fe?3.29:H?6.3:6.03})}function ie(V){let{id:S,x1:de,z1:fe,x2:O,z2:q,cx:ce,cz:H}=V,te=U[S]={glass:x("lamp"+S,{color:16775382},!0),lights:[]};if(S.startsWith("hall")){if(S==="hallC"||S==="hallD")for(let pe=fe+2.77;pe<q;pe+=6.57)for(let A of[-1,1])X(V,ce+A*1.79,pe,A);else for(let pe=q-1.88;pe>fe;pe-=5.37)X(V,ce,pe);for(let pe=0;pe<15;pe++)l(ce+(y()-.5)*2.8,.006,fe+y()*(q-fe),.27+y()*1.13,.006,.37+y()*1.441,Ht,J,y())}else if(S==="lobby")X(V,.411,2.131),X(V,-4.372,2.257),X(V,-6.435,6.267),X(V,.731,6.344);else if(S==="ward")te.lights.push({x:49.664,y:2.079,z:-4.379,tone:13099771,strength:6.45},{x:47.561,y:2.08,z:-6.417,tone:12507869,strength:3.47});else if(S==="master")for(let pe of[33,37,41,45,49])X(V,pe,H-.567);else S==="lift"||S==="lower"?X(V,ce,H):(X(V,ce-1.82,H-1.802),X(V,ce+1.83,H+1.356),(S==="studio"||S==="splice"||S==="vault")&&X(V,ce,H))}for(let V of oi){let S=D[V.id]=new Nt;S.name=V.id,C.add(S),t.begin(V,S),Q(V),ie(V),gf(t,n,V);let de=["studio","booth","security","office","copyA","copyB","ward"].includes(V.id)?"cloth":["hallC","hallD","electrical","workshop","vault","master"].includes(V.id)?"stone":"lino",fe=de==="cloth"?7431771:de==="stone"?6973019:V.id==="lobby"?8615775:8750198;m(V,de,fe,U[V.id].lights),p(S)}let se=[];for(let V of tn){let S=new Nt;C.add(S),t.begin(ri[V.a],S);let de=V.width,fe=h(V.x,0,V.z,V.axis==="z"?-Ne:0,()=>{r(0,1.175,0,de,2.295,.113,V.gate>3?6512982:5398624,"metal");for(let q of[-1,1]){r(0,.177,q*.059,de-.017,.272,.009,at,"metal");for(let ce of[-1,1])r(ce*(de*.5-.043),1.172,q*.061,.032,2.268,.01,$e);if(r(-de*.5+.147,1.064,q*.062,.088,.457,.015,Jt,"metal"),r(-de*.5+.149,1.063,q*.096,.027,.247,.052,fn,"chrome"),V.b==="lift"||V.a==="lower")r(0,1.173,q*.065,.024,2.292,.011,$e);else{r(.117,1.671,q*.063,.496,.398,.011,$e,"metal"),r(.117,1.671,q*.071,.424,.322,.008,2305066,"glass");for(let ce=-3;ce<4;ce++)r(.117+ce*.062,1.671,q*.072,.005,.32,.008,at)}}});p(fe);let O=new vn().setFromCenterAndSize(new B(V.x,1.19,V.z),new B(V.axis==="x"?V.width+.5:.47,2.76,V.axis==="z"?V.width+.5:.47));se.push({door:V,doorPanel:fe,portal:O})}let re=t.mk(new Dt),we=[64,128,256,420,684][s],Pe=new Float32Array(we*3);for(let V=0;V<Pe.length;V++)Pe[V]=y();re.setAttribute("position",new Ft(Pe,3));let xe=new gs(re,new Wi({size:.014,color:13095353,transparent:!0,opacity:.21,depthWrite:!1}));xe.frustumCulled=!1,C.add(xe);let Y=new Set,F=[],k=new Gi,w=new tt,P=[3.5,5,7,12,16][s],z=(V,S)=>V.doors?.[S.id]||0;function K(V,S,de,fe){let O=de.position,q=Yt(O.x,O.z)||oi[0],ce=q.id;Y.clear(),Y.add(ce),de.updateMatrixWorld(),k.setFromProjectionMatrix(w.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse)),n.tick(V);for(let H=0;H<4;H++){let te=Y.size;for(let{door:he,portal:pe}of se)Y.has(he.a)!==Y.has(he.b)&&z(fe,he)>.001&&k.intersectsBox(pe)&&Y.add(Y.has(he.a)?he.b:he.a);if(Y.size===te)break}for(let{node:H,point:te,id:he}of t.details)H.visible=Y.has(he)&&te.distanceToSquared(O)<P*P;for(let{door:H,doorPanel:te}of se)if(te.visible=(Y.has(H.a)||Y.has(H.b))&&(H.id!=="hallD"||fe.chapter>=4),te.visible){let he=z(fe,H)*H.width;te.position.x=H.x+(H.axis==="x"?he:0),te.position.z=H.z+(H.axis==="z"?he:0),M[H.id]?.color.set(fe.chapter>=H.gate?10934662:15421485)}F.length=0;for(let H in D){let te=D[H];if(te.visible=Y.has(H),!te.visible)continue;let he=U[H],pe=fe.power||["lobby","electrical","hallA","workshop","security"].includes(H),A=fe.switches?.[H]!==!1,b=!fe.power&&H!=="lobby",$=fe.reduced?1:1-.042*Math.sin(V*24+te.id)-.48*(fe.event||0)*Math.max(0,Math.sin(V*19+te.id)),le=(A?pe?b?.44:1:.22:.035)*$;he.glass.color.set(he.lights[0].tone).multiplyScalar(le*2.38);for(let ue of he.lights){let ne=Math.hypot(ue.x-O.x,ue.z-O.z);ue.i=ue.strength*le,ue.d=ne+(ce===H?0:3.2),F.push(ue)}}F.sort((H,te)=>H.d-te.d);for(let H=0;H<L.length;H++){let te=L[H],he=F[H];if(!he){te.intensity=0;continue}te.position.set(he.x,he.y,he.z),te.color.set(he.tone),te.intensity=he.i}for(let[H,te]of t.events)Y.has(H)&&te(V,S,fe);if(xe.position.set(q.x1,.061,q.z1),xe.scale.set(q.x2-q.x1,2.93,q.z2-q.z1),S>0){for(let H=0;H<we;H++)Pe[3*H+1]=(Pe[3*H+1]+S*(.003+H%19*66e-5))%1,Pe[3*H]=(Pe[3*H]+S*.004*Math.sin(.23*V+H)+1)%1;re.attributes.position.needsUpdate=!0}xe.material.opacity=fe.switches?.[ce]===!1?.067:.187}return{solids:t.solids,targets:t.targets,update:K,dispose(){C.traverse(V=>{(V.isInstancedMesh||V.isReflector)&&V.dispose()}),C.removeFromParent(),xe.material.dispose(),i.environment=i.fog=null,t.dispose()}}}var{sin:Nl,cos:Fl,atan2:F1,hypot:_o,PI:Rn}=Math,ji=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Us=(i,e,t)=>i+(e-i)*t,Mn=(i,e,t)=>{let n=ji((i-e)/(t-e));return n*n*(3-2*n)},O1=(i,e,t)=>i+t*F1(Nl(e-i),Fl(e-i));function k1(i,e){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),s=n.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"#000e"),s.addColorStop(.36,"#0008"),s.addColorStop(1,"#0000"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new ft(new It(e,e*.69),new Xt({map:new qn(t),transparent:!0,depthWrite:!1}));r.position.y=.012,r.rotation.x=-Rn/2,i.add(r)}function B1(i,[e,t,n],s){let r=-1/0,o=[i.cx,2.68,i.cz];for(let a=0;a<16;a++){let l=n+a*Rn/8;for(let c of[3.96,3.15,2.44,1.75]){let h=ji(e+c*Nl(l),i.x1+.72,i.x2-.72),u=ji(t+c*Fl(l),i.z1+.72,i.z2-.72),d=-Math.abs(3.95-_o(h-e,u-t))+.56*Fl(l-n)+.83*Math.abs(Nl(l-n));for(let f of s)if(!(f.x1>Math.max(h,e)+.15||f.x2<Math.min(h,e)-.15||f.z1>Math.max(u,t)+.15||f.z2<Math.min(u,t)-.15))for(let g=.19;g<=1.001;g+=.09){let x=Us(e,h,g),m=Us(t,u,g);if(x>=f.x1-.12&&x<=f.x2+.12&&m>=f.z1-.12&&m<=f.z2+.12){d-=3;break}}d>r&&(r=d,o=[h,2.63,u])}}return o}function z1(i,e,t){let n=i.filter(a=>Yt(a[0],a[1])),s=e.map(a=>a.slice(1)).filter(a=>Yt(a[0],a[1]));if(s.length||(s=n),!s.length)return[];let r=[],o=Math.min(5,s.length);for(let a=0;a<o;a++){let l=s[Math.round(a*(s.length-1)/Math.max(1,o-1))],c=Yt(l[0],l[1]),h=[l];for(let d=n.length-1;d>=0;d--){let f=n[d],g=h[0];if(!(f[3]>=g[3])&&(g[3]-f[3]>1.25||_o(g[0]-f[0],g[1]-f[1])>2.52||Yt(f[0],f[1])!==c||(h.unshift(f),l[3]-f[3]>2.2||_o(l[0]-f[0],l[1]-f[1])>2)))break}let u=B1(c,h[Math.floor(h.length*.62)],t);r.push({clip:h,cam:u,interact:e.length>0})}return r}function vf(i,e=[]){let t=new Nt;i.add(t),t.visible=!1;function n(f,g=1.22){let x=Ps(f);return k1(x,g),t.add(x),x}let s=n("tech"),r=n("tech"),o=n("veil",2.15),a=n("shade"),l=new Yn(16771273,7.4,8,2);t.add(l);let c=null;function h(f,g,x,m,p,T=0,y=0,v=0){f.visible=!0,f.position.set(g,0,x),f.rotation.y=m,ai(f,p,T,y,v)}function u(){t.visible=!1,c=null}function d(f,g,x=0,m=16,p=[],T=[]){let y=ji(x/Math.max(.1,m));t.visible=!0;for(let R of t.children)R.visible=!1;function v(R,C,D,U,M,_,I){f.position.set(R,C,D),l.visible=!0,l.color.set(16771273),l.position.set(Us(R,U,.45),2.09,Us(D,_,.45)),l.intensity=9.1,f.up.set(0,1,0),f.lookAt(U,M,_),f.fov=f.aspect>1.24?I:Math.min(100,Math.atan(Math.tan(I*Rn/360)*1.24/f.aspect)*360/Rn),f.updateProjectionMatrix()}switch(g.shot){case"desk":{if(g.id==="00"){v(9.76,2.49,-8.91,6.32,1.15,-12.18,39-y*3);break}v(3.63,2.41,-8.09,6.38,1.18,-11.73,43-y*4);let R=ji(y/.41);h(s,6.09,-8.98-2.38*R,Rn,x*.54,.67*(1-Mn(y,.364,.42)),Mn(y,.48,.58),-.74*Mn(y,.82,.89));break}case"studio":v(6.82,2.53,-15.66,6.42,1.33,-19.81,41-4*y),h(s,6.1,-18.79,Rn,x,0,.71+Nl(x*2)*.16,.27*Fl(x)),y>.51&&y<.88&&h(a,7.95,-22.46,1.01,x);break;case"ward":case"watch":v(43.1,1.45,-4,49,1.32,-4.5,46),l.color.set(13363199),l.position.set(47.6,1.89,-5.36),l.intensity=12.5,g.shot==="ward"?h(s,49.52,-4.61,Rn/2-.32,x,0,0,-.98*Mn(y,.58,.76)):h(o,49.75,-3.3,-Rn/2,x);break;case"loop":{v(41.34,2.58,-16.68,39.68,1.21,-20.67,52),l.intensity=3.9;let R=C=>-23.73+5.42*C;h(s,40.42,R(y*2%1),0,x*.59,.72),y>=.5&&h(r,39.66,R(2*y-1),0,x*.59,.72);break}case"copy":v(36.24,2.34,-17.81,33.17,1.27,-21.79,41-y*5),h(s,32.22,-20.36,Rn,x,0,Mn(y,.03,.22),.88*Mn(y,.39,.56)),y>.41&&h(r,32.22,-22.28,0,x,0,Mn(y,.41,.52),-.88*Mn(y,.39,.56));break;case"decision":{let R=Math.min(Math.floor(y*3),2),C=y*3-R;v(38.26,2.39,-35.22,40.14,1.32,-39.13,42);let D=[38.74,40,41.32][R];h(s,D,-37.97,Rn,x,0,Mn(C,.13,.44),-.1-.22*Mn(C,.54,.91));break}case"archive":v(33.24,2.61,-26.52,34.8,1.29,-31.36,47-y*8),h(s,34.44,-32.61,Rn,x,0,.95*Mn(y,.07,.28),-.92*Mn(y,.68,.87)),y>.47&&h(a,35.41,-29.85,.63,x);break;case"self":{if(c??=z1(p,T,e),!c.length){v(41.32,2.36,-35.64,39.03,1.18,-38.23,44-y*6),h(s,38.72,-37.88,Rn,x,0,1);break}let R=Math.min(y*c.length,c.length-1e-4),C=R%1,{cam:D,clip:U,interact:M}=c[Math.floor(R)],_=Us(U[0][3],U.at(-1)[3],Math.min(C/.74,1)),I=0;for(;I+1<U.length&&U[I+1][3]<_;)I++;let L=U[I],G=U[I+1]||L,W=ji((_-L[3])/Math.max(1e-4,G[3]-L[3])),J=Us(L[0],G[0],W),N=Us(L[1],G[1],W),Q=Rn+O1(L[2],G[2],W),X=ji(_o(G[0]-L[0],G[1]-L[1])/Math.max(.1,(G[3]-L[3])*1.66))*(1-Mn(C,.68,.75));h(s,J,N,Q,_,X,M?Mn(C,.66,.89):0);let ie=_o(D[0]-J,D[2]-N);v(...D,J,1,N,ji(44+5*(3.8-ie),38,56));break}default:v(34,2.3,-1.1,33.52,.97,-5.81,45)}}return{frame:d,hide:u,setSolids(f){e=f,c=null}}}var V1=Object.fromEntries(Ri.map(i=>[i.id,i]));function _f(i,e,t){let n=new ei,s=new Rt(68,1,.048,58),r=new B;s.rotation.order="YXZ";let o,a=-1,l,c=new bs(16772817,0,16,.496,.72,1.79);c.shadow.camera.near=.08,c.shadow.camera.far=16,c.shadow.bias=-34e-5,c.shadow.normalBias=.013;let h=Ps("veil"),u=Ps("shade");h.position.set(49.75,0,-3.3),h.rotation.y=-Math.PI/2;let d=new Yn(16773066,0,4);n.add(h,u,c,c.target,d);let f=new ei,g=new Nt,x=new Rt(36,1,.05,10);x.position.z=3,f.background=new Ge(790543);let m=new Yi(16772566,2.45),p=new Yi(15063215,1.2);m.position.set(2,4,3),p.position.set(-4,-1,1),f.add(g,m,p,new Si(14215149,14331526,1));let T=0,y=0,v;function R(){if(a===t.quality)return;o&&o.dispose(),o=xf(n,t.quality),a=t.quality,l?l.setSolids(o.solids):l=vf(n,o.solids),c.castShadow=t.quality>0;let Y=[256,512,768,1024,1536][t.quality];c.shadow.map&&(c.shadow.map.dispose(),c.shadow.map=null),c.shadow.mapSize.set(Y,Y)}function C(Y){g.clear(),v=o.targets.find(w=>w.id===Y).mesh.clone(),v.rotation.set(0,0,0),v.position.set(0,0,0);let F=new vn().setFromObject(v);v.position.sub(F.getCenter(new B));let k=F.getSize(new B);g.scale.setScalar(1.31/Math.max(k.x,k.y,k.z)),g.add(v),T=0,y=-.31,f.environment=n.environment}function D(Y,F){T+=Y,y=St(y+F,-1.38,1.38)}function U(Y,F){let k=innerWidth/innerHeight<.8;return x.aspect=innerWidth/innerHeight,x.updateProjectionMatrix(),g.position.set(k?0:-.402*x.aspect,k?.47:0,0),g.rotation.set(y,T,0,"YXZ"),v.rotation.x=Math.PI/2,k?x.position.z=5.6:x.position.z=3.2,i.render(f,x,t,Y,F,{fixed:!0}),Math.cos(T)*Math.cos(y)<-.36}let M=0,_,I,L=9,G=0,W="",J=0,N=0;function Q(Y){R(),M=0,L=8,G=0,W="",_=null,J=0,I=Yt(Y.p.x,Y.p.z);for(let F of tn)Rl(Y.p.x,Y.p.z,Cl(F),.32)&&(Y.doors[F.id]=Y.open[F.id]=1);s.position.set(Y.p.x,1.58,Y.p.z),o.update(0,0,s,X(Y)),Eh(Y.p,Th(Y.doors,o.solids))}function X(Y,F=""){return{...Y,chapter:Y.story.chapter,power:!!F||Y.story.power,quality:t.quality,reduced:t.reduced,shot:F,time:Y.time}}function ie(Y,F){for(let k of tn){let w=Y.doors[k.id]||0,P=Y.open[k.id]?1:-1;if(P>0&&w===1||P<0&&w===0)continue;let z=St(w+P*F*1.48,0,1);if(P<0&&Rl(Y.p.x,Y.p.z,Cl(k,z),.3)){Y.open[k.id]=1;continue}Y.doors[k.id]=z}for(let k in Y.drawers)Y.drawers[k]=St(Y.drawers[k]+F*(Y.pulled[k]?2.9:-2.9),0,1);for(let k in Y.inserted)Y.inserted[k]=St(Y.inserted[k]+F*(Y.loaded[k]?2.4:-2.4),0,1);Y.event=Math.max(0,Y.event-F*.66)}function se(Y){if(Y.time<J)return;J=Y.time+.36;let F=Y.p,k=Y.trail.at(-1);(!k||Math.hypot(F.x-k[0],F.z-k[1])>.055||Math.abs(F.yaw-k[2])>.3||Y.time-k[3]>5)&&(Y.trail.length>=4800&&(Y.trail=Y.trail.filter((w,P)=>P%2===0)),Y.trail.push([F.x,F.z,F.yaw,Y.time].map(w=>+w.toFixed(3))))}function re(Y,F,k,w){let P=Y.p,z=Y.story;ie(Y,F);let K=Th(Y.doors,o.solids);for(M+=Math.min(.144,F);M>=1/90;)Zd(P,k,t,1/90,K,(S,de,fe)=>{e.step(S,de,fe),z.chapter>=3&&L<6&&Math.random()<.7&&e.step(-S,!1,fe,!0)}),M-=1/90;se(Y);let V=Yt(P.x,P.z)||I;if(I.id!==V.id){I=V;let S=Y.visits[V.id]=(Y.visits[V.id]||0)+1;if(V.id==="ward"&&S===1&&(Y.event=.4,e.sound("whisper",{x:50,z:-4})),["hallB","hallC","hallD"].includes(V.id)&&S===1&&(G=V.id==="hallB"?2.5:3.2,W=V.id,N=0),V.id==="hallD"&&S===1){Y.open.copyB=1;let de=Y.actions.length,fe="Operator 0714. We have logged "+de+" operations. The next one is already on file.";w(fe,6),e.speak(fe)}V.id==="splice"&&S===1&&e.sound("motor",{x:45,z:-29})}if(G>0&&(G-=F,G<=.46&&N===0&&(Y.event=.57,N=1,e.sound("static"))),L-=F,L<0){L=22+Math.random()*29;let S={x:P.x+(Math.random()-.5)*11,z:P.z-5+Math.random()*8,blocked:!0};z.chapter>1&&Math.random()<.49?(Y.event=.37+Math.random()*.28,e.sound(Math.random()<.62?"creak":"whisper",S)):e.sound(Math.random()<.44?"phone":"door",S),z.chapter===4&&!z.done.redphone&&e.sound("phone",{x:38.74,z:-17.63,blocked:Y.doors.hallD<.3})}}function we(Y,F,k,w){let P=Y.p,z=P.walk*t.bob,K=Math.sin(Y.time*1.8)*.005*t.bob,V=Y.event*t.shake*(t.reduced?.03:1);s.position.set(P.x,P.height-.024*Math.cos(P.phase*2)*z+K+Math.sin(F*34)*V*.009,P.z),s.rotation.set(P.pitch+.003*Math.sin(2*P.phase)*z,P.yaw+V*.003*Math.sin(F*51),.008*Math.sin(P.phase)*z*P.side+V*Math.cos(F*29)*.005,"YXZ"),s.fov=t.fov,s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),s.getWorldDirection(r),c.position.copy(s.position),c.target.position.copy(s.position).add(r),c.intensity=Y.lamp?t.intensity*15:0,d.position.copy(s.position),d.intensity=Y.lamp?t.intensity*.49:0,c.shadow.autoUpdate=c.intensity>0,l.hide();let S=Yt(Y.p.x,Y.p.z)?.id;if(h.visible=(S==="ward"||S==="hallC"&&Y.doors.ward>.45)&&!Y.story.done.time,h.visible&&ai(h,F),u.visible=G>.3&&W===S,u.visible){let[O,q]=W==="hallB"?[0,-26.5]:W==="hallC"?[40,-12.8]:[40,-22.8];u.position.set(O+Math.max(0,1.17-G)*1.36,0,q),u.rotation.y=1.04+.32*Math.sin(F),ai(u,F,.06),Math.hypot(P.x-O,P.z-q)<3&&(u.visible=!1,G=0,Y.event=.5)}let de=X(Y);o.update(F,k,s,de),_=Jd(P,r,o.targets,de,V1);let fe=Y.switches[S]===!1&&!Y.lamp?2.32:Y.lamp?.98:Y.story.power||S==="lobby"?1.16:1.46;i.render(n,s,t,F,k,{damage:Y.event,adapt:fe,moving:w})}function Pe(Y,F,k,w,P){let z=St(k/16,0,1),K=z*z*(3-2*z);l.hide(),c.intensity=0,c.shadow.autoUpdate=!1,u.visible=h.visible=!1;let V=X(Y,"end");V.switches={},V.event=0,V.doors={},s.aspect=innerWidth/innerHeight,s.fov=49-K*5,s.updateProjectionMatrix(),F===0?(V.chapter=1,s.position.set(-.7+K*.4,1.44,6.92-1.07*K),s.lookAt(-1.64,1.27,1.44),d.position.set(1,2,4),d.color.set(16764308),d.intensity=9):F===1?(s.position.set(37.84-K,1.5+.36*K,-35.07),s.lookAt(37.51,1.62,-40.4),d.position.set(40,2.04,-40.43),d.color.set(7390719),d.intensity=10.6,u.visible=k>6,u.position.set(40,0,-40.34),u.rotation.y=.88,ai(u,w)):(s.position.set(43.68+.83*K,1.42,-3.34),s.lookAt(49,1.21,-5.83),d.position.set(49,2,-4),d.color.set(12378879),d.intensity=3,h.visible=k<10,ai(h,w)),o.update(w,P,s,V);let S=Math.abs(k-[8,6,10][F]);i.render(n,s,t,w,P,{tape:.52,damage:Math.max(0,1-S*2.8),adapt:1.47,fixed:!0}),d.color.set(16773066)}function xe(Y,F,k,w,P,z,K=!1){R(),c.intensity=d.intensity=0,u.visible=h.visible=!1,c.shadow.autoUpdate=!1,s.aspect=K?1.6:innerWidth/innerHeight,l.frame(s,F,k,w,Y.trail,Y.actions);let V=X(Y,F.shot);K&&F.shot==="ward"&&l.hide(),V.chapter=6,V.switches={},V.event=0,o.update(P,z,s,V),i.render(n,s,t,P,z,{tape:K?.48:1,damage:K?0:Math.max(0,1-k*2.2,1-(w-k)*1.3),adapt:1.17,fixed:!0})}return{init:R,join:Q,epilogue:Pe,advanceWorld:re,view:we,service:ie,show:xe,spin:D,examine:C,inspect:U,get room(){return I},get hit(){return _},get factory(){return o}}}var kt=(i,e,t=!1,n="")=>`<button type="button" data-op="${i}" class="${t?"lit":""}" aria-label="${n||e}">${e}</button>`,wt=(i,e)=>'<div class="'+i+'">'+e+"</div>",In=(i,e)=>i.map(e).join(""),Tf=i=>String(i).padStart(2,"0"),yo=(i,e)=>i.length===e.length&&i.every((t,n)=>t===e[n]),H1=i=>i<<1&15|i>>3,G1=[3,6,9,6,6,10,5,12,9,6,12,3];function W1(i){let e=new Set,t=i[4]&8?[4]:[];for(;t.length;){let n=t.pop();if(!e.has(n)){e.add(n);for(let s=0;s<4;s++){if(!(i[n]&1<<s)||s===1&&n%4===3||s===3&&n%4===0)continue;let r=n+[-4,1,4,-1][s];i[r]&1<<(s+2)%4&&t.push(r)}}}return e}var X1=[["C","03:16:59","Hall light","Lift opens"],["D","03:17:01","Chair turns","Black"],["E","03:16:58","Leader","Hall light"],["A","03:16:59","Lift opens","Glass fogs"],["B","03:17:00","Glass fogs","Chair turns"]],Ef=[["Exchange","And now, Mrs. Vale? What can you see?"],["Caller","Please, I called about a warning. Somebody said the river was coming."],["Caller","One moment. I can see somebody waving. I\u2019ll pull back the curtain."],["Exchange","Municipal exchange. What are you calling about?"],["Caller","Myself. On the other bank. I\u2019m waving back."],["Exchange","Can you see the river from the kitchen window?"]],q1=[["01","Please hold","P","Q"],["02","Return","R","S"],["03","Inspection","Q","M"],["04","Exposure","START","P"],["05","Domestic","S","Q"],["06","Office call","Q","R"],["07","Dry run","Q","END"],["08","Disposal","M","Q"]],Af={relay:[2,0,3,4,1],redphone:[3,1,5,2,0,4],splice:[3,0,2,7,5,1,4,6]},yf={request:[["Year","1978","1987","1998"],["Bank","West","East","Central"],["Track","Picture","Return","Alarm"]],origin:[["Body","Silver radio","Black radio"],["Wall","Two clocks","One clock"],["Phone","Red phone","Black phone"],["Glass","Frame 17","Frame 71"]]},bf=["Off","Record","Phones","Air"],Y1=["Microphone","Caller","Tape","Tone"],Z1=["Curtains","Window","Chair","Drawer count","Clock","Appliance"];function Mf(){return{board:[...G1],selected:[],mix:[3,2,0,1],dial:944,phase:1,bank:0,clocks:[16,10,29],view:0,code:"",note:"",bad:!1}}function J1(i){let e=W1(i.board),t=In(i.board,(s,r)=>{let o=e.has(r),a=["M20 20V0","M20 20H40","M20 20V40","M20 20H0"].filter((c,h)=>s&1<<h).join(""),l=[0,3,9].includes(r)?'<circle cx="20" cy="20" r="6" fill="#f0bd61" stroke="#a56524" stroke-width="1.2"/>':"";return kt("wire-"+r,`<svg viewBox="0 0 40 40"><path d="${a}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>${l}</svg>`,o,"Rotate wire "+(r+1))}),n=[0,3,9,7].every(s=>e.has(s))&&!!(i.board[7]&2);return{title:"Night bus",label:"04A \u2022 Distribution",text:"Rotate wire plates. Join IN to OUT through all three brass contacts. Live wire glows green.",html:wt("pz-circuit","<b>IN \u2192</b>"+wt("pz-wire",t)+"<b>\u2192 OUT</b>"),valid:n,hints:["The shortest path across the board misses the contacts. Travel along the top row twice.","Begin at the left inlet. Turn upward, then right, then down through both lower rows.","From IN use this path \u2192 \u2191 \u2192 \u2193 \u2193 \u2192 \u2191 \u2191 \u2192 \u2193 \u2192. Ignore the two bottom corners."]}}function Sf(i,e){return'<polyline points="'+Array.from({length:161},(n,s)=>s*3+","+(48+Math.sin(s*.198+i)*26+Math.sin(s*.396+i)*6+Math.sin(5*s)*Math.min(8,Math.abs(e)*1.6)).toFixed(2)).join(" ")+'" fill="none" stroke="currentColor" stroke-width="2"/>'}function $1(i){let e=i.bank?947:951,t=i.bank?6:3,n=i.dial===e,s='<svg viewBox="0 0 480 96">'+Sf(0,0)+'<g color="#ffa567">'+Sf((i.phase-t)*Math.PI/4,i.dial-e)+"</g></svg>",r=wt("pz-radio",wt("pz-scope",s)+wt("pz-line","Carrier "+kt("khz-minus","\u2212")+"<b>"+(i.dial/10).toFixed(1)+" MHz</b>"+kt("khz-plus","+"))+wt("pz-line","Phase "+kt("deg-minus","\u2212")+"<b>"+i.phase*45+"\xB0</b>"+kt("deg-plus","+")));return{title:i.bank?"West return":"East return",label:"RX  \u2022  "+(i.bank?"02 / 02":"01 / 02"),text:"Carrier 94.8 MHz. East +0.3 / West \u22120.1. Tune out the noise. Align the amber and green traces.",html:r+wt("pz-lamp",n?i.phase!==t?"Carrier found \u2022 Phase drift":"Locked \u2022 Ready to store":"Carrier noise"),valid:n&&i.phase===t,accept:"Store carrier",hints:["Start each calculation at 94.8. The phase dial slides the orange wave sideways.","East is 95.1. West is 94.7. Then bring both traces exactly together.","East 95.1 at 135\xB0. Store it. West 94.7 at 270\xB0. Store again."]}}function K1(i,e){let t=i==="redphone",n=i==="splice",s=t?Ef:n?q1:X1,r=n?[7,3,1,5,0,4,6,2]:s.map((u,d)=>d),o=In(r,u=>{let d=s[u],f=e.selected.indexOf(u),g=t?d[0]+" "+String.fromCharCode(65+u):n?"VHS "+d[0]+" \u2022 "+d[1]:d[0]+"  /  "+d[1],x=t?d[1]:d[2]+" \u2192 "+d[3],m=t?kt("audio-"+u,"\u25B6",!1,"Listen to fragment "+String.fromCharCode(65+u)):"";return wt("pz-item",m+kt("clip-"+u,"<small>"+(f>=0?Tf(f+1)+" \u2022 ":"")+g+"</small><span>"+x+"</span>",f>=0,g))}),a=u=>t?String.fromCharCode(65+u):s[u][0],c=wt("pz-spool",In(s,(u,d)=>d<e.selected.length?kt("clip-"+e.selected[d],a(e.selected[d]),!0):"<i>\xB7</i>"))+wt("pz-clips"+(n?" pz-reels":""),o),h=yo(e.selected,Af[i]);return t?{title:"Exchange 714",label:"Calls  /  6 fragments",text:"Use \u25B6 to listen. Choose clips in conversation order. Press a chosen clip again to remove it.",html:c,valid:h,accept:"Play assembled call",hints:["The operator answers first. Every question has just one sensible response.","Start with the standard greeting and the reason for calling. Save the view across the river for last.","Join D, B, F, C, A, E."]}:n?{title:"Assemble the master",label:"8 input  /  1 output",text:"Chain matching tail and head letters from START to END. Inspection precedes the office call. Press a reel again to remove it.",html:c,valid:h,hints:["Follow each arrow. A tail marked Q has three possible successors.","Use the short loop Q \u2192 M \u2192 Q before Q \u2192 R \u2192 S \u2192 Q. Leave Q \u2192 END for last.","Thread 04, 01, 03, 08, 06, 02, 05, 07."]}:{title:"Restore inspection reel",label:"VTR  /  5 fragments",text:"Select strips from leader to black. Each cut must match the next frame. The stamps alone give two possible orders. Select again to remove.",html:c,valid:h,accept:"Print edit",hints:["Match the last view on a strip to the first view on another.","Both A and C read 03:16:59. The hall light comes before the lift opens.","Join E, C, A, B, D."]}}function j1(i){let e=(n,s,r)=>'<path d="M32 32V'+(32-s)+'" stroke-width="'+r+'" stroke-linecap="round" stroke="currentColor" transform="rotate('+n+' 32 32)"/>';return'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" fill="#ded7bf" stroke="#726e61" stroke-width="3"/>'+Array.from({length:12},(n,s)=>'<path d="M32 5V9" stroke="currentColor" stroke-width="1.6" transform="rotate('+s*30+' 32 32)"/>').join("")+e(90+i/2,13,3.6)+e(6*i,21,2)+'<circle cx="32" cy="32" r="3" fill="#77402b"/></svg>'}function wf(i,e,t){if(i==="breaker")return J1(e);if(i==="aerial")return $1(e);if(Af[i])return K1(i,e);if(yf[i]){let r=In(yf[i],([o,...a],l)=>wt("pz-line","<span>"+o+"</span>"+In(a,(c,h)=>kt("set-"+l+"-"+h,c,e.selected[l]===h))));return i==="request"?{title:"Archive accession",label:"Station 0714",text:"Register the intake reel by original year, service bank and signal track. Check the security log, sleeve and induction instructions.",html:r,valid:yo(e.selected,[1,1,1]),hints:["The night desk lists two shifts. The reel belongs to the earlier one.","EB means East Bank. Mara asks for the return track, even when quiet.","Select 1987 \u2022 East \u2022 Return."]}:{title:"Find the first office",label:"Reference  /  domestic",text:"Build the original room from recordings 05 and 06. Read the origin number on the glass in the matching office.",html:r,valid:yo(e.selected,[0,1,0,1]),hints:["Mara recalled her telephone and clock count before the exchange call.","One clock, one red telephone, one silver radio. Which glass is in that office?","Office A. Choose silver radio, one clock, red phone, frame 71."]}}if(i==="mixer")return{title:"Line routing",label:"Studio A  /  4 \xD7 4",text:"One destination per signal. Patching automatically swaps inputs. The mic stays silent. Record the caller, monitor tape in headphones and broadcast the alert tone.",html:wt("pz-mix","<span>Source</span>"+In(bf,a=>"<b>"+a+"</b>"))+In(Y1,(a,l)=>wt("pz-mix","<span>"+a+"</span>"+In(bf,(c,h)=>kt("mix-"+l+"-"+h,"<i></i>",e.mix[l]===h,a+" to "+c)))),valid:yo(e.mix,[0,1,2,3]),accept:"Take to air",hints:["Each new connection displaces the source already in that column.","\u201CPhones\u201D is the headphones mix. \u201CAir\u201D is the transmitter.","Choose Off for Microphone, Record for Caller, Phones for Tape and Air for Tone."]};if(i==="compare")return{title:"Double exposure",label:"CC  /  camera 04",text:"Switch between two views of the Waiting Room. Mark the three objects or details that changed.",html:wt("pz-feed",wt("pz-image","")+wt("pz-feedtext",wt("pz-line",kt("feed-0","Tape 04",!e.view)+kt("feed-1","Room",!!e.view))+(e.view?"03:17 \u2022 Field notes<br>White curtains, four drawers, lamp. Chair, window and clock present.":"03:17 \u2022 Earlier frame<br>Dark curtains, two drawers, radio. Chair, window and clock present.")))+wt("pz-picks",In(Z1,(o,a)=>kt("diff-"+a,o,e.selected.includes(a)))),valid:e.selected.length===3&&[0,3,5].every(o=>e.selected.includes(o)),hints:["Compare furnishings and their colors. Ignore the person at the window.","Pay attention to whatever is on the dresser, the dresser itself and the fabric.","Select Curtains, Drawer count and Appliance."]};if(i==="sync")return{title:"Reference clocks",label:"Sync  /  Group 03",text:"The center shaft moves all three clocks. Match ROOM to the Waiting Room. Source precedes room by 12 minutes. Return follows room by 7.",html:wt("pz-clocks",In(e.clocks,(o,a)=>wt("pz-clock","<span>"+["Source","Room","Return"][a]+"</span>"+j1(o)+"<b>03:"+Tf(o)+"</b>"+wt("pz-line",In([-5,-1,1,5],l=>kt("clock-"+a+"-"+(l+5),(l>0?"+":"")+l,!1,["Source","Room","Return"][a]+" "+l)))))),valid:yo(e.clocks,[5,17,24]),hints:["Calibrate the center dial first. The outside clocks can then turn independently.","The stopped clock reads 03:17. Work backward twelve minutes, then forward seven.","Source 03:05 / Room 03:17 / Return 03:24."]};if(i==="vault")return{title:"Authorization",label:"Ledger  /  EB",text:"Enter the original frame, then the decimal digit of each stored frequency. East before west. Consult the Filing Key.",html:wt("pz-key",wt("pz-code",e.code.padEnd(4,"\u2013"))+wt("pz-picks",In(["1","2","3","4","5","6","7","8","9","CLR","0","\u2190"],o=>kt("key-"+o,o)))),valid:e.code==="7117",accept:"Release reel",hints:["Read the frame normally in the glass of Office A.","Original 71. East 95.1 and west 94.7 MHz. Only use the digits after each decimal.","Enter 7 \u2022 1 \u2022 1 \u2022 7."]};let n=t.privateLine&&t.secrets.length===3;return{title:"End of transmission",label:"Master  /  0714",text:"Nine recordings. One blank interval. Choose what the town will remember. Checking a channel does not write it until you confirm.",html:wt("pz-end",In([["Clean copy","Seal one official version. End the shift and leave."],["Public transmitter","Send all return calls beyond the station."],["Private exchange",n?"Let every household answer. Leave the master blank.":t.secrets.length===3?"Proofs complete. Answer the private telephone in Master Control.":t.secrets.length+" / 3 household proofs. Return through the lift to collect the rest."]],([r,o],a)=>kt("end-"+a,"<b>"+r+"</b><span>"+o+"</span>",e.selected[0]===a,r))),valid:e.selected[0]!==void 0&&(e.selected[0]!==2||n),accept:"Confirm master",hints:["Clean copy and public transmitter are both viable. The third choice follows three optional witnesses.","Check the river survey at Reception, the keepsake tin in the Break Room and the token in the Waiting Room.","With three household proofs, answer the private line in Master Control. Select Private exchange and confirm."]}}function Cf(i,e,t,{done:n,sound:s=()=>{},close:r,speak:o=()=>{},video:a}){let l=Mf(),c=!0;t.hints??={};let h=[];function u(x=""){if(!c)return;let m=wf(e,l,t),p=t.hints[e]||0;if(i.innerHTML=`<div class="pz-shell"><section class="pz-face" aria-label="${m.title}">
   <header><div><small>HMTV &nbsp; / &nbsp; ${m.label}</small><h2>${m.title}</h2></div>${kt("exit","\xD7",!1,"Close")}</header>
   <p>${m.text}</p>
   <div class="pz-board">${m.html}</div>
   <div role="status" class="pz-hint ${l.bad?"bad":""}">${l.note||m.hints[p-1]||"\u2022 Standby"}</div>
   <footer>${kt("reset","Reset")}${kt("hint","Hint "+p+"/3")}${kt("submit",m.accept||"Confirm")}</footer>
  </section></div>`,e==="compare"){let T=i.querySelector(".pz-image");a&&!h[l.view]&&(h[l.view]=a("ward",l.view?"ward":"watch")),h[l.view]?T.append(h[l.view]):T.hidden=!0}x&&i.querySelector('[data-op="'+x+'"]')?.focus({preventScroll:!0})}function d(x){let m=x.target.closest("[data-op]")?.dataset.op;if(!m||!c)return;let[p,T,y]=m.split("-"),v=+T,R=+y,C="click";switch(l.note="",l.bad=!1,p){case"exit":g(),r();return;case"hint":t.hints[e]=Math.min(3,(t.hints[e]||0)+1);break;case"reset":l=Mf(),C="motor";break;case"wire":l.board[v]=H1(l.board[v]),C="relay";break;case"set":l.selected[v]=R;break;case"khz":l.dial=Math.min(960,Math.max(940,l.dial+(T==="plus"?1:-1))),C="static";break;case"deg":l.phase=(l.phase+(T==="plus"?1:7))%8,C="tone";break;case"mix":{let D=l.mix.indexOf(R);l.mix[D]=l.mix[v],l.mix[v]=R,C="relay";break}case"clip":case"diff":{let D=l.selected.indexOf(v);D===-1?l.selected.push(v):l.selected.splice(D,1),C=p==="clip"?"tape":"click";break}case"audio":o(Ef[v][1]),C="phone";break;case"feed":l.view=v,C="static";break;case"clock":l.clocks=l.clocks.map((D,U)=>v===1||v===U?(D+R-5+60)%60:D);break;case"key":l.code=T==="CLR"?"":T==="\u2190"?l.code.slice(0,-1):(l.code+T).slice(0,4),C="beep";break;case"end":l.selected=[v],C="relay";break;case"submit":{if(!wf(e,l,t).valid){l.note=e==="master"?l.selected[0]===2?"Private line closed. Check the telephone.":"Select a channel first.":"Check failed. Adjust the controls or request a hint.",e==="vault"&&(l.code=""),C="fail",l.bad=!0;break}if(e==="aerial"&&!l.bank){l.bank=1,l.note="East carrier stored. Tune the west return.",C="ok";break}s("ok"),g(),n(e==="master"?l.selected[0]:!0);return}}s(C),u(x.detail===0?m:"")}function f(x){if(!c||e!=="vault"||x.ctrlKey||x.altKey||x.metaKey)return;let m=/^[0-9]$/.test(x.key)?"key-"+x.key:x.key==="Backspace"?"key-\u2190":null;m&&(x.preventDefault(),i.querySelector('[data-op="'+m+'"]').click())}function g(){c=!1,i.removeEventListener("click",d),window.removeEventListener("keydown",f),h.length=0}return i.addEventListener("click",d),window.addEventListener("keydown",f),u(),g}var _t=i=>document.getElementById(i),Pn=i=>String(Math.floor(i)).padStart(2,"0"),Ns=i=>Pn(i/3600)+":"+Pn(i/60%60)+":"+Pn(i%60),br=["","The Assignment","Signal Interference","The Missing Floor","Playback Error","The Original Recording","End of Transmission"],Uh={quality:2,brightness:1.09,gamma:1.03,grain:.64,vhs:.8,ca:.68,blur:.15,bob:.45,shake:.49,intensity:1.15,speed:4.2,fov:67,sensitivity:1,reduced:!1,invert:!1,subtitles:!0,fx:.76,dialogue:.91,ambience:.73,music:.56},Ol={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",interact:"KeyE",flashlight:"KeyF",sprint:"ShiftLeft",crouch:"ControlLeft",archive:"Tab",panLeft:"ArrowLeft",panRight:"ArrowRight",panUp:"ArrowUp",panDown:"ArrowDown"},Nh=i=>i.replace(/^Key|^Digit/,"").replace("Control","Ctrl").replace(/(Left|Right)$/,e=>i.startsWith("Arrow")?e:" "+e),vt=(i,e,t="btn")=>'<button data-do="'+i+'" class="'+t+'">'+e+"</button>",kl=i=>vt("back",i||"Back","back"),Bl=i=>'<div class="cap">'+i+"</div>",li=(i,e,t,n="",s="")=>'<div class="modal '+n+'"><div class="panel '+s+'">'+Bl(e)+"<h2>"+i+"</h2>"+t+"</div></div>",Rf=(i,e,t)=>'<div class="tabs">'+i.map(([n,s])=>vt(e+"-"+n,s,t===n?"on":"")).join("")+"</div>";function Fh(i){return'<nav class="homeMenu">'+i.map(([e,t],n)=>vt(e,t,n?"":"active")).join("")+"</nav>"}function If(){let i=document.createElement("canvas");i.width=490,i.height=270;let e=i.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,490,270),e.globalCompositeOperation="destination-out";for(let t=0;t<10596;t++)e.globalAlpha=Math.random()*(t<1150?.98:.4),e.fillRect(Math.random()*490,Math.random()*270,Math.random()*(t<106?22:2.35),Math.random()*1.63);for(let t=0;t<11;t++)e.globalAlpha=Math.random()*.26,e.fillRect(0,Math.random()*270,490,Math.random()*2.05);document.documentElement.style.setProperty("--mask","url("+i.toDataURL()+")")}var Q1={picture:[["quality","Graphics preset",["Chromebook","Low","Medium","High","Cinematic"]],["brightness","Brightness",.55,2],["gamma","Gamma",.72,1.55],["intensity","Flashlight intensity",.2,2.8],["grain","Film grain",0,1.5],["vhs","VHS effects",0,1.35],["ca","Chromatic aberration",0,2],["blur","Motion blur",0,1]],camera:[["sensitivity","Mouse sensitivity",.15,3.5],["fov","Field of view",48,90,1],["speed","Sprint speed",2.4,5.4,.1],["bob","Head bob",0,1],["shake","Camera shake",0,1],["invert","Invert vertical look"],["reduced","Reduced flashing"]],sound:[["fx","Effects",0,1],["ambience","Ambience",0,1],["dialogue","Dialogue",0,1],["music","Music",0,1],["subtitles","Tape captions"]],keys:[]};function Oh(i,e,t){let n=Q1[e].map(([s,r,o,a,l=.01])=>{let c=i[s],h=Array.isArray(o)?'<select data-set="'+s+'">'+o.map((u,d)=>'<option value="'+d+'" '+(d===c?"selected":"")+">"+u+"</option>").join("")+"</select>":o==null?'<input data-set="'+s+'" type="checkbox" '+(c?"checked":"")+">":'<div class="controls"><input type="range" min="'+o+'" max="'+a+'" step="'+l+'" data-set="'+s+'" value="'+c+'"><output>'+Number(c).toFixed(l===1?0:2)+"</output></div>";return'<label class="row"><span>'+r+"</span>"+h+"</label>"}).join("");return e==="keys"&&(n='<div class="list">'+Object.keys(Ol).map(s=>'<div class="row">'+s.replace(/^./,r=>r.toUpperCase()).replace("Pan","Look ")+vt("bind-"+s,t===s?"Press key":Nh(i.keys[s]),"key")+"</div>").join("")+'</div><p class="muted">Escape pauses or cancels a change. Drag to look without mouse capture. You can also crouch with C while that key is unassigned.</p>'),li("Settings","Operator 0714",Rf([["picture","Picture"],["camera","Camera"],["sound","Audio"],["keys","Controls"]],"set",e)+n+'<div class="row" style="border:0;margin-top:1.4em">'+vt("back","Apply & return","btn main")+vt("reset","Restore defaults","small")+"</div>","settings")}var zl=i=>_r.find(([,e])=>!i.done[e])||_r.at(-1);function Pf(i,e,t,n){let s=i.story,r=zl(s)[1],o=n?s.tapes:e.tapes,a=n?"Chapter "+Pn(s.chapter)+"   /   "+br[s.chapter]:"Halden Municipal Television",l=Rf([...n?[["log","Assignment"]]:[],["tapes","Recordings"],["notes","Evidence"],["results","Endings"]],"arc",t);if(t==="log"){let c=i.guides[r]||0;l+='<div class="split"><div><div class="small">Current task</div><p>'+$n(s)+'</p><p class="muted">'+(c?df(s,c):"")+"</p>"+vt("hint",c===2?"Hide hints":"Show hint  "+(c+1)+"/2")+"<p>"+o.length+"/9 recordings &nbsp; "+s.secrets.length+'/3 proofs</p><p class="small">\u25B2 You &nbsp; \u2022 &nbsp; \u25C6 Next room</p></div><canvas id="map" width="620" height="970"></canvas></div>'}else if(t==="tapes")l+='<div class="list">'+[Ki,...yr].map(c=>(c.id==="00"?n?s.done.induction:e.induction:o.includes(c.id))?vt("rec-"+c.id,"<b>"+c.id+"</b>"+c.title,""):'<span class="muted"><b>'+c.id+"</b>\u2014</span>").join("")+'</div><p class="muted">Select a recording to read its transcript or watch it again.</p>';else if(t==="notes"){let c=n?i.pages:e.pages;l+='<div class="list">'+(Object.keys(c).reverse().map(h=>vt("page-"+h,c[h].title,"")).join("")||'<p class="muted">Documents and physical evidence will appear here.</p>')+"</div>"}else l+="<p>"+e.ends.length+" / 3 endings &nbsp; \xB7 &nbsp; "+e.tapes.length+" / 9 recordings &nbsp; \xB7 &nbsp; "+e.secrets.length+' / 3 proofs</p><p class="muted">Total time &nbsp; '+Ns(e.time)+" &nbsp; \xB7 &nbsp; Transmissions &nbsp; "+e.count+'</p><div class="list">'+vo.map((c,h)=>e.ends.includes(h)?vt("conclusion-"+h,"<b>"+Pn(h+1)+"</b>"+c.title,""):'<span class="muted"><b>'+Pn(h+1)+"</b>\u2014</span>").join("")+"</div>";return li("Archive",a,l+kl())}function Lf(i){let e=_t("map"),t=e.getContext("2d"),n=i.p,s=n.x>20,r=Yt(n.x,n.z),o=zl(i.story)[1],a=Ri.find(f=>f.id===(o==="origin"?"dialA":o)),l=oi.find(f=>f.id===a?.room),c=l?.cx>20!==s?s?"lower":"lift":l?.id,h=f=>310+(f-(s?40:0))*25,u=f=>26+(f+(s?44:34))*18.9;t.fillStyle="#121614",t.fillRect(0,0,e.width,e.height);let d=oi.filter(f=>f.cx>20===s&&f.chapter<=i.story.chapter);for(let f of d){let g=h(f.x1),x=u(f.z1),m=h(f.x2)-g,p=u(f.z2)-x;t.fillStyle=f===r?"#354840":c===f.id?"#513a2f":"#222724",t.fillRect(g,x,m,p),t.strokeStyle="#999783",t.lineWidth=2,t.strokeRect(g,x,m,p),t.fillStyle=f.id===c?"#ffcb94":"#f0ebdb",t.font="600 21px Plex",t.textAlign="center",t.textBaseline="middle",t.save(),t.translate(h(f.cx),u(f.cz)),p>m*1.4&&t.rotate(-Math.PI/2);let T=(f.id===c?"\u25C6 ":"")+f.name;(f.id==="lift"||f.id==="lower")&&(T=(f.id===c?"\u25C6 ":"")+"Lift"),t.fillText(T,0,0,Math.max(m,p)-14),t.restore()}for(let f of tn)d.some(g=>g.id===f.id)&&(t.fillStyle="#bbbbab",t.fillRect(h(f.x)-(f.axis==="x"?15:4),u(f.z)-(f.axis==="z"?13:4),f.axis==="x"?30:8,f.axis==="z"?26:8));t.save(),t.translate(h(n.x),u(n.z)),t.rotate(-n.yaw),t.fillStyle="#ff644c",t.strokeStyle="#310e05",t.lineWidth=2,t.beginPath(),t.moveTo(0,-17),t.lineTo(-11,11),t.lineTo(0,6),t.lineTo(11,11),t.closePath(),t.fill(),t.stroke(),t.restore(),t.fillStyle="#c6c8b9",t.fillText(s?"B  /  UNLISTED FLOOR":"G  /  STREET LEVEL",310,938)}var Dn=_t("ui"),ns=_t("screen"),ev=_t("hud"),tv=_t("osd"),$l=_t("fade"),kf="hmtv.0714.v1.";function ql(i,e){try{return JSON.parse(localStorage.getItem(kf+i))??e}catch{return e}}var Xh=!0;function zh(i,e){try{localStorage.setItem(kf+i,JSON.stringify(e))}catch{Xh=!1}}var lt={...Uh,...ql("settings",{}),keys:{...Ol,...ql("settings",{}).keys}},sn=ql("archive",{tapes:[],induction:!1,ends:[],secrets:[],count:0,time:0,pages:{}}),ct=of(lt);function Bf(i=1){let e=Il(Mh[i]);i===1&&(e.yaw=.12);let t=uf(i);return{p:e,story:t,time:0,visits:{[Yt(e.x,e.z).id]:1},lamp:!1,event:0,open:{},doors:{},drawers:{},pulled:{},switches:{},boxes:{},loaded:{},inserted:{},trail:[],actions:[],pages:{},guides:{}}}var zf=ql("save",null),qh=!!zf,ve=zf||Bf(),et="boot",pn=!1,Ii=i=>"<kbd>"+Nh(lt.keys[i])+"</kbd>",Vh,yt,Pi=null,Yl,Yh="home",Zl="log",Vl="picture",es,Hl,ut=0,Vf=0,So=0,Hf=0,Gl=0,Hh="",Df=0,Mr=new Set,Qi,Gf=-10,Jl=0,it,bo,Wf,Wl=!1,Xf="",Uf="",Nf="",qf=!1,ts=!0;function Ln(){qh=!0;let i=ve.story,e=(t,n)=>[...new Set([...t,...n])];sn.tapes=e(sn.tapes,i.tapes),sn.secrets=e(sn.secrets,i.secrets),sn.induction=sn.induction||!!i.done.induction,Object.assign(sn.pages,ve.pages),Hf=ve.time,zh("save",ve),zh("archive",sn)}function Sr(i,e=3.6){Xf=i,Vf=ut+e}function Yf(){Mr.clear(),Qi=null}function Kt(i,e="",t){Hl&&(Hl(),Hl=null),et==="tape"&&it&&(it.el.pause(),it=null),i!=="play"&&i!=="lift"&&document.pointerLockElement===ns&&document.exitPointerLock(),(et==="text"||et==="puzzle")&&ct.stop(),et=i,Yl=t,es=null,ts=!0,Yf(),document.body.classList.toggle("home",i==="home"),ev.hidden=i!=="play",tv.hidden=i!=="home",Dn.innerHTML=e,Jl=ut,i!=="lift"&&($l.style.opacity=0)}function Zh(){if(!(document.pointerLockElement||!ns.requestPointerLock))try{ns.requestPointerLock()?.catch(()=>{})}catch{}}function Os(){if(!pn)return is();Kt("play"),ns.focus({preventScroll:!0}),Zh(),So=ut+6}function is(){pn=!1,Pi||(Pi=nf()),Kt("home",'<div id="title"><h1><span>THE</span>UNRECORDED</h1>'+Fh([...qh?[["continue","Continue"]]:[],["new","New game"],...sn.ends.length?[["chapters","Chapters"]]:[],["archive","Archive"],["settings","Settings"]])+"</div>"),_t("date").textContent="OCT. 27  1998"}function Kl(){et==="play"&&(Ln(),Kt("pause",li("Paused","Chapter "+Pn(ve.story.chapter)+"  /  "+br[ve.story.chapter],"<p>"+$n(ve.story)+"</p>"+Fh([["resume","Resume"],["archive","Archive & map"],["settings","Settings"],["resetpos","Return to entrance"],["quit","Save & quit"]])+'<p class="muted">'+(Xh?"Checkpoint saved   \xB7   "+Ns(ve.time):"Storage unavailable. Progress lasts until this page closes.")+"</p>","pause","narrow"),Os))}function nv(){et="play",Kl()}function Zf(){return pn?nv():is()}function Jf(){Kt("chapters",li("Chapters","Transmission complete",'<div class="list">'+br.slice(1).map((i,e)=>vt("chapter-"+(e+1),"<b>"+Pn(e+1)+"</b>"+i,"")).join("")+'</div><p class="muted">A chapter starts with all earlier required tasks complete. Optional proofs can be collected again.</p>'+kl()),is)}function Ff(i){i&&qh?Kt("confirm",li("Start a new shift?","Archive operator 0714",'<p>This replaces the current checkpoint. Discovered recordings, evidence and endings stay in the archive.</p><div class="controls">'+vt("go-"+i,"Start chapter "+Pn(i),"btn main")+vt("back","Cancel")+"</div>","","narrow"),et==="chapters"?Jf:is):Gh(i)}function Gh(i){i&&(ve=Bf(i)),Kt("loading",'<div class="boot">LOADING TAPE<span> \u2026</span></div>'),ct.sound("tape"),Zh(),requestAnimationFrame(()=>requestAnimationFrame(()=>{pn=!0,yt.join(ve),Pi&&(Pi.dispose(),Pi=null),Kt("play"),So=ut+10,qf=!ve.story.done.dispatch,Hh="",Gl=ve.time+1.25,Ln(),Xh||Sr("Storage unavailable. This shift lasts until the page closes.",6)}))}function Xl(){Kt("settings",Oh(lt,Vl,es),()=>{iv(),Zf()})}function iv(){pn&&(yt.init(),yt.join(ve))}function $f(){Yh=et,Zl=pn?"log":"tapes",Mo()}function Mo(){Kt("archive",Pf(ve,sn,Zl,pn),()=>Yh==="play"?Os():Zf()),Zl==="log"&&Lf(ve)}function kh(i){Kt("text",li(i.title,"Archive   /   Halden","<p>"+i.body+"</p>"+(i.back?'<p class="muted">'+i.back+"</p>":"")+(i.shot?'<div class="controls">'+vt("play-"+i.id,"\u25B6  Play tape","btn main")+"</div>":"")+kl(),"","narrow"),Mo)}function sv(i){let e=i.ending;sn.ends.includes(e)||sn.ends.push(e),sn.count++,Ln(),pn=!1,Wf=i,ct.sound(e===2?"phone":e===0?"tape":"static"),Kt("ending",'<div id="coda" class="small"></div>'+li(i.title,"End of transmission   /   "+Pn(e+1),"<p>"+i.body+'</p><p class="small">'+Ns(ve.time)+"  \xB7  "+ve.story.tapes.length+"/9 tapes  \xB7  "+ve.story.secrets.length+"/3 proofs  \xB7  "+sn.ends.length+'/3 endings</p><div class="controls">'+vt("home","Main menu","btn main")+vt("continue","Return to console")+"</div>","ending"),is)}function Kf(i,e){yt.show(ve,{room:i,shot:e},4,16,ut,0,!0);let t=document.createElement("canvas");return t.width=640,t.height=400,t.getContext("2d").drawImage(ns,0,0,640,400),ts=!0,t}var rv=[[0,3.8,6.2,10.2,14.9],[0,2.25,8.18,14.12],[0,3.98,8.46,11.42,13.9],[0,2.2,5.1,8.53,13.27],[0,2.02,3.4,5.05,6.71,10.8],[0,4.73,8.45,11.4],[0,4.76,8.37,12.86],[0,4.41,7.76,12.38,14.44],[0,3.72,7.81,9.7,12.33],[0,5.4,9.35,11.77]];function jf(i,e){yt.init();let t=rf(i.id);t.volume=lt.dialogue,Kt("tape",'<section id="vcr"><div class="row"><div>'+Bl("VHS   /   "+i.id)+"<h2>"+i.title+'</h2></div><span id="timecode"></span></div><div><div id="speech"></div><div class="controls">'+vt("playback","\u2161  Pause")+'<input id="scrub" type="range" aria-label="Recording position" value="0" min="0" max="1000">'+vt("rewind","Rewind")+(i.id==="09"?vt("index","Activity log"):"")+vt("back","Eject","btn main")+"</div></div></section>",()=>{ct.sound("tape"),e()}),it={el:t,rec:i,running:!0,position:0,fallback:!1,duration:18,captions:i.body.match(/[^.!?]+[.!?]+/g)||[i.body]},Dn.querySelector('[data-do="playback"]').id="playback";let n=it;t.onended=()=>{it===n&&(it.running=!1,it.ended=!0,it.position=it.duration,_t("playback").textContent="\u25B6  Replay",ct.sound("relay"))},t.play().catch(()=>{it===n&&(it.fallback=!0)}),ct.sound("tape")}function ov(i){let e=it,t=e.el;t.volume=lt.dialogue,!e.fallback&&isFinite(t.duration)&&(e.duration=t.duration),e.fallback?(e.running&&(e.position+=i),e.position>=e.duration&&(e.position=e.duration,e.running&&t.onended())):e.position=e.ended?e.duration:t.currentTime;let n=St(e.position/e.duration,0,1);if(_t("timecode").textContent=(e.running?"\u25B6 PLAY":"\u2161 STILL")+"   "+Ns(e.position),_t("scrub").value=Math.round(n*1e3),lt.subtitles||e.fallback||!lt.dialogue){let s=rv[+e.rec.id].filter(r=>r<=e.position).length-1;_t("speech").textContent=n>=.983?"":(e.captions[s]||e.captions.at(-1)).trim()}yt.show(ve,e.rec,e.position,e.duration,ut,i),$l.style.opacity=e.rec.id==="09"&&n>.944?Math.min(1,(n-.944)*38):0}function Qf(){if(_t("activity")){_t("activity").remove();return}it.running&&wo();let i=ve.actions.map(([e,t,n,s,r])=>{let o=Yt(t,n)?.name;return'<div class="row"><span>'+Ns(r)+" &nbsp; "+o+"</span><b>"+Ri.find(a=>a.id===e)?.label+"</b></div>"}).join("");Dn.insertAdjacentHTML("beforeend",'<div id="activity" class="modal"><div class="panel">'+Bl("Employee 0714   /   Camera log")+'<div class="row"><h2>Time of recording</h2>'+vt("index","Return to tape")+"</div>"+i+'<div class="row"><span>--:--:-- &nbsp; Master Control</span><b>NO SIGNAL</b></div>'+vt("index","Return to tape","back")+"</div></div>")}function Jh(i){it.ended=!1,it.position=St(i*it.duration,0,it.duration),isFinite(it.el.duration)&&(it.el.currentTime=it.position),$l.style.opacity=0}function wo(){(it.ended||it.position>=it.duration-.03)&&(Jh(0),it.running=!1),it.running=!it.running,it.running?it.el.play().catch(()=>{it&&(it.fallback=!0)}):it.el.pause(),_t("playback").textContent=it.running?"\u2161  Pause":"\u25B6  Play"}function av(i,e){let t=i.video?"monitor":"paper";Kt("text",'<div class="modal"><div class="panel article"><article class="'+t+'"><h2>'+i.title+"</h2><p>"+i.body+'</p></article><div class="controls">'+vt("back","Return","btn main")+'<span class="small">Esc</span></div></div></div>',e),i.video&&Dn.querySelector("article").append(Kf(i.room,i.shot)),i.voice&&ct.speak(i.voice)}function lv(i,e){yt.examine(i.id),Wl=!1,Kt("inspect",li(i.title,"Household proof  /  "+ve.story.secrets.length+" of 3",'<p id="proof">'+i.body+'</p><p class="muted">Drag to rotate. Check the reverse.</p><div class="controls">'+vt("flip","Turn over")+vt("back","Keep","btn main")+"</div>","inspect"),e)}function Wh(i,e,t,n=Os){if(i.type==="puzzle"){Kt("puzzle","",()=>{Ln(),n()}),Hl=Cf(Dn,i.puzzle,ve.story,{done:o=>{let a=ff(ve.story,i.puzzle,o);Wh(a,e,t,n)},close:()=>{Ln(),n()},speak:ct.speak,sound:ct.sound,video:Kf});return}if(i.type==="ending"){sv(i);return}["inspect","text"].includes(i.type)&&!["No power","No signal","Night supply disconnected","Sequence interlock"].includes(i.title)&&!i.body.startsWith("Collected and logged")&&(ve.pages[e]=i);let s=ve.story.chapter!==t;if(s){ve.event=.94;let o=tn.find(a=>a.gate===ve.story.chapter);o&&(ve.open[o.id]=1)}Ln();let r=()=>{ve.loaded[e]=!1,i.next?Wh(i.next,e,ve.story.chapter,n):(n(),s&&(ct.sound("chime"),Sr("CHAPTER "+Pn(ve.story.chapter)+"   /   "+br[ve.story.chapter],4.7)))};i.type==="tape"?jf(i,r):i.type==="inspect"?lv(i,r):av(i,r)}function cv(i){Kt("lift"),bo={down:i,passed:!1},ve.open.lift=ve.open.hallC=0,ct.sound("door"),ct.sound("lift")}function hv(i){let e=ut-Jl;yt.service(ve,i),$l.style.opacity=St((e-.24)*1.45,0,1)*St((2.96-e)*1.5,0,1),e>1.54&&!bo.passed&&(bo.passed=!0,ve.p=Il(bo.down?[40,2,0]:[0,-32,Math.PI]),yt.join(ve),ct.sound("chime")),e>2.31&&(ve.open[bo.down?"hallC":"lift"]=1),yt.view(ve,ut,i,!1),e>=3.08&&(Kt("play"),So=ut+6,Ln())}function uv(i){if(!i)return"";if(i.door){let n=i.door;return(n.gate>ve.story.chapter?"Locked":ve.open[n.id]?"Close":"Open")+"   /   "+i.name}let[e,t]=i.o.id.split(":");return e==="switch"?"Lights "+(ve.switches[t]===!1?"on":"off"):e==="box"?"Push carton":e==="lift"?t==="down"?"Descend to unlisted floor":"Return to street level":i.info?.label||""}function dv(){let i=yt.hit;if(!i){Sr("Move closer and look directly at an object.",2);return}let e=ve.p,t=ve.time;if(i.door){let l=i.door;if(l.gate>ve.story.chapter){ct.sound("fail"),Sr("Locked   /   "+$n(ve.story));return}ve.open[l.id]=ve.open[l.id]?0:1,ct.sound("door",l);return}let{id:n}=i.o,[s,r]=n.split(":");if(s==="switch"){ve.switches[r]=ve.switches[r]===!1,ct.sound("relay");return}if(s==="box"){$d(e,i.o,yt.factory.solids,ve)?ct.sound("creak"):Sr("The carton cannot move any farther.",2);return}if(s==="lift"){if(ve.story.chapter<3)return;cv(r==="down");return}let o=i.info?.kind;ve.actions.push([n,e.x,e.z,e.yaw,t]),ve.actions.length>950&&(ve.actions=ve.actions.filter((l,c)=>c%2===0)),o==="drawer"?(ve.drawers[n]??=0,ve.pulled[n]=!ve.pulled[n],ct.sound("motor")):o==="deck"?(ve.inserted[n]??=0,ve.loaded[n]=!0,ct.sound("tape")):ct.sound(o==="note"?"static":o==="phone"?"relay":"click");let a=ve.story.chapter;Wh(pf(ve.story,n),n,a,()=>{ve.loaded[n]=!1,Os()})}function jl(){document.body.classList.toggle("reduced",lt.reduced),zh("settings",lt)}function fv(i){let[e,t]=i.split("-");switch(e){case"go":Gh(+t);break;case"home":is();break;case"continue":Gh(0);break;case"new":Ff(1);break;case"chapters":Jf();break;case"chapter":Ff(+t);break;case"back":Yl?.();break;case"resume":Os();break;case"quit":Ln(),is();break;case"resetpos":{let n=ve.p.x>20;ve.p=Il(n?[40,2,0]:Mh[1]),yt.join(ve),Ln(),Os();break}case"archive":$f();break;case"settings":Vl="picture",Xl();break;case"set":Vl=t,Xl();break;case"bind":es=t,Dn.innerHTML=Oh(lt,Vl,es);break;case"reset":Object.assign(lt,Uh,{keys:{...Ol}}),jl(),Xl();break;case"arc":Zl=t,Mo();break;case"hint":{let n=zl(ve.story)[1];ve.guides[n]=((ve.guides[n]||0)+1)%3,Mo();break}case"rec":kh(t==="00"?Ki:yr[+t-1]);break;case"page":kh((pn?ve.pages:sn.pages)[t]);break;case"conclusion":kh(vo[+t]);break;case"play":jf(t==="00"?Ki:yr[+t-1],Mo);break;case"index":Qf();break;case"playback":wo();break;case"rewind":Jh(0),it.running||wo();break;case"flip":yt.spin(Math.PI,0);break}}function pv(){let i=yt.room.name,e=ut,t=uv(yt.hit);Hh!==i&&(Hh=i,Df=e);let n=t?Ii("interact")+"  "+t:"";n!==Nf&&(_t("action").innerHTML=n,Nf=n);let s=$n(ve.story);Uf!==s&&(Uf=s,_t("task").innerHTML="<small>CH. "+Pn(ve.story.chapter)+" &nbsp; / &nbsp; "+br[ve.story.chapter]+"</small><br>"+s),_t("task").hidden=e>So&&ve.story.done.dispatch,_t("room").textContent=e<Df+4?i:"",_t("notice").textContent=e<Vf?Xf:"",_t("help").innerHTML=qf&&!ve.story.done.dispatch?Ii("forward")+Ii("left")+Ii("back")+Ii("right")+" Move &nbsp; "+(document.pointerLockElement?"Mouse":"Drag")+" Look &nbsp; "+Ii("interact")+" Use &nbsp; "+Ii("flashlight")+" Light &nbsp; "+Ii("archive")+" Archive":e<So?Ii("archive")+"  Archive, map & hints":""}function mv(i){let e=lt.keys[i];return i==="crouch"&&Mr.has("KeyC")&&!Object.values(lt.keys).includes("KeyC")||Mr.has(e)||/^(Control|Shift)Left$/.test(e)&&Mr.has(e.replace("Left","Right"))?1:0}function $h(i){!i?.closest(".homeMenu")||i.classList.contains("active")||(Dn.querySelector(".homeMenu .active")?.classList.remove("active"),i.classList.add("active"),ct.sound("click"))}Dn.addEventListener("pointerover",i=>$h(i.target.closest("button")));Dn.addEventListener("focusin",i=>$h(i.target.closest("button")));Dn.addEventListener("click",i=>{let e=i.target.closest("[data-do]");e&&(ct.boot(),ct.sound("click"),fv(e.dataset.do))});Dn.addEventListener("input",i=>{let e=i.target.dataset.set;if(i.target.id==="scrub"){Jh(+i.target.value/1e3);return}if(!e)return;lt[e]=i.target.type==="checkbox"?i.target.checked:+i.target.value;let t=i.target.nextElementSibling;t&&(t.value=lt[e].toFixed(e==="fov"?0:2)),jl(),ts=!0});function gv(i){let e=i.code;if(!(i.metaKey||i.altKey||["F5","F11","F12"].includes(e))){if(ct.boot(),es){if(i.preventDefault(),e!=="Escape"){let t=Object.keys(lt.keys).find(n=>lt.keys[n]===e);t&&(lt.keys[t]=lt.keys[es]),lt.keys[es]=e,jl()}es=null,Xl();return}if(et==="play"){if((Object.values(lt.keys).includes(e)||["ControlRight","ShiftRight","Escape"].includes(e))&&i.preventDefault(),Mr.add(e),i.repeat)return;e==="Escape"?Kl():e===lt.keys.archive?$f():e===lt.keys.interact?dv():e===lt.keys.flashlight&&(ve.lamp=!ve.lamp,ct.sound("click"));return}if(!i.repeat){if(e==="Escape"){i.preventDefault(),_t("activity")?Qf():Yl?.();return}if(["home","pause"].includes(et)&&["ArrowUp","ArrowDown","Enter","Space"].includes(e)){let t=[...Dn.querySelectorAll(".homeMenu button")],n=t.findIndex(s=>s.classList.contains("active"));if(n<0)return;i.preventDefault(),e==="Enter"||e==="Space"?t[n].click():$h(t[(n+(e==="ArrowDown"?1:-1)+t.length)%t.length]);return}if(e===lt.keys.archive&&et==="archive"&&Yh==="play"){i.preventDefault(),Os();return}if(!_t("activity")){if(e==="Space"&&et==="tape"){i.preventDefault(),wo();return}if(e===lt.keys.interact&&["text","inspect","tape"].includes(et)){i.preventDefault(),Yl?.();return}et==="inspect"&&e.startsWith("Arrow")&&yt.spin(e==="ArrowLeft"?-.4:.4,0)}}}}document.addEventListener("keydown",gv);document.addEventListener("keyup",i=>Mr.delete(i.code));document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&et==="play"&&ut-Gf>.17&&Kl()});window.addEventListener("pointerdown",i=>{ct.boot(),(et==="inspect"&&!i.target.closest("button")||et==="play")&&(Qi=[i.clientX,i.clientY],Gf=ut,et==="play"&&Zh())});window.addEventListener("pointerup",()=>Qi=null);window.addEventListener("mousemove",i=>{let e=document.pointerLockElement===ns;if(!e&&!Qi)return;let t=e?i.movementX:i.clientX-Qi[0],n=e?i.movementY:i.clientY-Qi[1];Qi&&(Qi=[i.clientX,i.clientY]),et==="inspect"&&yt.spin(t*.012,n*.008),!(et!=="play"||Math.abs(t)>750||Math.abs(n)>750)&&(ve.p.yaw-=t*.00217*lt.sensitivity,ve.p.pitch=St(ve.p.pitch-n*.00217*lt.sensitivity*(lt.invert?-1:1),-1.46,1.46))});window.addEventListener("blur",()=>{Yf(),et==="play"&&Kl()});window.addEventListener("pagehide",()=>{pn&&Ln()});document.addEventListener("visibilitychange",()=>{document.hidden&&et==="tape"&&it.running&&wo(),document.hidden&&pn&&Ln(),ct.suspend(document.hidden)});window.addEventListener("resize",()=>{ts=!0});var Bh=0,Fs=-1;function ep(i){let e=Bh?(i-Bh)*.001:.016,t=Math.min(.18,e);if(Bh=i,ut+=t,pn&&!["pause","settings"].includes(et)&&(sn.time+=Math.min(1,e),ve.time+=Math.min(1,e)),ct.update(ve.p,yt.room,ve.story.power,et,t,et==="home"||et==="ending"||et==="lift"||et==="inspect"),et==="home"||!pn&&["settings","chapters","archive","confirm","text"].includes(et))et==="home"&&(_t("clock").textContent="AM  "+Ns(11820+ut)),Pi&&(ts||ut-Fs>.032)&&(Pi.update(ut,innerWidth/innerHeight,lt.reduced),Vh.render(Pi.scene,Pi.camera,lt,ut,t,{damage:ut%17.9<.1?.48:0,fixed:!0}),Fs=ut);else if(et==="play")!ve.story.done.dispatch&&Gl&&ve.time>Gl&&(ct.sound("phone",{x:1.35,z:2.8}),Gl=ve.time+6.65),yt.advanceWorld(ve,t,mv,Sr),yt.view(ve,ut,t,!0),pv(),ve.time-Hf>15&&Ln();else if(et==="lift")hv(t);else if(et==="inspect"){let n=yt.inspect(ut,t);if(Wl!==n){Wl=n;let s=ve.pages[ve.actions.at(-1)[0]];_t("proof").textContent=Wl?s.back:s.body,ct.sound("click")}}else if(et==="tape")ov(t);else if(et==="ending"){if(ts||ut-Fs>.06){let n=ut-Jl,s=Wf.ending;yt.epilogue(ve,s,n,ut,t),_t("coda").textContent=[n<8?"06:00 AM    /    OCT 28 1998":"06:00 AM    /    OCT 28 1987",n<6?"TX    /    714 LINES":"RX    /    INLAND RELAY",String(Math.max(0,714-Math.floor(n*71.4))).padStart(3,"0")+"   ON HOLD"][s],Fs=ut}}else pn&&(ts||ut-Jl<.7||ut-Fs>.22)&&(yt.service(ve,Math.min(.24,Math.max(t,ut-Fs))),yt.view(ve,ut,t,!1),Fs=ut);ts=!1,requestAnimationFrame(ep)}function Of(i){Dn.innerHTML=li("Signal lost","Halden Municipal Television","<p>"+i+'</p><div class="controls"><button class="btn" onclick="location.reload()">Reload</button></div>',"","narrow")}function xv(){try{Vh=Kd(ns)}catch{Of("This game requires WebGL 2. Open it in a current desktop browser with hardware acceleration enabled.");return}ns.addEventListener("webglcontextlost",i=>{i.preventDefault(),pn&&Ln(),Of("The graphics device disconnected. Reload to return to the last checkpoint.")}),yt=_f(Vh,ct,lt),jl(),If(),is(),requestAnimationFrame(ep)}xv();})();
